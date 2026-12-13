import { useEventListener, useResizeObserver } from "@vueuse/core";

const sectionIds = ["hero", "projects", "experience", "writing", "contact"] as const;

export function useActiveSection() {
  const route = useRoute();
  const activeSection = ref<(typeof sectionIds)[number]>("hero");

  function update() {
    if (route.path !== "/") return;

    // Contact can be too short to scroll all the way up to the header.
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1) {
      activeSection.value = "contact";
      return;
    }

    const threshold = Math.max(90, window.innerHeight * 0.2);
    activeSection.value =
      sectionIds.findLast((id) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= threshold;
      }) ?? "hero";
  }

  useEventListener("scroll", update, { passive: true });
  useEventListener("resize", update);
  onMounted(() => {
    update();
    useResizeObserver(document.body, update);
  });
  watch(() => route.path, update, { flush: "post" });

  return { activeSection: readonly(activeSection) };
}
