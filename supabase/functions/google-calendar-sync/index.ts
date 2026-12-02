import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const GOOGLE_CLIENT_ID = Deno.env.get('GOOGLE_CLIENT_ID')!;
const GOOGLE_CLIENT_SECRET = Deno.env.get('GOOGLE_CLIENT_SECRET')!;
const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

/**
 * Normalize time string to HH:mm:ss format
 * Handles: HH:mm, HH:mm:ss, or invalid/empty values
 */
function normalizeTimeToHHMMSS(time?: string | null, fallback = '09:00:00'): string {
  if (!time || typeof time !== 'string') {
    return fallback;
  }
  
  const trimmed = time.trim();
  
  // Already HH:mm:ss format
  if (/^\d{2}:\d{2}:\d{2}$/.test(trimmed)) {
    return trimmed;
  }
  
  // HH:mm format - add :00
  if (/^\d{2}:\d{2}$/.test(trimmed)) {
    return `${trimmed}:00`;
  }
  
  // Invalid format - return fallback
  console.warn(`Invalid time format: "${time}", using fallback: ${fallback}`);
  return fallback;
}

/**
 * Get the next day in YYYY-MM-DD format (for Google Calendar all-day event end dates)
 */
function getNextDay(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00Z');
  date.setUTCDate(date.getUTCDate() + 1);
  return date.toISOString().split('T')[0];
}

/**
 * Ensure end time is after start time, return adjusted end time if needed
 */
function ensureValidEndTime(startTime: string, endTime: string): string {
  const [sh, sm] = startTime.split(':').map(Number);
  const [eh, em] = endTime.split(':').map(Number);
  
  const startMinutes = sh * 60 + sm;
  const endMinutes = eh * 60 + em;
  
  // If end is before or equal to start, add 1 hour to start
  if (endMinutes <= startMinutes) {
    const newEndMinutes = startMinutes + 60;
    const newHours = Math.floor(newEndMinutes / 60) % 24;
    const newMins = newEndMinutes % 60;
    const adjusted = `${String(newHours).padStart(2, '0')}:${String(newMins).padStart(2, '0')}:00`;
    console.warn(`End time ${endTime} is before start time ${startTime}, adjusted to ${adjusted}`);
    return adjusted;
  }
  
  return endTime;
}

// Refresh access token if expired (now uses encrypted tokens)
async function refreshTokenIfNeeded(connection: any, supabaseAdmin: any, userId: string): Promise<string> {
  const now = new Date();
  const expiresAt = new Date(connection.token_expires_at);
  
  // Decrypt the access token
  const { data: decryptedAccessToken } = await supabaseAdmin.rpc('decrypt_oauth_token', {
    _encrypted_token: connection.access_token_encrypted,
    _user_id: userId
  });
  
  // Refresh if expires in less than 5 minutes
  if (expiresAt.getTime() - now.getTime() > 5 * 60 * 1000) {
    return decryptedAccessToken;
  }

  console.log('Refreshing access token...');
  
  // Decrypt refresh token
  const { data: decryptedRefreshToken } = await supabaseAdmin.rpc('decrypt_oauth_token', {
    _encrypted_token: connection.refresh_token_encrypted,
    _user_id: userId
  });
  
  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: GOOGLE_CLIENT_ID,
      client_secret: GOOGLE_CLIENT_SECRET,
      refresh_token: decryptedRefreshToken,
      grant_type: 'refresh_token',
    }),
  });

  const tokens = await response.json();
  
  if (!response.ok) {
    throw new Error(`Failed to refresh token: ${tokens.error_description || tokens.error}`);
  }

  const newExpiresAt = new Date(Date.now() + tokens.expires_in * 1000).toISOString();

  // Encrypt the new access token
  const { data: encryptedNewToken } = await supabaseAdmin.rpc('encrypt_oauth_token', {
    _token: tokens.access_token,
    _user_id: userId
  });

  await supabaseAdmin
    .from('google_calendar_connections')
    .update({
      access_token_encrypted: encryptedNewToken,
      access_token: null, // Clear any plain text
      token_expires_at: newExpiresAt,
    })
    .eq('id', connection.id);

  return tokens.access_token;
}

