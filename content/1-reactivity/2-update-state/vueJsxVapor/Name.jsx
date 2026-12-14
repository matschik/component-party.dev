import { ref } from "vue";

export default function Name() {
  const name = ref("John");
  name.value = "Jane";

  return <h1>Hello {name.value}</h1>;
}
