import { Router } from "express"
import { ObjectId } from "mongodb"

const router = Router()

router.post("/follow", async (req, res) => {
    let db = req.app.locals.db
    let response

    let newFollower = {
        user1Id: req.body.user1Id,
        user2Id: req.body.user2Id,
        followStatus: ""
    }

    let alreadyExist = await db.collection("followers").findOne({
        $or: [
            { user1Id: req.body.user1Id, user2Id: req.body.user2Id }, { user2Id: req.body.user1Id, user1Id: req.body.user2Id }
        ]
    })

    if (!alreadyExist) {
        newFollower.followStatus = req.body.user1Id
        response = await db.collection("followers").insertOne(newFollower)
    }

    if (alreadyExist) {
        newFollower.followStatus = newFollower.user1Id + newFollower.user2Id

        response = await db.collection("followers").updateOne({ user1Id: alreadyExist.user1Id, user2Id: alreadyExist.user2Id }, { $set: { followStatus: newFollower.followStatus } })
    }

    res.send(response)
})

router.delete("/unfollow", async (req, res) => {
    let db = req.app.locals.db
    let response

    let alreadyExist = await db.collection("followers").findOne({
        $or: [
            { user1Id: req.body.user1Id, user2Id: req.body.user2Id }, 
            { user2Id: req.body.user1Id, user1Id: req.body.user2Id }
        ]
    })

    if (alreadyExist) {
        let newFollowStatus = alreadyExist.followStatus.replace(req.body.user1Id, "")
        response = await db.collection("followers").updateOne(
            { _id: alreadyExist._id}, 
            { $set: { followStatus: newFollowStatus} })
    }

    res.send(response)
})

router.get("/followers", async (req, res) => {
    let db = req.app.locals.db
    let selectedUserId = req.query.id
    console.log(selectedUserId);


    let response = await db.collection("followers")
        .find({
            $or: [
                { user1Id: selectedUserId, followStatus: { $ne: selectedUserId } },
                { user2Id: selectedUserId, followStatus: { $ne: selectedUserId } }
            ]
        }).toArray()

    // Los seguidores del user1 son:
    // user2 + followStatus: "user2FollowsUser1" || user2 + followStatus: "both"

    // Los seguidores del user2 son:
    // user1 + followStatus: "user1FollowsUser2" || user1 + followStatus: "both"

    res.send(response)
})

router.post("/followings", async (req, res) => {
    let db = req.app.locals.db

    let response = await db.collection("followers").find({ followerUsername: req.body.followerUsername }).toArray()

    res.send(response)
})

router.get("/search", async (req, res) => {
    let db = req.app.locals.db
    let response = await db.collection("users").find({ $or: [{ username: { $regex: req.query.username, $options: "i" } }, { name: { $regex: req.query.username, $options: "i" } }] }).toArray()
    res.send(response)
})

router.get("/search-id/:id", async (req, res) => {
    let db = req.app.locals.db
    let response = await db.collection("users").findOne({ _id: new ObjectId(req.params.id) })

    res.send(response)
})


export default router