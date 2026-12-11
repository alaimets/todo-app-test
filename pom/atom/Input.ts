import { expect } from '@playwright/test'
import { BaseAtom } from './BaseAtom'

export class Input extends BaseAtom {
    async createToDoItem(text: string | number | boolean): Promise<void> {
        await this.atomLoc.fill(String(text))
        await this.atomLoc.press("Enter")
    }

    async checkVisible(visible = true): Promise<void> {
        await expect(this.atomLoc).toBeVisible({ visible: visible })
    }
}
