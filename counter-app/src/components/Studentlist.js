import React from "react";
import Student from "./Student";

function StudentList() {
  return (
    <div>
      <h2>Student List</h2>

      <Student name="Narmatha" dept="CSE" />
      <Student name="Rahul" dept="IT" />
      <Student name="Priya" dept="ECE" />
    </div>
  );
}

export default StudentList;