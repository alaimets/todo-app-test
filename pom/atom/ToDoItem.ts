import { expect } from '@playwright/test'
import { BaseAtom } from './BaseAtom'

export class ToDoItem extends BaseAtom{
    async checkCount(count: number): Promise<void> {
        await expect (this.atomLoc).toHaveCount(count)
    }

    async checkToDoItemText(texts: string | string[]): Promise<void> {
        await expect(this.atomLoc).toHaveText(texts)
    }

    async delete(): Promise<void> {
        await this.atomLoc.hover()
        await this.atomLoc.locator(".destroy").click()
    }
}