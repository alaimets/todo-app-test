import { BaseAtom } from './BaseAtom'

export class Button extends BaseAtom {
    async click(): Promise<void> {
        await this.atomLoc.click()
    }
}