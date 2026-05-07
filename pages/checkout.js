export class checkout{
    constructor(page){
        this.page=page
        this.firstname=page.locator('[data-test="firstName"]')
        this.lastName=page.locator('[data-test="lastName"]')
        this.postalcode=page.locator('[data-test="postalCode"]')    
    }
    async checkout(fname,lname,pc){
        await this.firstname.fill(fname)
        await this.lastName.fill(lname)
        await this.postalcode.fill(pc)
    }
}