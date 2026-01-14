import User from "../model/user.model.js";
import { generateToken } from "../utils/token.js";
import { Chat } from "../model/chat.model.js";
import { Socket } from "socket.io";

export const getAllMessage = async (req, res) => {
    try{
        const userId = req.params.userId;
        const { chatId }= req.body;

        if(!req.params.userId === userId){
            return res.status(401)
            .json({
                status: false,
                message: "Not authorized for this site"
            });
        };

        const chat = await Chat.findOne({ where: {id: chatId}});

        if(!chat){
            return res.status(404)
            .json({
                status:false,
                message:"No message history recorded"
            });
        };

        return res.status(200)
        .json({
            status: true,
            message: "Chat Loaded",
            chat
        });

    }catch(err){
        return res.status(503)
        .json({
            status: false,
            message: err.message || "Error Fetching Chat"
        })
    };
};

// Message Route Endpoint
export const sendMessage = async (req,res) => {
    try{
        const { text } = req.body;
        const {id: receiver_id} = req.params;
        const chatId = req.params.chatId;
        const sender_id = req.user.id;

        // checks if chat exists
        const chatExist = await Chat.findOne({where: {id: req.params.chatId}});

        if(!chatExist){
            return res.status(200).json({
                status: false,
                message:"Log in as User"
            })
        };

        // create message
        const chat = await Chat.create({
            text,
            chatId,
            sender_id,
            receiver_id
        });

        await chat.save();

        // Emit message to receiver via Socket.io
        const receiverSocketId = getReceiverSocketId(receiver_id);

        if (receiverSocketId) {
            io.to(receiverSocketId).emit("newMessage", chat);
        }

        
        return res.status(200)
        .json({
            status: true,
            message: "Message Sent",
            chat
        });

    }catch(error){
        return res.status(503)
        .json({
            status: false,
            message:error.message || 'Endpoint Error'
        })
    }
}