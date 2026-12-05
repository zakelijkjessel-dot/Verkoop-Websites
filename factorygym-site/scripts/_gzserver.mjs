import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import zlib from "node:zlib";
const outDir=path.resolve("out");
const MIME={".html":"text/html; charset=utf-8",".js":"text/javascript",".css":"text/css",".webp":"image/webp",".avif":"image/avif",".png":"image/png",".jpg":"image/jpeg",".svg":"image/svg+xml",".woff2":"font/woff2",".json":"application/json",".xml":"application/xml",".txt":"text/plain",".ico":"image/x-icon"};
const COMPRESS=new Set([".html",".js",".css",".svg",".json",".xml",".txt"]);
http.createServer((req,res)=>{
  let u=decodeURIComponent(req.url.split("?")[0]);let f=path.join(outDir,u);
  try{if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,"index.html");
    if(!fs.existsSync(f)){res.writeHead(404);res.end();return;}
    const ext=path.extname(f).toLowerCase();const buf=fs.readFileSync(f);
    const h={"Content-Type":MIME[ext]||"application/octet-stream","Cache-Control":ext===".html"?"no-cache":"public, max-age=31536000, immutable"};
    if(COMPRESS.has(ext)&&(req.headers["accept-encoding"]||"").includes("gzip")){const g=zlib.gzipSync(buf);h["Content-Encoding"]="gzip";res.writeHead(200,h);res.end(g);}
    else {res.writeHead(200,h);res.end(buf);}
  }catch(e){res.writeHead(500);res.end();}
}).listen(4179,"127.0.0.1",()=>console.log("gzip server op 4179"));
