import jwt from "jsonwebtoken";
export const authenticateUser = (req, res, next) => {
    const token = req.cookies?.token;
    if (!token) {
        return res.status(401).json({ message: "Unauthorized" });
    }
    const decodedToken = jwt.verify(token, process.env.JWT_KEY);
    if (!decodedToken) {
        return res.status(401).json({ message: "No such user exist" });
    }
    //@ts-ignore
    req.user = decodedToken;
    next();
};
//# sourceMappingURL=autheticateUser.js.map