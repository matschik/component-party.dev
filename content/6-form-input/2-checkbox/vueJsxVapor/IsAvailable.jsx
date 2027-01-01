import { ref } from "vue";

export default function IsAvailable() {
  const isAvailable = ref(true);

  return (
    <>
      <input id="is-available" v-model={isAvailable.value} type="checkbox" />
      <label for="is-available">Is available</label>
    </>
  );
}
