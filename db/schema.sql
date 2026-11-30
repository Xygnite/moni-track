create table if not exists users (
  id serial primary key,
  username text unique not null,
  password_hash text not null,
  role text not null check (role in ('admin', 'user')),
  enabled boolean not null default true,
  failed_logins int not null default 0,
  locked_until timestamptz,
  theme text not null default 'peach',
  -- ISO 4217 code. Amounts are stored in this currency's minor units (cents), so it is picked once at setup.
  currency text not null default 'USD',
  set_up boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists sessions (
  token_hash text primary key,
  user_id int not null references users on delete cascade,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

-- Balance = opening_balance + sum of its transactions. Never stored, so it can't drift.
create table if not exists accounts (
  id serial primary key,
  user_id int not null references users on delete cascade,
  name text not null,
  kind text not null check (kind in ('cash', 'bank', 'card', 'ewallet', 'savings')),
  opening_balance bigint not null default 0,
  archived boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists accounts_user on accounts (user_id);

-- budget: monthly limit in minor units, the same every month. Null means no budget.
create table if not exists categories (
  id serial primary key,
  user_id int not null references users on delete cascade,
  name text not null,
  kind text not null check (kind in ('expense', 'income')),
  icon text not null default '',
  budget bigint check (budget > 0),
  archived boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists categories_user on categories (user_id);

-- amount: signed minor units, negative = money out. A transfer is two rows sharing transfer_id,
-- with no category, and is left out of spending, income and budgets.
create table if not exists transactions (
  id serial primary key,
  user_id int not null references users on delete cascade,
  account_id int not null references accounts,
  category_id int references categories,
  date date not null,
  amount bigint not null check (amount <> 0),
  note text not null default '',
  transfer_id uuid,
  created_at timestamptz not null default now(),
  check ((transfer_id is null) <> (category_id is null))
);
create index if not exists transactions_user_date on transactions (user_id, date);
create index if not exists transactions_transfer on transactions (transfer_id);

-- AI services for reading receipts, tried in order (fallback). Keys are encrypted with ENCRYPTION_KEY.
create table if not exists ai_providers (
  id serial primary key,
  position int not null,
  preset text not null,
  model text not null,
  api_key_enc text not null,
  created_at timestamptz not null default now()
);
