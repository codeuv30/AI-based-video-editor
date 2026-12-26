import chatModel from "../schema/chat.schema.js";
import messageModel from "../schema/message.schema.js";

export const sendMessage = async (req, res) => {
  const chatId = req.body?.chatId;
  const userId = req.user?.id;
  const prompt = req.body?.prompt;

  if(!prompt) return res.status(400).json({
    success: false,
    message: "Prompt is required!"
  })

  let chat = await chatModel.findById(chatId);

  if (!chat) {
    chat = await chatModel.create({ userId });
  }

  const message = await messageModel.create({ chatId: chat.id, role: "user", content: prompt });

  return res.status(200).json({
    success: true,
    message: "done"
  })
};
