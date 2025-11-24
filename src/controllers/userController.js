import User from "../models/User.js";

export const profile = async (req, res, next) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id).select("-passwordHash");
        res.json({ user });
    } catch (err) { next(err); }
};

export const toggleGhost = async (req, res, next) => {
    try {
        const { id, enable } = req.body;
        const user = await User.findByIdAndUpdate(id, { ghostMode: !!enable }, { new: true });
        res.json({ user });
    } catch (err) { next(err); }
};