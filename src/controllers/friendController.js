import FriendRequest from "../models/FriendRequest.js";

export const sendRequest = async (req, res, next) => {
    try {
        const { from, to } = req.body;
        const existing = await FriendRequest.findOne({ from, to, status: "pending" });
        if (existing) return res.status(400).json({ error: true, message: "Already requested" });

        const request = await FriendRequest.create({ from, to });
        res.json({ request });
    } catch (err) { next(err); }
};

export const respondRequest = async (req, res, next) => {
    try {
        const { requestId, action } = req.body; // "accepted" or "rejected"
        const request = await FriendRequest.findByIdAndUpdate(
            requestId,
            { status: action },
            { new: true }
        );
        res.json({ request });
    } catch (err) { next(err); }
};