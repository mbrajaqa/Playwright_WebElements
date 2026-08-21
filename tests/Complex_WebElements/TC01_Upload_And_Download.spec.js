const {test, expect} = require("@playwright/test");

test('Single file upload', async({page})=>{
    //Navigate to https://www.testmuai.com/selenium-playground/upload-file-demo/
    await page.goto('https://www.testmuai.com/selenium-playground/upload-file-demo/');

    //Upload a file
    await page.setInputFiles('#file', 'uploadFiles/test01.png');

    //Verify the successfully uploaded message.
    await expect(page.getByText('File Successfully Uploaded')).toBeVisible();
});
