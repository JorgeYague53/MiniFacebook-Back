import { Router } from "express"

const router = Router()

router.post("/edit", (req,res)=>{
    res.send("Post editado")
})

export default router