import e from "express"
import cors from "cors"
import dotenv from "dotenv"
import account from "./routes/account.js"
import posts from "./routes/posts.js"
import userStats from "./routes/user-stats.js"
import { connectDb } from "./db.js"



dotenv.config()

const app = e()
app.use(cors())
app.use(e.urlencoded({extended: false}))
app.use(e.json())
app.listen(3000)

app.locals.db = await connectDb()

app.use("/posts", posts)
app.use("/account", account)
app.use("/user", userStats)




app.get("/", (req, res)=>{
    res.send("Its working")
})

app.post("/add-to-contacts", (req, res)=>{
    res.send("Nuevo amigo")
})
app.get("/log-in", (req,res)=>{
    res.send("Logeando")
})

app.delete("/unfollow", (req,res)=>{
    res.send("Dejastes de seguir al usuario")
})