# Data Analytics Dashboard

A full-stack data analytics dashboard built with **React**, **Node.js**, **Express**, and **MongoDB**. This application provides an interactive dashboard interface to display key business metrics, including revenue trends, sales by category, order statuses, and top products.

---

## 🚀 Project Overview
The Data Analytics Dashboard is designed to provide actionable insights into product sales and customer orders. It features secure JWT-based authentication with **role-based access control** (Admin & User roles).

As per the assignment requirements, five analytical charts were implemented:

- Revenue Trend
- Sales by Category
- Orders by Status
- Top Products
- User Growth (Admin Only)

Since regular users only have access to their own order data, the **User Growth chart is restricted to Admin accounts only**, as it requires access to system-wide user registration data.

Two pre-seeded accounts are available for demonstration:

- **Admin Account**
  - Email: `admin@example.com`
  - Password: `admin123`
  - Access: All 5 charts (including User Growth)

- **User Account**
  - Email: `user@example.com`
  - Password: `user123`
  - Access: 4 charts (User Growth restricted)

This approach ensures proper data isolation while demonstrating role-based analytics capabilities.

## 🛠️ Tech Stack Used

### **Frontend**
- **React 19** with **Vite** (Build Tool)
- **React Router v7** (Routing)
- **Tailwind CSS v4** (Styling)
- **Recharts** (Data Visualization)
- **Axios** (HTTP requests)

### **Backend**
- **Node.js** & **Express** (API Framework)
- **MongoDB** & **Mongoose** (Database & ODM)
- **JSON Web Tokens (JWT)** (Authentication)
- **Bcrypt.js** (Password Hashing)
- **CORS** & **Dotenv** (Middleware & Environment Variables)

---

## 🔗 API Endpoints List

All analytics endpoints require a valid JWT `Bearer` token in the `Authorization` header.

### **Authentication** (`/api/auth`)
| Method | Endpoint | Description |
|--------|----------|-------------|
| **POST** | `/register` | Register a new user (`name`, `email`, `password`) |
| **POST** | `/login`    | Login user and receive a JWT token (`email`, `password`) |

### **Analytics** (`/api/analytics`)
_All analytics routes can accept optional query parameters dynamically: `startDate`, `endDate`, `category`, and `status`, which scope data per the logged-in user._

| Method | Endpoint | Description |
|--------|----------|-------------|
| **GET**  | `/revenue-trend` | Returns revenue data grouped by month. |
| **GET**  | `/sales-by-category` | Returns total revenue grouped by product category. |
| **GET**  | `/orders-by-status`  | Returns the count of orders grouped by status. |
| **GET**  | `/top-products`      | Returns the top 5 products by revenue. |
| **GET**  | `/user-growth`       | Returns user registration count by month (**Admin Only**). |

---

## 🏃 Steps to Run Frontend & Backend

### Prerequisites
Make sure you have **Node.js** (v18+ recommended) and **npm** installed on your machine.

### 1. Backend Setup (Server)
1. Open a terminal and navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install backend dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables in `server/.env`:
   ```env
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secure_jwt_secret
   PORT=5000
   ```
   *(Note: For production, replace the MongoDB string and Secret with your own secure values.)*
4. **(Optional)** Seed the database with sample data (Users, Products, Orders):
   ```bash
   npm run seed
   ```
   Admin Login: `admin@example.com` / `admin123`
   User Login: `user@example.com` / `user123`
5. Start the backend development server:
   ```bash
   npm run dev
   ```
   The backend should now be running on `http://localhost:5000`.

### 2. Frontend Setup (Client)
1. Open a new terminal and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install frontend dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables in `client/.env`:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```
   The frontend should now be running on `http://localhost:5173` (or port shown in the console).

---

## 🗄️ Database Schema

The application uses MongoDB powered by Mongoose. The database consists of 3 main collections.

### **1. User (`users`)**
Manages application users and their access levels.
- `_id`: ObjectId
- `name`: String (Required)
- `email`: String (Required, Unique, Lowercase)
- `password`: String (Required, Hashed)
- `role`: String (Enum: `admin`, `user`; Default: `user`)
- `createdAt`: Date (Default: `Date.now`)

### **2. Product (`products`)**
Stores the catalog of items available for order.
- `_id`: ObjectId
- `name`: String (Required)
- `category`: String (Required, Enum: `Electronics`, `Clothing`, `Books`)
- `price`: Number (Required)

### **3. Order (`orders`)**
Links Users to Products and tracks purchase history and status.
- `_id`: ObjectId
- `user`: ObjectId (Ref: `User`, Required)
- `product`: ObjectId (Ref: `Product`, Required)
- `productName`: String (Required)
- `category`: String (Required)
- `price`: Number (Required)
- `quantity`: Number (Required, Min: 1)
- `totalAmount`: Number (Required)
- `status`: String (Required, Enum: `completed`, `pending`, `cancelled`)
- `createdAt`: Date (Default: `Date.now`)

Live Deployment

- Frontend: Deployed on Vercel
- Backend: Deployed on Render

Environment variables are securely configured on the hosting platforms and are not exposed in the repository.
