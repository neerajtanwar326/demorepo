import {Page,Locator, expect} from "@playwright/test"
import data from "../testdata/testdata3.json"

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

export class Leave{
    page:Page;
    le :Locator;
    conf:Locator;
    typ:Locator;
    add:Locator;
    addleave:Locator;
    save:Locator;
    row:Locator;
    del:Locator;


   
   constructor(page:Page){
    this.page = page;
    this.le= page.locator("//span[text()='Leave']");
    this.conf = page.locator("//span[text()='Configure ']");
    this.typ = page.locator("//a[text()='Leave Types']");
    this.add = page.locator("//button[text()=' Add ']");
    this.addleave = page.locator("(//input[@class='oxd-input oxd-input--active'])[2]");
    this.save = page.locator("//button[text()=' Save ']");
    this.row = page.locator(".oxd-table-card");
    this.del = page.locator("//button[text()=' Yes, Delete ']")
    
   }

   async display(u:string,leaveu:string,ltype:string,leavename:string){
    await expect(this.page).toHaveURL(u);
    await this.le.click();
    await this.conf.click();
    await this.typ.click();
    await expect(this.page).toHaveURL(leaveu);
    await this.add.click();
    await this.addleave.fill(ltype);
    await this.save.click();
    await expect(this.row.filter({hasText:leavename})).toBeVisible({timeout:15000});
    const row = this.row.filter({has:this.page.getByText(leavename,{exact:true})});
    await row.locator("//i[@class='oxd-icon bi-trash']").click();
    await this.del.click();
    await expect (row).not.toBeVisible();
    

   }
}

export class Logout{
    dropdown:Locator;
    logout:Locator;

    constructor(page:Page){
    this.dropdown = page.locator(".oxd-userdropdown-tab");
    this.logout = page.locator("//a[text()='Logout']");
    }

    async log(){
    await this.dropdown.click();
    await this.logout.click();
    } 
}