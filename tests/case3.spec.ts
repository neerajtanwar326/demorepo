import { expect, test } from "@playwright/test";
import dotenv from "dotenv"
import data from "../testdata/testdata3.json"
import {Login ,Leave,Logout } from "../pages/tc3.file"

dotenv.config({override:true});

test.beforeEach("tc1",async({page})=>{
    test.setTimeout(90000);
    let l = new Login(page);
    console.log("before goto");
    await page.goto(process.env.URL!);
    console.log("after goto")
    await l.username.fill(process.env.Username!)
    console.log("username filled");
    await l.password.fill(process.env.Password!)
    console.log("password filled");
    await l.LoginPage();
});



test("testcase3",async({page})=>{
    let l = new Leave(page);
    await l.display(data.dash,data.leavelist,data.leavetype,data.leavetype);
})

test.afterEach("2",async({page})=>{
    let lg = new Logout(page);
    await lg.log();
})