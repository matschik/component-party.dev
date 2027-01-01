import { ref, onMounted } from "vue";

export default function PageTitle() {
  const pageTitle = ref("");

  onMounted(() => {
    pageTitle.value = document.title;
  });

  return <p>Page title: {pageTitle.value}</p>;
}
