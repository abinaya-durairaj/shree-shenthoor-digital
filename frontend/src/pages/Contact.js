import React, { useState } from "react";
import { Container, Form, Button, Alert, Row, Col } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";
import { MailIcon, CameraIcon, AlbumIcon } from "../components/Icons";

export default function Contact() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: user?.name || "",
    phone: "",
    email: user?.email || "",
    service: "Wedding Photography",
    eventDate: "",
    message: "",
  });
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMsg("");

    if (!user) {
      setError("Please log in first to make a booking.");
      setTimeout(() => navigate("/login"), 1200);
      return;
    }

    try {
      await api.post("/bookings", form);
      setMsg("Your booking request has been submitted! We've also sent you a confirmation email, and we'll get in touch with you shortly.");
      setForm({ ...form, message: "", eventDate: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Unable to submit the booking.");
    }
  };

  return (
    <section className="py-5" style={{ background: "var(--paper-dim)" }}>
      <Container className="py-3">
        <Row className="g-0 frame-card always-framed" style={{ overflow: "hidden" }}>
          <Col lg={5} className="section-ink p-5 d-flex flex-column justify-content-center">
            <span className="eyebrow">Let's Get Started</span>
            <h2 style={{ color: "var(--paper)", fontSize: "2rem" }}>Book Your Session</h2>
            <p style={{ color: "rgba(250,246,238,0.72)" }}>
              Share a few details and we'll confirm availability for your date. You'll get an email
              the moment your booking is reviewed.
            </p>
            <div className="d-flex align-items-center gap-3 mt-4">
              <CameraIcon style={{ color: "var(--gold-light)" }} />
              <span style={{ fontSize: "0.92rem", color: "rgba(250,246,238,0.8)" }}>Weddings, portraits & events</span>
            </div>
            <div className="d-flex align-items-center gap-3 mt-2">
              <AlbumIcon style={{ color: "var(--gold-light)" }} />
              <span style={{ fontSize: "0.92rem", color: "rgba(250,246,238,0.8)" }}>Albums edited & printed in-house</span>
            </div>
            <div className="d-flex align-items-center gap-3 mt-2">
              <MailIcon style={{ color: "var(--gold-light)" }} />
              <span style={{ fontSize: "0.92rem", color: "rgba(250,246,238,0.8)" }}>Status updates sent straight to your inbox</span>
            </div>
          </Col>

          <Col lg={7} className="p-5" style={{ background: "#fff" }}>
            {msg && <Alert variant="success">{msg}</Alert>}
            {error && <Alert variant="danger">{error}</Alert>}
            <Form onSubmit={handleSubmit} className="studio-form">
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Name</Form.Label>
                    <Form.Control name="name" value={form.name} onChange={handleChange} required />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Phone</Form.Label>
                    <Form.Control name="phone" value={form.phone} onChange={handleChange} required />
                  </Form.Group>
                </Col>
              </Row>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" name="email" value={form.email} onChange={handleChange} />
                <Form.Text muted>Booking status (accept/reject) email-ku indha address use pannuvom.</Form.Text>
              </Form.Group>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Service</Form.Label>
                    <Form.Select name="service" value={form.service} onChange={handleChange}>
                      <option>Wedding Photography</option>
                      <option>Pre-Wedding Shoot</option>
                      <option>Birthday Event</option>
                      <option>Album Design</option>
                      <option>Video Editing</option>
                      <option>Studio Photoshoot</option>
                      <option>Other</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Event Date</Form.Label>
                    <Form.Control type="date" name="eventDate" value={form.eventDate} onChange={handleChange} required />
                  </Form.Group>
                </Col>
              </Row>
              <Form.Group className="mb-4">
                <Form.Label>Message</Form.Label>
                <Form.Control as="textarea" rows={3} name="message" value={form.message} onChange={handleChange} placeholder="Venue, guest count, anything we should know..." />
              </Form.Group>
              <Button type="submit" className="btn-gold w-100">
                Submit Booking
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
