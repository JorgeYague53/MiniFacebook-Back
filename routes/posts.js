import { Router } from "express"
import { ObjectId } from "mongodb"

const router = Router()

router.get("/latest", async (req, res) => {
    let db = req.app.locals.db

    let response = await db.collection("posts").find().sort({postDate: -1}).limit(20).toArray()
    
    res.send(response)
})

router.post("/create", async (req, res) => {    
    let db = req.app.locals.db
    let newPost = {
        ownerId: req.body.ownerId,
        postDate: req.body.postDate,
        content: {
            text: req.body.content.text,
        }
    }    

    let response = await db.collection("posts").insertOne(newPost)

    res.send(response)
})

router.put("/edit", async (req, res) => {
    let db = req.app.locals.db

    let response = await db.collection("posts").updateOne({ _id: new ObjectId(req.body._id) },
        {
            $set: {
                postDate: req.body.postDate,
                content: {
                    imgUrl: req.body.content.imgUrl,
                    text: req.body.content.text
                },
                status: "Edited"
            }
        })

    res.send(response)
})

router.delete("/delete", async (req, res) => {
    let db = req.app.locals.db

    let response = await db.collection("posts").deleteOne({ _id: new ObjectId(req.body._id) })

    res.send(response)
})

router.get("/", async (req, res) => {
    let db = req.app.locals.db
    let userId = req.query.userId    

    let response = await db.collection("posts").find({ownerId: userId}).sort({postDate: -1}).toArray()
    
    res.send(response)
}) 

export default router