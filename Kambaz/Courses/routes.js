import * as dao from "./dao.js";
import * as modulesDao from "../Modules/dao.js";

export default function CourseRoutes(app) {
  app.get("/api/courses", async (req, res) => {
    res.json(await dao.findAllCourses());
  });

  app.get("/api/courses/:courseId", async (req, res) => {
    const course = await dao.findCourseById(req.params.courseId);
    if (!course) {
      res.status(404).json({ message: "Course not found" });
      return;
    }
    res.json(course);
  });

  app.post("/api/courses", async (req, res) => {
    res.json(await dao.createCourse(req.body));
  });

  app.put("/api/courses/:courseId", async (req, res) => {
    const { courseId } = req.params;
    await dao.updateCourse(courseId, req.body);
    res.json(await dao.findCourseById(courseId));
  });

  app.delete("/api/courses/:courseId", async (req, res) => {
    await dao.deleteCourse(req.params.courseId);
    res.sendStatus(200);
  });

  app.get("/api/courses/:courseId/modules", async (req, res) => {
    res.json(await modulesDao.findModulesForCourse(req.params.courseId));
  });

  app.post("/api/courses/:courseId/modules", async (req, res) => {
    const { courseId } = req.params;
    res.json(await modulesDao.createModule({ ...req.body, course: courseId }));
  });
}
