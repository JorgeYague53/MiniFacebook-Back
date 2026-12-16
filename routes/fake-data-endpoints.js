import { Router } from "express"
import { followers, users, posts } from "../fake-data.js"
import bcrypt from "bcrypt"

const router = Router()

router.post("/users", async (req, res) => {
    let db = req.app.locals.db
    users.forEach(u => {
        u.password =  bcrypt.hashSync(u.password, 10)
    })
    await db.collection("users").deleteMany({})
    let response = await db.collection("users").insertMany(users)
    res.send(response)
})

router.post("/posts", async (req, res) => {
    let db = req.app.locals.db

    let postsWithOwnerId = [];
    await db.collection("posts").deleteMany({})

    for (let post of posts) {
        let user = await db.collection("users").findOne({
            username: post.ownerUsername
        });

        if (!user) {
            return res.status(404).json({
                message: `No se ha encontrado el usuario ${post.ownerUsername}`
            });
        }

        postsWithOwnerId.push({
            ownerId: user._id,
            postDate: post.postDate,
            content: post.content
        });
    }

    let result = await db.collection("posts").insertMany(postsWithOwnerId);

    res.send(result)
});

router.post("/followers", async (req, res) => {
    let db = req.app.locals.db
    await db.collection("followers").deleteMany({})
    let user = await db.collection("users").findOne({username: "hugomoreno"});
    followers.forEach(follower => {
        follower.followedId = user._id
    })
    
    let response = await db.collection("followers").insertMany(followers)

    res.send(response)
})



export default router