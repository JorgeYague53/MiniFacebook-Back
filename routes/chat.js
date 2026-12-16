import { Router } from "express"
import { ObjectId } from "mongodb"
import bcrypt from "bcrypt"

const router = Router()

router.post("/receive-message", async (req, res) => {
    let db = req.app.locals.db

    let response = await db.collection("messages").find(
        {
            $or: [
                { sender: req.body.user1, receiver: req.body.user2 },
                { sender: req.body.user2, receiver: req.body.user1 }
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

router.post("/chats", async (req, res) => {
    let db = req.app.locals.db

    let response = await db.collection("chats").find({ $or: [{ user1Id: new ObjectId(req.body.user) }, { user2Id: new ObjectId(req.body.user) }] }).toArray()

    res.send(response)
})

export default router
