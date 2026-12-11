import { expect } from '@playwright/test'
import type { Locator, Page } from '@playwright/test'

export abstract class BaseAtom {
    container: Page | Locator
    atomLoc: Locator

    constructor(container: Page | Locator, dataTestId: string) {
        this.container = container
        this.atomLoc = container.getByTestId(dataTestId)
    }

    async checkVisible(visible = true): Promise<void> {
        await expect(this.atomLoc).toBeVisible({ visible: visible })
    }
}
