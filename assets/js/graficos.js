/* Gráficos de los servicios. Cada uno dibuja un cuadro a partir del tiempo t (segundos), en un lienzo lógico de 480 x 400.
   Los textos van en español y EN los traduce en las páginas en inglés. */
{
const W=480,H=400,R='#d8323d',RS='#f0626b',T='#ececef',M='#a9a9b3',V='#4fb477',N='#e08a4c',G='#7b7b87';
const MONO='"JetBrains Mono",monospace',TIT='"Bai Jamjuree",sans-serif',SANS='Inter,sans-serif';
const ING=document.documentElement.lang.startsWith('en'),EN={'Hallazgo':'Finding','Un cliente puede ver':'A customer can see','los datos de otro':"another one's data",'Alta':'High','Petición':'Request','GET /reservas/1002':'GET /bookings/1002','Sesión':'Session','usuario 1001':'user 1001','Respuesta':'Response','200 OK, con sus datos':'200 OK, with their data','La base de datos está':'The database is','abierta a internet':'open to the internet','Crítica':'Critical','Puerto':'Port','3306, accesible':'3306, reachable','Servicio':'Service','Origen':'Source','cualquier dirección':'any address','El acceso permite':'The login allows','intentos sin límite':'unlimited attempts','Media':'Medium','Intentos':'Attempts','1.000 en 60 s':'1,000 in 60 s','Bloqueos':'Lockouts','ninguno':'none','activos visibles':'visible assets','desde internet':'from the internet','los que conocías':'the ones you knew','cuentas creadas':'accounts created','en 60 segundos':'in 60 seconds','Registro':'Signup','Ningún límite las detuvo':'No limit stopped them','intentos de acceso':'login attempts','Inicio de sesión':'Login','El bloqueo por IP se pudo eludir':'The IP block could be bypassed','cupones canjeados':'coupons redeemed','de 500 intentos':'out of 500 attempts','Cupones':'Coupons','El límite por cuenta resistió':'The per-account limit held','registros extraídos':'records extracted','en 5 minutos':'in 5 minutes','La paginación no tiene control':'Pagination has no control','Informe original':'Original report','4 hallazgos':'4 findings','3 corregidos, 1 parcial':'3 fixed, 1 partial','Acceso roto en la API':'Broken access in the API','Crítico':'Critical','Corregido':'Fixed','Panel sin límite de intentos':'Panel without attempt limit','Alto':'High','Parcial':'Partial','Inyección SQL en búsqueda':'SQL injection in search','Versión del servidor visible':'Server version exposed','Bajo':'Low'},tr=s=>ING&&EN[s]||s;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),su=v=>v*v*v*(v*(v*6-15)+10),pa=(t,a,b)=>su(cl((t-a)/(b-a))),mez=(a,b,v)=>a+(b-a)*v,hz=n=>{const s=Math.sin(n*127.1+11.7)*43758.5453;return s-Math.floor(s)};
const tx=(c,s,x,y,f,k,al='left',a=1)=>{if(a<=0)return;c.save();c.globalAlpha*=a;c.font=f;c.fillStyle=k;c.textAlign=al;c.textBaseline='middle';c.fillText(tr(s),x,y);c.restore()};
const rr=(c,x,y,w,h,r,k,a=1)=>{if(a<=0||w<=0)return;c.save();c.globalAlpha*=a;c.fillStyle=k;c.beginPath();c.roundRect(x,y,w,h,Math.min(r,w/2));c.fill();c.restore()};
const rgba=(h,a)=>`rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`;
const gr=(c,x0,y0,x1,y1,...p)=>{const g=c.createLinearGradient(x0,y0,x1,y1);p.forEach(([o,k])=>g.addColorStop(o,k));return g};
/* desvanece los bordes: cuánto se funde cada lado, en píxeles */
const funde=(c,l,ar,d,ab)=>{c.save();c.globalCompositeOperation='destination-out';const s=(x0,y0,x1,y1,x,y,w,h)=>{const p=[];for(let i=0;i<=8;i++)p.push([i/8,`rgba(0,0,0,${1-su(i/8)})`]);c.fillStyle=gr(c,x0,y0,x1,y1,...p);c.fillRect(x,y,w,h)};
 if(l)s(0,0,l,0,0,0,l,H);if(d)s(W,0,W-d,0,W-d,0,d,H);if(ar)s(0,0,0,ar,0,0,W,ar);if(ab)s(0,H,0,H-ab,0,H-ab,W,ab);c.restore()};
