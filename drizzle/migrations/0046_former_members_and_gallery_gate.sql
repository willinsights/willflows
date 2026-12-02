DROP POLICY "Members can view their conversations" ON public.conversations;
CREATE POLICY "Members can view their conversations" ON public.conversations FOR SELECT TO authenticated
USING (((created_by = auth.uid()) AND public.is_workspace_member(auth.uid(), workspace_id)) OR public.is_conversation_member(id, auth.uid()) OR public.is_public_channel_in_user_workspace(id, auth.uid()));

CREATE OR REPLACE FUNCTION public.can_manage_conversation_members(_conversation_id uuid, _user_id uuid)
 RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path TO 'public'
AS $function$
  SELECT (_user_id = auth.uid() OR auth.role() = 'service_role' OR public.is_system_admin()) AND (EXISTS (
    SELECT 1 FROM conversations c
    JOIN workspace_members wm ON wm.workspace_id = c.workspace_id AND wm.user_id = _user_id AND wm.is_active = true
    WHERE c.id = _conversation_id AND c.created_by = _user_id
  ) OR EXISTS (
    SELECT 1 FROM workspace_members wm
    JOIN conversations c ON c.workspace_id = wm.workspace_id
    WHERE c.id = _conversation_id AND wm.user_id = _user_id
    AND wm.role IN ('admin', 'edicao') AND wm.is_active = true
  ));
$function$;

DROP POLICY "Event creators and admins can update events" ON public.calendar_events;
CREATE POLICY "Event creators and admins can update events" ON public.calendar_events FOR UPDATE TO authenticated
USING (((created_by = auth.uid()) AND public.is_workspace_member(auth.uid(), workspace_id)) OR public.is_workspace_admin(auth.uid(), workspace_id))
WITH CHECK (((created_by = auth.uid()) AND public.is_workspace_member(auth.uid(), workspace_id)) OR public.is_workspace_admin(auth.uid(), workspace_id));

DROP POLICY "Event creators can manage attendees" ON public.event_attendees;
CREATE POLICY "Event creators can manage attendees" ON public.event_attendees FOR ALL TO authenticated
USING (EXISTS (SELECT 1 FROM public.calendar_events e WHERE e.id = event_attendees.event_id
  AND (((e.created_by = auth.uid()) AND public.is_workspace_member(auth.uid(), e.workspace_id)) OR public.is_workspace_admin(auth.uid(), e.workspace_id))))
WITH CHECK (EXISTS (SELECT 1 FROM public.calendar_events e WHERE e.id = event_attendees.event_id
  AND (((e.created_by = auth.uid()) AND public.is_workspace_member(auth.uid(), e.workspace_id)) OR public.is_workspace_admin(auth.uid(), e.workspace_id))));

DROP POLICY "Members view gallery photos" ON public.gallery_photos;
CREATE POLICY "Members view gallery photos" ON public.gallery_photos FOR SELECT TO authenticated
USING (public.is_workspace_member(auth.uid(), workspace_id) AND public.can_access_feature(workspace_id, 'photoGalleries'));