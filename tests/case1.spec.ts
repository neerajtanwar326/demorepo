import { test,expect } from "@playwright/test";
import data from "../testdata/tc1data.json"
import {Login , Dashboard,PIM ,Del, Logout} from "../pages/tc1"
import dotenv from "dotenv"
import { log } from "node:console";

dotenv.config({override:true})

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

test("1",async({page})=>{
    let d = new Dashboard(page);
    await expect(page).toHaveURL(/dashboard/);
    await d.clickPIM();
    await expect(page).toHaveURL(/viewEmployeeList/);
    await d.Method(data.FirstName,data.lastName);
    await expect(page).toHaveURL(/viewPersonalDetails/,{timeout:15000});
    let p = new PIM(page);
    await p.searchName(data.lastName,data.FirstName);
    let del = new Del(page);
    await del.display();
})

test.afterEach("2",async({page})=>{
    let lg = new Logout(page);
    await lg.log();
})