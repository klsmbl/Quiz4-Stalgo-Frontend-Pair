import React from "react";

import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Container } from "react-bootstrap";

function Header({ onHomeClick }) {
  return (
    <header>
      <Navbar expand="lg" bg="primary" variant="dark" collapseOnSelect>
        <Container fluid>
          <Navbar.Brand 
            href="#" 
            onClick={(e) => {
              e.preventDefault();
              onHomeClick && onHomeClick();
            }}
            style={{ cursor: 'pointer' }}
          >
            Project Management
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="navbarScroll" />
          <Navbar.Collapse id="navbarScroll">
            <Nav
              className="me-auto my-2 my-lg-0"
              style={{ maxHeight: "100px" }}
              navbarScroll
            >
              <Nav.Link 
                href="#" 
                onClick={(e) => {
                  e.preventDefault();
                  onHomeClick && onHomeClick();
                }}
              >
                Home
              </Nav.Link>
            </Nav>
            <Form className="d-flex">
              <Form.Control
                type="search"
                placeholder="Search"
                className="me-2"
                aria-label="Search"
              />
              <Button variant="outline-success">Search</Button>
            </Form>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
}

export default Header;
