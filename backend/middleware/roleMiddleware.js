const normalizeRole = (role) => {
    if (!role) return "";
    return role.toLowerCase().replace(/[\s_-]+/g, "");
};

const roleMiddleware = (...roles) => {
    const allowedRoles = roles.map(normalizeRole);

    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                success: false,
                message: 'Unauthorized'
            });
        }

        const userRole = normalizeRole(req.user.role);

        if (!allowedRoles.includes(userRole)) {
            return res.status(403).json({
                success: false,
                message: 'You do not have permission'
            });
        }

        next();
    };
};

export const adminOnly = (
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

    const userRole = normalizeRole(req.user.role);
    if (userRole !== "admin" && userRole !== "superadmin") {
        return res.status(403).json({
            message: "Admins only",
        });
    }

    next();
};

export default roleMiddleware;