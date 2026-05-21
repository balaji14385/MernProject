export const loginVerifyEmail=(name,link)=>{
    return {body:{
        name,
        intro:"Welcome to our platform! We’re excited to have you onboard.",
        action:{
           instructions: "Use the link below to verify your email:",
           button:{
            color:"blue",
            text:`To Verify Link`,
            link
           }
        },
        outro:"This link is valid for 10 minutes. Do not share it with anyone."
    }}
}
export const restPasswordEmail=(name,link)=>{
    return {body:{
        name,
        intro:"We received a request to reset your password.",
        action:{
           instructions: "Please click the button below to reset your password:",
           button:{
            color:"#E53935",
            text:"Reset Password",
            link
           }
        },
        outro:"If you didn’t request this, please ignore this email."
    }}
}