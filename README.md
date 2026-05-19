# Digital Bookshelf API

A RESTful API for managing a library's book inventory, built with Node.js, Express, and MongoDB.

## Setup

1. Clone the repo and install dependencies:
```bash
npm install
```

2. Create a `.env` file using `.env.example` as a template:
```
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/digital-bookshelf
PORT=3000
```

3. Start the server:
```bash
npm start
```

---

## API Endpoints

Base URL: `http://localhost:3000/api/books`

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/books` | Create a new book |
| GET | `/api/books` | Get all books |
| GET | `/api/books/:id` | Get a book by ID |
| PUT | `/api/books/:id` | Update a book by ID |
| DELETE | `/api/books/:id` | Delete a book by ID |