import { ref } from "vue";

export default function InputHello() {
  const text = ref("Hello World");

  return (
    <>
      <p>{text.value}</p>
      <input v-model={text.value} />
    </>
  );
}
