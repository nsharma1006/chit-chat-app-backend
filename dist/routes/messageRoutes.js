import { Router } from "express";
import { Message } from "../models/models.js";
const router = Router();
router.get("/all", async (req, res) => {
    const messages = await Message.find({
        type: "all"
    }).populate("senderId");
    if (!messages) {
        return res.status(404).json({
            "message": "Messages not found"
        });
    }
    return res.status(200).json({
        messages
    });
});
router.get("/room:roomId", async (req, res) => {
    const roomId = req.params.roomId;
    const messages = await Message.find({
        type: "room",
        roomId
    });
    if (!messages) {
        return res.status(404).json({
            "message": "Messages not found"
        });
    }
    return res.status(200).json({
        messages
    });
});
// router.get("/dm:recieverId" , async(req ,res) => {
//     const recieverId = req.params.recieverId
//     const messages = await Message.find({
//         type : "dm",
//         senderId :  ,
//         receiverId : , 
//     })
//     if(!messages){
//         return res.status(404).json({
//             "message" : "Messages not found" 
//         })
//     }
//     return res.status(200).json({
//         messages
//     })
// })
export default router;
//# sourceMappingURL=messageRoutes.js.map