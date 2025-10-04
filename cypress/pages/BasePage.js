class BasePage {
  navigate(path = "/") {
    cy.visit(path);
  }

  clickElement(selector, index = 0) {
    cy.get(selector).eq(index).click({ force: true });
  }

  typeText(selector, text) {
    cy.get(selector).clear().type(text);
  }

  selectOption(selector, option) {
    cy.get(selector).select(option);
  }

  validateText(selector, expectedText) {
    cy.get(selector).should("contain.text", expectedText);
  }
}

module.exports = BasePage;
