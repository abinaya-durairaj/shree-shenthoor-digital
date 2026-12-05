import React, { useEffect, useState } from "react";
import { Table, Badge, Form, Button } from "react-bootstrap";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function AdminUsers() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);

  const load = () => api.get("/users").then((res) => setUsers(res.data));

  useEffect(() => {
    load();
  }, []);

  const changeRole = async (id, role) => {
    await api.put(`/users/${id}/role`, { role });
    load();
  };

  const deleteUser = async (id) => {
    if (!window.confirm("User-a delete pannattuma?")) return;
    await api.delete(`/users/${id}`);
    load();
  };

  return (
    <Table className="table-studio" striped bordered hover responsive>
      <thead>
        <tr><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Action</th></tr>
      </thead>
      <tbody>
        {users.map((u) => (
          <tr key={u._id}>
            <td>{u.name}</td>
            <td>{u.email}</td>
            <td>{u.phone}</td>
            <td><Badge bg={u.role === "admin" ? "warning" : "secondary"}>{u.role}</Badge></td>
            <td>
              <Form.Select
                size="sm"
                className="mb-2"
                value={u.role}
                disabled={u._id === currentUser._id}
                onChange={(e) => changeRole(u._id, e.target.value)}
              >
                <option value="user">user</option>
                <option value="admin">admin</option>
              </Form.Select>
              <Button
                size="sm"
                variant="outline-danger"
                disabled={u._id === currentUser._id}
                onClick={() => deleteUser(u._id)}
              >
                Delete
              </Button>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
