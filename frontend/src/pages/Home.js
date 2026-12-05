import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import api from "../api/axios";
import { CameraIcon, RingsIcon, AlbumIcon, QuoteIcon } from "../components/Icons";
import { StarRow } from "../components/Stars";

const highlights = [
  { icon: CameraIcon, title: "Professional Photography", desc: "Weddings, birthdays & events captured with a documentary eye and a steady hand." },
  { icon: AlbumIcon, title: "Creative Editing & Albums", desc: "High-quality photo & video editing, finished into premium printed albums." },
  { icon: RingsIcon, title: "Affordable Packages", desc: "Honest pricing for every budget, without compromising on quality." },
];

export default function Home() {
  const [summary, setSummary] = useState(null);
  const [topReviews, setTopReviews] = useState([]);

  useEffect(() => {
    api.get("/reviews").then((res) => {
      setSummary(res.data.summary);
      setTopReviews(res.data.reviews.slice(0, 3));
    }).catch(() => {});
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="hero-section">
        <span className="hero-ring r1" />
        <span className="hero-ring r2" />
        <span className="hero-ring r3" />
        <Container style={{ position: "relative" }}>
          <span className="eyebrow">Wedding · Event · Portrait Studio</span>
          <h1 className="hero-title">
            Every frame holds a moment <em>you'll want forever.</em>
          </h1>
          <p className="hero-sub">
            Shree Shenthoor Digital Studio captures weddings, pre-weddings, birthdays and portraits
            across Tamil Nadu — then edits every frame by hand into albums and films you'll treasure.
          </p>
          <div className="d-flex gap-3 flex-wrap">
            <Link to="/contact" className="btn btn-gold btn-lg">Book Your Session</Link>
            <Link to="/gallery" className="btn btn-outline-gold btn-lg">View Our Work</Link>
          </div>

          <div className="hero-stats">
            <div><span className="stat-num">500+</span><span className="stat-label">Events Shot</span></div>
            <div><span className="stat-num">8 yrs</span><span className="stat-label">Experience</span></div>
            <div>
              <span className="stat-num">{summary && summary.count ? summary.average : "—"}★</span>
              <span className="stat-label">{summary && summary.count ? `${summary.count} Reviews` : "Customer Rating"}</span>
            </div>
          </div>
        </Container>
      </section>

      {/* Why choose us */}
      <section className="section-paper py-5">
        <Container className="py-4">
          <div className="section-kicker">
            <span className="eyebrow on-paper">Why Shree Shenthoor</span>
            <h2 className="section-title">Built on craft, not shortcuts</h2>
            <hr className="gold-divider center" />
            <p className="section-lede">From the first click to the final printed page, every step is handled in-house by people who care about your story.</p>
          </div>
          <Row className="g-4">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Col md={4} key={idx}>
                  <div className="frame-card service-card">
                    <div className="icon-chip"><Icon /></div>
                    <h5>{item.title}</h5>
                    <p className="text-muted mb-0">{item.desc}</p>
                  </div>
                </Col>
              );
            })}
          </Row>
        </Container>
      </section>

      {/* Reviews preview */}
      {topReviews.length > 0 && (
        <section className="section-dim py-5">
          <Container className="py-4">
            <div className="section-kicker">
              <span className="eyebrow on-paper">What Families Say</span>
              <h2 className="section-title">Loved by the people we've worked with</h2>
              <hr className="gold-divider center" />
            </div>
            <Row className="g-4">
              {topReviews.map((r) => (
                <Col md={4} key={r._id}>
                  <div className="frame-card review-card">
                    <QuoteIcon width={26} height={26} style={{ color: "var(--gold)" }} />
                    <p className="comment">{r.comment}</p>
                    <div className="d-flex align-items-center mt-3">
                      <span className="reviewer-avatar">{r.name.charAt(0).toUpperCase()}</span>
                      <div>
                        <div className="reviewer-name">{r.name}</div>
                        <StarRow rating={r.rating} size={13} />
                      </div>
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
            <div className="text-center mt-4">
              <Link to="/reviews" className="btn btn-maroon">
                Read All Reviews
              </Link>
            </div>
          </Container>
        </section>
      )}

      {/* CTA */}
      <section className="cta-banner">
        <Container>
          <h2>Ready to plan your shoot?</h2>
          <p className="mb-4">Tell us your date and we'll take it from there.</p>
          <Link to="/contact" className="btn btn-gold btn-lg">Book Your Session</Link>
        </Container>
      </section>
    </>
  );
}
