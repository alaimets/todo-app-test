import { test } from '@playwright/test';
import {TodoPage} from "../pom/pages/TodoPage";

test.describe("ToDo app tests", () => {

  let todoPage: TodoPage

  test.beforeEach(async ({ page }) => {
    await page.goto("/")
    todoPage = new TodoPage(page)
  })

  test('TL-19-1 Create one Todo item', async () => {
    await todoPage.itemToDo.checkVisible(false)
    await todoPage.inputToDo.createToDoItem("table")
    await todoPage.itemToDo.checkVisible(true)
  });

  test('TL-19-2 Create two Todo items', async () => {
    await todoPage.itemToDo.checkVisible(false)
    await todoPage.inputToDo.createToDoItem("table")
    await todoPage.inputToDo.createToDoItem("chair")
    await todoPage.itemToDo.checkCount(2)
  });

  test('TL-19-3 Create two Todo items -> activate 1 -> click "clear completed"', async ({ }) => {
    await todoPage.itemToDo.checkVisible(false)
    await todoPage.inputToDo.createToDoItem("table")
    await todoPage.inputToDo.createToDoItem("chair")
    await todoPage.itemToDo.checkCount(2)
    await todoPage.activateFirstToDo.click()
    await todoPage.checkCounterText("1")
    await todoPage.itemToDo.checkCount(2)
    await todoPage.clearCompletedButton.click()
    await todoPage.itemToDo.checkCount(1)
  });

  test('TL-19-4 Create two Todo items -> set active filter -> activate 1 -> check 1 on completed filter', async () => {
    await todoPage.itemToDo.checkVisible(false)
    await todoPage.inputToDo.createToDoItem("activated")
    await todoPage.inputToDo.createToDoItem("not activated")
    await todoPage.itemToDo.checkCount(2)
    await todoPage.clickActive()
    await todoPage.activateFirstToDo.click()
    await todoPage.checkCounterText("1")
    await todoPage.itemToDo.checkToDoItemText("not activated")
    await todoPage.clickCompleted()
    await todoPage.checkCounterText("1")
    await todoPage.itemToDo.checkToDoItemText("activated")
  });

  test('TL-19-5 Create one Todo item -> activate it', async () => {
    await todoPage.itemToDo.checkVisible(false)
    await todoPage.inputToDo.createToDoItem("table")
    await todoPage.itemToDo.checkVisible(true)
    await todoPage.activateFirstToDo.click()
    await todoPage.clickCompleted()
    await todoPage.itemToDo.checkCount(1)
  });

  test('TL-19-6 Create one Todo item -> delete it', async () => {
    await todoPage.itemToDo.checkVisible(false)
    await todoPage.inputToDo.createToDoItem("table")
    await todoPage.itemToDo.checkVisible(true)
    await todoPage.itemToDo.delete()
    await todoPage.itemToDo.checkVisible(false)
    await todoPage.itemToDo.checkCount(0)
  });

  test('TL-19-7 Create three Todo items -> activate 1 -> check that 2 other are still active', async () => {
    await todoPage.itemToDo.checkVisible(false)
    await todoPage.itemToDo.checkCount(0)
    await todoPage.inputToDo.createToDoItem("activated")
    await todoPage.inputToDo.createToDoItem("not activated 1")
    await todoPage.inputToDo.createToDoItem("not activated 2")
    await todoPage.itemToDo.checkCount(3)
    await todoPage.activateFirstToDo.click()
    await todoPage.clickActive()
    await todoPage.itemToDo.checkCount(2)
    await todoPage.itemToDo.checkToDoItemText([
      "not activated 1",
      "not activated 2"
    ])
  })

  test('TL-19-8 Create active and completed Todo items -> switch to All -> check both items', async () => {
    await todoPage.itemToDo.checkVisible(false)
    await todoPage.itemToDo.checkCount(0)
    await todoPage.inputToDo.createToDoItem("activated")
    await todoPage.inputToDo.createToDoItem("not activated")
    await todoPage.itemToDo.checkCount(2)
    await todoPage.activateFirstToDo.click()
    await todoPage.clickCompleted()
    await todoPage.itemToDo.checkCount(1)
    await todoPage.clickActive()
    await todoPage.itemToDo.checkCount(1)
    await todoPage.allToDo.click()
    await todoPage.itemToDo.checkCount(2)
  })
});

