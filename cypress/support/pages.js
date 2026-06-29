/**
 * Shared page-object instances.
 *
 * The Playwright framework dependency-injected page objects as fixtures
 * (`{ loginPage, inventoryPage, ... }`). Cypress has no per-test fixture
 * injection, so the equivalent is a single module of ready-to-use instances
 * that specs import — the same convenience, the same single source of truth.
 */
import {
  LoginPage,
  InventoryPage,
  CartPage,
  CheckoutPage,
} from '../pom/pageObjects.js';

export const loginPage = new LoginPage();
export const inventoryPage = new InventoryPage();
export const cartPage = new CartPage();
export const checkoutPage = new CheckoutPage();
