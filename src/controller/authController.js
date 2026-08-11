import bcrypt from "bcrypt";
import { prisma } from "../config/db.js";
import generateToken from "../utils/generateToken.js";

const registerController = async (req, res) => {
    const { name, email, password } = req.body

    //check if user exists
    const isExistUser = await prisma.user.findUnique({ where: { email } })

    if (isExistUser) {
        return res.status(400).json({ message: "User already exists" })
    }

    //hash password
    const salt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, salt)

    //create user
    const user = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword
        }
    })

    //Generate JWT Token
    const token = generateToken(user.id, res);

    //return when user login successfully
    res.status(201).json({
        status: "success",
        data: {
            user: {
                id: user.id,
                name: name,
                email: email
            },
            token
        }
    })

}

const loginController = async (req, res) => {
    const { email, password } = req.body;

    //check if user exists
    const user = await prisma.user.findUnique({
        where: { email }
    })

    if (!user) {
        res
            .status(401)
            .json({ error: "Invalid user email or password" }) // if user did not register beforhand , turn a error message
    }

    //varify password
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        res
            .status(401)
            .json({ error: "Password is not correct" })
    }


    //Generate JWT Token
    const token = generateToken(user.id, res);

    //return these data to user if user login correctly
    res.status(201).json({
        status: "success",
        data: {
            user: {
                id: user.id,
                email: user.email
            },
            token
        }
    })
}

const logoutController = async (req, res) => {
    res.cookie("jwt", "", {
        httpOnly: true,
        expires: new Date(0)
    })

    res.status(200).json({
        status: "success",
        message: "Logged out successfully"
    })

}

export { registerController, loginController, logoutController }