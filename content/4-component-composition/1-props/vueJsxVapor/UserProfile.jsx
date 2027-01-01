import { defineVaporComponent } from "vue";

export default defineVaporComponent(
  (props) => (
    <>
      <p>My name is {props.name}!</p>
      <p>My age is {props.age}!</p>
      <p>My favourite colors are {props.favouriteColors.join(", ")}!</p>
      <p>I am {props.isAvailable ? "available" : "not available"}</p>
    </>
  ),
  {
    props: {
      name: { type: String, required: true },
      age: { type: Number, required: true },
      favouriteColors: { type: Array, required: true },
      isAvailable: { type: Boolean, required: true },
    },
  },
);
