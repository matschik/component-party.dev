import { ref } from "vue";

export default function PickPill() {
  const picked = ref("red");

  return (
    <>
      <div>Picked: {picked.value}</div>

      <input id="blue-pill" v-model={picked.value} type="radio" value="blue" />
      <label for="blue-pill">Blue pill</label>

      <input id="red-pill" v-model={picked.value} type="radio" value="red" />
      <label for="red-pill">Red pill</label>
    </>
  );
}
