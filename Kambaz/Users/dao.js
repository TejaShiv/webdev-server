import model from "./model.js";
import { v4 as uuidv4 } from "uuid";

export const createUser = (user) =>
  model.create({ ...user, _id: user._id ?? uuidv4() });

export const findAllUsers = () => model.find();
export const findUserById = (userId) => model.findById(userId);
export const findUserByUsername = (username) => model.findOne({ username });
export const findUserByCredentials = (username, password) =>
  model.findOne({ username, password });

export const findUsersByRole = (role) => model.find({ role });

// Matches part of a first or last name, ignoring case.
export const findUsersByPartialName = (name) => {
  const expression = new RegExp(name, "i");
  return model.find({
    $or: [{ firstName: expression }, { lastName: expression }],
  });
};

export const updateUser = (userId, user) =>
  model.updateOne({ _id: userId }, { $set: user });

export const deleteUser = (userId) => model.deleteOne({ _id: userId });
