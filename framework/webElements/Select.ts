import { Locator } from "@playwright/test";
import { BaseElement } from "./BaseElement";

export class Select extends BaseElement {
  constructor(locator: Locator, name: string) {
    super(locator, name, "Select");
  }

  public async selectByValue(value: string) {
    await this.locator.selectOption(value);
  }
  public async selectByLabel(labelText: string) {
    await this.locator.selectOption({label: labelText});
  }
}