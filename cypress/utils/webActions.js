/**
 * WebActions — the low-level engine.
 *
 * This is the only layer that talks to real Cypress (`cy`) commands. Everything
 * above it (dispatchers, page objects, tests) stays declarative. Cypress
 * commands are queued and chainable rather than promise-based, so these methods
 * RETURN the chainable instead of awaiting it — callers use `.then()` /
 * `.should()` to consume yielded values or assert.
 */
export default class WebActions {
  // =======================
  // Navigation & Waiting
  // =======================

  /** Navigate browser to a given URL. */
  navigateToURL(url) {
    return cy.visit(url);
  }

  /** Utility to introduce a fixed delay (ms). Prefer assertions over waits. */
  delay(time) {
    return cy.wait(time);
  }

  /** Wait for an element to exist in the DOM. */
  waitForElement(locator) {
    return cy.get(locator).should('exist');
  }

  // =======================
  // Element Interaction Actions
  // =======================

  /** Click element. */
  clickElement(locator) {
    return cy.get(locator).click();
  }

  /** Click element using native JavaScript (bypassing Cypress actionability). */
  clickElementJS(locator) {
    return cy.get(locator).then(($el) => $el[0].click());
  }

  /** Double-click element. */
  doubleClickElement(locator) {
    return cy.get(locator).dblclick();
  }

  /** Fill an input/textarea with text (clears first). Blank input is just cleared. */
  enterElementText(locator, text) {
    if (text === undefined || text === null || text === '') {
      return cy.get(locator).clear();
    }
    return cy.get(locator).clear().type(text);
  }

  /** Clear the text of an input or textarea. */
  clearText(locator) {
    return cy.get(locator).clear();
  }

  /** Check a checkbox or radio input. */
  checkElement(locator) {
    return cy.get(locator).check();
  }

  /** Uncheck a checkbox. */
  unCheckElement(locator) {
    return cy.get(locator).uncheck();
  }

  /** Upload a file (resolved from cypress/fixtures). */
  uploadFile(locator, fileName) {
    return cy.get(locator).selectFile(`cypress/fixtures/${fileName}`);
  }

  /** Select an option by visible label from a <select> dropdown. */
  selectOptionFromDropdown(locator, label) {
    return cy.get(locator).select(label);
  }

  /** Select an option by value from a <select> dropdown. */
  selectOptionFromDropdownViaValue(locator, value) {
    return cy.get(locator).select(value);
  }

  /** Hover the mouse over an element. */
  hoverOver(locator) {
    return cy.get(locator).trigger('mouseover');
  }

  /** Set an element's value directly (via jQuery .val()). */
  setAttribute(locator, value) {
    return cy.get(locator).invoke('val', value);
  }

  /** Press a keyboard key on an element, e.g. 'Enter' -> '{enter}'. */
  pressKey(locator, key) {
    return cy.get(locator).type(`{${key.toLowerCase()}}`);
  }

  /** Focus an element. */
  focusElement(locator) {
    return cy.get(locator).focus();
  }

  /** Scroll an element into view. */
  scrollIntoView(locator) {
    return cy.get(locator).scrollIntoView();
  }

  // =======================
  // Read / Query Helpers
  // =======================

  /** Get trimmed text content of an element (yields a string). */
  getTextContents(locator) {
    return cy.get(locator).invoke('text').then((t) => (t || '').trim());
  }

  /** Get the element (yields the jQuery-wrapped element). */
  getElement(locator) {
    return cy.get(locator);
  }

  // =======================
  // Verification / Assertion Helpers
  // =======================

  /** Verify element's exact text (falls back to input value). */
  verifyElementText(locator, text) {
    return cy.get(locator).then(($el) => {
      const actual = ($el.text() || $el.val() || '').trim();
      expect(actual).to.eq(text);
    });
  }

  /** Verify element contains expected text. */
  verifyElementContainsText(locator, text) {
    return cy.get(locator).should('contain.text', text);
  }

  /** Verify element is checked. */
  verifyElementisChecked(locator) {
    return cy.get(locator).should('be.checked');
  }

  /** Verify element is not checked. */
  verifyElementNotChecked(locator) {
    return cy.get(locator).should('not.be.checked');
  }

  /** Verify element has an attribute with the specified value. */
  verifyElementAttribute(locator, attribute, value) {
    return cy.get(locator).should('have.attr', attribute, value);
  }

  /** Verify element does NOT have the specified attribute. */
  verifyElementAttributeNotExist(locator, attribute) {
    return cy.get(locator).should('not.have.attr', attribute);
  }

  /** Verify element does NOT exist in the DOM. */
  verifyElementNotExist(locator) {
    return cy.get(locator).should('not.exist');
  }

  /** Verify element is visible on the page. */
  verifyElementIsDisplayed(locator) {
    return cy.get(locator).should('be.visible');
  }

  /** Verify element is NOT visible. */
  verifyElementIsNotDisplayed(locator) {
    return cy.get(locator).should('not.be.visible');
  }

  /** Verify element is enabled (interactive). */
  verifyElementIsEnabled(locator) {
    return cy.get(locator).should('be.enabled');
  }

  /** Verify element is disabled. */
  verifyElementIsDisabled(locator) {
    return cy.get(locator).should('be.disabled');
  }

  /** Verify element is hidden. */
  verifyElementIsHidden(locator) {
    return cy.get(locator).should('not.be.visible');
  }

  /** Verify element has an exact CSS class. */
  verifyHaveClass(locator, data) {
    return cy.get(locator).should('have.class', data);
  }

  /** Verify element's class matches a RegExp pattern. */
  verifyHaveClassPattern(locator, data) {
    return cy.get(locator).should(($el) => {
      expect($el.attr('class')).to.match(new RegExp(data));
    });
  }

  /** Verify a table/collection has at least one matching element. */
  verifyTableDataExists(locator) {
    return cy.get(locator).its('length').should('be.greaterThan', 0);
  }

  /** Verify element text starts with the expected substring. */
  verifyElementTextStartsWith(locator, text) {
    return cy.get(locator).invoke('text').then((actual) => {
      expect((actual || '').trim().startsWith(text)).to.eq(true);
    });
  }

  /** Verify element text ends with the expected substring. */
  verifyElementTextEndsWith(locator, text) {
    return cy.get(locator).invoke('text').then((actual) => {
      expect((actual || '').trim().endsWith(text)).to.eq(true);
    });
  }

  /** Verify the element's placeholder attribute matches the expected value. */
  verifyPlaceholderValue(locator, value) {
    return cy.get(locator).should('have.attr', 'placeholder', value);
  }

  /** Verify a CSS property of the element equals the expected value. */
  verifyCssValue(locator, property, value) {
    return cy.get(locator).should('have.css', property, value);
  }

  /** Verify the number of elements matching the locator equals the expected count. */
  verifyElementCount(locator, count) {
    return cy.get(locator).should('have.length', count);
  }
}
