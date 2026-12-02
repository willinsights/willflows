export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      activity_log: {
        Row: {
          action: string
          created_at: string
          details: Json | null
          entity_id: string
          entity_type: string
          id: string
          user_id: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          details?: Json | null
          entity_id: string
          entity_type: string
          id?: string
          user_id?: string | null
          workspace_id: string
        }
        Update: {
          action?: string
          created_at?: string
          details?: Json | null
          entity_id?: string
          entity_type?: string
          id?: string
          user_id?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "activity_log_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_audit_log: {
        Row: {
          action: string
          admin_user_id: string
          created_at: string | null
          details: Json | null
          id: string
          ip_address: string | null
          target_id: string
          target_type: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          admin_user_id: string
          created_at?: string | null
          details?: Json | null
          id?: string
          ip_address?: string | null
          target_id: string
          target_type: string
          user_agent?: string | null
        }
        Update: {
          action?: string
          admin_user_id?: string
          created_at?: string | null
          details?: Json | null
          id?: string
          ip_address?: string | null
          target_id?: string
          target_type?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_audit_log_admin_user_id_fkey"
            columns: ["admin_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "admin_audit_log_admin_user_id_fkey"
            columns: ["admin_user_id"]
            isOneToOne: false
            referencedRelation: "profiles_full"
            referencedColumns: ["id"]
          },
        ]
      }
      automation_execution_log: {
        Row: {
          action_type: string
          automation_id: string | null
          error_message: string | null
          executed_at: string
          id: string
          project_id: string
          recipients: NonNullable<Json>
          status: string
          trigger_type: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          action_type: string
          automation_id?: string | null
          error_message?: string | null
          executed_at?: string
          id?: string
          project_id: string
          recipients?: NonNullable<Json>
          status?: string
          trigger_type: string
          workspace_id: string
        }
        Update: {
          action_type?: string
          automation_id?: string | null
          error_message?: string | null
          executed_at?: string
          id?: string
          project_id?: string
          recipients?: NonNullable<Json>
          status?: string
          trigger_type?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "automation_execution_log_automation_id_fkey"
            columns: ["automation_id"]
            isOneToOne: false
            referencedRelation: "workflow_automations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "automation_execution_log_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "automation_execution_log_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "automation_execution_log_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_project_profit"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "automation_execution_log_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      automation_jobs: {
        Row: {
          attempts: number
          created_at: string
          created_by: string | null
          event_type: string
          finished_at: string | null
          id: string
          last_error: string | null
          max_attempts: number
          next_run_at: string
          payload: NonNullable<Json>
          started_at: string | null
          status: Database["public"]["Enums"]["automation_job_status"]
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          created_by?: string | null
          event_type: string
          finished_at?: string | null
          id?: string
          last_error?: string | null
          max_attempts?: number
          next_run_at?: string
          payload?: NonNullable<Json>
          started_at?: string | null
          status?: Database["public"]["Enums"]["automation_job_status"]
          updated_at?: string
          workspace_id: string
        }
        Update: {
          attempts?: number
          created_at?: string
          created_by?: string | null
          event_type?: string
          finished_at?: string | null
          id?: string
          last_error?: string | null
          max_attempts?: number
          next_run_at?: string
          payload?: NonNullable<Json>
          started_at?: string | null
          status?: Database["public"]["Enums"]["automation_job_status"]
          updated_at?: string
          workspace_id?: string
        }
        Relationships: []
      }
      automation_recipient_groups: {
        Row: {
          created_at: string
          id: string
          members: NonNullable<Json>
          name: string
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          members?: NonNullable<Json>
          name: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          id?: string
          members?: NonNullable<Json>
          name?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "automation_recipient_groups_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      beta_invite_tokens: {
        Row: {
          created_at: string | null
          email: string | null
          expires_at: string | null
          id: string
          notes: string | null
          token: string
          used_at: string | null
          used_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email?: string | null
          expires_at?: string | null
          id?: string
          notes?: string | null
          token?: string
          used_at?: string | null
          used_by?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string | null
          expires_at?: string | null
          id?: string
          notes?: string | null
          token?: string
          used_at?: string | null
          used_by?: string | null
        }
        Relationships: []
      }
      beta_waitlist: {
        Row: {
          company: string | null
          created_at: string | null
          email: string
          id: string
          invite_token_id: string | null
          invited_at: string | null
          name: string | null
          notes: string | null
          source: string | null
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string | null
          email: string
          id?: string
          invite_token_id?: string | null
          invited_at?: string | null
          name?: string | null
          notes?: string | null
          source?: string | null
        }
        Update: {
          company?: string | null
          created_at?: string | null
          email?: string
          id?: string
          invite_token_id?: string | null
          invited_at?: string | null
          name?: string | null
          notes?: string | null
          source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "beta_waitlist_invite_token_id_fkey"
            columns: ["invite_token_id"]
            isOneToOne: false
            referencedRelation: "beta_invite_tokens"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_auto_settings: {
        Row: {
          articles_per_day: number | null
          auto_publish: boolean | null
          created_at: string | null
          id: string
          is_enabled: boolean | null
          last_run_at: string | null
          next_run_at: string | null
          preferred_categories: string[] | null
          preferred_topics: string[] | null
          schedule_hour: number | null
          schedule_minute: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          articles_per_day?: number | null
          auto_publish?: boolean | null
          created_at?: string | null
          id?: string
          is_enabled?: boolean | null
          last_run_at?: string | null
          next_run_at?: string | null
          preferred_categories?: string[] | null
          preferred_topics?: string[] | null
          schedule_hour?: number | null
          schedule_minute?: number | null
          updated_at?: string | null
        }
        Update: {
          articles_per_day?: number | null
          auto_publish?: boolean | null
          created_at?: string | null
          id?: string
          is_enabled?: boolean | null
          last_run_at?: string | null
          next_run_at?: string | null
          preferred_categories?: string[] | null
          preferred_topics?: string[] | null
          schedule_hour?: number | null
          schedule_minute?: number | null
          updated_at?: string | null
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          author_name: string
          category: string | null
          content: string
          cover_image: string | null
          cover_image_credit: string | null
          cover_image_source: string | null
          created_at: string | null
          excerpt: string | null
          id: string
          is_published: boolean | null
          published_at: string | null
          slug: string
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          author_name: string
          category?: string | null
          content: string
          cover_image?: string | null
          cover_image_credit?: string | null
          cover_image_source?: string | null
          created_at?: string | null
          excerpt?: string | null
          id?: string
          is_published?: boolean | null
          published_at?: string | null
          slug: string
          title: string
          updated_at?: string | null
        }
        Update: {
          author_name?: string
          category?: string | null
          content?: string
          cover_image?: string | null
          cover_image_credit?: string | null
          cover_image_source?: string | null
          created_at?: string | null
          excerpt?: string | null
          id?: string
          is_published?: boolean | null
          published_at?: string | null
          slug?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      blog_share_analytics: {
        Row: {
          id: string
          platform: string
          post_id: string
          referrer: string | null
          shared_at: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          platform: string
          post_id: string
          referrer?: string | null
          shared_at?: string
          user_agent?: string | null
        }
        Update: {
          id?: string
          platform?: string
          post_id?: string
          referrer?: string | null
          shared_at?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "blog_share_analytics_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "blog_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_views: {
        Row: {
          created_at: string
          id: string
          post_id: string
          referrer: string | null
          session_id: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          post_id: string
          referrer?: string | null
          session_id: string
          user_agent?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          post_id?: string
          referrer?: string | null
          session_id?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "blog_views_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "blog_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      calendar_events: {
        Row: {
          all_day: boolean
          attendees_emails: string[] | null
          created_at: string
          created_by: string | null
          description: string | null
          end_at: string | null
          event_type: string
          google_event_id: string | null
          id: string
          is_private: boolean
          location: string | null
          outlook_event_id: string | null
          project_id: string | null
          start_at: string
          task_id: string | null
          title: string
          updated_at: string
          video_call_url: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          all_day?: boolean
          attendees_emails?: string[] | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_at?: string | null
          event_type?: string
          google_event_id?: string | null
          id?: string
          is_private?: boolean
          location?: string | null
          outlook_event_id?: string | null
          project_id?: string | null
          start_at: string
          task_id?: string | null
          title: string
          updated_at?: string
          video_call_url?: string | null
          workspace_id: string
        }
        Update: {
          all_day?: boolean
          attendees_emails?: string[] | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          end_at?: string | null
          event_type?: string
          google_event_id?: string | null
          id?: string
          is_private?: boolean
          location?: string | null
          outlook_event_id?: string | null
          project_id?: string | null
          start_at?: string
          task_id?: string | null
          title?: string
          updated_at?: string
          video_call_url?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "calendar_events_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_events_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_events_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_project_profit"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_events_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "calendar_events_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      cambio: {
        Row: {
          created_at: string
          de: string
          id: string
          para: string
          taxa: number
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          de: string
          id?: string
          para: string
          taxa?: number
          updated_at?: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          de?: string
          id?: string
          para?: string
          taxa?: number
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cambio_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          color: string | null
          created_at: string
          id: string
          name: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          id?: string
          name: string
          workspace_id: string
        }
        Update: {
          color?: string | null
          created_at?: string
          id?: string
          name?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "categories_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      client_communications: {
        Row: {
          client_id: string
          contact_date: string
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          meet_url: string | null
          subject: string
          type: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          contact_date?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          meet_url?: string | null
          subject: string
          type?: string
          workspace_id: string
        }
        Update: {
          client_id?: string
          contact_date?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          meet_url?: string | null
          subject?: string
          type?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_communications_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_communications_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      client_notes: {
        Row: {
          client_id: string
          content: string
          created_at: string
          created_by: string | null
          id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          content: string
          created_at?: string
          created_by?: string | null
          id?: string
          workspace_id: string
        }
        Update: {
          client_id?: string
          content?: string
          created_at?: string
          created_by?: string | null
          id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_notes_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_notes_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          address: string | null
          city: string | null
          company: string | null
          converted_at: string | null
          country: string | null
          created_at: string
          email: string | null
          estimated_value: number | null
          id: string
          is_active: boolean
          last_contact_at: string | null
          lead_source: string | null
          lead_status: Database["public"]["Enums"]["lead_status"] | null
          lost_reason: string | null
          name: string
          next_follow_up: string | null
          nif: string | null
          notes: string | null
          phone: string | null
          postal_code: string | null
          search_company: string | null
          search_name: string | null
          tags: string[] | null
          updated_at: string
          vat_exempt: boolean
          vat_number: string | null
          vat_rate_override: number | null
          vat_regime_override: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          city?: string | null
          company?: string | null
          converted_at?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          estimated_value?: number | null
          id?: string
          is_active?: boolean
          last_contact_at?: string | null
          lead_source?: string | null
          lead_status?: Database["public"]["Enums"]["lead_status"] | null
          lost_reason?: string | null
          name: string
          next_follow_up?: string | null
          nif?: string | null
          notes?: string | null
          phone?: string | null
          postal_code?: string | null
          search_company?: never
          search_name?: never
          tags?: string[] | null
          updated_at?: string
          vat_exempt?: boolean
          vat_number?: string | null
          vat_rate_override?: number | null
          vat_regime_override?: string | null
          workspace_id: string
        }
        Update: {
          address?: string | null
          city?: string | null
          company?: string | null
          converted_at?: string | null
          country?: string | null
          created_at?: string
          email?: string | null
          estimated_value?: number | null
          id?: string
          is_active?: boolean
          last_contact_at?: string | null
          lead_source?: string | null
          lead_status?: Database["public"]["Enums"]["lead_status"] | null
          lost_reason?: string | null
          name?: string
          next_follow_up?: string | null
          nif?: string | null
          notes?: string | null
          phone?: string | null
          postal_code?: string | null
          search_company?: never
          search_name?: never
          tags?: string[] | null
          updated_at?: string
          vat_exempt?: boolean
          vat_number?: string | null
          vat_rate_override?: number | null
          vat_regime_override?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "clients_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      closed_months: {
        Row: {
          closed_at: string
          closed_by: string | null
          month: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          closed_at?: string
          closed_by?: string | null
          month: string
          workspace_id: string
        }
        Update: {
          closed_at?: string
          closed_by?: string | null
          month?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "closed_months_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      closing_items: {
        Row: {
          amount_snapshot: number
          closing_id: string
          created_at: string
          id: string
          kind: string
          project_id: string
          team_payment_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_snapshot?: number
          closing_id: string
          created_at?: string
          id?: string
          kind: string
          project_id: string
          team_payment_id?: string | null
        }
        Update: {
          amount_snapshot?: number
          closing_id?: string
          created_at?: string
          id?: string
          kind?: string
          project_id?: string
          team_payment_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "closing_items_closing_id_fkey"
            columns: ["closing_id"]
            isOneToOne: false
            referencedRelation: "closings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "closing_items_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "closing_items_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "closing_items_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_project_profit"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "closing_items_team_payment_id_fkey"
            columns: ["team_payment_id"]
            isOneToOne: false
            referencedRelation: "project_team"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "closing_items_team_payment_id_fkey"
            columns: ["team_payment_id"]
            isOneToOne: false
            referencedRelation: "v_collaborator_payments"
            referencedColumns: ["team_id"]
          },
        ]
      }
      closings: {
        Row: {
          client_id: string | null
          created_at: string
          created_by: string
          id: string
          label: string
          notes: string | null
          received_at: string | null
          reconciliation: Json | null
          status: string
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          created_at?: string
          created_by: string
          id?: string
          label?: string
          notes?: string | null
          received_at?: string | null
          reconciliation?: Json | null
          status?: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          client_id?: string | null
          created_at?: string
          created_by?: string
          id?: string
          label?: string
          notes?: string | null
          received_at?: string | null
          reconciliation?: Json | null
          status?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "closings_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "closings_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_templates: {
        Row: {
          category: string | null
          content: string
          created_at: string | null
          created_by: string | null
          description: string | null
          id: string
          is_default: boolean | null
          name: string
          placeholders: Json | null
          updated_at: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          content: string
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_default?: boolean | null
          name: string
          placeholders?: Json | null
          updated_at?: string | null
          workspace_id: string
        }
        Update: {
          category?: string | null
          content?: string
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          id?: string
          is_default?: boolean | null
          name?: string
          placeholders?: Json | null
          updated_at?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contract_templates_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      contract_views: {
        Row: {
          contract_id: string
          id: string
          ip_address: string | null
          user_agent: string | null
          viewed_at: string | null
        }
        ComputedFields: never
        Insert: {
          contract_id: string
          id?: string
          ip_address?: string | null
          user_agent?: string | null
          viewed_at?: string | null
        }
        Update: {
          contract_id?: string
          id?: string
          ip_address?: string | null
          user_agent?: string | null
          viewed_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contract_views_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      contracts: {
        Row: {
          client_id: string
          client_signature_data: string | null
          client_signed_ip: string | null
          client_signed_name: string | null
          client_signed_user_agent: string | null
          content: string
          created_at: string | null
          created_by: string | null
          expires_at: string | null
          id: string
          payment_terms: string | null
          project_id: string | null
          sent_at: string | null
          signature_token: string | null
          signed_at: string | null
          status: Database["public"]["Enums"]["contract_status"]
          template_id: string | null
          title: string
          total_value: number | null
          updated_at: string | null
          viewed_at: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          client_signature_data?: string | null
          client_signed_ip?: string | null
          client_signed_name?: string | null
          client_signed_user_agent?: string | null
          content: string
          created_at?: string | null
          created_by?: string | null
          expires_at?: string | null
          id?: string
          payment_terms?: string | null
          project_id?: string | null
          sent_at?: string | null
          signature_token?: string | null
          signed_at?: string | null
          status?: Database["public"]["Enums"]["contract_status"]
          template_id?: string | null
          title: string
          total_value?: number | null
          updated_at?: string | null
          viewed_at?: string | null
          workspace_id: string
        }
        Update: {
          client_id?: string
          client_signature_data?: string | null
          client_signed_ip?: string | null
          client_signed_name?: string | null
          client_signed_user_agent?: string | null
          content?: string
          created_at?: string | null
          created_by?: string | null
          expires_at?: string | null
          id?: string
          payment_terms?: string | null
          project_id?: string | null
          sent_at?: string | null
          signature_token?: string | null
          signed_at?: string | null
          status?: Database["public"]["Enums"]["contract_status"]
          template_id?: string | null
          title?: string
          total_value?: number | null
          updated_at?: string | null
          viewed_at?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "contracts_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_project_profit"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_template_id_fkey"
            columns: ["template_id"]
            isOneToOne: false
            referencedRelation: "contract_templates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      conversation_members: {
        Row: {
          conversation_id: string
          id: string
          is_active: boolean | null
          is_muted: boolean | null
          is_pinned: boolean | null
          joined_at: string | null
          last_read_at: string | null
          role: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          conversation_id: string
          id?: string
          is_active?: boolean | null
          is_muted?: boolean | null
          is_pinned?: boolean | null
          joined_at?: string | null
          last_read_at?: string | null
          role?: string | null
          user_id: string
        }
        Update: {
          conversation_id?: string
          id?: string
          is_active?: boolean | null
          is_muted?: boolean | null
          is_pinned?: boolean | null
          joined_at?: string | null
          last_read_at?: string | null
          role?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversation_members_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      conversations: {
        Row: {
          created_at: string | null
          created_by: string | null
          id: string
          is_archived: boolean | null
          is_private: boolean | null
          name: string | null
          project_id: string | null
          type: Database["public"]["Enums"]["conversation_type"]
          updated_at: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_archived?: boolean | null
          is_private?: boolean | null
          name?: string | null
          project_id?: string | null
          type: Database["public"]["Enums"]["conversation_type"]
          updated_at?: string | null
          workspace_id: string
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          id?: string
          is_archived?: boolean | null
          is_private?: boolean | null
          name?: string | null
          project_id?: string | null
          type?: Database["public"]["Enums"]["conversation_type"]
          updated_at?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversations_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversations_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversations_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_project_profit"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversations_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      estudio_diarias: {
        Row: {
          ano: number | null
          colaborador: string
          created_at: string
          data: string
          id: string
          notas: string | null
          tipo: string
          updated_at: string
          valor: number
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          ano?: number | null
          colaborador: string
          created_at?: string
          data: string
          id?: string
          notas?: string | null
          tipo?: string
          updated_at?: string
          valor?: number
          workspace_id: string
        }
        Update: {
          ano?: number | null
          colaborador?: string
          created_at?: string
          data?: string
          id?: string
          notas?: string | null
          tipo?: string
          updated_at?: string
          valor?: number
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "estudio_diarias_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      event_attendees: {
        Row: {
          created_at: string
          event_id: string
          id: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id: string
          id?: string
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          event_id?: string
          id?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_attendees_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "calendar_events"
            referencedColumns: ["id"]
          },
        ]
      }
      export_jobs: {
        Row: {
          completed_at: string | null
          created_at: string
          error: string | null
          file_url: string | null
          filters: Json | null
          format: string
          id: string
          report_type: string
          status: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          error?: string | null
          file_url?: string | null
          filters?: Json | null
          format: string
          id?: string
          report_type: string
          status?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          error?: string | null
          file_url?: string | null
          filters?: Json | null
          format?: string
          id?: string
          report_type?: string
          status?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "export_jobs_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      feedback: {
        Row: {
          assigned_to: string | null
          created_at: string | null
          description: string
          id: string
          page_url: string | null
          priority: string | null
          screenshot_url: string | null
          status: string | null
          tags: string[] | null
          title: string
          type: string
          updated_at: string | null
          user_agent: string | null
          user_id: string
          workspace_id: string | null
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          created_at?: string | null
          description: string
          id?: string
          page_url?: string | null
          priority?: string | null
          screenshot_url?: string | null
          status?: string | null
          tags?: string[] | null
          title: string
          type: string
          updated_at?: string | null
          user_agent?: string | null
          user_id: string
          workspace_id?: string | null
        }
        Update: {
          assigned_to?: string | null
          created_at?: string | null
          description?: string
          id?: string
          page_url?: string | null
          priority?: string | null
          screenshot_url?: string | null
          status?: string | null
          tags?: string[] | null
          title?: string
          type?: string
          updated_at?: string | null
          user_agent?: string | null
          user_id?: string
          workspace_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "feedback_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "feedback_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "feedback_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      followups: {
        Row: {
          assigned_to: string
          created_at: string | null
          created_by: string
          done_at: string | null
          due_at: string | null
          id: string
          message_id: string
          note: string | null
          status: Database["public"]["Enums"]["followup_status"] | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_to: string
          created_at?: string | null
          created_by: string
          done_at?: string | null
          due_at?: string | null
          id?: string
          message_id: string
          note?: string | null
          status?: Database["public"]["Enums"]["followup_status"] | null
          workspace_id: string
        }
        Update: {
          assigned_to?: string
          created_at?: string | null
          created_by?: string
          done_at?: string | null
          due_at?: string | null
          id?: string
          message_id?: string
          note?: string | null
          status?: Database["public"]["Enums"]["followup_status"] | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "followups_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "followups_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      gallery_photos: {
        Row: {
          created_at: string
          favorited_at: string | null
          file_name: string
          gallery_id: string
          height: number | null
          id: string
          is_favorite: boolean
          original_path: string | null
          position: number
          preview_path: string
          size_bytes: number
          storage_provider: string
          width: number | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          favorited_at?: string | null
          file_name: string
          gallery_id: string
          height?: number | null
          id?: string
          is_favorite?: boolean
          original_path?: string | null
          position?: number
          preview_path: string
          size_bytes?: number
          storage_provider?: string
          width?: number | null
          workspace_id: string
        }
        Update: {
          created_at?: string
          favorited_at?: string | null
          file_name?: string
          gallery_id?: string
          height?: number | null
          id?: string
          is_favorite?: boolean
          original_path?: string | null
          position?: number
          preview_path?: string
          size_bytes?: number
          storage_provider?: string
          width?: number | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gallery_photos_gallery_id_fkey"
            columns: ["gallery_id"]
            isOneToOne: false
            referencedRelation: "photo_galleries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "gallery_photos_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      google_calendar_connections: {
        Row: {
          access_token: string | null
          access_token_encrypted: string | null
          calendar_id: string | null
          created_at: string
          id: string
          import_from_google: boolean | null
          is_connected: boolean | null
          last_sync_at: string | null
          refresh_token: string | null
          refresh_token_encrypted: string | null
          sync_deliveries: boolean | null
          sync_error: string | null
          sync_events: boolean | null
          sync_meetings: boolean | null
          sync_shoots: boolean | null
          token_expires_at: string | null
          updated_at: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          access_token?: string | null
          access_token_encrypted?: string | null
          calendar_id?: string | null
          created_at?: string
          id?: string
          import_from_google?: boolean | null
          is_connected?: boolean | null
          last_sync_at?: string | null
          refresh_token?: string | null
          refresh_token_encrypted?: string | null
          sync_deliveries?: boolean | null
          sync_error?: string | null
          sync_events?: boolean | null
          sync_meetings?: boolean | null
          sync_shoots?: boolean | null
          token_expires_at?: string | null
          updated_at?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          access_token?: string | null
          access_token_encrypted?: string | null
          calendar_id?: string | null
          created_at?: string
          id?: string
          import_from_google?: boolean | null
          is_connected?: boolean | null
          last_sync_at?: string | null
          refresh_token?: string | null
          refresh_token_encrypted?: string | null
          sync_deliveries?: boolean | null
          sync_error?: string | null
          sync_events?: boolean | null
          sync_meetings?: boolean | null
          sync_shoots?: boolean | null
          token_expires_at?: string | null
          updated_at?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "google_calendar_connections_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      google_calendar_sync_log: {
        Row: {
          connection_id: string
          entity_id: string
          entity_type: string
          google_event_id: string
          id: string
          last_synced_at: string
          sync_direction: string
        }
        ComputedFields: never
        Insert: {
          connection_id: string
          entity_id: string
          entity_type: string
          google_event_id: string
          id?: string
          last_synced_at?: string
          sync_direction?: string
        }
        Update: {
          connection_id?: string
          entity_id?: string
          entity_type?: string
          google_event_id?: string
          id?: string
          last_synced_at?: string
          sync_direction?: string
        }
        Relationships: [
          {
            foreignKeyName: "google_calendar_sync_log_connection_id_fkey"
            columns: ["connection_id"]
            isOneToOne: false
            referencedRelation: "google_calendar_connections"
            referencedColumns: ["id"]
          },
        ]
      }
      gravacoes: {
        Row: {
          ano: number | null
          cliente: string | null
          colaboradores: string[]
          created_at: string
          data: string
          id: string
          local: string | null
          ponto_encontro: string | null
          producoes: string[]
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          ano?: number | null
          cliente?: string | null
          colaboradores?: string[]
          created_at?: string
          data: string
          id?: string
          local?: string | null
          ponto_encontro?: string | null
          producoes?: string[]
          updated_at?: string
          workspace_id: string
        }
        Update: {
          ano?: number | null
          cliente?: string | null
          colaboradores?: string[]
          created_at?: string
          data?: string
          id?: string
          local?: string | null
          ponto_encontro?: string | null
          producoes?: string[]
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "gravacoes_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      invoice_items: {
        Row: {
          created_at: string
          description: string
          id: string
          invoice_id: string
          quantity: number
          sort_order: number
          subtotal: number | null
          unit_price: number
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          id?: string
          invoice_id: string
          quantity?: number
          sort_order?: number
          subtotal?: never
          unit_price?: number
          workspace_id: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          invoice_id?: string
          quantity?: number
          sort_order?: number
          subtotal?: never
          unit_price?: number
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoice_items_invoice_id_fkey"
            columns: ["invoice_id"]
            isOneToOne: false
            referencedRelation: "invoices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoice_items_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          client_id: string | null
          created_at: string
          created_by: string | null
          due_date: string | null
          id: string
          invoice_number: string
          issue_date: string
          notes: string | null
          paid_at: string | null
          project_id: string
          status: Database["public"]["Enums"]["invoice_status"]
          subtotal: number
          tax_amount: number
          tax_rate: number
          total: number
          updated_at: string
          vat_amount: number | null
          vat_override_reason: string | null
          vat_rate_applied: number | null
          vat_regime_applied: string | null
          vat_source: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          created_at?: string
          created_by?: string | null
          due_date?: string | null
          id?: string
          invoice_number: string
          issue_date?: string
          notes?: string | null
          paid_at?: string | null
          project_id: string
          status?: Database["public"]["Enums"]["invoice_status"]
          subtotal?: number
          tax_amount?: number
          tax_rate?: number
          total?: number
          updated_at?: string
          vat_amount?: number | null
          vat_override_reason?: string | null
          vat_rate_applied?: number | null
          vat_regime_applied?: string | null
          vat_source?: string | null
          workspace_id: string
        }
        Update: {
          client_id?: string | null
          created_at?: string
          created_by?: string | null
          due_date?: string | null
          id?: string
          invoice_number?: string
          issue_date?: string
          notes?: string | null
          paid_at?: string | null
          project_id?: string
          status?: Database["public"]["Enums"]["invoice_status"]
          subtotal?: number
          tax_amount?: number
          tax_rate?: number
          total?: number
          updated_at?: string
          vat_amount?: number | null
          vat_override_reason?: string | null
          vat_rate_applied?: number | null
          vat_regime_applied?: string | null
          vat_source?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoices_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_project_profit"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invoices_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      kanban_column_transitions: {
        Row: {
          from_column_id: string | null
          id: string
          moved_at: string
          moved_by: string | null
          movement_type: string
          project_id: string
          to_column_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          from_column_id?: string | null
          id?: string
          moved_at?: string
          moved_by?: string | null
          movement_type?: string
          project_id: string
          to_column_id: string
          workspace_id: string
        }
        Update: {
          from_column_id?: string | null
          id?: string
          moved_at?: string
          moved_by?: string | null
          movement_type?: string
          project_id?: string
          to_column_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "kanban_column_transitions_from_column_id_fkey"
            columns: ["from_column_id"]
            isOneToOne: false
            referencedRelation: "kanban_columns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kanban_column_transitions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kanban_column_transitions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kanban_column_transitions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_project_profit"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kanban_column_transitions_to_column_id_fkey"
            columns: ["to_column_id"]
            isOneToOne: false
            referencedRelation: "kanban_columns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kanban_column_transitions_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      kanban_columns: {
        Row: {
          color: string
          created_at: string
          id: string
          is_final: boolean
          name: string
          phase: Database["public"]["Enums"]["kanban_phase"]
          position: number
          updated_at: string
          updated_by: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          id?: string
          is_final?: boolean
          name: string
          phase: Database["public"]["Enums"]["kanban_phase"]
          position?: number
          updated_at?: string
          updated_by?: string | null
          workspace_id: string
        }
        Update: {
          color?: string
          created_at?: string
          id?: string
          is_final?: boolean
          name?: string
          phase?: Database["public"]["Enums"]["kanban_phase"]
          position?: number
          updated_at?: string
          updated_by?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "kanban_columns_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      message_attachments: {
        Row: {
          created_at: string | null
          file_name: string
          file_path: string
          file_size: number | null
          id: string
          message_id: string
          mime_type: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          file_name: string
          file_path: string
          file_size?: number | null
          id?: string
          message_id: string
          mime_type?: string | null
        }
        Update: {
          created_at?: string | null
          file_name?: string
          file_path?: string
          file_size?: number | null
          id?: string
          message_id?: string
          mime_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "message_attachments_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      message_mentions: {
        Row: {
          created_at: string | null
          id: string
          mentioned_user_id: string
          message_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          mentioned_user_id: string
          message_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          mentioned_user_id?: string
          message_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_mentions_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      message_reactions: {
        Row: {
          created_at: string | null
          emoji: string
          id: string
          message_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          emoji: string
          id?: string
          message_id: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          emoji?: string
          id?: string
          message_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_reactions_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      message_reads: {
        Row: {
          id: string
          message_id: string
          read_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          message_id: string
          read_at?: string | null
          user_id: string
        }
        Update: {
          id?: string
          message_id?: string
          read_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_reads_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      message_task_links: {
        Row: {
          created_at: string | null
          created_by: string | null
          id: string
          message_id: string
          task_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by?: string | null
          id?: string
          message_id: string
          task_id: string
        }
        Update: {
          created_at?: string | null
          created_by?: string | null
          id?: string
          message_id?: string
          task_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "message_task_links_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_task_links_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          body: string
          body_tsv: unknown
          conversation_id: string
          created_at: string | null
          id: string
          is_deleted: boolean | null
          is_edited: boolean | null
          metadata: Json | null
          parent_message_id: string | null
          type: Database["public"]["Enums"]["message_type"] | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          body_tsv?: never
          conversation_id: string
          created_at?: string | null
          id?: string
          is_deleted?: boolean | null
          is_edited?: boolean | null
          metadata?: Json | null
          parent_message_id?: string | null
          type?: Database["public"]["Enums"]["message_type"] | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          body?: string
          body_tsv?: never
          conversation_id?: string
          created_at?: string | null
          id?: string
          is_deleted?: boolean | null
          is_edited?: boolean | null
          metadata?: Json | null
          parent_message_id?: string | null
          type?: Database["public"]["Enums"]["message_type"] | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_parent_message_id_fkey"
            columns: ["parent_message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string
          entity_id: string | null
          entity_type: string | null
          id: string
          message: string
          read: boolean
          title: string
          type: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          message: string
          read?: boolean
          title: string
          type: string
          user_id: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          entity_id?: string | null
          entity_type?: string | null
          id?: string
          message?: string
          read?: boolean
          title?: string
          type?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      page_views: {
        Row: {
          created_at: string
          id: string
          page_path: string
          page_title: string | null
          referrer: string | null
          session_id: string
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          page_path: string
          page_title?: string | null
          referrer?: string | null
          session_id: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          page_path?: string
          page_title?: string | null
          referrer?: string | null
          session_id?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      payment_alerts: {
        Row: {
          alert_type: string
          id: string
          notified_at: string
          payment_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          alert_type: string
          id?: string
          notified_at?: string
          payment_id: string
          workspace_id: string
        }
        Update: {
          alert_type?: string
          id?: string
          notified_at?: string
          payment_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_alerts_payment_id_fkey"
            columns: ["payment_id"]
            isOneToOne: false
            referencedRelation: "payments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_alerts_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_receipts: {
        Row: {
          amount: number
          created_at: string
          created_by: string
          file_path: string
          id: string
          note: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          created_at?: string
          created_by: string
          file_path: string
          id?: string
          note?: string | null
          workspace_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string
          file_path?: string
          id?: string
          note?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_receipts_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount: number
          bank_iban: string | null
          bank_name: string | null
          client_id: string | null
          collaborator_id: string | null
          created_at: string
          currency: string
          description: string | null
          due_date: string | null
          freelancer_name: string | null
          id: string
          invoice_number: string | null
          invoice_url: string | null
          is_receivable: boolean
          paid_at: string | null
          project_id: string | null
          status: Database["public"]["Enums"]["payment_status"]
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          bank_iban?: string | null
          bank_name?: string | null
          client_id?: string | null
          collaborator_id?: string | null
          created_at?: string
          currency?: string
          description?: string | null
          due_date?: string | null
          freelancer_name?: string | null
          id?: string
          invoice_number?: string | null
          invoice_url?: string | null
          is_receivable: boolean
          paid_at?: string | null
          project_id?: string | null
          status?: Database["public"]["Enums"]["payment_status"]
          updated_at?: string
          workspace_id: string
        }
        Update: {
          amount?: number
          bank_iban?: string | null
          bank_name?: string | null
          client_id?: string | null
          collaborator_id?: string | null
          created_at?: string
          currency?: string
          description?: string | null
          due_date?: string | null
          freelancer_name?: string | null
          id?: string
          invoice_number?: string | null
          invoice_url?: string | null
          is_receivable?: boolean
          paid_at?: string | null
          project_id?: string | null
          status?: Database["public"]["Enums"]["payment_status"]
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_project_profit"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      photo_comments: {
        Row: {
          author_name: string | null
          body: string
          created_at: string
          created_by: string | null
          gallery_id: string
          id: string
          is_client: boolean
          parent_id: string | null
          photo_id: string
          status: string
          workspace_id: string
          x: number | null
          y: number | null
        }
        ComputedFields: never
        Insert: {
          author_name?: string | null
          body: string
          created_at?: string
          created_by?: string | null
          gallery_id: string
          id?: string
          is_client?: boolean
          parent_id?: string | null
          photo_id: string
          status?: string
          workspace_id: string
          x?: number | null
          y?: number | null
        }
        Update: {
          author_name?: string | null
          body?: string
          created_at?: string
          created_by?: string | null
          gallery_id?: string
          id?: string
          is_client?: boolean
          parent_id?: string | null
          photo_id?: string
          status?: string
          workspace_id?: string
          x?: number | null
          y?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "photo_comments_gallery_id_fkey"
            columns: ["gallery_id"]
            isOneToOne: false
            referencedRelation: "photo_galleries"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "photo_comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "photo_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "photo_comments_photo_id_fkey"
            columns: ["photo_id"]
            isOneToOne: false
            referencedRelation: "gallery_photos"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "photo_comments_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      photo_galleries: {
        Row: {
          cleanup_after: string | null
          cleanup_started_at: string | null
          client_name: string | null
          client_note: string | null
          created_at: string
          created_by: string | null
          delete_after_download: boolean
          delete_at: string | null
          delivered_at: string | null
          download_confirmed_at: string | null
          download_requested_at: string | null
          extra_price: number
          extras_added_to_project_at: string | null
          extras_amount: number
          extras_count: number
          extras_paid_at: string | null
          id: string
          included_count: number
          last_upload_expires_at: string | null
          project_id: string
          selection_submitted_at: string | null
          share_token: string
          status: string
          title: string
          token_expires_at: string | null
          updated_at: string
          watermark_enabled: boolean
          watermark_text: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          cleanup_after?: string | null
          cleanup_started_at?: string | null
          client_name?: string | null
          client_note?: string | null
          created_at?: string
          created_by?: string | null
          delete_after_download?: boolean
          delete_at?: string | null
          delivered_at?: string | null
          download_confirmed_at?: string | null
          download_requested_at?: string | null
          extra_price?: number
          extras_added_to_project_at?: string | null
          extras_amount?: number
          extras_count?: number
          extras_paid_at?: string | null
          id?: string
          included_count?: number
          last_upload_expires_at?: string | null
          project_id: string
          selection_submitted_at?: string | null
          share_token?: string
          status?: string
          title?: string
          token_expires_at?: string | null
          updated_at?: string
          watermark_enabled?: boolean
          watermark_text?: string | null
          workspace_id: string
        }
        Update: {
          cleanup_after?: string | null
          cleanup_started_at?: string | null
          client_name?: string | null
          client_note?: string | null
          created_at?: string
          created_by?: string | null
          delete_after_download?: boolean
          delete_at?: string | null
          delivered_at?: string | null
          download_confirmed_at?: string | null
          download_requested_at?: string | null
          extra_price?: number
          extras_added_to_project_at?: string | null
          extras_amount?: number
          extras_count?: number
          extras_paid_at?: string | null
          id?: string
          included_count?: number
          last_upload_expires_at?: string | null
          project_id?: string
          selection_submitted_at?: string | null
          share_token?: string
          status?: string
          title?: string
          token_expires_at?: string | null
          updated_at?: string
          watermark_enabled?: boolean
          watermark_text?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "photo_galleries_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "photo_galleries_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "photo_galleries_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_project_profit"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "photo_galleries_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      post_acknowledgments: {
        Row: {
          acknowledged_at: string | null
          id: string
          message_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          acknowledged_at?: string | null
          id?: string
          message_id: string
          user_id: string
        }
        Update: {
          acknowledged_at?: string | null
          id?: string
          message_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "post_acknowledgments_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string
          full_name: string | null
          id: string
          is_blocked: boolean | null
          is_internal_test: boolean
          last_login_at: string | null
          phone: string | null
          source: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email: string
          full_name?: string | null
          id: string
          is_blocked?: boolean | null
          is_internal_test?: boolean
          last_login_at?: string | null
          phone?: string | null
          source?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          is_blocked?: boolean | null
          is_internal_test?: boolean
          last_login_at?: string | null
          phone?: string | null
          source?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      project_comments: {
        Row: {
          content: string
          created_at: string
          id: string
          project_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          project_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          project_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_comments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_comments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_comments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_project_profit"
            referencedColumns: ["id"]
          },
        ]
      }
      project_cost_lines: {
        Row: {
          actual_amount: number
          category: Database["public"]["Enums"]["cost_category"]
          created_at: string
          created_by: string | null
          description: string | null
          estimated_amount: number
          id: string
          paid_at: string | null
          payment_status: Database["public"]["Enums"]["payment_status"]
          project_id: string
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          actual_amount?: number
          category?: Database["public"]["Enums"]["cost_category"]
          created_at?: string
          created_by?: string | null
          description?: string | null
          estimated_amount?: number
          id?: string
          paid_at?: string | null
          payment_status?: Database["public"]["Enums"]["payment_status"]
          project_id: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          actual_amount?: number
          category?: Database["public"]["Enums"]["cost_category"]
          created_at?: string
          created_by?: string | null
          description?: string | null
          estimated_amount?: number
          id?: string
          paid_at?: string | null
          payment_status?: Database["public"]["Enums"]["payment_status"]
          project_id?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_cost_lines_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_cost_lines_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_cost_lines_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_project_profit"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_cost_lines_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      project_media_links: {
        Row: {
          created_at: string
          description: string | null
          duration: string | null
          id: string
          link_type: string
          project_id: string
          title: string | null
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          duration?: string | null
          id?: string
          link_type?: string
          project_id: string
          title?: string | null
          url: string
        }
        Update: {
          created_at?: string
          description?: string | null
          duration?: string | null
          id?: string
          link_type?: string
          project_id?: string
          title?: string | null
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_media_links_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_media_links_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_media_links_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_project_profit"
            referencedColumns: ["id"]
          },
        ]
      }
      project_phase_history: {
        Row: {
          column_id: string | null
          duration_hours: number | null
          entered_at: string
          exited_at: string | null
          id: string
          phase: Database["public"]["Enums"]["kanban_phase"]
          project_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          column_id?: string | null
          duration_hours?: never
          entered_at?: string
          exited_at?: string | null
          id?: string
          phase: Database["public"]["Enums"]["kanban_phase"]
          project_id: string
          workspace_id: string
        }
        Update: {
          column_id?: string | null
          duration_hours?: never
          entered_at?: string
          exited_at?: string | null
          id?: string
          phase?: Database["public"]["Enums"]["kanban_phase"]
          project_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_phase_history_column_id_fkey"
            columns: ["column_id"]
            isOneToOne: false
            referencedRelation: "kanban_columns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_phase_history_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_phase_history_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_phase_history_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_project_profit"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_phase_history_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      project_team: {
        Row: {
          cost_amount: number | null
          created_at: string
          external_name: string | null
          id: string
          invitation_id: string | null
          is_external: boolean | null
          paid_at: string | null
          payment_amount: number | null
          payment_status: Database["public"]["Enums"]["payment_status"]
          phase: Database["public"]["Enums"]["kanban_phase"]
          project_id: string
          receipt_id: string | null
          user_id: string | null
          workspace_id: string | null
        }
        ComputedFields: never
        Insert: {
          cost_amount?: number | null
          created_at?: string
          external_name?: string | null
          id?: string
          invitation_id?: string | null
          is_external?: boolean | null
          paid_at?: string | null
          payment_amount?: number | null
          payment_status?: Database["public"]["Enums"]["payment_status"]
          phase: Database["public"]["Enums"]["kanban_phase"]
          project_id: string
          receipt_id?: string | null
          user_id?: string | null
          workspace_id?: string | null
        }
        Update: {
          cost_amount?: number | null
          created_at?: string
          external_name?: string | null
          id?: string
          invitation_id?: string | null
          is_external?: boolean | null
          paid_at?: string | null
          payment_amount?: number | null
          payment_status?: Database["public"]["Enums"]["payment_status"]
          phase?: Database["public"]["Enums"]["kanban_phase"]
          project_id?: string
          receipt_id?: string | null
          user_id?: string | null
          workspace_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_team_invitation_id_fkey"
            columns: ["invitation_id"]
            isOneToOne: false
            referencedRelation: "workspace_invitations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_team_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_team_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_team_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_project_profit"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_team_receipt_id_fkey"
            columns: ["receipt_id"]
            isOneToOne: false
            referencedRelation: "payment_receipts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_team_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_team_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles_full"
            referencedColumns: ["id"]
          },
        ]
      }
      project_templates: {
        Row: {
          checklist_templates: Json | null
          created_at: string | null
          default_priority: string | null
          description: string | null
          id: string
          is_default: boolean | null
          item_type: string | null
          name: string
          task_templates: Json | null
          type: string | null
          updated_at: string | null
          workspace_id: string | null
        }
        ComputedFields: never
        Insert: {
          checklist_templates?: Json | null
          created_at?: string | null
          default_priority?: string | null
          description?: string | null
          id?: string
          is_default?: boolean | null
          item_type?: string | null
          name: string
          task_templates?: Json | null
          type?: string | null
          updated_at?: string | null
          workspace_id?: string | null
        }
        Update: {
          checklist_templates?: Json | null
          created_at?: string | null
          default_priority?: string | null
          description?: string | null
          id?: string
          is_default?: boolean | null
          item_type?: string | null
          name?: string
          task_templates?: Json | null
          type?: string | null
          updated_at?: string | null
          workspace_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "project_templates_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          address: string | null
          agreed_value: number | null
          captacao_column_id: string | null
          category: Database["public"]["Enums"]["project_category"]
          city: string | null
          client_id: string | null
          client_paid_at: string | null
          client_payment_due_date: string | null
          client_payment_status: string | null
          competence_month: string | null
          country: string | null
          created_at: string
          created_by: string | null
          current_phase: Database["public"]["Enums"]["kanban_phase"]
          custo_captacao: number | null
          custo_edicao: number | null
          custom_category_id: string | null
          custos_extras: number | null
          custos_extras_paid_at: string | null
          custos_extras_payment_status: string | null
          delivered_at: string | null
          delivery_date: string | null
          drive_folder_url: string | null
          dropbox_folder_url: string | null
          edicao_column_id: string | null
          edit_kind: string | null
          estimated_costs: number | null
          frameio_project_id: string | null
          google_meet_url: string | null
          id: string
          internal_notes: string | null
          is_delivered: boolean
          item_type: string | null
          name: string
          notes: string | null
          payment_method: string | null
          priority: Database["public"]["Enums"]["priority_level"]
          project_code: string | null
          region: string | null
          search_code: string | null
          search_name: string | null
          shoot_date: string | null
          shoot_end_time: string | null
          shoot_start_time: string | null
          type: Database["public"]["Enums"]["project_type"]
          updated_at: string
          updated_by: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          agreed_value?: number | null
          captacao_column_id?: string | null
          category?: Database["public"]["Enums"]["project_category"]
          city?: string | null
          client_id?: string | null
          client_paid_at?: string | null
          client_payment_due_date?: string | null
          client_payment_status?: string | null
          competence_month?: string | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          current_phase?: Database["public"]["Enums"]["kanban_phase"]
          custo_captacao?: number | null
          custo_edicao?: number | null
          custom_category_id?: string | null
          custos_extras?: number | null
          custos_extras_paid_at?: string | null
          custos_extras_payment_status?: string | null
          delivered_at?: string | null
          delivery_date?: string | null
          drive_folder_url?: string | null
          dropbox_folder_url?: string | null
          edicao_column_id?: string | null
          edit_kind?: string | null
          estimated_costs?: number | null
          frameio_project_id?: string | null
          google_meet_url?: string | null
          id?: string
          internal_notes?: string | null
          is_delivered?: boolean
          item_type?: string | null
          name: string
          notes?: string | null
          payment_method?: string | null
          priority?: Database["public"]["Enums"]["priority_level"]
          project_code?: string | null
          region?: string | null
          search_code?: never
          search_name?: never
          shoot_date?: string | null
          shoot_end_time?: string | null
          shoot_start_time?: string | null
          type: Database["public"]["Enums"]["project_type"]
          updated_at?: string
          updated_by?: string | null
          workspace_id: string
        }
        Update: {
          address?: string | null
          agreed_value?: number | null
          captacao_column_id?: string | null
          category?: Database["public"]["Enums"]["project_category"]
          city?: string | null
          client_id?: string | null
          client_paid_at?: string | null
          client_payment_due_date?: string | null
          client_payment_status?: string | null
          competence_month?: string | null
          country?: string | null
          created_at?: string
          created_by?: string | null
          current_phase?: Database["public"]["Enums"]["kanban_phase"]
          custo_captacao?: number | null
          custo_edicao?: number | null
          custom_category_id?: string | null
          custos_extras?: number | null
          custos_extras_paid_at?: string | null
          custos_extras_payment_status?: string | null
          delivered_at?: string | null
          delivery_date?: string | null
          drive_folder_url?: string | null
          dropbox_folder_url?: string | null
          edicao_column_id?: string | null
          edit_kind?: string | null
          estimated_costs?: number | null
          frameio_project_id?: string | null
          google_meet_url?: string | null
          id?: string
          internal_notes?: string | null
          is_delivered?: boolean
          item_type?: string | null
          name?: string
          notes?: string | null
          payment_method?: string | null
          priority?: Database["public"]["Enums"]["priority_level"]
          project_code?: string | null
          region?: string | null
          search_code?: never
          search_name?: never
          shoot_date?: string | null
          shoot_end_time?: string | null
          shoot_start_time?: string | null
          type?: Database["public"]["Enums"]["project_type"]
          updated_at?: string
          updated_by?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_captacao_column_id_fkey"
            columns: ["captacao_column_id"]
            isOneToOne: false
            referencedRelation: "kanban_columns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_custom_category_id_fkey"
            columns: ["custom_category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_edicao_column_id_fkey"
            columns: ["edicao_column_id"]
            isOneToOne: false
            referencedRelation: "kanban_columns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      projetos: {
        Row: {
          ano: number | null
          captacao: string | null
          cliente: string | null
          codigo: string | null
          created_at: string
          custo: number
          custo_colab: number
          data_entrega: string | null
          edicao: string | null
          extras: number
          id: string
          lucro: number
          mes: string | null
          projeto: string
          receita: number
          status: string
          tipo: string | null
          updated_at: string
          versoes: number
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          ano?: number | null
          captacao?: string | null
          cliente?: string | null
          codigo?: string | null
          created_at?: string
          custo?: number
          custo_colab?: number
          data_entrega?: string | null
          edicao?: string | null
          extras?: number
          id?: string
          lucro?: number
          mes?: string | null
          projeto: string
          receita?: number
          status?: string
          tipo?: string | null
          updated_at?: string
          versoes?: number
          workspace_id: string
        }
        Update: {
          ano?: number | null
          captacao?: string | null
          cliente?: string | null
          codigo?: string | null
          created_at?: string
          custo?: number
          custo_colab?: number
          data_entrega?: string | null
          edicao?: string | null
          extras?: number
          id?: string
          lucro?: number
          mes?: string | null
          projeto?: string
          receita?: number
          status?: string
          tipo?: string | null
          updated_at?: string
          versoes?: number
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "projetos_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      promo_code_redemptions: {
        Row: {
          id: string
          promo_code_id: string
          redeemed_at: string
          user_id: string
          workspace_id: string | null
        }
        ComputedFields: never
        Insert: {
          id?: string
          promo_code_id: string
          redeemed_at?: string
          user_id: string
          workspace_id?: string | null
        }
        Update: {
          id?: string
          promo_code_id?: string
          redeemed_at?: string
          user_id?: string
          workspace_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "promo_code_redemptions_promo_code_id_fkey"
            columns: ["promo_code_id"]
            isOneToOne: false
            referencedRelation: "promo_codes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "promo_code_redemptions_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      promo_codes: {
        Row: {
          code: string
          created_at: string
          expires_at: string | null
          id: string
          is_active: boolean
          max_uses: number | null
          trial_days: number
          used_count: number
        }
        ComputedFields: never
        Insert: {
          code: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          max_uses?: number | null
          trial_days?: number
          used_count?: number
        }
        Update: {
          code?: string
          created_at?: string
          expires_at?: string | null
          id?: string
          is_active?: boolean
          max_uses?: number | null
          trial_days?: number
          used_count?: number
        }
        Relationships: []
      }
      protected_accounts: {
        Row: {
          email: string
          id: string
          protected_at: string | null
          protected_by: string | null
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          email: string
          id?: string
          protected_at?: string | null
          protected_by?: string | null
          reason?: string | null
        }
        Update: {
          email?: string
          id?: string
          protected_at?: string | null
          protected_by?: string | null
          reason?: string | null
        }
        Relationships: []
      }
      public_access_attempts: {
        Row: {
          action: string
          created_at: string
          id: string
          identifier: string
          succeeded: boolean
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          id?: string
          identifier: string
          succeeded?: boolean
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          identifier?: string
          succeeded?: boolean
        }
        Relationships: []
      }
      push_notification_queue: {
        Row: {
          attempts: number
          body: string
          created_at: string
          data: Json | null
          error: string | null
          id: string
          last_attempt_at: string | null
          processed_at: string | null
          status: string
          tag: string | null
          title: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          body: string
          created_at?: string
          data?: Json | null
          error?: string | null
          id?: string
          last_attempt_at?: string | null
          processed_at?: string | null
          status?: string
          tag?: string | null
          title: string
          user_id: string
        }
        Update: {
          attempts?: number
          body?: string
          created_at?: string
          data?: Json | null
          error?: string | null
          id?: string
          last_attempt_at?: string | null
          processed_at?: string | null
          status?: string
          tag?: string | null
          title?: string
          user_id?: string
        }
        Relationships: []
      }
      shot_list_items: {
        Row: {
          created_at: string
          done: boolean
          done_at: string | null
          done_by: string | null
          id: string
          notes: string | null
          position: number
          project_id: string
          title: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          done?: boolean
          done_at?: string | null
          done_by?: string | null
          id?: string
          notes?: string | null
          position?: number
          project_id: string
          title: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          done?: boolean
          done_at?: string | null
          done_by?: string | null
          id?: string
          notes?: string | null
          position?: number
          project_id?: string
          title?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shot_list_items_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shot_list_items_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shot_list_items_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_project_profit"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "shot_list_items_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      shot_list_templates: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          items: NonNullable<Json>
          name: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          items?: NonNullable<Json>
          name: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          items?: NonNullable<Json>
          name?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "shot_list_templates_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      stripe_webhook_log: {
        Row: {
          created_at: string | null
          error_message: string | null
          event_id: string
          event_type: string
          id: string
          payload: Json | null
          processed_at: string | null
          status: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          error_message?: string | null
          event_id: string
          event_type: string
          id?: string
          payload?: Json | null
          processed_at?: string | null
          status?: string | null
        }
        Update: {
          created_at?: string | null
          error_message?: string | null
          event_id?: string
          event_type?: string
          id?: string
          payload?: Json | null
          processed_at?: string | null
          status?: string | null
        }
        Relationships: []
      }
      subscription_discrepancies: {
        Row: {
          created_at: string
          db_status: string | null
          details: NonNullable<Json>
          detected_at: string
          discrepancy_type: string
          id: string
          notes: string | null
          resolved_at: string | null
          resolved_by: string | null
          stripe_customer_id: string | null
          stripe_status: string | null
          stripe_subscription_id: string | null
          updated_at: string
          user_id: string | null
          workspace_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          db_status?: string | null
          details?: NonNullable<Json>
          detected_at?: string
          discrepancy_type?: string
          id?: string
          notes?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          stripe_customer_id?: string | null
          stripe_status?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
          user_id?: string | null
          workspace_id?: string | null
        }
        Update: {
          created_at?: string
          db_status?: string | null
          details?: NonNullable<Json>
          detected_at?: string
          discrepancy_type?: string
          id?: string
          notes?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          stripe_customer_id?: string | null
          stripe_status?: string | null
          stripe_subscription_id?: string | null
          updated_at?: string
          user_id?: string | null
          workspace_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "subscription_discrepancies_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      subscription_invoices: {
        Row: {
          amount_subtotal: number
          amount_tax: number | null
          amount_total: number
          billing_reason: string | null
          created_at: string | null
          currency: string
          customer_country: string | null
          customer_tax_id: string | null
          customer_tax_id_valid: boolean | null
          hosted_invoice_url: string | null
          id: string
          invoice_pdf_url: string | null
          paid_at: string | null
          status: string
          stripe_charge_id: string | null
          stripe_customer_id: string
          stripe_invoice_id: string
          stripe_subscription_id: string | null
          tax_rate_percent: number | null
          tax_type: string | null
          updated_at: string | null
          user_id: string
          workspace_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount_subtotal: number
          amount_tax?: number | null
          amount_total: number
          billing_reason?: string | null
          created_at?: string | null
          currency?: string
          customer_country?: string | null
          customer_tax_id?: string | null
          customer_tax_id_valid?: boolean | null
          hosted_invoice_url?: string | null
          id?: string
          invoice_pdf_url?: string | null
          paid_at?: string | null
          status?: string
          stripe_charge_id?: string | null
          stripe_customer_id: string
          stripe_invoice_id: string
          stripe_subscription_id?: string | null
          tax_rate_percent?: number | null
          tax_type?: string | null
          updated_at?: string | null
          user_id: string
          workspace_id?: string | null
        }
        Update: {
          amount_subtotal?: number
          amount_tax?: number | null
          amount_total?: number
          billing_reason?: string | null
          created_at?: string | null
          currency?: string
          customer_country?: string | null
          customer_tax_id?: string | null
          customer_tax_id_valid?: boolean | null
          hosted_invoice_url?: string | null
          id?: string
          invoice_pdf_url?: string | null
          paid_at?: string | null
          status?: string
          stripe_charge_id?: string | null
          stripe_customer_id?: string
          stripe_invoice_id?: string
          stripe_subscription_id?: string | null
          tax_rate_percent?: number | null
          tax_type?: string | null
          updated_at?: string | null
          user_id?: string
          workspace_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "subscription_invoices_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      system_admins: {
        Row: {
          created_at: string | null
          id: string
          is_protected: boolean | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          is_protected?: boolean | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          is_protected?: boolean | null
          user_id?: string
        }
        Relationships: []
      }
      system_settings: {
        Row: {
          key: string
          updated_at: string | null
          updated_by: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string | null
          updated_by?: string | null
          value: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string | null
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      task_assignees: {
        Row: {
          assigned_at: string
          id: string
          task_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          id?: string
          task_id: string
          user_id: string
        }
        Update: {
          assigned_at?: string
          id?: string
          task_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_assignees_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      task_attachments: {
        Row: {
          created_at: string
          file_name: string
          file_size: number | null
          file_type: string | null
          file_url: string
          id: string
          task_id: string
          uploaded_by: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_name: string
          file_size?: number | null
          file_type?: string | null
          file_url: string
          id?: string
          task_id: string
          uploaded_by?: string | null
        }
        Update: {
          created_at?: string
          file_name?: string
          file_size?: number | null
          file_type?: string | null
          file_url?: string
          id?: string
          task_id?: string
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "task_attachments_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      task_checklists: {
        Row: {
          assignee_id: string | null
          completed_at: string | null
          created_at: string
          due_date: string | null
          id: string
          is_completed: boolean
          position: number
          task_id: string
          title: string
          workspace_id: string | null
        }
        ComputedFields: never
        Insert: {
          assignee_id?: string | null
          completed_at?: string | null
          created_at?: string
          due_date?: string | null
          id?: string
          is_completed?: boolean
          position?: number
          task_id: string
          title: string
          workspace_id?: string | null
        }
        Update: {
          assignee_id?: string | null
          completed_at?: string | null
          created_at?: string
          due_date?: string | null
          id?: string
          is_completed?: boolean
          position?: number
          task_id?: string
          title?: string
          workspace_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "task_checklists_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      task_comments: {
        Row: {
          attachments: string[] | null
          content: string
          created_at: string
          id: string
          task_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          attachments?: string[] | null
          content: string
          created_at?: string
          id?: string
          task_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          attachments?: string[] | null
          content?: string
          created_at?: string
          id?: string
          task_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "task_comments_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      tasks: {
        Row: {
          column_id: string | null
          completed_at: string | null
          conversation_id: string | null
          created_at: string
          created_by: string | null
          created_from_message_id: string | null
          description: string | null
          due_date: string | null
          due_time: string | null
          id: string
          is_completed: boolean
          phase: Database["public"]["Enums"]["kanban_phase"]
          position: number
          priority: Database["public"]["Enums"]["priority_level"]
          project_id: string
          search_title: string | null
          started_at: string | null
          title: string
          updated_at: string
          updated_by: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          column_id?: string | null
          completed_at?: string | null
          conversation_id?: string | null
          created_at?: string
          created_by?: string | null
          created_from_message_id?: string | null
          description?: string | null
          due_date?: string | null
          due_time?: string | null
          id?: string
          is_completed?: boolean
          phase: Database["public"]["Enums"]["kanban_phase"]
          position?: number
          priority?: Database["public"]["Enums"]["priority_level"]
          project_id: string
          search_title?: never
          started_at?: string | null
          title: string
          updated_at?: string
          updated_by?: string | null
          workspace_id: string
        }
        Update: {
          column_id?: string | null
          completed_at?: string | null
          conversation_id?: string | null
          created_at?: string
          created_by?: string | null
          created_from_message_id?: string | null
          description?: string | null
          due_date?: string | null
          due_time?: string | null
          id?: string
          is_completed?: boolean
          phase?: Database["public"]["Enums"]["kanban_phase"]
          position?: number
          priority?: Database["public"]["Enums"]["priority_level"]
          project_id?: string
          search_title?: never
          started_at?: string | null
          title?: string
          updated_at?: string
          updated_by?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_column_id_fkey"
            columns: ["column_id"]
            isOneToOne: false
            referencedRelation: "kanban_columns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_created_from_message_id_fkey"
            columns: ["created_from_message_id"]
            isOneToOne: false
            referencedRelation: "messages"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_project_profit"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      time_session_adjustments: {
        Row: {
          adjusted_by: string
          created_at: string
          id: string
          new_ended_at: string | null
          new_started_at: string | null
          old_ended_at: string | null
          old_started_at: string | null
          reason: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          adjusted_by: string
          created_at?: string
          id?: string
          new_ended_at?: string | null
          new_started_at?: string | null
          old_ended_at?: string | null
          old_started_at?: string | null
          reason: string
          session_id: string
        }
        Update: {
          adjusted_by?: string
          created_at?: string
          id?: string
          new_ended_at?: string | null
          new_started_at?: string | null
          old_ended_at?: string | null
          old_started_at?: string | null
          reason?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "time_session_adjustments_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "time_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      time_sessions: {
        Row: {
          column_id: string | null
          created_at: string
          duration_seconds: number | null
          ended_at: string | null
          id: string
          is_manual: boolean
          notes: string | null
          project_id: string
          started_at: string
          updated_at: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          column_id?: string | null
          created_at?: string
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          is_manual?: boolean
          notes?: string | null
          project_id: string
          started_at?: string
          updated_at?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          column_id?: string | null
          created_at?: string
          duration_seconds?: number | null
          ended_at?: string | null
          id?: string
          is_manual?: boolean
          notes?: string | null
          project_id?: string
          started_at?: string
          updated_at?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "time_sessions_column_id_fkey"
            columns: ["column_id"]
            isOneToOne: false
            referencedRelation: "kanban_columns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "time_sessions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "time_sessions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "time_sessions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_project_profit"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "time_sessions_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      trabalhos_complementares: {
        Row: {
          ano: number | null
          cliente: string | null
          created_at: string
          data: string
          descricao: string
          id: string
          updated_at: string
          valor: number
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          ano?: number | null
          cliente?: string | null
          created_at?: string
          data: string
          descricao: string
          id?: string
          updated_at?: string
          valor?: number
          workspace_id: string
        }
        Update: {
          ano?: number | null
          cliente?: string | null
          created_at?: string
          data?: string
          descricao?: string
          id?: string
          updated_at?: string
          valor?: number
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "trabalhos_complementares_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      user_preferences: {
        Row: {
          created_at: string
          email_marketing: boolean
          email_payment_reminders: boolean
          email_project_updates: boolean
          email_team_activity: boolean
          email_weekly_summary: boolean
          id: string
          notify_deadline_reminder: boolean
          notify_new_project: boolean
          notify_payment_received: boolean
          notify_task_assigned: boolean
          notify_team_updates: boolean
          onboarding_state: NonNullable<Json>
          sidebar_auto_collapse: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_marketing?: boolean
          email_payment_reminders?: boolean
          email_project_updates?: boolean
          email_team_activity?: boolean
          email_weekly_summary?: boolean
          id?: string
          notify_deadline_reminder?: boolean
          notify_new_project?: boolean
          notify_payment_received?: boolean
          notify_task_assigned?: boolean
          notify_team_updates?: boolean
          onboarding_state?: NonNullable<Json>
          sidebar_auto_collapse?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          email_marketing?: boolean
          email_payment_reminders?: boolean
          email_project_updates?: boolean
          email_team_activity?: boolean
          email_weekly_summary?: boolean
          id?: string
          notify_deadline_reminder?: boolean
          notify_new_project?: boolean
          notify_payment_received?: boolean
          notify_task_assigned?: boolean
          notify_team_updates?: boolean
          onboarding_state?: NonNullable<Json>
          sidebar_auto_collapse?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_push_preferences: {
        Row: {
          advance_hours: number | null
          created_at: string | null
          deadlines_enabled: boolean | null
          events_enabled: boolean | null
          id: string
          messages_enabled: boolean | null
          push_enabled: boolean | null
          push_subscription: Json | null
          sound_enabled: boolean | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          advance_hours?: number | null
          created_at?: string | null
          deadlines_enabled?: boolean | null
          events_enabled?: boolean | null
          id?: string
          messages_enabled?: boolean | null
          push_enabled?: boolean | null
          push_subscription?: Json | null
          sound_enabled?: boolean | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          advance_hours?: number | null
          created_at?: string | null
          deadlines_enabled?: boolean | null
          events_enabled?: boolean | null
          id?: string
          messages_enabled?: boolean | null
          push_enabled?: boolean | null
          push_subscription?: Json | null
          sound_enabled?: boolean | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_subscriptions: {
        Row: {
          created_at: string
          current_period_end: string | null
          id: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          subscription_plan: Database["public"]["Enums"]["subscription_plan"]
          subscription_status: string
          trial_ends_at: string | null
          trial_started_at: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_period_end?: string | null
          id?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subscription_plan?: Database["public"]["Enums"]["subscription_plan"]
          subscription_status?: string
          trial_ends_at?: string | null
          trial_started_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_period_end?: string | null
          id?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subscription_plan?: Database["public"]["Enums"]["subscription_plan"]
          subscription_status?: string
          trial_ends_at?: string | null
          trial_started_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      video_approval_tokens: {
        Row: {
          client_email: string | null
          client_name: string | null
          created_at: string
          created_by: string | null
          expires_at: string | null
          id: string
          is_active: boolean
          project_id: string | null
          task_id: string | null
          token: string
          token_hash: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          client_email?: string | null
          client_name?: string | null
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean
          project_id?: string | null
          task_id?: string | null
          token?: string
          token_hash?: string | null
          workspace_id: string
        }
        Update: {
          client_email?: string | null
          client_name?: string | null
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          is_active?: boolean
          project_id?: string | null
          task_id?: string | null
          token?: string
          token_hash?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_approval_tokens_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_approval_tokens_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_approval_tokens_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_project_profit"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_approval_tokens_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_approval_tokens_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      video_approvals: {
        Row: {
          approved_at: string
          approved_by_client: boolean
          approved_by_user_id: string | null
          client_name: string | null
          id: string
          notes: string | null
          project_id: string | null
          task_id: string | null
          video_version_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string
          approved_by_client?: boolean
          approved_by_user_id?: string | null
          client_name?: string | null
          id?: string
          notes?: string | null
          project_id?: string | null
          task_id?: string | null
          video_version_id: string
          workspace_id: string
        }
        Update: {
          approved_at?: string
          approved_by_client?: boolean
          approved_by_user_id?: string | null
          client_name?: string | null
          id?: string
          notes?: string | null
          project_id?: string | null
          task_id?: string | null
          video_version_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_approvals_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_approvals_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_approvals_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_project_profit"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_approvals_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_approvals_video_version_id_fkey"
            columns: ["video_version_id"]
            isOneToOne: false
            referencedRelation: "video_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_approvals_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      video_comment_delete_keys: {
        Row: {
          comment_id: string
          created_at: string
          key_hash: string
        }
        ComputedFields: never
        Insert: {
          comment_id: string
          created_at?: string
          key_hash: string
        }
        Update: {
          comment_id?: string
          created_at?: string
          key_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_comment_delete_keys_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: true
            referencedRelation: "video_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      video_comments: {
        Row: {
          author_id: string | null
          body: string
          client_name: string | null
          created_at: string
          edited_at: string | null
          id: string
          is_client_comment: boolean
          parent_id: string | null
          project_id: string | null
          resolved_at: string | null
          resolved_by: string | null
          status: string
          task_id: string | null
          timestamp_seconds: number
          video_version_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          body: string
          client_name?: string | null
          created_at?: string
          edited_at?: string | null
          id?: string
          is_client_comment?: boolean
          parent_id?: string | null
          project_id?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          task_id?: string | null
          timestamp_seconds?: number
          video_version_id: string
          workspace_id: string
        }
        Update: {
          author_id?: string | null
          body?: string
          client_name?: string | null
          created_at?: string
          edited_at?: string | null
          id?: string
          is_client_comment?: boolean
          parent_id?: string | null
          project_id?: string | null
          resolved_at?: string | null
          resolved_by?: string | null
          status?: string
          task_id?: string | null
          timestamp_seconds?: number
          video_version_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "video_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_comments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_comments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_comments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_project_profit"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_comments_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_comments_video_version_id_fkey"
            columns: ["video_version_id"]
            isOneToOne: false
            referencedRelation: "video_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_comments_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      video_counter_reconciliations: {
        Row: {
          active_versions: number
          corrected_bytes: number
          physical_evidence_summary: NonNullable<Json>
          previous_bytes: number
          previous_functions: NonNullable<Json>
          previous_trigger: string
          recorded_at: string
          recorded_by: unknown
          snapshot_hash: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          active_versions: number
          corrected_bytes: number
          physical_evidence_summary: NonNullable<Json>
          previous_bytes: number
          previous_functions: NonNullable<Json>
          previous_trigger: string
          recorded_at?: string
          recorded_by?: unknown
          snapshot_hash: string
          workspace_id: string
        }
        Update: {
          active_versions?: number
          corrected_bytes?: number
          physical_evidence_summary?: NonNullable<Json>
          previous_bytes?: number
          previous_functions?: NonNullable<Json>
          previous_trigger?: string
          recorded_at?: string
          recorded_by?: unknown
          snapshot_hash?: string
          workspace_id?: string
        }
        Relationships: []
      }
      video_retention_queue: {
        Row: {
          created_at: string
          id: string
          notified_at: string | null
          retention_days: number
          scheduled_deletion_at: string
          status: string
          task_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          notified_at?: string | null
          retention_days?: number
          scheduled_deletion_at: string
          status?: string
          task_id: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          id?: string
          notified_at?: string | null
          retention_days?: number
          scheduled_deletion_at?: string
          status?: string
          task_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_retention_queue_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: true
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_retention_queue_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      video_structure_templates: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          is_default: boolean
          name: string
          segments: NonNullable<Json>
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_default?: boolean
          name: string
          segments?: NonNullable<Json>
          updated_at?: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          is_default?: boolean
          name?: string
          segments?: NonNullable<Json>
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_structure_templates_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      video_structures: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          max_duration_seconds: number | null
          min_duration_seconds: number
          name: string
          notes: string | null
          position: number
          project_id: string
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          max_duration_seconds?: number | null
          min_duration_seconds?: number
          name: string
          notes?: string | null
          position?: number
          project_id: string
          updated_at?: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          max_duration_seconds?: number | null
          min_duration_seconds?: number
          name?: string
          notes?: string | null
          position?: number
          project_id?: string
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_structures_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_structures_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_structures_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_project_profit"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_structures_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      video_versions: {
        Row: {
          cloudflare_stream_uid: string | null
          created_at: string
          deleted_at: string | null
          duration_seconds: number | null
          file_name: string
          file_path: string
          file_size_bytes: number
          id: string
          is_deleted: boolean | null
          mime_type: string | null
          project_id: string
          r2_key: string | null
          replaced_at: string | null
          replacement_file_name: string | null
          replacement_file_size_bytes: number | null
          replacement_playback_url: string | null
          replacement_r2_key: string | null
          replacement_status: string | null
          replacement_stream_uid: string | null
          replacement_thumbnail_path: string | null
          stream_playback_url: string | null
          stream_status: string | null
          stream_thumbnail_url: string | null
          task_id: string | null
          thumbnail_path: string | null
          thumbnail_time_seconds: number | null
          uploaded_by: string | null
          version_number: number
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          cloudflare_stream_uid?: string | null
          created_at?: string
          deleted_at?: string | null
          duration_seconds?: number | null
          file_name: string
          file_path: string
          file_size_bytes?: number
          id?: string
          is_deleted?: boolean | null
          mime_type?: string | null
          project_id: string
          r2_key?: string | null
          replaced_at?: string | null
          replacement_file_name?: string | null
          replacement_file_size_bytes?: number | null
          replacement_playback_url?: string | null
          replacement_r2_key?: string | null
          replacement_status?: string | null
          replacement_stream_uid?: string | null
          replacement_thumbnail_path?: string | null
          stream_playback_url?: string | null
          stream_status?: string | null
          stream_thumbnail_url?: string | null
          task_id?: string | null
          thumbnail_path?: string | null
          thumbnail_time_seconds?: number | null
          uploaded_by?: string | null
          version_number?: number
          workspace_id: string
        }
        Update: {
          cloudflare_stream_uid?: string | null
          created_at?: string
          deleted_at?: string | null
          duration_seconds?: number | null
          file_name?: string
          file_path?: string
          file_size_bytes?: number
          id?: string
          is_deleted?: boolean | null
          mime_type?: string | null
          project_id?: string
          r2_key?: string | null
          replaced_at?: string | null
          replacement_file_name?: string | null
          replacement_file_size_bytes?: number | null
          replacement_playback_url?: string | null
          replacement_r2_key?: string | null
          replacement_status?: string | null
          replacement_stream_uid?: string | null
          replacement_thumbnail_path?: string | null
          stream_playback_url?: string | null
          stream_status?: string | null
          stream_thumbnail_url?: string | null
          task_id?: string | null
          thumbnail_path?: string | null
          thumbnail_time_seconds?: number | null
          uploaded_by?: string | null
          version_number?: number
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_versions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_versions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_versions_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_project_profit"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_versions_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_versions_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      webhook_inbox: {
        Row: {
          attempts: number
          created_at: string
          event_id: string
          event_type: string | null
          id: string
          last_error: string | null
          locked_at: string | null
          max_attempts: number
          next_retry_at: string
          payload: NonNullable<Json>
          processed_at: string | null
          provider: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          event_id: string
          event_type?: string | null
          id?: string
          last_error?: string | null
          locked_at?: string | null
          max_attempts?: number
          next_retry_at?: string
          payload: NonNullable<Json>
          processed_at?: string | null
          provider: string
          status?: string
          updated_at?: string
        }
        Update: {
          attempts?: number
          created_at?: string
          event_id?: string
          event_type?: string | null
          id?: string
          last_error?: string | null
          locked_at?: string | null
          max_attempts?: number
          next_retry_at?: string
          payload?: NonNullable<Json>
          processed_at?: string | null
          provider?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      work_logs: {
        Row: {
          amount: number | null
          assignee_id: string | null
          client_id: string | null
          completed_at: string | null
          created_at: string
          created_by: string
          description: string | null
          id: string
          is_urgent: boolean
          project_id: string | null
          requested_at: string
          status: string
          title: string
          updated_at: string
          work_type: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          assignee_id?: string | null
          client_id?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          id?: string
          is_urgent?: boolean
          project_id?: string | null
          requested_at?: string
          status?: string
          title: string
          updated_at?: string
          work_type?: string
          workspace_id: string
        }
        Update: {
          amount?: number | null
          assignee_id?: string | null
          client_id?: string | null
          completed_at?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          id?: string
          is_urgent?: boolean
          project_id?: string | null
          requested_at?: string
          status?: string
          title?: string
          updated_at?: string
          work_type?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "work_logs_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_logs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_logs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_logs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_project_profit"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "work_logs_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workflow_automations: {
        Row: {
          action_config: NonNullable<Json>
          action_type: Database["public"]["Enums"]["automation_action_type"]
          conditions: Json | null
          created_at: string
          created_by: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          recipient_config: NonNullable<Json>
          trigger_config: NonNullable<Json>
          trigger_type: Database["public"]["Enums"]["automation_trigger_type"]
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          action_config?: NonNullable<Json>
          action_type: Database["public"]["Enums"]["automation_action_type"]
          conditions?: Json | null
          created_at?: string
          created_by: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          recipient_config?: NonNullable<Json>
          trigger_config?: NonNullable<Json>
          trigger_type: Database["public"]["Enums"]["automation_trigger_type"]
          updated_at?: string
          workspace_id: string
        }
        Update: {
          action_config?: NonNullable<Json>
          action_type?: Database["public"]["Enums"]["automation_action_type"]
          conditions?: Json | null
          created_at?: string
          created_by?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          recipient_config?: NonNullable<Json>
          trigger_config?: NonNullable<Json>
          trigger_type?: Database["public"]["Enums"]["automation_trigger_type"]
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workflow_automations_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspace_goals: {
        Row: {
          created_at: string | null
          id: string
          month: string
          projects_goal: number | null
          revenue_goal: number | null
          updated_at: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          month: string
          projects_goal?: number | null
          revenue_goal?: number | null
          updated_at?: string | null
          workspace_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          month?: string
          projects_goal?: number | null
          revenue_goal?: number | null
          updated_at?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_goals_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspace_invitations: {
        Row: {
          accepted_at: string | null
          created_at: string
          email: string
          email_hash: string | null
          email_masked: string | null
          expires_at: string
          id: string
          invited_by: string | null
          role: Database["public"]["Enums"]["app_role"]
          token: string
          token_hash: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          created_at?: string
          email: string
          email_hash?: string | null
          email_masked?: string | null
          expires_at?: string
          id?: string
          invited_by?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          token?: string
          token_hash?: string | null
          workspace_id: string
        }
        Update: {
          accepted_at?: string | null
          created_at?: string
          email?: string
          email_hash?: string | null
          email_masked?: string | null
          expires_at?: string
          id?: string
          invited_by?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          token?: string
          token_hash?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_invitations_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspace_members: {
        Row: {
          created_at: string
          hourly_rate: number | null
          id: string
          invited_at: string
          is_active: boolean
          joined_at: string | null
          role: Database["public"]["Enums"]["app_role"]
          specialization: string[] | null
          updated_at: string
          user_id: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          hourly_rate?: number | null
          id?: string
          invited_at?: string
          is_active?: boolean
          joined_at?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          specialization?: string[] | null
          updated_at?: string
          user_id: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          hourly_rate?: number | null
          id?: string
          invited_at?: string
          is_active?: boolean
          joined_at?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          specialization?: string[] | null
          updated_at?: string
          user_id?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_members_user_profile_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workspace_members_user_profile_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workspace_members_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspace_role_labels: {
        Row: {
          custom_label: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at: string | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          custom_label: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at?: string | null
          workspace_id: string
        }
        Update: {
          custom_label?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_role_labels_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspace_role_permissions: {
        Row: {
          created_at: string
          enabled: boolean
          id: string
          permission_key: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enabled?: boolean
          id?: string
          permission_key: string
          role: Database["public"]["Enums"]["app_role"]
          updated_at?: string
          workspace_id: string
        }
        Update: {
          created_at?: string
          enabled?: boolean
          id?: string
          permission_key?: string
          role?: Database["public"]["Enums"]["app_role"]
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_role_permissions_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspace_storage: {
        Row: {
          addon_tier: string | null
          base_storage_bytes: number
          created_at: string
          extra_storage_bytes: number
          id: string
          last_calculated_at: string
          storage_limit_bytes: number
          storage_used_bytes: number
          stripe_addon_subscription_id: string | null
          updated_at: string
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          addon_tier?: string | null
          base_storage_bytes?: number
          created_at?: string
          extra_storage_bytes?: number
          id?: string
          last_calculated_at?: string
          storage_limit_bytes?: number
          storage_used_bytes?: number
          stripe_addon_subscription_id?: string | null
          updated_at?: string
          workspace_id: string
        }
        Update: {
          addon_tier?: string | null
          base_storage_bytes?: number
          created_at?: string
          extra_storage_bytes?: number
          id?: string
          last_calculated_at?: string
          storage_limit_bytes?: number
          storage_used_bytes?: number
          stripe_addon_subscription_id?: string | null
          updated_at?: string
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_storage_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: true
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspace_time_settings: {
        Row: {
          allow_multiple_timers: boolean
          auto_pause_columns: string[] | null
          auto_start_columns: string[] | null
          created_at: string
          id: string
          inactivity_alert_hours: number | null
          production_columns: string[] | null
          require_adjustment_reason: boolean
          sla_alert_hours: number | null
          updated_at: string
          waiting_columns: string[] | null
          workspace_id: string
        }
        ComputedFields: never
        Insert: {
          allow_multiple_timers?: boolean
          auto_pause_columns?: string[] | null
          auto_start_columns?: string[] | null
          created_at?: string
          id?: string
          inactivity_alert_hours?: number | null
          production_columns?: string[] | null
          require_adjustment_reason?: boolean
          sla_alert_hours?: number | null
          updated_at?: string
          waiting_columns?: string[] | null
          workspace_id: string
        }
        Update: {
          allow_multiple_timers?: boolean
          auto_pause_columns?: string[] | null
          auto_start_columns?: string[] | null
          created_at?: string
          id?: string
          inactivity_alert_hours?: number | null
          production_columns?: string[] | null
          require_adjustment_reason?: boolean
          sla_alert_hours?: number | null
          updated_at?: string
          waiting_columns?: string[] | null
          workspace_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "workspace_time_settings_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: true
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspaces: {
        Row: {
          country: Database["public"]["Enums"]["country_region"]
          created_at: string
          currency: string
          id: string
          locale: string
          logo_url: string | null
          name: string
          onboarding_business_type: string | null
          onboarding_completed: boolean
          onboarding_completed_at: string | null
          owner_id: string | null
          past_due_since: string | null
          slug: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          subscription_plan: Database["public"]["Enums"]["subscription_plan"]
          subscription_status: string
          timezone: string
          trial_ends_at: string | null
          updated_at: string
          vat_country: string
          vat_rate_default: number
          vat_regime: string
        }
        ComputedFields: never
        Insert: {
          country?: Database["public"]["Enums"]["country_region"]
          created_at?: string
          currency?: string
          id?: string
          locale?: string
          logo_url?: string | null
          name: string
          onboarding_business_type?: string | null
          onboarding_completed?: boolean
          onboarding_completed_at?: string | null
          owner_id?: string | null
          past_due_since?: string | null
          slug: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subscription_plan?: Database["public"]["Enums"]["subscription_plan"]
          subscription_status?: string
          timezone?: string
          trial_ends_at?: string | null
          updated_at?: string
          vat_country?: string
          vat_rate_default?: number
          vat_regime?: string
        }
        Update: {
          country?: Database["public"]["Enums"]["country_region"]
          created_at?: string
          currency?: string
          id?: string
          locale?: string
          logo_url?: string | null
          name?: string
          onboarding_business_type?: string | null
          onboarding_completed?: boolean
          onboarding_completed_at?: string | null
          owner_id?: string | null
          past_due_since?: string | null
          slug?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subscription_plan?: Database["public"]["Enums"]["subscription_plan"]
          subscription_status?: string
          timezone?: string
          trial_ends_at?: string | null
          updated_at?: string
          vat_country?: string
          vat_rate_default?: number
          vat_regime?: string
        }
        Relationships: []
      }
    }
    Views: {
      profiles_full: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          email: string | null
          full_name: string | null
          id: string | null
          is_blocked: boolean | null
          is_internal_test: boolean | null
          last_login_at: string | null
          phone: string | null
          source: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          email?: never
          full_name?: string | null
          id?: string | null
          is_blocked?: boolean | null
          is_internal_test?: boolean | null
          last_login_at?: string | null
          phone?: string | null
          source?: string | null
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          email?: never
          full_name?: string | null
          id?: string | null
          is_blocked?: boolean | null
          is_internal_test?: boolean | null
          last_login_at?: string | null
          phone?: string | null
          source?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      projects_full: {
        Row: {
          address: string | null
          agreed_value: number | null
          captacao_column_id: string | null
          category: Database["public"]["Enums"]["project_category"] | null
          city: string | null
          client_id: string | null
          client_paid_at: string | null
          client_payment_due_date: string | null
          client_payment_status: string | null
          competence_month: string | null
          country: string | null
          created_at: string | null
          created_by: string | null
          current_phase: Database["public"]["Enums"]["kanban_phase"] | null
          custo_captacao: number | null
          custo_edicao: number | null
          custom_category_id: string | null
          custos_extras: number | null
          custos_extras_paid_at: string | null
          custos_extras_payment_status: string | null
          delivered_at: string | null
          delivery_date: string | null
          drive_folder_url: string | null
          dropbox_folder_url: string | null
          edicao_column_id: string | null
          edit_kind: string | null
          estimated_costs: number | null
          frameio_project_id: string | null
          google_meet_url: string | null
          id: string | null
          internal_notes: string | null
          is_delivered: boolean | null
          item_type: string | null
          name: string | null
          notes: string | null
          payment_method: string | null
          priority: Database["public"]["Enums"]["priority_level"] | null
          project_code: string | null
          region: string | null
          search_code: string | null
          search_name: string | null
          shoot_date: string | null
          shoot_end_time: string | null
          shoot_start_time: string | null
          type: Database["public"]["Enums"]["project_type"] | null
          updated_at: string | null
          updated_by: string | null
          workspace_id: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "projects_captacao_column_id_fkey"
            columns: ["captacao_column_id"]
            isOneToOne: false
            referencedRelation: "kanban_columns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_custom_category_id_fkey"
            columns: ["custom_category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_edicao_column_id_fkey"
            columns: ["edicao_column_id"]
            isOneToOne: false
            referencedRelation: "kanban_columns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      v_collaborator_payments: {
        Row: {
          avatar_url: string | null
          client_id: string | null
          client_name: string | null
          collaborator_name: string | null
          competence_month: string | null
          cost_amount: number | null
          delivered_at: string | null
          delivery_date: string | null
          external_name: string | null
          is_delivered: boolean | null
          is_external: boolean | null
          paid_at: string | null
          payment_amount: number | null
          payment_status: Database["public"]["Enums"]["payment_status"] | null
          phase: Database["public"]["Enums"]["kanban_phase"] | null
          project_code: string | null
          project_id: string | null
          project_name: string | null
          team_id: string | null
          user_id: string | null
          workspace_id: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "project_team_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_team_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_team_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "v_project_profit"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_team_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_team_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      v_project_profit: {
        Row: {
          agreed_value: number | null
          client_id: string | null
          client_name: string | null
          client_paid_at: string | null
          client_payment_status: string | null
          competence_month: string | null
          cost_lines_total: number | null
          created_at: string | null
          current_phase: Database["public"]["Enums"]["kanban_phase"] | null
          custo_captacao: number | null
          custo_edicao: number | null
          custos_extras: number | null
          custos_extras_paid_at: string | null
          custos_extras_payment_status: string | null
          delivered_at: string | null
          delivery_date: string | null
          id: string | null
          is_delivered: boolean | null
          margin_percent: number | null
          name: string | null
          profit: number | null
          project_code: string | null
          total_cost: number | null
          workspace_id: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "projects_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
      workspace_members_secure: {
        Row: {
          created_at: string | null
          hourly_rate: number | null
          id: string | null
          invited_at: string | null
          is_active: boolean | null
          joined_at: string | null
          role: Database["public"]["Enums"]["app_role"] | null
          specialization: string[] | null
          updated_at: string | null
          user_id: string | null
          workspace_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          hourly_rate?: never
          id?: string | null
          invited_at?: string | null
          is_active?: boolean | null
          joined_at?: string | null
          role?: Database["public"]["Enums"]["app_role"] | null
          specialization?: string[] | null
          updated_at?: string | null
          user_id?: string | null
          workspace_id?: string | null
        }
        Update: {
          created_at?: string | null
          hourly_rate?: never
          id?: string | null
          invited_at?: string | null
          is_active?: boolean | null
          joined_at?: string | null
          role?: Database["public"]["Enums"]["app_role"] | null
          specialization?: string[] | null
          updated_at?: string | null
          user_id?: string | null
          workspace_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "workspace_members_user_profile_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workspace_members_user_profile_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles_full"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "workspace_members_workspace_id_fkey"
            columns: ["workspace_id"]
            isOneToOne: false
            referencedRelation: "workspaces"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      accept_workspace_invitation: { Args: { p_token: string }; Returns: Json }
      add_gallery_extras_to_project: {
        Args: { p_gallery_id: string }
        Returns: number
      }
      add_workspace_storage: {
        Args: { p_bytes: number; p_workspace_id: string }
        Returns: undefined
      }
      admin_manage_workspace_billing: {
        Args: {
          p_action: string
          p_days?: number
          p_reason?: string
          p_workspace_id: string
        }
        Returns: Json
      }
      begin_video_execution: {
        Args: { p_id: string; p_kind: string }
        Returns: boolean
      }
      can_access_feature: {
        Args: { p_feature: string; p_workspace_id: string }
        Returns: boolean
      }
      can_access_realtime_topic: {
        Args: { topic_name: string }
        Returns: boolean
      }
      can_deliver_project: {
        Args: { p_phase: string; p_project_id: string }
        Returns: Json
      }
      can_edit_project: {
        Args: { _project_id: string; _user_id: string }
        Returns: boolean
      }
      can_manage_conversation_members: {
        Args: { _conversation_id: string; _user_id: string }
        Returns: boolean
      }
      can_view_profile: { Args: { _profile_id: string }; Returns: boolean }
      can_view_profile_email: {
        Args: { _profile_id: string }
        Returns: boolean
      }
      can_view_project_financials: {
        Args: { _workspace_id: string }
        Returns: boolean
      }
      check_public_rate_limit: {
        Args: {
          _action: string
          _identifier: string
          _max_failures?: number
          _window_minutes?: number
        }
        Returns: boolean
      }
      check_storage_quota: {
        Args: { p_file_size_bytes: number; p_workspace_id: string }
        Returns: Json
      }
      check_video_execution: { Args: { p_id: string }; Returns: boolean }
      claim_automation_jobs: {
        Args: { _limit?: number }
        Returns: {
          attempts: number
          created_at: string
          created_by: string | null
          event_type: string
          finished_at: string | null
          id: string
          last_error: string | null
          max_attempts: number
          next_run_at: string
          payload: NonNullable<Json>
          started_at: string | null
          status: Database["public"]["Enums"]["automation_job_status"]
          updated_at: string
          workspace_id: string
        }[]
        SetofOptions: {
          from: "*"
          to: "automation_jobs"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      claim_pr2_video_canary: {
        Args: { p_digest: string; p_id: string }
        Returns: boolean
      }
      claim_webhook_worker_dispatch: {
        Args: { p_id: string; p_intent: string; p_signature: string }
        Returns: boolean
      }
      complete_automation_job: {
        Args: { _error?: string; _job_id: string; _success: boolean }
        Returns: undefined
      }
      complete_workspace_onboarding: {
        Args: { p_business_type: string; p_workspace_id: string }
        Returns: undefined
      }
      count_admin_workspaces: { Args: { p_user_id: string }; Returns: number }
      count_total_invited_users: {
        Args: { p_user_id: string }
        Returns: number
      }
      count_total_projects: { Args: { p_user_id: string }; Returns: number }
      create_workspace_with_admin: {
        Args: {
          p_country?: Database["public"]["Enums"]["country_region"]
          p_currency?: string
          p_locale?: string
          p_name: string
          p_slug: string
          p_timezone?: string
        }
        Returns: string
      }
      decrypt_oauth_token: {
        Args: { _encrypted_token: string; _user_id: string }
        Returns: string
      }
      deliver_project:
        | {
            Args: {
              p_phase: string
              p_project_id: string
              p_target_column_id: string
            }
            Returns: Json
          }
        | {
            Args: {
              p_delivered_at?: string
              p_phase: string
              p_project_id: string
              p_target_column_id: string
            }
            Returns: Json
          }
      encrypt_oauth_token: {
        Args: { _token: string; _user_id: string }
        Returns: string
      }
      enqueue_automation_job: {
        Args: { _event_type: string; _payload: Json; _workspace_id: string }
        Returns: string
      }
      finish_pr2_video_canary: {
        Args: { p_id: string; p_proof: Json }
        Returns: boolean
      }
      finish_video_execution: {
        Args: { p_id: string; p_ok: boolean }
        Returns: boolean
      }
      finish_webhook_worker_dispatch: {
        Args: { p_id: string; p_status: number }
        Returns: boolean
      }
      get_blog_analytics: {
        Args: { days_back?: number }
        Returns: {
          post_id: string
          unique_sessions: number
          view_count: number
        }[]
      }
      get_contract_by_token: { Args: { _token: string }; Returns: Json }
      get_contract_sign_token: {
        Args: { _contract_id: string }
        Returns: string
      }
      get_conversation_page: {
        Args: { _before?: string; _conversation_id: string; _limit?: number }
        Returns: Json
      }
      get_daily_page_views: {
        Args: { days_back?: number }
        Returns: {
          unique_sessions: number
          view_count: number
          view_date: string
        }[]
      }
      get_dashboard_metrics: { Args: { p_workspace_id: string }; Returns: Json }
      get_effective_vat: {
        Args: { p_client_id?: string; p_workspace_id: string }
        Returns: {
          source: string
          vat_rate: number
          vat_regime: string
        }[]
      }
      get_invitation_by_token: {
        Args: { _token: string }
        Returns: {
          accepted_at: string
          email: string
          email_masked: string
          expires_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          workspace_id: string
          workspace_name: string
        }[]
      }
      get_kanban_board: {
        Args: {
          p_is_collaborator?: boolean
          p_phase: string
          p_user_id: string
          p_workspace_id: string
        }
        Returns: Json
      }
      get_kanban_board_unchecked: {
        Args: {
          p_is_collaborator?: boolean
          p_phase: string
          p_user_id: string
          p_workspace_id: string
        }
        Returns: Json
      }
      get_kanban_metrics: {
        Args: {
          p_end_date?: string
          p_start_date?: string
          p_workspace_id: string
        }
        Returns: Json
      }
      get_kanban_metrics_unchecked: {
        Args: {
          p_end_date?: string
          p_start_date?: string
          p_workspace_id: string
        }
        Returns: Json
      }
      get_monthly_summary: {
        Args: { p_month: number; p_workspace_id: string; p_year: number }
        Returns: {
          delivered_count: number
          extras_paid: number
          extras_pending: number
          margin_percent: number
          project_count: number
          team_payments_paid: number
          team_payments_pending: number
          total_cost: number
          total_profit: number
          total_revenue: number
        }[]
      }
      get_monthly_summary_unchecked: {
        Args: { p_month: number; p_workspace_id: string; p_year: number }
        Returns: {
          delivered_count: number
          extras_paid: number
          extras_pending: number
          margin_percent: number
          project_count: number
          team_payments_paid: number
          team_payments_pending: number
          total_cost: number
          total_profit: number
          total_revenue: number
        }[]
      }
      get_page_analytics: {
        Args: { days_back?: number }
        Returns: {
          page_path: string
          page_title: string
          unique_sessions: number
          view_count: number
        }[]
      }
      get_page_view_counts: {
        Args: Record<PropertyKey, never>
        Returns: {
          month_views: number
          today_views: number
          week_views: number
        }[]
      }
      get_plan_resource_limit: {
        Args: { p_plan: string; p_resource: string }
        Returns: number
      }
      get_plan_seat_limit: { Args: { p_plan: string }; Returns: number }
      get_project_team_roster: {
        Args: { _project_id: string }
        Returns: {
          external_name: string
          id: string
          is_external: boolean
          phase: string
          user_id: string
        }[]
      }
      get_project_time_summary: {
        Args: { p_project_id: string }
        Returns: Json
      }
      get_user_subscription_info: {
        Args: { p_user_id: string }
        Returns: {
          current_period_end: string
          projects_limit: number
          subscription_plan: Database["public"]["Enums"]["subscription_plan"]
          subscription_status: string
          trial_ends_at: string
          users_limit: number
          workspaces_limit: number
        }[]
      }
      get_video_approval_token: {
        Args: { p_token_id: string }
        Returns: string
      }
      get_video_approval_token_secret: {
        Args: { p_token_id: string }
        Returns: string
      }
      get_workspace_financial_summary: {
        Args: { p_workspace_id: string }
        Returns: {
          invoices_overdue_count: number
          invoices_paid_count: number
          invoices_pending_count: number
          overdue_total: number
          pending_total: number
          revenue_last_month: number
          revenue_this_month: number
          revenue_total: number
        }[]
      }
      get_workspace_projects_summary: {
        Args: { p_workspace_id: string }
        Returns: {
          projects_by_status: Json
          projects_with_overdue_invoices: number
          total_projects: number
        }[]
      }
      get_workspace_role: {
        Args: { _user_id: string; _workspace_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      has_workspace_permission: {
        Args: {
          _permission_key: string
          _user_id: string
          _workspace_id: string
        }
        Returns: boolean
      }
      hash_email: { Args: { _email: string }; Returns: string }
      hash_invitation_token: { Args: { _token: string }; Returns: string }
      increment_promo_code_usage: {
        Args: { code_text: string }
        Returns: undefined
      }
      initialize_workspace_permissions: {
        Args: { _workspace_id: string }
        Returns: undefined
      }
      is_conversation_member: {
        Args: { p_conversation_id: string; p_user_id: string }
        Returns: boolean
      }
      is_conversation_member_secure: {
        Args: { _conversation_id: string; _user_id: string }
        Returns: boolean
      }
      is_internal_test_account: {
        Args: { check_user_id: string }
        Returns: boolean
      }
      is_month_closed: {
        Args: { _at: string; _workspace_id: string }
        Returns: boolean
      }
      is_project_chat_in_user_workspace: {
        Args: { p_conversation_id: string; p_user_id: string }
        Returns: boolean
      }
      is_protected_account: { Args: { _email: string }; Returns: boolean }
      is_public_channel_in_user_workspace: {
        Args: { p_conversation_id: string; p_user_id: string }
        Returns: boolean
      }
      is_service_role: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_system_admin:
        | { Args: Record<PropertyKey, never>; Returns: boolean }
        | { Args: { _user_id: string }; Returns: boolean }
      is_valid_invitation_token: {
        Args: { _token: string; _workspace_id: string }
        Returns: boolean
      }
      is_workspace_admin: {
        Args: { _user_id: string; _workspace_id: string }
        Returns: boolean
      }
      is_workspace_member: {
        Args: { _user_id: string; _workspace_id: string }
        Returns: boolean
      }
      log_admin_action: {
        Args: {
          p_action: string
          p_details?: Json
          p_target_id: string
          p_target_type: string
        }
        Returns: string
      }
      log_public_access_attempt: {
        Args: { _action: string; _identifier: string; _succeeded: boolean }
        Returns: undefined
      }
      mark_contract_viewed: {
        Args: { _token: string; _user_agent?: string }
        Returns: Json
      }
      mark_project_client_paid: {
        Args: { _paid_at: string; _project_id: string; _workspace_id: string }
        Returns: Json
      }
      mask_email: { Args: { _email: string }; Returns: string }
      normalize_search_text: { Args: { p_text: string }; Returns: string }
      notify_gallery_event: {
        Args: { p_gallery: string; p_message: string; p_title: string }
        Returns: undefined
      }
      pay_team_batch: {
        Args: {
          p_expected_total: number
          p_ids: string[]
          p_receipt_path?: string
          p_workspace_id: string
        }
        Returns: Json
      }
      private_video_claim: {
        Args: { p_operation: string; p_user: string }
        Returns: string
      }
      private_video_client_feedback: {
        Args: {
          p_body: string
          p_request: string
          p_timestamp: number
          p_type: string
          p_user: string
          p_version: string
        }
        Returns: boolean
      }
      private_video_client_list: {
        Args: {
          p_project: string
          p_task: string
          p_user: string
          p_ws: string
        }
        Returns: Json
      }
      private_video_client_reopen: {
        Args: { p_user: string; p_version: string }
        Returns: boolean
      }
      private_video_client_withdraw: {
        Args: { p_user: string; p_version: string }
        Returns: boolean
      }
      private_video_comment_manage: {
        Args: {
          p_body?: string
          p_comment?: string
          p_digest?: string
          p_op: string
          p_request?: string
          p_user?: string
          p_version: string
        }
        Returns: boolean
      }
      private_video_comment_reply: {
        Args: {
          p_body: string
          p_parent: string
          p_request: string
          p_user: string
          p_version: string
        }
        Returns: boolean
      }
      private_video_context: {
        Args: {
          p_project: string
          p_task: string
          p_user: string
          p_ws: string
        }
        Returns: Json
      }
      private_video_deliverable_labels: {
        Args: { p_versions: string[] }
        Returns: Json
      }
      private_video_feedback: {
        Args: {
          p_body: string
          p_digest: string
          p_name: string
          p_request: string
          p_timestamp?: number
          p_type: string
          p_version: string
        }
        Returns: boolean
      }
      private_video_finish: {
        Args: { p_claim: string; p_operation: string; p_uid: string }
        Returns: boolean
      }
      private_video_hold: {
        Args: { p_claim: string; p_key: string; p_operation: string }
        Returns: boolean
      }
      private_video_issue: {
        Args: {
          p_bytes: number
          p_name: string
          p_operation: string
          p_project: string
          p_task: string
          p_user: string
          p_ws: string
        }
        Returns: Json
      }
      private_video_link: {
        Args: {
          p_digest: string
          p_expires: string
          p_project: string
          p_task: string
          p_user: string
          p_ws: string
        }
        Returns: boolean
      }
      private_video_link_status: {
        Args: { p_digest: string }
        Returns: boolean
      }
      private_video_list: {
        Args: { p_digest?: string; p_user?: string; p_ws?: string }
        Returns: Json
      }
      private_video_operation: {
        Args: { p_operation: string; p_user: string }
        Returns: Json
      }
      private_video_persist: {
        Args: { p_operation: string; p_user: string }
        Returns: Json
      }
      private_video_read: {
        Args: { p_digest?: string; p_user?: string; p_version: string }
        Returns: Json
      }
      private_video_recover: {
        Args: {
          p_claim: string
          p_operation: string
          p_uid: string
          p_user: string
        }
        Returns: boolean
      }
      private_video_retention_pending: {
        Args: { p_limit?: number }
        Returns: Json
      }
      private_video_retention_preview: {
        Args: { p_days?: number }
        Returns: Json
      }
      private_video_retention_result: {
        Args: {
          p_error?: string
          p_key: string
          p_ok: boolean
          p_provider: string
        }
        Returns: boolean
      }
      private_video_retention_withdraw: {
        Args: { p_limit?: number }
        Returns: number
      }
      private_video_revoke: {
        Args: { p_digest: string; p_user: string }
        Returns: boolean
      }
      private_video_revoke_scope: {
        Args: {
          p_project: string
          p_task: string
          p_user: string
          p_ws: string
        }
        Returns: boolean
      }
      private_video_set_deliverable: {
        Args: { p_label: string; p_user: string; p_version: string }
        Returns: boolean
      }
      private_video_sibling_approval: {
        Args: { p_version: string }
        Returns: Json
      }
      private_video_usage: {
        Args: { p_user: string; p_ws: string }
        Returns: Json
      }
      private_video_withdraw: {
        Args: { p_abort?: boolean; p_operation: string; p_user: string }
        Returns: boolean
      }
      queue_gallery_cleanup: {
        Args: { p_gallery_id: string }
        Returns: boolean
      }
      record_promo_redemption: {
        Args: { _promo_code_id: string; _workspace_id?: string }
        Returns: boolean
      }
      record_video_grant: {
        Args: { p_execution: string; p_expires: string }
        Returns: boolean
      }
      reopen_project: { Args: { p_project_id: string }; Returns: Json }
      reorder_kanban_columns: {
        Args: { p_phase: string; p_positions: Json; p_workspace_id: string }
        Returns: undefined
      }
      reserve_gallery_upload: {
        Args: { p_gallery_id: string }
        Returns: boolean
      }
      send_month_end_reminders: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      sign_contract_public: {
        Args: {
          _ip_address?: string
          _signature_data: string
          _signer_name: string
          _token: string
          _user_agent?: string
        }
        Returns: Json
      }
      validate_promo_code: { Args: { _code: string }; Returns: Json }
      verify_beta_token: {
        Args: { _token: string }
        Returns: {
          email: string
          expires_at: string
          id: string
          is_valid: boolean
          used_at: string
          used_by: string
        }[]
      }
      verify_invitation_token: {
        Args: { _token: string }
        Returns: {
          accepted_at: string
          email: string
          email_masked: string
          expires_at: string
          id: string
          is_valid: boolean
          role: Database["public"]["Enums"]["app_role"]
          workspace_id: string
          workspace_name: string
        }[]
      }
      verify_webhook_worker_digest: {
        Args: { p_digest: string }
        Returns: boolean
      }
      video_control_status: { Args: Record<PropertyKey, never>; Returns: Json }
      webhook_inbox_claim_batch: {
        Args: { p_limit?: number }
        Returns: {
          attempts: number
          created_at: string
          event_id: string
          event_type: string | null
          id: string
          last_error: string | null
          locked_at: string | null
          max_attempts: number
          next_retry_at: string
          payload: NonNullable<Json>
          processed_at: string | null
          provider: string
          status: string
          updated_at: string
        }[]
        SetofOptions: {
          from: "*"
          to: "webhook_inbox"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      webhook_inbox_mark_failed: {
        Args: { p_error: string; p_id: string }
        Returns: undefined
      }
      webhook_inbox_mark_processed: {
        Args: { p_id: string }
        Returns: undefined
      }
      webhook_inbox_resolve: { Args: { p_id: string }; Returns: undefined }
      webhook_inbox_retry_now: { Args: { p_id: string }; Returns: undefined }
      workspace_is_active: {
        Args: { p_workspace_id: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "edicao" | "captacao" | "gestao" | "visualizacao"
      automation_action_type: "send_email" | "notify_in_app" | "webhook"
      automation_job_status: "pending" | "running" | "done" | "failed" | "dead"
      automation_trigger_type:
        | "card_enters_column"
        | "card_leaves_column"
        | "card_moved"
        | "project_created"
        | "project_delivered"
        | "project_archived"
        | "comment_added"
      contract_status:
        | "draft"
        | "sent"
        | "viewed"
        | "signed"
        | "expired"
        | "cancelled"
      conversation_type: "channel" | "project" | "dm"
      cost_category:
        | "equipamento"
        | "deslocacao"
        | "alojamento"
        | "alimentacao"
        | "equipa"
        | "software"
        | "outro"
      country_region: "PT" | "BR"
      followup_status: "open" | "done"
      invoice_status: "rascunho" | "emitida" | "paga" | "vencida" | "cancelada"
      kanban_phase: "captacao" | "edicao"
      lead_status:
        | "novo"
        | "contactado"
        | "qualificado"
        | "proposta"
        | "negociacao"
        | "ganho"
        | "perdido"
      message_type: "text" | "post" | "system"
      payment_status: "pendente" | "pago" | "vencido" | "cancelado"
      priority_level: "baixa" | "media" | "alta" | "urgente"
      project_category: "hotel" | "experiencia" | "evento" | "outro"
      project_type: "fotografia" | "video" | "foto_video"
      subscription_plan: "essencial" | "pro" | "studio" | "starter"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "edicao", "captacao", "gestao", "visualizacao"],
      automation_action_type: ["send_email", "notify_in_app", "webhook"],
      automation_job_status: ["pending", "running", "done", "failed", "dead"],
      automation_trigger_type: [
        "card_enters_column",
        "card_leaves_column",
        "card_moved",
        "project_created",
        "project_delivered",
        "project_archived",
        "comment_added",
      ],
      contract_status: [
        "draft",
        "sent",
        "viewed",
        "signed",
        "expired",
        "cancelled",
      ],
      conversation_type: ["channel", "project", "dm"],
      cost_category: [
        "equipamento",
        "deslocacao",
        "alojamento",
        "alimentacao",
        "equipa",
        "software",
        "outro",
      ],
      country_region: ["PT", "BR"],
      followup_status: ["open", "done"],
      invoice_status: ["rascunho", "emitida", "paga", "vencida", "cancelada"],
      kanban_phase: ["captacao", "edicao"],
      lead_status: [
        "novo",
        "contactado",
        "qualificado",
        "proposta",
        "negociacao",
        "ganho",
        "perdido",
      ],
      message_type: ["text", "post", "system"],
      payment_status: ["pendente", "pago", "vencido", "cancelado"],
      priority_level: ["baixa", "media", "alta", "urgente"],
      project_category: ["hotel", "experiencia", "evento", "outro"],
      project_type: ["fotografia", "video", "foto_video"],
      subscription_plan: ["essencial", "pro", "studio", "starter"],
    },
  },
} as const
