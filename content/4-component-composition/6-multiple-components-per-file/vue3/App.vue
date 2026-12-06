<script setup>
import { defineComponent, h, ref } from "vue";

const AnswerButton = defineComponent({
  props: {
    answer: { type: String, required: true },
  },
  emits: ["select"],
  setup(props, { emit }) {
    return () =>
      h("button", { onClick: () => emit("select", props.answer) }, props.answer);
  },
});

const isHappy = ref(true);
</script>

<template>
  <p>Are you happy?</p>
  <AnswerButton answer="YES" @select="isHappy = true" />
  <AnswerButton answer="NO" @select="isHappy = false" />
  <p style="font-size: 50px">
    {{ isHappy ? "😀" : "😥" }}
  </p>
</template>
