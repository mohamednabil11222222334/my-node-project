import { Note } from "../../../database/models/note.model.js"
import { AppError } from "../../utils/AppError.js"
import { catchError } from "../middleware/catchError.js"



const addNote=catchError(async(req,res)=>{
    let note=await Note.insertMany(req.body)
    res.status(201).json({message:"success.",note})
    })
const getAllNotes=catchError(async(req,res)=>{
    let note=await Note.find({user:req.user.userId})
   res.status(200).json({message:"success..",note})
   })


const ubdateNote=catchError(async(req,res)=>{
    const note=await Note.findByIdAndUpdate(req.params.id,req.body,{new:true})
    res.status(200).json({message:"success..",note})
     })
const deleteNote=catchError(async(req,res,next)=>{
    let note=await Note.findByIdAndDelete(req.params.id,req.body)
    if(!note)return next(new AppError('nota note found',404))
    res.status(200).json({message:"success.",note})
    
    })


export{
    addNote,
    getAllNotes,
    ubdateNote,
    deleteNote,
}