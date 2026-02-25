const knex = require('../config/db');

// 1. Saare products fetch karne ke liye
exports.getAllProducts = async (req, res) => {
    try {
        const products = await knex('products').select('*');
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: "Products nahi mil paye!", error: err.message });
    }
};

// 2. Kisi ek product ki detail ke liye (ID se)
exports.getProductById = async (req, res) => {
    try {
        const product = await knex('products').where({ id: req.params.id }).first();
        if (!product) return res.status(404).json({ message: "Product nahi mila!" });
        res.json(product);
    } catch (err) {
        res.status(500).json({ message: "Error fetching product", error: err.message });
    }
};