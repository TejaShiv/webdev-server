import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    _id: String,
    name: { type: String, required: true },
    number: String,
    startDate: String,
    endDate: String,
    department: String,
    credits: Number,
    term: String,
    description: String,
    image: String,
  },
  { collection: "courses" }
);

export default schema;
