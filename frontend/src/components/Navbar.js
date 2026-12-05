import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Navbar, Nav, Container, Badge } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";
import { CameraIcon } from "./Icons";

export default function AppNavbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const isActive = (path) => (location.pathname === path ? "active-link" : "");

  return (
    <Navbar className="studio-navbar" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand as={Link} to="/">
          <span className="brand-mark"><CameraIcon width={17} height={17} /></span>
          Shree Shenthoor Digital
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-nav" />
        <Navbar.Collapse id="main-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/" className={isActive("/")}>Home</Nav.Link>
            <Nav.Link as={Link} to="/services" className={isActive("/services")}>Services</Nav.Link>
            <Nav.Link as={Link} to="/gallery" className={isActive("/gallery")}>Gallery</Nav.Link>
            <Nav.Link as={Link} to="/reviews" className={isActive("/reviews")}>Reviews</Nav.Link>
            <Nav.Link as={Link} to="/contact" className={isActive("/contact")}>Book Now</Nav.Link>
            {user && (
              <Nav.Link as={Link} to="/feedback" className={isActive("/feedback")}>Feedback</Nav.Link>
            )}
          </Nav>
          <Nav className="align-items-lg-center">
            {user ? (
              <>
                <Nav.Link as={Link} to="/dashboard" className={location.pathname.startsWith("/dashboard") ? "active-link" : ""}>
                  Dashboard{" "}
                  <Badge bg={user.role === "admin" ? "warning" : "info"} className="badge-role" text={user.role === "admin" ? "dark" : undefined}>
                    {user.role}
                  </Badge>
                </Nav.Link>
                <span className="text-light me-3 d-none d-lg-inline" style={{ opacity: 0.75, fontSize: "0.9rem" }}>
                  Hi, {user.name.split(" ")[0]}
                </span>
                <button className="btn-outline-gold btn btn-sm" onClick={handleLogout}>
                  Logout
                </button>
              </>
            ) : (
              <>
                <Nav.Link as={Link} to="/login" className={isActive("/login")}>Login</Nav.Link>
                <Link to="/register" className="btn btn-gold btn-sm ms-lg-2 mt-2 mt-lg-0">Register</Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
