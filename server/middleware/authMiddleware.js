const protect = (req, res, next) => {
    // Mock middleware for now to permit rapid UI build
    req.user = { id: 'mockUserId' };
    next();
};

module.exports = { protect };
