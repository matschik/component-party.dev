export default function AnswerButton(props, { emit }) {
  function clickYes() {
    emit("yes");
  }

  function clickNo() {
    emit("no");
  }

  return (
    <>
      <button onClick={clickYes}>YES</button>

      <button onClick={clickNo}>NO</button>
    </>
  );
}
