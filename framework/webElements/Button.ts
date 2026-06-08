import { Locator } from "@playwright/test";
import { BaseElement } from "./BaseElement";

export class Button extends BaseElement {
  constructor(locator: Locator, name: string) {
    super(locator, name, "Button");
  }
}
