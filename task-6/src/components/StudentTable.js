import React from 'react';
import { Table } from 'react-bootstrap';

const StudentTable = () => {
  return (
    <Table striped bordered hover responsive className="mt-3">
      <thead className="table-dark">
        <tr>
          <th>ID</th>
          <th>Student Name</th>
          <th>Email</th>
          <th>Course</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td>
          <td>Santhiya</td>
          <td>santhiya@example.com</td>
          <td>React JS</td>
        </tr>
        <tr>
          <td>2</td>
          <td>Rahul</td>
          <td>rahul@example.com</td>
          <td>Bootstrap</td>
        </tr>
        <tr>
          <td>3</td>
          <td>Priya</td>
          <td>priya@example.com</td>
          <td>Web Design</td>
        </tr>
      </tbody>
    </Table>
  );
};

export default StudentTable;