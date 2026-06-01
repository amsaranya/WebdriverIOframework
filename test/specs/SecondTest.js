const expectchai = require("chai").expect
describe("UiSuite",async()=>{

xit("selecting radio button", async() => {

    await browser.url('https://rahulshettyacademy.com/loginpagePractise/')
      await browser.$("#username").setValue("rahulshettyacademy")
      await browser.$("//input[@id='password']").setValue("Learning@830$3mK2")

      const radioButtons = await browser.$$("div.form-check-inline label")
      const userRadioButton = radioButtons[1]
      const userRadioButtonFirst = radioButtons[0]
      //clicking on cancel button
        await userRadioButton.click()
       await $(".modal-dialog").waitForDisplayed()   //check if pop up is displayed
       await $("//button[@id='cancelBtn']").click()
        await browser.pause(5000)
       console.log(await userRadioButtonFirst.isSelected()) //radio btn is selected
        //clicking on okay button
       
await userRadioButton.click()
await $(".modal-dialog").waitForDisplayed()
await $("//button[@id='okayBtn']").click()
 await browser.pause(5000)
 //check if pop up is displayed
console.log(await userRadioButton.isSelected())
await expect($(".modal-dialog")).not.toBeDisplayed()

const dropdown = await $("select.form-control")
await dropdown.selectByAttribute('value', 'stud')
await dropdown.selectByIndex(1)
await dropdown.selectByVisibleText("Consultant")
console.log(await dropdown.getValue())
expectchai(await dropdown.getValue()).to.equal("consult")



})
xit("selecting selectionDropdown", async() => 
  {
 await browser.url('https://rahulshettyacademy.com/AutomationPractice/')
 await $("#autocomplete").setValue("ind")  //find India from autosuggesion dropdown
await browser.waitUntil(async() => await $$(".ui-menu-item div").length > 0, 
{
  timeout: 5000,
  timeoutMsg: "could not find dropdown"
})
  
 let items = await $$(".ui-menu-item div")
 for(var i=0;i<items.length; i++)
 {
   if((await items[i].getText()) === "India")
   {
     await items[i].click()
     await browser.pause(3000)
     break
   }
   console.log(await items[i].getText())
 }

  })

  xit("selecting checkbox and taking screenshot", async() => {

    await browser.url('https://rahulshettyacademy.com/AutomationPractice/')
    let checkboxes =await $$("input[type='checkbox']")
    await checkboxes[1].click()
    await checkboxes[1].isSelected()
    await checkboxes[2].isSelected()
    await browser.saveScreenshot("screenshot.png")
  })

})
