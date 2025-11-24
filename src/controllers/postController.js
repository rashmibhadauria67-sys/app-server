import Post from "../models/Post.js";

export const createPost = async (req, res, next) => {
    try {
        const { author, text, mediaUrl, voiceCommentUrl } = req.body;
        const post = await Post.create({ author, text, mediaUrl, voiceCommentUrl });
        res.json({ post });
    } catch (err) { next(err); }
};

export const listFeed = async (req, res, next) => {
    try {
        const posts = await Post.find()
            .sort({ createdAt: -1 })
            .limit(100)
            .populate("author", "name avatarUrl");
        res.json({ posts });
    } catch (err) { next(err); }
};

export const likePost = async (req, res, next) => {
    try {
        const { postId, userId } = req.body;
        const post = await Post.findByIdAndUpdate(
            postId,
            { $addToSet: { likes: userId } },
            { new: true }
        );
        res.json({ post });
    } catch (err) { next(err); }
};