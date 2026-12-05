import React, { useEffect, useState } from "react";
import { Table, Badge, Button, Spinner, Alert } from "react-bootstrap";
import api from "../api/axios";

export default function AdminFeedback() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api.get("/feedback").then((res) => setItems(res.data)).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const markRead = async (id) => {
    await api.put(`/feedback/${id}/read`);
    load();
  };

  const remove = async (id) => {
    if (!window.confirm("Indha feedback-a delete pannattuma?")) return;
    await api.delete(`/feedback/${id}`);
    load();
  };

  if (loading) return <Spinner animation="border" style={{ color: "var(--gold)" }} />;

  if (items.length === 0) {
    return <div className="empty-state"><p className="mb-0">Innum feedback edhuvum varala.</p></div>;
  }

  return (
    <>
      <Alert variant="light" className="border" style={{ fontSize: "0.88rem" }}>
        This page is accessible only to administrators. Customers cannot view this page.
      </Alert>
      <Table className="table-studio" striped bordered hover responsive>
        <thead>
          <tr><th>From</th><th>Subject</th><th>Message</th><th>Date</th><th>Status</th><th>Action</th></tr>
        </thead>
        <tbody>
          {items.map((f) => (
            <tr key={f._id}>
              <td>{f.name}<br /><small className="text-muted">{f.email}</small></td>
              <td>{f.subject}</td>
              <td style={{ maxWidth: 260, whiteSpace: "pre-wrap" }}>{f.message}</td>
              <td>{new Date(f.createdAt).toLocaleDateString()}</td>
              <td><Badge bg={f.status === "Read" ? "success" : "secondary"}>{f.status}</Badge></td>
              <td>
                {f.status !== "Read" && (
                  <Button size="sm" variant="outline-secondary" className="me-2 mb-1" onClick={() => markRead(f._id)}>
                    Mark Read
                  </Button>
                )}
                <Button size="sm" variant="outline-danger" className="mb-1" onClick={() => remove(f._id)}>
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