// Delay utility for rate limiting
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Strip emoji prefixes from event titles to avoid stacking on re-sync.
 * Removes leading emoji sequences like "📌 📌 📌 📅 " or "📸 " etc.
 */
function stripEmojiPrefix(title: string): string {
  // Remove leading emoji + space sequences (common emojis used in sync)
  return title.replace(/^(?:[\u{1F4CC}\u{1F4F8}\u{1F3AC}\u{1F4C5}\u{1F4CD}]\s*)+/u, '').trim();
}

// Create or update Google Calendar event with rate limiting and retry
async function upsertGoogleEvent(
  accessToken: string,
  calendarId: string,
  event: {
    id?: string;
    summary: string;
    description?: string;
    start: { dateTime?: string; date?: string; timeZone?: string };
    end: { dateTime?: string; date?: string; timeZone?: string };
    location?: string;
  },
  existingEventId?: string,
  maxRetries = 3
): Promise<{ id: string }> {
  const url = existingEventId
    ? `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events/${existingEventId}`
    : `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events`;

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    console.log(`Upserting event to Google Calendar (attempt ${attempt + 1})`);

    const response = await fetch(url, {
      method: existingEventId ? 'PUT' : 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(event),
    });

    if (response.ok) {
      return await response.json();
    }

    const errorBody = await response.text();
    console.error(`Google Calendar API error (${response.status}):`, errorBody);
    
    // Handle rate limit (429 or 403 with rateLimitExceeded) with exponential backoff
    if ((response.status === 429 || (response.status === 403 && errorBody.includes('rateLimitExceeded'))) && attempt < maxRetries - 1) {
      const waitTime = Math.pow(2, attempt + 2) * 1000; // 4s, 8s, 16s
      console.log(`Rate limited, waiting ${waitTime}ms before retry...`);
      await delay(waitTime);
      continue;
    }
    
    let errorMessage = 'Unknown error';
    try {
      const errorJson = JSON.parse(errorBody);
      errorMessage = errorJson.error?.message || errorJson.error || errorMessage;
    } catch {
      errorMessage = errorBody.substring(0, 200);
    }
    
    throw new Error(`Google Calendar API error: ${errorMessage}`);
  }

  throw new Error('Max retries exceeded for Google Calendar API');
}

// Delete Google Calendar event
async function deleteGoogleEvent(accessToken: string, calendarId: string, eventId: string): Promise<void> {
  const url = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events/${eventId}`;
  
  await fetch(url, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
    },
  });
}

// Fetch events from Google Calendar
async function fetchGoogleEvents(
  accessToken: string,
  calendarId: string,
  timeMin: string,
  timeMax: string
): Promise<any[]> {
  const url = new URL(`https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(calendarId)}/events`);
  url.searchParams.set('timeMin', timeMin);
  url.searchParams.set('timeMax', timeMax);
  url.searchParams.set('singleEvents', 'true');
  url.searchParams.set('orderBy', 'startTime');
  url.searchParams.set('maxResults', '250');

  const response = await fetch(url.toString(), {
    headers: {
      'Authorization': `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(`Failed to fetch events: ${error.error?.message}`);
  }

  const data = await response.json();
  return data.items || [];
}

/**
 * Format errors for storage (limit count and use newlines for readability)
 */
