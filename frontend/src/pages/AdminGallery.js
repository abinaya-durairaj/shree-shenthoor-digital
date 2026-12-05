import React, { useEffect, useState } from "react";
import { Table, Form, Button, Row, Col, Alert, Image } from "react-bootstrap";
import api from "../api/axios";

export default function AdminGallery() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: "", category: "Wedding", imageUrl: "" });
  const [msg, setMsg] = useState("");

  const load = () => api.get("/gallery").then((res) => setItems(res.data));

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      await api.post("/gallery", form);
      setForm({ title: "", category: "Wedding", imageUrl: "" });
      setMsg("Image add aagiduchu!");
      load();
    } catch (err) {
      setMsg(err.response?.data?.message || "Add panna mudiyala");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete pannattuma?")) return;
    await api.delete(`/gallery/${id}`);
    load();
  };

  return (
    <>
      <h4>Add New Gallery Image</h4>
      {msg && <Alert variant="info">{msg}</Alert>}
      <Form onSubmit={handleSubmit} className="mb-4 studio-form">
        <Row className="g-2">
          <Col md={4}>
            <Form.Control
              placeholder="Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </Col>
          <Col md={3}>
            <Form.Select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option>Wedding</option>
              <option>Birthday</option>
              <option>PreWedding</option>
              <option>Studio</option>
              <option>Other</option>
            </Form.Select>
          </Col>
          <Col md={4}>
            <Form.Control
              placeholder="Image URL (https://...)"
              value={form.imageUrl}
              onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
              required
            />
          </Col>
          <Col md={1}>
            <Button type="submit" className="btn-gold w-100">Add</Button>
          </Col>
        </Row>
        <Form.Text muted>
          Tip: Upload your image to an image hosting service (e.g., Imgur or Cloudinary), then paste the image URL here or any image Link.
        </Form.Text>
      </Form>

      <Table className="table-studio" striped bordered hover responsive>
        <thead>
          <tr><th>Preview</th><th>Title</th><th>Category</th><th>Action</th></tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item._id}>
              <td><Image src={item.imageUrl} width={80} height={60} style={{ objectFit: "cover" }} /></td>
              <td>{item.title}</td>
              <td>{item.category}</td>
              <td>
                <Button size="sm" variant="outline-danger" onClick={() => handleDelete(item._id)}>
                  Delete
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
}
