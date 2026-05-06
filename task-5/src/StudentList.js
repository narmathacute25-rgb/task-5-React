import React from 'react';
import Student from './Student';

function StudentList() {
  const students = [
    { id: 1, name: 'Arun', grade: 'A' },
    { id: 2, name: 'Priya', grade: 'B' }
  ];

  return (
    <div className="container mt-5">
      <h2>Student List</h2>
      <ul className="list-group">
        {students.map((s) => (
          <Student key={s.id} data={s} />
        ))}
      </ul>
    </div>
  );
}

export default StudentList;