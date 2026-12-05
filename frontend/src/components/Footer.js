import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import api from "../api/axios";
import { CameraIcon } from "./Icons";
import { StarRow } from "./Stars";

export default function Footer() {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    api.get("/reviews").then((res) => setSummary(res.data.summary)).catch(() => {});
  }, []);

  return (
    <footer className="studio-footer">
      <Container>
        <Row className="g-4">
          <Col lg={4}>
            <div className="footer-brand d-flex align-items-center gap-2 mb-3">
              <span className="brand-mark"><CameraIcon width={16} height={16} /></span>
              Shree Shenthoor Digital
            </div>
            <p style={{ fontSize: "0.92rem", maxWidth: 320 }}>
              Wedding, pre-wedding, birthday &amp; event photography — captured with care, edited with craft.
            </p>
            {summary && summary.count > 0 && (
              <div className="d-flex align-items-center gap-2 mt-3">
                <StarRow rating={summary.average} />
                <span style={{ fontSize: "0.85rem" }}>{summary.average} · {summary.count} reviews</span>
              </div>
            )}
          </Col>
          <Col lg={2} md={4} xs={6}>
            <h6>Explore</h6>
            <Link to="/services">Services</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/reviews">Reviews</Link>
            <Link to="/contact">Book Now</Link>
          </Col>
          <Col lg={2} md={4} xs={6}>
            <h6>Studio</h6>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
            <Link to="/feedback">Feedback</Link>
          </Col>
          <Col lg={4} md={4}>
            <h6>Contact</h6>
            <p style={{ fontSize: "0.92rem", marginBottom: 6 }}>📍 Sivakasi, Tamil Nadu</p>
            <p style={{ fontSize: "0.92rem", marginBottom: 6 }}>📞 +91 97862 00638 || +91 93628 03045</p>
            <p style={{ fontSize: "0.92rem", marginBottom: 0 }}>✉️ shreeshenthoordigitals@gmail.com</p>
          </Col>
        </Row>
        <div className="footer-bottom text-center">
          © {new Date().getFullYear()} Shree Shenthoor Digital Studio. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
