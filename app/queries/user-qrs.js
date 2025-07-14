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

export async function getSpecificUser(uid) {
   await dbConnect();
   try {
      const user = await User.findById(uid).lean();
      return user;
   } catch (error) {
      console.error("Error fetching specific user:", error);
      return null;
   }
}
