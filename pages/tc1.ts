import {Page,Locator, expect} from "@playwright/test"
import data from "../testdata/tc1data.json"

export class Login{
    page:Page;
    username :Locator;
    password :Locator;
    login :Locator;


    constructor(page:Page){
        this.page = page;
        this.username = page.locator("//input[@placeholder='Username']");
        this.password= page.locator("//input[@placeholder='Password']");
        this.login= page.locator("//button[@type='submit']");
    }

    async LoginPage(){
        await this.login.click();
    }
}

export class Dashboard {
    page:Page;
    Pim :Locator;
    Add :Locator;
    fname:Locator;
    Lname:Locator;
    save:Locator;


    constructor(page:Page){
        this.page= page
        this.Pim = page.locator("//span[text()='PIM']");
        this.Add = page.locator("//button[text()=' Add ']");
        this.fname= page.locator("//input[@placeholder='First Name']");
        this.Lname = page.locator("//input[@placeholder='Last Name']");
        this.save =page.locator("//button[text()=' Save ']"); 
    }
  
    async clickPIM(){
          await this.Pim.click();
    }
    async Method(firstname:string,lastname:string){
      
        await this.Add.click();
        await this.fname.fill(firstname);
        await this.Lname.fill(lastname);
        await this.save.click();
    

    }
}

export class PIM {
    page:Page;
    pim :Locator;
    ln :Locator;
    search:Locator;
    constructor(page:Page){
        this.page = page;
        this.pim = page.locator("//span[text()='PIM']");
        this.ln = page.locator("(//input[@placeholder='Type for hints...'])[1]")
        this.search = page.locator("//button[text()=' Search ']");
    }

    async searchName(name:string,na:string){
        await this.pim.click();
        await this.ln.fill(name);
        await this.search.click();
        await expect(this.page.getByText(na,{exact:true}).first()).toBeVisible();
    }
}
 export class Del {
    page:Page;
    id:Locator;
    icon:Locator;
    del :Locator;
    drpdown :Locator;
    logout:Locator;
    

    constructor(page:Page){
        this.page = page;
        this.id= page.locator("//div[text()='0444']");
        this.icon = page.locator("//i[@class='oxd-icon bi-trash']");
        this.del = page.locator("//button[text()=' Yes, Delete ']");
       
        this.logout = page.locator("//a[text()='Logout']");
    }

    async display()
{   

    const row = this.page.locator(".oxd-table-row")
        .filter({ has: this.id });

    await row.locator(".bi-trash").click();
    await this.del.click();
   
}
    // await this.icon.click();
    // await this.del.click();
    // await this.drpdown.click();
}


export class Logout{
    drpdown:Locator;
     logout:Locator;

     constructor(page:Page){
     this.drpdown = page.locator(".oxd-userdropdown-tab");
     this.logout = page.locator("//a[text()='Logout']");
     }

     async log(){
        await this.drpdown.click();
        await this.logout.click();
     }
}
