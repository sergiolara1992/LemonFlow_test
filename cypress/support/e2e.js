import "./commands";

Cypress.on("uncaught:exception", (err, runnable) => {
  if (err.message.includes("ResizeObserver loop completed")) {
    return false;
  }
  if (err.message.includes("splide")) {
    return false;
  }

  return true;
});
