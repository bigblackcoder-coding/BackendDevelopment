# Assignment 2 - PostgreSQL as SQL + NoSQL: Working with JSONB

**Student:** Garvit Maheshwari  
**SAP ID:** 590012802  
**Course:** Backend Development

## Learning objective

Understand how PostgreSQL JSONB supports flexible document-style data alongside relational tables, practice JSONB queries and indexing, and compare the same catalog operations with MongoDB.

## Assignment files

- [PostgreSQL implementation](./Assignment2.sql)
- [MongoDB comparison script](./Assignment2.mongodb.js)
- [Setup and run guide](./README.md)

---

# Part A - Conceptual questions

## 1. What is JSONB in PostgreSQL, and how does it differ from plain JSON?

PostgreSQL's `json` type stores the original JSON text. This preserves its whitespace, object-key order, and duplicate keys, but PostgreSQL must parse that text again when processing JSON operations. The `jsonb` type validates the input and stores a decomposed binary representation. This adds some conversion work when data is written, but avoids repeatedly parsing text when the value is queried. JSONB also supports indexing, which makes it a practical choice for application data that is searched or updated often. It does not preserve whitespace or key order, and duplicate object keys are reduced to the last value. These differences matter if an application needs byte-for-byte input preservation; otherwise, JSONB is usually the more useful choice for queryable documents.

```sql
CREATE TABLE json_examples (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    source_json JSON,
    searchable_document JSONB
);

SELECT searchable_document->>'name'
FROM json_examples
WHERE searchable_document @> '{"active":true}'::jsonb;
```

Here, `source_json` can retain the original textual representation, while `searchable_document` can be searched with JSONB operators and indexes. Choosing JSONB does not remove the need for data validation: applications should still validate required keys and expected value types before storing documents.

## 2. How can PostgreSQL work as both a SQL and NoSQL database in the same table?

A PostgreSQL table can combine ordinary columns for stable, frequently queried properties with a JSONB column for attributes that vary between records. The relational columns keep familiar database guarantees: types, `NOT NULL`, `CHECK`, keys, joins, and transactions. The JSONB column can hold nested values or different keys without adding a new SQL column for every category-specific property. For example, a catalog can store `name`, `category`, and `price` as typed columns while a book stores `author` and `pages`, a laptop stores `ram_gb` and `cpu`, and an accessory stores `color` and `wireless` inside `attributes`.

```sql
CREATE TABLE products (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50) NOT NULL,
    price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
    attributes JSONB NOT NULL DEFAULT '{}'::jsonb
);
```

This is a hybrid design, not a conversion of PostgreSQL into MongoDB. SQL columns remain appropriate for values used in joins, sorting, constraints, and reporting. JSONB is useful for optional or category-specific properties whose shape is flexible. Keeping the boundary intentional avoids hiding every field inside an untyped document and preserves the strengths of relational design.

For example, a product's price is stable and benefits from a numeric type and a nonnegative-value constraint. A new optional specification can be added to one product's JSONB attributes without altering the table for every other product.

## 3. Give a JSONB query using `->`, `->>`, `@>`, and `?`. What does each return?

The extraction operators read fields from a JSONB value. `->` returns the selected field as JSON/JSONB, which is useful when the result is still an object, array, number, or boolean. `->>` returns the selected field as SQL text, which is convenient for display or comparison after the value is extracted. The containment operator `@>` returns a Boolean indicating whether the left JSONB value contains the structure on the right. The `?` operator returns a Boolean indicating whether a top-level object key exists; when its left operand is an array, it can check for a string element. These operators have different purposes: extraction produces a value, while containment and existence filter rows.

```sql
SELECT attributes->'pages' AS pages_json,
       attributes->>'pages' AS pages_text
FROM products
WHERE attributes @> '{"format":"paperback"}'::jsonb
  AND attributes ? 'author';
```

For a book document, `pages_json` is a JSON number and `pages_text` is text. The `WHERE` clause selects paperback records that have an `author` key. The `?` check applies to the top-level keys of `attributes`; for a nested key, use a path expression or containment pattern. JSONB extraction returns `NULL` when the requested key is absent, so a query should account for missing optional fields when comparing or casting values.

## 4. How can a GIN index on a JSONB column change query performance?