const X=62,A=356;
const hoja=c=>{c.save();c.translate(X+A/2,200);c.rotate(.04);c.fillStyle='#131317';c.beginPath();c.roundRect(-A/2,-186,A,420,5);c.fill();c.strokeStyle='#26262c';c.stroke();c.restore();
 c.fillStyle=gr(c,0,14,0,H,[0,'#1c1c21'],[1,'#141418']);c.beginPath();c.roundRect(X,14,A,430,5);c.fill();c.strokeStyle='#303038';c.lineWidth=1;c.stroke()};
const sev=(c,s,xd,y,k,a=1)=>{c.font='600 13px '+SANS;const w=c.measureText(tr(s)).width;rr(c,xd-w-14,y-3.5,7,7,2,k,a);tx(c,s,xd,y,'600 13px '+SANS,k,'right',a)};
const Q={};

/* Pentesting · Hallazgo */
const ha=[['Un cliente puede ver','los datos de otro',8.1,'Alta',R,[['Petición','GET /reservas/1002'],['Sesión','usuario 1001'],['Respuesta','200 OK, con sus datos']]],
['La base de datos está','abierta a internet',9.1,'Crítica',R,[['Puerto','3306, accesible'],['Servicio','MySQL 5.7'],['Origen','cualquier dirección']]],
['El acceso permite','intentos sin límite',5.3,'Media',N,[['Petición','POST /login'],['Intentos','1.000 en 60 s'],['Bloqueos','ninguno']]]];
Q.hallazgo={x0:53,w:374,T:21,q:4,d(c,t){hoja(c);const i=Math.floor(t/7)%3,u=t%7,ant=ha[(i+2)%3],h=ha[i],p=pa(u,0,1.6),nota=mez(ant[2],h[2],p),x=X+30,xd=X+A-30,y=132;
 tx(c,'Hallazgo',x,50,'500 13px '+SANS,M);const e=pa(u,.3,1.5)*(1-pa(u,6.2,7));sev(c,h[3],xd,50,h[4]===N?N:RS,e);
 tx(c,h[0],x,84,'700 23px '+TIT,T,'left',e);tx(c,h[1],x,112,'700 23px '+TIT,T,'left',e);
 tx(c,nota.toFixed(1),x-2,y+46,'700 46px '+TIT,T);tx(c,'CVSS 3.1',xd,y+56,'12.5px '+MONO,G,'right');
 rr(c,x,y+82,A-60,5,2.5,'#2b2b32');rr(c,x,y+82,(A-60)*nota/10,5,2.5,gr(c,x,0,xd,0,[0,'#6b2a30'],[1,R]));
 h[5].forEach((f,k)=>{const yy=y+122+k*38,v=pa(u,.7+k*.25,1.9+k*.25)*(1-pa(u,6.2,7));tx(c,f[0],x,yy,'14px '+SANS,M,'left',v);tx(c,f[1],xd,yy,'13.5px '+MONO,T,'right',v);if(k<2){c.fillStyle='rgba(255,255,255,.06)';c.fillRect(x,yy+19,A-60,1)}});funde(c,0,0,0,86)}};

