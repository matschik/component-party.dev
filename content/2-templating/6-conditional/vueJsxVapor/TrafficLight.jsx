import { ref, computed } from "vue";

const TRAFFIC_LIGHTS = ["red", "orange", "green"];

export default function TrafficLight() {
  const lightIndex = ref(0);

  const light = computed(() => TRAFFIC_LIGHTS[lightIndex.value]);

  function nextLight() {
    lightIndex.value = (lightIndex.value + 1) % TRAFFIC_LIGHTS.length;
  }

  return (
    <>
      <button onClick={nextLight}>Next light</button>
      <p>Light is: {light.value}</p>
      <p>
        You must
        <span v-if={light.value === "red"}>STOP</span>
        <span v-else-if={light.value === "orange"}>SLOW DOWN</span>
        <span v-else-if={light.value === "green"}>GO</span>
      </p>
    </>
  );
}
