import { inventoryPage } from '../support/pages.js';
import { inventoryPageLocators } from '../pom/locatorObjects.js';
import { AssertionType } from '../utils/actions.js';
import { productNames, sortOptions } from '../helper/verifyHelper.js';
import VerifyActions from '../actions/verifyActions.js';

const verification = new VerifyActions();

describe('Inventory', () => {
  beforeEach(() => {
    cy.login();
  });

  it('TC05 - inventory page shows all six products @smoke', () => {
    inventoryPage.productCount().should('eq', 6);
  });

  // Data-driven: every expected product name is present on the page.
  it('TC06 - every expected product is listed @regression', () => {
    productNames.forEach((name) => {
      inventoryPage.verifyProductListed(name);
    });
  });

  it('TC07 - sorting by Name (Z to A) reverses the order @regression', () => {
    inventoryPage.sortBy(sortOptions.nameZA);
    inventoryPage.getProductNames().then((names) => {
      const expected = [...names].sort().reverse();
      expect(names).to.deep.eq(expected);
    });
  });

  it('TC08 - sorting by Price (low to high) orders ascending @regression', () => {
    inventoryPage.sortBy(sortOptions.priceLowHigh);
    inventoryPage.getProductPrices().then((prices) => {
      const expected = [...prices].sort((a, b) => a - b);
      expect(prices).to.deep.eq(expected);
    });
  });

  it('TC09 - opening a product shows its detail page @regression', () => {
    const target = productNames[0];
    inventoryPage.openProduct(target);
    verification.verifyActions(inventoryPageLocators.detailsName, AssertionType.DISPLAYED);
    verification.verifyActions(inventoryPageLocators.detailsName, AssertionType.CONTAINTEXT, target);
  });
});
