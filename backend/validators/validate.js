import { validationResult } from "express-validator";
import { ApiError } from "../utils/ApiError.js";
export const validate=(req,res,next)=>{
    let error=validationResult(req)
    if(!error.isEmpty())
    {
        let msgs=[]
        error.array().map((err)=>msgs.push(`${err.path}:${err.msg}`));
        throw new ApiError(404,"Invalid Data",msgs)
    }
    next();
}
export const check=(req,res)=>{
    res.send("check api")
}