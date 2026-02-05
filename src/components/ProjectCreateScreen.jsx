import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from "react-bootstrap";

function ProjectCreateScreen() {
  // State for form fields
  const [formData, setFormData] = useState({
    project_name: '',
    project_description: '',
    user_assigned: '',
    start_date: '',
    end_date: ''
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sample managers data - In a real application, this would come from an API
  const managers = [
    { id: 1, name: 'John Doe', role: 'manager' },
    { id: 2, name: 'Jane Smith', role: 'manager' },
    { id: 3, name: 'Mike Johnson', role: 'manager' },
    { id: 4, name: 'Sarah Williams', role: 'manager' }
  ];

  // Check if user is admin - In a real application, this would check actual user role
  const isAdmin = true; // This should be derived from user context/state

  // Handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prevErrors => ({
        ...prevErrors,
        [name]: ''
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.project_name.trim()) {
      newErrors.project_name = 'Project name is required';
    }

    if (!formData.user_assigned) {
      newErrors.user_assigned = 'User assignment is required';
    }

    if (formData.start_date && formData.end_date) {
      if (new Date(formData.start_date) > new Date(formData.end_date)) {
        newErrors.end_date = 'End date must be after start date';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMessage('');

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call - Replace with actual API endpoint
      console.log('Submitting project:', formData);
      
      // In a real application, you would make an API call here
      // const response = await fetch('/api/projects', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData)
      // });

      // Simulate successful submission
      setTimeout(() => {
        setSuccessMessage('Project created successfully!');
        // Reset form
        setFormData({
          project_name: '',
          project_description: '',
          user_assigned: '',
          start_date: '',
          end_date: ''
        });
        setIsSubmitting(false);
      }, 500);
    } catch (error) {
      console.error('Error creating project:', error);
      setErrors({ submit: 'An error occurred while creating the project' });
      setIsSubmitting(false);
    }
  };

  // Admin only check
  if (!isAdmin) {
    return (
      <Container className="py-5">
        <Row>
          <Col lg={8} className="mx-auto">
            <Alert variant="danger">
              <h4>Access Denied</h4>
              <p>Only administrators can create projects.</p>
            </Alert>
          </Col>
        </Row>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <Row>
        <Col lg={8} className="mx-auto">
          <Card className="shadow-sm">
            <Card.Header className="bg-primary text-white">
              <h2 className="mb-0">Create New Project</h2>
            </Card.Header>
            <Card.Body>
              {successMessage && (
                <Alert variant="success" dismissible onClose={() => setSuccessMessage('')}>
                  {successMessage}
                </Alert>
              )}

              {errors.submit && (
                <Alert variant="danger" dismissible onClose={() => setErrors({ ...errors, submit: '' })}>
                  {errors.submit}
                </Alert>
              )}

              <Form onSubmit={handleSubmit}>
                {/* Project Name */}
                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold">
                    Project Name <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    type="text"
                    name="project_name"
                    placeholder="Enter project name"
                    value={formData.project_name}
                    onChange={handleInputChange}
                    isInvalid={!!errors.project_name}
                    className="form-control-lg"
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.project_name}
                  </Form.Control.Feedback>
                </Form.Group>

                {/* Project Description */}
                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold">
                    Project Description <span className="text-muted">(Optional)</span>
                  </Form.Label>
                  <Form.Control
                    as="textarea"
                    name="project_description"
                    placeholder="Enter project description"
                    rows={4}
                    value={formData.project_description}
                    onChange={handleInputChange}
                    className="form-control-lg"
                  />
                </Form.Group>

                {/* User Assigned (Manager only) */}
                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold">
                    Assign Manager <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Select
                    name="user_assigned"
                    value={formData.user_assigned}
                    onChange={handleInputChange}
                    isInvalid={!!errors.user_assigned}
                    className="form-control-lg"
                  >
                    <option value="">-- Select a manager --</option>
                    {managers.map(manager => (
                      <option key={manager.id} value={manager.id}>
                        {manager.name}
                      </option>
                    ))}
                  </Form.Select>
                  <Form.Control.Feedback type="invalid">
                    {errors.user_assigned}
                  </Form.Control.Feedback>
                  <small className="text-muted d-block mt-2">
                    Only users with manager role are available
                  </small>
                </Form.Group>

                {/* Start Date */}
                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold">Start Date</Form.Label>
                  <Form.Control
                    type="date"
                    name="start_date"
                    value={formData.start_date}
                    onChange={handleInputChange}
                    className="form-control-lg"
                  />
                </Form.Group>

                {/* End Date */}
                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold">End Date</Form.Label>
                  <Form.Control
                    type="date"
                    name="end_date"
                    value={formData.end_date}
                    onChange={handleInputChange}
                    isInvalid={!!errors.end_date}
                    className="form-control-lg"
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.end_date}
                  </Form.Control.Feedback>
                </Form.Group>

                {/* Action Buttons */}
                <div className="d-flex gap-2 mt-5">
                  <Button
                    variant="primary"
                    size="lg"
                    type="submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Creating...' : 'Create Project'}
                  </Button>
                  <Button
                    variant="secondary"
                    size="lg"
                    type="reset"
                    onClick={() => {
                      setFormData({
                        project_name: '',
                        project_description: '',
                        user_assigned: '',
                        start_date: '',
                        end_date: ''
                      });
                      setErrors({});
                    }}
                  >
                    Reset
                  </Button>
                </div>

                <small className="text-muted d-block mt-3">
                  <span className="text-danger">*</span> indicates required fields
                </small>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default ProjectCreateScreen;
