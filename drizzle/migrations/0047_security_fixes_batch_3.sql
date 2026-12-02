CREATE OR REPLACE FUNCTION public.reorder_kanban_columns(p_workspace_id uuid, p_phase text, p_positions jsonb)
 RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path TO 'public'
AS $function$
DECLARE
  v_caller uuid := auth.uid();
  v_final_id uuid;
  v_final_position int;
  v_max_position int;
BEGIN
  IF v_caller IS NULL THEN RAISE EXCEPTION 'Not authenticated'; END IF;
  IF NOT public.is_workspace_admin(v_caller, p_workspace_id) THEN
    RAISE EXCEPTION 'Only workspace admins can reorder columns';
  END IF;
  SELECT id INTO v_final_id FROM public.kanban_columns
  WHERE workspace_id = p_workspace_id AND phase = p_phase AND is_final = true LIMIT 1;
  IF v_final_id IS NOT NULL THEN
    SELECT (elem->>'position')::int INTO v_final_position
    FROM jsonb_array_elements(p_positions) AS elem WHERE (elem->>'id')::uuid = v_final_id;
    SELECT MAX((elem->>'position')::int) INTO v_max_position FROM jsonb_array_elements(p_positions) AS elem;
    IF v_final_position IS NOT NULL AND v_final_position <> v_max_position THEN
      RAISE EXCEPTION 'Final column must remain the last position';
    END IF;
  END IF;
  UPDATE public.kanban_columns kc
  SET position = (upd->>'position')::int, updated_at = now()
  FROM jsonb_array_elements(p_positions) AS upd
  WHERE kc.id = (upd->>'id')::uuid AND kc.workspace_id = p_workspace_id AND kc.phase = p_phase;
END;
$function$;

CREATE OR REPLACE FUNCTION public.guard_calendar_event_owner()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  IF NEW.created_by IS DISTINCT FROM OLD.created_by
     AND auth.uid() IS NOT NULL
     AND NOT public.is_workspace_admin(auth.uid(), OLD.workspace_id) THEN
    RAISE EXCEPTION 'Not allowed to change the event owner';
  END IF;
  IF NEW.workspace_id IS DISTINCT FROM OLD.workspace_id AND auth.uid() IS NOT NULL THEN
    RAISE EXCEPTION 'Not allowed to move events between workspaces';
  END IF;
  RETURN NEW;
END;
$$;
DROP TRIGGER IF EXISTS guard_calendar_event_owner ON public.calendar_events;
CREATE TRIGGER guard_calendar_event_owner BEFORE UPDATE ON public.calendar_events
FOR EACH ROW EXECUTE FUNCTION public.guard_calendar_event_owner();

REVOKE EXECUTE ON FUNCTION public.record_promo_redemption(uuid, uuid) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_promo_redemption(uuid, uuid) TO service_role;