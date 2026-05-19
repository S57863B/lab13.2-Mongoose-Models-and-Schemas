# Reflection

## Question 1: Why separate routes, models, and database connection into different directories?

Separating them follows the principle of **separation of concerns** — each file has one clear responsibility. `db/connection.js` only connects to MongoDB, `models/Book.js` only defines the data shape, and `routes/bookRoutes.js` only handles HTTP requests.
This makes the code easier to read, faster to debug, and simpler to scale. If a route breaks, you know exactly which file to open.

## Question 2: Difference between `PUT` and `PATCH`?

`PUT` replaces the **entire resource** — you must send all fields. `PATCH` updates only the **fields you provide**, leaving everything else untouched.
Our endpoint behaves more like **PATCH** because `findByIdAndUpdate()` only changes the fields in `req.body`. When we sent `{ "inStock": false }`, the title and author were untouched.

## Question 3: What should the DELETE response return?

Our route returns a message with the book title:
```json
{ "message": "Book \"The Great Gatsby\" deleted successfully" }
```

This is a good practice — it confirms the action succeeded and tells the client what was deleted. A `204 No Content` with no body is also acceptable, but a descriptive message is more helpful when testing.