create table profiles (
    id uuid primary key references auth.users (id) on delete cascade,
    username text not null unique check (username ~ '^[A-Za-z0-9_]{3,16}$'),
    wool text not null default 'black' check (wool in ('black', 'beige', 'brown', 'grey', 'rust')),
    bandana text not null default '#E04436' check (bandana in ('#E04436', '#3B7DDD', '#F2C12E', '#4DAE45', '#9558D3')),
    avatar_url text,
    created_at timestamptz not null default now()
);

-- A player name is taken in any letter case (Bramble = bramble)
create unique index profiles_username_lower_key on profiles (lower(username));

create function generate_room_code()
returns text
language sql
set search_path = ''
as $$
    select substr(characters, 1, 3) || '-' || substr(characters, 4)
    from (
        select string_agg(substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', floor(random() * 32)::int + 1, 1), '') as characters
        from generate_series(1, 7)
    ) as random_code;
$$;

create table rooms (
    id uuid primary key default gen_random_uuid(),
    name text not null check (char_length(trim(name)) between 3 and 24),
    max_players int not null default 5 check (max_players between 2 and 5),
    difficulty text not null default 'normal' check (difficulty in ('easy', 'normal', 'challenging', 'hard', 'expert')),
    status text not null default 'WAITING' check (status in ('WAITING', 'PLAYING')),
    mode text not null default 'Co-op',
    map text not null default 'Meadow Farm',
    is_private boolean not null default false,
    host_id uuid not null references profiles (id) on delete cascade,
    created_at timestamptz not null default now()
);

create table room_players (
    id uuid primary key default gen_random_uuid(),
    room_id uuid not null references rooms (id) on delete cascade,
    profile_id uuid not null unique references profiles (id) on delete cascade,
    is_ready boolean not null default false,
    joined_at timestamptz not null default now()
);

-- Room codes live in their own table, so only the players of a room can read its code
create table room_codes (
    room_id uuid primary key references rooms (id) on delete cascade,
    code text not null unique default generate_room_code()
);

-- One row for every game a player finished, the history behind the Leaderboard and the Profile stats
create table game_results (
    id uuid primary key default gen_random_uuid(),
    profile_id uuid not null references profiles (id) on delete cascade,
    is_win boolean not null,
    duration_seconds int not null check (duration_seconds > 0),
    created_at timestamptz not null default now()
);

-- A friend request is PENDING until the other player accepts it; Decline and Remove delete the row.
-- accepted_at is set by a trigger when the request is accepted.
create table friendships (
    id uuid primary key default gen_random_uuid(),
    requester_id uuid not null references profiles (id) on delete cascade,
    addressee_id uuid not null references profiles (id) on delete cascade,
    status text not null default 'PENDING' check (status in ('PENDING', 'ACCEPTED')),
    created_at timestamptz not null default now(),
    accepted_at timestamptz,
    check (requester_id <> addressee_id)
);

-- One friendship per pair, whichever way the request was sent
create unique index friendships_pair_key on friendships (least(requester_id, addressee_id), greatest(requester_id, addressee_id));

alter table profiles enable row level security;
alter table rooms enable row level security;
alter table room_players enable row level security;
alter table room_codes enable row level security;
alter table game_results enable row level security;
alter table friendships enable row level security;

-- Supabase gives anon and authenticated all rights on new tables, so take them back and grant only what is needed
revoke all on profiles, rooms, room_players, room_codes, game_results, friendships from anon, authenticated;

grant select on profiles, rooms, room_players to anon, authenticated;
grant select on room_codes, game_results, friendships to authenticated;

create policy "Everyone can read profiles"
    on profiles for select
    to anon, authenticated
    using (true);

create policy "Everyone can read rooms"
    on rooms for select
    to anon, authenticated
    using (true);

create policy "Everyone can read room players"
    on room_players for select
    to anon, authenticated
    using (true);

create policy "Players can read the code of their room"
    on room_codes for select
    to authenticated
    using (
        exists (
            select 1 from room_players
            where room_players.room_id = room_codes.room_id and room_players.profile_id = (select auth.uid())
        )
    );

create policy "Players can read game results"
    on game_results for select
    to authenticated
    using (true);

create policy "Players can read their own friendships"
    on friendships for select
    to authenticated
    using ((select auth.uid()) in (requester_id, addressee_id));

-- Stats of every player who finished at least one game (security_invoker: the view uses the reader's rights and RLS).
-- best_time_seconds counts only won games, so it is null for a player without a win.
create view player_stats with (security_invoker = true) as
select
    profiles.id,
    profiles.username,
    profiles.wool,
    profiles.bandana,
    count(*)::int as games_played,
    (count(*) filter (where game_results.is_win))::int as wins,
    min(game_results.duration_seconds) filter (where game_results.is_win) as best_time_seconds
from game_results
join profiles on profiles.id = game_results.profile_id
group by profiles.id;

revoke all on player_stats from anon, authenticated;
grant select on player_stats to authenticated;

-- Write rights only for logged-in players (anon can only read), and only on their own rows.
-- auth.uid() is the logged-in player; it is wrapped in select so Postgres runs it once per query, not once per row.
grant insert, delete on rooms to authenticated;
grant update (host_id, is_private, max_players, difficulty) on rooms to authenticated;
grant insert, delete on room_players to authenticated;
grant update (is_ready) on room_players to authenticated;
grant update (avatar_url) on profiles to authenticated;
grant delete on friendships to authenticated;
grant update (status) on friendships to authenticated;

create policy "Players can create rooms they host"
    on rooms for insert
    to authenticated
    with check (host_id = (select auth.uid()));

create policy "Hosts can delete their rooms"
    on rooms for delete
    to authenticated
    using (host_id = (select auth.uid()));

-- One update policy for the host and the room settings (policies are joined with OR), only the host can use it.
-- The new host must be a player of the room and max players can't go below the player count.
create policy "Hosts can update their rooms"
    on rooms for update
    to authenticated
    using (host_id = (select auth.uid()))
    with check (
        exists (
            select 1 from room_players
            where room_players.room_id = rooms.id and room_players.profile_id = rooms.host_id
        )
        and (select count(*) from room_players where room_players.room_id = rooms.id) <= rooms.max_players
    );

-- Only the host adds themselves (Create room), everyone else joins with join_room
create policy "Hosts can add themselves to their room"
    on room_players for insert
    to authenticated
    with check (
        room_players.profile_id = (select auth.uid())
        and exists (
            select 1 from rooms
            where rooms.id = room_players.room_id and rooms.host_id = room_players.profile_id
        )
    );

create policy "Players can leave their room"
    on room_players for delete
    to authenticated
    using (profile_id = (select auth.uid()));

-- Only my own Ready, only as a guest and only while the room is waiting (the host's is_ready is not used)
create policy "Players can change their own ready"
    on room_players for update
    to authenticated
    using (profile_id = (select auth.uid()))
    with check (
        exists (
            select 1 from rooms
            where rooms.id = room_players.room_id
                and rooms.status = 'WAITING'
                and rooms.host_id <> room_players.profile_id
        )
    );

-- Only my own profile row; the column grant above lets only avatar_url change
create policy "Players can update their own profile"
    on profiles for update
    to authenticated
    using (id = (select auth.uid()))
    with check (id = (select auth.uid()));

-- Only the player who got the request can accept it, and only from PENDING to ACCEPTED
create policy "Players can accept requests sent to them"
    on friendships for update
    to authenticated
    using (addressee_id = (select auth.uid()) and status = 'PENDING')
    with check (status = 'ACCEPTED');

-- Decline, cancel and Remove friend are all a delete, by either of the two players
create policy "Players can delete their own friendships"
    on friendships for delete
    to authenticated
    using ((select auth.uid()) in (requester_id, addressee_id));

-- Joins a room by id (public rooms) or by code (any room; with p_room_id the code must be that room's) and returns the room id.
-- The player is always the logged-in one (auth.uid()), so nobody can add someone else.
create function join_room(p_room_id uuid default null, p_code text default null)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
    target_room public.rooms;
    player_count int;
begin
    if p_code is null then
        select * into target_room from public.rooms where id = p_room_id for update;
    else
        select rooms.* into target_room
        from public.rooms
        join public.room_codes on room_codes.room_id = rooms.id
        where room_codes.code = p_code and (p_room_id is null or rooms.id = p_room_id)
        for update of rooms;
    end if;

    if not found then
        if p_code is null then
            raise exception 'ROOM_NOT_FOUND';
        end if;
        raise exception 'CODE_NOT_FOUND';
    end if;

    if target_room.is_private and p_code is null then
        raise exception 'ROOM_PRIVATE';
    end if;

    if target_room.status = 'PLAYING' then
        raise exception 'ROOM_PLAYING';
    end if;

    select count(*) into player_count from public.room_players where room_id = target_room.id;

    if player_count >= target_room.max_players then
        raise exception 'ROOM_FULL';
    end if;

    insert into public.room_players (room_id, profile_id) values (target_room.id, auth.uid());

    return target_room.id;
end;
$$;

revoke execute on function join_room(uuid, text) from public, anon;
grant execute on function join_room(uuid, text) to authenticated;

-- Every new room gets a code (security definer, so players need no insert right on room_codes)
create function create_room_code()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
    insert into public.room_codes (room_id) values (new.id);

    return new;
end;
$$;

create trigger on_room_created
    after insert on rooms
    for each row execute function create_room_code();

-- Sends a friend request from the logged-in player and returns its status.
-- If the other player has already sent me a request (even at the same moment), the unique pair index stops the insert,
-- so their request is accepted instead and the result is ACCEPTED. Any other duplicate raises the 23505 again.
create function send_friend_request(p_addressee_id uuid)
returns text
language plpgsql
security definer
set search_path = ''
as $$
begin
    insert into public.friendships (requester_id, addressee_id) values (auth.uid(), p_addressee_id);

    return 'PENDING';
exception
    when unique_violation then
        update public.friendships
        set status = 'ACCEPTED'
        where requester_id = p_addressee_id and addressee_id = auth.uid() and status = 'PENDING';

        if found then
            return 'ACCEPTED';
        end if;

        raise;
end;
$$;

revoke execute on function send_friend_request(uuid) from public, anon;
grant execute on function send_friend_request(uuid) to authenticated;

create function set_accepted_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
    new.accepted_at = now();

    return new;
end;
$$;

create trigger on_friendship_accepted
    before update of status on friendships
    for each row
    when (old.status = 'PENDING' and new.status = 'ACCEPTED')
    execute function set_accepted_at();

-- Creates the profile when a player registers in the app (the username comes from signUp options.data).
-- Users added by hand in the Dashboard have no username, so they are skipped and seed.sql adds their profiles.
create function handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
    if new.raw_user_meta_data ->> 'username' is not null then
        insert into public.profiles (id, username)
        values (new.id, new.raw_user_meta_data ->> 'username');
    end if;

    return new;
end;
$$;

create trigger on_auth_user_created
    after insert on auth.users
    for each row execute function handle_new_user();

-- Profile photos: a public bucket, so the photo URL works in the app without signing.
-- Every player has one file, <user id>/avatar.jpg, and can write only that file.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', true, 5242880, array['image/jpeg', 'image/png', 'image/webp']);

create policy "Players can upload their own photo"
    on storage.objects for insert
    to authenticated
    with check (bucket_id = 'avatars' and name = (select auth.uid())::text || '/avatar.jpg');

-- Replacing a file (upsert) also needs select and update rights, not only insert
create policy "Players can see their own photo file"
    on storage.objects for select
    to authenticated
    using (bucket_id = 'avatars' and name = (select auth.uid())::text || '/avatar.jpg');

create policy "Players can replace their own photo"
    on storage.objects for update
    to authenticated
    using (bucket_id = 'avatars' and name = (select auth.uid())::text || '/avatar.jpg')
    with check (bucket_id = 'avatars' and name = (select auth.uid())::text || '/avatar.jpg');
