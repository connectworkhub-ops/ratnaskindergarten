create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  enquiry_type text not null check (enquiry_type in ('admission', 'contact')),
  parent_name text not null check (char_length(parent_name) between 2 and 100),
  child_name text,
  phone text not null check (char_length(phone) between 7 and 30),
  email text,
  programme text not null check (programme in ('Playgroup', 'Nursery', 'Junior KG', 'Senior KG')),
  child_age text,
  message text,
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  constraint enquiries_admission_details_check check (
    enquiry_type <> 'admission'
    or (
      child_name is not null
      and char_length(child_name) between 1 and 100
      and email is not null
      and char_length(email) between 3 and 254
      and child_age in ('2–3 years', '3–4 years', '4–5 years', '5–6 years')
    )
  ),
  constraint enquiries_contact_message_check check (
    enquiry_type <> 'contact'
    or (message is not null and char_length(message) between 3 and 2000)
  )
);

create index if not exists enquiries_created_at_idx
  on public.enquiries (created_at desc);

alter table public.enquiries enable row level security;

-- The website never receives a database key. Only the trusted Edge Function
-- writes rows; public and authenticated application users have no table access.
revoke all on table public.enquiries from anon, authenticated;
grant insert on table public.enquiries to service_role;
