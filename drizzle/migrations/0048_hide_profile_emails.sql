CREATE OR REPLACE FUNCTION public.can_view_profile_email(_profile_id uuid)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT auth.uid() IS NOT NULL AND (
    _profile_id = auth.uid()
    OR public.is_system_admin()
    OR EXISTS (
      SELECT 1 FROM workspace_members me JOIN workspace_members them ON me.workspace_id = them.workspace_id
      WHERE me.user_id = auth.uid() AND me.is_active AND them.user_id = _profile_id AND them.is_active
        AND public.has_workspace_permission(auth.uid(), me.workspace_id, 'team.view')
    )
  )
$$;
REVOKE EXECUTE ON FUNCTION public.can_view_profile_email(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.can_view_profile_email(uuid) TO authenticated;

REVOKE SELECT ON public.profiles FROM anon, authenticated;
GRANT SELECT (id, full_name, avatar_url, phone, created_at, updated_at, is_internal_test, last_login_at, source, is_blocked)
  ON public.profiles TO authenticated;

CREATE OR REPLACE VIEW public.profiles_full WITH (security_barrier = true) AS
SELECT p.id,
  CASE WHEN public.can_view_profile_email(p.id) THEN p.email ELSE NULL END AS email,
  p.full_name, p.avatar_url, p.phone, p.created_at, p.updated_at, p.is_internal_test,
  p.last_login_at, p.source, p.is_blocked
FROM public.profiles p
WHERE p.id = auth.uid()
  OR public.is_system_admin()
  OR EXISTS (
    SELECT 1 FROM public.workspace_members my_ws JOIN public.workspace_members their_ws ON my_ws.workspace_id = their_ws.workspace_id
    WHERE my_ws.user_id = auth.uid() AND my_ws.is_active AND their_ws.user_id = p.id AND their_ws.is_active
  );
REVOKE ALL ON public.profiles_full FROM PUBLIC, anon;
GRANT SELECT ON public.profiles_full TO authenticated;
GRANT SELECT ON public.profiles_full TO service_role;