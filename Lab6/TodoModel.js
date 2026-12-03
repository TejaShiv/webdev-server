import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: String,
    due: String,
    completed: { type: Boolean, default: false },
  },
  { collection: "todos" }
);

export default mongoose.model("TodoModel", schema);
