describe('Ecommerce Application',async()=>
{

xit('login failed with wrong creds',async()=>
    {

      await browser.url('https://rahulshettyacademy.com/loginpagePractise/')
      console.log(await browser.getTitle())
     //assertion
      await expect(browser).toHaveTitle(expect.stringContaining("Rahul Shetty Academy"))

      await browser.$("#username").setValue("rahulshetty")
      await browser.$("//input[@id='password']").setValue("learning111")
      await browser.$("input[id='signInBtn']").click()
      await browser.waitUntil(async() =>  await browser.$("//input[@id='signInBtn']")
      .getAttribute('value') === 'Sign In'   ,

      {
        timeout: 8000,
        timeoutMsg: 'Error message did not appear'
      }
      )
      await browser.$("//div[@class='alert alert-danger col-md-12']").getText()
      await expect($("p")).toHaveText(expect.stringContaining("username is rahulshettyacademy"))
    })

    xit("login is sucessful with valid creds", async() =>
      {
      await browser.url('https://rahulshettyacademy.com/loginpagePractise/')
      await browser.$("#username").setValue("rahulshettyacademy")
      await browser.$("//input[@id='password']").setValue("Learning@830$3mK2")
      await browser.$("input[id='signInBtn']").click()

      await $(".btn-primary").waitForExist() //wait for a button in other page to display
      await expect(browser).toHaveUrl(expect.stringContaining("shop")) //checking url 
      await expect(browser).toHaveTitle("ProtoCommerce") //assertion of title


    })
})