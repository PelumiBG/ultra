import bcrypt from "bcryptjs";
import User from "../model/user.model.js";
import { generateToken } from "../utils/token.js";
import { sendAccountRegisterEmail } from "../utils/sendmail.js";

export const registerAccount = async (req , res) => {
    try{
        const { username, email, password, phone } = req.body;

        const exist = await User.findOne({ where: { email }});

        if(exist){
            return res.status(401).json({
                status: false,
                message: "Account Registered, KINDLY LOGIN TO CONTINUE"
            });
        };

        const user = await User.create({
            username,
            email,
            password,
            phone
        });

        await sendAccountRegisterEmail(user.email, user.username);

        return res.status(201).
        json({
            status: true,
            message: "Signed up successfully",
            user,
            token: generateToken({ userId: user.userId})
        })
    }catch(err){
        return res.status(503).json({ status: false, message: err.message})
    }
};

export const loginAccount = async (req, res) => {
    try{
        const { email, password } = req.body;

        const exist = await User.findOne({ where: {email}});

        if(!exist){
            return res.status(400).json({
                status: false,
                message: "Kindly Register An Account"
            })
        };

        const secPass = await bcrypt.compare(password, exist.password);

        if(!secPass){
            return res.status(403).json({
                status: false,
                message: "Password Incorrect"
            })
        };

        const token = generateToken(exist)

        await res.cookie('token', token, {
            httpOnly: true,
            secure: true,
            sameSite: 'strict',
            maxAge: 24 * 60 * 60 * 1000 // 1 day
        })

        return res.status(200)
        .json({
            status: true,
            message: "Logged in Scuccessfully",
            token
        });

    }catch(err){
        return res.status(503)
        .json({
            status: false,
            message: " Can't access this page" || err.message
        })
    }
};

export const logoutAccount = async (req, res) => {
    try{
        const userId = req.params.userId;

        const exist = await User.findOne({ where: {userId: req.params.userId}});

        if(!exist){
            return res.status(401)
            .json({
                status: false,
                message:"Can't Access this page"
            })
        };

        await res.cookie('userId', userId, {
            httpOnly: true,
            secure: true,
            sameSite: 'strict',
            maxAge: 24 * 60 * 60 * 1000 // 1 day
        })
        return res.status(200)
        .json({
            status: true,
            message: "Logged out Successfully"
        });
    }catch(err){
        return res.status(500).json({
            status: false,
            message: err.message
        });
    }
}