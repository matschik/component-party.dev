import { ref } from "vue";

export default function Counter() {
  const count = ref(0);

  function incrementCount() {
    count.value++;
  }

  return (
    <>
      <p>Counter: {count.value}</p>
      <button onClick={incrementCount}>+1</button>
    </>
  );
}
