import { type Request, type Response } from "express";
export declare const addUser: (req: Request, res: Response) => Promise<void>;
export declare const deleteStudent: (req: Request, res: Response) => Promise<void>;
export declare const getAllUsers: (_: Request, res: Response) => Promise<void>;
export declare const addCourse: (req: Request, res: Response) => Promise<void>;
export declare const getAllCourses: (_: Request, res: Response) => Promise<void>;
export declare const enrollStudent: (req: Request, res: Response) => Promise<void>;
export declare const leaveCourse: (req: Request, res: Response) => Promise<void>;
export declare const assignGrade: (req: Request, res: Response) => Promise<void>;
export declare const getStudentsInCourse: (req: Request, res: Response) => Promise<void>;
export declare const getCoursesForStudent: (req: Request, res: Response) => Promise<void>;
//# sourceMappingURL=controller.d.ts.map