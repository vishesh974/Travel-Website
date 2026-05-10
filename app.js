if(process.env.NODE_ENV !== "production") {
  require('dotenv').config();
}




const express = require('express');
const app = express();
const mongoose = require('mongoose');
const path = require('path');
const methodOverride = require('method-override');
const ejsmate = require('ejs-mate');
const ExpressError = require("./utils/ExpressError.js")
const session = require("express-session")
const flash = require("connect-flash")
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");


const userrouter = require("./routes/user.js");
const listingsrouter = require("./routes/listing.js")
const reviwesrouter = require("./routes/reviwes.js")

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended: true})); // Corrected typo from 'ecpress' to 'express'
app.use(methodOverride('_method')); // Middleware to support PUT and DELETE methods
// Set up EJS mate for layout support
app.engine('ejs', ejsmate);

// Connect to MongoDB
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderLust";

main().then(() => {
    console.log("Connected to MongoDB");
}).catch(err => {
    console.error("Error connecting to MongoDB:", err); 
});

async function main() {
    await mongoose.connect(MONGO_URL);
}


const sessionOption = {
    secret:"mysecretstring",
    resave: false,
    saveUninitialized:true,

    cookie:{
      expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
      MaxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true
    },
};

app.use(session(sessionOption));
app.use(flash());


app.use(passport.initialize());
app.use(passport.session());

passport.use(new LocalStrategy(User.authenticate()))

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());


app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currentUser = req.user;
    next();
});

// app.get("/demouser",async(req,res)=>{
//   let fakeuser = new User({
//     email:"vishesh@gmail.com",
//     username:"vishesh"
//   });
//   let registeruser = await User.register(fakeuser,"12345678");
//   res.send(registeruser);
// });

app.use("/listings",listingsrouter);
app.use("/listings/:id/reviews",reviwesrouter);
app.use("/",userrouter);

// for all unwanted request
app.all('/{*any}', (req, res, next) => {
  next(new ExpressError(`Can't find on this server!`, 404));
});


// Error handing mideleware
app.use((err,req,res,next)=>{
  let {message="somthing went wrong",statusCode = 404} = err;

  res.status(statusCode).render("error.ejs",{message});
//   res.status(statusCode).send(message);
})

app.listen(3000, () => {
    console.log("Server is running on port 3000");
}); 


