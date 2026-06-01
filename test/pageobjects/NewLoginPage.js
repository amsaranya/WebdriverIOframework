class NewLoginPage
{

get username () 
{
 return $("#username")
}
get password ()
{
 return $("//input[@id='password']")
}
get submit ()
{
return $("input[id='signInBtn']")
}
get wrongCredsAlert()
{
    return $("//div[@class='alert alert-danger col-md-12']")
}
get textInfo()
{
    return $("p")
}

async login(username,password)
{
    await this.username.setValue(username)
    await this.password.setValue(password)
    await this.submit.click()
}

}
//now this class is visible outside
//and this should be the last line of code
module.exports = new NewLoginPage()     
