import e from "express"
import cors from "cors"
import dotenv from "dotenv"
import posts from "./routes/posts.js"
import usersStats from "./routes/users-stats.js"
import users from "./users.js"
import { connectDb } from "./db.js"

dotenv.config()

const app = e()
app.use(cors())
app.use(e.urlencoded({extended: false}))
app.use(e.json())
app.listen(3000)

app.locals.db = await connectDb()

app.use("/posts", posts)
app.use("/users-stats", usersStats)
app.use("/users", users)




app.get("/", (req, res)=>{
    res.send("Its working")
})
// app.post("/new-user", (req,res)=>{

//     res.send("Nuevo usuario")
// })
app.post("/add-to-contacts", (req, res)=>{
    res.send("Nuevo amigo")
})
app.get("/log-in", (req,res)=>{
    res.send("Logeando")
})
// app.delete("/delete-account", (req,res)=>{
//     res.send("Perfil eliminado")
// })
app.delete("/unfollow", (req,res)=>{
    res.send("Dejastes de seguir al usuario")
})