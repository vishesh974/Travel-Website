const express = require("express")
const router = express.Router();


// this all are post route
// index route
router.get("/",(req,res)=>{
    res.send("hello vishesh get for posts")
})
// show route
router.get("/:id",(req,res)=>{
    res.send("hello vishesh show all posts")
})
// post route
router.post("/",(req,res)=>{
    res.send("hello vishesh posts for route ")
})
// delete route
router.delete("/:id",(req,res)=>{
    res.send("hello vishesh delete post ")
})

module.exports = router;