import { ref, onMounted } from "vue";

export default function InputFocused() {
  const inputElement = ref(null);

  onMounted(() => {
    inputElement.value.focus();
  });

  return <input ref={inputElement} />;
}
