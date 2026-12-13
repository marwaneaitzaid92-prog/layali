// Generates 100 distinct abstract couple illustrations: src/svg/001.svg..100.svg
const fs=require('fs'),path=require('path'),crypto=require('crypto');
const out=path.join(__dirname,'..','src','svg');fs.mkdirSync(out,{recursive:true});
// family bases: [hx,hy,torsoAngle,leg1,leg2,arm1,arm2] for figure A and B
const FAM=[[[70,112,-90,0,15,-60,-30],[130,112,-90,180,165,-120,-150]],[[70,112,-90,0,20,-45,0],[112,112,-90,0,20,-45,0]],
[[82,105,-90,90,100,-40,-70],[102,105,-90,90,80,-140,-110]],[[50,112,0,180,170,-60,-30],[56,98,0,180,170,-60,-30]],
[[45,118,0,180,170,-60,-30],[78,98,-25,170,150,70,40]],[[72,118,-90,150,160,-50,-20],[128,118,-90,30,20,-130,-160]],
[[85,105,-90,0,10,-30,-60],[112,88,-90,-40,-20,-150,-120]],[[62,105,-65,0,15,-30,-60],[130,105,-115,180,165,-120,-150]],
[[100,114,-90,170,10,-80,-100],[100,96,-90,160,20,-60,-120]],[[45,96,0,180,175,-30,-10],[155,108,180,0,5,-150,-170]]];
const P=(x,y,a,l)=>[x+l*Math.cos(a*Math.PI/180),y+l*Math.sin(a*Math.PI/180)];
const R=(a)=>Math.round(a*10)/10;
function fig(p,v,col,mirror){let[hx,hy,t,l1,l2,a1,a2]=p;const d=(v-4.5)*5,sh=(v%5-2)*3;
 if(mirror)[hx,t,l1,l2,a1,a2]=[200-hx,180-t,180-l1,180-l2,180-a1,180-a2];
 hx+=sh;l1+=(v%3-1)*12+d/2;l2+=(v%4-1.5)*8;a1+=d;a2-=d;
 const sh0=P(hx,hy,t,36),hd=P(hx,hy,t,46),segs=[];
 for(const[l,b]of[[l1,1],[l2,-1]]){const k=P(hx,hy,l,22),f=P(k[0],k[1],l+b*40,22);segs.push([[hx,hy],k,f]);}
 for(const a of[a1,a2]){const e=P(sh0[0],sh0[1],a,16),h=P(e[0],e[1],a+30,16);segs.push([sh0,e,h]);}
 const pl=s=>s.map(q=>R(q[0])+','+R(q[1])).join(' ');
 return `<polyline points="${pl([[hx,hy],sh0])}" stroke="${col}" stroke-width="13"/>`+segs.map(s=>`<polyline points="${pl(s)}" stroke="${col}" stroke-width="7"/>`).join('')+`<circle cx="${R(hd[0])}" cy="${R(hd[1])}" r="8" fill="#f3d9c8" stroke="none"/>`;}
const seen=new Set();
for(let n=1;n<=100;n++){const f=(n-1)%10,v=Math.floor((n-1)/10),hue=(v*36+f*7)%360;
 const body=`<g fill="none" stroke-linecap="round" stroke-linejoin="round">${fig(FAM[f][0],v,`hsl(${hue},55%,52%)`,v%2)}${fig(FAM[f][1],v,`hsl(${(hue+150)%360},50%,45%)`,v%2)}</g>`;
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 150"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="hsl(${hue},40%,22%)"/><stop offset="1" stop-color="hsl(${(hue+40)%360},45%,12%)"/></linearGradient></defs><rect width="200" height="150" rx="14" fill="url(#g)"/><rect x="14" y="128" width="172" height="3" rx="2" fill="#fff" opacity=".18"/>${body}<text x="190" y="20" fill="#fff" opacity=".5" font-family="sans-serif" font-size="12" text-anchor="end">${n}</text></svg>`;
 const h=crypto.createHash('md5').update(svg.replace(/>\d+<\/text>/,'></text>')).digest('hex');
 if(seen.has(h))throw new Error('duplicate illustration '+n);seen.add(h);
 fs.writeFileSync(path.join(out,String(n).padStart(3,'0')+'.svg'),svg);}
console.log('generated 100 unique SVGs');
