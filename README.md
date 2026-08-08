# E-Commerce APIs

## Project Description

This project is a RESTful API built with Node.js, Express.js, and MongoDB. It allows clients to create, retrieve, update, and delete product records stored in a MongoDB database.

The API follows a simple MVC-style folder structure:

- `models/` for Mongoose schemas
- `controllers/` for business logic
- `routes/` for API endpoints

## Features

- Create new product records
- Retrieve all product records
- Retrieve a single product by ID
- Update existing products
- Delete products
- Mongoose schema validation
- Error handling with JSON responses
- CORS enabled

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- nodemon
- cors
- cookie-parser
- bcrypt
- jsonwebtoken

> Note: `bcrypt`, `cookie-parser`, and `jsonwebtoken` are installed dependencies but are not used in the current product routes. They are typically used when adding authentication and session support.

## Project Structure

```text
E-Commerce APIs/
└── backend/
    ├── controllers/
    │   └── productController.js
    ├── models/
    │   └── productModel.js
    ├── routes/
    │   └── productRoutes.js
    ├── .env
    ├── .gitignore
    ├── package-lock.json
    ├── package.json
    └── server.js
```

## Folder Explanation

### `controllers/`

Contains business logic for handling requests and responses.

Implemented functions:

- `createProduct()`
- `getProducts()`
- `getProduct()`
- `updateProduct()`
- `deleteProduct()`

### `models/`

Contains Mongoose schemas and models.

Current model:

- `Product`

Schema fields:

- `name` (required)
- `description` (required)
- `price` (required)
- `image` (optional)
- `category` (optional, default: `General`)
- `stock` (optional, default: `0`)

### `routes/`

Contains all API endpoints.

Routes:

- `POST /`
- `GET /`
- `GET /:id`
- `PUT /:id`
- `DELETE /:id`

These are mounted under `/api/products` in `server.js`.

## Installation Guide

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/e-commerce-apis.git
```

### Step 2: Navigate Into the Project Directory

```bash
cd "E-Commerce APIs/backend"
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Create Environment Variables

Create a `.env` file in the `backend/` directory.

Example:

```env
PORT=4012
DATABASE_URL=your_mongodb_connection_string
```

### Step 5: Start the Development Server

```bash
npm run dev
```

If everything works correctly, you should see output similar to:

```text
Database Connected
Server running on port 4012
```

## Base URL

The base URL is the starting point for all API endpoints:

```text
http://localhost:4012/api/products
```

## API Endpoints

### 1. Create Product

**Endpoint**

```http
POST /api/products
```

**Description**

Creates a new product record in the database.

**Request Body**

```json
{
  "name": "Wireless Mouse",
  "description": "Ergonomic wireless mouse",
  "price": 7500,
  "image": "https://example.com/mouse.png",
  "category": "Accessories",
  "stock": 25
}
```

**Success Response**

```json
{
  "success": true,
  "product": {
    "_id": "6892f1c4d7b1a2b3c4d5e6f7",
    "name": "Wireless Mouse",
    "description": "Ergonomic wireless mouse",
    "price": 7500,
    "image": "https://example.com/mouse.png",
    "category": "Accessories",
    "stock": 25,
    "createdAt": "2026-08-06T10:00:00.000Z",
    "updatedAt": "2026-08-06T10:00:00.000Z",
    "__v": 0
  }
}
```

### 2. Get All Products

**Endpoint**

```http
GET /api/products
```

**Description**

Fetches all product records from the database.

**Success Response**

```json
{
  "success": true,
  "count": 10,
  "products": []
}
```

### 3. Get Single Product

**Endpoint**

```http
GET /api/products/:id
```

**Description**

Fetches a single product using its ID.

**Example**

```http
GET /api/products/6892f1c4d7b1a2b3c4d5e6f7
```

### 4. Update Product

**Endpoint**

```http
PUT /api/products/:id
```

**Description**

Updates an existing product record.

**Request Body**

```json
{
  "price": 6900,
  "stock": 30
}
```

**Success Response**

```json
{
  "success": true,
  "product": {}
}
```

### 5. Delete Product

**Endpoint**

```http
DELETE /api/products/:id
```

**Description**

Deletes a product record.

**Success Response**

```json
{
  "success": true,
  "message": "Product deleted successfully"
}
```

## Error Handling

### Product Not Found

```json
{
  "success": false,
  "message": "Product not found"
}
```

### Internal Server Error

```json
{
  "success": false,
  "message": "Internal server error"
}
```

## Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Application port number |
| `DATABASE_URL` | MongoDB connection string |
| `JWT_SECRET` | Recommended for authentication, not currently used |

## Testing

This API can be tested using:

- Postman
- Thunder Client
- Insomnia

Suggested test flow:

- Create a product
- Get all products and confirm it appears
- Get single product by ID
- Update the product
- Delete the product

## Deployment

No live deployment URL was found in the uploaded project. Common deployment options include:

- Render
- Railway
- VPS (with MongoDB Atlas)

## Author

Name: Your Name  
GitHub: Your GitHub Username  
LinkedIn: Your LinkedIn Profile  
Email: your@email.com
