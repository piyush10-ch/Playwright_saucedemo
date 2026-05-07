export class addcart{
    constructor(page){
        this.page = page 
      this.bikelight= page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]')
     

    }
    async addtocart(){
        await this.bikelight.click()
    }
    
}