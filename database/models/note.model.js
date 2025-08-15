import { model, Schema, Types } from "mongoose";


  const schema=new Schema({

titel:String,
desc:String,

user:{
type:Types.ObjectId,
ref:'User',
}
 

},{
timestamps:{createdAt:true}

})

export const Note=model('Note',schema)