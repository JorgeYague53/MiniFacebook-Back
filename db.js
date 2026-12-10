import {MongoClient} from "mongodb"

export async function connectDb() {
    const client = await MongoClient.connect(URI)
    return client.db("miniFacebook")
}