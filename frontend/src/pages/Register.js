import React, { useState } from "react";
import { Form, Button, Alert } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { RingsIcon } from "../components/Icons";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await register(form.name, form.email, form.password, form.phone);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-side col-lg-6 d-none d-lg-flex">
        <span className="hero-ring r2" />
        <span className="hero-ring r3" />
        <span className="eyebrow"><RingsIcon width={16} height={16} style={{ marginRight: 6, verticalAlign: "-3px" }} />Join Us</span>
        <h3>Create your free account</h3>
        <p>Book sessions, track status updates by email, and leave a review once we've worked together — all from one place.</p>
      </div>
      <div className="auth-form-side col-lg-6">
        <div className="auth-card">
          <h3 className="mb-1" style={{ fontSize: "1.7rem" }}>Create Account</h3>
          <p className="text-muted mb-4">Takes less than a minute.</p>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit} className="studio-form">
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </Form.Group>
            <Form.Group className="mb-4">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={6} />
            </Form.Group>
            <Button type="submit" className="btn-gold w-100" disabled={submitting}>
              {submitting ? "Creating..." : "Register"}
            </Button>
          </Form>
          <p className="text-center mt-4 mb-0" style={{ fontSize: "0.92rem" }}>
            Already have an account? <Link to="/login">Login here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
