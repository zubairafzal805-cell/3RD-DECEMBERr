// Draw a delicate wire-mesh petal flower, inspired by the reference video.
const svgNS = "http://www.w3.org/2000/svg";
const flowerLayer = document.getElementById("flowers");

function el(tag, attrs={}) {
  const node = document.createElementNS(svgNS, tag);
  for (const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
  return node;
}
function petalPath(cx,cy,angle,length,width) {
  const rad=angle*Math.PI/180;
  const ux=Math.cos(rad), uy=Math.sin(rad), px=-uy, py=ux;
  const point=(t,s)=>[cx+ux*length*t+px*width*s, cy+uy*length*t+py*width*s];
  const a=point(.22,0), b=point(.58,-.78), c=point(1,0), d=point(.58,.78);
  return `M ${a[0]} ${a[1]} Q ${b[0]} ${b[1]} ${c[0]} ${c[1]} Q ${d[0]} ${d[1]} ${a[0]} ${a[1]} Z`;
}
function makeFlower(cx,cy,scale,delay,rotation=0) {
  const group=el("g",{class:"flower-group",style:`--delay:${delay}s`});
  group.setAttribute("transform",`translate(${cx} ${cy}) scale(${scale}) rotate(${rotation}) translate(${-cx} ${-cy})`);
  const count=7;
  for(let i=0;i<count;i++){
    const angle=-90+i*360/count;
    const path=petalPath(cx,cy,angle,105,48);
    group.appendChild(el("path",{d:path,class:"petal-fill"}));
    // Curved longitudinal ribs and fine cross-lines form the luminous wireframe.
    const rad=angle*Math.PI/180, ux=Math.cos(rad),uy=Math.sin(rad),px=-uy,py=ux;
    for(let k=1;k<=6;k++){
      const t=.12+k*.115;
      const x1=cx+ux*105*t+px*48*Math.sin(Math.PI*t)*-.78;
      const y1=cy+uy*105*t+py*48*Math.sin(Math.PI*t)*-.78;
      const x2=cx+ux*105*t+px*48*Math.sin(Math.PI*t)*.78;
      const y2=cy+uy*105*t+py*48*Math.sin(Math.PI*t)*.78;
      group.appendChild(el("path",{d:`M ${x1} ${y1} Q ${cx+ux*105*(t+.05)} ${cy+uy*105*(t+.05)} ${x2} ${y2}`,class:"mesh"}));
    }
    for(let j=1;j<=8;j++){
      const t=j/10, p1=petalPoint(cx,cy,angle,105,48,t,-.78), p2=petalPoint(cx,cy,angle,105,48,t,.78);
      group.appendChild(el("path",{d:`M ${p1[0]} ${p1[1]} Q ${cx+ux*105*t} ${cy+uy*105*t} ${p2[0]} ${p2[1]}`,class:"mesh"}));
    }
  }
  group.appendChild(el("circle",{cx,cy,r:10,class:"flower-center"}));
  flowerLayer.appendChild(group);
}
function petalPoint(cx,cy,angle,length,width,t,s){
  const r=angle*Math.PI/180, u=Math.cos(r),v=Math.sin(r),p=-v,q=u;
  return [cx+u*length*t+p*width*Math.sin(Math.PI*t)*s,cy+v*length*t+q*width*Math.sin(Math.PI*t)*s];
}
makeFlower(350,310,1.02,2.1,-4);
makeFlower(245,305,.73,3.1,-18);
makeFlower(465,325,.78,3.6,15);

// Countdown to the beginning of 28 December 2026 (local browser time).
const target = new Date(2026, 11, 28, 0, 0, 0, 0).getTime();
const fields = {
  days: document.getElementById("days"),
  hours: document.getElementById("hours"),
  minutes: document.getElementById("minutes"),
  seconds: document.getElementById("seconds")
};
const pad = n => String(n).padStart(2,"0");
function updateCountdown(){
  let remaining=Math.max(0,target-Date.now());
  const days=Math.floor(remaining/86400000); remaining%=86400000;
  const hours=Math.floor(remaining/3600000); remaining%=3600000;
  const minutes=Math.floor(remaining/60000); remaining%=60000;
  const seconds=Math.floor(remaining/1000);
  fields.days.textContent=pad(days);
  fields.hours.textContent=pad(hours);
  fields.minutes.textContent=pad(minutes);
  fields.seconds.textContent=pad(seconds);
}
updateCountdown();
setInterval(updateCountdown,1000);
