import { Router } from "express";
import * as controller from "./controller.js";
const router = Router();
// USERS
router.post("/users", controller.addUser); // Add teacher/student/admin
router.delete("/users/:id", controller.deleteStudent); // Delete student
router.get("/users", controller.getAllUsers); // List all users
// COURSES
router.post("/courses", controller.addCourse); // Add course & assign teacher
router.get("/courses", controller.getAllCourses); // List all courses
// ENROLLMENT & GRADES
router.post("/courses/:courseId/enroll/:studentId", controller.enrollStudent);
router.delete("/courses/:courseId/leave/:studentId", controller.leaveCourse);
router.put("/courses/:courseId/grade/:studentId", controller.assignGrade);
// QUERIES
router.get("/courses/:courseId/students", controller.getStudentsInCourse);
router.get("/students/:studentId/courses", controller.getCoursesForStudent);
export default router;
//# sourceMappingURL=routes.js.map