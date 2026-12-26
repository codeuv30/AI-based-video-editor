import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    chatId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Chats",
        required: [true, "ChatId is required!"]
    },
    role: {
        type: String,
        enum: ["user", "ai"],
        required: [true, "Role is required!"]
    },
    content: {
        type: String,
        required: [true, "Content is required!"],
        trim: true,
        maxlength: 5000
    },
}, { timestamps: true });

messageSchema.index({ chatId: 1, createdAt: 1 });

const messageModel = mongoose.model("Messages", messageSchema);

export default messageModel;