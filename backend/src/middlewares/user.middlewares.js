import jwt from "jsonwebtoken";
import CONFIG from "../config/config.js";

export const authenticateUser = async (req, res, next) => {
    try {
        const token = req.cookies?.token;

        if (!token) {
            return res.status(401).json({ success: false, message: "Authentication token is missing" });
        }

        const decoded = jwt.verify(token, CONFIG.JWT_SECRET);

        if(!decoded) {
            return res.status(401).json({ success: false, message: "Invalid authentication token" });
        }

        req.user = decoded;
        
        next();
    } catch (error) {
        console.error("Error in authenticateUser middleware:", error);
        return res.status(500).json({ success: false, message: "Internal server error" });
    }
};