const User = require("../models/user");
const redisClient = require("../config/redis");

// 📌 Get All Users (with caching)
const getUsers = async (req, res) => {
  try {
    // Check cache
    const cachedUsers = await redisClient.get("users");
    if (cachedUsers) {
      console.log("Data from Redis Cache ✅");
      return res.json(JSON.parse(cachedUsers));
    }

    // Fetch from DB
    const users = await User.find();
    await redisClient.setEx("users", 60, JSON.stringify(users)); // Cache for 60s
    console.log("Data from MongoDB & Cached ✅");

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📌 Add User (invalidate cache)
const addUser = async (req, res) => {
  try {
    const newUser = await User.create(req.body);

    // Invalidate cache after insert
    await redisClient.del("users");

    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getUsers, addUser };
