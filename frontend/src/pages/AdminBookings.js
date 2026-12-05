import React, { useEffect, useState } from "react";
import { Table, Spinner, Alert, Badge, Form, Button } from "react-bootstrap";
import api from "../api/axios";

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api
      .get("/bookings")
      .then((res) => setBookings(res.data))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id, status) => {
    await api.put(`/bookings/${id}`, { status });
    load();
  };

  const deleteBooking = async (id) => {
    if (!window.confirm("Booking delete pannattuma?")) return;
    await api.delete(`/bookings/${id}`);
    load();
  };

  if (loading) return <Spinner animation="border" style={{ color: "var(--gold)" }} />;

  if (bookings.length === 0) {
    return <div className="empty-state"><p className="mb-0">Innum booking edhuvum varala.</p></div>;
  }

  const statusColor = { Pending: "warning", Confirmed: "info", Completed: "success", Cancelled: "danger" };

  return (
    <>
      <Alert variant="light" className="border" style={{ fontSize: "0.85rem" }}>
        Customers will automatically receive an email notification when the booking status is updated.
      </Alert>
      <Table className="table-studio" striped bordered hover responsive>
      <thead>
        <tr>
          <th>Customer</th>
          <th>Phone</th>
          <th>Service</th>
          <th>Event Date</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {bookings.map((b) => (
          <tr key={b._id}>
            <td>{b.name} <br /><small className="text-muted">{b.user?.email}</small></td>
            <td>{b.phone}</td>
            <td>{b.service}</td>
            <td>{new Date(b.eventDate).toLocaleDateString()}</td>
            <td><Badge bg={statusColor[b.status]}>{b.status}</Badge></td>
            <td>
              <Form.Select
                size="sm"
                className="mb-2"
                value={b.status}
                onChange={(e) => updateStatus(b._id, e.target.value)}
              >
                <option>Pending</option>
                <option>Confirmed</option>
                <option>Completed</option>
                <option>Cancelled</option>
              </Form.Select>
              <Button size="sm" variant="outline-danger" onClick={() => deleteBooking(b._id)}>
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
