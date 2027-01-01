import useFetchUsers from "./useFetchUsers";

export default function App() {
  const { isLoading, error, data: users } = useFetchUsers();

  return (
    <>
      <p v-if={isLoading.value}>Fetching users...</p>
      <p v-else-if={error.value}>An error occurred while fetching users</p>
      <ul v-else-if={users.value}>
        <li v-for={(user) in users.value} key={user.login.uuid}>
          <img src={user.picture.thumbnail} alt="user" />
          <p>
            {user.name.first} {user.name.last}
          </p>
        </li>
      </ul>
    </>
  );
}
