import mongoose from "mongoose";

const chatSessionSchema = new mongoose.Schema({
   sessionId: { type: String, required: true, unique: true },
   messages: [
      {
         sender: { type: String, enum: ["user", "admin"] },
         text: { type: String, required: true },
         timestamp: { type: Date, default: Date.now }
      }
   ]
});

export default mongoose.models.ChatSession ||
   mongoose.model("ChatSession", chatSessionSchema);
