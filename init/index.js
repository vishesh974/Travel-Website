// const mongoose = require('mongoose');
// const Data = require('./data.js'); // Assuming data.js exports the initial data
// const Listing = require('../models/listing.js');

// // Connect to MongoDB
// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderLust";

// main().then(res => {
//     console.log("Connected to MongoDB",res);
// }).catch(err => {
//     console.log("Error connecting to MongoDB:", err); 
// });

// async function main() {
//     await mongoose.connect(MONGO_URL);
// }

// // Function to seed the database with initial data

// const initDB = async () => {
//     try {
//         await Listing.deleteMany({});
//         Data.data = Data.data.map((obj)=>({...obj, owner: "688e50b64b47de4620b159d7"}))
//         await Listing.insertMany(Data.data);
//         console.log("Database initialized with sample data");
//     } catch (err) {
//         console.error("Error initializing database:", err);
//     }
// };




// initDB();