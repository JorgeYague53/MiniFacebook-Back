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

router.post("/unfollow", async (req, res) => {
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
            { _id: alreadyExist._id },
            { $set: { followStatus: newFollowStatus } })
    }

    res.send(response)
})

router.get("/followers", async (req, res) => {
    let db = req.app.locals.db
    let selectedUserId = req.query.id
    let response = []

    let followersList = await db.collection("followers")
        .find({
            $or: [
                { user1Id: selectedUserId, followStatus: { $ne: selectedUserId } },
                { user2Id: selectedUserId, followStatus: { $ne: selectedUserId } }
            ]
        }).toArray()


    for (const follower of followersList) {
        let followerUserInfo

        if (follower.user1Id == selectedUserId) {
            followerUserInfo = await db.collection("users").findOne({ _id: new ObjectId(follower.user2Id) })

        }

        if (follower.user2Id == selectedUserId) {
            followerUserInfo = await db.collection("users").findOne({ _id: new ObjectId(follower.user1Id) })
        }

        response.push(followerUserInfo)

    }

    res.send(response)
})

router.get("/followings", async (req, res) => {
    let db = req.app.locals.db
    let selectedUserId = req.query.id
    let response = []
    if (!selectedUserId) {
        return res.status(400).send({ error: "Falta el id" })
    }

    let followingsList = await db.collection("followers")
        .find({ followStatus: new RegExp(selectedUserId) })
        .toArray()

    for (const following of followingsList) {
        let followingUserInfo

        if (following.user1Id == selectedUserId) {
            followingUserInfo = await db.collection("users").findOne({ _id: new ObjectId(following.user2Id) })

        }

        if (following.user2Id == selectedUserId) {
            followingUserInfo = await db.collection("users").findOne({ _id: new ObjectId(following.user1Id) })
        }

        response.push(followingUserInfo)

    }

    res.send(response)
})

router.get("/mutuals", async (req, res) => {
    let db = req.app.locals.db
    let selectedUserId = req.query.id
    let mutual =[]
    let response = []
    if (!selectedUserId) {
        return res.status(400).send({ error: "Falta el id" })
    }

    let followingsList = await db.collection("followers")
        .find({ followStatus: new RegExp(selectedUserId) })
        .toArray()
    followingsList.forEach(following => {
        if (following.followStatus != selectedUserId) {
            mutual.push(following)
        }
    })

    for (const following of mutual) {
        let followingUserInfo

        if (following.user1Id == selectedUserId) {
            followingUserInfo = await db.collection("users").findOne({ _id: new ObjectId(following.user2Id) })

        }

        if (following.user2Id == selectedUserId) {
            followingUserInfo = await db.collection("users").findOne({ _id: new ObjectId(following.user1Id) })
        }

        response.push(followingUserInfo)

    }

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