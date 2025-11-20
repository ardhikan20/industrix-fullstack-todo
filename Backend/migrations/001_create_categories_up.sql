create table if not exists categories (
    id serial primary key,
    name varchar(100) not null,
    color varchar(20),
    created_at timestamp default now(),
    updated_at timestamp default now()
);