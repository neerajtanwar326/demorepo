import { expect, test } from "@playwright/test";
import dotenv from "dotenv"
import data from "../testdata/tc2data.json"
import { Login,Dashboard,PIM ,PM ,Logout} from "../pages/tc2";

dotenv.config({override:true});

test.beforeEach("tc1",async({page})=>{
    let l = new Login(page);
    console.log("before goto");
    await page.goto(process.env.URL!)
    console.log("after goto")
    await l.username.fill(process.env.Username!)
    console.log("username filled");
    await l.password.fill(process.env.Password!)
    console.log("password filled");
    await l.LoginPage();
});


test("testcase2",async({page})=>{
    let d = new Dashboard(page);
    await d.clickPIM(data.dash,data.elist);
    await d.Method(data.firstname,data.lastname);
    let p = new PIM(page);
    await p.searchName(data.edetials,data.elist,data.lastname,data.lastname,data.firstname,data.uname);
    let pm = new PM(page);
    await pm.Edit(data.lastname,data.uname,data.lastname);
})


test.afterEach("2",async({page})=>{
    let lg = new Logout(page);
    await lg.log();
})