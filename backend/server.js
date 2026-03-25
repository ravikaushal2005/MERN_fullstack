import express from "express";
const app = express();

app.get("/", (req, res) => {
  res.send("server started");
});

// get a list of 5 students
app.get("/students", (req, res) => {
  const students = [
    { id: 1, name: "Ravi" ,passion: "coding" },
    { id: 2, name: "aman",passion: "coding"},
    { id: 3, name: "anand" ,passion: "coding"},
    { id: 4, name: "rajesh",passion: "coding" },
    { id: 5, name: "pawan",passion: "coding" },
  ];
  res.json(students);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});