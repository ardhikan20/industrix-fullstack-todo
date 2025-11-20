create table if not exists todos (
    id serial primary key,
    title varchar(50) not null,
    description text,
    completed boolean default false,
    category_id integer references categories(id) on delete set null,
    priority varchar(10),
    due_date timestamp,
    created_at timestamp default now(),
    updated_at timestamp default now()
);