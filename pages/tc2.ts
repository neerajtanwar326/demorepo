import {Page ,Locator ,expect} from "@playwright/test"
import data from "../testdata/tc2data.json"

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
  
    async clickPIM(url:string,ur:string){
          await expect(this.page).toHaveURL(url);
          await this.Pim.click();
          await expect(this.page).toHaveURL(ur);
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
    row:Locator;
    edit :Locator;
    changeName :Locator;
    save:Locator;
 
    constructor(page:Page){
        this.page = page;
        this.pim = page.locator("//span[text()='PIM']");
        this.ln = page.locator("(//input[@placeholder='Type for hints...'])[1]")
        this.search = page.locator("//button[text()=' Search ']");
        this.row=page.locator(".oxd-table-row");
        this.edit = page.locator("//i[@class='oxd-icon bi-pencil-fill']");
        this.changeName = page.locator("//input[@placeholder='First Name']");
        this.save = page.locator("//button[text()=' Save ']")
    }

    async searchName(u:string,ulist:string,name:string,na:string,fn:string,updatename:string){
        await expect(this.page.url()).toContain(u);
        await this.pim.click();
        await expect(this.page).toHaveURL(ulist);
        await this.ln.fill(name);
        await this.search.click()
        await expect(this.page.getByText(na,{exact:true}).first()).toBeVisible();
        const row =  this.row.filter({has:this.page.getByText(fn,{exact:true})})
                             .filter({has:this.page.getByText(na,{exact:true})});
        await row.locator("//i[@class='oxd-icon bi-pencil-fill']").click();
        await expect(this.page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPersonalDetails/");
        await this.changeName.fill(updatename);
        await this.save.click();      

    }

}

export class PM{
    page:Page;
    ln:Locator;
    row:Locator;
    pm:Locator;
    search:Locator;
    dele:Locator;
    dropdown:Locator;

    constructor(page:Page){
     this.page = page;
     this.pm = page.locator("//span[text()='PIM']")
     this.ln = page.locator("(//input[@placeholder='Type for hints...'])[1]")
     this.search = page.locator("//button[text()=' Search ']");
     this.row = page.locator(".oxd-table-row");
     this.dele= page.locator("//button[text()=' Yes, Delete '] ");
     this.dropdown = page.locator(".oxd-userdropdown-tab");
    
    }

    async Edit(lastname:string,updtname:string,last:string){
        await this.pm.click();
        await expect(this.page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList");
        await this.ln.fill(lastname);
        await this.search.click();
        const row = this.row.filter({has:this.page.getByText(updtname,{exact:true})})
                             .filter({has:this.page.getByText(last,{exact:true})});
        await expect(row).toBeVisible();
        await row.locator(".bi-trash").click();
        await this.dele.click(); 
        await this.dropdown.click();                
    }
}

export class Logout{
     logout:Locator;

     constructor(page:Page){
     this.logout = page.locator("//a[text()='Logout']");
     }

     async log(){
        await this.logout.click();
     }
}


