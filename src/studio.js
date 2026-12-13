/* ---------- studio: real 3D ingredients rendered to sprites ---------- */
function n3f(seed){
 const h=(x,y,z)=>{let n=Math.imul(x,374761393)^Math.imul(y,668265263)^Math.imul(z,1274126177)^Math.imul(seed,2246822519);n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967296;};
 const s=t=>t*t*(3-2*t),L=(a,b,t)=>a+(b-a)*t;
 const v=(x,y,z)=>{const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),u=s(x-X),w=s(y-Y),q=s(z-Z);
  return L(L(L(h(X,Y,Z),h(X+1,Y,Z),u),L(h(X,Y+1,Z),h(X+1,Y+1,Z),u),w),L(L(h(X,Y,Z+1),h(X+1,Y,Z+1),u),L(h(X,Y+1,Z+1),h(X+1,Y+1,Z+1),u),w),q);};
 return(x,y,z,o=3)=>{let a=0,amp=.5,f=1,t=0;for(let i=0;i<o;i++){a+=v(x*f,y*f,z*f)*amp;t+=amp;f*=2.03;amp*=.5;}return a/t;};}
function chocSquareGeo(T,RB,BGU){const a=new RB(1,.24,1,4,.05),b=new RB(.8,.16,.8,6,.07);b.translate(0,.16,0);
 const g=BGU.mergeGeometries([a,b]);g.computeVertexNormals();return g;}
