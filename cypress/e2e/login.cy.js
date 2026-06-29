import { loginPage, inventoryPage } from '../support/pages.js';
import { inventoryPageLocators, loginPageLocators } from '../pom/locatorObjects.js';
import { AssertionType } from '../utils/actions.js';
import { TestUsers } from '../config/appConfig.js';
import VerifyActions from '../actions/verifyActions.js';

const verification = new VerifyActions();

describe('Login', () => {
  beforeEach(() => {
    cy.visitApp();
  });

  it('TC01 - valid credentials log the user in @smoke', () => {
    loginPage.login(TestUsers.standard.username, TestUsers.standard.password);
    verification.verifyActions(inventoryPageLocators.inventoryContainer, AssertionType.DISPLAYED);
  });

  it('TC02 - invalid credentials show an error @regression', () => {
    loginPage.login(TestUsers.invalid.username, TestUsers.invalid.password);
    loginPage.getErrorMessage().should('contain', 'Username and password do not match');
  });

  it('TC03 - locked-out user is blocked @regression', () => {
    loginPage.login(TestUsers.lockedOut.username, TestUsers.lockedOut.password);
    loginPage.getErrorMessage().should('contain', 'Sorry, this user has been locked out');
  });

  it('TC04 - logout returns to the login screen @smoke', () => {
    cy.login();
    inventoryPage.logout();
    verification.verifyActions(loginPageLocators.loginButton, AssertionType.DISPLAYED);
  });
});
