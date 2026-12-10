import { Router } from "express"
import { ObjectId } from "mongodb"
import bcrypt from "bcrypt"


const router = Router()



router.post("/new", async (req, res) => {
    let db = req.app.locals.db
    let newUser = {
        user: req.body.user,
        email: req.body.email,
        password: bcrypt.hashSync(req.body.password, 10),   //hashear la contraseña
        profilePhotoURL: req.body.profilePhotoURL
       }

    let response = await db.collection("usuarios").insertOne(newUser)

    res.send(response)
})
router.delete("/delete", async (req, res) => {
    let db = req.app.locals.db

    let response = await db.collection("usuarios").deleteOne({ _id: new ObjectId(req.body._id)})

    res.send(response)
})


export default router

// id test "6b19598adfcd1f10d442a747"