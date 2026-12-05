import React, { useEffect, useState, useCallback } from "react";
import { Container, Row, Col, Card, Button, Spinner, Badge, Alert } from "react-bootstrap";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

const SERVICE_PRICES = {
  "Wedding Photography": 15000,
  "Pre-Wedding Shoot": 8000,
  "Birthday Event": 5000,
  "Album Design": 3000,
  "Video Editing": 2500,
  "Studio Photoshoot": 2000,
  "Other": 1000,
};

const statusColor = {
  Pending: "warning",
  Confirmed: "info",
  Completed: "success",
  Cancelled: "danger",
};

export default function BookingPayment() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [paymentStatuses, setPaymentStatuses] = useState({});
  const [loading, setLoading] = useState(true);
  const [payingId, setPayingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Load Razorpay script dynamically
  const loadRazorpayScript = () =>
    new Promise((resolve) => {
      if (document.getElementById("razorpay-script")) return resolve(true);
      const script = document.createElement("script");
      script.id = "razorpay-script";
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const fetchPaymentStatus = useCallback(async (bookingId) => {
    try {
      const res = await api.get(`/payments/status/${bookingId}`);
      return res.data.status;
    } catch {
      return "not_paid";
    }
  }, []);

  useEffect(() => {
    api
      .get("/bookings/my")
      .then(async (res) => {
        setBookings(res.data);
        // Fetch payment status for each booking
        const statuses = {};
        await Promise.all(
          res.data.map(async (b) => {
            statuses[b._id] = await fetchPaymentStatus(b._id);
          })
        );
        setPaymentStatuses(statuses);
      })
      .finally(() => setLoading(false));
  }, [fetchPaymentStatus]);

  const handlePayment = async (booking) => {
    setPayingId(booking._id);
    setError("");
    setMessage("");

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded) {
        setError("Razorpay load aagala. Internet connection check pannunga.");
        setPayingId(null);
        return;
      }

      // Create order from backend
      const { data } = await api.post("/payments/create-order", {
        bookingId: booking._id,
      });

      const options = {
        key: data.keyId,
        amount: data.amount,
        currency: data.currency,
        name: "Shree Shenthoor Digital Studio",
        description: `${booking.service} — Advance Payment`,
        order_id: data.orderId,
        prefill: {
          name: data.bookingDetails.name,
          email: data.bookingDetails.email || user?.email,
          contact: data.bookingDetails.phone,
        },
        theme: {
          color: "#B8860B", // gold color matching the site
        },
        handler: async (response) => {
          try {
            await api.post("/payments/verify", {
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
              bookingId: booking._id,
            });
            setMessage(
              `✅ Payment successful! ₹${SERVICE_PRICES[booking.service]?.toLocaleString("en-IN")} advance pay aaiduchu. Confirmation email anuppiyirukom!`
            );
            // Update local payment status
            setPaymentStatuses((prev) => ({ ...prev, [booking._id]: "paid" }));
          } catch {
            setError("We could not verify your payment. Please contact support.");
          }
        },
        modal: {
          ondismiss: () => {
            setPayingId(null);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", () => {
        setError("Payment failed. Please try again.");
        setPayingId(null);
      });
      rzp.open();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to start the payment.");
    } finally {
      setPayingId(null);
    }
  };

  if (loading) return <Spinner animation="border" style={{ color: "var(--gold)" }} />;

  if (bookings.length === 0) {
    return (
      <div className="empty-state">
        <p className="mb-0">You have no bookings yet. Head over to the "Book Now" page!</p>
      </div>
    );
  }

  return (
    <div>
      <h5 className="mb-3" style={{ color: "var(--gold)" }}>
        My Bookings & Payments
      </h5>

      {message && (
        <Alert variant="success" onClose={() => setMessage("")} dismissible>
          {message}
        </Alert>
      )}
      {error && (
        <Alert variant="danger" onClose={() => setError("")} dismissible>
          {error}
        </Alert>
      )}

      <Row className="g-3">
        {bookings.map((b) => {
          const isPaid = paymentStatuses[b._id] === "paid";
          const isCancelled = b.status === "Cancelled";
          const price = SERVICE_PRICES[b.service] || 1000;

          return (
            <Col md={12} key={b._id}>
              <Card className="frame-card" style={{ border: "1px solid var(--gold-dim)" }}>
                <Card.Body>
                  <Row className="align-items-center">
                    <Col md={4}>
                      <div className="mb-1">
                        <strong style={{ color: "var(--gold)" }}>{b.service}</strong>
                      </div>
                      <small className="text-muted">
                        Event: {new Date(b.eventDate).toLocaleDateString("en-IN", {
                          day: "numeric", month: "long", year: "numeric",
                        })}
                      </small>
                      {b.message && (
                        <div>
                          <small className="text-muted">{b.message}</small>
                        </div>
                      )}
                    </Col>
                    <Col md={3} className="text-center">
                      <div className="mb-1">
                        <Badge bg={statusColor[b.status] || "secondary"}>{b.status}</Badge>
                      </div>
                      <small className="text-muted">Booking Status</small>
                    </Col>
                    <Col md={3} className="text-center">
                      <div className="mb-1">
                        {isPaid ? (
                          <Badge bg="success">✓ Paid</Badge>
                        ) : (
                          <Badge bg="secondary">Not Paid</Badge>
                        )}
                      </div>
                      <small className="text-muted">
                        Advance: ₹{price.toLocaleString("en-IN")}
                      </small>
                    </Col>
                    <Col md={2} className="text-end">
                      {!isPaid && !isCancelled ? (
                        <Button
                          size="sm"
                          style={{
                            background: "var(--gold)",
                            border: "none",
                            color: "#1a1a1a",
                            fontWeight: 600,
                          }}
                          onClick={() => handlePayment(b)}
                          disabled={payingId === b._id}
                        >
                          {payingId === b._id ? (
                            <>
                              <Spinner size="sm" animation="border" className="me-1" />
                              Loading...
                            </>
                          ) : (
                            "Pay Now"
                          )}
                        </Button>
                      ) : isCancelled ? (
                        <small className="text-danger">Cancelled</small>
                      ) : (
                        <small className="text-success">✓ Done</small>
                      )}
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>

      <div className="mt-4 p-3" style={{ background: "rgba(184,134,11,0.08)", borderRadius: 8 }}>
        <small style={{ color: "var(--gold)" }}>
          <strong>💡 Payment Info:</strong> This amount is an advance payment to confirm your booking. The remaining balance can be paid once your event is confirmed. We accept UPI, Credit/Debit Cards, Net Banking, and Wallet payments.
        </small>
      </div>
    </div>
  );
}
