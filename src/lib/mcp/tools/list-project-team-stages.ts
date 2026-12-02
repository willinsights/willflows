import { defineTool, ToolError } from '@lovable.dev/mcp-js';
import { z } from 'zod';
import { requireWorkspaceAccess } from '../supabase';

export default defineTool({
  name: 'list_project_team_stages',
  title: 'List project teams and card stages',
  description: 'Read, for a bounded page of projects in an authorized studio, the current Kanban stage of each card (capture and editing) and who is assigned to capture and editing, without any pay values.',
  inputSchema: {
    workspace_id: z.string().uuid().describe('Studio ID returned by list_workspaces.'),
    delivered: z.boolean().optional().describe('Filter to delivered projects when true or active projects when false.'),
    limit: z.number().int().min(1).max(30).default(20).describe('Maximum number of projects, from 1 to 30.'),
    offset: z.number().int().min(0).max(10000).default(0).describe('Pagination offset, from 0 to 10000.'),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ workspace_id, delivered, limit, offset }, ctx) => {
    const db = await requireWorkspaceAccess(ctx, workspace_id);
    const { data: permitted, error: permissionError } = await db.rpc('has_workspace_permission', { _user_id: ctx.getUserId(), _workspace_id: workspace_id, _permission_key: 'projects.view' });
    if (permissionError || !permitted) throw new ToolError('Project viewing is not permitted for this account');
    const { data: cols, error: colError } = await db.from('kanban_columns').select('id,name,phase,is_final').eq('workspace_id', workspace_id);
    if (colError) throw new ToolError('Unable to read Kanban stages');
    const colMap = new Map((cols ?? []).map(c => [String(c.id), { name: String(c.name), phase: String(c.phase), is_final: Boolean(c.is_final) }]));
    let query = db.from('projects').select('id,name,project_code,is_delivered,current_phase,captacao_column_id,edicao_column_id').eq('workspace_id', workspace_id);
    if (delivered !== undefined) query = query.eq('is_delivered', delivered);
    const { data, error } = await query.order('created_at', { ascending: false }).order('id').range(offset, offset + limit - 1);
    if (error) throw new ToolError('Unable to read projects');
    const rows = data ?? [];
    const rosters = await Promise.all(rows.map(r => db.rpc('get_project_team_roster', { _project_id: r.id })));
    const userIds = [...new Set(rosters.flatMap(r => (r.data ?? []).map((m: { user_id: string | null }) => m.user_id).filter((v): v is string => !!v)))];
    const names = new Map<string, string>();
    if (userIds.length) {
      const { data: profiles } = await db.from('profiles').select('id,full_name').in('id', userIds);
      for (const p of profiles ?? []) names.set(String(p.id), String(p.full_name ?? ''));
    }
    const stage = (id: unknown) => { const c = id ? colMap.get(String(id)) : undefined; return c ? { name: c.name, is_final: c.is_final } : null; };
    const projects = rows.map((row, i) => ({
      id: String(row.id), name: String(row.name), project_code: row.project_code as string | null,
      is_delivered: Boolean(row.is_delivered), current_phase: row.current_phase as string | null,
      capture_stage: stage(row.captacao_column_id), editing_stage: stage(row.edicao_column_id),
      team_available: !rosters[i].error,
      team: (rosters[i].data ?? []).map((m: { user_id: string | null; phase: string; is_external: boolean; external_name: string | null }) => ({
        phase: String(m.phase), is_external: Boolean(m.is_external),
        name: m.is_external ? (m.external_name ?? '') : (m.user_id ? names.get(m.user_id) ?? '' : ''),
      })),
    }));
    return { content: [{ type: 'text', text: JSON.stringify(projects) }], structuredContent: { projects, offset, limit } };
  },
});
