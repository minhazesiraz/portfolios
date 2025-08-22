import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
   {
      titles: {
         type: String,
         required: true,
         trim: true,
         minlength: [
            5,
            "Your title’s too short—make it at least 5 characters."
         ],
         maxlength: [120, "Titles over 120 characters are not allowed."]
      },
      descriptions: {
         type: String,
         required: true,
         minlength: [
            100,
            "Let’s make it longer! Your content needs 100+ characters."
         ]
      },
      content: String,
      author: {
         type: mongoose.Schema.Types.ObjectId,
         ref: "User",
         required: true
      },
      tags: [String],
      published: {
         type: Boolean,
         default: false
      },
      thumbnail: {
         type: String,
         required: [true, "Submission incomplete: Thumbnail image is missing."],
         validate: {
            validator: function (v) {
               return /^(https?:\/\/).+\.(jpg|jpeg|png|gif|webp)$/i.test(v);
            },
            message: (props) => `${props.value} is not a valid image URL`
         }
      },
      slug: {
         type: String,
         required: true,
         unique: true
      }
   },
   { timestamps: true }
);

const Blog = mongoose.models.Blog || mongoose.model("Blog", blogSchema);
export default Blog;

// import mongoose from "mongoose";

// const BlogSchema = new mongoose.Schema(
//    {
//       titles: String,
//       slug: { type: String, unique: true },
//       descriptions: String,
//       content: String,
//       tags: [String],
//       published: { type: Boolean, default: false },
//       thumbnail: String,
//       author: {
//          type: mongoose.Schema.Types.ObjectId,
//          ref: "User" // 🔥 must match the model name
//       }
//    },
//    { timestamps: true }
// );

// export default mongoose.models.Blog || mongoose.model("Blog", BlogSchema);
