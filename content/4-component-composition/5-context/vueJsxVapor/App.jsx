import { ref, provide } from "vue";
import UserProfile from "./UserProfile.jsx";

export default function App() {
  const user = ref({
    id: 1,
    username: "unicorn42",
    email: "unicorn42@example.com",
  });

  function updateUsername(username) {
    user.value.username = username;
  }

  provide("user", { user, updateUsername });

  return (
    <>
      <h1>Welcome back, {user.value.username}</h1>
      <UserProfile />
    </>
  );
}
