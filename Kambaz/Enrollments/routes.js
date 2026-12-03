import * as dao from "./dao.js";

export default function EnrollmentRoutes(app) {
  app.get("/api/courses/:courseId/users", async (req, res) => {
    res.json(await dao.findUsersForCourse(req.params.courseId));
  });

  app.post("/api/courses/:courseId/users/:userId", async (req, res) => {
    const { courseId, userId } = req.params;
    res.json(await dao.enrollUserInCourse(userId, courseId));
  });

  app.delete("/api/courses/:courseId/users/:userId", async (req, res) => {
    const { courseId, userId } = req.params;
    await dao.unenrollUserFromCourse(userId, courseId);
    res.sendStatus(200);
  });

  app.get("/api/enrollments", async (req, res) => {
    res.json(await dao.findAllEnrollments());
  });
}
