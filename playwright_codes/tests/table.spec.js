import {test} from "@playwright/test";
test("Table",async({page})=>{
    await page.goto("https://demoqa.com/webtables");
    await page.waitForTimeout(3000);
    // const row=await page.locator("tbody tr td" );
    // console.log("total rows:",await row.count())
    // await page.waitForTimeout(37000);

    //total columns
    //   const column=await page.locator("tbody tr").first().locator("td");
    // console.log("total coulmn:",await column.count())
    // await page.waitForTimeout(3000);

    //all table data
    // const rows = page.locator(" table tr");
    // const rowcount = await rows.count();
    // for(let i=0; i<rowcount ; i++){
    //     const rowdata = await rows.nth(i).innerText();
    //     console.log(rowdata);
    // }
    //particular row
    // const row = page.locator("tbody tr").nth(2);
    // console.log(await row.innerText())

    //particular cell value
    const cell = page.locator("tbody tr").nth(0).locator("td").nth(1);
    console.log(await cell.innerText())
    await page.waitForTimeout(3000);

})