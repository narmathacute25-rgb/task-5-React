      import React from "react";
import Student from "./components/Student"; // Intha line kandippa venum

function StudentList() {
  return (
    <div>
      <h2>Student List</h2>
      <Student name="Narmatha" dept="CT" />
      <Student name="Rahul" dept="IT" />
      <Student name="Priya" dept="BCA" />
    </div>
  );
}

export default StudentList;