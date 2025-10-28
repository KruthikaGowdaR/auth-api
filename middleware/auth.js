const jwt = require('jsonwebtoken');

// 1. Authentication Middleware: Validates JWT
exports.verifyToken = (req, res, next) => {
    // 1. Get token from header (Format: Bearer <token>)
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Authentication required: Token missing or invalid format.' });
    }

    const token = authHeader.split(' ')[1];

    try {
        // 2. Verify token using the secret key
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // 3. Attach user data (id and role) to the request object
        req.user = decoded; 
        
        // 4. Proceed to the next middleware or route handler
        next();
    } catch (err) {
        // Token is invalid (expired, tampered, etc.)
        return res.status(403).json({ message: 'Forbidden: Invalid or expired token.' });
    }
};

// 2. Authorization Middleware: Restricts access by role
exports.authorize = (requiredRole) => {
    return (req, res, next) => {
        // The role is available on req.user from the verifyToken middleware
        if (!req.user || req.user.role !== requiredRole) {
            return res.status(403).json({ message: `Forbidden: Requires the ${requiredRole} role.` });
        }
        
        // User has the required role
        next();
    };
};