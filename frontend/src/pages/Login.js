import React, { useState } from "react";
import { Form, Button, Alert } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { CameraIcon } from "../components/Icons";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login(form.email, form.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login fail aagiduchu");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-side col-lg-6 d-none d-lg-flex">
        <span className="hero-ring r1" />
        <span className="hero-ring r3" />
        <span className="eyebrow"><CameraIcon width={16} height={16} style={{ marginRight: 6, verticalAlign: "-3px" }} />Welcome Back</span>
        <h3>Step back into your gallery</h3>
        <p>Track your bookings, see status updates the moment we confirm them, and manage your story with us.</p>
      </div>
      <div className="auth-form-side col-lg-6">
        <div className="auth-card">
          <h3 className="mb-1" style={{ fontSize: "1.7rem" }}>Login</h3>
          <p className="text-muted mb-4">Enter your details to continue.</p>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit} className="studio-form">
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-4">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </Form.Group>
            <Button type="submit" className="btn-gold w-100" disabled={submitting}>
              {submitting ? "Logging in..." : "Login"}
            </Button>
          </Form>
          <p className="text-center mt-4 mb-0" style={{ fontSize: "0.92rem" }}>
            Don't have an account?<Link to="/register">Register here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
