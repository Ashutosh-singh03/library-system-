export const isAdmin=function isAdmin(req, res, next) {
    if (req.body && req.body.role === "admin") {
        return next();
    }
    return res.status(403).json({ message: "Access denied. Admins only." });
}


