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

router.post("/users", async (req, res) => {
    let db = req.app.locals.db
    
    let chats = await db.collection("chats").find({ $or: [{ user1Id: new ObjectId(req.body.userId) }, { user2Id: new ObjectId(req.body.userId) }] }).toArray()
    console.log(chats);

    let contactsIds = chats.map(chat => {
        return chat.user1Id == req.body.userId ? {_id: chat.user2Id} : {_id: chat.user1Id}
    })
    console.log(contactsIds);
    
    //la collection habra que cambiarla a users
    let response = await db.collection("followers").find({ $or: contactsIds}).toArray()

    res.send(response)
})



export default router
