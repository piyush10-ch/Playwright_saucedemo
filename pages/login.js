export class LoginPage{
    constructor(page){
        this.page=page   
  this.username= page.locator('[data-test="username"]')
  this.password=page.locator('[data-test="password"]')
   this.loginbtn=page.locator('[data-test="login-button"]')
   
    }
   async login(uname,psw){
    await this.page.goto('https://www.saucedemo.com/')
     await this.username.clear()
    await this.username.fill(uname)
    await this.password.clear()
    await this.password.fill(psw)
    await this.loginbtn.click()
   }
}