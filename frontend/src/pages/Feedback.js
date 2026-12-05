import React, { useEffect, useState } from "react";
import { Container, Row, Col, Form, Button, Alert, Badge } from "react-bootstrap";
import api from "../api/axios";
import { MailIcon } from "../components/Icons";

export default function Feedback() {
  const [form, setForm] = useState({ subject: "", message: "" });
  const [mine, setMine] = useState([]);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const load = () => api.get("/feedback/my").then((res) => setMine(res.data)).catch(() => {});

  useEffect(() => { load(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMsg("");
    setSubmitting(true);
    try {
      await api.post("/feedback", form);
      setMsg("Your feedback has been submitted successfully! Only the studio administrator can view your feedback. Thank you!");
      setForm({ subject: "", message: "" });
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to submit the feedback.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-5" style={{ background: "var(--paper-dim)", minHeight: "70vh" }}>
      <Container className="py-3">
        <Row className="g-0 frame-card always-framed" style={{ overflow: "hidden" }}>
          <Col lg={5} className="section-ink p-5 d-flex flex-column justify-content-center">
            <span className="eyebrow">Private &amp; Confidential</span>
            <h2 style={{ color: "var(--paper)", fontSize: "2rem" }}>Send Feedback</h2>
            <p style={{ color: "rgba(250,246,238,0.72)" }}>
              This goes straight to the studio owner — not posted publicly like reviews. Tell us
              what worked, what didn't, or any idea you have.
            </p>
            <div className="d-flex align-items-center gap-3 mt-4">
              <MailIcon style={{ color: "var(--gold-light)" }} />
              <span style={{ fontSize: "0.92rem", color: "rgba(250,246,238,0.8)" }}>Only admin can read this</span>
            </div>
          </Col>
          <Col lg={7} className="p-5" style={{ background: "#fff" }}>
            {msg && <Alert variant="success">{msg}</Alert>}
            {error && <Alert variant="danger">{error}</Alert>}
            <Form onSubmit={handleSubmit} className="studio-form">
              <Form.Group className="mb-3">
                <Form.Label>Subject</Form.Label>
                <Form.Control
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-4">
                <Form.Label>Message</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  maxLength={1000}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                />
              </Form.Group>
              <Button type="submit" className="btn-gold w-100" disabled={submitting}>
                {submitting ? "Sending..." : "Send Feedback"}
              </Button>
            </Form>

            {mine.length > 0 && (
              <div className="mt-5">
                <h6 className="text-muted text-uppercase" style={{ fontSize: "0.78rem", letterSpacing: "0.08em" }}>
                  Your Previous Feedback
                </h6>
                {mine.map((f) => (
                  <div key={f._id} className="d-flex justify-content-between align-items-start border-bottom py-2">
                    <div>
                      <div style={{ fontWeight: 600 }}>{f.subject}</div>
                      <div className="text-muted" style={{ fontSize: "0.85rem" }}>{new Date(f.createdAt).toLocaleDateString()}</div>
                    </div>
                    <Badge bg={f.status === "Read" ? "success" : "secondary"}>{f.status}</Badge>
                  </div>
                ))}
              </div>
            )}
          </Col>
        </Row>
      </Container>
    </section>
  );
}
