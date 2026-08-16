import type { NextFunction, Request, Response } from "express"
import jwt from "jsonwebtoken"


export const authenticateUser = (req : Request , res : Response , next : NextFunction ) => {

    const token = req.cookies?.token;
    if(!token){
        return res.status(401).json({message : "Unauthorized"})
    }
    const decodedToken =  jwt.verify(token , process.env.JWT_KEY as string)
    if(!decodedToken){
        return res.status(401).json({message : "No such user exist"})
    }
    //@ts-ignore
    req.user  = decodedToken 
    next()

}