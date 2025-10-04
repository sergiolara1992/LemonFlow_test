const BasePage = require("./BasePage");

class LemonFlowPage extends BasePage {
  iframeForm = "iframe.hs-form-iframe";

  firstnameInput = 'input.hs-input[name="firstname"]';
  lastnameInput = 'input.hs-input[name="lastname"]';
  emailInput = 'input.hs-input[name="email"]';
  phoneInput = 'input[autocomplete="tel"]';

  organizationSelect =
    'select.hs-input[name="que_describe_mejor_a_tu_organizacion_"]';
  industrySelect = 'select.hs-input[name="0-2/industria_distribuida"]';
  roleSelect = 'select.hs-input[name="nivel_jerarquico__interno_"]';

  areaSelect = 'select.hs-input[name="area_o_departamento"]';

  privacyCheckbox = 'input[type="checkbox"]';
  submitBtn = 'input[type="submit"], button[type="submit"]';

  getIframeBody() {
    return cy
      .get(this.iframeForm)
      .its("0.contentDocument.body")
      .should("not.be.empty")
      .then(cy.wrap);
  }

  fillForm(user) {
    this.getIframeBody()
      .find(this.firstnameInput)
      .type(user.firstname, { force: true });
    this.getIframeBody()
      .find(this.lastnameInput)
      .type(user.lastname, { force: true });
    this.getIframeBody()
      .find(this.emailInput)
      .type(user.email, { force: true });
    this.getIframeBody()
      .find(this.phoneInput)
      .type(user.phone, { force: true });

    this.getIframeBody()
      .find(this.organizationSelect)
      .select(user.organization, { force: true });
    this.getIframeBody()
      .find(this.industrySelect)
      .select(user.industry, { force: true });
    this.getIframeBody()
      .find(this.roleSelect)
      .select(user.role, { force: true });
    this.getIframeBody()
      .find(this.areaSelect)
      .select(user.area, { force: true });

    this.getIframeBody().find(this.privacyCheckbox).check({ force: true });
  }

  submitForm() {
    this.getIframeBody()
      .find(this.submitBtn)
      .click({ force: true });
  }
}

module.exports = LemonFlowPage;
