import React from "react";
import { Container, Row, Col, Nav } from "react-bootstrap";
import { Link, Routes, Route, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import MyBookings from "./MyBookings";
import BookingPayment from "./BookingPayment";
import AdminBookings from "./AdminBookings";
import AdminGallery from "./AdminGallery";
import AdminUsers from "./AdminUsers";
import AdminFeedback from "./AdminFeedback";
import AdminPayments from "./AdminPayments";

export default function Dashboard() {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) return null;

  return (
    <Container className="py-5">
      <span className="eyebrow on-paper">{user.role === "admin" ? "Studio Control Panel" : "Your Account"}</span>
      <h2 className="section-title mb-4">
        Welcome, {user.name.split(" ")[0]} <small className="text-muted" style={{ fontSize: "1rem" }}>({user.role})</small>
      </h2>
      <Row>
        <Col md={3} className="mb-4">
          <div className="dash-sidebar">
            <Nav variant="pills" className="flex-column">
              {user.role === "user" && (
                <>
                  <Nav.Link as={Link} to="/dashboard" active={location.pathname === "/dashboard"}>
                    My Bookings
                  </Nav.Link>
                  <Nav.Link as={Link} to="/dashboard/payments" active={location.pathname.includes("payments")}>
                    Payments
                  </Nav.Link>
                </>
              )}
              {user.role === "admin" && (
                <>
                  <Nav.Link as={Link} to="/dashboard" active={location.pathname === "/dashboard"}>
                    All Bookings
                  </Nav.Link>
                  <Nav.Link as={Link} to="/dashboard/payments" active={location.pathname.includes("payments")}>
                    Payments
                  </Nav.Link>
                  <Nav.Link as={Link} to="/dashboard/gallery" active={location.pathname.includes("gallery")}>
                    Manage Gallery
                  </Nav.Link>
                  <Nav.Link as={Link} to="/dashboard/users" active={location.pathname.includes("users")}>
                    Manage Users
                  </Nav.Link>
                  <Nav.Link as={Link} to="/dashboard/feedback" active={location.pathname.includes("feedback")}>
                    Feedback Inbox
                  </Nav.Link>
                </>
              )}
            </Nav>
          </div>
        </Col>
        <Col md={9}>
          <div className="dash-panel">
            <Routes>
              <Route
                index
                element={user.role === "admin" ? <AdminBookings /> : <MyBookings />}
              />
              <Route
                path="payments"
                element={user.role === "admin" ? <AdminPayments /> : <BookingPayment />}
              />
              {user.role === "admin" && (
                <>
                  <Route path="gallery" element={<AdminGallery />} />
                  <Route path="users" element={<AdminUsers />} />
                  <Route path="feedback" element={<AdminFeedback />} />
                </>
              )}
            </Routes>
          </div>
        </Col>
      </Row>
    </Container>
  );
}