/* Evaluación de exposición externa · Lo que no sabías */
const cv=(a,x)=>{const s=(x-20)/400;return a?318-34*su(cl(s*.8))-6*s:306-196*su(cl(s*.92+.04))-22*s};
const ma=[[178,'staging'],[262,'panel'],[338,'backup.sql']];
Q.brecha={T:14,q:7,d(c,t){const p=mez(40,W+90,pa(t,-1,6)),s=1-pa(t,12.6,14);c.save();c.globalAlpha=s;
 c.fillStyle='rgba(255,255,255,.045)';for(let k=0;k<5;k++)c.fillRect(0,130+k*50,W,1);
 c.save();c.beginPath();c.rect(0,0,W,H);c.clip();c.beginPath();for(let x=-6;x<=W+8;x+=4)c.lineTo(x,cv(0,x));for(let x=W+8;x>=-6;x-=4)c.lineTo(x,cv(1,x));c.closePath();c.fillStyle=gr(c,0,90,0,320,[0,rgba(R,.42)],[1,rgba(R,.03)]);c.fill();
 for(const [k,co,w] of [[1,M,1.8],[0,R,2.6]]){c.beginPath();for(let x=-6;x<=W+8;x+=4)c.lineTo(x,cv(k,x));c.strokeStyle=co;c.lineWidth=w;c.stroke()}c.globalAlpha=1;c.globalCompositeOperation='destination-out';c.fillStyle=gr(c,p-90,0,p,0,[0,'rgba(0,0,0,0)'],[.5,'rgba(0,0,0,.5)'],[1,'#000']);c.fillRect(p-90,70,W+400,H);c.restore();
 ma.forEach(([x,n])=>{const v=pa(p,x+40,x+110);rr(c,x-4,cv(0,x)-4,8,8,2,T,v);tx(c,n,x-14,cv(0,x)-9,'15px '+MONO,T,'right',v)});
 ['2023','2024','2025','2026'].forEach((a,i)=>tx(c,a,60+i*108,362,'14.5px '+SANS,G,'center'));c.restore();
 funde(c,90,0,110,40);
 const z=pa(t,3.6,5.6)*s,n=mez(6,19,pa(t,.3,5.6));tx(c,String(Math.round(n)),24,46,'700 44px '+TIT,T,'left',s);tx(c,'activos visibles',82,38,'500 16.5px '+SANS,T,'left',s);tx(c,'desde internet',82,60,'16.5px '+SANS,M,'left',s);
 tx(c,'los que conocías',392,cv(1,392)+36,'15.5px '+SANS,M,'right',z);}};

/* Automatización · Avalancha: cada cuadro equivale a una cantidad y la escena cambia de flujo y de resultado */
const av=[[512,512,10,'cuentas creadas','en 60 segundos','Registro','Ningún límite las detuvo',R],[3200,400,8,'intentos de acceso','en 60 segundos','Inicio de sesión','El bloqueo por IP se pudo eludir',R],[20,20,20,'cupones canjeados','de 500 intentos','Cupones','El límite por cuenta resistió',V],[18400,460,24,'registros extraídos','en 5 minutos','API','La paginación no tiene control',R]];
Q.avalancha={T:32,q:6,d(c,t){const i=Math.floor(t/8)%4,u=t%8,e=av[i],q=pa(u,.4,5.2),s=1-pa(u,6.9,8),en=pa(u,0,1),n=e[1]*q,co=32,p=14.4,x0=10,y0=112,ve=e[7]===V;
 for(let k=0;k<512;k++){const cx=k%co,cy=Math.floor(k/co),x=x0+cx*p,y=y0+cy*p,o=pa(n-k,0,e[1]*.09+2)*s;rr(c,x,y,10,10,2.4,'#26262d',.8);if(k<e[1]&&o>0){const d=cl((k-e[2])/26),b=.5+hz(k+i*600)*.28;if(ve||k<e[2])rr(c,x,y,10,10,2.4,ve?V:T,o*(ve?.85:.92));else{rr(c,x,y,10,10,2.4,T,o*(1-d)*.5);rr(c,x,y,10,10,2.4,R,o*mez(.5,b+.12,d))}}}
 funde(c,0,0,170,190);
 const v=Math.round(e[0]*q).toLocaleString(ING?'en-US':'de-DE');c.font='700 46px '+TIT;const w=Math.min(c.measureText(v).width+30,c.measureText('0').width*(1+Math.log10(Math.max(1,e[0]*q))),c.measureText(e[0].toLocaleString('de-DE').replace(/\d/g,'0')).width),a=en*s;
 tx(c,v,8,44,'700 46px '+TIT,T,'left',a);tx(c,e[3],w+22,33,'500 17px '+SANS,T,'left',a);tx(c,e[4],w+22,56,'16.5px '+SANS,M,'left',a);tx(c,e[5],10,91,'500 15.5px '+SANS,M,'left',a);
 const z=pa(u,4.4,5.6)*s;rr(c,10,372,8,8,2,ve?V:R,z);tx(c,e[6],27,376.5,'500 16.5px '+SANS,T,'left',z)}};

