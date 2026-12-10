import { Router } from "express"
import { ObjectId } from "mongodb"
import bcrypt from "bcrypt"

const router = Router()

router.get("/receive-message", async (req, res) => {
    let db = req.app.locals.db

    let response = await db.collection("chat").find(
        {
            $or: [
                { sender: req.body.sender, receiver: req.body.receiver },
                { sender: req.body.receiver, receiver: req.body.sender }
            ]

        }).toArray()

    res.send(response)
})


router.post("/send-message", async (req, res) => {
    let db = req.app.locals.db

    let newMessage = {
        "sender": req.body.sender,
        "receiver": req.body.receiver,
        "message": req.body.message,
        "date": req.body.date
    }

    let response = await db.collection("chat").insertOne(newMessage)

    res.send(response)

})

export default router