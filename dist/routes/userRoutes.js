import { Router } from "express";
import { User, Message } from "../models/models.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
const router = Router();
router.post("/register", async (req, res) => {
    console.log(req.body);
    const { username, password } = req.body;
    if (!username || !password) {
        return res
            .status(400)
            .json({ message: "Username and password are required" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
        username,
        password: hashedPassword,
    });
    if (!user) {
        return res.status(400).json({ message: "User already exist" });
    }
    const token = jwt.sign({
        userId: user._id,
        username: user.username,
    }, process.env.JWT_KEY);
    req.user = {
        username,
    };
    return res.status(201).cookie("token", token).json({ token });
});
router.get("/", async (req, res) => {
    const users = await User.find({});
    if (users.length === 0) {
        return res.status(404).json({
            message: "Users not found",
        });
    }
    return res.status(200).json({
        users,
    });
});
router.get("/me", async (req, res) => {
    const token = req.cookies["token"];
    if (!token) {
        return res.status(404).json({
            "message": "No token found",
            "authenticated": false
        });
    }
    const decode = jwt.verify(token, process.env.JWT_KEY);
    if (!decode) {
        return res.status(404).json({
            "message": "Fake Token",
            "authenticated": false
        });
    }
    return res.status(200).json({
        //@ts-ignore
        "username": decode?.username,
        "message": "Welcome ",
        "authenticated": true
    });
});
router.post("/login", async (req, res) => {
    console.log(req.body);
    const { username, password, email } = req.body;
    const user = await User.findOne({ username });
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(401).json({ message: "Invalid credentials" });
    }
    const token = jwt.sign({
        userId: user._id,
        username: user.username,
    }, process.env.JWT_KEY);
    return res.status(200).cookie("token", token).json({ token });
});
export default router;
//# sourceMappingURL=userRoutes.js.map