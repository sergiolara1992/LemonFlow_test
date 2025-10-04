const HomePage = require("../pages/HomePage");
const LemonFlowPage = require("../pages/LemonFlowPage");

describe("Flujo LemonFlow en Lemontech", () => {
  const home = new HomePage();
  const lemonFlow = new LemonFlowPage();

  beforeEach(() => {
    cy.fixture("user").as("userData");
  });

  it("Debe navegar a LemonFlow y enviar el formulario", function () {
    home.navigate("/");
    cy.acceptCookies();

    home.openProductosMenu();
    home.clickLemonFlow();

    cy.url().should("include", "/productos/lemonflow");
    cy.contains("h1", "Centraliza tu gestión legal").should("be.visible");

    lemonFlow.fillForm(this.userData);

    lemonFlow.submitForm();

    cy.contains("Gracias").should("be.visible");
  });
});
