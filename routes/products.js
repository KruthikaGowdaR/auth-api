const express = require('express');
const router = express.Router();
const { verifyToken, authorize } = require('../middleware/auth');

// GET /api/products (Public route - anyone can see)
router.get('/', (req, res) => {
    res.json({ products: ['Product A', 'Product B'], access: 'Public access' });
});

// POST /api/products (Protected route - requires login)
router.post('/', verifyToken, (req, res) => {
    // req.user has been populated by verifyToken
    res.json({ message: `Product created by authenticated user: ${req.user.id}`, role: req.user.role });
});

// DELETE /api/products/:id (Protected route - requires 'admin' role)
// Middleware chain: 1. check token -> 2. check role -> 3. run handler
router.delete('/:id', verifyToken, authorize('admin'), (req, res) => {
    res.json({ message: `Product ${req.params.id} deleted. ADMIN access granted.` });
});

module.exports = router;