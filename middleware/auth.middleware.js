import jwt from 'jsonwebtoken';

export const checkAuth = (req, res, next) => {
    try {
        const token = req.headers.authorization.split(' ')[1];
        if (!token) {
            return res.status(401).json({ message: "Access Denied! No Token Provided." });
        }

        const decodedUser = jwt.verify(token, process.env.JWT_TOKEN)
        req.user = decodedUser;
        next();

    }
    catch (error) {
        console.error("Error: ", error.message);
        res.status(500).json({ message: "Internal Server Error" });
    }
};