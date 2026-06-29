import { inventoryPage, cartPage } from '../support/pages.js';
import { productNames } from '../helper/verifyHelper.js';

describe('Cart', () => {
  beforeEach(() => {
    cy.login();
  });

  it('TC10 - adding one item updates the cart badge @smoke', () => {
    inventoryPage.addItemToCart(productNames[0]);
    inventoryPage.cartCount().should('eq', 1);
  });

  // Data-driven: add several items and assert the running badge count.
  it('TC11 - adding multiple items counts them all @regression', () => {
    const toAdd = productNames.slice(0, 3);
    toAdd.forEach((name) => inventoryPage.addItemToCart(name));
    inventoryPage.cartCount().should('eq', toAdd.length);
  });

  it('TC12 - removing an item clears the badge @regression', () => {
    inventoryPage.addItemToCart(productNames[0]);
    inventoryPage.cartCount().should('eq', 1);
    inventoryPage.removeItemFromCart(productNames[0]);
    inventoryPage.cartCount().should('eq', 0);
  });

  it('TC13 - added items persist on the cart page @regression', () => {
    const toAdd = productNames.slice(0, 2);
    toAdd.forEach((name) => inventoryPage.addItemToCart(name));
    inventoryPage.openCart();
    cartPage.itemCount().should('eq', toAdd.length);
    cartPage.getItemNames().then((names) => {
      expect(names).to.include.members(toAdd);
    });
  });
});
