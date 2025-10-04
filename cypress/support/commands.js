Cypress.Commands.add("acceptCookies", () => {
  cy.get("body").then(($body) => {
    if ($body.find("#hs-eu-confirmation-button").length > 0) {
      cy.get("#hs-eu-confirmation-button").click({ force: true });
    }
  });
});
