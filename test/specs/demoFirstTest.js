const NewLoginPage = require('../pageobjects/NewLoginPage'); 
const NewHomepage = require('../pageobjects/NewHomepage');  
 //to import the page class to this test file

 //const fs = require('fs')
//let credentials = JSON.parse(fs.readFileSync('test/Testdata/LoginTest.json'))
//let e2eCredentials = JSON.parse(fs.readFileSync('test/Testdata/e2ecreds.json')) 


describe('Ecommerce Application',async()=> {

  //credentials.JSON.forEach(({username,password})=>{
    
xit('login failed with wrong creds',async()=>{

      await browser.url('/loginpagePractise/')
      console.log(await browser.getTitle())
     //assertion
      await expect(browser).toHaveTitle(expect.stringContaining("Rahul Shetty Academy"))

      await NewLoginPage.login("rahulshettyacademy","Learning@830$3mK2")
//NewLoginPage is the const obj name created for newloginpage class

      await browser.waitUntil(async() =>  await NewLoginPage.submit
      .getAttribute('value') === 'Sign In'   ,

      {
        timeout: 8000,
        timeoutMsg: 'Error message did not appear'
      })
      await NewLoginPage.wrongCredsAlert.getText() //obj property getter

      await expect(NewLoginPage.textInfo).toHaveText(expect.stringContaining("username is rahulshettyacademy"))
    })
  
 
    xit("login is sucessful with valid creds", async() => {

      await browser.url('/loginpagePractise/')
      await NewLoginPage.login("rahulshettyacademy","Learning@830$3mK2")
      await browser.waitUntil(async () => (await browser.getUrl()).includes('shop'), {
        timeout: 10000,
        timeoutMsg: 'Expected to navigate to shop page after login'
      })
       await browser.pause(3000) 
      await expect(browser).toHaveUrl(expect.stringContaining("shop")) //checking url
      await browser.pause(3000) 
      await expect(browser).toHaveTitle("ProtoCommerce") //assertion of title
      await browser.pause(3000)

    })
//e2eCredentials.JSON.forEach(({productts})=>{

//it("Reached Home page", async() => {
  it ("Reached Home page", async function() {
    this.retries(2)
const productts = ['iphone X', 'Nokia Edge']   //this line not needed
await browser.url('/loginpagePractise/')
await NewLoginPage.login("rahulshettyacademy","Learning@830$3mK2")
await browser.pause(3000)
await NewHomepage.checkboxButton.waitForExist()
await NewHomepage.contentBox.scrollIntoView() //scrolling to the element

await NewHomepage.addToCartProduct(productts)
const checkboxName = await NewHomepage.checkboxButton.getText()
await browser.pause(6000)
await expect(checkboxName).toContain("2")
await browser.pause(6000)
await NewHomepage.checkboxButton.click()

await NewHomepage.getPriceValues()
})
//})

})
