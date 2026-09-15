-- ============================================================
-- YouDefine Platform — Phase 1 Foundation
-- profiles 테이블 + is_admin() + RLS + auth.users 동기화 트리거
-- 정본: DATABASE.md §2 profiles, §4 profiles.role, §5 RLS
-- 대상: AfterSchool-Pro (arhykgctsixmgtvntlrj) — DECISIONS D-14
-- ============================================================

-- 1. profiles -----------------------------------------------
create table if not exists public.profiles (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null unique references auth.users (id) on delete cascade,
  display_name text,
  role         text not null default 'member'
               check (role in ('member', 'editor', 'manager', 'admin', 'super_admin')),
  bio          text,
  avatar_url   text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

comment on table  public.profiles      is 'YouDefine Platform 사용자 프로필. auth.users 1:1. role로 관리자 권한 판별.';
comment on column public.profiles.role is 'member(기본) / editor / manager / admin / super_admin — DATABASE.md §4';

create index if not exists profiles_role_idx on public.profiles (role);

-- 2. updated_at 자동 갱신 (다른 플랫폼 테이블도 재사용) ---------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- 3. auth.users 생성 시 profiles 자동 생성 ----------------------------
--    기본 role은 member. 관리자 승격은 관리자가 직접(또는 아래 5번 시드) 한다.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (user_id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1))
  )
  on conflict (user_id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 4. is_admin() — 모든 관리자 RLS 정책이 이 함수 하나를 본다 ------------
--    security definer + stable: RLS 안에서 profiles를 다시 조회해도 재귀 없음
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where user_id = auth.uid()
      and role in ('admin', 'super_admin')
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated, anon, service_role;

-- 5. RLS ----------------------------------------------------
alter table public.profiles enable row level security;

-- 본인 프로필 읽기
drop policy if exists "profiles: read own" on public.profiles;
create policy "profiles: read own"
  on public.profiles for select
  to authenticated
  using (user_id = auth.uid());

-- 본인 프로필 수정 (role은 못 바꿈 — 아래 트리거로 막음)
drop policy if exists "profiles: update own" on public.profiles;
create policy "profiles: update own"
  on public.profiles for update
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- 관리자는 전체 CRUD
drop policy if exists "profiles: admin all" on public.profiles;
create policy "profiles: admin all"
  on public.profiles for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 일반 사용자가 자기 role을 올리는 것 방지
create or replace function public.prevent_role_self_change()
returns trigger
language plpgsql
as $$
begin
  if new.role is distinct from old.role and not public.is_admin() then
    raise exception 'role은 관리자만 변경할 수 있습니다';
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_prevent_role_self_change on public.profiles;
create trigger profiles_prevent_role_self_change
  before update on public.profiles
  for each row execute function public.prevent_role_self_change();

-- 6. 기존 사용자 백필 + 최초 관리자 시드 ------------------------------
--    이미 auth.users에 있는 계정에 profiles 행을 만들고,
--    프로젝트 소유자 계정을 super_admin으로 지정한다 (URL 설계 §30).
insert into public.profiles (user_id, display_name)
select id, coalesce(raw_user_meta_data ->> 'display_name', split_part(email, '@', 1))
from auth.users
on conflict (user_id) do nothing;

update public.profiles p
set role = 'super_admin', display_name = 'You쌤'
from auth.users u
where p.user_id = u.id
  and u.email = '7sensecu@gmail.com';
