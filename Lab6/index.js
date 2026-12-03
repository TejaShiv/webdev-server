import mongoose from "mongoose";
import TodoRoutes from "./TodoRoutes.js";

export default function Lab6(app) {
  // The checker reads this to decide whether Mongo is really connected.
  app.get("/lab6/status", (req, res) => {
    res.json({
      mongo: mongoose.connection.readyState === 1,
      readyState: mongoose.connection.readyState,
      database: mongoose.connection.name ?? null,
      connectionString: process.env.DATABASE_CONNECTION_STRING
        ? "configured"
        : "not set",
    });
  });

  TodoRoutes(app);
}
