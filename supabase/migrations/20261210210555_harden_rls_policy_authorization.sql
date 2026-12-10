-- Keep the existing family-only reads while allowing PostgreSQL to evaluate auth.uid() once per statement.
drop policy if exists "profile self or parent reads family" on public.profiles;
create policy "profile self or parent reads family"
 on public.profiles
 for select
 to authenticated
 using (id=(select auth.uid()) or parent_id=(select auth.uid()));

drop policy if exists "child reads own results parent reads family" on public.quiz_results;
create policy "child reads own results parent reads family"
 on public.quiz_results
 for select
 to authenticated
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
