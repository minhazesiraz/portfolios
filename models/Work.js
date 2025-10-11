import mongoose, { Schema } from "mongoose";

const WorkSchema = new Schema(
   {
      heading: {
         type: String,
         required: true,
         trim: true
      },
      desc: {
         type: String,
         required: true,
         trim: true
      },
      categories: {
         type: String,
         enum: [
            "Website",
            "Android Apps",
            "UI KIT",
            "Analytics",
            "e-Commerce",
            "Branding"
         ], // example categories
         required: true
      },
      type: {
         type: String,
         trim: true
      },
      images: {
         type: String,
         required: true
      },
      visit_site: {
         type: String,
         default: "#"
      },
      source_code: {
         type: String,
         default: "#"
      }
   },
   { timestamps: true } // adds createdAt & updatedAt
);

export default mongoose.models.Work || mongoose.model("Work", WorkSchema);
