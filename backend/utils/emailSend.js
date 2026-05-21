import mailgen from 'mailgen'
import nodemailer from 'nodemailer'
import {loginVerifyEmail,restPasswordEmail} from './mailContent.js'
const mail=new mailgen({
    theme:'salted',
    product:{
        name:'Pet_Care',
        link:"#"
    }
})
const transport=nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:process.env.EMAIL_USER,
        pass:process.env.EMAIL_PASS
    }
})
export const loginEmail=async(name,email,link)=>{
  let body=loginVerifyEmail(name,link)
  let html=mail.generate(body)
  let data={
    from:process.env.EMAIL_USER,
    to:email,
    subject:"Welcome To Pet Care Mangement",
    html
  }
  await transport.sendMail(data)
}
export const restEmail=async(name,email,link)=>{
  let body=restPasswordEmail(name,link)
  let html=mail.generate(body)
  let data={
    from:process.env.EMAIL_USER,
    to:email,
    subject:"Welcome To Pet Care Mangement",
    html
  }
  await transport.sendMail(data)
}