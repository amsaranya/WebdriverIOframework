class Trail
{
    get url()
    {
        return "https://rahulshettyacademy.com/loginpagePractise/"
    }

    get username()
    {
        return $("#username")
    }
    get password()
    {
        return $('input[type="password"]')
    }
    get submit()
    {
        return $(".btn-info")
    }
constructor()
{
    this.url1 = "https://rahulshettyacademy.com/loginpagePractise/"
    this.username1 = "#username"
    this.password1 = "input[type='password']"
    this.submit1 = ".btn-info"
}

    async loginSubmission()
    {
        await browser.url(this.url1)
        await $(this.username1).setValue("rahulshettyacademy")
        await $(this.password1).setValue("Learning@830$3mK2")
        await $(this.submit1).click()
    }
}