import nodemailer from "nodemailer"
import { emailHtml } from "./emailHtml.js";

import Jwt  from "jsonwebtoken";
export const sendEmails=async(email)=>{


 
const transporter = nodemailer.createTransport({
   
   service:"gmail",
    auth: {
      user: "mohamed12345678910nabil@gmail.com",
      pass: "lzmzfprprwutdpgr",
    },
  });


  Jwt.sign({email},'mohamed',async(err,token)=>{

    const info = await transporter.sendMail({
        from: '"mohamed_nabil" <mohamed12345678910nabil@gmail.com>',
        to: email ,
        subject: "Hello ✔",
        html: emailHtml(token)
      });
      console.log("Message sent:", info.messageId);


  })


  
}