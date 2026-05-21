import mongoose from "mongoose"; 
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import crypto from 'crypto'
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    role: {
      type: String,
      enum: ["user", "provider", "admin"],
      default: "user"
    },

    phone: {
      type: String
    },

    address: {
      type: String
    },

    isVerified: {
      type: Boolean,
      default: false
    },

    refreshToken: {
      type: String
    },
    verifyToken:{
      type:String,
    },
    verifyTokenExipery:{
      type:Date,
    },
    restPasswordToken:{
      type:String,
    },
    restPasswordTokenExipery:{
       type:Date
    }
  },
  { timestamps: true }
);
userSchema.pre('save', async function(){
  if(!this.isModified('password')) return
   this.password=await bcrypt.hash(this.password,10)
  })
userSchema.methods.comparePassword=async function(psd){
   return await bcrypt.compare(psd,this.password);
}
userSchema.methods.generateToken=function(){
  let unHashedToken=crypto.randomBytes(20).toString('hex');
  let hashedToken=crypto.createHash('sha256')
                       .update(unHashedToken)
                       .digest('hex');
let tokenExipery=Date.now()+10*60*1000
   return {unHashedToken,hashedToken,tokenExipery}
}
userSchema.methods.generateAccessToken=function(){
 return jwt.sign({
    _id:this._id,
    name:this.name
  },process.env.SECRET,{expiresIn:process.env.ACCESS_TOKEN_EXPIRY})
}
const User = mongoose.model("User", userSchema);
export  {User};