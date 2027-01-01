import { useState } from "react";

function AnswerButton({ answer, onSelect }) {
  return <button onClick={() => onSelect(answer)}>{answer}</button>;
}

export default function App() {
  const [isHappy, setIsHappy] = useState(true);

  return (
    <>
      <p>Are you happy?</p>
      <AnswerButton answer="YES" onSelect={() => setIsHappy(true)} />
      <AnswerButton answer="NO" onSelect={() => setIsHappy(false)} />
      <p style={{ fontSize: 50 }}>{isHappy ? "😀" : "😥"}</p>
    </>
  );
}
