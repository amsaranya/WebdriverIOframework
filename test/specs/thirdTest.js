const expectchai = require("chai").expect
describe("Functional",async()=>{

xit("mouse hovering", async() => {

await browser.url('https://rahulshettyacademy.com/AutomationPractice/')
await $("#mousehover").scrollIntoView()  //scroll the page to view this element
await browser.pause(3000)
await $("#mousehover").moveTo()   //mouseover to the element
await browser.pause(3000)
await $("=Top").click()  //click on the top link
})

it("doubleclick", async() => {

await browser.url('https://only-testing-blog.blogspot.com/2014/09/selectable.html')
await browser.waitUntil(async() => await $("button").isDisplayed(), {
    timeout: 5000,
    timeoutMsg: "page not fully loaded"
})
await browser.pause(3000)
await $("button").doubleClick()  //double click on the button
await browser.pause(3000)

expectchai(await browser.isAlertOpen()).to.be.true
expectchai(await browser.getAlertText()).to.equal("You double clicked me.. Thank You..")
await browser.acceptAlert() 
await browser.pause(3000)
})
 //accept the alert

xit("veggies sorting", async() => {

    await browser.url("https://rahulshettyacademy.com/seleniumPractise/#/offers")
    await $("tr th:nth-child(1)").click()  //click on the column to sort
    await browser.pause(3000)
    const veggies = await $$("tr td:nth-child(1)")
    const veggiesNames = await veggies.map(async veggie => await veggie.getText())
    console.log(veggiesNames)
//the below code is not belong to webdriver io,hence await not needed
    const vegiesManualSort =  veggiesNames.sort(); //sorted in ascending order
    console.log(veggiesNames)
    //assertion to check if the veggies are sorted in ascending order
    expectchai(veggiesNames).to.eql(vegiesManualSort)  //comparing


})


xit("search functionality", async() => {

await browser.url("https://rahulshettyacademy.com/seleniumPractise/#/offers")
await $("#search-field").setValue("Tomato")  //search for tomato
const searchResults = await $$("tr td:nth-child(1)")
await expect(searchResults).toBeElementsArrayOfSize({eq:1})
console.log(await searchResults[0].getText())
await expect(await searchResults[0].getText()).toHave(expect.stringContaining("Tomato") )
 //assertion to check if the search result contains tomato
})

xit("windows handling", async() => {

await browser.url("https://rahulshettyacademy.com/loginpagePractise/")
await browser.maximizeWindow()
const links = await $$(".blinkingText")
links[0].click()
await browser.pause(5000)
const handles = await browser.getWindowHandles()
await browser.switchToWindow(handles[1])  //switch to child window)
console.log(await $("h1").getText())
await browser.closeWindow()  //close child window
await browser.switchToWindow(handles[0]) //switch back to parent window
console.log(await browser.getTitle())


//automation itself open the window.here no need of switch to window
await browser.newWindow("https://www.udemy.com/courses/search/?src=ukw&q=webriverio")
//inorder to switch back to parent window,{as this is opened by automation.}
await browser.switchWindow("https://rahulshettyacademy.com/loginpagePractise/") 
await $("#username").setValue("john") 
await browser.pause(3000) 
 //click on username label to focus on username field











})



})