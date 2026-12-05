import React, { useEffect, useState } from "react";
import { Container, Row, Col, Spinner, Alert } from "react-bootstrap";
import api from "../api/axios";

const CATEGORIES = ["All", "Wedding", "PreWedding", "Birthday", "Studio", "Other"];

export default function Gallery() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    api
      .get("/gallery")
      .then((res) => setItems(res.data))
      .catch(() => setError("Unable to load the gallery. Please check that the backend server is running."))
      .finally(() => setLoading(false));
  }, []);

  const visible = filter === "All" ? items : items.filter((i) => i.category === filter);

  return (
    <>
      <section className="section-ink py-5">
        <Container className="py-4 text-center">
          <span className="eyebrow">Our Work</span>
          <h2 className="section-title">Gallery</h2>
          <hr className="gold-divider center" />
          <p className="section-lede mx-auto">A look at moments we've captured — weddings, portraits, birthdays and more.</p>
        </Container>
      </section>

      <Container className="py-5">
        <div className="filter-pills text-center mb-4">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className={`pill-btn ${filter === c ? "active-pill" : ""}`}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {loading && <div className="text-center py-5"><Spinner animation="border" style={{ color: "var(--gold)" }} /></div>}
        {error && <Alert variant="danger">{error}</Alert>}
        {!loading && !error && items.length === 0 && (
          <div className="empty-state">
            <p className="mb-0">No gallery images have been added yet.</p>
          </div>
        )}
        {!loading && !error && items.length > 0 && visible.length === 0 && (
          <div className="empty-state"><p className="mb-0">There are no photos in this category.</p></div>
        )}

        <Row className="g-4">
          {visible.map((item) => (
            <Col md={6} lg={4} key={item._id}>
              <div className="frame-card gallery-card">
                <div className="gallery-img-wrap">
                  <img src={item.imageUrl} alt={item.title} />
                </div>
                <div className="gallery-body">
                  <span className="category-pill">{item.category}</span>
                  <h6 className="mt-1 mb-0">{item.title}</h6>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
}
