import * as dao from "./TodoDao.js";

export default function TodoRoutes(app) {
  app.get("/lab6/todos", async (req, res) => {
    const { completed } = req.query;
    if (completed !== undefined) {
      res.json(await dao.findCompletedTodos(completed === "true"));
      return;
    }
    res.json(await dao.findAllTodos());
  });

  app.get("/lab6/todos/:todoId", async (req, res) => {
    const todo = await dao.findTodoById(req.params.todoId);
    if (!todo) {
      res.status(404).json({ message: "Todo not found" });
      return;
    }
    res.json(todo);
  });

  app.post("/lab6/todos", async (req, res) => {
    res.json(await dao.createTodo(req.body));
  });

  app.put("/lab6/todos/:todoId", async (req, res) => {
    const { todoId } = req.params;
    await dao.updateTodo(todoId, req.body);
    res.json(await dao.findTodoById(todoId));
  });

  app.delete("/lab6/todos/:todoId", async (req, res) => {
    await dao.deleteTodo(req.params.todoId);
    res.sendStatus(200);
  });
}
