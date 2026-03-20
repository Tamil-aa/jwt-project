const express = require("express");
const router = express.Router();

const { login } = require("../controllers/authController");
const verifyToken = require("../middleware/authMiddleware");

// login route
router.post("/login", login);

// protected route
router.get("/dashboard", verifyToken, (req, res) => {
    res.json({
        message: "Welcome to dashboard",
        user: req.user
    });
});

module.exports = router;