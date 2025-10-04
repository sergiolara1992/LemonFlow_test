const BasePage = require("./BasePage");

class HomePage extends BasePage {
  productosBtn = "div.navlink-dropdown-toggle";
  lemonFlowLink = "a[href='/productos/lemonflow']";

  openProductosMenu() {
    this.clickElement(this.productosBtn, 0); 
  }

  clickLemonFlow() {
    this.clickElement(this.lemonFlowLink);
  }
}

module.exports = HomePage;
