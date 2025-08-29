// src/components/user-list.tsx

import { useEffect, useState } from "react";
import { getUsers } from "@/lib/api/users";
import { UserRead } from "@/types/api";

export const UserList = () => {
  const [users, setUsers] = useState<UserRead[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        // Note: For this to work, you must be logged in and have a valid token
        // stored in localStorage, as the /users endpoint requires authentication.
        const userList = await getUsers({ skip: 0, limit: 10 });
        setUsers(userList);
        setError(null);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("An unexpected error occurred while fetching users.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []); // The empty dependency array ensures this runs only once when the component mounts.

  if (loading) {
    return <p>Loading users...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>Error fetching users: {error}</p>;
  }

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '20px' }}>
      <h2>👥 User List</h2>
      {users.length > 0 ? (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {users.map((user) => (
            <li key={user.id} style={{ borderBottom: '1px solid #ccc', padding: '10px 0' }}>
              <strong>{user.name}</strong>
              <div style={{ fontSize: '0.9em', color: '#555' }}>
                Phone: {user.phone} | Email: {user.email || 'N/A'}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p>No users found.</p>
      )}
    </div>
  );
};