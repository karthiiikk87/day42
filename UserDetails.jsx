import { useParams, useNavigate } from "react-router-dom";

const users = [
  { id: 1, name: "John", email: "john@test.com" },
  { id: 2, name: "Sara", email: "sara@test.com" },
  { id: 3, name: "Mike", email: "mike@test.com" },
];

export default function UserDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const user = users.find((u) => u.id === Number(id));

  if (!user) return <h2>User not found</h2>;

  return (
    <div>
      <h1>User Details</h1>

      <p><b>Name:</b> {user.name}</p>
      <p><b>Email:</b> {user.email}</p>

      {/* 5. Back navigation */}
      <button onClick={() => navigate("/users")}>
        Back to Users
      </button>
    </div>
  );
}