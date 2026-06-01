class NewHomepage
{

get checkboxButton()
{
    return $("li[class='nav-item active']")
}
get contentBox()
{
    return $("(//p[@class='card-text'])[1]")
}

get productNames()
{
    return $$("div[class='card h-100'] div h4")
    
}
get addCartBtn()
{
    return $$("div[class='card-footer'] button")
}
get priceList()
{
    return $$("//tr/td[4]/strong")
}

async getPriceValues()
{
    const priceList = await this.priceList
await browser.pause(3000)
for(let i=0; i<priceList.length; i++)
{const priceText = await priceList[i].getText()
const priceValue = parseInt(priceText.split(".")[1].trim())
console.log("price value: " + priceValue)
}

}


async addToCartProduct(productts)
{
    const productElems = await this.productNames //this way use when return multiple elements
    const addBtns = await this.addCartBtn
    for (let i = 0; i < productElems.length; i++) {
        const actualProduct = await productElems[i].getText()
        if (productts.includes(actualProduct)) {
            console.log("adding product: " + actualProduct)
            await addBtns[i].click()
        }
    }
}



}
module.exports = new NewHomepage()