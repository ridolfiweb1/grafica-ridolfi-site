const assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
const html=fs.readFileSync("dist/index.html","utf8"),js=fs.readFileSync("dist/app.js","utf8");
for(const material of ["Cartões de visita","Folhetos","Apostilas","Banners em lona","Hastes laterais","Ilhós","RidolfiWEB"])assert.ok(html.includes(material)||js.includes(material),material);
for(const match of html.matchAll(/(?:src|href)="((?:assets\/|style\.css|app\.js)[^"]*)"/g)){assert.ok(fs.existsSync(path.join("dist",match[1].split("?")[0])),match[1])}
assert.ok(html.includes("https://www.ridolfiweb.com.br/"));assert.ok(!html.includes("https://pedidos.grafica.ridolfi.com.br/")); assert.equal([...html.matchAll(/data-order-track=/g)].length,3); for(const m of html.matchAll(/data-track-support="[^"]*" href="([^"]+)"/g)){const u=new URL(m[1]);assert.equal(u.hostname,"wa.me");assert.equal(u.pathname,"/5519982107955");assert.match(u.searchParams.get("text"),/Já tenho um pedido na GR/)} assert.equal([...html.matchAll(/data-track-support=/g)].length,2);
const fields={product:{value:"banners"},nome:"Cliente teste",quantidade:"2",formato:"187 × 70 cm",acabamento:"Hastes laterais",obs:"Arte pronta"};
const ctx={window:{},FormData:class{get(k){return fields[k]||""}},product:fields.product,form:{},encodeURIComponent};
vm.createContext(ctx);
const functions=js.slice(0,js.indexOf("const dialog="))+js.slice(js.indexOf("function whatsappMessage()"),js.indexOf("function updatePreview()"));
vm.runInContext(functions,ctx);
const msg=vm.runInContext("whatsappMessage()",ctx);assert.match(msg,/Banners em lona/);assert.match(msg,/187 × 70 cm/);assert.match(msg,/Hastes laterais/);
const url=vm.runInContext('"https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(whatsappMessage())',ctx);assert.equal(new URL(url).pathname,"/5519982107955");assert.equal(new URL(url).searchParams.get("text"),msg);
console.log("OK: materiais, links, ativos, mensagem e destino WhatsApp; sem envio.");
