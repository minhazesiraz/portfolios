import mongoose from "mongoose";

const testimonialSchema = new mongoose.Schema(
   {
      name: { type: String, required: true },
      designation: { type: String },
      company: { type: String },
      message: { type: String, required: true },
      avatar: { type: String },
      rating: { type: Number, min: 1, max: 5 }
   },
   { timestamps: true }
);

const Testimonial =
   mongoose.models.Testimonial ||
   mongoose.model("Testimonial", testimonialSchema);
export default Testimonial;
