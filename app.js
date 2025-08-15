process.on('uncaughtException',(err)=>{

    console.log("err in code",err)
})
import express from 'express'
import { dbConn } from './database/dbConnection.js'
import userRouter from './src/modules/user/user.routes.js'
import noteRouter from './src/modules/note/note.routes.js'
import { User } from './database/models/user.model.js'
import jwt from "jsonwebtoken"
import { AppError } from './src/utils/AppError.js'
import { globalError } from './src/modules/middleware/globalError.js'

const app = express()
const port = 3000


app.use(express.json())
app.use('/auth',userRouter)
app.use('/notes',noteRouter)

app.get('/verify/:token',async(req,res)=>{

    jwt.verify(req.params.token,'mohamed',async(err,payloed)=>{

        if(err) return next(new AppError(err,401))
        await User.findOneAndUpdate({email:payloed.email},{confirmEmail:true})
        res.json({message:"success..",email:payloed.email})

    })

})

 app.use((req,res,next)=>{
    next (new AppError(`route not found ${req.originalUrl}`,404))
 })
 
app.use(globalError)

process.on('unhandledRejection',(err)=>{
console.log("err",err)

})

app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(`Example app listening on port ${port}!`))