import mongoose from "mongoose";

const childSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    age: Number,
    gender: String,
    classLevel: String,
    parentPhone: String,
    address: String
  },
  { timestamps: true }
);

const Child = mongoose.model("Child", childSchema);

export default Child;
