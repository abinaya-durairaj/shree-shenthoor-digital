import React, { useEffect, useState } from "react";
import { Table, Spinner, Badge } from "react-bootstrap";
import api from "../api/axios";

export default function AdminPayments() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/payments")
      .then((res) => setPayments(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner animation="border" style={{ color: "var(--gold)" }} />;

  if (payments.length === 0) {
    return (
      <div className="empty-state">
        <p className="mb-0">Innum edhuvum payment varalai.</p>
      </div>
    );
  }

  const total = payments
    .filter((p) => p.status === "paid")
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <div>
      <div className="mb-3 d-flex justify-content-between align-items-center">
        <h5 style={{ color: "var(--gold)" }}>All Payments</h5>
        <span style={{ color: "var(--gold)", fontWeight: 700 }}>
          Total Collected: ₹{(total / 100).toLocaleString("en-IN")}
        </span>
      </div>

      <Table className="table-studio" striped bordered hover responsive>
        <thead>
          <tr>
            <th>Customer</th>
            <th>Service</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Payment ID</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {payments.map((p) => (
            <tr key={p._id}>
              <td>
                {p.user?.name}
                <br />
                <small className="text-muted">{p.user?.email}</small>
              </td>
              <td>{p.booking?.service || "—"}</td>
              <td>₹{(p.amount / 100).toLocaleString("en-IN")}</td>
              <td>
                <Badge bg={p.status === "paid" ? "success" : p.status === "failed" ? "danger" : "warning"}>
                  {p.status}
                </Badge>
              </td>
              <td>
                <small>{p.razorpayPaymentId || "—"}</small>
              </td>
              <td>
                <small>{new Date(p.createdAt).toLocaleDateString("en-IN")}</small>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
