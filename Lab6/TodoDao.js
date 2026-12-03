import model from "./TodoModel.js";

export const findAllTodos = () => model.find();
export const findTodoById = (todoId) => model.findById(todoId);
export const findCompletedTodos = (completed) => model.find({ completed });
export const createTodo = (todo) => model.create(todo);
export const updateTodo = (todoId, todo) =>
  model.updateOne({ _id: todoId }, { $set: todo });
export const deleteTodo = (todoId) => model.deleteOne({ _id: todoId });
