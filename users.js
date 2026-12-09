import { Router } from "express"

const router = Router()



router.post("/new", async (req, res) => {
    let db = req.app.locals.db
    let newUser = {
        user: req.body.user,
        email: req.body.email,
        password: req.body.password,
        profilePhotoURL: "",
    }

    let response = await db.collection("usuarios").insertOne(newUser)

    res.send(response)
})

export default router