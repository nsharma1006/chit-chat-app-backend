import { WebSocketServer, WebSocket } from "ws";
import express from "express";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { connectDB } from "./db.js";
import cors from "cors";
import http from "http";
import jwt from "jsonwebtoken";
dotenv.config();
const app = express();
app.use(express.json({}));
app.use(express.urlencoded({
    extended: true,
}));
app.use(cookieParser());
app.use(cors());
import userRouter from "./routes/userRoutes.js";
import messageRouter from "./routes/messageRoutes.js";
import { Message, User } from "./models/models.js";
connectDB(process.env.MONGO_URI);
app.use("/api/v1/user", userRouter);
app.use("/api/v1/message", messageRouter);
let userCount = 0;
const roomMap = new Map();
const socketUser = new Map();
const userSocket = new Map();
const server = http.createServer(app);
const wss = new WebSocketServer({
    noServer: true
});
server.on("upgrade", (req, socket, head) => {
    const token = req.headers.cookie?.split("=")[1];
    console.log("User connected: ", token);
    if (!token) {
        socket.destroy();
        return;
    }
    //@ts-ignore
    try {
        const decodePayload = jwt.verify(token, process.env.JWT_KEY);
        const user = decodePayload;
        console.log("UID : ", user.toString());
        wss.handleUpgrade(req, socket, head, (socket) => {
            wss.emit("connection", socket, user);
        });
    }
    catch (error) {
        console.log(error);
    }
    userCount++;
});
wss.on("connection", (socket, user) => {
    socketUser.set(socket, user.username);
    userSocket.set(user.username, socket);
    wss.clients.forEach((client) => {
        if (client.readyState === client.OPEN) {
            client.send(`User connected. Total users: ${userCount} ${user?.toString()} `);
        }
    });
    socket.on("message", async (e) => {
        const reply = JSON.parse(e.toString());
        reply.payload.date = new Date;
        const uId = socketUser.get(socket);
        if (!uId) {
            socket.send("No sunch exist");
            return;
        }
        reply.payload.senderId = uId;
        switch (reply.type) {
            case "all": {
                wss.clients.forEach((client) => {
                    if (client.readyState === client.OPEN) {
                        client.send(JSON.stringify(reply));
                    }
                });
                try {
                    const user = await User.findOne({
                        username: uId
                    });
                    if (!user) {
                        return;
                    }
                    const msg = await Message.create({
                        type: "all",
                        message: reply.payload.message,
                        senderId: user._id,
                    });
                }
                catch (error) {
                    console.log(error);
                }
                break;
            }
            case "room": {
                if (reply.payload.message.toLocaleLowerCase() === "create") {
                    const id = reply.payload.roomId;
                    if (!id) {
                        socket.send("Room Id is required");
                        return;
                    }
                    const rooms = roomMap.get(id);
                    if (rooms) {
                        socket.send("Such room already exist");
                        return;
                    }
                    const room = new Set();
                    room.add(socket);
                    roomMap.set(id, room);
                    socket.send(`Room : ${id} is joined `);
                }
                const id = reply.payload.roomId;
                if (!id) {
                    socket.send("Room Id is required");
                    return;
                }
                const rooms = roomMap.get(id);
                if (!rooms) {
                    socket.send("No such room avail");
                    return;
                }
                console.log("Msg 1");
                rooms.add(socket);
                rooms.forEach((client) => {
                    if (client.readyState === client.OPEN) {
                        console.log("Msg 2");
                        client.send(JSON.stringify(reply));
                    }
                });
                break;
            }
            case "dm":
                const recieverId = reply.payload.recieverId;
                console.log("Recieved at : ", recieverId);
                if (!recieverId) {
                    socket.send("Send reciver id as well");
                    return;
                }
                const recieverSocket = userSocket.get(recieverId);
                const senderSocket = userSocket.get(reply.payload.senderId);
                if (recieverSocket?.readyState === WebSocket.OPEN) {
                    recieverSocket.send(JSON.stringify(reply));
                }
                if (senderSocket?.readyState === WebSocket.OPEN) {
                    senderSocket.send(JSON.stringify(reply));
                }
                console.log(reply);
                break;
            default:
                break;
        }
        socket.off("close", (e) => {
            const user = socketUser.get(socket);
            if (!user)
                return;
            userSocket.delete(user);
            socket.close();
        });
    });
});
server.listen(3000, () => {
    console.log("Server is running on port 3000");
});
//# sourceMappingURL=index.js.map