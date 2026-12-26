import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Users",
        required: [true, "UserId is required!"]
    },
    title: {
        type: String,
        trim: true,
        maxlength: 100,
        default: "New chat"
    }
}, { timestamps: true });

const chatModel = mongoose.model("Chats", chatSchema);

export default chatModel;