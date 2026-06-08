import { Locator } from "@playwright/test";
import { BaseElement } from "./BaseElement";

export class Textbox extends BaseElement {
  constructor(locator: Locator, name: string) {
    super(locator, name, "Textbox");
  }

  async fill(text: string) {
    await this.locator.fill(text);
  }
}