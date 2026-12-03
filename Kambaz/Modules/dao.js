import model from "./model.js";
import { v4 as uuidv4 } from "uuid";

export const findModulesForCourse = (courseId) => model.find({ course: courseId });
export const findModuleById = (moduleId) => model.findById(moduleId);

export const createModule = (module) =>
  model.create({ ...module, _id: module._id ?? uuidv4() });

export const updateModule = (moduleId, moduleUpdates) =>
  model.updateOne({ _id: moduleId }, { $set: moduleUpdates });

export const deleteModule = (moduleId) => model.deleteOne({ _id: moduleId });
