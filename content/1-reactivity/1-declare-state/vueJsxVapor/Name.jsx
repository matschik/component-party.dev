import { ref } from "vue";

export default function Name() {
  const name = ref("John");

  return <h1>Hello {name.value}</h1>;
}