/* Re-test · Informe */
const fl=[['Acceso roto en la API','Crítico',R,'Corregido',V,1,0],['Panel sin límite de intentos','Alto',R,'Parcial',N,.72,.3],['Inyección SQL en búsqueda','Alto',R,'Corregido',V,.86,0],['Versión del servidor visible','Bajo',G,'Corregido',V,.5,0]];
Q.informe={x0:53,w:374,T:15,q:9,d(c,t){hoja(c);const x=X+30,xd=X+A-30,b=pa(t,1.4,2.8)*(1-pa(t,13,14.6));tx(c,'Informe original',x,52,'700 22px '+TIT,T,'left',1-cl(b*2));tx(c,'Re-test',x,52,'700 22px '+TIT,T,'left',cl(b*2-1));tx(c,'4 hallazgos',xd,53,'14px '+SANS,M,'right',1-cl(b*2));tx(c,'3 corregidos, 1 parcial',xd,53,'14px '+SANS,M,'right',pa(t,6.4,7.6)*(1-pa(t,13,14.6)));
 fl.forEach((f,i)=>{const y=108+i*66,v=pa(t,2+i*1.1,4+i*1.1)*(1-pa(t,13,14.6)),l=(A-60)*.62*f[5];c.fillStyle='rgba(255,255,255,.06)';c.fillRect(x,y-25,A-60,1);tx(c,f[0],x,y,'500 15px '+SANS,T);
  rr(c,x,y+20,l,4,2,'#303038');rr(c,x,y+20,l*mez(1,f[6],v),4,2,f[2],1-v);rr(c,x,y+20,l*mez(1,f[6],v),4,2,f[4],v);const k1=f[2]===R?RS:f[2];sev(c,f[1],xd,y+21,k1,1-cl(v*2));sev(c,f[3],xd,y+21,f[4],cl(v*2-1))});funde(c,0,0,0,70)}};

const quieto=matchMedia('(prefers-reduced-motion: reduce)').matches,lz=[...document.querySelectorAll('canvas[data-g]')].map(e=>({e,g:Q[e.dataset.g],ver:false,t:0}));
const pinta=(o,t)=>{const D=Math.min(devicePixelRatio||1,2),w=o.e.clientWidth,L=o.g.w||W;if(!w)return;const pw=Math.round(w*D),ph=Math.round(w*H/L*D);if(o.e.width!==pw||o.e.height!==ph){o.e.width=pw;o.e.height=ph}const c=o.e.getContext('2d');c.setTransform(pw/L,0,0,ph/H,-(o.g.x0||0)*pw/L,0);c.clearRect(0,0,W,H);o.g.d(c,t)};
const io=new IntersectionObserver(r=>r.forEach(q=>{const o=lz.find(k=>k.e===q.target);o.ver=q.isIntersecting;if(quieto)pinta(o,o.g.q)}));lz.forEach(o=>io.observe(o.e));
 if(quieto)document.fonts.ready.then(()=>lz.forEach(o=>pinta(o,o.g.q)));else{let u=0;const bu=ts=>{const d=Math.min(.1,(ts-u)/1000);u=ts;lz.forEach(o=>{if(o.ver){o.t=(o.t+d)%o.g.T;pinta(o,o.t)}});requestAnimationFrame(bu)};requestAnimationFrame(bu)}
}
