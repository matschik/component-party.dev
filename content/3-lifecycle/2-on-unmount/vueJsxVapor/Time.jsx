import { ref, onUnmounted } from "vue";

export default function Time() {
  const time = ref(new Date().toLocaleTimeString());

  const timer = setInterval(() => {
    time.value = new Date().toLocaleTimeString();
  }, 1000);

  onUnmounted(() => {
    clearInterval(timer);
  });

  return <p>Current time: {time.value}</p>;
}
