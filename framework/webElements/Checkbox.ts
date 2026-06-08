import { Locator } from "@playwright/test";
import { BaseElement } from "./BaseElement";

export class Checkbox extends BaseElement {
  constructor(locator: Locator, name: string) {
    super(locator, name, "Checkbox");
  }

  public async check(checked = true): Promise<void> {
    if (checked) {
      await this.locator.check();
    } else {
      await this.locator.uncheck();
    }
  }
  
  public async forceCheck(checked = true): Promise<void> {
    if (checked) {
      await this.locator.check({force:true});
    } else {
      await this.locator.uncheck({force:true});
    }
  }
}