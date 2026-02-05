import React, { useState } from 'react';
import { Container, Row, Col, Card, Table, Button, Badge } from "react-bootstrap";

function HomeScreen({ onProjectSelect, onCreateClick }) {
  // Sample projects data
  const [projects] = useState([
    {
      id: 1,
      project_name: "Website Redesign",
      project_description: "Complete redesign of the company website",
      status: "In Progress",
      hours_consumed: 45,
      start_date: "2026-01-15",
      end_date: "2026-03-15"
    },
    {
      id: 2,
      project_name: "Mobile App Development",
      project_description: "Build cross-platform mobile application",
      status: "In Progress",
      hours_consumed: 60,
      start_date: "2026-02-01",
      end_date: "2026-05-15"
    },
    {
      id: 3,
      project_name: "Database Optimization",
      project_description: "Optimize database queries and indexing",
      status: "Not Started",
      hours_consumed: 0,
      start_date: "2026-03-01",
      end_date: "2026-03-30"
    }
  ]);

  const [expandedProject, setExpandedProject] = useState(null);

  const getStatusColor = (status) => {
    switch(status) {
      case "Completed": return "success";
      case "In Progress": return "warning";
      case "Not Started": return "secondary";
      default: return "info";
    }
  };

  const toggleExpand = (id) => {
    setExpandedProject(expandedProject === id ? null : id);
  };

  return (
    <Container className="py-5">
      <Row className="mb-4">
        <Col>
          <h2>Projects Dashboard</h2>
          <Button 
            variant="primary" 
            onClick={onCreateClick}
            className="mt-3"
          >
            Create New Project
          </Button>
        </Col>
      </Row>

      <Row>
        <Col>
          <Card className="shadow-sm">
            <Card.Body className="p-0">
              <Table striped hover responsive className="mb-0">
                <thead className="bg-light">
                  <tr>
                    <th style={{ width: '30%' }}>Project Name</th>
                    <th style={{ width: '20%' }}>Status</th>
                    <th style={{ width: '15%' }}>Hours</th>
                    <th style={{ width: '15%' }}>End Date</th>
                    <th style={{ width: '20%' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((project) => (
                    <React.Fragment key={project.id}>
                      <tr>
                        <td><strong>{project.project_name}</strong></td>
                        <td>
                          <Badge bg={getStatusColor(project.status)}>
                            {project.status}
                          </Badge>
                        </td>
                        <td>{project.hours_consumed}h</td>
                        <td>{project.end_date}</td>
                        <td>
                          <Button
                            variant="sm"
                            size="sm"
                            onClick={() => onProjectSelect(project.id)}
                            className="me-2"
                          >
                            View Details
                          </Button>
                          <Button
                            variant="outline-secondary"
                            size="sm"
                            onClick={() => toggleExpand(project.id)}
                          >
                            {expandedProject === project.id ? '▼' : '▶'}
                          </Button>
                        </td>
                      </tr>
                      {expandedProject === project.id && (
                        <tr className="bg-light">
                          <td colSpan="5" className="py-4">
                            <div className="px-3">
                              <p><strong>Description:</strong> {project.project_description}</p>
                              <p><strong>Start Date:</strong> {project.start_date}</p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default HomeScreen;
