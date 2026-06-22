import bcryptjs from "bcryptjs"
import jwt from "jsonwebtoken"
import z from "zod"
import userModel from "../models/user.model"
import { Request, Response } from "express"

export const signup = async (req: Request, res: Response) => {
    const data = z.object({
        username: z.string().min(4).max(30),
        email: z.email().max(40),
        password: z.string().min(6).max(40)
    })
    const parsedData = data.safeParse(req.body)
    if(!parsedData.success) {
        res.status(400).json({
            msg: "invalid type of data"
        })
        return;
    }
    try {

        const {username, email, password} = parsedData.data

        const existingUser = await userModel.findOne({email})
        if(existingUser) {
            res.status(400).json({
                msg: "user already exist"
            })
            return;
        }

        const hashedPassword = await bcryptjs.hash(password, 13)
    
        await userModel.create({
            username,
            email,
            password: hashedPassword
        })

        res.status(200).json({
            msg: "signup succesfully"
        })
        
    } catch (error) {
        console.log("signup error: ", error)
        res.json({
            msg: "signup failed"
        })
        return;
    }

}

export const signin = async (req: Request, res: Response) => {
    try {
        const data = z.object({
            email: z.email().max(40),
            password: z.string().min(6).max(40)
        })
        const parsedData = data.safeParse(req.body)
        if(!parsedData.success) {
            res.status(400).json({
                msg: "invalid type of data"
            })
            return;
        }

        const {email, password} = parsedData.data;

        const existingUser = await userModel.findOne({email})

        if(!existingUser) {
            res.status(400).json({
                msg: "user doesn't exist"
            })
            return
        }

        const isPasswordCorrect = await bcryptjs.compare(password, existingUser.password)

        if(!isPasswordCorrect) {
            res.status(400).json({
                msg: "invalid credentials"
            })
            return;
        }

        const token = await jwt.sign({
            id: existingUser._id
        }, process.env.JWT_SECRET!, {
            expiresIn: "2d"
        })

        res.status(200).cookie("token",
            token,
            {
                httpOnly: true,
                sameSite: "strict",
                maxAge: 24*60*60*1000
            }
        )
        .json({
            user: existingUser,
            msg: "signin successfully"
        })
        return
    } catch (error) {
        console.log("signin error: ", error)
        res.status(400).json({
            msg: "signin failed"
        })
    }
}