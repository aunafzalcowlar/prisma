import { PrismaClient } from "./generated/prisma/index.js";
import {} from "express";
const prisma = new PrismaClient();
// USERS
export const addUser = async (req, res) => {
    try {
        const { email, name, password, role } = req.body;
        const user = await prisma.user.create({
            data: { email, name, password, role }
        });
        res.json(user);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
};
export const deleteStudent = async (req, res) => {
    try {
        await prisma.user.delete({ where: { id: Number(req.params.id) } });
        res.json({ message: "Student deleted" });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
};
export const getAllUsers = async (_, res) => {
    try {
        const users = await prisma.user.findMany();
        res.json(users);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
};
// COURSES
export const addCourse = async (req, res) => {
    try {
        const { name, description, teacherId } = req.body;
        const course = await prisma.course.create({
            data: { name, description, teacherId }
        });
        res.json(course);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
};
export const getAllCourses = async (_, res) => {
    try {
        const courses = await prisma.course.findMany({ include: { teacher: true } });
        res.json(courses);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
};
// ENROLLMENT & GRADES
export const enrollStudent = async (req, res) => {
    try {
        const { courseId, studentId } = req.params;
        const enrollment = await prisma.enrollment.create({
            data: { courseId: Number(courseId), studentId: Number(studentId) }
        });
        res.json(enrollment);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
};
export const leaveCourse = async (req, res) => {
    try {
        const { courseId, studentId } = req.params;
        await prisma.enrollment.delete({
            where: {
                studentId_courseId: {
                    studentId: Number(studentId),
                    courseId: Number(courseId)
                }
            }
        });
        res.json({ message: "Student removed from course" });
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
};
export const assignGrade = async (req, res) => {
    try {
        const { courseId, studentId } = req.params;
        const { grade } = req.body;
        const updated = await prisma.enrollment.update({
            where: {
                studentId_courseId: {
                    studentId: Number(studentId),
                    courseId: Number(courseId)
                }
            },
            data: { grade }
        });
        res.json(updated);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
};
// QUERIES
export const getStudentsInCourse = async (req, res) => {
    try {
        const students = await prisma.enrollment.findMany({
            where: { courseId: Number(req.params.courseId) },
            include: { student: true }
        });
        res.json(students);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
};
export const getCoursesForStudent = async (req, res) => {
    try {
        const courses = await prisma.enrollment.findMany({
            where: { studentId: Number(req.params.studentId) },
            include: { course: true }
        });
        res.json(courses);
    }
    catch (err) {
        res.status(500).json({ error: err.message });
    }
};
//# sourceMappingURL=controller.js.map