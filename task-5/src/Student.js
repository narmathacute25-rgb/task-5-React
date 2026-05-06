import React from 'react';

function Student(props) {
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      {props.data.name}
      <span className="badge bg-primary rounded-pill">{props.data.grade}</span>
    </li>
  );
}

export default Student;