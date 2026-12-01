# Assignment 2: PostgreSQL as SQL + NoSQL

This folder contains the structured Assignment 2 report, a runnable PostgreSQL product-catalog practical, and a MongoDB comparison script.

## Files

- [Assignment 2 report](./Assignment%202%20-%20PostgreSQL%20as%20SQL%20%2B%20NoSQL%20-%20Working%20with%20JSONB.md) — Five conceptual answers and the hands-on task summary.
- [Assignment2.sql](./Assignment2.sql) — PostgreSQL schema, sample data, category queries, JSONB update, and before/after GIN query plans.
- [Assignment2.mongodb.js](./Assignment2.mongodb.js) — Equivalent MongoDB product data and queries for Task 7.

## Requirements

- PostgreSQL 12 or later and `psql` or pgAdmin
- MongoDB Community Server and `mongosh` for the comparison task
- A database where you can create a schema, tables, and indexes

## Run with psql

From this directory, run the script against a PostgreSQL database you can use for coursework:

```bash
psql -U postgres -d postgres -f Assignment2.sql
```

Replace `postgres` after `-U` with your PostgreSQL username and the value after `-d` with your database name. `psql` may prompt for your password.

The script creates `assignment2.products` in its own schema. It does not drop or truncate table data, and its sample inserts can be run more than once. It drops and recreates only its own named GIN index so the before/after query-plan section stays meaningful on repeat runs.

## Run with pgAdmin

1. Connect to your PostgreSQL server and select the database for the assignment.
2. Open the Query Tool.
3. Open `Assignment2.sql` in the Query Tool and execute it.
4. Review the result grids for each `SELECT` and compare the `EXPLAIN ANALYZE` output before and after the index.

## Run the MongoDB comparison

Start MongoDB, then run this script from this directory:

```bash
mongosh "mongodb://127.0.0.1:27017/assignment2" --file Assignment2.mongodb.js
```

It upserts the same five sample products, runs the category and containment queries, updates Wireless Mouse, and displays a MongoDB query plan. The script uses the `products` collection in the `assignment2` database.

## Practical steps

1. Compare the three category queries and their category-specific JSONB fields.
2. Inspect the `@>` containment query and the `discount_pct` update.
3. Compare the PostgreSQL query plans before and after GIN; five-row data may still favor sequential scans.
4. Run the MongoDB script and compare nested-field syntax and index plans with PostgreSQL.

