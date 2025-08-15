
import joi from "joi"

const addNoteVal= joi.object({
   title:joi.string().min(2).max(80).required(),
   desc:joi.string().min(2).max(60).required()
})

const ubdateNoteVal= joi.object({
    title:joi.string().min(2).max(80),
    desc:joi.string().min(2).max(60),
    id:joi.string().hex().length(24).required()
 })
export{

addNoteVal,
ubdateNoteVal,
}