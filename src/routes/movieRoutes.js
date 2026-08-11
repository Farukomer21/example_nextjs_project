import express from "express";

const router = express.Router()

router.get("/", (req, res) => {
    res.json({ content: "movie router'ı" })
})

export default router;