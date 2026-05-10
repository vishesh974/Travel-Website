const Listing = require('./models/listing.js');

module.exports.isLoggedIn = (req, res, next)=>  {   
        if(!req.isAuthenticated()){
            req.session.redirectUrl = req.originalUrl;
        req.flash("error", "you are not login ")
       return res.redirect("/login");
    }
    next()
}

module.exports.saveRedirectUrl = (req, res, next) =>{
    if( req.session.redirectUrl ){
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
}



// module.exports.isOwner = async(req, res, next)=>{
//         let { id } = req.params;
//     let listning = await Listing.findById(id);
//     if(!listning.owner.equals(currentUser._id)){
//         res.flash("error", "you don't have to permision to edit")
//        return res.redirect(`/listings/${id}`);
//     }
// }

module.exports.isOwner = async (req, res, next) => {
    let { id } = req.params;
    let listning = await Listing.findById(id);
    if (!listning.owner.equals(req.user._id)) {
        req.flash("error", "You don't have permission to edit");
        return res.redirect(`/listings/${id}`);
    }
    next();
};