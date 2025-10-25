import express from "express";
import employees, { addEmployee } from "../db/employees.js"; 
const router = express.Router();




router.route("/").get((req, res) => {
  res.send(employees);
});

// Note: this middleware has to come first! Otherwise, Express will treat
// "random" as the argument to the `id` parameter of /employees/:id.
router.route("/random").get((req, res) => {
  const randomIndex = Math.floor(Math.random() * employees.length);
  res.send(employees[randomIndex]);
});

router.route("/:id").get((req, res, next) => {
    console.log(typeof req.params.id);
  const { id } = req.params;

  // req.params are always strings, so we need to convert `id` into a number
  // before we can use it to find the employee
  const employee = employees.find((e) => e.id === +id);

  if (!employee) {
    const error = new Error("Employee not found!");
    error.status = 404
    return next(error);
  }

  res.json(employee);
});

router.post("/", (req, res,) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: "Employee name is required!!" });
  }
  const newEmployee = addEmployee(name);
  res.status(201).json({
    message: "New Employee Added!",
    data: newEmployee,
  });
});

export default router;