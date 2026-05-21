import { ApiError } from "../utils/ApiError.js";
import {ApiResponse} from "../utils/ApiResponse.js"
import { User } from "../models/user.model.js";
import {asyncHandler} from "../middlewares/asyncHandler.js"
import {loginEmail,restEmail} from "../utils/emailSend.js"
import crypto from 'crypto'
export const register=asyncHandler(
  async(req,res)=>{
    const { name, email, password, role } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
       throw new ApiError(409,"User already exists");
    }
    const user = await User.create({
      name,
      email,
      password,
      role
    });
    let {unHashedToken,hashedToken,tokenExipery}=user.generateToken();
    let link=`${req.protocol}://localhost:5173/verify/${unHashedToken}`
    await loginEmail(user.name,email,link);
    user.verifyToken=hashedToken
    user.verifyTokenExipery=tokenExipery
    await user.save({validateBeforeSave:false})
    res.status(201).json(new ApiResponse(201,
      'User registered successfully',
    { user:{
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    })
    );
  }
)
export const emailVerify=asyncHandler(
  async(req,res)=>{
    let{token}=req.params
    if(!token)
    {
      throw new ApiError(409,"Token Is Not Found")
    }
     let hashed=crypto.createHash('sha256').update(token).digest('hex');
    let user=await User.findOne({verifyToken:hashed})
     if(user.verifyTokenExipery < Date.now())
    {
      throw new ApiError(400,"Verification link expired.Please request a new one.")
    }
    if(!user)
    {
      throw new ApiError(404,"Invalid User");
    }
    user.isVerified=true;
    user.verifyToken=undefined;
    user.verifyTokenExipery=undefined;
    await user.save({validateBeforeSave:false});
    res.status(201).json(
      new ApiResponse(201,"Successfully Verified The Email")
    )
  }
)
export const login=asyncHandler(
  async(req,res)=>{
    const {email,password}=req.body;
    let user=await User.findOne({email:email})
    if(!user)
    {
      throw new ApiError(402,"Email Is Incorrect")
    }
     if(!user.isVerified)
    {
      throw new ApiError(409,"Invalid User Or Email Is Not Verified")
    }
    let psdCheck=await user.comparePassword(password)    
    if(!psdCheck)
    {
      throw new ApiError(402,"Password Is InCorrect")
    }
    let token=user.generateAccessToken();
    let option={
      httpOnly:true,
      secure:false
    }
    res.status(200).cookie('token',token,option).json(
      new ApiResponse(200,"Successfully Logged In")
    )
  }
)  
export const forgetpassword=asyncHandler(
  async(req,res)=>{
    let{email}=req.body;
    if(!email)
    {
      throw new ApiError(404,"Please Enter A Email");
    }
    let user=await User.findOne({email:email});
    if(!user)
    {
      throw new ApiError(409,"Email Is Incorrect");
    }
    if(!user.isVerified)
    {
      throw new ApiError(409,"Invalid User Or Email Is Not Verified")
    }
    let {unHashedToken,hashedToken,tokenExipery}=user.generateToken();
    let link=`${req.protocol}://${req.get('host')}/rest-verify/${unHashedToken}`;
      await restEmail(user.name,email,link);
      user.restPasswordToken=hashedToken;
      user.restPasswordTokenExipery=tokenExipery;
      user.save({validateBeforeSave:false});
      res.status(201).json(
        new ApiResponse(201,"Successfully Sent Reset Password Email Verification")
      )
  }
)
export const restPsdVerification=asyncHandler(
  async(req,res)=>{
    let{token}=req.params;
    let{password,confirm}=req.body;
    if(password !== confirm)
    {
      throw new ApiError(404,"Password And Confirm Password Must Be Same");
    }
    if(!token)
    {
      throw new ApiError(404,"Token Is Not Found");
    }
    let hashed=crypto.createHash('sha256').update(token).digest('hex');
    let user=await User.findOne({restPasswordToken:hashed,restPasswordTokenExipery:{$gt:Date.now()}});
    if(!user)
    {
      throw new ApiError(409,"Invalid User Or Token Is Expired");
    }
    user.password=password;
    user.restPasswordToken=undefined;
    user.restPasswordTokenExipery=undefined;
    user.save({validateBeforeSave:false});
    res.status(201).json(
      new ApiResponse(201,"Successfully Reset The Password")
    );
  }
)
export const logout=asyncHandler(
  async(req,res)=>{
    res.status(200).clearCookie('token',{httpOnly:true,secure:false}).json(
      new ApiResponse(200,"Successfully LogOut")
    )
  }
)
export const resendVerification=asyncHandler(
  async(req,res)=>{
    let {email}=req.body;
    if(!email)
    {
      throw new ApiError(404,"Please Enter A Email");
    }
    let user=await User.findOne({email:email});
    if(!user)
    {
      throw new ApiError(409,"Invalid Email Please Check Once")
    }
    let {unHashedToken,hashedToken,tokenExipery}=user.generateToken();
    let link=`${req.protocol}://localhost:5173/verify/${unHashedToken}`
    await loginEmail(user.name,email,link);
    user.verifyToken=hashedToken
    user.verifyTokenExipery=tokenExipery
    await user.save({validateBeforeSave:false})
    res.status(200).json(
      new ApiResponse(200,"Successfully Verification Link Has Been Sent To Your Email")
    );
  }
)