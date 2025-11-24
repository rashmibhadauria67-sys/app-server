import Message from "../models/Message.js";

export const sendMessage = async (req, res, next) => {
    try {
        const { sender, receiver, text, voiceUrl } = req.body;
        const msg = await Message.create({ sender, receiver, text, voiceUrl });
        res.json({ message: msg });
    } catch (err) { next(err); }
};

export const history = async (req, res, next) => {
    try {
        const { userA, userB } = req.query;
        const msgs = await Message.find({
            $or: [
                { sender: userA, receiver: userB },
                { sender: userB, receiver: userA }
            ]
        }).sort({ createdAt: -1 }).limit(200);
        res.json({ messages: msgs });
    } catch (err) { next(err); }
};