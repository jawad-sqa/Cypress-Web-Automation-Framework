import { ActionTypes } from '../utils/actions.js';
import WebActions from '../utils/webActions.js';

/**
 * ActionsHelper — the action dispatcher.
 *
 * A single, consistent entry point (`actionMethod`) for every UI interaction.
 * It routes an ActionType to the matching WebActions method so all clicks /
 * typing / selects go through one place and read identically across the suite.
 */
export default class ActionsHelper {
  constructor() {
    this.webAction = new WebActions();
  }

  /**
   * Perform a UI action based on the specified actionType.
   *
   * @param {string} actionType - The action to perform (see ActionTypes).
   * @param {string} locatorValue - Selector identifying the UI element.
   * @param {string} [dataToSet] - Optional data for inputs, dropdowns, uploads, keys.
   * @returns {*} Returns a Cypress chainable for read actions (GETTEXT / RETURNELEMENT).
   * @throws Will throw if an invalid ActionType is passed.
   */
  actionMethod(actionType, locatorValue, dataToSet) {
    switch (actionType) {
      case ActionTypes.CLICK:
        return this.webAction.clickElement(locatorValue);

      case ActionTypes.CLICKVIAJS:
        return this.webAction.clickElementJS(locatorValue);

      case ActionTypes.DOUBLECLICK:
        return this.webAction.doubleClickElement(locatorValue);

      case ActionTypes.SETTEXT:
        return this.webAction.enterElementText(locatorValue, dataToSet);

      case ActionTypes.CLEARTEXT:
        return this.webAction.clearText(locatorValue);

      case ActionTypes.CHECK:
        return this.webAction.checkElement(locatorValue);

      case ActionTypes.UNCHECK:
        return this.webAction.unCheckElement(locatorValue);

      case ActionTypes.UPLOADFILE:
        return this.webAction.uploadFile(locatorValue, dataToSet);

      case ActionTypes.SETDROPDOWN:
        return this.webAction.selectOptionFromDropdown(locatorValue, dataToSet);

      case ActionTypes.SETDROPDOWNVIAValue:
        return this.webAction.selectOptionFromDropdownViaValue(locatorValue, dataToSet);

      case ActionTypes.HOVER:
        return this.webAction.hoverOver(locatorValue);

      case ActionTypes.SETATTRIBUTE:
        return this.webAction.setAttribute(locatorValue, dataToSet);

      case ActionTypes.GETTEXT:
        return this.webAction.getTextContents(locatorValue);

      case ActionTypes.RETURNELEMENT:
        return this.webAction.getElement(locatorValue);

      case ActionTypes.SCROLLINTOVIEW:
        return this.webAction.scrollIntoView(locatorValue);

      case ActionTypes.KEYPRESS:
        return this.webAction.pressKey(locatorValue, dataToSet);

      case ActionTypes.FOCUS:
        return this.webAction.focusElement(locatorValue);

      case ActionTypes.WAITELEMENT:
        return this.webAction.waitForElement(locatorValue);

      default:
        throw new Error('Wrong ActionType Passed: ' + actionType);
    }
  }
}
