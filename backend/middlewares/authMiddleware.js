import jwt from 'jsonwebtoken'
import { User } from '../models/user.model.js';
import { ApiError } from '../utils/ApiError.js';
export const authMiddleware=async(req,res,next)=>{
    try {
       const token=req.cookies?.token || req.headers.authorization?.replace("Bearer","").trim()
    if(!token)
    {
        throw new ApiError(401,'You Are Not Loged In')
    }
    let decode=jwt.verify(token,process.env.SECRET)
    let user=await User.findById(decode._id).select('-password -isVerified -otp')
    if(!user)
    {
        throw new ApiError(404,"User Is Not Found")
    }
    req.user=user;
    next()
    } catch (error) {
       next(error)
    }
}
