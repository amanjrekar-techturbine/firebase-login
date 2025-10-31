import express from "express";
let router = express.Router();

router.get("/", async (req, res) => {
    try {
        res.status(200).json({message : "User is authorized", });
    } catch (error) {
        console.error(error);
        res.status(401).json({message : "Unauthorized user"});
    }
})

export default router