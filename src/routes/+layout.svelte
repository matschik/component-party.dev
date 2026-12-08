<script lang="ts">
  import { onMount } from "svelte";
  import "../app.css";
  import Header from "#lib/components/Header.svelte";
  import Footer from "#lib/components/Footer.svelte";
  let { children } = $props();

  // Lets end-to-end tests wait until event handlers are attached
  onMount(() => {
    document.documentElement.dataset.hydrated = "";
  });
</script>

<div class="grid min-h-dvh grid-rows-[auto_1fr]">
  <Header />
  <div>
    {@render children()}
  </div>
</div>
<Footer />
