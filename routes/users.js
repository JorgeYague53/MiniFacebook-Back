import { Router } from "express"
import { ObjectId } from "mongodb"

const router = Router()

router.post("/follow", async (req, res) => {
    let db = req.app.locals.db
    let newFollower = {
                user1Id: req.body.user1Id,              
                user2Id:  req.body.user2Id,
                followStatus: req.body.followStatus
            }

    let response = await db.collection("followers").insertOne(newFollower)

    res.send(response)
})

router.delete("/unfollow", async (req, res) => {
    let db = req.app.locals.db

    let response = await db.collection("followers").deleteOne({ _id: new ObjectId(req.body._id) })

    res.send(response)
})

router.post("/followers", async (req, res) => {
    let db = req.app.locals.db

    let response = await db.collection("followers").find({followedUsername: req.body.followedUsername}).toArray()

    res.send(response)
})

router.post("/followings", async (req, res) => {
    let db = req.app.locals.db

    let response = await db.collection("followers").find({followerUsername: req.body.followerUsername}).toArray()

    res.send(response)
})

router.get("/search", async (req, res) => {
    let db = req.app.locals.db
    let response = await db.collection("users").find({$or: [{ username: { $regex: req.query.username, $options: "i" } }, { name: { $regex: req.query.username, $options: "i" } }]}).toArray()
    res.send(response)
})

router.get("/search-id/:id", async (req, res) => {
    let db = req.app.locals.db
    let response = await db.collection("users").findOne({_id: new ObjectId(req.params.id)})
    
    res.send(response)
})


export default router