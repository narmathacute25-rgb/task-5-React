 import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Navbar } from 'react-bootstrap';
import StudentTable from './components/StudentTable';

function App() {
  return (
    <div>
      <Navbar bg="dark" variant="dark" className="mb-4">
        <Container>
          <Navbar.Brand href="#">Student Dashboard</Navbar.Brand>
        </Container>
      </Navbar>
      <Container>
        <h3>Student List</h3>
        <StudentTable />
      </Container>
    </div>
  );
}

export default App;