import { test } from "@playwright/test";
test("Window Handling", async ({ page }) => {
    await page.goto("https://demoqa.com/browser-windows");
    // const window1 = await Promise.all([
    //     page.waitForEvent("popup"),
    //     page.locator("#tabButton").click()
    // ]);
    // await window1.waitForLoadState();

    //     const window1 = await Promise.all([
    //     page.waitForEvent("popup"),
    //     page.locator("#windowButton").click()
    // ]);

            const window1 = await Promise.all([
        page.waitForEvent("popup"),
        page.locator("#messageWindowButton").click()
    
        ]);
        await page.waitForLoadState();

    console.log(await page.title());
    console.log(await page.url());
    console.log(await page.url());
<<<<<<< HEAD
    console.log("Hello . Checking for conflict code");
=======
    console.log(await page.title());
>>>>>>> a2f24c1 (title commit)

});