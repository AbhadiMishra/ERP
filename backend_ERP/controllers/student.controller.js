import { asyncHandler } from "../utils/asyncHandler.js";
import * as service from "../services/student.service.js";

export const createStudent = asyncHandler(async (req, res) => {
  res.status(201).json(await service.createStudentService(req.body));
});

export const getStudent = asyncHandler(async (req, res) => {
  res.json(await service.getStudentService(req.params.id));
});

export const getAllStudents = asyncHandler(async (req, res) => {
  res.json(await service.getAllStudentsService());
});

export const updateStudent = asyncHandler(async (req, res) => {
  res.json(await service.updateStudentService(req.params.id, req.body));
});

export const deleteStudent = asyncHandler(async (req, res) => {
  await service.deleteStudentService(req.params.id);
  res.json({ message: "Deleted" });
});