A GIN index stores searchable components of JSONB documents so PostgreSQL can locate rows by keys and key/value structures without scanning every row. The default JSONB GIN operator class supports containment (`@>`) and key-existence operators such as `?`. This can reduce lookup work on a large catalog, especially when a query asks for a particular JSON structure. The trade-off is extra disk space and work on inserts and updates because the index must also be maintained. A GIN index does not speed up every expression automatically. For example, extracting `attributes->>'ram_gb'` and casting it to an integer is an expression query; a plain GIN index on `attributes` may not serve that predicate. A targeted expression index can be added if that access pattern is frequent.

```sql
CREATE INDEX products_attributes_gin_idx
    ON products USING GIN (attributes);

EXPLAIN ANALYZE
SELECT name
FROM products
WHERE attributes @> '{"wireless":true}'::jsonb;
```

Compare the execution plan before and after creating the index. The sample catalog contains only five products, so PostgreSQL may correctly choose a sequential scan because it costs less than using an index. Meaningful timing comparisons require a larger representative data set and repeated measurements. The SQL practical captures plans for the category-specific queries before and after adding GIN, making it possible to observe both the queries that can benefit and the query that needs a different index strategy.

## 5. Where could PostgreSQL with JSONB replace MongoDB, and where is MongoDB still a better fit?

PostgreSQL with JSONB is a strong fit when an application needs flexible attributes but also depends on relational constraints, joins, transactions, and reports across structured data. A product catalog is a useful example: common fields such as name, category, and price stay typed, while optional specifications vary by category in JSONB. The database can still enforce a price check and relate products to other tables. JSONB is also convenient when the team already operates PostgreSQL and wants to avoid a separate database for a limited amount of document-style data.

MongoDB can be a better fit when the application's data is naturally document-oriented, most operations read and write whole documents, the model evolves around nested documents, or the deployment needs MongoDB's document-focused horizontal scaling tools. Its query syntax addresses nested fields directly, while PostgreSQL offers SQL joins and transactional relationships in the same system. The right choice depends on workload, operations experience, scaling requirements, and consistency needs rather than a simple SQL-versus-NoSQL label.

```sql
SELECT name, price, attributes->>'author' AS author
FROM products
WHERE category = 'book'
  AND attributes @> '{"format":"paperback"}'::jsonb;
```

This query illustrates the hybrid case: typed catalog fields and flexible document attributes are queried together. JSONB does not provide every operational behavior of MongoDB, and MongoDB does not replace PostgreSQL's relational constraints and SQL joins. A team should compare its real queries and deployment requirements before choosing.

---

# Part B - Hands-on exercise: product catalog

The runnable SQL file implements the tasks below in order. Its table is in the dedicated `assignment2` schema so it does not collide with other coursework tables.

1. **Schema:** Create `products` with `id`, `name`, `category`, `price`, and `attributes JSONB`.
2. **Insert data:** Add five products across books, laptops, and accessories. Each category has distinct JSONB attribute keys.
3. **Category queries:** Find paperback books by `format`, laptops with at least 16 GB RAM by `ram_gb`, and wireless accessories by `wireless`.
4. **Containment:** Find any product whose attributes contain `{"wireless":true}` using `@>`.
5. **Update:** Add `discount_pct: 10` to Wireless Mouse with JSONB concatenation; no table alteration is required.
6. **Index and compare:** Run `EXPLAIN (ANALYZE, BUFFERS)` on the category queries before and after creating the GIN index. The laptop numeric extraction is included to show that not every JSONB expression uses a plain GIN index.
7. **MongoDB comparison:** Run the MongoDB script against the `assignment2` database, compare the three category queries with their PostgreSQL equivalents, and note differences in syntax and index definitions.

See the [run guide](./README.md) for PostgreSQL and MongoDB commands. The scripts use repeatable sample upserts; they do not drop or truncate product data.

## Summary

PostgreSQL JSONB supports flexible document attributes inside a relational database. The practical shows where this model fits well, how JSONB operators and GIN indexing work, and how equivalent catalog queries are expressed in MongoDB.

## References

- [PostgreSQL JSON types, JSONB operators, and indexing](https://www.postgresql.org/docs/current/datatype-json.html)
- [PostgreSQL JSON functions and operators](https://www.postgresql.org/docs/current/functions-json.html)
- [PostgreSQL GIN indexes](https://www.postgresql.org/docs/current/gin.html)
- [MongoDB queries on embedded documents](https://www.mongodb.com/docs/manual/core/document/)
- [MongoDB indexes on embedded fields](https://www.mongodb.com/docs/manual/core/indexes/index-types/index-single/create-single-field-index/)
- [MongoDB sharding and transactions](https://www.mongodb.com/docs/manual/sharding/), [MongoDB transactions](https://www.mongodb.com/docs/manual/core/transactions/)
