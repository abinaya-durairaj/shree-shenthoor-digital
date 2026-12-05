import React from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import { RingsIcon, CameraIcon, CakeIcon, AlbumIcon, FilmIcon, PortraitIcon } from "../components/Icons";

const services = [
  { name: "Wedding Photography", price: "Starts at ₹25,000", desc: "Full day wedding coverage with a candid + traditional mix, finished into an edited album.", icon: RingsIcon },
  { name: "Pre-Wedding Shoot", price: "Starts at ₹10,000", desc: "Outdoor or studio pre-wedding photo & video shoot, styled around your story.", icon: CameraIcon },
  { name: "Birthday Event", price: "Starts at ₹6,000", desc: "Candid photography for birthday celebrations, big or small.", icon: CakeIcon },
  { name: "Album Design", price: "Starts at ₹3,000", desc: "Premium album design & printing on archival-quality paper.", icon: AlbumIcon },
  { name: "Video Editing", price: "Starts at ₹4,000", desc: "Cinematic video editing for weddings, events and reels.", icon: FilmIcon },
  { name: "Studio Photoshoot", price: "Starts at ₹2,000", desc: "Indoor studio portrait & family photoshoot with professional lighting.", icon: PortraitIcon },
];

export default function Services() {
  return (
    <>
      <section className="section-ink py-5">
        <Container className="py-4 text-center">
          <span className="eyebrow">What We Offer</span>
          <h2 className="section-title">Our Services</h2>
          <hr className="gold-divider center" />
          <p className="section-lede mx-auto">Every package is handled start to finish by our own team — shoot, edit and print.</p>
        </Container>
      </section>

      <Container className="py-5">
        <Row className="g-4">
          {services.map((s, idx) => {
            const Icon = s.icon;
            return (
              <Col md={6} lg={4} key={idx}>
                <div className="frame-card service-card">
                  <div className="icon-chip"><Icon /></div>
                  <h5>{s.name}</h5>
                  <span className="price-tag">{s.price}</span>
                  <p className="text-muted mb-0">{s.desc}</p>
                </div>
              </Col>
            );
          })}
        </Row>

        <div className="text-center mt-5">
          <Link to="/contact" className="btn btn-gold btn-lg">Book This Service</Link>
        </div>
      </Container>
    </>
  );
}
