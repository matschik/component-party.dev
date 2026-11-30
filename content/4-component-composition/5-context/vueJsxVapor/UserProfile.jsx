import { inject } from "vue";

export default function UserProfile() {
  const { user, updateUsername } = inject("user");

  return (
    <div>
      <h2>My Profile</h2>
      <p>Username: {user.value.username}</p>
      <p>Email: {user.value.email}</p>
      <button onClick={() => updateUsername("Jane")}>
        Update username to Jane
      </button>
    </div>
  );
}
