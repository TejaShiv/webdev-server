import model from "./model.js";
import { v4 as uuidv4 } from "uuid";

export const findAssignmentsForCourse = (courseId) =>
  model.find({ course: courseId });

export const findAssignmentById = (assignmentId) => model.findById(assignmentId);

export const createAssignment = (assignment) =>
  model.create({ ...assignment, _id: assignment._id ?? uuidv4() });

export const updateAssignment = (assignmentId, assignmentUpdates) =>
  model.updateOne({ _id: assignmentId }, { $set: assignmentUpdates });

export const deleteAssignment = (assignmentId) =>
  model.deleteOne({ _id: assignmentId });
