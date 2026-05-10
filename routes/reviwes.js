const express = require('express');
const router = express.Router({mergeParams: true});
const wrapAysnc = require("../utils/wrapAsync.js");
const Listing = require('../models/listing.js');
const ExpressError = require("../utils/ExpressError.js");
const {reviewSchema} = require("../schema.js");
const Review = require('../models/reviwes.js');




const reviewvlidation = (req,res,next)=>{
     let {error} = reviewSchema.validate(req.body);
    if(error){
        let errmsg = error.details.map((ele) =>ele.message).join(",");
        throw new ExpressError(errmsg,404);
    }else{
        next();
    }
}






// this route is works for reviews

router.post("/",reviewvlidation,wrapAysnc(async(req,res)=>{
   let listing = await Listing.findById(req.params.id);
   let newReview = new Review(req.body.review);

   listing.reviews.push(newReview);

   await newReview.save();
   await listing.save();

   res.redirect(`/listings/${listing._id}`)
}));

// delet comments
router.delete("/:reviewId",wrapAysnc(async(req,res)=>{
   let {id, reviewId } = req.params;

   await Listing.findByIdAndUpdate(id,{$pull:{reviews: reviewId}});

   await Review.findByIdAndDelete(reviewId);
   res.redirect(`/listings/${id}`)
}));



module.exports = router;