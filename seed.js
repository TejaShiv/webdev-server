import "dotenv/config";
import mongoose from "mongoose";
import { readFileSync } from "fs";
import CourseModel from "./Kambaz/Courses/model.js";
import ModuleModel from "./Kambaz/Modules/model.js";
import UserModel from "./Kambaz/Users/model.js";
import EnrollmentModel from "./Kambaz/Enrollments/model.js";
import AssignmentModel from "./Kambaz/Assignments/model.js";

const load = (name) =>
  JSON.parse(readFileSync(`./Kambaz/Database/${name}.json`, "utf-8"));

await mongoose.connect(
  process.env.DATABASE_CONNECTION_STRING ||
    "mongodb://127.0.0.1:27017/kambaz"
);

const pairs = [
  [CourseModel, "courses"],
  [ModuleModel, "modules"],
  [UserModel, "users"],
  [EnrollmentModel, "enrollments"],
  [AssignmentModel, "assignments"],
];

for (const [model, name] of pairs) {
  await model.deleteMany({});
  const docs = load(name);
  await model.insertMany(docs);
  console.log(`${name}: ${docs.length}`);
}

await mongoose.disconnect();
