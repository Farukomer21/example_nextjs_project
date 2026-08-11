import jwt from "jsonwebtoken";
import { prisma } from "../config/db.js";

const authMiddleware = async (req, res, next) => {
    console.log("Auth middleware reached")
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        token = req.headers.authorization.split(" ")[1]
    }

    /*
        if you send the token w cookie

        if(req.cookie.jwt){
        token=req.cookie.jwt
        }

     */

    if (!token) {
        return res.status(401).json({ message: "Not authorized" })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user = await prisma.user.findUnique(
            { where: { id: decoded.id } }
        )

        if (!user) {
            return res.status(401).json({ message: "User no longer exists" })
        }

        //her ewe add user to the other inside of the other req
        req.user = user
        next()
    } catch (error) {
        console.log(error)
        return res.status(401).json({ message: "Auth middleware error: " + error.message })
    }


}

export default authMiddleware
