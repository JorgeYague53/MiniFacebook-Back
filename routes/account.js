import { Router } from "express"
import { ObjectId } from "mongodb"
import bcrypt from "bcrypt"


const router = Router()



router.post("/sign-up", async (req, res) => {
    let db = req.app.locals.db
    let newUser = {
        name: req.body.name,
        username:  req.body.username.toLowerCase(),
        email: req.body.email.toLowerCase(),
        password: bcrypt.hashSync(req.body.password, 10),  
        profilePhotoURL: req.body.profilePhotoURL
       }

    let response = await db.collection("users").insertOne(newUser)

    res.send(response)
})
router.delete("/delete", async (req, res) => {
    let db = req.app.locals.db

    let response = await db.collection("users").deleteOne({ _id: new ObjectId(req.body._id)})

    res.send(response)
})
router.post("/log-in", async (req, res) => {
    let db = req.app.locals.db

    let user = await db.collection("users").findOne({$or: [{ email: req.body.loginIdentifier }, { username: req.body.loginIdentifier }]})
console.log(user)
    if (user && bcrypt.compareSync(req.body.password, user.password)) {
        res.send({ success: true, user: { _id: user._id, username: user.username, email: user.email } })
    } else {
        res.status(401).send({ success: false, message: "Invalid credentials" })
    }
})

export default router

// id test "6b19598adfcd1f10d442a747"