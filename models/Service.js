import mongoose from "mongoose";

const ServiceSchema = new mongoose.Schema(
   {
      heading: {
         type: String,
         required: true,
         trim: true
      },
      shortDesc: {
         type: String,
         required: true,
         maxlength: 200
      },
      longDesc: {
         type: String,
         required: true
      },
      slug: {
         type: String,
         required: true,
         unique: true,
         lowercase: true,
         index: true
      },
      picture: {
         type: String,
         default: ""
      },
      features: {
         type: Array,
         default: []
      }
   },
   { timestamps: true }
);

const Service =
   mongoose.models.Service || mongoose.model("Service", ServiceSchema);
export default Service;
