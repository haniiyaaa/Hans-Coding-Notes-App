import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false // do not return password field by default
    },
  },
  {
    timestamps: true // adds createdAt & updatedAt
  }
);

export default mongoose.model("User", userSchema);
