const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// signup logic
exports.signup = async (req, res) => {
    try {
        const { full_name, email, password } = req.body;

        // 1. Check karein user pehle se toh nahi hai
        const userExists = await db('users').where({ email }).first();
        if (userExists) {
            return res.status(400).json({ message: "Email pehle se registered hai!" });
        }

        // 2. Password ko hash karein
        const hashedPassword = await bcrypt.hash(password, 10);

        // 3. Database mein save karein
        const [newUser] = await db('users').insert({
            full_name,
            email,
            password: hashedPassword
        }).returning(['id', 'full_name', 'email']);

        res.status(201).json({ message: "User account ban gaya!", user: newUser });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error ho gaya!" });
    }
};


// Login Logic
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. User ko database mein dhoondein
        const user = await db('users').where({ email }).first();
        if (!user) {
            return res.status(400).json({ message: "Invalid Email ya Password!" });
        }

        // 2. Password check karein (Plain password vs Hashed password)
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid Email ya Password!" });
        }

        // 3. JWT Token generate karein
        const token = jwt.sign(
            { id: user.id, role: user.role }, 
            process.env.JWT_SECRET, 
            { expiresIn: '1d' } // 1 din tak valid rahega
        );

        res.json({
            message: "Login successful!",
            token,
            user: {
                id: user.id,
                full_name: user.full_name,
                email: user.email,
                role: user.role
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error ho gaya!" });
    }
};