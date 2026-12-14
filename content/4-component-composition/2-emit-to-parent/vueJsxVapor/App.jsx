import { ref } from "vue";
import AnswerButton from "./AnswerButton.jsx";

export default function App() {
  const isHappy = ref(true);

  function onAnswerNo() {
    isHappy.value = false;
  }

  function onAnswerYes() {
    isHappy.value = true;
  }

  return (
    <>
      <p>Are you happy?</p>
      <AnswerButton onYes={onAnswerYes} onNo={onAnswerNo} />
      <p style="font-size: 50px">{isHappy.value ? "😀" : "😥"}</p>
    </>
  );
}
