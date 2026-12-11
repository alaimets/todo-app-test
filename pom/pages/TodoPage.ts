import { expect, Locator, Page } from "@playwright/test";
import { Input } from "../atom/Input";
import { Button } from "../atom/Button";
import { ToDoItem } from "../atom/ToDoItem";

export class TodoPage {
    readonly page: Page
    readonly inputToDo: Input
    readonly main: Locator
    readonly itemToDo: ToDoItem
    readonly countToDo: Locator
    readonly allToDo: Locator
    readonly activeToDo: Locator
    readonly completedToDo: Locator
    readonly clearCompletedButton: Locator
    readonly activateFirstToDo: Button
    readonly deleteButton: Button

    constructor(page: Page) {
        this.page = page
        this.inputToDo = new Input(page, "text-input")
        this.main = page.getByTestId("main")
        this.itemToDo = new ToDoItem(this.main, "todo-item")
        this.countToDo = page.locator(".todo-count")
        this.allToDo = page.getByRole("link", {name: "All"})
        this.activeToDo = page.getByRole("link", {name: "Active"})
        this.completedToDo = page.getByRole("link", {name: "Completed"})
        this.clearCompletedButton = page.locator(".clear-completed")
        this.activateFirstToDo = new Button((this.itemToDo.atomLoc.first()), "todo-item-toggle")
        this.deleteButton = new Button(page, ".destroy")
    }

    async clickActive(): Promise<void> {
        await this.activeToDo.click()
    }

    async clickCompleted(): Promise<void> {
        await this.completedToDo.click()
    }

    async checkCounterText(text: string): Promise<void> {
        expect(await this.countToDo.innerText()).toContain(text);
    }
}