import * as dao from "./dao.js";

export default function ModuleRoutes(app) {
  app.get("/api/modules/:moduleId", async (req, res) => {
    const module = await dao.findModuleById(req.params.moduleId);
    if (!module) {
      res.status(404).json({ message: "Module not found" });
      return;
    }
    res.json(module);
  });

  app.put("/api/modules/:moduleId", async (req, res) => {
    const { moduleId } = req.params;
    await dao.updateModule(moduleId, req.body);
    res.json(await dao.findModuleById(moduleId));
  });

  app.delete("/api/modules/:moduleId", async (req, res) => {
    await dao.deleteModule(req.params.moduleId);
    res.sendStatus(200);
  });
}
