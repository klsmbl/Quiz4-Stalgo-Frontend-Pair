import React from 'react';
import { Container, Row, Col, Card, Badge } from "react-bootstrap";

function DetailScreen() {
  // Sample project data
  const project = {
    project_name: "Website Redesign",
    project_description: "Complete redesign of the company website with modern UI/UX",
    status: "In Progress",
    hours_consumed: 45,
    start_date: "2026-01-15",
    end_date: "2026-03-15"
  };

  // Sample tasks data
  const tasks = [
    {
      task_name: "Design Mockups",
      task_description: "Create wireframes and high-fidelity mockups",
      status: "Completed",
      hours_consumed: 20,
      user_assigned: "John Doe",
      start_date: "2026-01-15",
      end_date: "2026-01-25"
    },
    {
      task_name: "Frontend Development",
      task_description: "Implement responsive React components",
      status: "In Progress",
      hours_consumed: 25,
      user_assigned: "Jane Smith",
      start_date: "2026-01-26",
      end_date: "2026-02-20"
    },
    {
      task_name: "API Integration",
      task_description: "Connect frontend to backend API",
      status: "Not Started",
      hours_consumed: 0,
      user_assigned: "Mike Johnson",
      start_date: "2026-02-21",
      end_date: "2026-03-15"
    }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case "Completed": return "success";
      case "In Progress": return "warning";
      case "Not Started": return "secondary";
      default: return "info";
    }
  };

  return (
    <Container className="py-5">
      {/* Project Information */}
      <Row className="mb-5">
        <Col>
          <Card className="shadow-sm">
            <Card.Header className="bg-primary text-white">
              <h2 className="mb-0">{project.project_name}</h2>
            </Card.Header>
            <Card.Body>
              <Row className="mb-3">
                <Col md={6}>
                  <p><strong>Description:</strong> {project.project_description}</p>
                </Col>
                <Col md={6}>
                  <p><strong>Status:</strong> <Badge bg={getStatusColor(project.status)}>{project.status}</Badge></p>
                </Col>
              </Row>
              <Row>
                <Col md={4}>
                  <p><strong>Hours Consumed:</strong> {project.hours_consumed}h</p>
                </Col>
                <Col md={4}>
                  <p><strong>Start Date:</strong> {project.start_date}</p>
                </Col>
                <Col md={4}>
                  <p><strong>End Date:</strong> {project.end_date}</p>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Tasks Section */}
      <Row>
        <Col>
          <h3 className="mb-4">Project Tasks</h3>
          {tasks.map((task, index) => (
            <Card key={index} className="mb-3 shadow-sm">
              <Card.Body>
                <Row className="mb-3">
                  <Col md={8}>
                    <h5>{task.task_name}</h5>
                    <p className="text-muted mb-2">{task.task_description}</p>
                  </Col>
                  <Col md={4} className="text-end">
                    <Badge bg={getStatusColor(task.status)} className="mb-2">
                      {task.status}
                    </Badge>
                  </Col>
                </Row>
                <Row>
                  <Col md={3}>
                    <small><strong>Hours:</strong> {task.hours_consumed}h</small>
                  </Col>
                  <Col md={3}>
                    <small><strong>Assigned to:</strong> {task.user_assigned}</small>
                  </Col>
                  <Col md={3}>
                    <small><strong>Start:</strong> {task.start_date}</small>
                  </Col>
                  <Col md={3}>
                    <small><strong>End:</strong> {task.end_date}</small>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          ))}
        </Col>
      </Row>
    </Container>
  );
}

export default DetailScreen;
