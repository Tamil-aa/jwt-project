const jwt = require("jsonwebtoken");

const login = (req, res) => {
    const { username, password } = req.body;

    // Dummy user check
    if (username === "admin" && password === "1234") {
        
        const user = { id: 1, username };

        // token create
        const token = jwt.sign(user, "secretKey", { expiresIn: "1h" });

        return res.json({ token });
    }

    res.status(401).json({ message: "Invalid credentials" });
};

module.exports = { login };