function chocMat(T,dark){return new T.MeshPhysicalMaterial({color:dark?0x1f0e07:0x3a1b0e,roughness:.38,clearcoat:.3,clearcoatRoughness:.32,envMapIntensity:.45,sheen:.2,sheenColor:new T.Color(0x8a5a40),sheenRoughness:.55});}
function makeStudio(T,RoomEnvironment,RoundedBoxGeometry,BGU){
 const SZ=768,OUT=512,D=Math.PI/180;
 const cvs=document.createElement('canvas');cvs.width=cvs.height=SZ;
 const r=new T.WebGLRenderer({canvas:cvs,antialias:true,alpha:true,preserveDrawingBuffer:true});
 r.setPixelRatio(1);r.setSize(SZ,SZ,false);r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.0;r.setClearColor(0,0);
 r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
 const sc=new T.Scene(),pm=new T.PMREMGenerator(r);sc.environment=pm.fromScene(new RoomEnvironment(),.04).texture;
 const key=new T.DirectionalLight(0xfff0e0,2.8);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0003;key.shadow.normalBias=.015;
 const fill=new T.DirectionalLight(0xdfe8ff,.6),rim=new T.DirectionalLight(0xffffff,2.4);
 sc.add(key,key.target,fill,rim,new T.AmbientLight(0xffffff,.1));
 const cam=new T.PerspectiveCamera(24,1,.1,100);
 const V=(x,y,z)=>new T.Vector3(x,y,z),C=c=>new T.Color(c);
 function disp(g,fn){const p=g.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);fn(v,i);p.setXYZ(i,v.x,v.y,v.z);}g.computeVertexNormals();return g;}
 function tex(c,srgb=true,rep){const t=new T.CanvasTexture(c);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;}return t;}
 function noiseCanvas(w,h,sc,o,seed,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),id=x.createImageData(w,h),N=n3f(seed);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=N(i/w*sc,j/h*sc,seed*.37,o),k=(j*w+i)*4,c3=fn(v,i,j);id.data[k]=c3[0];id.data[k+1]=c3[1];id.data[k+2]=c3[2];id.data[k+3]=255;}x.putImageData(id,0,0);return c;}
 const lerpC=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),lin=c=>c.map(v=>Math.pow(v,2.2));
 const shadowAll=o=>{o.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true;}});return o;};
 const fineBump=tex(noiseCanvas(256,256,40,3,3,v=>[v*255,v*255,v*255]),false,true);

 /* blueberry */
 const berryMap=tex(noiseCanvas(512,256,9,4,11,v=>lerpC([14,17,40],[44,54,104],Math.pow(v,1.5))),true);
 function blueberry(seed){const N=n3f(seed),g=new T.SphereGeometry(1,72,54);
  disp(g,v=>{v.multiplyScalar(1+(N(v.x*2.5,v.y*2.5,v.z*2.5)-.5)*.07);v.y*=.84;const top=Math.max(0,(v.y-.55)/.29);v.y-=top*top*.16;});
  const grp=new T.Group();grp.add(new T.Mesh(g,new T.MeshPhysicalMaterial({map:berryMap,roughness:.6,sheen:.75,sheenColor:C(0x5b6a98),sheenRoughness:.5,bumpMap:fineBump,bumpScale:.4,clearcoat:.08})));
  const cm=new T.MeshStandardMaterial({color:0x1b1428,roughness:.85});
  const disc=new T.Mesh(new T.CylinderGeometry(.19,.14,.08,14),cm);disc.position.y=.66;grp.add(disc);
  for(let i=0;i<5;i++){const a=i/5*Math.PI*2,s=new T.Mesh(new T.ConeGeometry(.075,.22,4),cm);s.position.set(Math.cos(a)*.16,.73,Math.sin(a)*.16);s.quaternion.setFromUnitVectors(V(0,1,0),V(Math.cos(a)*.9,.45,Math.sin(a)*.9).normalize());grp.add(s);}
  return shadowAll(grp);}
 /* raspberry */
 function raspberry(){const grp=new T.Group(),pts=[],n=130;
  for(let i=0;i<n;i++){const y=1-2*(i+.5)/n,rr=Math.sqrt(1-y*y),ph=i*2.39996;pts.push(V(Math.cos(ph)*rr,y,Math.sin(ph)*rr));}
  const keep=pts.filter(p=>p.y>-.55),dm=new T.MeshPhysicalMaterial({color:0xffffff,roughness:.2,clearcoat:1,clearcoatRoughness:.12,sheen:.7,sheenColor:C(0xff7d9c),sheenRoughness:.35});
  const im=new T.InstancedMesh(new T.SphereGeometry(1,22,16),dm,keep.length),M=new T.Matrix4(),Q=new T.Quaternion(),S=V(1,1,1),R=rng(77),col=new T.Color();
  keep.forEach((p,i)=>{const taper=1-.12*(p.y+.5);const pos=V(p.x*.74*taper,p.y*.9,p.z*.74*taper);const s=.18+R()*.035;
   M.compose(pos,Q.setFromUnitVectors(V(0,1,0),p),S.set(s,s*1.15,s));im.setMatrixAt(i,M);col.set(0xc2143f).lerp(C(0x7c0822),Math.min(1,Math.max(0,-p.y*.5+.15+R()*.3)));im.setColorAt(i,col);});
  grp.add(im);const core=new T.Mesh(new T.SphereGeometry(.7,32,24),new T.MeshStandardMaterial({color:0x4d0514,roughness:.7}));core.scale.set(1,1.2,1);grp.add(core);
  return shadowAll(grp);}
 /* chocolate chunk */
 function chunk(seed,w,h,d,dark){const N=n3f(seed);let g=new T.BoxGeometry(w,h,d,28,12,24);g.deleteAttribute('normal');g.deleteAttribute('uv');g=BGU.mergeVertices(g);
  const rr=Math.min(w,h,d)*.16;
  disp(g,v=>{const inner=V(Math.max(-w/2+rr,Math.min(w/2-rr,v.x)),Math.max(-h/2+rr,Math.min(h/2-rr,v.y)),Math.max(-d/2+rr,Math.min(d/2-rr,v.z)));const off=v.clone().sub(inner);if(off.lengthSq()>0)off.setLength(rr);v.copy(inner.add(off));
   const side=1-Math.pow(Math.min(1,Math.abs(v.y)/(h/2)),3),dir=V(v.x/w,0,v.z/d).normalize();
   v.addScaledVector(dir,(N(v.x*2.4+seed,v.y*3,v.z*2.4)-.5)*.5*Math.min(w,d)*side);
   v.addScaledVector(dir,(N(v.x*9,v.y*9,v.z*9+seed)-.5)*.05*Math.min(w,d)*side);
   v.y+=(N(v.x*1.4,seed,v.z*1.4)-.5)*.12*h+(N(v.x*12,seed*2,v.z*12)-.5)*.012;});
  const m=new T.MeshPhysicalMaterial({color:dark?0x1f0f08:0x3a1c0f,roughness:.42,clearcoat:.5,clearcoatRoughness:.28,sheen:.25,sheenColor:C(0x8a5a40),sheenRoughness:.6});
  return shadowAll(new T.Mesh(g,m));}
 /* peanut */
 function peanut(seed,half){const N=n3f(seed),g=new T.SphereGeometry(1,56,40),p=g.attributes.position,cols=[];
  const skin=[[.74,.47,.22],[.89,.66,.4]],flat=[.96,.84,.62];
  for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const back=z<0;y*=.6;z*=.58;y+=.1*x*x-.05;const tip=Math.max(0,(x-.72)/.28);y+=tip*.05;z+=tip*.03;
   const n=N(x*3,y*3,z*3);const k=1+(n-.5)*.05;x*=k;y*=k;z*=k;if(half&&back)z*=.1;p.setXYZ(i,x,y,z);
   const sp=N(x*14,y*14,z*14);let c=lerpC(skin[0],skin[1],Math.min(1,Math.max(0,n*1.4-.2)));if(sp>.68)c=lerpC(c,[.45,.25,.1],.55);if(half&&back)c=flat;cols.push(...lin(c));}
  g.setAttribute('color',new T.Float32BufferAttribute(cols,3));g.computeVertexNormals();
  return shadowAll(new T.Mesh(g,new T.MeshPhysicalMaterial({vertexColors:true,roughness:.48,clearcoat:.35,clearcoatRoughness:.4,bumpMap:fineBump,bumpScale:.6})));}
 /* salted caramel */
 function caramel(){const grp=new T.Group(),N=n3f(9);let g=new RoundedBoxGeometry(1,1,1,10,.17);
  disp(g,v=>{v.addScaledVector(v.clone().normalize(),(N(v.x*2.6,v.y*2.6,v.z*2.6)-.5)*.06);});
  disp(g,v=>{if(v.y>.3)v.y+=.05*(1-Math.min(1,(v.x*v.x+v.z*v.z)*3));v.y*=.92;});
  const m=new T.MeshPhysicalMaterial({color:0x8a420c,roughness:.2,clearcoat:1,clearcoatRoughness:.08,emissive:C(0x3a1402),emissiveIntensity:.5,sheen:.4,sheenColor:C(0xffb860),sheenRoughness:.3,bumpMap:fineBump,bumpScale:.25});
  grp.add(new T.Mesh(g,m));
  const sm=new T.MeshPhysicalMaterial({color:0xffffff,roughness:.08,clearcoat:1,clearcoatRoughness:0,envMapIntensity:1.6,sheen:.4,sheenColor:C(0xdbe8ff)});
  const R=rng(31);for(let i=0;i<20;i++){const s=new T.Mesh(new T.OctahedronGeometry(1,0),sm),sz=.03+R()*.05;s.scale.set(sz,sz*.5,sz*.85);s.rotation.set(R()*.5,R()*3,R()*.5);
   if(i<15)s.position.set((R()-.5)*.74,.52+R()*.02,(R()-.5)*.74);else{const a=R()*6.28,d=.68+R()*.12;s.position.set(Math.cos(a)*d,-.44,Math.sin(a)*d);}grp.add(s);}
  return shadowAll(grp);}
 /* mint leaf */
 function leafCanvases(){const W=320,H=520,c=document.createElement('canvas'),b=document.createElement('canvas');c.width=b.width=W;c.height=b.height=H;const x=c.getContext('2d'),y=b.getContext('2d');
  const half=t=>Math.sin(Math.PI*Math.pow(t,.82))*W*.47*(1-.18*t);
  const outline=ctx=>{ctx.beginPath();ctx.moveTo(W/2,H*.02);const n=90;for(let i=1;i<=n;i++){const t=i/n,saw=((i%6)/6)*W*.025*Math.sin(Math.PI*t);ctx.lineTo(W/2+half(t)+saw,H*.02+t*H*.96);}for(let i=n;i>=0;i--){const t=i/n,saw=((i%6)/6)*W*.025*Math.sin(Math.PI*t);ctx.lineTo(W/2-half(t)-saw,H*.02+t*H*.96);}ctx.closePath();};
  outline(x);x.save();x.clip();let g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#3f9a3c');g.addColorStop(.5,'#257a33');g.addColorStop(1,'#14501f');x.fillStyle=g;x.fillRect(0,0,W,H);
  const N=n3f(4);const id=x.getImageData(0,0,W,H);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=(j*W+i)*4,v=(N(i/30,j/30,1,3)-.5)*34;id.data[k]+=v*.6;id.data[k+1]+=v;id.data[k+2]+=v*.5;}x.putImageData(id,0,0);
  const veins=(ctx,col,lw)=>{ctx.strokeStyle=col;ctx.lineCap='round';ctx.lineWidth=lw*1.8;ctx.beginPath();ctx.moveTo(W/2,H*.03);ctx.quadraticCurveTo(W*.52,H*.5,W/2,H*.97);ctx.stroke();ctx.lineWidth=lw;
   for(let i=1;i<8;i++){const t=i/8.5,yy=H*(.05+t*.85),hw=half(t)*.92;for(const s of[-1,1]){ctx.beginPath();ctx.moveTo(W/2,yy+H*.06);ctx.quadraticCurveTo(W/2+s*hw*.45,yy+H*.02,W/2+s*hw,yy-H*.05);ctx.stroke();}}};
  veins(x,'rgba(170,230,150,.45)',3);x.restore();
  y.fillStyle='#000';y.fillRect(0,0,W,H);outline(y);y.fillStyle='#9a9a9a';y.fill();y.save();outline(y);y.clip();y.filter='blur(2px)';veins(y,'#3a3a3a',5);y.filter='none';
  const id2=y.getImageData(0,0,W,H);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const k=(j*W+i)*4,v=(N(i/9,j/9,7,2)-.5)*40;id2.data[k]+=v;id2.data[k+1]+=v;id2.data[k+2]+=v;}y.putImageData(id2,0,0);y.restore();
  return[c,b];}
 const[leafC,leafB]=leafCanvases(),leafMap=tex(leafC),leafBump=tex(leafB,false);
 function leaf(seed){const g=new T.PlaneGeometry(1,1.62,20,32),N=n3f(seed);disp(g,v=>{v.z=.3*Math.pow(Math.abs(v.x)*2,1.6)-.22*Math.pow((v.y+.81)/1.62,2)+(N(v.x*3,v.y*3,seed)-.5)*.05;});
  const m=new T.MeshPhysicalMaterial({map:leafMap,alphaTest:.5,side:T.DoubleSide,roughness:.5,sheen:.15,sheenColor:C(0xb8f0b0),sheenRoughness:.6,bumpMap:leafBump,bumpScale:3,clearcoat:.12,envMapIntensity:.55,color:0xb8d8b0,clearcoatRoughness:.45});
  const mesh=new T.Mesh(g,m);mesh.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:leafMap,alphaTest:.5});return shadowAll(mesh);}
 /* strawberry half */
 const PROF=[[0,.5],[.2,.53],[.4,.49],[.53,.36],[.585,.16],[.56,-.06],[.47,-.3],[.33,-.52],[.16,-.68],[.04,-.76],[0,-.77]];
 function strawSkin(){const W=1024,H=512,c=document.createElement('canvas'),b=document.createElement('canvas');c.width=b.width=W;c.height=b.height=H;const x=c.getContext('2d'),y=b.getContext('2d');
  let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#e45a4a');g.addColorStop(.12,'#d0182c');g.addColorStop(.7,'#b80d22');g.addColorStop(1,'#c8162a');x.fillStyle=g;x.fillRect(0,0,W,H);y.fillStyle='#808080';y.fillRect(0,0,W,H);
  const R=rng(8);for(let row=1;row<15;row++){const v=row/15*H,n=Math.round(26*Math.sin(Math.PI*Math.min(.98,row/15+.1)))+6;for(let i=0;i<n;i++){const u=(i+(row%2)*.5)/n*W+(R()-.5)*8,vv=v+(R()-.5)*6;
   x.fillStyle='rgba(110,0,15,.45)';x.beginPath();x.ellipse(u,vv,9,7,0,0,7);x.fill();x.fillStyle=R()<.3?'#c9b04a':'#e8cf64';x.beginPath();x.ellipse(u,vv,4,5.5,0,0,7);x.fill();x.fillStyle='rgba(255,255,255,.6)';x.beginPath();x.arc(u-1.2,vv-2,1.2,0,7);x.fill();
   y.fillStyle='#3a3a3a';y.beginPath();y.ellipse(u,vv,10,8,0,0,7);y.fill();y.fillStyle='#b8b8b8';y.beginPath();y.ellipse(u,vv,4,5.5,0,0,7);y.fill();}}
  y.filter='blur(1.5px)';y.drawImage(b,0,0);return[c,b];}
 function strawFlesh(){const W=640,H=720,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  const X=a=>W/2+a/.6*W/2,Y=b=>(.55-b)/1.33*H;const path=k=>{x.beginPath();PROF.forEach(([a,b],i)=>{const px=W/2+(X(a)-W/2)*k,py=Y(b*k+(1-k)*-.1);i?x.lineTo(px,py):x.moveTo(px,py);});for(let i=PROF.length-1;i>=0;i--){const[a,b]=PROF[i];x.lineTo(W/2-(X(a)-W/2)*k,Y(b*k+(1-k)*-.1));}x.closePath();};
  path(1);x.fillStyle='#c4102a';x.fill();
  path(.9);let g=x.createRadialGradient(W/2,Y(.05),10,W/2,Y(-.05),W*.55);g.addColorStop(0,'#ffc4c4');g.addColorStop(.18,'#ff7b88');g.addColorStop(.5,'#e8344d');g.addColorStop(1,'#bd0f28');x.fillStyle=g;x.fill();
  x.save();path(.9);x.clip();x.strokeStyle='rgba(255,236,236,.32)';x.lineWidth=2;for(let i=0;i<46;i++){const a=i/46*Math.PI*2;x.beginPath();x.moveTo(W/2,Y(.02));x.quadraticCurveTo(W/2+Math.cos(a)*W*.2,Y(.02)+Math.sin(a)*H*.2,W/2+Math.cos(a)*W*.6,Y(.02)+Math.sin(a)*H*.6);x.stroke();}
  g=x.createRadialGradient(W/2,Y(.0),4,W/2,Y(.0),W*.2);g.addColorStop(0,'rgba(255,236,232,.75)');g.addColorStop(1,'rgba(255,220,220,0)');x.fillStyle=g;x.beginPath();x.ellipse(W/2,Y(.06),W*.06,H*.26,0,0,7);x.fill();x.restore();
  const R=rng(3);for(let i=0;i<40;i++){const t=R(),k=Math.floor(t*(PROF.length-1)),f=t*(PROF.length-1)-k,a=PROF[k][0]+(PROF[k+1][0]-PROF[k][0])*f,b=PROF[k][1]+(PROF[k+1][1]-PROF[k][1])*f,s=R()<.5?-1:1;
   x.fillStyle='#f0d46a';x.beginPath();x.ellipse(W/2+s*(X(a)-W/2)*.95,Y(b*.95-.005),3,4,0,0,7);x.fill();}
  return c;}
 const[skC,skB]=strawSkin(),skinMap=tex(skC),skinBump=tex(skB,false),fleshMap=tex(strawFlesh());
 function strawberryHalf(){const grp=new T.Group();
  const shell=new T.LatheGeometry(PROF.map(([a,b])=>new T.Vector2(a,b)),72,Math.PI/2,Math.PI);
  grp.add(new T.Mesh(shell,new T.MeshPhysicalMaterial({map:skinMap,bumpMap:skinBump,bumpScale:2.5,roughness:.2,clearcoat:1,clearcoatRoughness:.08,side:T.DoubleSide,sheen:.3,sheenColor:C(0xff8080)})));
  const sh=new T.Shape();PROF.forEach(([a,b],i)=>i?sh.lineTo(a,b):sh.moveTo(a,b));for(let i=PROF.length-1;i>=0;i--)sh.lineTo(-PROF[i][0],PROF[i][1]);
  const fg=new T.ShapeGeometry(sh,40);{const uv=fg.attributes.uv,p=fg.attributes.position;for(let i=0;i<p.count;i++)uv.setXY(i,(p.getX(i)+.6)/1.2,(p.getY(i)+.78)/1.33);}
  const face=new T.Mesh(fg,new T.MeshPhysicalMaterial({map:fleshMap,roughness:.32,clearcoat:.7,clearcoatRoughness:.15,sheen:.35,sheenColor:C(0xffd0d0),bumpMap:fineBump,bumpScale:.4}));face.position.z=.002;grp.add(face);
  const gm=new T.MeshPhysicalMaterial({map:leafMap,alphaTest:.5,side:T.DoubleSide,roughness:.5,sheen:.3,sheenColor:C(0xb8ffa0),color:0x9ad07a});const R=rng(12);
  for(let i=0;i<8;i++){const a=Math.PI*(i/7),sg=new T.PlaneGeometry(.2,.42,4,10);disp(sg,v=>{v.z=.12*Math.pow((v.y+.21)/.42,2)+.04*Math.abs(v.x)*5;});sg.translate(0,.2,0);
   const s=new T.Mesh(sg,gm);s.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:leafMap,alphaTest:.5});const dir=V(Math.cos(a),.35+R()*.3,-Math.sin(a)*.5).normalize();s.quaternion.setFromUnitVectors(V(0,1,0),dir);s.position.set(0,.5,-.03);grp.add(s);}
  const stem=new T.Mesh(new T.CylinderGeometry(.025,.04,.28,10),gm);stem.position.set(.02,.66,-.04);stem.rotation.z=-.25;grp.add(stem);
  return shadowAll(grp);}
 /* oat bar chunk (intro) */
 function barChunk(seed){const N=n3f(seed),w=1.2,h=.55,d=.9;let g=new T.BoxGeometry(w,h,d,26,12,20);g.deleteAttribute('normal');g.deleteAttribute('uv');g=BGU.mergeVertices(g);const rr=.14,p=g.attributes.position,cols=[];
  disp(g,v=>{const inner=V(Math.max(-w/2+rr,Math.min(w/2-rr,v.x)),Math.max(-h/2+rr,Math.min(h/2-rr,v.y)),Math.max(-d/2+rr,Math.min(d/2-rr,v.z)));const off=v.clone().sub(inner);if(off.lengthSq()>0)off.setLength(rr);v.copy(inner.add(off));
   v.addScaledVector(v.clone().normalize(),(N(v.x*4+seed,v.y*4,v.z*4)-.5)*.14+(N(v.x*14,v.y*14,v.z*14)-.5)*.04);});
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),n=N(x*5,y*5,z*5,3);cols.push(...lin(lerpC([.34,.2,.09],[.56,.36,.17],n)));}
  g.setAttribute('color',new T.Float32BufferAttribute(cols,3));
  const grp=new T.Group();grp.add(new T.Mesh(g,new T.MeshPhysicalMaterial({vertexColors:true,roughness:.78,sheen:.4,sheenColor:C(0xffe8c0),bumpMap:fineBump,bumpScale:1.5})));
  const R=rng(seed),om=new T.MeshPhysicalMaterial({color:0xb8955a,roughness:.7,sheen:.5,sheenColor:C(0xfff0d0)}),og=new T.SphereGeometry(1,12,8);
  for(let i=0;i<46;i++){const o=new T.Mesh(og,om),top=i<26;const sx=.035+R()*.025;o.scale.set(sx,.014,sx*.62);if(top)o.position.set((R()-.5)*w*.9,h/2+.04,(R()-.5)*d*.9);else o.position.set((R()-.5)*w*.95,(R()-.5)*h*.8,d/2+.05);o.rotation.set(top?(R()-.5)*.5:Math.PI/2+(R()-.5)*.5,R()*3,(R()-.5)*.4);grp.add(o);}
  for(let i=0;i<4;i++){const b=new T.Mesh(new T.SphereGeometry(.07,16,12),new T.MeshPhysicalMaterial({color:0x4a1f4f,roughness:.35,clearcoat:.6}));b.position.set((R()-.5)*w*.8,h/2-.02,(R()-.5)*d*.8);grp.add(b);}
  return shadowAll(grp);}

 /* chocolate tablet piece */
 const sqGeo=chocSquareGeo(T,RoundedBoxGeometry,BGU);
 function tablet(cols,rows,dark,missing=[]){const grp=new T.Group(),m=chocMat(T,dark);
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){if(missing.includes(i+','+j))continue;const q=new T.Mesh(sqGeo,m);q.position.set((i-(cols-1)/2)*1.02,0,(j-(rows-1)/2)*1.02);grp.add(q);}
  return shadowAll(grp);}
 /* whole strawberry dipped in chocolate */
 function dipSkin(){const[c,b]=strawSkin(),x=c.getContext('2d'),y=b.getContext('2d'),W=c.width,H=c.height;
  const edge=u=>H*.52+Math.sin(u/W*Math.PI*6)*H*.025+Math.sin(u/W*Math.PI*14+1)*H*.012;
  const path=ctx=>{ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(W,0);for(let u=W;u>=0;u-=8){let e=edge(u);const d=Math.max(0,Math.sin(u/W*Math.PI*9+2));e+=Math.pow(d,14)*H*.09;ctx.lineTo(u,e);}ctx.closePath();};
  path(x);let g=x.createLinearGradient(0,0,0,H*.6);g.addColorStop(0,'#1e0d06');g.addColorStop(.7,'#3a1c0e');g.addColorStop(1,'#4d2715');x.fillStyle=g;x.fill();
  x.save();path(x);x.clip();x.strokeStyle='rgba(255,215,190,.22)';x.lineWidth=10;x.filter='blur(6px)';x.beginPath();x.moveTo(0,H*.3);x.bezierCurveTo(W*.3,H*.24,W*.6,H*.36,W,H*.28);x.stroke();x.filter='none';x.restore();
  path(y);y.fillStyle='#808080';y.fill();return[c,b];}
 const[dsC,dsB]=dipSkin(),dipMap=tex(dsC),dipBump=tex(dsB,false);
 function dipped(){const grp=new T.Group(),g=new T.LatheGeometry(PROF.map(([a,b])=>new T.Vector2(a,b)),96),uv=g.attributes.uv,N=n3f(21);
  disp(g,(v,i)=>{const vv=uv.getY(i);const n=N(v.x*3,v.y*3,v.z*3);v.x*=1+(n-.5)*.08;v.z*=1+(n-.5)*.08;if(vv>.48){v.x*=1.025;v.z*=1.025;}});
  grp.add(new T.Mesh(g,new T.MeshPhysicalMaterial({map:dipMap,bumpMap:dipBump,bumpScale:2.5,roughness:.22,clearcoat:1,clearcoatRoughness:.1,sheen:.25,sheenColor:C(0xff9090)})));
  const gm=new T.MeshPhysicalMaterial({map:leafMap,alphaTest:.5,side:T.DoubleSide,roughness:.5,sheen:.3,sheenColor:C(0xb8ffa0),color:0x9ad07a}),R=rng(19);
  for(let i=0;i<9;i++){const a=i/9*Math.PI*2,sg=new T.PlaneGeometry(.2,.4,4,10);disp(sg,v=>{v.z=.12*Math.pow((v.y+.2)/.4,2);});sg.translate(0,.19,0);
   const sp=new T.Mesh(sg,gm);sp.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:leafMap,alphaTest:.5});const dir=V(Math.cos(a),.2+R()*.3,Math.sin(a)).normalize();sp.quaternion.setFromUnitVectors(V(0,1,0),dir);sp.position.set(0,.5,0);grp.add(sp);}
  const stem=new T.Mesh(new T.CylinderGeometry(.03,.045,.3,10),gm.clone());stem.material.map=null;stem.material.alphaTest=0;stem.material.color.set(0x4c8a35);stem.position.set(.02,.66,0);stem.rotation.z=-.2;grp.add(stem);
  return shadowAll(grp);}

 /* compositions */
 const place=(o,p,rot=[0,0,0],s=1)=>{o.position.set(...p);o.rotation.set(...rot);o.scale.setScalar(s);return o;};
 const comps=[
  ()=>{const g=new T.Group();g.add(place(tablet(3,2,false),[-.2,-.35,-.9],[.4,.35,.12],.55));const lf=leaf(2);place(lf,[.95,.85,-.5],[-.3,-.2,-.9],.62);g.add(lf);g.add(place(raspberry(),[.45,.12,-.15],[.55,.3,-.5],.95));
   g.add(place(blueberry(1),[-.62,-.05,.15],[.2,0,.15],.56));g.add(place(blueberry(2),[-.05,-.62,.55],[.5,1,-.2],.5));g.add(place(blueberry(3),[-.95,.6,-.35],[-.3,2,.3],.44));return g;},
  ()=>{const g=new T.Group();g.add(place(tablet(3,2,false,['2,1']),[-.15,.1,-.4],[.38,.45,.2],.62));g.add(place(chunk(2,.95,.42,.8,false),[.75,-.45,.3],[-.25,1.2,.15]));g.add(place(chunk(3,.7,.36,.6,false),[-.7,-.62,.55],[.5,-.4,-.3]));
   g.add(place(peanut(1,false),[.7,.5,.15],[0,.2,-.5],.4));g.add(place(peanut(2,true),[.12,-.35,.8],[.25,0,.6],.38));g.add(place(peanut(3,false),[1.15,.05,-.2],[.3,-.6,1.2],.36));g.add(place(peanut(4,true),[-1.1,-.05,.3],[.2,.3,-.9],.36));g.add(place(peanut(5,false),[.15,-.95,.4],[0,.9,.3],.34));return g;},
  ()=>{const g=new T.Group();g.add(place(tablet(2,2,false),[0,-.42,0],[.12,.62,0],.75));g.add(place(caramel(),[0,.28,0],[.05,.75,0],.82));return g;},
  ()=>{const g=new T.Group();g.add(place(leaf(5),[-.38,.55,-.2],[-.25,.25,.55],.95));g.add(place(leaf(6),[.38,.6,-.25],[-.25,-.25,-.55],.9));g.add(place(leaf(7),[0,.72,0],[-.35,0,-.05],1.05));
   g.add(place(tablet(2,2,true),[0,-.55,.1],[.32,.5,.1],.62));g.add(place(chunk(5,.7,.32,.55,true),[.7,-.75,.45],[.3,-.7,-.2]));g.add(place(chunk(6,.5,.28,.4,true),[-.72,-.82,.55],[.6,1.3,.3]));return g;},
  ()=>{const g=new T.Group();g.add(place(tablet(2,2,false),[.35,-.55,-.6],[.4,-.4,.1],.55));g.add(place(dipped(),[.32,.1,-.1],[.15,.4,-.55],1.05));g.add(place(strawberryHalf(),[-.55,-.2,.45],[.1,-.45,.18],.82));return g;}];
 function crop(src){const x=src.getContext('2d'),d=x.getImageData(0,0,OUT,OUT).data;let a=OUT,b=OUT,c=0,e=0;
  for(let j=0;j<OUT;j++)for(let i=0;i<OUT;i++)if(d[(j*OUT+i)*4+3]>8){if(i<a)a=i;if(i>c)c=i;if(j<b)b=j;if(j>e)e=j;}
  if(c<a)return src;const w=c-a+1,h=e-b+1,s=Math.max(w,h)*1.06,o=document.createElement('canvas');o.width=o.height=OUT;o.getContext('2d').drawImage(src,a,b,w,h,(OUT-w*OUT/s)/2,(OUT-h*OUT/s)/2,w*OUT/s,h*OUT/s);return o;}
 function shot(grp,elev=.5){sc.add(grp);grp.updateMatrixWorld(true);const sph=new T.Box3().setFromObject(grp).getBoundingSphere(new T.Sphere()),R=sph.radius;
  const dist=R*1.02/Math.sin(cam.fov*D/2);cam.position.copy(sph.center).addScaledVector(V(0,elev,1).normalize(),dist);cam.lookAt(sph.center);cam.near=dist/20;cam.far=dist*5;cam.updateProjectionMatrix();
  key.position.copy(sph.center).addScaledVector(V(-.5,1,.75).normalize(),R*6);key.target.position.copy(sph.center);const kc=key.shadow.camera;kc.left=kc.bottom=-R*1.3;kc.right=kc.top=R*1.3;kc.near=R*2;kc.far=R*12;kc.updateProjectionMatrix();
  fill.position.copy(sph.center).add(V(3,.8,2));rim.position.copy(sph.center).add(V(1.4,2.2,-3));
  r.render(sc,cam);const o=document.createElement('canvas');o.width=o.height=OUT;o.getContext('2d').drawImage(cvs,0,0,OUT,OUT);sc.remove(grp);return crop(o);}
 const bits=comps.map(f=>shot(f()));
 const chunks=[shot(tablet(2,2,false),.9),shot(tablet(3,2,true,['0,1']),.9),shot(tablet(2,1,false),.9)];
 r.dispose();try{r.forceContextLoss();}catch(e){}
 return{bits,chunks};}
