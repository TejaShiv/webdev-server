import model from "./model.js";
import { v4 as uuidv4 } from "uuid";

export const enrollUserInCourse = async (user, course) => {
  const existing = await model.findOne({ user, course });
  if (existing) return existing;
  return model.create({ _id: uuidv4(), user, course });
};

export const unenrollUserFromCourse = (user, course) =>
  model.deleteOne({ user, course });

export const findCoursesForUser = async (userId) => {
  const enrollments = await model.find({ user: userId }).populate("course");
  return enrollments.map((e) => e.course).filter(Boolean);
};

export const findUsersForCourse = async (courseId) => {
  const enrollments = await model.find({ course: courseId }).populate("user");
  return enrollments.map((e) => e.user).filter(Boolean);
};

export const findAllEnrollments = () => model.find();
