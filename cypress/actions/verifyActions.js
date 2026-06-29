import WebActions from '../utils/webActions.js';
import { AssertionType } from '../utils/actions.js';

/**
 * VerifyActions — the assertion dispatcher.
 *
 * Mirror of ActionsHelper for verifications: one entry point
 * (`verifyActions`) routes an AssertionType to the matching WebActions
 * assertion, giving the suite a single, consistent assertion vocabulary.
 */
export default class VerifyActions {
  constructor() {
    this.webAction = new WebActions();
  }

  /**
   * Perform a UI assertion based on the assertion type.
   *
   * @param {string} locatorValue - Selector identifying the UI element.
   * @param {string} assertionType - The assertion to perform (see AssertionType).
   * @param {*} [expectedValue=null] - Optional expected value (text, count, { attribute, value }, ...).
   * @throws Will throw if an invalid AssertionType is passed.
   */
  verifyActions(locatorValue, assertionType, expectedValue = null) {
    switch (assertionType) {
      case AssertionType.EQUALCHECK:
        return this.webAction.verifyElementText(locatorValue, expectedValue);

      case AssertionType.CONTAINTEXT:
        return this.webAction.verifyElementContainsText(locatorValue, expectedValue);

      case AssertionType.DISPLAYED:
        return this.webAction.verifyElementIsDisplayed(locatorValue);

      case AssertionType.ENABLED:
        return this.webAction.verifyElementIsEnabled(locatorValue);

      case AssertionType.DISABLED:
        return this.webAction.verifyElementIsDisabled(locatorValue);

      case AssertionType.TABLEDATAEXISTS:
        return this.webAction.verifyTableDataExists(locatorValue);

      case AssertionType.PROPERTYCHECK:
        return this.webAction.verifyElementAttribute(locatorValue, expectedValue.attribute, expectedValue.value);

      case AssertionType.NOTDISPLAYED:
        return this.webAction.verifyElementIsNotDisplayed(locatorValue);

      case AssertionType.ATTRIBUTENOTEXIST:
        return this.webAction.verifyElementAttributeNotExist(locatorValue, expectedValue);

      case AssertionType.NOTEXIST:
        return this.webAction.verifyElementNotExist(locatorValue);

      case AssertionType.ISHIDDEN:
        return this.webAction.verifyElementIsHidden(locatorValue);

      case AssertionType.VERIFYHAVECLASS:
        return this.webAction.verifyHaveClass(locatorValue, expectedValue);

      case AssertionType.VERIFYHAVECLASSPATTERN:
        return this.webAction.verifyHaveClassPattern(locatorValue, expectedValue);

      case AssertionType.VERIFYELEMENTCHECKED:
        return this.webAction.verifyElementisChecked(locatorValue);

      case AssertionType.VERIFYELEMENTNOTCHECKED:
        return this.webAction.verifyElementNotChecked(locatorValue);

      case AssertionType.TEXTSTARTSWITH:
        return this.webAction.verifyElementTextStartsWith(locatorValue, expectedValue);

      case AssertionType.TEXTENDSWITH:
        return this.webAction.verifyElementTextEndsWith(locatorValue, expectedValue);

      case AssertionType.PLACEHOLDERVALUE:
        return this.webAction.verifyPlaceholderValue(locatorValue, expectedValue);

      case AssertionType.CSSVALUECHECK:
        return this.webAction.verifyCssValue(locatorValue, expectedValue.property, expectedValue.value);

      case AssertionType.COUNTMATCH:
        return this.webAction.verifyElementCount(locatorValue, expectedValue);

      default:
        throw new Error('Wrong AssertionType Passed: ' + assertionType);
    }
  }
}
