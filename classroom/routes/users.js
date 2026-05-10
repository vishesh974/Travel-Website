const express = require("express")
const router = express.Router();


// this all are users route
// index route
router.get("/",(req,res)=>{
    res.send("hello vishesh get for user")
})
// show route
router.get("/:id",(req,res)=>{
    res.send("hello vishesh show specific route")
})
// post route
router.post("/",(req,res)=>{
    res.send("hello vishesh post for route")
})
// delete route
router.delete("/:id",(req,res)=>{
    res.send("hello vishesh delete route ")
})


module.exports = router;