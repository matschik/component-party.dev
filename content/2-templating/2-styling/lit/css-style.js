import { LitElement, html, css } from "lit";
import { customElement } from "lit/decorators.js";

@customElement("css-style")
export class CssStyle extends LitElement {
  static styles = css`
    .title {
      color: red;
    }
  `;

  render() {
    return html`
      <h1 class="title">I am red</h1>
      <button style="font-size: 10rem">I am a button</button>
    `;
  }
}
