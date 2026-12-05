import React, { useEffect, useState } from "react";
import { Table, Spinner, Badge } from "react-bootstrap";
import api from "../api/axios";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/bookings/my")
      .then((res) => setBookings(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner animation="border" style={{ color: "var(--gold)" }} />;

  if (bookings.length === 0) {
    return <div className="empty-state"><p className="mb-0">You haven't made any bookings yet. Head over to the "Book Now" page!</p></div>;
  }

  const statusColor = { Pending: "warning", Confirmed: "info", Completed: "success", Cancelled: "danger" };

  return (
    <Table className="table-studio" striped bordered hover responsive>
      <thead>
        <tr>
          <th>Service</th>
          <th>Event Date</th>
          <th>Status</th>
          <th>Message</th>
        </tr>
      </thead>
      <tbody>
        {bookings.map((b) => (
          <tr key={b._id}>
            <td>{b.service}</td>
            <td>{new Date(b.eventDate).toLocaleDateString()}</td>
            <td>
              <Badge bg={statusColor[b.status] || "secondary"}>{b.status}</Badge>
            </td>
            <td>{b.message}</td>
          </tr>
        ))}
        
      </tbody>
    </Table>
  );
}
