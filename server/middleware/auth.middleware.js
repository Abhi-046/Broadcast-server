import jwt from 'jsonwebtoken';
import {ENV} from '../config/env.js';

export const verifySocket = (socket,next)=>{
    const token =socket.handshake.auth?.token;
    if(!token){
        return next(new Error("Unauthorized")); 

    }
    try{
        const user =jwt.verify(token,ENV.JWT_SECRET);
        socket.user = user;
        next();
    }
    catch(err){
        return next(new Error("Unauthorized"));
    }
}