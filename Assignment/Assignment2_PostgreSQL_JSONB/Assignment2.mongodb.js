// Assignment 2, Part B, Task 7: MongoDB comparison for mongosh.
// Run against a local MongoDB instance with:
// mongosh "mongodb://127.0.0.1:27017/assignment2" --file Assignment2.mongodb.js

const products = [
  {
    name: "Clean Code",
    category: "book",
    price: 499.00,
    attributes: { author: "Robert C. Martin", pages: 464, format: "paperback" }
  },
  {
    name: "Designing Data-Intensive Applications",
    category: "book",
    price: 899.00,
    attributes: { author: "Martin Kleppmann", pages: 616, format: "hardcover" }
  },
  {
    name: "ThinkPad T14",
    category: "laptop",
    price: 84999.00,
    attributes: { ram_gb: 16, cpu: "Intel Core i7", storage_gb: 512 }
  },
  {
    name: "Creator Pro 16",
    category: "laptop",
    price: 139999.00,
    attributes: { ram_gb: 32, cpu: "AMD Ryzen 9", storage_gb: 1000 }
  },
  {
    name: "Wireless Mouse",
    category: "accessory",
    price: 1299.00,
    attributes: { color: "black", wireless: true, connection: "USB receiver" }
  }
];

// Upsert the same five sample products so this file can be run repeatedly.
db.products.createIndex({ name: 1 }, { unique: true });
db.products.bulkWrite(
  products.map((product) => ({
    replaceOne: {
      filter: { name: product.name },
      replacement: product,
      upsert: true
    }
  }))
);

print("All sample products:");
printjson(db.products.find({}, { _id: 0 }).sort({ category: 1, name: 1 }).toArray());

// Task 3: one query per category, filtering on that category's JSON attributes.
print("Paperback books:");
printjson(db.products.find(
  { category: "book", "attributes.format": "paperback" },
  { _id: 0 }
).toArray());

print("Laptops with at least 16 GB RAM:");
printjson(db.products.find(
  { category: "laptop", "attributes.ram_gb": { $gte: 16 } },
  { _id: 0 }
).toArray());

print("Wireless accessories:");
printjson(db.products.find(
  { category: "accessory", "attributes.wireless": true },
  { _id: 0 }
).toArray());

// Task 4: find products whose attributes contain wireless: true.
print("Products with wireless set to true:");
printjson(db.products.find(
  { "attributes.wireless": true },
  { _id: 0 }
).toArray());

// Task 5: add the same JSON property without changing a collection schema.
db.products.updateOne(
  { name: "Wireless Mouse" },
  { $set: { "attributes.discount_pct": 10 } }
);
print("Wireless Mouse after update:");
printjson(db.products.findOne({ name: "Wireless Mouse" }, { _id: 0 }));

// Task 7: inspect an index plan for an attribute query.
db.products.createIndex({ category: 1, "attributes.ram_gb": 1 });
print("Laptop query plan:");
printjson(db.products.find(
  { category: "laptop", "attributes.ram_gb": { $gte: 16 } }
).explain("executionStats"));
