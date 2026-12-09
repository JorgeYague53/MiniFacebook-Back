import { Router } from "express"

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

router.post("/edit", (req, res) => {
    let response = db.collection("posts").updateOne({}, {$set: {}})
    res.send(response)
})

router.delete("/delete", (req, res) => {
    res.send("Post editado")
})


export default router