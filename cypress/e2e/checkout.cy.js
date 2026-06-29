import { inventoryPage, cartPage, checkoutPage } from '../support/pages.js';
import { checkoutPageLocators } from '../pom/locatorObjects.js';
import { AssertionType } from '../utils/actions.js';
import { productNames, checkoutInfo } from '../helper/verifyHelper.js';
import VerifyActions from '../actions/verifyActions.js';

const verification = new VerifyActions();

describe('Checkout', () => {
  beforeEach(() => {
    cy.login();
  });

  it('TC14 - a full checkout completes successfully @smoke', () => {
    inventoryPage.addItemToCart(productNames[0]);
    inventoryPage.openCart();
    cartPage.checkout();

    checkoutPage.fillInformation(checkoutInfo.firstName, checkoutInfo.lastName, checkoutInfo.postalCode);
    checkoutPage.continue();
    checkoutPage.finish();

    verification.verifyActions(checkoutPageLocators.completeHeader, AssertionType.DISPLAYED);
    verification.verifyActions(checkoutPageLocators.completeHeader, AssertionType.CONTAINTEXT, 'Thank you for your order');
  });

  it('TC15 - checkout without a first name is rejected @regression', () => {
    inventoryPage.addItemToCart(productNames[0]);
    inventoryPage.openCart();
    cartPage.checkout();

    // Leave first name blank.
    checkoutPage.fillInformation('', checkoutInfo.lastName, checkoutInfo.postalCode);
    checkoutPage.continue();

    checkoutPage.getErrorMessage().should('contain', 'First Name is required');
  });
});
