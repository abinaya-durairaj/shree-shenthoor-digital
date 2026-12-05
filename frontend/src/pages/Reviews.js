import React, { useEffect, useState } from "react";
import { Container, Row, Col, Form, Button, Alert, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";
import { StarRow, StarPicker } from "../components/Stars";

export default function Reviews() {
  const { user } = useAuth();
  const [data, setData] = useState({ reviews: [], summary: { average: 0, count: 0, breakdown: {} } });
  const [loading, setLoading] = useState(true);
  const [myReview, setMyReview] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const load = () => {
    setLoading(true);
    api.get("/reviews").then((res) => setData(res.data)).finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
    if (user) {
      api.get("/reviews/my").then((res) => {
        if (res.data) {
          setMyReview(res.data);
          setRating(res.data.rating);
          setComment(res.data.comment);
        }
      }).catch(() => {});
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMsg("");
    setSubmitting(true);
    try {
      await api.post("/reviews", { rating, comment });
      setMsg(myReview ? "Your review has been updated. Thank you!" : "Your review has been posted. Thank you!")
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to submit the review.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleAdminDelete = async (id) => {
    if (!window.confirm("Do you want to remove this review?")) return;
    await api.delete(`/reviews/${id}`);
    load();
  };

  const { summary, reviews } = data;
  const total = summary.count || 0;

  return (
    <>
      <section className="section-ink py-5">
        <Container className="py-4 text-center">
          <span className="eyebrow">Customer Reviews</span>
          <h2 className="section-title">What families say about us</h2>
          <hr className="gold-divider center" />
        </Container>
      </section>

      <Container className="py-5">
        {loading ? (
          <div className="text-center py-5"><Spinner animation="border" style={{ color: "var(--gold)" }} /></div>
        ) : (
          <Row className="g-5 mb-5">
            <Col md={5}>
              <div className="rating-hero mb-3">
                <span className="rating-num">{total ? summary.average : "—"}</span>
                <div>
                  <StarRow rating={summary.average} size={20} />
                  <div className="text-muted" style={{ fontSize: "0.88rem" }}>{total} review{total !== 1 ? "s" : ""}</div>
                </div>
              </div>
              {[5, 4, 3, 2, 1].map((star) => (
                <div className="rating-bar-row" key={star}>
                  <span>{star}★</span>
                  <div className="rating-bar-track">
                    <div
                      className="rating-bar-fill"
                      style={{ width: total ? `${((summary.breakdown[star] || 0) / total) * 100}%` : "0%" }}
                    />
                  </div>
                  <span>{summary.breakdown[star] || 0}</span>
                </div>
              ))}
            </Col>

            <Col md={7}>
              <div className="dash-panel">
                <h5 className="mb-3">{myReview ? "Update Your Review" : "Write a Review"}</h5>
                {!user ? (
                  <Alert variant="light" className="border">
  Please <Link to="/login">log in</Link> first to write a review.
</Alert>
                ) : (
                  <Form onSubmit={handleSubmit} className="studio-form">
                    {msg && <Alert variant="success" className="py-2">{msg}</Alert>}
                    {error && <Alert variant="danger" className="py-2">{error}</Alert>}
                    <Form.Group className="mb-3">
                      <Form.Label>Your Rating</Form.Label>
                      <div><StarPicker value={rating} onChange={setRating} /></div>
                    </Form.Group>
                    <Form.Group className="mb-3">
                      <Form.Label>Your Review</Form.Label>
                      <Form.Control
                        as="textarea"
                        rows={3}
                        value={comment}
                        maxLength={600}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Share how your shoot went..."
                        required
                      />
                    </Form.Group>
                    <Button type="submit" className="btn-gold" disabled={submitting}>
                      {submitting ? "Saving..." : myReview ? "Update Review" : "Post Review"}
                    </Button>
                  </Form>
                )}
              </div>
            </Col>
          </Row>
        )}

        {!loading && reviews.length === 0 && (
          <div className="empty-state"><p className="mb-0">No reviews yet. Be the first to write one!</p></div>
        )}

        <Row className="g-4">
          {reviews.map((r) => (
            <Col md={6} lg={4} key={r._id}>
              <div className="frame-card review-card">
                <div className="d-flex justify-content-between align-items-start">
                  <div className="d-flex align-items-center">
                    <span className="reviewer-avatar">{r.name.charAt(0).toUpperCase()}</span>
                    <div>
                      <div className="reviewer-name">{r.name}</div>
                      <span className="reviewer-date">{new Date(r.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  {user?.role === "admin" && (
                    <button
                      className="btn btn-sm btn-outline-danger"
                      style={{ fontSize: "0.7rem" }}
                      onClick={() => handleAdminDelete(r._id)}
                    >
                      Remove
                    </button>
                  )}
                </div>
                <StarRow rating={r.rating} size={14} />
                <p className="comment">{r.comment}</p>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
}
