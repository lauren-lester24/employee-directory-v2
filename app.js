import express from "express";
const app = express();
import employeeRoutes from "./routes/employeeRoutes.js";







function logger(req, res, next) {
    console.log(`${req.method}: ${req.url}`);
      next();
}

app.use(express.json());
app.use(logger);


app.use("/employees", employeeRoutes);

app.get("/", (req, res) => {
  res.send("Hello employees!");
});

app.use((error, req, res, next) => {
console.error("Error caused by middleware:", error.message);
res.status(error.status || 500).json({
error: error.message || "Internal Server Error",

});
  


});


export default app;