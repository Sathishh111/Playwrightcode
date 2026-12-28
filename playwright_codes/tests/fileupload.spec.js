import {test} from '@playwright/test';

test("fileupload and download", async({page})=>{
    
    await page.goto("https://app.thetestingacademy.com/playwright/widgets/upload-download");
    await page.waitForTimeout(3000);
    // File Upload
   const singleupload = await page.locator("#single-upload");
   await singleupload.click();
   await page.waitForTimeout(3000);
   await singleupload.setInputFiles("C:\\Users\\Mokshi\\OneDrive\\Desktop\\pokemon_PNG14.png");
   await page.waitForTimeout(3000);

   // file Download for dec28 conflict test line
    const filedownload =  page.waitForEvent('download');       
    await page.locator("#dl-text-btn").click();
    const filedownload1 = await filedownload;
    await filedownload1.saveAs('Downloads' + filedownload1.suggestedFilename());

})

