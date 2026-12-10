-- Preserve the existing family-only reads while allowing PostgreSQL to evaluate auth.uid() once per statement.
alter policy "profile self or parent reads family"
 on public.profiles
 using (id=(select auth.uid()) or parent_id=(select auth.uid()));

alter policy "child reads own results parent reads family"
 on public.quiz_results
 using (
  user_id=(select auth.uid())
  or exists(
   select 1
   from public.profiles c
   where c.id=public.quiz_results.user_id
     and c.parent_id=(select auth.uid())
  )
 );

-- The event-trigger helper remains attached to ensure_rls; only direct role execution is removed.
do $$
begin
 if to_regprocedure('public.rls_auto_enable()') is not null then
  execute 'revoke execute on function public.rls_auto_enable() from public, anon, authenticated';
 end if;
end
$$;
