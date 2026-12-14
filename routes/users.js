import { Router } from "express"
import { ObjectId } from "mongodb"


const router = Router()

router.post("/follow", async (req, res) => {
     let db = req.app.locals.db
    let newFollower = {
                followedId: req.body.followedId,
                followedName:  req.body.followedName,
                followedUsername:  req.body.followedUsername, 
                followerId:  req.body.followerId,
                followerName:  req.body.followerName,
                followerUsername:  req.body.followerUsername,
                followerImgUrl:  req.body.followerImgUrl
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
    console.log(response);
    
    res.send(response)
})


export default router