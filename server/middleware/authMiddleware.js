const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
    // 1. Header se token nikalein
    const token = req.header('Authorization');

    // 2. Check karein agar token nahi hai
    if (!token) {
        return res.status(401).json({ message: "No token, authorization denied!" });
    }

    try {
        // 3. Token verify karein
        const decoded = jwt.verify(token.split(" ")[1], process.env.JWT_SECRET);
        
        // 4. User data request object mein add karein
        req.user = decoded;
        next(); // Agle function par bhejein
    } catch (err) {
        res.status(401).json({ message: "Token is not valid!" });
    }
};