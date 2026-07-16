import express from "express";
import {
  getEmployee,
  getEmployees,
  getRandomEmployee,
} from "../db/employees.js";

const router = express.Router();

router.get("/", (req, res) => {
  const employees = getEmployees();
  res.send(employees);
});

router.get("/random", (req, res) => {
  const employee = getRandomEmployee();
  res.send(employee);
});

router.post("/", (req, res) => {
  const { name } = req.body || {};

  if (!name) {
    return res.status(400).send("Name is required.");
  }

  const employees = getEmployees();

  const newEmployee = {
    id: employees.length + 1,
    name: name,
  };

  employees.push(newEmployee);

  res.status(201).send(newEmployee);
});

router.get("/:id", (req, res) => {
  const { id } = req.params;

  const employee = getEmployee(+id);

  if (!employee) {
    return res.status(404).send(`Employee #${id} not found.`);
  }

  res.send(employee);
});

export default router;