import {createRequire} from "module";const require=createRequire(import.meta.url);const {chromium}=require("playwright");
import {startServer} from "./tests/static-server.mjs";
const s=await startServer();const base="http://127.0.0.1:"+s.address().port;
const [,, path="/", ...sizes]=process.argv;
const b=await chromium.launch();
for(const sz of sizes){const [wh,lang="ar",theme="dark"]=sz.split("_");const [w,h]=wh.split("x");
 const c=await b.newContext({viewport:{width:+w,height:+h}});const p=await c.newPage();
 await p.route(/supabase\.co/,r=>r.abort());
 await p.addInitScript(l=>{localStorage.setItem("fayad-language",l)},lang);
 await p.goto(base+path);await p.waitForTimeout(1200);
 await p.evaluate(t=>document.documentElement.setAttribute("data-theme",t),theme);await p.waitForTimeout(300);
 const ov=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
 console.log(sz,"overflow",ov);
 await p.screenshot({path:`/tmp/w/s-${path.replace(/\W/g,"")}-${sz}.png`});await c.close();}
await b.close();s.close();
