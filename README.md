# PRODIGY_BD_04

🚀 Task 04 – Redis Caching Implementation

This repository contains Task 04 of my internship at Prodigy Infotech, where I implemented caching with Redis in a Node.js + Express + MongoDB application.

The main goal of this task is to optimize API performance by reducing repeated database queries using Redis as a caching layer.

📌 Features

-> 🛠️ CRUD APIs built with Node.js, Express, MongoDB

-> ⚡ Redis caching to store & serve frequently accessed data

-> ⏱️ Faster response times for repeated requests

-> 🔄 Automatic cache invalidation when new data is added/updated

-> 🧪 API tested with Postman

🖥️ Tech Stack

-> Node.js – Backend runtime

-> Express.js – Web framework

-> MongoDB + Mongoose – Database & ODM

-> Redis – In-memory cache

-> Postman – API testing

📂 Project Structure

 ┣ 📂 config
 ┃ ┣ db.js          # MongoDB connection
 ┃ ┣ redis.js       # Redis client connection
 ┣ 📂 models
 ┃ ┗ userModel.js   # Mongoose schema
 ┣ 📂 routes
 ┃ ┗ userRoutes.js  # Express routes
 ┣ 📂 controllers
 ┃ ┗ userController.js # Logic with Redis caching
 ┣ server.js         # Main entry point
 ┣ package.json
 ┣ .gitignore
 ┣ .env.example
 ┗ README.md

⚙️ Setup Instructions

1.Clone the repo

git clone https://github.com/your-username/task04-caching-redis.git
cd task04-caching-redis


2.Install dependencies

npm install


3.Setup environment variables
Create a .env file (use .env.example as reference):

MONGO_URI=//(replace with your own MongoDB connection string (local or Atlas))
REDIS_HOST=//(default for local Redis; update if using cloud (e.g., Redis Cloud)).
REDIS_PORT=//(default port)
PORT=//whichever port you want Express to run on.



4.Run Redis Server
Make sure Redis is running locally:

redis-server


5.Start the server

npm start


Server runs on 👉 http://localhost:5000

🔗 API Endpoints
1️⃣ Create User (No caching here – writes always go to DB)
POST /api/users
Content-Type: application/json

{
  "name": "Aastha Pathak",
  "email": "aastha@example.com"
}

2️⃣ Get All Users (With Redis Caching)
GET /api/users


First request → Fetches data from MongoDB & stores in Redis

Subsequent requests → Data served from Redis (faster 🚀)

🧪 Postman Collection

The Postman collection is included in this repo:
📂 Prodigy_Task04.postman_collection.json

You can import it directly into Postman and test the APIs.

📊 Redis Caching Flow

1. Client requests GET /api/users

2. Server first checks Redis cache

   -> ✅ If data exists → return from cache

   -> ❌ If not → fetch from MongoDB → store in Redis → return response

3. When new data is added, cache is invalidated/refreshed

📷 Sample Output

-> First Request (from MongoDB):

   { "message": "Data fetched from MongoDB", "data": [...] }


-> Second Request (from Redis):

   { "message": "Data fetched from Redis Cache", "data": [...] }

🎯 Importance of this Task

-> Improves API speed & efficiency

-> Reduces database load

-> Prepares for scalable backend systems

-> Real-world use case of caching in production

🏆 Skills Gained

-> Redis setup & integration with Node.js

-> Middleware-based caching in Express

-> Cache invalidation strategies

-> Structuring scalable backend projects
