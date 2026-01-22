const User = require("../models/User");

exports.registerUser = async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();

    console.log("Saved to DB:", user);

    res.status(201).json({
      message: "User registered successfully",
      data: user
    });
  } catch (error) {
    res.status(500).json({
      message: "Registration failed",
      error: error.message
    });
  }
};
