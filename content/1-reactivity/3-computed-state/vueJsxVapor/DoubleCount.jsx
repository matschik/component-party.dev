import { ref, computed } from "vue";

export default function DoubleCount() {
  const count = ref(10);
  const doubleCount = computed(() => count.value * 2);

  return <div>{doubleCount.value}</div>;
}
