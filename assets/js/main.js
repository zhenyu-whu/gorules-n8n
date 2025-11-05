const addFirstStepButton = document.getElementById("add-first-step");
const componentPanel = document.getElementById("component-panel");
const closePanelButton = componentPanel?.querySelector(".panel-close");

const togglePanel = (show) => {
  if (!componentPanel) return;
  if (show) {
    componentPanel.removeAttribute("hidden");
    componentPanel.classList.add("visible");
  } else {
    componentPanel.setAttribute("hidden", "");
    componentPanel.classList.remove("visible");
  }
};

addFirstStepButton?.addEventListener("click", () => togglePanel(true));
closePanelButton?.addEventListener("click", () => togglePanel(false));

// Close panel when clicking outside
window.addEventListener("click", (event) => {
  if (!componentPanel || componentPanel.hasAttribute("hidden")) return;

  const isClickInside =
    componentPanel.contains(event.target) ||
    addFirstStepButton?.contains(event.target);

  if (!isClickInside) {
    togglePanel(false);
  }
});
