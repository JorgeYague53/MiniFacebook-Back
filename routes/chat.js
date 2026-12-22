import { Router } from "express"
import { ObjectId } from "mongodb"
import bcrypt from "bcrypt"

const router = Router()

router.post("/messages", async (req, res) => {
    let db = req.app.locals.db

    let response = await db.collection("messages").find(
        {
            $or: [
                { sender: req.body.user1Id, receiver: req.body.user2Id },
                { sender: req.body.user2Id, receiver: req.body.user1Id }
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

    let response = await db.collection("messages").insertOne(newMessage)

    res.send(response)

})

export default router