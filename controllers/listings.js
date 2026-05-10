const Listing = require('../models/listing');

 

module.exports.index = async (req, res) => {
 let allListings = await Listing.find({});
 res.render('listings/index.ejs', {data: allListings });
}


module.exports.new = (req, res) => {
    res.render('listings/new');
}

module.exports.show = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id).populate("reviews").populate("owner");
    if (!listing) {
        req.flash("error", "Listing does not exist");
        return res.redirect("/listings");
    }
    res.render('listings/show.ejs', { listing }); // <-- must be { listing }
}



module.exports.create = (async (req, res) => {
    let newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    await newListing.save();
    req.flash("success","new listing is create")
    res.redirect('/listings');
})

module.exports.edit = (async (req, res) => {
    let { id } = req.params;    
    let listing = await Listing.findById(id);
    res.render('listings/edit.ejs', {listing});
})

module.exports.update = async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndUpdate(id, {...req.body.listing}, {new: true});
    req.flash("success","upadte listing ")
    res.redirect(`/listings/${id}`);
}

module.exports.delete = async (req, res) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log("Listing deleted successfully!", deletedListing);
    req.flash("success","listing is delete")
    res.redirect('/listings');
}