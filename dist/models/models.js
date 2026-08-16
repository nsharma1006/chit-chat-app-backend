import mongoose, { Schema } from "mongoose";
const userSchema = new Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true }
}, { timestamps: true });
export const User = mongoose.model("Users", userSchema);
const messageSchema = new Schema({
    senderId: { type: Schema.Types.ObjectId, ref: "Users", required: true },
    receiverId: { type: Schema.Types.ObjectId, ref: "Users" },
    message: { type: String, required: true },
    type: {
        type: String,
        enum: ["room", "dm", "all"],
        required: true
    },
    roomId: { type: String }
}, { timestamps: true });
export const Message = mongoose.model("Message", messageSchema);
//# sourceMappingURL=models.js.map