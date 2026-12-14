const colors = ["red", "green", "blue"];

export default function Colors() {
  return (
    <ul>
      <li v-for={(color) in colors} key={color}>
        {color}
      </li>
    </ul>
  );
}
