import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    _id: String,
    title: { type: String, required: true },
    description: String,
    points: Number,
    due: String,
    available: String,
    course: { type: String, ref: "CourseModel" },
  },
  { collection: "assignments" }
);

export default schema;