function formatSyncErrors(errors: string[], maxErrors = 10): string | null {
  if (errors.length === 0) return null;
  
  const displayed = errors.slice(0, maxErrors);
  const remaining = errors.length - maxErrors;
  
  let result = displayed.join('\n');
  if (remaining > 0) {
    result += `\n\n(+${remaining} erros adicionais)`;
  }
  
  return result;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return new Response(JSON.stringify({ error: 'No authorization header' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const { action, workspaceId } = await req.json();
    const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    // Validate JWT using signing-keys compatible method
    const supabaseAuthed = createClient(SUPABASE_URL, Deno.env.get('SUPABASE_ANON_KEY')!, {
      global: {
        headers: {
          Authorization: authHeader,
        },
      },
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });

    const token = authHeader.replace('Bearer ', '');
    const { data, error: claimsError } = await supabaseAuthed.auth.getClaims(token);

    if (claimsError || !data?.claims?.sub) {
      return new Response(JSON.stringify({ error: 'Invalid token' }), {
        status: 401,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const userId = data.claims.sub as string;

    // Caller must be an active member of the requested workspace
    const { data: wsMember } = await supabaseAdmin
      .from('workspace_members')
      .select('id')
      .eq('user_id', userId)
      .eq('workspace_id', workspaceId)
      .eq('is_active', true)
      .maybeSingle();
    if (!workspaceId || !wsMember) {
      return new Response(JSON.stringify({ error: 'Forbidden' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Get connection
    const { data: connection, error: connError } = await supabaseAdmin
      .from('google_calendar_connections')
      .select('*')
      .eq('user_id', userId)
      .eq('workspace_id', workspaceId)
      .single();

    if (connError || !connection || !connection.is_connected) {
      return new Response(JSON.stringify({ error: 'Not connected to Google Calendar' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Refresh token if needed (now passes userId for decryption)
    const accessToken = await refreshTokenIfNeeded(connection, supabaseAdmin, userId);

    // Action: Full sync
    if (action === 'sync') {
      const results = { synced: 0, errors: [] as string[] };
      const calendarId = 'primary'; // server-selected; never trust stored calendar_id

      // Get projects to sync (only recent ones to avoid rate limits)
      const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
      const { data: projects } = await supabaseAdmin
        .from('projects')
        .select('id, name, shoot_date, shoot_start_time, shoot_end_time, delivery_date, clients(name), google_meet_url')
        .eq('workspace_id', workspaceId)
        .eq('is_delivered', false)
        .or(`updated_at.gte.${yesterday},shoot_date.gte.${new Date().toISOString().split('T')[0]}`)
        .limit(20);

      // Get existing sync logs
      const { data: syncLogs } = await supabaseAdmin
        .from('google_calendar_sync_log')
        .select('entity_type, entity_id, google_event_id')
        .eq('connection_id', connection.id);

      const syncLogMap = new Map(
        syncLogs?.map(log => [`${log.entity_type}:${log.entity_id}`, log.google_event_id]) || []
      );

      for (const project of projects || []) {
        const clientName = Array.isArray(project.clients) 
          ? project.clients[0]?.name 
          : (project.clients as any)?.name;

        // Sync shoot dates
        if (connection.sync_shoots && project.shoot_date) {
          try {
            const startDate = project.shoot_date;
            // Normalize times to HH:mm:ss format
            const rawStartTime = normalizeTimeToHHMMSS(project.shoot_start_time, '09:00:00');
            const rawEndTime = normalizeTimeToHHMMSS(project.shoot_end_time, '18:00:00');
            // Ensure end time is after start time
            const endTime = ensureValidEndTime(rawStartTime, rawEndTime);
            
            console.log(`Shoot ${project.name}: date=${startDate}, startTime=${rawStartTime}, endTime=${endTime}`);
            
            const event = {
              summary: `📸 ${project.name}`,
              description: `Captação para ${clientName || 'Cliente'}\n\nGerido por WillFlow`,
              start: {
                dateTime: `${startDate}T${rawStartTime}`,
                timeZone: 'Europe/Lisbon',
              },
              end: {
                dateTime: `${startDate}T${endTime}`,
                timeZone: 'Europe/Lisbon',
              },
            };

            const existingEventId = syncLogMap.get(`project_shoot:${project.id}`);
            const result = await upsertGoogleEvent(accessToken, calendarId, event, existingEventId);

            // Update sync log
            await supabaseAdmin
              .from('google_calendar_sync_log')
              .upsert({
                connection_id: connection.id,
                entity_type: 'project_shoot',
                entity_id: project.id,
                google_event_id: result.id,
                last_synced_at: new Date().toISOString(),
              }, {
                onConflict: 'connection_id,entity_type,entity_id',
              });

            results.synced++;
            // Rate limiting delay between API calls
            await delay(500);
          } catch (e: any) {
            console.error(`Error syncing shoot for ${project.name}:`, e.message);
            results.errors.push(`Shoot "${project.name}": ${e.message}`);
          }
        }

        // Sync delivery dates (all-day events)
        if (connection.sync_deliveries && project.delivery_date) {
          try {
            // For all-day events, Google Calendar requires end.date to be the day AFTER
            const startDate = project.delivery_date;
            const endDate = getNextDay(project.delivery_date);
            
            console.log(`Delivery ${project.name}: start=${startDate}, end=${endDate} (all-day)`);
            
            const event = {
              summary: `🎬 Entrega: ${project.name}`,
              description: `Entrega para ${clientName || 'Cliente'}\n\nGerido por WillFlow`,
              start: {
                date: startDate,
              },
              end: {
                date: endDate,
              },
            };

            const existingEventId = syncLogMap.get(`project_delivery:${project.id}`);
            const result = await upsertGoogleEvent(accessToken, calendarId, event, existingEventId);

            await supabaseAdmin
              .from('google_calendar_sync_log')
              .upsert({
                connection_id: connection.id,
                entity_type: 'project_delivery',
                entity_id: project.id,
                google_event_id: result.id,
                last_synced_at: new Date().toISOString(),
              }, {
                onConflict: 'connection_id,entity_type,entity_id',
              });

            results.synced++;
            
            // Rate limiting delay between API calls
            await delay(500);
          } catch (e: any) {
            console.error(`Error syncing delivery for ${project.name}:`, e.message);
            results.errors.push(`Entrega "${project.name}": ${e.message}`);
          }
        }
      }

      // Sync calendar events (limit to recent/upcoming to avoid rate limits)
      if (connection.sync_events || connection.sync_meetings) {
        const todayStr = new Date().toISOString().split('T')[0];
        const { data: calendarEvents } = await supabaseAdmin
          .from('calendar_events')
          .select('*')
          .eq('workspace_id', workspaceId)
          // Private events are only synced to their creator's own calendar
          .or(`is_private.is.null,is_private.eq.false,created_by.eq.${userId}`)
          .gte('start_at', `${todayStr}T00:00:00`)
          .order('start_at', { ascending: true })
          .limit(50);

        for (const calEvent of calendarEvents || []) {
          if (calEvent.event_type === 'meeting' && !connection.sync_meetings) continue;
          if (calEvent.event_type !== 'meeting' && !connection.sync_events) continue;

          try {
            const cleanTitle = stripEmojiPrefix(calEvent.title);
            const event: any = {
              summary: `${calEvent.event_type === 'meeting' ? '📅' : '📌'} ${cleanTitle}`,
              description: calEvent.description || 'Gerido por WillFlow',
            };

            if (calEvent.all_day) {
              const dateStr = calEvent.start_at.split('T')[0];
              const endDateStr = getNextDay(dateStr);
              event.start = { date: dateStr };
              event.end = { date: endDateStr };
            } else {
              event.start = { dateTime: calEvent.start_at, timeZone: 'Europe/Lisbon' };
              event.end = { dateTime: calEvent.end_at || calEvent.start_at, timeZone: 'Europe/Lisbon' };
            }

            if (calEvent.location) {
              event.location = calEvent.location;
            }

            // IMPORTANT: Use the event's own google_event_id first (set by create-google-meet),
            // then fall back to sync log. This prevents creating duplicate Google events.
            const existingEventId = calEvent.google_event_id || syncLogMap.get(`calendar_event:${calEvent.id}`);
            const result = await upsertGoogleEvent(accessToken, calendarId, event, existingEventId);

            await supabaseAdmin
              .from('google_calendar_sync_log')
              .upsert({
                connection_id: connection.id,
                entity_type: 'calendar_event',
                entity_id: calEvent.id,
                google_event_id: result.id,
                last_synced_at: new Date().toISOString(),
              }, {
                onConflict: 'connection_id,entity_type,entity_id',
              });

            results.synced++;
            
            // Rate limiting delay between API calls (500ms to stay well under quota)
            await delay(500);
          } catch (e: any) {
            console.error(`Error syncing event ${calEvent.id}:`, e.message);
            results.errors.push(`Evento "${calEvent.title}": ${e.message}`);
          }
        }
      }

      // Update last sync time with formatted errors
      await supabaseAdmin
        .from('google_calendar_connections')
        .update({
          last_sync_at: new Date().toISOString(),
          sync_error: formatSyncErrors(results.errors),
        })
        .eq('id', connection.id);

      console.log(`Sync completed: ${results.synced} synced, ${results.errors.length} errors`);

      return new Response(JSON.stringify(results), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Action: Import from Google (fetch and insert external events)
    if (action === 'import') {
      if (!connection.import_from_google) {
        return new Response(JSON.stringify({ error: 'Import from Google is disabled' }), {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }

      const calendarId = 'primary'; // server-selected; never trust stored calendar_id
      const now = new Date();
      const timeMin = now.toISOString();
      const timeMax = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000).toISOString(); // 90 days ahead

      const googleEvents = await fetchGoogleEvents(accessToken, calendarId, timeMin, timeMax);
      
      // Filter out events already synced from WillFlow
      const externalEvents = googleEvents.filter(e => 
        !e.description?.includes('Gerido por WillFlow')
      );

      let imported = 0;
      let updated = 0;
      const importErrors: string[] = [];

      for (const gEvent of externalEvents) {
        try {
          const isAllDay = !!gEvent.start?.date;
          const startAt = gEvent.start?.dateTime || `${gEvent.start?.date}T00:00:00`;
          const endAt = gEvent.end?.dateTime || (gEvent.end?.date ? `${gEvent.end.date}T23:59:59` : startAt);

          const cleanTitle = stripEmojiPrefix(gEvent.summary || 'Evento do Google');

          const eventData = {
            workspace_id: workspaceId,
            title: cleanTitle,
            description: gEvent.description || null,
            start_at: startAt,
            end_at: endAt,
            all_day: isAllDay,
            location: gEvent.location || null,
            event_type: 'event',
            google_event_id: gEvent.id,
            created_by: userId,
            is_private: true,
          };

          // Use upsert: if google_event_id already exists in this workspace, update it
          const { data: existing } = await supabaseAdmin
            .from('calendar_events')
            .select('id')
            .eq('google_event_id', gEvent.id)
            .eq('workspace_id', workspaceId)
            .eq('created_by', userId)
            .maybeSingle();

          if (existing) {
            const { error } = await supabaseAdmin
              .from('calendar_events')
              .update({
                title: cleanTitle,
                description: eventData.description,
                start_at: eventData.start_at,
                end_at: eventData.end_at,
                all_day: eventData.all_day,
                location: eventData.location,
              })
              .eq('id', existing.id)
              .eq('created_by', userId);

            if (error) throw error;
            updated++;
          } else {
            const { error } = await supabaseAdmin
              .from('calendar_events')
              .insert(eventData);

            if (error) throw error;
            imported++;
          }
        } catch (e: any) {
          console.error('Error importing Google event:', e.message);
          importErrors.push(`"${gEvent.summary}": ${e.message}`);
        }
      }

      console.log(`Import completed: ${imported} imported, ${updated} updated, ${importErrors.length} errors`);

      return new Response(JSON.stringify({ 
        imported,
        updated,
        total: externalEvents.length,
        errors: importErrors,
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    return new Response(JSON.stringify({ error: 'Unknown action' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error: unknown) {
    console.error('Sync error:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return new Response(JSON.stringify({ error: message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
