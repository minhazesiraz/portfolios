import dbConnect from "@/config/db"; // Assumed to establish database connection
import User from "@/models/User"; // Assumed to be your Mongoose User model

export async function getUsers() {
   await dbConnect(); // Connects to your MongoDB database

   const [users, total] = await Promise.all([
      User.find().sort({ createdAt: -1 }).lean(), // Fetches all users, sorts them, and converts to plain JavaScript objects
      User.countDocuments() // Counts the total number of documents (users) in the collection
   ]);

   return { users, total }; // Returns an object containing the array of users and the total count
}

export async function getSpecificUser(_id) {
   await dbConnect();
   try {
      const user = await User.findById(_id).lean();
      return user;
   } catch (error) {
      console.error("Error fetching specific user:", error);
      return null;
   }
}

// import mongoose from "mongoose";

// export async function getSpecificUser(id) {
//    await dbConnect();

//    if (!mongoose.Types.ObjectId.isValid(id)) return null;

//    try {
//       const user = await User.findById(id).lean();
//       if (!user) return null;

//       return convertsAMongoDoc(user); // Converts _id and dates to strings
//    } catch (error) {
//       console.error("Error fetching user:", error);
//       return null;
//    }
// }
