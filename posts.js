import { Router } from "express"
import { ObjectId } from "mongodb"

const router = Router()



router.post("/new", async (req, res) => {
    let db = req.app.locals.db
    let newPost = {
        ownerId: req.body.ownerId,
        postDate: req.body.postDate,
        content: {
            imgUrl: req.body.content.imgUrl,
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

    let response = await db.collection("posts").deleteOne({_id: new ObjectId(req.body._id)})

    res.send(response)
})

export default router