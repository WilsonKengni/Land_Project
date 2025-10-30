const jwt = require('jsonwebtoken');
require('dotenv').config();

const authenticationToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(" ")[1];

    if(!token ) return res.status(401).json({ message: "token required ! " });
    
    jwt.verify(token, process.env.JWT_KEY, (err) => {
        if(err) return res.status(401).json({ message: "Invalid token " });
        next();
    });
};

module.exports = authenticationToken;