import { Router } from "express";
import { addNote, deleteNote, getAllNotes, ubdateNote } from "./note.controller.js";
import { verifyToken } from "../middleware/verifyToken.js";
import { validate } from "../middleware/validate.js";
import { addNoteVal, ubdateNoteVal } from "./note.validation.js";


const noteRouter=Router()
noteRouter.use(verifyToken)
noteRouter.post('/',validate(addNoteVal),addNote)
noteRouter.get('/',validate(ubdateNoteVal),getAllNotes)
noteRouter.put('/:id',ubdateNote)
noteRouter.delete('/:id',deleteNote)
export default noteRouter