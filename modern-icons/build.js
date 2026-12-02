// Renders Lucide SVGs to 128px PNGs named like calibre's resources/images/*.png
const fs=require("fs"),path=require("path");const {Resvg}=require("@resvg/resvg-js");
const map=require("./map.json"),colors=require("./colors.json");
const DEFAULT="#3b5bdb", SW=1.75, out=process.argv[2]||"theme_src";
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
const variants=new Set(["clear_left","close","modified","notes","external-link"]);
let n=0;
for(const [name,icon] of Object.entries(map)){
  let svg=fs.readFileSync(`node_modules/lucide-static/icons/${icon}.svg`,"utf8");
  svg=svg.replace(/stroke="currentColor"/,`stroke="${colors[name]||DEFAULT}"`).replace(/stroke-width="[^"]*"/,`stroke-width="${SW}"`);
  const png=new Resvg(svg,{fitTo:{mode:"width",value:128}}).render().asPng();
  const names=variants.has(name)?[`${name}-for-dark-theme.png`,`${name}-for-light-theme.png`]:[`${name}.png`];
  for(const f of names){fs.writeFileSync(path.join(out,f),png);n++}
}
fs.writeFileSync(path.join(out,"metadata.json"),JSON.stringify({name:"modern-lucide",title:"Modern (Lucide)",version:1,author:"local",description:"Modern line icons",number:n,family:"modern",color_palette:"any"}));
console.log("rendered",n);
