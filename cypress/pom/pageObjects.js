import { ActionTypes } from '../utils/actions.js';
import ActionsHelper from '../actions/actionHelper.js';
import {
  loginPageLocators,
  inventoryPageLocators,
  cartPageLocators,
  checkoutPageLocators,
} from './locatorObjects.js';

/**
 * Convert a product display name into the slug SauceDemo uses inside its
 * `data-test` attributes, e.g. "Sauce Labs Backpack" -> "sauce-labs-backpack".
 */
const toSlug = (name) => name.toLowerCase().replace(/\s+/g, '-');

/**
 * Page objects receive an `actionHelper` (the action dispatcher) so every
 * click/type goes through one consistent place. Read-only queries use `cy`
 * directly (Cypress has no per-test `page` — `cy` is the global driver).
 * The dispatcher is injected (with a sensible default) to keep the same
 * dependency-injection shape as the Playwright original.
 */

/** LoginPage — interactions with the SauceDemo login screen. */
export class LoginPage {
  constructor(actionHelper = new ActionsHelper()) {
    this.actionHelper = actionHelper;
  }

  login(username, password) {
    this.actionHelper.actionMethod(ActionTypes.SETTEXT, loginPageLocators.usernameField, username);
    this.actionHelper.actionMethod(ActionTypes.SETTEXT, loginPageLocators.passwordField, password);
    this.actionHelper.actionMethod(ActionTypes.CLICK, loginPageLocators.loginButton);
  }

  /** Yields the trimmed error-banner text (used by negative tests). */
  getErrorMessage() {
    return this.actionHelper.actionMethod(ActionTypes.GETTEXT, loginPageLocators.errorMessage);
  }
}

/** InventoryPage — the product listing shown after a successful login. */
export class InventoryPage {
  constructor(actionHelper = new ActionsHelper()) {
    this.actionHelper = actionHelper;
  }

  /** Number of product cards currently displayed (yields a number). */
  productCount() {
    return cy.get(inventoryPageLocators.inventoryItem).its('length');
  }

  /** All product names, in display order (yields an array). */
  getProductNames() {
    return cy.get(inventoryPageLocators.itemName).then(($els) =>
      [...$els].map((el) => el.innerText.trim()),
    );
  }

  /** All product prices as numbers, in display order (yields an array). */
  getProductPrices() {
    return cy.get(inventoryPageLocators.itemPrice).then(($els) =>
      [...$els].map((el) => parseFloat(el.innerText.replace('$', ''))),
    );
  }

  /** Select a sort option by its visible label, e.g. "Name (Z to A)". */
  sortBy(label) {
    this.actionHelper.actionMethod(ActionTypes.SETDROPDOWN, inventoryPageLocators.sortDropdown, label);
  }

  addItemToCart(productName) {
    const slug = toSlug(productName);
    this.actionHelper.actionMethod(ActionTypes.CLICK, inventoryPageLocators.addToCartButtonByName(slug));
  }

  removeItemFromCart(productName) {
    const slug = toSlug(productName);
    this.actionHelper.actionMethod(ActionTypes.CLICK, inventoryPageLocators.removeButtonByName(slug));
  }

  /** Cart badge count as a number (0 when the badge is absent). */
  cartCount() {
    return cy.get('body').then(($body) => {
      const badge = $body.find(inventoryPageLocators.cartBadge);
      return badge.length ? parseInt(badge.text().trim(), 10) : 0;
    });
  }

  openCart() {
    this.actionHelper.actionMethod(ActionTypes.CLICK, inventoryPageLocators.cartLink);
  }

  /** Open a product detail page by its visible name (text-based lookup). */
  openProduct(productName) {
    cy.contains(inventoryPageLocators.itemName, productName).click();
  }

  /** Assert a product with the given name is listed/visible. */
  verifyProductListed(productName) {
    cy.contains(inventoryPageLocators.itemName, productName).should('be.visible');
  }

  logout() {
    this.actionHelper.actionMethod(ActionTypes.CLICK, inventoryPageLocators.menuButton);
    this.actionHelper.actionMethod(ActionTypes.CLICK, inventoryPageLocators.logoutLink);
  }
}

/** CartPage — the shopping-cart review screen. */
export class CartPage {
  constructor(actionHelper = new ActionsHelper()) {
    this.actionHelper = actionHelper;
  }

  itemCount() {
    return cy.get(cartPageLocators.cartItem).its('length');
  }

  getItemNames() {
    return cy.get(cartPageLocators.cartItemName).then(($els) =>
      [...$els].map((el) => el.innerText.trim()),
    );
  }

  checkout() {
    this.actionHelper.actionMethod(ActionTypes.CLICK, cartPageLocators.checkoutButton);
  }
}

/** CheckoutPage — the two-step checkout (your information -> overview -> finish). */
export class CheckoutPage {
  constructor(actionHelper = new ActionsHelper()) {
    this.actionHelper = actionHelper;
  }

  fillInformation(firstName, lastName, postalCode) {
    this.actionHelper.actionMethod(ActionTypes.SETTEXT, checkoutPageLocators.firstNameField, firstName);
    this.actionHelper.actionMethod(ActionTypes.SETTEXT, checkoutPageLocators.lastNameField, lastName);
    this.actionHelper.actionMethod(ActionTypes.SETTEXT, checkoutPageLocators.postalCodeField, postalCode);
  }

  continue() {
    this.actionHelper.actionMethod(ActionTypes.CLICK, checkoutPageLocators.continueButton);
  }

  finish() {
    this.actionHelper.actionMethod(ActionTypes.CLICK, checkoutPageLocators.finishButton);
  }

  getErrorMessage() {
    return this.actionHelper.actionMethod(ActionTypes.GETTEXT, checkoutPageLocators.errorMessage);
  }
}
