import e from "express"
import cors from "cors"
import dotenv from "dotenv"
import {MongoClient} from "mongodb"

dotenv.config()

const app = e()

app.listen(3000)

app.get("/", (req, res)=>{
    res.send("Its working")
})
app.post("/new-user", (req,res)=>{
    res.send("Nuevo usuario")
})
app.post("/add-to-contacts", (req, res)=>{
    res.send("Nuevo amigo")
})
app.get("/log-in", (req,res)=>{
    res.send("Logeando")
})
app.post("/edit-post", (req,res)=>{
    res.send("Post editado")
})
