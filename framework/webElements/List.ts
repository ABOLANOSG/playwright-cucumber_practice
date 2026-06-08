import { Locator } from "@playwright/test";
import { BaseElement } from "./BaseElement";
import { Label } from "./Label";

export class List extends BaseElement {
  constructor(locator: Locator, name: string) {
    super(locator, name, "List");
  }

  public async chooseByText(optionLocator: Locator, optionText?: string) {
    if (optionText) {
      await this.clickElement();
      await new Label(optionLocator, optionText).clickElement();
    }
  }

  public async getElementsCount(): Promise<number> {
    return (await this.locator.all()).length;
  }

  public async getAllElements(): Promise<Locator[]> {
    return await this.locator.all();
  }
}