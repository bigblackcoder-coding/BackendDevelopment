-- Assignment 2, Part B: PostgreSQL product catalog with JSONB
-- Run this script in a PostgreSQL database. All objects are isolated in the
-- assignment2 schema; the script does not drop or truncate existing tables.

CREATE SCHEMA IF NOT EXISTS assignment2;

-- Task 1: fixed relational columns plus flexible category-specific attributes.
CREATE TABLE IF NOT EXISTS assignment2.products (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    category VARCHAR(50) NOT NULL,
    price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
    attributes JSONB NOT NULL DEFAULT '{}'::jsonb
);

-- Remove only this assignment's index so the baseline plans are reproducible
-- when the script is run again. Table rows are not changed.
DROP INDEX IF EXISTS assignment2.products_attributes_gin_idx;

-- Task 2: five products in three categories, with different JSONB keys per category.
INSERT INTO assignment2.products (name, category, price, attributes)
VALUES
    ('Clean Code', 'book', 499.00,
     '{"author":"Robert C. Martin","pages":464,"format":"paperback"}'),
    ('Designing Data-Intensive Applications', 'book', 899.00,
     '{"author":"Martin Kleppmann","pages":616,"format":"hardcover"}'),
    ('ThinkPad T14', 'laptop', 84999.00,
     '{"ram_gb":16,"cpu":"Intel Core i7","storage_gb":512}'),
    ('Creator Pro 16', 'laptop', 139999.00,
     '{"ram_gb":32,"cpu":"AMD Ryzen 9","storage_gb":1000}'),
    ('Wireless Mouse', 'accessory', 1299.00,
     '{"color":"black","wireless":true,"connection":"USB receiver"}')
ON CONFLICT (name) DO UPDATE SET
    category = EXCLUDED.category,
    price = EXCLUDED.price,
    attributes = EXCLUDED.attributes;

-- Review the sample catalog.
SELECT id, name, category, price, attributes
FROM assignment2.products
ORDER BY category, name;

-- Task 3: one query per category, using an attribute specific to that category.
-- Books: filter by the JSONB format attribute.
SELECT name, price, attributes
FROM assignment2.products
WHERE category = 'book'
  AND attributes @> '{"format":"paperback"}'::jsonb;

-- Laptops: filter by the numeric RAM attribute.
SELECT name, price, attributes
FROM assignment2.products
WHERE category = 'laptop'
  AND (attributes->>'ram_gb')::INTEGER >= 16;

-- Accessories: filter by the wireless attribute.
SELECT name, price, attributes
FROM assignment2.products
WHERE category = 'accessory'
  AND attributes ? 'wireless';

-- Task 4: containment query for any product with a wireless attribute set to true.
SELECT name, category, attributes
FROM assignment2.products
WHERE attributes @> '{"wireless":true}'::jsonb;

-- Task 5: add a JSONB property without changing the table schema.
UPDATE assignment2.products
SET attributes = attributes || '{"discount_pct":10}'::jsonb
WHERE name = 'Wireless Mouse';

SELECT name, attributes
FROM assignment2.products
WHERE name = 'Wireless Mouse';

-- Task 6: collect baseline plans for the Task 3 queries before adding the GIN index.
-- With only five rows, PostgreSQL may prefer sequential scans; that is expected.
ANALYZE assignment2.products;

EXPLAIN (ANALYZE, BUFFERS)
SELECT name FROM assignment2.products
WHERE category = 'book'
  AND attributes @> '{"format":"paperback"}'::jsonb;

EXPLAIN (ANALYZE, BUFFERS)
SELECT name FROM assignment2.products
WHERE category = 'laptop'
  AND (attributes->>'ram_gb')::INTEGER >= 16;

EXPLAIN (ANALYZE, BUFFERS)
SELECT name FROM assignment2.products
WHERE category = 'accessory'
  AND attributes ? 'wireless';

-- GIN supports JSONB containment and key-existence operators such as @> and ?.
CREATE INDEX IF NOT EXISTS products_attributes_gin_idx
    ON assignment2.products USING GIN (attributes);

ANALYZE assignment2.products;

-- Repeat the Task 3 plans after adding the GIN index and compare with the baseline.
EXPLAIN (ANALYZE, BUFFERS)
SELECT name FROM assignment2.products
WHERE category = 'book'
  AND attributes @> '{"format":"paperback"}'::jsonb;

EXPLAIN (ANALYZE, BUFFERS)
SELECT name FROM assignment2.products
WHERE category = 'laptop'
  AND (attributes->>'ram_gb')::INTEGER >= 16;

EXPLAIN (ANALYZE, BUFFERS)
SELECT name FROM assignment2.products
WHERE category = 'accessory'
  AND attributes ? 'wireless';

-- The numeric extraction query above may not use the GIN index because it filters
-- on an expression. An expression index can support that exact predicate:
-- CREATE INDEX products_ram_gb_idx
--     ON assignment2.products (((attributes->>'ram_gb')::INTEGER));
