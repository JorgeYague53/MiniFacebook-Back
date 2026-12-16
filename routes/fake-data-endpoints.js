import { Router } from "express"
import { followers, users, posts } from "../fake-data.js"
import bcrypt from "bcrypt"

const router = Router()

let username = "hugomoreno"

router.post("/create", async (req, res) => {
    let db = req.app.locals.db

    await createUsers(db)
    await createPosts(db)
    await createFollowers(db)
    await createChats(db)

    res.send("Datos creados")
})

async function createUsers(db) {
     users.forEach(u => {
        u.password =  bcrypt.hashSync(u.password, 10)
    })
    await db.collection("users").deleteMany({})

    return await db.collection("users").insertMany(users)
}

async function createPosts(db) {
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

    return await db.collection("posts").insertMany(postsWithOwnerId);
}

async function createFollowers(db) {
    await db.collection("followers").deleteMany({})
    let user = await db.collection("users").findOne({username: username});
    followers.forEach(follower => {
        follower.followedId = user._id
    })
    
    return await db.collection("followers").insertMany(followers)
}

async function createChats(db) {
    await db.collection("chats").deleteMany({})

    let user = await db.collection("users").findOne({username: username});

    let followers = await db.collection("followers").find({followedUsername: username}).toArray();

    let chats = followers.map(follower => {
        return {user1Id: user._id, user2Id: follower._id}
    })
    
    return await db.collection("chats").insertMany(chats)
}

export default router