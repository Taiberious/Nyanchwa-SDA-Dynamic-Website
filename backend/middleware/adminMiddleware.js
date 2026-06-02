const adminMiddleware = (
    req,
    res,
    next
) => {
    if (!req.user) {
        return res.status(401).json({
            success: false,
            message: 'Unauthorized'
        });
    }

    const normalizeRole = (role) => {
        if (!role) return "";
        return role.toLowerCase().replace(/[\s_-]+/g, "");
    };

    const userRole = normalizeRole(req.user.role);
    if (userRole !== 'admin' && userRole !== 'superadmin') {
        return res.status(403).json({
            success: false,
            message: 'Admin access only'
        });
    }

    next();
};

export default adminMiddleware;