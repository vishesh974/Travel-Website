const express = require("express");
const router = express.Router();
const wrapAysnc = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const {listingschema} = require("../schema.js");
const {isLoggedIn, isOwner} = require("../middleware.js");
const listcontroller = require("../controllers/listings.js");
const multer  = require('multer')
const upload = multer({ dest: 'uploads/' })

// Normalize multipart form fields like listing[title] into req.body.listing
const normalizeListingBody = (req, res, next) => {
    if (!req.body.listing) {
        const fields = ['title', 'description', 'location', 'country', 'price', 'image'];
        const listing = {};
        for (const f of fields) {
            const key = `listing[${f}]`;
            if (Object.prototype.hasOwnProperty.call(req.body, key)) {
                listing[f] = req.body[key];
            }
        }
        // If any listing fields were found, attach as nested object
        if (Object.keys(listing).length > 0) {
            req.body.listing = listing;
        }
    }
    next();
}


// validation middelware
const validatelisting = (req,res,next)=>{
     let {error} = listingschema.validate(req.body);
    if(error){
        let errmsg = error.details.map((ele) =>ele.message).join(",");
        throw new ExpressError(errmsg,404);
    }else{
        next();
    }
}


router.route("/")
.get(wrapAysnc(listcontroller.index))
// .post(validatelisting, wrapAysnc(listcontroller.create));

.post(isLoggedIn, upload.single('listing[image]'), normalizeListingBody, validatelisting, wrapAysnc(listcontroller.create));


// Route to create a new listing
router.get('/new', isLoggedIn, listcontroller.new );


// Route to show a specific listing
router.route("/:id")
.get(wrapAysnc(listcontroller.show))
.put(isLoggedIn ,isOwner, validatelisting, wrapAysnc(listcontroller.update))
.delete(isLoggedIn ,isOwner, wrapAysnc(listcontroller.delete));


router.get('/:id/edit',isLoggedIn ,isOwner,  wrapAysnc(listcontroller.edit));



module.exports = router;

