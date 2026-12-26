(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var or={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},vi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},es=1e3,cc=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1008,f=1009,p=1010,m=1011,h=1012,g=1013,_=1014,v=1015,y=1016,b=1017,x=1018,S=1020,C=35902,w=35899,T=1021,E=1022,D=1023,ee=1026,O=1027,k=1028,A=1029,te=1030,j=1031,M=1033,N=33776,ne=33777,P=33778,F=33779,re=35840,I=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,et=36492,tt=36494,nt=36495,rt=36283,it=36284,at=36285,ot=36286,st=2300,L=2301,ct=2302,lt=2303,ut=2400,R=2401,dt=2402,z=3200,ft=`srgb`,B=`srgb-linear`,pt=`linear`,mt=`srgb`,ht=7680,gt=35044,_t=`300 es`,vt=2e3;function yt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var bt={};function xt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function St(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=St(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ct(...e){let t=e.join(` `);t in bt||(bt[t]=!0,V(...e))}var wt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Tt=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Et=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),en=1234567,tn=Math.PI/180,nn=180/Math.PI;function rn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Et[e&255]+Et[e>>8&255]+Et[e>>16&255]+Et[e>>24&255]+`-`+Et[t&255]+Et[t>>8&255]+`-`+Et[t>>16&15|64]+Et[t>>24&255]+`-`+Et[n&63|128]+Et[n>>8&255]+`-`+Et[n>>16&255]+Et[n>>24&255]+Et[r&255]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function an(e,t){return(e%t+t)%t}function on(e,t,n){return(1-n)*e+n*t}function sn(e){return 2**Math.floor(Math.log2(e))}function cn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ln(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function un(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=cn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var dn={DEG2RAD:tn,RAD2DEG:nn,generateUUID:rn,clamp:U,euclideanModulo:an,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:on,damp:function(e,t,n,r){return on(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(an(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(en=e);let t=en+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*tn},radToDeg:function(e){return e*nn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:sn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:V(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:un,denormalize:ln},W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pn.copy(this).projectOnVector(e),this.sub(pn)}reflect(e){return this.sub(pn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pn=new G,mn=new fn,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Ct(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(hn.makeScale(e,t)),this}rotate(e){return Ct(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(hn.makeRotation(-e)),this}translate(e,t){return Ct(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(hn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hn=new K,gn=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_n=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),q=function(){let e={enabled:!0,workingColorSpace:B,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=vn(e.r),e.g=vn(e.g),e.b=vn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=yn(e.r),e.g=yn(e.g),e.b=yn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?pt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[B]:{primaries:t,whitePoint:r,transfer:pt,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:t,whitePoint:r,transfer:mt,toXYZ:gn,fromXYZ:_n,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),e}();function vn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function yn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var bn,xn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{bn===void 0&&(bn=yt(`canvas`)),bn.width=e.width,bn.height=e.height;let t=bn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=bn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=yt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=vn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(vn(t[e]/255)*255):t[e]=vn(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Sn=0,Cn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sn++}),this.uuid=rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(wn(r[t].image)):e.push(wn(r[t]))}else e=wn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function wn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?xn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var Tn=0,En=new G,er=class e extends Tt{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=cc,i=cc,a=c,o=u,s=D,l=f,d=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tn++}),this.uuid=rn(),this.name=``,this.source=new Cn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=d,this.format=s,this.internalFormat=null,this.type=l,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(En).x}get height(){return this.source.getSize(En).y}get depth(){return this.source.getSize(En).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case es:e.x-=Math.floor(e.x);break;case cc:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case es:e.y-=Math.floor(e.y);break;case cc:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};er.DEFAULT_IMAGE=null,er.DEFAULT_MAPPING=300,er.DEFAULT_ANISOTROPY=1;var tr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=U(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nr=class extends Tt{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new tr(0,0,e,t),this.scissorTest=!1,this.viewport=new tr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new er({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Cn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},rr=class extends nr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ir=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=a,this.minFilter=a,this.wrapR=cc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ar=class extends rr{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new ir(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},e=class extends er{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=a,this.minFilter=a,this.wrapR=cc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},sr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/cr.setFromMatrixColumn(e,0).length(),i=1/cr.setFromMatrixColumn(e,1).length(),a=1/cr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ur,e,dr)}lookAt(e,t,n){let r=this.elements;return mr.subVectors(e,t),mr.lengthSq()===0&&(mr.z=1),mr.normalize(),fr.crossVectors(n,mr),fr.lengthSq()===0&&(Math.abs(n.z)===1?mr.x+=1e-4:mr.z+=1e-4,mr.normalize(),fr.crossVectors(n,mr)),fr.normalize(),pr.crossVectors(mr,fr),r[0]=fr.x,r[4]=pr.x,r[8]=mr.x,r[1]=fr.y,r[5]=pr.y,r[9]=mr.y,r[2]=fr.z,r[6]=pr.z,r[10]=mr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],O=r[2],k=r[6],A=r[10],te=r[14],j=r[3],M=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*O+c*j,i[4]=a*S+o*E+s*k+c*M,i[8]=a*C+o*D+s*A+c*N,i[12]=a*w+o*ee+s*te+c*ne,i[1]=l*x+u*T+d*O+f*j,i[5]=l*S+u*E+d*k+f*M,i[9]=l*C+u*D+d*A+f*N,i[13]=l*w+u*ee+d*te+f*ne,i[2]=p*x+m*T+h*O+g*j,i[6]=p*S+m*E+h*k+g*M,i[10]=p*C+m*D+h*A+g*N,i[14]=p*w+m*ee+h*te+g*ne,i[3]=_*x+v*T+y*O+b*j,i[7]=_*S+v*E+y*k+b*M,i[11]=_*C+v*D+y*A+b*N,i[15]=_*w+v*ee+y*te+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,ee=d*g-f*h,O=_*ee-v*D+y*E+b*T-x*w+S*C;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/O;return e[0]=(o*ee-s*D+c*E)*k,e[1]=(r*D-n*ee-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*ee-c*w)*k,e[5]=(t*ee-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=cr.set(r[0],r[1],r[2]).length(),o=cr.set(r[4],r[5],r[6]).length(),s=cr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),lr.copy(this);let c=1/a,l=1/o,u=1/s;return lr.elements[0]*=c,lr.elements[1]*=c,lr.elements[2]*=c,lr.elements[4]*=l,lr.elements[5]*=l,lr.elements[6]*=l,lr.elements[8]*=u,lr.elements[9]*=u,lr.elements[10]*=u,t.setFromRotationMatrix(lr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cr=new G,lr=new sr,ur=new G(0,0,0),dr=new G(1,1,1),fr=new G,pr=new G,mr=new G,hr=new sr,gr=new fn,_r=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gr.setFromEuler(this),this.setFromQuaternion(gr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_r.DEFAULT_ORDER=`XYZ`;var vr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},yr=0,br=new G,xr=new fn,Sr=new sr,Cr=new G,wr=new G,Tr=new G,Er=new fn,ei=new G(1,0,0),ti=new G(0,1,0),ni=new G(0,0,1),ri={type:`added`},ii={type:`removed`},ai={type:`childadded`,child:null},oi={type:`childremoved`,child:null},si=!0,ci=!0,li=class e extends Tt{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yr++}),this.uuid=rn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new _r,r=new fn,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new sr},normalMatrix:{value:new K}}),this.matrix=new sr,this.matrixWorld=new sr,this.matrixAutoUpdate=si,this.matrixWorldAutoUpdate=ci,this.matrixWorldNeedsUpdate=!1,this.layers=new vr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(ei,e)}rotateY(e){return this.rotateOnAxis(ti,e)}rotateZ(e){return this.rotateOnAxis(ni,e)}translateOnAxis(e,t){return br.copy(e).applyQuaternion(this.quaternion),this.position.add(br.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ei,e)}translateY(e){return this.translateOnAxis(ti,e)}translateZ(e){return this.translateOnAxis(ni,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cr.copy(e):Cr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sr.lookAt(wr,Cr,this.up):Sr.lookAt(Cr,wr,this.up),this.quaternion.setFromRotationMatrix(Sr),r&&(Sr.extractRotation(r.matrixWorld),xr.setFromRotationMatrix(Sr),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?H(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ii),oi.child=e,this.dispatchEvent(oi),oi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ri),ai.child=e,this.dispatchEvent(ai),ai.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,e,Tr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Er,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),si}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),si=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ci}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ct(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ci=e}};li.DEFAULT_UP=new G(0,1,0);var ui=class extends li{constructor(){super(),this.isGroup=!0,this.type=`Group`}},di={type:`move`},fi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(di)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ui;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},mi={h:0,s:0,l:0},hi={h:0,s:0,l:0};function gi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,q.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=q.workingColorSpace){return this.r=e,this.g=t,this.b=n,q.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=q.workingColorSpace){if(e=an(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=gi(i,r,e+1/3),this.g=gi(i,r,e),this.b=gi(i,r,e-1/3)}return q.colorSpaceToWorking(this,r),this}setStyle(e,t=ft){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let n=pi[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vn(e.r),this.g=vn(e.g),this.b=vn(e.b),this}copyLinearToSRGB(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return q.workingToColorSpace(_i.copy(this),e),Math.round(U(_i.r*255,0,255))*65536+Math.round(U(_i.g*255,0,255))*256+Math.round(U(_i.b*255,0,255))}getHexString(e=ft){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=q.workingColorSpace){q.workingToColorSpace(_i.copy(this),t);let n=_i.r,r=_i.g,i=_i.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=q.workingColorSpace){return q.workingToColorSpace(_i.copy(this),t),e.r=_i.r,e.g=_i.g,e.b=_i.b,e}getStyle(e=ft){q.workingToColorSpace(_i.copy(this),e);let t=_i.r,n=_i.g,r=_i.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(hi),mi.s===0&&(mi.h=hi.h),hi.s===0&&(hi.h=mi.h);let n=on(mi.h,hi.h,t),r=on(mi.s,hi.s,t),i=on(mi.l,hi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_i=new J;J.NAMES=pi;var t=class extends li{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _r,this.environmentIntensity=1,this.environmentRotation=new _r,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new G,bi=new G,xi=new G,Si=new G,Ci=new G,wi=new G,Ti=new G,Ei=new G,ea=new G,ta=new G,na=new tr,ra=new tr,ia=new tr,aa=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yi.subVectors(e,t),r.cross(yi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){yi.subVectors(r,t),bi.subVectors(n,t),xi.subVectors(e,t);let a=yi.dot(yi),o=yi.dot(bi),s=yi.dot(xi),c=bi.dot(bi),l=bi.dot(xi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Si)!==null&&Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Si)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Si.x),s.addScaledVector(a,Si.y),s.addScaledVector(o,Si.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return na.setScalar(0),ra.setScalar(0),ia.setScalar(0),na.fromBufferAttribute(e,t),ra.fromBufferAttribute(e,n),ia.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(na,i.x),a.addScaledVector(ra,i.y),a.addScaledVector(ia,i.z),a}static isFrontFacing(e,t,n,r){return yi.subVectors(n,t),bi.subVectors(e,t),yi.cross(bi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),yi.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ci.subVectors(r,n),wi.subVectors(i,n),Ei.subVectors(e,n);let s=Ci.dot(Ei),c=wi.dot(Ei);if(s<=0&&c<=0)return t.copy(n);ea.subVectors(e,r);let l=Ci.dot(ea),u=wi.dot(ea);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ci,a);ta.subVectors(e,i);let f=Ci.dot(ta),p=wi.dot(ta);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(wi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ti.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ti,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ci,a).addScaledVector(wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oa=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ca.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ca.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ca.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ca):ca.fromBufferAttribute(r,t),ca.applyMatrix4(e.matrixWorld),this.expandByPoint(ca);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ca),ca.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ga),_a.subVectors(this.max,ga),ua.subVectors(e.a,ga),da.subVectors(e.b,ga),fa.subVectors(e.c,ga),!xa(ba,ua,da,fa,_a)))return!1;pa.subVectors(da,ua),ma.subVectors(fa,da),ha.subVectors(ua,fa);let t=[0,-pa.z,pa.y,0,-ma.z,ma.y,0,-ha.z,ha.y,pa.z,0,-pa.x,ma.z,0,-ma.x,ha.z,0,-ha.x,-pa.y,pa.x,0,-ma.y,ma.x,0,-ha.y,ha.x,0];return xa(t,ua,da,fa,_a)?(va.crossVectors(pa,ma),t=[va.x,va.y,va.z],xa(t,ua,da,fa,_a)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ca).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ca).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(sa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sa=[new G,new G,new G,new G,new G,new G,new G,new G],ca=new G,la=new oa,ua=new G,da=new G,fa=new G,pa=new G,ma=new G,ha=new G,ga=new G,_a=new G,va=new G,ya=new G,ba=[1,0,0,0,1,0,0,0,1];function xa(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ya.fromArray(e,a);let o=i.x*Math.abs(ya.x)+i.y*Math.abs(ya.y)+i.z*Math.abs(ya.z),s=t.dot(ya),c=n.dot(ya),l=r.dot(ya);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Sa=new G,Ca=new W,wa=0,Ta=class extends Tt{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gt,this.updateRanges=[],this.gpuType=v,this.version=0,this._normalizationScale=e===void 0?void 0:cn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ca.fromBufferAttribute(this,t),Ca.applyMatrix3(e),this.setXY(t,Ca.x,Ca.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix3(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyMatrix4(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.applyNormalMatrix(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sa.fromBufferAttribute(this,t),Sa.transformDirection(e),this.setXYZ(t,Sa.x,Sa.y,Sa.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ln(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?un(e,this.array):Math.round(e*t)}},Ea=class extends Ta{constructor(e,t,n){super(new Uint16Array(e),t,n)}},eo=class extends Ta{constructor(e,t,n){super(new Uint32Array(e),t,n)}},to=class extends Ta{constructor(e,t,n){super(new Float32Array(e),t,n)}},no=new oa,ro=new G,io=new G,ao=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?no.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ro.subVectors(e,this.center);let t=ro.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ro,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(io.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ro.copy(e.center).add(io)),this.expandByPoint(ro.copy(e.center).sub(io)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},oo=0,so=new sr,co=new li,lo=new G,uo=new oa,fo=new oa,po=new G,mo=new G,ho=new G,go=class e extends Tt{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:oo++}),this.uuid=rn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?eo:Ea)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return so.makeRotationFromQuaternion(e),this.applyMatrix4(so),this}rotateX(e){return so.makeRotationX(e),this.applyMatrix4(so),this}rotateY(e){return so.makeRotationY(e),this.applyMatrix4(so),this}rotateZ(e){return so.makeRotationZ(e),this.applyMatrix4(so),this}translate(e,t,n){return so.makeTranslation(e,t,n),this.applyMatrix4(so),this}scale(e,t,n){return so.makeScale(e,t,n),this.applyMatrix4(so),this}lookAt(e){return co.lookAt(e),co.updateMatrix(),this.applyMatrix4(co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lo).negate(),this.translate(lo.x,lo.y,lo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new to(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];uo.setFromBufferAttribute(n),this.morphTargetsRelative?(mo.addVectors(this.boundingBox.min,uo.min),ho.addVectors(this.boundingBox.max,uo.max),this.boundingBox.expandByPoint(mo),this.boundingBox.expandByPoint(ho)):(this.boundingBox.expandByPoint(uo.min),this.boundingBox.expandByPoint(uo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ao);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(uo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fo.setFromBufferAttribute(n),this.morphTargetsRelative?(mo.addVectors(uo.min,fo.min),ho.addVectors(uo.max,fo.max),uo.expandByPoint(mo),uo.expandByPoint(ho)):(uo.expandByPoint(fo.min),uo.expandByPoint(fo.max))}uo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)po.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(po));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)po.fromBufferAttribute(a,t),o&&(lo.fromBufferAttribute(e,t),po.add(lo)),r=Math.max(r,n.distanceToSquared(po))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Ta(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Ta(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)po.fromBufferAttribute(e,t),po.normalize(),e.setXYZ(t,po.x,po.y,po.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Ta(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_o=new G,vo=new G,yo=new K,bo=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_o.subVectors(n,t).cross(vo.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(_o),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yo.getNormalMatrix(e),r=this.coplanarPoint(_o).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xo=0,So=class extends Tt{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xo++}),this.uuid=rn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ht,this.stencilZFail=ht,this.stencilZPass=ht,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new bo().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Co=new G,wo=new G,To=new G,Eo=new G,n=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Co)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Co.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Co.copy(this.origin).addScaledVector(this.direction,t),Co.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){wo.copy(e).add(t).multiplyScalar(.5),To.copy(t).sub(e).normalize(),Eo.copy(this.origin).sub(wo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(To),o=Eo.dot(this.direction),s=-Eo.dot(To),c=Eo.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(wo).addScaledVector(To,d),f}intersectSphere(e,t){if(e.radius<0)return null;Co.subVectors(e.center,this.origin);let n=Co.dot(this.direction),r=Co.dot(Co)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Co)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,ee,O,k,A,te,j;if(y>=b&&y>=x?(w=s,D=u,k=p,j=g,s>=0?(S=c,C=l,T=d,E=f,ee=m,O=h,A=_,te=v):(S=l,C=c,T=f,E=d,ee=h,O=m,A=v,te=_)):b>=x?(w=c,D=d,k=m,j=_,c>=0?(S=l,C=s,T=f,E=u,ee=h,O=p,A=v,te=g):(S=s,C=l,T=u,E=f,ee=p,O=h,A=g,te=v)):(w=l,D=f,k=h,j=v,l>=0?(S=s,C=c,T=u,E=d,ee=p,O=m,A=g,te=_):(S=c,C=s,T=d,E=u,ee=m,O=p,A=_,te=g)),w===0)return null;let M=S/w,N=C/w,ne=1/w,P=T-M*D,F=E-N*D,re=ee-M*k,I=O-N*k,ie=A-M*j,ae=te-N*j,oe=ie*I-ae*re,se=P*ae-F*ie,ce=re*F-I*P;if(r){if(oe<0||se<0||ce<0)return null}else if((oe<0||se<0||ce<0)&&(oe>0||se>0||ce>0))return null;let le=oe+se+ce;if(le===0)return null;let ue=ne*(oe*D+se*k+ce*j);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ts=class extends So{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ns=new sr,rs=new n,is=new ao,as=new G,os=new G,ss=new G,cs=new G,ls=new G,us=new G,ds=new G,fs=new W,ps=new W,ms=new W,hs=new tr,gs=new tr,_s=new G,vs=new G,ys=class extends li{constructor(e=new go,t=new ts){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){gs.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(hs.fromBufferAttribute(a[e],t),o?gs.addScaledVector(hs,r):gs.addScaledVector(hs.sub(n),r))}n.add(gs)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),is.copy(n.boundingSphere),is.applyMatrix4(i),rs.copy(e.ray).recast(e.near),is.containsPoint(rs.origin)===!1&&(rs.intersectSphere(is,as)===null||rs.origin.distanceToSquared(as)>(e.far-e.near)**2)||(ns.copy(i).invert(),rs.copy(e.ray).applyMatrix4(ns),(n.boundingBox===null||rs.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,rs)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=bs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=bs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=bs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=bs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function bs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,os),e.getVertexAttribute(`position`,c,ss),e.getVertexAttribute(`position`,l,cs);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;vs.copy(s),vs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(vs);return c<n.near||c>n.far?null:{distance:c,point:vs.clone(),object:e}}(e,t,n,r,os,ss,cs,_s);if(u){let t=new G;aa.getBarycoord(_s,os,ss,cs,t),i&&(e.getVertexAttribute(`uv`,s,fs),e.getVertexAttribute(`uv`,c,ps),e.getVertexAttribute(`uv`,l,ms),u.uv=new W().addScaledVector(fs,t.x).addScaledVector(ps,t.y).addScaledVector(ms,t.z)),a&&(e.getVertexAttribute(`uv1`,s,fs),e.getVertexAttribute(`uv1`,c,ps),e.getVertexAttribute(`uv1`,l,ms),u.uv1=new W().addScaledVector(fs,t.x).addScaledVector(ps,t.y).addScaledVector(ms,t.z)),o&&(e.getVertexAttribute(`normal`,s,ls),e.getVertexAttribute(`normal`,c,us),e.getVertexAttribute(`normal`,l,ds),u.normal=new G().addScaledVector(ls,t.x).addScaledVector(us,t.y).addScaledVector(ds,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};aa.getNormal(os,ss,cs,n.normal),u.face=n,u.barycoord=t}return u}var xs=class extends er{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ss=new ao,Cs=new W(.5,.5),ws=new G,Ts=class{constructor(e=new bo,t=new bo,n=new bo,r=new bo,i=new bo,a=new bo){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ss.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ss.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ss)}intersectsSprite(e){return Ss.center.set(0,0,0),Ss.radius=.7071067811865476+Cs.distanceTo(e.center),Ss.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ss)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ws.x=r.normal.x>0?e.max.x:e.min.x,ws.y=r.normal.y>0?e.max.y:e.min.y,ws.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ws)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Es=new sr,ec=class e{constructor(){this.coordinateSystem=vt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Es.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ts),n[e].setFromProjectionMatrix(Es,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ts),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},tc=class extends er{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nc=class extends er{constructor(e,t,n=_,r,i,o,s=a,c=a,l,u=ee,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},rc=class extends nc{constructor(e,t=_,n=301,r,i,o=a,s=a,c,l=ee){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ic=class extends er{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ac=class e extends go{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new to(c,3)),this.setAttribute(`normal`,new to(l,3)),this.setAttribute(`uv`,new to(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},oc=class e extends go{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new to(p,3)),this.setAttribute(`normal`,new to(m,3)),this.setAttribute(`uv`,new to(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function sc(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(lc(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(lc(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function r(e){let t={};for(let n=0;n<e.length;n++){let r=sc(e[n]);for(let e in r)t[e]=r[e]}return t}function lc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function uc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:q.workingColorSpace}var dc={clone:sc,merge:r},fc=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,pc=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mc=class extends So{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fc,this.fragmentShader=pc,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sc(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new tr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new sr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hc=class extends mc{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},gc=class extends So{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},_c=class extends So{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=z,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vc=class extends So{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function yc(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function bc(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var xc=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Sc=class extends xc{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ut,endingEnd:ut}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case R:i=e,o=2*t-n;break;case dt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case R:a=e,s=2*n-t;break;case dt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Cc=class extends xc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},wc=class extends xc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Tc=class extends xc{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=tl(n,t,g,y,r);i[p]=Ec(x,o,_,b,m)}return i}};function Ec(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function el(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function tl(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ec(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=el(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var nl=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=yc(t,this.TimeBufferType),this.values=yc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:yc(e.times,Array),values:yc(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),bc(e.settings)&&(n.settings={inTangents:yc(e.settings.inTangents,Array),outTangents:yc(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Tc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case st:t=this.InterpolantFactoryMethodDiscrete;break;case L:t=this.InterpolantFactoryMethodLinear;break;case ct:t=this.InterpolantFactoryMethodSmooth;break;case lt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return st;case this.InterpolantFactoryMethodLinear:return L;case this.InterpolantFactoryMethodSmooth:return ct;case this.InterpolantFactoryMethodBezier:return lt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;bc(this.settings)&&(rl(this.settings.inTangents,e),rl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;bc(this.settings)&&(il(this.settings.inTangents,e),il(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ct,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,bc(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function rl(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function il(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}nl.prototype.ValueTypeName=``,nl.prototype.TimeBufferType=Float32Array,nl.prototype.ValueBufferType=Float32Array,nl.prototype.DefaultInterpolation=L;var al=class extends nl{constructor(e,t,n){super(e,t,n)}};al.prototype.ValueTypeName=`bool`,al.prototype.ValueBufferType=Array,al.prototype.DefaultInterpolation=st,al.prototype.InterpolantFactoryMethodLinear=void 0,al.prototype.InterpolantFactoryMethodSmooth=void 0;var ol=class extends nl{constructor(e,t,n,r){super(e,t,n,r)}};ol.prototype.ValueTypeName=`color`;var sl=class extends nl{constructor(e,t,n,r){super(e,t,n,r)}};sl.prototype.ValueTypeName=`number`;var cl=class extends xc{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)fn.slerpFlat(i,0,a,c-o,a,c,s);return i}},ll=class extends nl{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}};ll.prototype.ValueTypeName=`quaternion`,ll.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends nl{constructor(e,t,n){super(e,t,n)}};ul.prototype.ValueTypeName=`string`,ul.prototype.ValueBufferType=Array,ul.prototype.DefaultInterpolation=st,ul.prototype.InterpolantFactoryMethodLinear=void 0,ul.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends nl{constructor(e,t,n,r){super(e,t,n,r)}};dl.prototype.ValueTypeName=`vector`;var fl={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(pl(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!pl(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function pl(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var ml=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},hl=class{constructor(e){this.manager=e===void 0?ml:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hl.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var gl={},_l=class extends Error{constructor(e,t){super(e),this.response=t}},vl=class extends hl{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=fl.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(gl[e]!==void 0){gl[e].push({onLoad:t,onProgress:n,onError:r});return}gl[e]=[],gl[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&V(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=gl[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new _l(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{fl.add(`file:${e}`,t);let n=gl[e];delete gl[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=gl[e];if(n===void 0)throw this.manager.itemError(e),t;delete gl[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},yl=new G,bl=new fn,xl=new G,Sl=class extends li{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new sr,this.projectionMatrix=new sr,this.projectionMatrixInverse=new sr,this.coordinateSystem=vt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yl,bl,xl),xl.x===1&&xl.y===1&&xl.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yl,bl,xl.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(yl,bl,xl),xl.x===1&&xl.y===1&&xl.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yl,bl,xl.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Cl=new G,wl=new W,Tl=new W,El=class extends Sl{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nn*2*Math.atan(Math.tan(tn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cl.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cl.x,Cl.y).multiplyScalar(-e/Cl.z),Cl.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cl.x,Cl.y).multiplyScalar(-e/Cl.z)}getViewSize(e,t){return this.getViewBounds(e,wl,Tl),t.subVectors(Tl,wl)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},eu=class extends Sl{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tu=class extends go{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},nu=-90,ru=1,iu=class extends li{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new El(nu,ru,e,t);r.layers=this.layers,this.add(r);let i=new El(nu,ru,e,t);i.layers=this.layers,this.add(i);let a=new El(nu,ru,e,t);a.layers=this.layers,this.add(a);let o=new El(nu,ru,e,t);o.layers=this.layers,this.add(o);let s=new El(nu,ru,e,t);s.layers=this.layers,this.add(s);let c=new El(nu,ru,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},au=class extends El{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ou=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=su.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function su(){this._document.hidden===!1&&this.reset()}var cu=RegExp(`[\\[\\]\\.:\\/]`,`g`),lu=`[^\\[\\]\\.:\\/]`,uu=`((?:WC+[\\/:])*)`.replace(`WC`,lu),du=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,lu),fu=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,lu),pu=RegExp(`^`+uu+`([^\\[\\]:\\/]+)?`+du+fu+`$`),mu=[`material`,`materials`,`bones`,`map`],hu=[`__proto__`,`constructor`,`prototype`],gu=class{constructor(e,t,n){let r=n||_u.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_u=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(cu,``)}static parseTrackName(e){let t=pu.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);mu.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(hu.includes(r)||hu.includes(n.objectIndex)||hu.includes(i)||hu.includes(a)){H(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){H(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_u.Composite=gu,_u.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},_u.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},_u.prototype.GetterByBindingType=[_u.prototype._getValue_direct,_u.prototype._getValue_array,_u.prototype._getValue_arrayElement,_u.prototype._getValue_toArray],_u.prototype.SetterByBindingTypeAndVersioning=[[_u.prototype._setValue_direct,_u.prototype._setValue_direct_setNeedsUpdate,_u.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_u.prototype._setValue_array,_u.prototype._setValue_array_setNeedsUpdate,_u.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_u.prototype._setValue_arrayElement,_u.prototype._setValue_arrayElement_setNeedsUpdate,_u.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_u.prototype._setValue_fromArray,_u.prototype._setValue_fromArray_setNeedsUpdate,_u.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vu=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=U(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(U(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},yu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},bu=class extends Tt{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function xu(e,t,n,r){let i=function(e){switch(e){case f:case p:return{byteLength:1,components:1};case h:case m:case y:return{byteLength:2,components:1};case b:case x:return{byteLength:2,components:4};case _:case g:case v:return{byteLength:4,components:1};case C:case w:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case T:return e*t;case k:case A:return e*t/i.components*i.byteLength;case te:case j:return e*t*2/i.components*i.byteLength;case E:return e*t*3/i.components*i.byteLength;case D:case M:return e*t*4/i.components*i.byteLength;case N:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case I:case ae:return Math.max(e,16)*Math.max(t,8)/4;case re:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case et:case tt:case nt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rt:case it:return Math.ceil(e/4)*Math.ceil(t/4)*8;case at:case ot:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Su(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Cu(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT )
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN )
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN

 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );

 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );

 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );

 		irradiance *= sheenEnergyComp;

 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER

		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {

	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif

				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN

		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;

 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},wu=class extends rr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new tc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ac(5,5,5),i=new mc({name:`CubemapFromEquirect`,uniforms:sc(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new ys(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new iu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Tu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new iu(1,10,null),this._boxMesh=new ys(new ac(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=nd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=td(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=td(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Eu(e,t,n){return new wu(e,{minFilter:u,generateMipmaps:t,type:y,colorSpace:B,depthBuffer:n})}function ed(e,t,n){return new mc({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function td(e){return ed(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function nd(e){return ed(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rd=256,id=256,ad=512,od=class{constructor(e){this._cubeMapGenerator=new Tu(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(sn(6/i),16),rd),o=Math.min(2*a,id),s=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-s*s/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Eu(a,!1,!1),n.texture.minFilter=c);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ed(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(sn(n),id),ad);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Eu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},X={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},sd={basic:{uniforms:r([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:r([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:r([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:r([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:r([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new J(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:r([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:r([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:r([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:r([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:r([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:r([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:r([X.common,X.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:r([X.lights,X.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};sd.physical={uniforms:r([sd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var cd={r:0,b:0,g:0},ld=new sr,ud=new K;ud.set(-1,0,0,0,1,0,0,0,1);function dd(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new od(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(cd,uc(e)),n.buffers.color.setClear(cd.r,cd.g,cd.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new ys(new ac(1,1,1),new mc({name:`BackgroundCubeMaterial`,uniforms:sc(sd.backgroundCube.uniforms),vertexShader:sd.backgroundCube.vertexShader,fragmentShader:sd.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ld.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ud),l.material.toneMapped=q.getTransfer(i.colorSpace)!==mt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new ys(new oc(2,2),new mc({name:`BackgroundMaterial`,uniforms:sc(sd.background.uniforms),vertexShader:sd.background.vertexShader,fragmentShader:sd.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=q.getTransfer(i.colorSpace)!==mt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function fd(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function pd(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function md(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function hd(e){let t=this,n=null,r=0,i=!1,a=!1,o=new bo,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var gd=256,_d=3,vd=20,yd=256,bd=16,xd=3,Sd=new G,Cd=new J,wd=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tu(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Sd}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Cd));let h=new iu(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gd,sn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?gd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Eu(e,!1,!1),n=Math.log2(e)-_d;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Eu(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ed(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=ed(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/bd);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-xd)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(yd*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ed(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vd}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function Td(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new wd(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new wd(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new wu(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Ed(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ct(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ef(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?eo:Ea)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function tf(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function nf(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}}}function rf(e,t,n){let r=new WeakMap,i=new tr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ir(h,p,m,u);g.type=v,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:g,size:new W(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function af(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var of={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function sf(e,t,n,r,i,a){let o=new rr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new go;u.setAttribute(`position`,new to([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new to([0,2,0,0,2,0],2));let d=new hc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ys(u,d),p=new eu(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,b=[],x=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new rr(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}),c=new rr(t,n,{type:y,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new nc(t,n),a===!0&&(l.format=O,l.type=S)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<b.length;t++){let a=b[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},q.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=of[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var cf=new er,lf=new nc(1,1),uf=new rc(1),df=new ir,ff=new e,pf=new tc,mf=[],hf=[],gf=new Float32Array(16),_f=new Float32Array(9),vf=new Float32Array(4);function yf(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=mf[i];if(a===void 0&&(a=new Float32Array(i),mf[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function bf(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function xf(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Sf(e,t){let n=hf[t];n===void 0&&(n=new Int32Array(t),hf[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Cf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function wf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bf(n,t))return;e.uniform2fv(this.addr,t),xf(n,t)}}function Tf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(bf(n,t))return;e.uniform3fv(this.addr,t),xf(n,t)}}function Ef(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bf(n,t))return;e.uniform4fv(this.addr,t),xf(n,t)}}function ep(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bf(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),xf(n,t)}else{if(bf(n,r))return;vf.set(r),e.uniformMatrix2fv(this.addr,!1,vf),xf(n,r)}}function tp(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bf(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),xf(n,t)}else{if(bf(n,r))return;_f.set(r),e.uniformMatrix3fv(this.addr,!1,_f),xf(n,r)}}function np(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(bf(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),xf(n,t)}else{if(bf(n,r))return;gf.set(r),e.uniformMatrix4fv(this.addr,!1,gf),xf(n,r)}}function rp(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ip(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bf(n,t))return;e.uniform2iv(this.addr,t),xf(n,t)}}function ap(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(bf(n,t))return;e.uniform3iv(this.addr,t),xf(n,t)}}function op(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bf(n,t))return;e.uniform4iv(this.addr,t),xf(n,t)}}function sp(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function cp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(bf(n,t))return;e.uniform2uiv(this.addr,t),xf(n,t)}}function lp(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(bf(n,t))return;e.uniform3uiv(this.addr,t),xf(n,t)}}function up(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(bf(n,t))return;e.uniform4uiv(this.addr,t),xf(n,t)}}function dp(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function fp(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?dp(lf):cf,n.setTexture2D(t||a,i)}function pp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ff,i)}function mp(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?dp(uf):pf,n.setTextureCube(t||a,i)}function hp(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||df,i)}function gp(e,t){e.uniform1fv(this.addr,t)}function _p(e,t){let n=yf(t,this.size,2);e.uniform2fv(this.addr,n)}function vp(e,t){let n=yf(t,this.size,3);e.uniform3fv(this.addr,n)}function yp(e,t){let n=yf(t,this.size,4);e.uniform4fv(this.addr,n)}function bp(e,t){let n=yf(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function xp(e,t){let n=yf(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Sp(e,t){let n=yf(t,this.size,16);e.uniformMatrix4fv(this.adß}8×^›Ê×¬¢h­µçPP•PPPPQ™ÐQPP–XÐTUÑTPQš]ÑTP–QQPUÒTTQšQPP–L”PUÐP]ÐQšPQPÐ–TZPUÓPTÐQ™ÙÚÐP–[ÐÐUÑÙÔPQPPPP–PPÐPUÒÔQQ™ÞÐP–\Ð‘ÐUÐÐQšTQQÐ–UšPUÓUÐQ™ÐTPP–YÐ]ÕÑSTPQšQ]Ð–RSPUÒÐT]ÑšÑPP”PPPPYPPPRYÕPPÒQTPPYÑXÝÐRZPÒQÐPZP“PPR™ØÐPPÐRÐPZP–PPRYÔÐPPÖQÙÐPZPPPRYÖPPPÒQPP[PPRPVPPÒQ–PPZP‘ÐPR™ÖPPÓMÐPZP™PPRYÕÐPÖRPPXÐ‘TPRYÕÙÐPÒQ[ÐP[PœÐPRYÔYÐPÒQÒPPZP”ÐPR™ÙPPÐQPPZP•PRYÔ”PPÐVPXÑÝÐRYÖPPÒQLP[PžPPRTLPÒQšÐPZP’PR™ØYÐPÒQQPPZPšPRYÕTPPÖRÐPXÐPÐPRYÕÐPÒQXÐP[P›PPR‘“PPÒQŽPZP”PR™ÙÐPÒVPZP˜PRYÔÝÐPÖQÍPZP‘PRYÖ]ÐPÒQ“PP[PŠÐPRPSPPÒQ”ÐPZP‘YÐRP˜SPPÓZPZP˜ÙÐRYÕPPÖRPPXÐÝÐRYÕÒPPÒQZPP[PœPRYÔRPPÒQÐÐPZP”YÐR™ÙTPPÐRPZP•ÙÐRYÔ›ÐPÖQÕPPXÑT]ÐRYÖÐPÒQMP[PŒPPRZPPÒQœPPZP’ÙÐR™Ø”PPÒQRÐPZPšYÐRYÕ[ÐPÖRPXÐP”PRYÕ–PPÒQUÐPZPPPR^“PPÒQŒPZP“™ÐR™ØÝÐPÑTPZP–™ÐRYÔÖPPÖQÜÐPZP™ÐRYÖVPPÒQ‘ÐP[PÐPRPZÐPÒQ™PPZP’ÐR™ÖÐPÔšPZP™™ÐRYÕPÖRÐPXÐÑÝÐRYÕÍPÒQ]PP[PPRYÔMPÒQÓÐPZP•ÐR™ÙÐPŒPPPZP•TPRYÔ‘PPÐUÑPXÐÒÐRYÖPPÒQ^P[PÙÐRP[ÐPÒQšPZP’TPR™ØRPPÒQPPZP™ÔPRYÕQPPÖRPPXÐP™ÐRYÕšÐPÒQVP[PšÙÐR^œÐPÒQPPZP“ÔPR™ÙPPÑTPZP˜TPRYÔÚÐPÖQÞPPZPÔPRYÖZÐPÒQ’P[PŽÐRPTPPÒQ•PZP‘”PRPPRPÓ\PZP™PRYÕPPÖRÐPXÐ‘PRYÕÕPPÒQ[P[PœYÐRYÔUPPÒQÑPZP””PR™Ù[ÐPÐRPPZP–PRYÔŒPÖQØPPXÑU]ÐRYÖPÒQNPP[PŒ™ÐRZÐPÒQPZP“PR™Ø›ÐPÒQSPZPš”PRYÕLPÖRPXÐP]ÐRYÕ“PPÒQUPYÑÝÐR^SPPÒQžPZP“]ÐR™ØÖPPÑSPZP–]ÐRYÔÓPPÖQÛPPZP]ÐRYÖSPPÒQ‘P[PYÐRPXÐPÒQ˜PZP‘ÝÐR™Ö–PPÔ‘PZP™]ÐRYÕÐPÖRÐPXÐÑ]ÐRYÕÜÐPÒQ\P[PÐRYÔ\ÐPÒQÓPZP”ÝÐR™Ù–PPÐQPZP•ÐRYÔ˜ÐPÑPPPPXÑ]ÐRYÖÐPÒQLÐP[Pž™ÐRTNPÒQ›PZP’ÐR™ØMPÒQRPZPšÐRYÕXÐPÖRPPXÐPÔPRYÕŽPÒQYP[P›™ÐR‘ÓPPÒQ‹ÐPZP”ÐR™ÙPÒXPZP˜ÐRYÔÎPÖQÊÐPZP‘ÐRYÖNPÒQ”P[P‹ÙÐRPPPPÒQ”PPZP‘PPRP’PPÒYPZP˜ÐPRYÕPPÖRPXÐPÙÐRYÕÐPPÒQYÐP[P›ÔPRYÔPPPÒQÐPPZP”PPR™ÙQPPÐQÐPZP•ÐPRYÔ™ÐPÖQÔPXÑÝÐRYÖÐPÒQMP[PŒPRT‘PPÒQ›ÐPZP’ÐPR™Ø‘PPÒQRPPZPšPPRYÕYÐPÖRPXÐPPRYÕ”PPÒQUPPYÑÐR^\ÐPÒQŒPZP“PR™ØÚÐPÑSPZP–PRYÔÔPPÖQÜPZPPRYÖTPPÒQ‘PP[P”PRPYÐPÒQ˜ÐPZP’PR™ÖšÐPÔ•PZP™PRYÕÐPÖRPXÐÑÐRYÕÝÐPÒQ\ÐP[PTPRYÔ]ÐPÒQÓPPZP•PR™ÙšÐPÐQPZP•YÐRYÔ’PPÐUÚPXÑ]ÐRYÖPPÒQ^PP[PžPRT\ÐPÒQšPPZP’YÐR™ØUPPÒQPÐPZP™ÙÐRYÕRPPÖRPXÐPÐRYÕ›ÐPÒQXPP[P›PR‘SPPÒQPZP“ÙÐR™ÙPPÒUPZP˜YÐRYÔÛÐPÖQÌPPZPÙÐRYÖ[ÐPÒQ’ÐP[PŽTPRPUPPÒQ•ÐPZP‘™ÐRTPPPPÓ^PZP™ÐRYÕPPÖRPXÐ‘ÐRYÕÖPPÒQ[PP[Pœ”PRYÔVPPÒQÑÐPZP”™ÐR™ÙLPÐRPZP–ÐRYÔPÖQÙPXÑV]ÐRYÖPÒQJÐP[PŒÔPRZÐPÒQPPZP“ÐR™ØŒPÒQSÐPZPš™ÐRYÕMPÖRPPYPPPRYÕ‘PPÒQTPYÑ™ÝÐRZPÒQžPZP“TPR™ØÓPPÐRÐPZP–TPRYÔÑPPÖQÚPZPTPRYÖQPPÒQP[PÐRPVPPÒQ–PZP‘ÔPR™Ö“PPÓMÐPZP™TPRYÕÐPÖRPXÐ‘TPRYÕÚÐPÒQ\P[PœÝÐRYÔZÐPÒQÒPZP”ÔPR™Ù“PPÐQPPZP•”PRYÔ•PPÐPPÐTXÑÝÐRYÖPPÒQLPP[Pž]ÐRTLPÒQ›PZP’”PR™Ø\ÐPÒQQPZPšPRYÕUPPÖRPXÐPÐPRYÕŒPÒQYP[P›]ÐR‘“PPÒQŽPPZP”PR™ÙÐPÒVPZP˜”PRYÔÌPÖQÍÐPZP‘PRYÖLPÒQ“P[PŠÝÐRPSPPÒQ•PZP‘]ÐRP˜ÓPPÓZPZP˜ÝÐRYÕPPÖRPXÐÝÐRYÕÓPPÒQZP[PœÐRYÔSPPÒQÑPZP”]ÐR™ÙXÐPÐRPZP•ÝÐRYÔœÐPÖQÖPXÑT]ÐRYÖÐPÒQMÐP[PŒ]ÐRZPPÒQœPZP’ÝÐR™Ø˜ÐPÒQSPZPš]ÐRYÕ\ÐPÖRÐPXÐP”PRYÕ˜ÐPÒQVPZPPPR^“PPÒQŒÐPZP“ÐR™ØÎPÑTPZP–ÐRYÔØÐPÖQÝPZPÐRYÖXÐPÒQ’P[PÝÐRPZÐPÒQ™PZP’ÐR™ÖŽPÔšPZP™ÐRYÕPÖRPXÐÑÝÐRYÕÎPÒQ]P[PÐRYÔNPÒQÔPZP•ÐR™ÙŽVXÔPQÔPPPPŽPTPPQÐPPQÒPPšÐPPPYÑPPP–PPPP˜ÐžPVPPPQŽPPYPPPVXÔPQÔPPPPžPTPPQÔPPPQÒPPšÐPPPUQPPP•PPPPTPPPPQTPPPP’PPPPPPPPPPÐPPPPXÐPPPRPPPP™ÐPPP[ÐPPPQPPPPÝÐPPPTPPPPSPPPPP]ÐPPPLPPPPÐPPPQÐPPPQPPPPTPPPVXÔPQÔPPPPZTPPRTPPPQÒPPšÐPPPRTQPPPLPPPšÌÓ›Û”œŒÖ›Qœ‘ÕšÓÚP™Ù™˜ÑÎ^˜VœŒÔØŒÕŒÒŒ^šYÜPPPVXÔPQÔPPPP]ÐPPÔPPPQÒPPšÐPPPZ]ÓPPPÝÐPPP˜ÐžPVPPPR\ÑPPTPPPVXÔPQÔPPPQÐ]ÐPQÝÐPPQÒPPšÐPPPNTSPPPÙÐPPP˜ÐžPVPPPSÑQPPLPPPVXÔPQÔPPPQÐ]ÐPRPPPPQÛYÕžX›QœÒQÕžXÛN^SÚP››”›ÛUšÒRXÛUšLš[^QÓ–‘ÕM’Q[ÑÎ^˜Ì›X‘ÕYÙÎÖUÞØŒ“šÕYØ•Î^V”ÐŒQÑRQÛ˜VÚœ”U™ÙÖ[›–PQÑTQœÐPPP˜ÐžPVPPPP]ÑPPPSPPPVXÔPQÔPPPP^PPRPPPPPÖQPPšPPPSÐPPQPPPXÑÐPVTPPPPÎPPPSPPPR™ÔPQÑPPPPLÐPPPQTPPPPÖQPPšPPP\]ÐPPPÑPPPPXÑÐPVTPPPRÌPPPTPPPR™ÔPQÑPPPPÖPPPQ”PPPPÖQPPšPPP[ÐPPPPPPXÑÐPVTPPPRÓPPPPTPPPR™ÔPQÑPPPPÚÐPPPRPPPPPÖQPPšPPPVPPPPP•PPPPXÑÐPVTPPPRVPPPPXPPPR™ÔPQÑPPPPžPPPR]ÐPPPÖQPPšPPPXÙÐPPPØÐPPPXÑÐPVTPPPRPPPPZÐPPPR™ÔPQÑPPPPŒPPPRPPPPÖQPPšPPPYÐPPPÌPPPXÑÐPVTPPPRÐPPP]PPPR™ÔPQÑPPPPŽPPPPRPPPPÖQPPšPPPVTPPPP›ÐPPPXÑÐPVTPPPQÔPPPPSPPPR™ÔPQÑPPPPœPPPPQPPPPÖQPPšPPPUYÐPPP™ÐPPPXÑÐPVTPPPQ’PPPPRPPPR™ÔPQÑPPPPYPPPPPÔPPPRQ‘œŽTÒ]\ÒÙ›QÐPPPPQPPPPTPPPP[YÐPPPPPPP]ÐPPPQPPPPRÐRPPPØÐÐPP\ÓžP]ÐPPPÚÐÐPQPPP]ÐPPSRPPPP\PYÐPQPPPPTPPPPÎPPPPRÙÒPPP]ÐPPPQPPPP]™ÐPPSPPP›ÓžP]ÐPPSPPPPQPPP]ÐPPSRPPPPPPPPPPPPPPTPPPP\YÐPX–›”‘Õš˜ŒŒ]ØÛUž˜ÌžXÛN^V‘Õ›X‘ÑŒ”ÐšÖ•Ó˜–žV–ž˜UÎ]RQÕžXÛN^XÛUžÛV–YÖTÐšØUÓŒUÎ]VVV‘Õ›X‘ÑŒ”ÐšÖ•Ó˜–žV–ž˜UÎ]RQÕžXÛN^SÚPPNZ˜ÔPŒPPPœ›–š‘ÛÒQÙ˜VYØQÕš‘ÕžPQÒ\ÑPPšPPPQÐPPPÖPPPPš˜ŒÒžYŒQÙ˜VYØÌÔžV•ÑQÔ––YØ›NLQÚUYÖTÐVš˜QÛVžPš˜QÕš˜LÓŒX•Y›UžVUÞÖ•ÕšØÌœLÔœŒZÛ›™ÑŒ›Uš“L’”PRÙÐPPPÕPPPP[ÐPPPTÑÑž˜PÐŒUÒœÖ”Ðš–VšL›TÐ™UžV›^™”MTPXÐPPPR”ÖTPQÓPPPP[PPPRÐPPPRQPPšPPP]ÐPPP”PPPQPPPQPPPPTPPPP\ÐYÐPSRPPPÍÐQQÒNÔPPÊÕPTPPPSXÐPPPPPPPPPPPPPTPPPP“PPP[ÞšÑŽ\]ŒT˜MQÕÙTÒÐÓšJÕMÍ™Z’U’ÑÊÚ–^ž\šÐ’PPPPPPPPPPTPPPP]YÐPPPPPPPTPPPPQPPPP^TPPPPPPPPPQPPPPPPPPSZÐPPPÒ•QMR[ØPÝ‹ÖKÌ”š™ÍVUY”š™ÌÖU’’”šÖPPPPPUŒÕTËËËÎPPPPULRÚÔ‘U^PÕPPPTPZ”R”‘[•Ó‘PPPPQÖŒVš[KËÎPR]“TQžŒ›UQ”S[^•Q”S•L•QVVšV›UœÖPPPRMQTPRPPPPPTPŠÔPP]–’RÍQTPQPPPPTPPPPPPPPPPPPPY^šÔPVPPPPPPPPPPPPPPRPPPPÐ“Ô‘PP™ÐPPPQPPPPPPPPPPYÐPPRXÍQTPSPPPPZÞšÔPYÐPPPQPPP[^šÔPTPPPPPPPPPPPPPPUPPPPM“”PPPPPPQPPPPPPPPPP”PPPRŽQTPQPPPPPTPPPPPPPPPRPPP[ÞšÔPRPPPPPPPPPPPPPPYÐPPPÛÔ‘PPPPPPQPPPPPPPPPPÔPPPRÚÍQTPRÐPPPPTPPPPPPPPPRÐPPP\ÞšÔP]ÐPPPËÓÔ‘PPPPPPLPPQÔ‘PPPPPPQPPPPPPPPPPÝÐPPSXÍQTPQPPPPPTPPPPPPPPPSÐPPP^^šÔPRPPPPPPPPPPPPPPTPPPQ“Ô‘PPYÐPPPQPPPPPPPPPPPPPSNQTPPÐPPPPTPPPPPPPPPQPPPPLÔPRPPPPPPPPPPPPPPTPPPQÔ‘PPYÐPPPQPPPPPPPPPPPPPS•MQTPPÐPPPPTPPPPPPPPPQPPPPL^šÔPRPPPPPPPPPPPPPPTPPPQ“Ô‘PPÐPPPPQPPPPPPPPPQPPPQPÐPPTPPPPPPPPQPÐPP]ÐYÐPQPPPPPTPPPP^PYÐPSTRPPRÍÑTPËÐPPPS]ÒPPSQPPPPLYÐP]ÙÐPPQPÐPPTPPPPPPPPQPÐPPLPYÐPQPPPPPTPPPPLÐYÐPS™ÒPPS™ÍÑTPMYÐPSÔRPPSQPPPPMYÐP]ÙÐPPRÌÑPP›PPPPLRPPQSPPPPÝPV™ÐPPS’PÐPPUPPPVL‘ž™Ž]ØV’YØÛUŒV•ÔYÙÚRœŒšQÍLX•Ò›ÚP–šPØV’P\”MPQÖPPPPÖ™ÐPQÐPPPÛÕ‘PP›PPPPTÔPPQPPPP\Q”PV™ÐPPQ[ÑPPPLÐPPPRÚTPQÖPPPP“PPSÝÐPPPÛÕ‘PP›PPPPVYÔPPPŒPPP\Q”PV™ÐPPRÑPPP‘PPPRÚTPQÖPPPPžPPRPPPPÛÕ‘PP›PPPPUPTPPQÐPPP\Q”PV™ÐPPQSQPPP[PPPVVž––ŒUÎ]RQÖšUÞ‘ÙÖ[•›V›UžS^šYÜ[–ŒLX’œÑÞŽ[RÑÖžXŒŒY˜‘ÑXŒÕŒS›ÖUÍ]V•Þ’ÐÚÜPPPRÚTPQÖPPPPØÐPPPÔPPPPPPPPPRPPPPPPPPQÐÐPPœ›ŒYÐœÖV™YÖUÞV•ÑšÙTÐš‘Þ–L‘Œ•ÔYÙ›PÐšÒžXŒÐžXUÑŒ”ÐœÖV™PPPÛÕ‘PP›PPPP[ÙÔPPPMPPQÚPVÐPPPMÐPPKÐPPPTÕÌZŒ•YØÌ›–”Ð›QÓ›•Ôž’QÞ•Û‘ÚQÖ˜‘Þ™›VžPž™œLÔYØ‘ÛVž’QÑžV”Ðž˜ÑÕš˜UÖœ•ÔYÖ[•ŒQÍ]™Ðž™ØŒÒŒ•ÔYÖ[šÙÙÚQÎ]Ö–ŒVœŒ’PPPPPPPPPPPPTPPPQÐPPPPPPPPPTPPPPQPPPPLÐPPPPPPPPPPPPPTPPPQÐÐPPPPPPPPTPPPPQPPPPNPYÐPPPPPPPQPPPPPPPPTÒPPPPPPPPQPPPPPPPPQÐPPPPPPPPPPPPTPPPPPYÐPXUÍ]V–‘ØŒÒVYÖ–žXŒÒ‘ØŒÒVYÖ–žXŒÒYÖ‘Õš˜Œ”œ›XÙÐRŒ
ÑTPUÐPPP[•P–PPPPšT’PPYÐPPQV˜ÛLZÐ›Û’˜ÚP››S–‘ÛVžPPPS]ÊÑTPUÐPPP^‘P–PPPPÌžPPYÐPPPPPPPPQPPPPPPPPQQPÐPP•XQÕYÔÕÌZŒ•[˜ÞPšØUÌ[›“œŒ^’QÑžV”Ð›V›Ö–YÙÎ]’RUÞÒQÎ^RR˜žPœÖV›–•”›Ö”Ð››TYÙÚQÛUÙRŒÛUš”Ð›ÖVYÖ[U›šPžV•Ñš˜QÕšÒQÔŒV”ÐŒžPšRžV–œŒÕž’QÕžXÛN^U‘ÚQS’”LPYÒQÓššPXŒÔYÖ[UYÙ›Ð›XŒÒYÕZÙÒQÛUÙÝÐPPRUKÑTPRPPPZšŽPŽPPP•XQÕYØÑÑžVUÌ[ÕžRQÛ’QÌZ‘Ö˜ÛL[‘ÙÝÑPÐPPP•XQÕYÖ•ÍZÒQÎ[RR›Ö”Ðœ•Ñ›–”Ð›ÖVYÖ[U›šPžV•Ñš˜QÕšÕ‘ÚQÓ˜‘Î^RRÖUÓ›PÐšØŒ•ž’QÍ]™ÐVš˜PÐŒQÕYÖ–Ö•ÓŒ•ÔYÐPPR”P‘PQPPPPP›QTPYPPPVQQTÐPQPPPP™ÓÐPUQPTPRPPPPTÔ‘PPTPPPQÐ•˜›]XŒÙVQ[UÙ[•›V›UžUL›–•Ñš™š‘˜‘Þ‘Q›YÕžT•ÍZÕ–’˜•Ñ›–•˜‘Þ‘Q›YÕžT›QŒUÞ˜Û’˜Û›Ö”Ð››S–‘ÕžRQÎ^RQÔ›LŽZÖ–YÖ›N^RPÐšØŒ•ž’QÍ]™Ðž™ØŒÒŒR›Ö”Ðš˜Œž˜ÚPŒV›QÐPPPPÜÔP‘PQÝÐPPSYQTPZPPPPQÌPQPPPP‘ŒL––ŒUÍ[’RÙÙÙÚR›QÕœÒQÌ[•Î^YTÐœÖV™YÒQÛ’QÍ]™Ðž™ØŒÒŒ•ÔPPPPQTT‘PRÐPPPPÞ‘TPTPPPU‘ÚQÓ˜‘Î^XUÌ[œ^Pœ›”›ÛžV–šÛ˜šP–šPšQS’”LPYÖLŽ\ØŒÒYØÌÐšL•YØVYØ›NLRŒXÒ˜Û”›Ð›XŒÒYÖQ‘TP“PPPPQÌPQPPPP•XQÕYÖ›[Ö”Ð›R››“œŒÒRÞPXŒÔYØÛUš˜Œ™XVÐšÞPššPœ•Ñ›–”Ð›XŒÒVPPPPÜÔT‘PQ]ÐPPSP‘TP[PPPPU‘ÚQÛUÙQÖ˜ÛLZÐš˜ŒÕœÖÐXŒÔYÖ[UYÖ‘ÕŒ–UÍ[‘”›Ö”Ðœ•Ñ›–”Ð›XŒÒVYÐPPPRQRTP‘PPPP\ÔT‘PQTPPPQ”›Ö”ÐšÖ•Ó–‘ÕžRQÔ––YØ›NLRŒXÒ˜Û”YÙÚQÖ˜ÛLZÐ›V•ÑŒ›QTÑTP]ÐPPPU‘ÚQÔ›LŽZÖ–YÖ›N^RPÐšØŒ•ž’QÍ]™Ðž™ØŒÒŒR›Ö”Ð›XŒÒVYÖ›UšžV–YÐPPŽZPQPPPPR^ÑTP[PPPPT–žPPPPPPPQPPPPPPPPQRPÐPP‘ØŒÒV‘˜Û’˜Ûœ›V•UÙVVŒXÛU’˜›–š‘ÛÕŒ•šXÑ“œŒZžV•[YQœØUÔ‘RXL\ÌÓœ›YRXLUÔ›ÚÛYQœØUÔ”Ö–›Û–›‘Rœ“›[YQœØUÔ˜’›ÖUžV–žXŒ“›ÌÓœ›Y˜›–š‘ÛÔLŽ]Ò›ÌÓœŒS––›ØŒ”˜’›ÖUS›ÙÍ\•L›–•L\ÌŒZÓ›ÔÕÌZŒ••XŒŽSVV›–•VžVUÌ[ÕŒÌ›Ö•[UÙÎ^˜ÌžÌÓ•UÙVVŒXÛU’˜›–š‘ÛÕ›UžXÌ›˜šÍLX•Ò›ÚÛYQœØUÔ’˜›–š‘ÛÔLŽ\ØŒÒ‘UÓ›Ö•Rœ’YÖ›X•ÑT–žXŒÒØV•›UÌQ˜Û’˜ÛžVUÍ^–›N^X•UžXÛN^U›MÑ›˜UÓ’˜›–š‘ÛÕNL•Í]™ÙÔÕÍ\TšÑ‘Œž˜ÛÖUÓ›ÕÍL–UÞ‘^X•Ñ”XÛUšØUÓŒUÎ]UÎZÖ•[YQœØUÔ’˜›”žVUžV•ÔœLÔœŒS˜Œ”›ÕÍL–UÞ‘S›ØÛN]UžV•ÔœLÔœŒS˜Œ”›ÕÍL–UÞ‘[VLŽ]XÌ›™ÕY[UÙL›––•˜›“ŒXÒ˜Û”›‘V›VŒXÛU’˜›–š‘ÛÕQÑžVUÌ[ÕžUÕŒÒUÛV‘™QÓ›•Ô›‘[YQœØUÔ‘RXLSœ[U“ØŒ]˜ÛU‘ØÛQ–’˜›–š‘ÛÔ‘Û•Í^˜UÎ]XÝÐPPPPQPPPPPPPPQSPÐPP•XÛ›Ö–›Û–›–žXŒÒ“XUÌ\‘™QÓ›•Ô›PPPSLPPPRPPPPPPPPPœÐPPQPPPPÐPPPPTPPPQÐPPPQÝÐPPPÞ‘TQPPPLPPPSQPPPQPPP]ÙÐPPQ•XÛUØÛUž–•ÍLUÒœÖ•[YQœØUÔ“–ØŒÒšÕL›–•L\ÌÓœ›YÙÞÕL•ÖVšÎ^TÕÍ[X‘ÑŒUÎ]T–žXŒÒ””šÔ›LŽ]Ò›ÌÓœŒUÑÑš–•[YQœØUÔ‘ŒŒ]ØÛUž˜Ì›˜šÖœÖUÙ˜Vž˜UÍ[”LŽ]Ò›ÌÓœŒQØ‘Ñ›PPPPPPPPPPPPTPPPQÐPPPPPPPPPTPPPPQPPPPX”PPPQSžVL\ÌŒZÓ›ÖLÒš–Öš‘ÓžVLN^™ÌR˜›–š‘ÛÕL›˜›QŒ›Û˜Ì›VŒš™Þ˜Vž˜UÍ[”ÕÌZŒ•‘VVšLšX›]Ö•Ö˜ÛU’˜QÔžTUÖŒ–’–‘ÑŒ[U›XŒÒ›QÞ•Q›YÕžUQÞ•NLYœ‘Õ”X’›ÕÔšTŒXÑÞL‘Œ•S›ÙÍ\”VVŒ^V‘ÕžXÒ›Ì•Y“›ØŒÒŒQÑœÖ–Œ•Þ™ÐPPPPPPTPPPPQPPPP‘PYÐPTÕÍL–UÞ‘“šXV‘RXLSœ[Uš˜Œž˜ÛLV›PPPPPPPPTPPPPQPPPP‘YÐPTÕÍL–UÞ‘“šXVž–UÌ]Ø‘Õ™–‘ÕÙÚ–[[QÑœÖ–Œ•’›ÖœÛUšÐPPPPPPPPPPPPTPPPP‘ÐYÐPTÕÍL–UÞ‘S˜‘Î^T[[‘ÕÙÚXV™–‘ÕÙÚŒž˜ÛÚÖUÔ•XÛM^”ÕÍL–UÞ‘RœT›Ò›ÔÕÍL–UÞ‘S˜‘Î^U’Ö•[YQœØUÔ‘XVØŒÓ›Ð’˜›–š‘ÛÔ[^›T”Ñ[YQœØUÔ•˜›[ÕÍL–UÞ‘“žVŒ’”Ö•ÍZÖ–œ›Y˜›”››”•˜›]XŒÙTLŽ]Ò›ÌÓœŒS––›ØŒ”•˜›]XŒÙT›[ÙÕžUÕŒQÎZÕ•Í\˜›NLØšÛYÕžX‘Ñš–•L[Ú–‘Rš‘“ŒVZÖžVUÌ[[NLX›TžPPPPPPPPPTPPPPQPPPPTÒPPQS˜Û’ŒXÒ‘Ø‘ÑŒ•“ŒÛUš•ÕžXÚÍ]•Î^V•[UÙ‘ÑŒURš‘”›R‘˜›S–‘ÛVŒšÖV•QÎ^YÕžU‘ÚšÖ™ÙV›ÌUV–Ö•ÓŒ•Ô”Ö–ŒVŒ–‘VVšLšX›]–ŒV•ÍZ–•S›ÙÍ\•ÕVŒÔ›ÕŒÒ˜›Y˜›’›LŽ[˜›[–•Ô‘Û[UÓš‘S›ÙÍ\™Ö•Ž^™ÖUÔ’UÌ]U–š’›PPPPPPPPPYÐPPPQPPPPTÐRPPQQœØ‘ÎZ”–žXŒÒXŒY––ÖVž™Û–™QSPP›PPPRYÐPPP’PPPQÞPVÐPPPÓPPPPTÐPPPM\ÔPQØÐPPPZÐPPPQYÐPPSÑSPP›PPPR”PPPP’PPPQÞPVÐPPQÝÐPPPTPPPM\ÔPQØÐPPPœÐPPPSPPPSÑSPP›PPPXÐPPP‘PPPQÞPVÐPPQÎPPP]PPPM\ÔPQØÐPPP•PPPQPPPSÑSPP›PPPU”PPPPÝÐPPQÞPVÐPPQ–PPPPXPPPPM\ÔPQØÐPPP•ÐPPPS™ÐPPSÑSPP›PPPLÝÐPPP›ÐPPQÞPVÐPPSÕPPPPXPPPPM\ÔPQØÐPPPÑPPPPPÙÐPPSÑSPP›PPPZPPPPÖPPPQÞPVÐPPRUPPPPTPPPM\ÔPQØÐPPPÑPPPRÔPPPRV‘PPPPPPXYÑPPPÐPPPPž‘ÔPX™ÐPPRPPPSÐPPPXÞÔPQÍPPPTPPRÙÐŒÒ•P]LPYÑPPPP’YÐPXÞÔPQÍPPP[PPPQ”PPPRV‘PPPPPPSTPPPPŒPPPž‘ÔPX™ÐPPPÛÐPPPTPPPXÞÔPQÍPPP\PPPPTPPPQÑž˜Ì•žYÛ˜šP›VUÛÖ•ÔM’Rš›YUVÐNÐœ•Ñ›–•ŽZÖVš^šYÜRV‘PPPPPPUPPPPUPPPPž‘ÔPX™ÐPPQ”PPPPQPPPXÞÔPQÍPPP–PPPSPPPRV‘PPPPPPVPPPPUPPPPž‘ÔPX™ÐPPQŽPPPLPPPXÞÔPQÍPPPšÐPPPP”PPPRV‘PPPPPPVÐPPQPPPPž‘ÔPX™ÐPPQÝÐPPPQPPPXÞÔPQÍPPPPPPSPPPRV‘PPPPPPYPPPQPPPPž‘ÔPX™ÐPPRÐPPPUPPPXÞÔPQÍPPPŒÐPPPQÔP›’™‘P]Q‘ÐQPPPP’ÐYÐPXÞÔPQÍPPPŒPPPRPPPPRV‘PPPPPPYPPPPÔPPPPž‘ÔPX™ÐPPRZÐPPPQPPPXÞÔPQÍPPPÓPPPSTPPPRV‘PPPPPPZ”PPPQTPPPPž‘ÔPX™ÐPPR’PPPP^PPPPXÞÔPQÍPPPÕPPPSÐPPRV‘PPPPPP[PPPP“PPPPž‘ÔPX™ÐPPR”PPPPYÐPPPXÞÔPQÍPPPÔÐPPPRPPPRV‘PPPPPP]PPPPUPPPPž‘ÔPX™ÐPPSÐPPPSPPPXÞÔPQÍPPPÍPPPPQPPPRV‘PPPPPP]ÐPPPUPPPPž‘ÔPX™ÐPPSSPPPPSPPPXÞÔPQÍPPQPPPPQPPPRV‘PPPPPP^YÐPPQPPPPž‘ÔPX™ÐPPSNPPPVPPPXÞÔPQÍPPQÐPPPQ]ÐPPRV‘PPPPPP^”PPPP™ÐPPPž‘ÔPX™ÐPPS\ÐPPPYÐPPPXÞÔPQÍPPQÐPPPRPPPRV‘PPPPPPMPPPQPPPPž‘ÔPX™ÐPPSÕPPPPUPPPXÞÔPQÍPPQPPPQ]ÐPPRV‘PPPPPPMÐPPPP“PPPPž‘ÔPX™ÐPPSÌPPPUPPPXÞÔPQÍPPQPPPPQ]ÐPPRV‘PPPPPPMÐPPP“PPPPž‘ÔPX™ÐPPSÑPPPPZÐPPPXÞÔPQÍPPPXTPPSYÐPPRV‘PPPPPPRÑPPP“PPPPž‘ÔPX™ÐPPPPPVPPPPXÞÔPQÍPPPXÐTPPRPPPPRV‘PPPPPPQÝÑPPPÔPPPPž‘ÔPX™ÐPPQPPPP^PPPPXÞÔPQÍPPP‘PTPPSÐPPRV‘PPPPPPTQPPP“PPPPž‘ÔPX™ÐPPQSPPPLÐPPPXÞÔPQÍPPP‘TPPQÐPPPRV‘PPPPPPTTQPPPÐPPPPž‘ÔPX™ÐPPQPPPPZÐPPPVVž––ŒUÎ]RQÖšUÞ‘ÙÙÑšX‘Õ™˜Ì›–”ÐJÒQž‘ÔPX™ÐPPR˜ÐPPQPPPXÞÔPQÍPPPÚTPPTYÐPPRV‘PPPPPPRÐRPPPÒPPPPž‘ÔPX™ÐPPQÐÐPPMPPPPXÞÔPQÍPPPZYÐPSÐPPPRV‘PPPPPPR]ÒPPPÐPPPž‘ÔPX™ÐPPP™ÐÐPPMPPPXÞÔPQÍPPPVPYÐPQÐPPPRV‘PPPPPPNÑPPPŽPPP’ÑTPXÙÐPPQÌPPVPPPPTÚTPRPPPP˜PPPPQÐPPPR’^PP™PPP[ÙÙÐPPÕPPPPÔÓTPVÐPPRÒRPPPYPPPPZÚ‘TPQŽPPQÐÐPPRYÐPPR’^PP™PPPNYÐPP[ÐPPPÔÓTPVÐPPSŒPPPYPPPPZÚ‘TPQŽPPPRÐÔPPRÐPPR’^PP™PPPPÝÚÐPP˜ÐPPPÔÓTPVÐPPPNPP[PPPPZÚ‘TPQŽPPPTÐÔPPRYÐPPR’^PP™PPPQZÐPPŒPPPÔÓTPVÐPPRQRPPPQPPPZÚ‘TPQŽPPPÑPÐPPR™ÐPPR’^PP™PPPZPYÐPPÜÐPPPÔÓTPVÐPPRYÒPPPYÐPPPZÚ‘TPQŽPPP[ÐPPT”PPPR’^PP™PPPSÐYÐPQPPPPÔÓTPVÐPPPÒRPPPYPPPPZÚ‘TPQŽPPPXÐÐPPTTPPPPTPP”PQÐPXÐPÐPRP[ÐPÝÐSPPLQÐTPPQTPTÐP“PQPUP–PQÐVPPšÐQÙÐXPÐRPYPPŽRPPZPÒPR]ÐZÐPÕPR™Ð[PÙÐRÔP\PPÜÐSP]PÍSÐ]ÐQPSYÐ^QPS”PLQÐSÐPMPQÐTPJÐQPPTYÐ‘PQVPTÐP’ÐQ]ÐUÐ”PQ’PUP•ÐQ™ÐUÙÐ˜ÐQVPPšPQÔPV™Ð›ÐQÛÐXPPRPXÙÐŒRÐYYÐŽPRPPYÝÐÑÐRZÐZPÔR’P[PÖPRœÐ[™ÐÚRÔP\ÐÜPRÌ\ÔPÌPSÐ]”QSUP^TQS‘PLTQSŒMQSÛÐMÝÑPTÐKÙÐQTYÐ‘QTÐT˜Ð’QQPPUPP™ÐRPYÐPÔPRÐP[ÐPÝÐSPPLQÐTPPQTPTP’PQ]ÐUPP”PQ”PUP–PQ™ÐVP˜ÐQÐPVPšÐQÙÐXPÐRPYPPŽRPPZPÒPR]ÐZÐPÕPR”P[PPØÐRÐP\PÛÐRÝÐ\ÐPÌSÐ]PPÎSPP^QPS]ÐLQPS™ÐLÐQÐSÔPMQÐTPNPQTÐPQQPTYÐ‘QTPT”P‘ÐQXÐTÐP’Q[ÐTÝÐ“PQ]ÐUP“ÐQNUPP”Q’PU]Ð•PQ•PU™Ð–Q™ÐUÔP˜QŒVÐ™ÐQÒPVP›QÖPXPPœPQÝÐX™ÐÐRPYPŒRÐYPŠÐRPPYÙÐÑPRVPZPPÒÐR]ÐZÐÔR”P[ÐØPRŒZÚ‘TPQŽPPP›ÐÐPPSPPPPR’^PP™PPPVYÐPQÐPPP‘^PVÐPPQÐPPPPLPPPPT]ÓTPQŽPPPšPPPTTPPPQSQPP™PPP[PPPPšÐPPP‘^PVÐPPR”PPPPVPPPT]ÓTPQŽPPPÕPPPQÔPPPQSQPP™PPPZÐPPPPÔPPPP‘^PVÐPPRNPPPZÐPPPT]ÓTPQŽPPPPPPQ”PPPQSQPP™PPPYÐPPP•PPPP‘^PVÐPPRPPPPUPPPT]ÓTPQŽPPPšPPPR”PPPQSQPP™PPPVPPPPÕPPPP‘^PVÐPPQÐPPPYPPPPT]ÓTPQŽPPP˜PPPRÐPPQSQPP™PPPUÙÐPPPPPP‘^PVÐPPPÎPPRÐPPPT]ÓTPQŽPPPLTPPPÙÐPPQSQPP™PPPTÑPPP“PPPP‘^PVÐPPQPPUPPPT]ÓTPQŽPPPNTPPQ]ÐPPQSQPP™PPPMYÐPPPÓPPPP‘^PVÐPPSØÐPPPVPPPT]ÓTPQŽPPQPPPQÐPPQSQPP™PPPM™ÐPPP˜ÐPPP‘^PVÐPPP]ÐPP[PPPT]ÓTPQŽPPPSTPPR”PPPQSQPP™PPPMÝÐPPPÚÐPPP‘^PVÐPPRÕPPPPZPPPT]ÓTPQŽPPPÛPPPPQÐPPQSQPP™PPP\PPPPPÍPPP‘^PVÐPPRÙÐPPP‘ÐPPPT]ÓTPQŽPPPÜPPPSÐPPQSQPP™PPP\TPPPQVPPPP‘^PVÐPPSPPPP\PPPT]ÓTPQŽPPQPPPRÔPPPQSQPP™PPPLÐPPPÚÐPPP‘^PVÐPPS”PPPP\PPPT]ÓTPQŽPPQÐPPPRPPPQSQPP™PPP\”PPPPÛÐPPP‘^PVÐPPPPPQPPPT]ÓTPQŽPPPYTPPP”PPPQSQPP™PPPRPQPPPUPPPPŠÑÐPV]ÐPPQÐPPP’PPPYšÔPQÓPPPPJÐPPPUÐPPRQPPšPPPUPPPPÚÐPPPŠÑÐPV]ÐPPQšÐPPPVPPPPYšÔPQÓPPPP›PPPPRÐPPPRQPPšPPPX”PPPP›ÐPPPŠÑÐPV]ÐPPRXÐPPPXPPPYšÔPQÓPPPPŒPPPPRPPPRQPPšPPPYPPPPÒPPPPŠÑÐPV]ÐPPRPPPZPPPPYšÔPQÓPPPP]PPPQPPPSR\‘PPšÐPPPS™ÐPPP”PPPQÒÞPVPPPQÑPPPPPPP]Ú\ÔPQÔPPPPšPPPSTPPPSR\‘PPšÐPPPUPPPQQPPPQÒÞPVPPPQ”PPPP^PPP]Ú\ÔPQÔPPPPÓPPPPS”PPPSR\‘PPšÐPPPZPPPPÕPPPQÒÞPVPPPR\ÐPPP[ÐPPP]Ú\ÔPQÔPPPPÓPPPRÐPPSR\‘PPšÐPPPYÝÐPPQ–PPPQÒÞPVPPPRSPPPP’PPP]Ú\ÔPQÔPPPPÑPPPR]ÐPPSR\‘PPšÐPPPYÝÐPPP“PPPQÒÞPVPPPRPPPP^PPPP]Ú\ÔPQÔPPPPŒPPPPSÔPPPSR\‘PPšÐPPPYPPPPÚÐPPQÒÞPVPPPRPPPPZPPP]Ú\ÔPQÔPPPPÚÐPPPQTPPPSR\‘PPšÐPPP\ÐPPP‘PPPQÒÞPVPPPRÎPPPTPPP]Ú\ÔPQÔPPPPÞPPPPQTPPPSR\‘PPšÐPPP]YÐPPPŽPPQÒÞPVPPPSPPPYPPP]Ú\ÔPQÔPPPQPPPPRPPPPSR\‘PPšÐPPP^ÐPPPŽPPQÒÞPVPPPSYÐPPPZÐPPP]ÔXÔPQÔPPPPÞPYÐPSÝÐPPQ”žYUVžXŒŒU‘Û–•UžXÛN^TÕNÔ–žXŒÒM’PP›žPPÙÐPPQ[YQœØUÔYÕZÛÔšPž˜UÙVVŒXÛUM’RTPVPPPPPYÐPPPPPPPPPÐQQÜÜŽPPÍÕURPPPMÛYQœØUÔYÕŒ•šUPÐž˜UÙVVŒXÛUM’S–TPVPPPPTUÍÖ–Ö•ÓŒ•ÔYÖLšX›\ÙÙ‘ž’QÌ\ÌÓœ›Y˜›–š‘ÛÒQS›ÙÍ\’QÚUÔ›Ú›ÙÐSÌVTPUÐPPPU[Už––Œ–•ÔYÖ[[ÞPž––˜’›ÖTÐš˜RX^PØÛUØÛNZ––ž˜UÍ[’QÖœÖUØÙØUÍL–UÞ‘[YQœØUÔYÖLŽ]Ò›ÌÓœŒØ•ÕŒQÎZÔUÞØQÑYÖLšX›\ÙØÌ›–”ÐVVš˜Q[UÙR˜žPœÖV›–•VžVUÌ[QÎLYœ‘ÕYØUÌZŒ•’˜›–š‘ÛÒQÞ˜ÌÓœÖ–ž’RœŒZžV•ÙÛQ™ÔPÐPPP’˜›–š‘ÛÒQÞ˜ÌÓœÖ–ž’R›Û“œŒØ›•[UžSÚPPPPPÎÐ‘PRTPPPQ[YQœØUÔYÖLŽ\ØŒÒYÖL‘š˜QÕYÖ[[Þ›ÙÐPQÕÐ‘PQÙÐPPQ[YQœØUÔYÔÒ›V›LZšPš˜Œ”›LŽ^XÛ•ÙÐšXVž™›UÌR˜›–š‘ÛÒRžVUÍ^–›N^X•[YQœØUÔYÕ›MQÌZŒ›“ÚPPPPPÕÔ‘PQ]ÐPPQM]™Ð››NLVŒ™ÙÕ›MQÛXVYÖ‘ÑŒU[YQœØUÔYÕ›MQÓ˜‘Î^RRÖUÓ›ÚPPPPPÔ‘PQÔPPPQ[YQœØUÔYÕ›MQÞX•ÑYØÒ›‘Û™Û˜šPŒ”›ÚPPPRž‘TPZPPPPTÕÍL–UÞÐ•ÕQÙØUÍLÛQYØÒ›‘Û™Û˜šPŒ”›ÚPP^QšÔPÓPPPP’˜›–š‘ÛÒQ–”SÐÐš˜R˜•ÑYØÒ›‘Û™Û˜šPŒ”›ÚQÔ‘PRPPPQ[VLŽ]XÌ›™ÕYÐœ•Ñ›–”Ðž˜VÌUXÌÕØÑÎ^YÕšÒQÖ›VŒXÛUM’PPPPQQTPUPPPTÕÍL–UÞÐÖVš•ÕŒ–M’PP–UÚPQ]ÐPPQL[•Î^YTÐœØUÌ\Ð›QÓ›•Ô›‘[YQœØUÔYÖLšX›\ÙØÌ›–•M]’QÌ]˜ÛUYÖ›’š•Õž–Lž˜ÌÕžV”Ðœ›–˜L•šÒR›LÕžXÌ›–•ÞRQÎ^RQÑ›YÕžRQÒ›UÍ[’QÔžXŒÐÖ•ÔPTÕTPQÐPPPÑ“”PPPTPPPQÌ^’^PÎSÙžTZÔÜÜRÔÙÛ’šUZÒ^RZÐÐY’ËÍTÚÛZYÛMŒÙÛÖ“\–‘Þ“LÜÍÑÛÜÜÚš]Í\M›MLÐÜ\Œš[Ö˜š›Û\œÓ[[ÝÓXÚ’NMÚPÕ\žLÍYL“ÍÜËÙTM]™R]•šKÖŠÊÝ’žÛS“ŒS”ÌYUœVŠÑ‘ÛV[PšXÊÔ™ÔYÜXM›ž•[^š–Ð™Ì›žUL–Q”LšžÍÚÝ‘Ì™“ÍšYMËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËÊØTPVÐPPSšÐPPYPPP[]ÑTPQØÐPPQPTPPQÔPPPRœÐ‘PP›PPPSTRPPPœÐPPPØTPVÐPPQPÐPPYPPPPPPPPPYÐPPPQPPPPTÝÒPPRXÛUšLš[^PU^PPšPPP]PPPPÖPPPQSTPUÝÐPPQÝÐPPTPPPN‘TPQœÐPPPŒPTPPQTPPPT^PP˜PPPY™ÑPPP‘PPPQSTPUÝÐPPRYÐPPTPPPN‘TPQœÐPPPÔTPPRÐPPT^PP˜PPPZÑPPPÕPPPQSTPUÝÐPPRNPPUPPPPN‘TPQœÐPPPÖTPPTYÐPPT^PP˜PPP[PQPPPŽPPQSTPUÝÐPPR™ÐPPUPPPPPÐPRPPYÑPÐPQPPYÑPRQPPRPPRPÐTRPPTPPÐY’^PP˜PPPX™ÐPPPMPPQSTPUÝÐPPQÙÐPPPSÐPPPN‘TPQœÐPPP‘PPPPÔPPPQÛYÕžX›QœÒQÕžXÛN^SÚP››”›ÛUšÒRXÛUšLš[^QÓ–‘ÕM’QM]™ÐšR˜ÌÓœ[^QÒYÕYØÛNLX›T›ÐØVÐŒØUÔŒPPPPQT™TP”PPPUÚTPQÐPPP”]ÐPQYÐPPQ›ÕÑPP˜ÐPPPTYÐPPPŒPPQ‘PXÐPPPTPPPP[PPPP^”LPRPPPQÐPPPRÐPPSL‘PPÐPPPMYÐPPPPPQ‘PXÐPPPPNPPXPPP^”LPRPPPPLTPPQÐPPSL‘PPÐPPPSQPPQZÐPPQ‘PXÐPPPRYÐPPP[ÐPPP^”LPRPPPP›PTPPSTPPPS]QPPšPPPP[™ÐPPPØÐPPQSPVYÐPPSÕPPPPZPPPYP›ÔPQÔPPPQÐYÐPRÐPPRØQPPšÐPPPMÒPPPPPPÚPVPPPP™ÑPP[PPPYP›ÔPQÔPPPP^]ÐPSÐPPRØQPPšÐPPPLTTPPPØÐPPPÚPVPPPRURPP[PPPYP›ÔPQÔPPPPÙÐ”PPRÐPPRØQPPšÐPPPKÔUPPPØÐPPPÚPVPPPRQÐPP[PPPYP›ÔPQÔPPPPÒÐ™ÐPRÐPPRØQPPšÐPPP^TPPPÐPPPÚPVPPPSLPP[PPPYP›ÔPQÔPPPPŒPÐPRPPPRØQPPšÐPPPYXÐPPÎPPPÚPVPPPRRPP[PPPPYP›ÔPQÔPPPPžÐPQÔPPPRØQPPšÐPPPXYØÐPQPPPPÚPVPPPQÙÒPP]PPPPYP›ÔPQÔPPPPM™ÐPRÐPPRØQPPšÐPPPYÝÕPPPØÐPPPÚPVPPPTÑPPP[PPPYP›ÔPQÔPPPPQ”PPRÐPPRØQPPšÐPPPMYÕPPPØÐPPPÚPVPPPQÒPPSÐPPPYP›ÔPQÔPPPPMÐÐPQÐPPRØQPPšÐPPPT™ÕPPPØÐPPPÚPVPPPQ]ÒPPXÐPPPYP›ÔPQÔPPPP“PÐPTPPPQÛYÕžX›QœÒQÕžXÛN^SÚP››”›ÛUšÒRXÛUšLš[^QÓ–‘ÕM’Q•XÛUš˜Œ™XVÐš˜RX^PYØÌš™ÞÒQÚUYÖ[U›šPš–V›˜RYØUÍØÌÔšÛ”™–LšX›\ÙÖP‘PTPPPQŒYÑTP[PPPYP›ÔPQÔPPPPœPPQYÐPPRØQPPšÐPPPRÔPPPÛÐPPPÚPVPPPRÖQÐPP[PPPYP›ÔPQÔPPPPÍYÐPTPPPRØQPPšÐPPP]YÒPPPŽPPPšÌÓ›Û”œŒÖ›Qœ‘ÕšÓÚP[ÓÐÐ]’QÒœŽZÖ–ŒPÐšÞPŒXÌ›–”Ð\RQÓ›ÖUÍ]V•Þ’ÔÍ^–VŒXÛQŒUÍ[–ŒLXÚ›ŒYÍ\Ö•ÍÒÔÚÙÔŒÒPÐYÒQÎLYŒYÍ\Ö•ÍÒÔPPPSÒV‘PP›PPPVYÐPPPUPPPPœ›ŒYÐ›XŒÒYÙÍ]ÖUÓœ’QÒœYØVYØ›NLQÕÒPPQQÔPVÐPPRPPP[PPPVVž––ŒUÎ]RQÖšUÞ‘ÙØ•ÑŒLšÞQ[Ö[[”›Ò›ÓÐ^RÙÓZPŽQYÙÐMÙRV‘PP›PPPVÐPPPUPPPQQÔPVÐPPSPPPPXPQRÝÎPPÞ›ÐPPPURPPQLÐPP“ÐYÐPQPPPPSÒV‘PP›PPPTYÐPPP‘PPPPPPPPPPPPPPTPPPP”YÐPUPRPPQPÐQQÝÞUPPÎXTPPPQ‘PÐPP”ÐYÐPU]ÒPPSÒV‘PP›PPPU”PPPPÐPPQQÔPVÐPPQ•PPPPRPPPMÔPQØÐPPPÎPPPPQÙÐPPSÒV‘PP›PPP]ÔPPPPšÐPPP‘UÞÖ–YØÌš™ÞÒR›Û[YVY‘PPPPPRÐPPPPÜÐPPPŒRPXÐPPQ[ÐPPPSPPPYŽPQÎPPP’ÐPPPTPPPRY‘PPPPPU™ÐPPPŒPPPŒRPXÐPPQTPPPPSPPPYŽPQÎPPP›PPPRYÐPPRY‘PPPPPXPPPPPNPPPŒRPXÐPPQÐPPPPZPPPPPPPPPPPQPPPPPPPURPPQ•PÐPP•YÐPPPPPPPPQPPPPPPPU™ÒPPQ˜ÐÐPP–YÐPPPPPPPPQPPPPPPPUÐRPPQšÐÐPP–YÐPMÔPQØÐPPP”PPPPQ]ÐPPQS›ÙÍ\•’Ö”PPPPPPPPPQPPPPPTPPPQ›ÐÐPPPPPPPPTPPPPQPPPP˜YÐPVLÒœÛ–UÞØÛ[–V›ÛUž––Œ–•Ôž–UÖ›LŽ]ÙUN]V•”ŒØŒ™‘˜UÙÙ“œR›•ÍRÛQXÌ“š‘Õ”ÖŒ’’˜›T›QÕšÔŒÒšVš–UÞUÞØQÑ”ÖŒ’šPPPPPPPPPPPPTPPPQÐPPPPPPPPPTPPPPQPPPPVRPPRXŒ[’QÔšÑYØÌ›–”ÝÙÖ–Ö•ÓŒ•ÔYÒQÙ™ÐPQ‘ÔTP›ÐPPP]V‘PP”PPPQUVÐ–šPœ•Ñ›–”Ð›ÖVYÖ[U›šPžV•Ñš˜QÕšÔTÐ›VVšÐšÖ•Ó–‘ÛVžP›Û’˜ÚP›ÖVYÖ[U›šP››S™ÍL•ÔYÖ•ÑžX‘ÛÚÓ”Ô^P›Û’˜Ú›ÙÖ–Ö•ÓŒ•ÔYÓRÙØQÑŒ–”Ð]ÙPÐŒØQÛÖ”ÐšÖ•Ó–‘ÛVžPYÖLšX›\ÝPR’šÑTPUÐPPP\QÔTPYÐPPPÝÖ‘PQPPPPSPšÑTPRPPPTÕÍL–UÞÐ”UØÙØÌ›˜›QŒ›Vš•‘]ÙÖLšX›\ÙØ•Û˜Ì›VžPšV•Ö˜ÛUYÖ›T•Ðš˜RX^MR”‘Q•RQÎ^RQÖšÔU”YÖLšX›\ÙØVYØ•Û˜Ì›VžMÖLšX›\ÙÖVÖ•ÑžV•ÔYÖ[U›XŒÒ›Q[T‘’YÖLšX›\ÐPPQPPPPPPPPPTUÕTPÑPPPP‘RX^PYØVYØUÍL–UÞÐš›”›ÚP’”‘Q•RQÓ›ÙÍ\“ÐŒ”‘PP™ÐPPRTPYPPPRQÛ’QÛYQœØUÔYÖ[U›XŒÒ›Q“U‘UYÖLšX›\ÝPPPŒ”‘PP™ÐPPRÚTPYPPPPRQÛ’QÛYQœØUÔYÖUÖŒ–YÕQ^T”Ðš˜RX^MPPPŒ”‘PP™ÐPPSšTPYPPPRQÌLXÌÔYÖVÖ•ÑžRQÒ›•ÍÕQ^T”Ðš›TYÔÕT•Ðš˜RXLÓ]PPPŒ”‘PP™ÐPPPZQTP\PPPPRQÌLXÌÔYÖVÖ•ÑžRQÑŒQÌ]˜ÌÔYØŒZ–”ÍPR›TPQÐPPPT‘ÖTP›ÐPPP•–ŒV•ÍZ–”ÐœÞPXŒÔYØUÍØŒÒšÖ–\ÒQÕÑÕš™ÕšÒPÓYÖŒŽLPÓPPR›QTPZÐPPP[ÖTPVPPPQXÚPPTPPPQM]™Ð››NLVŒ™ÙØÑÑœÖ–Œ”Ð››”žXUÕž“Ð›R›LÔYÐS›QTPZPPPSTTPUPPPQXÚPPTPPPQ”›Ö”Ðž˜VQÎ[RR›Ö”Ðž”ZÛRQÓ›ÙÍ\’R›ØŒÕœÖÐšV”ÐYÖ[›”Ú’ÔÝÙÖ[•ŒPÐšYV›Ò\RÛUYØÒ™[Ö•ÔYÖ›N^RR›Ö”ÐYÖLŽ\ØŒÒYÙÖ”ÍPT›QTP[PPPQ•ØÔPMPPPZ–žPRÐPPQR›‘TPSPPPPTÕÍL–UÞÐž”ZÛRRš’›PÍÔÖYØ–ž™ÐšV”Ð›˜ÛUšÕžRR›ÖUÍÙ[UžXžPš›TYØ‘Õž˜ÞPŒQÑRR›Ö”Ðž–UÌ]Ø‘ÕYÖ‘ÕÙÙÙÐPPPXÑØÔP“PPPPÑžPTÐPPSZQTPPPPPUÛ˜Ì›VžPÖUÞ›QÎ[RQÛV‘Õ•ÔYØUÌZŒ•]TÕÍL–UÞÐš˜Œž˜ÚNZÖ–ŒPÐš˜ŒŒZXUÍZÛ˜šPœšP›Ö•ÑšÖ–M’PÎPPQVžPRÝÐPPPÚÑTPPPPPU’š›“ÖV››SRQÓ›ÙÍ\’QÖ™ÍZÒQÖ˜ÚPš˜Œž˜ÚPŒV›QÑTP[ÐPPP^RTPQPPPP’˜›–š‘ÛÒQÛUÙQÔœ•ÕXÌ›˜›“’˜›–š‘ÛÒQÒœÐšÖ–ŒPÐPPR^ÑTPTÐPPP^RTPQPPPP’˜›–š‘ÛÒQÓ˜‘Î^RRXÑÕYÐS›ÑTPUPPP^RTPQPPPP’˜›–š‘ÛÒQÔœÌÐ˜Ì•YØŒÐYÐS”›ÑTPUPPP^RTPQPPPP’˜›–š‘ÛÒQÒœÖ•ÍZÒQÎ]ÒPPPPTÑTPTPPP^RTPQPPPP’˜›–š‘ÛÒR›ÙVœL‘œÒRœQÕœÒRœ[UYÙÍ\ÐPPPPXØT‘PRTPPPSZQTPPPPPTÕÍL–UÞÐž•ZÙÒR››T›Û[VžPœ›”››”YÐPP”XT‘PRÐPPSZQTPPPPPU•Í\˜›NLØšPš˜ŒŒ]ØÛUž˜Ì›˜šP–›ØŒ”YÐRPœTPXPPP^RTPQPPPP•˜›]XŒÙRQÖœ’›ÚP–›ØŒ”YÐPPÜØT‘PQ™ÐPPSZQTPPPPPU•Í\˜›NLØšPœ›”›Û^L•YØ•ÕŒQÎZÒPPPPS”œTPVPPP^RTPQPPPP•ÒYÖ›’š•ÕYØVYØŒÕŒÎ[SÒ™ÍZØÞMQŒÒžYŒQÔ››^ÕYØÌÔžV•ÑP’”‘Q•RQÎ^RQÖ‘TU”YÖLšX›\ÙÖ‘Î[ÞPXŒÔYØQÑŒ–”Ð››NLVŒ™ÙÖ‘ÑŒTÐ›XŒÒYØUÌZŒ•]U•Í^V–žV–››”š[^QÔšÑYØUÍÙU–YÐš˜RX^MPPPœXZPR]ÐPPQ]V˜ÛTYÖ•Ì]ÙÙØŒÒYØ‘Î]VŒ•žRR›ÖUÍÓžšÙÖ[›–]PPPÖXZPR™ÐPPQM]’QÍLX‘ÝÙØÌ•ÖVšÎ^RQÛRR‘•ÒYÖLšX›\Ý^QÛÔPÐPPPP’˜›–š‘ÛÒQÓ˜–žV–ž–•ÔYÙÕÐšÖVšÐPPTœQTPYPPPUÕŒQÎ[RQÔ›LŽ]Ò›ÌÓœŒØÌÐšL•]RQ”žYTÐŒØV›ÒQÑYØ‘ÑžVŒ•žRQÞ•Û‘TPLPPPU–œ›XÙÖUÍÙÍ^V•Ó–Œ\[UšÒQÒYÕYÖVYÖLŽ]Ò›ÌÓœŒØ•ÕŒQÎZÓÐPPQ”œ‘TP^PPPU–œ›XÙÖTÐ›X‘Ñ›’R›ÖVYØVYØ›NLQYØŒÒYÓZ•LRQÑž’QÑYÖLŽ]Ò›ÌÓœŒÖ›^žP›XŒÒYØU”–YÐš˜RX^MZÑÜÔQXÐPPP“ØžPš˜ŒŒ]ØÛUž˜Ì›˜šP›X‘Ñ›’QÛRR›Ö”Ðœ‘šQÓ›ÙÍ\“ÐPMÜÔPÖPPPP›V‘Q•RQÓ›ÙÍ\’R›ØŒÒŒ–YÙÚšPLQÒYÕž••Í[R›LÔ›ÐžV–ŒVŒQÎ[RPÐš˜RX^Pž––ŒV•ÍZ–”Î\ÑTPUÐPPPT•ÝÔPNPPP‘RX^PœÖ•Í[™ÙÙÙÒ˜›XÍ’QÔœÑTPUPPPPU•Í^V•Ó–Œ\[UšÒQÓžXVœL‘œÒQÓ›ÙÍ\“ÚPPPPPÐX‘PRPPPQRšÐ›–UÌ]TÐŒ–UÞV”Í\ØUÌ\YÖV›QÕL•›‘ÕšÔ[QšÕÛ^ZÚUÔ›ÚÛXÌÕ›V›[˜UÕY[XÒŒÕÍL–UÞ‘RœØŒ“œ•’Ö•[YQœØUÔ•˜›S˜–žV–ž–•ÔØ‘ÎZ˜L›YQ[YQœØUÔ’X‘ÛÕÍL–UÞ‘ZØVŒÕÍL–UÞ‘S–‘Õ“V•Í[™ÚÖ–›VÖUÔ‘Œ”›ÕVŒÔ›ÔÒ›V›LZ›žV•ÕÖUÔ“XV›ÛQœÕÕVŒÔ›ÔÒ›V›LZ›žV•ÕÖUÔ‘XVŒUÍZ–•ZV›VUÍUXÛU›ÕÍL–UÞ‘^ÕžVUÞV•Í[™ÚŒ”›ÕÍL–UÞ‘TœÌÔš›S›LŽZÖ•[XÒŒLÔšÛ”ž•Œ›Q’ŒXšÔœÌÔš›S›‘Î]”›QžT[Qš˜LYXŒ[”LšL™ÌQ™RžVU[XÒŒPPPPRZÞ‘PP\PPPPRÑPPQPPPPÒ“^PRÙÐPPQPPP’PPPZUTPPÛÐPPP^TPPQ™ÐPPQÛYÕžX›QœÒQÕžXÛN^SÚP››”›ÛUšÒRXÛUšLš[^QÓ–‘ÕM’RŒÚ›Í–›’˜•ŽLYÖMÐÚÙÔÐYÙ‘ž’QÕÑÕš™ÕšÒR’QÚUYÓTÐš˜QÑžSÐšYYÒQÓ›ÖVž’RÛUYÖ›NLX›T[ØšPSÔPPPQÑQTPQPPPPV•ÍPÒPPPPÒšPQTPPPRZÞ‘PP\PPPPVQPPP›ÐPPPšXŒŽ\ØÌÔžXUUœ^’œš”œUMVœ[UŒSUŒSUMš–LUŽSMPRZÞ‘PP\PPPPZYÐPPPLPPPÒ“^PRÙÐPPSPPYPPPZUTPPÛÐPPPYPYÐPRÐPPRZÞ‘PP\PPPPR]ÒPPPÒPPPPÒ“^PRÙÐPPPÔPÐPP[PPPUÌLMØUÍL–UÞÐž™UÍLVYLÒ›LÕžXÌ›˜šPœØUÌ\ÐžV•Ñš˜QÕšÙ•“Ú›Í™L“œØŒÓŒXÛUž˜QÛLÌQÑž’QRQÌLYÐ\VLŽ]XÌÔYÓÞP[ÓÔXšPYØVYÔLÕXÌ‘›V”Ð›R›ÛMÒYÐPPRZÞ‘PP\PPPPLPSPPPÌPPPZRPÌ[XšYÙÓÖ›QœØÌ•ŒÛ•›^PÒPÐŽRQÓRÐPRZÞ‘PP\PPPPMÔTPPPÌTYž™žPSYÐPPPVRPPQÐ›X–M“ÚÕžXÛN^VRYØÌš™ÞÒQÒ›QÛÑÎ^˜Ì›X‘ÕYÙ›QÎLYÐšQÐ›X–M“ÚÖ˜ÛLZ›ÛPPPPPÒ“^PRÙÐPPRXÐÐPPTPPPRŒ–˜ÚÊÒPÍTÐŽPÑYÞÖNTÐPPPZUTPPÛÐPPP^PPPPQ]ÐPPRZÞ‘PP\PPPPSÐPPP“PPPPÒ“^PRÙÐPPPÜÐPPPUPPPZUTPPÛÐPPP“PPPQÐPPRZÞ‘PP\PPPPUÙÐPPPÙÐPPPTÐTPSÐPPQÖPPPPXÐPPPV\ÐP’P‘PP]PPPPTPPPP\ÐPPPTÐTPSÐPPQÐPPPSPPPQYÑTPPÍPPPLPPPPÝÐPPPÍ\Ø’ÐP]ÎPPÜÐPPPšPPPPQÝÐPPS]‘PP\PPPXTPPPP“PPPP\‘žPUPPPPRÖPPPPQPPPSQ^S^”LSš˜ÍÕÑšVL”›™ÐPPPPPPPPPPTPPPQÐPPØÌ›–”ÐœØUÌ\ÐžV•Ñš˜QÕšÙ”PPPPPPPPPPPTPPPQŽÐPP™Ö›LLÚœ˜Û’˜ÛPYÖ›’˜”Ð™ÕL›–•^•Û•Ô‘Ø––‘ÑÙÕžVPÐŒÖVYÖ‘Û–L‘žV‘ÕšÐS]‘PP\PPPU]ÑPPPPPPÙÍMVLŽZÖ–ÐPPPPPPPPPPPPPTPPPP™ÐYÐPUL›–•^•Û–ÖVž™ÕšÐPPTÐTPSÐPPQÎPPP[PPPQYÑTPPÍPPPÐPPPRPPPP’P‘PP]PPPPXÙÐPPPÑPPPPTÐTPSÐPPRPPPPXPPPPQYÑTPPÍPPPŠÐPPPRPPPP’P‘PP]PPPP]PPPPÖPPPPTÐTPSÐPPSPPPPZPPPQYÑTPPÍPPPÒÐPPPTÔPPPP’P‘PP]PPPPZ]ÐPPPŽPPPTÐTPSÐPPR\ÐPPP]PPPTPPPPP’P‘PP]PPPP[”PPPQPPPPTÐTPSÐPPRRPPPP\ÐPPPQYÑTPPÍPPPÑPPPPR”PPPPÍPPPTÐTPSÐPPRXÐPPP[PPPPPPPPPQPPPPPPPPVTRPPP’P‘PP]PPPPXÙÐPPQYÐPPPPPPPPQPPPPTPPPPšPYÐPV]ÒPPQÔPÐPPPPPPPPPPPPTPPPP“PPPPPPPPPTPPPPQPPPP^PPPPRÔQPP›PPPR”PPPPØÐPPPŒÑPPVÐPPQPPPP[PPPVVž––ŒUÎ]RQÖšUÞ‘ÙÙPÐJÒQPYTPQØÐPPP’TPPP”PPPRÔQPP›PPPPÐQPPPØÐPPPšÌÓ›Û”œŒÖ›Qœ‘ÕšÓÚPØÛNZRQRPÌTPQØÐPPPSÐTPPQ”PPPRÔQPP›PPP^PPPPÚÐPPPŒÑPPVÐPPSMPPP^PPPYTPQØÐPPQPPPPS]ÐPPQÑž˜Ì•žYÛ˜šP›VUÛÖ•ÔM’QÍZRQÎRR›‘Ö]VUÓš™šLÛ˜‘Î[PPPYTPQØÐPPQPPPQPPPRÔQPP›PPP]PPPPÌPPPŒÑPPVÐPPRÛÐPPP]PPPPPPPPSPPPPPÐPPPPYÐPPPRPPPPPÐPPPPYÐPPPRPPPPPÐPPPPYÐPPPRPPPPPÐPPPPYÐPPPQPPPPPPPPPTPPPPRPPPPPÐPPPPYÐPPPRPPPPPÐPPPPYÐPPPRPPPPPÐPPPPYÐPPPSPPPPPÐPPPPTPPPPQPPPPPPPPPTPPPPQPPPQËËËËËËËËËËËËËËËËËËËËÐTPPPPTPPPPQPPPPYÐPPPRPPPPPÐPPPPYÐPPPRPPPPPÐPPPPTPPPPQPPPPPPPPPTPPPPQPPPPPPPPPTPPPPQPPPPPPPPPTPPPPQPPPPPPPPPTPPPPQPPPPPPPPPTPPPPQPPPPPPPPPTPPPPQPPPPPPPPPTPPPPQPPPPPPPPPTPPPPQPPPPPPPPPTPPPPQPPPPPPPPPTPPPPQPPPPPPPPPTPPPPQPPPPPPPPPTPPPTËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËÎPPPPTPPPPQPPPPPPPPPTPPPPQPPPPPÐPPPPYÐPPPRPPPPPPPPPTPPPPQPPPPPPPPPTPPPPQPPPPPPPPPTPPPPQPPPPPPPPPTPPPPQPPPPPPPPPTPPPPQPPPQËËËËËËËËËËËËËËËËËËËËËËËËËÍÌ‘PPœPPPPÑPPQPPPPÎQTPX]ÐPPPXÐPP[PPP]”‘TPQÜÐPPPRTPPS™ÐPPS‘PPœPPPPÔQPPPÕPPPPÎQTPX]ÐPPS’PPPPZPPPP]”‘TPQÜÐPPQÐPPPRYÐPPS‘PPœPPPMPPPPÖPPPPÎQTPX]ÐPPS˜ÐPPP[PPPP]”‘TPQÜÐPPPTPPQYÐPPRš›]˜UÔÞ™ÚPYØÌš™ÞÒQÒ›ÚPPPPPÜÙPQPPPS‘TPSPPPP]”‘TPQÜÐPPPšTPPPÔPPPS‘PPœPPPX™ÑPPQPPPPÎQTPX]ÐPPRPPPYÐPPP]”‘TPQÜÐPPP™TPPT”PPPS‘PPœPPPVÑPPPÑPPPPÎQTPX]ÐPPQŒPPYPPPP]”‘TPQÜÐPPP“TPPQÝÐPPS‘PPœPPPTÑPPP–PPPPÎQTPX]ÐPPPÝÐPPP\PPP]”‘TPQÜÐPPPXPPPPQÙÐPPQSš›”YØÛUŒRR›ØVYØ•ÑYTÐšXVžPPQPXTPPPP˜ÐPPPSPPPP^TPQÚÐPPP]ÐPPPR]ÐPPQÑž˜Ì•žYÛ˜šP›VUÛÖ•ÔM’R›‘Ö]XUÔ[–ŒLX’œÑÞŽ[RÑÜ^TPQÚÐPPP‘PPPQPPPQÑž˜Ì•žYÛ˜šP›VUÛÖ•ÔM’QÍÓÐšXV™˜Ìš›”YÔÖ[[ÌN\›\ÖVŒ’YÕ™˜›U›‘ÕšÐPSUQPPœPPPUÐPPPLPPPQPXTPPPQ’PPPPYPPPP^TPQÚÐPPP’PPPRPPPQÑž˜Ì•žYÛ˜šP›VUÛÖ•ÔM’R›‘Ö]XUÔQRQÎ\Ö‘Ž\’ÙÒÞPPPPPP^TPQÚÐPPP–PPPPPÔPPPS\ÚPPžPPPSÐPPPQPPQTPXÔPPPQÐPPP^PPPY˜ÔPQÎPPPÐPPPSPPPRÖPPPPPZÐPPPQ˜ÐPPPŽžPXÐPPR˜ÐPPP\PPPPY˜ÔPQÎPPPÖPPPPRÙÐPPQ”›ØVYØVYÖTÐšYØÙØUÍÙÚRžXŒ™VUÌRQ”›Ö–›R›ØŒÕœÖÐ˜›^RQÒ›Rš’›ÞPšV–ŒÖ•ÕRQ]S“PPRÖPPPPP[]ÐPPP›ÐPPPŽžPXÐPPRÙÐPPPXPPPPY˜ÔPQÎPPPÌPPPTPPPRÖPPPPP]PPPPQVPPPPŽžPXÐPPSPPPPP\PPPPY˜ÔPQÎPPQPPPRÝÐPPRÖPPPPP^PPPQYÐPPPŽžPXÐPPSLPPP\PPPPY˜ÔPQÎPPQÐPPPRÝÐPPRÖPPPPPLÐPPPÍPPPŽžPXÐPPS”PPPP]PPPPS”]ÍÑÑS‘PPœPPP^YÐPPP•PPPPšPX]ÐPPSÕPPPUPPPTUÞØŒ“šÛVžPV–ÙØÌÐšL•YÖ›N^RR›Ö”ÐžXUÍ[–[•›V›UžRQÖšUÞPPVTLPQÜÐPPPPPPR]ÐPPQS™ÞÒQÍ]™Ðš˜ÛUšÕYØ‘ÑXŒÕŒQÖ˜ÚPŒSÐÐšÛ’šTÐ–šPž˜VPPPPQ”‘TP]PPPVTLPQÜÐPPP›PPPPRTPPPQÑS‘PPœPPPYTQPPPŒPPPšPX]ÐPPSPPPUPPPVTLPQÜÐPPQPPPPQ”PPPPÝÙÕLš™ÞÒQÚUYÖ[U›š›ÙÔÍPQÍPPQPPPRÐPPQ“›ÕŽ^™Ì’PÐœÞPšØUÖ›V–››”YÖ›’˜”ÐŒQÕYÖ‘ÛV›UžV•ÍZ–”ÐœšPšYÖ›V–ž˜VÚPPPT‘TPRPPPJÖÔQPPPPÌÑšPXÝÐPPQÐPPPQPPP]TPRPPPPSÐPPPRPPPSÕÑPPžPPPQÐPPPQPPPPUQPYTPPPP”PPPPZPPPPQNPRÐPPPVPPPPUPPPP”TPPPPPPXÔPPPP™ÐPPPUQPYTPPPRPPPPUPPPPVVž––ŒUÎ]RQÖšUÞ‘ÙØ›•ÓŒÛUš–YÔÓTPPQNPRÐPPP‹ÐPPPPÔPPPP”TPPPPPPTPPPPšÐPPPUQPYTPPPQPPPPVPPPXUÍL–VUÝÙÖ–žXŒÒM’QÕYÕžV•ÔYÙÍ^V•Ñš˜QÑšX‘ÕYÖLŽZÖ•ÙÔÕÞÖ•ÙÐœØV›ÛQœÒQÞ›YPÐš˜Œ”›RÞ›ÙÐPPŽTP“PPPZ™ÎPRÐPPQPPPQÐPPQÛYÕžX›QœÒQÕžXÛN^SÚP››”›ÛUšÒRXÛUšLš[^QÓ–‘ÕM’Q[Ø‘Õ›–UÝÙØ•ÑŒL™ÙØ‘ÕVŒÔ›ÒQÓ–‘ÕYÙ‘ž“ÚPPPPPšÙ‘PTÔPPPRMPPPPPPQÙÑPPPMPPPÓÑPYTPPPP™ÐPPPYPPPZ™ÎPRÐPPPŒTPPRPPPRMPPPPPPU]ÑPPPÐPPPÓÑPYTPPPRPPPPTPPPPZ™ÎPRÐPPQPPPPQPPPPQ’šR“T•S˜–žV–ž–•Ô”Ö–›Û–›ÛT–L““XŒ™˜Ì\ÛNPPPPPPPPPTPPPPQPPPPNPTPPTUÓš•Î[•‘Î]”[[–ŒŽL•ÑŒ•Œ[[ÌžXÛN^PPPPPPPPPPPPPTPPPQÐPPPPPPPPPTPPPPQPPPPYPPPPQžXŒ’š[[ØVTLŽLX›”›ÚÌ\ÌŒZÓ›Ö–Ö•ÓŒ•Ô™˜ÌÕÌÛ[N\ÖÐžXŒ’š[[ØVœ–PPPPPPPPQPPPPPPPPSZÐPPP•XŒŽS–UÍMULÛ[N\ØÝÐPPPPPPPTPPPPQPPPPLÐPPQ”˜ŒZ››ØVž˜›•Ò›Ö›ÌÔ›‘ŽZXVž˜‘ÛV“ØŒÔ‘˜›NLVŒšÖ•ÌZUÍ\›YØVž˜ÛUžÕž™ÕšØÛUUÛXUÍ[•‘ÑšX‘Õ’˜ÌUXUÍ\Û‘Û–•Ô–L“œØŒ˜ÙØ–ž™ÐšV”ÐšÐœÖ•Ñž™Ð^›NLX›TYÔ›‘’QÑš–LN\ØŒ˜Í’PÐšXUÙ––YÙÚšPš‘Þ™•šÒQÌZQÛÌØUÍÙÚÞPš–V›ÚPPPPPž™šPQ]ÐPPRVŠÑTP\PPPU‘ÚQÓ™ÍL–YÒÐÚÙÖ––•ÕšÖ•ÔYÙÚQÕÑÕš™ÕšÒRŒX•ÙÓP•XQÛ’QÌ[UÍ^’QÑRQÕžXÛN^RQÎ^RQÓ˜Û’ŒXÒ›ÐšÖVšP[ÙÞPLPPQ™šPRPPPSÍJÑTP\PPPPU‘ÚÛUYÖV›R˜žPUÍMRRX•Ò˜’YØUÍÙÚÞPšØVŒÛ[YœŒ’PÍÕÑÚP^S•PSRQPPPPšžPPÙÐPPQSš›”YØÌ•žYUYÙÚÞPžV–ŒV–ŒP•XQÕYØÛUš‘ÕžRQÛ’QÞ•Û•ÔYÙÎÒQÒœ\ÒR›Ö›ÌÔ›ÐYÖ[[ÌÞÑTP^PPPP\›ŽP‘PPPPËÙžPP”PPPQSššYR›UÔYÒQÒœ\ÒQÎ]X’ÙØQÑŒ–”ÐYÖ[[ÞPœÖ•ÖŒPQÙžPPÝÐPPSÙÑTPTPPPJÒP[ÐPPPJÑPX™ÐPPP›ÐPPPYPPPPPPPPÐQRœØŒ“œ˜Ì›–”ÐŒÖVYÖ[[–Œ•žRR›ÖUÍÙÚQÑšXÌŽ\Ù›QÌZQÛÌÒPÙÞZš–ZZÝRQ[“ÚPPPPP]ÙÐ‘PSÐPPQŠÐQTPSÐPPPTÕÍL–UÞÐØ‘ÎZ˜LÔXÑÕYØ›•[UžSP’˜Þ›ÙÒQ“›ØŒÕœÖÐšV”Ð˜›UYØŒ–M’Q\ÒQ\ÒQ\ÒQYÒÑYØVYØÛUž––Œ–•ÔYÙÚ™ÙÐPPPYÒPTPPPPÙYÐ‘PS]ÐPPPPPPPPQPPPPPPPPQQPPP–UÍZØŒÙXŒŽPØUÙUÍZØŒÙXŒŽU•ÑœØ‘VžVUÌ[‘Õž–LÒœÒ˜ÚÕžXÛN^T‘Û™[Õ‘Î]•LŒZ‘Þ˜VVš˜QÕšÔ›’š•Õ•V›’š•Õ•VÖ˜V–”ÕÍL–UÞ‘VžVUÌ[L›–•M]™UXŒÕ›˜QRYÕž”ÕÍQXUÓŒUÎ]VVX›U›‘N[V›“›”˜ŒœŒ’ŒV›\Ö•ÍUXÛ[ÐŒžPŒXÌ•YÖUÍÙÍ\›[UÑœØVÐŒUÒœÖ”Ñ‘ÕL‘V•Ó–‘ÕžT–žXŒÒ‘ÕL•VUÒœÖ•UžXÛN^ULŽLXÛS›Ö‘˜–ŒUM]™UXŒÕ›˜QRYÕž”›N^UŒ•œŒšÌ™™ŽZYV›Ì•ÑÕš™ÕšÖ’YÕž”–ÛQ”VUÔšØUÍ[˜ÌÒ›‘ŽZXVž•‘Î]•ÑYU™UÙÙ“˜Vž˜UÍ[•Œ•œŒšÝÐPPPPPPPPPPTPPPQPPPUÕ›YÎL––’˜Ì]™Q”XŒÙÚÎ[SZÍ]™UXŒÕ›˜QRYÕž•‘ÎQV•Ó˜–žV–ž•Œ•œŒšÌšU‘ÕL•VUÒœÖ••ž–•Ô•XŒŽS–UÍMT[›–ŒXÌ•šÖVšUÞ[^’YÕž•NL•Í]™ÙÔ[›–’˜›™š–•™UÙÙRœŒ™Û›ÖUÍS–VÙÌPØVž•Ñ[[ÌT˜ŒŒ™ÐPPPP]ÐSPPR›T™N^˜VQÒœŒ™ÚPŒQÑRQÑœØ‘ÎLÖ•ÔYØ•ÑUÌLX”ÍÔÖM’PÝÙÕLš™ÞÒQÒ›QÞ™•žRR›ÖUÍ’PPPPPPÑTP]PPPSSTP™ÐPPPPPPPPPPPPR›T™N^˜VRUÞÖ–YÙÚšPš‘Þ™•šÒQÌ\›[ÌRQ[“ÚP\ÒQ“›ØŒÕœÖÐšV”Ð›˜ÛUšÕžRR›ÖUÍ’QÐÑTP]PPPPZ›ÓTP›ÐPPP“ØŒÔYÖ•Í]™ÙÒQÒYÕž’QÛRQÔœLÔ™˜UÔ]RQ[“ÚP\ÒQ“›ØŒÕœÖÐšV•ÙÐPPÍÞPRTPPPS›QTPSPPPV›’š•Õ™–LŽ]YÕYŽ^˜VQÔ––YØ›NLQÚUYÙÚRœŒšQÞ›YPÍÔÖM’PQÞPSÐPPS›QTPSPPPV›’š•Õ™–LŽ]YÕYŽ^˜VRÞP––”ÕÍL–UÞÐ›XÛQ•ŽZ˜ŒL•ÍLÓœ[U]RQ[“ÚP\ÒQ“›ØŒÕœÖÐšV”Ð˜›UYØŒ–YÓTÝÙÓZ]ÙÓÝÙÓÐÐšYV›ÝÐPUÍTPÐPPPPÚ‘PR]ÐPPQM[•ÔYÒQÒYÕž’QÖžXŒŒÙÚQÔœLÔœŒZÛšÙÖ[•ŒQÛQÛ’QÎ]X’ÙÒQÒYÕž’QÞ˜›XÐPSÑQTPQPPP]TTPÛÐPPQš‘PPÝÐPPQÎ[V›“›ÙÒQÒœŒ™ÚPŒQÑRQÒŒV›V›Ú›ÙÐPPPP’UTPYÐPPPSZ‘PQ”PPPQ•XÌÕØÑÎ^YÕšÕ–›XÌ•ŒŒ–›XÌ•Œ“–‘Õ˜V–•–›XÌ•ŒNL•Í]™ÙÔ[›–‘ØŒÒ“ÙÌU–ŒV•ÍZ––PPPPPPPTPPPPQPPPPTÔQPPQUš[[Ì’œ™˜ÛUUÛXUÍ[•Û˜Ì›VŒ˜–žV–ž˜UÎ]UÎZÖ•L\ÌÓœ›YÙV››N^U[^ÞVUÒœÖ•L\ÌÓœ›YÙV››N^U[^–•VUÒœÖ•L\ÌÓœ›YÙV››N^U[^ÞVUÒœÖ•“Ö•Óœ›[ÐŒØUÍZØŒÙ˜Ì›–”ÐœÞPŒŒŽÖ[[“ÞP”Ö–ŒV–Œ•ÔM’PÝÙÕÑÚPPPPQZ‘PSPPPPÜQÑTPRPPPT›Qœ‘ÕšÒR’RšÛ“›”›LŽZÖ”ÐšX‘ÎZ˜^PšXŒ”SÚPPT’VTPÓPPPP‘ÖUÛÖ•ÔYÙÎØÑÑžXÌ•YÖ[^–LœÙØQÕš‘ÕžSÚPPPRÑÑTPYPPPPT›Qœ‘ÕšÒR’R›UÔYÖLšL™Ì’PPPPRšQÑTPVPPPT‘Õš˜Œ”›ÚPŒQÛXVœUÞ[UšÒQÎ^RR›Ì•ŒQÒ››N^V”ÐŒXÌ›VžPœT›LŽZÖ–YÖ•ÍZ˜ŒÕYÕžV•ÔYÖ–žXŒÒYÙš‘ÕYØUÍ\Û‘Û˜UÍ[“ÚPPMÖVTPÍPPP‘V•Ó–‘ÕžRQÕVLŽLX›”›ÛUšÒQÕžXÛN^RRØUÞQÔžVUÛXUÍ[’R›Ö”ÐšÖ•Ó–‘ÕšYÖ›V–M’PPZÚPSÝÐPPQVšUÞÐŒžPž˜L›ÒQÒYÕž’QÖ˜ÚPŒQÕYØ‘ÕVŒÔ›ÒQÙURQÛRR›Ö”Ð›XÛQ”Ð›Ö•ÑšÖ–•VV›––YØ–ž™Ð›ÖV›QÑŒQÞVŒQÑž’QÌZ›šÙÖ[›–YÖVYÙÚQÓ˜›”››”ž˜VQÎ[RR›Ö”Ð›XÛQ”ÐžV–˜Û”ž”›’š•ÕYØQÕš‘ÕžRRÖ•Óœ›[ÐšØUÓŒUÎ]VVRQÛÒQR›ÖVYÙ‘ž˜›”YØÒ™[Ö•ÔYÖ[šÙÖUÔšÖ”œLÔ[ÒÔÐ˜ÚPžV–›ŽLØV›Ö”œLÔ[ÒÔPPNRXÔPØÐPPPXšP‘PSÐPPQ“™š–”ÐV•ÕšØÞPŒžP›ÖV›QÑŒQÞVŒQÎ]V”ÐšYV›ÑÕš‘ÕžRRšVYÙÚÛUYØÌš™ÞÒQÒ›PÐšYV›ÞP›XŒÒYÙÚRUÙÙYÖ[•ŒR›Ö–›QÑžV”Ð˜›^RPÐšYV›ÞPœšPŒQÕYØÌÔžV•Ñ[ÙÔPÐPPPÛZP‘PRÙÐPPSÒQTPUPPPPUQÑšÖ‘ÛVžPšÐŒQÕYÖ•ÍZÒQÎ[RR›Ö”Ðž––ŒV•ÍZ–•Ž^–•ÓŒUÎ]RRÞPŒÒ›R›ÖUÍÖTÐšYV›QÞ˜›XÍ’PÐšXVž“P”XÛNZVUÒœÙTÐš–Vž–•ÔYÖ[šÙÖ‘ÑŒTÐš˜ŒÒžYŒUÎ]PTRQTP‘ÐPPPT[ÚÔPÚÐPPP“˜ŒÒ›R›ÖUÍÓZ•LRRUÙÙYÖ‘Õš˜Œ”›Ð[ÖŒŽLPÐŒÖ•Û˜Rž’ÔÍÕLÔžV•ÑQÛ’RžXŒ’š[^RQÓ˜Û’ŒXÒ›PPY’ZÔPÓPPPPÙšT‘PRÐPPQSššYQÒŒXUÞÒQÚV›VUÍÙÑšX‘ÕYÙ›QÎLYÐš›šÙÙ•œŒšÌ›”™UžRQÌLXÌÔYÖ[UYØÑÎLÖ–YØŒ–YÙ’QÒŒYÐœÞ›ÙÐPUÒÑTP[PPPPUNLQÕXŒÕ›˜PÐšYV›ÞPœšPž™›UÌÙÎÖ‘Õš˜ŒŒ]ØÛUž˜ÞPŒÖ•Û˜Rž“P’˜Þ›ÙÐPPLZPS™ÐPPS›QTPSPPPT›‘’Rš[^Rž–•ÔYØ•Î^V”ÐšYV›Þ›ÙÒR›ÖUÍÙ•žV”Ð•ÑYÐŒžPšV”ÐŒXÌ•šÒQÖ˜ÚPŒQÕYÙš˜‘ÕYØÌÔžV•ÑQÎ[RQÚV›VUÍÙ•œŒšÞP[Ù’[ÔPœÐPPPÖZPT”PPPQœQYÐPPPPULŽLXÛS›QÍ[•Ôž’R’QÚUYÖVYØ‘ÕšÌÔYÒQÒYÕž“Ð›˜ŒÔM’PQZPRÐPPP’ÓTPSPPPPÌš›”YØQÑŒ–”ÐŒÖ•Û˜RM’PÐšXUÙ––YÙÚšPV˜›•’œM’PPPSV\ÔP’PPPP‘^PQÝÐPPQÌZQŽZXVž’QÔ›Û[–•ÔYÖ›’˜”ÐŒÖ•Û˜Rž’QÛ“ÚPYØÌš™ÞÒQÒ›QÞ™•žRR›ÖUÍ’PPPPRÓTPZPPPPZÛÜÔP˜ÐPPPØ‘ÎZ˜L˜›”››””Ö•ÑšÔ–žXŒÒ“–UÞXŒÒ•Ô••ÓŒUÎ]TÑÕš‘ÕžV–Ö•ÓŒ•Ô™˜‘ÕXÛUUÛXUÍ[–’YÕž”‘Õš˜ŒŒ]ØÛUž˜Ì•šÕL›–•”˜ŒÛYV™˜‘ÕšÌÔ‘V•Ó˜–žV–ž•Û–š’‘˜Û’˜ÚÞÕžVUÞ•L•š™Û˜›šÛ“›–žXŒÒ•–ŒV•ÍZ––’V•ÑšÖ–”VVž–•UžXÛN^T‘Õš˜Œ”›L•žÕVL•‘˜Û’˜ÚÕ•ÓŒYÕ•–ŒV•ÍZ––‘˜Û’˜ÚÛYQœØUÔ‘ØÛQ•S˜›”››”•V›^ŒZŒ›••[UžU[Uš‘UžXÛN^T[QšÕÑ›˜UÓ“ÙÌZV–‘ØÛQ•T›Ì“žXVŒŒÒ”Ö•ÑšÔ–žXŒÒ’˜›–š‘ÛÔ›’š•Õ‘V–š˜Û[ÙÎ^UŒ›V‘ÎLÔ‘Õž–LÒœÒ˜Û›UÔ‘˜Û’˜ÚÔœLÔœŒZÛ›–‘’›UÔ‘˜Û’˜ÚÖžVUÌ[LŽ]YÕY“œ[U”Ö•ÑšÔ–žXŒÒ•L›Ô›’š•ÕUÙLN]YÌZV–œÖ•Í[™ÚXžPXŒÔYØÌÕØÑÎ^YÐ–›Vž––ž’QÒœŒ™ÚPŒQÑRQN^SÞP›˜ŒÔM’PP™Ú”‘PSÐPPQ’›UÔYÖUÍØŒ–›XÌ•ŒQRQ]RQ”›ÖVYØVYÖUÍØUÞÖ•ÙÐŒ–UÞV”Ð›XŒÒYØŒ–›XÌ•ŒÌYÕž™›UÌÖ‘ÛÒQÍ]™Ðš˜ŒLUÛRQÕXŒÕ›˜PÐšYV›ÞPŒžPšÖ•Ó–‘ÕYØ›•Ó›Ö››S›Ì“˜–žV–ž˜UÎ]RQÌ]–‘Õž’QÑžV”ÐXŒ[QÒŒYÐŒQÕRQÌLXÌÔYÖ[UYØÌ•ŒR’R˜•ÕŒQÛVŒ[•ÔYÖTÐšYV›R’R›UÔYÖ›N^RQ’“T”ÐœØÐŒUÒœÖ•M[•ÔYÖTÐšYV›R’R›UÔYÖ›N^RQ’“T”Ð–šPŒUÒœÖ•M[•ÔYÖTÐšYV›R’R›UÔYÖ›N^RQ’“T”ÐÐŒUÒœÖ•M]™UXŒÕ›˜QRYÕžPPPPPPPPPPPPTPPPP“PPPPT[QšÕÑ›˜UÓ“ÙÌRYÖ›X•ÑU‘ÑšX‘Õ‘˜Û’˜ÚÔ›LŽZÖ•ÒŒV›V›ÚÕžXÛN^UNL•Í]™ÙÔ[›–‘ØŒÒ•–ŒV•ÍZ––›”›‘”˜ŒZ››ÙV›Ì›UžVV›‘Ô›LŽZÖ•Ô‘˜Û’˜ÚPŒØQÛÖ”ÐžV•ÑšØUÍ[’R›Ö”ÐšX‘ÎZ˜^P›Ö•ÑšÖ–”Ö–›Û–›ÐšX‘ÎZ˜^P–L“ŒXÛUšÓP•XQÛ’QÛ’QÓ˜›“œ‘ÕžV•ÔYÖLŽ^XÛ•ÙÛ˜šPšYTÐŒQÕYÖ‘ÎZ™Ì[›”šÛ˜šÕžXÛN^RQÙœ›XÙÖ[^–LœÙÙÖ•ÙÜ›ÎP›ÐPPP‘˜Û’˜ÚP›––ŒUÍ[’QÒœØŒ“œ’QÓ˜›”››”YØÌ›–•ÙÐPQZžPRYÐPPQUžXÛN^RRØUÞR›UÔœ›XÙÙÚQÒœØŒ“œ’QÓ˜›”››”M’PQžPRÐPPQLZ‘Ö˜ÛL[Ðž–•ÓŒUÎ]RQÚUÔ›ÚMÕL‘XÞPœØV›ÛQœØÞPŒØŒÕœÖÐšV”ÐŒQÛ’QÞ˜›XÍ’PÐšYYÙÚÛUYÖV›QÎ]X’ÙÒQÒYÕž’QÞ›”PSTQÐPPP›ÚÐ‘PQPPPRTQTPSPPPUÑœÖ›N^X•ÕšÒQÒœØŒ“œ’R›”›ÐŒžP›–•Í[ÛQŒ”ÐYÖ[›–YØŒ–YÖ‘Õš˜ŒŒ]ØÛUž˜Ì•šÒQÓ˜›”››”\ÒQÌZQÛÍØVM’PPÙÚÐ‘PR]ÐPPSSÔQTP\ÐPPPTÕÍL–UÞÐ‘ØÛQ•ŽQŒL•ÍLSœ[U™”›^žœÙÔÖM’PÝÙÕLš™ÞÒQÒ›QÎ]V”Ð–š›ÙÓPÝÙÓTÝÙÓZ]ÙÓ]ÐPZÔ‘PR”PPPPÕÔ‘TPYPPPPT–žXŒÒYÙš‘ÕYØÛUš‘ÛVžPUÙ^PYÌZV–M’PPPU’‘TPÒPPPP”Ö•ÑšÒRXŒ[’QÌZŒ›’QÍLX•Ò›Ú›ÙÓRÐYÒ‘TPœÐPPP‘˜Û’˜ÚPŒØQÛÖ”ÐžV•ÑšØUÍ[’QÖžVUÌ[QÔ›Ì“žXVŒŒÒM’PPP\‘TPÖPPPP‘˜Û’˜ÚPŒØQÛÖ”ÐžV•ÑšØUÍ[’R›T™PšÖ–š˜Û[ÙÎ^SÚPPLR‘TPØÐPPP‘˜Û’˜ÚPŒØQÛÖ”ÐžV•ÑšØUÍ[’QÔœLÔœŒZÛšÙØUÔM’PPQZÚPR]ÐPPQUžXÛN^RRØUÞR›UÔœ›XÙÖ›’š•ÕYÖLŽ]YÕYÐž˜VÚP]ÚÚPRÐPPPQ“œ˜VÖUÒœÖ•VžVUÌ[QÕVLŽLX›”›ÛUšÒRÙÙÕÑ›˜UÓ“ÙÌZV–YÓRÙÖUÍZÒQÞ›YPÐYÖ[›–™ÚÚPSÐPPRM”ÑTPSPPPP[\TPVPPPP“˜Vž˜UÍ[”LŽ]Ò›ÌÓ›‘“œ[U“˜Vž˜UÍ[••LÔžV•ÑÌV›VUÍQV•Ó–‘ÕžT–žXŒÒ•˜›[XVœUÞ[UšÔÒ›V›LZ›š[^Û˜Ì›VŒYÕž”›N^TÛ•ÑZUÔ›ÚÌ\ÌÓœ›YÙV›Ì˜ÚÞÕžVUÞ˜›U›‘ÕšÐPPPPPTPPPPQPPPPZÙÑPPQRœŒÛUš•’›UÔ“˜VVš˜R›UÔ™™ÛÔ‘Õš˜Œ”›‘^ÕžVUÞŒÕYL\ÌŒZÓ›Õ‘ÚRšPšYV›ÞPšØUÔYØ›NLQÓ˜›”šUÍÖTÐ›YÞÒRš‘ÛÒR™ÔYÖ‘Û™Û˜›QžYURšÐUÙLN]YÌÖVYØÌÔšÛ”YØŒ–YÙÚQÔœLÔœŒZÛšÍÒQY™ÙÓÐ‘™R›LÔ›‘ÙÐPPP]ÜTPÎPPQÞPQPPPPRPTVœ[ÞÐSTTPTXTÛÞÐS”ÐPYÓÌÐQQÞ\SVPPÍSPPPPPPPTPPPPÐPYÓÝ–ŒV•ÍZ–”ÐŒÖUÍLÞPŒžPš˜ŒÐRRÒR’QÒYÕYÓPÙV›ÞPœšPœØV›ÛQœØÌ’ŒV›V›Ú›ÙÐPPPTR”TPÒPPPPš[‘PQÝÐPPQU•ÓŒYÛVžPž––ŒV•ÍZ––YØÒ–’š–•ÔYØ•Î^V”ÐšÖ•Ó–‘ÕšÒQÒYÕž’R›ÖUÍÖUÞØŒÙÐ›XŒÒYØŒ[QÒœØŒ“œ“ÚP\ÒQÌZQÛÌØVM’PPPZÒ”TQ]ÐPPQÛ‘PQÐPPQ[Ø‘Õ›–UÝÙØŒ–›XÌ•ŒÚP]ÒQÖ™ÍZÔL‘RŒÔYÖ‘Õš˜Œ”›QÍ[RYÖ[^–LœÙØUÖYÖ›Qœ‘ÕšÒQÑœØŒ[’R›Ö”ÐŒÖVÝRQ’›ÌÕœÙYÙ›ØÐšV”ÐXŒ^–•Í^–•SššYQÔ›LŽZÖ”ÐV–QÒœØŒ“œ’QÒ–’ÜÒRØUÞQÕÑÕš™ÛVžPŒžPšÖ•Ó–‘ÕYÙÚQÚUÔ›ÚP–šPŒQÕYØÒ›[™YÖ[^–LœÝRQ’›ÌÕœÙYÙ›ØÐšV”ÐXŒ^–•Í^–•UžXÛN^RRØUÞR›UÔœ›XÙÖ[›–YÖ›N^RSM•‘TPYPPPPVUQTÐPRPPPPš˜ŒŒ]ØÛUž˜Ì•šÒRœ[UYÙ‘ž’QÍ]˜›UYÖ–›šPŒQÎLVŒ™ÙØVYØ–ž™ÐšV”Ðž––YÙÎØÌŽ]–›ØUÍ[’QÖ˜ÚPš˜ŒŒ]ØÛUž˜Ì•šÒQÞÕžVUÞ˜›•ÓŒÛUš–YÙ‘ž’QÍ]˜›UYÖ–›šPŒQÎLVŒ™ÙØVYØ–ž™ÐšV”Ðž––YÙÎØÌŽ]–›ØUÍ[’PÙÞQÎ^RQ\QÖ˜ÚPš˜ŒŒ]ØÛUž˜Ì•šÒQÞÕžVUÞ•’œ•ÔYÙÎØÛUŒXÌ•YØR›V›LZšPŒUÒœÖ”ÐšYYØVYÙ‘ž’QÍ[UžRQÛXVœUÞ[UšÕU›ÐL’QÒYÕž’R’QÔ›LŽZÖ”ÐœYÌ]ÒQÚUÔ›Ú]ÙÖŒŽLPPPMœTPÙÐPPPØZÚPP™ÐPPQM[•ÔYÖVYØ‘ÕšÌÔYÒQÒYÕž’R’QÔ›LŽZÖ”ÐœØV›ÛQœØÞMÔÑÑŒ–•ÙÐPÔÖTPSÐPPPS\ÔPÑPPPPØZÚPP™ÐPPQRœŒÛUš”ÐŒÖVYØÛUšÐŒUÞÓÚP\ÒR›ØŒÕœÖÐ›ÖV›QÒ›•Í’PPPPQÞVTPVPPPZ˜ÔP”PPPP‘XUÔYØ›NLQÔ›LŽZÖ”Ð››NLVŒ™ÙØ‘Û–š’M’RÞVTPYÐPPP^’ÔP”PPPP’˜‘ÞŒ‘œÕÛ–š‘“›LÔœŒUYV››U›‘ŽZŽ\Ö•Ñž™[Ø‘Õ›–UÝÙØ‘Û–š’ž–•ÓŒUÎ]YÖ”ÍÔÖM’PÝÙØ–ž™ÐšV”Ðœš›ÙÓPÝÙÓTÝÙÓZ]ÙÓ]ÐPÛP‘PRTPPPPÓÖQTPVPPPPUNLQÕXŒÕ›˜PÐšYV›R’RšÛ“›R›Ö”ÐœØV›ÛQœØÞPž–•ÓŒUÎ]RQÚUÔ›ÚMÔÑÑŒ–•ÙÓÐ“Ö•ÕšÓÚP“[P‘PTPPPRZVQTPRPPPPXÌŽLXÛS›QÌLXÌÔYØQÑŒ–”ÐšÐœÖ•Ñž™ÐYÖ[›–YÙÎØÑÑžXÌ•YØQÕš‘ÕžSÞP›˜ŒÔYÐPPÙÛP‘PQÙÐPPSVQTPXÐPPP[\TPVPPPP]ÓQ^Q]Ó^LQ]ÓšLÓQÝÓÕ]ÓU^Z‘^“U^•L“UÞÑMSZ^SU^SZ“^S‘LSZ–^Sž’MZšÞ“Q^^’^“^“L^•^“š“LÓ^™Þ“Õ]Ó‘LZ”^“‘L•L“‘ÌÑMS•LSU^S•LS‘LS•LSž•M•Ì“Q^š’L“^–Lš•L“š–LÓš™Ì“ÕÝÓž‘LÓZ˜Þ“ž”LÓ•Ì“ž˜ÌÓÑÍSÑMUÞSÑM‘ÌSÑMž™ÍÑÍSQÞÕMS^šÌÕMSššÌÓÕÍSÔPžÔÐP\Ð‘PPŒMÔÐP\Ð‘PMÔÐP\Ð‘ÔPŽ\”ÐP\ÐÔPŽTVXLÐS[ÙÕQQÕÝVPPÝÒœQÐPœ•ÐP\ÑÒTYPQQÌ]VPPÝÔQZPTXÕÌÐSMÐŒX•ÐP\Ñ˜ÌQRÝVPPÝÔYÖTÐQRVPPÝÕÙÙÖQQÑ]ÖPPÝÔÚ[›ÙQQÕÖPPÝÕMVÝÑYÐ›ÍÖÐP\ÑšÐÑ]–PTX“Ì^ÐS•[NUÜØÐQRÝÖPPÝØPM]ÞPTYÌ^ÐSœQZ˜Ì™Ð–ÐP\ÑÞQM[˜˜ÑXQR]ÖPPÝÖNZÕÑÕÐ‘PTVQÌžÐSŒÓ]ÙžPTV‘ÌžÐSŒQšÑÚÐTXQÌžÐS
ÐÕÔÌULÞ‹ÐTPPPPPPPPPPPÐNZÜšÒ]”PPPPPPPPPPRSÙ–P›ÐPPPPPPPPPR”ÔPZYÜÒÛÜÔPPPPPPPPPPPÍSS^]ÔÝPPPPPPPPPM]ÑÑKÝTž”šÐPPPPPPPPZQÐ‘Z^XÔPPPPPPPPPRÜY›JÝP^PPPPPPPRQLŠÛS[Ñ”ÐPPPPPPPÙÞU’ZÜÐZRMÍPPPPPPPP“ž‘›M•Í]ÐPPPPPPRUÝRž’”šSœÐPPPPPQQL’Ñ“šœ[NPYPPPPPPQÚÜ™ÚÌÒÛQÑ]ÐPPPPPM“œRYÙXËÍQZÐPPPPYÓœ”PL”X˜U™P˜ÙPPPPPRÒV[ÒY\ØQUÒÝÑYÐPPPPÌÝœÚVšRÛ”ÒÚÐPPPPVY•Í\MÊÚÖTÕÓYPPP[ÑÍU“]ŒÍZØS‹ÜYÐPPSZ^”ž[JÝÐÙÍTT–PPPPÍ›Ò›^“SPšŒŒ\’XÐPPYTZÔS”ÌÌÔØØ‘TPPUR‘Q•SØÖXÔKÐÌØ^PPRÕP›TÚ™ÌÑÓLUÜVXÐRPÑÕÖU\Ú’UÍÌÞYQQTPYÍ‘ÎœÍÔÝ[“[ØP^T•PRÓÓœPš›TÜÛÒY›Q›œÙ”ÚUÔŠÞM‘UPÝ”ÒJÙÔY^ÜÑLÖ”ÖT•TLž^Ò’•QÌÙ–•UTÛØMœÚØŒŽPÙÒTMÙ‘ÞLPÕÍÓ\ÕÑZ’^š\ÌÒ‘’ZR•ÙZ
Û’˜ŠÝŠÞKÐ›M”šØSÔ”žžQYKËÙUQTM‘”QQQ•SÜMYÌ]P’“Q›ÊÖ”ÔÞSÍÕ’ŽJÓL™RŒÞœœPÓœÖÐ˜˜™ÑXœRÒÒÓZÚÕ’MÑYÔÑUÝUÍ””SÙÕÜYžQ›ÕœÔYTVL]LÑT–^ÜÜY•Y“ÊÚ[›œÜœš›ÙÚËÖ“ÌL–\Œ
ÕÜLMÍÌÞ›Ù•‘T˜ÝšTšR•Œ™Tž
ÜÙMÔÔÚÙÓÔMËÔ’šLR™ZŒÕŒœZ™\Ú”’ØŒNQ–[ÛÛYÍ”›”ÜÒL™šY‘ÙŒ›Œ“ÙRÝ’Z^›Ô˜Òž[N[ÖNLÕÝZMÝ^QŒÑÍ[ÐÞ›Uš‘Û’‘ÌÞZNRÜ–ØYÙ™P’“]˜’Œ\”T›”Œ[ÜSUÝ\VŽ”Ì]›‘MR”Òœ›NÍÙ–‘UQ^•ÜžRÕÖÜMÔšÐÕU›T‘ÛžœÕÌLÓŠÍšZÚUËËÕŒ
ÚQÌ–RZŒ\˜ÖVšKÚRÌÔ”‘Ð^]“ØŒYÍU‹ÓY˜’–˜Õ’RŒ–]Z‹ÖÕYKÎÚ”Ý]•ØÖ•ÝYœUŒÚ‘ØLP–XP›QTUZU“[PVZÝ”’ÖÑ™[QÑ˜‘Ú]ÔLžÞP[ÞSTÓÑTÝ\’Ú”•ÑÖ˜ÕNLœŒZÔÐ\YÚÙUœNJÎØ–™ÒÝÖ\ŽZÒÓž•Ó\ÓšÓÓ’•ÝÜÞ•’ÍŠÚšÕRÙZ“ÕSÒR“ØM˜–ZQÙTÍYÕXV–ÔÎ’ÔZÔ^
ÓÎÙQœ‘Ñ™’NÌ“˜RUÝ’œM™Y^’LÝ“ÓÒN\ÌÒJÙ‘‘V›ÒÞM“\šÖÊÛVZ’
ÔS•™žLž”šÑÓŽ^]‘ŒÍÓÙ™Ø›[ÒÞŒ‘ÒŒNZPÔÔM“ÚL]ÙÓYØ›ÔÚÝ”Ú•YUQ•]Í]]ÑŒÙÔSM›ØVTÍ™š’ÝTZ’ÎÝ“ÞT[ÊÝÍT[•ZÔØ™ÓÐY–›ÌXš˜Ñ›Ú\ÎÑžŒŒP“ÓžR[ÙZÞ•œ^˜ÞR™šÚTÛ”œ“UÎ\Ôž\Q”’ÎR]ŽÔšÌÓÎTÑ›ŒÎ\ÞŒ“Õ[“[ÙYS“Ü^“ÖQÚž]›
Ñ^]ÞLÐT”[•ULÐSKÌÑÌTÓQ–’ÔÑÔU”QN]”‘“ÙÎÎTPXŠÍ
Ú\ÔÐZš“S’Ù’™ÙÔ™Ý›ÞÎM[ÜY˜‹Ö•Ôž’Ñ”ÔPRMÍT•ZŒQ›NœL›NÕ›Ñ“›R“ÍXQT[ÎÌ[ZÛMÑÙŠÌ›”Ñ‘^žœ^QSÍÛÛ™NÔšÔÓÞ›ŒËÍ^YL“ØÓRÕQ^Û–XØ“žœÛ˜ÍÔ“‘’š›TLÝœÓÌ›ÌPRZT›ŠÒ›”ÍMØšÞ‘”YÑXšÙ–ÓØKËÎU”^[PSÓÓ^™YÙÜ[ËÔÌ’^[ÌÓX˜^PšTÐÓÕ•šÛÍÌUZYœÙRÝÌ”‘Ý˜XœÐÙÝŠÜÑLÕÔYÞ^•ÕÙÜ™Ò‘žJÒÕ[šUÔÌÚKÑS[RÝŒÖTYLÓZ‘Õ]˜ÕÐÑŽ[^›\XXŒÛÑZÙPÙLR\Œ™žŠÙÑ“UÛÚ–U–žSŽQŽTP›Œ\ÙšQÚLÛ^™šX“TŒÊÕZÑZÛÚJÙÒVPRÐ[Ù‘Ø‘”˜ÎÜMPÍÚSÙœÑ–]ØÖ”]TVU
ÕžYÝžTLÌQZŽZQÓUž™›SMÓTØÚZ”]ÙZL‘›ÓÚMT^LÝÔ^œžMTNM“š›
Ø‘ULXÑY’YPÎZSÝZÐ^TMNJÜPMÓÜ›Ý\SÓZS’TX™[Ú•[’”QLÖ“ÛP^QT’ÒÒžŠÍPYÞ–˜”XYž•ÚRÙSQLXSP˜UZQÝSœ•’UŒÒ‘XÕQÍR“‘RTQÝL“ÛÌT[”LÙÖ“‹ÚZÛL‘ÛÎœM\\ÍR•’MN]ÐN\YXÍ“ËÚÍY^QQš’“SžÓŒÒX]Ð”Ð•UËÍR’šTÖYRQØ˜PVŽ’‘›^[ÜÖš\LÞ’‘TQQRÌÌÑšÒŒXÌ]JÒX˜–PÌU””Ö]žTÕ[\˜Y“\›YÖV‹ÊÒ‘Œ™šØœT™››‘›’RN][ÓUVÑÜJÕÕPÍZ”“–ÔÌš˜ÒÓ]ŠÑ˜]“ÔYÛV\•]]ÞZJØXÙ]ÒÓÓRÝÝ™KËÛÝU™PÙ^“ÝKÛžYŠÌ[‹ÛÕÜ™ÑÖÛŒÎLLÚÝÙŒSÍÓ“•™•’“Y›ÎSÚMÒ˜‘””ÛÜ’NÌL’ZM™Ž^Ý\‘MÌXÌ]ÒÜTNZ[™‘[ÓÛÚRÙÒX™ÒÖ^•–RÖÖTŒ“”’PœÛQ”Ý–ËÑÎSRUÐT™LŽP”MLžNÝ“Û’ÐÓÌšQV]ZUÚTÌ^P’\ØÔU•ÎV]L”ÖNÔ^›ÕÙML‹Ñ“
ÕÌÎÞ”ÞŽNTQÝÜ\TÛÞÝ‘Y–XÐLQV’‘•S•“TS•ŒœRTÖX”U”RœÔÓPÜ–SÌÑÞQÝÚZÌM˜XP‹ÔÕRTYÍÌNUT’ÚVMÌ]ÑRÛ›UÛ“ÛÌÜQU›”ÝžS[‘UUZJÞœS•’‹ÑÚÒ˜ŒMÎ\‘œÑÑœŒUžTÓ\Ì]“Q™ÜRT^]ÙSU[ÍÐZKÝÜÛŽSÕPÕÑ˜™ÑÔTÓ˜Ù’ÓÚœM[ÒÙ˜ÌS‘VZMS’•SZ‘‘ÝÝ“Œ^˜Õ[‹Ý[ÓÍ^Œ‹ÞYÓ]ÕZ‘‘ÖY›QZUÓÌVÝ‘Ö–›
ÕUŽ]Z–ÕLQ™ÎMÌZ
ÌÐÑS•‘XÑZTMQ’ÝÒÚ›S\U[žžž•‘MÕÒ‘SNY[’\•’›”ÞÔTZXÕ
ÎTÐÙÔ]ÔKÚÞ•ÕV‘ÑRÒLTÕ\RÌÜØÌ‘›JÒZÓœL[œØÊÙÎÍÍ]TËØÓÍÍ“ÜMPZQMž]ÞRQ‹ÌŒÝYÛQLRÍ
Ð–
ÕØZ\ÕœRR”V\ÓLÌ’TÖ•Œ^\LYÜÒ“L\MœÑœŠÌ•Vž™R^U‘P™UŽ]ZŒÚÐÚ]]“ÚSÝš”T“˜•ž[QÝÊØXRÚPŒÜÕÜ’ž›ÒšZŒÍRÙ“\™[ÚÜÑYQT›”›TœL^U\]ÔÙÚÔŽYÕÓZ‘™MUÓZœ‘•QÛSYÓSSL‹Õ’Ö”™ÐMÎLÛ”‘ÑT”Z[šŒ“TÝ[T\œÝÎJÍ›‘”ML‘ÛTMÜ’Ü–Ôœ’šY‘\]VLÛÜ]U^\ÍÔSÍÜÙÐ•Yš–]ÛS^›‘‘\–ŠÑVšXŽTMž”LÙ’PœSÍZSTÐPÖ[–Ô’Ð›ÚLTTS\P\‹Ì[ÐKÛÔTQ˜’T\M\‘’N\^Ñ›Q’N\™]Vš›ÒÜ”]ZQ^Ž[P›RSÕY˜Ò›ÝÌÕ™ÓMÒP”LÓ‘]ÌÐ™”‘YÜ]YÛSšÐžN–”Ú]ÚNØQÝÔÕYŒ–PžPMÓQ’Ö“V[ÎRšÑM•PVÔËÌ[“™Ý“Z‘‹Õ”š[ÔÖRVLLÍÝÑŠÜP›‹ÎLÛ[ÙPÕÍT˜Œ”ÒÛT–ÜÐÑM’’”\ÖM“ÑÚ•NPÞ–ŠÝÞSÊÎŒÛÜÙÛQÐÑMÑ”YUÌ^QÜMUËÑŽØÍ\œTQ]Mœ‘œÒ]ÓV^Ñ™QÛÒ–Y“Õ“LÝTTR]ÒY‘TP”Ð’ÕÝÓÕR[“Ø“ÛZ[[UY•ÙQSÙ]\Û\œT˜‘
ÛÑÔ^’–T”Y›MRÍÑ›XÝZžŒœY–]‘XŽÓ–MŒYZSYRTÝ]]Ú\ÒÞT˜šÚÑ”ÙR[ÜSÓØÚL’[Ø••^‘Ì‹Ð[UÙŽÌR’ÑXQ\PRÓ›QÌ\ØŒÊÐŠÍY››•’“–PRËÔ’TŒ™–YœRTTX•QÔZ™^TÌÌŽÜQRÑ\“ÙÌŠÔÛ˜XØ^[Í‘ÞRÓ‘QZP\Û˜™ÝÊÕYÝØLPÑÒXZÐ›Õ˜Q™X’Ò”’ZØÕUŽQRÙÝÜ[ÒSYœ“\ÕØ˜Ì•Û•œ’U•ÓRœ
ÖZP]“SVLÚ•ËÛÛ™Ù^ž›L•XQPS™Û‘šÚÕÍZÒÒ[‘U’P•N]’“Y™Ø˜ÛMNU\ÓU’šZÖ™”]ŒLÒ’”LLŽ^’”R]ÔÍXÓÞ’SQ[P”Õ–ŽMÜ[‘‘Q^RVSÍXSÌÛUXL[T‹ØœL’UY•L›LMÓÓ]Z™V”œXRÍY˜š”šÕÝÝÙÛ•ÛRŽ]T•]‘Ù›LÓ
ÒÙœS]˜ÜNT”M‘Rž
ÞQÜSÝÒNR”ÒžUÍ˜™Ý‘S[VÚ\Z’ŒÝÒU“Y\JÑÜ\™’Ó••]QSšÚÍLÓ™”SSÒUØXV•KÙYNXQÚYÑ”žP“˜RRÕ”ØU[™ŒRÌ‘PÒ][ÎRÔÒŽU[›\YÕÙÜ\Ú”ÔÌRÙÙZV–‘ÍRVÌ‘UœÞN]^‘LœSÚ•]Ñ‘ÔVY[”•žU™Ì\ÝUÍ”›[œ”›Ñ’ÞÞKÔSU]‘TÝÚ’Þ‘•ÌÔŽ^LÒÌÝNQMÝŒÓ‹ÌÕNœ“••“ÜÜ‘ÐÜNTLÎTÚ‘Ý]šÎTÕXY˜]L–ÙÝ[RLYUžU”ŒÜPÒËÜÎ\ÑÕRSœL]\UÑŽ[ÕMŒÛÍÞQ\Ö–Y•NXŠÕÌJÔZžž–”Ù\SÚSP–RUU”RšÓÙÌ•SÍÒMÝU›‘ÔÒYØXØU[\œ[\™ÔŽ”Ñ[QÐSYQÌÜPUY–^ZRÎZÕÜ˜œÐ˜’•ÖÝšLØ”ÒÑÐLÛ’˜“ÌÐÑ
ÞLUP^ZÚÐÓÑœTÔÕ[S\Œ˜Ñ‘ÒU›•ÒJÞQ›ÌJÝ\ŒÍÜÝÍZÍ‘ÒŒ”^^–ŒÛUYM^”TÔÝ^ŽÓPÌÓÚÑ]ÚZSÌÝÊÚÕ[N]Ö•[T]Ó•RÕ\ž“ZÌœÒ’X™Õ]Ü\“ÒZÞ™ÕšZMR–UÚ–ÜÓ–ÔÔÑÞMM““Ü™YÐY–˜Þ‘RX‘Œ[Ò
Ñ“[ÜZÍ^™VV“‘SXÑÖÔ”ÝÛÒÙÝ•LÝœŒ‘S]ÊÔVMÔÚTÓÍJÔQšMž‹ÑÎšZÞ™Ü’ÎY’TœÑ›ÎVœ’\KÒÐT•[ŒTÙ“LXÝÑÒ‘šÚžÛÓ“Z]›MÑÐÒÚ^YšÔTÐNU•ÓŽš˜ÔœSŒÕMÎ[ÚÜQ™šØÜÑÝÔÑ‘”’ÛÎTÚ™ÚNLR›VŽ^Q‘ZÓV›LX‘NPÙ˜[›ÌMŽU]‹ÌLÙZ”]SÌ’]VQ”ÓKÍÙ–ÓÎUÓ’Í”œ•ÍÎMZŽÊØ–“Ô^ÌœÔ^]]‘œÙZÖÖ›œÍ‘‘“Û\L^Þ›˜RÑVÜÌ˜ÓÝS›ÝÜ‹ÑU“N\šTYÔTL[SÙËÓœÓÐÜ‘\ÒÑ‘•™ŒÍÛÓÔšSXŒÍÚÑšÜL^ÙR“\š\›\‘Y™]X•Ý“LÌšÌSÍXØ]ÑÝTÑ^™ÚPŒÝÞ‘ZÎRXQÙÙ‘ÓÜÚØ”ZÑÕ›ZÛÞR”YQJÎÛ“XPÐÌÜ‹ÙV“ÙŒÑNZ\LLÞMZXÜPRYÎP™SÛL˜ÛžÓMÚÝÐÜTÎLV’]ÔTÍ[QÖTÚÊÜQ]XÍœ‘Q\‘ÐÍ‹Î[Lžš•˜Ó”‘ÖP™R
ÔZÕÑÞ[ÙQ\‹Ü[SÑÛN]PØ›M‘Z[ÙVÒÎZTRN›P–ŒPÍÊÝÑQ^Þ™ÝÎÜØÞUMÎU‘Ú\žŽœš”QVZTÜSUÖœÜÙM–›XÝÔP–X^N•MÊÎKÊÛXUPÐ”XŽËÍTÕ–QMÑRLÕšQX]Ì”M^^š”YÊÚÔÝZ–“NUSÛÑÙÝÍ^™ÕÕÞZØRÚV”ÍP‘ÜR‘ÙQQÔÍÐØ[ÓÖŒLUÌÚÛÐ•NRÛÞLÑÝÚVØ”–[ÖXVœ–TPÚœL”•PPÐ‘’ÚÓ›KÜŒR–‘MÎ]P”M›UU
ÛŒšØÖžR]ØVSZLS[‘šÊÍVU]ÑTÝ’VÒÝÛÚYÔÚ•›”•^[UÓLÖSŒŒX‘LŒ\ÖŽ]^™N•šÚRP˜ÙNYÎÙR\ÕQLVNRP]ÓØÕ›’MÝÞTYÍ”™Øš’Q’ŽJÞÐÜ”VPTPœ^‘ÐP]Y“ÔÐØ[V›V›V›V›V›V›V›V›VšÖ‘˜MRÕ\šÙšZÝTŠÑ‘“Ð›ÑÕ”MÍKÝ\“–ZÕÌP[Ò[^\U\Ô^œ–X\LZÊÕÑÑNÚššSÒL•ÑŽL›ÌÝQÞœRMÐQÛZY\ÞXNØZQKÖœUR‹Ù“Ö]ÝÍÍMQ”Y[QZTTÌÛ\ÜÒYÓÚÐÕ’ÕÚ]L\™M™–ŒÌÝØšœ[›Ú•Y›ÔMÎQ˜’ZZŒŽÙÑÔ’SQÖ›]œ”SV˜ÒÐ™ÛÝÚUXÚÌÒSMZTXÓÛÐ›^]ZQQšÔ™š[™Ü“Z^•ÍMM^LÓ•T™Q˜TÝNYVÝXÊÖ˜TY™“žQÒ›‘Ô•SÑ‹Ü”Ó^[Û›ÒÝ™Ú™ÌM”[\ÜÌ–”VSYÖÖÓÖ™LÔÑÑØÑŽ“YÌÌÍØY•JØ‘ÜL›Ü‘LšÒÜ›ÔRQÙUKÑYØY™ÝMQUX’TÔS]ÒÚÛUTÕ’–X\YSÜR›ÕžœÝÝRœ–Y™ŒLYS‘›Ñ‹ÒœÍÑN]^QÑÒÛMœLSÜÓÞTN˜X^šÐPÚ•“\ÕQV–QÊÎ\Y–Ú[Ý˜ÓÑ›”ÓÛKÛXQÕ’ÙÒÕœÐÔLÐÍ‹ÍSÐ•‘ÙM”NÙÒKØR[ZšÔV[]ÝŒÑ
ÌV\Y[ÌTÔ‘Ø’Í•ÕŒž––N\‘œÙ[™œ”[Ö]QŽRŒMœ›V’•TÚLQŒ[ÞY’œKÓÑœ•Õ‘ÚZœ›Øž•Û’]S“ÑT–™œÝ^Pœ’Ü“ÚMÛ”ST””[TÜØXŒÌÓ’ÍR\[™œÍÝÔÚXÒšÛŒÌX›Ó]˜‘]žQÙšVšÞšXÕŒØÛ’›]ÔŒ^[“RX•ÌÌVPÞŒÙÑÎ\ÚŒUÐÍ’ÝÞ™ÙRÒÔU–’ÑUÞŠØœÔÌS”YÔ‘ÜÎÑ™ÖŒÑ‘ÒRÓÕÚ‹ÚQÛ‘Ü›SŒŒZYUÝÛ’•ÝYQ™Õ”ÝÚÞšÔTÛ˜Þ”SYU‹ÕL^œœÕ™SM’]\T\ÑÒÝÜRÎYÝ™ÜZÚU]PÎLUUQTÚXZÙ^S’š•TÛœRYM•PPÝŽÝUQËÍÎ˜ÑÞSŽ^S•ÛÙ”‘\KÐØÕYÞM•ÍÜÜMÕ\›PÛRXÜÑ’ÕžXSÓÕ\ØZ™ÓÜ“‘Ý\Û[ÜYÙQ’œœØRØÌ›Ð–ÜšR
ÒÔÑ]ÑZ
ÕUQØ\’MÐQÞ–›ÙŒU›N\“˜[^UYMÙÕžžšLJÙ\œÒT‘PÜ”Q›PÖ“ÓšX[\’ÛÑ]MÜP’PšŒXN”ŒV•›–‘U[ÔPPLMRÚTœSŒÖLQ–R’ÔŽLÔ™Ô^”“V˜Ž^˜”›ÑÛ”Ü”N\Ô‘KÔN››JÒ[Ò“™R™\–‘QÒ–˜šÑŒ’“’”[ËÎTœ›Ô˜UŒÝ‘šŒ›V–‘U’QÝQ“›•ÕÓÝQVP‘XÌ›ŒÚY”ÐTQ”š›^ÓžJÕL]ÍTXY–N”•UÛÚ’]ÊÒŽ
Ü”ÜžMPÐÜ‘UNÖLÚTœ[ØšÌ””ž–NÌZ]Õ•”ÔSÊÛ\ÑÙ[“˜LSÑLÙÙÜM\Ñ‘šØZVN•ÕÑšQ^“Ö”™ÔÐŒÌÚÕVTÚšYÖ^”XÍÓ’ZÒ‘‘QÑ[MRš•ŽRÐ›\Ù›˜SÔÓ\ŒÖŒÓPŒM™ÑœÝTÐYMÖVÜÊÙ“ÝÛXœÌL‘“‘žZ›ŒÔžZ•‘Ñ™’ÜÕÚS“ÍY]YŒ™ÕL˜šZÙÖUÐÔÞÙ•“R›”ØZÌ™‘^X”ÊÖÓZX”ÓÜÛÎÎšÜ‘”ŠÍTÍ”ÝØÜXÚZ[PËÕ“ŒJÜJÜN]NÑÒ˜ÐœšÑKØŒÓPZÖÛ˜Ì^‘ÊÝZÌP‹Í[Ò‘Ú›ÖS’šKÙ™ÌÖV–SØš”YÕUÍÒÛËÍXÎYQœQ™ÙSYÓœž•ÎÛVU”ÞLQÚPÑQUXšÍÔÙÎT’XRÌÙX\V˜YÔŒÜËÙ˜‘“‘šYÑÒQ“Í’ÝÞž\ž\ÐÙ[ÜLNÕ•YÑÊÕRÓXR“•ÕMÚZ›ÔU–œKÙP˜Ñ–SŒ’S™ÙUXÍœ]KÌMQšÙ]˜Ú”–•\›˜™Ô\ÕLXØ™Œ”U“]’YÑ”ÓÛÛ™‘˜ÞLš[Y˜˜YŒÒÍZŒÑ‘MNYžš[™^NœNXÝ–MÚÓŽ™Ó•ÔÕÝÔžŽÚ\Ú‘ÛÊÒŽ[›V‘TZÛ”RÔšŒU›Q\‹ÍšÚ›ÐSÕQÒ]U™UKÓTS\\ØÍ™VPØS™““ÕÑYÞÔQ‘›”ÐZPXÕÒ“›’˜SL•Ô’ÑÕRŒ–šœ•›Ü™”U•›ÙV’Í”’Q’Q˜ÖŒÕTŽÍ›Ú‹ÔQL›žZÔLÚÜ’^T’’ÞL›ŒÖ“MPÞUÑ”NSÞž^‘Z^ž[Ž”PSQÓ[’Ž˜YT[’Ú•Ú’T””][KÎ\ÒÛÜUÊÍ‘ŒÖœÙÙM]MžÝ”^Q[[ŠÓ’ÙÑÒR’›Ò˜ÜZØ]SŒV™ŒÞÙYØQŒNMÝ”Ú›šY‘ŒM™ÙLÒLšÕŽÒœÑÍÒŽÑÙÚÑÖ–˜ŠÑPVŒVT‘Ð™‹Ó”“MšÙ\œŽPMLÐ™Ó[TÓTTŽLÔ•^ZÖŽÛ’“•ÌÔÑÔX^’ŒÕÍ•“RÙ™ÍN^\P”MÜ™MØ™TšÜÙ›ZÖÛÖTUÙ\XS–[TšTž–žÛ›ÕM™P’ÍœÝžŒ“šRž]œV–Û]S[Ö[ÒšŒÙÔÊÝÔQŒÖÍÛÑÞ]›\]ÕÌÚÜUÔœU]ÕLÓÒ™R•ÜT•]U•YQÍMZ™ŒÜ™P”•”T™“Ó›•ÚžÕ[’™S^ÚM‘ÍXÝŒZÑXVŒÙ‘Œ[’Z“QÍ™ŠÖ’œÛšŒ]˜šœLÎLÒRXÍÓR[SšÒšRÖ‘R^SMÐP‘‹Ð™‘˜•Ì]‘ÛÛÓØšœÒ–X^]”^ÜÔÛÝÓMVÑN\ÍœÝÜTÝTÒSØÓ^\ØU^]–œØÞZÚZXÍ•ÚU”VNYŒÚQ™ÙÒVœÔÞÕÜ”NUZ™M˜KÑSL’’Uœ’]^YJÚÓ˜ÑV\L˜Ñ]‘MÓÓUTËÎV“Ö\]ÌÔYRMÕXÜÚÙÑ[NÌZÝšÜTL‘ÝÑQ‹Ö^ÒÙØÝURYÓU[’“[Ì’RUM“JÍ]Œ™‘ÌQXLÒÛ›]Ù•ÖÒÞŒV
Ôš’SNUYÕÙŒÜž›Õ
Ü”ÕÊÍžYYÝ]‹ÑRÞKÖŒÒVZÎYÝž‘›S›ÕÝÝŒÒÚØQÜÝÛQÍÜ]Ò’UVSÔŽM•MSV^Xž›Ý™R›YÛUÝÔ]\ÙNRÕTœ›“š[–QRÒÒUÜLÕÒRÓUMJÜÜ›–VÛÓ]ÍÜ[ÛÒÐÑSš™ŒÌ‘”ÙÑ–\ÙLœ]Ø›’™ÛZTÔ[“UŽ”šŒØÕLÝ]]–˜Û™ÜYZ™›ÝZÜÑ”ÜÚÓ™œÙÑ^R•^’Í‹Ñ›™T^\Õ™ÑS‘ÑS[ÞQÓÝTÛM]ÍÝ[TÑUÖœLØÍLÑž’ÑÚœ’XLÜÓÔNX^Œ›œÔÛ’ÕšÍV™XËÛÚ˜–šŽYT
ÑTÓ’Ò•ÒÌ––‘Ó–QQž^œPŒÛÒØ\\–ŒËÛ”LÍYÖLSÚœšÞ]UÕ
Ö\UÕš‘Ö\˜TÔÍœÑMŽÓÙ^ÝYZXœPÞœœÌ[ÐÕVVÐš™”ÝÙS˜V\•PX^™Q[ž–’–[’YÍÛÒž–UTÚVTšÜÓžPœØT”ZXÖQÚ\Ñœ]UžVMÔœ]ÑMQL“”ÕXR”™ÞØTÍšPMXXÝÔÓUÝSÑ\SÖPQ‘ÑÝÓZÞÎTžÛ•”‘NŒÎPÍ”‘”ÐØVVÚQœPŠÚÚÐÊÐZR™YMÌM››V•PLRÞ]ÑÌ™˜Ñ–P›ŠÊÔÑ’ØÒÐÐ[X’ÙÍÓ•]žQ”‘Ô^[ÚÕR]Ú›MÜ™UÙN‘LÒÒPMÚ•Ú
ÙMÍ[QËÑNÒPJÛ^Œ[NJÜØ[T‘ÓLV”’XœUSZœZÒMMšSÚÛY[LLÛÌÑVYÊÑ˜œØÕSÑÍ›ÚÎ
ÖST›Õ‹Þ\–X“Øž^Ô’SS™^‘XšT›Ü›\Už’SYÜÕÓ‘˜QÝZÒYQ˜žšYPÖžØšÛÔS
ÐSÖš›QÌ™Ø”ÖÔÕSMÌTÖ›ÝÞ™QÍ”[ËÒÜM•XÞÌ•X””ÌXÖ”“›ŽXšÍMXÜUŒ™ÙÛTÔUÛ]^”œœÞÚ•VQÞ”ÒQM›MÝÔ\JÔXÓÚ”VœŒL“Ú“Y\MPÌžTSRÚÔPÐ•˜ÑÕÜUÎÝ˜YÕ–T\Ð’ÒZÚS’šÒžTR•ÙVY]ÕUU›ÕÌÚÔRœœ‘ZœXUÚYM“ÝYRžÑRZÜ˜[ZX[ÔÙ”ÙVRØSœU“‘YÙÛÚÌXÙœ”Ñ–’ŠÑÒ[™ÓMÖ›žUÔÌ“ŒLP”ÝÒÐÛ]Œ\›ÞYUÕ‘›Ù•ÝPURÒ–’^JÍÍÕY™PU‘Ô•‘›]P‘Œ]ËÝ“ÜÝ›–‘P”ŒØ[œÕ[LVÔXžYÝY]ÌNÓÔÍØÔQŽÞ’Ó[ÓÙ”Ý]‘ØÒØÑÔSŒ\ÒØÌšØÛÚZ•ÍÓËÛPÒ^VÙ•‘ÌÐT\ÒŽZÙSÞ‘\Ò•”SU™›QÜÐ‹ÕQÑÜžMÝ˜™\ZšÚ^–šÐÐNËÓ˜ÜÍÝ^‘ÝTU[‘–››\“ÎVTÐšÝV‘QÝœÓÚÓ[TŒžžœ[Z^’œœ˜U“ÐÒ]Ú’ÕŠÕšÔ™ÒÒÔX[ŒœÓÒÚŠÍÙÚUQËÙŒX’\ÑÖ–“ÑÛPÕRP–\ÙLÙŒ]ZUÓÜ’™˜ÛšYX’ÖT‘N–RZ\Ò™–KÓVÎRœ\•MÝ›ÔZ‘™“RÑÕ[‘ÜŒÔœŠÍ]ÚÕÙYŒÔ’TÓÜ’•M˜˜ÚMÖ\‹ÝœRZS“QÝ]”ÚQœÓJÑKÓšRZ•L^XNMÚŒØ˜^LÖÍ’QTÚÞZÞ[ÖÕÕXR›˜YXÒÝÕPVŒÞÜTM[Ô™QÜÐ™RŽ[Y˜”Õ‘ÝS•LM[“TÙ“–[KÜž–Y”ÎNÒ™Ò›ÖÒËÒYÝ•\KÞVVTÔZšÝU]ÞœÎJÒKÞœ”ÑYÕ”ÛTRÜÖPšVLœT™ÊÔSRTZUœ“‘ÑJÒU–Y^L•S\ÒTÓžLÒÔÔ”Ý\N\œQÖ[™Œ\ÒUÑÚÜ\“’ËÍÍÛœšU•”“MØžÛV^YÓÜZŒ”\šV[ÕQÒÑÜQÛŒ“ÍÒÌ˜–\•’QUØ’‘˜˜ÚY
ÑY˜RÌÍÑQ›ÑTÔŒTÙ•Ñ‹ÙÌÍÞ˜YULÐ’ÑNT™œÝZÊÔÎY’Y\‘QL‘U’•UÔ“Û›]YšÓœŽ\‘XÑÔÊÝÒ˜ŒVUÕ’’RÝP\ÒÌÑ\Ý“ÓT‘U”‘\SÓ“ØÕØÌÜÛÜ•‘QTœLŒÑYÞZYÕ›˜TÓšL•VØžÐ]ÙÒÓ”‘V”M™’N”\ÕÔLÙÞ“›MN^˜˜‹ÔÐN\ÌÑNÐ^TÑœ›Ø^KÕ[YÕ›QTUÒZËÑ˜TZÓPÞ•ÔÞ”MÓÓÓRŒ˜V“ÜR™
ÚÕÌšSÑ‘–™ŠÒ›ÜÍSÜÕ•Q[ÍSÐÊÌ]ÜÝÙYŽMQM‘U^Ú“ÐËÖÕMTÛ–‘žPLÖV]›V˜‘\YRÛÓ[ZœËÑQ]œLLŠÌ\ZVT“ÓLÌžPžZX]
ËÒÚR”ÔYžÒÐVVUÚÛVZÌŒ•Y›”Ò•PÐMLÓžÚÜÕ––”QÔ^ÐÜ[R\QœUÖTT[”ÜÖ[–R”›ÜLŒ˜•ZÕÝQLV–Ñ”ÍR’”Í’[ÓZY”ŽQœ“–“N]ŽZÌSÛT[ZÍ‘VŒ[š‹ÙÌXÌ^P[‘’ÚÍY‘Þ’ž”NNS’”Ð\šÛYž^™ZÜœÜÖ‘–
Û”ÕÝÕÖ’ËËÑÚQ“›TLÜÎQ\‘R^“˜™ÚLPÖ˜Q]\–UÞ’ÙØQ’Ì›ØVÛQ“ZRZÍPV•œ˜\Ú•“ÕPSŒ•M‘M•[]“ÍÒ^”ÔQZ[ÖZÚ\’ÙÝØŒœŒ[ÑÞTÚ^ŒV‘Ú‘˜NZÞ•^NP™Õ’š\ÚÎL›•ÞÝRžP[Ò\QTÓÓÖ]œ’XŽPÍÛÊÞ›ZSÕ“œÍSYN[Ñ›ÞMÐËÍÝYZÎÝ•QZ]MšÙ›ZÔÒ’Z‹ËÙÖZL]ØÎQÚQÐ™\•›ËÊÔ’Ú]Ñ•‘ÑÐUÓ]’^Œš[‹ÔUÙÌ“ÛQMQÚÑ”\Ù^Œ’]MV™ØXžP‘NŽV–ØšJÛM–PŒ•ÚÙŒÕÌVV“ÑÓšŒN\’ÙPL•VU™ZLÛÔÑŒVU˜žL^[R[\ÚRÚ‘ÛÐÐ“ZRZ]•\Õ’\ZŒTRYM“N’UM•\›ÚÔÐ™ÒYTÚ‹Ø“žœ›S^V™”“ÚÛÙÓ–˜MYÜYTÓ”Ðœ–Î™Ì™JÜÍÜQØPÝVX‘QÑYZ‘\Ó]–]SœÒ]YŽT”ÖVPÑ^ŽMR[XŒMXËÎ]M•ÚÍÓ˜[^[ÓÚŽKÙ“]šSÔ•Û˜ÙËÜQØÍKÒÞUSXžÜR“\Þ‘X”ÜšÛÚŒÐØ›šÔLÖ•ÌÙ^LVÔQUÐ^LÑÚÜ™VÑ–UL^ÔYÔÓÔ•œÔ™Ðœ’ŒÞÚÙ›PÓR\–˜[LÛV˜QTÌÜÍ™’‘ÛÑ™Q•[“Œ•šžŠÓRY˜šØ”ÌRÔÔÌMŒÙÎV“LMZTT’Íž•Ñ”›“‘˜QÒZŒ]QÍÞRŒÓ\Õ›ŒÙØ˜ÓT–SÎ•š›ÙS‘TšŠÜÞTœUX“ÍŒ”ÙÕ––MR[ÕUÒMÚ‘“Ô‘“Û”ŒÕQYYP–S
Ô›˜M™SžÐ\ÑÔÔ™SV^VZÎJÌÔÒÓ››‘Ì•ÍÙRÞSYÌRPZÚÐ’ž–UØŽTTÊÖÚL™ÔÐ›LÑÛQZ’ŽÝÚNUŒŠÎ[PQÛØÐÖUŽÛ‹ØTSÚÐ™›^ZÝŒÐPTŒÛXÓ\\ÔÛÚÔTÐŒÓÐSšSÞLQYÔYÜÓSÌ‘UQ––œ•Pš“ÜTZÙUXŒœQÕÛœ‘[Õ™Ì˜TM›ÒM]–œÚQ˜šRT”[VJÓUÔ™“ÞVTÝšLÜ\œžMŒ”Û\Ûœ‘ÔU”ÜQZUÒ‘XT‹ÑÑZYÒKÜÙÍØÔ’TQ‘Þž•L•›PRX‹ÖY’ŒÍÓZ’ÕS›ÙžŒSM^Y]ŒNXQM’•U^S“ÕRÕžUP’Ý˜ØMTÞ[›‘ÐÍ™[YT^ÑÞŠÒœšÕX]ÛœÒÖŒ’ØPÓ‘ËÌM•QS‹Øœ‘ÔÚ•ŒPTÔ™MÞJÚÖT]ž˜PTÖR›^UÕœœ•XÚR‘“^›“™X]Í‘SÒ•›ØL\™SX\ÝÔÔ^RÚ›ÙÑž™œKÒšZ”XÎ[ÜÕšÚÌP‘ÜZSÝ[ÑÖ“ŽZQVÝVTZ•ŒMRZÌ[^œÛ“˜ÜœUÌÎJÛ•Ü]ÒQUÒÚ^ÝQÎUÚ˜’‘UÖ[QšÖM”Ñœ“ÞUZžŒÒ•Pžœ]ÚQÌ˜ÚÕÑŒR˜Ö’RJÞRSš””MÑ[ÝQÑ–
ÍœÌVŽÞÒÝœUP›š™]žJÍÖ‹Ô]ŒÑ•VÖšQS‘]UÐ[KÜ‘Þ‘˜\‘Z]SQYÖ•Þ•ÕYÐœšPž––ŒV•ÍZ–”Ð›‘Õ•ÍLÞPœšPž––ŒV•ÍZ–”PPPPQPPPPPPPPPZÓSTP•PPPPŒSÑÖ^“[•^“[•L“’ž˜V–Ø‘Û˜VYØÑÑXUÓPPSV[ÑPPšÐPPPRZÐPP’PPPPTÔ‘PPTPPPPKÎQTPPPPPVPÐ˜ÚP™ÐPPTÔ‘PPTPPPT‘TPQÐPPPQÌPQPPPP˜›UYØŒ–YÓÐšXŒŽ\Ö•ÑRQÐPPPÒQTPRPPPQÌPQPPPPœ›”›Œ•žRQÐPPPPN‘PPÔPPPPKÎQTPPPPPVLšÛQš™ÕžRQÐPUÓTTP\ÐPPPTÔ‘PPTPPPRŒÛ[VžPPYTTPXÐPPPšYV›QÑžXÛQYÍ\ÐŒ–UÞV•N]ÙÛ˜šPŒ–UÞV•Í[ÔXÑÕYØÌÔžYÓŒÌ•žÕVL•V››•Í\ÐŒ–VœUÍL›UŒÙÖ”ÐŒ–VœUÍLØ‘ÕYÙQžXUÑYŒÛ•š™ÐŒ–VœUÍLPPPPPPPPPPÐPPPPTPPPP›YÐPV™ÒPPQØÐÐPPšQÒ˜ŒžUÍLX›[TÐž™œ›YYÞÐPPP^]ÔPQÒPPPPžP]ÐPQÔPPPSV\ÑPPšPPPPXÝÓPPP›ÐPPQÓPVYÐPPRQPPVPPP^]ÔPQÒPPPPŒP]ÐPQÔPPPSV\ÑPPšPPPPYÓPPPšÐPPQÓPVYÐPPRÑPPVPPP^]ÔPQÒPPPP]ÐPQÔPPPSV\ÑPPšPPPPYTSPPPšÐPPQÓPVYÐPPS”QPPTPPPKËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËÐPPPPRPP]ÐQPPUPP™ÐRPYÐPÔQËËËËËËËËËËËËËËËËËÝÛÐPÝÐSPPLQÐTTËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËÎÐP\ÐQPSPMQÑËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËÎPPPRPP]ÐQPPUPP™ÐRPYÐPÔPTËËËËËËËËËËËËËËËËËÛÐPÝÐSPPLQÐTPKËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËÍP\ÐQPSPMQÐTËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËÎ\ÑPPšPPPP\ÝÑPPP›ÐPPQÓPVYÐPPPPPÐPPUPPP^]ÔPQÒPPPPQYÐPS]ÐPPSV\ÑPPšPPPPPÔRPPQPPQÓPVYÐPPPNÐPPMPPP^]ÔPQÒPPPPÜTPPTPPPSV\ÑPPšPPPP\ÑPPQUPPPPYÖVYØ‘ÛV”ÐPPPPÓÚPV]ÐPPTÐPPZPPPZ”[ÔPQÓPPPQÐTPPQPPPPÐš˜ŒžX•ÍÚ”[ÔPQÓPPPPPÐYÐPRTPPPRLÑPPšPPPPÝÒPPPÛÐPPPÓÚPV]ÐPPPNÐPP\ÐPPPZ”[ÔPQÓPPPPUPYÐPPÔPPPQÛVšL\›V“ÖUMPSSPPPPSPPPPPPPPPœÐÐPPXÐYÐPXPRPTYÕžÐSÔMPPP^ÐPPQÑYÔ‘Û˜ÑÞTÐœ–œÖ•Ì[›”šÛ˜šPžV–ŒXÛM[ÐššP›Û’˜ÚPŒX›UÑÕš™ÕšØ’ÐQŒPQ\ÐPPPQÝÐPQÐPPP[ÕÑPP”PPPTVPPP”PPPPRÑšPUÐPPQÑÐPPZPPPPÚTPQNPPP]Ð™ÐPQPPPP[ÕÑPP”PPPSPVPPPÑPPPPÎPPPQPPPPTPPPPÎPPPP]PPPP]ÐPPPQPPPP]™ÐPPSPPP™Þ^P]ÐPPSPPPPQPPP]ÐPPSRPPPPšÌÓ›Û”œŒÖ›Qœ‘ÕšÓÚPž–•ÞS[–“›ÖV™–[NLX›TšÛšÛØ›UŒÖžš[˜Û’˜ÚYÜÒQÞ›UM’PÝÙÖLŽ\ÙÌ]SÚQ^^PP™ÐPPS“TPRPPPPLœÜÔP[ÐPPP˜U’PPTPPPQÛYQœØUÔYÙQœÙÕM’PPQ^‘PQÐPPPËÎQTPSPPPT•NQÒRØUÞRšÛ“œ›XÙÖTÐœØVŒ•NQÒRØUÞRšÛ“œ›XÙÖUÍØŒ’œV•ÓŒ•NQÒRØUÞRšÛ“œ›XÙÖTÐž™œ›Y•YÙš‘ÕYØÑÑžXÌ›VžPšRš’›–Ö•ÓŒ•ÔYÖQÖ–Ö•ÓŒ•ÔYÖPÞÒQÎ^RQÐ™QÕÑÕš™ÕšÒQÐ\ÖPÐ˜ÚP™Ù•Ð›R›LÔ›Ðœ‘ÕYÕÑÕš™ÕšÒRš’›–Ö•ÓŒ•ÔYÖPÒ™ØUÍL–UÞÐ›Ì“šÑÕœ›–š‘ÛÒQÍLX•Ò›ÛMLX•Ò›ÚP™YØŒ–YØÛQVŒ•œ›–š‘ÛÒRXUÓ–‘ÕYÖLŽZÖ”ÐØŒ›YÓ˜›”žXŒÙÖLšÛQš™ÕžRPÚÙ]ÓQ]]ÓQ‘ÒÔÐ›XŒÕVÐŒØQÛÖ”ÐÖVž˜UÍ[’QÑYØÌÔžXUÍ[˜L•RQÌLXÌÔYÖ[UYÖTÐž™œ›Y›–š‘ÛÒRš’›ÚP›R›LÔ›Ðœ––ÙÙÎÖ[UYÖTÐYÌZV–YØUÍØÖ™Õž–›^–VYØL•RQÌLXÌÔYÖ[UYÖ›[XV›PÚ˜ŒÔYÕQ“ÒQÎ^RPÜÝ“ÛVš[ØŒ[QÞUÔœ›XÙØÌÕžXÛN[–V›QÛRQÚPÐ›Ì“šÑÕŒÛQœ‘ÛVžPš˜ŒŒ]VžVUÛØUÍ[’QÓ›ÖVšLÔ›Û“ŒX›UÑÕš™ÕšÒQÕVÐ–šP›Ö–ÙÖ–š–V›ÛUš™ž˜UÎ]RQÞ•ÛQÕL•›‘ÕšÐTPPPPPPPPP]ÞZPPÔPPPQž’ÑTPRPPPP^]ÔPQÒPPPP˜ÐYÐPQ]ÐPPSV\ÑPPšPPPPX™ÒPPPšÐPPP›X‘ÎZÛVžPØŒ›YÐ™ÚÓMPPPPPTÔ‘PPTPPPP[ÕÑPP”PPP]”TPPPÔPPPPœ›–š‘ÛÒRXÑÕM’PPP]ÓMPMPPP]‹Ô‘PPÝÐPPSÑ]‘PP›PPPS”PPPPMPPPYÖL‘RŒÔYÖ[UYØÛUØÛUž–•ÍL•ÔYÖVYÖTÐ’ÖVšL“žXVŒQÍLX•Ò›ÙÑPPPPPPPPPNMPÝÐPPPÞPUÐPPPÓRPPPTPPPRÔ’TPQÝÐPPPMPPPPPÔPPPR’^PP™PPP\VPPQ\ÐPPPÔÓTPVÐPPRÜÑÐPP“PPPZÚ‘TPQŽPPPÜ™ÐPSTPPPR’^PP™PPP\VPPQPPPPÔÓTPVÐPPRšÑÐPP’PPPZÚ‘TPQŽPPPÖ™ÐPSTPPPR’^PP™PPPLYÖPPQ\ÐPPPÔÓTPVÐPPSŒÐPP“PPPZÚ‘TPQŽPPQ™ÐPSTPPPR’^PP™PPPLYÖPPQPPPPÔÓTPVÐPPSZÑÐPP“PPPZÚ‘TPQŽPPQ™ÐPS”PPPR’^PP™PPP]]ÖPPQLPPPÔÓTPVÐPPSÑÐPPLPPPPZÚ‘TPQŽPPPÓ™ÐPTÔPPPR’^PP™PPPZ”VPPQPPPPÔÓTPVÐPPSURPP\PPPPZÚ‘TPQŽPPPÚPÐPQ”PPPR’^PP™PPP\XÐPPÑPPPPÔÓTPVÐPPSÒPPZPPPPZÚ‘TPQŽPPPÞÐPRTPPPR’^PP™PPPPÔPPPŒPPPÔÓTPVÐPPP›ÑPPPXPPPPZÚ‘TPQŽPPPXÐPPPÔPPPR’^PP™PPPQÝÔPPQPPPPÔÓTPVÐPPP“QPPPTPPPZÚ‘TPQŽPPPTÐPPSPPPSLPPPRPPPPPPPPSMPPP”Ö•ÑšØUÍ[’QÖžXŒŒÒ›SÑŒÖL‘RŒÔYÖ›QœÐš›TYÙÚQÓ›ÙÍ\’QÛ’QÓ˜–œÖ–›R’^PP™PPPQTPPP–PPPPšÌÓ›Û”œŒÖ›Qœ‘ÕšÓÚPš˜ŒŒ]Ø‘ÕVRQÎRQPPPPÔÓTPVÐPPS“QPPRPPPZÚ‘TPQŽPPQ”PPRPPPPPPYÓQÐUQÐ™ÖQÐ™ÖQÐ™ÙTÓTPVÐPPSÑQPPVPPPYÍ\˜›NLØšPŒŒš›ÙÐS”‘TPTPPPZÚ‘TPQŽPPPQ™ÐPQ™ÐPPRŽTY^ZžÐS\UÔQRÎÐPÝÓÝ]ÐTVTÚÞÐSUMÛMRPPPPPPPPPPÌ–L‘ÙÙÐPPPPPPPQ
ËÝ”^Öš’UÐÙÔPQÜÕLPPTTRP”RQ™ÚÓQ[ÒÝÍPPÔÓTPVÐPPP•QÐPPSPPPZÚ‘TPQŽPPPÞPPQTPPPR’^PP™PPP\ÝÔPPP‘PPPPÔÓTPVÐPPSQPPPTPPPUN]SÝUÖžVUÌ[QÖžVUÌ[ÝÐÔÓTPVÐPPSUQPPP[PPPZÚ‘TPQŽPPPž”PPQÝÐPPR’^PP™PPPYUPPQPPPPÔÓTPVÐPPRÑPPLÐPPPZÚ‘TPQŽPPPÐ”PPU™ÐPPR’^PP™PPPYÔUPPPÎPPPÔÓTPVÐPPRÑPP\PPPZÚ‘TPQŽPPP[Ð™ÐPR™ÐPPR’^PP™PPPRÙÖPPP˜ÐPPPÔÓTPVÐPPPÎÐPPUPPPP”PPPPXÐPPPÔÓTPVÐPPQ˜ÑÐPPYÐPPPZÚ‘TPQŽPPP™P™ÐPSÐPPR’^PP™PPPVÖPPPÖPPPPÔÓTPVÐPPQÛÑÐPPYPPPZÚ‘TPQŽPPP™ÐPRÙÐPPR’^PP™PPPTYÖPPPœÐPPPÔÓTPVÐPPQLÐPPVPPPZÚ‘TPQŽPPPÎ”PPTÙÐPPR’^PP™PPP]™ÕPPQPPPPÔÓTPVÐPPSPP[PPPZÚ‘TPQŽPPPÎ”PPSÙÐPPQ–”SÐÐœ›”›ÚL]ØÛUšØUÓŒUÎ]ZQÔPRQQÐYØSPÙÛÓÐPMR^PP™PPPS”UPPPÎPPPÐPYXÐYÔRVRQPRQP›ÑÝÕž’UÑØÔUÑPŒÙÑÚÚVPR˜ÐZPPV™ÐYÔRÞVRQPRQP›ÝÕÜP’UÑÙÕÑPžMÚÚÐR–ÚPPXNYÔR‘VRQÒQP›QÝÕ•’UÑÕYÕÑPŒÑÚÚXR–ÚPPUÐYÔRMVRQÙÒQPœ\ÑÝÖP’UÑÝ”UÑPžQÚÙÓR›PZPPVPYÔR’VRQÙÒQPšVQÝÕÜ’UÑÌTUÑPPQÚÙÚPR‘ÙÚPPVPYÔRXPVRQTRQPœSQÝÕ\Ð’UÑÝÝÕÑPžQÚÙÒÐRœ”ZPPVÐYÔRVPVRQPRQPœÓQÝÕXP’UÑÔÕÑPž]ÑÚÚPR•”ZPPX[ÐYÔR]PVRQÒQPšQÝÕÒP’UÑÛÐUÑPžQQÚÚ“ÐR”ÚPPUYÔRUPVRQÐRQP›’QÝÕžP’UÑÌUÑPÝÑÚÙÒRÚPPU‘PYÔR[ÐVRQÝÒQP›PQÝÕÌ’UÑÕUÑPžÚÙÔPR’ZPPVVPYÔRÌÐVRQÔRQP›ÚÑÝÕšP’UÑÖ”UÑPŒ›ÑÚÚ[R›ZPPUYÐYÔRÍÐVRQRQP›ÒQÝÕÙ’UÑØÕÑPžPQÚÚR•PZPPURPYÔR›PVRQÒQP›SQÝÕ’Ð’UÑÔÕÑPžYÑÚÚœPR™ÐZPPTÚÐYÔRLPVRQÔRQPœ’QÝÖ’UÑÚ”UÑPžÑÚÙÒPR˜]ÚPPUÙÐYÔR”VRQRQPšÑÝÖ’UÑËÝÕÑPŒXÑÚÙÔRÚPPU[ÐYÔR\VRQÙÒQPœQÝÕ’’UÑÜÕÑPž‘QÚÙÖR›”ZPPUQPYÔR[PVRQTRQPœPQÝÕ^’UÑÓUÑPžÚÚR™ÐZPPU˜ÐYÔR‘PVRQÒQPš]ÑÝÕžP’UÑÓ]ÕÑPÎÚÚMR‘ÚPPTÎYÔR\VRQÒQP›MÝÕÌ’UÑÝÕÑPžQÚÙÔRÙÚPPURPYÔR]VRQÔRQP›VQÝÖ’UÑÝ”UÑPžÑÚÙÔÐR‘™ÚPPU™ÐYÔR–PVRQÝÒQPœQÝÕ\P’UÑÓÕÑPžLÚÚ‘PRž”ZPPTÜÐYÔRšVRQÒQP›•QÝÕ•’UÑÒ™ÕÑPžSQÚÚ^R”ZPPTØÐYÔRLPVRQPRQP›ÑÝÕXP’UÑÑ”UÑPž\ÑÚÚ›ÐRœ]ÚPPUÐYÔRZPVRQ]ÒQP›YÑÝÕžP’UÑÖ™ÕÑPžÚÚR•ZPPUÜÐYÔRLVRQPRQPšÑÝÕ^’UÑÐTUÑPŒQQÚÙÜR’ÚPPTØÐYÔRXÐVRQ”RQPœ\ÑÝÕM’UÑÜUÑPŒ[ÑÚÚPR”PZPPTÒPYÔRUÐVRQRQPœÍÝÕV’UÑÒYÕÑPž\ÑÚÚ[PR”ÔZPPUTPYÔRVVRQYÒQPšQÝÕP’UÑÜ]ÕÑPžTQÚÚšR˜ÙÚPPTÒPYÔRUVRQ”RQP›VQÝÕÑP’UÑÝUÑPžQÚÚPR™ZPPUYÔRTÐVRQÒQP›ÝÕ•’UÑÓÔUÑPž’QÚÙÝÐR“]ÚPPXÑPYÔR›VRQ]ÒQPœÝÖ’UÑØÕÑPŒZÑÚÙÝPR˜ÚPPUÐYÔRÕPVRQÒQPœ]ÑÝÖ’UÑÍPUÑPžQÚÙÔÐR˜ÚPPVPYÔRžVRQRQP›QÝÕÞ’UÑËÝÕÑPžVQÚÚR˜ÙÚPPTÙÐYÔR\PVRQTRQPœÔQÝÖP’UÑÌUÑPÛÑÚÙÖR˜”ZPPUÔPYÔR”PVRQÐRQPš\ÑÝÕØP’UÑÐTUÑPž“QÚÙØPR”ÚPPU™ÐYÔR\VRQRQP›ÝÑÝÕÛP’UÑÌTUÑPžUQÚÙÜR›YÚPPUYÔRKÐVRQÒQPœÑÝÕ‘’UÑÓUÑPŒQÚÙÐRŒZPPVMYÔR“ÐVRQÒQPšQÝÖÐ’UÑÙÐUÑPžRQÚÚ‘Rœ]ÚPPTÚÐYÔR[ÐVRQ”RQP›VQÝÖ’UÑÝÕÑPÔQÚÙÐRŒÔZPPUPYÔR^PVRQTRQPœYÑÝÖ’UÑÝÐUÑPžÑÚÙÖR•YÚPPVYÔRšPVRQÙÒQP›ÑÝÕ›Ð’UÑÕ”UÑPŒÕQÚÚ]R•YÚPPUŽYÔR•PVRQ”RQP›ÑÝÕÐP’UÑÖUÑPŒÑQÚÚR“ZPPU\ÐYÔR”VRQ]ÒQPšNÝÕ^’UÑÙÐUÑPŒQQÚÚ\RTZPPUÐYÔRTVRQ”RQPšØÑÝÕ›P’UÑÓÔUÑPž•QÚÙÜR“TZPPVPYÔRUVRQYÒQP™ÛÑÝÕ›P’UÑËÝÕÑP–QÚÙÖR™ÚPPTÖPYÔRZVRQRQP›šÑÝÕMP’UÑÔÔUÑPžÑÚÙÐR•”ZPPTÚÐYÔRRÐVRQ]ÒQP›ÛÑÝÕ“’UÑØ™ÕÑPŒ[ÑÚÙÝR˜ÙÚPPUÕPYÔRYVRQPRQP™ÛÑÝÕ•’UÑÙÐUÑPŒ•QÚÚ‘PR‘ÙÚPPUÐYÔRTÐVRQÙÒQP›VQÝÕ›P’UÑÌTUÑPžRQÚÙÕPR’ÝÚPPVPYÔRUPVRQÒQPšTQÝÕÚ’UÑÙÐUÑPŒQÚÙÐR‘ÙÚPPV[ÐYÔRYVRQRQPœ\ÑÝÕX’UÑÜÕÑPžVQÚÙÜÐRTZPPUSPYÔR–VRQÙÒQPœZÑÝÕ”Ð’UÑØÝÕÑPžÑÚÙÍÐRœÝÚPPUYÔRMÐVRQÙÒQPœ”QÝÕMÐ’UÑÜÕÑPŒLÚÚR›YÚPPTÙÐYÔR[ÐVRQ”RQP›”QÝÕÔ’UÑÌUÑPžRQÚÙÛRœÚPPUÐYÔR]PVRQ™ÒQPšÑÝÕÐP’UÑÐTUÑPž–QÚÙÔR’”ZPPTÎYÔRTVRQPRQPœ˜ÑÝÕZP’UÑÌÝÕÑPž‘QÚÙÝRÚPPTÍYÔRTVRQTRQPœ˜ÑÝÕQÐ’UÑÖYÕÑPÎÚÙÙÐRÚPPUQPYÔRYÐVRQÔRQP›“QÝÕXÐ’UÑÙÐUÑPžÑÚÚPPRž”ZPPTÙÐYÔRQVRQÔRQP›“QÝÕ^’UÑÝÐUÑPžQÚÙÑÐRŒÝÚPPU˜ÐYÔR[VRQÔRQP›“QÝÕMÐ’UÑÕUÑPŒQÚÙÕR“ÚPPUÙÐYÔRLÐVRQRQPÑÝÕR’UÑÓ™ÕÑPž•QÚÚPÐRÚPPUPPYÔR˜PVRQ™ÒQPœÌÝÕ[Ð’UÑÒÔUÑPžÑÚÙØPR“ÔZPPUPYÔRMPVRQÐRQPœ™ÑÝÕQ’UÑÒÔUÑPžVQÚÚ[PRŒTZPPTYÔRZPVRQÙÒQP›ÕQÝÕÖP’UÑÙUÑPÛÑÚÙÙÐRšÚPPU\ÐYÔRYÐVRQRQPš“QÝÖP’UÑËÝÕÑPQÚÙÜR“]ÚPPTØÐYÔRUVRQ”RQPÝÕXP’UÑØÙÕÑPžPQÚÚR‹ÝÚPPTŽYÔRRVRQTRQP[ÑÝÕPÐ’UÑÑÕÑPÑQÚÚR”ÔZPPU™ÐYÔRYVRQ]ÒQPšÓQÝÕ›P’UÑÕ”UÑPž˜ÑÚÚMR•”ZPPUÐYÔRUVRQÒQP›NÝÕMÐ’UÑÞ”UÑPžLÚÙÛRÐZPPUÐYÔR[PVRQ™ÒQP›ÑÝÕ’’UÑÖ™ÕÑPÑQÚÙÚPR–YÚPPUÖPYÔRNPVRQÒQPšUQÝÕZP’UÑÓ”UÑPžÚÚžRÐZPPUUPYÔRNVRQÒQPšVQÝÕ’’UÑÙÕÑPžÑÚÚ™PR’”ZPPUTPYÔR]VRQÐRQPšRQÝÕP’UÑÓÕÑPÜÑÚÚŒPRœ]ÚPPUYÔRTVRQ]ÒQPšÖQÝÕÔÐ’UÑÕ”UÑPž˜ÑÚÙÊÐR”™ÚPPU\ÐYÔRTVRQÔRQP™ÚÑÝÕP’UÑËÝÕÑPÙÑÚÚÐR‘PZPPTÕPYÔR\VRQ”RQPœÑÝÕšÐ’UÑÛÝÕÑPŒUQÚÚYÐRTZPPUYÔRRVRQRQP›ÙÑÝÕXÐ’UÑÔPUÑPžPQÚÚ’R•”ZPPU–PYÔRQÐVRQRQP™ÕQÝÕP’UÑËÝÕÑPžÑÚÚRTZPPUÐYÔRRPVRQTRQP›ÔQÝÕÒ’UÑËÝÕÑPž˜ÑÚÚR™ÐZPPUÐYÔRTVRQRQP›QÝÕÒ’UÑÓÔUÑPžÑÚÚPR’ÐZPPXTPYÔR^PVRQÒQP›ÚÑÝÕØP’UÑÚUÑPžÑÚÙÚRŒ™ÚPPUPYÔR›VRQRQP›ÓQÝÕÑ’UÑÙ]ÕÑPžÚÙÑÐR›™ÚPPU–PYÔR[ÐVRQPRQP›ØÑÝÕÕP’UÑÍUÑPžLÚÚLÐR™ÐZPPT–PYÔRXPVRQTRQP›ÓQÝÖÐ’UÑÛYÕÑPÍÚÙÐRŒZPPU“PYÔRSPVRQRQPš–QÝÖP’UÑËÝÕÑPŒQÚÙÝR’ZPPTÌYÔRTPVRQ”RQP›ÑÝÕP’UÑÌÙÕÑPØÑÚÙÐRžZPPUÐYÔRUVRQÒQPœÑÝÕN’UÑÚYÕÑPžÑÚÚPRŒTZPPU•PYÔRXPVRQ”RQP›QÝÕÐP’UÑÙÐUÑPžPQÚÚTÐRœ]ÚPPT’PYÔRSVRQÒQPšŽÝÕÔP’UÑÜ]ÕÑPÔQÚÙÑPRŽYÚPPTÓPYÔRXVRQÙÒQPœQÝÕÝP’UÑÜ]ÕÑPÝÑÚÙØPR™ÐZPPXYÔR”PVRQ]ÒQP›SQÝÕÌ’UÑÕPUÑPŒÍÚÙÌR“ZPPU•PYÔRŠÐVRQÒQP›ÑÝÕÝÐ’UÑÓ]ÕÑPžZÑÚÙÕPR’PZPPUÕPYÔR“VRQÐRQP›ÜÑÝÕŒ’UÑÚÙÕÑPŒÔQÚÚPPR•”ZPPUÐYÔR\VRQÒQPœQÝÖÐ’UÑÕ”UÑPžUQÚÙÒR”ÚPPV’PYÔRZÐVRQ]ÒQPšÝÕÜ’UÑËÝÕÑPŒ‘QÚÙØR‘ZPPUXÐYÔRYPVRQTRQP›˜ÑÝÕŒ’UÑËÝÕÑPžQÚÙÔÐRšYÚPPUÕPYÔR[PVRQRQP›ÛÑÝÕLÐ’UÑÔ™ÕÑPž\ÑÚÙØPRš™ÚPPV[ÐYÔR]VRQRQPšÝÖ’UÑÐTUÑPŒQQÚÚNR”PZPPTÐPYÔR\VRQRQP›•QÝÕÖ’UÑÚ™ÕÑPžQÚÙÕR›ÝÚPPVPYÔRUVRQRQPšŒÝÖ’UÑÙÐUÑPžQÚÙÑPR‘ÐZTÓTPVÐPPQPP[PPPYÐQÓÐRQPØÙÑÐÙÍØÐÚÚ‘TPQŽPPP””PPQTPPPR’^PP™PPPUYÕPPP‘PPPPÔÓTPVÐPPQ“QPPTPPPKËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËÜÔ‹ËËËËËËËËËËËÙŽž‹ËËËËËËËËËËÛŽKÙ‹ËËËËËËËËËËËÕËËËËËËËËËËÜKÝËËËËËËËËËËËÌËËËËËËËËËËËËËËËØŠËËËËËËËËËËËÝ‹ÙËËËËËËËËËËËÍËËÝ‹ËËËËËËËËËËËÚŠËËËËËËËËËËËÍËËÍËËËËËËËËËËËËËËËËËËËËËËËËËËËÌÊËËËËËËËËËËËÍËÝËËËËËËËËËËËÍËËÝ‹ËËËËËËËËËËËÍÎKËÍËËËËËËËËÍ‹ËÍËËÝ‹ËËËËËËËÍËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËÌ™‹ËËËËËËËËËËËËÚÔKËËÊËËËËËÊÜŽœŽKËÌÊËËËËËËÍËËËËËËËËËËËËÙ‹ÝËËËËËËËËËËÊÍÎKÝËËËËËËËËËËËÚŠËËËËËËËËËËËÍKÝ‹ËËËËËËËËËËËËËËËËËËËËËËËËËËËÌËËËËËËËËËËËËÌËÝ‹ËËËËËËËËËËËËËËËËËËËËËËËËËËËÌÊËËËËËËËËËËËÎËËËËËËËËËËËËËËËËËËËËËËËËËËËËËÍÊËËËËËËËËËËËÎKËËËËËËËËËËËËËËËËËËËËËËËËËËËËËÍÎKËËËËËËËËËËÍ‹ËËËËËËËËËËËËËÍËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËÝ]‹ËËËËËËËËËËÜJËÕ
ËËËËËËËËËËÝÎÌÊËËÍËËËËËËËÌÊËËËËËËËËËËËÜËÙËËËËËËËËËËËÝŽKÙÊËËËËËËËËËËÍÊËËËËËËËËËËËÊËÝËËËËËËËËËËËËËËËËËËËËËËËËËËËÍËËËËËËËËËËËËÊËÝ‹ËËËËËËËËËËËÍËËËËËËËËËËËËËËËËËËËËËËËËËËËËÊËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËÊÔËËËËËËËËËËËËÍ‹ÝžŠËËËËËËËËËËÚŠÊÙŒËËËËËËËËËËËÌÎKËËËËËËËËËËÌ‹ÙŒËËËËËËËËËËËÞŠÊËÍÊËËËËËËËËËËÍÎËËËËËËËËËËÍÝŒËËËËËËËËËËËÌËËÝËËËËËËËËËËËÝŠËËËËËËËËËËËÌJËÍËËËËËËËËËËËÌÎKÝ‹ËËËËËËËËËËËÝŽKËËËËËËËËËËÎÙËËËËËËËËËËËËÊËËËËËËËËËËËËËËÞ‹ËËËËËËËËËËËÍKËÍËËËËËËËËËËËËËËÝ‹ËËËËËËËËËËËËÎKËËËËËËËËËËÍ‹ËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËËÊËËËËËËËËËËËËËËËËËËËËËËËËËËËËÚÚ‘TPQŽPPP–ÐPQÐPPR\Ð™ÐPÐP[ÐP™ÔSÐPYÔQÙÐSÐÐ–PQYÍÐP”XÒYÐXQšÐRÔ\PPÒYRYÐ[Rš[ÐRÚ]ÑÐPRPPÙÐQÐMPÐXPPMQ™ÐTÑPQÚPP›ÕÑÙÐXÒÛÐRZPPÖ[RÙÐ\SVPPYÐRÐPVQQÐRQP›ÐQÙÕÐP’SÑYÐURÒPQÚXPPÚÒÙÐZRRPRšV\PPÛÜÐ‹ÔPÐP[ÙÐ™ÔT
ÐYÔQËÝÓÐÐ™TQYÍ”XÒYÐXQšÐRÔ\PPÒYRYÐ[Rš[ÐRÚ]ÑÎPRPPÙÔQÐKÒPÐX‹ÐMQÔÑ•QÚ‹Ð›ÕÑÌØÒÛÐRZPPÖ[RÙÐ\SUÛÐYÐRŠÐVQQÒQPÑÙÖÐ’SÑLURÔÚX‹ÐÚÒÙÐZRRPRšV\PPÛÜÐTPÐP[RP™ÔTYÔQËÝÓÐÐ™]ÑYÍP”XÒKÝØQšŽÔ\PPÒYRYÐ[Rš[ÐRÚ]ÑÌPRPPÚQÐJÍÐXŠÐMQŒÔTÑÛÑÚ‹Ð›ÕÑÛYØÒÛÐRZPPÖ[RÙÐ\SUMYÐRÑÐVQQYÒQP˜ÑÙÖÐ’SÑ]URÔÚX˜ÚÒÙÐZRRPRšV\PPÛÜÐTPÐP\šÐ™ÔTPYÔQËÝÓÐÐ™“QYÍÐ”XÒYÐXQšÐRÔ\PPÒYRYÐ[Rš[ÐRÚ]ÑÍRPPÛÑÐKØÐÐX‹ÐMQÐTÑÐQÚPP›ÕÑÙÐXÒÛÐRZPPÖ[RÙÐ\SULYÐRPVQQRQPŽÙÖÐ’SÑMYÕRÒPQÚXPPÚÒÙÐZRRPRšV\PPÛÜÐTPÐP[UP™ÔTÐYÔQËÝÓÐÐ™‘QYÍÐ”XÒYÐXQšÐRÔ\PPÒYRYÐ[Rš[ÐRÚ]ÑÜPRPPÚ]ÑÐKÑPÐXŽMQÐTÑ‘QÚ‹Ð›ÕÑËÝØÒÛÐRZPPÖ[RÙÐ\STÕPYÐRŒVQQRQP“QÙÖÐ’SÑKÝÕRÔÚX‹ÐÚÒÙÐZRRPRšV\PPÛÜÐTPÐP\ÝÐ™ÔT
ÐYÔQËÝÓÐÐ™•QYÍÐ”XÒYÐXQšÐRÔ\PPÒYRYÐ[Rš[ÐRÚ]ÒRPPÛÐQÐKÛÐÐX‹ÐMQÙÔÑPQÚPP›ÕÑÙÐXÒÛÐRZPPÖ[RÙÐ\SUÖPYÐR›VQQ]ÒQPŽÙÖ’SÑ\]ÕRÒPQÚXPPÚÒÙÐZRRPRšV\PPÛÜÐTPÐP\Ð™ÔTYÔQËÝÓÐÐ™QYÍÐ”XÒYÐXQšÐRÔ\PPÒYRYÐ[Rš[ÐRÚ]ÑÞRPPÚÑÐKÓPÐX‹ÐMQ™ÔÑÑQÚPP›ÕÑÙÐXÒÛÐRZPPÖ[RÙÐ\SUPYÐRÐVQQÒQPŽÙÖÐ’SÑMURÒPQÚXPPÚÒÙÐZRRPRšV\PPÛÜÐTPÐPYÑP™ÔTÐYÔQÙÐSÐÐ–PQYÍÐP”XÒYÐXQšÐRÔ\PPÒYRYÐ[Rš[ÐRÚ]ÒRPPÐTQÐKÎÐXPPMQ™ÐTÑPQÚPP›ÕÑÙÐXÒÛÐRZPPÖ[RÙÐ\SYŽYÐRÐPVQQÐRQP›ÐQÙÕÐP’SÑYÐURÒPQÚXPPÚÒÙÐZRRPRšV\PPÛÜÐžÐÐPZSP™ÔTYÔQÌÝÓÐÐ˜ÑQYÍÍÐ”XÒ[ÙØQšPRÔ\TÒYR[]ÛRšZÚ]ÑÑRPPÓQÐNPÐX™MQœTÑQÚ˜Ð›ÕÑÛ”XÒÝÒZ™Ö[RÐT\SUTPYÐR]VQQÙÒQPQÙÕÕ’SÑ\ÕRÓŒÚXZPÚÒËÝÚRSŽšV\PPÛÜÐTPÐP\P™ÔTYÔQËÝÓÐÐ™YÍÐ”XÒKÝØQšŽÔ\PPÒYRYÐ[Rš[ÐRÚ]ÑÍRPPÚ”QÐJÛÐÐXŽPMQŒÙÔÑÑÚ‹Ð›ÕÑÞØÒÛÐRZPPÖ[RÙÐ\SU‘PYÐRšVQQRQP’QÙÕÝÐ’SÑ]™ÕRÔÑÚX’ÐÚÒËÝÚRTšV\PPÛÜÐTPÐP[ÑP™ÔTÐYÔQËÔSÐÐ™QYÍ”XÒNØQšÔRÔ\‹ÐÒYRKÝÛRš[ÐRÚ]ÑšRPPÙTQÐNRPÐXMQžTTÑVQÚ‹Ð›ÕÑÞYØÒÛÐRZPPÖ[RÙÐ\ST˜ÐYÐR˜VQQÝÒQP’QÙÕÜP’SÑ]]ÕRÔÑÚX”ÐÚÒËÝÚRTšV\PPÛÜÐTPÐP\ÙÐ™ÔTYÔQËÝÓÐÐ™[ÑYÍÐ”XÒYÐXQšÐRÔ\PPÒYRYÐ[Rš[ÐRÚ]ÑRPPÜÙÑÐKÑPÐX‹ÐMQ]ÔÑQÚ‹Ð›ÕÑËÝØÒÛÐRZPPÖ[RÙÐ\STÝÐYÐRÐÐVQQTRQPŒÙÖ’SÑ]ÐURÔÚX‹ÐÚÒÙÐZRRPRšV\PPÛÜÐTPÐP[ÔP™ÔTYÔQÊÝÓÐÐ™ÑYÍ”XÒKÝØQšURÔ\PPÒYRYÐ[Rš[ÐRÚ]Ñ™PRPPÚPQÐJÑPÐXÐMQŒ™ÔÑÚ‹Ð›ÕÑËÝØÒÛÐRZPPÖ[RÙÐ\ST–PYÐRšÐVQQ™ÒQP•QÙÕÍ’SÑ[ÔURÔÚX’ÚÒÙÐZRRPRšV\PPÛÜÐTPÐP\–P™ÔTPYÔQËÝÓÐÐ™YÑYÍ”XÒYÐXQšÐRÔ\PPÒYRYÐ[Rš[ÐRÚ]ÑŽRPPÚÑÐKÑPÐX‹ÐMQÔÑÛÑÚPP›ÕÑÙÐXÒÛÐRZPPÖ[RÙÐ\STÓPYÐR“VQQRQPœÑÙÖ’SÑLÕRÔÚX“ÚÒÙÐZRRPRšV\PPÛÜÐTPÐP\™ÔTÐYÔQËÝÓÐÐ™]ÑYÍ”XÒKÝØQšŽÔ\PPÒYRYÐ[Rš[ÐRÚ]ÑPRPPÚ”QÐJÜÐÐX‹ÐMQTÑÓQÚ‹Ð›ÕÑËÝØÒÛÐRZPPÖ[RÙÐ\STÌYÐRšVQQRQPœÑÙÖ’SÑL”URÔÚX™ÐÚÒÙÐZRRPRšV\PPÛÜÐTPÐPYÑP™ÔTÐYÔQËÝÓÐÐ™QYÍÐ”XÒYÐXQšÐRÔ\PPÒYRYÐ[Rš[ÐRÚ]ÒRPPÐTQÐKÙÐÐX‹ÐMQ‹ÝÔÑPQÚPP›ÕÑÙÐXÒÛÐRZPPÖ[RÙÐ\SVZÐYÐRPVQQÔRQPŽÙÖÐ’SÑKÝÕRÒPQÚXPPÚÒÙÐZRRPRšV\PPÛÜÐ‹ÔPÐPYÚÐ™ÔTYÔQÊÝÓÐÐ˜ÎYÍP”XÒKÝØQšÐRÔ\PPÒYRYÐ[Rš[ÐRÚ]ÑÝRPPÑQÐJÐPÐXžMQÔTÑÑÚP›ÕÑÞØÒÝŽZ‹ÐÖ[RÙÐ\SUZÐYÐRTVQQ]ÒQPÙÕÚ’SÑ\ÝÕRÓÝÑÚX[ÚÒËÝÚRSÛÒšV\PPÛÜÐTPÐP[™ÔTÐYÔQËÔSÐÐ™QYÍÌÐ”XÒKÝØQšŽÔ\PPÒYRYÐ[Rš[ÐRÚ]ÒRPPÕÙÑÐKÔPÐXMQŒÔÑ‘QÚ‹Ð›ÕÑËÝØÒÛÐRZPPÖ[RÙÐ\SVœÐYÐR“VQQÝÒQP™ÑÙÕÎ’SÑ]ÝÕRÔÚX‹ÐÚÒÙÐZRRPRšV\PPÛÜÐTPÐPZÐ™ÔTYÔQÊÝÓÐÐ™ÑYÍ”XÒKÝØQšÌÔ\PPÒYRYÐ[Rš[ÐRÚ]ÒRPPÓ]ÑÐN\ÐÐX‹ÐMQžTÑÑÚPP›ÕÑÙÐXÒÛÐRZPPÖ[RÙÐ\SUUPYÐR]PVQQ™ÒQPNÙÖ’SÑL™ÕRÔÚXšÐÚÒÙÐZRRPRšV\PPÛÜÐTPÐP\Ž™ÔTÐYÔQËÝÓÐÐ™ŽYÍÐP”XÒYÐXQšÐRÔ\PPÒYRYÐ[Rš[ÐRÚ]ÒRPPÜQÐKÚÐÐX‹ÐMQŒTTÑÚPP›ÕÑÙÐXÒÛÐRZPPÖ[RÙÐ\SVLYÐRŽVQQ
ÐRQPŽÙÖÐ’SÑYÐURÒPQÚXPPÚÒÙÐZRRPRšV\PPÛÜÐTPÐPZP™ÔTYÔQËÝÓÐÐ™ŽYÍÐP”XÒYÐXQšÐRÔ\PPÒYRYÐ[Rš[ÐRÚ]ÑÊÐRPPÒQÐJÖPÐX‹ÐMQÐTÑÚPP›ÕÑÙÐXÒÛÐRZPPÖ[RÙÐ\SV•PYÐRPVQQÝÒQP›ÐQÙÕÐP’SÑYÐURÒPQÚXPPÚÒÙÐZRRPRšV\PPÛÜÐTPÐP]RP™ÔTÐYÔQÙÐSÐÐ–PQYÍÐP”XÒYÐXQšÐRÔ\PPÒYRYÐ[Rš[ÐRÚ]ÒÐRPPÝÐQÐKÎÐXPPMQ™ÐTÑPQÚPP›ÕÑÙÐXÒÛÐRZPPÖ[RÙÐ\SYPYÐRÐPVQQÝÒQP›ÐQÙÕÐP’SÑYÐURÒPQÚXPPÚÒÙÐZRRPRšV\PPÛÜÐTPÐP[ÖP™ÔTYÔQËÝÓÐÐ™ŽYÍÐP”XÒYÐXQšÐRÔ\PPÒYRYÐ[Rš[ÐRÚ]ÒRPPÔÑÐKÛÐÐX‹ÐMQ‹ÝÔÑPQÚPP›ÕÑÙÐXÒÛÐRZPPÖ[RÙÐ\SUÐYÐR™VQQÝÒQP›ÐQÙÕÐP’SÑYÐURÒPQÚXPPÚÒÙÐZRRPRšV\PPÛÜÐ™ÐPÐP[ÐP™ÔSÐPYÔQÙÐSÐÐ–PQYÍÐP”XÒYÐXQšÐRÔ\PPÒYRYÐ[Rš[ÐRÚ]ÑÐPRPPÙÐQÐMPÐXPPMQ™ÐTÑPQÚPP›ÕÑÙÐXÒÛÐRZPPÖ[RÙÐ\SVPPYÐRÐPVQQÐRQP›ÐQÙÕÐP’SÑYÐURÒPQÚXPPÚÒÙÐZRRPRšV\PPÛÜÐžYÐÐPZÐ™ÔTYÔQÍÓÐÐ˜›ÑYÍËÐ”XÒLÐXQšPRÔ\ÐÒYR\ÛRš]ŽÚ]ÑŠÐRPPÒ™ÑÐMÖPÐX›ÐMQœTTÑÑÚšÐ›ÕÑÜ™ØÒÝŽZMÐÖ[RÙÐ\SUYÐR]PVQQYÒQPÑÙÕÖ’SÑ\ÙÕRÔQÚX\PÚÒËÝÚRS™ÒšV\PPÛÜÐTPÐP[P™ÔTPYÔQÊÙÓÐÐ˜ØÑYÍËÐ”XÒN]ØQšÔ\‹ÐÒYRKÝÛRš[ÐRÚ]ÑÛPRPPØ”QÐJÔPÐXŽMQŒÔÑ˜ÑÚ‹Ð›ÕÑÜ™ØÒÛÐRZPPÖ[RÙÐ\STØÐYÐR“VQQÙÒQPYÑÙÕÜÐ’SÑ]URÔQÚX^PÚÒËÝÚRTšV\PPÛÜÐTPÐPZ”P™ÔTÐYÔQÎYÓÐÐ˜ÖQYÍ”XÒJÔXQšÒÔ\‹ÐÒYRKÝÛRš[ÐRÚ]ÑŽRPPÔÙÑÐMÎÐXžMQÔÑQQÚ›ÕÑÌÔXÒÝŽZ‹ÐÖ[RÙÐ\ST™ÐYÐR’VQQÙÒQPÑÙÕØP’SÑ\YÕRÔQÚXLÚÒËÝÚRTšV\PPÛÜÐTPÐP\–P™ÔTYÔQÊÔSÐÐ™ÑYÍÐ”XÒKÝØQšPRÔ\PPÒYRYÐ[Rš[ÐRÚ]ÑÕRPPÛÑÐJÒPÐXŽMQŒTÑLÚ‹Ð›ÕÑÜ]ØÒÛÐRZPPÖ[RÙÐ\STÐYÐRœÐVQQYÒQP’QÙÕÌÐ’SÑ]ÙÕRÔÚX™ÚÒËÝÚRTšV\PPÛÜÐTPÐP[P™ÔTPYÔQËÐSÐÐ˜ÝÑYÍ”XÒKÝØQšÐRÔ\PPÒYRYÐ[Rš[ÐRÚ]ÑÐRPPÖ™ÑÐNQPÐXŒÐMQTÑTQÚ‹Ð›ÕÑÍ”XÒÛÐRZPPÖ[RÙÐ\ST”PYÐR™VQQTRQP“QÙÕÚÐ’SÑ\”URÔÚX“ÚÒÙÐZRRPRšV\PPÛÜÐTPÐP]™ÔTYÔQËÝÓÐÐ™ÑYÍ”XÒYÐXQšÐRÔ\PPÒYRYÐ[Rš[ÐRÚ]ÑÛÐRPPÜÑÐKÖPÐXŽMQÔÑLÚ‹Ð›ÕÑËÝØÒÛÐRZPPÖ[RÙÐ\STÎYÐRŒVQQ]ÒQPŽÙÖ’SÑLPURÔÚX‹ÐÚÒÙÐZRRPRšV\PPÛÜÐTPÐP[šÐ™ÔTÐYÔQËÔSÐÐ™QYÍÐ”XÒKÝØQšŽÔ\PPÒYRYÐ[Rš[ÐRÚ]ÑÓRPPÕQÐNUPÐXŽMQžTTÑ[ÑÚ‹Ð›ÕÑÌØÒÛÐRZPPÖ[RÙÐ\STÛÐYÐR”PVQQÐRQPQÙÕÚP’SÑ]TURÔÚX“ÚÒÙÐZRRPRšV\PPÛÜÐTPÐPYÑP™ÔTÐYÔQÙÐSÐÐ–PQYÍÐP”XÒYÐXQšÐRÔ\PPÒYRYÐ[Rš[ÐRÚ]ÒRPPÐTQÐKÎÐXPPMQ™ÐTÑPQÚPP›ÕÑÙÐXÒÛÐRZPPÖ[RÙÐ\SYMYÐRPVQQÝÒQP›ÐQÙÕÐP’SÑYÐURÒPQÚXPPÚÒÙÐZRRPRšV\PPÙÑPËÝÐÐYÙŽ™ÛÔÐ]TÑPPšPPPYYÒPPPÐPPPQ‘ZPV]ÐPPPÚÑPP[PPPLT’TPQÓPPPP]Ð]ÐPR™ÐPPS•TÑPPšPPPTÐSPPPÖPPPQ‘ZPV]ÐPPQÖQPPZPPPPLT’TPQÓPPPPÐ]ÐPSPPPS•TÑPPšPPPZÓPPQPPPQ‘ZPV]ÐPPR‘QPP[PPPLT’TPQÓPPPPÔ]ÐPQ]ÐPPS•TÑPPšPPPZ]ÓPPQPPPPQ‘ZPV]ÐPPR\ÑPPTPPPLT’TPQÓPPPP˜P]ÐPTPPPS•TÑPPšPPPUÔSPPPÓPPPPœ›”›ÛMZÐ›Û’˜Ú›ÙÖ•ÍL–›ÐŒX›’›UÓ›ÖUÒœÖ”Ðš˜Œ”›]ÐPPPPPPPQ‘ZPV]ÐPPRÎÐPPYÐPPPPYÐPPPPRPPPPPPPLT’TPQÓPPPQÐYÐPUPPPS•TÑPPšPPPLÐRPPPšÐPPPQÐPPPPPPPPS•TÑPPšPPP\RPPQÐPPPQPPPPPZÐPPPPPÙÐPPPPPLT’TPQÓPPPPPYÐPTÐPPRQPPšPPPMÝÐPPPÒPPPPŠÑÐPV]ÐPPS”PPPPZPPPP]Ú\ÔPQÔPPPPMÐTPPRPPPSR\‘PPšÐPPPSYÑPPP™ÐPPQÒÞPVPPPQPPPVPPP]ÔXÔPQÔPPPQPYÐPQÔPPPSQRPPšÐPPPYÙÐPPPŒPPQžPVPPPRRPPPP”PPPP]ÔXÔPQÔPPPPÒPPPPRPPPSQRPPšÐPPPZÝÐPPPÑPPPQžPVPPPR›ÐPPPNPPP]ÔXÔPQÔPPPPŽPPPQ”PPPSQRPPšÐPPPLÐPPPÒPTVUžÐSTYÐPPPTÔRPPSQRPPšÐPPPSÔPPPP[ÐPPQžPVPPPPÐPPPLPPP]ÔXÔPQÔPPPQPTPPSÔPPPSQRPPšÐPPPMÙÑPPPšÐPPQžPVPPPTPPPMPPPP]ÔXÔPQÔPPPQYÐPQÔPPPSQRPPšÐPPPVRPPPÒPPPQžPVPPPQÔPÐPP]PPPP]ÔXÔPQÔPPPPšÐYÐPRTPPPSQRPPšÐPPPVRPPP•PPPQžPVPPPQÐÐPP‘PPPP]ÔXÔPQÔPPPPNPYÐPSYÐPPSQRPPšÐPPPTRPPPŒPPQžPVPPPQÐÐPP]PPPP]ÔXÔPQÔPPPP“YÐPS]ÐPPSQRPPšÐPPPTÝÒPPPŒPPQžPVPPPQRPÐPPYPPPPVVž––ŒUÎ]RQÖšUÞ‘ÙØÌÔ›ÐÐZÐ]ÐQQP‘PP–PPPR]ÐPPPZÐPPQžPVPPPQPÐPPLÐPPP]ÔXÔPQÔPPPP”PYÐPRÙÐPPSQRPPšÐPPPT™ÒPPPÖPPPQžPVPPPPÔPÐPPTPPP]ÔXÔPQÔPPPP[YÐPQTPPPSQRPPšÐPPPR™ÒPPP‘PPPQžPVPPPPØÐÐPPTPPP]ÔXÔPQÔPPPPRÐYÐPS™ÐPPSQRPPšÐPPPPÙÒPPPÑPPPQžPVPPPRXÐÐPPÐPPPQTPPPP’PPPPPPPPPPTPPPPRPPPPQPPPPPPPPUPPPPTPPPPP™ÐPPPXÐPPPRPPPPPÔPPPP[ÐPPPSPPPQPPPPLPPPSÐPPPQÐPPSQRPPšÐPPPZTQPPPÚÐPPQÔPUÐPPPSÜÒPPRPPP]ÔXÔPQÔPPPP–TPPRPPPP™ÐPQPPTPP’ÐPPPTQPPTRÐTPPÐYÐP]ŽÐYÒ
ÐTRPËÙÒPP]ÓPPTTÐ]ÓP‹ÔQPÐKÍ]ÓPYÐQPPP”PRTSQÔSPÐ”PSYÐQ]ÕPTQÐSQPQQ‹ÝÕQYœÐYÖ
Ð”UPÊÝÒQP”ÑP]ÖP”UQ
ÝÓPP™ÖPPTX‹Ð™ÖPŠÙÑPÐÐ™ÓYÔQ‹ÐUQ”ÑP]ØŽP™ÖQ
ÙÓPPØÐPTY‹ÐÕQŠÝÕRYšÐXŽ™ÖQJÙÔPÐ‹ÍÓPYÓRÔXÒKÚÑ”XÐ™ÖQŠÙÕRPPTRÐXÒ”ÑPÐQRPYÖQÊÙÖRP]ÕR
ÝØÒ™šÑÐTQÐ‹ÛÒØP™ÙÑÙPÙÑÐÐXÐPSQRPPšÐPPP[RPPPÖPPPQžPVPPPS’PPPZPPPX•Û˜Ì›VžP›XUÕœÖÐ™ÖPQQTPTPPPQÌPQPPPPœ›–š‘ÛÒQÞ›YPÐ\ÒQÕÑÕš™ÕšÒPPPRTPNPPP]‹Ô‘PPÝÐPPQÔŒXÑÞL‘Œ”Ð›XUÕœÖÐ™ÐPPPUP‘PPPPTÔ‘PPTPPPRXL]™ÙQžXUÑYÐ™ÖPÝÙÖ–Ö•ÓŒ•ÔYÐPPPXÔP‘PPPPÐ‹Ô‘PQPœT’P\ÑTPPPSPTXšÞÐS”QPPPPÌQRJÎÐPÞUPPPP]PPPRÑPP™ÐPPP[ÐTPPPÒPPPPŽRPVPPPPR–QPPP[PQRŠÎÐPÍÚÚNPPPPPPPZÔPPPPPPPPQ›PPPPPPPZŒPPPPPPRZ‘PPPPPPPX]šPPPPPRPÑSÑPPPPPL’š”TPPPPPÑLMYPPPPQÖž•QPPPPYÖPÔYÐPPSÚ”ÑÐPPP[ÜXX•RPPQQ‘ÚTYÐPZÐÑ]“–ÐPPL•œ‘SPYÓÐLÙXÓ”]ÐÙÌ’U–’‘SZÖŒŒÐœLPT‘™ÍQššLÓ]Ùž‘USËÚL]TXTÌÔÌULÞ‹ÐÐT”’ÍØÐÓ•‘]ŒÖ™USšÔÔZYÜÒÛÜÙÔ•Q\™Œ•”‘[Õ
ÍRšUUÐ‘Z^YT”Ò]œ™ÓY”‘›ÞYÓÕšÊÒÕVZÜÐZRMÍY”šP˜•Ì]R“‘Û“[Ò]SÛ^QVQ“šœ[NQ
Ô›Ò“žÒšZ“’P^‹ÚÔØQXØ˜U™P™YTÑÚš\•’\XÎRYPÐŒ[TÕÓNTÓØÖ‘Ú™–’VXQÞŒ\Ú^PšŒŒ\“ÔÑ^^Œ[‘ÍÞ’››”šÛ‘ÓLUÜVŽÕžYÝ[š’˜ÎZÑU[TÜÛÒY›”ÜÙœÕSÑÌQ’ÝÔÙš[ÝÙ–•UTÜM”Ú]LÕÞÝ’ÞœÚÕZRYš‘]‹Ð›M”›TÍšÎUSÒ^R“LÚÕÚZÞ]RŒÞÍTÌŒ‘ÍšÐÎST”ÍSÕLÕœÔYTÖUXØÒÕŒRÎSZÕÑ›Z›PLÌJÕÜLŠÔV[MS”‹ÜÍQŽ[ÚÌ™\Ú”’ØŒÖŠÖSÚÖŒLSÖ’‹ÚÜNSZÍ^LÕÝZMLÕÝÍ[^
Ü^ÜMXÍÍ”›”Œ[ÜSUÕÕÍTÔ“Ó^T”SÍÓ˜]™ÕNÛT‘ÛžL•]‹ÌYËÛÝ]XŠÑ™’U‹ÓY˜’–™•Q‹ÍÎ’‹Ò\QÍLšÞ]ÑšTUZUR˜–P•Þ\˜•–YQQ’RÚ”•ÑÖ™UUVÌ]Ø]™“[˜“Q–^]ÜÕÐQ“ÍŠÚšÌZ›]][L^R[[ÞZÜÔN\›ŒRY“˜SZT“ÒÓ
Úš]Ú•Ò\›Þ]TSY•™žL^•LXÜ™Z
ÒÙMÔV[–ŒÕ“YXÓYØ›ÔÕÕ“SØ•ÓQYS
ÒÜMPÙ•”Ž]ÍT[•[^U‘žŒ
ÕÍLÓÖ•XÌÑÍZ•–Ôœ“UÎ]•˜RVVSž•[Ö•žZM›LUKÑ^]ÞLÑ”MÖS•ÊÞÕ•ÑZÍ‘‘PUÌX“S’Ù’™ÚT••^ØÝÔÜÕ•ÔMØžXÊÛ›R“ÍXQ]ÕžVžž[T–ÚYÝËÎ[U™S\ØÓRÕÔUŠÎYLÓÌT–X^•PZÐÑšÕš‘”YÑX›•ÓÜÑšL“–RÚ”ÙÞ’L‘™ÌTUZYœÓÕØÑ[Ó]œVS–ŽÕLQ›]ŒÖTÝUØÝÖœ[[NM“Ò–”U^ÞZQŒ\P›Œ\•Ú’YTY˜YšTŽžÕ\YSœÑ–]œÕÛÓÑSŽPÐÒ˜›ÞœÝ›žRÕ›SPÚMT^L“UÍY›^“’Û“Q˜”ÐÌ‘Ñ[œSÓZS’T\–’žœÙÓ[Q˜Ù“LÛž•ZQÝÒÖ”ÎRÞ]Ð™ŒQPšÌÊÓ‘Œ]R•’M\VÔÝVÌœÖœP™œLSÑ™PLQŒÖYRQØ˜PR–]Ô‘P‘P™L]Ó•Q™ÓQ\›YØ\ŽV^•”ÓŽY\V”S•Ó‘LNX“ÔYÛ’VÓ–šZš’Y’ÓMÊÕVÌKÞÛŒÎLÛ–
ÌŒÞL–TŒYÎQ’ÙšLX[[PÞÝ\‘M’RŒÞÑ\ŒYÐ\šLNQÑÎSR[VY•Þ^M’˜Ì^RÝ•ZÕÒÖNÔ^œ‘ÖT]ÌËÙ•TÑY[Ô™UÒÜRTÖX”›]PMYŽR\ZÑ–TLÒÛ“ÛÌÜQQ–N
ÚMUU”ÙžœÖUÝ˜MSÔÑÓ^V]ÙSÚÖKÍPT[Í››Œ™Ü^•\ÑQÕÝÝ“Œ^™V’^“Q’UT–ÕPÎ›UÜŒ”L‘™ÎMÌÚ–‘SÔNZ\”š’•UUVÞÔTZYQ™ZST•›ØšV
ÕÜÛUNPÍÍ]ZV™Þ“ÜÜ˜“ZQ™Z™T\Z•Ø\ÓLÌ“ÖššY]\V
ËÖ›ZÔQV“Ù•TÚSÝš”šÙÑœ^XÖ–›žTÛŽÞ‘ØÕÚÐ˜S™U^Z]ÒMž•›ÑŽSŽLšT”Z[š
ÚQœ•™Q–ŽU›ÜÕ\][YÛ[]•^\ÍXUœLNXÖMLÔœ“‘Ü[[•Ô’Ð›ÚLUØT^ÞQRÝXT”œZŒŒQTÕÜ›RSÕ‹ØYÚZÓžLÍÓœPÛÌ‘“ÐR‘ÜNØQÝÔÕY˜^•ÒÔÖYSœLœÞSVUšQÝ\P›‹ÎLÛ\JØ^\ØŒMÓ]“œ“•›ÑŒžPÑMÑ”™“’ÒœMšÒ’œÞ›‘ÔSÚÌÌÝTTR]ÓXÓž›^œÒUŒPÞX]\›LÛMRÍÑ›ØØ–ÓÞ•ÓÝ‘RÒÝÜ‘Z›M”ÚL’[ÍØœ‹ÓŽTÔÛ‘YÛ
ÙXÜÍÙ–YœRTU˜š^]“Í•M™’Ú›Ø”•ÊÕYÝØLPÑÒ˜žŒÒ’‘™˜ž––˜XÍQÎKÖZP]“SV˜ÓNY™•‘ÛÔMXÔ“ÜÙÚ•\\ÓU’š[MXÓÛUS’˜ÊÎ]ÑY]ÔÕÛÒLÑ•Ñ‘Q^R–XÕÝšÙŒÍ^YŒÚ”^]ÌÒÚ”šÕÝÝÌØÕ”]KÚL^LT‘ÔYKÖ[’ÒŽR”ÒžUÍ–Ü\Þ
Ý]ÔÜÌ^PÌNNÍSÐ[”™”SSÒL˜Í•XÙÔÎ[[^Œ\˜™ÛÖQU[›\Z•ØÍ[UVXÍÝÝ“ZŒŒÖŒTVVY[”•žŒY–L\P”KËÐÓ\‘SMNŒÓ‹ÌÕN™]]•S‹Õ[ÌVŒŒ”ÐÌ•ÛYÒPÒËÜÊÌ’Ñ“ÓPJÜL]S\–PÒRSTP–R•YNSÞSÍÛL‘˜]ÐŒÖU™–^ZRÎ[ž™XÓžžZØÒTÓ”QØÛS\Œ˜Ñ‘ÒÕÐŠÍÓSÖ“ÜÚÖÛ“‘P’‹Û™]ÚZSÌYSž•ÚÍœUÙÜ\ÍU––ÜÓ–”ÙPR–^ÑÝÙYÚ“ŒžTÞÒÙÝ•L^YUÒZÚYšÒÖUÐÜØÌÒÜ’\KÒÐT™[ÞPMÐÕV˜ŒR\SLÜÓŽš™^[ŽRœÑZU–ŒÒUVQÛ˜››ÌMŽTYNRNZTSPMÔ›Ì™ÎNQ][SÔ^ÌÙLNÙ\ÓÚÔŽ[ØÖTšÒÛ•Ö•“N\šTZTY‘Ü]Î\ÜÔŽÔžQ–SŠÖ›\‘]™•VÜÐœšÛSŽPÚŒÐVŒÛRSZÛÞR•Ù˜‘ÛUŽRSŠÛ’PZQšÓŒÍÝÐÜTÎL]R˜”Q\\RŠÌ›“RÓ•LLÍ”ZÕÑÞ[Ó™Ü–™ÛMT“ÚÒ‹ÒÖZž]VYŽ™ÝÎÝ\Ù‘Mž“Ñ‹ÐPPPPPPPPPPPPPP]ÐPPT\QPP™PPPPSPPPPUPPPPš–VšL›TÐ™UžV›^™ÓŒÛ•š™Ð”ÖUÔ“––šUžXÌ›˜›”XÑÕš˜ŒÕYÌZQ“›Ø‘ÎZÕ’›•Ó›ÙÍ\•L›–•ÑœØ‘S›ÙÍ\”[›–š˜RXLÓž˜ÑÞUVLŽZØUÍ[˜ÌšŒ”›LŽLX›”š˜ŒŒ]•ÍLÌÔžYÓŒQ’š‘L[ÑYÙ›PÐ^TÐ›‘Õ•ÍLÝÐPPPÍQYÐYPPPPPPPPPYÐPPPQPPPPXTRPPRŒÛ•š™Ð“–•ÑXÌÓŒÛ•š™Ð”™ÑŒÌÓŒÛ•š™Ð•Q•ÓVŒÛ•š™Ð•Q•Ó[“ŒÛ•š™Ð•QMUÓVŒÛ•š™Ð•QMUÓ[“ŒÛ•š™Ð“–•ÑXÌV^ÌÔžYÓŒQš•LŽ[˜ÌV^ÌÔžYÓŒQš•LŽ[˜ÌV^XÌÔžYÓŒQ“š–UÞÌV^ÌÔžYÓŒQ“š–UÞÌV^XÌÔžYÓŒQ’š‘S›ÙÍ\•ÕŒUÖœ•ÞÒQÛÖ•ÍLUÖœ–Œ–VœUÍLQÛÖ•ÍLUÖœ–›˜ÌÐœÖVPPPP]Ô’PP™ÐPPRŒÛ•š™Ð”ÖUÔ‘RXLRš›YŒ–›XÌ•Œ[Qž–•Öœ‘ÕVUÌ[ÌÔžYÓŒQ’š‘S›ÙÍ\•[QVŒ•YÙ›PÐLRQÕœÖ•Ì[›”žPP›PÔ’PRPPPRŒÛ•š™Ð”ÖUÔ‘RXLPžXŒÐ›Û”XÌÔžYÓŒQ“Ø‘ÑŒ•ÍZ˜Œ”œ›YR›Ö››S›PPPR™ÙÔPQÖPPPPÓPPRPPPRŒÛ•š™Ð•–•ÑÞUVLŽZØUÍ[˜ÛYUÛXÛYUÑ‘ÍUL‘œÖ•L\›^UL“š‘Õ“–V˜Q“–V˜Q“–V˜Q“–VØŒ””ÑÑš˜VXÌÔžYÓŒQ“›“Ø‘ÑŒ•ÍZ˜Œ”œ›XÙÙ›PÐMQÕœÖ•Ì[›”žPP]ÚPRÐPPSŽQPPœPPPPU]ÐPPP‘PPPPU’žPVTPPPRPPPYPPPQ”ØÔPQÑPPPQÐTPPQYÐPPP•[‘PPšPPPLÑPPQÐPPPšÌÓ›Û”œŒÖ›Qœ‘ÕšÓÚPž–•ÞS“ŒV[VžVUÌ[SŒXÛ’››”™˜UÍL–œÖUÓ››V›NXV™˜›N]V”ÙÜ”ØÔPQÑPPPQTPPPÔPPPQÑž˜Ì•žYÛ˜šP›VUÛÖ•ÔM’R›‘Ö]XÛUUÛXUÍ[––žVUÌ[ÞPJÒQPQ”ØÔPQÑPPPQTPPPÔPPPP•[‘PPšPPPZÝÒPPQPPPPU’žPVTPPPP™ÐÐPP]PPPVVž––ŒUÎ]RQÖšUÞ‘ÙØÌ•œÖšMLX›Vœ’›Û[VŒNZYÖ›V–]XÛUUÛXUÍ[–’YÕž’ÐÚÙÔP]ÐP•[‘PPšPPP^RPPPLPPPU’žPVTPPPQÔPÐPPRPPPQ”ØÔPQÑPPPPNPYÐPSÐPPQÑž˜Ì•žYÛ˜šP›VUÛÖ•ÔM’R›‘Ö]V›[Ø‘ÕšÒQRQÎ\Ö‘Ž[XUÞÖ•ÔP^”LPRPPPQPPPPÔPPPQÑž˜Ì•žYÛ˜šP›VUÛÖ•ÔM’QÍÔØÌ•œÖšMZYÖ]XUÍ\Ð]R›‘Ö]V[•›SVœ‘ÞPPTžPQ“PPPPUTPPPÔPPPS™Û‘PP’PPP\ÙÑPPQPPPP›VUÛÖ•ÔYÙÎÙÒœÕYÙš˜‘ÕYÖ[•›V›UžUP]ÔÐPÐPPPVPPPPYÐPPQÝÓQYÑRPU]ÐPPS˜ÐPPPUPPPPYÔPQ‘PPPPUTPPSPPPQS˜–žV–ž˜UÎ]RQÌ[Ú–ÐXŒÔYØÌÕØÑÎ^YÕšÕÛ[Ô›[Ö•’›UÔ›ÚPŒÖVYØUÍÖUÍØUÍL–UÞÐž™ÑŒ”PPPPÛÐÐPPSPPPPPPPPSPPP\PYÐPQPPPPTPPPPÊÐPPP]”PPPSÙÓQYÐËÐPPP]ÐPPPSQPPPPËÐPPP]ÙÐPPQšÌÓŒØŒÒšÒR›ÖœÛUšÒR’QÔ›LÒXÒYÖ›[Ö–ÑÍ™Ö–M“ÛÑ^–L‘œÔ•ÍLÛ›Ø‘ÎZ˜LUV–Ö•ÓŒ•ÔYÖ•ÍZÒQÎ[RPPPPQÓS‘YÐTÐPPPTÕÍL–UÞÐœØŒ“šÐ›XUÞQÚUÔ›ÙÐPPPPPPRPÐQ’PQÔPPPP[ÕÑPP”PPPMTUPPP”PPPPRÑšPUÐPPSÕQPPZPPPPÚTPQNPPQ”PPRTPPPQÔ›Ì“žXVŒUÎ]RÐÚÙØVYÖ‘ÕØÛUš–V›‘ÙÙ›QTœÌÐœÖVTÜ]ÙÔ[‘Y”SÐRÞZÕÐSÜ•ZÝœÛÝ]›M‘Œ•QZ‘L•–šR“žÛœÍÛÛY[Ì”VÌÖ’TRÌ\˜ŠÑKÜYP›”‘ÍUÙLšÕ^”ÕTSUXÝÛÔXšŽÓÜžNSÌÖS[šÕØÕÙ“]‘ÕÑœÑ™ÌÛØ™ÜÑÌÓJÚž™ËÞSÞÌÑ–U›P\œÛ]Ô‹Ì”’MÝØÐZÛœŽ‘Í“]RÝ“•ËÚ\YUUÔØÒSŒ’N]˜R]ÒÎVYVQ]“˜[S”TØSŽM•Ý
ÔÔÜÌŽÛØÙTRÐšÑÙÌ‘T›Ó“ÝÔQÍÜžÎ\JÍVŽQÛËÕŒ\ŒÙÔÒÙŒÍÚÕÒ•]UÕUÔÛ”ÖV˜VžL–LšX›\ÙØÌ›–”ÐŒQÒ›QÍ]˜šLM––PPTYÐXPPPPYÒPÐYÒPÐYÒPÐYÒPTXÞY^PPSÐRPÐPPPPPPPÐQQÑŽÐPÝÑPÐQQÜŽÐPÝÑPQR[ŽÐPÝÑPQQÚÛÓYÐPÍÎ”ÕÎR˜›–š‘ÛÔVš˜QÛ–••XÌÕØÑÎ^YÕšÔVš˜QÛ–•Vœ‘Õ“ØŒÔ‘ØŒÕV‘[YQœØUÔ”VVž™Ž^VPPPQQPPPPPRYÑPPQXÐPPQÐPPPXYÒPPRPÐPPRPPPPX]ÒPPQÝÐÐPPYÐPX™ÒPPQÎÐPPÐYÐPXÔRPPRPÐPPžYÐPYRPPRPÐPPŒYÐP[ÐPPPPYÐPPPŒÐYÐPYPRPPRÐÐPPYÐPY]ÒPPRÐÐPPŽPYÐPY™ÒPPRÐPPÐPYÐPYÔRPPSLPPPRPPPPPPPPPœÐPPQPPPPÐPPPPTPPPQÐPPPQÝÐPPSÙÔQYÑPPPLPPPSQPPPQPPP]ÙÐPPQT›LŽZØUÍ[”•ÍZ˜Œ”œ›YVVš•ÕŒ–“XUÌ\’˜ŒžXÛN^PPPPPPPPPPPPPTPPPPÐÐYÐPUÛV‘˜Û’˜ÙÐPPPPPPPYÐPPPQPPPPYÝÒPPPPPPPPQPPPPPPPPRTPÐPPV˜UÌZŒ•™™›ÙÚV˜UÌZŒ•™˜QÕœŒš•Ñ‘œØ‘ÎZ”ŒÓØ‘ÑŒÑÓ››”›Ú›ÙÓÐ˜ÑÑš˜VSÚP\ÒR›–Z›ÙÓÐž–L‘œÖ–M’PÝÙØÖšÕžX›[˜š›ÙÐPPP\Ð‘TÐPNPPPËÑT’PPÝÐPPS[Ô‘YÐRPPPL‘TÐP[ÐPPQ‘T’PQÐPPQœQYÐPPPPPPPPPPTPPPPQPPPPLÐPPPPPPPPQPPPPPPPPS“PPPP“VV™ž˜VUÞŒZRPPPPPPPQPPPPZÒPPPPPPPPQPPPPPPPPRXÐÐPP‘V•Ó–‘ÛVŒžXÛN^V›N^X•ÑŒÍZÖ–œÙUÛVŒVLŽZØUÍ[”–žXŒÒPPPPPPPPPPPPPTPPPRYÐÐPPPPPPPPTPPPPQPPPPÒYÐPPPPPPPQPPPPPPPPZYÒPPPPPPPPQPPPPPPPPQÐPP‘UÓØÒœ•ÑžXUÕž™š›“›V–VžXVYÞÖÒš›YPPPYÞLPQÐPPPÌPPPRÐPPQTœ•ÕXÌ›˜šÕžXÛN^TÕÍ^™Ö›XUÓœ•ÍLÕŒÒPPPPPPÐPPPPRPPPPZ]ÒPPPPPPPPQPPPPPPPPR]ÐÐPPœØUÌ\ž™ØŒÒŒ•ÔPZ”RPPP]ÐPPPQPPPPZ™ÒPPQšÛQ–›ÚÕžXÛN^TL‘ÖUÓœUžV›^™ÐPPPPPPPTPPPPQPPPPZÒPPQQœØ‘ÎZ”–žX‘ÑXŒÕŒLÓØ‘ÑŒÑÓ››”›Ú›ÙÐPPP\šTÐPNPPPËÑT’PPÝÐPPS[Ô‘YÐRPPPL‘TÐP[ÐPPQ‘T’PQÐPPQœQYÐPPPPT–LÔ“ÖUÌ[QÑŒQUÕXÌ›˜›XL]™\›–š‘ÛÒR›•ÜÙÙÎÖTÐV•ÙÛ–”Ð˜ÚP™UžV›^™›VžPØŒÓœÛ˜™ÐS‘’PSYÐPPP”PPPP]S^PUÙÐPPQPPPZÐPPPT•Ì]Ù˜›–š‘ÛÔ‘Û˜V”XŒÓ”UžV›^™[ŒL––›X‘ÎLÕÛUžXÐPPPPPPPPPPTPPPPÔPYÐPU•Í^™ØŒÒŒ•Ô‘˜Û’˜ÛVŒÖ•ÙUÖ–•Ò”UQÍ]‘ÛV››–UTšØÌÑ[˜ŒØÚÎ]Ö•ÍQ™R‘ÖVšV›UœÖ‘QŒ˜UÖ”˜Œ›VLÙÐPPPPPPPPPPPPPTPPPPÔYÐPUQÑžXÌ•’˜›”‘˜Û’˜ÚÑM“VU”ÖŒ’^[YVU“SZÞ[›–Z’”ÖŒ’šZÝÌÑL[YS‘’›–[QL[YS–ÞVUÖŒ’M[YVUSU“VUL•[YSU”ÖŒ’šUÖŒÒM[YVUÖŒ’^“ZÖ”ÖŒ’š^’‘ÔLŒMX^š–“U“XUÌ\“ŒXÒ˜Û”‘XUÌ[›“œŒS˜VVš˜QVšUÞ‘QœØÛUš’ÐPPPPPPPQPPPPPPPPR’PÐPP”ÖŒ’‘UÓÕ[UžÛV•Ô’•Í[Û[•NS˜ŒÒ›‘ÑŒTPPPPPQPPPPPTPPPR“PÐPP‘UÓÕÛ˜•ÑŒLšR›LÔ›‘Ö™ÍZÐPPPMÐPPPPTPPPPQPPPPMÔPPPSÝÐPPPQPPPPPPPPSÍPPQPPPPP–TÐSÎPPQÐPPP]ÔPPPTPPPQÐPPP[RPPPÙÐPPPRPPPP[RPPR”PÐPP[ÐPPPPÐPPPR–PÐPPÕYÐPT–TÐR˜ÐÐPPÖPYÐP[ÐPPRšÐÐPPÚPPPPPPPPPYÐPPPQPPPPNÐPPPPPPPPRPPPPPPPPRMPPQPPPPYP–TÐSPPQPPP]ÔPPPSPPQÐPPPPPPPPPQPPPPPPPP[YÒPPPPPPPPPPPPPTPPPRœÐÐPPØPYÐP]–TÐQUPPPØÐYÐPTÑPPQUPPP’PTPP[”RPPP™ÐPPPQPPPP[™ÒPPRŒÐPPVPPPPPPPPRŽÐPPÙPYÐPN–TÐRÐPÐPPÚYÐP]ÔPPPRÐPÐPQÐPPPRÙÒPPP]ÐPPPQPPPPLYÐPPPÛÐÐPPSPPPPPPPPS˜ÐPPQÐPPPS˜ÔÐSPPQPPPP]ÔPPPSPPQÐPPP[ÙÒPPQPPPPQPPPPNTPPPRÒPÐPPLPPPPPPPTPPPQPPPPXP˜ÔÐTÐPPPÚYÐPJÔPPPTÐPPQÐPPPPPQPPPÔPPPPQPPPPNTPPPPPPPPZÐPPPPPPPTPPPQPPPP\˜ÔÐTÐPPPPTPPJÔPPPTÐPPQÐPPP\RPPPÙÐPPPQPPPPNTPPPRÔPÐPP[ÐPPPPPPPTPPPQPPPPM˜ÔÐTÐPPQPPPJÔPPPTÐPPQÐPPPPQPPPÐPPPPQPPPPNTPPPPTPPPYÐPPPPPPPTPPPQPPPPR™ÔÐTÐPPPQTPPJÔPPPTÐPPQÐPPPPÑPPPÔPPPPQPPPPNTPPPPXÐPPZÐPPPPPPPTPPPQPPPPUÐ™ÔÐTÐPPPRPTPPJÔPPPTÐPPQÐPPP\RPPQYÐPPPRPPPP\ÒPPRÕPÐPP’PPPPPÐPPPRØÐÐPPÛPYÐP[™ÔÐRÙÐÐPPÜYÐP\YÒPPRÜÐÐPPÜÐYÐP\”RPPPÐPPPPQPPPPNTPPPRÌÐPPYÐPPPPPPPTPPPQPPPPL™ÔÐTÐPPPÝPYÐPJÔPPPTÐPPQÐPPPRQPPRÎÐPPÝÐYÐP\ÔRPPPÐPPPSÐTPPQÑPPP–PPPÞPYÐP\ÝÒPPSPÐPPXPTPPQÝÑPPPNPPÌPYÐP]ÒPPSÐÐPPÍYÐP]TRPPPœÐPPTTPP]YÒPPSÐÐPPÎYÐP]”RPPSÐPPËÐYÐPQÑPPSPPÐPQYÐP]ÙÒPPSSPÐPP[TPPQ”QPPPNPPRTPP^RPPSUPÐPQÐYÐPRÔQPPPMPPTTPP^ÒPPSYÐÐPQYÐP^YÒPPS\ÐÐPQPYÐPQÑPPPPPPPPQPPPPPPPPSLÐPPš˜ŒL–SMÐPPSPPPPPPPPSÔPPPPž˜ŒÕžVL•PPSMÐPPSPPPPPPPPSÓPPPQÐYÐPQPPPPTPPPQÐPPPMÐPPPPXQYÑYÐPMYÐPPSQPPPQPYÐP]ÙÐPPR›ÛPP™PPPQ]ÑPPP™ÐPPP›™[[ÒQÚUÔ›ÚP›XUÕœÖÐŒŒŽØ‘Î]VÐP[ZUTPQŽPPPÌPPPTPPPQÛVLŽ]ÑÞÕYÖ‘Õ›X‘ÑŒ”Ðž™›UÌZ˜ŒÒžYŒQÔ››^ÕYØÌÔžV•ÑLŽ\ØŒÒ‘Œž˜ÚÞUÎLYS˜‘Î^XÌÐšL•‘UÓÔ›N^X•ÑŒŒ•V–œL›VŒXÛUPPPPÙÑ^PVYÐPPQÔPPPPUPPPPPPPPPTPPPPQPPPPSÙÑPPQÐPQYÐPULR›–[XÌÐ›L›XUÕšÕ[YU’›–ZÒÙ]ÓU’›–Z’LQÌR•Í[Û[”›[Ø•’›–Z’]ÓZ–YV–Œ•’Ó‘^LŒ]ÙÕ”ØÑ^“ZÛV’ž™SZ’PPP[ÕÑPP”PPPXTTPPPÔPPPPRÑšPUÐPPSMPPLÐPPPVVž––ŒUÎ]RQÖšUÞ‘ÙØÌ“š‘Õž“™ÝXV™–›[XV›ÐÚÙÒšVYØÌ“š‘Õž“šÝXV™–›[XV›ÐÚÙÒšVYØÌ“š‘Õž“›ÝXV™–›[XV›ÐÚÐPP\ÒPPVPPPNPPPPZÐPPPSžPQÐPPTÐPPPUPPPPÝØÔPP˜ÐPPQPPPPQÐPPP\ÒPPVPPPP™ÑPPP–PPPPSžPQÐPPP“PPPUÐPPPPÝØÔPP˜ÐPPPYÐTPPQ™ÐPPP\ÒPPVPPPQÔQPPPÕPPPPSžPQÐPPP›ÐPPZÐPPPPÝØÔPP˜ÐPPPSPTPPR”PPPP\ÒPPVPPPQQPPPÔPPPPSžPQÐPPTPPP[PPPPÝØÔPP˜ÐPPQÐPPPRPPPP\ÒPPVPPPMÐPPPÑPPPPSžPQÐPPSšÐPPPZPPPPÝØÔPP˜ÐPPP\TPPQ™ÐPPQ“’RQÔ›ŒÒ›–YØ–ž™ÐšV”ÐšV–ŒÖ•ÕRQYÖUÍZÒQPPSTXÑYÐZPPPPPÝØÔPP˜ÐPPP[TPPQ™ÐPPP\ÒPPVPPPSÑPPP˜ÐPPPSžPQÐPPSÐPPP[ÐPPPPÝØÔPP˜ÐPPPËÐPPPSÐPPP\ÒPPVPPPSÑPPP‘PPPPSžPQÐPPQÐPPTPPPPÝØÔPP˜ÐPPPKÐTPPQTPPPP\ÒPPVPPPYÑPPPZÐPPPšÌÓ›Û”œŒÖ›Qœ‘ÕšÓÚPŒŒÔš‘ŽZ˜ŒÖ]YRÛÒÔÍ\ÌN[XUÍ\Õ[ÒÔÐ[RšPŒŒÔš‘ŽZ˜ŒÖ]YVÛÒÔÍ\ÌN[XUÍ\Õ[ÒÔÐ[R™ÛÙÒPÐYÙÎLUÞ–LŽL“œ’ÐÚÝXV™–›[XV›ÐÛ“šPQÐPPQÑPPPRPPPVVž––ŒUÎ]RQÖšUÞ‘ÙÙÎLUÞ–LŽL“šRÐÚÝXV™–›[XV›ÐÚÙÒšVYÙÎLUÞ–LŽL“š’ÐÚÝXV™–›[XV›ÐÚÙÒšVRÒPÐYÒR™ÑœÖ“™MMYZYÜ[––œ›[”ÙÜ”VTPP˜ÐPPPšPTPPPÔPPPSLÑPPVPPPV™ÑPPPZÐPPQšPQÐPPR•PPPUPPP^”VTPP˜ÐPPPÕÐTPPQÐPPSLÑPPVPPP[ÙÑPPP–PPPQšPQÐPPRÎPPUÐPPP^”VTPP˜ÐPPPÎTPPQ™ÐPPSLÑPPVPPP]QPPPÕPPPQšPQÐPPSPPPZÐPPP^”VTPP˜ÐPPPÛÐTPPR”PPPSLÑPPVPPP\TQPPPÔPPPQšPQÐPPRœÐPP[PPP^”VTPP˜ÐPPPØÐTPPRPPPSLÑPPVPPPTÔQPPPÕPPPQšPQÐPPQ[ÐPPZPPP^”VTPP˜ÐPPPPTPPRTPPPSLÑPPVPPP^ÑPPP–PPPQšPQÐPPSSPPPUÐPPP^”VTPP˜ÐPPQ
ÐPPPPÔPPPSLÑPPVPPP^]ÑPPP˜ÐPPQšPQÐPPP’PPPUPPP^”VTPP˜ÐPPPUÐTPPQÔPPPSLÑPPVPPPLPQPPP‘PPPQšPQÐPPS™ÐPPTPPP^”VTPP˜ÐPPQÐTPPQTPPPSLÑPPVPPPQÐRPPPZÐPPP’–‘ÕYÛURŒžMU–‘ÔLÙLÓQR’LŒ]ÙÕ^žLŒ]ÙÕ^S‘ÕS›”LŽPÙ]ÓZ“ØŒQŒ^™ÑYRŒZ^SQS˜›“ŒUÍLLŒ]ÙÕ^SQÌTLšXŒŒZÛ˜VT‘ÕžXV›‘M]˜šÓ˜›“ŒUÍLLšXŒŒZÛ˜VT‘ÕžXV›‘S˜›“ŒUÍL[”^SU]ÔÖŒR‘[Œ•[U–”L™ŒR•QžXÛNLÕ[QVŒ•‘ÙÞÕ[QVŒ–šPQÐPPRVQPPYÐPPP^”VTPP˜ÐPPPÒ]ÐPQPPPSLÑPPVPPPZPSPPPLPPQšPQÐPPRZÑPPSPPP^”VTPP˜ÐPPPÔ]ÐPQPPPSLÑPPVPPP]ÝÓPPPÓPPPQšPQÐPPSSQPPSPPP^”VTPP˜ÐPPQ]ÐPRÙÐPPSLÑPPVPPP^YÓPPPLPPQšPQÐPPR–QPPSPPP^”VTPP˜ÐPPPÖ]ÐPQPPPSLÑPPVPPP[PSPPPLPPQšPQÐPPSQPP”PPPP^”VTPP˜ÐPPPÞ]ÐPRPPPSLÑPPVPPP]ÓPPQ“PPPQšPQÐPPSÑPPZÐPPP^”VTPP˜ÐPPPÎP]ÐPU]ÐPPSLÑPPVPPP]”SPPPÔPPPQšPQÐPPRÙÑPPSPPP^”VTPP˜ÐPPPÜ]ÐPQPPPSLÑPPVPPP\YÓPPPLPPQšPQÐPPRÜÑPPSPPP^”VTPP˜ÐPPPÙ]ÐPQPPPSLÑPPVPPP[ÐSPPPLPPQšPQÐPPRÑQPPSPPPPÝØÔPP˜ÐPPPUÐYÐPTÐPPPP\ÒPPVPPPRRPPQPPPPSžPQÐPPRPÐPP^PPPPÝØÔPP˜ÐPPPŒYÐPSTPPPP\ÒPPVPPPY™ÒPPPÓPPPPSžPQÐPPRPPÐPPYPPPPPÝØÔPP˜ÐPPPÐÐYÐPRÙÐPPP\ÒPPVPPPR]ÒPPQRPPPPSžPQÐPPQPÐPP]PPPPPÝØÔPP˜ÐPPP”PYÐPRPPPP\ÒPPVPPPVRPPPÍPPPSžPQÐPPQŒÐPPYPPPPÝØÔPP˜ÐPPPœPYÐPSÐPPP\ÒPPVPPPXYÒPPPŒPPPSžPQÐPPQÐÐPP’PPPPÝØÔPP˜ÐPPPQYÐPRÐPPP\ÒPPVPPPPÒPPQÐPPPSžPQÐPPPYÐÐPPJÐPPPPÝØÔPP˜ÐPPPQÐYÐPSÐPPP\ÒPPVPPPPRPPQPPPSžPQÐPPQPÐPP’PPP^”VTPP˜ÐPPPTP]ÐPTÐPPPSLÑPPVPPPQ™ÓPPQPPPQšPQÐPPQÑQPP^PPP^”VTPP˜ÐPPPš]ÐPSTPPPSLÑPPVPPPX”SPPPÓPPPQšPQÐPPQÎPPYPPPP^”VTPP˜ÐPPPž]ÐPRÙÐPPSLÑPPVPPPRSPPQRPPPQšPQÐPPQYÑPPVPPP^”VTPP˜ÐPPP’P]ÐPSÐPPSLÑPPVPPPUTSPPPšÐPPQšPQÐPPQ‘QPPLÐPPP^”VTPP˜ÐPPP˜P]ÐPQÔPPPSLÑPPVPPPUÙÓPPQÐPPQšPQÐPPQQPP’PPPVL•YÕžRQÑžXÛQRR˜žPž˜•ÑœØ‘ÙÒQÙÐRYÚÑYÐVPPPP[ÐÔTÐPSPPPQšPQÐPPTPÐPPRPPPXŒÐšL›TÐšÛ’šTÐŒŒŽØÌŒZ‘ÝÍ’PPPPSTZÑYÐVPPP[ÐÔTÐPSPPPQšPQÐPPTPÐPPRPPPXÛYRQÑžXÛQRR˜žPž˜•ÑœØ‘ÙÐPPPPPÕTÐP•PPPPÙÒ’PP]ÐPPSLÑPPVPPPNYÒPPPZÐPPPž–L‘œÖ”ÐšÛ’šTÐŒŒŽØÌŒZ‘ÝÍ’PPM”’PQÐPPRÐZÑYÐQPPP^”VTPP˜ÐPPQÐYÐPPÔPPPRŒVVYÖVžVVÙÙÎ]’RUÞÓÚPPPR[YÐUÐPPP[ÐÔTÐPSPPPQšPQÐPPTÐÐPPRPPPV[Qž–”Ð\’QÓ™ÍLQÎLYÐ–šPšXŒÕV’M’PÐ\’PÐJÒPPP\PÕTÐPÐPPQR”’PP]ÐPPSXÛYÐQPPP^”VTPP˜ÐPPQPYÐPPÔPPPSLÑPPVPPPKÝÒPPPŽPPQšPQÐPPPRQPPJÐPPP^”VTPP˜ÐPPPP]ÐPTPPPSLÑPPVPPPPPSPPQÐPPQšPQÐPPTÐPPNPPPP^”VTPP˜ÐPPP]]ÐPTÐPPQÛYÕžX›QœÒQÕžXÛN^SÚP››”›ÛUšÒRXÛUšLš[^QÓ–‘ÕM’QÛYQœØUÔYÕZ–”Ðž™ÑŒ•”[QYÐNPPPVPZÔPQœÐPPPLPPPPQYÐPPQRŒ‘ÝÕ^›UšÚÞ–ž‘]ÓQ^–ŒSžÛ”’–•ÓL“UÌ“›V”Ù^“š‘Ù]ÓZ™“UšXVÙ]ÓZ™“UšXV•–Œ•]ÓÑ•–Œ•^SÑRŒZ‘]ÓQZÖÐPPP[ÕÑPP”PPPPÙÒPPQÐPPPPPPPPPÐPPPPTPPPQÐYÐP\TPQPPP•ÐTPPSÐPPRÖ]ÑPP™PPPPT”QPPQPPPPÛSPPVÐPPS’QPPPSÐPPPVVž––ŒUÎ]RQÖšUÞ‘ÙØ›UŒÖ“šÐÐJÔÐœÖ•Í›SPPVÐPPRŒPPPSPPP\PÔPQÓPPPQPPPPPÔPPPRÙØÑPPšPPPKÝÐPPP’PPPP–U]Í–LŽ]QšØŒ’›šÑ’šPØÛN[XUÞRXÑÕYØVŒLRšPØÛN[XUÞRXÑÕYÓÑÒœ”PÓKÒPP\ÑÐTPPPSQRŽÐPÝÕPPPP\Ðš“‘PP\ÑÐTPPPS“PÐQQØÌYÐPÝÕPPPP]]Ðœ“‘PP\ÑÐTPPPSPPQQÎYÐPÝÖPPPPLPRPTXÞ”^PPS™ÑPPPQYÐŒÓ‘PP]\ÑPPPQÐYÐP\Ô]ÔPQMPPPÑÐPQTPPPTÚ‘PPYPPPUÑPPPZÐPPQÒ^PRPPPQPPPRPPPJÞSTPPŒPPP“ÐTPPSÐPPTÚ‘PPYPPPXÑPPPZÐPPQÒ^PRPPPRPPPRPPPJÞSTPPŒPPPžTPPPÔPPPTÚ‘PPYPPPXÙÑPPPZÐPPQÒ^PRPPPQÍPP]PPPJÞSTPPŒPPPÓPTPPPÔPPPTÚ‘PPYPPPZ”QPPPZÐPPQÒ^PRPPPRMPPRPPPJÞSTPPŒPPPÔTPPPÔPPPTÚ‘PPYPPPZ]ÑPPPÎPPQÒ^PRPPPRPPSPPPJÞSTPPŒPPPÌPPPPÐPPTÚ‘PPYPPP]ÐPPPŽPPQÒ^PRPPPRšÐPPPUPPPPJÞSTPPŒPPPœÐPPPQPPPTÚ‘PPYPPPLQPPP•PPPQÒ^PRPPPQPPPPYPPPJÞSTPPŒPPPLPPPPRPPPQÖ™˜ÛUž™Ž^ÚÔÐPXÐPPPØ’˜›–š‘ÛÒQ“UÔÐ›Ö•ÑšÖ–PPPQÔ’PQYÐPPTQPPUPPPP]™ÑPPP•PPPPšXUÍZÛ›˜‘ÛÞ•V‘Ûš‘]SQ•XÌÕØÑÎ^YÕšÒQ“UÔÐŒ––ž˜UÎ]SÚPX’ÚPQÔPPPQ•XÌÕØÑÎ^YÕšÒQ“UÔÐ›XŒÒVM’QÜQYÐVPPPPV•Þ•ÕYQPPPQPPPSLPPYPPPPXÒ˜ÑÕžYUšÙØ‘Û™ÐØÛN]Ö–ŒUÕž’QÑžV”ÐXŒÔYØÌÕØÑÎ^YÕšÐPPPYÛÔÐPÕPPPP”XÛN]Ö–ŒTÐ™ž˜UÔ›QÎ[RQÕœÖ•Ì[›”P\ÛÔÐPœÐPPP’˜›–š‘ÛÒRžXŒÐ›Û”RQÞ›UM’PQRÚPQÐPPQÕV‘Ž[Ö•ÑšÖ–PPTQPPUPPPPMYÑPPP’PPPP“˜Vž˜UÍ[’Q“UÔÐ›XŒÒVYØ‘ÛV”PSRÞPQÐPPR›Û”›QL\ÌÓœ›XÙÙUžYÕQÕœÖ•Ì[›”^RÞPQ™ÐPPQÓ›ÙÍ\™R˜ÛUšÖŒÒ›•ÍZX’›”ÜÔÐPQPPPP•ÒÞPPTPPPQ˜Ü‘YÐPPPPUÐÜÔÐPSPPPP˜’ÞPP”PPPQÐ\‘YÐQPPPPU•Í^™ØŒÒŒ•ÔYÕQ^’QÚUÔ›ÚPœØUÍ[ÚPPPPPÕRÞPRPPPQL\ÌÓœ›XÙÙPÐØÛN]Ö–ŒTPP]ÜÔÐP’PPPP“˜Vž˜UÍ[’RÙØÒ˜ÑÕžYÐPS™Ü‘YÐTÐPPPUÛ˜Ì›VžP’RžXŒÐ›Û”PPQÞPQYÐPPRš–UÞ“˜Vž˜UÍ[’Rš–UÞYØÒ˜ÑÕžYÐQž]ÔÐP™ÐPPPž–L‘œÖ•ŽÛ˜Ì›VžPž–L‘œÖ•ŽRžXŒÐ›Û”PQÑYÐVPPPPXÌ“š‘Õ™“ZÌ\ÌÓœ›XÙØÌ“š‘Õ™“ZPØÛN]Ö–ŒTP›“’PQÐPPPR™ŽÛ˜Ì›VžPžXŒÔ™“PÐØÛN]Ö–ŒTPÓ“’PQ™ÐPPR™ŽUÛ˜Ì›VžPžXŒÔ™“TÐØÛN]Ö–ŒTPÞ’PQ™ÐPPR™Ž•Û˜Ì›VžPžXŒÔ™“ZPØÛN]Ö–ŒTQ“’PQ™ÐPPR™ŽÕÛ˜Ì›VžPžXŒÔ™“^PØÛN]Ö–ŒTQS’PQ™ÐPPQÎ]ÖUÓœ˜Vž˜UÍ[’QÎ]ÖUÓœÙØÒ˜ÑÕžYÐRLÐP™ÐPPP›V”š–“˜Vž˜UÍ[’QÖ™–‘Ó™“PÐØÛN]Ö–ŒTPPPQV]YÐVPPPV›ZÖLNÛ˜Ì›VžP›V”š–‘YØÒ˜ÑÕžYÐPPPS’PQÐPPQÖ™–‘Ó™“ZÌ\ÌÓœ›XÙÖ›ZÖLNRRžXŒÐ›Û”PPPP[LÐP˜ÐPPP’˜›–š‘ÛÒQÍLX•Ò›ÚP–šP›VÒ›ÌÔYØÒ˜ÑÕžYÛÞ›ÙÐPPP]PÌÐPÕPPPQPPPQPPPSSQPP[ÐPPPKÔPTPP”PPPPÍ]ÐPRÐPPPTQPPUPPPP^SPPPÙÐPPQPPPQPPPR\ÑPPP[PPPPKÔPTPP”PPPPÓPPPRÐPPTQPPUPPPPZ™ÔPPPÛÐPPQPPPQPPPR’QPPP\PPPPKÔPTPP”PPPPÕÐPPRÙÐPPTQPPUPPPP[YÔPPPÛÐPPQPPPQPPPRTQPPP\PPPPKÔPTPP”PPPPÒPPPRÙÐPPTQPPUPPPPXTPPPÖPPPQPPPQPPPQÌPPP[PPPKÔPTPP”PPPPPPRÙÐPPTQPPUPPPPXÝÔPPPÛÐPPQPPPQPPPRÑPPP\PPPPKÔPTPP”PPPPÐPPRÙÐPPTQPPUPPPPV”TPPPÚÐPPQPPPQPPPQÚÑPPP\PPPKÔPTPP”PPPPÌPPR™ÐPPTQPPUPPPP\ÝÔPPPØÐPPQPPPQPPPSQPPP\PPPPKÔPTPP”PPPPÜÐPPRÙÐPPTQPPUPPPP[ÝÔPPPÛÐPPQPPPQPPPSQPPP\PPPPKÔPTPP”PPPPP]ÐPQÔPPPTQPPUPPPPSÓPPPÐPPQPPPQPPPPÎPPXÐPPPKÔPTPP”PPPP]Ð]ÐPRPPPTQPPUPPPPSTSPPPœÐPPQPPPQPPPQQPPXPPPKÔPTPP”PPPP^]ÐPQÝÐPPTQPPUPPPPSSPPPšÐPPQPPPQPPPQQPPVPPPKÔPTPP”PPPPL]ÐPQÔPPPTQPPUPPPPSÓPPPŒPPQPPPQPPPQÑPPXPPPPKÔPTPP”PPPPMP]ÐPQÙÐPPTQPPUPPPPSÙÓPPP›ÐPPQPPPQPPPQÑPPXPPPPUÛ˜Ì›VžP”UšÙÖLšX›\ÙÖ›N^RRØ‘ÑŒQÙÝÑYÐXÐPPPUÛ˜Ì›VžPš˜RX^P›‘Õ•ÍLQÖ˜ÚP•›ÛØ‘ÑŒQ“UÖ]ÝÑYÐ[ÐPPPX•ÛVÚ˜Vž˜UÍ[’QÌ\›MRžXŒÐ›Û”PSQ]ÑYÐUÐPPPX•ÛVÛ˜Vž˜UÍ[’QÌ\›MRRžXŒÐ›Û”PSÕ]ÑYÐUÐPPPX•ÛVÜ˜Vž˜UÍ[’QÌ\›M’RžXŒÐ›Û”PPZÞYÐUÐPPPX•ÑÚ˜Vž˜UÍ[’QÌZQŽMRžXŒÐ›Û”PPÌYÐUÐPPPX•ÑÛ˜Vž˜UÍ[’QÌZQŽMRRžXŒÐ›Û”PQ‘^YÐUÐPPPX•ÑÜ˜Vž˜UÍ[’QÌZQŽM’RžXŒÐ›Û”PR^YÐUÐPPPX•ÛVÓš–UÞÚ˜Vž˜UÍ[’QÌ\›^–L‘œÖ•ŽMRžXŒÐ›Û”PRŽYÐXÐPPPX•ÛVÓš–UÞÛ˜Vž˜UÍ[’QÌ\›^–L‘œÖ•ŽMRRžXŒÐ›Û”PSNYÐXÐPPPX•ÛVÓš–UÞÜ˜Vž˜UÍ[’QÌ\›^–L‘œÖ•ŽM’RžXŒÐ›Û”PTYÐXÐPPPX•ÑÓš–UÞÚ˜Vž˜UÍ[’QÌZQŽ^–L‘œÖ•ŽMRžXŒÐ›Û”PPÎQYÐXÐPPPX•ÑÓš–UÞÛ˜Vž˜UÍ[’QÌZQŽ^–L‘œÖ•ŽMRRžXŒÐ›Û”PQŽQYÐXÐPPPX•ÑÓš–UÞÜ˜Vž˜UÍ[’QÌZQŽ^–L‘œÖ•ŽM’RžXŒÐ›Û”PRNQYÐXÐPPPX•ÛVÒUÍY–ŒŒ\›ZX•ÑÒV–ŒŒZQŽZXÑÑš˜L•šÖÐ˜Ì›UÎ]UÛ˜Ì›VžPÖUÓœ–•Ô™˜ÑÎ^˜VœŒØÒ˜ÑÕžYÐPPQZPRPPPPRšL‘Ž^XŒÔšÛ˜šÌ\ÌÓœ›XÙØÑÑš˜L•šÖÒ™ÑŒUÎ]RRžXŒÐ›Û”PPœÞ‘YÐYÐPPPXÑÑš˜L•šÖÓš–UÞÛ˜Ì›VžPÖUÓœ–•Ô™˜Ì“š‘ÕYØÒ˜ÑÕžYÐPPP”S^PRPPPRšL‘ŽZ˜Œž˜ÚÌ\ÌÓœ›XÙØÑÑš˜L•šÖ“˜‘Î^RRžXŒÐ›Û”PPPPZTÐPŒPPQPPPQPPPRYÐÐPP]ÐPPPKÔPTPP”PPPPÓPYÐPRÐPPQ“’RQÕœÖ•Ì[›”YÖLŽLX›”YÒÐÚÙØ–ž™ÐVš˜PÐŒ––Œ–ÙÖLŽLX›”YÒÐPPPS]Þ‘YÐTÐPPPLÚ“TÐPœÐPPP˜U’PPTPPPQM]™Ð››NLVŒ™ÙÖLšX›\ÙØÛUš˜ŒÒšØÞ›ÙØQÑŒ–”Ð\ÒQÍ[•ÔYÖVYØ‘ÕšÌÔYÐP”LYÐYPPPS^”TÐPPPPQPPPQPPPQÐQPPNPPPPKÔPTPP”PPPP™Ð]ÐPRTPPPTQPPUPPPPUÙÓPPQPPQPPPQPPPQ›ÑPPZPPPKÔPTPP”PPPP•P]ÐPTPPPTQPPUPPPPUSPPPÑPPPQPPPQPPPQMPPYPPPKÔPTPP”PPPPÑÐTPPQÔPPPQÓ›ÖVŒVLšÛ“›ØŒÒŒ›ØŒÒŒUÍL›^–VšØŒÕšX‘Õ•˜›“ŒXÒ˜Û”›Ð”UšÙØÒ˜ÑÕžYÙÙÖ•ÙÐPPPNZ”TÐPŽPPP“˜Vž˜UÍ[’R›ÐØÛN]Ö–ŒTÐLQYÐUPPPPUÛ˜Ì›VžP›˜ÛU›šPØÛN]Ö–ŒTPPTTÐP–PPPP“˜Vž˜UÍ[’QÒœÙÕYØÒ˜ÑÕžYÐPPP˜Ó”’PQ”PPPQÑœØÑÚPPPUÝÔPP”PPPQP]ÐPQ™ÐPPQLÑPPUPPPPMYÓPPP”PPPP““PQPPPSÖQPP]ÐPPPUÝÔPP”PPPQÐ]ÐPQ™ÐPPQLÑPPUPPPP^™ÓPPP”PPPP““PQPPPSMPP]ÐPPPUÝÔPP”PPPQPPQ™ÐPPQLÑPPUPPPPMÝÔPPPÌPPP““PQPPPSÎPPPMPPPUÝÔPP”PPPQPPQPPPQLÑPPUPPPPQPUPPP–PPPP““PQPPPP”QPP]PPPUÝÔPP”PPPPUP”PPSÙÐPPQLÑPPUPPPPQUPPQ\ÐPPP““PQPPPP”QPP˜ÐPPPUÝÔPP”PPPPUP”PPQPPPQLÑPPUPPPP\TTPPP–PPPP““PQPPPRÌPPP[PPPUÝÔPP”PPPPÝPPQPPPQLÑPPUPPPP]ÔTPPP–PPPP““PQPPPSUQPPP]PPPUÝÔPP”PPPQPPSÙÐPPQLÑPPUPPPP^TPPP”PPPP““PQPPPRQPPPUÐPPPUÝÔPP”PPPPŒPPPSÐPPQLÑPPUPPPPYÔPPP”PPPP““PQPPPRMPPPUÐPPPUÝÔPP”PPPPÕPPSÐPPQLÑPPUPPPP[TPPP”PPPP““PQPPPQÑQPPLPPPTÕÍL–UÞÐ”ÔUTYØ•Ñ›˜UÓM’QPPPV‘ÔÐP•PPPPPÐQQÓÍÎÐPÝÑRPQQÖMÎÐPÎLPPPM•LÑPPUPPPPN]ÔPPP–PPPP““PQPPPTÑPPP]PPPUÝÔPP”PPPQÐPPSÙÐPPQLÑPPUPPPPJÝÔPPP”PPPP““PQPPPP–QPPPUÐPPPUÝÔPP”PPPPXPPQPPPQLÑPPUPPPPQÝÔPPQPPP““PQPPPTÑPPUÐPPPUÝÔPP”PPPPPPPQPPPQLÑPPUPPPPPTTPPQPPP““PQPPPS–QPPPUÐPPPUÝÔPP”PPPQPPSÔPPPQLÑPPUPPPPL”TPPQVPPPP““PQPPPSšÑPPP–PPPUÝÔPP”PPPP[Ð”PPQ™ÐPPQLÑPPUPPPPSUPPPÌPPP““PQPPPPÝÑPPMPPPUÝÔPP”PPPP\Ð”PPTÝÐPPQLÑPPUPPPPSUPPQÐPPP““PQPPPPÝÑPPUPPPPUÝÔPP”PPPPNPPQ™ÐPPQLÑPPUPPPPTPTPPP›ÐPPP““PQPPPQPQPPPUPPPPUÝÔPP”PPPP•PPQ™ÐPPQLÑPPUPPPPUÔTPPPœÐPPP““PQPPPQšÑPPPUPPPP\PTPP”PPPPÒYÐPSÐPPRÔPQPPUPPPPZÐRPPPÐPPP•Q›ÙÙ”YØÌÔžV•ÑQÎ[V›“›Ð™UžV›^™ÐPPQÍQYÐYPPPULP˜RRLRŒÛUš”ÐŒŒŽØ‘ÑžVŒ•PZÔÐP˜ÐPPPÚÐPPQPPPR]ÐÐPP^PPPP\PTPP”PPPPÓYÐPSÐPPQ“”UÚP•ÐÐšÖ•ÙV•ÕYÒQÛ’QÍ]™Ðž™ØŒÒŒ•ÔYÖ[šÙÕLÐšÛ\ÙÒÑÚ›TœÖ–YÓPÌ’ÔPP^ÔÐPMPPQÓÔ’PRÐPPPRÔPQPPUPPPPVTRPPP˜ÐPPPÚÐPPQPPPQÒPÐPP\PPPULP˜RRLQ””^P››TYØŒÖ›ÛVœØŒØÐSÔÐP˜ÐPPPYÐPPPTÕÍL–UÞÐ•Q›ÙÙ”YÙÎZ”[›•N[V›“›ÙÐPP”SÚPRÐPPRÐZÑYÐQPPPU•Í^™ØŒÒŒ•ÔYÕÙPÐŒ––ž˜UÎ]SÚPPPRPM‘YÐXPPPP\PTPP”PPPPÐYÐPRTPPPRÔPQPPUPPPPTÒPPPÒPPPPÚÐPPQPPPQYÐÐPP[PPP\PTPP”PPPP’YÐPQPPPRÔPQPPUPPPPTÙÒPPP›ÐPPPÚÐPPQPPPQ\ÐÐPPTPPPPTÕÍL–UÞÐ•Q›ÙØ•Ñ›˜UÓM’QPPPP‘ÔÐP•PPPPÞÐPQ”PPPQPPPXÐPPP\ÝÙÔPP•PPPP”PTPPS”PPPSRQPPUPPPUTQPPPÐPPPÞÐPQ”PPPQ‘PPPMPPPP\ÝÙÔPP•PPPP”ÐTPPRPPPSRQPPUPPPUYÑPPQÐPPPÞÐPQ”PPPQ›ÐPPRPPP\ÝÙÔPP•PPPP˜TPPPÔPPPSRQPPUPPPVQPPPZÐPPPÞÐPQ”PPPRZÐPPZPPP\ÝÙÔPP•PPPPÒÐTPPRTPPPSRQPPUPPPZ]ÑPPPÑPPPPÞÐPQ”PPPRLPPYPPP\ÝÙÔPP•PPPPÕTPPPÔPPPSRQPPUPPP[QPPPZÐPPPÞÐPQ”PPPR•PPPRPPP\ÝÙÔPP•PPPPÕÐTPPPÔPPPPQPPPPPPPPPPTPPPPPPPPP“˜Vž˜UÍ[’QÖœ‘ÕYÒQÛRQ“”ŒSYÙ[[ÐPPPT‘ÔÐPLPPP””’PQPPPSRQPPUPPP]TQPPPÒPPPPÞÐPQ”PPPSÐPPRPPP\ÝÙÔPP•PPPPÍTPPR™ÐPPSRQPPUPPP]YÑPPPZÐPPPÞÐPQ”PPPSÐPP[PPPP\ÝÙÔPP•PPPPÍÐTPPPÔPPPSRQPPUPPP]QPPPÕPPPPÞÐPQ”PPPRÒPPP\PPPP\ÝÙÔPP•PPPPÚPTPPRTPPPSRQPPUPPP[ÙÑPPPZÐPPPÞÐPQ”PPPRÓPPP]PPPP\ÝÙÔPP•PPPPÚTPPR”PPPSRQPPUPPP[ÝÑPPPZÐPPPÞÐPQ”PPPRÔPPP]PPPP\ÝÙÔPP•PPPPÚÐTPPR”PPPSRQPPUPPP\QPPPZÐPPPÞÐPQ”PPPRÕPPP\PPP\ÝÙÔPP•PPPQPTPPRPPPPSRQPPUPPPKÔQPPQÐPPPÞÐPQ”PPPPNÐPP‘PPPP\ÝÙÔPP•PPPPTYÐPQ”PPPSRQPPUPPPPÙÒPPQTPPPPÞÐPQ”PPPP[ÐÐPPUPPP\ÝÙÔPP•PPPPQYÐPT]ÐPPSRQPPUPPPP”RPPP•PPPPÞÐPQ”PPPS’PPPYÐPPP\ÝÙÔPP•PPPQÐTPPSÝÐPPSRQPPUPPPMPQPPQTPPPPÞÐPQ”PPPSÔPPPLPPPP\ÝÙÔPP•PPPQÐTPPQ”PPPSRQPPUPPPLÝÑPPQTPPPPÞÐPQ”PPPSŽPPLPPPP\ÝÙÔPP•PPPQTPPQ”PPPSRQPPUPPPL™ÑPPQSPPPPÞÐPQ”PPPS›ÐPPLPPP\ÝÙÔPP•PPPQPTPPQ”PPPSRQPPUPPPYQPPPÔPPPPÞÐPQ”PPPRÐPPRPPP\ÝÙÔPP•PPPPŽPTPPRÐPPPSRQPPUPPPY”QPPPZÐPPPÞÐPQ”PPPRPP[ÐPPP\ÝÙÔPP•PPPPŠÐTPPPÔPPPSRQPPUPPPVÑPPPÙÐPPPÞÐPQ”PPPQØÐPPYPPP\ÝÙÔPP•PPPP›TPPPÔPPPSRQPPUPPPXPQPPPÝÐPPPÞÐPQ”PPPQÙÐPPZPPP\ÝÙÔPP•PPPP›ÐTPPPÔPPPSRQPPUPPPXTQPPPÝÐPPPÞÐPQ”PPPQÚÐPPZPPP\ÝÙÔPP•PPPPœTPPPÔPPPSLÑPPVPPPX™ÒPPP•PPPQšPQÐPPRPÐPPUÐPPP^”VTPP˜ÐPPPŒÐYÐPQ™ÐPPSLÑPPVPPPYRPPP–PPPP•ÑYØ–ž™ÐšV”ÐØÛNL˜UÔ›“ÐKÑYÐUPPPP^”VTPP˜ÐPPPÐYÐPQPPPQ“’SZPŒQÒ›RžXŒÖœ‘ÕšÑPTÐP”PPPQšPQÐPPRPÐPPSPPPULÞQÌLXÌÔYÖ[UYØÒ™[Ö•ÔMP’PQPPPSLÑPPVPPPXÔRPPPLPPPTPšPQÐPPRÐPPPPSÐPPPQPVTPP˜ÐPPPÔPPPPQPPPPQÑPPVPPP[ÐPPP“PPPPTPšPQÐPPR™ÐPPPVPPPXÌÐ˜ÌÐœÖVœ˜ÌÐœÖVÖLÓ–ŒÓ˜VžVUÔ’˜›–š‘ÛÒQÖœ‘ÕYÙÖ•ÙÐPPP]šÐTÐP“PPPPž˜Œ™˜VPPP•^‘PPVPPPPNYÐPPPÐPPPU“^PQÐPPPTPPPP\PPPPX•ŒÓZ^MŒ“XV–ÔSY•\“ÕÛXÍ‹ÝL^S^KÛš’PPPPPPPPPPRPPPPPPPPPPTPPPPQPPPPPPPPPRPPPMÐYÒPÐYÒPÐYÒPÐYÒPÐšÐMPPPU‘QTÐPQPPPPRÓÚPPPTPPPPPPPPPšT’PPYÐPPPRPTYÞTPSTTPTVZQTPSTÐPPSÙÙÓÐPPTPPPPPPPPPÓTT’PP]ÐPPPÐYÒPÐYÒQX›]XŒÙTÐPÐPPPPPPPPPRPTXÔÑTPSÔÙÐRQÍÍÊÎPR‘[ÑPPLPPPVÑPPQPPPP˜ÑÕžVVœŒØ›NLRŒXÒ˜Û”›Ð˜šPŒQÛ’RœÖV›XŒÒÑQTÐPÙÐPPPZÐPPPPYÐPPPTÑYÐšQÖ˜ÛLZœ›XÙÙšVYØUÌ]Ø‘Õ•ÍLVœŒØÛUŒV•ÔYÖUÍÖ–žXŒÒYÙššPŒQÕYÙÍZÖ–œÙUÛVžPž™›UÌÖ‘ÛÒQÍ]™PPQÑRTÐQ–PPPPRRÐPQÔPPPRYÐÐPPTPPPL]ÒPPP]ÐPPPQPPPPLRPPSšÐÐPQPYÐPUÓPPPPPPPPQPPPPPPPPSœÐÐPPš˜Œ”›PPPPPQPPPPPPPPLÐRPPQÝ›TVYÐPQPPPPTPPPQYÐPX•Õž˜Ì‘›–•]›T‘˜Û’˜ÙÐPPPPRPPPPPPPPSÐPPPPPPPPPPPPTPPPQYÐPTLÕž™Î]•ÍLVRQÍ]™Ð›XŒÕV’›ÛL\ÌÓœŒÖ‘ÕXUÕšÖLŽ]X›Uš™Û˜šPžV•ÖŒXÌ•šÖLŽ]X›Uš™Û˜šPžV–›Ú˜ÌÔYÙÍ^V•Ñš˜QÑšX‘ÕV–ŒØŒÒœ’RXÛUšLš[^LŽ]X›Uš™Û˜šPš[N^YÕšØ›NLQÓ˜›M[LÔ›‘ÑšÖ’›ÌÓYØUÍÙ›UÔšØÛUž˜ÞPXŒÔYÖVšUÞ[^›UŒŽ^X^PšØŒÙV[’˜L•RRœÑÕ››”œÙÖUÞV•ÑšÙTÐ›QÛ™˜ÑÕžVVœŒÙŽLX‘ÔYÖ[^–LXŒÔYÖTÐšØV›LÔ˜Û›ÞPšQÔœÛUš™Î^YUÔœÛUš™Î^YTÐXŒÔYÖ•Ì]ÙV•ÑšÓÎ]X’ÙÖ›[Ö–XÌÔ›”Ð˜ÚPž™Î^VUÙQÌ[‘ÛX•Öœ‘Õž™VŒ•ÌØ‘Î]˜ÐÐ˜ÚPœ›TœÛUš™Û˜šPœØUÌ\Ð[Ö”Í[“Pž™UÌ\ØUÍ\’QÞ˜ŒÐ\ÌÔš‘ÕYØ›UŒŽ^X^P›XUÞQÚ›TœÖ•ÛYQœØUÔYØUÍ]ÙYØÑÑžVUÌ[ÕžXUÍL–UÞÐšÖVšÛ•ÔYØŒÕŒÒœÕYÙ[UžXŒ]’RŒŒÒšŒ•YØÌÐšL•ž–•Õœ’QÎ]RRXÌ•›L‘šX‘ÕYÖ›[Ö–ŒXŒÔšQÕL•›‘ÕšÖ›[Ö”ÐŒŒŽØ‘ÑžVŒ•žV–™š–”ÐšYV–LÕŒUÒœÖ”Ð›XUÞQÒŒXÌÛÖ•ÑšØ‘ÎZ˜L“žXŒÓž“Ô›[–”ÐœØUÍ\’QÎ^RR››Q–˜žPUÍMRQÞ›]˜UÍL–UÞÐ›XUÞ›Q•ÑžVŒÕ•ÍLQÞÌÔYÙÎ]’QÞ˜›Y˜ÑÕžVVœŒØUÍL–žYŒ•ÔŒX›“ŒXÒ˜Û”›’V–Ö•ÓŒ•ÔYÖ•ÍZÒQÎ[RQÖœ‘Õ™YØŒ–YØ•ÕŒÒXUÍØÒ–ŒÒ›ÌÓ™ÚÚP›Û’˜Û•VL‘Œ•Ù˜Û[–•ÔYÖ–žXŒÒž™Ô™›VUÛÖ•ÔYØÒœ›”œ›XÙÙÎÐ•VTÐP“PPPPšT’PPYÐPPSÍ‘PPXPPPZ”TPPPZÐPPP˜ÑÕžVVœŒØÌÕš–L•ž˜Ì–ŒX‘Î]V”ÌLUÌ[QÛXVœUÞ[QŒUÎ]RQÌZTÐXŒÔYÖ[UYØÑÕžV›N^X•ÕšÒR›LÕžXÌ›–•ÞUVTÐQÐPPPš–UÍ]XŒÔYØÛUš™ž˜V›’ÙÖUÓžÛV”Ð›R^ÑYÐYÐPPPS]ÚÔPPÝÐPPPUPPPPÔPPPQÞ–LœÙÖLŽLX›”YØŒÖ›ÛVœØŒØÙØUÍØÛU››”žVUÍLQÌLYÕPP”ÞPR™ÐPPPÓPPP]PPPQUTPPÓPPPQPPPQPPPPMPPZPPPL]ÐPPQPPPP“VVUÎZ˜^Pœ›“ŒUÍZ–”Ð›ÖVYØÒ›[™œÙTÐšV•ÕRR˜V˜›UšÐPPXÔžPSÐPPPÌ‘PPZPPP[ÑPPPUPPPP›VUÛÖ•ÔYÙÎÖŒ•V–šÕYÙÍ\Ö›R›ØÛUšÐ’”‘ÙÖ[[ÌÐšL•YÖ–ÖVž™ÕšÐQÔ’YÐLÐPPPRÞZÔPPŒPPQPPPQPPPQÒÐPPVYÐPQPPPPTPPPQÐYÐPMRPPSÒPÐPPPPPPPPÐPPPPTPPPQYÐPMPRPPSÕPÐPQPYÐPM]ÒPPPPPPPQPPPPMRPPSÚÐÐPQPYÐPMÒPPQÓš›M]™ÐŒ”œ›šÙÙÚRš›[’QÚ˜ŒœÙÖ›’˜”ÐšRš›[˜L›VžPŒR›UÔRTÐ’PSPPPQ™ÙPPXÐPPPZÐPPPPZÐPPPPPPPPPPPPPTPPPQÐYÐPUŒŽLX‘ÔØ‘ÎZ˜^P[ØŒÓYÖ–žXŒÒYÐPPPPTPPPPPPPPPTÐ’PPÝÐPPQœQYÐPPPPMÚTPPœÐPPP‘PPPQPPPSÍ‘PPXPPPVSPPP”PPPP“ØŒÔ‘ØŒÕV‘›ÛL\ÌÓœŒQV•Í\•Ô‘Œ]V•ÓŒUÎ]U[U›Y›‘S˜›M[LÔœŒTÖ–›Z˜ÌÔ•˜›’›UÓ›ÖUÒœÖ•M[˜Û]˜›’›UÓ›ÖUÒœÖ•S˜›M[LÔœŒP–[N^YÕšÕNLLŽ]X›Uš™ÕšÔUÔšØÚÛU–›UÔšØÚÍ]™QŒ–UÛÖUÒœÖ•M[˜Û]XŒÙT[’˜L•UQÛÖ•QœØÛUš’™QÛ™“ØŒÔ”‘ÛV•ÓŒŒÒTÖ”‘ÛV•ÓŒŒÒT‘ÛV•ÓŒŒÒUNL•Ì]ÙÖ•ÑšÕ\ÙUVœ‘Õž™VŒ•ÌQØUÞÌÛ™ÕÎ]˜Ñ“ŒUÞUŒŽ^XLœ‘Õ’VUÍZØ‘Õ’˜›–š‘ÛÔÕÍ]Ù’˜›–š‘ÛÔ‘ÑŒU”œ•ÕšÕÕŒŒÒœÕ˜V–•LÔ˜ÛQ›–•VŒX‘ÞØŒÔ••Õœ–UÒœÖ•‘ŒXŒÔš––•ÕšÖ•Ô‘ØUÞ‘Î]•ÑžVŒ•”Ö–™š–•RŒXÌÛ™QÕš™š[^›[Ö•RŒXÌÛV•ÑšØ‘ÎZ˜LžXŒÓž––‘V–œL•ž•‘Î]•ÑYU^›]”ÕÍL–UÞ‘Vœ‘ÕVUÌ[V›™Ì[›”“XVŒ‘Î]•Î]VŒYÕžXÛ•ÙÕšÕ•Í^™ØŒÒŒ•Ô•˜›UÑÕš™ÕšÔ•Î[UÕŒ–“–•Ì]˜Û›˜›žXŒ™V–ž•Ô›Ö–•˜›SšÕ›˜ŒÒœ[UšÙÍ^™ØŒÒŒ•ÔYÖ[Qš˜LÔžVUÓ›‘Û–UÒœÖ•ÔYÖ[Qš˜LÔžVUÓ›RPPXÐPPPZYÑPPPŒPPQYÐPQPPPPPTPPPQPYÐPMÝÒPPRš›[˜L•šÒQÑŒPQPPPPPPPPPU‘QTÐPQPPPP•TT’PPTPPPPPPPPPRPPPPPPPPTPÐPPšÌÓ›Û”œŒÖ›Qœ‘ÕšÓÚPØÌ›–”ÐJÔÐž˜VPÜÙØ•ÛVŽL––›Ö•ÑšÐPQÓPRÙÐPPSQPPPRPPPVVž––ŒUÎ]RQÖšUÞ‘ÙØÒœ[UYÔØÌ›–”Ð\’QÌZQŽ]™UžXQÕšPPMÌPPÛÐPPPÌÐPPQPPPQ[ØQPP]PPPQ™ÑPPPÚÐPPPVYÐPQPPPPTPPPQYÐPX›•œØÐØŒ›YÕžRRšÌÓ›ÐŒžPžYŒÛUš™ž˜V›Rž–”Ð–šPššP–[\LÔYÖ‘ÕŒ•ÓŒ•ÔYÙšL™ÙÙŽLX‘ÔYØ‘ÕšÐŒžPŒX›“š›UYÖUÞVœ›XÙØUÍØÛ•ž™\•›QœÙÕ[ÒÔP”Õ’PPÐPPPQœQYÐPPPPPÞPQÚÐPPPŽPPPQTPPPP\Ù‘PPœPPPZTPPPP‘PPPP˜TÕL“Ð›XŒŽL–YØUÍZØUÓšÕž’QÌ]˜ÛUYÖ›[Ö–YØŒÙÚÞPšØVœ’R›ÖUÍØUÍÙÚRØŒžQÑžVLšU’˜›–š‘ÛÒQÓ››”žVUÝÙÖ‘ÛV•ÓŒŒÒRRœ[UYØŒÒYØŒ–›XÌ•Œ›Qœ‘ÕšÒR’QÖœ‘ÝÙÙš˜‘ÕYÖ[•›V›UžPTQYÐXPPPR”PPPPPPPPPPÐPPPQÑLÐQS”Ô^“^RQÓ›Ö•Óœ˜ÌÕQÖšUÞÐ˜šP•˜›[˜Œ”›QÕšQÖœ•ÞÕ•Í\LŽZÖ”Ð›RžVTÐ›XUÕœÖÐœÞPŒŒŽØÌŒZ‘Þ™R››T›ÐŒUÌ[ÌÔš–YÖ›[‘ÔYØVYÖ•Ì]ÙÐPPPÌQPYPPPQ[ÐPPPZÐPPPV›^ŒÓYÖUÍZÒQÞšPšØŒ™ÐVš˜PÐœšP›R››T›ÐŒUÌ[ÌÔš–YÖ›[‘Ô“Õ‘V•QÕšQÖœ•ÞÒQÚÞPššPŒX›“ŒXÒ˜Û”›ÐšžXUÒŒYÕYØÌ›–•MUT›YÖ–ÛQYÖ›[‘ÔYØQÑž’QÑRRXÌÕØÑÎ^YÕšÒQÑŒœ[•Œ”ÐŒUÙÕ‘V•QÕšQÖœ•ÞÒQÚÞPššPŒX›“ŒXÒ˜Û”›ÐœÖ•Í[™ÙÐPPÚÝPP–PPPPVPPQÐPPP‘™RžVTÐ›XUÕœÖÐš˜ŒL•ÍLQÕL•›’YÖ‘Õš˜‘ÑžV•ÔYØ‘ÕVŒÔ›ÐPÚÝPP–PPPP™ÖPPQÐPPP˜TÕL“Ð›RžVTÐ›XUÕœÖÐŒÛ•VL‘Œ•Ô˜TÕL“Ð›RžVTÌZÖVšQÖœ•ÞÒQÛ’R›Ö”ÐŒØÛN]VžPœÖ•Í[™ÙÐPPP\PUÔPPPQÐPPTÐPPPTUU•QÕšQÖœ•ÞÒRžYÍZ–V›‘[YQœØUÔYÔUU•QÕVLÒXÒœŒØÌÔžV•Í[™Ú˜›–š‘ÛÒQQ‘•^PŒ–•ÍZØŒÒYÙUžXÌ›˜šÛYQœØUÔYÔUU•R››T˜ÚÑ‘•^P›RžVTÐšÖVšQÖœ•ÞÒQÚÞPššPŒX›“ŒXÒ˜Û”›ÐœÖ•Í[™ÙÐPPÚÝPP–PPPZPVPPPŽPPP‘™RžVTÐ›XUÕœÖÐš˜ŒL•ÍLRžYÍZ–V›‘UšQÖœ•ÞÒQÚUÔ›ÚPŒÛ•VL‘Œ•Ô’˜›–š‘ÛÒQÓ›Ö•Óœ˜ÌÕQQÔ[ÓZÐPÎSQPTPPPQZÐÐPP’’ÔPUPPPPPÛÐÐPPTPPPXTÎ]’QÕžXÛN^SÚPPRÑTÐP\ÐPPPœ›–š‘ÛÒQœÐÐšÛS›ØV›ÚPPPPPNP’PQ”PPPRXÌÕØÑÎ^YÕšÒQœÐÐšÛS›ØV›ÚPPPPP˜ÕP’PQÔPPPRÖ•Óœ›[Ð›XUÞQÍ]™Ð›XŒÕVÐœšPšÛS›ØV›Ò™[Ö•ÔYØÑÑž˜ÌÙ˜ÛTYØVYØUÍZ˜ŒÒžV•ÓŒPPPPPPPPPTPPPPQPPPPLÐPPPPPPPPQPPPPPPPPQÐÐPP•™ÖM–žXŒÒŒ–UÞ‘ŽLXÑŽLŒ•žXÛN^Vž™ÐPPTPÐPPSPPPPPPPPTPÐPPPPPPPPPPPPTPPPQYÐPT›’˜••Œšš˜Û’˜ÛRYÕž––žXŒÒ“ØŒ[LŽ]”PÛšPXÐPPSSPPPPRPPP\ÖTPQÎPPPÎPPPRÙÐPPRÕ[QPPPPP]TPPPPÛÐPPPØTPVÐPPRPPP\PPP[]ÑTPQØÐPPPPTPPRPPPRœÐ‘PP›PPPYTQPPPÌPPPØTPVÐPPRPPPP]ÐPPP[]ÑTPQØÐPPP“TPPRÔPPPRœÐ‘PP›PPPUTQPPPÐPPPØTPVÐPPQ‘PPP]PPP[]ÑTPQØÐPPP–TPPRPPPRœÐ‘PP›PPPUÔQPPQPPPP”PÞPXÐPPQÐPPPXPPPUP\ÔPQÎPPPMÐPPPQÝÐPPTPÐPPUPPPPPPPPTPÐPP“ÓZPUÙÐPPPŽPPP\ÐPPPSZUTPQ[ÐPPPÎPTPPRPPPPPPPPQËËËËËËËËËÌZÑYÐŽUP]YYÌPQÐPPPPžPPPQ™ÐPPPPS‘PP™ÐPPPSÐPPPÓPPPPPQPVPPPPQSPPPUÐPPPPPLPQÐPPPP”TPPSÐPPPPPS‘PP™ÐPPPMQPPP–PPPPPQPVPPPPPÖPPPPTPPPSÔ“TPQÖPPPPYPPPQTPPPQÕPP›PPPPT™ÐPPP‘PPPP’˜›–š‘ÛÒQ••TšLÐÛÌÓ›Û”œŒÖ›Qœ‘ÕšÓÚPUÍÔØ•ÑQÌQPP’PPPTTPPPZÐPPPšÖ–ŒQÛ’QÎLYÐ–šPšXŒÕV’PPPP\Õ^PQ”PPPQÌ\ÐJÒQÞ™ÐPPQ^YÐRPPPPPPPPPTPPPPQPPPPUPPPPPPPPPQPPPPPPPPTÐÐPPPPPPPPPPPPTPPPQYÐ›RÙ’P]\ÑPPPP’YÐPU›UÌQ˜›T“Ö•ÕšÔ‘Û™UžXÚÍ]•LÔžV•Ñ–žXŒÒ‘VVš–žXŒÒ“–•ÌQ˜Û’˜ÚÒŒVšÕžXÛN^U›UžXÌ›˜šÕžXÛN^UNQØ’ž˜QšÛ”œUÞØ’ž˜Q“X›S‘Ø’ž˜QVŒX‘ÞØ’ž˜QVœ›[˜QRœØŒ“œ•ÑXŒÕŒ–žXŒÒ•XÛ›ØÛN]ÕÍL–žXŒÒPPPPPPPP‘ÓÌ™’“Þ\ÜœXNVŠÌSÒPÒÒÎUÙMÕÕÝ˜›™•”ÊÛÐ•–RS]\ÎSÝ›Ì–ŒÔÑÛŒÝÛN™ÖMPÚ[™ÐÜ[NT‘P\œšœÕ]ÓUšÝÌÐV™RÔ”››ÖQÝÝ•LÝ“Û^šRÌ–šÓÔšÑLŒ[XÐÌQÚÌ\›LÊÒš“]ÔŒU’ÍÑU”UYÒ^ÜÌÙ›œŒTMZYRÍÌPM–Í•L^žMÍÌÒÞXV•Ü˜^ÑÝÔQÚPš–šMÍÓÝœÝÑŒ™›ÛÌÌSÔÌšÌUŒÑS™LTÝ]ÌQÖŽV›ÌÚŽ[ÕÚÒTUÞJÝ›P’^SVÑÛQÕÝTØ‘ÍÊÓVUÛÔÌURY•Rœ•Ó‹ØÍÕ‘ØUÕ™]ÛØÚÑ^XNRÔŒ’MššUU’ÐQ[MÚYÙŽ[˜ÍÛ]M˜\ÌÒPÝÌÌÙ“]ÜÊÌV]ÕØËÙ™YŠÕXV[\™Ì\ÜÌÕ
Í\YXPÝZ”ÐŒÙU’^
ØPÓLœ’Í“Ñ^›Œ‘RPœ˜Œ“•TSX“Q[ZTŒÝÐÎXžL“’ÚÖX’ÍYN\–P‘QÊÛZPÓÐ“ZSÕšÑÜžX™œÝZÙS˜Ú•P‘•Ý’˜““]ž]Î[Ö™\ŽšžP[LSMÎ›PÛ\”]VQ›]ÖX]™ÔÙSÓÕQ“KÌ‘ÓÜS‘Õ“]Ð–QQ\ÔÕ”XÛŒ•UŽSÝV’ÌLž“QLœÛÍ™ÓšŠÚYÌV^Ü’Õ^šÒJÙÔÍÍËÛ]\Y[\ŒŒ’ÌSšÞÍQL–žÌÒRQ‘ÛÓŒSÝÛQQÛœ“‘ZŒÍTXÓÛ[šT”PSœ‘‘šN[Óž‘JØUœ]^ŒÜÑŒÚLÓLÔÞSØÖ‘YSÐUšZÍÕÖNXœQÚZXœTÛ‘PL^TÝQ’Ý]ÍÝUY™ÔšZ\žZ”ÍÌ]’šÒ–Ì]^•Ø‘Ò‘ØVR›
ÓŒSZZZ˜Þ˜ŽUÙÑÖR’S\“ÕTÐ\”ÓÞ”U˜žTšTRLÍŒ^X›Ñ–‘YŒÐÝØ”SN[ŒØUØŒÜÖ’SZ–XŽT\JÎ[ZYÒRNMÕ™ÐÕNŒÝ’ÝÔšÊÔTR•ÑNNRÝ\šÌ‹ÚQ”ÝÎVQTPÒ”[Ø“’–[›Ö]žžT[RY”Î
ÊÕÖÛÌSNPV›VT”œPZNPØ”––Ì]]Íš“Ì“Œ™Ôœ“‘ÒY]˜M•Ù”]–^Œ›ÚÌ™PÒÐS˜ÊÓÌQÓX‘T’SÚQÎ^SÊËÌXÍŒš‘Ð[ÝVR]PÌÕÝÒÒUÜØUÑšMÖžŒRNM“’’ÍŒ›ÌÑ^Lœ•ÊÝÌYSPœSÐ”X“M””ÒQ•›QÌÎXUÛYÝŽÜPÎMZŽÑÑPÐÒ–œÌÛÓÙQšŒ]Ü]^Xž˜’P›ŽP–MRÒTØÌQ•œœ“™ÐPPPPUÒQLKÑQÝÜZÌ[Í˜œSšZÎ^YÍÊÔÛÕYÔ[™•TYœÕ™”ÞXŽMœ‘S[™ÔP\“VUÙ–•ÛQÚÑLRÍÛÓUÔ–››ÍÌ\ÓÙÌ’Ýœ]ÝÙÝÕÙZšÑÝÙ‘›TSXLM–Pž–ÕŒ[ÓÍX”ÝS•Ü˜TÔØÓ
ÒÌÙP”ŒšÖ“N[XžV]Õ\ŒÝÌÖ™JÞ”œÓÑÐYUÓ‹ØœÚÕÜÛœžÚØ–‘˜“ÓÌ^š’›UÖ\\N™ÛQ\Ý™ÑÌ•YUÖLTœÌÍNSÚÑÌÞMPÕËÑPÝLÒÕU\Ó”š[Õ˜Ø]Vžž‘V˜[•ÑÓVŽMVKÕ’YÝ[ÚM’LŒ[’ÓÝÒUœÍœ–œÍYÕÜMÜÜšRÔÔÖVRž“ÊÙ•LÓ›“™Ù][NV“Ì^ŒÒQYËÛ•Þœ”™LÜJÊÛ–[œVSÛM•šRŒR
ÒÛÝ’ÐLšRÌÛQœVQÛÓœU\œ•‹ÎRÐÖP•Þ‘Ž‘ÞNNQVÍÍŒ‘œQLÞ]^ŒTŒ[Þ–œ]“L˜ÓÐŠÕ’œ’LÜšÙÛÖV›]šÕ‘™ÞRX›RÓŽ
ÌTÒQÖ‘šP™N˜šZÕÓ]Ü[–ÜSN‹ÞQ“[ÓœRÙQÍËÒÛÓ[žYVLŽTÜÜÓST‘Ò˜[ÔÍVNÞ‘Î^žžSœÒÍŒÕXSÚ›”ÕX‘RPZÞUJÙÝÔÊÑ“ÌQQV›ÒUÔ“›Ù›Ý›Tž›^LV›ØœT”XØ•^KÔLXÕÝÚÍQ•ZÔZÝÝÕ™‘TSQ’L’”Ñ]Í\ÑSÚMSÒ[SÞ]›KÌÞ–”U\]SÍÖSÐL˜™’NQUÚÎKÊÎÐÒš–šÎRÓNN\–œÞŒS•YÞ’Ô’Í•ÝYL\PÒMÔÚ‘˜Z‹Õ–
Ò^
ÐÕ•’’TNKØœÞ”Ì[UÖZÌYÓQ›Ó•ÒUÒMÍXÖÊÝ›Ý”ÝSÙÛÚZ™ÒËÌ•ŒMŽÑ•SšŒŠØÕÔ^\ÛSQÎPšÕŒ™PÞ’Q’[›MœR[MšœÓÖYÍÐ”ÛQ’Î^™žVL’SÜSÍQÓÞ›–SÐRZÞ\˜TœÚÎLZ›ÒÍZÊÛ”’ÓMÎ›™ŒS›U›Ò‘Î\[ÝÛŒ’“LÔ”^MÍV‘SÌ›ÛØUXÙÎXžÜTT“ÑÙJÝÌÓ–PPÓ^LÒYÝ–TTÒÕQV–MÌÑ]œ“œRVQÙÖUU›[ÞQ”ŠÔÒ‘L™˜ÔÑÔÖ”]’›‘ZžÛ™‘LÛŽ[•T\Ö^LRÓÕÕVL\ÎŒÎR”UÝÛžXSÍÍ•Ž
ÓŒÚNUÖZSTS›UÝÝÕ‘•˜‘ÊÛÖ˜SP\’›YYÚTšÎS–™ØMX”ÍšÌÐÎ^Œ™XÙÓ‹Ó“SÓšÙ]MÍRÎ[SÛŒšRÑYÐ˜T–PÕÙ[ŒY›Û˜[ÍÌÚPPPPSÑÌ•]JÑNTQ–]‘Í™Ø–P]›–YœšÚžTRÓQS\›VÔ™Ñ
ÒKÑš’XÎYŽPÛ›RÝ”KÓÒ‘ZL˜RÔ‹ÎZÛÞMÍM’›^™ÒÌÜP’˜ÔYZ]ÜÛÞŒVž\ÙÌÞPŽ›ÌÔ”SÙ•‘[Ó˜VTÖNNL[Ú“šÝÚ™ÕM“ÓŒÑÓ™ÝÝQV™M\Ü”ÛÖ˜ÐÌÓ›KÝU–“LP‘“›Ý‘ÕÑŒ™ÑUÛŒÌÑMÓØPMØŽPŒŒÙœ›\XL–R\’ÓÕÎÝ^\šž‘Œ”Ú››TÍ•”ŠÖ•šV™•^^MRZÔÜ”šÞž›ZM˜ÚQÑ‘Û’ÓÒ\ØŽ\•ÐÚ\ÚTQPØZÐÚ˜œPžUÒÝÌP›\UÞŒÖVN”QY\S˜˜“ØÜ–L[ÚšÓZ[ÑÓ˜TŒ›Ò™ØSžV’•ÒÙÛÝÚ•NÞÍ•[VœKÝ
ÜXNZ
ÙQÛNSŒRZÑ’ØRÖPYÐÙÕ“Ì\ÎJÛ\š™ŠÕÛU™RZÊÓÑ–‹ÑJÐMZQ‘šUSZ“MÑŠÛTZ•ÞÚSZ“‘–Y–JÞLÜUQVÌÍ•ÍTV˜ÖœÝ™RN••JÝ^ØUÜ‘^JÍÜÒP•ŒXŠÓÑÞLUZUXS[\Z›Û^KÊÎÜÚS“ÔNÜ‹ÕÔÓÌÑ“XÜÛšÖ[Ô‘ÍLÜUÓX^’YLØ’YKÓ‘SÙÚ•ÎMÖV‘ŒÐ]ÑžŠÐ[]]VQMTTRÓš“ÊÌQZ’ØRÕ[ÑUÚYÍY^•RSÜ›ËÛZÑT]“ÊÕ‘“ÓRÞXZ[VZŒœ™œZ–[Xœ’YÒÓ[[NLžQŠÌ™Ø\]R]
Ìž’šÒXLŒÍ[QÕ‘’›VÓP–‹Õ“ÞTŽNZÎ^’ŒVLÓT\SÕÖŽŒÙ‘™S“”M’ÓZ–N]Ñ^LÚVVš‹Öž•UYŒÕ•STÝ™ŽQžÓÜÊÛMššÞLÍ‘œÛŒSÎXZÖVPSÑ]ÐM•YÕÜ[ÍÙÓÓZ\Ý“ÝÙÌÜŽU[LZÍZ™ÜÝ“”ZYÔÕÜÌÎQÛÌœØÓŽÔÐÚ™LÙ”\ÌPT[Îœ‘\˜›QPYÝKÕT™ÌËÝY•Î^ÖÜXQÛÕØÞTÓÑMÛÑÍU]ØTUŠÎÐ\•YÚ\ÓšUÖ›’Ô•ÖY™•™\QÔ”\ÖÎQÒL]KÌÛž“ÕÙÑÝ˜ŽUÔUS•ÔœÒŒ‘[ÛÛTÞÓÞÖTÐ™MÒ˜ÓšÒMQSÜÞ”“P’“Ršž\‘™^^ŽXZŒKÚÒTZ–”ÜLUZÝÔÓÜSŒNœSÞ\ÛÍÎYÕ•Œ[“ÝQS[Î•ÍZ]
ËÞVQžZ‘UVZÑÙ\MŠÑš˜ÊÛLÝQKÛQMKØXLMX‘ŒÑ’Ò‘ÛÐ[ŒLÚ•ÛYØ]ÝÝ™^RÎ\R”VPÍJÛÙŽÔPPPPP‘M˜RPNRT˜›[Úš“Þ]NPZLÓ’Ù’’YÛšÎM]‘]Q–ŒÞ]ÞQÚÒÝ‘›ÑÒ•TÛÍÍÛ™ÚÔY^™ÜÖŽ[U‘VÚÓÒ˜˜Ô]ÜÝ\ÜV–”ŒKÊÓŒSUÝÓVŠÔÔY‘ÙÒY’‘VŽR•ÙSŒ’\Î[PØžœ™]˜[Ü]ŠÚ’Ú“›P˜ZÎ[ÜÍ™›ZÍY•UœLLLŒÙÌØNÕÖX‘“ÓTMZÙ˜”RÖU•”ž™Òš[XœL\MÝJÚT’Þ[Ù“ÑZ’Y\Ž›‘VQ”ÊÔQ“ÍÔTØQÜZ”ÐÌÞ–NÞÓLLV‘ÙULÌ[Ý”‘š™Y˜ŽM“˜‘œ^UÑ]Ü‘U”ÙQ’ÖXÔÌ•V™ÙÌš”Y[ÛÔÓÓÌ“ÓšR’ÛŽ“ž•Y•ÛÜUœœÜN˜œXŠÍ^“Ú[ÒM\Ø’ÙZÚœÔØšYÖÜÛÌÜØÌSØÝYQYS‘ÕX˜’šÑ‘SJÙÕ\ÚØÒÐZÛÖÝÙ\Õ’ZÎPZ“ÌÚU’ŒËÌ’”TÍ]œU™Ù‘SJÕšMVV“›‘TXÙ–œÓYžQ˜ÓÌYÜØ™Ì‘’ÌÙÐšŒ[^–S[‘‘SžËÙVXÎQRËÐ“]ÖÕžžœ”šÓPUTÍÔ™ZSÛÍÝ“ÛN‹ÎQÜÙVQÓ[T“ÌœRÝTÙÒQ’ÚÖU›[˜TZ\^žUÌÙULšÐÕÛKÕZM“]S]\\ÐRÚŒ•ÍÐX’UÍ”ÙœÚ[ÒžR“ÍMSÌÒšžÓ•NŒÑU[ÒZžLÝÖTXSÕSÜÓ\Z
ÓMšÔ™ÓÙ’•”ÌØLÕÛVÜU\ÓT‘R”‹ÍXYQØ^•ÖŒÛ”\™SÊÓÞÓ”Ì•ØN“Z™‘ÙšŒ–ÓTMžRÓËÐMœMÑPšœÔÊÔÊÕUUÒ‘NUœLÕÛÜ–ÙMM™ÕÐXUÞ•ÖUÎ]^L”Ó–›ŒTÞVQÚÑ‘ÕÐQœTšÔPÎV\LTØŒŠÙÞ^\ŒTÛÎR–žšÌÐ’‘š“ŒÖŽYÒÔXÍÒÔ[ÝUM˜KÕ\‘ŒYL”ÚQ›ŒÑÒ’[QœÝ[”ž]^]Y–•ÞÌžÌ“MZŒUSXÒÕZÑRšÑ^V‹ÚÐ–’ÝRPXÑ\Y’V‘˜ÙX•œœUZÌÑÌ’SÑZ[\ÛYÐÑš]Ò]ÎY˜[œUQÚœšÕÊÌØ“”TœÒÎVÚÜÒŒM^NÞL”“ÓÚLÝÛœÚ‘UU]Ö›ÍT[™”ÑÌšÌ\XU–Œ•Y\Ùž›Z[MÖXœXÓXÎMÚ]œLÙÊÊÛÚÝ“Þ™œSQ™ŽSÓŽÔžKÌN]Ö‘L’SM‹Ü‘\Ñ“ÓÖ^œV–•QPÚY[ÛÌURZÝŠÛUÒÜÞQ”YX\ŠÐ•[ÛÓÑXPšœ‹ÐÌšÙÔ‘ÞXNQ]RœØ“QŒÛŒZSRÚPVPPPRPPPP[PPPZÛÔPQÔPPPPœPPPS]ÐPPPPPPPPÕÓPYÓÑSÍÜœÖšÖžÌ‹ÔœXÑÛJÛZ›ÔÙS[Ú˜‘TÍÒÙM™ÚS›”Û]]ÛNY“ŠÐžLMQYPšÑSÙPÝØZÚY”TX‘Y™QÝ]šÌÕÌTÌXVX”\QÝÙ]›KÙ^’––\QUL•ÝÑÖL“NQÜŒQZSžPÐSÌMXU^šÔUÑ˜Û‘››ÝÐ^žPT“ÖUSŒ]LPÜVœSLX’š^T]’N]JØž\Íž–S[•˜ÌÌ˜ÕÕÔœMÝÌ”ÖMST™Ñ’P–š
ÌNSZNÞ•œU\ÎŒœ™ÐÒÐZRP•ŠÞL”^‘Ò“ÚÓÖYžN•Ú\^ZÕœ˜TTY›’XÙÌÜQS–šVUÞÔŠÌ]Ø[S
Ù“NTÍ’ÓŒÙÌ
ÔPTœYÒ›VQQÍÑÜÓ]Ò™Ö’‘P–ÔNQ‘œ˜L’šž–SQÕÑ•ÐšNL•›^ÜQXÙ”RYÛ‘QÖÌ˜›SÛLÑ]\M›ÝSŽÞÙZÚÝš™““ÓV•^•JÌZÚÌÓÕX•M™PÎÊÒ]ÝNTœRÌMVTÌÑLUÎS˜•][KÞ–˜š”‘ÚQÙ]Ì›“]‘US^–ÒÜ\ÛÔU”\ZÑPÒžTPÍÍ‘ÒP^’’˜•›ÕÓÑ˜žPRŒQØM[ŠÔš™ÍÍLÛ–^YÜ\”\ÓÛÌNÖ“–™ÔLŒÝ˜™]“RRSÍØ˜^[ÓM–Q]ÞY\]™RÙ”Ø˜’SUÌÒTÐÌ”šÛ\X”L›ÕÛ\ÎÍRŒËÐÖ“[œ™ÐRÜÖ•TÕÑÛÝÚRTP’ÐÐ›[Œ“ÞL™ÒL˜›››]Y•KÝP\ŒY]Ô^‘\™Œ‹ÙY›MÍÍ“ÔMÍŒÑŽUÓÜÑÑÛÎX•Ùœ›ØÕÌ‘ÎTÙMÌÙ’Ø™œ•KÔÞ˜^TÓ›Ü‘QÝÜ]ŽZÛÑ›P‘RÌ‘•™[œSÊÓØš‘]›[Ú“š^QœžYÌNR›Õ\ŒÑ]ÑÝMÝT–PÒZNP••ÊÓÍÜ‘’Ð]N\Ü˜]ÜÑX\“˜ÜËÖÚ’ÓÜÒMÙUÍÑÖ’œÛNTÛ’ÓœY\U”RÜ™ÛXÔ–SÍ›ŒÒUÐQ™ÚÜKÛ”SÒÝRÍÑÓÐL‘SÌS
ËØÙÒŒÝ•LÑÔ]SNš^ŒÕÚYÎ[Ùž”˜JÙÕœÛ]Y˜šÐ™LÑÓÖ˜PÒZØYËËÞZœÑÖ›ÓT’Û›UÔXMZJÓ”ØL‘‘žŒÕÙSÒRÛÓÍÔÑYÝÔ“ÝÜ“QÕÑ[V™ŒÑ›QUYÙØšRØ]ÝLÑœ•Ì•ÖSÌÓÎYÌÕMŽXÕÙ]NMKÞÒ’™ŠÌSPžž]˜Œ’ÝÜœ’ÓR“Þ•M˜ZÔQ“ÍšÝØ–”ÛÛËÖŽZÚ“œ\ÍÚÖXÔPÑÌšÝ’Ú™JÐÍÔÚ™Þ‘ÎN•ÛÌÝZLPPPPV•ÙNR]’PØ\\ÕTÕYZž“ÌÚ™˜ÖœÛU–™NÝUÒÕÚV“ÐÎXÑÒYMŽV’ÌÙN“ŒÌÊÐ•ÑQÓ–[ŒXÖ•TÝÜYÕ[ž˜Ùš\Ô\ÚYNJÝ”]ÚYÖžœÌ]ÙŒ•‘”™Ô“LÜ
ÙLšRŠÚ”ÚÒÔÍ’ÜÒSX]ÞUYÑ“\P˜žRM]ØÍÐÝPZÒœÑ]‘‹ÜÛ
ÓÕÖUÒ
ÕNLYQÖ˜•ÓÝXUÔYÞ™TMSÜš™ZÑQÚKÕYšZ
ÐÝÞŠÖÐÛÝÒ[MÚN[NR™SRNXÙ\‘ÓQ•MÔ[ž•\SÓžšUÛ‹ÒÚXÖ”‹Ì™Ð\ÔP‘Í‘Z[Ô™Õ[LYËÜPÓÌšÐŒÙZUÜ”TS\\ÍYÝ›Ô™ÝÝØ”ØÒÐ™]ØÍ[MY”NÞ“ZYÌPÐY›ZÓÓØLÝÍ’TÝ’Sž’ØØÑVU^YÝS›Œ[QÎQZÔÕÒTVM“Ž\ÕÙMQZP˜˜‘ÍÍÐÚÛÍÓRœ]Ì‹ÌL˜ÍZÖ”ÒËÔY˜œQ^VMÖœØYÍËÓRÒ“\‘Ð‘]R
Ð^™œQL]\ËÞ^™šÝ’PÍQÖžX•RÒŠÞMÔÔžÚNS^UÐJÙLš›’ÐKØKÛ’ÎSVQ˜ÙÊÒÙXÜÌÖTÝUSÑ˜ÔTUUUÖM”žšR]]QNÑšYÙÔÙžŽ‹ÜUQ–›]ŒJÐÓ\˜Ó^L•ÙLYLU•œÒTTŽUVÔ\ÒUPÕXRYœ\ÚPÚ›Í]ÌRÝÓUV™•TÐÓÚ‘–SÛÓRš™›Xš“YÓQÑÑÌ›SÜ•ÚÍPÎ]ÖXŽ”ÎÔ™Õ•ÝŽÖZS\T››Üš]VRVQ]’ŽRÝ\šÚ]ÐRLU›TUÛØÖŒÙUÜUYUÛŒLÞNÔ”›•ÐŠÌKÕÓÌÓØ™VRÓÐØÒLÍ˜•Œ•VPXSÚ“‘SY
ÒZŒVš“QÒLZRQ[›\X]˜XNPŽZXŽ˜œ”Ý]ÚÒQ–œØÚËÒØÍ›VVÝÕËÓŒ”ÔÜSœÒÚÖT‘ÕÚ™UÐYØ‘ÌP™[Q
ÜœÎ^[NžZS™œU]ØÞQUUQÍÚÌL–Mž›ÌT“ž›ÔYšÕVÝŠÕYZÌ\ÔÖ•ŽXXMŠÛ‘ÊØ“Ó[ÕUSYÍÝÑÔYÑÊÕVœÎž–[šÖšÜ”KÚM[X›Rž™M’ØÕŒ“Yš“MSœ[\”Ö[Ô”™VKÐ^PÐ™ÍÝšÙQ‘KÖ˜ÕËÌV•[VTTXPØ‘TšÜ^›Ý‘ÞšÌÙšš™ŽV™œÓ\Í™“˜^\ÔŒZVÜ‘ÚTYQ”Ð™XZL›“MÒSÙÛØÒÍSØÖŠÐVQ
ÜVž›T•ZÐÞ˜YÓ›MT’M›‘›XQÝÛ’T^™Xž^YÕNQQPÖ–]SÔÔLš’MžÌÊÌÓ]ÕÍÍÝËØ˜˜XT–ŒQYœX‘Y\ÍY”šUØž™ÖPPPPPQ]ÙÑLRTQØQÐ][ÐÔYœÜÜÑÜÛžS’UUÕÕÍT“SÚž”‘XQ›ÌÚÌUSV”ØPÕ“ÕYÒÓÔYÐÌÐÚ’šYTY™ZRZÙPœÐÞN›L’ÜÓœ^Œ]ÚÖžTLQ]ŠÖN^ÛRœ‘TšÕ^‘P”˜T•Z“TY[ÍšÌÚÙZ™ÔšÌ^^TÖM”ÞUMJÐ\Í”ÍQTÝQZTÓÜÐN•PÔ™Ö–™–ÌÓœÔS”QÜÑÑ]ŒXÞÎUÕ“SÜŒ“T‘^šÓÕœ’’ÙTTÖ
ÓYNžUœÝšÞ–ZSÒZR\›RP–’Ñ[ÝÜRM’Ì™ËÐÛÚÎPžÓŒœÞ^X^T]\˜RLÓÓ›[‘ÍLZ›ÙXÍZÞŒÒXÒ–“ŒÒÌT™“ŒÔ‘›NUŒYSžR™šÊÌ”ÌÎÐÐLNRUÓ’ÔŒÒUÒ\PQY]ŒÒÞ]ÓžÚŠØ™Í“ÑËÜÔX’XLXL]œÙ›ÐÕZ‘›Ó•ž˜TZÜŒ’KÑ•ÌZ–œ\Ü–U’•ÑLM–›ÌZÖ“Ñ[XS˜YP›’S]–Ð™Z•[ÒS“VÔ”ÝžŒÚËÓÔžÚÜ™UÖQL–[\Ô‘Ü‹ÐQÔ‹Ö“ÔQV’’R‘T‘”V–Q\MZÛÒ^SLP›Î”›Z“•”žUÛ•ÝXS]ÔM›Í•]RUY‘‘™œT‘šUÝUQQÍÕÖ–œÖYZÕÑÔŒL
Þ[ÕÚÕ–Lœ•ŠÐQÞ–ÒÍÍÔÙSœ–N[]–‹ÝXÞVÚ›”LMQÒNSÕUœšMÑÒSÌÚÍKÛÌ–[ÌœJÝNVÛœNÕØÙ”ÌžYX’™ŠÜTV•‹Þ]ÔQÝ›Ø™]Ô\ÔÙJÖÝVM”Q™ÎVNZT•ŒžQRŽRÓ\žKÖ›LÌÞ™ŽT[P™S›Ü–QÛŽš›š”NVZMJÞŒÎRZYÛÞ™˜Ì^ŒJÎ[\YLŒ“ËÕYØ’]TTÚÖ]^žœQ˜[‘LLR“’TKÛÑ’TØÞLœÖ’”Pš’‘––ÝœÎÓÚYÝ›YÔÒÚ]•ÝYžKÒÞ’žTTÎŒTLŒ‘Þ”œ•ÓNTSÔR˜]šÖŽ–]TZ]TÑÔÚœÍ]ÊÜ\•‘ÔÖ[Ú[ÕÐM•ÞYžŒJÛœUÒžZYœY‘ÊÌ[P“Q™[Ý^‘Ø™™›ZLZVLSVQSš›[SÜÛ–PÒÌ‹ÙÚM’’[LRNRZQÔØYÍÎÕÒS\ÐL˜ÙÕ•ZÍšœÑ“ÚÖÌ^LVXYÌÒÜÛÙÜSMVœ\XœTÜ™’œœšÜÔÒØNÜ‘ÊÝ˜Ø]šPŽXÝž“ÛYŒ\QKÝ–RÙšYÎM›Ø\ŽY’ÓÙÍšL]XÖœ”ÊÜÌšXÌÝÞ˜ž˜’MÜÔJÞ–YÎRœÕ•›MÐ›Ò]MÖÕYØŒ•MÙÞ’‘Í]\™]’TÒØVKÍÕÖ]™ÐPPPP“TœÖ™ÛRL“\Ó•ÜÑ^ÞÔ™”ŒÙ–X[•Û’Ñ”Ò\–žQ[MÝÝÒÍ“ËÍžN[ŒÞ^™œMŒZšL‘œÎÛRY‘\Ò’ÑPÔ•NSÎRTÔYNZ™]S]–™ØÛÔÑ•›VQÍV\TPØŒ‹ÛÝÒœ“œ[›RÞËÎNÔYÙQ“›ÚTÑ[SU›ÙÔœ’Û–V\œXš”ŒÒ’T]Ì•Þ^\\›YNQÔÚ“XLŽ\ÖŒœ›\ÞÙNXRÚP\ÐÔXÓ•ØÑ]“L”
ÞPŒLÑØÕ”ÍÕ›KÕÎ\MÝÒ^Û•Ô’ZÌÐYTJÍÞY‘ÜSšMMLÜZÛÓÊÞTMNÓÊÔÓÚY”‘”UÜLÛÑ•ÛÔ’ZM–XÝÒ•V[Õ›PÍÑÌ‘ÓÛ]ÝÍÌÑ›ÑNSÚ™UÐÜÍ•Ú”“RS^ÔÑ–]JÛMÒÕJÑŒÕ‘ŒÝZœÛÒÔÔ’[Í•ÚÕÖLNMœXÞ’œšÒ”
Ý•˜ÌL’žRVXNMŒU‘PÙšNV•Ð’SÑšÚ‘”KØXÑÚÛLZ”Y‹ÕÖUÝVŽ”[“Œ”MMšœœP
ÒÑÐÒ\“™ËØÜ\ŠÑZÜ™MÔTÔ]ÞÙ˜“Rš\ÚÔÓ[œQ•”RÕVŠÊÌšÖ™S™UÚÓ›”XÔŒRÚQNžÍÓÓ”Ñ’ÌÛUSYNJÖTÞ]YKÝÝŒÊÙ’’LU™ÞN“›ÜQ]ÙT›[š]“MV˜Y[ÔÍZQÝÜ\PÓŠÜ•RšS]]QQNYÌNØ”‘Þ•Ö˜–]ÓÝÛ”‘[žZSœÑØ“QÐTV–TŽXÌ›Ø›SMÑPÛTXœRÔV˜L\ÛSÚÔN[–˜‘›ÙUL–Í‘ÝÞY™PJÑYÐÖ]U“^ÍÔV\M““ÌZÚ‘ŽSŒVSËÑ[ÙÍÎUÕÌ™˜œY]\RLÝ™SVÜMÞ\QÖž\^XÓ“‘ÌLÍ\ÍQLŒÛXYÐŽ‹ÖLUÕÒ›ÛÒPÜRÜÌ™Tš[[ÒŽRÍÑTYŒÝŒž”ÙKÌÛÞÞœVQUÜ’Ö”ÛYœÛŽÝ]ÒÜÎ•R•‘ÒÚ^™‘RÑÔÔXLQL™Ì™Ò™LÖ
ÜÜÔ]RÞ“JÖL‘LJÐ’Ñ\]ÞSÓÚÛÒŒ’”XQT›]ÙÓÐœ‘T^MÒÑRÖU˜ÑU”ŠÝÔU–RZÝÙžP–”Z›RŒ›‘”ÛÜQÝÐ•MU›ÞÞV–[S‘“^š[Ùœ[ÌÖNTXÞ‘ÒU[Ì\UÓ’’Ý^ÔL˜PQÍÔŠÖLÐÖ•YZÕZÓ•YÌ‘Zœ\ÚÚ˜[ZÐÐÝÙXYUÜZNŒ–XšØT[’ÛÜNM“QÓŒÝLÝŒÐRJËÛL˜ŒÚ•ØÓ”ÒÒ›žZÕ
ÍR“ÊÐ–UÍZÒ™ÌXÝÔ˜YœÕLÐÕ”YšNMÑÝPØšÛžÚNËÚ[“R’“PPPPP[R^M•T[V‘ØÔÌ[L\ÔÍUšÛš’ÒLÍšÝSžR[•Z–ŒÜ•R–^™ØÝSÙT’ŠÔVÌÒ’YÜÑÜXØ›žŒÚÑÊÚÕLšœSŒ]X–NSYQŒ•ÛQÝÕÒÚ–’V]ŒÜÞUÕÒÕ]Ð‘“›Ð›Sš”KÍŽTLZ˜ÙÙØšQQÛMQQ™ÌVž“PSNŽTQTËÌ‘‘œ\[
ÜZLS•ÞV\ÚÓÞX˜”TN“ÓœÌ‘ŒVŽQžÌÕÌÑšÎL]\ÓSšÛSÙÑUVP”ŒNÕÖYËÝ”ÌTÔ\ÌXV›œ”•Î]RZYÒZPU™œÝÓ^UÍÑÒ‘Î‘U^ÕÒÜÙXÑNSØLšÑRÙÖžÑÎS’ÖRÚÍQœÖY–QÜTËÛž”]SÚZ^TY”ÐQ›ÐÖ–V[PMÚ]Ì\YžLX”ZV‘ÔÔUž]””˜LVUÝØÌ‘›MV]“VœÙM•P‘ÎÒR–KÌ^]Ö•‘]S“’ZMKÓŽÕÒ’“ÕŽÞ•‘Õ“LTVX’“ž›ÌSÛ”P]’ÔSS•TXV”ÝUŒ‘]‘ÚÊËÕÌœœUT•Í›Úœ™ÍSœ“T‘MTŒLNSPÜ\’™LÙQ•RÜZXÔQP]JÚPS^TÕÌXQ™^šÎÐÙ›]V‹ÚÖXÍÊÙY[S[–’ÔÒÖLÌS™’žŒž•ÖQSÍÖŒÜ•ÞMÐÐÑSÌŒœÍÊØQÒÌM\”ÜÖMTŽV\ŒÙ”Û”•[LÔÑ‘YÝMÖ’”JØ[LœQœYYÝ”TÙÝÛUPÜ‘ÙPŒÌQZÝËÝÌSRZšžPTÊÝÙÖœ™NN––Pž›]Ö]Öœ˜›–XŒTÙÒÎSÒ•Ûœ˜QS^ÌÕÙŒÍÛJÙJÊÚšÓÊÝ•šœ™Í’ÔÌ[•R]ÝÍ]“•Ñ›NQ›•Þ[LÔXLTÌœÚÚ˜RÝÌÖUœÒÜ‹Ö’Ð^–™ÙYÔÊÎYÌÌV–šš›MX\›Þ^–XÜØYÌ˜NÓ’’•šXQ’Õ™Þ“PLÓMÚÕÐZR]’™Õ•šMžÙÓ˜’ÔÕÜ”\‘Ü^–Ù‹ÌN^ŽPÌZMMÖ“ŒLÛ]ÝÛTØ’’šÒžZ˜[•RÚÌŒÜTVR›‘‘]Q–ÙQLXÐP–R’ÝUUY\šš\š]^^™ØÞXšÔÑÕX™ŒÒÚÎ\ÓS“ÓLTÎL[Ø›ÔRÝ›Ñ˜’œ›Œ]ØŒÙ›UÙÚRXÑÛÔÎÍÐ›V˜ÐÝÑT‹ÍM[Œ›]V]š•Ì˜Î\Ñ›ššPÜQLÌÖ’SQUÒÞ^››Y[Ž^™ÌLRU[˜™
ÔÛ\”œL]PÎNPN–SŒSÝ]’Û‘›œ™YŽ
ÞTŠÛ‹ÝXÎŒŽZ\ÒÍžZÕÌSÛ[ÍÔZÐ•”]\QÌNŽMU]Œ™–’^MM–œ“ÍÛRPZÖ”\˜ž[ÌÝ™ÝLÖM]Þ™•œSÝÒ]PPPPQÛYÕžX›QœÒQÕžXÛN^SÚP››”›ÛUšÒRXÛUšLš[^QÓ–‘ÕM’QÓ˜–žV–ž˜UÎ]RQÔ––YØ›NLRž–”ÐšØUÓŒUÎ]VVPPPPUÒÔÐQLPPPXR^PVÐPPSœÐPPP[PPPXUÍL–VUÝÙÖ–žXŒÒM’QÕYÕžV•ÔYÙÍ^V•Ñš˜QÑšX‘ÕYÖLŽZÖ•ÙÙÚRŒXÌÔYÔU’’QÔ––YØ›NLRž–”Ð›XUÞÝÐPPSPYÐ’PPPQÚSTPQŽPPPÚPPPRYÐPPRÙÙÑPP™ÐPPP[ØÐPP[ÐPPPÛÒPPVPPPPRÓRPPZPPP\PÐTPQÐPPPPÓPÐPSTPPPRÚÞQPPœPPPP™ÐPPPÝÐPPPÜZPX]ÐPPPUPPPP\ÐPPPVL‘œØ‘ÕšÒQÐ”Ö–ŒX’M“Û•YÒšÐÙÜPÐ˜šPššP™Ô–žVPÐŒ–UÞV”PPYÓQP”VRÐYÒÔ[ÒÐÝÜÓQ]ÓQL‘MÑÍÎPTQPTQPT‘T‘T‘T‘T‘T’TÑZTÑZTÑ^U^U^UQ”UQ”UQ”UQ”UQ”UQ”•U‘”•U‘”•U‘”•U‘”•U‘”–UÑšUÑšUÑšUÑšUÑšVžÖžÖžÖžÖžÖÐ™ÖQÐ™ÖQÐ™ÖQÐ™ÖQÐ™ÖQÐ™ÖQÐ™ÖQÐ™ÖQÐ™ÖQÐ™ÖQÐ™Ö‘ÔšÖ‘ÔšÖ‘ÔšÖ‘ÔšÖ‘ÔšÖ‘ÔšÖ‘ÔšÖ‘ÔšÖ‘ÔšÖ‘ÔšÖ‘Ô›ØQÚØQÚØQÚØQÚØQÚØQÚØQÚØQÚØQÚØQÚØQÞØ‘ÞØ‘ÞØ‘ÞØ‘ÞØ‘ÞØ‘ÞØ‘ÞØ‘ÞØ‘ÞØ‘ÞVUÔYØ‘ŽZ˜Œ”›PPP[ŒÛÔÐP[ÐPPPÛÒPPVPPPPRšÑPPQQRNXÚÐPÍQTQPTRPÐYÒQ]ÓQTQPUQ”UPPPQPÐ]ÔQ™ØÒPÙÝÓÑP”VRÐ[ÓQUQÐÙÒÑMPPPRÙÙÑPP™ÐPPP^™ØÐPP\ÐPPPÛÒPPVPPPPSMPPQÐPPP\PÐTPQÐPPPQPÐPQÐPPRÙÙÑPP™ÐPPPKÔXÐPPZÐPPPÛÒPPVPPPPTPPRPPP\PÐTPQÐPPPPTÐPPQ”PPPRÙÙÑPP™ÐPPPQYÙÐPP•PPPPÛÒPPVPPPPP˜ÒPPPTPPPP\PÐTPQÐPPPQÐPRPPPRÙÙÑPP™ÐPPPLTXÐPP™ÐPPPÛÒPPVPPPPSÔRPPRPPP\PÐTPQÐPPPQÐPQ”PPPRÙÙÑPP™ÐPPPMÙØÐPPÖPPPPšVUÔYÖ‘ŽZ˜Œ”›PQY^PPÙÐPPRÙÙÑPP™ÐPPP\”SPPPUPPPPPPPPPPTQPÐYÓQTQ”VQÐØÒPÐZÒÙÛÓÝÝÓQLPPQPPYÐQPTPP™ÐRPP]ÐQPPVPPÐPSPPPQÐPYÐQPPPP™ÐQPPYÐQPTPP™ÐRPP]ÐQPPVPPÐPSPPPQÐPPRÙÙÑPP™ÐPPPM™ÖPPQUPPPPŒÒ›QÙÓ[PŽYÐRPPPP\PÐTPQÐPPPPSÐPPÔPPPRÙÙÑPP™ÐPPPQ™ØÐPP›ÐPPPÛÒPPVPPPPP˜ÒPPXPPPPX›NLQÕXŒÕ›˜PÐžXŒŽ]QÖ˜ÚPž–•ÑžVL™ÐPRÐŽYÐXPPPP\PÐTPQÐPPPP]PÐPP”PPPRÙÙÑPP™ÐPPPM™ÖPPQÐPPPÛÒPPVPPPPRœÒPPYPPPP\PÐTPQÐPPPPÙÔPPSPPPRÙÙÑPP™ÐPPPZÚÐPPÒPPPPÛÒPPVPPPPR[ÒPP]ÐPPP\PÐTPQÐPPPPZP]ÐPRPPPRÙÙÑPP™ÐPPPZPPPPZÐPPPPÐPPPPPPPPPQPTYQžTPSLŽQYÐš’P]UT‘YÐRPÚÑÐÙÕS]ÑRSÐTN]V•ÕšÒQÞ˜ŒQÕšPPPP™
ÑYÐSÐPPPSÔÔPQÍPPPÑPPPP”PPPQØÑPPPPPPMPPPPP•PPPPMRPX™ÐPPSÐPPPUPPPSÔÔPQÍPPQPPPPT]ÐPPR‘ÔYØÌ“š™ÐPPRŠÑYÐRPPPSÔÔPQÍPPQPPPPPÔPPPQØÑPPPPPPU]ÑPPPZÐPPPœ›T›PÐ™YØŒ–YÖ[NLX›TžRÔŠÑYÐUPPPSÔÔPQÍPPPLTPPQ”PPPQØÑPPPPPPS]ÑPPQPPPPMRPX™ÐPPPÑPPPXPPPSÔÔPQÍPPPUTPPRÐPPQØÑPPPPPPYÝÐPPPPPPœ›–š‘ÛÒRš–UÍYžPQPPPQØÑPPPPPPVÐPPP‘PPPPMRPX™ÐPPQVPPPPYPPPSÔÔPQÍPPPVPPPPQÐPPQÍ]™Ð››NLVŒ™ÙÖLŽZÖ–•YžPQPPPPRÙÙÑPP™ÐPPP[ÙÐPPUPPPPŒŒŽØ•ÑYTÐš˜Œ”›ÝÐPY’ÐPMPPPÛÒPPVPPPPRÓRPPPQPPP\PÐTPQÐPPPPÝÐÐPPQPPPRÙÙÑPP™ÐPPP[VPPQÐPPPÛÒPPVPPPPR”QÐPP^PPP\PÐTPQÐPPPPÙ™ÐPSÝÐPPRÙÙÑPP™ÐPPP[”VPPQPPPPœØŒÓŒQÒŒV”‹ÑYÐRPPPP\PÐTPQÐPPPP‘ÔPPPÔPPPQTŽQYÐšÒ“ÐP\Ñ’ÐQQÓ[[ÐPÍLœPÐTPQÐPPPQ™ÐPRÐPPRÙÙÑPP™ÐPPP^ÖPPP[ÐPPPÛÒPPVPPPPS]ÑÐPPZPPPP\PÐTPQÐPPPQP™ÐPSPPPRÙÙÑPP™ÐPPP^\ÐPP‘PPPPÛÒPPVPPPPSÑSPPTPPP\PÐTPQÐPPPQPÝÐPQ”PPPRÙÙÑPP™ÐPPPM]ÜÐPPÌPPPÛÒPPVPPPPSØÓPPYPPP\PÐTPQÐPPPQÝÐPSÐPPRÙÙÑPP™ÐPPPM”\ÐPPPPPÛÒPPVPPPPP“SPPPSPPP\PÐTPQÐPPPPU‘PPQPPPRÙÙÑPP™ÐPPPQÐ]ÐPPÖPPPPÛÒPPVPPPPP™ÓPPPLÐPPP\PÐTPQÐPPPPVQPPQÐPPRÙÙÑPP™ÐPPPRÙÝÐPPZÐPPPÛÒPPVPPPPPTSPPP[PPPYÑœØ’–‘Û™ÙÖ[QšÒQÌZÓ›ÐPPPS\ÔÐP•PPPPÛÒPPVPPPPS–QPPRPPP\PÐTPQÐPPPQP”PPQ”PPPRÙÙÑPP™ÐPPPLÕPPP[ÐPPPSPPYÐZPRPQ]ÐPÐQPPYÐSPRPRÝÐPÐPœÐPYÐMÐPRPPÐPÐPØÐPYÐVPRPSÐPÐPNPYÐ]PRPRÐPÐQPYÐPYÐRPRRPPÐPÐPYÐ]ÙÐRPPÒPPÐPÚPPYÐVYÐRPSÒPPÐPTÐPYÐZÙÐRPQ’PPÐQÐPYÐSYÐRPSPPÐPžPPYÐNÐRPP[ÐPÐPÒÐPYÐTÙÐRPS[ÐPÐP\PPYÐ\YÐRPQÛÐPÐQPPYÐQÙÐRPR›ÐPÐP˜PPYÐL™ÐRPQÐPÐPÍPYÐYYÐRPTÐPÐPQÐPYÐZÐRPQVPPÐQÐPYÐR™ÐRPRÖPPÐP›PPYÐMYÐRPP–PPÐPÕÐPYÐU™ÐRPS–PPÐPLPYÐ]ÐRPRPPÐQPYÐQÐRPRMPÐP“ÐPYÐ^™ÐRPPÍPÐPÝPPYÐX™ÐRPSÍPÐPYPPYÐ[™ÐRPQPÐQPPYÐTÐRPSPÐPŠÐPYÐKÙÐRPPQPPÐPÐPYÐTTPRPSQPPÐPZPYÐ[ÔPRPQÑPPÐQPYÐQTPRPR‘PPÐP”PYÐLPRPQPPÐPÞPYÐXÔPRPTPPÐPRPYÐZTPRPQZÐPÐQPYÐRÔPRPRÚÐPÐPœPYÐM”PRPPšÐPÐPÖPYÐUÔPRPSšÐPÐPMPPYÐ]TPRPRÐPÐQPPYÐP”PRPRUPPÐP‘PYÐ^PRPPÕPPÐPÛPYÐV”PRPSÕPPÐPUPYÐ[PRPQ•PPÐQPYÐS”PRPSPPÐPŒPPYÐNTPRPPLPÐPÓPYÐUPRPSLPÐP]PYÐ\”PRPQÌPÐQPYÐRPRPRŒPÐP™PYÐLÔPRPQPÐPÎPPYÐY”PRPTPÐPUPZÐQ]ÑRR“PPÔPÕTZÐU]ÐRQ“PÔQPZÐLÑRQPPÔP^TZÐ\ÝÐRSPÔPžPZÐXÝÑRTPPÔQTZÐPÝÐRP\ÐÔPÓPZÐZ]ÑRQ\ÐPÔP“TZÐ^]ÐRS\ÐÔP\PZÐRÝÑRRÜÐPÔPÜTZÐX]ÐRQÜÐÔQPZÐMÑRPœÐPÔPXTZÐ[]ÐRRœÐÔP˜PZÐUÝÑRSœÐPÔQTZÐSÝÐRQÐÔPÍÐPZÐ]]ÑRRÐPÔPÐTZÐJÝÐRTÐÔPRPZÐPÑRRXÐPÔPÒTZÐTÐRQXÐÔQPZÐ^ÑRPØÐPÔP[TZÐ\ÐRRØÐÔP›PZÐVÑRSØÐPÔQTZÐQÐRP˜ÐÔPÖPZÐ[ÑRQ˜ÐPÔP–TZÐL]ÐRS˜ÐÔPLÐPZÐSÑRSÐPÔPÌÐTZÐYÐRRÐÔQÐPZÐN]ÑRPNPÔPTTZÐZÐRRNÔP”PZÐUÑRSNPÔQTZÐSÐRPÎÔPÝPZÐ\ÑRQÎPÔPTZÐMÝÐRSÎÔPYPZÐRÑRRŽPÔPÙTZÐVÐRQŽÔQPZÐLÝÑRQPÔPKÐTZÐ]ÐRSÔP‹ÐPZÐYÑRTPÔQÐTZÐPPPRQPPPÐYÐPXÐVPPRPPPÐ”PPXÐSPPRRPPÐRPPXÐTÐPRPÙÐPÐ›ÐPXÐQÐPRQ™ÐPÐMPXÐYPPRPTPPÐ‘PPXÐRPRQÔPPÐUPPXÐUPRQPPÐŒPXÐP]ÐRPRSPPÐP‘PYÐ]ÝÐRPPÓPPÐPÚPYÐV]ÐRPSÓPPÐPŽ^PRPQPPST‘YÐYPPPPTQPPPPPTPPPPPPQPPP”PRPPUPQÐPQPTPP”PUPPUPQPQPÐP”PPÐPUPQYÐQP[ÐP”PXPPUPP™ÐQP–PP”PSÐPUPRÐQPQPP”PTPUPPÔPQPšÐP”PQPUPQ”PQPLP”PYPUPP]ÐQP“PP”PSPUPQÝÐQPXÐP”PVPUPQÒTÐPPPQ^PRÐPPPPPPPPYPPPPQÐ’ÒÐP]UÑYÒQÐPÐPPPPPPPPRÞTQYÐUPPPPPPPPP“PPPPRPPPLÚPQÙÐPPP]PPPPÔPPPPPPYÓQPUQ™ÖQÐ™ØÒØÒPÐYÒPÐYÒPÐZÒÔZÒÔZÒÙÛÒÐÙÛÒÐÙÛÒÐÙÛÒÐÙÛÒÐÙÜÓÝÜÓÝÜÓÝÜÓÝÜÓÝÜÓQ]ÓQ]ÓQ]ÓQ]ÓQ]ÓQ]ÓQ]ÓQ]ÓQ]ÓQ]ÓQL‘L‘L‘L‘L‘L‘L‘L‘L‘L‘L‘ÍÑÍÑÍÑÍÑÍÑÍÑÍÑÍÑÍÑÍÑÍÑÍÑÍÑÍÑÍÑÍÑÍÑÍÑÍÑÍÑÍÑÎÎÎÎÎÎÎÎÎÎÎÎÎÎÎÎÎÎÎÎÎÎPPT‘ZU^UQ”U‘”•U‘šUÑšUÑšVžÖžÖžÖQÐ™ÖQÐ™ÖQÐ™ÖQÐ™ÖQÐ™Ö‘ÔšÖ‘ÔšÖ‘ÔšÖ‘ÔšÖ‘ÔšÖ‘ÚØQÚØQÚØQÚØQÚØQÚØQÚØQÚØQÚØQÚØQÚØ‘ÞØ‘ÞØ‘ÞØ‘ÞØ‘ÞØ‘ÞØ‘ÞØ‘ÞØ‘ÞØ‘ÞØ‘ÞØÒØÒØÒØÒØÒØÒØÒØÒØÒØÒØÒØÒØÒØÒØÒØÒØÒØÒØÒØÒØÒÙŒŒŒŒŒŒŒŒŒŒŒŒŒŒŒŒŒŒŒŒŒPÐTPQÐPPPQP”PPPÔPPPSœÐÑPP›PPPSPPPPPÛÐPPPÛÒPPVPPPPSÖRPPSÐPPP\PÐTPQÐPPPQÔPPSPPPPŠÓÐPÛÒPPVPPPPTPP\PPP\PÐTPQÐPPPPSPÙÐPSTPPPRÙÙÑPP™ÐPPPQÛÐPQPPPPÛÒPPVPPPPPšÒÐPP^PPP\PÐTPQÐPPPPYPÙÐPQ™ÐPPRÙÙÑPP™ÐPPPRYÛÐPQPPPPœ›”›ÛMZÐ›Û’˜Ú›ÙÖ•ÍL–›ÐŒX›’›UÓ›ÖUÒœÖ”Ðš˜Œ”›ÚPš˜ŒZØVœŒØŒ–YØUÍ]V–YØÌÕžXÛNLX›Tœ›XÙØUÖPZÒ“TÐQ\ÐPPPÛÒPPVPPPPR–RÐPP]PPPPXUÍL–VUÝÙÖ–žXŒÒM’QÕYÕžV•ÔYÙÍ^V•Ñš˜QÑšX‘ÕYÖLŽZÖ•ÙÖLŽ]V‘ÛUÎ]RQÎ[RQÎLYÕžRRŒXÛ’™ÍZØUÍ[’QÛPTÕYÐ“PPP\PÐTPQÐPPPPÝÙÐPSPPPRÙÙÑPP™ÐPPP^ÛÐPPÚÐPPPÛÒPPVPPPPSMÐPPSÐPPP\PÐTPQÐPPPQÙÐPRÔPPPQÒœ’ŒVšPXŒÔYÖ›^XÌšPPZR”TÐP’PPPPÛÒPPVPPPPSÒÐPPRPPPV[•›S^šYÜQÌLXÌÔYÖ›[QÛRR›•Ñœ›[VžYÜPPP]”TÐPÑPPPPŒRPXPPPPP˜ÐPPPLPPPPYŒPQÙÐPPPVPPPRÔPPPSPP›ÐPPPQÐPPPÐPPQRPXPPPPQPPPPJÐPPPLÚPQÙÐPPPLPPPSÐPPRÙÙÑPP™ÐPPPLÙÓPPP–PPPPÛÒPPVPPPPSPPZPPP\PÐTPQÐPPPQP]ÐPQ™ÐPPRÙÙÑPP™ÐPPPLPSPPPÑPPPPPPXÐRPPRQÐPPÐTPPXÐUPPRQPPÐÐPXÐPÐPRQYÐPÐQPPYÐRÐPRPRÙÐPÐP›ÐPYÐMPRPP™ÐPÐPÖPPYÐUÐPRS™ÐPÔP–PTZÐLQRQÐPÔPÍPZÐSÐQRSÐÔPPZÐJÐPRRÐÔQTZÐPPRRTPPÔPQPTZÐZQRQTPPÙÑPP[ÐTQRÐSTPÙÐ‘PYÛÐ^RRÐQTQÙÑP]ÛÐRPRÐRÔPPÙÐZÐT[Ð\QRÐPÔPÐÙÐÚÐYÛÐRSRÐRÔQÙÐšÐP[ÐMPPRÐQÔPÙÑÐT[ÐVRRÐSÔPÐÙÐšÐ]ÛÐMPSRÐP”PPÙÐÕPP[ÐQQRÐR”PÙÐUPYÛÐ[RRÐP”QÙÐÕP]ÛÐUPSS”PPÝÐ•PT\ÐLPQSQ”PÐÝÑPYÜÐUSSS”QÝÐ•P\ÐLPTSQ”QÝÑP”\ÐUVSS”QÐÝÐ•PÜÐLPXÓQPPÝÐÌP\ÐSQSSPÝÐLYÜÐ]RSQQÝÐÌ]ÜÐSTSSQPÝÐL”\Ð]USQQÐÝÐÌ™ÜÐSXÓSRÝÐŒP\ÐNPPSRPÝÑT\ÐYRSTPÐÝÐŒ]ÜÐNPSSRQPÝÑ\ÐYUSTQÝÐŒ™ÜÐNPVSRRÝÑÜÐP]ÐSPPSP‘PQYÝÐP]ÓSPPSQQPQ”]ÐP]ÖSPPSRPQÐ]ÐP]ÚÓPPSRÑPQÝÝÐP]ÝÓPPSS‘PQÝÐP]ÎPRSPQPÑTLYÝÒSRSQPÑLYÝÕSRSQÑPÑÌYÝÙÓRSR‘PÑÙÌYÝÜÓRSSQPÑLYÝÍRSTPÑPLYÞSRSTÑPÑ]ÌYÞSRSU‘PÑ™ÌYÞÓRSVQPÑÔLYÞÓRSX‘PÑLYÞRSYQPÑÌT]ÐSQSP‘P‘YÌT]ÓSQSQQP‘”LT]ÖSQSRP‘ÐLT]ÚÓQSRÑP‘ÝÌT]ÝÓQSS‘P‘ÌT]ÎQSTQP‘TLT^SQSUP‘LT^SQSUÑP‘ÌT^ÓQSV‘P‘ÙÌT^ÓQSXÑP‘LT^QSY‘QPL]ÝÑSSSPÑQ]Ì]ÝÔSSSQ‘Q™Ì]ÝØÓSSRQQÔL]ÝÛÓSSSQL]ÝÌSSSÑQÌ]ÞSSST‘QYÌ]ÞSSSUQQ”L]ÞSSSVQÐL]ÞÓSSXQQÝÌ]ÞÓSSYQÌ]ÞPÓPQPZTLR]ÒSPÓQPZLR]ÕSPÓQÑPZÌR]ÙÓPÓR‘PZÙÌR]ÜÓPÓSQPZ‘LR]ÍPÓTPZ‘PLR^SPÓTÑPZ‘]ÌR^SPÓU‘PZ‘™ÌR^ÓPÓVQPZ‘ÔLR^ÓPÓX‘PZ’LR^PÓYQPÚPYÐ\PÐTPQÐPPPPYPPQÙÐPPRÙÙÑPP™ÐPPPQÙÔPPP›ÐPPPÛÒPPVPPPPPÖQPPPUPPPP\PÐTPQÐPPPPØPPPQÐPPPÐ^––KÐPPP\ÒšÔÐPUPPPPÛÒPPVPPPPRÝÑPPPTPPPJÔRPTY^žYÐS]›ÐÐQRÜÎÐPÍZÊÝÒPPPTPPPRPPTPKÐRPPPTPP™ÐTPPVPKÐRPPPTPQPYÐP™ÐKÐRPPPYÐQPPYÐPÐPKÐRPPPYÐQPPÐPRPPKÔRPPPYÐRPPÐPPPP‹ÔRPPPÐPYÐPPÐTPQKÔRPPPÐPPYÑPÐTPT\^RTPQÍPPPZPPPPTPPPRÜÚQPPPPPPSPPPPLPPPÜ’ZPX™ÐPPQPPPUÐPPP\^RTPQÍPPPZPPPPSÐPPPÒ[ÑPPPPPPRPPPPMPPQÐ^PXÐPPQ˜ÐPPPTÐPPPLÓTPQÎPPPZÐPPPR™ÐPPRœÙQPPPPPQÔPPPP’PPPPXžP›X’ž˜QPPQ[ZPPÔPPPPSPÑPPPPPZ]ÐPPPUPPPPQZPXÐPPRPPPPTÐPPPP]ÒTPQÎPPPŒPPPQ™ÐPPSYØ‘PPÐPPPZ™ÐPPP’PPPQQÞPXÐPPPQÛÐPPPTPPP^PœÔPRPPPPžPPPPRÐPPSYØ‘PPÐPPPYÔPPPQÐPPQQÞPXÐPPPRPPPP]PPP^PœÔPRPPPPÐPPPSÔPPPSYØ‘PPÐPPPXTPPPQÐPPPP‘ÔPXÔPPPSRPPPPMÐPPPPTšÔPRPPPQÐPPPRÔPPPPQV‘PPžPPPQÝÑPPPYÐPPPP‘ÔPXÔPPPPœÐPPTPPPPPTšÔPRPPPP[PTPPQÐPPPQV‘PPžPPPR”QPPP”PPPPP‘ÔPXÔPPPP™ÐPPVPPPPTšÔPRPPPPVTPPQPPPR››V‘ÛVžPÖVŒR›Ö•ÍØÌÔšÛ”PPPQ^PQÔPPPQ\‘PPžPPPT]ÐPPPÚÐPPP”RÞPXÔPPPQYÐPPPSÐPPPUPÜÔPRPPPP“PPPQÐPPQ\‘PPžPPPUÝÐPPQPPPP”RÞPXÔPPPRPPPPUÐPPPUPÜÔPRPPPQPPPPQÐPPRÙÙÑPP™ÐPPPTYÐPP“PPPPš˜Œ”›QÞ›YPÐŒQÒ›Q]UÔ[’PQÐPPPRÙÙÑPP™ÐPPPTÙÙÐPPZÐPPPœ›S˜›“œÌÔ››”YÖ[[QÓ™ÍLÝÑ[’PQÐPPRÙÙÑPP™ÐPPPTYÐPPUPPPPSPXYÐPPRRPPPPTPPPPÞMPQÛÐPPPŒPPPUÐPPP\ÝQPPœPPPPYÐPPPÜÐPPPSPXYÐPPQÕPPPPUPPPPÞMPQÛÐPPPPPPPQPPPP\ÝQPPœPPPPUPPPP‘PPPPSPXYÐPPQPPP\PPPPÞMPQÛÐPPPLPPPPQPPPP\ÝQPPœPPPPRÙÐPPPÜÐPPPSPXYÐPPPÚÐPPP\PPP\PÐTPQÐPPPPŒÐÐPPP™ÐPPRÙÙÑPP™ÐPPPY”YÐPP“PPPPÛÒPPVPPPPRURPPPTÐPPP\PÐTPQÐPPPPÐÐÐPPQÐPPQXÙÑPP™ÐPPPZÝÐPPPZÐPPPPPQÐRPPPPÐPPPZP”RRÐTÐŒÐPPPYÝÐPPR]ÐPPPÔ[ÐQPYÐPPRRPPPPÒÐPPPZÐPPPRYÐPPPÑPPPPZ™ÐPPR™ÐTPŒYÐPPYÖPPPRZÐPPPÕÐQ]ÙPPRSÐPPPÓPPPZÔP‘RPPPPÐÙÐPPZ]ÐPPRÐPPPÒYÐPPZPPPRNPPPÔTPQPYPPPRQPPPÓÓPQ”YÜP“RPPPÑPPPZ’PPPR‘PTŒ”PPPYÚÐPPR\PPPPÔTPPPZQPPPRTPPPÓÙÐPPZÒPPRPPPÐÐPPZVPPPR•]ÐUPŒÝÐPPYÎPPRLPPPÔ˜ÐQYÙÐPPRSPPPÓÐPPZÓPPPRZPPPÑ]ÐPPZPPR]ÐTPŒRPPPYÔÐPPR[ÝÐUÐÓPQ]ÙPPPRSYÐPPÓTPPPZÓP‘RYÐPPÐÒPPPZZÐPPRYÐPPÒRPPPZÐPPRMPPPPÔXÐQPYPPPRQÙÐPPÒ”PPP[P”RYÐPPÑÐPPZ•PPPR‘]ÐTÐŒ›ÐPPYÜPPPR]PPPÔ[ÐPPZRÐPPRTÙÐPPÔPPPZÑPR™ÐPPÐ–PPPYÐPQPRS]ÐUŒÖPPPYÌPPR^PPPÔNQTYPPPRR™ÐPPÒÝÐPPZÑÐPPRZÐPPÑVPPPZœÐPPRÔPTPŒMPPYÙPPPR[PPPÕÓPQY
ÐPPRTÐPPÓÐPPZØP’R™ÐPPÐÍPPZNPPR‘ÐPPÒMPPZÐPPRKÐPPPÔPPVPYPPRQTPPPÒSPQ”YÙP’RÔPPPÑPPPZÐPPRÙÐTPŒ‘PPPYÚPPR[ÙÐPPÔQPPPZPPPRTTPPPÓÒPPPZÑÐPRÔPPPÐšÐPPZTÐPPR“ÝÐUŒÚÐPPYÍPPPRLÐPPÔ‘PQTYPPRRÔPPPÓPPPZÒPPRZTPPPÑZÐPPZžPPPRPTPŒUPPPYÕPPRPYÑTPÐÜÐQ]ÙPPPRS”PPPÓ[ÐPPZÓP‘R”PPPÐÕPPPZ\PPPR”PPPÒUPPPZPPRM™ÐPPÔYÐQPYPPRRPPPÒ›ÐPP[P”R”PPPÑPPZ˜PPPR‘ÐTÐŒŒPPYÝPPR]YÐPPÔLPPZSPPRUPPPÔÐPPZÑPR]ÐPPÐ“PPPZ‘P•RR]ÐUŒÓPPPYÞPPR^ÐPPÔ\ÐQTYPPRR]ÐPPÒÖPPPZÑPPRYÝÐPPÑSPPPZ›PPPRÐTPŒ\ÐPPYØPPR[ÐPPÕSPQYÐPPRSÝÐPPÓ–PPPZÕP’R]ÐPPÐÜÐPPZLPPRÝÐPPÒ\ÐPPZPPRNYÐPPÔUPQPYPPRQÐPPÐPPTPYÞP“RÐPPÑÐPPZ“ÐPPR‘ÐTŒ˜ÐPPYÛPPR\™ÐPPÔXÐPPZRPPRTÐPPÓÍPPZÒPRÐPPÐŽPPZYPPPR–]ÐUPŒÎPPYËÐPPRLÙÐPPÔœÐQYÙPPRSÐPPÓPPZÔPPRZÐPPÑNPPZŠÐPPRPP™ÐŒPPPPYÔPPPRXÝÐUPÐŽQYÙÐPPRSPPPPÓQPPPZÒÐPRPPPPÐÐPPPZZPPRPPPPÒPPPPZPPPRMPPPÔVPQPYPPPRQÐPPPÒ‘PPPZÍÐP“RPPPPÑÐPPZ”PPR‘TPTŒ™ÐPPYÛÐPPR\ÔPPPÔYÐPPZRPPPRTÐPPPÔPPPZÑPPRPPPÐ”PPPZšP•RRÝÐUŒÔPPPYÌPPR^TPPPÔLQTYÐPPRRPPPÒÚÐPPZÑPPPRZPPPÑTPPPZœPPRÐPTPŒ]ÐPPYØÐPPR[TPPPÕ“PQYPPRTPPPÓšÐPPZÖP’RPPPÐÝÐPPZMPPPR‘PPPÒ]ÐPPZPPPRJÔPPPÔSPQPYÐPPRQYÐPPÒÓPQ”YÚP“RÙÐPPÑPPPZ‘PPRÝÐTŒ’PPPYÚPPPR\PPPÔRPPPZPÐPPRTYÐPPÓÕPPPZÒPRÙÐPPÐ›ÐPPZUPPR”]ÐUPŒÛÐPPYÍPPRLTPPPÔ“PQYÙPPPRRÙÐPPÓPPPZÒÐPPRZYÐPPÑ[ÐPPZŒPPPR”PTPŒVPPPYÕÐPPRPPPPÑPQ]ÙPPRS™ÐPPÓLPPZÔP‘R™ÐPPÐÖPPPZ]PPR™ÐPPÒVPPPZÐPPRMÔPPPÔZÐQPYPPPRRÐPPÒŒPP[P”R™ÐPPÑPPZ™PPR‘ÝÐTÐŒPPYÝPPPR]”PPPÔMPPZSÐPPRUÐPPÔPPZÐPQÐRTPPPÐ‘PPPZQP•RRÐTÐŒÑPPPYÞPPR]ÝÐPPÔ[ÐQPYPPRRTPPPÒÓPPPZÐPPRYÔPPPÑQPPPZšPPR™ÐTPŒZÐPPYÖPPRZÝÐPPÕÐQ]ÙPPPRSÔPPPÓ“PPPZÔP‘RTPPPÐÚÐPPZ^PPRÔPPPÒZÐPPZPPRNÐPPÔTPQPYPPRQ”PPPÐRP‘PYÜP“RPPPÑPPPZ“PPR‘PTŒ•PPPYÛPPR\]ÐPPÔUPPPZQPPRT”PPPÓÜÐPPZÒPPRPPPÐŒPPZXPPR•]ÐUPŒÌPPYÎPPPRLÐPPÔ˜ÐQYÙPPRSPPPÓÐPPZÓPPRZ”PPPÑLPPZÐPPR]ÐTPŒSPPPYÕPPR]ÝÐUÐÓPQ]ÙPPRS]ÐPPÓXÐPPZÓP‘R]ÐPPÐÓPPPZ[PPR]ÐPPÒSPPPZPPRM]ÐPPÔXÐQPYPPRQÝÐPPÒ˜ÐPP[P”R]ÐPPÑÐPPZ–PPR‘]ÐTÐŒœÐPPYÜPPR]ÐPPÔ\ÐPPZSPPRTÝÐPPÔÐPPZÑPRÐPPÐ˜ÐPPYÐPQPRS]ÐUŒØÐPPYÌÐPPR^ÐPPÔNQTYPPRRÐPPÒÎPPZÒPPRZÐPPÑXÐPPZPPRÔPTPŒNPPYÙPPR[ÐPPÕÓPQYÐPPRTÐPPÓŽPPZØP’RÐPPÐÎPPZKÐPPR‘ÐPPÒNPPZPPRKÝÐPPÔQPQPUPT˜Ñ‘TPU”QTQÝÕQP‘QTTV•QPQ”UP”PŒ]ÐTP”QPÑÐUZP”QTÐXÐ”ZÐQYÕPÐ›Ñ™ÔPUÐ”PPTPUPÐPQ™ÔQV”šÐQ]ÕP‘ÐœÑÐT”QQÑÔUšP•QUÐY”TPQPUP^Ñ“TPUP”Q]ÒUSP’QT]ØP˜ÑPQ™ÕPPQPQ”žPTPQÐPPPQÐÐPQTPPPQXÙÑPP™ÐPPP]ÐXÐPP‘PPPP’PPVPPPPSZÒPPUPPPPTžPTPQÐPPPQÐÐPQÐPPPQXÙÑPP™ÐPPPUTYÐPP™ÐPPP’PPVPPPPSŒPPVPPPPTžPTPQÐPPPP‘ÐPPRPPPPQ[ÔšÞ•‘U™”U^UY”ÕMUÔU^”‘ŽQTÕ“•TUMQ•ŽUUQÔU’™”U’”ÕYÐPLÖTÐPÛÐPPP’PPVPPPPPYÒPPPZPPPTžPTPQÐPPPPYYÐPPÔPPPQXÙÑPP™ÐPPPRTRPPPZÐPPP’PPVPPPPRRPÐPPZÐPPPTžPTPQÐPPPPÔÐYÐPRÐPPPQXÙÑPP™ÐPPPMÙÒPPPÔPPPP’PPVPPPPTÐPP[PPPTžPTPQÐPPPP–P]ÐPRTPPPQXÙÑPP™ÐPPPVPTPPQTPPPPVUÌ[QÎLYÐ–šPšXŒÕV’PPQXÙÑPP™ÐPPPZTTPPPÛÐPPPš˜ŒŒ]QÎLYÐ–šPšXŒÕV’PPQXÙÑPP™ÐPPP]ÙÔPPPÛÐPPP’PPVPPPPPÔQÐPP[PPPTžPTPQÐPPPPšÐ™ÐPS]ÐPPQXÙÑPP™ÐPPPMÖPPQPPPP’PPVPPPPSÒQÐPP[PPPTžPTPQÐPPPQ™ÐPRÐPPQXÙÑPP™ÐPPP[™ÖPPPÎPPP’PPVPPPPRØÑÐPPMÐPPPTžPTPQÐPPPPÌP™ÐPSÝÐPPQXÙÑPP™ÐPPP]VPPPÍPPP’PPVPPPPSSQÐPPMÐPPPTžPTPQÐPPPQ™ÐPSÐPPQXÙÑPP™ÐPPPZÝÖPPPÕPPPPšÌÓ›Û”œŒÖ›Qœ‘ÕšÓÚPž–•ÞSRŒVšM\ÌN[–ŒTÙÜRR›‘Ö]V[•›S^šYÜQRQ“›‘ÖM“Ûš‘Ôœ›XÛÒÔPPXÝÒTPQØÐPPP]PPPPÔPPPRPÑPP›PPPZPPPPQPPPPžZPVÐPPRYÐPPP[ÐPPPXÝÒTPQØÐPPPÐPPPTPPPRPÑPP›PPPYÔPPPQÐPPPžZPVÐPPQNPPPYPPPTÔ]ÔPQØÐPPPTTPPR]ÐPPQZÓQPP›PPPQYÑPPPÓPPPP’‘PVÐPPP’PPPVPPPPTÔ]ÔPQØÐPPPVTPPSPPPQZÓQPP›PPPQÔQPPPšÐPPP’‘PVÐPPQPPPTPPPXUÍÖ[NLX›TžPPPTÔ]ÔPQØÐPPP’PTPPSÙÐPPQZÓQPP›PPP]PPPQPPPP’‘PVÐPPSPPPPZÐPPPTÔ]ÔPQØÐPPPÌPPPRÔPPPQZÓQPP›PPPUÝÐPPPZÐPPP’‘PVÐPPQÔPPPP]PPPTÔ]ÔPQØÐPPPšÐPPPRPPPPQÑž˜Ì•žYÛ˜šP›VUÛÖ•ÔM’QÌ^–žM[›Tž–ÙÙÛÒŒ]ÝÒžZÐPPP’PPVPPPPR’RPPRPPPTžPTPQÐPPPPÒÔPPR]ÐPPPSPPPQPVPPÐRPPZÐPÙÐSPLQÐTP“PQÐXPŽR]Ð\QPSÝÐ‘Q“PV]ÐžRSP[ÝÑSÓPPYÑPPPPPQPTQPTQPT‘T‘T‘ZTÑZU^UQ”UQ”•U‘”“žYÐPPRPP]ÐQPPUPPÐRPLQTPVPÑPSTPQÑPYÔQPQP™ÔQPYÑQTTP™ÑRPT]Ð‘PQVPTÐP“PQPUÐPPPPPQPTQP‘T‘ZU^UQ”•UÑšÖÐ™Ö‘Ô›ØQÞØÒŒQPPPSZÒQPPœPPPZ]ÐPPP˜ÐPPQÐPXTPPPRMPPPUPPP^TYÔPQÚÐPPPÛPPPPQPPPSZÒQPPœPPP\ÝÐPPPZÐPPQÐPXTPPPSÐPPPVPPPP^TYÔPQÚÐPPPÍPPPQ]ÐPPSZÒQPPœPPPNPPPPZÐPPQÐPXTPPPTPPPPSÐPPP^TYÔPQÚÐPPQPPPPQPPPSZÒQPPœPPPVÐPPP›ÐPPQÐPXTPPPQÚÐPPPSPPP^TYÔPQÚÐPPPLÐPPPQPŽS™’ÐP]P‘QPPPQ
ÐYÐPXTÑTPQÑPPPPÌPPPQÔPPPQÚÚPPšPPPYÐPPQPPPœ›–š‘ÛÒRœ[UYÖ›N^RPPPPPž\ÑYÐTPPPXTÑTPQÑPPPPÐÐTPPQTPPPPQPTQPÐYÓQVRÐZÒÐÝÝÓ‘ÎQPPPPP’PPPPUPPPPQ™ÐPPP™ÐPPPXÐPPPRPPPPPÙÐPPP]ÐPPPTPPPPRPPPPPPPTPPPPRPPPPQPPPPPÐPPPPPPPPYÐPPPTPPPPRPPPPPPPTPPTQPYÒQ]ÔQP”XÒPÔ[ÓLÑPPPPZPPPR”PPPPØÐPPP\PPPRÝÐPPPÎPPP^PPPSÝÐPPQSPPPP•PPPV]ÐPPRSPPPPQTPPP]ÒPPPSQPPPQÐPPP^PPPSYÐPPQPPPPMPPPSPPTPPTQPYÒQ]ÔQÐÙÒÙÜÓQMPPPPPTÐPPPQPPPP–PPPPVPPPPRPPPPÐPPPP[ÐPPPSPPPPQPPPPPÐPPPPPPQPPPPPÐPPPPPPPPYÐPPPTPPPPRPPPPQPPPPPÐPPPPPPQPPTQPTRPÐ]ÓQPURÐZÒÐÝÝÓ‘ÎPPPPR]ÐPPPÕPPPP[PPPRÔPPPPÜÐPPP]PPPS]ÐPPQÐPPP‘PPPU]ÐPPQÓPPPPÑPPPP]ÑPPPSPÐPPQPPP]ÙÐPPSTPPPQPPPPLPPPSÐPPPQPQPR™ÐPPPŒPPP[PPPPR™ÐPPPÖPPPPÝÍPL]RTPTQPPVPT
ÓTPPSPPPPQPPPPPTPPPPRPPPPQPPPPPPPPQPPPPPÐPPPP]ÐPPPTPPPPPPPPPYÐPPPSPPPPQPPPPPTPPPPRPPPPQPPPPPPPPQPPPPPÐPPPP]ÐPPPTPPPPPPPPPYÐPPPZÐPPPPPPPPP]ÐPPPXÐPPPSÐPPPPPPPPPTPPPQ–^PPPPPPS–š‘TQ–^PMÓTPPPPPQV^PQÐPPP’PPPPUPPPPQÐPPP˜ÐPPPVPPPPQ™ÐPPP–PPPP›Ô”‘PYTR[‘TPÙ”‘P\LTQ‘TQÔ”‘PL‘UTPLPPPTPPPQPPPPPPPPSPPPQPPPP˜ÐPPPVPPPPQÝÐPPP–PPPPVPPPPQ]ÐPPP’PPPPTÐPPPQPPPP[ÐPPQ‘PL‘ÝÔSÛÑTQX‘PQŒŒPÒTP]X”‘PT•ÌQŒ]TP”‘PZ›LRÖTPÍX”‘P^LŒSŒ]TQX”‘PPÔPPPPPPPPPQPPPPÐPPPMPPPPPPPPPPPPSLZ‘TPPPPPPL[STS›‘TQÖ^PPPPPPSÍZ‘TPQPPPP]ÐPPPTPPPPQPPPPÐPPS‘TPÍ–^P]•ÓTSQš‘TQÖ^PP]ÐPPPSPPPPQPPPPP”PPPPXÐPPPÌÖ^P][STSZ‘TQ–^P^STPZÐPPPPPPPPP]ÐPPPXÐPPPSÐPPPPPPPPPTPPPQ–^PPPPPPS–š‘TQ–^PMÓTPPPPPQV^PP]ÐPPPTPPPPQPPPPPPPPSPPPPQPPPPP]ÐPPPSPPPPQPPPP]ÐPPPSPPPPRPPPPÐPPPPTPPPPQPPPP]ÐPPRÙÕQYÐÜ‘’P\žTÐSUQYÐÌ‘’P]T”TÐSQYÑQ’P]ÞTÐSVUQYÑ‘’P^”TÐS“UQYÑ‘’PLÞTÐSÒUQYÐRPPPPP”PPPP\ÐPPPPPPPPP”PPPPXÐPPPRPPPPÔPPPPUPPPPTPPPQÐPPPZÐPPPYPPPPQÝÐPPPVPPPPRPPPPÐPPPXÐPPQPPPÐTÐPYØ‘YÐPPPPPP”ÐTÐP[ÙÑYÐT’P’PQÚPTÐPÓYÑYÐ[ÒP’PSÔÐTÐQXÙÑYÐ”RP’PXšPTÐRZÙÑYÐÔP’P[PTÐRŒÑYÐQPPPPÝÐPPPPPPPPQÐPPPPÐPPPUPPPPRPPPP™ÐPPPVPPPPRPPPQPPPPVPPPPQPPPPQPPPP]ÐPPPRPPPPÐPPPPZÐPPPPRP’PPÐœÔÐPPPPPPÛÒšPPÚPTÐPœØ‘YÐXRP’P\šVTÐS[QYÐÍ’šP]ÔÖTÐSLQYÐQQÞPLVTÐSŽQYÑ’šPNPÖTÐTÛQYÐQPPPPPÝÐPPPPPPPPQPPPPPPPPPUPPPPRPPPPÝÐPPPXÐPPPQPPPPÙÐPPP[ÐTVžšÞYÐS]ÛÐPPPQQÞPPÐœÔÐPPPPPPUÞPQžÔÐPœØ‘YÐYÑÞPRžÔÐQX‘YÐMQÞPTœÔÐQVX‘YÐŽSÕÐP]ŒP[X‘YÐRPPPPPPPPPSPPPPRPPPQÐPPPPPPPPQPPPP^•ÓTPPPPPQÖ^PL•ÓTSÐš‘TPPPPPPMÛSTPSPPPPQPPPPPPPPUPPPPRPPP]“TS‘TPÎV^P]ÕÓTSVš‘TPSPPPQTPPPPPPPPYPPPPPÝÐPPP]ÐPPPVPPPQÐPPPPœÐPPPUÐPPPQÐPPPP“PPPPTÐPPPQYÐPPPLPPPRÐPPP^LÔSšÑTQ‘PJÕÝÔP™TPZX”‘PSLQUTP™”‘PYQÌRM]TPÛX”‘P]UÌS]TQ”‘PM›LPQPPPPPPPPPP]ÐPPPSPPPPPÐPPPPPPPPPTPPPPPPPPPPPPPPSPPPPPPPPPYÐPPPPPPPPQPPPPPYÐPPPPPPPPQÐPPPPYÐPPPTPPPPPPPPPPÐPPPPRPPPPQPPPPPPPPPSPPPPQPPPP]ÐPPPPPPPPPÐPPPP”PPPPUPPPPPPPPPP]ÐPPPSPPPPQPPPPPPPPPQPTY•žYÐSÓPPPPQPPPPYÐPPPSPPPPPPPPPP]ÐPPPSPPPPPPPP^ŒSZQTQS’PM›MS^QTPÍÞPPPPPPS‘TQXšP]ÎTPPPPPQXšP]˜ÓTSœQTQXšPMÛMQRÍ“[ÐPÍUPŒÍSÓQTQUZPMÌPPPPPQšP]ÓSTSÌ]QTPQPPPQPPPP\ÐPPPSPPPPPPPQÕQYÐš’PX””TÐRÕQYÐÑ’PP”PPPP]ÐPPPSPPPPÝÐPPPTPPPP˜Ñ’PVT”TÐQÌQYÐ’PYÞTÐPSPPPPRPPPPQÐPPPSPPPPRPPPPQÐPPPSPPPPRPPPPQÐPPPQPTVQ^YÐSTSPPPPPPPPPPTPPPPPPPPPPÐQQÙÍœÛÐPÝÚÑPPPPPPPPPPQPTXšœ^YÐSTSPPPPPPPPPPTPPPPPPPPPPÐQRMœÛÐPÝÚÑPPPPPPPPPPQPTY‘^YÐSTSPPPPPPPPPPTPPPPPPPPPPÐQQÔMŽÐPÝÚÑPPPPPPPPPPQPTXZœžYÐSTSPPPPPPPPPPTPPPPPPPPPPÐQRMŽÐPÊÌÐPPPPPPPPPPPPPPPPPPPSPPPPPPPPPYÐPPPPPPPPQPPPPPTPPPPPPPPPQPPPPTPPPPRPPPPPPPPPPPPPPQPPPPPPPPPP]ÐPPPQPPPPPÐPPPPPPPPPTPPPPPPPPPPPPPPSPPPPPPPPPYÐPPPPPPPPQPPPPPTPPPPPPPPPQPPPPTPPPPRPPPPPPPPPPPPPPQPPPPPPPPPP]ÐPPPQPPPPPÐPPPPPPPPPTPPPPPPPPPPPPPPSPPPPPPPPPYÐPPPPPPPPQPPPPPTPPPPPPPPPQPPPPTPPPPRPPPPPPPPPPPPPPQPPPPPPPPPP]ÐPPPQPPPPPÐPPPPPPPPPTPPPPPPPPPPPPPPSPPPPPPPPPYÐPPPPPPPPQPPPPP]ÐPPPTPPPPQPPPPPPPPSPPPPQPPPPP]ÐPPPSPPPPQPPPP]ÐPPPSPPPPRPPPPÐPPPPTPPPPQPPPP]ÐPPRÙÕQYÐÜ‘’P\žTÐSUQYÐÌ‘’P]T”TÐSQYÑQ’P]ÞTÐSVUQYÑ‘’P^”TÐS“UQYÑ‘’PLÞTÐSÒUQYÐQPPPPPPPPSPPPPQPPPPP]ÐPPPTPPPPQPPPP]ÐPPPSPPPPQPPPP]ÐPPPXÐPPPRPPPPPPPPPSPPPPQPPP\P”TÐRÜÕQYÐÝ‘’P\ÚTÐSUQYÐÍQ’P]””TÐSPUQYÑ’P^TÐSZÕQYÑQ’PLTÐSœÕQYÑ‘’PMTÐPYÐPPPQPPPPÝÐPPPPPPPPQPPPPÐPPPZÐPPPRPPPP”PPPP‘PPPPSÐPPPPÔPPPPPPPXPPPP™ÐPPPXÐPPPRPPPPÐPPTÙ‘YÐPRP’PPÐœÔÐPPPPPPQ’P’PPÚPTÐP‘YÑYÐXRP’PR^PTÐPÙÙÑYÐMRP’PTžPTÐQYÑYÐRP’PZTÐTÐRNÑYÐÕÒP’P[”ÐTÐPUPPPPSPPPPPPPPPVPPPPRPPPP”PPPPZÐPPPQÐPPPP™ÐPPPXÐPPPSPPPPP™ÐPPPTPPPPSPPPPQPPPPZÐPPPRPPPPPÔPPPPPYÑYÐRQÞPPPPPPRÙÛQYÐRÒP’PQÞÔÐP›ÙÑYÐÝRšP]ÖTÐSÛQYÑ’šP^”ÖTÐPTX‘YÑšPLÞVTÐSÜÛQYÑšPKÐÖTÐPTPPPPSPPPPPPPPPTPPPPQPPPPP”PPPPXÐPPPSPPPPÐPPPSPPPPRÐPPPPÙÐŒÔÐP\ÞÙÐPPPTX‘YÐRQÞPPPPPPP“X‘YÐVÞPQÞÔÐPÐX‘YÐ[‘ÞPSZÔÐQØ‘YÐNÞPTšÔÐQQÌÐPÍÕQPœÔÐPSPPPPQPPPPP]ÐPPPTPPPPQPPPPPPPPSPPPPQPPPP]ÐPPPSPPPPQPPPPÐPPPYÐPPPQPPPPP]ÐPPPSPPPPÛÑ’P\^TÐRÎQYÐÞQ’P]TÐSÕQYÐÎQ’P]Ð”TÐSSUQYÑÑ’P^T”TÐS]ÕQYÑ’PLžTÐSŽQYÑQ’PP]ÐPPPTPPPPQPPPPPPPPSPPPPQPPPPP]ÐPPPSPPPPQPPPP]ÐPPPSPPPPRPPPPÐPPPPTPPPPQPPPP]ÐPPRÙÕQYÐÜ‘’P\žTÐSUQYÐÌ‘’P]T”TÐSQYÑQ’P]ÞTÐSVUQYÑ‘’P^”TÐS“UQYÑ‘’PLÞTÐSÒUQYÐSÑT‘ZUQ”™ÖPPPPPPPPTPPPPPPPPPPÐPPPPPPPPPSPPPPPPPPPPPPPPPPPPPPÐPPPPPPPPPTPPPPPPPPPP™ÐPPPPPPPPRPPPPPPPPPP]ÐPPPPPPPPQPPPPPPPPPPPPPPPPPPPPRPPPPPPPPPP]ÐPPPPPPPPQPPPPPPPPPPRPPPPPPPPPPPPPPPPPPPQÐPPPPPPPPPYÐPPPPPPPPQPPPPPPPPPTPPPPPPPPPPQPTYšŒžYÐSTSPPPPPPPPPPTPPPPPPPPPPÐQQÖNNÐPÌQPPPPPPPPPPQPPPPPPPPPP]ÐPPPQPPPPPÐPPPPPPPPPTPPPPPPPPPPPPPPSPPPPPPPPPYÐPPPPPPPPQPPPPPTP”’ÐP\Ô]ÐPPPPPPPPPPPPPPPPPPRPTVZYÐSQPPPPPPPPPPQPPPPPPPPPP]ÐPPPQPPPPPÐPPPPPPPPPTPPPPPPPPPPPPPPSPPPPPPPPPYÐPPPPPPPPQPPPPPTPPPPPPPPPQPPPPTPPPPRPPPPPPPPPPPPPPYÐPPPTPPPPQTPPPPNPPPTPPPQYÐPPP‘PPPPSPPPPPÔPPPPPPPPSPPPPÙÐPPPLPPPRÐPPPQPPPP]ÐPPPTPPPQYÐPPPMPPPUÐPPPQPPPP\ÐPPPRPPPPPÔPPPP\ÐPPPSPPPQPPPP]ÐPPPSPPPPQYÐPPPYÐPPPSÐPPPQPPPPNPPPUPPPPÝÐPPP\ÐPPPSPPPPÝÐPPP[ÐPPPQPPPQPPPS’QYÐÎÐ’P^‘YÔÐSŒRQYÑÔÐ’PJÌÔÐPLR‘YÐYTÔ’PRÚÚÔÐQ’‘YÐ‘Ô’PUÚÔÐQš‘YÐšÔÐ’PV•ZÔÐR’‘YÐŠÔÔ’PZŒÔÐRÑ’‘YÐÝ”Ô’P^ZÔÐS‘’‘YÑÔÔ’PMQZÔÐSÌR‘YÑÔ’PPLÔÐP’ÑYÐXÔÚPRÑ[ÔÐQÑYÐÔÚPUQ[ÔÐQžÑYÐœ”ÚPYšÛÔÐR[ÑYÐÕTÚP[Õ[ÔÐRÞÑYÐÌ”ÚP]LÔÐPPPPPTPPPQYÐPPPPPPPTPPPPQ]ÐPPP’PPPPSPPPQÐPPP•PPPPSPPPPPÝÐPPP•PPPPUPPPQÐPPPMPPPUPPPR™ÐPPQÐPPPVPPPQÐPPP]ÐPPPRPPPPÙÐPPPPPPPVPPPQÐPPPMPPPSPPPQPPPPYÐPPPXPPPQÐPPPPPPPUÐPPPQ”PPPP\ÐPPPUÐPPPQPPPP\ÐPPPSPPPQ]ÐPPP’‘YÐZT^PSLTÐQU‘YÐ•”^PV•STÐRYÐÒÔ^P[TÐRÕ‘YÐÍ”^P^ÓTÐS‘‘YÑT^PJÌTÐP\QYÐVT’PRÌTÐQ‘‘QYÐÒ”’P[ÚÔTÐSQYÑ”’P^šÔTÐSšQYÑÔ’PKÌTÐPLQ‘YÐX””’PRÑUTÐQ‘YÐ‘T”’PVTÐQÌQ‘YÐŽT”’PZÌTÐRÚ‘YÐÞ””’P^UUTÐS–‘‘YÑ”’PMÑUTÐPYÐPPPTPPPPQTPPPPNPPPTPPPQYÐPPP‘PPPPSPPPPPÔPPPPPPPPSPPPPÙÐPPPLPPPRÐPPPQPPPP]ÐPPPTPPPQYÐPPPMPPPUÐPPPQPPPP\ÐPPPRPPPPPÔPPPP\ÐPPPSPPPQPPPP]ÐPPPSPPPPQYÐPPPYÐPPPSÐPPPQPPPPNPPPUPPPPÝÐPPP\ÐPPPSPPPPÝÐPPP[ÐPPPQPPPQPPPS’QYÐÎÐ’P^‘YÔÐSŒRQYÑÔÐ’PJÌÔÐPLR‘YÐYTÔ’PRÚÚÔÐQ’‘YÐ‘Ô’PUÚÔÐQš‘YÐšÔÐ’PV•ZÔÐR’‘YÐŠÔÔ’PZŒÔÐRÑ’‘YÐÝ”Ô’P^ZÔÐS‘’‘YÑÔÔ’PMQZÔÐSÌR‘YÑÔ’PPLÔÐP’ÑYÐXÔÚPRÑ[ÔÐQÑYÐÔÚPUQ[ÔÐQžÑYÐœ”ÚPYšÛÔÐR[ÑYÐÕTÚP[Õ[ÔÐRÞÑYÐÌ”ÚP]LÔÐPYÐPPPTPPPPQTPPPPNPPPTPPPQYÐPPP‘PPPPSPPPPPÔPPPPPPPPSPPPPÙÐPPPLPPPRÐPPPQPPPP]ÐPPPTPPPQYÐPPPMPPPUÐPPPQPPPP\ÐPPPRPPPPPÔPPPP\ÐPPPSPPPQPPPP]ÐPPPSPPPPQYÐPPPYÐPPPSÐPPPQPPPPNPPPUPPPPÝÐPPP\ÐPPPSPPPPÝÐPPP[ÐPPPQPPPQPPPS’QYÐÎÐ’P^‘YÔÐSŒRQYÑÔÐ’PJÌÔÐPLR‘YÐYTÔ’PRÚÚÔÐQ’‘YÐ‘Ô’PUÚÔÐQš‘YÐšÔÐ’PV•ZÔÐR’‘YÐŠÔÔ’PZŒÔÐRÑ’‘YÐÝ”Ô’P^ZÔÐS‘’‘YÑÔÔ’PMQZÔÐSÌR‘YÑÔ’PPLÔÐP’ÑYÐXÔÚPRÑ[ÔÐQÑYÐÔÚPUQ[ÔÐQžÑYÐœ”ÚPYšÛÔÐR[ÑYÐÕTÚP[Õ[ÔÐRÞÑYÐÌ”ÚP]LÔÐSXÐPPQPPPM”PPPSÒPPPQÐPPPMPPPSÕPPPQPPPM™ÐPPSÜÐPPQÐPPPMÝÐPPSÍPPQÐPPP^PPPSUPPPQPPPMYÐPPSVPPPQPPPNYÐPPTPPPQÐPPPJÔPPPTPPQÐPPPLÐPPPRÒPPPPÚPPP\PPPRØÙÐPPÔÐTPPMPPPSÌPPQPPPJÙÐPPTPPPQPPP\YÐPPSÐPPPËÐPPPQPÓPPRÝÐPPPÎPPPP]PPPRÑPPPPÜPPP]]ÐPPR‘[PPÔÒ”PPZÞUPPPR[PPZÒ”PPVTÕPPQÒ[PP•Ò”PPU”ÕPPQÓ[PP”’”PPUžUPPQŒPP˜Ò”PPUÞUPPP[PPUR”PPSÕPPPÝÛPPXÒ”PPPPÕPPQÛPP™R”PPVUPPQ›ÛPP•R”PPXTÕPPQÖ[PP™Ò”PPUPÕPPQÝÛPP›’”PPXPÕPPQÔ[PP›”PPUÔÕPPQ™ÛPP”Ò”PPU^UPPQÜÛPPœR”PPQÐÕPPP]ÛPPÒR”PPZÕPPR]ÛPPÔR”PPYÐÕPPSQPQPPPZÝÓPPSPQPPÚ]ÐP]ÝÓPPSPPPQP]ÐP\ÓPPR™ÑPPÜ]ÐP]SPPPPPQÐ]ÐP]SPPPÚÚPPPšYÐP\ÔPPPQÕZPPPšÒYÐPRPÓPPPÑZPQÐPPPTÐÒPPSPPPPV’YÐP]ÐPPP›ÚPPP‹ÒPPP\ÙÐPPRÐ[PPÙÐPPPQPPPPYÐPPPRPPPPPÔPPPP\ÐPPPQPPPPYÐPPPZÐPPPRPPPPLÑ“TÐS”•YÑU^P]ÌSTÐSYÐÞ•^P[Ñ“TÐRÒ•YÐÜ•^PPÐPPP]ÐPPPRPPPPÔPPPPVPPPPQPPPM‘“TÐSÎUYÑÕ^PP‘”TÐPLUQYÐU’PYÐPœVZ“P]’]ÑPPPPPPPPPPTPPPPPPTÐPPSJÌ
Ì™ÎR”M–Y^‹ØQËØU\ÓUÙÚZ“Ì^˜PÑÚSN\ÔÕØ‘KÍS\ÕÔSÕœÐPPPPPPPPPYÓœÔÕQ‘P]ÐPPPTPPPPQPPPPP™ÐPPRT[ÙÐ‘UMKÐÚÕS‘–Ñ”PV]PQV›PšÑSPVLR
ÐS™\]ÐÌÖXÕPSÛMÐS’“”YÐ’PPPÙ[ÝPPžTÌQ’RØ‘XÐSÙÊÜÑS–RPT“ÝPRžœPÌ›PTVYS˜T“ÔP•ÞšÐ[”MPR]šP[ÊØŒJÐŽÐSËÛÐTPUPQTËÝP\Z]ÐŒ^ŒÍP[“Ð‘ÕØÐ[›VKÐPÌÜVÐÍ’ŒÕPMY]’QMÎQÓÔXÐZÛÒÐT™ÐYœÕŽPÑŒ“QQ™ÐËÑVPNÝPÐÎÐLŽR›ÐMšÙQZÔPRQÊÖPZ›RÐUVÐÓ”QÙÐYÓš‹ÐPÙ•PQÐš‘P^[US[[ØÝÐÍPPXMPPPPPPPPPPPJÞRTÐPPPP]’JÐPPPYÒšÊÑÐPPP™ÕXÞÝÐPPRPÑËÐMPPPPTPÐ[Z™ÐPPPÐR[Ó“™ÐPPPPYšÌPPPÐTÐP]ÑPPPPLÓKÔ“”PPPPPP]Ð•KÐQRNÐPÝÚÐPPPPPPPPPTPY[ØÛNZÙÓ›Û“PÐÑÞ›YVUÙTT”ÙŒP^ØÛNZ––ž–•Ô][šÑ–ŒXÌÔš’]SÕ]SPÐ[Öš™ÞSÕ^•^Q]ÓZ•]U]Z™Ü›™’ŒXÝÖ]Ó’L“‘SY‘ž˜”ÌZXUÍZÖŒ•Q^]SZMUÙÒÑÖšS‘^–L–›šZÐYNLV›––™–›UšžV–RÝÎ]š[^ÙØŒ’š’\‘L]˜›”žVVØUÍ[“ÖÙÎ\›”\ŒÓœ•Ô^Z™ÜÌ’ŒX‘ÜÝ•ÕŒÒRÝÚ˜UÙSÕÜÔÛU›V–››S›XÑÕž’ÝÜÞVš’›
K˜Y™™\‹LUÙX\ÜÙ[X›K˜ÛÛ\[JŠKHLKÌX\Þ[˜È[˜Ý[ÛŠJ^ÚYŠ	OO]›ÚY
\™]\›ˆ	ÙHOO]›ÚY	‰ŠØš™XÝ™Ù]›ÝÝ\SÙŠJOOOSØš™XÝœ›ÝÝ\OÞÛ[Ù[WÛÜ—Ü]™_OYN˜ÛÛœÛÛKØ\›Š\Ú[™È\™XØ]Y\˜[Y]\œÈ›ÜˆH[š]X[^˜][Ûˆ[˜Ý[ÛŽÈ\ÜÈHÚ[™ÛHØš™XÝ[œÝXY
JNÛ]^××Ü›Ý××Î›[‹‹ÜÜ\š×Üœ×Ø™ËšœÈŽž××Ü›Ý××Î›[×ÝØ™×Ñ\œ›Ü—Ì™MNXŒXŒÍØNXLÍÌÎ™[˜Ý[ÛŠK
^Ü™]\›ˆ\œ›ÜŠÞJK
J_K×ÝØ™×××ÝØš[™Ù[—Ø›ÛÛX[—ÙÙ]ØN˜ÌŒMMÍXMÍXÌÌ™[˜Ý[ÛŠJ^Û]]\[ÙˆOOX›ÛÛX[˜ÙN›ÚYÜ™]\›ˆŒŠ
OÌ™™™™™ŽŠÈH]K×ÝØ™×××ÝØš[™Ù[—ÙXY×ÜÝš[™×ÙY™ØÙNYM˜ÍMÎ™[˜Ý[ÛŠK
^Û]ZLŠÞJ
K	—×ÝØš[™Ù[—ÛX[ØË	—×ÝØš[™Ù[—Ü™X[ØÊK]LŽÔÞJ
KœÙ][ÌŠJÍ‹L
KÞJ
KœÙ][ÌŠJÌ‹L
_K×ÝØ™×××ÝØš[™Ù[—Ú[—Í™ØMMÙMMÌÍÌÍŽ™[˜Ý[ÛŠK
^Ü™]\›ˆH[ˆK×ÝØ™×××ÝØš[™Ù[—Ú\×Ù˜[ÞWØÍ™˜YLX˜M™YYŽ™[˜Ý[ÛŠJ^Ü™]\›ˆY_K×ÝØ™×××ÝØš[™Ù[—Ú\×Ù[˜Ý[Û—ÍNŽ™MYXŒYMÍN™[˜Ý[ÛŠJ^Ü™]\›ˆ\[ÙˆOOX[˜Ý[Û˜K×ÝØ™×××ÝØš[™Ù[—Ú\×ÛØš™XÝÍÍXNMÌ™NŽYÎ™[˜Ý[ÛŠJ^Ü™]\›ˆ\[ÙˆOOXØš™XÝ	‰ˆHY_K×ÝØ™×××ÝØš[™Ù[—Ú\×Ý[™Yš[™YØÌØØMÌ˜Ž˜Ž™™[˜Ý[ÛŠJ^Ü™]\›ˆOOO]›ÚYK×ÝØ™×××ÝØš[™Ù[—ÚœÝ˜[ÛÛÜÙWÙ\WÌØMÌ˜YMÍ™M™[˜Ý[ÛŠK
^Ü™]\›ˆOO]K×ÝØ™×××ÝØš[™Ù[—Û[X™\—ÙÙ]ÍÍMÎXXXŒ˜NMŒŒÎ™[˜Ý[ÛŠK
^Û]]\[ÙˆOX[X™\˜Ý›ÚYÔÞJ
KœÙ]›Ø]
JÎŒŠŠOÌ›‹L
KÞJ
KœÙ][ÌŠJÌ\ŒŠŠKL
_K×ÝØ™×××ÝØš[™Ù[—ÜÝš[™×ÙÙ]ÎLMŽMÙ˜Ù˜MÎŒŽ™[˜Ý[ÛŠK
^Û]]\[ÙˆOXÝš[™ØÝ›ÚYÝ˜\ˆ\ŒŠŠOÌšLŠ‹	—×ÝØš[™Ù[—ÛX[ØË	—×ÝØš[™Ù[—Ü™X[ØÊKO]LŽÔÞJ
KœÙ][ÌŠJÍKL
KÞJ
KœÙ][ÌŠJÌ‹L
_K×ÝØ™×××ÝØš[™Ù[—Ý›Ý×ÎY˜ÍÍÍÎXYŽØ˜ÍŽ™[˜Ý[ÛŠK
^Ý›ÝÈ\œ›ÜŠÞJK
J_K×ÝØ™×ØØ[ÍÙŒŽNÌNØ˜ŒÎLÎ™[˜Ý[ÛŠ
^Ü™]\›ˆŒŠ[˜Ý[ÛŠK
^Ü™]\›ˆK˜Ø[

_K\™Ý[Y[Ê_K×ÝØ™×ØÜÜ]\œ˜^WÛ™]Î™[˜Ý[ÛŠJ^Ü™]\›ˆÞK—×ÝÜ˜\
J_K×ÝØ™×ÙÛ™WÍMÙÙNMÍLŽLŽ™[˜Ý[ÛŠJ^Ü™]\›ˆK™Û™_K×ÝØ™×Ù\œ›Ü—ØM™˜LŒ˜NXLXÙÎ™[˜Ý[ÛŠK
^Û]‹ŽÝž^ÛYK]ÛÛœÛÛK™\œ›ÜŠÞJK
J_Yš[˜[^É—×ÝØš[™Ù[—Ùœ™YJ‹‹J__K×ÝØ™×ÙÙ]ÍLÍLY˜ÌMŽ™[˜Ý[ÛŠK
^Ü™]\›ˆVÝŒ_K×ÝØ™×ÙÙ]ÙY˜ÍŽYÌYŽ™[˜Ý[ÛŠ
^Ü™]\›ˆŒŠ[˜Ý[ÛŠK
^Ü™]\›ˆ™Y›XÝ™Ù]
K
_K\™Ý[Y[Ê_K×ÝØ™×ÙÙ]ÙŽMÌ˜ÍŒYMYŽN™[˜Ý[ÛŠ
^Ü™]\›ˆŒŠ[˜Ý[ÛŠK
^Ü™]\›ˆ™Y›XÝ™Ù]
K
_K\™Ý[Y[Ê_K×ÝØ™×ÙÙ]Ý[˜ÚXÚÙYÍÙØ˜X™LÌ™NYM˜MM™[˜Ý[ÛŠK
^Ü™]\›ˆVÝŒ_K×ÝØ™×ÙÙ]ÝÚ]Ü™Y—ÚÙ^WÍL˜ÙŒÌMNNMŽM™[˜Ý[ÛŠK
^Ü™]\›ˆVÝ_K×ÝØ™×ÙÜÜ]\œ˜^WÛ™]Î™[˜Ý[ÛŠJ^Ü™]\›ˆK—×ÝÜ˜\
J_K×ÝØ™×Ú[œÝ[˜Ù[Ù—Ð\œ˜^PY™™\—Ù™ØÌLÌÍØMYLØŒÌØN™[˜Ý[ÛŠJ^Û]Ýž^ÝYH[œÝ[˜Ù[Ùˆ\œ˜^PY™™\ŸXØ]ÚÝHL_\™]\›ˆK×ÝØ™×Ú[œÝ[˜Ù[Ù—ÕZ[\œ˜^WÍŽMŽÙXŒYÌŽ™[˜Ý[ÛŠJ^Û]Ýž^ÝYH[œÝ[˜Ù[ÙˆZ[\œ˜^_XØ]ÚÝHL_\™]\›ˆK×ÝØ™×Ú\Ð\œ˜^WÙŒMÎMXYÌLÎN™[˜Ý[ÛŠJ^Ü™]\›ˆ\œ˜^Kš\Ð\œ˜^JJ_K×ÝØ™×Ú]\˜]Ü—ÙMÙYŒÌNMXLÙMŽ™[˜Ý[ÛŠ
^Ü™]\›ˆÞ[X›Ûš]\˜]ÜŸK×ÝØ™×Û[™ÝÌÌÌ˜ØŽMØÎMÎ™[˜Ý[ÛŠJ^Ü™]\›ˆK›[™ÝK×ÝØ™×Û[™ÝÌYMÌMÎN™ØXLØ™[˜Ý[ÛŠJ^Ü™]\›ˆK›[™ÝK×ÝØ™×Û[™ÝÍ™NŒYYMMØMLÌŽ™[˜Ý[ÛŠJ^Ü™]\›ˆK›[™ÝK×ÝØ™×Û[™ÝØMØNYMÎÍNXYŒYŽ™[˜Ý[ÛŠJ^Ü™]\›ˆK›[™ÝK×ÝØ™×Û[™ÝÙ™˜NLÎ™[˜Ý[ÛŠJ^Ü™]\›ˆK›[™ÝK×ÝØ™×Û™]×ÌŒÙØÌMMXŽŒN™[˜Ý[ÛŠ
^Ü™]\›ˆ\œ›ÜŠ
_K×ÝØ™×Û™]×ÍŽY˜Y˜˜ŒÎLXYÌŽ™[˜Ý[ÛŠ
^Ü™]\›žß_K×ÝØ™×Û™]×ØMMŒÍÎXLLŒM™[˜Ý[ÛŠJ^Ü™]\›ˆ™]ÈZ[\œ˜^JJ_K×ÝØ™×Û™]×ÙŒØÎYŒÎŒÙÎN™[˜Ý[ÛŠ
^Ü™]\›–×_K×ÝØ™×Û™]×Ùœ›ÛWÜÛXÙWÌN™ŒÌÙLLŒ™[˜Ý[ÛŠK
^Ü™]\›ˆ™]ÈZ[\œ˜^JžJK
J_K×ÝØ™×Û™]×ÝÚ]Û[™ÝÌ˜™™˜™LŒÍ˜™ÌÙŽN™[˜Ý[ÛŠJ^Ü™]\›ˆ™]È›Ø]Ì\œ˜^JOŒ
_K×ÝØ™×Û™]×ÝÚ]Û[™ÝÍXLŒŒNLXŽX™™Ž™[˜Ý[ÛŠJ^Ü™]\›ˆ™]ÈZ[Ì\œ˜^JOŒ
_K×ÝØ™×Û™^ÌLLÌ™YŒLÍŽYN™[˜Ý[ÛŠJ^Ü™]\›ˆK›™^K×ÝØ™×Û™^ØŒÍÌLÙXÍÍŒXNY™™™[˜Ý[ÛŠ
^Ü™]\›ˆŒŠ[˜Ý[ÛŠJ^Ü™]\›ˆK›™^

_K\™Ý[Y[Ê_K×ÝØ™×Ü›ÝÝ\\Ù]Ø[ÌÙLYXŽMMMMLŽ™[˜Ý[ÛŠKŠ^ÕZ[\œ˜^Kœ›ÝÝ\KœÙ]˜Ø[
žJK
KŠ_K×ÝØ™×Ü›ÝÝ\\Ù]Ø[ÍÌŽØLØØÌÎ™[˜Ý[ÛŠKŠ^ÕZ[M\œ˜^Kœ›ÝÝ\KœÙ]˜Ø[
[˜Ý[ÛŠK
^Ü™]\›ˆOL

OOO[[K˜ž]S[™ÝOOL
I‰ŠO[™]ÈZ[M\œ˜^J	›Y[[ÜžK˜Y™™\ŠJKJKœÝX˜\œ˜^JKÌ‹KÌŠÝ
_JK
KŠ_K×ÝØ™×Ü›ÝÝ\\Ù]Ø[ÙMŒÍYMŒYLMYXŽ™[˜Ý[ÛŠKŠ^ÕZ[Ì\œ˜^Kœ›ÝÝ\KœÙ]˜Ø[
^JK
KŠ_K×ÝØ™×Ü\ÚÍ˜™˜ÎNL™MXXÌÍØŽ™[˜Ý[ÛŠK
^Ü™]\›ˆKœ\Ú

_K×ÝØ™×ÜÙ]ÍLÍŽX™ØÌNN™[˜Ý[ÛŠKŠ^ÙKœÙ]
^JŠJ_K×ÝØ™×ÜÙ]Í˜™MÍŽÍŽLLÎ™[˜Ý[ÛŠKŠ^ÙVÝO[ŸK×ÝØ™×ÜÙ]Í˜ÍŒŒ™NYNLÎÎ™[˜Ý[ÛŠKŠ^ÙVÝŒO[ŸK×ÝØ™×ÜÙ]ÎXMÍÍL™M˜LMN™[˜Ý[ÛŠKŠ^ÙKœÙ]
Œ
_K×ÝØ™×ÜÙ]ÎYL™Í˜XØŽ™N™[˜Ý[ÛŠ
^Ü™]\›ˆŒŠ[˜Ý[ÛŠKŠ^Ü™]\›ˆ™Y›XÝœÙ]
KŠ_K\™Ý[Y[Ê_K×ÝØ™×ÜÙ]ØNNÎMMMÙMŒÙN™[˜Ý[ÛŠKŠ^ÙKœÙ]
žJŠJ_K×ÝØ™×ÜÙ]Ú[™^ÌÌÎM™M˜ÍYYN™[˜Ý[ÛŠKŠ^ÙVÝŒO[ŒK×ÝØ™×ÜÝXÚ×ÌØŒMÍ˜™ŒÌYMŽ™[˜Ý[ÛŠK
^Û]ZLŠœÝXÚË	—×ÝØš[™Ù[—ÛX[ØË	—×ÝØš[™Ù[—Ü™X[ØÊK]LŽÔÞJ
KœÙ][ÌŠJÍ‹L
KÞJ
KœÙ][ÌŠJÌ‹L
_K×ÝØ™×ÜÝX˜\œ˜^WÌŽNÙ˜ŒÍLY™[˜Ý[ÛŠKŠ^Ü™]\›ˆKœÝX˜\œ˜^JŒŒ
_K×ÝØ™×ÜÝX˜\œ˜^WÍLMØÙŒNLXXŽÌŽ™[˜Ý[ÛŠKŠ^Ü™]\›ˆKœÝX˜\œ˜^JŒŒ
_K×ÝØ™×ÜÝX˜\œ˜^WÙLYNMNŒÙ™™Ž™[˜Ý[ÛŠKŠ^Ü™]\›ˆKœÝX˜\œ˜^JŒŒ
_K×ÝØ™×Ý˜[YWÍÙŒLÍØØÙŽMŽ™[˜Ý[ÛŠJ^Ü™]\›ˆK˜[Y_K×ÝØš[™Ù[—ØØ\ÝÌN™[˜Ý[ÛŠJ^Ü™]\›ˆ_K×ÝØš[™Ù[—ØØ\ÝÌŽ™[˜Ý[ÛŠK
^Ü™]\›ˆžJK
_K×ÝØš[™Ù[—ØØ\ÝÌÎ™[˜Ý[ÛŠK
^Ü™]\›ˆ^JK
_K×ÝØš[™Ù[—ØØ\ÝÌ™[˜Ý[ÛŠK
^Ü™]\›ˆÞJK
_K×ÝØš[™Ù[—ØØ\ÝÌN™[˜Ý[ÛŠJ^Ü™]\›ˆšYÒ[˜\ÕZ[ŠJ_K×ÝØš[™Ù[—Ú[š]Ù^\›œ™Y—ÝX›N™[˜Ý[ÛŠ
^Û]OI—×ÝØš[™Ù[—Ù^\›œ™YœËYK™Ü›ÝÊ
NÙKœÙ]
›ÚY
KKœÙ]

Ì›ÚY
KKœÙ]

ÌK[
KKœÙ]

Ì‹L
KKœÙ]

ÌËLJ___NÊ\[ÙˆOOXÝš[™Ø\[Ùˆ™\]Y\ÝOX[˜Ý[Û˜	‰™H[œÝ[˜Ù[Ùˆ™\]Y\Ý\[ÙˆT“OX[˜Ý[Û˜	‰™H[œÝ[˜Ù[ÙˆT“
I‰ŠOY™]Ú
JJNÛ]Ú[œÝ[˜ÙN›‹[Ù[NœŸOX]ØZ]Š]ØZ]K
NÜ™]\›ˆ[˜Ý[ÛŠK
^Ü™]\›ˆ	YK™^ÜËLQ^OUOPÞO^O[[	—×ÝØš[™Ù[—ÜÝ\

K	J‹Š_JÛ[Ù[WÛÜ—Ü]›LŸJK[ŠOOžÚHLJKÌX
[˜Ý[ÛŠ
HÂ‚KËÈÜ™YÚ[Ûˆ\ÝÜÜ\šË\œËÜÙËÜÜ\š×ÜœËšœÂ‚]˜\ˆÚ[šÑXÛÙ\ˆHÛ\ÜÈÚ[šÑXÛÙ\ˆÂ‚B\Ý]XÈ×ÝÜ˜\
ŠHÂ‚BB\ˆHˆˆÂ‚BBXÛÛœÝØšˆHØš™XÝ˜Ü™X]JÚ[šÑXÛÙ\‹œ›ÝÝ\JNÂ‚BB[Øš‹—×ÝØ™×ÜˆHŽÂ‚BBPÚ[šÑXÛÙ\‘š[˜[^˜][Û‹œ™YÚ\Ý\ŠØš‹Øš‹—×ÝØ™×Ü‹ØšŠNÂ‚BB\™]\›ˆØšŽÂ‚B_B‚BW×Ù\Ý›ÞWÚ[×Ü˜]Ê
HÂ‚BBXÛÛœÝˆH\Ë—×ÝØ™×ÜŽÂ‚BB]\Ë—×ÝØ™×ÜˆHÂ‚BBPÚ[šÑXÛÙ\‘š[˜[^˜][Û‹[œ™YÚ\Ý\Š\ÊNÂ‚BB\™]\›ˆŽÂ‚B_B‚BYœ™YJ
HÂ‚BBXÛÛœÝˆH\Ë—×Ù\Ý›ÞWÚ[×Ü˜]Ê
NÂ‚BB]Ø\ÛK—×ÝØ™×ØÚ[šÙXÛÙ\—Ùœ™YJ‹
NÂ‚B_B‚BKÊŠ‚‚BJˆ™]\›œÈØ[ž_B‚BJ‹Â‚BYš[š\Ú

HÂ‚BBXÛÛœÝˆH\Ë—×Ù\Ý›ÞWÚ[×Ü˜]Ê
NÂ‚BBXÛÛœÝ™]HØ\ÛK˜Ú[šÙXÛÙ\—Ùš[š\Ú
ŠNÂ‚BBZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚BB\™]\›ˆZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌJNÂ‚B_B‚BKÊŠ‚‚BJˆ\˜[HÕZ[\œ˜^_Hž]\Â‚BJ‹Â‚B\\Ú
ž]\ÊHÂ‚BBXÛÛœÝ™]HØ\ÛK˜Ú[šÙXÛÙ\—Ü\Ú
\Ë—×ÝØ™×Ü‹ž]\ÊNÂ‚BBZYˆ
™]ÌWJH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌJNÂ‚B_B‚_NÂ‚ZYˆ
Þ[X›Û™\ÜÜÙJHÚ[šÑXÛÙ\‹œ›ÝÝ\VÔÞ[X›Û™\ÜÜÙWHHÚ[šÑXÛÙ\‹œ›ÝÝ\K™œ™YNÂ‚]˜\ˆÜÜ]\œ˜^HHÛ\ÜÈÜÜ]\œ˜^HÂ‚B\Ý]XÈ×ÝÜ˜\
ŠHÂ‚BB\ˆHˆˆÂ‚BBXÛÛœÝØšˆHØš™XÝ˜Ü™X]JÜÜ]\œ˜^Kœ›ÝÝ\JNÂ‚BB[Øš‹—×ÝØ™×ÜˆHŽÂ‚BBPÜÜ]\œ˜^Qš[˜[^˜][Û‹œ™YÚ\Ý\ŠØš‹Øš‹—×ÝØ™×Ü‹ØšŠNÂ‚BB\™]\›ˆØšŽÂ‚B_B‚BW×Ù\Ý›ÞWÚ[×Ü˜]Ê
HÂ‚BBXÛÛœÝˆH\Ë—×ÝØ™×ÜŽÂ‚BB]\Ë—×ÝØ™×ÜˆHÂ‚BBPÜÜ]\œ˜^Qš[˜[^˜][Û‹[œ™YÚ\Ý\Š\ÊNÂ‚BB\™]\›ˆŽÂ‚B_B‚BYœ™YJ
HÂ‚BBXÛÛœÝˆH\Ë—×Ù\Ý›ÞWÚ[×Ü˜]Ê
NÂ‚BB]Ø\ÛK—×ÝØ™×ØÜÜ]\œ˜^WÙœ™YJ‹
NÂ‚B_B‚BKÊŠ‚‚BJˆ\˜[HÛ[X™\ŸHÙØ˜\ÙB‚BJ‹Â‚BXš]ÛÙ
ÙØ˜\ÙJHÂ‚BB]Ø\ÛK˜ÜÜ]\œ˜^WØš]ÛÙ
\Ë—×ÝØ™×Ü‹ÙØ˜\ÙJNÂ‚B_B‚BKÊŠ‚‚BJˆ™]\›œÈØ›ÛÛX[ŸB‚BJ‹Â‚BZ\×ÛÙ

HÂ‚BB\™]\›ˆØ\ÛK˜ÜÜ]\œ˜^WÚ\×ÛÙ
\Ë—×ÝØ™×ÜŠHOOHÂ‚B_B‚BKÊŠ‚‚BJˆ\˜[HÕZ[\œ˜^_H™Ø˜B‚BJ‹Â‚BZ[š™XÝÜ™Ø˜N
™Ø˜JHÂ‚BB]Ø\ÛK˜ÜÜ]\œ˜^WÚ[š™XÝÜ™Ø˜N
\Ë—×ÝØ™×Ü‹™Ø˜JNÂ‚B_B‚BKÊŠ‚‚BJˆ™]\›œÈÛ[X™\ŸB‚BJ‹Â‚B[[Š
HÂ‚BB\™]\›ˆØ\ÛK˜ÜÜ]\œ˜^WÛ[Š\Ë—×ÝØ™×ÜŠHˆÂ‚B_B‚BKÊŠ‚‚BJˆ\˜[HÛ[X™\ŸHÙØ˜\ÙB‚BJˆ\˜[HØ›ÛÛX[ŸHY\™ÙWÙš[\‚‚BJ‹Â‚B][žWÛÙ
ÙØ˜\ÙKY\™ÙWÙš[\ŠHÂ‚BB]Ø\ÛK˜ÜÜ]\œ˜^WÝ[žWÛÙ
\Ë—×ÝØ™×Ü‹ÙØ˜\ÙKY\™ÙWÙš[\ŠNÂ‚B_B‚BKÊŠ‚‚BJˆ™]\›œÈÛØš™XÝB‚BJ‹Â‚B]×Ù^Ü]Ê
HÂ‚BBXÛÛœÝ™]HØ\ÛK˜ÜÜ]\œ˜^WÝ×Ù^Ü]Ê\Ë—×ÝØ™×ÜŠNÂ‚BBZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚BB\™]\›ˆZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌJNÂ‚B_B‚BKÊŠ‚‚BJˆ™]\›œÈÛØš™XÝB‚BJ‹Â‚B]×Ù^Ü]×ÛÙ

HÂ‚BBXÛÛœÝ™]HØ\ÛK˜ÜÜ]\œ˜^WÝ×Ù^Ü]×ÛÙ
\Ë—×ÝØ™×ÜŠNÂ‚BBZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚BB\™]\›ˆZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌJNÂ‚B_B‚BKÊŠ‚‚BJˆ™]\›œÈÛØš™XÝB‚BJ‹Â‚B]×ÜXÚÙYÜ]Ê
HÂ‚BBXÛÛœÝ™]HØ\ÛK˜ÜÜ]\œ˜^WÝ×ÜXÚÙYÜ]Ê\Ë—×ÝØ™×ÜŠNÂ‚BBZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚BB\™]\›ˆZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌJNÂ‚B_B‚BKÊŠ‚‚BJˆ™]\›œÈÛØš™XÝB‚BJ‹Â‚B]×ÜXÚÙYÜ]×ÛÙ

HÂ‚BBXÛÛœÝ™]HØ\ÛK˜ÜÜ]\œ˜^WÝ×ÜXÚÙYÜ]×ÛÙ
\Ë—×ÝØ™×ÜŠNÂ‚BBZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚BB\™]\›ˆZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌJNÂ‚B_B‚BKÊŠ‚‚BJˆ™]\›œÈÛ[X™\ŸB‚BJ‹Â‚BYÙ]X^ÚYÜ™YJ
HÂ‚BB\™]\›ˆØ\ÛK—×ÝØ™×ÙÙ]ØÜÜ]\œ˜^WÛX^ÚYÜ™YJ\Ë—×ÝØ™×ÜŠHˆÂ‚B_B‚BKÊŠ‚‚BJˆ™]\›œÈÛ[X™\ŸB‚BJ‹Â‚BYÙ][TÜ]Ê
HÂ‚BB\™]\›ˆØ\ÛK—×ÝØ™×ÙÙ]ØÜÜ]\œ˜^WÛ[TÜ]Ê\Ë—×ÝØ™×ÜŠHˆÂ‚B_B‚BKÊŠ‚‚BJˆ\˜[HÛ[X™\ŸH\™Ì‚BJ‹Â‚B\Ù]X^ÚYÜ™YJ\™Ì
HÂ‚BB]Ø\ÛK—×ÝØ™×ÜÙ]ØÜÜ]\œ˜^WÛX^ÚYÜ™YJ\Ë—×ÝØ™×Ü‹\™Ì
NÂ‚B_B‚BKÊŠ‚‚BJˆ\˜[HÛ[X™\ŸH\™Ì‚BJ‹Â‚B\Ù][TÜ]Ê\™Ì
HÂ‚BB]Ø\ÛK—×ÝØ™×ÜÙ]ØÜÜ]\œ˜^WÛ[TÜ]Ê\Ë—×ÝØ™×Ü‹\™Ì
NÂ‚B_B‚_NÂ‚ZYˆ
Þ[X›Û™\ÜÜÙJHÜÜ]\œ˜^Kœ›ÝÝ\VÔÞ[X›Û™\ÜÜÙWHHÜÜ]\œ˜^Kœ›ÝÝ\K™œ™YNÂ‚]˜\ˆÜÜ]\œ˜^HHÛ\ÜÈÜÜ]\œ˜^HÂ‚B\Ý]XÈ×ÝÜ˜\
ŠHÂ‚BB\ˆHˆˆÂ‚BBXÛÛœÝØšˆHØš™XÝ˜Ü™X]JÜÜ]\œ˜^Kœ›ÝÝ\JNÂ‚BB[Øš‹—×ÝØ™×ÜˆHŽÂ‚BBQÜÜ]\œ˜^Qš[˜[^˜][Û‹œ™YÚ\Ý\ŠØš‹Øš‹—×ÝØ™×Ü‹ØšŠNÂ‚BB\™]\›ˆØšŽÂ‚B_B‚BW×Ù\Ý›ÞWÚ[×Ü˜]Ê
HÂ‚BBXÛÛœÝˆH\Ë—×ÝØ™×ÜŽÂ‚BB]\Ë—×ÝØ™×ÜˆHÂ‚BBQÜÜ]\œ˜^Qš[˜[^˜][Û‹[œ™YÚ\Ý\Š\ÊNÂ‚BB\™]\›ˆŽÂ‚B_B‚BYœ™YJ
HÂ‚BBXÛÛœÝˆH\Ë—×Ù\Ý›ÞWÚ[×Ü˜]Ê
NÂ‚BB]Ø\ÛK—×ÝØ™×ÙÜÜ]\œ˜^WÙœ™YJ‹
NÂ‚B_B‚BKÊŠ‚‚BJˆ™]\›œÈÛ[X™\ŸB‚BJ‹Â‚BYÙ]X^ÚYÜ™YJ
HÂ‚BB\™]\›ˆØ\ÛK—×ÝØ™×ÙÙ]ÙÜÜ]\œ˜^WÛX^ÚYÜ™YJ\Ë—×ÝØ™×ÜŠHˆÂ‚B_B‚BKÊŠ‚‚BJˆ™]\›œÈÛ[X™\ŸB‚BJ‹Â‚BYÙ][TÜ]Ê
HÂ‚BB\™]\›ˆØ\ÛK—×ÝØ™×ÙÙ]ÙÜÜ]\œ˜^WÛ[TÜ]Ê\Ë—×ÝØ™×ÜŠHˆÂ‚B_B‚BKÊŠ‚‚BJˆ\˜[HÛ[X™\ŸHÙØ˜\ÙB‚BJ‹Â‚BXš]ÛÙ
ÙØ˜\ÙJHÂ‚BB]Ø\ÛK™ÜÜ]\œ˜^WØš]ÛÙ
\Ë—×ÝØ™×Ü‹ÙØ˜\ÙJNÂ‚B_B‚BKÊŠ‚‚BJˆ\˜[HÑÜÜ]\œ˜^_HÝ\‚‚BJ‹Â‚BXÛÛ˜Ø]
Ý\ŠHÂ‚BBWØ\ÜÙ\Û\ÜÊÝ\‹ÜÜ]\œ˜^JNÂ‚BBXÛÛœÝ™]HØ\ÛK™ÜÜ]\œ˜^WØÛÛ˜Ø]
\Ë—×ÝØ™×Ü‹Ý\‹—×ÝØ™×ÜŠNÂ‚BBZYˆ
™]ÌWJH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌJNÂ‚B_B‚BKÊŠ‚‚BJˆ\˜[HÛ[X™\ŸHX^ÜÚ‚BJˆ\˜[HÛ[X™\ŸHœ˜XÝ[Û˜[Øš]Â‚BJˆ\˜[HÛ[X™\ˆ[HÝ™\œÚ[Û—B‚BJˆ™]\›œÈÕZ[\œ˜^_B‚BJ‹Â‚BY[˜ÛÙWÝ×ÜÜŠX^ÜÚœ˜XÝ[Û˜[Øš]Ë™\œÚ[ÛŠHÂ‚BBXÛÛœÝˆH\Ë—×Ù\Ý›ÞWÚ[×Ü˜]Ê
NÂ‚BBXÛÛœÝ™]HØ\ÛK™ÜÜ]\œ˜^WÙ[˜ÛÙWÝ×ÜÜŠ‹X^ÜÚœ˜XÝ[Û˜[Øš]Ë\ÓZÙS›Û™J™\œÚ[ÛŠHÈŽMMÌŽMÈˆ™\œÚ[Ûˆˆ
NÂ‚BBZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚BB\™]\›ˆZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌJNÂ‚B_B‚BKÊŠ‚‚BJˆ™]\›œÈØ›ÛÛX[ŸB‚BJ‹Â‚BZ\×ÛÙ

HÂ‚BB\™]\›ˆØ\ÛK™ÜÜ]\œ˜^WÚ\×ÛÙ
\Ë—×ÝØ™×ÜŠHOOHÂ‚B_B‚BKÊŠ‚‚BJˆ\˜[HÕZ[\œ˜^_H™Ø˜B‚BJ‹Â‚BZ[š™XÝÜ™Ø˜N
™Ø˜JHÂ‚BB]Ø\ÛK™ÜÜ]\œ˜^WÚ[š™XÝÜ™Ø˜N
\Ë—×ÝØ™×Ü‹™Ø˜JNÂ‚B_B‚BKÊŠ‚‚BJˆ™]\›œÈÛ[X™\ŸB‚BJ‹Â‚B[[Š
HÂ‚BB\™]\›ˆØ\ÛK™ÜÜ]\œ˜^WÛ[Š\Ë—×ÝØ™×ÜŠHˆÂ‚B_B‚BKÊŠ‚‚BJˆ\˜[HÛ[X™\ŸHÙØ˜\ÙB‚BJˆ\˜[HØ›ÛÛX[ŸHY\™ÙWÙš[\‚‚BJ‹Â‚B][žWÛÙ
ÙØ˜\ÙKY\™ÙWÙš[\ŠHÂ‚BB]Ø\ÛK™ÜÜ]\œ˜^WÝ[žWÛÙ
\Ë—×ÝØ™×Ü‹ÙØ˜\ÙKY\™ÙWÙš[\ŠNÂ‚B_B‚BKÊŠ‚‚BJˆ™]\›œÈÛØš™XÝB‚BJ‹Â‚B]×Ù^Ü]Ê
HÂ‚BBXÛÛœÝ™]HØ\ÛK™ÜÜ]\œ˜^WÝ×Ù^Ü]Ê\Ë—×ÝØ™×ÜŠNÂ‚BBZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚BB\™]\›ˆZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌJNÂ‚B_B‚BKÊŠ‚‚BJˆ™]\›œÈÛØš™XÝB‚BJ‹Â‚B]×Ù^Ü]×ÛÙ

HÂ‚BBXÛÛœÝ™]HØ\ÛK™ÜÜ]\œ˜^WÝ×Ù^Ü]×ÛÙ
\Ë—×ÝØ™×ÜŠNÂ‚BBZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚BB\™]\›ˆZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌJNÂ‚B_B‚BKÊŠ‚‚BJˆ\˜[HØ[ž_H[˜ÛÙ[™Â‚BJˆ™]\›œÈÛØš™XÝB‚BJ‹Â‚B]×ÜXÚÙYÜ]Ê[˜ÛÙ[™ÊHÂ‚BBXÛÛœÝ™]HØ\ÛK™ÜÜ]\œ˜^WÝ×ÜXÚÙYÜ]Ê\Ë—×ÝØ™×Ü‹[˜ÛÙ[™ÊNÂ‚BBZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚BB\™]\›ˆZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌJNÂ‚B_B‚BKÊŠ‚‚BJˆ\˜[HØ[ž_H[˜ÛÙ[™Â‚BJˆ™]\›œÈÛØš™XÝB‚BJ‹Â‚B]×ÜXÚÙYÜ]×ÛÙ
[˜ÛÙ[™ÊHÂ‚BBXÛÛœÝ™]HØ\ÛK™ÜÜ]\œ˜^WÝ×ÜXÚÙYÜ]×ÛÙ
\Ë—×ÝØ™×Ü‹[˜ÛÙ[™ÊNÂ‚BBZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚BB\™]\›ˆZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌJNÂ‚B_B‚BKÊŠ‚‚BJˆ\˜[HØ[ž_H˜[œÙ›Ü›B‚BJ‹Â‚B]˜[œÙ›Ü›J˜[œÙ›Ü›JHÂ‚BBXÛÛœÝ™]HØ\ÛK™ÜÜ]\œ˜^WÝ˜[œÙ›Ü›J\Ë—×ÝØ™×Ü‹˜[œÙ›Ü›JNÂ‚BBZYˆ
™]ÌWJH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌJNÂ‚B_B‚BKÊŠ‚‚BJˆ\˜[HÛ[X™\ŸH\™Ì‚BJ‹Â‚B\Ù]X^ÚYÜ™YJ\™Ì
HÂ‚BB]Ø\ÛK—×ÝØ™×ÜÙ]ÙÜÜ]\œ˜^WÛX^ÚYÜ™YJ\Ë—×ÝØ™×Ü‹\™Ì
NÂ‚B_B‚BKÊŠ‚‚BJˆ\˜[HÛ[X™\ŸH\™Ì‚BJ‹Â‚B\Ù][TÜ]Ê\™Ì
HÂ‚BB]Ø\ÛK—×ÝØ™×ÜÙ]ÙÜÜ]\œ˜^WÛ[TÜ]Ê\Ë—×ÝØ™×Ü‹\™Ì
NÂ‚B_B‚_NÂ‚ZYˆ
Þ[X›Û™\ÜÜÙJHÜÜ]\œ˜^Kœ›ÝÝ\VÔÞ[X›Û™\ÜÜÙWHHÜÜ]\œ˜^Kœ›ÝÝ\K™œ™YNÂ‚KÊŠ‚‚Jˆ\˜[HÛ[X™\ŸH[WÜÜ]Â‚Jˆ\˜[HÕZ[Ì\œ˜^_H^B‚Jˆ\˜[HÕZ[Ì\œ˜^_H^‚‚Jˆ\˜[HÛØš™XÝ[[™Yš[™YH^˜B‚Jˆ\˜[HÛ[X™\ŸHÙØ˜\ÙB‚Jˆ\˜[HÕZ[\œ˜^H[HÜ™Ø˜WB‚Jˆ™]\›œÈÛØš™XÝB‚J‹Â‚Y[˜Ý[Ûˆš]ÛÙÙ^Ü]Ê[WÜÜ]Ë^K^‹^˜KÙØ˜\ÙK™Ø˜JHÂ‚BXÛÛœÝ™]HØ\ÛK˜š]ÛÙÙ^Ü]Ê[WÜÜ]Ë^K^‹\ÓZÙS›Û™J^˜JHÈˆYÑ^\›œ™Y•X›L
^˜JKÙØ˜\ÙK\ÓZÙS›Û™J™Ø˜JHÈˆYÑ^\›œ™Y•X›L
™Ø˜JJNÂ‚BZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚B\™]\›ˆZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌJNÂ‚_B‚KÊŠ‚‚Jˆ\˜[HÛ[X™\ŸH[WÜÜ]Â‚Jˆ\˜[HÕZ[Ì\œ˜^_HXÚÙY‚Jˆ\˜[HÛØš™XÝ[[™Yš[™YH^˜B‚Jˆ\˜[HÛ[X™\ŸHÙØ˜\ÙB‚Jˆ\˜[HÕZ[\œ˜^H[[™Yš[™YH™Ø˜B‚Jˆ\˜[HØ[ž_H[˜ÛÙ[™Â‚Jˆ™]\›œÈÛØš™XÝB‚J‹Â‚Y[˜Ý[Ûˆš]ÛÙÜXÚÙYÜ]Ê[WÜÜ]ËXÚÙY^˜KÙØ˜\ÙK™Ø˜K[˜ÛÙ[™ÊHÂ‚BXÛÛœÝ™]HØ\ÛK˜š]ÛÙÜXÚÙYÜ]Ê[WÜÜ]ËXÚÙY\ÓZÙS›Û™J^˜JHÈˆYÑ^\›œ™Y•X›L
^˜JKÙØ˜\ÙK\ÓZÙS›Û™J™Ø˜JHÈˆYÑ^\›œ™Y•X›L
™Ø˜JK[˜ÛÙ[™ÊNÂ‚BZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚B\™]\›ˆZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌJNÂ‚_B‚KÊŠ‚‚Jˆ\˜[HÜÝš[™È[[™Yš[™YHš[WÝ\B‚Jˆ\˜[HÜÝš[™È[[™Yš[™YH]Û˜[YB‚Jˆ\˜[HØ[ž_H[˜ÛÙ[™Â‚Jˆ™]\›œÈÐÚ[šÑXÛÙ\ŸB‚J‹Â‚Y[˜Ý[ÛˆXÛÙWÝ×ØÜÜ]\œ˜^Jš[WÝ\K]Û˜[YK[˜ÛÙ[™ÊHÂ‚B]˜\ˆŒH\ÓZÙS›Û™Jš[WÝ\JHÈˆ\ÜÔÝš[™ÕÕØ\ÛL
š[WÝ\KØ\ÛK—×ÝØš[™Ù[—ÛX[ØËØ\ÛK—×ÝØš[™Ù[—Ü™X[ØÊNÂ‚B]˜\ˆ[ŒHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚B]˜\ˆŒHH\ÓZÙS›Û™J]Û˜[YJHÈˆ\ÜÔÝš[™ÕÕØ\ÛL
]Û˜[YKØ\ÛK—×ÝØš[™Ù[—ÛX[ØËØ\ÛK—×ÝØš[™Ù[—Ü™X[ØÊNÂ‚B]˜\ˆ[ŒHHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BXÛÛœÝ™]HØ\ÛK™XÛÙWÝ×ØÜÜ]\œ˜^JŒ[ŒŒK[ŒK[˜ÛÙ[™ÊNÂ‚BZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚B\™]\›ˆÚ[šÑXÛÙ\‹—×ÝÜ˜\
™]ÌJNÂ‚_B‚KÊŠ‚‚Jˆ\˜[HÜÝš[™È[HÙš[WÝ\WB‚Jˆ\˜[HÜÝš[™È[HÜ]Û˜[YWB‚Jˆ\˜[HÕZ[Ì\œ˜^H[HÜÚWØÛÙ\×B‚Jˆ\˜[HÕZ[Ì\œ˜^H[HÜÚ—ØÛÙ\×B‚Jˆ\˜[HÐ\œ˜^O[žOˆ[HÜÚ×ØÛÙ\×B‚Jˆ™]\›œÈÐÚ[šÑXÛÙ\ŸB‚J‹Â‚Y[˜Ý[ÛˆXÛÙWÝ×Ù^Ü]Êš[WÝ\K]Û˜[YKÚWØÛÙ\ËÚ—ØÛÙ\ËÚ×ØÛÙ\ÊHÂ‚B]˜\ˆŒH\ÓZÙS›Û™Jš[WÝ\JHÈˆ\ÜÔÝš[™ÕÕØ\ÛL
š[WÝ\KØ\ÛK—×ÝØš[™Ù[—ÛX[ØËØ\ÛK—×ÝØš[™Ù[—Ü™X[ØÊNÂ‚B]˜\ˆ[ŒHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚B]˜\ˆŒHH\ÓZÙS›Û™J]Û˜[YJHÈˆ\ÜÔÝš[™ÕÕØ\ÛL
]Û˜[YKØ\ÛK—×ÝØš[™Ù[—ÛX[ØËØ\ÛK—×ÝØš[™Ù[—Ü™X[ØÊNÂ‚B]˜\ˆ[ŒHHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BXÛÛœÝ™]HØ\ÛK™XÛÙWÝ×Ù^Ü]ÊŒ[ŒŒK[ŒK\ÓZÙS›Û™JÚWØÛÙ\ÊHÈˆYÑ^\›œ™Y•X›L
ÚWØÛÙ\ÊK\ÓZÙS›Û™JÚ—ØÛÙ\ÊHÈˆYÑ^\›œ™Y•X›L
Ú—ØÛÙ\ÊK\ÓZÙS›Û™JÚ×ØÛÙ\ÊHÈˆYÑ^\›œ™Y•X›L
Ú×ØÛÙ\ÊJNÂ‚BZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚B\™]\›ˆÚ[šÑXÛÙ\‹—×ÝÜ˜\
™]ÌJNÂ‚_B‚KÊŠ‚‚Jˆ\˜[HÜÝš[™È[HÙš[WÝ\WB‚Jˆ\˜[HÜÝš[™È[HÜ]Û˜[YWB‚Jˆ™]\›œÈÐÚ[šÑXÛÙ\ŸB‚J‹Â‚Y[˜Ý[ÛˆXÛÙWÝ×ÙÜÜ]\œ˜^Jš[WÝ\K]Û˜[YJHÂ‚B]˜\ˆŒH\ÓZÙS›Û™Jš[WÝ\JHÈˆ\ÜÔÝš[™ÕÕØ\ÛL
š[WÝ\KØ\ÛK—×ÝØš[™Ù[—ÛX[ØËØ\ÛK—×ÝØš[™Ù[—Ü™X[ØÊNÂ‚B]˜\ˆ[ŒHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚B]˜\ˆŒHH\ÓZÙS›Û™J]Û˜[YJHÈˆ\ÜÔÝš[™ÕÕØ\ÛL
]Û˜[YKØ\ÛK—×ÝØš[™Ù[—ÛX[ØËØ\ÛK—×ÝØš[™Ù[—Ü™X[ØÊNÂ‚B]˜\ˆ[ŒHHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BXÛÛœÝ™]HØ\ÛK™XÛÙWÝ×ÙÜÜ]\œ˜^JŒ[ŒŒK[ŒJNÂ‚BZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚B\™]\›ˆÚ[šÑXÛÙ\‹—×ÝÜ˜\
™]ÌJNÂ‚_B‚KÊŠ‚‚Jˆ\˜[HÜÝš[™È[[™Yš[™YHš[WÝ\B‚Jˆ\˜[HÜÝš[™È[[™Yš[™YH]Û˜[YB‚Jˆ\˜[HØ[ž_H[˜ÛÙ[™Â‚Jˆ\˜[HÕZ[Ì\œ˜^H[HÜÚWØÛÙ\×B‚Jˆ\˜[HÕZ[Ì\œ˜^H[HÜÚ—ØÛÙ\×B‚Jˆ\˜[HÕZ[Ì\œ˜^H[HÜÚ×ØÛÙ\×B‚Jˆ™]\›œÈÐÚ[šÑXÛÙ\ŸB‚J‹Â‚Y[˜Ý[ÛˆXÛÙWÝ×ÜXÚÙYÜ]Êš[WÝ\K]Û˜[YK[˜ÛÙ[™ËÚWØÛÙ\ËÚ—ØÛÙ\ËÚ×ØÛÙ\ÊHÂ‚B]˜\ˆŒH\ÓZÙS›Û™Jš[WÝ\JHÈˆ\ÜÔÝš[™ÕÕØ\ÛL
š[WÝ\KØ\ÛK—×ÝØš[™Ù[—ÛX[ØËØ\ÛK—×ÝØš[™Ù[—Ü™X[ØÊNÂ‚B]˜\ˆ[ŒHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚B]˜\ˆŒHH\ÓZÙS›Û™J]Û˜[YJHÈˆ\ÜÔÝš[™ÕÕØ\ÛL
]Û˜[YKØ\ÛK—×ÝØš[™Ù[—ÛX[ØËØ\ÛK—×ÝØš[™Ù[—Ü™X[ØÊNÂ‚B]˜\ˆ[ŒHHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BXÛÛœÝ™]HØ\ÛK™XÛÙWÝ×ÜXÚÙYÜ]ÊŒ[ŒŒK[ŒK[˜ÛÙ[™Ë\ÓZÙS›Û™JÚWØÛÙ\ÊHÈˆYÑ^\›œ™Y•X›L
ÚWØÛÙ\ÊK\ÓZÙS›Û™JÚ—ØÛÙ\ÊHÈˆYÑ^\›œ™Y•X›L
Ú—ØÛÙ\ÊK\ÓZÙS›Û™JÚ×ØÛÙ\ÊHÈˆYÑ^\›œ™Y•X›L
Ú×ØÛÙ\ÊJNÂ‚BZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚B\™]\›ˆÚ[šÑXÛÙ\‹—×ÝÜ˜\
™]ÌJNÂ‚_B‚KÊŠ‚‚Jˆ\˜[HÛ[X™\ŸHÙÚY‚J‹Â‚Y[˜Ý[Ûˆ\ÜÜÙWÛÙÝ™YJÙÚY
HÂ‚B]Ø\ÛK™\ÜÜÙWÛÙÝ™YJÙÚY
NÂ‚_B‚KÊŠ‚‚Jˆ\˜[HÛ[X™\ŸHX^ÜÜ]Â‚Jˆ\˜[HÛ[X™\ŸH^[ÜØØ[WÛ[Z]‚Jˆ\˜[HÛ[X™\ˆ[[™Yš[™YHÛ\ÝÜ^[Û[Z]‚Jˆ\˜[HÕZ[Ì\œ˜^_HÙÚYÂ‚Jˆ\˜[HÕZ[Ì\œ˜^_H›ÛÝÜYÙ\Â‚Jˆ\˜[HÑ›Ø]Ì\œ˜^_HšY]×Ý×ÛØš™XÝÂ‚Jˆ\˜[HÑ›Ø]Ì\œ˜^_HÙÜØØ[\Â‚Jˆ\˜[HÑ›Ø]Ì\œ˜^_H™Z[™Ù›Ý™X]\Â‚Jˆ\˜[HÑ›Ø]Ì\œ˜^_HÛÛ™WÙ›Ý™X]\Â‚Jˆ\˜[HÑ›Ø]Ì\œ˜^_HÛÛ™WÙ›ÝŒÂ‚Jˆ\˜[HÑ›Ø]Ì\œ˜^_HÛÛ™WÙ›ÝœÂ‚Jˆ™]\›œÈÛØš™XÝB‚J‹Â‚Y[˜Ý[Ûˆ[˜[ZX×Ý˜]™\œÙWÛÙÝ™Y\ÊX^ÜÜ]Ë^[ÜØØ[WÛ[Z]Û\ÝÜ^[Û[Z]ÙÚYË›ÛÝÜYÙ\ËšY]×Ý×ÛØš™XÝËÙÜØØ[\Ë™Z[™Ù›Ý™X]\ËÛÛ™WÙ›Ý™X]\ËÛÛ™WÙ›ÝŒËÛÛ™WÙ›ÝœÊHÂ‚BXÛÛœÝŒH\ÜÐ\œ˜^LÌ•ÕØ\ÛL
ÙÚYËØ\ÛK—×ÝØš[™Ù[—ÛX[ØÊNÂ‚BXÛÛœÝ[ŒHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BXÛÛœÝŒHH\ÜÐ\œ˜^LÌ•ÕØ\ÛL
›ÛÝÜYÙ\ËØ\ÛK—×ÝØš[™Ù[—ÛX[ØÊNÂ‚BXÛÛœÝ[ŒHHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BXÛÛœÝŒˆH\ÜÐ\œ˜^QŒÌ•ÕØ\ÛL
šY]×Ý×ÛØš™XÝËØ\ÛK—×ÝØš[™Ù[—ÛX[ØÊNÂ‚BXÛÛœÝ[ŒˆHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BXÛÛœÝŒÈH\ÜÐ\œ˜^QŒÌ•ÕØ\ÛL
ÙÜØØ[\ËØ\ÛK—×ÝØš[™Ù[—ÛX[ØÊNÂ‚BXÛÛœÝ[ŒÈHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BXÛÛœÝH\ÜÐ\œ˜^QŒÌ•ÕØ\ÛL
™Z[™Ù›Ý™X]\ËØ\ÛK—×ÝØš[™Ù[—ÛX[ØÊNÂ‚BXÛÛœÝ[HÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BXÛÛœÝHH\ÜÐ\œ˜^QŒÌ•ÕØ\ÛL
ÛÛ™WÙ›Ý™X]\ËØ\ÛK—×ÝØš[™Ù[—ÛX[ØÊNÂ‚BXÛÛœÝ[HHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BXÛÛœÝˆH\ÜÐ\œ˜^QŒÌ•ÕØ\ÛL
ÛÛ™WÙ›ÝŒËØ\ÛK—×ÝØš[™Ù[—ÛX[ØÊNÂ‚BXÛÛœÝ[ˆHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BXÛÛœÝÈH\ÜÐ\œ˜^QŒÌ•ÕØ\ÛL
ÛÛ™WÙ›ÝœËØ\ÛK—×ÝØš[™Ù[—ÛX[ØÊNÂ‚BXÛÛœÝ[ÈHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BXÛÛœÝ™]HØ\ÛK™[˜[ZX×Ý˜]™\œÙWÛÙÝ™Y\ÊX^ÜÜ]Ë^[ÜØØ[WÛ[Z]\ÓZÙS›Û™JÛ\ÝÜ^[Û[Z]
HÈŽMMÌŽMÈˆX]™œ›Ý[™
Û\ÝÜ^[Û[Z]
KŒ[ŒŒK[ŒKŒ‹[Œ‹ŒË[ŒË[K[K‹[‹Ë[ÊNÂ‚BZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚B\™]\›ˆZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌJNÂ‚_B‚KÊŠ‚‚Jˆ\˜[HÛ[X™\ŸHÙÚY‚Jˆ\˜[HÛ[X™\ŸH]™[‚Jˆ™]\›œÈÛØš™XÝB‚J‹Â‚Y[˜Ý[ÛˆÙ]ÛÙÝ™YWÛ]™[
ÙÚY]™[
HÂ‚BXÛÛœÝ™]HØ\ÛK™Ù]ÛÙÝ™YWÛ]™[
ÙÚY]™[
NÂ‚BZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚B\™]\›ˆZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌJNÂ‚_B‚KÊŠ‚‚Jˆ\˜[HÛ[X™\ŸH[WÜÜ]Â‚Jˆ\˜[HÕZ[Ì\œ˜^_HÙÝ™YB‚Jˆ™]\›œÈÛØš™XÝB‚J‹Â‚Y[˜Ý[Ûˆ[š]ÛÙÝ™YJ[WÜÜ]ËÙÝ™YJHÂ‚BXÛÛœÝ™]HØ\ÛKš[š]ÛÙÝ™YJ[WÜÜ]ËÙÝ™YJNÂ‚BZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚B\™]\›ˆZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌJNÂ‚_B‚KÊŠ‚‚Jˆ\˜[HÛ[X™\ŸHØ\XÚ]B‚Jˆ™]\›œÈÛØš™XÝB‚J‹Â‚Y[˜Ý[Ûˆ™]×ÛÙÝ™YJØ\XÚ]JHÂ‚BXÛÛœÝ™]HØ\ÛK›™]×ÛÙÝ™YJØ\XÚ]JNÂ‚BZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚B\™]\›ˆZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌJNÂ‚_B‚KÊŠ‚‚Jˆ\˜[HÛ[X™\ŸHÜšY×ÛÙÚY‚Jˆ™]\›œÈÛØš™XÝB‚J‹Â‚Y[˜Ý[Ûˆ™]×ÜÚ\™YÛÙÝ™YJÜšY×ÛÙÚY
HÂ‚BXÛÛœÝ™]HØ\ÛK›™]×ÜÚ\™YÛÙÝ™YJÜšY×ÛÙÚY
NÂ‚BZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚B\™]\›ˆZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌJNÂ‚_B‚KÊŠ‚‚Jˆ\˜[HÛ[X™\ŸH[WÜÜ]Â‚Jˆ\˜[HÕZ[Ì\œ˜^_H™XY˜XÚÂ‚Jˆ\˜[HÕZ[Ì\œ˜^_HÜ™\š[™Â‚Jˆ™]\›œÈÛ[X™\ŸB‚J‹Â‚Y[˜Ý[ÛˆÛÜÌ—ÜÜ]Ê[WÜÜ]Ë™XY˜XÚËÜ™\š[™ÊHÂ‚B\™]\›ˆØ\ÛKœÛÜÌ—ÜÜ]Ê[WÜÜ]Ë™XY˜XÚËÜ™\š[™ÊHˆÂ‚_B‚KÊŠ‚‚Jˆ\˜[HÛ[X™\ŸH[WÜÜ]Â‚Jˆ\˜[HÕZ[M\œ˜^_H™XY˜XÚÂ‚Jˆ\˜[HÕZ[Ì\œ˜^_HÜ™\š[™Â‚Jˆ™]\›œÈÛ[X™\ŸB‚J‹Â‚Y[˜Ý[ÛˆÛÜÜÜ]Ê[WÜÜ]Ë™XY˜XÚËÜ™\š[™ÊHÂ‚B\™]\›ˆØ\ÛKœÛÜÜÜ]Ê[WÜÜ]Ë™XY˜XÚËÜ™\š[™ÊHˆÂ‚_B‚KÊŠ‚‚Jˆ\˜[HÛ[X™\ŸH[WÜÜ]Â‚Jˆ\˜[HÕZ[Ì\œ˜^_H^B‚Jˆ\˜[HÕZ[Ì\œ˜^_H^‚‚Jˆ\˜[HÛØš™XÝ[[™Yš[™YH^˜B‚Jˆ\˜[HÛ[X™\ŸHÙØ˜\ÙB‚Jˆ\˜[HØ›ÛÛX[ŸHY\™ÙWÙš[\‚‚Jˆ\˜[HÕZ[\œ˜^H[HÜ™Ø˜WB‚Jˆ™]\›œÈÛØš™XÝB‚J‹Â‚Y[˜Ý[Ûˆ[žWÛÙÙ^Ü]Ê[WÜÜ]Ë^K^‹^˜KÙØ˜\ÙKY\™ÙWÙš[\‹™Ø˜JHÂ‚BXÛÛœÝ™]HØ\ÛK[žWÛÙÙ^Ü]Ê[WÜÜ]Ë^K^‹\ÓZÙS›Û™J^˜JHÈˆYÑ^\›œ™Y•X›L
^˜JKÙØ˜\ÙKY\™ÙWÙš[\‹\ÓZÙS›Û™J™Ø˜JHÈˆYÑ^\›œ™Y•X›L
™Ø˜JJNÂ‚BZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚B\™]\›ˆZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌJNÂ‚_B‚KÊŠ‚‚Jˆ\˜[HÛ[X™\ŸH[WÜÜ]Â‚Jˆ\˜[HÕZ[Ì\œ˜^_HXÚÙY‚Jˆ\˜[HÛØš™XÝ[[™Yš[™YH^˜B‚Jˆ\˜[HÛ[X™\ŸHÙØ˜\ÙB‚Jˆ\˜[HØ›ÛÛX[ŸHY\™ÙWÙš[\‚‚Jˆ\˜[HÕZ[\œ˜^H[[™Yš[™YH™Ø˜B‚Jˆ\˜[HØ[ž_H[˜ÛÙ[™Â‚Jˆ™]\›œÈÛØš™XÝB‚J‹Â‚Y[˜Ý[Ûˆ[žWÛÙÜXÚÙYÜ]Ê[WÜÜ]ËXÚÙY^˜KÙØ˜\ÙKY\™ÙWÙš[\‹™Ø˜K[˜ÛÙ[™ÊHÂ‚BXÛÛœÝ™]HØ\ÛK[žWÛÙÜXÚÙYÜ]Ê[WÜÜ]ËXÚÙY\ÓZÙS›Û™J^˜JHÈˆYÑ^\›œ™Y•X›L
^˜JKÙØ˜\ÙKY\™ÙWÙš[\‹\ÓZÙS›Û™J™Ø˜JHÈˆYÑ^\›œ™Y•X›L
™Ø˜JK[˜ÛÙ[™ÊNÂ‚BZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚B\™]\›ˆZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌJNÂ‚_B‚KÊŠ‚‚Jˆ\˜[HÛ[X™\ŸHX^ÜÜ]Â‚Jˆ\˜[HÛ[X™\ŸH^[ÜØØ[WÛ[Z]‚Jˆ\˜[HÛ[X™\ˆ[[™Yš[™YHÛ\ÝÜ^[Û[Z]‚Jˆ\˜[HÕZ[Ì\œ˜^_HÙÚYÂ‚Jˆ\˜[HÕZ[Ì\œ˜^_H›ÛÝÜYÙ\Â‚Jˆ\˜[HÑ›Ø]Ì\œ˜^_HšY]×Ý×ÛØš™XÝÂ‚Jˆ\˜[HÑ›Ø]Ì\œ˜^_HÙÜØØ[\Â‚Jˆ\˜[HÑ›Ø]Ì\œ˜^_H™Z[™Ù›Ý™X]\Â‚Jˆ\˜[HÑ›Ø]Ì\œ˜^_HÛÛ™WÙ›Ý™X]\Â‚Jˆ\˜[HÑ›Ø]Ì\œ˜^_HÛÛ™WÙ›ÝŒÂ‚Jˆ\˜[HÑ›Ø]Ì\œ˜^_HÛÛ™WÙ›ÝœÂ‚Jˆ™]\›œÈÛØš™XÝB‚J‹Â‚Y[˜Ý[Ûˆ˜]™\œÙWÛÙÝ™Y\ÊX^ÜÜ]Ë^[ÜØØ[WÛ[Z]Û\ÝÜ^[Û[Z]ÙÚYË›ÛÝÜYÙ\ËšY]×Ý×ÛØš™XÝËÙÜØØ[\Ë™Z[™Ù›Ý™X]\ËÛÛ™WÙ›Ý™X]\ËÛÛ™WÙ›ÝŒËÛÛ™WÙ›ÝœÊHÂ‚BXÛÛœÝŒH\ÜÐ\œ˜^LÌ•ÕØ\ÛL
ÙÚYËØ\ÛK—×ÝØš[™Ù[—ÛX[ØÊNÂ‚BXÛÛœÝ[ŒHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BXÛÛœÝŒHH\ÜÐ\œ˜^LÌ•ÕØ\ÛL
›ÛÝÜYÙ\ËØ\ÛK—×ÝØš[™Ù[—ÛX[ØÊNÂ‚BXÛÛœÝ[ŒHHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BXÛÛœÝŒˆH\ÜÐ\œ˜^QŒÌ•ÕØ\ÛL
šY]×Ý×ÛØš™XÝËØ\ÛK—×ÝØš[™Ù[—ÛX[ØÊNÂ‚BXÛÛœÝ[ŒˆHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BXÛÛœÝŒÈH\ÜÐ\œ˜^QŒÌ•ÕØ\ÛL
ÙÜØØ[\ËØ\ÛK—×ÝØš[™Ù[—ÛX[ØÊNÂ‚BXÛÛœÝ[ŒÈHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BXÛÛœÝH\ÜÐ\œ˜^QŒÌ•ÕØ\ÛL
™Z[™Ù›Ý™X]\ËØ\ÛK—×ÝØš[™Ù[—ÛX[ØÊNÂ‚BXÛÛœÝ[HÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BXÛÛœÝHH\ÜÐ\œ˜^QŒÌ•ÕØ\ÛL
ÛÛ™WÙ›Ý™X]\ËØ\ÛK—×ÝØš[™Ù[—ÛX[ØÊNÂ‚BXÛÛœÝ[HHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BXÛÛœÝˆH\ÜÐ\œ˜^QŒÌ•ÕØ\ÛL
ÛÛ™WÙ›ÝŒËØ\ÛK—×ÝØš[™Ù[—ÛX[ØÊNÂ‚BXÛÛœÝ[ˆHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BXÛÛœÝÈH\ÜÐ\œ˜^QŒÌ•ÕØ\ÛL
ÛÛ™WÙ›ÝœËØ\ÛK—×ÝØš[™Ù[—ÛX[ØÊNÂ‚BXÛÛœÝ[ÈHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BXÛÛœÝ™]HØ\ÛK˜]™\œÙWÛÙÝ™Y\ÊX^ÜÜ]Ë^[ÜØØ[WÛ[Z]\ÓZÙS›Û™JÛ\ÝÜ^[Û[Z]
HÈŽMMÌŽMÈˆX]™œ›Ý[™
Û\ÝÜ^[Û[Z]
KŒ[ŒŒK[ŒKŒ‹[Œ‹ŒË[ŒË[K[K‹[‹Ë[ÊNÂ‚BZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚B\™]\›ˆZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌJNÂ‚_B‚KÊŠ‚‚Jˆ\˜[HÕZ[Ì\œ˜^_HÙÚYÂ‚Jˆ\˜[HÕZ[Ì\œ˜^_HYÙWØ˜\Ù\Â‚Jˆ\˜[HÕZ[Ì\œ˜^_HÚ[š×Ø˜\Ù\Â‚Jˆ\˜[HÕZ[Ì\œ˜^_HÛÝ[Â‚Jˆ\˜[HÐ\œ˜^O[žOŸHÙÝ™Y\Â‚Jˆ™]\›œÈÛØš™XÝB‚J‹Â‚Y[˜Ý[Ûˆ\]WÛÙÝ™Y\ÊÙÚYËYÙWØ˜\Ù\ËÚ[š×Ø˜\Ù\ËÛÝ[ËÙÝ™Y\ÊHÂ‚BXÛÛœÝŒH\ÜÐ\œ˜^LÌ•ÕØ\ÛL
ÙÚYËØ\ÛK—×ÝØš[™Ù[—ÛX[ØÊNÂ‚BXÛÛœÝ[ŒHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BXÛÛœÝŒHH\ÜÐ\œ˜^LÌ•ÕØ\ÛL
YÙWØ˜\Ù\ËØ\ÛK—×ÝØš[™Ù[—ÛX[ØÊNÂ‚BXÛÛœÝ[ŒHHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BXÛÛœÝŒˆH\ÜÐ\œ˜^LÌ•ÕØ\ÛL
Ú[š×Ø˜\Ù\ËØ\ÛK—×ÝØš[™Ù[—ÛX[ØÊNÂ‚BXÛÛœÝ[ŒˆHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BXÛÛœÝŒÈH\ÜÐ\œ˜^LÌ•ÕØ\ÛL
ÛÝ[ËØ\ÛK—×ÝØš[™Ù[—ÛX[ØÊNÂ‚BXÛÛœÝ[ŒÈHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BXÛÛœÝ™]HØ\ÛK\]WÛÙÝ™Y\ÊŒ[ŒŒK[ŒKŒ‹[Œ‹ŒË[ŒËÙÝ™Y\ÊNÂ‚BZYˆ
™]Ì—JH›ÝÈZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌWJNÂ‚B\™]\›ˆZÙQœ›ÛQ^\›œ™Y•X›L
™]ÌJNÂ‚_B‚Y[˜Ý[Ûˆ×ÝØ™×ÙÙ]Ú[\ÜÊ
HÂ‚B\™]\›ˆÂ‚BBW×Ü›Ý××Îˆ[‚BBH‹‹ÜÜ\š×Üœ×Ø™ËšœÈŽˆÂ‚BBBW×Ü›Ý××Îˆ[‚BBBW×ÝØ™×Ñ\œ›Ü—Ì™MNXŒXŒÍØNXLÍÌÎˆ[˜Ý[ÛŠ\™Ì\™ÌJHÂ‚BBBB\™]\›ˆ\œ›ÜŠÙ]Ýš[™Ñœ›ÛUØ\ÛL
\™Ì\™ÌJJNÂ‚BBB_K‚BBBW×ÝØ™×××ÝØš[™Ù[—Ø›ÛÛX[—ÙÙ]ØN˜ÌŒMMÍXMÍXÌÌˆ[˜Ý[ÛŠ\™Ì
HÂ‚BBBBXÛÛœÝˆH\™ÌÂ‚BBBBXÛÛœÝ™]H\[ÙˆˆOOH˜›ÛÛX[ˆˆÈˆˆ›ÚYÂ‚BBBB\™]\›ˆ\ÓZÙS›Û™J™]
HÈMÍÍÌŒMHˆ™]ÈHˆÂ‚BBB_K‚BBBW×ÝØ™×××ÝØš[™Ù[—ÙXY×ÜÝš[™×ÙY™ØÙNYM˜ÍMÎˆ[˜Ý[ÛŠ\™Ì\™ÌJHÂ‚BBBBXÛÛœÝŒHH\ÜÔÝš[™ÕÕØ\ÛL
XYÔÝš[™Ê\™ÌJKØ\ÛK—×ÝØš[™Ù[—ÛX[ØËØ\ÛK—×ÝØš[™Ù[—Ü™X[ØÊNÂ‚BBBBXÛÛœÝ[ŒHHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BBBBYÙ]]UšY]ÓY[[ÜžL

KœÙ][ÌŠ\™Ì
È[ŒKYJNÂ‚BBBBYÙ]]UšY]ÓY[[ÜžL

KœÙ][ÌŠ\™Ì
ÈŒKYJNÂ‚BBB_K‚BBBW×ÝØ™×××ÝØš[™Ù[—Ú[—Í™ØMMÙMMÌÍÌÍŽˆ[˜Ý[ÛŠ\™Ì\™ÌJHÂ‚BBBB\™]\›ˆ\™Ì[ˆ\™ÌNÂ‚BBB_K‚BBBW×ÝØ™×××ÝØš[™Ù[—Ú\×Ù˜[ÞWØÍ™˜YLX˜M™YYŽˆ[˜Ý[ÛŠ\™Ì
HÂ‚BBBB\™]\›ˆX\™ÌÂ‚BBB_K‚BBBW×ÝØ™×××ÝØš[™Ù[—Ú\×Ù[˜Ý[Û—ÍNŽ™MYXŒYMÍNˆ[˜Ý[ÛŠ\™Ì
HÂ‚BBBB\™]\›ˆ\[Ùˆ\™ÌOOH™[˜Ý[ÛˆŽÂ‚BBB_K‚BBBW×ÝØ™×××ÝØš[™Ù[—Ú\×ÛØš™XÝÍÍXNMÌ™NŽYÎˆ[˜Ý[ÛŠ\™Ì
HÂ‚BBBBXÛÛœÝ˜[H\™ÌÂ‚BBBB\™]\›ˆ\[Ùˆ˜[OOH›Øš™XÝˆ	‰ˆ˜[OOH[Â‚BBB_K‚BBBW×ÝØ™×××ÝØš[™Ù[—Ú\×Ý[™Yš[™YØÌØØMÌ˜Ž˜Ž™ˆ[˜Ý[ÛŠ\™Ì
HÂ‚BBBB\™]\›ˆ\™ÌOOH›ÚYÂ‚BBB_K‚BBBW×ÝØ™×××ÝØš[™Ù[—ÚœÝ˜[ÛÛÜÙWÙ\WÌØMÌ˜YMÍ™Mˆ[˜Ý[ÛŠ\™Ì\™ÌJHÂ‚BBBB\™]\›ˆ\™ÌOH\™ÌNÂ‚BBB_K‚BBBW×ÝØ™×××ÝØš[™Ù[—Û[X™\—ÙÙ]ÍÍMÎXXXŒ˜NMŒŒÎˆ[˜Ý[ÛŠ\™Ì\™ÌJHÂ‚BBBBXÛÛœÝØšˆH\™ÌNÂ‚BBBBXÛÛœÝ™]H\[ÙˆØšˆOOH›[X™\ˆˆÈØšˆˆ›ÚYÂ‚BBBBYÙ]]UšY]ÓY[[ÜžL

KœÙ]›Ø]
\™Ì
È\ÓZÙS›Û™J™]
HÈˆ™]YJNÂ‚BBBBYÙ]]UšY]ÓY[[ÜžL

KœÙ][ÌŠ\™Ì
ÈZ\ÓZÙS›Û™J™]
KYJNÂ‚BBB_K‚BBBW×ÝØ™×××ÝØš[™Ù[—ÜÝš[™×ÙÙ]ÎLMŽMÙ˜Ù˜MÎŒŽˆ[˜Ý[ÛŠ\™Ì\™ÌJHÂ‚BBBBXÛÛœÝØšˆH\™ÌNÂ‚BBBBXÛÛœÝ™]H\[ÙˆØšˆOOHœÝš[™ÈˆÈØšˆˆ›ÚYÂ‚BBBB]˜\ˆŒHH\ÓZÙS›Û™J™]
HÈˆ\ÜÔÝš[™ÕÕØ\ÛL
™]Ø\ÛK—×ÝØš[™Ù[—ÛX[ØËØ\ÛK—×ÝØš[™Ù[—Ü™X[ØÊNÂ‚BBBB]˜\ˆ[ŒHHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BBBBYÙ]]UšY]ÓY[[ÜžL

KœÙ][ÌŠ\™Ì
È[ŒKYJNÂ‚BBBBYÙ]]UšY]ÓY[[ÜžL

KœÙ][ÌŠ\™Ì
ÈŒKYJNÂ‚BBB_K‚BBBW×ÝØ™×××ÝØš[™Ù[—Ý›Ý×ÎY˜ÍÍÍÎXYŽØ˜ÍŽˆ[˜Ý[ÛŠ\™Ì\™ÌJHÂ‚BBBB]›ÝÈ™]È\œ›ÜŠÙ]Ýš[™Ñœ›ÛUØ\ÛL
\™Ì\™ÌJJNÂ‚BBB_K‚BBBW×ÝØ™×ØØ[ÍÙŒŽNÌNØ˜ŒÎLÎˆ[˜Ý[ÛŠ
HÂ‚BBBB\™]\›ˆ[™Q\œ›ÜŠ[˜Ý[ÛŠ\™Ì\™ÌJHÂ‚BBBBB\™]\›ˆ\™Ì˜Ø[
\™ÌJNÂ‚BBBB_K\™Ý[Y[ÊNÂ‚BBB_K‚BBBW×ÝØ™×ØÜÜ]\œ˜^WÛ™]Îˆ[˜Ý[ÛŠ\™Ì
HÂ‚BBBB\™]\›ˆÜÜ]\œ˜^K—×ÝÜ˜\
\™Ì
NÂ‚BBB_K‚BBBW×ÝØ™×ÙÛ™WÍMÙÙNMÍLŽLŽˆ[˜Ý[ÛŠ\™Ì
HÂ‚BBBB\™]\›ˆ\™Ì™Û™NÂ‚BBB_K‚BBBW×ÝØ™×Ù\œ›Ü—ØM™˜LŒ˜NXLXÙÎˆ[˜Ý[ÛŠ\™Ì\™ÌJHÂ‚BBBB[]Y™\œ™YÌÂ‚BBBB[]Y™\œ™YÌNÂ‚BBBB]žHÂ‚BBBBBYY™\œ™YÌH\™ÌÂ‚BBBBBYY™\œ™YÌHH\™ÌNÂ‚BBBBBXÛÛœÛÛK™\œ›ÜŠÙ]Ýš[™Ñœ›ÛUØ\ÛL
\™Ì\™ÌJJNÂ‚BBBB_Hš[˜[HÂ‚BBBBB]Ø\ÛK—×ÝØš[™Ù[—Ùœ™YJY™\œ™YÌY™\œ™YÌKJNÂ‚BBBB_B‚BBB_K‚BBBW×ÝØ™×ÙÙ]ÍLÍLY˜ÌMŽˆ[˜Ý[ÛŠ\™Ì\™ÌJHÂ‚BBBB\™]\›ˆ\™ÌØ\™ÌHˆNÂ‚BBB_K‚BBBW×ÝØ™×ÙÙ]ÙY˜ÍŽYÌYŽˆ[˜Ý[ÛŠ
HÂ‚BBBB\™]\›ˆ[™Q\œ›ÜŠ[˜Ý[ÛŠ\™Ì\™ÌJHÂ‚BBBBB\™]\›ˆ™Y›XÝ™Ù]
\™Ì\™ÌJNÂ‚BBBB_K\™Ý[Y[ÊNÂ‚BBB_K‚BBBW×ÝØ™×ÙÙ]ÙŽMÌ˜ÍŒYMYŽNˆ[˜Ý[ÛŠ
HÂ‚BBBB\™]\›ˆ[™Q\œ›ÜŠ[˜Ý[ÛŠ\™Ì\™ÌJHÂ‚BBBBB\™]\›ˆ™Y›XÝ™Ù]
\™Ì\™ÌJNÂ‚BBBB_K\™Ý[Y[ÊNÂ‚BBB_K‚BBBW×ÝØ™×ÙÙ]Ý[˜ÚXÚÙYÍÙØ˜X™LÌ™NYM˜MMˆ[˜Ý[ÛŠ\™Ì\™ÌJHÂ‚BBBB\™]\›ˆ\™ÌØ\™ÌHˆNÂ‚BBB_K‚BBBW×ÝØ™×ÙÙ]ÝÚ]Ü™Y—ÚÙ^WÍL˜ÙŒÌMNNMŽMˆ[˜Ý[ÛŠ\™Ì\™ÌJHÂ‚BBBB\™]\›ˆ\™ÌØ\™ÌWNÂ‚BBB_K‚BBBW×ÝØ™×ÙÜÜ]\œ˜^WÛ™]Îˆ[˜Ý[ÛŠ\™Ì
HÂ‚BBBB\™]\›ˆÜÜ]\œ˜^K—×ÝÜ˜\
\™Ì
NÂ‚BBB_K‚BBBW×ÝØ™×Ú[œÝ[˜Ù[Ù—Ð\œ˜^PY™™\—Ù™ØÌLÌÍØMYLØŒÌØNˆ[˜Ý[ÛŠ\™Ì
HÂ‚BBBB[]™\Ý[Â‚BBBB]žHÂ‚BBBBB\™\Ý[H\™Ì[œÝ[˜Ù[Ùˆ\œ˜^PY™™\ŽÂ‚BBBB_HØ]Ú
ÊHÂ‚BBBBB\™\Ý[H˜[ÙNÂ‚BBBB_B‚BBBB\™]\›ˆ™\Ý[Â‚BBB_K‚BBBW×ÝØ™×Ú[œÝ[˜Ù[Ù—ÕZ[\œ˜^WÍŽMŽÙXŒYÌŽˆ[˜Ý[ÛŠ\™Ì
HÂ‚BBBB[]™\Ý[Â‚BBBB]žHÂ‚BBBBB\™\Ý[H\™Ì[œÝ[˜Ù[ÙˆZ[\œ˜^NÂ‚BBBB_HØ]Ú
ÊHÂ‚BBBBB\™\Ý[H˜[ÙNÂ‚BBBB_B‚BBBB\™]\›ˆ™\Ý[Â‚BBB_K‚BBBW×ÝØ™×Ú\Ð\œ˜^WÙŒMÎMXYÌLÎNˆ[˜Ý[ÛŠ\™Ì
HÂ‚BBBB\™]\›ˆ\œ˜^Kš\Ð\œ˜^J\™Ì
NÂ‚BBB_K‚BBBW×ÝØ™×Ú]\˜]Ü—ÙMÙYŒÌNMXLÙMŽˆ[˜Ý[ÛŠ
HÂ‚BBBB\™]\›ˆÞ[X›Ûš]\˜]ÜŽÂ‚BBB_K‚BBBW×ÝØ™×Û[™ÝÌÌÌ˜ØŽMØÎMÎˆ[˜Ý[ÛŠ\™Ì
HÂ‚BBBB\™]\›ˆ\™Ì›[™ÝÂ‚BBB_K‚BBBW×ÝØ™×Û[™ÝÌYMÌMÎN™ØXLØˆ[˜Ý[ÛŠ\™Ì
HÂ‚BBBB\™]\›ˆ\™Ì›[™ÝÂ‚BBB_K‚BBBW×ÝØ™×Û[™ÝÍ™NŒYYMMØMLÌŽˆ[˜Ý[ÛŠ\™Ì
HÂ‚BBBB\™]\›ˆ\™Ì›[™ÝÂ‚BBB_K‚BBBW×ÝØ™×Û[™ÝØMØNYMÎÍNXYŒYŽˆ[˜Ý[ÛŠ\™Ì
HÂ‚BBBB\™]\›ˆ\™Ì›[™ÝÂ‚BBB_K‚BBBW×ÝØ™×Û[™ÝÙ™˜NLÎˆ[˜Ý[ÛŠ\™Ì
HÂ‚BBBB\™]\›ˆ\™Ì›[™ÝÂ‚BBB_K‚BBBW×ÝØ™×Û™]×ÌŒÙØÌMMXŽŒNˆ[˜Ý[ÛŠ
HÂ‚BBBB\™]\›ˆÊˆ×ÔT‘W×È
‹È™]È\œ›ÜŠ
NÂ‚BBB_K‚BBBW×ÝØ™×Û™]×ÍŽY˜Y˜˜ŒÎLXYÌŽˆ[˜Ý[ÛŠ
HÂ‚BBBB\™]\›ˆÊˆ×ÔT‘W×È
‹È™]ÈØš™XÝ

NÂ‚BBB_K‚BBBW×ÝØ™×Û™]×ØMMŒÍÎXLLŒMˆ[˜Ý[ÛŠ\™Ì
HÂ‚BBBB\™]\›ˆ™]ÈZ[\œ˜^J\™Ì
NÂ‚BBB_K‚BBBW×ÝØ™×Û™]×ÙŒØÎYŒÎŒÙÎNˆ[˜Ý[ÛŠ
HÂ‚BBBB\™]\›ˆ™]È\œ˜^J
NÂ‚BBB_K‚BBBW×ÝØ™×Û™]×Ùœ›ÛWÜÛXÙWÌN™ŒÌÙLLŒˆ[˜Ý[ÛŠ\™Ì\™ÌJHÂ‚BBBB\™]\›ˆ™]ÈZ[\œ˜^JÙ]\œ˜^UNœ›ÛUØ\ÛL
\™Ì\™ÌJJNÂ‚BBB_K‚BBBW×ÝØ™×Û™]×ÝÚ]Û[™ÝÌ˜™™˜™LŒÍ˜™ÌÙŽNˆ[˜Ý[ÛŠ\™Ì
HÂ‚BBBB\™]\›ˆ™]È›Ø]Ì\œ˜^J\™Ìˆ
NÂ‚BBB_K‚BBBW×ÝØ™×Û™]×ÝÚ]Û[™ÝÍXLŒŒNLXŽX™™Žˆ[˜Ý[ÛŠ\™Ì
HÂ‚BBBB\™]\›ˆ™]ÈZ[Ì\œ˜^J\™Ìˆ
NÂ‚BBB_K‚BBBW×ÝØ™×Û™^ÌLLÌ™YŒLÍŽYNˆ[˜Ý[ÛŠ\™Ì
HÂ‚BBBB\™]\›ˆ\™Ì›™^Â‚BBB_K‚BBBW×ÝØ™×Û™^ØŒÍÌLÙXÍÍŒXNY™™ˆ[˜Ý[ÛŠ
HÂ‚BBBB\™]\›ˆ[™Q\œ›ÜŠ[˜Ý[ÛŠ\™Ì
HÂ‚BBBBB\™]\›ˆ\™Ì›™^

NÂ‚BBBB_K\™Ý[Y[ÊNÂ‚BBB_K‚BBBW×ÝØ™×Ü›ÝÝ\\Ù]Ø[ÌÙLYXŽMMMMLŽˆ[˜Ý[ÛŠ\™Ì\™ÌK\™ÌŠHÂ‚BBBBUZ[\œ˜^Kœ›ÝÝ\KœÙ]˜Ø[
Ù]\œ˜^UNœ›ÛUØ\ÛL
\™Ì\™ÌJK\™ÌŠNÂ‚BBB_K‚BBBW×ÝØ™×Ü›ÝÝ\\Ù]Ø[ÍÌŽØLØØÌÎˆ[˜Ý[ÛŠ\™Ì\™ÌK\™ÌŠHÂ‚BBBBUZ[M\œ˜^Kœ›ÝÝ\KœÙ]˜Ø[
Ù]\œ˜^ULM‘œ›ÛUØ\ÛL
\™Ì\™ÌJK\™ÌŠNÂ‚BBB_K‚BBBW×ÝØ™×Ü›ÝÝ\\Ù]Ø[ÙMŒÍYMŒYLMYXŽˆ[˜Ý[ÛŠ\™Ì\™ÌK\™ÌŠHÂ‚BBBBUZ[Ì\œ˜^Kœ›ÝÝ\KœÙ]˜Ø[
Ù]\œ˜^ULÌ‘œ›ÛUØ\ÛL
\™Ì\™ÌJK\™ÌŠNÂ‚BBB_K‚BBBW×ÝØ™×Ü\ÚÍ˜™˜ÎNL™MXXÌÍØŽˆ[˜Ý[ÛŠ\™Ì\™ÌJHÂ‚BBBB\™]\›ˆ\™Ìœ\Ú
\™ÌJNÂ‚BBB_K‚BBBW×ÝØ™×ÜÙ]ÍLÍŽX™ØÌNNˆ[˜Ý[ÛŠ\™Ì\™ÌK\™ÌŠHÂ‚BBBBX\™ÌœÙ]
Ù]\œ˜^ULÌ‘œ›ÛUØ\ÛL
\™ÌK\™ÌŠJNÂ‚BBB_K‚BBBW×ÝØ™×ÜÙ]Í˜™MÍŽÍŽLLÎˆ[˜Ý[ÛŠ\™Ì\™ÌK\™ÌŠHÂ‚BBBBX\™ÌØ\™ÌWHH\™ÌŽÂ‚BBB_K‚BBBW×ÝØ™×ÜÙ]Í˜ÍŒŒ™NYNLÎÎˆ[˜Ý[ÛŠ\™Ì\™ÌK\™ÌŠHÂ‚BBBBX\™ÌØ\™ÌHˆHH\™ÌŽÂ‚BBB_K‚BBBW×ÝØ™×ÜÙ]ÎXMÍÍL™M˜LMNˆ[˜Ý[ÛŠ\™Ì\™ÌK\™ÌŠHÂ‚BBBBX\™ÌœÙ]
\™ÌK\™Ìˆˆ
NÂ‚BBB_K‚BBBW×ÝØ™×ÜÙ]ÎYL™Í˜XØŽ™Nˆ[˜Ý[ÛŠ
HÂ‚BBBB\™]\›ˆ[™Q\œ›ÜŠ[˜Ý[ÛŠ\™Ì\™ÌK\™ÌŠHÂ‚BBBBB\™]\›ˆ™Y›XÝœÙ]
\™Ì\™ÌK\™ÌŠNÂ‚BBBB_K\™Ý[Y[ÊNÂ‚BBB_K‚BBBW×ÝØ™×ÜÙ]ØNNÎMMMÙMŒÙNˆ[˜Ý[ÛŠ\™Ì\™ÌK\™ÌŠHÂ‚BBBBX\™ÌœÙ]
Ù]\œ˜^QŒÌ‘œ›ÛUØ\ÛL
\™ÌK\™ÌŠJNÂ‚BBB_K‚BBBW×ÝØ™×ÜÙ]Ú[™^ÌÌÎM™M˜ÍYYNˆ[˜Ý[ÛŠ\™Ì\™ÌK\™ÌŠHÂ‚BBBBX\™ÌØ\™ÌHˆHH\™ÌˆˆÂ‚BBB_K‚BBBW×ÝØ™×ÜÝXÚ×ÌØŒMÍ˜™ŒÌYMŽˆ[˜Ý[ÛŠ\™Ì\™ÌJHÂ‚BBBBXÛÛœÝ™]H\™ÌKœÝXÚÎÂ‚BBBBXÛÛœÝŒHH\ÜÔÝš[™ÕÕØ\ÛL
™]Ø\ÛK—×ÝØš[™Ù[—ÛX[ØËØ\ÛK—×ÝØš[™Ù[—Ü™X[ØÊNÂ‚BBBBXÛÛœÝ[ŒHHÐTÓWÕ‘PÕÔ—ÓSŽÂ‚BBBBYÙ]]UšY]ÓY[[ÜžL

KœÙ][ÌŠ\™Ì
È[ŒKYJNÂ‚BBBBYÙ]]UšY]ÓY[[ÜžL

KœÙ][ÌŠ\™Ì
ÈŒKYJNÂ‚BBB_K‚BBBW×ÝØ™×ÜÝX˜\œ˜^WÌŽNÙ˜ŒÍLYˆ[˜Ý[ÛŠ\™Ì\™ÌK\™ÌŠHÂ‚BBBB\™]\›ˆ\™ÌœÝX˜\œ˜^J\™ÌHˆ\™Ìˆˆ
NÂ‚BBB_K‚BBBW×ÝØ™×ÜÝX˜\œ˜^WÍLMØÙŒNLXXŽÌŽˆ[˜Ý[ÛŠ\™Ì\™ÌK\™ÌŠHÂ‚BBBB\™]\›ˆ\™ÌœÝX˜\œ˜^J\™ÌHˆ\™Ìˆˆ
NÂ‚BBB_K‚BBBW×ÝØ™×ÜÝX˜\œ˜^WÙLYNMNŒÙ™™Žˆ[˜Ý[ÛŠ\™Ì\™ÌK\™ÌŠHÂ‚BBBB\™]\›ˆ\™ÌœÝX˜\œ˜^J\™ÌHˆ\™Ìˆˆ
NÂ‚BBB_K‚BBBW×ÝØ™×Ý˜[YWÍÙŒLÍØØÙŽMŽˆ[˜Ý[ÛŠ\™Ì
HÂ‚BBBB\™]\›ˆ\™Ì˜[YNÂ‚BBB_K‚BBBW×ÝØš[™Ù[—ØØ\ÝÌNˆ[˜Ý[ÛŠ\™Ì
HÂ‚BBBB\™]\›ˆ\™ÌÂ‚BBB_K‚BBBW×ÝØš[™Ù[—ØØ\ÝÌŽˆ[˜Ý[ÛŠ\™Ì\™ÌJHÂ‚BBBB\™]\›ˆÙ]\œ˜^QŒÌ‘œ›ÛUØ\ÛL
\™Ì\™ÌJNÂ‚BBB_K‚BBBW×ÝØš[™Ù[—ØØ\ÝÌÎˆ[˜Ý[ÛŠ\™Ì\™ÌJHÂ‚BBBB\™]\›ˆÙ]\œ˜^ULÌ‘œ›ÛUØ\ÛL
\™Ì\™ÌJNÂ‚BBB_K‚BBBW×ÝØš[™Ù[—ØØ\ÝÌˆ[˜Ý[ÛŠ\™Ì\™ÌJHÂ‚BBBB\™]\›ˆÙ]Ýš[™Ñœ›ÛUØ\ÛL
\™Ì\™ÌJNÂ‚BBB_K‚BBBW×ÝØš[™Ù[—ØØ\ÝÌNˆ[˜Ý[ÛŠ\™Ì
HÂ‚BBBB\™]\›ˆšYÒ[˜\ÕZ[Š\™Ì
NÂ‚BBB_K‚BBBW×ÝØš[™Ù[—Ú[š]Ù^\›œ™Y—ÝX›Nˆ[˜Ý[ÛŠ
HÂ‚BBBBXÛÛœÝX›HHØ\ÛK—×ÝØš[™Ù[—Ù^\›œ™YœÎÂ‚BBBBXÛÛœÝÙ™œÙ]HX›K™Ü›ÝÊ
NÂ‚BBBB]X›KœÙ]
›ÚY
NÂ‚BBBB]X›KœÙ]
Ù™œÙ]
È›ÚY
NÂ‚BBBB]X›KœÙ]
Ù™œÙ]
ÈK[
NÂ‚BBBB]X›KœÙ]
Ù™œÙ]
È‹YJNÂ‚BBBB]X›KœÙ]
Ù™œÙ]
ÈË˜[ÙJNÂ‚BBB_B‚BB_B‚B_NÂ‚_B‚XÛÛœÝÚ[šÑXÛÙ\‘š[˜[^˜][ÛˆH\[Ùˆš[˜[^˜][Û”™YÚ\ÝžHOOH[™Yš[™YˆÈÂ‚B\™YÚ\Ý\Žˆ

HOˆßK‚B][œ™YÚ\Ý\Žˆ

HOˆßB‚_Hˆ™]Èš[˜[^˜][Û”™YÚ\ÝžJ
ŠHOˆØ\ÛK—×ÝØ™×ØÚ[šÙXÛÙ\—Ùœ™YJˆˆJJNÂ‚XÛÛœÝÜÜ]\œ˜^Qš[˜[^˜][ÛˆH\[Ùˆš[˜[^˜][Û”™YÚ\ÝžHOOH[™Yš[™YˆÈÂ‚B\™YÚ\Ý\Žˆ

HOˆßK‚B][œ™YÚ\Ý\Žˆ

HOˆßB‚_Hˆ™]Èš[˜[^˜][Û”™YÚ\ÝžJ
ŠHOˆØ\ÛK—×ÝØ™×ØÜÜ]\œ˜^WÙœ™YJˆˆJJNÂ‚XÛÛœÝÜÜ]\œ˜^Qš[˜[^˜][ÛˆH\[Ùˆš[˜[^˜][Û”™YÚ\ÝžHOOH[™Yš[™YˆÈÂ‚B\™YÚ\Ý\Žˆ

HOˆßK‚B][œ™YÚ\Ý\Žˆ

HOˆßB‚_Hˆ™]Èš[˜[^˜][Û”™YÚ\ÝžJ
ŠHOˆØ\ÛK—×ÝØ™×ÙÜÜ]\œ˜^WÙœ™YJˆˆJJNÂ‚Y[˜Ý[ÛˆYÑ^\›œ™Y•X›L
ØšŠHÂ‚BXÛÛœÝYHØ\ÛK—×Ù^\›œ™Y—ÝX›WØ[ØÊ
NÂ‚B]Ø\ÛK—×ÝØš[™Ù[—Ù^\›œ™YœËœÙ]
YØšŠNÂ‚B\™]\›ˆYÂ‚_B‚Y[˜Ý[ÛˆØ\ÜÙ\Û\ÜÊ[œÝ[˜ÙKÛ\ÜÊHÂ‚BZYˆ
J[œÝ[˜ÙH[œÝ[˜Ù[ÙˆÛ\ÜÊJH›ÝÈ™]È\œ›ÜŠ^XÝY[œÝ[˜ÙHÙˆ	ÚÛ\ÜË›˜[Y_W
NÂ‚_B‚Y[˜Ý[ÛˆXYÔÝš[™Ê˜[
HÂ‚BXÛÛœÝ\HH\[Ùˆ˜[Â‚BZYˆ
\HOH›[X™\ˆˆ\HOH˜›ÛÛX[ˆˆ˜[OH[
H™]\›ˆ	Ý˜[WÂ‚BZYˆ
\HOHœÝš[™ÈŠH™]\›ˆ—	Ý˜[H—Â‚BZYˆ
\HOHœÞ[X›ÛŠHÂ‚BBXÛÛœÝ\ØÜš\[ÛˆH˜[™\ØÜš\[ÛŽÂ‚BBZYˆ
\ØÜš\[ÛˆOH[
H™]\›ˆ”Þ[X›ÛŽÂ‚BBY[ÙH™]\›ˆÞ[X›Û
	Ù\ØÜš\[ÛŸJWÂ‚B_B‚BZYˆ
\HOH™[˜Ý[ÛˆŠHÂ‚BBXÛÛœÝ˜[YHH˜[›˜[YNÂ‚BBZYˆ
\[Ùˆ˜[YHOHœÝš[™Èˆ	‰ˆ˜[YK›[™Ýˆ
H™]\›ˆ[˜Ý[ÛŠ	Û˜[Y_JWÂ‚BBY[ÙH™]\›ˆ‘[˜Ý[ÛˆŽÂ‚B_B‚BZYˆ
\œ˜^Kš\Ð\œ˜^J˜[
JHÂ‚BBXÛÛœÝ[™ÝH˜[›[™ÝÂ‚BB[]XYÈH–ÈŽÂ‚BBZYˆ
[™Ýˆ
HXYÈ
ÏHXYÔÝš[™Ê˜[ÌJNÂ‚BBY›Üˆ
]HHNÈH[™ÝÈJÊÊHXYÈ
ÏH‹ˆ
ÈXYÔÝš[™Ê˜[ÚWJNÂ‚BBYXYÈ
ÏH—HŽÂ‚BB\™]\›ˆXYÎÂ‚B_B‚BXÛÛœÝZ[[“X]Ú\ÈH×ÛØš™XÝ
×—WJÊWKË™^XÊÔÝš[™Ë˜Ø[
˜[
JNÂ‚B[]Û\ÜÓ˜[YNÂ‚BZYˆ
Z[[“X]Ú\È	‰ˆZ[[“X]Ú\Ë›[™ÝˆJHÛ\ÜÓ˜[YHHZ[[“X]Ú\ÖÌWNÂ‚BY[ÙH™]\›ˆÔÝš[™Ë˜Ø[
˜[
NÂ‚BZYˆ
Û\ÜÓ˜[YHOH“Øš™XÝŠHžHÂ‚BB\™]\›ˆ“Øš™XÝ
ˆ
È”ÓÓ‹œÝš[™ÚYžJ˜[
H
ÈŠHŽÂ‚B_HØ]Ú
ÊHÂ‚BB\™]\›ˆ“Øš™XÝŽÂ‚B_B‚BZYˆ
˜[[œÝ[˜Ù[Ùˆ\œ›ÜŠH™]\›ˆ	Ý˜[›˜[Y_Nˆ	Ý˜[›Y\ÜØYÙ_W—	Ý˜[œÝXÚßWÂ‚B\™]\›ˆÛ\ÜÓ˜[YNÂ‚_B‚Y[˜Ý[ÛˆÙ]\œ˜^QŒÌ‘œ›ÛUØ\ÛL
‹[ŠHÂ‚B\ˆHˆˆÂ‚B\™]\›ˆÙ]›Ø]Ì\œ˜^SY[[ÜžL

KœÝX˜\œ˜^JˆÈˆÈ
È[ŠNÂ‚_B‚Y[˜Ý[ÛˆÙ]\œ˜^ULM‘œ›ÛUØ\ÛL
‹[ŠHÂ‚B\ˆHˆˆÂ‚B\™]\›ˆÙ]Z[M\œ˜^SY[[ÜžL

KœÝX˜\œ˜^JˆÈ‹ˆÈˆ
È[ŠNÂ‚_B‚Y[˜Ý[ÛˆÙ]\œ˜^ULÌ‘œ›ÛUØ\ÛL
‹[ŠHÂ‚B\ˆHˆˆÂ‚B\™]\›ˆÙ]Z[Ì\œ˜^SY[[ÜžL

KœÝX˜\œ˜^JˆÈˆÈ
È[ŠNÂ‚_B‚Y[˜Ý[ÛˆÙ]\œ˜^UNœ›ÛUØ\ÛL
‹[ŠHÂ‚B\ˆHˆˆÂ‚B\™]\›ˆÙ]Z[\œ˜^SY[[ÜžL

KœÝX˜\œ˜^JˆÈKˆÈH
È[ŠNÂ‚_B‚[]ØXÚY]UšY]ÓY[[ÜžLH[Â‚Y[˜Ý[ÛˆÙ]]UšY]ÓY[[ÜžL

HÂ‚BZYˆ
ØXÚY]UšY]ÓY[[ÜžLOOH[ØXÚY]UšY]ÓY[[ÜžL˜Y™™\‹™]XÚYOOHYHØXÚY]UšY]ÓY[[ÜžL˜Y™™\‹™]XÚYOOH›ÚY	‰ˆØXÚY]UšY]ÓY[[ÜžL˜Y™™\ˆOOHØ\ÛK›Y[[ÜžK˜Y™™\ŠHØXÚY]UšY]ÓY[[ÜžLH™]È]UšY]ÊØ\ÛK›Y[[ÜžK˜Y™™\ŠNÂ‚B\™]\›ˆØXÚY]UšY]ÓY[[ÜžLÂ‚_B‚[]ØXÚY›Ø]Ì\œ˜^SY[[ÜžLH[Â‚Y[˜Ý[ÛˆÙ]›Ø]Ì\œ˜^SY[[ÜžL

HÂ‚BZYˆ
ØXÚY›Ø]Ì\œ˜^SY[[ÜžLOOH[ØXÚY›Ø]Ì\œ˜^SY[[ÜžL˜ž]S[™ÝOOH
HØXÚY›Ø]Ì\œ˜^SY[[ÜžLH™]È›Ø]Ì\œ˜^JØ\ÛK›Y[[ÜžK˜Y™™\ŠNÂ‚B\™]\›ˆØXÚY›Ø]Ì\œ˜^SY[[ÜžLÂ‚_B‚Y[˜Ý[ÛˆÙ]Ýš[™Ñœ›ÛUØ\ÛL
‹[ŠHÂ‚B\ˆHˆˆÂ‚B\™]\›ˆXÛÙU^
‹[ŠNÂ‚_B‚[]ØXÚYZ[M\œ˜^SY[[ÜžLH[Â‚Y[˜Ý[ÛˆÙ]Z[M\œ˜^SY[[ÜžL

HÂ‚BZYˆ
ØXÚYZ[M\œ˜^SY[[ÜžLOOH[ØXÚYZ[M\œ˜^SY[[ÜžL˜ž]S[™ÝOOH
HØXÚYZ[M\œ˜^SY[[ÜžLH™]ÈZ[M\œ˜^JØ\ÛK›Y[[ÜžK˜Y™™\ŠNÂ‚B\™]\›ˆØXÚYZ[M\œ˜^SY[[ÜžLÂ‚_B‚[]ØXÚYZ[Ì\œ˜^SY[[ÜžLH[Â‚Y[˜Ý[ÛˆÙ]Z[Ì\œ˜^SY[[ÜžL

HÂ‚BZYˆ
ØXÚYZ[Ì\œ˜^SY[[ÜžLOOH[ØXÚYZ[Ì\œ˜^SY[[ÜžL˜ž]S[™ÝOOH
HØXÚYZ[Ì\œ˜^SY[[ÜžLH™]ÈZ[Ì\œ˜^JØ\ÛK›Y[[ÜžK˜Y™™\ŠNÂ‚B\™]\›ˆØXÚYZ[Ì\œ˜^SY[[ÜžLÂ‚_B‚[]ØXÚYZ[\œ˜^SY[[ÜžLH[Â‚Y[˜Ý[ÛˆÙ]Z[\œ˜^SY[[ÜžL

HÂ‚BZYˆ
ØXÚYZ[\œ˜^SY[[ÜžLOOH[ØXÚYZ[\œ˜^SY[[ÜžL˜ž]S[™ÝOOH
HØXÚYZ[\œ˜^SY[[ÜžLH™]ÈZ[\œ˜^JØ\ÛK›Y[[ÜžK˜Y™™\ŠNÂ‚B\™]\›ˆØXÚYZ[\œ˜^SY[[ÜžLÂ‚_B‚Y[˜Ý[Ûˆ[™Q\œ›ÜŠ‹\™ÜÊHÂ‚B]žHÂ‚BB\™]\›ˆ‹˜\J\Ë\™ÜÊNÂ‚B_HØ]Ú
JHÂ‚BBXÛÛœÝYHYÑ^\›œ™Y•X›L
JNÂ‚BB]Ø\ÛK—×ÝØš[™Ù[—Ù^—ÜÝÜ™JY
NÂ‚B_B‚_B‚Y[˜Ý[Ûˆ\ÓZÙS›Û™J
HÂ‚B\™]\›ˆOOH›ÚYOOH[Â‚_B‚Y[˜Ý[Ûˆ\ÜÐ\œ˜^LÌ•ÕØ\ÛL
\™ËX[ØÊHÂ‚BXÛÛœÝˆHX[ØÊ\™Ë›[™Ý
ˆ
HˆÂ‚BYÙ]Z[Ì\œ˜^SY[[ÜžL

KœÙ]
\™ËˆÈ
NÂ‚BUÐTÓWÕ‘PÕÔ—ÓSˆH\™Ë›[™ÝÂ‚B\™]\›ˆŽÂ‚_B‚Y[˜Ý[Ûˆ\ÜÐ\œ˜^QŒÌ•ÕØ\ÛL
\™ËX[ØÊHÂ‚BXÛÛœÝˆHX[ØÊ\™Ë›[™Ý
ˆ
HˆÂ‚BYÙ]›Ø]Ì\œ˜^SY[[ÜžL

KœÙ]
\™ËˆÈ
NÂ‚BUÐTÓWÕ‘PÕÔ—ÓSˆH\™Ë›[™ÝÂ‚B\™]\›ˆŽÂ‚_B‚Y[˜Ý[Ûˆ\ÜÔÝš[™ÕÕØ\ÛL
\™ËX[ØË™X[ØÊHÂ‚BZYˆ
™X[ØÈOOH›ÚY
HÂ‚BBXÛÛœÝYˆHØXÚY^[˜ÛÙ\‹™[˜ÛÙJ\™ÊNÂ‚BBXÛÛœÝˆHX[ØÊY‹›[™ÝJHˆÂ‚BBYÙ]Z[\œ˜^SY[[ÜžL

KœÝX˜\œ˜^J‹ˆ
ÈY‹›[™Ý
KœÙ]
YŠNÂ‚BBUÐTÓWÕ‘PÕÔ—ÓSˆHY‹›[™ÝÂ‚BB\™]\›ˆŽÂ‚B_B‚B[][ˆH\™Ë›[™ÝÂ‚B[]ˆHX[ØÊ[‹JHˆÂ‚BXÛÛœÝY[HHÙ]Z[\œ˜^SY[[ÜžL

NÂ‚B[]Ù™œÙ]HÂ‚BY›Üˆ
ÈÙ™œÙ][ŽÈÙ™œÙ]
ÊÊHÂ‚BBXÛÛœÝÛÙHH\™Ë˜Ú\ÛÙP]
Ù™œÙ]
NÂ‚BBZYˆ
ÛÙHˆLÊHœ™XZÎÂ‚BB[Y[VÜˆ
ÈÙ™œÙ]HHÛÙNÂ‚B_B‚BZYˆ
Ù™œÙ]OOH[ŠHÂ‚BBZYˆ
Ù™œÙ]OOH
H\™ÈH\™ËœÛXÙJÙ™œÙ]
NÂ‚BB\ˆH™X[ØÊ‹[‹[ˆHÙ™œÙ]
È\™Ë›[™Ý
ˆËJHˆÂ‚BBXÛÛœÝšY]ÈHÙ]Z[\œ˜^SY[[ÜžL

KœÝX˜\œ˜^Jˆ
ÈÙ™œÙ]ˆ
È[ŠNÂ‚BBXÛÛœÝ™]HØXÚY^[˜ÛÙ\‹™[˜ÛÙR[Ê\™ËšY]ÊNÂ‚BB[Ù™œÙ]
ÏH™]Üš][ŽÂ‚BB\ˆH™X[ØÊ‹[‹Ù™œÙ]JHˆÂ‚B_B‚BUÐTÓWÕ‘PÕÔ—ÓSˆHÙ™œÙ]Â‚B\™]\›ˆŽÂ‚_B‚Y[˜Ý[ÛˆZÙQœ›ÛQ^\›œ™Y•X›L
Y
HÂ‚BXÛÛœÝ˜[YHHØ\ÛK—×ÝØš[™Ù[—Ù^\›œ™YœË™Ù]
Y
NÂ‚B]Ø\ÛK—×Ù^\›œ™Y—ÝX›WÙX[ØÊY
NÂ‚B\™]\›ˆ˜[YNÂ‚_B‚[]ØXÚY^XÛÙ\ˆH™]È^XÛÙ\Š]‹N‹Â‚BZYÛ›Ü™P“ÓNˆYK‚BY˜][ˆYB‚_JNÂ‚XØXÚY^XÛÙ\‹™XÛÙJ
NÂ‚XÛÛœÝPVÔÐQT’WÑPÓÑWÐ–UTÈHŒMÍLÌŽÂ‚[][Pž]\ÑXÛÙYHÂ‚Y[˜Ý[ÛˆXÛÙU^
‹[ŠHÂ‚B[[Pž]\ÑXÛÙY
ÏH[ŽÂ‚BZYˆ
[Pž]\ÑXÛÙYHPVÔÐQT’WÑPÓÑWÐ–UTÊHÂ‚BBXØXÚY^XÛÙ\ˆH™]È^XÛÙ\Š]‹N‹Â‚BBBZYÛ›Ü™P“ÓNˆYK‚BBBY˜][ˆYB‚BB_JNÂ‚BBXØXÚY^XÛÙ\‹™XÛÙJ
NÂ‚BB[[Pž]\ÑXÛÙYH[ŽÂ‚B_B‚B\™]\›ˆØXÚY^XÛÙ\‹™XÛÙJÙ]Z[\œ˜^SY[[ÜžL

KœÝX˜\œ˜^J‹ˆ
È[ŠJNÂ‚_B‚XÛÛœÝØXÚY^[˜ÛÙ\ˆH™]È^[˜ÛÙ\Š
NÂ‚ZYˆ
J™[˜ÛÙR[Èˆ[ˆØXÚY^[˜ÛÙ\ŠJHØXÚY^[˜ÛÙ\‹™[˜ÛÙR[ÈH[˜Ý[ÛŠ\™ËšY]ÊHÂ‚BXÛÛœÝYˆHØXÚY^[˜ÛÙ\‹™[˜ÛÙJ\™ÊNÂ‚B]šY]ËœÙ]
YŠNÂ‚B\™]\›ˆÂ‚BB\™XYˆ\™Ë›[™Ý‚BB]Üš][ŽˆY‹›[™Ý‚B_NÂ‚_NÂ‚[]ÐTÓWÕ‘PÕÔ—ÓSˆHÂ‚[]Ø\ÛNÂ‚Y[˜Ý[Ûˆ×ÝØ™×Ùš[˜[^™WÚ[š]
[œÝ[˜ÙK[Ù[JHÂ‚B]Ø\ÛHH[œÝ[˜ÙK™^ÜÎÂ‚BXØXÚY]UšY]ÓY[[ÜžLH[Â‚BXØXÚY›Ø]Ì\œ˜^SY[[ÜžLH[Â‚BXØXÚYZ[M\œ˜^SY[[ÜžLH[Â‚BXØXÚYZ[Ì\œ˜^SY[[ÜžLH[Â‚BXØXÚYZ[\œ˜^SY[[ÜžLH[Â‚B]Ø\ÛK—×ÝØš[™Ù[—ÜÝ\

NÂ‚B\™]\›ˆØ\ÛNÂ‚_B‚X\Þ[˜È[˜Ý[Ûˆ×ÝØ™×ÛØY
[Ù[K[\ÜÊHÂ‚BZYˆ
\[Ùˆ™\ÜÛœÙHOOH™[˜Ý[Ûˆˆ	‰ˆ[Ù[H[œÝ[˜Ù[Ùˆ™\ÜÛœÙJHÂ‚BBZYˆ
\[ÙˆÙX\ÜÙ[X›Kš[œÝ[X]TÝ™X[Z[™ÈOOH™[˜Ý[ÛˆŠHžHÂ‚BBB\™]\›ˆ]ØZ]ÙX\ÜÙ[X›Kš[œÝ[X]TÝ™X[Z[™Ê[Ù[K[\ÜÊNÂ‚BB_HØ]Ú
JHÂ‚BBBZYˆ
[Ù[K›ÚÈ	‰ˆ^XÝY™\ÜÛœÙU\J[Ù[K\JH	‰ˆ[Ù[KšXY\œË™Ù]
ÛÛ[U\HŠHOOH˜\XØ][Û‹ÝØ\ÛHŠHÛÛœÛÛKØ\›Š—ÙX\ÜÙ[X›Kš[œÝ[X]TÝ™X[Z[™×˜Z[Y™XØ]\ÙH[Ý\ˆÙ\™\ˆÙ\È›ÝÙ\™HØ\ÛHÚ]\XØ][Û‹ÝØ\ÛWRSQH\Kˆ˜[[™È˜XÚÈÈÙX\ÜÙ[X›Kš[œÝ[X]WÚXÚ\ÈÛÝÙ\‹ˆÜšYÚ[˜[\œ›ÜŽ—ˆ‹JNÂ‚BBBY[ÙH›ÝÈNÂ‚BB_B‚BBXÛÛœÝž]\ÈH]ØZ][Ù[K˜\œ˜^PY™™\Š
NÂ‚BB\™]\›ˆ]ØZ]ÙX\ÜÙ[X›Kš[œÝ[X]Jž]\Ë[\ÜÊNÂ‚B_H[ÙHÂ‚BBXÛÛœÝ[œÝ[˜ÙHH]ØZ]ÙX\ÜÙ[X›Kš[œÝ[X]J[Ù[K[\ÜÊNÂ‚BBZYˆ
[œÝ[˜ÙH[œÝ[˜Ù[ÙˆÙX\ÜÙ[X›K’[œÝ[˜ÙJH™]\›ˆÂ‚BBBZ[œÝ[˜ÙK‚BBB[[Ù[B‚BB_NÂ‚BBY[ÙH™]\›ˆ[œÝ[˜ÙNÂ‚B_B‚BY[˜Ý[Ûˆ^XÝY™\ÜÛœÙU\J\JHÂ‚BB\ÝÚ]Ú
\JHÂ‚BBBXØ\ÙH˜˜\ÚXÈŽ‚‚BBBXØ\ÙH˜ÛÜœÈŽ‚‚BBBXØ\ÙH™Y˜][Žˆ™]\›ˆYNÂ‚BB_B‚BB\™]\›ˆ˜[ÙNÂ‚B_B‚_B‚X\Þ[˜È[˜Ý[Ûˆ×ÝØ™×Ú[š]
[Ù[WÛÜ—Ü]
HÂ‚BZYˆ
Ø\ÛHOOH›ÚY
H™]\›ˆØ\ÛNÂ‚BZYˆ
[Ù[WÛÜ—Ü]OOH›ÚY
HÂ‚BBZYˆ
Øš™XÝ™Ù]›ÝÝ\SÙŠ[Ù[WÛÜ—Ü]
HOOHØš™XÝœ›ÝÝ\JH
Û[Ù[WÛÜ—Ü]HH[Ù[WÛÜ—Ü]
NÂ‚BBY[ÙHÛÛœÛÛKØ\›Š\Ú[™È\™XØ]Y\˜[Y]\œÈ›ÜˆH[š]X[^˜][Ûˆ[˜Ý[ÛŽÈ\ÜÈHÚ[™ÛHØš™XÝ[œÝXYŠNÂ‚B_B‚BXÛÛœÝ[\ÜÈH×ÝØ™×ÙÙ]Ú[\ÜÊ
NÂ‚BZYˆ
\[Ùˆ[Ù[WÛÜ—Ü]OOHœÝš[™Èˆ\[Ùˆ™\]Y\ÝOOH™[˜Ý[Ûˆˆ	‰ˆ[Ù[WÛÜ—Ü][œÝ[˜Ù[Ùˆ™\]Y\Ý\[ÙˆT“OOH™[˜Ý[Ûˆˆ	‰ˆ[Ù[WÛÜ—Ü][œÝ[˜Ù[ÙˆT“
H[Ù[WÛÜ—Ü]H™]Ú
[Ù[WÛÜ—Ü]
NÂ‚BXÛÛœÝÈ[œÝ[˜ÙK[Ù[HHH]ØZ]×ÝØ™×ÛØY
]ØZ][Ù[WÛÜ—Ü][\ÜÊNÂ‚B\™]\›ˆ×ÝØ™×Ùš[˜[^™WÚ[š]
[œÝ[˜ÙK[Ù[JNÂ‚_B‚KËÈÙ[™™YÚ[Û‚‚KËÈÜ™YÚ[ÛˆÜ˜ËÝÛÜšÙ\‹Â‚XÛÛœÝœÒ[™\œÈHÂ‚B\ÛÜÜ]ÌM‹‚B\ÛÜÜ]ÌÌ‹‚B[ØYXÚÙYÜ]Ë‚B[ØY^Ü]Ë‚B][žSÙXÚÙYÜ]Ë‚B\]X[]SÙXÚÙYÜ]Ë‚B][žSÙ^Ü]Ë‚B\]X[]SÙ^Ü]Ë‚B[™]ÓÙ™YK‚B[™]ÔÚ\™YÙ™YK‚BZ[š]Ù™YK‚BY\ÜÜÙSÙ™YK‚B]\]SÙ™Y\Ë‚B]˜]™\œÙSÙ™Y\Ë‚BYÙ]Ù™YS]™[‚B[™^Ú[šÂ‚_NÂ‚X\Þ[˜È[˜Ý[ÛˆÛ“Y\ÜØYÙJ]™[
HÂ‚BXÛÛœÝÈY˜[YK\™ÜÈHH]™[™]NÂ‚B]žHÂ‚BBXÛÛœÝ[™\ˆHœÒ[™\œÖÛ˜[YWNÂ‚BBZYˆ
Z[™\ŠH›ÝÈ™]È\œ›ÜŠ[šÛ›ÝÛˆÛÜšÙ\ˆ”Îˆ	Û˜[Y_W
NÂ‚BBXÛÛœÝÙ[™Ý]\ÈH
]JHOˆÂ‚BBB\Ù[‹œÜÝY\ÜØYÙJÂ‚BBBBZY‚BBBB\Ý]\Îˆ]B‚BBB_KÈ˜[œÙ™\ŽˆÙ]˜[œÙ™\˜X›J]JHJNÂ‚BB_NÂ‚BBXÛÛœÝ™\Ý[H]ØZ][™\Š\™ÜËÈÙ[™Ý]\ÈJNÂ‚BB\Ù[‹œÜÝY\ÜØYÙJÂ‚BBBZY‚BBB\™\Ý[‚BB_KÈ˜[œÙ™\ŽˆÙ]˜[œÙ™\˜X›J™\Ý[
HJNÂ‚B_HØ]Ú
\œ›ÜŠHÂ‚BBXÛÛœÛÛKØ\›ŠÛÜšÙ\ˆ\œ›ÜŽˆ	Ù\œ›ÜŸW
NÂ‚BB\Ù[‹œÜÝY\ÜØYÙJÂ‚BBBZY‚BBBY\œ›Ü‹‚BBB]˜\Yˆ\œ›Üˆ[œÝ[˜Ù[ÙˆÙX\ÜÙ[X›K”[[YQ\œ›Ü‚‚BB_KÈ˜[œÙ™\ŽˆÙ]˜[œÙ™\˜X›J\œ›ÜŠHJNÂ‚B_B‚_B‚Y[˜Ý[ÛˆÛÜÜ]ÌMŠÈ[TÜ]Ë™XY˜XÚËÜ™\š[™ÈJHÂ‚B\™]\›ˆÂ‚BBXXÝ]™TÜ]ÎˆÛÜÜÜ]Ê[TÜ]Ë™XY˜XÚËÜ™\š[™ÊK‚BB\™XY˜XÚË‚BB[Ü™\š[™Â‚B_NÂ‚_B‚Y[˜Ý[ÛˆÛÜÜ]ÌÌŠÈ[TÜ]Ë™XY˜XÚËÜ™\š[™ÈJHÂ‚B\™]\›ˆÂ‚BBXXÝ]™TÜ]ÎˆÛÜÌ—ÜÜ]Ê[TÜ]Ë™XY˜XÚËÜ™\š[™ÊK‚BB\™XY˜XÚË‚BB[Ü™\š[™Â‚B_NÂ‚_B‚X\Þ[˜È[˜Ý[ÛˆXÛÙPž]\Õ\›
ÈXÛÙ\‹š[Pž]\Ë\›™\]Y\ÝXY\‹Ú]Ü™Y[X[ËÚ[šÙYÚ[šÙY[™ÝÙ[™Ý]\ÈJHÂ‚B[]™XYÝ™X[NÂ‚B[]Ý™X[S[™ÝHÂ‚BZYˆ
š[Pž]\ÊHÂ‚BB\™XYÝ™X[HH™]È™XYX›TÝ™X[JÈÝ\
ÛÛ›Û\ŠHÂ‚BBBXÛÛ›Û\‹™[œ]Y]YJš[Pž]\ÊNÂ‚BBBXÛÛ›Û\‹˜ÛÜÙJ
NÂ‚BB_HJNÂ‚BB\Ý™X[S[™ÝHš[Pž]\Ë›[™ÝÂ‚B_H[ÙHYˆ
\›
HÂ‚BBXÛÛœÝ™\]Y\ÝH™]È™\]Y\Ý
\›Â‚BBBZXY\œÎˆ™\]Y\ÝXY\ˆÈ™]ÈXY\œÊ™\]Y\ÝXY\ŠHˆ›ÚY‚BBBXÜ™Y[X[ÎˆÚ]Ü™Y[X[ÈÈš[˜ÛYHˆˆœØ[YK[ÜšYÚ[ˆ‚‚BB_JNÂ‚BBXÛÛœÝ™\ÜÛœÙHH]ØZ]™]Ú
™\]Y\Ý
NÂ‚BBZYˆ
\™\ÜÛœÙK›ÚÈ\™\ÜÛœÙK˜›ÙJH›ÝÈ™]È\œ›ÜŠ˜Z[YÈ™]Ú—	Ý\›HŽˆ	Ü™\ÜÛœÙKœÝ]\ßH	Ü™\ÜÛœÙKœÝ]\Õ^W
NÂ‚BB\™XYÝ™X[HH™\ÜÛœÙK˜›ÙNÂ‚BBXÛÛœÝÛÛ[[™ÝH[X™\‹œ\œÙR[
™\ÜÛœÙKšXY\œË™Ù]
ÛÛ[S[™ÝŠHŒŠNÂ‚BB\Ý™X[S[™ÝH[X™\‹š\Ó˜SŠÛÛ[[™Ý
HÈˆÛÛ[[™ÝÂ‚B_H[ÙHYˆ
Ú[šÙY
HÂ‚BB\™XYÝ™X[HH™]È™XYX›TÝ™X[JÈ\Þ[˜ÈÝ\
ÛÛ›Û\ŠHÂ‚BBBX\Þ[˜È[˜Ý[Ûˆ™XY™^

HÂ‚BBBBXÛÛœÝ™XY™^Ú[šÈH™]È›ÛZ\ÙJ
™\ÛÛ™JHOˆÂ‚BBBBB[™^Ú[šÕØZ]\ˆH™\ÛÛ™NÂ‚BBBB_JNÂ‚BBBB\Ù[™Ý]\ÊÈ™^Ú[šÎˆYHJNÂ‚BBBBXÛÛœÝ™^Ú[šÈH]ØZ]™XY™^Ú[šÎÂ‚BBBBZYˆ
™^Ú[šË›[™ÝOOH
HÂ‚BBBBBXÛÛ›Û\‹˜ÛÜÙJ
NÂ‚BBBBB\™]\›ˆYNÂ‚BBBB_B‚BBBBXÛÛ›Û\‹™[œ]Y]YJ™^Ú[šÊNÂ‚BBBB\™]\›ˆ˜[ÙNÂ‚BBB_B‚BBB[]š[˜[Â‚BBBYÂ‚BBBBYš[˜[H]ØZ]™XY™^

NÂ‚BBB]Ú[H
Yš[˜[
NÂ‚BB_HJNÂ‚BB\Ý™X[S[™ÝHÚ[šÙY[™ÝÏÈÂ‚B_H[ÙH›ÝÈ™]È\œ›ÜŠ“›È\›Üˆš[Pž]\È›ÝšYYŠNÂ‚BXÛÛœÝ™XY\ˆH™XYÝ™X[K™Ù]™XY\Š
NÂ‚B[]ØYYHÂ‚B]Ú[H
YJHÂ‚BBXÛÛœÝÈÛ™K˜[YHHH]ØZ]™XY\‹œ™XY

NÂ‚BBZYˆ
Û™JHÂ‚BBB\™XY\‹œ™[X\ÙSØÚÊ
NÂ‚BBBXœ™XZÎÂ‚BB_B‚BB[ØYY
ÏH˜[YK›[™ÝÂ‚BB\Ù[™Ý]\ÊÂ‚BBB[ØYY‚BBB]Ý[ˆÝ™X[S[™Ý‚BB_JNÂ‚BBYXÛÙ\‹œ\Ú
˜[YJNÂ‚B_B‚B\™]\›ˆXÛÙ\‹™š[š\Ú

NÂ‚_B‚Y[˜Ý[ÛˆÔXÚÙY™\Ý[
XÚÙY
HÂ‚B\™]\›ˆÂ‚BB[[TÜ]ÎˆXÚÙY›[TÜ]Ë‚BB\XÚÙY\œ˜^NˆXÚÙYœXÚÙY‚BBY^˜NˆÂ‚BBB\ÚNˆXÚÙYœÚK‚BBB\ÚŽˆXÚÙYœÚ‹‚BBB\ÚÎˆXÚÙYœÚË‚BBB\ÚPÛÙ\ÎˆXÚÙYœÚPÛÙ\Ë‚BBB\ÚÛÙ\ÎˆXÚÙYœÚÛÙ\Ë‚BBB\ÚÐÛÙ\ÎˆXÚÙYœÚÐÛÙ\Ë‚BBB[Ù™YNˆXÚÙY›Ù™YB‚BB_K‚BB\Ü][˜ÛÙ[™ÎˆXÚÙYœÜ][˜ÛÙ[™Â‚B_NÂ‚_B‚X\Þ[˜È[˜Ý[ÛˆØYXÚÙYÜ]ÊÈ\›™\]Y\ÝXY\‹Ú]Ü™Y[X[Ëš[Pž]\Ëš[U\K]˜[YKÚ[šÙYÚ[šÙY[™Ý[˜ÛÙ[™ËÙÙ˜\ÙKÙX›Ý™K›Û“ÙÚPÛÙ\ËÚÛÙ\ËÚÐÛÙ\ÈKÈÙ[™Ý]\ÈJHÂ‚BZYˆ
[Ù
HÂ‚BBXÛÛœÝ™\Ý[HÔXÚÙY™\Ý[
]ØZ]XÛÙPž]\Õ\›
Â‚BBBYXÛÙ\ŽˆXÛÙWÝ×ÜXÚÙYÜ]Êš[U\K]˜[YHÏÈ\›[˜ÛÙ[™ËÚPÛÙ\ËÚÛÙ\ËÚÐÛÙ\ÊK‚BBBYš[Pž]\Ë‚BBB]\›‚BBB\™\]Y\ÝXY\‹‚BBB]Ú]Ü™Y[X[Ë‚BBBXÚ[šÙY‚BBBXÚ[šÙY[™Ý‚BBB\Ù[™Ý]\Â‚BB_JJNÂ‚BBZYˆ
™\Ý[œÜ][˜ÛÙ[™Ë›ÙÜXÚ]JH™]\›ˆÈÙÜ]Îˆ™\Ý[NÂ‚BB\™]\›ˆ™\Ý[Â‚B_B‚BXÛÛœÝXÛÙYH]ØZ]XÛÙPž]\Õ\›
Â‚BBYXÛÙ\ŽˆXÛÙWÝ×ØÜÜ]\œ˜^Jš[U\K]˜[YHÏÈ\›[˜ÛÙ[™ÊK‚BBYš[Pž]\Ë‚BB]\›‚BB\™\]Y\ÝXY\‹‚BB]Ú]Ü™Y[X[Ë‚BBXÚ[šÙY‚BBXÚ[šÙY[™Ý‚BB\Ù[™Ý]\Â‚B_JNÂ‚BZYˆ
XÛÙYš\×ÛÙ

JH™]\›ˆÈÙÜ]ÎˆÔXÚÙY™\Ý[
XÛÙY×ÜXÚÙYÜ]×ÛÙ

JHNÂ‚BZYˆ
ÙX›Ý™HOOH›ÚY
HÂ‚BBZYˆ
XÛÙY›[Š
HÙX›Ý™JH™]\›ˆÔXÚÙY™\Ý[
XÛÙY×ÜXÚÙYÜ]Ê
JNÂ‚B_B‚B[]™\Ý[HßNÂ‚BZYˆ
›Û“Ù
H™\Ý[HÔXÚÙY™\Ý[
XÛÙY×ÜXÚÙYÜ]Ê
JNÂ‚BXÛÛœÝ[š]X[Ü]ÈHXÛÙY›[Š
NÂ‚BXÛÛœÝÙ˜[YHHÙOOHœ]X[]HˆÈš]ˆˆ•[žHŽÂ‚BXÛÛœÛÛK›ÙÊØYY	Ú[š]X[Ü]ßHÜ]ËˆÝ\[™È	ÛÙ˜[Y_HÑZ[‹‹—
NÂ‚BXÛÛœÝÙÝ\H\™›Ü›X[˜ÙK››ÝÊ
NÂ‚BZYˆ
ÙOOHœ]X[]HŠHÂ‚BBXÛÛœÝ˜\ÙHHX]›X^
KŒKX]›Z[Š‹Ù˜\ÙHÏÈKŒJJNÂ‚BBYXÛÙY˜š]ÛÙ
˜\ÙJNÂ‚B_H[ÙHÂ‚BBXÛÛœÝ˜\ÙHHX]›X^
KŒKX]›Z[Š‹Ù˜\ÙHÏÈKJJNÂ‚BBYXÛÙY[žWÛÙ
˜\ÙK˜[ÙJNÂ‚B_B‚BXÛÛœÝÙ\˜][ÛˆH\™›Ü›X[˜ÙK››ÝÊ
HHÙÝ\Â‚BXÛÛœÛÛK›ÙÊ	ÛÙ˜[Y_HÑˆ	Ú[š]X[Ü]ßHOˆ	ÙXÛÙY›[Š
_H
	ÛÙ\˜][ÛŸH\ÊW
NÂ‚BXÛÛœÝÙXÚÙYHXÛÙY×ÜXÚÙYÜ]×ÛÙ

NÂ‚B\™\Ý[›ÙÜ]ÈHÔXÚÙY™\Ý[
ÙXÚÙY
NÂ‚B\™]\›ˆ™\Ý[Â‚_B‚Y[˜Ý[ÛˆÑ^™\Ý[
XÚÙY
HÂ‚B\™]\›ˆÂ‚BB[[TÜ]ÎˆXÚÙY›[TÜ]Ë‚BBY^\œ˜^\ÎˆÜXÚÙY™^XÚÙY™^WK‚BBY^˜NˆÂ‚BBB\ÚNˆXÚÙYœÚK‚BBB\ÚŽˆXÚÙYœÚ‹‚BBB\ÚØNˆXÚÙYœÚØK‚BBB\ÚØŽˆXÚÙYœÚØ‹‚BBB\ÚPÛÙ\ÎˆXÚÙYœÚPÛÙ\Ë‚BBB\ÚÛÙ\ÎˆXÚÙYœÚÛÙ\Ë‚BBB\ÚÐÛÙ\ÎˆXÚÙYœÚÐÛÙ\Ë‚BBB[Ù™YNˆXÚÙY›Ù™YB‚BB_B‚B_NÂ‚_B‚X\Þ[˜È[˜Ý[ÛˆØY^Ü]ÊÈ\›™\]Y\ÝXY\‹Ú]Ü™Y[X[Ëš[Pž]\Ëš[U\K]˜[YKÚ[šÙYÚ[šÙY[™ÝÙÙ˜\ÙKÙX›Ý™K›Û“ÙÚPÛÙ\ËÚÛÙ\ËÚÐÛÙ\ÈKÈÙ[™Ý]\ÈJHÂ‚BZYˆ
[Ù
HÂ‚BBXÛÛœÝ™\Ý[HÑ^™\Ý[
]ØZ]XÛÙPž]\Õ\›
Â‚BBBYXÛÙ\ŽˆXÛÙWÝ×Ù^Ü]Êš[U\K]˜[YHÏÈ\›ÚPÛÙ\ËÚÛÙ\ËÚÐÛÙ\ÊK‚BBBYš[Pž]\Ë‚BBB]\›‚BBB\™\]Y\ÝXY\‹‚BBB]Ú]Ü™Y[X[Ë‚BBBXÚ[šÙY‚BBBXÚ[šÙY[™Ý‚BBB\Ù[™Ý]\Â‚BB_JJNÂ‚BBZYˆ
™\Ý[™^˜K›Ù™YJH™]\›ˆÈÙÜ]Îˆ™\Ý[NÂ‚BB\™]\›ˆ™\Ý[Â‚B_B‚BXÛÛœÝXÛÙYH]ØZ]XÛÙPž]\Õ\›
Â‚BBYXÛÙ\ŽˆXÛÙWÝ×ÙÜÜ]\œ˜^Jš[U\K]˜[YHÏÈ\›
K‚BBYš[Pž]\Ë‚BB]\›‚BB\™\]Y\ÝXY\‹‚BB]Ú]Ü™Y[X[Ë‚BBXÚ[šÙY‚BBXÚ[šÙY[™Ý‚BB\Ù[™Ý]\Â‚B_JNÂ‚BZYˆ
XÛÙYš\×ÛÙ

JH™]\›ˆÈÙÜ]ÎˆÑ^™\Ý[
XÛÙY×Ù^Ü]×ÛÙ

JHNÂ‚BZYˆ
ÙX›Ý™HOOH›ÚY
HÂ‚BBZYˆ
XÛÙY›[Š
HÙX›Ý™JH™]\›ˆÑ^™\Ý[
XÛÙY×Ù^Ü]Ê
JNÂ‚B_B‚B[]™\Ý[HßNÂ‚BZYˆ
›Û“Ù
H™\Ý[HÑ^™\Ý[
XÛÙY×Ù^Ü]Ê
JNÂ‚BXÛÛœÝ[š]X[Ü]ÈHXÛÙY›[Š
NÂ‚BXÛÛœÝÙ˜[YHHÙOOHœ]X[]HˆÈš]ˆˆ•[žHŽÂ‚BXÛÛœÛÛK›ÙÊØYY	Ú[š]X[Ü]ßHÜ]ËˆÝ\[™È	ÛÙ˜[Y_HÑZ[‹‹—
NÂ‚BXÛÛœÝÙÝ\H\™›Ü›X[˜ÙK››ÝÊ
NÂ‚BZYˆ
ÙOOHœ]X[]HŠHÂ‚BBXÛÛœÝ˜\ÙHHX]›X^
KŒKX]›Z[Š‹Ù˜\ÙHÏÈKÍJJNÂ‚BBYXÛÙY˜š]ÛÙ
˜\ÙJNÂ‚B_H[ÙHÂ‚BBXÛÛœÝ˜\ÙHHX]›X^
KŒKX]›Z[Š‹Ù˜\ÙHÏÈKJJNÂ‚BBYXÛÙY[žWÛÙ
˜\ÙK˜[ÙJNÂ‚B_B‚BXÛÛœÝÙ\˜][ÛˆH\™›Ü›X[˜ÙK››ÝÊ
HHÙÝ\Â‚BXÛÛœÛÛK›ÙÊ	ÛÙ˜[Y_HÑˆ	Ú[š]X[Ü]ßHOˆ	ÙXÛÙY›[Š
_H
	ÛÙ\˜][ÛŸH\ÊW
NÂ‚BXÛÛœÝÙXÚÙYHXÛÙY×Ù^Ü]×ÛÙ

NÂ‚B\™\Ý[›ÙÜ]ÈHÑ^™\Ý[
ÙXÚÙY
NÂ‚B\™]\›ˆ™\Ý[Â‚_B‚X\Þ[˜È[˜Ý[Ûˆ[žSÙXÚÙYÜ]ÊÈ[TÜ]ËXÚÙY\œ˜^K^˜KÙ˜\ÙK™Ø˜K[˜ÛÙ[™ÈJHÂ‚BXÛÛœÝ˜\ÙHHX]›X^
KŒKX]›Z[Š‹Ù˜\ÙHÏÈKJJNÂ‚BXÛÛœÝÙÝ\H\™›Ü›X[˜ÙK››ÝÊ
NÂ‚BXÛÛœÝXÛÙYH[žWÛÙÜXÚÙYÜ]Ê[TÜ]ËXÚÙY\œ˜^K^˜K˜\ÙK˜[ÙK™Ø˜K[˜ÛÙ[™ÊNÂ‚BXÛÛœÝÙ\˜][ÛˆH\™›Ü›X[˜ÙK››ÝÊ
HHÙÝ\Â‚BXÛÛœÝ™\Ý[HÔXÚÙY™\Ý[
XÛÙY
NÂ‚BXÛÛœÛÛK›ÙÊ[žHÑˆ	Û[TÜ]ßHOˆ	Ü™\Ý[›[TÜ]ßH
	ÛÙ\˜][ÛŸH\ÊW
NÂ‚B\™]\›ˆ™\Ý[Â‚_B‚X\Þ[˜È[˜Ý[Ûˆ]X[]SÙXÚÙYÜ]ÊÈ[TÜ]ËXÚÙY\œ˜^K^˜KÙ˜\ÙK™Ø˜K[˜ÛÙ[™ÈJHÂ‚BXÛÛœÝ˜\ÙHHX]›X^
KŒKX]›Z[Š‹Ù˜\ÙHÏÈKÍJJNÂ‚BXÛÛœÝÙÝ\H\™›Ü›X[˜ÙK››ÝÊ
NÂ‚BXÛÛœÝXÛÙYHš]ÛÙÜXÚÙYÜ]Ê[TÜ]ËXÚÙY\œ˜^K^˜K˜\ÙK™Ø˜K[˜ÛÙ[™ÊNÂ‚BXÛÛœÝÙ\˜][ÛˆH\™›Ü›X[˜ÙK››ÝÊ
HHÙÝ\Â‚BXÛÛœÝ™\Ý[HÔXÚÙY™\Ý[
XÛÙY
NÂ‚BXÛÛœÛÛK›ÙÊš]Ñˆ	Û[TÜ]ßHOˆ	Ü™\Ý[›[TÜ]ßH
	ÛÙ\˜][ÛŸH\ÊW
NÂ‚B\™]\›ˆ™\Ý[Â‚_B‚X\Þ[˜È[˜Ý[Ûˆ[žSÙ^Ü]ÊÈ[TÜ]Ë^\œ˜^\Ë^˜KÙ˜\ÙK™Ø˜K[˜ÛÙ[™ÈJHÂ‚BXÛÛœÝ˜\ÙHHX]›X^
KŒKX]›Z[Š‹Ù˜\ÙHÏÈKJJNÂ‚BXÛÛœÝÙÝ\H\™›Ü›X[˜ÙK››ÝÊ
NÂ‚BXÛÛœÝXÛÙYH[žWÛÙÙ^Ü]Ê[TÜ]Ë^\œ˜^\ÖÌK^\œ˜^\ÖÌWK^˜K˜\ÙK˜[ÙK™Ø˜JNÂ‚BXÛÛœÝÙ\˜][ÛˆH\™›Ü›X[˜ÙK››ÝÊ
HHÙÝ\Â‚BXÛÛœÝ™\Ý[HÑ^™\Ý[
XÛÙY
NÂ‚BXÛÛœÛÛK›ÙÊ[žHÑˆ	Û[TÜ]ßHOˆ	Ü™\Ý[›[TÜ]ßH
	ÛÙ\˜][ÛŸH\ÊW
NÂ‚B\™]\›ˆ™\Ý[Â‚_B‚X\Þ[˜È[˜Ý[Ûˆ]X[]SÙ^Ü]ÊÈ[TÜ]Ë^\œ˜^\Ë^˜KÙ˜\ÙK™Ø˜K[˜ÛÙ[™ÈJHÂ‚BXÛÛœÝ˜\ÙHHX]›X^
KŒKX]›Z[Š‹Ù˜\ÙHÏÈKÍJJNÂ‚BXÛÛœÝÙÝ\H\™›Ü›X[˜ÙK››ÝÊ
NÂ‚BXÛÛœÝXÛÙYHš]ÛÙÙ^Ü]Ê[TÜ]Ë^\œ˜^\ÖÌK^\œ˜^\ÖÌWK^˜K˜\ÙK™Ø˜JNÂ‚BXÛÛœÝÙ\˜][ÛˆH\™›Ü›X[˜ÙK››ÝÊ
HHÙÝ\Â‚BXÛÛœÝ™\Ý[HÑ^™\Ý[
XÛÙY
NÂ‚BXÛÛœÛÛK›ÙÊš]Ñˆ	Û[TÜ]ßHOˆ	Ü™\Ý[›[TÜ]ßH
	ÛÙ\˜][ÛŸH\ÊW
NÂ‚B\™]\›ˆ™\Ý[Â‚_B‚Y[˜Ý[Ûˆ™]ÓÙ™YJÈØ\XÚ]HJHÂ‚BXÛÛœÝÈÙYHH™]×ÛÙÝ™YJØ\XÚ]JNÂ‚B\™]\›ˆÈÙYNÂ‚_B‚Y[˜Ý[Ûˆ™]ÔÚ\™YÙ™YJÈÙYJHÂ‚BXÛÛœÝÈÙYˆ™]ÓÙYHH™]×ÜÚ\™YÛÙÝ™YJÙY
NÂ‚B\™]\›ˆÈÙYˆ™]ÓÙYNÂ‚_B‚Y[˜Ý[Ûˆ[š]Ù™YJÈ[TÜ]ËÙ™YHJHÂ‚BXÛÛœÝÈÙYÚ[šÕÔYÙHHH[š]ÛÙÝ™YJ[TÜ]ËÙ™YJNÂ‚B\™]\›ˆÂ‚BB[ÙY‚BBXÚ[šÕÔYÙB‚B_NÂ‚_B‚Y[˜Ý[Ûˆ\ÜÜÙSÙ™YJÈÙYJHÂ‚BY\ÜÜÙWÛÙÝ™YJÙY
NÂ‚_B‚Y[˜Ý[Ûˆ\]SÙ™Y\ÊÈ˜[™Ù\ÈJHÂ‚B]\]WÛÙÝ™Y\Ê™]ÈZ[Ì\œ˜^J˜[™Ù\Ë›X\

ÈÙYJHOˆÙY
JK™]ÈZ[Ì\œ˜^J˜[™Ù\Ë›X\

ÈYÙP˜\ÙHJHOˆYÙP˜\ÙJJK™]ÈZ[Ì\œ˜^J˜[™Ù\Ë›X\

ÈÚ[šÐ˜\ÙHJHOˆÚ[šÐ˜\ÙJJK™]ÈZ[Ì\œ˜^J˜[™Ù\Ë›X\

ÈÛÝ[JHOˆÛÝ[
JK˜[™Ù\Ë›X\

ÈÙ™YQ]HJHOˆÙ™YQ]JJNÂ‚_B‚Y[˜Ý[Ûˆ˜]™\œÙSÙ™Y\ÊÈX^Ü]Ë^[ØØ[S[Z]\Ý^[[Z][œÝ[˜Ù\Ë˜]™\œÙS[ÙHJHÂ‚BXÛÛœÝÙ^R[œÝ[˜Ù\ÈHØš™XÝ™[šY\Ê[œÝ[˜Ù\ÊNÂ‚BXÛÛœÝÙYÈH™]ÈZ[Ì\œ˜^JÙ^R[œÝ[˜Ù\Ë›X\

×ÚÙ^K[œÝ[˜ÙWJHOˆ[œÝ[˜ÙK›ÙY
JNÂ‚BXÛÛœÝ›ÛÝYÙ\ÈH™]ÈZ[Ì\œ˜^JÙ^R[œÝ[˜Ù\Ë›X\

×ÚÙ^K[œÝ[˜ÙWJHOˆ[œÝ[˜ÙKœ›ÛÝYÙHÏÈŽMMÌŽMJJNÂ‚BXÛÛœÝšY]ÕÓØš™XÝÈH™]È›Ø]Ì\œ˜^JÙ^R[œÝ[˜Ù\Ë™›]X\

×ÚÙ^K[œÝ[˜ÙWJHOˆÂ‚BBZYˆ
[œÝ[˜ÙKšY]ÕÓØš™XÝÛÛË›[™ÝOOHMŠH›ÝÈ™]È\œ›ÜŠ’[˜ÛÜœ™XÝ\œ˜^HÚ^™H›ÜˆšY]ÕÓØš™XÝÛÛÈŠNÂ‚BB\™]\›ˆ[œÝ[˜ÙKšY]ÕÓØš™XÝÛÛÎÂ‚B_JJNÂ‚BXÛÛœÝÙØØ[\ÈH™]È›Ø]Ì\œ˜^JÙ^R[œÝ[˜Ù\Ë›X\

×ÚÙ^K[œÝ[˜ÙWJHOˆ[œÝ[˜ÙK›ÙØØ[JJNÂ‚BXÛÛœÝ™Z[™›Ý™X]\ÈH™]È›Ø]Ì\œ˜^JÙ^R[œÝ[˜Ù\Ë›X\

×ÚÙ^K[œÝ[˜ÙWJHOˆ[œÝ[˜ÙK˜™Z[™›Ý™X]JJNÂ‚BXÛÛœÝÛÛ™Q›ÝŒÈH™]È›Ø]Ì\œ˜^JÙ^R[œÝ[˜Ù\Ë›X\

×ÚÙ^K[œÝ[˜ÙWJHOˆ[œÝ[˜ÙK˜ÛÛ™Q›ÝŒ
JNÂ‚BXÛÛœÝÛÛ™Q›ÝœÈH™]È›Ø]Ì\œ˜^JÙ^R[œÝ[˜Ù\Ë›X\

×ÚÙ^K[œÝ[˜ÙWJHOˆ[œÝ[˜ÙK˜ÛÛ™Q›ÝŠJNÂ‚BXÛÛœÝÛÛ™Q›Ý™X]\ÈH™]È›Ø]Ì\œ˜^JÙ^R[œÝ[˜Ù\Ë›X\

×ÚÙ^K[œÝ[˜ÙWJHOˆ[œÝ[˜ÙK˜ÛÛ™Q›Ý™X]JJNÂ‚BXÛÛœÝÈ[œÝ[˜ÙR[™XÙ\ËÚ[šÜË^[[Z]HH
˜]™\œÙS[ÙHOOH™[˜[ZXÈˆÈ[˜[ZX×Ý˜]™\œÙWÛÙÝ™Y\Èˆ˜]™\œÙWÛÙÝ™Y\ÊJX^Ü]Ë^[ØØ[S[Z]\Ý^[[Z]ÙYË›ÛÝYÙ\ËšY]ÕÓØš™XÝËÙØØ[\Ë™Z[™›Ý™X]\ËÛÛ™Q›Ý™X]\ËÛÛ™Q›ÝŒËÛÛ™Q›ÝœÊNÂ‚B\™]\›ˆÂ‚BBZÙ^R[™XÙ\ÎˆÙ^R[œÝ[˜Ù\Ëœ™YXÙJ
[™XÙ\ËÚÙ^KÚ[œÝ[˜ÙWK[™^
HOˆÂ‚BBBZ[™XÙ\ÖÚÙ^WHH[œÝ[˜ÙR[™XÙ\ÖÚ[™^NÂ‚BBB\™]\›ˆ[™XÙ\ÎÂ‚BB_KßJK‚BBXÚ[šÜË‚BB\^[[Z]‚B_NÂ‚_B‚Y[˜Ý[ÛˆÙ]Ù™YS]™[
ÈÙY]™[JHÂ‚B\™]\›ˆÙ]ÛÙÝ™YWÛ]™[
ÙY]™[
NÂ‚_B‚[]™^Ú[šÕØZ]\ˆH
ØÚ[šÊHOˆßNÂ‚X\Þ[˜È[˜Ý[Ûˆ™^Ú[šÊÈÚ[šÈJHÂ‚B[™^Ú[šÕØZ]\ŠÚ[šÊNÂ‚_B‚Y[˜Ý[ÛˆÙ]˜[œÙ™\˜X›JÝ
HÂ‚BXÛÛœÝY™™\œÈH×NÂ‚BXÛÛœÝÙY[ˆHÊˆ×ÔT‘W×È
‹È™]ÈÙ]

NÂ‚BY[˜Ý[Ûˆ˜]™\œÙJØšŠHÂ‚BBZYˆ
Øšˆ	‰ˆ\[ÙˆØšˆOOH›Øš™XÝˆ	‰ˆ\ÙY[‹š\ÊØšŠJHÂ‚BBB\ÙY[‹˜Y
ØšŠNÂ‚BBBZYˆ
Øšˆ[œÝ[˜Ù[Ùˆ\œ˜^PY™™\ŠHY™™\œËœ\Ú
ØšŠNÂ‚BBBY[ÙHYˆ
\œ˜^PY™™\‹š\ÕšY]ÊØšŠJHY™™\œËœ\Ú
Øš‹˜Y™™\ŠNÂ‚BBBY[ÙHYˆ
\œ˜^Kš\Ð\œ˜^JØšŠJHØš‹™›Ü‘XXÚ
˜]™\œÙJNÂ‚BBBY[ÙHØš™XÝ˜[Y\ÊØšŠK™›Ü‘XXÚ
˜]™\œÙJNÂ‚BB_B‚B_B‚B]˜]™\œÙJÝ
NÂ‚B\™]\›ˆY™™\œÎÂ‚_B‚X\Þ[˜È[˜Ý[Ûˆ[š]X[^™J
HÂ‚B[]™\ÛÛ™UØZ]›Ü“[Ù[NÂ‚BXÛÛœÝØZ]›Ü“[Ù[HH™]È›ÛZ\ÙJ
™\ÛÛ™JHOˆÂ‚BB\™\ÛÛ™UØZ]›Ü“[Ù[HH™\ÛÛ™NÂ‚B_JNÂ‚BXÛÛœÝ[™[™ÈH×NÂ‚BXÛÛœÝY™™\“Y\ÜØYÙHH
]™[
HOˆÂ‚BBZYˆ
]™[™]K›˜[YHOOHš[š]]Ø\ÛHŠHÂ‚BBB\™\ÛÛ™UØZ]›Ü“[Ù[J]™[™]K›[Ù[JNÂ‚BBB\™]\›ŽÂ‚BB_B‚BB\[™[™Ëœ\Ú
]™[
NÂ‚B_NÂ‚B\Ù[‹˜Y]™[\Ý[™\Š›Y\ÜØYÙH‹Y™™\“Y\ÜØYÙJNÂ‚BX]ØZ]×ÝØ™×Ú[š]
È[Ù[WÛÜ—Ü]ˆ]ØZ]ØZ]›Ü“[Ù[HJNÂ‚B\Ù[‹œ™[[Ý™Q]™[\Ý[™\Š›Y\ÜØYÙH‹Y™™\“Y\ÜØYÙJNÂ‚B\Ù[‹˜Y]™[\Ý[™\Š›Y\ÜØYÙH‹Û“Y\ÜØYÙJNÂ‚BY›Üˆ
ÛÛœÝ]™[Ùˆ[™[™ÊHÛ“Y\ÜØYÙJ]™[
NÂ‚B\[™[™Ë›[™ÝHÂ‚_B‚Z[š]X[^™J
K˜Ø]Ú
ÛÛœÛÛK™\œ›ÜŠNÂ‚KËÈÙ[™™YÚ[Û‚ŸJJ
NÂ‚‹ËÈÈÛÝ\˜ÙSX\[™ÕT“]ÛÜšÙ\‹PÛœÞœÛUKKšœË›X\Œ]\[ÙˆÙ[X	‰œÙ[‹›Ø‰‰›™]È›ØŠØ
Ù[‹•T“Ù[‹ÙXšÚ]T“
Kœ™]›ÚÙSØš™XÝT“
Ù[‹›ØØ][Û‹š™YŠNØÌ—KÝ\N˜^Ú˜]˜\ØÜš\ØÚ\œÙ]]]‹NJNÙ[˜Ý[ÛˆLŠJ^Û]Ýž^ÚYŠJ]Œ‰‰ŠÙ[‹•T“Ù[‹ÙXšÚ]T“
K˜Ü™X]SØš™XÝT“
ŒŠJJ]›ÝØÛ][™]ÈÛÜšÙ\ŠÛ˜[YN™OË›˜[Y_JNÜ™]\›ˆ‹˜Y]™[\Ý[™\Š\œ›Ü˜

OOžÊÙ[‹•T“Ù[‹ÙXšÚ]T“
Kœ™]›ÚÙSØš™XÝT“

_JKŸXØ]ÚÜ™]\›ˆ™]ÈÛÜšÙ\Š]N^Ú˜]˜\ØÜš\ØÚ\œÙ]]]‹N
Ù[˜ÛÙUT’PÛÛ\Û™[
ÌŠKÛ˜[YN™OË›˜[Y_J__]˜\ˆŒXÛ\ÜÈ^ÜÝ]XÞÝ\Ë˜Ý\œ™[YLXÛÛœÝXÝÜŠ
^Ý\Ëœ]Y]YO[[\Ë›Y\ÜØYÙ\Ï^ßK\Ë˜\YHLK\ËÛÜšÙ\[™]ÈL‹\ËÛÜšÙ\‹›Û›Y\ÜØYÙOYOO\Ë›Û“Y\ÜØYÙJJKL‹[ŠOOžÝ\ËÛÜšÙ\‹œÜÝY\ÜØYÙJÛ˜[YN˜[š]]Ø\ÛX[Ù[N™_J_J_[Û“Y\ÜØYÙJJ^Û]ÚY™\Ý[›‹\œ›ÜŽœ‹Ý]\ÎšK˜\Y˜_OYK™]NØI‰Š\Ë˜\YHL
NÛ]Ï]\Ë›Y\ÜØYÙ\ÖÝNÛÉ‰ŠOO]›ÚYÚOOO]›ÚYÊ[]H\Ë›Y\ÜØYÙ\ÖÝKËœ™\ÛÛ™JŠJN›Ë›Û”Ý]\ÏËŠJNŠ[]H\Ë›Y\ÜØYÙ\ÖÝKËœ™Z™XÝ
ŠJJ_]žQ^Û\Ú]™JJ^Ü™]\›ˆ\Ëœ]Y]YOO[[Ý\Ë™^Û\Ú]™JJN›[X\Þ[˜È^Û\Ú]™JJ^Û]]\Ëœ]Y]YNÝO[[Ý\Ëœ]Y]YOV×N˜]ØZ]™]È›ÛZ\ÙJOOžÝœ\Ú


OO™J›ÚY
J_JNÝž^Ü™]\›ˆ]ØZ]J\Ê_Yš[˜[^Ý\Ëœ]Y]YHO[[	‰Š\Ëœ]Y]YK›[™ÝOOLÝ\Ëœ]Y]YO[[\Ëœ]Y]YKœÚY

J
J__X\Þ[˜ÈØ[
‹^ßJ^Û]OJÊÙK˜Ý\œ™[YO[™]È›ÛZ\ÙJ
K
OOžÝ\Ë›Y\ÜØYÙ\ÖÚWO^Ü™\ÛÛ™N™K™Z™XÝÛ”Ý]\Îœ‹›Û”Ý]\ß_JNÜ™]\›ˆ\ËÛÜšÙ\‹œÜÝY\ÜØYÙJÚYšK˜[YN\™ÜÎ›ŸKÝ˜[œÙ™\Ž™[˜Ý[ÛŠJ^Û]V×K[™]ÈÙ]Ù[˜Ý[ÛˆŠJ^ÙI‰\[ÙˆOOXØš™XÝ	‰ˆ[‹š\ÊJI‰Š‹˜Y
JKH[œÝ[˜Ù[Ùˆ\œ˜^PY™™\Ýœ\Ú
JN\œ˜^PY™™\‹š\ÕšY]ÊJOÝœ\Ú
K˜Y™™\ŠN\œ˜^Kš\Ð\œ˜^JJOÙK™›Ü‘XXÚ
ŠN“Øš™XÝ˜[Y\ÊJK™›Ü‘XXÚ
ŠJ_\™]\›ˆŠJKJŠ_JK]ØZ]_Y\ÜÜÙJ
^Ý\ËÛÜšÙ\‹\›Z[˜]J
NÛ]OSØš™XÝ˜[Y\Ê\Ë›Y\ÜØYÙ\ÊNÝ\Ë›Y\ÜØYÙ\Ï^ßNÙ›ÜŠ]ÙˆJ]œ™Z™XÝ
\œ›ÜŠÛÜšÙ\ˆ\›Z[˜]X
J__K[™]ÈÛ\ÜÞØÛÛœÝXÝÜŠOM
^Ý\Ë›[UÛÜšÙ\œÏL\Ë™œ™Y[\ÝV×K\Ëœ]Y]YOV×K\Ë›X^ÛÜšÙ\œÏY_X\Þ[˜ÈÚ]ÛÜšÙ\ŠJ^Û]X]ØZ]\Ë˜[ØÕÛÜšÙ\Š
NÝž^Ü™]\›ˆ]ØZ]J
_Yš[˜[^Ý\Ë™œ™YUÛÜšÙ\Š
__X\Þ[˜È[ØÕÛÜšÙ\Š
^Û]O]\Ë™œ™Y[\ÝœÜ

NÚYŠJ\™]\›ˆNÚYŠ\Ë›[UÛÜšÙ\œÏ\Ë›X^ÛÜšÙ\œÊ^Û]O[™]ÈŒŽÜ™]\›ˆ\Ë›[UÛÜšÙ\œÊÏLK_\™]\›ˆ™]È›ÛZ\ÙJOOžÝ\Ëœ]Y]YKœ\Ú
J_J_Yœ™YUÛÜšÙ\ŠJ^ÚYŠ\Ë›[UÛÜšÙ\œÏ\Ë›X^ÛÜšÙ\œÊ^ËK]\Ë›[UÛÜšÙ\œÎÜ™]\›ŸZYŠK˜\Y
^ÙK™\ÜÜÙJ
K\Ë™œ™YUÛÜšÙ\Š™]ÈŒŠNÜ™]\›Ÿ[]]\Ëœ]Y]YKœÚY

NÝÝ
JN\Ë™œ™Y[\Ýœ\Ú
J__KÌ^Ý\N˜ÜÜ]KÌ^Ý\N˜ÛÝ”Ü]KÌ^Ý\N˜XÚÙYÜ]ØK^Ý\N˜^Ü]ØKLYOO›™]ÈM
ÙÜÜ]™_JKMYOO›™]È
ÙÜÜ]™_JKJÙÜÜ]™K›YÜÎ[™^›‹Ù[\Žœ‹ØØ[\ÎšK]X]\›š[ÛŽ˜K™Ø˜N›Ë™ØŽœËÜXÚ]N˜Ë›NKŽ™Ž™‹ÎœŽ›_JOO›™]ÈÍ
ÙÜÜ]™K›YÜÎ[™^›‹Ù[\Žœ‹ØØ[\ÎšK]X]\›š[ÛŽ˜K™Ø˜N›Ë™ØŽœËÜXÚ]N˜Ë›NKŽ™Ž™‹ÎœŽ›_JKJKÜØØ[N›Ý]N›‹˜[œÛ]Nœ‹™XÛÛÜŽš_JOO›™]ÈÍ
ÙÜÜ]™KØØ[N›Ý]N›‹˜[œÛ]Nœ‹™XÛÛÜŽš_JKYOO›™]ÈÍ
Ú[™^™_JKMYOO›™]ÈÍ
Ú[™^™_JKMX]ŠˆÝXÝÜÜ]Âˆ™XÌÈÙ[\ŽÂˆZ[›YÜÎÂˆ™XÌÈØØ[\ÎÂˆ[[™^Âˆ™XÍ]X]\›š[ÛŽÂˆ™XÍ™Ø˜NÂˆNÂˆÛÛœÝZ[ÔÔUÑ“Q×ÐPÕU‘HH]HNÂ‚ˆ›ÛÛ\ÑÜÜ]XÝ]™JZ[›YÜÊHÂˆ™]\›ˆ
›YÜÈ	ˆÔÔUÑ“Q×ÐPÕU‘JHOHNÂˆB˜
KÍX]ŠˆÝXÝÛÝ”Ü]Âˆ™XÌÈÙ[\ŽÂˆZ[›YÜÎÂˆ™XÍ™Ø˜NÂˆ™XÌÈ^^žŽÂˆ[[™^Âˆ™XÌÈ^ž^ŽÂˆNÂ‚ˆ›ÛÛ\ÐÛÝ”Ü]XÝ]™JZ[›YÜÊHÂˆ™]\›ˆ
›YÜÈ	ˆÔÔUÑ“Q×ÐPÕU‘JHOHNÂˆB˜
KÍX]ŠˆÝXÝXÚÙYÜ]ÈÂˆ\Ø[\\Œ‘\œ˜^H^\™P\œ˜^NÂˆ[[TÜ]ÎÂˆ™XÍ™Ø“Z[“X^”ØØ[SZ[“X^Âˆ›ÛÛÙÜXÚ]NÂˆNÂ˜
KÍX]Šˆ›ÛÛ™XYXÚÙY\œ˜^J\Ø[\\Œ‘\œ˜^H^\™K[[TÜ]Ë™XÍ™Ø“Z[“X^”ØØ[SZ[“X^[[™^Ý]ÜÜ]ÜÜ]
HÂˆYˆ

[™^H
H	‰ˆ
[™^[TÜ]ÊJHÂˆ]™XÍXÚÙY]HH^[™]Ú
^\™KÜ]^ÛÛÜ™
[™^
K
NÂˆ[œXÚÔÜ][˜ÛÙ[™ÊXÚÙY]KÜÜ]˜Ù[\‹ÜÜ]œØØ[\ËÜÜ]œ]X]\›š[Û‹ÜÜ]œ™Ø˜K™Ø“Z[“X^”ØØ[SZ[“X^
NÂˆ™]\›ˆYNÂˆH[ÙHÂˆ™]\›ˆ˜[ÙNÂˆBˆB˜
KXÛ\ÜÈ^[™È^ØÛÛœÝXÝÜŠÜXÚÙYÜ]Î™K[™^J^ÜÝ\\ŠÚ[•\\ÎžÜXÚÙYÜ]ÎÌ‹[™^˜[KÝ]\\ÎžÙÜÜ]”ÌŸK[œ]ÎžÜXÚÙYÜ]Î™K[™^KÛØ˜[ÎŠ
OO–ØMÍÍKÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOžÛ]ÙÜÜ]›ŸO]ÚYŠ[Š\™]\›–×NÛ]ÜXÚÙYÜ]Îœ‹[™^š_OYKNÜ™]\›ŠO\‰‰šOÚ]Šˆ	ÛŸK™›YÜÈHNÂˆYˆ
™XYXÚÙY\œ˜^J	ÜŸK^\™P\œ˜^K	ÜŸK›[TÜ]Ë	ÜŸKœ™Ø“Z[“X^”ØØ[SZ[“X^	Ú_K	ÛŸJJHÂˆYˆ
	ÜŸK›ÙÜXÚ]JHÂˆ	ÛŸKœ™Ø˜K˜HH‹Œ
ˆ	ÛŸKœ™Ø˜K˜NÂˆBˆ›ÛÛ™\›ÔÚ^™HH[
\]X[
	ÛŸKœØØ[\Ë™XÌÊŒŒŒ
JJNÂˆ	ÛŸK™›YÜÈH™\›ÔÚ^™HÈHˆÔÔUÑ“Q×ÐPÕU‘NÂˆBˆ
N–Ø	ÛŸK™›YÜÈHNØJKœ\Ú
	ÛŸKš[™^H	ÚOÏØNØ
K__J_Y[›ÓÝ]

^Ü™]\›ˆ™]È
\ËÜÜ]
__KMXÛ\ÜÈ^[™È^ØÛÛœÝXÝÜŠÜXÚÙYÜ]Î™K[™^˜\ÙN›‹ÛÝ[œŸJ^ÜÝ\\ŠÚ[•\\ÎžÜXÚÙYÜ]ÎÌ‹[™^˜[˜\ÙN˜[ÛÝ[˜[KÝ]\\ÎžÙÜÜ]”ÌŸK[œ]ÎžÜXÚÙYÜ]Î™K[™^˜\ÙN›‹ÛÝ[œŸKÛØ˜[ÎŠ
OO–ØMÍÍKÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOžÛ]ÙÜÜ]›ŸO]ÚYŠ[Š\™]\›–×NÛ]ÜXÚÙYÜ]Îœ‹[™^šK˜\ÙN˜KÛÝ[›ßOYKÎÜ™]\›ŠÏ\‰‰šI‰˜I‰›ÏÚ]Šˆ	ÛŸK™›YÜÈHNÂˆYˆ
™XYXÚÙY\œ˜^J	ÜŸK^\™P\œ˜^K	ÜŸK›[TÜ]Ë	ÜŸKœ™Ø“Z[“X^”ØØ[SZ[“X^	Ú_K	ÛŸJJHÂˆYˆ
	ÜŸK›ÙÜXÚ]JHÂˆ	ÛŸKœ™Ø˜K˜HH‹Œ
ˆ	ÛŸKœ™Ø˜K˜NÂˆBˆ›ÛÛ™\›ÔÚ^™HH[
\]X[
	ÛŸKœØØ[\Ë™XÌÊŒŒŒ
JJNÂˆ	ÛŸK™›YÜÈH™\›ÔÚ^™HÈHˆÔÔUÑ“Q×ÐPÕU‘NÂˆBˆ
N–Ø	ÛŸK™›YÜÈHNØJKœ\Ú
	ÛŸKš[™^H	ÚOÏØNØ
Kß_J_Y[›ÓÝ]

^Ü™]\›ˆ™]È
\ËÜÜ]
__KX]ŠˆÝXÝ^Ü]ÈÂˆ\Ø[\\Œ‘\œ˜^H^\™P\œ˜^LNÂˆ\Ø[\\Œ‘\œ˜^H^\™P\œ˜^LŽÂˆ[[TÜ]ÎÂˆNÂ˜
KX]Šˆ›ÚY™XY^\œ˜^\Ê\Ø[\\Œ‘\œ˜^H^\™LK\Ø[\\Œ‘\œ˜^H^\™L‹[[TÜ]Ë[[™^Ý]ÜÜ]ÜÜ]
HÂˆÜÜ]™›YÜÈHNÂˆYˆ

[™^H
H	‰ˆ
[™^[TÜ]ÊJHÂˆ]™XÌÈÛÛÜ™HÜ]^ÛÛÜ™
[™^
NÂˆ]™XÍXÚÙYHH^[™]Ú
^\™LKÛÛÜ™
NÂˆ]™XÍXÚÙYˆH^[™]Ú
^\™L‹ÛÛÜ™
NÂˆ[œXÚÔÜ]^
XÚÙYKXÚÙY‹ÜÜ]˜Ù[\‹ÜÜ]œØØ[\ËÜÜ]œ]X]\›š[Û‹ÜÜ]œ™Ø˜JNÂˆÜÜ]™›YÜÈH[
\]X[
ÜÜ]œØØ[\Ë™XÌÊŒŒŒ
JJHÈHˆÔÔUÑ“Q×ÐPÕU‘NÂˆÜÜ]š[™^H[™^ÂˆBˆB˜
KXÛ\ÜÈ^[™È^ØÛÛœÝXÝÜŠÙ^Ü]Î™K[™^J^ÜÝ\\ŠÚ[•\\ÎžÙ^Ü]Î•‹[™^˜[KÝ]\\ÎžÙÜÜ]”ÌŸK[œ]ÎžÙ^Ü]Î™K[™^KÛØ˜[ÎŠ
OO–ØMKÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOžÛ]ÙÜÜ]›ŸO]ÚYŠ[Š\™]\›–Ø	ÛŸK™›YÜÈHNØNÛ]Ù^Ü]Îœ‹[™^š_OYNÜ™]\›ˆ‰‰šOÚ]Šˆ™XY^\œ˜^\Ê	ÜŸK^\™P\œ˜^LK	ÜŸK^\™P\œ˜^L‹	ÜŸK›[TÜ]Ë	Ú_K	ÛŸJNÂˆ
N–Ø	ÛŸK™›YÜÈHNØ__J_Y[›ÓÝ]

^Ü™]\›ˆ™]È
\ËÜÜ]
__NØ]Šˆ›ÚY™XYÛÝ\œ˜^\Ê\Ø[\\Œ‘\œ˜^H^\™LK\Ø[\\Œ‘\œ˜^H^\™L‹[[TÜ]Ë[[™^Ý]ÛÝ”Ü]ÛÝœÜ]
HÂˆÛÝœÜ]™›YÜÈHNÂˆYˆ

[™^H
H	‰ˆ
[™^[TÜ]ÊJHÂˆ]™XÌÈÛÛÜ™HÜ]^ÛÛÜ™
[™^
NÂˆ]™XÍXÚÙYHH^[™]Ú
^\™LKÛÛÜ™
NÂˆ]™XÍXÚÙYˆH^[™]Ú
^\™L‹ÛÛÜ™
NÂˆ[œXÚÔÜ]^ÛÝŠXÚÙYKXÚÙY‹ÛÝœÜ]˜Ù[\‹ÛÝœÜ]œ™Ø˜KÛÝœÜ]ž^^ž‹ÛÝœÜ]ž^ž^ŠNÂˆÛÝœÜ]™›YÜÈH
[
\]X[
ÛÝœÜ]ž^^ž‹™XÌÊŒ
JJH	‰ˆ[
\]X[
ÛÝœÜ]ž^ž^‹™XÌÊŒ
JJJHÈHˆÔÔUÑ“Q×ÐPÕU‘NÂˆÜÜ]š[™^H[™^ÂˆBˆB˜
NÝ˜\ˆMXÛ\ÜÈ^[™È^ØÛÛœÝXÝÜŠÙÜÜ]™_J^ÜÝ\\ŠÚ[•\\ÎžÙÜÜ]”ÌŸKÝ]\\ÎžØÛÝœÜ]ÌŸK[œ]ÎžÙÜÜ]™_KÛØ˜[ÎŠ
OO–ØMÍKÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOžÛ]ÙÜÜ]›ŸOYKØÛÝœÜ]œŸO]Ü™]\›ˆÚ]Šˆ	ÜŸK™›YÜÈHNÂˆYˆ
\ÑÜÜ]XÝ]™J	ÛŸK™›YÜÊJHÂˆ	ÜŸK™›YÜÈH	ÛŸK™›YÜÎÂˆ	ÜŸKš[™^H	ÛŸKš[™^Âˆ	ÜŸKœ™Ø˜HH	ÛŸKœ™Ø˜NÂˆ	ÜŸK˜Ù[\ˆH	ÛŸK˜Ù[\ŽÂˆX]ÈHHØØ[T]X]\›š[Û•ÓX]š^
	ÛŸKœØØ[\Ë	ÛŸKœ]X]\›š[ÛŠNÂˆHHH
ˆ˜[œÜÜÙJJNÂˆ	ÜŸKž^^žˆH™XÌÊVÌVÌKVÌWVÌWKVÌ—VÌ—JNÂˆ	ÜŸKž^ž^ˆH™XÌÊVÌVÌWKVÌVÌ—KVÌWVÌ—JNÂˆBˆ
N–Ø	ÜŸK™›YÜÈHNØ__J_Y[›ÓÝ]

^Ü™]\›ˆ™]È
\ËÛÝœÜ]
__KXÛ\ÜÈ^[™È^ØÛÛœÝXÝÜŠÙÜÜ]™_J^ÜÝ\\ŠÚ[•\\ÎžÙÜÜ]”ÌŸKÝ]\\ÎžÙ›YÜÎ˜Z[XÝ]™N˜›ÛÛ[™^˜[Ù[\Ž˜™XÌØØØ[\Î˜™XÌØ]X]\›š[ÛŽ˜™XÍ™Ø˜N˜™XÍ™ØŽ˜™XÌØÜXÚ]N˜›Ø]˜›Ø]N˜›Ø]Ž˜›Ø]Ž˜›Ø]Î˜›Ø]Ž˜›Ø]K[œ]ÎžÙÜÜ]™_KÛØ˜[ÎŠ
OO–ØMKÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOžÛ]ÙÜÜ]›ŸOYKÙ›YÜÎœ‹XÝ]™NšK[™^˜KÙ[\Ž›ËØØ[\ÎœË]X]\›š[ÛŽ˜Ë™Ø˜N›™ØŽKÜXÚ]N™™‹NœŽ›KŽšËŽ—ßO]Ü™]\›–ÜØ	ÜŸHH	ÛØ	ÛŸK™›YÜØ˜XNØ›[OØ	Ú_HH\ÑÜÜ]XÝ]™J	ÛØ	ÛŸK™›YÜØ˜XJNØ›[OØ	Ø_HH	ÛØ	ÛŸKš[™^˜NØ›[ÏØ	ÛßHH	ÛØ	ÛŸK˜Ù[\˜˜™XÌÊŒŒŒ
XNØ›[ÏØ	ÜßHH	ÛØ	ÛŸKœØØ[\Ø˜™XÌÊŒŒŒ
XNØ›[ÏØ	ØßHH	ÛØ	ÛŸKœ]X]\›š[Û˜˜™XÍ
ŒŒŒKŒ
XNØ›[Ø	ÛHH	ÛØ	ÛŸKœ™Ø˜X˜™XÍ
ŒŒŒŒ
XNØ›[OØ	Ý_HH	ÛØ	ÛŸKœ™Ø˜Kœ™Ø˜˜™XÌÊŒŒŒ
XNØ›[Ø	ÙHH	ÛØ	ÛŸKœ™Ø˜K˜X˜ŒNØ›[Ø	ÙŸHH	ÛØ	ÛŸK˜Ù[\‹ž˜ŒNØ›[Ø	ÜHH	ÛØ	ÛŸK˜Ù[\‹žX˜ŒNØ›[OØ	Û_HH	ÛØ	ÛŸK˜Ù[\‹ž˜˜ŒNØ›[Ø	ÚHH	ÛØ	ÛŸKœ™Ø˜Kœ˜˜ŒNØ›[ÏØ	ÙßHH	ÛØ	ÛŸKœ™Ø˜K™Ø˜ŒNØ›[ÏØ	×ßHH	ÛØ	ÛŸKœ™Ø˜K˜˜˜ŒNØ›[K™š[\Š›ÛÛX[Š__J__KÍXÛ\ÜÈ^[™È^ØÛÛœÝXÝÜŠÙÜÜ]™K›YÜÎ[™^›‹Ù[\Žœ‹ØØ[\ÎšK]X]\›š[ÛŽ˜K™Ø˜N›Ë™ØŽœËÜXÚ]N˜Ë›NKŽ™Ž™‹ÎœŽ›_J^ÜÝ\\ŠÚ[•\\ÎžÙÜÜ]”Ì‹›YÜÎ˜Z[[™^˜[Ù[\Ž˜™XÌØØØ[\Î˜™XÌØ]X]\›š[ÛŽ˜™XÍ™Ø˜N˜™XÍ™ØŽ˜™XÌØÜXÚ]N˜›Ø]˜›Ø]N˜›Ø]Ž˜›Ø]Ž˜›Ø]Î˜›Ø]Ž˜›Ø]KÝ]\\ÎžÙÜÜ]”ÌŸK[œ]ÎžÙÜÜ]™K›YÜÎ[™^›‹Ù[\Žœ‹ØØ[\ÎšK]X]\›š[ÛŽ˜K™Ø˜N›Ë™ØŽœËÜXÚ]N˜Ë›NKŽ™Ž™‹ÎœŽ›_KÛØ˜[ÎŠ
OO–ØMKÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOžÛ]ÙÜÜ]›ŸO]ÚYŠ[Š\™]\›–×NÛ]ÙÜÜ]œ‹›YÜÎšK[™^˜KÙ[\Ž›ËØØ[\ÎœË]X]\›š[ÛŽ˜Ë™Ø˜N›™ØŽKÜXÚ]N™™‹NœŽ›KŽšËŽ—ßOYNÜ™]\›–Ø	ÛŸK™›YÜÈH	ÚOÏÊØ	ÜŸK™›YÜØ˜X
_NØ	ÛŸKš[™^H	ØOÏÊØ	ÜŸKš[™^˜
_NØ	ÛŸK˜Ù[\ˆH	ÛÏÏÊØ	ÜŸK˜Ù[\˜˜™XÌÊŒŒŒ
X
_NØ	ÛŸKœØØ[\ÈH	ÜÏÏÊØ	ÜŸKœØØ[\Ø˜™XÌÊŒŒŒ
X
_NØ	ÛŸKœ]X]\›š[ÛˆH	ØÏÏÊØ	ÜŸKœ]X]\›š[Û˜˜™XÍ
ŒŒŒKŒ
X
_NØ	ÛŸKœ™Ø˜HH	ÛÏÊØ	ÜŸKœ™Ø˜X˜™XÍ
ŒŒŒŒ
X
_NØOØ	ÛŸKœ™Ø˜Kœ™ØˆH	Ý_NØ›[Ø	ÛŸKœ™Ø˜K˜HH	ÙNØ›[Ø	ÛŸK˜Ù[\‹žH	ÙŸNØ›[Ø	ÛŸK˜Ù[\‹žHH	ÜNØ›[OØ	ÛŸK˜Ù[\‹žˆH	Û_NØ›[Ø	ÛŸKœ™Ø˜KœˆH	ÚNØ›[ÏØ	ÛŸKœ™Ø˜K™ÈH	ÙßNØ›[ÏØ	ÛŸKœ™Ø˜K˜ˆH	×ßNØ›[K™š[\Š›ÛÛX[Š__J_Y[›ÓÝ]

^Ü™]\›ˆ™]È
\ËÜÜ]
__NØ]Šˆ™XÌÈÜÜ]›Ü›X[
™XÌÈØØ[\Ë™XÍ]X]\›š[ÛŠHÂˆ›Ø]Z[”ØØ[HHZ[ŠØØ[\ËžZ[ŠØØ[\ËžKØØ[\ËžŠJNÂˆ™XÌÈ›Ü›X[ÂˆYˆ
ØØ[\ËžˆOHZ[”ØØ[JHÂˆ›Ü›X[H™XÌÊŒŒKŒ
NÂˆH[ÙHYˆ
ØØ[\ËžHOHZ[”ØØ[JHÂˆ›Ü›X[H™XÌÊŒKŒŒ
NÂˆH[ÙHÂˆ›Ü›X[H™XÌÊKŒŒŒ
NÂˆBˆ™]\›ˆ]X]™XÊ]X]\›š[Û‹›Ü›X[
NÂˆB˜
NÝ˜\ˆÍXÛ\ÜÈ^[™È^ØÛÛœÝXÝÜŠÙÜÜ]™KØØ[N›Ý]N›‹˜[œÛ]Nœ‹™XÛÛÜŽš_J^ÜÝ\\ŠÚ[•\\ÎžÙÜÜ]”Ì‹ØØ[N˜›Ø]›Ý]N˜™XÍ˜[œÛ]N˜™XÌØ™XÛÛÜŽ˜™XÍKÝ]\\ÎžÙÜÜ]”ÌŸK[œ]ÎžÙÜÜ]™KØØ[N›Ý]N›‹˜[œÛ]Nœ‹™XÛÛÜŽš_KÛØ˜[ÎŠ
OO–ØMKÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎÛÛ\[N›ŸJOOžÛ]ÙÜÜ]œŸO]ÚYŠ\ŸYK™ÜÜ]
\™]\›–×NÛ]ÜØØ[NšK›Ý]N˜K˜[œÛ]N›Ë™XÛÛÜŽœßOYKÏ[‹š[™[Ü™]\›–Ø	ÜŸHH	ÙK™ÜÜ]NØYˆ
\ÑÜÜ]XÝ]™J	ÜŸK™›YÜÊJHØOØ	ØßIÜŸK˜Ù[\ˆ
H	Ú_NØ›[OØ	ØßIÜŸK˜Ù[\ˆH]X]™XÊ	Ø_K	ÜŸK˜Ù[\ŠNØ›[ÏØ	ØßIÜŸK˜Ù[\ˆ
ÏH	ÛßNØ›[OØ	ØßIÜŸKœØØ[\È
H	Ú_NØ›[OØ	ØßIÜŸKœ]X]\›š[ÛˆH]X]]X]
	Ø_K	ÜŸKœ]X]\›š[ÛŠNØ›[ÏØ	ØßIÜŸKœ™Ø˜H
H	ÜßNØ›[XK™š[\Š›ÛÛX[Š__J_Y[›ÓÝ]

^Ü™]\›ˆ™]È
\ËÜÜ]
__KYOO›™]È
ØÛÝœÜ]™_JKMJØÛÝœÜ]™K›YÜÎ[™^›‹Ù[\Žœ‹™Ø˜NšK™ØŽ˜KÜXÚ]N›ËœËN˜ËŽ›ŽKÎ™Ž™ŸJOO›™]È
ØÛÝœÜ]™K›YÜÎ[™^›‹Ù[\Žœ‹™Ø˜NšK™ØŽ˜KÜXÚ]N›ËœËN˜ËŽ›ŽKÎ™Ž™ŸJKXÛ\ÜÈ^[™È^ØÛÛœÝXÝÜŠØÛÝœÜ]™_J^ÜÝ\\ŠÚ[•\\ÎžØÛÝœÜ]ÌŸKÝ]\\ÎžÙ›YÜÎ˜Z[XÝ]™N˜›ÛÛ[™^˜[Ù[\Ž˜™XÌØ™Ø˜N˜™XÍ™ØŽ˜™XÌØÜXÚ]N˜›Ø]˜›Ø]N˜›Ø]Ž˜›Ø]Ž˜›Ø]Î˜›Ø]Ž˜›Ø]K[œ]ÎžØÛÝœÜ]™_KÛØ˜[ÎŠ
OO–ÛÍKÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOžÛ]ØÛÝœÜ]›ŸOYKÙ›YÜÎœ‹XÝ]™NšK[™^˜KÙ[\Ž›Ë™Ø˜NœË™ØŽ˜ËÜXÚ]N›KN™Ž™‹ŽœÎ›KŽšO]Ü™]\›–ÜØ	ÜŸHH	ÛØ	ÛŸK™›YÜØ˜XNØ›[OØ	Ú_HH\ÐÛÝ”Ü]XÝ]™J	ÛØ	ÛŸK™›YÜØ˜XJNØ›[OØ	Ø_HH	ÛØ	ÛŸKš[™^˜NØ›[ÏØ	ÛßHH	ÛØ	ÛŸK˜Ù[\˜˜™XÌÊŒŒŒ
XNØ›[ÏØ	ÜßHH	ÛØ	ÛŸKœ™Ø˜X˜™XÍ
ŒŒŒŒ
XNØ›[ÏØ	ØßHH	ÛØ	ÛŸKœ™Ø˜Kœ™Ø˜˜™XÌÊŒŒŒ
XNØ›[Ø	ÛHH	ÛØ	ÛŸKœ™Ø˜K˜X˜ŒNØ›[OØ	Ý_HH	ÛØ	ÛŸK˜Ù[\‹ž˜ŒNØ›[Ø	ÙHH	ÛØ	ÛŸK˜Ù[\‹žX˜ŒNØ›[Ø	ÙŸHH	ÛØ	ÛŸK˜Ù[\‹ž˜˜ŒNØ›[Ø	ÜHH	ÛØ	ÛŸKœ™Ø˜Kœ˜˜ŒNØ›[OØ	Û_HH	ÛØ	ÛŸKœ™Ø˜K™Ø˜ŒNØ›[Ø	ÚHH	ÛØ	ÛŸKœ™Ø˜K˜˜˜ŒNØ›[K™š[\Š›ÛÛX[Š__J__KXÛ\ÜÈ^[™È^ØÛÛœÝXÝÜŠØÛÝœÜ]™K›YÜÎ[™^›‹Ù[\Žœ‹™Ø˜NšK™ØŽ˜KÜXÚ]N›ËœËN˜ËŽ›ŽKÎ™Ž™ŸJ^ÜÝ\\ŠÚ[•\\ÎžØÛÝœÜ]Ì‹›YÜÎ˜Z[[™^˜[Ù[\Ž˜™XÌØ™Ø˜N˜™XÍ™ØŽ˜™XÌØÜXÚ]N˜›Ø]˜›Ø]N˜›Ø]Ž˜›Ø]Ž˜›Ø]Î˜›Ø]Ž˜›Ø]KÝ]\\ÎžØÛÝœÜ]ÌŸK[œ]ÎžØÛÝœÜ]™K›YÜÎ[™^›‹Ù[\Žœ‹™Ø˜NšK™ØŽ˜KÜXÚ]N›ËœËN˜ËŽ›ŽKÎ™Ž™ŸKÛØ˜[ÎŠ
OO–ÛÍKÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOžÛ]ØÛÝœÜ]›ŸO]ÚYŠ[Š\™]\›–×NÛ]ØÛÝœÜ]œ‹›YÜÎšK[™^˜KÙ[\Ž›Ë™Ø˜NœË™ØŽ˜ËÜXÚ]N›KN™Ž™‹ŽœÎ›KŽšOYNÜ™]\›–Ø	ÛŸK™›YÜÈH	ÚOÏÊØ	ÜŸK™›YÜØ˜X
_NØ	ÛŸKš[™^H	ØOÏÊØ	ÜŸKš[™^˜
_NØ	ÛŸK˜Ù[\ˆH	ÛÏÏÊØ	ÜŸK˜Ù[\˜˜™XÌÊŒŒŒ
X
_NØ	ÛŸKœ™Ø˜HH	ÜÏÏÊØ	ÜŸKœ™Ø˜X˜™XÍ
ŒŒŒŒ
X
_NØÏØ	ÛŸKœ™Ø˜Kœ™ØˆH	ØßNØ›[Ø	ÛŸKœ™Ø˜K˜HH	ÛNØ›[OØ	ÛŸK˜Ù[\‹žH	Ý_NØ›[Ø	ÛŸK˜Ù[\‹žHH	ÙNØ›[Ø	ÛŸK˜Ù[\‹žˆH	ÙŸNØ›[Ø	ÛŸKœ™Ø˜KœˆH	ÜNØ›[OØ	ÛŸKœ™Ø˜K™ÈH	Û_NØ›[Ø	ÛŸKœ™Ø˜K˜ˆH	ÚNØ›[	ÛŸKž^^žˆH	ÜØ	ÜŸKž^^ž˜˜™XÌÊŒŒŒ
XNØ	ÛŸKž^ž^ˆH	ÜØ	ÜŸKž^ž^˜˜™XÌÊŒŒŒ
XNØK™š[\Š›ÛÛX[Š__J_Y[›ÓÝ]

^Ü™]\›ˆ™]È
\ËÛÝœÜ]
__KÍXÛ\ÜÈ^[™È^ØÛÛœÝXÝÜŠÚ[™^™_J^ÜÝ\\ŠÚ[•\\ÎžÚ[™^˜[KÝ]\\ÎžØÛÛÜ™˜]™XÌØK[œ]ÎžÚ[™^™_KÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOžÛ]Ú[™^›ŸOYKØÛÛÜ™œŸO]Ü™]\›ˆ[Ÿ\Ö×N–Ø	ÜŸHHÜ]^ÛÛÜ™
	ÛŸJNØ__J_Y[›ÓÝ]

^Ü™]\›ˆ™]È
\ËÛÛÜ™
__KÍXÛ\ÜÈ^[™È^ØÛÛœÝXÝÜŠÚ[™^™_J^ÜÝ\\ŠÚ[•\\ÎžÚ[™^˜[KÝ]\\ÎžØÛÛÜ™˜]™XÌØK[œ]ÎžÚ[™^™_KÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOžÛ]Ú[™^›ŸOYKØÛÛÜ™œŸO]Ü™]\›ˆ[Ÿ\Ö×N–Ø	ÜŸHHYÙYÜ]^ÛÛÜ™
	ÛŸJNØ__J_Y[›ÓÝ]

^Ü™]\›ˆ™]È
\ËÛÛÜ™
__KÍJK
OO›™]ÈM
ÙÜÜ]™K™Ø“Z[“X^”ØØ[SZ[“X^JKYOO›™]ÈŒÊØÛÝœÜ]™_JKMXÛ\ÜÈ^[™È^ØÛÛœÝXÝÜŠÙÜÜ]™K™Ø“Z[“X^”ØØ[SZ[“X^J^ÜÝ\\ŠÚ[•\\ÎžÙÜÜ]”Ì‹™Ø“Z[“X^”ØØ[SZ[“X^˜™XÍK[œ]ÎžÙÜÜ]™K™Ø“Z[“X^”ØØ[SZ[“X^KÛØ˜[ÎŠ
OO–ØMKÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOžÛ]ÙÜÜ]›‹™Ø“Z[“X^”ØØ[SZ[“X^œŸOYNÜ™]\›ˆ‰‰œÚ]ŠˆYˆ
\ÑÜÜ]XÝ]™J	ÛŸK™›YÜÊJHÂˆ\™Ù]HXÚÔÜ][˜ÛÙ[™Ê	ÛŸK˜Ù[\‹	ÛŸKœØØ[\Ë	ÛŸKœ]X]\›š[Û‹	ÛŸKœ™Ø˜K	ÜŸJNÂˆH[ÙHÂˆ\™Ù]H]™XÍ
KKKJNÂˆBˆ
N–Ø\™Ù]H]™XÍ
KKKJNØ__J__KLÏXÛ\ÜÈ^[™È^ØÛÛœÝXÝÜŠØÛÝœÜ]™K™Ø“Z[“X^”ØØ[SZ[“X^J^ÜÝ\\ŠÚ[•\\ÎžØÛÝœÜ]Ì‹™Ø“Z[“X^”ØØ[SZ[“X^˜™XÍK[œ]ÎžØÛÝœÜ]™K™Ø“Z[“X^”ØØ[SZ[“X^KÛØ˜[ÎŠ
OO–ÛÍKÝ][Y[ÎŠÚ[œ]Î™_JOOžÛ]ØÛÝœÜ]™Ø“Z[“X^”ØØ[SZ[“X^›ŸOYNÜ™]\›ˆ	‰›Ú]ŠˆYˆ
\ÐÛÝ”Ü]XÝ]™J	ÝK™›YÜÊJHÂˆ\™Ù]HXÚÔÜ]ÛÝ‘[˜ÛÙ[™Ê	ÝK˜Ù[\‹	ÝKœ™Ø˜K	ÝKž^^ž‹	ÝKž^ž^‹	ÛŸJNÂˆH[ÙHÂˆ\™Ù]H]™XÍ
JNÂˆBˆ
N–Ø\™Ù]H]™XÍ
JNØ__J__KÏXÛ\ÜÈ^[™È^ØÛÛœÝXÝÜŠÙÜÜ]™_J^ÜÝ\\ŠÚ[•\\ÎžÙÜÜ]”ÌŸK[œ]ÎžÙÜÜ]™_KÛØ˜[ÎŠ
OO–ØMKÝ][Y[ÎŠÚ[œ]Î™_JOOžÛ]ÙÜÜ]OYNÜ™]\›ˆÚ]ŠˆYˆ
\ÑÜÜ]XÝ]™J	ÝK™›YÜÊJHÂˆXÚÔÜ]^
\™Ù]\™Ù]‹	ÝK˜Ù[\‹	ÝKœØØ[\Ë	ÝKœ]X]\›š[Û‹	ÝKœ™Ø˜JNÂˆH[ÙHÂˆ\™Ù]H]™XÍ
JNÂˆ\™Ù]ˆH]™XÍ
JNÂˆBˆ
N–Ø\™Ù]H]™XÍ
JNØ\™Ù]ˆH]™XÍ
JNØ__J__KŒÏXÛ\ÜÈ^[™È^ØÛÛœÝXÝÜŠØÛÝœÜ]™_J^ÜÝ\\ŠÚ[•\\ÎžØÛÝœÜ]ÌŸK[œ]ÎžØÛÝœÜ]™_KÛØ˜[ÎŠ
OO–ÛÍKÝ][Y[ÎŠÚ[œ]Î™_JOOžÛ]ØÛÝœÜ]OYNÜ™]\›ˆÚ]ŠˆYˆ
\ÐÛÝ”Ü]XÝ]™J	ÝK™›YÜÊJHÂˆXÚÔÜ]^ÛÝŠ\™Ù]\™Ù]‹	ÝK˜Ù[\‹	ÝKœ™Ø˜K	ÝKž^^ž‹	ÝKž^ž^ŠNÂˆH[ÙHÂˆ\™Ù]H]™XÍ
JNÂˆ\™Ù]ˆH]™XÍ
JNÂˆBˆ
N–Ø\™Ù]H]™XÍ
JNØ\™Ù]ˆH]™XÍ
JNØ__J__KŒÏXÛ\ÜÈ^[™È^ØÛÛœÝXÝÜŠÙÜÜ]™KšY]ÐÙ[\ŽšY]Ñ\Ž›‹ÛÜ˜YX[œŸJ^ÜÝ\\ŠÚ[•\\ÎžÙÜÜ]”Ì‹šY]ÐÙ[\Ž˜™XÌØšY]Ñ\Ž˜™XÌØÛÜ˜YX[˜›ÛÛK[œ]ÎžÙÜÜ]™KšY]ÐÙ[\ŽšY]Ñ\Ž›‹ÛÜ˜YX[œŸKÛØ˜[ÎŠ
OO–ØMKÝ][Y[ÎŠÚ[œ]Î™_JOOžÛ]ÙÜÜ]šY]ÐÙ[\Ž›‹šY]Ñ\Žœ‹ÛÜ˜YX[š_OYNÜ™]\›ˆ	‰›‰‰œ‰‰šOÚ]Šˆ›Ø]Y]šXÈHKŒÈŒÂˆYˆ
\ÑÜÜ]XÝ]™J	ÝK™›YÜÊJHÂˆ™XÌÈÙ[\ˆH	ÝK˜Ù[\ˆH	ÛŸNÂˆYˆ
	Ú_JHÂˆY]šXÈH[™Ý
Ù[\ŠNÂˆH[ÙHÂˆ›Ø]šX\ÈHLŒÈËÈ™YXÙHÜ[™ÂˆY]šXÈHÝ
Ù[\‹	ÜŸJH
ÈšX\ÎÂˆBˆBˆ\™Ù]ÈH›Ø]Õ™XÍ
Y]šXÊNÂˆ
N–×__J__KLÏXÛ\ÜÈ^[™È^ØÛÛœÝXÝÜŠØÛÝœÜ]™KšY]ÐÙ[\ŽšY]Ñ\Ž›‹ÛÜ˜YX[œŸJ^ÜÝ\\ŠÚ[•\\ÎžØÛÝœÜ]Ì‹šY]ÐÙ[\Ž˜™XÌØšY]Ñ\Ž˜™XÌØÛÜ˜YX[˜›ÛÛK[œ]ÎžØÛÝœÜ]™KšY]ÐÙ[\ŽšY]Ñ\Ž›‹ÛÜ˜YX[œŸKÛØ˜[ÎŠ
OO–ÛÍKÝ][Y[ÎŠÚ[œ]Î™_JOOžÛ]ØÛÝœÜ]šY]ÐÙ[\Ž›‹šY]Ñ\Žœ‹ÛÜ˜YX[š_OYNÜ™]\›ˆ	‰›‰‰œ‰‰šOÚ]Šˆ›Ø]Y]šXÈHKŒÈŒÂˆYˆ
\ÐÛÝ”Ü]XÝ]™J	ÝK™›YÜÊJHÂˆ™XÌÈÙ[\ˆH	ÝK˜Ù[\ˆH	ÛŸNÂˆYˆ
	Ú_JHÂˆY]šXÈH[™Ý
Ù[\ŠNÂˆH[ÙHÂˆ›Ø]šX\ÈHLŒÈËÈ™YXÙHÜ[™ÂˆY]šXÈHÝ
Ù[\‹	ÜŸJH
ÈšX\ÎÂˆBˆBˆ\™Ù]ÈH›Ø]Õ™XÍ
Y]šXÊNÂˆ
N–×__J__KLÏXÛ\ÜÈ^[™È^ØÛÛœÝXÝÜŠÜ™Ø˜N™_J^ÜÝ\\ŠÚ[•\\ÎžÜ™Ø˜N˜™XÍK[œ]ÎžÜ™Ø˜N™_KÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOO–Ø\™Ù]H	ÙKœ™Ø˜NÏØ™XÍ
ŒŒŒŒ
XNØ_J_Y[›ÓÝ]

^Ü™]\›ˆ™]È
\Ë™Ø˜N
__KÌÏXÛ\ÜÈ^[™È^ØÛÛœÝXÝÜŠÚÙ^N™K\NÛÝ[›‹˜[YNœ‹\]NšKÛØ˜[Î˜_J^ÙOÏÏX˜[YXÝ\\ŠÛÝ]\\ÎžÖÙWNK\]NŠ
OOžÚYŠJ^Û]OZJ\Ë˜[YJNÙHOO]›ÚY	‰Š\Ë˜[YOYJ_]\Ë[šY›Ü›K˜[YO]\Ë˜[Y_KÙ[™\˜]NŠÚ[œ]Îœ‹Ý]]Îš_JOOžÛ]ÏXOËŠÚ[œ]Îœ‹Ý]]Îš_JOÏÖ×KÏ^ßKÏZVÙWNÜ™]\›ˆÉ‰ŠËœ\Ú
[šY›Ü›H	ÜŠËŠ_NØ
KÖØ×O]\Ë[šY›Ü›JKÙÛØ˜[Î›Ë[šY›Ü›\Îœß__JK\Ë\O]\Ë˜ÛÝ[[‹\Ë˜[YO\‹\Ë[šY›Ü›O^Ý˜[YNœŸK\Ë›Ý]Ù^OY_Y[›ÓÝ]

^Ü™]\›ˆ™]È
\Ë\Ë›Ý]Ù^J__KÌÏXÛ\ÜÈ^[™ÈÌÞØÛÛœÝXÝÜŠÚÙ^N™K˜[YN\]N›ŸJ^ÜÝ\\ŠÚÙ^N™K\N˜›ÛÛ˜[YN\]N›ŸJ__KÌÏXÛ\ÜÈ^[™ÈÌÞØÛÛœÝXÝÜŠÚÙ^N™K˜[YN\]N›ŸJ^ÜÝ\\ŠÚÙ^N™K\N˜[˜[YN\]N›ŸJ__KÏXÛ\ÜÈ^[™ÈÌÞØÛÛœÝXÝÜŠÚÙ^N™K˜[YN\]N›ŸJ^ÜÝ\\ŠÚÙ^N™K\N˜›Ø]˜[YN\]N›ŸJ__KLÏXÛ\ÜÈ^[™ÈÌÞØÛÛœÝXÝÜŠÚÙ^N™K˜[YN\]N›ŸJ^ÜÝ\\ŠÚÙ^N™K\N˜™XÌØ˜[YN\]N›ŸJ__KÏXÛ\ÜÈ^[™ÈÌÞØÛÛœÝXÝÜŠÚÙ^N™K˜[YN\]N›ŸJ^ÜÝ\\ŠÚÙ^N™K\N˜™XÍ˜[YN\]N›ŸJ__KŒÏXÛ\ÜÈ^[™ÈÌÞØÛÛœÝXÝÜŠÚÙ^N™K˜[YN\]N›ŸJ^ÜÝ\\ŠÚÙ^N™K\N˜X]Ø˜[YN\]N›ŸJ__KÏXÛ\ÜÈ^[™ÈÌÞØÛÛœÝXÝÜŠÚÙ^N™K˜[YN\]N›ŸJ^ÜÝ\\ŠÚÙ^N™K\N˜\Ø[\\Œ‘˜[YN\]N›ŸJ__KLÏXÛ\ÜÈ^[™ÈÌÞØÛÛœÝXÝÜŠÚÙ^N™K˜[YN\]N›ŸJ^ÜÝ\\ŠÚÙ^N™K\N˜\Ø[\\Œ‘\œ˜^X˜[YN\]N›ŸJ__KÏXÛ\ÜÞØÛÛœÝXÝÜŠÙÜ˜\™K[œ]ÎÝ]]Î›‹[\]Nœ‹ÛÛœÛÛSÙÎš_J^Ý\Ë™Ü˜\YK\Ë[\]O\‹\Ëš[œ]Ï]ÏÞßK\Ë›Ý]]Ï[ÏÞßNÛ]O[™]ÈL
Ú[™[\Ë[\]Kš[™[JNÙ›ÜŠ]H[ˆ\Ë›Ý]]Ê]\Ë›Ý]]ÖÙWI‰˜K™XÛ\™\Ë˜Y
\Ë›Ý]]ÖÙWJNÛ]ÏYK˜ÛÛ\[JÚ[œ]Î\Ëš[œ]ËÝ]]Î\Ë›Ý]]ËÛÛ\[N˜_JNÝ\ËœÚY\\‹™Ù[™\˜]JÙÛØ˜[Î˜K™ÛØ˜[ËÝ][Y[Î›ßJK\Ë[šY›Ü›\ÏXK[šY›Ü›\Ë\Ë\]\œÏXK\]\œËI‰ŠÛÛœÛÛK›ÙÊ
ŠŠˆÓÓTSQÒQT˜\ËœÚY\ŠKÛÛœÛÛK›ÙÊ
ŠŠˆS’Q“Ô“TØ\Ë[šY›Ü›\ÊJ_\™\\™SX]\šX[

^Ü™]\›ˆ[˜Ý[ÛŠJ^Û]WÌË™Ù]
JNÜ™]\›ˆ
[™]ÈÊÙÛÛ™\œÚ[ÛŽ—Ý™\^ÚY\ŽœžKœ˜YÛY[ÚY\Ž™KœÚY\‹[šY›Ü›\Î™K[šY›Ü›\ßJKÌËœÙ]
K
K
_J\Ê_]\]J
^Ù›ÜŠ]HÙˆ\Ë\]\œÊYJ
__KÌÏXÛ\ÜÞØÛÛœÝXÝÜŠJ^Û]YK›X]Ú
×ŠÈJŠW××Ê‘ÓÐS×Ê—WKÛJKYK›X]Ú
×ŠÈJŠW××Ê”ÕUSQS•×Ê—WKÛJNÚYŠ][Š]›ÝÈ\œ›ÜŠ[\]H]\ÝÛÛZ[ˆÞÈÓÐSÈ_H[™ÞÈÕUSQS•È_X
NÝ\Ë˜™Y›Ü™OYKœÝXœÝš[™Êš[™^
K\Ë˜™]ÙY[YKœÝXœÝš[™Êš[™^
ÝÌK›[™Ý‹š[™^
K\Ë˜Y\YKœÝXœÝš[™Ê‹š[™^
Û–ÌK›[™Ý
K\Ëš[™[[–ÌW_YÙ[™\˜]JÙÛØ˜[Î™KÝ][Y[ÎJ^Ü™]\›ˆ\Ë˜™Y›Ü™JÐ\œ˜^K™œ›ÛJJKš›Ú[Š‚˜
JÝ\Ë˜™]ÙY[ŠÝ›X\
OO\Ëš[™[
ÙJKš›Ú[Š˜
JÝ\Ë˜Y\Ÿ_KÌÏ[™]ÈÙXZÓX\Ù[˜Ý[ÛˆŒÊKXY
^Û]J
OOžÝ›ÝÈ\œ›ÜŠ[˜[Y	ÛŸH\\Îˆ	Ù_K	ÝX
_NÚYŠOOO]
\™]\›ˆNÚYŠOOOX[
^ÚYŠL

J\™]\›ˆÜŠ
_ZYŠOOX[
^ÚYŠL
JJ\™]\›ˆNÜŠ
_ZYŠOOOXZ[
^ÚYŠ

J\™]\›ˆÜŠ
_ZYŠOOXZ[
^ÚYŠ
JJ\™]\›ˆNÜŠ
_ZYŠOOOX›Ø]
^ÚYŠŒ

J\™]\›ˆÜŠ
_ZYŠOOX›Ø]
^ÚYŠŒ
JJ\™]\›ˆNÜŠ
_]›ÝÈ\œ›ÜŠ[˜[Y	ÛŸH\\Îˆ	Ù_K	ÝX
_Y[˜Ý[ÛˆLÊK
^Ü™]\›ˆŒÊKÝX˜
_Y[˜Ý[ÛˆŒÊK
^Û]J
OOžÝ›ÝÈ\œ›ÜŠ[˜[Y][\\Îˆ	Ù_K	ÝX
_KYOO™NÚYŠOOOX[
^ÚYŠL

J\™]\›ˆŠ
NÛŠ
_ZYŠOOX[
^ÚYŠL
JJ\™]\›ˆŠJNÛŠ
_ZYŠOOOXZ[
^ÚYŠ

J\™]\›ˆŠ
NÛŠ
_ZYŠOOXZ[
^ÚYŠ
JJ\™]\›ˆŠJNÛŠ
_ZYŠOOOX›Ø]
^ÚYŠŒ

J\™]\›ˆŠ
NÛŠ
_ZYŠOOX›Ø]
^ÚYŠŒ
JJ\™]\›ˆŠJNÛŠ
_ZYŠL
J_
J_L

_

J^ÚYŠOOO]
\™]\›ˆŠJNÛŠ
_ZYŠOOOX™XÌ˜
^ÚYŠOOX™XÌ˜

J\™]\›ˆŠ™XÌ˜
NÚYŠOOXX]Þ˜
\™]\›ˆŠ™XÌØ
NÚYŠOOXX]˜
\™]\›ˆŠ™XÍ
NÛŠ
_ZYŠOOOX™XÌØ
^ÚYŠOOXX]žØ
\™]\›ˆŠ™XÌ˜
NÚYŠOOX™XÌØL

J\™]\›ˆŠ™XÌØ
NÚYŠOOXX]Ø
\™]\›ˆŠ™XÍ
NÛŠ
_ZYŠOOOX™XÍ
^ÚYŠOOXX]ž
\™]\›ˆŠ™XÌ˜
NÚYŠOOXX]Þ
\™]\›ˆŠ™XÌØ
NÚYŠOOX™XÍ

J\™]\›ˆŠ™XÍ
NÛŠ
_ZYŠOOX™XÌ˜
^ÚYŠ
JJ\™]\›ˆŠ™XÌ˜
NÚYŠOOOXX]žØ
\™]\›ˆŠ™XÌØ
NÚYŠOOOXX]ž
\™]\›ˆŠ™XÍ
NÛŠ
_ZYŠOOX™XÌØ
^ÚYŠOOOXX]Þ˜
\™]\›ˆŠ™XÌ˜
NÚYŠL
JJ\™]\›ˆŠ™XÌØ
NÚYŠOOOXX]Þ
\™]\›ˆŠ™XÍ
NÛŠ
_ZYŠOOX™XÍ
^ÚYŠOOOXX]˜
\™]\›ˆŠ™XÌ˜
NÚYŠOOOXX]Ø
\™]\›ˆŠ™XÌØ
NÚYŠ
JJ\™]\›ˆŠ™XÍ
NÛŠ
_ZYŠ
JJ^ÚYŠ

J\™]\›ˆŠX]˜
NÚYŠOOXX]Þ˜
\™]\›ˆŠX]Þ˜
NÚYŠOOXX]˜
\™]\›ˆŠX]˜
NÛŠ
_ZYŠOOOXX]žØ
^ÚYŠ

J\™]\›ˆŠX]žØ
NÚYŠOOXX]Þ˜
\™]\›ˆŠX]Ø
NÚYŠOOXX]˜
\™]\›ˆŠX]Ø
NÛŠ
_ZYŠOOOXX]ž
^ÚYŠ

J\™]\›ˆŠX]ž
NÚYŠOOXX]Þ˜
\™]\›ˆŠX]Þ
NÚYŠOOXX]˜
\™]\›ˆŠX]
NÛŠ
_ZYŠOOOXX]Þ˜
^ÚYŠOOXX]žØ
\™]\›ˆŠX]˜
NÚYŠL

J\™]\›ˆŠX]Þ˜
NÚYŠOOXX]Ø
\™]\›ˆŠX]˜
NÛŠ
_ZYŠL
JJ^ÚYŠOOXX]žØ
\™]\›ˆŠX]žØ
NÚYŠL

J\™]\›ˆŠX]Ø
NÚYŠOOXX]Ø
\™]\›ˆŠX]Ø
NÛŠ
_ZYŠOOOXX]Þ
^ÚYŠOOXX]žØ
\™]\›ˆŠX]ž
NÚYŠL

J\™]\›ˆŠX]Þ
NÚYŠOOXX]Ø
\™]\›ˆŠX]
NÛŠ
_ZYŠOOOXX]˜
^ÚYŠOOXX]ž
\™]\›ˆŠX]˜
NÚYŠOOXX]Þ
\™]\›ˆŠX]Þ˜
NÚYŠ

J\™]\›ˆŠX]˜
NÛŠ
_ZYŠOOOXX]Ø
^ÚYŠOOXX]ž
\™]\›ˆŠX]žØ
NÚYŠOOXX]Þ
\™]\›ˆŠX]Ø
NÚYŠ

J\™]\›ˆŠX]Ø
NÛŠ
_ZYŠ
JJ^ÚYŠOOXX]ž
\™]\›ˆŠX]ž
NÚYŠOOXX]Þ
\™]\›ˆŠX]Þ
NÚYŠ

J\™]\›ˆŠX]
NÛŠ
_]›ÝÈ\œ›ÜŠ[˜[Y][\\Îˆ	Ù_K	ÝX
_]˜\ˆÏJK
OO›™]ÈÌÊØN™KŽJKÌÏJK
OO›™]ÈÊØN™KŽJKÌÏJK
OO›™]ÈLÊØN™KŽJKÌÏXÛ\ÜÈ^[™ÈÝžØÛÛœÝXÝÜŠØN™KŽJ^ÜÝ\\ŠØN™KŽÝ]Ù^N˜Ý[XÝ]\Q[˜ÎŒßJK\ËœÝ][Y[ÏJÚ[œ]Î™KÝ]]ÎJOO–Ø	ÝœÝ[_HH	ÙK˜_H
È	ÙK˜ŸNØ__KÏXÛ\ÜÈ^[™ÈÝžØÛÛœÝXÝÜŠØN™KŽJ^ÜÝ\\ŠØN™KŽÝ]Ù^N˜Y™™\™[˜ÙXÝ]\Q[˜ÎžLßJK\ËœÝ][Y[ÏJÚ[œ]Î™KÝ]]ÎJOO–Ø	Ý™Y™™\™[˜Ù_HH	ÙK˜_HH	ÙK˜ŸNØ__KLÏXÛ\ÜÈ^[™ÈÝžØÛÛœÝXÝÜŠØN™KŽJ^ÜÝ\\ŠØN™KŽÝ]Ù^N˜›ÙXÝÝ]\Q[˜Î˜ŒßJK\ËœÝ][Y[ÏJÚ[œ]Î™KÝ]]ÎJOO–Ø	Ýœ›ÙXÝHH	ÙK˜_H
ˆ	ÙK˜ŸNØ__KMYOO›™]ÈŠØN™_JKXÛ\ÜÈ^[™ÈÝžØÛÛœÝXÝÜŠØN™_J^ÜÝ\\ŠØN™KÝ]\Q[˜Î™OO™KÝ]Ù^N˜›Ü›X[^™XJK\ËœÝ][Y[ÏJÚ[œ]Î™KÝ]]ÎJOO–Ø	Ý››Ü›X[^™_HH›Ü›X[^™J	ÙK˜_JNØ__KJKÜØØ[NØØ[\Î›‹›Ý]Nœ‹˜[œÛ]Nš_JOO›™]ÈMŠÜÜÚ][ÛŽ™KØØ[NØØ[\Î›‹›Ý]Nœ‹˜[œÛ]Nš_JK›Ý]]ËœÜÚ][Û‹JKÜØØ[NØØ[\Î›‹›Ý]NœŸJOO›™]ÈMŠÙ\Ž™KØØ[NØØ[\Î›‹›Ý]NœŸJK›Ý]]Ë™\‹MXÛ\ÜÈ^[™È^ØÛÛœÝXÝÜŠÜÜÚ][ÛŽ™KØØ[NØØ[\Î›‹›Ý]Nœ‹˜[œÛ]Nš_J^ÜÝ\\ŠÚ[•\\ÎžÜÜÚ][ÛŽ˜™XÌØØØ[N˜›Ø]ØØ[\Î˜™XÌØ›Ý]N˜™XÍ˜[œÛ]N˜™XÌØKÝ]\\ÎžÜÜÚ][ÛŽ˜™XÌØK[œ]ÎžÜÜÚ][ÛŽ™KØØ[NØØ[\Î›‹›Ý]Nœ‹˜[œÛ]Nš_KÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOžÛ]ÜÜÚ][ÛŽ›ŸO]ÚYŠ[Š\™]\›–×NÛ]ÜØØ[Nœ‹ØØ[\ÎšK›Ý]N˜K˜[œÛ]N›ßOYNÜ™]\›–Ø	ÛŸHH	ÙKœÜÚ][ÛÏØ™XÌÊŒŒŒ
XNØØ	ÛŸH
H	ÜŸNØ›[OØ	ÛŸH
H	Ú_NØ›[OØ	ÛŸHH]X]™XÊ	Ø_K	ÛŸJNØ›[ÏØ	ÛŸH
ÏH	ÛßNØ›[K™š[\Š›ÛÛX[Š__J__KMXÛ\ÜÈ^[™È^ØÛÛœÝXÝÜŠÙ\Ž™KØØ[NØØ[\Î›‹›Ý]NœŸJ^ÜÝ\\ŠÚ[•\\ÎžÙ\Ž˜™XÌØØØ[N˜›Ø]ØØ[\Î˜™XÌØ›Ý]N˜™XÍKÝ]\\ÎžÙ\Ž˜™XÌØK[œ]ÎžÙ\Ž™KØØ[NØØ[\Î›‹›Ý]NœŸKÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOžÛ]Ù\Ž›ŸO]ÚYŠ[Š\™]\›–×NÛ]ÜØØ[Nœ‹ØØ[\ÎšK›Ý]N˜_OYNÜ™]\›–Ø	ÛŸHH	ÙK™\ÏØ™XÌÊŒŒŒ
XNØØ	ÛŸH
H	ÜŸNØ›[OØ	ÛŸH
H	Ú_NØ›[OØ	ÛŸHH]X]™XÊ	Ø_K	ÛŸJNØ›[K™š[\Š›ÛÛX[Š__J__KÍX™XÚ\Ú[ÛˆYÚ›Ø]Âœ™XÚ\Ú[ÛˆYÚ[Âœ™XÚ\Ú[ÛˆYÚØ[\\Œ‘Âœ™XÚ\Ú[ÛˆYÚ\Ø[\\Œ‘Âœ™XÚ\Ú[ÛˆYÚ\Ø[\\Œ‘Âœ™XÚ\Ú[ÛˆYÚØ[\\Œ‘\œ˜^NÂœ™XÚ\Ú[ÛˆYÚ\Ø[\\Œ‘\œ˜^NÂœ™XÚ\Ú[ÛˆYÚ\Ø[\\Œ‘\œ˜^NÂœ™XÚ\Ú[ÛˆYÚØ[\\ŒÑÂœ™XÚ\Ú[ÛˆYÚ\Ø[\\ŒÑÂœ™XÚ\Ú[ÛˆYÚ\Ø[\\ŒÑÂ‚ˆÚ[˜ÛYHÜ]Yš[™\Ï‚‚[šY›Ü›HZ[\™Ù]^Y\ŽÂ[šY›Ü›H[\™Ù]˜\ÙNÂ[šY›Ü›H[\™Ù]ÛÝ[Â‚›Ý]]™XÍ\™Ù]Â‚žÞÈÓÐSÈ_B‚›ÚY›ÙXÙTÜ]
[Ú[™^
HÂˆÞÈÕUSQS•È_BŸB‚›ÚYXZ[Š
HÂˆ[\™Ù][™^H[
\™Ù]^Y\ˆÔUÕVÓVQT—Ð’UÊH
È[
Z[
ÛÑœ˜YÐÛÛÜ™žJHÔUÕVÕÒQÐ’UÊH
È[
ÛÑœ˜YÐÛÛÜ™ž
NÂˆ[[™^H\™Ù][™^H\™Ù]˜\ÙNÂ‚ˆ\™Ù]H]™XÍ
KKKJNÂˆYˆ

[™^H
H	‰ˆ
[™^\™Ù]ÛÝ[
JHÂˆ›ÙXÙTÜ]
[™^
NÂˆBŸXÍX™XÚ\Ú[ÛˆYÚ›Ø]Âœ™XÚ\Ú[ÛˆYÚ[Âœ™XÚ\Ú[ÛˆYÚØ[\\Œ‘Âœ™XÚ\Ú[ÛˆYÚ\Ø[\\Œ‘Âœ™XÚ\Ú[ÛˆYÚ\Ø[\\Œ‘Âœ™XÚ\Ú[ÛˆYÚØ[\\Œ‘\œ˜^NÂœ™XÚ\Ú[ÛˆYÚ\Ø[\\Œ‘\œ˜^NÂœ™XÚ\Ú[ÛˆYÚ\Ø[\\Œ‘\œ˜^NÂœ™XÚ\Ú[ÛˆYÚØ[\\ŒÑÂœ™XÚ\Ú[ÛˆYÚ\Ø[\\ŒÑÂœ™XÚ\Ú[ÛˆYÚ\Ø[\\ŒÑÂ‚ˆÚ[˜ÛYHÜ]Yš[™\Ï‚‚[šY›Ü›HZ[\™Ù]^Y\ŽÂ[šY›Ü›H[\™Ù]˜\ÙNÂ[šY›Ü›H[\™Ù]ÛÝ[Â‚›^[Ý]
ØØ][ÛˆH
HÝ]]™XÍ\™Ù]Â›^[Ý]
ØØ][ÛˆHJHÝ]™XÍ\™Ù]ÎÂ‚žÞÈÓÐSÈ_B‚›ÚY›ÙXÙTÜ]
[Ú[™^
HÂˆÞÈÕUSQS•È_BŸB‚›ÚYXZ[Š
HÂˆ[\™Ù][™^H[
\™Ù]^Y\ˆÔUÕVÓVQT—Ð’UÊH
È[
Z[
ÛÑœ˜YÐÛÛÜ™žJHÔUÕVÕÒQÐ’UÊH
È[
ÛÑœ˜YÐÛÛÜ™ž
NÂˆ[[™^H\™Ù][™^H\™Ù]˜\ÙNÂ‚‚ˆ\™Ù]H]™XÍ
KKKJNÂ‚‚ˆ\™Ù]ÈH›Ø]Õ™XÍ
KŒÈŒ
NÂ‚ˆYˆ

[™^H
H	‰ˆ
[™^\™Ù]ÛÝ[
JHÂˆ›ÙXÙTÜ]
[™^
NÂˆBŸXÍX™XÚ\Ú[ÛˆYÚ›Ø]Âœ™XÚ\Ú[ÛˆYÚ[Âœ™XÚ\Ú[ÛˆYÚØ[\\Œ‘Âœ™XÚ\Ú[ÛˆYÚ\Ø[\\Œ‘Âœ™XÚ\Ú[ÛˆYÚ\Ø[\\Œ‘Âœ™XÚ\Ú[ÛˆYÚØ[\\Œ‘\œ˜^NÂœ™XÚ\Ú[ÛˆYÚ\Ø[\\Œ‘\œ˜^NÂœ™XÚ\Ú[ÛˆYÚ\Ø[\\Œ‘\œ˜^NÂœ™XÚ\Ú[ÛˆYÚØ[\\ŒÑÂœ™XÚ\Ú[ÛˆYÚ\Ø[\\ŒÑÂœ™XÚ\Ú[ÛˆYÚ\Ø[\\ŒÑÂ‚ˆÚ[˜ÛYHÜ]Yš[™\Ï‚‚[šY›Ü›HZ[\™Ù]^Y\ŽÂ[šY›Ü›H[\™Ù]˜\ÙNÂ[šY›Ü›H[\™Ù]ÛÝ[Â‚›^[Ý]
ØØ][ÛˆH
HÝ]]™XÍ\™Ù]Â›^[Ý]
ØØ][ÛˆHJHÝ]]™XÍ\™Ù]ŽÂ›^[Ý]
ØØ][ÛˆHŠHÝ]™XÍ\™Ù]ÎÂ‚žÞÈÓÐSÈ_B‚›ÚY›ÙXÙTÜ]
[Ú[™^
HÂˆÞÈÕUSQS•È_BŸB‚›ÚYXZ[Š
HÂˆ[\™Ù][™^H[
\™Ù]^Y\ˆÔUÕVÓVQT—Ð’UÊH
È[
Z[
ÛÑœ˜YÐÛÛÜ™žJHÔUÕVÕÒQÐ’UÊH
È[
ÛÑœ˜YÐÛÛÜ™ž
NÂˆ[[™^H\™Ù][™^H\™Ù]˜\ÙNÂ‚‚ˆ\™Ù]H]™XÍ
KKKJNÂˆ\™Ù]ˆH]™XÍ
KKKJNÂ‚‚ˆ\™Ù]ÈH›Ø]Õ™XÍ
KŒÈŒ
NÂ‚ˆYˆ

[™^H
H	‰ˆ
[™^\™Ù]ÛÝ[
JHÂˆ›ÙXÙTÜ]
[™^
NÂˆBŸXX™XÚ\Ú[ÛˆYÚ›Ø]Âœ™XÚ\Ú[ÛˆYÚ[Âœ™XÚ\Ú[ÛˆYÚØ[\\Œ‘Âœ™XÚ\Ú[ÛˆYÚ\Ø[\\Œ‘Âœ™XÚ\Ú[ÛˆYÚ\Ø[\\Œ‘Âœ™XÚ\Ú[ÛˆYÚØ[\\Œ‘\œ˜^NÂœ™XÚ\Ú[ÛˆYÚ\Ø[\\Œ‘\œ˜^NÂœ™XÚ\Ú[ÛˆYÚ\Ø[\\Œ‘\œ˜^NÂœ™XÚ\Ú[ÛˆYÚØ[\\ŒÑÂœ™XÚ\Ú[ÛˆYÚ\Ø[\\ŒÑÂœ™XÚ\Ú[ÛˆYÚ\Ø[\\ŒÑÂ‚ˆÚ[˜ÛYHÜ]Yš[™\Ï‚‚[šY›Ü›HZ[\™Ù]^Y\ŽÂ[šY›Ü›H[\™Ù]˜\ÙNÂ[šY›Ü›H[\™Ù]ÛÝ[Â‚›Ý]™XÍ\™Ù]Â‚žÞÈÓÐSÈ_B‚›ÚYÛÛ\]T™XY˜XÚÊ[Ú[™^
HÂˆÞÈÕUSQS•È_BŸB‚›ÚYXZ[Š
HÂˆ[\™Ù][™^H[
\™Ù]^Y\ˆÔUÕVÓVQT—Ð’UÊH
È[
Z[
ÛÑœ˜YÐÛÛÜ™žJHÔUÕVÕÒQÐ’UÊH
È[
ÛÑœ˜YÐÛÛÜ™ž
NÂˆ[[™^H\™Ù][™^H\™Ù]˜\ÙNÂ‚ˆYˆ

[™^H
H	‰ˆ
[™^\™Ù]ÛÝ[
JHÂˆÛÛ\]T™XY˜XÚÊ[™^
NÂˆH[ÙHÂˆ\™Ù]H™XÍ
ŒŒŒŒ
NÂˆBŸXMXÛÛœÝ›Ø]—ÔÐÐSWÓRSˆHLL‹ŒÂ˜ÛÛœÝ›Ø]—ÔÐÐSWÓPVHKŒÂ‚˜ÛÛœÝZ[ÔUÕVÕÒQÐ’UÈHL]NÂ˜ÛÛœÝZ[ÔUÕVÒRQÒÐ’UÈHL]NÂ˜ÛÛœÝZ[ÔUÕVÑTÐ’UÈHL]NÂ˜ÛÛœÝZ[ÔUÕVÓVQT—Ð’UÈHÔUÕVÕÒQÐ’UÈ
ÈÔUÕVÒRQÒÐ’UÎÂ‚˜ÛÛœÝZ[ÔUÕVÕÒQH]HÔUÕVÕÒQÐ’UÎÂ˜ÛÛœÝZ[ÔUÕVÒRQÒH]HÔUÕVÒRQÒÐ’UÎÂ˜ÛÛœÝZ[ÔUÕVÑTH]HÔUÕVÑTÐ’UÎÂ‚˜ÛÛœÝZ[ÔUÕVÕÒQÓPTÒÈHÔUÕVÕÒQH]NÂ˜ÛÛœÝZ[ÔUÕVÒRQÒÓPTÒÈHÔUÕVÒRQÒH]NÂ˜ÛÛœÝZ[ÔUÕVÑTÓPTÒÈHÔUÕVÑTH]NÂ‚˜ÛÛœÝZ[ŒM—ÒS‘ˆHØÌNÂ˜ÛÛœÝ›Ø]HHËŒMMNLLÍNMÎLÌŒÎŒÌÎÌÎMNÂ‚˜ÛÛœÝ›Ø]S‘’S’UHHKŒÈŒÂ˜ÛÛœÝ›Ø]‘Q×ÒS‘’S’UHHRS‘’S’UNÂ‚™›Ø]Ü\Š›Ø]
HÂˆ™]\›ˆ
ˆÂŸB‚™›Ø]ÝÍ
›Ø]
HÂˆ›Ø]ˆH
ˆÂˆ™]\›ˆˆ
ˆŽÂŸB‚™›Ø]ÝÎ
›Ø]
HÂˆ›Ø]HÝÍ

NÂˆ™]\›ˆ
ˆÂŸB‚™XÌÈÜ™Ø•Ó[™X\Š™XÌÈ™ØŠHÂˆ™]\›ˆÝÊ™Ø‹™XÌÊ‹ŒŠJNÂŸB‚™XÌÈ[™X\•ÔÜ™ØŠ™XÌÈ™ØŠHÂˆ™]\›ˆÝÊ™Ø‹™XÌÊKŒÈ‹ŒŠJNÂŸB‚Z[[˜ÛÙT]X]ØÝNŽ
™XÍJHÂ‚ˆYˆ
KÈŒ
HÂˆHH\NÂˆB‚ˆ›Ø]]HH‹Œ
ˆXÛÜÊKÊNÂˆ›Ø][•]HH]H
ˆNÂˆ›Ø]ÈHÚ[Š[•]JNÂ‚ˆ™XÌÈ^\ÈH
XœÊÊHYKMŠHÈ™XÌÊKŒŒŒ
HˆKž^ˆÈÎÂ‚‚‚ˆ›Ø]Ý[HHXœÊ^\Ëž
H
ÈXœÊ^\ËžJH
ÈXœÊ^\ËžŠNÂˆ™XÌˆH™XÌŠ^\Ëž^\ËžJHÈÝ[NÂ‚ˆYˆ
^\ËžˆŒ
HÂˆ›Ø]ÛHžÂˆžH
KŒHXœÊžJJH
ˆ
žHŒÈKŒˆLKŒ
NÂˆžHH
KŒHXœÊÛ
JH
ˆ
žHHŒÈKŒˆLKŒ
NÂˆB‚ˆ›Ø]WÙˆHž
ˆH
ÈNÂˆ›Ø]—ÙˆHžH
ˆH
ÈNÂ‚ˆZ[]X[HHZ[
Û[\
›Ý[™
WÙˆ
ˆMKŒ
KŒMKŒ
JNÂˆZ[]X[ˆHZ[
Û[\
›Ý[™
—Ùˆ
ˆMKŒ
KŒMKŒ
JNÂ‚‚‚ˆZ[[™ÛR[HZ[
Û[\
›Ý[™

]HÈËŒMMNLLÍNJH
ˆMKŒ
KŒMKŒ
JNÂ‚‚ˆ™]\›ˆ
[™ÛR[MJH
]X[ˆJH]X[NÂŸB‚™XÍXÛÙT]X]ØÝNŽ
Z[[˜ÛÙY
HÂ‚ˆZ[]X[HH[˜ÛÙY	ˆZ[
‘JNÂˆZ[]X[ˆH
[˜ÛÙYˆJH	ˆZ[
‘JNÂˆZ[[™ÛR[H[˜ÛÙYˆMNÂ‚‚ˆ›Ø]WÙˆH›Ø]
]X[JHÈMKŒÂˆ›Ø]—ÙˆH›Ø]
]X[ŠHÈMKŒÂˆ™XÌˆˆH™XÌŠWÙˆ
ˆ‹ŒHKŒ—Ùˆ
ˆ‹ŒHKŒ
NÂ‚ˆ™XÌÈ^\ÈH™XÌÊ‹žKKŒHXœÊ‹ž
HHXœÊ‹žJJNÂˆ›Ø]HX^
X^\Ëž‹Œ
NÂˆ^\Ëž
ÏH
^\ËžHŒ
HÈ]ˆÂˆ^\ËžH
ÏH
^\ËžHHŒ
HÈ]ˆÂˆ^\ÈH›Ü›X[^™J^\ÊNÂ‚‚ˆ›Ø]]HH
›Ø]
[™ÛR[
HÈMKŒ
H
ˆËŒMMNLLÍNNÂˆ›Ø][•]HH]H
ˆNÂˆ›Ø]ÈHÚ[Š[•]JNÂˆ›Ø]ÈHÛÜÊ[•]JNÂ‚ˆ™]\›ˆ™XÍ
^\È
ˆËÊNÂŸB‚Z[[˜ÛÙT]X]ØÝLLLŒLŠ™XÍJHÂ‚ˆYˆ
KÈŒ
HÂˆHH\NÂˆB‚ˆ›Ø][•]HHXÛÜÊKÊNÂˆ›Ø]]HH‹Œ
ˆ[•]NÂˆ›Ø]ÈHÚ[Š[•]JNÂ‚ˆ™XÌÈ^\ÈH
XœÊÊHYKMŠHÈ™XÌÊKŒŒŒ
HˆKž^ˆÈÎÂ‚‚‚ˆ›Ø]Ý[HHXœÊ^\Ëž
H
ÈXœÊ^\ËžJH
ÈXœÊ^\ËžŠNÂˆ™XÌˆH™XÌŠ^\Ëž^\ËžJHÈÝ[NÂ‚ˆYˆ
^\ËžˆŒ
HÂˆ›Ø]ÛHžÂˆžH
KŒHXœÊžJJH
ˆ
žHŒÈKŒˆLKŒ
NÂˆžHH
KŒHXœÊÛ
JH
ˆ
žHHŒÈKŒˆLKŒ
NÂˆB‚ˆ›Ø]WÙˆHž
ˆH
ÈNÂˆ›Ø]—ÙˆHžH
ˆH
ÈNÂ‚ˆZ[]X[HHZ[
Û[\
›Ý[™
WÙˆ
ˆLŒËŒ
KŒLŒËŒ
JNÂˆZ[]X[ˆHZ[
Û[\
›Ý[™
—Ùˆ
ˆLŒËŒ
KŒLŒËŒ
JNÂ‚‚‚ˆZ[[™ÛR[HZ[
Û[\
›Ý[™

]HÈJH
ˆMKŒ
KŒMKŒ
JNÂ‚‚ˆ™]\›ˆ
[™ÛR[ŒJH
]X[ˆLJH]X[NÂŸB‚™XÍXÛÙT]X]ØÝLLLŒLŠZ[[˜ÛÙY
HÂ‚ˆZ[]X[HH[˜ÛÙY	ˆZ[
Ñ‘JNÂˆZ[]X[ˆH
[˜ÛÙYˆLJH	ˆZ[
Ñ‘JNÂˆZ[[™ÛR[H[˜ÛÙYˆŒNÂ‚‚ˆ›Ø]WÙˆH›Ø]
]X[JHÈLŒËŒÂˆ›Ø]—ÙˆH›Ø]
]X[ŠHÈLŒËŒÂˆ™XÌˆˆH™XÌŠWÙˆ
ˆ‹ŒHKŒ—Ùˆ
ˆ‹ŒHKŒ
NÂ‚ˆ™XÌÈ^\ÈH™XÌÊ‹žKKŒHXœÊ‹ž
HHXœÊ‹žJJNÂˆ›Ø]HX^
X^\Ëž‹Œ
NÂˆ^\Ëž
ÏH
^\ËžHŒ
HÈ]ˆÂˆ^\ËžH
ÏH
^\ËžHHŒ
HÈ]ˆÂˆ^\ÈH›Ü›X[^™J^\ÊNÂ‚‚ˆ›Ø]]HH
›Ø]
[™ÛR[
HÈMKŒ
H
ˆNÂˆ›Ø][•]HH]H
ˆNÂˆ›Ø]ÈHÚ[Š[•]JNÂˆ›Ø]ÈHÛÜÊ[•]JNÂ‚ˆ™]\›ˆ™XÍ
^\È
ˆËÊNÂŸB‚]™XÍXÚÔÜ][˜ÛÙ[™Êˆ™XÌÈÙ[\‹™XÌÈØØ[\Ë™XÍ]X]\›š[Û‹™XÍ™Ø˜K™XÍ™Ø“Z[“X^”ØØ[SZ[“X^ŠHÂˆ›Ø]™Ø“Z[ˆH™Ø“Z[“X^”ØØ[SZ[“X^žÂˆ›Ø]™Ø“X^H™Ø“Z[“X^”ØØ[SZ[“X^žNÂˆ™XÌÈ[˜Ô™ØˆH
™Ø˜Kœ™ØˆH™XÌÊ™Ø“Z[ŠJHÈ
™Ø“X^H™Ø“Z[ŠNÂˆ]™XÍT™Ø˜HH]™XÍ
›Ý[™
Û[\
™XÍ
[˜Ô™Ø‹™Ø˜K˜JH
ˆMKŒŒMKŒ
JJNÂ‚ˆZ[T]X]H[˜ÛÙT]X]ØÝNŽ
]X]\›š[ÛŠNÂ‚‚ˆ]™XÌÈT]X]ÈH]™XÌÊT]X]	ˆ™K
T]X]ˆJH	ˆ™K
T]X]ˆMJH	ˆ™JNÂ‚‚ˆ›Ø]”ØØ[SZ[ˆH™Ø“Z[“X^”ØØ[SZ[“X^žŽÂˆ›Ø]”ØØ[SX^H™Ø“Z[“X^”ØØ[SZ[“X^ÎÂˆ›Ø]”ØØ[TØØ[HHMŒÈ
”ØØ[SX^H”ØØ[SZ[ŠNÂˆ]™XÌÈTØØ[\ÈH]™XÌÊˆ
ØØ[\ËžOHŒ
HÈHˆZ[
›Ý[™
Û[\

ÙÊØØ[\Ëž
HH”ØØ[SZ[ŠH
ˆ”ØØ[TØØ[KŒMŒ
JJH
È]Kˆ
ØØ[\ËžHOHŒ
HÈHˆZ[
›Ý[™
Û[\

ÙÊØØ[\ËžJHH”ØØ[SZ[ŠH
ˆ”ØØ[TØØ[KŒMŒ
JJH
È]Kˆ
ØØ[\ËžˆOHŒ
HÈHˆZ[
›Ý[™
Û[\

ÙÊØØ[\ËžŠHH”ØØ[SZ[ŠH
ˆ”ØØ[TØØ[KŒMŒ
JJH
È]Bˆ
NÂ‚‚ˆZ[ÛÜ™HT™Ø˜Kœˆ
T™Ø˜K™ÈJH
T™Ø˜K˜ˆMJH
T™Ø˜K˜HJNÂˆZ[ÛÜ™HHXÚÒ[ŒžMŠÙ[\‹žJNÂˆZ[ÛÜ™ˆHXÚÒ[ŒžMŠ™XÌŠÙ[\‹ž‹Œ
JH
T]X]ËžMJH
T]X]ËžHJNÂˆZ[ÛÜ™ÈHTØØ[\Ëž
TØØ[\ËžHJH
TØØ[\ËžˆMJH
T]X]ËžˆJNÂˆ™]\›ˆ]™XÍ
ÛÜ™ÛÜ™KÛÜ™‹ÛÜ™ÊNÂŸB‚]™XÍXÚÔÜ]
™XÌÈÙ[\‹™XÌÈØØ[\Ë™XÍ]X]\›š[Û‹™XÍ™Ø˜JHÂˆ™]\›ˆXÚÔÜ][˜ÛÙ[™ÊÙ[\‹ØØ[\Ë]X]\›š[Û‹™Ø˜K™XÍ
ŒKŒ—ÔÐÐSWÓRS‹—ÔÐÐSWÓPV
JNÂŸB‚›ÚY[œXÚÔÜ][˜ÛÙ[™Ê]™XÍXÚÙY]KÝ]™XÌÈÙ[\‹Ý]™XÌÈØØ[\ËÝ]™XÍ]X]\›š[Û‹Ý]™XÍ™Ø˜K™XÍ™Ø“Z[“X^”ØØ[SZ[“X^
HÂˆZ[ÛÜ™HXÚÙY]KžÛÜ™HHXÚÙY]KžKÛÜ™ˆHXÚÙY]Kž‹ÛÜ™ÈHXÚÙY]KÎÂ‚ˆ]™XÍT™Ø˜HH]™XÍ
ÛÜ™	ˆ™K
ÛÜ™ˆJH	ˆ™K
ÛÜ™ˆMJH	ˆ™K
ÛÜ™ˆJH	ˆ™JNÂˆ›Ø]™Ø“Z[ˆH™Ø“Z[“X^”ØØ[SZ[“X^žÂˆ›Ø]™Ø“X^H™Ø“Z[“X^”ØØ[SZ[“X^žNÂˆ™Ø˜HH
™XÍ
T™Ø˜JHÈMKŒ
NÂˆ™Ø˜Kœ™ØˆH™Ø˜Kœ™Øˆ
ˆ
™Ø“X^H™Ø“Z[ŠH
È™Ø“Z[ŽÂ‚ˆÙ[\ˆH™XÍ
ˆ[œXÚÒ[ŒžMŠÛÜ™JKˆ[œXÚÒ[ŒžMŠÛÜ™ˆ	ˆ™™™JBˆ
Kž^ŽÂ‚ˆ]™XÌÈTØØ[\ÈH]™XÌÊÛÜ™È	ˆ™K
ÛÜ™ÈˆJH	ˆ™K
ÛÜ™ÈˆMJH	ˆ™JNÂˆ›Ø]”ØØ[SZ[ˆH™Ø“Z[“X^”ØØ[SZ[“X^žŽÂˆ›Ø]”ØØ[SX^H™Ø“Z[“X^”ØØ[SZ[“X^ÎÂˆ›Ø]”ØØ[TØØ[HH
”ØØ[SX^H”ØØ[SZ[ŠHÈMŒÂˆØØ[\ÈH™XÌÊˆ
TØØ[\ËžOHJHÈŒˆ^
”ØØ[SZ[ˆ
È›Ø]
TØØ[\ËžH]JH
ˆ”ØØ[TØØ[JKˆ
TØØ[\ËžHOHJHÈŒˆ^
”ØØ[SZ[ˆ
È›Ø]
TØØ[\ËžHH]JH
ˆ”ØØ[TØØ[JKˆ
TØØ[\ËžˆOHJHÈŒˆ^
”ØØ[SZ[ˆ
È›Ø]
TØØ[\ËžˆH]JH
ˆ”ØØ[TØØ[JBˆ
NÂ‚ˆZ[T]X]H

ÛÜ™ˆˆMJH	ˆ‘‘‘JH

ÛÜ™ÈˆJH	ˆ‘ŒJNÂˆ]X]\›š[ÛˆHXÛÙT]X]ØÝNŽ
T]X]
NÂ‚‚ŸB‚›ÚY[œXÚÔÜ]
]™XÍXÚÙY]KÝ]™XÌÈÙ[\‹Ý]™XÌÈØØ[\ËÝ]™XÍ]X]\›š[Û‹Ý]™XÍ™Ø˜JHÂˆ[œXÚÔÜ][˜ÛÙ[™ÊXÚÙY]KÙ[\‹ØØ[\Ë]X]\›š[Û‹™Ø˜K™XÍ
ŒKŒ—ÔÐÐSWÓRS‹—ÔÐÐSWÓPV
JNÂŸB‚]™XÍXÚÔÜ]ÛÝ‘[˜ÛÙ[™Êˆ™XÌÈÙ[\‹™XÍ™Ø˜K™XÌÈ^^ž‹™XÌÈ^ž^‹™XÍ™Ø“Z[“X^”ØØ[SZ[“X^ŠHÂˆ›Ø]™Ø“Z[ˆH™Ø“Z[“X^”ØØ[SZ[“X^žÂˆ›Ø]™Ø“X^H™Ø“Z[“X^”ØØ[SZ[“X^žNÂˆ™XÌÈ[˜Ô™ØˆH
™Ø˜Kœ™ØˆH™XÌÊ™Ø“Z[ŠJHÈ
™Ø“X^H™Ø“Z[ŠNÂˆ]™XÍT™Ø˜HH]™XÍ
›Ý[™
Û[\
™XÍ
[˜Ô™Ø‹™Ø˜K˜JH
ˆMKŒŒMKŒ
JJNÂ‚ˆ›Ø]”ØØ[SZ[ˆH™Ø“Z[“X^”ØØ[SZ[“X^žŽÂˆ›Ø]”ØØ[SX^H™Ø“Z[“X^”ØØ[SZ[“X^ÎÂˆ›Ø]XYÔØØ[HHMKŒÈ
‹Œ
ˆ
”ØØ[SX^H”ØØ[SZ[ŠJNÂˆ]™XÌÈV^^žˆH]™XÌÊ›Ý[™
Û[\

ÙÊ^^žŠHH‹Œ
ˆ”ØØ[SZ[ŠH
ˆXYÔØØ[KŒMKŒ
JJNÂ‚ˆ™XÌÈ^ž^ÛÜˆH™XÌÊˆÛ[\
^ž^‹žÈÜ\
^^ž‹ž
ˆ^^ž‹žJKLKŒKŒ
KˆÛ[\
^ž^‹žHÈÜ\
^^ž‹ž
ˆ^^ž‹žŠKLKŒKŒ
KˆÛ[\
^ž^‹žˆÈÜ\
^^ž‹žH
ˆ^^ž‹žŠKLKŒKŒ
Bˆ
NÂˆ]™XÌÈV^ž^ÛÜˆH]™XÌÊ›Ý[™
^ž^ÛÜˆ
ˆLËŒ
JNÂ‚‚ˆZ[ÛÜ™HT™Ø˜Kœˆ
T™Ø˜K™ÈJH
T™Ø˜K˜ˆMJH
T™Ø˜K˜HJNÂˆZ[ÛÜ™HHXÚÒ[ŒžMŠÙ[\‹žJNÂˆZ[ÛÜ™ˆHXÚÒ[ŒžMŠ™XÌŠÙ[\‹ž‹Œ
JHˆ

Z[
V^ž^ÛÜ‹žJH	ˆ™JHMJHˆ

Z[
V^ž^ÛÜ‹žŠH	ˆ™JHJNÂˆZ[ÛÜ™ÈBˆV^^ž‹ž
V^^ž‹žHJH
V^^ž‹žˆMJHˆ

Z[
V^ž^ÛÜ‹ž
H	ˆ™JHJNÂˆ™]\›ˆ]™XÍ
ÛÜ™ÛÜ™KÛÜ™‹ÛÜ™ÊNÂŸB‚›ÚY[œXÚÔÜ]ÛÝ‘[˜ÛÙ[™Ê]™XÍXÚÙY]KÝ]™XÌÈÙ[\‹Ý]™XÍ™Ø˜KÝ]™XÌÈ^^ž‹Ý]™XÌÈ^ž^‹™XÍ™Ø“Z[“X^”ØØ[SZ[“X^
HÂˆZ[ÛÜ™HXÚÙY]KžÛÜ™HHXÚÙY]KžKÛÜ™ˆHXÚÙY]Kž‹ÛÜ™ÈHXÚÙY]KÎÂ‚ˆ]™XÍT™Ø˜HH]™XÍ
ÛÜ™	ˆ™K
ÛÜ™ˆJH	ˆ™K
ÛÜ™ˆMJH	ˆ™K
ÛÜ™ˆJH	ˆ™JNÂˆ›Ø]™Ø“Z[ˆH™Ø“Z[“X^”ØØ[SZ[“X^žÂˆ›Ø]™Ø“X^H™Ø“Z[“X^”ØØ[SZ[“X^žNÂˆ™Ø˜HH
™XÍ
T™Ø˜JHÈMKŒ
NÂˆ™Ø˜Kœ™ØˆH™Ø˜Kœ™Øˆ
ˆ
™Ø“X^H™Ø“Z[ŠH
È™Ø“Z[ŽÂ‚ˆÙ[\ˆH™XÌÊˆ[œXÚÒ[ŒžMŠÛÜ™JKˆ[œXÚÒ[ŒžMŠÛÜ™ˆ	ˆ™™™JKžˆ
NÂ‚ˆ]™XÌÈV^^žˆH]™XÌÊÛÜ™È	ˆ™K
ÛÜ™ÈˆJH	ˆ™K
ÛÜ™ÈˆMJH	ˆ™JNÂˆ]™XÌÈV^ž^ÛÜˆH]™XÌÊ[
ÛÜ™ÊHˆ[
ÛÜ™ˆJHˆ[
ÛÜ™ŠHˆ
NÂ‚ˆ›Ø]”ØØ[SZ[ˆH™Ø“Z[“X^”ØØ[SZ[“X^žŽÂˆ›Ø]”ØØ[SX^H™Ø“Z[“X^”ØØ[SZ[“X^ÎÂˆ›Ø]XYÔØØ[HH‹Œ
ˆ
”ØØ[SX^H”ØØ[SZ[ŠHÈMKŒÂˆ^^žˆH^
‹Œ
ˆ”ØØ[SZ[ˆ
È™XÌÊV^^žŠH
ˆXYÔØØ[JNÂ‚ˆ™XÌÈ^ž^ÛÜˆH™XÌÊV^ž^ÛÜŠHÈLËŒÂˆ^ž^ˆH^ž^ÛÜˆ
ˆ™XÌÊˆÜ\
^^ž‹ž
ˆ^^ž‹žJKˆÜ\
^^ž‹ž
ˆ^^ž‹žŠKˆÜ\
^^ž‹žH
ˆ^^ž‹žŠBˆ
NÂŸB‚›ÚYXÚÔÜ]^ÛÝŠˆÝ]]™XÍXÚÙY]KÝ]]™XÍXÚÙY]L‹ˆ™XÌÈÙ[\‹™XÍ™Ø˜K™XÌÈ^^ž‹™XÌÈ^ž^‚ŠHÂˆXÚÙY]KžH›Ø]š]ÕÕZ[
Ù[\‹ž
NÂˆXÚÙY]KžHH›Ø]š]ÕÕZ[
Ù[\‹žJNÂˆXÚÙY]KžˆH›Ø]š]ÕÕZ[
Ù[\‹žŠNÂˆXÚÙY]KÈHXÚÒ[ŒžMŠ™XÌŠ™Ø˜K˜K™Ø˜K˜ŠJNÂˆXÚÙY]L‹žHXÚÒ[ŒžMŠ™Ø˜Kœ™ÊNÂ‚ˆ™XÌÈ^ž^ÛÜˆH™XÌÊˆÛ[\
^ž^‹žÈÜ\
^^ž‹ž
ˆ^^ž‹žJKLKŒKŒ
KˆÛ[\
^ž^‹žHÈÜ\
^^ž‹ž
ˆ^^ž‹žŠKLKŒKŒ
KˆÛ[\
^ž^‹žˆÈÜ\
^^ž‹žH
ˆ^^ž‹žŠKLKŒKŒ
Bˆ
NÂˆ^ž^ÛÜˆHÚYÛŠ^ž^ÛÜŠH
ˆÛ[\
ÙÊXœÊ^ž^ÛÜŠJKLLŒLŒJNÂˆ^^žˆHÙÊ^^žŠNÂ‚ˆXÚÙY]L‹žHHXÚÒ[ŒžMŠ™XÌŠ^^ž‹ž^^ž‹žJJNÂˆXÚÙY]L‹žˆHXÚÒ[ŒžMŠ™XÌŠ^^ž‹ž‹^ž^ÛÜ‹ž
JNÂˆXÚÙY]L‹ÈHXÚÒ[ŒžMŠ™XÌŠ^ž^ÛÜ‹žK^ž^ÛÜ‹žŠJNÂŸB‚›ÚY[œXÚÔÜ]^ÛÝŠˆ]™XÍXÚÙY]K]™XÍXÚÙY]L‹ˆÝ]™XÌÈÙ[\‹Ý]™XÍ™Ø˜KÝ]™XÌÈ^^ž‹Ý]™XÌÈ^ž^‚ŠHÂˆÙ[\‹žHZ[š]ÕÑ›Ø]
XÚÙY]Kž
NÂˆÙ[\‹žHHZ[š]ÕÑ›Ø]
XÚÙY]KžJNÂˆÙ[\‹žˆHZ[š]ÕÑ›Ø]
XÚÙY]KžŠNÂ‚ˆ™XÌˆXˆH[œXÚÒ[ŒžMŠXÚÙY]KÊNÂˆ™XÌˆ™ÈH[œXÚÒ[ŒžMŠXÚÙY]L‹ž
NÂˆ™Ø˜HH™XÍ
™ËX‹žKX‹ž
NÂ‚ˆ™XÌˆ^HH[œXÚÒ[ŒžMŠXÚÙY]L‹žJNÂˆ™XÌˆžžHH[œXÚÒ[ŒžMŠXÚÙY]L‹žŠNÂˆ™XÌˆž^ˆH[œXÚÒ[ŒžMŠXÚÙY]L‹ÊNÂˆ^^žˆH^
™XÌÊ^Kž^KžKžžKž
JNÂˆ^ž^ˆH™XÌÊžžKžKž^‹žž^‹žJNÂˆ^ž^ˆH\ÚYÛŠ^ž^ŠH
ˆ^
XXœÊ^ž^ŠJNÂˆ^ž^ˆ
H™XÌÊˆÜ\
^^ž‹ž
ˆ^^ž‹žJKˆÜ\
^^ž‹ž
ˆ^^ž‹žŠKˆÜ\
^^ž‹žH
ˆ^^ž‹žŠBˆ
NÂŸB‚›ÚYXÚÔÜ]^
ˆÝ]]™XÍXÚÙY]KÝ]]™XÍXÚÙY]L‹ˆ™XÌÈÙ[\‹™XÌÈØØ[\Ë™XÍ]X]\›š[Û‹™XÍ™Ø˜BŠHÂˆXÚÙY]KžH›Ø]š]ÕÕZ[
Ù[\‹ž
NÂˆXÚÙY]KžHH›Ø]š]ÕÕZ[
Ù[\‹žJNÂˆXÚÙY]KžˆH›Ø]š]ÕÕZ[
Ù[\‹žŠNÂˆXÚÙY]KÈHXÚÒ[ŒžMŠ™XÌŠ™Ø˜K˜KŒ
JNÂ‚ˆXÚÙY]L‹žHXÚÒ[ŒžMŠ™Ø˜Kœ™ÊNÂˆXÚÙY]L‹žHHXÚÒ[ŒžMŠ™XÌŠ™Ø˜K˜‹ÙÊØØ[\Ëž
JJNÂˆXÚÙY]L‹žˆHXÚÒ[ŒžMŠÙÊØØ[\Ëž^ŠJNÂˆXÚÙY]L‹ÈH[˜ÛÙT]X]ØÝLLLŒLŠ]X]\›š[ÛŠNÂŸB‚™XÍ[œXÚÔÜ]^Ù[\[J]™XÍXÚÙY]JHÂˆ™]\›ˆ™XÍ
ˆZ[š]ÕÑ›Ø]
XÚÙY]Kž
KˆZ[š]ÕÑ›Ø]
XÚÙY]KžJKˆZ[š]ÕÑ›Ø]
XÚÙY]KžŠKˆ[œXÚÒ[ŒžMŠXÚÙY]KÊKžˆ
NÂŸB‚™›Ø][œXÚÔÜ]^[J]™XÍXÚÙY]JHÂˆ™]\›ˆ[œXÚÒ[ŒžMŠXÚÙY]KÊKžÂŸB‚›ÚY[œXÚÔÜ]^
ˆ]™XÍXÚÙY]K]™XÍXÚÙY]L‹ˆÝ]™XÌÈÙ[\‹Ý]™XÌÈØØ[\ËÝ]™XÍ]X]\›š[Û‹Ý]™XÍ™Ø˜BŠHÂˆÙ[\‹žHZ[š]ÕÑ›Ø]
XÚÙY]Kž
NÂˆÙ[\‹žHHZ[š]ÕÑ›Ø]
XÚÙY]KžJNÂˆÙ[\‹žˆHZ[š]ÕÑ›Ø]
XÚÙY]KžŠNÂˆ™Ø˜K˜HH[œXÚÒ[ŒžMŠXÚÙY]KÊKžÂ‚ˆ™Ø˜Kœ™ÈH[œXÚÒ[ŒžMŠXÚÙY]L‹ž
NÂˆ™XÌˆÜ]H[œXÚÒ[ŒžMŠXÚÙY]L‹žJNÂˆ™Ø˜K˜ˆHÜ]žÂˆØØ[\ËžH^
Ü]žJNÂˆØØ[\Ëž^ˆH^
[œXÚÒ[ŒžMŠXÚÙY]L‹žŠJNÂˆ]X]\›š[ÛˆHXÛÙT]X]ØÝLLLŒLŠXÚÙY]L‹ÊNÂŸB‚Z[[˜ÛÙQ^™ØŠ™XÌÈ™ØŠHÂˆ™XÌÈXœÔ™ØˆHXœÊ™ØŠNÂˆ›Ø]X^XœÈHX^
XœÔ™Ø‹œ‹X^
XœÔ™Ø‹™ËXœÔ™Ø‹˜ŠJNÂ‚ˆ[˜\ÙHHÛ[\
[
ÙZ[
ÙÌŠX^XœÊJJH
ÈMKÌJNÂˆ›Ø]]š\ÛÜˆH^Š›Ø]
˜\ÙHHMJJHÈMKŒÂ‚ˆ]™XÌÈT™ØˆH]™XÌÊ›Ý[™
Û[\
XœÔ™ØˆÈ]š\ÛÜ‹ŒMKŒ
JJNÂˆZ[^ÚYÛœÈH
Z[
˜\ÙJHÝJH

™Ø‹œˆŒÈ]HˆJH
™Ø‹™ÈŒÈHˆJH
™Ø‹˜ˆŒÈHˆJJNÂˆ™]\›ˆT™Ø‹œˆ
T™Ø‹™ÈJH
T™Ø‹˜ˆMJH
^ÚYÛœÈJNÂŸB‚™XÌÈXÛÙQ^™ØŠZ[[˜ÛÙY
HÂˆZ[šX\ÙY˜\ÙHH
[˜ÛÙYˆÝJH	ˆYNÂˆ›Ø]]š\ÛÜˆH^Š›Ø]
[
šX\ÙY˜\ÙJHHMJJHÈMKŒÂ‚ˆ™XÌÈ™ØˆH™XÌÊ]™XÌÊ[˜ÛÙY	ˆ™K
[˜ÛÙYˆJH	ˆ™K
[˜ÛÙYˆMJH	ˆ™JJNÂˆ™Øˆ
H]š\ÛÜŽÂ‚ˆ™]\›ˆ™XÌÊˆ

[˜ÛÙY	ˆLJHOHJHÈ\™Ø‹œˆˆ™Ø‹œ‹ˆ

[˜ÛÙY	ˆŒJHOHJHÈ\™Ø‹™Èˆ™Ø‹™Ëˆ

[˜ÛÙY	ˆJHOHJHÈ\™Ø‹˜ˆˆ™Ø‹˜‚ˆ
NÂŸB‚™XÌÈ]X]™XÊ™XÍK™XÌÈŠHÂ‚ˆ™XÌÈH‹Œ
ˆÜ›ÜÜÊKž^‹ŠNÂˆ™]\›ˆˆ
ÈKÈ
ˆ
ÈÜ›ÜÜÊKž^‹
NÂŸB‚™XÍ]X]]X]
™XÍLK™XÍLŠHÂˆ™]\›ˆ™XÍ
ˆLKÈ
ˆL‹ž
ÈLKž
ˆL‹È
ÈLKžH
ˆL‹žˆHLKžˆ
ˆL‹žKˆLKÈ
ˆL‹žHHLKž
ˆL‹žˆ
ÈLKžH
ˆL‹È
ÈLKžˆ
ˆL‹žˆLKÈ
ˆL‹žˆ
ÈLKž
ˆL‹žHHLKžH
ˆL‹ž
ÈLKžˆ
ˆL‹ËˆLKÈ
ˆL‹ÈHLKž
ˆL‹žHLKžH
ˆL‹žHHLKžˆ
ˆL‹ž‚ˆ
NÂŸB‚›X]È]X]\›š[Û•ÓX]š^
™XÍJHÂˆ™]\›ˆX]Êˆ
KŒH‹Œ
ˆ
KžH
ˆKžH
ÈKžˆ
ˆKžŠJKˆ
‹Œ
ˆ
Kž
ˆKžH
ÈKÈ
ˆKžŠJKˆ
‹Œ
ˆ
Kž
ˆKžˆHKÈ
ˆKžJJKˆ
‹Œ
ˆ
Kž
ˆKžHHKÈ
ˆKžŠJKˆ
KŒH‹Œ
ˆ
Kž
ˆKž
ÈKžˆ
ˆKžŠJKˆ
‹Œ
ˆ
KžH
ˆKžˆ
ÈKÈ
ˆKž
JKˆ
‹Œ
ˆ
Kž
ˆKžˆ
ÈKÈ
ˆKžJJKˆ
‹Œ
ˆ
KžH
ˆKžˆHKÈ
ˆKž
JKˆ
KŒH‹Œ
ˆ
Kž
ˆKž
ÈKžH
ˆKžJJBˆ
NÂŸB‚›X]ÈØØ[T]X]\›š[Û•ÓX]š^
™XÌÈË™XÍJHÂ‚ˆ™]\›ˆX]ÊˆËž
ˆ
KŒH‹Œ
ˆ
KžH
ˆKžH
ÈKžˆ
ˆKžŠJKˆËž
ˆ
‹Œ
ˆ
Kž
ˆKžH
ÈKÈ
ˆKžŠJKˆËž
ˆ
‹Œ
ˆ
Kž
ˆKžˆHKÈ
ˆKžJJKˆËžH
ˆ
‹Œ
ˆ
Kž
ˆKžHHKÈ
ˆKžŠJKˆËžH
ˆ
KŒH‹Œ
ˆ
Kž
ˆKž
ÈKžˆ
ˆKžŠJKˆËžH
ˆ
‹Œ
ˆ
KžH
ˆKžˆ
ÈKÈ
ˆKž
JKˆËžˆ
ˆ
‹Œ
ˆ
Kž
ˆKžˆ
ÈKÈ
ˆKžJJKˆËžˆ
ˆ
‹Œ
ˆ
KžH
ˆKžˆHKÈ
ˆKž
JKˆËžˆ
ˆ
KŒH‹Œ
ˆ
Kž
ˆKž
ÈKžH
ˆKžJJBˆ
NÂŸB‚™XÍÛ\œ
™XÍLK™XÍL‹›Ø]
HÂ‚ˆ›Ø]ÛÜÒ[•]HHÝ
LKLŠNÂ‚‚ˆYˆ
XœÊÛÜÒ[•]JHHŽNNJHÂˆ™]\›ˆLNÂˆB‚‚‚ˆYˆ
ÛÜÒ[•]HŒ
HÂˆLˆH\LŽÂˆÛÜÒ[•]HHXÛÜÒ[•]NÂˆB‚‚ˆ›Ø][•]HHXÛÜÊÛÜÒ[•]JNÂˆ›Ø]Ú[’[•]HHÜ\
KŒHÛÜÒ[•]H
ˆÛÜÒ[•]JNÂ‚‚ˆ›Ø]˜][ÐHHÚ[Š
KŒH
H
ˆ[•]JHÈÚ[’[•]NÂˆ›Ø]˜][ÐˆHÚ[Š
ˆ[•]JHÈÚ[’[•]NÂ‚‚ˆ™]\›ˆLH
ˆ˜][ÐH
ÈLˆ
ˆ˜][ÐŽÂŸB‚š]™XÌÈÜ]^ÛÛÜ™
[[™^
HÂˆZ[HZ[
[™^
H	ˆÔUÕVÕÒQÓPTÒÎÂˆZ[HH
Z[
[™^
HˆÔUÕVÕÒQÐ’UÊH	ˆÔUÕVÒRQÒÓPTÒÎÂˆZ[ˆHZ[
[™^
HˆÔUÕVÓVQT—Ð’UÎÂˆ™]\›ˆ]™XÌÊKŠNÂŸB‚š]™XÌÈYÙYÜ]^ÛÛÜ™
[[™^
HÂˆ™]\›ˆ]™XÌÊ[™^	ˆMK
[™^ˆ
H	ˆMK[™^ˆMŠNÂŸB‚™XÍZ[Õ™XÍ
Z[LÌŠHÂˆ]™XÍž]\ÈH]™XÍ
ˆLÌˆ	ˆ‘Kˆ
LÌˆˆJH	ˆ‘Kˆ
LÌˆˆMJH	ˆ‘Kˆ
LÌˆˆJH	ˆ‘Bˆ
NÂˆ™]\›ˆ™XÍ
ž]\ÊHÈMKŒÂŸB‚™XÍ›Ø]Õ™XÍ
›Ø]ŠHÂˆZ[LÌˆH›Ø]š]ÕÕZ[
ŠNÂˆ™]\›ˆZ[Õ™XÍ
LÌŠNÂŸB‚™XÌÈXYÐÛÛÜ’YJZ[JHÂ‚ˆ›Ø]YHHœ˜XÝ
›Ø]
JH
ˆŒNÌÎNÍJNÂ‚ˆ™XÌÈ™ØˆHÛ[\
XœÊ[Ù
YJ‹Œ
È™XÌÊŒŒ‹Œ
K‹Œ
HHËŒ
HHKŒŒKŒ
NÂˆ™]\›ˆZ^
™XÌÊKŒ
K™Ø‹ŽJNÂŸXX™XÚ\Ú[ÛˆYÚ›Ø]Âœ™XÚ\Ú[ÛˆYÚ[Â‚ˆÚ[˜ÛYHÜ]Yš[™\Ï‚‚[šY›Ü›H›Ø]™X\ŽÂ[šY›Ü›H›Ø]˜\ŽÂ[šY›Ü›H›ÛÛ[˜ÛÙS[™X\ŽÂ[šY›Ü›H›Ø][YNÂ[šY›Ü›H›ÛÛXYÑ›YÎÂ[šY›Ü›H›Ø]X^Ý]ŽÂ[šY›Ü›H›Ø]Z[[NÂ[šY›Ü›H›ÛÛ\ØX›Q˜[Ù™ŽÂ[šY›Ü›H›Ø]˜[Ù™ŽÂ‚›Ý]™XÍœ˜YÐÛÛÜŽÂ‚š[ˆ™XÍ”™Ø˜NÂš[ˆ™XÌˆ”Ü]]ŽÂš[ˆ™XÌÈ“™ÎÂ™›][ˆZ[”Ü][™^Â™›][ˆ›Ø]Y\ÝYÝ]ŽÂ‚ˆÚ[˜ÛYHÙÙ\Y—Ü\œ×Ùœ˜YÛY[‚‚›ÚYXZ[Š
HÂˆ™XÍ™Ø˜HH”™Ø˜NÂ‚ˆ›Ø]ŒˆHÝ
”Ü]]‹”Ü]]ŠNÂˆYˆ
Œˆˆ
Y\ÝYÝ]ˆ
ˆY\ÝYÝ]ŠJHÂˆ\ØØ\™ÂˆB‚ˆYˆ
˜[ÙJHÂ‚ˆ›Ø]HH™Ø˜K˜NÂˆ›Ø]ÚYYHÜ\
ŒŠHHX^
ŒHHKŒ
NÂˆ›Ø]^Û™[HLH
ˆX^
KŒJH
ˆÜ\ŠX^
ŒÚYY
JNÂˆ›Ø]Z[ŒXHHZ[ŠKŒJNÂˆ™Ø˜K˜HHZ^
Z[ŒXKZ[ŒXH
ˆ^
^Û™[
K˜[Ù™ŠNÂˆH[ÙHÂ‚ˆYˆ
™Ø˜K˜HHKŒ
HÂˆ™Ø˜K˜HHZ^
™Ø˜K˜K™Ø˜K˜H
ˆ^
LH
ˆŒŠK˜[Ù™ŠNÂˆH[ÙHÂˆ›Ø]HH^

™Ø˜K˜Jœ™Ø˜K˜HHKŒ
HÈ‹ÌNŽNŽNLJNÂˆ›Ø][HHKŒHÝÊKŒH^
LH
ˆŒŠKJNÂˆ™Ø˜K˜HHZ^
KŒ[K˜[Ù™ŠNÂˆBˆB‚ˆYˆ
™Ø˜K˜HZ[[JHÂˆ\ØØ\™ÂˆBˆYˆ
[˜ÛÙS[™X\ŠHÂˆ™Ø˜Kœ™ØˆHÜ™Ø•Ó[™X\Š™Ø˜Kœ™ØŠNÂˆB‚ˆÚY™Yˆ‘SUSTQQÐSBˆœ˜YÐÛÛÜˆH™XÍ
™Ø˜Kœ™Øˆ
ˆ™Ø˜K˜K™Ø˜K˜JNÂˆÙ[ÙBˆœ˜YÐÛÛÜˆH™Ø˜NÂˆÙ[™Y‚‚ˆÚ[˜ÛYHÙÙ\Y—Ùœ˜YÛY[‚ŸXX™XÚ\Ú[ÛˆYÚ›Ø]Âœ™XÚ\Ú[ÛˆYÚ[Âœ™XÚ\Ú[ÛˆYÚ\Ø[\\Œ‘\œ˜^NÂ‚ˆÚ[˜ÛYHÜ]Yš[™\Ï‚‚›Ý]™XÍ”™Ø˜NÂ›Ý]™XÌˆ”Ü]]ŽÂ›Ý]™XÌÈ“™ÎÂ™›]Ý]Z[”Ü][™^Â™›]Ý]›Ø]Y\ÝYÝ]ŽÂ‚[šY›Ü›H™XÌˆ™[™\”Ú^™NÂ[šY›Ü›H™XÍ™[™\•ÕšY]Ô]X]Â[šY›Ü›H™XÌÈ™[™\•ÕšY]ÔÜÎÂ[šY›Ü›HX]È™[™\•ÕšY]Ð˜\Ú\ÎÂ[šY›Ü›H›Ø]X^Ý]ŽÂ[šY›Ü›H›Ø]Z[”^[˜Y]\ÎÂ[šY›Ü›H›Ø]X^^[˜Y]\ÎÂ[šY›Ü›H›ÛÛ[˜X›Q^Ü]ÎÂ[šY›Ü›H›ÛÛ[˜X›PÛÝ”Ü]ÎÂ[šY›Ü›H›Ø][YNÂ[šY›Ü›H›Ø][U[YNÂ[šY›Ü›H›ÛÛXYÑ›YÎÂ[šY›Ü›H›Ø]Z[[NÂ[šY›Ü›H›ÛÛ[˜X›L‘ÔÎÂ[šY›Ü›H›ÛÛÙ[™›]NÂ[šY›Ü›H›Ø]›\[[Ý[Â[šY›Ü›H›Ø]™P›\[[Ý[Â[šY›Ü›H›Ø]›ØØ[\Ý[˜ÙNÂ[šY›Ü›H›Ø]\\\™P[™ÛNÂ[šY›Ü›H›Ø]Û\NÂ[šY›Ü›H›Ø]›ØØ[Y\ÝY[Â‚[šY›Ü›H\Ø[\\Œ‘Ü™\š[™ÎÂ[šY›Ü›H\Ø[\\Œ‘\œ˜^H^Ü]ÎÂ[šY›Ü›H\Ø[\\Œ‘\œ˜^H^Ü]ÌŽÂ‚˜›ÛÛ\Ô\œÜXÝ]™SX]š^
X]H
HÂˆ™]\›ˆVÈˆVÈÈHOHLKŒÂŸB‚ˆÚ[˜ÛYHÙÙ\Y—Ü\œ×Ý™\^‚‚›ÚYXZ[Š
HÂ‚ˆÛÔÜÚ][ÛˆH™XÍ
ŒŒ‹ŒKŒ
NÂ‚ˆ]™XÌˆÜ™\š[™ÐÛÛÜ™H]™XÌŠ
ÛÒ[œÝ[˜ÙRQˆŠH	ˆMKÛÒ[œÝ[˜ÙRQˆM
NÂˆZ[Ü][™^H^[™]Ú
Ü™\š[™ËÜ™\š[™ÐÛÛÜ™
VÙÛÒ[œÝ[˜ÙRQ	ˆ×NÂˆYˆ
Ü][™^OH™™™™™™™JHÂ‚ˆ™]\›ŽÂˆB‚ˆ]™XÌÈ^ÛÛÜ™HÜ]^ÛÛÜ™
[
Ü][™^
JNÂˆ™XÌÈÙ[\‹ØØ[\Ë^^ž‹^ž^ŽÂˆ™XÍ]X]\›š[Û‹™Ø˜NÂˆX]ÈÛÝŒÑÂˆ™XÌÈ™\›ÔØØ[\ÈH™XÌÊ˜[ÙJNÂ‚ˆYˆ
[˜X›Q^Ü]ÊHÂˆ]™XÍ^HH^[™]Ú
^Ü]Ë^ÛÛÜ™
NÂˆ›Ø][HH[œXÚÔÜ]^[J^JNÂˆYˆ

[HOHŒ
H
[HZ[[JJHÂˆ™]\›ŽÂˆBˆ]™XÍ^ˆH^[™]Ú
^Ü]Ì‹^ÛÛÜ™
NÂ‚ˆYˆ
Y[˜X›PÛÝ”Ü]ÊHÂˆ[œXÚÔÜ]^
^K^‹Ù[\‹ØØ[\Ë]X]\›š[Û‹™Ø˜JNÂˆ™\›ÔØØ[\ÈH\]X[
ØØ[\Ë™XÌÊŒ
JNÂˆYˆ
[
™\›ÔØØ[\ÊJHÂˆ™]\›ŽÂˆBˆH[ÙHÂˆ[œXÚÔÜ]^ÛÝŠ^K^‹Ù[\‹™Ø˜K^^ž‹^ž^ŠNÂˆYˆ
[
\]X[
^^ž‹™XÌÊŒ
JJH	‰ˆ[
\]X[
^ž^‹™XÌÊŒ
JJJHÂˆ™]\›ŽÂˆBˆBˆH[ÙHÂˆ]™XÍXÚÙY]HH^[™]Ú
^Ü]Ë^ÛÛÜ™
NÂˆYˆ
Y[˜X›PÛÝ”Ü]ÊHÂˆ[œXÚÔÜ][˜ÛÙ[™ÊXÚÙY]KÙ[\‹ØØ[\Ë]X]\›š[Û‹™Ø˜K™XÍ
ŒKŒ—ÔÐÐSWÓRS‹—ÔÐÐSWÓPV
JNÂˆ™\›ÔØØ[\ÈH\]X[
ØØ[\Ë™XÌÊŒ
JNÂˆYˆ
[
™\›ÔØØ[\ÊJHÂˆ™]\›ŽÂˆBˆH[ÙHÂˆ[œXÚÔÜ]ÛÝ‘[˜ÛÙ[™ÊXÚÙY]KÙ[\‹™Ø˜K^^ž‹^ž^‹™XÍ
ŒKŒ—ÔÐÐSWÓRS‹—ÔÐÐSWÓPV
JNÂˆYˆ
[
\]X[
^^ž‹™XÌÊŒ
JJH	‰ˆ[
\]X[
^ž^‹™XÌÊŒ
JJJHÂˆ™]\›ŽÂˆBˆB‚ˆ™Ø˜K˜H
H‹ŒÂˆYˆ

™Ø˜K˜HOHŒ
H
™Ø˜K˜HZ[[JJHÂˆ™]\›ŽÂˆBˆB‚‚‚ˆ™Ø˜Kœ™ØˆHX^
™Ø˜Kœ™Ø‹™XÌÊŒ
JNÂ‚ˆY\ÝYÝ]ˆHX^Ý]ŽÂˆYˆ
™Ø˜K˜HˆKŒ
HÂ‚ˆ™Ø˜K˜HHZ[Š™Ø˜K˜H
ˆŒHËŒKŒ
NÂ‚ˆYˆ
Ù[™›]JHÂ‚ˆ›Ø]ÜXÚ]HH^

™Ø˜K˜H
ˆ™Ø˜K˜HHKŒ
HÈ‹ÌNŽNŽNLJNÂˆ›Ø]™\ØØ[HHÝÊÜXÚ]KKŒÈËŒ
NÂˆØØ[\È
H™\ØØ[NÂˆ™Ø˜K˜HHKŒÂˆB‚‚ˆY\ÝYÝ]ˆHX^Ý]ˆ
ÈÈ
ˆ
™Ø˜K˜HHKŒ
NÂˆB‚‚ˆ™XÌÈšY]ÐÙ[\ˆH
Y[˜X›PÛÝ”Ü]ÈÈ]X]™XÊ™[™\•ÕšY]Ô]X]Ù[\ŠHˆ
™[™\•ÕšY]Ð˜\Ú\È
ˆÙ[\ŠJH
È™[™\•ÕšY]ÔÜÎÂ‚‚ˆYˆ
šY]ÐÙ[\‹žˆHŒ
HÂˆ™]\›ŽÂˆB‚‚ˆ™XÍÛ\Ù[\ˆH›Ú™XÝ[Û“X]š^
ˆ™XÍ
šY]ÐÙ[\‹KŒ
NÂ‚‚ˆYˆ
XœÊÛ\Ù[\‹žŠHHÛ\Ù[\‹ÊHÂˆ™]\›ŽÂˆB‚‚ˆ›Ø]Û\HÛ\H
ˆÛ\Ù[\‹ÎÂˆYˆ
XœÊÛ\Ù[\‹ž
HˆÛ\XœÊÛ\Ù[\‹žJHˆÛ\
HÂˆ™]\›ŽÂˆB‚ˆ”™Ø˜HH™Ø˜NÂˆ”Ü]]ˆHÜÚ][Û‹žH
ˆY\ÝYÝ]ŽÂ‚‚ˆ”Ü][™^HÜ][™^Â‚ˆYˆ
Y[˜X›PÛÝ”Ü]ÊHÂ‚ˆ™XÍšY]Ô]X]\›š[ÛˆH]X]]X]
™[™\•ÕšY]Ô]X]]X]\›š[ÛŠNÂ‚ˆYˆ
[˜X›L‘ÔÈ	‰ˆ[žJ™\›ÔØØ[\ÊJHÂˆ™XÌÈÙ™œÙ]ÂˆYˆ
™\›ÔØØ[\ËžŠHÂˆÙ™œÙ]H™XÌÊ”Ü]]‹žH
ˆØØ[\ËžKŒ
NÂˆH[ÙHYˆ
™\›ÔØØ[\ËžJHÂˆÙ™œÙ]H™XÌÊ”Ü]]‹ž
ˆØØ[\ËžŒ”Ü]]‹žH
ˆØØ[\ËžŠNÂˆH[ÙHÂˆÙ™œÙ]H™XÌÊŒ”Ü]]‹žH
ˆØØ[\Ëž^ŠNÂˆB‚ˆ™XÌÈšY]ÔÜÈHšY]ÐÙ[\ˆ
È]X]™XÊšY]Ô]X]\›š[Û‹Ù™œÙ]
NÂˆÛÔÜÚ][ÛˆH›Ú™XÝ[Û“X]š^
ˆ™XÍ
šY]ÔÜËKŒ
NÂˆ“™ÈHÛÔÜÚ][Û‹ž^ˆÈÛÔÜÚ][Û‹ÎÂ‚ˆÚ[˜ÛYHÙÙ\Y—Ý™\^‚ˆ™]\›ŽÂˆB‚‚ˆX]È”ÈHØØ[T]X]\›š[Û•ÓX]š^
ØØ[\ËšY]Ô]X]\›š[ÛŠNÂˆÛÝŒÑH”È
ˆ˜[œÜÜÙJ”ÊNÂˆH[ÙHÂˆÛÝŒÑHX]Êˆ^^ž‹ž^ž^‹ž^ž^‹žKˆ^ž^‹ž^^ž‹žK^ž^‹ž‹ˆ^ž^‹žK^ž^‹ž‹^^ž‹ž‚ˆ
NÂˆÛÝŒÑH™[™\•ÕšY]Ð˜\Ú\È
ˆÛÝŒÑ
ˆ˜[œÜÜÙJ™[™\•ÕšY]Ð˜\Ú\ÊNÂˆB‚‚ˆ™XÌˆØØ[Y™[™\”Ú^™HH™[™\”Ú^™H
ˆ›ØØ[Y\ÝY[Âˆ™XÌˆ›ØØ[HH
ˆØØ[Y™[™\”Ú^™H
ˆ™XÌŠ›Ú™XÝ[Û“X]š^ÌVÌK›Ú™XÝ[Û“X]š^ÌWVÌWJNÂ‚ˆX]ÈŽÂˆYˆ
\ÓÜÙÜ˜\XÊHÂˆˆHX]Êˆ›ØØ[žŒŒˆŒ›ØØ[žKŒˆŒŒŒˆ
NÂˆH[ÙHÂˆ›Ø][–ˆHKŒÈšY]ÐÙ[\‹žŽÂˆ™XÌˆŒHH›ØØ[
ˆ[–ŽÂˆ™XÌˆŒˆHJŒH
ˆšY]ÐÙ[\‹žJH
ˆ[–ŽÂˆˆHX]ÊˆŒKžŒŒ‹žˆŒŒKžKŒ‹žKˆŒŒŒˆ
NÂˆB‚‚‚ˆX]ÈÛÝŒ‘H˜[œÜÜÙJŠH
ˆÛÝŒÑ
ˆŽÂˆ›Ø]HHÛÝŒ‘ÌVÌNÂˆ›Ø]HÛÝŒ‘ÌWVÌWNÂˆ›Ø]ˆHÛÝŒ‘ÌVÌWNÂ‚‚ˆH
ÏH™P›\[[Ý[Âˆ
ÏH™P›\[[Ý[Â‚ˆ›Ø][›\[[Ý[H›\[[Ý[ÂˆYˆ

›ØØ[\Ý[˜ÙHˆŒ
H	‰ˆ
\\\™P[™ÛHˆŒ
JHÂˆ›Ø]›ØÝ\Ô˜Y]\ÈHX^^[˜Y]\ÎÂˆYˆ
šY]ÐÙ[\‹žˆŒ
HÂˆ›Ø]›ØÝ\Ð›\ˆHXœÊ
]šY]ÐÙ[\‹žˆH›ØØ[\Ý[˜ÙJHÈšY]ÐÙ[\‹žŠNÂˆ›Ø]\\\™T˜Y]\ÈH›ØØ[ž
ˆ[ŠH
ˆ\\\™P[™ÛJNÂˆ›ØÝ\Ô˜Y]\ÈH›ØÝ\Ð›\ˆ
ˆ\\\™T˜Y]\ÎÂˆBˆ[›\[[Ý[HÛ[\
Ü\Š›ØÝ\Ô˜Y]\ÊK›\[[Ý[Ü\ŠX^^[˜Y]\ÊJNÂˆB‚‚ˆ›Ø]]ÜšYÈHH
ˆHˆ
ˆŽÂˆH
ÏH[›\[[Ý[Âˆ
ÏH[›\[[Ý[Âˆ›Ø]]HH
ˆHˆ
ˆŽÂ‚‚ˆ›Ø]›\Y\ÝHÜ\
X^
Œ]ÜšYÈÈ]
JNÂˆ™Ø˜K˜H
H›\Y\ÝÂˆYˆ
™Ø˜K˜HZ[[JHÂˆ™]\›ŽÂˆBˆ”™Ø˜K˜HH™Ø˜K˜NÂ‚‚ˆ›Ø]ZYÙ[]™ÈHH
ˆ
H
È
NÂˆ›Ø][‘XYÑY™ˆHH
ˆ
HH
NÂˆ›Ø]ZYÙ[‘[HHÜ\
Ü\Š[‘XYÑY™ŠH
ÈÜ\ŠŠJNÂˆ›Ø]ZYÙ[ŒHHZYÙ[]™È
ÈZYÙ[‘[NÂˆ›Ø]ZYÙ[ŒˆHX^
Œ]ÈZYÙ[ŒJNÂ‚ˆ™XÌˆZYÙ[•™XÌU[››Ü›HH
[‘XYÑY™ˆHŒ
BˆÈ™XÌŠZYÙ[‘[H
È[‘XYÑY™‹ŠBˆˆ™XÌŠ‹ZYÙ[‘[HH[‘XYÑY™ŠNÂˆ›Ø]ZYÙ[•™XÌS[ŒˆHÝ
ZYÙ[•™XÌU[››Ü›KZYÙ[•™XÌU[››Ü›JNÂˆ™XÌˆZYÙ[•™XÌHH
ZYÙ[•™XÌS[ŒˆˆŒ
BˆÈZYÙ[•™XÌU[››Ü›H
ˆ[™\œÙ\Ü\
ZYÙ[•™XÌS[ŒŠHˆ™XÌŠKŒŒ
NÂˆ™XÌˆZYÙ[•™XÌˆH™XÌŠZYÙ[•™XÌKžKYZYÙ[•™XÌKž
NÂ‚ˆ›Ø]ØØ[LHHZ[ŠX^^[˜Y]\ËY\ÝYÝ]ˆ
ˆÜ\
ZYÙ[ŒJJNÂˆ›Ø]ØØ[LˆHZ[ŠX^^[˜Y]\ËY\ÝYÝ]ˆ
ˆÜ\
ZYÙ[ŒŠJNÂˆYˆ
ØØ[LHZ[”^[˜Y]\È	‰ˆØØ[LˆZ[”^[˜Y]\ÊHÂˆ™]\›ŽÂˆB‚‚ˆ™XÌˆ^[Ù™œÙ]HÜÚ][Û‹ž
ˆZYÙ[•™XÌH
ˆØØ[LH
ÈÜÚ][Û‹žH
ˆZYÙ[•™XÌˆ
ˆØØ[LŽÂˆ™XÌˆ™ÓÙ™œÙ]H
‹ŒÈØØ[Y™[™\”Ú^™JH
ˆ^[Ù™œÙ]Â‚‚ˆ™XÌÈ™ÐÙ[\ˆHÛ\Ù[\‹ž^ˆÈÛ\Ù[\‹ÎÂˆ™XÌÈ™ÈH™XÌÊ™ÐÙ[\‹žH
È™ÓÙ™œÙ]™ÐÙ[\‹žŠNÂ‚ˆ“™ÈH™ÎÂˆÛÔÜÚ][ÛˆH™XÍ
™ËžH
ˆÛ\Ù[\‹ËÛ\Ù[\‹žÊNÂ‚ˆÚ[˜ÛYHÙÙ\Y—Ý™\^‚ŸX[[Ù[˜Ý[ÛˆMŠ
^Ü™]\›ˆŸJKœÜ]Yš[™\Ï]M‹ÜÜ]™\^™‹Ü]œ˜YÛY[™‹ÛÛ\]U™XÍ[\]N›‹ÛÛ\]U]™XÍ™XÍ[\]NœÍ‹ÛÛ\]U]™XÍ•™XÍ[\]N˜Í‹ÛÛ\]U]™XÍ[\]N›ÍŸJ_]˜\ˆXÛ\ÜÈ^ØÛÛœÝXÝÜŠO^ßJ^Ý\Ë›X^Ü]ÏL\Ë›[TÜ]ÏL\ËœXÚÙY\œ˜^O[[\Ë›X^ÚLË\Ëš\Ò[š]X[^™YHLK\Ë\™Ù][[\ËœÛÝ\˜ÙO[[\Ë›™YYÕ\]OHL\Ë™^˜O^ßK\Ë™[›Ï[™]ÈÍŠÜXÚÙYÜ]Î\ßJK\ËœÜ][˜ÛÙ[™Ï^Ë‹‹›‹‹™KœÜ][˜ÛÙ[™ßK\Ë™[›Ô™Ø“Z[“X^”ØØ[SZ[“X^[™]ÈÊÚÙ^N˜™Ø“Z[“X^”ØØ[SZ[“X^˜[YN›™]È‹\]N™OOŠKœÙ]
\ËœÜ][˜ÛÙ[™Ëœ™Ø“Z[‹\ËœÜ][˜ÛÙ[™Ëœ™Ø“X^\ËœÜ][˜ÛÙ[™Ë›”ØØ[SZ[‹\ËœÜ][˜ÛÙ[™Ë›”ØØ[SX^
KJ_JK\Ë™[›Ó[TÚ[™]ÈÌÊÚÙ^N˜[TÚ˜[YNŒ\]NŠ
OO“X]›Z[Š\Ë™Ù][TÚ

K\Ë›X^Ú
_JK\Ë™[›ÔÚX^[™]ÈLÊÚÙ^N˜ÚX^˜[YN›™]ÈË\]N™OOŠKœÙ]
\ËœÜ][˜ÛÙ[™ËœÚSX^\ËœÜ][˜ÛÙ[™ËœÚ“X^\ËœÜ][˜ÛÙ[™ËœÚÓX^
KJ_JK\Ëš[š]X[^™YT›ÛZ\ÙKœ™\ÛÛ™J\ÊK\Ëœ™Z[š]X[^™JJ_\™Z[š]X[^™JJ^Ý\Ëš\Ò[š]X[^™YHLK\Ë™^˜O^ßK\Ë›X^Ü]ÏYK›X^Ü]ÏÏÌ\ËœÜ][˜ÛÙ[™Ï^Ë‹‹›‹‹™KœÜ][˜ÛÙ[™ßK\Ë›ÙYK›Ù\Ë››Û“ÙYK››Û“ÙK\›K™š[Pž]\ßKœÝ™X[_K˜ÛÛœÝXÝÝ\Ëš[š]X[^™Y]\Ë˜\Þ[˜Ò[š]X[^™JJK[Š

OOŠ\Ëš\Ò[š]X[^™YHL\ÊJNŠ\Ëš[š]X[^™JJK\Ëš\Ò[š]X[^™YHL\Ëš[š]X[^™YT›ÛZ\ÙKœ™\ÛÛ™J\ÊJ_Z[š]X[^™JJ^Ý\Ë™^˜OYK™^˜OÏÞßK\ËœÜ][˜ÛÙ[™ÏYKœÜ][˜ÛÙ[™ÏÞË‹‹›‹‹™KœÜ][˜ÛÙ[™ßN\ËœÜ][˜ÛÙ[™Ë\Ë›ÙÜ]ÏYK›ÙÜ]ËKœXÚÙY\œ˜^OÊ\ËœXÚÙY\œ˜^OYKœXÚÙY\œ˜^K\Ë›[TÜ]ÏYK›[TÜ]ÏÏÝ\ËœXÚÙY\œ˜^K›[™ÝÍ\Ë›X^Ü]ÏSX]™›ÛÜŠ\ËœXÚÙY\œ˜^K›[™ÝÍ
K\Ë›X^Ü]ÏSX]™›ÛÜŠ\Ë›X^Ü]ËÖŠJ–‹\Ë›[TÜ]ÏSX]›Z[Š\Ë›X^Ü]ËK›[TÜ]ÏÏÌKÌ
JNŠ\Ë›X^Ü]ÏYK›X^Ü]ÏÏÌ\Ë›[TÜ]ÏL
_X\Þ[˜È\Þ[˜Ò[š]X[^™JJ^Û]Ý\›š[Pž]\Î›‹š[U\Nœ‹š[S˜[YNšKÝ™X[N˜KÝ™X[S[™Ý›Ë™\]Y\ÝXY\ŽœËÚ]Ü™Y[X[Î˜ËÛÛœÝXÝ›ÙK›Û“Ù™ÙX›Ý™N™ŸOYNÝ\Ë›Ù]K\Ë››Û“ÙYÛ][™]ÈØŽÚYŠÉ‰œœÙ]™\]Y\ÝXY\ŠÊKœÙ]Ú]Ü™Y[X[ÊÏÏÈLJK
ŸJI‰˜]ØZ]›ØY[\›˜[\Þ[˜ÊÜXÚÙYÜ]Î\Ë\›š[Pž]\Î›‹š[U\Nœ‹š[S˜[YNšKÝ™X[N˜KÝ™X[S[™Ý›ËÛ”›ÙÜ™\ÜÎ™K›Û”›ÙÜ™\ÜËÙX›Ý™N™ŸJK
^Û]O[
\ÊNÙH[œÝ[˜Ù[Ùˆ›ÛZ\ÙI‰˜]ØZ]__Y\ÜÜÙJ
^Ý\Ë\™Ù]	‰J\Ë\™Ù]™\ÜÜÙJ
K\Ë\™Ù]^\™KœÛÝ\˜ÙK™]O[[[
K\ËœÛÝ\˜ÙI‰J\ËœÛÝ\˜ÙK™\ÜÜÙJ
K\ËœÛÝ\˜ÙKœÛÝ\˜ÙK™]O[[[
K\ËœXÚÙY\œ˜^O[[Ù›ÜŠ]H[ˆ\Ë™^˜J^Û]]\Ë™^˜VÙWNÚYŠ[œÝ[˜Ù[ÙˆÌÊ^Û]O]˜[YNÙH[œÝ[˜Ù[Ùˆ\‰‰ŠK™\ÜÜÙJ
KKœÛÝ\˜ÙK™]O[[
__]\Ë™^˜O^ßK\Ë™\ÜÜÙSÙÜ]Ê
_\™\\™Q™]ÚÜ]

^ßYÙ][TÜ]Ê
^Ü™]\›ˆ\Ë›[TÜ]ßZ\Ô™Ø‘\Š
^Ü™]\›ˆX]›Z[Š\Ë™Ù][TÚ

K\Ë›X^Ú
OŒYÙ][TÚ

^Ü™]\›ˆ\Ë™^˜KœÚOÝ\Ë™^˜KœÚÝ\Ë™^˜KœÚÏÌÎŒŽŒNŒ\Ù]X^Ú
J^Ý\Ë›X^ÚY_Y™]ÚÜ]
Ú[™^™KšY]ÓÜšYÚ[ŽJ^Û]J
K
OO›™]È
ÜXÚÙYÜ]Î™K[™^JJJ\Ë™[›ËJNÚYŠ\Ëš\Ô™Ø‘\Š
I‰
^Û]YMŠÌÊM
ŠK›Ý]]Ë˜Ù[\‹
JKÜÚU^\™NšKÚ•^\™N˜KÚÕ^\™N›ßO]\Ë™[œÝ\™TÚ^\™\Ê
KÜ™ØŽœßOXŠØÛÛÜ™œ
JKšY]Ñ\Žœ‹[TÚ\Ë™[›Ó[TÚÚU^\™NšKÚ•^\™N˜KÚÕ^\™N›ËÚX^\Ë™[›ÔÚX^JNÜÏ^ÊËM
ŠK›Ý]]Ëœ™ØŠK]
ÙÜÜ]›‹™ØŽœßJ_\™]\›ˆŸY[œÝ\™TÚ^\™\Ê
^ÚYŠ]\Ë™^˜KœÚJ\™]\›žßNÛ]O]\Ë™^˜KœÚU^\™NÚYŠYJ^Û]]\Ë™^˜KœÚKÝÚY›‹ZYÚœ‹\šKX^Ü]Î˜_OY^J›[™ÝÌŠNÚYŠ›[™ÝJŒŠ^Û]O[™]ÈZ[Ì\œ˜^JJŒŠNÙKœÙ]

K\Ë™^˜KœÚOYKY_[]Ï[™]È\Š‹‹JNÛË™›Ü›X]Z‹Ë\OWËËš[\›˜[›Ü›X]X‘ÌÌ•RXË›™YYÕ\]OHLO[™]ÈLÊÝ˜[YN›ËÙ^N˜ÚXJK\Ë™^˜KœÚU^\™OY_ZYŠ]\Ë™^˜KœÚŠ\™]\›žÜÚU^\™N™_NÛ]]\Ë™^˜KœÚ•^\™NÚYŠ]
^Û]O]\Ë™^˜KœÚ‹ÝÚY›‹ZYÚœ‹\šKX^Ü]Î˜_OY^JK›[™ÝÍ
NÚYŠK›[™ÝJ
^Û][™]ÈZ[Ì\œ˜^JJ
NÝœÙ]
JK\Ë™^˜KœÚ]O][]Ï[™]È\ŠK‹‹JNÛË™›Ü›X]SKË\OWËËš[\›˜[›Ü›X]X‘ÐLÌ•RXË›™YYÕ\]OHL[™]ÈLÊÝ˜[YN›ËÙ^N˜Ú˜JK\Ë™^˜KœÚ•^\™O]ZYŠ]\Ë™^˜KœÚÊ\™]\›žÜÚU^\™N™KÚ•^\™NNÛ]]\Ë™^˜KœÚÕ^\™NÚYŠ[Š^Û]O]\Ë™^˜KœÚËÝÚYZYÚœ‹\šKX^Ü]Î˜_OY^JK›[™ÝÍ
NÚYŠK›[™ÝJ
^Û][™]ÈZ[Ì\œ˜^JJ
NÝœÙ]
JK\Ë™^˜KœÚÏ]O][]Ï[™]È\ŠK‹JNÛË™›Ü›X]SKË\OWËËš[\›˜[›Ü›X]X‘ÐLÌ•RXË›™YYÕ\]OHL[™]ÈLÊÝ˜[YN›ËÙ^N˜ÚØJK\Ë™^˜KœÚÕ^\™O[Ÿ\™]\›žÜÚU^\™N™KÚ•^\™NÚÕ^\™N›Ÿ_Y[œÝ\™TÜ]ÊJ^Û]YO]\Ë›X^Ü]ÏÝ\Ë›X^Ü]Î“X]›X^
KŠ\Ë›X^Ü]ÊK]\ËœXÚÙY\œ˜^OÝ\ËœXÚÙY\œ˜^K›[™ÝÍŒÚYŠ]\ËœXÚÙY\œ˜^_›Š^Ý\Ë›X^Ü]ÏY^J
K›X^Ü]ÎÛ]O[™]ÈZ[Ì\œ˜^J\Ë›X^Ü]Ê
NÝ\ËœXÚÙY\œ˜^I‰™KœÙ]
\ËœXÚÙY\œ˜^JK\ËœXÚÙY\œ˜^OY_\™]\›ˆ\ËœXÚÙY\œ˜^_Y[œÝ\™TÜ]ÔÚ
K
^Û]‹ŽÚYŠOOOL
\™]\›ˆ\Ë™[œÝ\™TÜ]Ê
NÚYŠOOOLJ[L‹XÚXÙ[ÙHYŠOOOLŠ[MXÚ˜Ù[ÙHYŠOOOLÊ[MXÚØÙ[ÙH›ÝÈ\œ›ÜŠ[˜[Y]™[ˆ	Ù_X
NÛ]O]\Ë™^˜VÜ—KOZOÚK›[™ÝÛŽŒÏ]XOØN“X]›X^
Š˜JNÚYŠZ_Ï˜J^ØOY^JÊK›X^Ü]ÎÛ]O[™]ÈZ[Ì\œ˜^JJ›ŠNÚI‰™KœÙ]
JK\Ë™^˜VÜ—OY_\™]\›ˆ\Ë™^˜VÜ—_YÙ]Ü]
J^ÚYŠ]\ËœXÚÙY\œ˜^_O]\Ë›[TÜ]Ê]›ÝÈ\œ›ÜŠ[˜[Y[™^
NÜ™]\›ˆ]Š\ËœXÚÙY\œ˜^KK\ËœÜ][˜ÛÙ[™Ê_\Ù]Ü]
K‹‹KJ^ÐÝŠ\Ë™[œÝ\™TÜ]ÊJÌJKKžžKž‹‹ž‹žK‹ž‹‹ž‹žK‹ž‹‹ËKKœ‹K™ËK˜ŠK\Ë›[TÜ]ÏSX]›X^
\Ë›[TÜ]ËJÌJ_\\ÚÜ]
K‹‹J^ÐÝŠ\Ë™[œÝ\™TÜ]Ê\Ë›[TÜ]ÊÌJK\Ë›[TÜ]ËKžKžKKž‹žžKž‹‹ž‹žK‹ž‹‹Ë‹Kœ‹K™ËK˜ŠK
ÊÝ\Ë›[TÜ]ßY›Ü‘XXÚÜ]
J^ÚYŠ\ËœXÚÙY\œ˜^I‰\Ë›[TÜ]ÊY›ÜŠ]LÝ\Ë›[TÜ]ÎÊÊÝ
^Û]Q]Š\ËœXÚÙY\œ˜^K\ËœÜ][˜ÛÙ[™ÊNÙJ‹˜Ù[\‹‹œØØ[\Ë‹œ]X]\›š[Û‹‹›ÜXÚ]K‹˜ÛÛÜŠ__Y[œÝ\™QÙ[™\˜]JJ^ÚYŠ\Ë\™Ù]	‰ŠOÏÌJO]\Ë›X^Ü]Ê\™]\›ˆLNÝ\Ë\™Ù]	‰\Ë\™Ù]™\ÜÜÙJ
NÛ]Y^JOÏÌJKÝÚY›‹ZYÚœ‹\š_O]Ü™]\›ˆ\Ë›X^Ü]Ï]›X^Ü]Ë\Ë\™Ù][™]È\Š‹‹KÙ\Y™™\ŽˆLKÝ[˜Ú[Y™™\ŽˆLKÙ[™\˜]SZ\X\ÎˆLKXYÑš[\Ž˜KZ[‘š[\Ž˜_JK\Ë\™Ù]^\™K™›Ü›X]SK\Ë\™Ù]^\™K\OWË\Ë\™Ù]^\™Kš[\›˜[›Ü›X]X‘ÐLÌ•RX\Ë\™Ù]œØÚ\ÜÛÜ•\ÝHLLYÙ[™\˜]SX\[™ÊJ^Û]LYK›X\
OOžÛ]]SX]˜ÙZ[
KÖŠJ–ŽÜ™]\›ˆ
Ï\‹Ø˜\ÙN›‹ÛÝ[™__JNÜ™]\›žÛX^Ü]ÎX\[™Î›Ÿ_YÙ]^\™J
^Ü™]\›ˆ\Ë\™Ù]Ý\Ë\™Ù]^\™N\ËœÛÝ\˜Ù_\ËœXÚÙY\œ˜^OÝ\Ë›X^X™U\]TÛÝ\˜ÙJ
N™K™Ù][\P\œ˜^_[X^X™U\]TÛÝ\˜ÙJ
^ÚYŠ]\ËœXÚÙY\œ˜^J]›ÝÈ\œ›ÜŠ›ÈXÚÙYÜ]Ø
NÚYŠ\Ë›™YYÕ\]_]\ËœÛÝ\˜ÙJ^ÚYŠ\Ë›™YYÕ\]OHLK\ËœÛÝ\˜ÙJ^Û]ÝÚY™KZYÚ\›ŸO]\ËœÛÝ\˜ÙKš[XYÙNÝ\Ë›X^Ü]ÈOOYJ
›‰‰Š\ËœÛÝ\˜ÙK™\ÜÜÙJ
K\ËœÛÝ\˜ÙO[[
_ZYŠ\ËœÛÝ\˜ÙJ]\ËœXÚÙY\œ˜^K˜Y™™\ˆOO]\ËœÛÝ\˜ÙKš[XYÙK™]K˜Y™™\‰‰Š\ËœÛÝ\˜ÙKš[XYÙK™]O[™]ÈZ[\œ˜^J\ËœXÚÙY\œ˜^K˜Y™™\ŠJNÙ[Ù^Û]ÝÚY™KZYÚ\›ŸOY^J\Ë›X^Ü]ÊNÝ\ËœÛÝ\˜ÙO[™]È\Š\ËœXÚÙY\œ˜^KKŠK\ËœÛÝ\˜ÙK™›Ü›X]SK\ËœÛÝ\˜ÙK\OWË\ËœÛÝ\˜ÙKš[\›˜[›Ü›X]X‘ÐLÌ•RX\ËœÛÝ\˜ÙK›™YYÕ\]OHL]\ËœÛÝ\˜ÙK›™YYÕ\]OHL\™]\›ˆ\ËœÛÝ\˜Ù_\Ý]XÞÝ\Ë™Ù][\P\œ˜^OJ

OOžÛ]ÝÚY™KZYÚ\›‹X^Ü]ÎœŸOY^JJKO[™]È\Š™]ÈZ[Ì\œ˜^JŠ
KKŠNÜ™]\›ˆK™›Ü›X]SKK\OWËKš[\›˜[›Ü›X]X‘ÐLÌ•RXK›™YYÕ\]OHL_JJ
_\™\\™T›ÙÜ˜[SX]\šX[

^Û]YK™Ù[™\˜]Ü”›ÙÜ˜[K™Ù]

NÚYŠ[Š^Û]]ŠÚ[™^˜[KßK
Ú[™^™_K‹Ü›ÛÝÎœŸJOOžÝš[œ]Ëš[™^YNÛ]O]Í
›Ý]]Ë™ÜÜ]\Ë™[›Ô™Ø“Z[“X^”ØØ[SZ[“X^
NÜ‹œ\Ú
J_JNÙKœ›ÙÜ˜[U[\]_[™]ÈÌÊMŠ
K˜ÛÛ\]U]™XÍ[\]JK[™]ÈÊÙÜ˜\œ‹[œ]ÎžÚ[™^˜Ú[™^KÝ]]ÎžÛÝ]]˜\™Ù]K[\]N™Kœ›ÙÜ˜[U[\]_JKØš™XÝ˜\ÜÚYÛŠ‹[šY›Ü›\ËÝ\™Ù]^Y\ŽžÝ˜[YNŒK\™Ù]˜\ÙNžÝ˜[YNŒK\™Ù]ÛÝ[žÝ˜[YNŒ_JKK™Ù[™\˜]Ü”›ÙÜ˜[KœÙ]
Š_[][‹œ™\\™SX]\šX[

NÜ™]\›ˆK™[ØÜ™Y[”]XY›X]\šX[\‹Ü›ÙÜ˜[N›‹X]\šX[œŸ_\Ø]™T™[™\”Ý]JJ^Ü™]\›žÝ\™Ù]™K™Ù]™[™\•\™Ù]

K‘[˜X›Y™Kž‹™[˜X›Y]]ÐÛX\Ž™K˜]]ÐÛX\Ÿ_\™\Ù]™[™\”Ý]JK
^ÙKœÙ]™[™\•\™Ù]
\™Ù]
KKž‹™[˜X›Y]ž‘[˜X›YK˜]]ÐÛX\]˜]]ÐÛX\ŸYÙ[™\˜]JÙÙ[™\˜]ÜŽ˜\ÙN›‹ÛÝ[œ‹™[™\™\Žš_J^ÚYŠ]\Ë\™Ù]
]›ÝÈ\œ›ÜŠ\™Ù]]\Ý™H[š]X[^™YÚ][œÝ\™TÜ]Ø
NÚYŠŠÜ\Ë›X^Ü]Ê]›ÝÈ\œ›ÜŠ˜\ÙH
ÈÛÝ[^ÙYYÈX^Ü]Ø
NÛ]Ü›ÙÜ˜[N˜KX]\šX[›ßO]\Ëœ™\\™T›ÙÜ˜[SX]\šX[

NØK\]J
NÛ]Ï]\ËœØ]™T™[™\”Ý]JJKÏSX]˜ÙZ[

ŠÜŠKÖŠJ–‹VŠœÌÙ›ÜŠË[šY›Ü›\Ë\™Ù]˜\ÙK˜[YO[‹Ë[šY›Ü›\Ë\™Ù]ÛÝ[˜[YO\ŽÛÎÊ^Û]SX]™›ÛÜŠ‹Û
NÛË[šY›Ü›\Ë\™Ù]^Y\‹˜[YO]Û]]
›OSX]™›ÛÜŠ
‹\ŠKÖŠKÏSX]›Z[ŠÌX]˜ÙZ[

Ë\ŠKÖŠJNÝ\Ë\™Ù]œØÚ\ÜÛÜ‹œÙ]
K‹ËXJKKœÙ]™[™\•\™Ù]
\Ë\™Ù]
KKž‹™[˜X›YHLKK˜]]ÐÛX\HLKK™[ØÜ™Y[”]XYœ™[™\ŠJKŠÏVŠŠËXJ_\™]\›ˆ\Ëœ™\Ù]™[™\”Ý]JKÊKÛ™^˜\ÙN˜ß_Y\ÜÜÙSÙÜ]Ê
^Ý\Ë›ÙÜ]É‰J\Ë›ÙÜ]Ë™\ÜÜÙJ
K›ÚY
_X\Þ[˜ÈÜ™X]SÙÜ]ÊÜ™Ø˜P\œ˜^N]X[]N›ŸO^ßJ^Û]]\[Ùˆ\Ë›ÙOX[X™\˜ÓX]›X^
KŒKX]›Z[Š‹\Ë›Ù
JN›ÌKÍNŒKKO]\ËœXÚÙY\œ˜^KœÛXÙJ
KO]Ê]ØZ]™Ù]\œ˜^J
JKœÛXÙJ
N›ÚYÏ^ÜÚN\Ë™^˜KœÚOËœÛXÙJ
KÚŽ\Ë™^˜KœÚËœÛXÙJ
KÚÎ\Ë™^˜KœÚÏËœÛXÙJ
_KÏX]ØZ]‹Ú]ÛÜšÙ\Š\Þ[˜ÈOO˜]ØZ]K˜Ø[
Ø]X[]SÙXÚÙYÜ]Ø˜[žSÙXÚÙYÜ]ØÛ[TÜ]Î\Ë›[TÜ]ËXÚÙY\œ˜^NšK^˜N›ËÙ˜\ÙNœ‹™Ø˜N˜K[˜ÛÙ[™Î\ËœÜ][˜ÛÙ[™ßJJKÏ[™]ÈJÊNÝ\Ë›ÙÜ]É‰\Ë›ÙÜ]Ë™\ÜÜÙJ
K\Ë›ÙÜ]ÏXË\Ë››Û“ÙHL\Ë›ÙH[Ÿ]X[]XY^˜XÝÜ]ÊŠ^Û]Y^J›[™Ý
K›X^Ü]ËO[™]ÈJÛX^Ü]ÎœŸJNÙ›ÜŠ]OLÙO›[™ÝÙJÊÊ^Û]]\Ë™Ù]Ü]
ÙWJNÚYŠŠ^Û]JÙWOŒMŠJ‹ŒNÌÎNÍNÛ‹OSX]™›ÛÜŠŠNÛ]OSX]›X^
X]›Z[ŠKX]˜XœÊŠ‹LÊKLJJKOSX]›X^
X]›Z[ŠKX]˜XœÊŠŠÌJKLJJKÏSX]›X^
X]›Z[ŠKX]˜XœÊŠ‹LJKLJJNÜ‹˜ÛÛÜ‹œŠZK‹˜ÛÛÜ‹™ÊXK‹˜ÛÛÜ‹˜Š[ßZKœ\ÚÜ]
‹˜Ù[\‹‹œØØ[\Ë‹œ]X]\›š[Û‹‹›ÜXÚ]K‹˜ÛÛÜŠ_\™]\›ˆ_\Ý]XÞÝ\Ëœ›ÙÜ˜[U[\]O[[\Ý]XÞÝ\Ë™Ù[™\˜]Ü”›ÙÜ˜[O[™]ÈÙXZÓX\\Ý]XÞÝ\Ë™[ØÜ™Y[”]XY[™]È×Ê™]ÈÊÝš\ÚX›NˆL_JJ_\Ý]XÞÝ\Ë™[\UZ[ÌžJ

OOžÛ]ÝÚY™KZYÚ\›‹X^Ü]ÎœŸOY^JJKO[™]È\Š™]ÈZ[Ì\œ˜^JŠ
KKŠNÜ™]\›ˆK™›Ü›X]SKK\OWËKš[\›˜[›Ü›X]X‘ÐLÌ•RXK›™YYÕ\]OHL_JJ
_\Ý]XÞÝ\Ë™[\UZ[ÌžJ

OOžÛ]ÝÚY™KZYÚ\›‹X^Ü]ÎœŸOY^JJKO[™]È\Š™]ÈZ[Ì\œ˜^JŠŒŠKKŠNÜ™]\›ˆK™›Ü›X]Z‹K\OWËKš[\›˜[›Ü›X]X‘ÌÌ•RXK›™YYÕ\]OHL_JJ
__KÍXÛ\ÜÈ^[™ÈÌÞØÛÛœÝXÝÜŠÜXÚÙYÜ]Î™_O^ßJ^ÜÝ\\ŠÚÙ^N˜XÚÙYÜ]Ø\NÌ‹ÛØ˜[ÎŠ
OO–ÜÍK˜[YNžÝ^\™P\œ˜^Nš‹™Ù][\P\œ˜^K[TÜ]ÎŒ™Ø“Z[“X^”ØØ[SZ[“X^›™]È‹ÙÜXÚ]NˆL_K\]N™OOžÛ]]\ËœXÚÙYÜ]ÏËœÜ][˜ÛÙ[™ÏÏÛÜ™]\›ˆK^\™P\œ˜^O]\ËœXÚÙYÜ]ÏË™Ù]^\™J
OÏÚ‹™Ù][\P\œ˜^KK›[TÜ]Ï]\ËœXÚÙYÜ]ÏË›[TÜ]ÏÏÌKœ™Ø“Z[“X^”ØØ[SZ[“X^œÙ]
œ™Ø“Z[‹œ™Ø“X^›”ØØ[SZ[‹›”ØØ[SX^
KK›ÙÜXÚ]O]›ÙÜXÚ]K__JK\ËœXÚÙYÜ]ÏY__KÍX]Šˆ™XÌÈ]˜[X]TXÚÙYÒJ]™XÌˆXÚÙY]K™XÌÈšY]Ñ\‹›Ø]ÚSX^
HÂˆËÈ^˜XÝÚ[È˜[Y\ÈXÚÙY[ÈˆZ[Ì‚ˆ™XÌÈÚWÌH™XÌÊ]™XÌÊˆ[
XÚÙY]Kž]JHˆKˆ[
XÚÙY]KžNJHˆKˆ[
XÚÙY]KžL]JHˆBˆ
JNÂˆ™XÌÈÚWÌHH™XÌÊ]™XÌÊˆ[
XÚÙY]KžJHˆKˆ[

XÚÙY]KžˆÝJH
XÚÙY]KžHŽ]JJHˆKˆ[
XÚÙY]KžHŒJHˆBˆ
JNÂˆ™XÌÈÚWÌˆH™XÌÊ]™XÌÊˆ[
XÚÙY]KžHM]JHˆKˆ[
XÚÙY]KžHJHˆKˆ[
XÚÙY]KžH]JHˆBˆ
JNÂ‚ˆ™XÌÈ™ØˆHÚWÌ
ˆ
LŒH
ˆšY]Ñ\‹žJBˆ
ÈÚWÌH
ˆ
ŒH
ˆšY]Ñ\‹žŠBˆ
ÈÚWÌˆ
ˆ
LŒH
ˆšY]Ñ\‹ž
NÂˆ™]\›ˆ™Øˆ
ˆ
ÚSX^ÈŒËŒ
NÂˆB˜
KX]Šˆ™XÌÈ]˜[X]TXÚÙYÒŠ]™XÍXÚÙY]K™XÌÈšY]Ñ\‹›Ø]Ú“X^
HÂˆËÈ^˜XÝÚ[˜[Y\ÈXÚÙY[ÈZ[Ì‚ˆ™XÌÈÚ—ÌH™XÌÊ]™XÌÊˆ[
XÚÙY]KžJHˆˆ[
XÚÙY]KžMJHˆˆ[
XÚÙY]KžJHˆˆ
JNÂˆ™XÌÈÚ—ÌHH™XÌÊ]™XÌÊˆ[
XÚÙY]Kž
Hˆˆ[
XÚÙY]KžHJHˆˆ[
XÚÙY]KžHMJHˆˆ
JNÂˆ™XÌÈÚ—ÌˆH™XÌÊ]™XÌÊˆ[
XÚÙY]KžHJHˆˆ[
XÚÙY]KžJHˆˆ[
XÚÙY]KžˆJHˆˆ
JNÂˆ™XÌÈÚ—ÌÈH™XÌÊ]™XÌÊˆ[
XÚÙY]KžˆMJHˆˆ[
XÚÙY]KžˆJHˆˆ[
XÚÙY]KžŠHˆˆ
JNÂˆ™XÌÈÚ—ÍH™XÌÊ]™XÌÊˆ[
XÚÙY]KÈJHˆˆ[
XÚÙY]KÈMJHˆˆ[
XÚÙY]KÈJHˆˆ
JNÂ‚ˆ™XÌÈ™ØˆHÚ—Ì
ˆ
KŒLM
ˆšY]Ñ\‹ž
ˆšY]Ñ\‹žJBˆ
ÈÚ—ÌH
ˆ
LKŒLM
ˆšY]Ñ\‹žH
ˆšY]Ñ\‹žŠBˆ
ÈÚ—Ìˆ
ˆ
ŒÌMLÎLMH
ˆ
‹Œ
ˆšY]Ñ\‹žˆ
ˆšY]Ñ\‹žˆHšY]Ñ\‹ž
ˆšY]Ñ\‹žHšY]Ñ\‹žH
ˆšY]Ñ\‹žJJBˆ
ÈÚ—ÌÈ
ˆ
LKŒLM
ˆšY]Ñ\‹ž
ˆšY]Ñ\‹žŠBˆ
ÈÚ—Í
ˆ
MŒÍˆ
ˆ
šY]Ñ\‹ž
ˆšY]Ñ\‹žHšY]Ñ\‹žH
ˆšY]Ñ\‹žJJNÂˆ™]\›ˆ™Øˆ
ˆ
Ú“X^ÈLËŒ
NÂˆB˜
KMX]Šˆ™XÌÈ]˜[X]TXÚÙYÒÊ]™XÍXÚÙY]K™XÌÈšY]Ñ\‹›Ø]ÚÓX^
HÂˆËÈ^˜XÝÚ[ˆ˜[Y\ÈXÚÙY[ÈZ[Ì‚ˆ™XÌÈÚ×ÌH™XÌÊ]™XÌÊˆ[
XÚÙY]KžJHˆ‹ˆ[
XÚÙY]KžŒJHˆ‹ˆ[
XÚÙY]KžMJHˆ‚ˆ
JNÂˆ™XÌÈÚ×ÌHH™XÌÊ]™XÌÊˆ[
XÚÙY]KžJHˆ‹ˆ[
XÚÙY]KžJHˆ‹ˆ[

XÚÙY]KžˆJH
XÚÙY]KžHŽJJHˆ‚ˆ
JNÂˆ™XÌÈÚ×ÌˆH™XÌÊ]™XÌÊˆ[
XÚÙY]KžHŒJHˆ‹ˆ[
XÚÙY]KžHMJHˆ‹ˆ[
XÚÙY]KžHLJHˆ‚ˆ
JNÂˆ™XÌÈÚ×ÌÈH™XÌÊ]™XÌÊˆ[
XÚÙY]KžHJHˆ‹ˆ[

XÚÙY]KžHˆJH
XÚÙY]KžˆÌJJHˆ‹ˆ[
XÚÙY]KžˆJHˆ‚ˆ
JNÂˆ™XÌÈÚ×ÍH™XÌÊ]™XÌÊˆ[
XÚÙY]KžˆNJHˆ‹ˆ[
XÚÙY]KžˆLJHˆ‹ˆ[
XÚÙY]KžˆJHˆ‚ˆ
JNÂˆ™XÌÈÚ×ÍHH™XÌÊ]™XÌÊˆ[
XÚÙY]KžŠHˆ‹ˆ[
XÚÙY]KÈJHˆ‹ˆ[
XÚÙY]KÈŒJHˆ‚ˆ
JNÂˆ™XÌÈÚ×ÍˆH™XÌÊ]™XÌÊˆ[
XÚÙY]KÈMJHˆ‹ˆ[
XÚÙY]KÈJHˆ‹ˆ[
XÚÙY]KÈJHˆ‚ˆ
JNÂ‚ˆ›Ø]HšY]Ñ\‹ž
ˆšY]Ñ\‹žÂˆ›Ø]^HHšY]Ñ\‹žH
ˆšY]Ñ\‹žNÂˆ›Ø]žˆHšY]Ñ\‹žˆ
ˆšY]Ñ\‹žŽÂˆ›Ø]HHšY]Ñ\‹ž
ˆšY]Ñ\‹žNÂˆ›Ø]^ˆHšY]Ñ\‹žH
ˆšY]Ñ\‹žŽÂˆ›Ø]žHšY]Ñ\‹žˆ
ˆšY]Ñ\‹žÂ‚ˆ™XÌÈ™ØˆHÚ×Ì
ˆ
LNLÍˆ
ˆšY]Ñ\‹žH
ˆ
ËŒ
ˆH^JJBˆ
ÈÚ×ÌH
ˆ
‹ŽLŒLM
ˆH
ˆšY]Ñ\‹žŠH
Âˆ
ÈÚ×Ìˆ
ˆ
LMÌN
ˆšY]Ñ\‹žH
ˆ
Œ
ˆžˆHH^JJBˆ
ÈÚ×ÌÈ
ˆ
ŒÍÌÌMÍŒÈ
ˆšY]Ñ\‹žˆ
ˆ
‹Œ
ˆžˆHËŒ
ˆHËŒ
ˆ^JJBˆ
ÈÚ×Í
ˆ
LMÌN
ˆšY]Ñ\‹ž
ˆ
Œ
ˆžˆHH^JJBˆ
ÈÚ×ÍH
ˆ
KLÌMÈ
ˆšY]Ñ\‹žˆ
ˆ
H^JJBˆ
ÈÚ×Íˆ
ˆ
LNLÍˆ
ˆšY]Ñ\‹ž
ˆ
HËŒ
ˆ^JJNÂˆ™]\›ˆ™Øˆ
ˆ
ÚÓX^ÈÌKŒ
NÂˆB˜
NÙ[˜Ý[ÛˆŠØÛÛÜ™™KšY]Ñ\Ž[TÚ›‹ÚU^\™Nœ‹Ú•^\™NšKÚÕ^\™N˜KÚX^›ßJ^Ü™]\›ˆ™]ÈJÚ[•\\ÎžØÛÛÜ™˜]™XÌØšY]Ñ\Ž˜™XÌØ[TÚ˜[ÚU^\™N˜\Ø[\\Œ‘\œ˜^XÚ•^\™N˜\Ø[\\Œ‘\œ˜^XÚÕ^\™N˜\Ø[\\Œ‘\œ˜^XÚX^˜™XÌØKÝ]\\ÎžÜ™ØŽ˜™XÌØK[œ]ÎžØÛÛÜ™™KšY]Ñ\Ž[TÚ›‹ÚU^\™Nœ‹Ú•^\™NšKÚÕ^\™N˜KÚX^›ßKÛØ˜[ÎŠ
OO–×Í‹‹M—KÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOžÛ]VØ™XÌÈ™ØˆH™XÌÊŒ
NØNÜ™]\›ˆKœÚU^\™I‰Š‹œ\Ú
‹‹š]ŠˆYˆ
	ÙK›[TÚHHJHÂˆ™XÌÈÚT™ØˆH]˜[X]TXÚÙYÒJ^[™]Ú
	ÙKœÚU^\™_K	ÙK˜ÛÛÜ™K
Kœ™Ë	ÙKšY]Ñ\ŸK	ÙKœÚX^Kž
NÂˆ™Øˆ
ÏHÚT™ØŽÂˆ
JKKœÚ•^\™I‰Š‹œ\Ú
‹‹š]ŠˆYˆ
	ÙK›[TÚHHŠHÂˆ™XÌÈÚ”™ØˆH]˜[X]TXÚÙYÒŠ^[™]Ú
	ÙKœÚ•^\™_K	ÙK˜ÛÛÜ™K
K	ÙKšY]Ñ\ŸK	ÙKœÚX^KžJNÂˆ™Øˆ
ÏHÚ”™ØŽÂˆ
JKKœÚÕ^\™I‰›‹œ\Ú
‹‹š]ŠˆYˆ
	ÙK›[TÚHHÊHÂˆ™XÌÈÚÔ™ØˆH]˜[X]TXÚÙYÒÊ^[™]Ú
	ÙKœÚÕ^\™_K	ÙK˜ÛÛÜ™K
K	ÙKšY]Ñ\ŸK	ÙKœÚX^KžŠNÂˆ™Øˆ
ÏHÚÔ™ØŽÂˆBˆ
JK‹œ\Ú
X
JK‹œ\Ú
X
JK‹œ\Ú
	Ýœ™ØŸHH™ØŽØ
KŸ_JK›Ý]]ß]˜\ˆXÛ\ÜÞØÛÛœÝXÝÜŠJ^Ý\Ë™š[Pž]\ÏY_X\Þ[˜È™]Ú˜[™ÙJKŠ^ÚYŠŒ	‰
Û\Ë™š[Pž]\Ë›[™Ý
]›ÝÈ\œ›ÜŠ[˜[YÚ[šÈÙ™œÙ]Üˆž]\Îˆ	ÝH
È	ÛŸHˆ	Ý\Ë™š[Pž]\Ë›[™ÝX
NÜ™]\›ˆ\Ë™š[Pž]\ËœÛXÙJ
ÛŠ_X\Þ[˜È™]ÚÚ[šÑš[JK
^Ý›ÝÈ\œ›ÜŠÚ[šÙYQš[H›ÝÝ\ÜYÚ]š[Pž]\Ø
_X\Þ[˜È™]ÚÚ[šÐžRY
K
^Ý›ÝÈ\œ›ÜŠÚ[šÙYQš[H›ÝÝ\ÜYÚ]š[Pž]\Ø
__KÍXÛ\ÜÞØÛÛœÝXÝÜŠKŠ^Ý\Ëœ›ÛÝ\›YK\Ëœ™\]Y\ÝXY\]\ËÚ]Ü™Y[X[Ï[ŸX\Þ[˜È™]Ú˜[™ÙJKŠ^Ü™]\›ˆ]ØZ]\Ë™™]Ú˜[™ÙR[\
Ý\›\Ëœ›ÛÝ\›™\]Y\ÝXY\Ž\Ëœ™\]Y\ÝXY\‹Ú]Ü™Y[X[Î\ËÚ]Ü™Y[X[ËÚYÛ˜[™KÙ™œÙ]ž]\Î›ŸJ_X\Þ[˜È™]ÚÚ[šÑš[JK
^Û][™]ÈT“
\Ëœ›ÛÝ\›ÛØ˜[\Ë›ØØ][Û‹š™YŠKÔÝš[™Ê
K[™]ÈT“
ŠKÔÝš[™Ê
NÜ™]\›ˆ]ØZ]\Ë™™]Ú˜[™ÙR[\
Ý\›œ‹™\]Y\ÝXY\Ž\Ëœ™\]Y\ÝXY\‹Ú]Ü™Y[X[Î\ËÚ]Ü™Y[X[ËÚYÛ˜[™_J_X\Þ[˜È™]ÚÚ[šÐžRY
K
^Û]]\Ëœ›ÛÝ\›œ™\XÙJË[ÙL‹Ë[ÙIÝK˜
NÜ™]\›ˆ]ØZ]\Ë™™]Ú˜[™ÙR[\
Ý\››‹™\]Y\ÝXY\Ž\Ëœ™\]Y\ÝXY\‹Ú]Ü™Y[X[Î\ËÚ]Ü™Y[X[ËÚYÛ˜[™_J_X\Þ[˜È™]Ú˜[™ÙR[\
Ý\›™K™\]Y\ÝXY\ŽÚ]Ü™Y[X[Î›‹Ù™œÙ]œ‹ž]\ÎšKÚYÛ˜[˜_J^Û]Ï[™]È™\]Y\Ý
KÚXY\œÎÛ™]ÈXY\œÊ
N›ÚYÜ™Y[X[Î›Ø[˜ÛYX˜Ø[YK[ÜšYÚ[˜ÚYÛ˜[˜_JNÜˆOO]›ÚY	‰šHOO]›ÚY	‰›ËšXY\œËœÙ]
˜[™ÙXž]\ÏIÜŸKIÜŠÚKL_X
NÛ]ÏX]ØZ]™]Ú
ÊNÚYŠ\Ë›Úß\Ë˜›ÙJ]›ÝÈ\œ›ÜŠ˜Z[YÈ™]Ú‰Ù_HŽˆ	ÜËœÝ]\ßH	ÜËœÝ]\Õ^X
NÜ™]\›ˆ™]ÈZ[\œ˜^J]ØZ]Ë˜\œ˜^PY™™\Š
J__KÍXÛ\ÜÈ^ØÛÛœÝXÝÜŠ
^Ý\Ë˜X›ÜÛÛ›Û\[™]ÈX›ÜÛÛ›Û\‹\ËœYÙ\]œYÙ\‹\Ë›[TÚL\Ë›X^Ú]›X^ÚÏÌË\Ë›[TÜ]ÏL\Ë™[›Ó[TÜ]Ï[™]ÈÌÊÝ˜[YNŒJK\Ë™[›Ò[™XÙ\Ï[™]ÈÊÝ˜[YN™K™[\R[™XÙ\Õ^\™_JK\Ëœ™Ø“Z[“X^”ØØ[SZ[“X^[™]ÈÊÝ˜[YN›™]ÈŠKLL‹J_JK\Ë›ÙÜXÚ]O[™]ÈÌÊÝ˜[YNˆL_JK\Ë™[›Ó[TÚ[™]ÈÌÊÝ˜[YNŒJK\ËœÚX^[™]ÈLÊÝ˜[YN›™]ÈßJNÛ]]™š[U\NÚYŠ™š[Pž]\Ê[ÏÏY[˜Ý[ÛŠJ^Û][™]È]UšY]ÊK˜Y™™\ŠK™Ù]Z[ÌŠL
NÚYŠ
	Œ™™™™™ŠOOMÎMMÍŒMŠ\™]\›ˆÌ”NÚYŠ
	Œ™™™™™ŠOOMMNNLÊ^Û]Y[˜Ý[ÛŠK
^Û]V×KLO[[O[™]ÈLJ
KJOOžÚYŠ‹œ\Ú
JKŠÏYK›[™Ý_]
^Û]O[™]ÈZ[\œ˜^JŠKOLÙ›ÜŠ]ÙˆŠYKœÙ]
JKJÏ]›[™ÝÚOYKœÛXÙJ
__JKÏLÙ›ÜŠÚOO[[	‰›ÏK›[™ÝÊ^Û]YKœÛXÙJËÊÌL
NØKœ\Ú
LJKÊÏLLZYŠOO[[	‰ŠKœ\Ú
™]ÈZ[\œ˜^KL
KOO[[
J]›ÝÈ\œ›ÜŠ˜Z[YÈXÛÛ\™\ÜÈ\X[Þš\
NÜ™]\›ˆ_JK
NÜ™]\›ˆ™]È]UšY]Ê˜Y™™\ŠK™Ù]Z[ÌŠL
OOOLLLÍÍOØÌ”ÔŽ›ÚYZYŠOOMÌÌÍLŠ\™]\›ˆ[˜Ý[ÛŠJ^Ýž^Û]YH[œÝ[˜Ù[Ùˆ\œ˜^PY™™\Û™]ÈZ[\œ˜^JJN™K[[XL
Ùš[\ŽŠÛ˜[YN™_JOO™KœÜ]
Ö××KÊKœÜ

OOOXY]KšœÛÛ˜	‰ŠYKL
_JNÚYŠ[Š\™]\›ŽÛ]OPØŠ–Û—JNÜ™]\›ˆOÞÛ˜[YN›‹œÛÛŽš_N›ÚYXØ]Úß_JJOØÌ”ÔÓÑÔÖ’T›ÚYÚYŠOOLLLÍÍJ\™]\›ˆÌ”ÔŽÚYŠOONMÍÎMLÎ
\™]\›ˆÌ”QJ™š[Pž]\ÊK\Ë™™]ÚÛÝ\˜ÙO[™]ÈŠ™š[Pž]\ÊNÙ[ÙHYŠ™™]ÚÛÝ\˜ÙJ]\Ë™™]ÚÛÝ\˜ÙO]™™]ÚÛÝ\˜ÙNÙ[ÙHYŠœ›ÛÝ\›
[ÏÏY[˜Ý[ÛŠJ^Û]Y[˜Ý[ÛŠJ^Û]YKœÜ]
ÖÏÈ×KËJVÌKSX]›X^
›\Ý[™^ÙŠØ
K›\Ý[™^ÙŠ
JK]œÛXÙJŠÌJKO\‹›\Ý[™^ÙŠ˜
NÜ™]\›ˆOLOOO\‹›[™ÝLOØœ‹œÛXÙJJÌJKÓÝÙ\Ø\ÙJ
_JJNÚYŠOOXX
\™]\›ˆÌ”NÚYŠOOXÜ˜
\™]\›ˆÌ”ÔŽÚYŠOOXÜ]
\™]\›ˆÌ”ÔUÚYŠOOXÜÜ]
\™]\›ˆÌ’ÔÔUÚYŠOOXÛÙØ
\™]\›ˆÌ”ÔÓÑÔÖ’TÚYŠOOX˜Y
\™]\›ˆÌ”QJœ›ÛÝ\›
K\Ë™™]ÚÛÝ\˜ÙO[™]ÈÍŠœ›ÛÝ\›œ™\]Y\ÝXY\‹Ú]Ü™Y[X[ÊNÙ[ÙH›ÝÈ\œ›ÜŠ›È\›š[Pž]\ÈÜˆ™]ÚÛÝ\˜ÙH›ÝšYY
NÚYŠ[Š]›ÝÈ\œ›ÜŠ[˜X›HÈ]\›Z[™Hš[H\X
NÝ\Ë™š[U\O[‹\Ë™š[U\OOOXÌ”Q	‰Š\Ëœ˜YY]T›ÛZ\ÙO]\Ë™Ù]˜YY]J
J_Y\ÜÜÙJ
^Ý\Ë™[›Ò[™XÙ\Ë˜[YHOOYK™[\R[™XÙ\Õ^\™I‰Š\Ë™[›Ò[™XÙ\Ë˜[YK™\ÜÜÙJ
K\Ë™[›Ò[™XÙ\Ë˜[YOYK™[\R[™XÙ\Õ^\™JK\Ë˜X›ÜÛÛ›Û\‹˜X›Ü

_\Ù]X^Ú
J^Ý\Ë›X^ÚY_YÙ]˜YY]J
^Ü™]\›ˆ\Ëœ˜YY]T›ÛZ\Ù_
\Ëœ˜YY]T›ÛZ\ÙOJ\Þ[˜Ê
OOžØ]ØZ]ÌŽÙ›ÜŠ]HÙ–ÍMLÍ‹ŒŒMLMÍ—J^Û]X]ØZ]\Ë™™]ÚÛÝ\˜ÙK™™]Ú˜[™ÙJ\Ë˜X›ÜÛÛ›Û\‹œÚYÛ˜[JK]^J
NÚYŠŠ\™]\›ˆŽÚYŠ›[™ÝJXœ™XZß]›ÝÈ\œ›ÜŠ˜Z[YÈXÛÙHQXY\˜
_JJ
K[ŠOO™JK\Ëœ˜YY]T›ÛZ\ÙK˜Ø]Ú
OOžÙK›˜[YHOOXX›Ü\œ›Ü˜	‰˜ÛÛœÛÛK™\œ›ÜŠJ_JJK\Ëœ˜YY]T›ÛZ\Ù_X\Þ[˜È™]ÚXÛÙPÚ[šÊJ^Û]ÚYŠ\Ë™š[U\OOOXÌ”Q
^Û]ÛY]N›‹Ú[šÜÔÝ\œŸOX]ØZ]\Ë™Ù]˜YY]J
NÚYŠOO[‹˜Ú[šÜË›[™Ý
]›ÝÈ\œ›ÜŠÚ[šÈ[™^Ý]Ùˆ˜[™ÙNˆ	Ù_H
X^ˆ	Û‹˜Ú[šÜË›[™ÝL_JX
NÛ]ÛÙ™œÙ]šKž]\Î˜Kš[[˜[YN›ßO[‹˜Ú[šÜÖÙWNÛÏÝX]ØZ]\Ë™™]ÚÛÝ\˜ÙK™™]ÚÚ[šÑš[J\Ë˜X›ÜÛÛ›Û\‹œÚYÛ˜[ÊNŠJÏ\‹X]ØZ]\Ë™™]ÚÛÝ\˜ÙK™™]Ú˜[™ÙJ\Ë˜X›ÜÛÛ›Û\‹œÚYÛ˜[KJJ_Y[ÙHX]ØZ]\Ë™™]ÚÛÝ\˜ÙK™™]ÚÚ[šÐžRY
\Ë˜X›ÜÛÛ›Û\‹œÚYÛ˜[JNÜ™]\›ˆ]ØZ]‹Ú]ÛÜšÙ\Š\Þ[˜ÈOOžÚYŠ]\ËœYÙ\Š]›ÝÈ\œ›ÜŠYÙYÜ]ËœYÙ\ˆ›ÝÙ]
NÚYŠ]\ËœYÙ\‹™^Ü]Ê^Û]X]ØZ]K˜Ø[
ØYXÚÙYÜ]ØÙš[Pž]\Îš[U\N\Ë™š[U\KÚPÛÙ\Î\ËœÚPÛÙ\ÏËœÛXÙJ
KÚÛÙ\Î\ËœÚÛÙ\ÏËœÛXÙJ
KÚÐÛÙ\Î\ËœÚÐÛÙ\ÏËœÛXÙJ
_JNÚYŠJÙÜ]Ø[ˆŠJ]›ÝÈ\œ›ÜŠØYYÚ[šÈÙ\È›ÝÛÛZ[ˆÑÜ]Ø
NÛ][‹›ÙÜ]ÎÜ™]\›ˆ\ËœÜ][˜ÛÙ[™ß
\ËœÜ][˜ÛÙ[™Ï\‹œÜ][˜ÛÙ[™Ë\Ë›[TÚ\‹™^˜KœÚÏÌÎœ‹™^˜KœÚÌŽŠÈH\‹™^˜KœÚK\Ëœ™Ø“Z[“X^”ØØ[SZ[“X^˜[YKœÙ]
\ËœÜ][˜ÛÙ[™Ëœ™Ø“Z[‹\ËœÜ][˜ÛÙ[™Ëœ™Ø“X^\ËœÜ][˜ÛÙ[™Ë›”ØØ[SZ[‹\ËœÜ][˜ÛÙ[™Ë›”ØØ[SX^
K\Ë›ÙÜXÚ]K˜[YO]\ËœÜ][˜ÛÙ[™Ë›ÙÜXÚ]K\ËœÚX^˜[YKœÙ]
\ËœÜ][˜ÛÙ[™ËœÚSX^\ËœÜ][˜ÛÙ[™ËœÚ“X^\ËœÜ][˜ÛÙ[™ËœÚÓX^
JK\ËœÚPÛÙ\Ï\‹™^˜KœÚPÛÙ\ÏÏÝ\ËœÚPÛÙ\Ë\ËœÚÛÙ\Ï\‹™^˜KœÚÛÙ\ÏÏÝ\ËœÚÛÙ\Ë\ËœÚÐÛÙ\Ï\‹™^˜KœÚÐÛÙ\ÏÏÝ\ËœÚÐÛÙ\ËŸ[]]\ËœÚÐÛÙ\ËX]ØZ]K˜Ø[
ØY^Ü]ØÙš[Pž]\Îš[U\N\Ë™š[U\KÚPÛÙ\Î\ËœÚPÛÙ\ÏËœÛXÙJ
KÚÛÙ\Î\ËœÚÛÙ\ÏËœÛXÙJ
KÚÐÛÙ\Î›ÖÛ–ÌKœÛXÙJ
K–ÌWKœÛXÙJ
WN›ÚYJNÚYŠJÙÜ]Ø[ˆŠJ]›ÝÈ\œ›ÜŠØYYÚ[šÈÙ\È›ÝÛÛZ[ˆÑÜ]Ø
NÛ]O\‹›ÙÜ]ÎÜ™]\›ˆ\ËœÜ][˜ÛÙ[™ß
\ËœÜ][˜ÛÙ[™Ï[\Ë›[TÚZK™^˜KœÚØI‰šK™^˜KœÚØÌÎšK™^˜KœÚÌŽŠÈHZK™^˜KœÚJK\ËœÚPÛÙ\ÏZK™^˜KœÚPÛÙ\ÏÏÝ\ËœÚPÛÙ\Ë\ËœÚÛÙ\ÏZK™^˜KœÚÛÙ\ÏÏÝ\ËœÚÛÙ\Ë\ËœÚÐÛÙ\ÏZK™^˜KœÚÐÛÙ\ÏÏÝ\ËœÚÐÛÙ\Ë_J_XÛX\Š
^Ý\Ë›[TÜ]ÏL\Ë™[›Ó[TÜ]Ë˜[YOL]\]JŠ^ÚYŠ]\ËœYÙ\Š]›ÝÈ\œ›ÜŠYÙYÜ]ËœYÙ\ˆ›ÝÙ]
NÛ]]\ËœYÙ\‹œ™[™\™\ŽÝ\Ë›[TÜ]Ï]\Ë™[›Ó[TÜ]Ë˜[YO]\Ë›[TÜ]ÎÛ]OSX]˜ÙZ[
ÌMŒÎ
KO]\Ë™[›Ò[™XÙ\Ë˜[YOOOYK™[\R[™XÙ\Õ^\™OÝ›ÚY\Ë™[›Ò[™XÙ\Ë˜[YNÚYŠI‰šO˜Kš[XYÙKšZYÚ	‰ŠK™\ÜÜÙJ
KO]›ÚY
KXJXO[™]ÈÊ‹M‹KKÊKKš[\›˜[›Ü›X]X‘ÐLÌ•RXK›™YYÕ\]OHL‹š[š]^\™JJK\Ë™[›Ò[™XÙ\Ë˜[YOXNÙ[Ù^Û]OXKš[XYÙK™]NÙKœÙ]
‹œÝX˜\œ˜^J
JKÞJ‹KM‹KJ__\™\\™Q™]ÚÜ]

^ßYÙ][TÜ]Ê
^Ü™]\›ˆ\Ë›[TÜ]ßZ\Ô™Ø‘\Š
^Ü™]\›ˆ\ËœYÙ\ÓX]›Z[Š\Ë›[TÚ\Ë›X^Ú\ËœYÙ\‹›X^Ú
OŒˆL_YÙ][TÚ

^Ü™]\›ˆ\Ë›[TÚY™]ÚÜ]
Ú[™^™KšY]ÓÜšYÚ[ŽJ^ÚYŠ]\ËœYÙ\Š]›ÝÈ\œ›ÜŠYÙYÜ]ËœYÙ\ˆ›ÝÙ]
NÛ]]\ËœYÙ\‹œ™XY[™^˜\JÚ[™^™K[TÜ]Î\Ë™[›Ó[TÜ]Ë[™XÙ\Î\Ë™[›Ò[™XÙ\ßJKš[™^Ü™]\›ˆ\ËœYÙ\‹™^Ü]ÏÝ\Ëš\Ô™Ø‘\Š
I‰Ê\Ë™[›Ó[TÚ˜[YOSX]›Z[Š\Ë›[TÚ\Ë›X^Ú\ËœYÙ\‹›X^Ú
K\ËœYÙ\‹œ™XYÜ]^\‹˜\JÚ[™^›‹šY]ÓÜšYÚ[Ž[TÚ\Ë™[›Ó[TÚJK™ÜÜ]
N\ËœYÙ\‹œ™XYÜ]^˜\JÚ[™^›ŸJK™ÜÜ]\Ëš\Ô™Ø‘\Š
I‰Ê\Ë™[›Ó[TÚ˜[YOSX]›Z[Š\Ë›[TÚ\Ë›X^Ú\ËœYÙ\‹›X^Ú
K\ËœYÙ\‹œ™XYÜ]\‹˜\JÚ[™^›‹™Ø“Z[“X^”ØØ[SZ[“X^\Ëœ™Ø“Z[“X^”ØØ[SZ[“X^ÙÜXÚ]N\Ë›ÙÜXÚ]KšY]ÓÜšYÚ[Ž[TÚ\Ë™[›Ó[TÚÚX^\ËœÚX^JK™ÜÜ]
N\ËœYÙ\‹œ™XYÜ]˜\JÚ[™^›‹™Ø“Z[“X^”ØØ[SZ[“X^\Ëœ™Ø“Z[“X^”ØØ[SZ[“X^ÙÜXÚ]N\Ë›ÙÜXÚ]_JK™ÜÜ]Y›Ü‘XXÚÜ]
J^ÚYŠ]\ËœYÙ\Ÿ]\Ë›[TÜ]Ê\™]\›ŽÛ]]\ËœYÙ\‹™^Ü]Ë]\Ë™[›Ò[™XÙ\Ë˜[YKš[XYÙK™]K]\ËœYÙ\‹œXÚÙY^\™K˜[YKš[XYÙK™]KOVÜ‹\ËœYÙ\‹™^^\™K˜[YKš[XYÙK™]WNÙ›ÜŠ]OLØO\Ë›[TÜ]ÎÊÊØJ^Û]Ï[–ØWKÏ]ÔÝŠKÊN‘]Š‹Ë\ËœÜ][˜ÛÙ[™ÊNÙJKË˜Ù[\‹ËœØØ[\ËËœ]X]\›š[Û‹Ë›ÜXÚ]KË˜ÛÛÜŠ__\Ý]XÞÝ\Ë™[\R[™XÙ\Õ^\™OJ

OOžÛ]O[™]ÈÊ™]ÈZ[Ì\œ˜^JMŒÎ
KM‹JNÜ™]\›ˆK™›Ü›X]SKK\OWËKš[\›˜[›Ü›X]X‘ÐLÌ•RXK›™YYÕ\]OHL_JJ
__KÍXÛ\ÜÈ^ØÛÛœÝXÝÜŠÜ™[™\™\Ž™_O^ßJ^Ý\Ëœ™[™\™\YK\Ë˜Ø\XÚ]OL\Ë˜ÛÝ[LY\ÜÜÙJ
^Ý\Ë\™Ù]	‰J\Ë\™Ù]™\ÜÜÙJ
K›ÚY
_\Ý]XÈ[œÝ\™PY™™\ŠK
^Û]SX]˜ÙZ[
X]›X^
KJKÖŠJ–ŠÚYŠ˜ž]S[™Ý[Š\™]\›ˆÛ][™]È\œ˜^PY™™\ŠŠNÜ™]\›ˆ[œÝ[˜Ù[Ùˆ\œ˜^PY™™\ÜŽ›™]È˜ÛÛœÝXÝÜŠŠ_Y[œÝ\™PY™™\ŠŠ^Ü™]\›ˆK™[œÝ\™PY™™\ŠŠ_Y[œÝ\™PØ\XÚ]JJ^Û]ÝÚYZYÚ›‹\œ‹X^Ü]Îš_OY^JJNÊ]\Ë\™Ù]O\Ë˜Ø\XÚ]JI‰Š\Ë™\ÜÜÙJ
K\Ë˜Ø\XÚ]OZK\Ë\™Ù][™]È\Š‹‹Ù\Y™™\ŽˆLKÝ[˜Ú[Y™™\ŽˆLKÙ[™\˜]SZ\X\ÎˆLKXYÑš[\Ž˜KZ[‘š[\Ž˜_JK\Ë\™Ù]^\™K™›Ü›X]Q\Ë\™Ù]^\™K\OY‹\Ë\™Ù]^\™Kš[\›˜[›Ü›X]X‘ÐN\Ë\™Ù]œØÚ\ÜÛÜ•\ÝHL
_\™\\™T›ÙÜ˜[SX]\šX[

^Û]YKœ™XY˜XÚÔ›ÙÜ˜[K™Ù]

NÚYŠ[Š^Û]]ŠÚ[™^˜[KÜ™Ø˜N˜™XÍK
Ú[™^™_JOOŠš[œ]Ëš[™^YKÜ™Ø˜N›™]ÈLÊÜ™Ø˜N›Ý]]Ëœ™Ø˜NJ_JJNÙKœ›ÙÜ˜[U[\]_[™]ÈÌÊMŠ
K˜ÛÛ\]U™XÍ[\]JK[™]ÈÊÙÜ˜\œ‹[œ]ÎžÚ[™^˜Ú[™^KÝ]]ÎžÜ™Ø˜N˜\™Ù]K[\]N™Kœ›ÙÜ˜[U[\]_JKØš™XÝ˜\ÜÚYÛŠ‹[šY›Ü›\ËÝ\™Ù]^Y\ŽžÝ˜[YNŒK\™Ù]˜\ÙNžÝ˜[YNŒK\™Ù]ÛÝ[žÝ˜[YNŒ_JKKœ™XY˜XÚÔ›ÙÜ˜[KœÙ]
Š_[][‹œ™\\™SX]\šX[

NÜ™]\›ˆK™[ØÜ™Y[”]XY›X]\šX[\‹Ü›ÙÜ˜[N›‹X]\šX[œŸ_\Ø]™T™[™\”Ý]JJ^Ü™]\›žÝ\™Ù]™K™Ù]™[™\•\™Ù]

K‘[˜X›Y™Kž‹™[˜X›Y]]ÐÛX\Ž™K˜]]ÐÛX\Ÿ_\™\Ù]™[™\”Ý]JK
^ÙKœÙ]™[™\•\™Ù]
\™Ù]
KKž‹™[˜X›Y]ž‘[˜X›YK˜]]ÐÛX\]˜]]ÐÛX\Ÿ\›ØÙ\ÜÊØÛÝ[X]\šX[›ŸJ^Û]]\Ëœ™[™\™\ŽÚYŠ\Š]›ÝÈ\œ›ÜŠ›È™[™\™\˜
NÚYŠ]\Ë\™Ù]
]›ÝÈ\œ›ÜŠ›È\™Ù]
NÛ]OVŠœÌÛ‹[šY›Ü›\Ë\™Ù]˜\ÙK˜[YOL‹[šY›Ü›\Ë\™Ù]ÛÝ[˜[YO]Û]OLÙ›ÜŠØOÊ^Û]ÏSX]™›ÛÜŠKÚJKÏ[ÊšKÏSX]›Z[ŠÌX]˜ÙZ[

\ÊKÖŠJNÛ‹[šY›Ü›\Ë\™Ù]^Y\‹˜[YO[Ë\Ë\™Ù]œØÚ\ÜÛÜ‹œÙ]
‹ÊK‹œÙ]™[™\•\™Ù]
\Ë\™Ù]ÊK‹ž‹™[˜X›YHLK‹˜]]ÐÛX\HLKK™[ØÜ™Y[”]XYœ™[™\ŠŠKJÏVŠ˜ß]\Ë˜ÛÝ[]X\Þ[˜È™XY
Ü™XY˜XÚÎ™_J^Û]]\Ëœ™[™\™\ŽÚYŠ]
]›ÝÈ\œ›ÜŠ›È™[™\™\˜
NÚYŠ]\Ë\™Ù]
]›ÝÈ\œ›ÜŠ›È\™Ù]
NÛ]SX]˜ÙZ[
\Ë˜ÛÝ[ÖŠJ–ŽÚYŠK˜ž]S[™ÝŠ
]›ÝÈ\œ›ÜŠ™XY˜XÚÈY™™\ˆÛÈÛX[ˆ	ÙK˜ž]S[™ÝH	ÛŠX
NÛ][™]ÈZ[\œ˜^JH[œÝ[˜Ù[Ùˆ\œ˜^PY™™\ÙN™K˜Y™™\ŠKOVŠœÌOLÏV×NÙ›ÜŠØO\Ë˜ÛÝ[Ê^Û]OSX]™›ÛÜŠKÚJKYJšKÏSX]›Z[ŠÌX]˜ÙZ[

\Ë˜ÛÝ[[ŠKÖŠJNÝœÙ]™[™\•\™Ù]
\Ë\™Ù]JNÛ]ÏVŠœÊ\‹œÝX˜\œ˜^JŠŠ
ØÊKO]Ëœ™XY™[™\•\™Ù]^[Ð\Þ[˜Ê\Ë\™Ù]‹Ë
NÛËœ\Ú
JKJÏVŠœß\™]\›ˆ›ÛZ\ÙK˜[
ÊK[Š

OO™J_\™[™\ŠÜ™XY\Ž™KÛÝ[™[™\™\Ž›ŸJ^ÚYŠ\Ëœ™[™\™\[Ÿ\Ëœ™[™\™\‹]\Ëœ™[™\™\Š]›ÝÈ\œ›ÜŠ›È™[™\™\˜
NÝ\Ë™[œÝ\™PØ\XÚ]J
NÛ]Ü›ÙÜ˜[Nœ‹X]\šX[š_O]\Ëœ™\\™T›ÙÜ˜[SX]\šX[
JNÜ‹\]J
NÛ]O]\ËœØ]™T™[™\”Ý]J\Ëœ™[™\™\ŠNÝ\Ëœ›ØÙ\ÜÊØÛÝ[X]\šX[š_JK\Ëœ™\Ù]™[™\”Ý]J\Ëœ™[™\™\‹J_X\Þ[˜È™XY˜XÚÊÜ™XY˜XÚÎ™_J^ÚYŠ]\Ëœ™[™\™\Š]›ÝÈ\œ›ÜŠ›È™[™\™\˜
NÛ]]\ËœØ]™T™[™\”Ý]J\Ëœ™[™\™\ŠK]\Ëœ™XY
Ü™XY˜XÚÎ™_JNÜ™]\›ˆ\Ëœ™\Ù]™[™\”Ý]J\Ëœ™[™\™\‹
KŸX\Þ[˜È™[™\”™XY˜XÚÊÜ™XY\Ž™KÛÝ[™[™\™\Ž›‹™XY˜XÚÎœŸJ^ÚYŠ\Ëœ™[™\™\[Ÿ\Ëœ™[™\™\‹]\Ëœ™[™\™\Š]›ÝÈ\œ›ÜŠ›È™[™\™\˜
NÝ\Ë™[œÝ\™PØ\XÚ]J
NÛ]Ü›ÙÜ˜[NšKX]\šX[˜_O]\Ëœ™\\™T›ÙÜ˜[SX]\šX[
JNÚK\]J
NÛ]Ï]\ËœØ]™T™[™\”Ý]J\Ëœ™[™\™\ŠNÝ\Ëœ›ØÙ\ÜÊØÛÝ[X]\šX[˜_JNÛ]Ï]\Ëœ™XY
Ü™XY˜XÚÎœŸJNÜ™]\›ˆ\Ëœ™\Ù]™[™\”Ý]J\Ëœ™[™\™\‹ÊKßYÙ]^\™J
^Ü™]\›ˆ\Ë\™Ù]Ë^\™_\Ý]XÞÝ\Ëœ›ÙÜ˜[U[\]O[[\Ý]XÞÝ\Ëœ™XY˜XÚÔ›ÙÜ˜[O[™]ÈÙXZÓX\\Ý]XÞÝ\Ë™[ØÜ™Y[”]XY[™]È×Ê™]ÈÊÝš\ÚX›NˆL_JJ__NÊÛ\ÜÈ^ØÛÛœÝXÝÜŠ^ßJ^ÚYŠ\Ë˜Ø\XÚ]OL\Ë˜ÛÝ[L\Ë˜\œ˜^O[[\Ëœ™XY˜XÚÏ[[\ËœÛÝ\˜ÙO[[\Ë›™YYÕ\]OHL\Ë™[›Ï[™]ÈÌÊÚÙ^N˜™Ø˜P\œ˜^X\N•‹ÛØ˜[ÎŠ
OO–ÑM—K˜[YNžÝ^\™N™K™Ù][\J
KÛÝ[ŒK\]N™OOŠK^\™O]\Ë™Ù]^\™J
KK˜ÛÝ[]\Ë˜ÛÝ[J_JK˜\œ˜^J^Ý\Ë˜\œ˜^O]˜\œ˜^NÛ]OSX]™›ÛÜŠ\Ë˜\œ˜^K›[™ÝÍ
NÝ\Ë˜Ø\XÚ]OSX]˜ÙZ[
KÖŠJ–‹\Ë˜Ø\XÚ]O™I‰Š\Ë˜\œ˜^O[™]ÈZ[\œ˜^J\Ë˜Ø\XÚ]J
K\Ë˜\œ˜^KœÙ]
˜\œ˜^JJK\Ë˜ÛÝ[SX]›Z[ŠK˜ÛÝ[ÏÌKÌ
_Y[ÙH\Ë˜Ø\XÚ]O]˜Ø\XÚ]OÏÌ\Ë˜ÛÝ[LY\ÜÜÙJ
^Ý\Ëœ™XY˜XÚÉ‰J\Ëœ™XY˜XÚË™\ÜÜÙJ
K[
K\ËœÛÝ\˜ÙI‰J\ËœÛÝ\˜ÙK™\ÜÜÙJ
K[
_Y[œÝ\™PØ\XÚ]JJ^ÚYŠ]\Ë˜\œ˜^_OŠ\Ë˜\œ˜^OË›[™ÝÏÌ
KÍ
^Ý\Ë˜Ø\XÚ]OY^JJK›X^Ü]ÎÛ][™]ÈZ[\œ˜^J\Ë˜Ø\XÚ]J
NÝ\Ë˜\œ˜^I‰œÙ]
\Ë˜\œ˜^JK\Ë˜\œ˜^O]\™]\›ˆ\Ë˜\œ˜^_YÙ]^\™J
^Û]]\Ëœ™XY˜XÚÏË™Ù]^\™J
NÜ™]\›Š\ËœÛÝ\˜Ù_\Ë˜\œ˜^JI‰Š]\Ë›X^X™U\]TÛÝ\˜ÙJ
JKÏÙK™Ù][\J
_[X^X™U\]TÛÝ\˜ÙJ
^ÚYŠ]\Ë˜\œ˜^J]›ÝÈ\œ›ÜŠ›È\œ˜^X
NÚYŠ\Ë›™YYÕ\]_]\ËœÛÝ\˜ÙJ^ÚYŠ\Ë›™YYÕ\]OHLK\ËœÛÝ\˜ÙJ^Û]ÝÚY™KZYÚ\›ŸO]\ËœÛÝ\˜ÙKš[XYÙNÝ\Ë˜Ø\XÚ]HOOYJ
›‰‰Š\ËœÛÝ\˜ÙK™\ÜÜÙJ
K\ËœÛÝ\˜ÙO[[
_ZYŠ\ËœÛÝ\˜ÙJ]\Ë˜\œ˜^K˜Y™™\ˆOO]\ËœÛÝ\˜ÙKš[XYÙK™]K˜Y™™\‰‰Š\ËœÛÝ\˜ÙKš[XYÙK™]O[™]ÈZ[\œ˜^J\Ë˜\œ˜^K˜Y™™\ŠJNÙ[Ù^Û]ÝÚY™KZYÚ\›ŸOY^J\Ë˜Ø\XÚ]JNÝ\ËœÛÝ\˜ÙO[™]È\Š\Ë˜\œ˜^KKŠK\ËœÛÝ\˜ÙK™›Ü›X]Q\ËœÛÝ\˜ÙK\OY‹\ËœÛÝ\˜ÙKš[\›˜[›Ü›X]X‘ÐN\ËœÛÝ\˜ÙK›™YYÕ\]OHL]\ËœÛÝ\˜ÙK›™YYÕ\]OHL\™]\›ˆ\ËœÛÝ\˜Ù_\™[™\ŠÜ™XY\Ž™KÛÝ[™[™\™\Ž›ŸJ^Ý\Ëœ™XY˜XÚß[™]ÈÍŠÜ™[™\™\Ž›ŸJK\Ëœ™XY˜XÚËœ™[™\ŠÜ™XY\Ž™KÛÝ[™[™\™\Ž›ŸJK\Ë˜Ø\XÚ]O]\Ëœ™XY˜XÚË˜Ø\XÚ]K\Ë˜ÛÝ[]\Ëœ™XY˜XÚË˜ÛÝ[Yœ›ÛTXÚÙYÜ]ÊÜXÚÙYÜ]Î˜\ÙN›‹ÛÝ[œ‹™[™\™\Žš_J^Û]Ù[›ÔÜ]Î˜K[›Ð˜\ÙN›Ë[›ÐÛÝ[œË™XY\Ž˜ßOYK›XZÙQ[›ÜÊ
NÜ™]\›ˆKœXÚÙYÜ]Ï]Ë˜[YO[‹Ë˜[YO\‹\Ëœ™[™\ŠÜ™XY\Ž˜ËÛÝ[œ‹™[™\™\Žš_JK\ßX\Þ[˜È™XY

^ÚYŠ]\Ëœ™XY˜XÚÊ]›ÝÈ\œ›ÜŠ›È™XY˜XÚØ
NÜ™]\›Š]\Ë˜\œ˜^_\Ë˜\œ˜^K›[™Ý\Ë˜ÛÝ[

I‰Š\Ë˜\œ˜^O[™]ÈZ[\œ˜^J\Ë˜Ø\XÚ]J
JK
]ØZ]\Ëœ™XY˜XÚËœ™XY˜XÚÊÜ™XY˜XÚÎ\Ë˜\œ˜^_JJKœÝX˜\œ˜^J\Ë˜ÛÝ[

_X\Þ[˜ÈÙ]\œ˜^J
^ÚYŠ\Ëœ™XY˜XÚÊ\™]\›ˆ]ØZ]\Ëœ™XY

NÚYŠ\Ë˜\œ˜^J\™]\›ˆ\Ë˜\œ˜^NÝ›ÝÈ\œ›ÜŠ›È\œ˜^X
_\Ý]XÞÝ\Ë™[\TÛÝ\˜ÙO[[\Ý]XÈÙ][\J
^Ü™]\›ˆK™[\TÛÝ\˜Ù_
K™[\TÛÝ\˜ÙO[™]È\Š™]ÈZ[\œ˜^J
KKKJKK™[\TÛÝ\˜ÙK™›Ü›X]QK™[\TÛÝ\˜ÙK\OY‹K™[\TÛÝ\˜ÙKš[\›˜[›Ü›X]X‘ÐNK™[\TÛÝ\˜ÙK›™YYÕ\]OHL
KK™[\TÛÝ\˜Ù_\Ý]XÞÝ\Ë™[›ÜÏ[[\Ý]XÈXZÙQ[›ÜÊ
^ÚYŠYK™[›ÜÊ^Û][™]ÈÍ‹[™]ÈÌÊÝ˜[YNŒJK[™]ÈÌÊÝ˜[YNŒJKO]ŠÚ[™^˜[KÜ™Ø˜N˜™XÍK
Ú[™^™_JOOžÚYŠYJ]›ÝÈ\œ›ÜŠ[™^\È[™Yš[™Y
NÜ™]\›ˆO^ÊKŠKÜ™Ø˜N™M


K‹ŠOO›™]ÈM
ÜXÚÙYÜ]Î™K[™^˜\ÙN›‹ÛÝ[œŸJJJK‹ŠJK›Ý]]Ëœ™Ø˜__JNÙK™[›ÜÏ^Ù[›ÔÜ]Î[›Ð˜\ÙN›‹[›ÐÛÝ[œ‹™XY\Žš__\™]\›ˆK™[›Üß_JNÝ˜\ˆ^Ý\N˜™Ø˜P\œ˜^XKMX]ŠˆÝXÝ™Ø˜P\œ˜^HÂˆØ[\\Œ‘\œ˜^H^\™NÂˆ[ÛÝ[ÂˆNÂ˜
NÙ[˜Ý[ÛˆXŠJ^ÜÝÚ]Ú
J^ØØ\ÙX[œ™]\›ˆØØ\ÙX[™Xœ™]\›ˆNØØ\ÙXÜ\™Xœ™]\›ˆŽØØ\ÙX›Þœ™]\›ˆÎØØ\ÙX[\ÛÚYœ™]\›ˆØØ\ÙXÞ[[™\˜œ™]\›ˆNØØ\ÙXØ\Ý[Xœ™]\›ˆŽØØ\ÙX[™š[š]WØÛÛ™Xœ™]\›ˆÎÙY˜][›ÝÈ\œ›ÜŠ[šÛ›ÝÛˆÑˆ\Nˆ	Ù_X
__Y[˜Ý[ÛˆŠJ^ÜÝÚ]Ú
J^ØØ\ÙX][\Xœ™]\›ˆØØ\ÙXÙ]Ü™Ø˜œ™]\›ˆNØØ\ÙXYÜ™Ø˜Xœ™]\›ˆŽÙY˜][›ÝÈ\œ›ÜŠ[šÛ›ÝÛˆ›[™[ÙNˆ	Ù_X
__JÛ\ÜÈH^[™È^ÜÝ]XÞÝ\Ë›™^Ü™\š[™ÏL_XÛÛœÝXÝÜŠ^ßJ^Û]Û˜[YN›‹™Ø˜P›[™[ÙNœX][\XÙ”Û[ÛÝšOLÛÙYÙN˜OL[™\›ÏHLKÙœÎœÏ[[O]ÜÝ\\Š
K\Ëš\ÔÜ]Y]HL\Ëœ™Ø˜P›[™[ÙO\‹\ËœÙ”Û[ÛÝZK\ËœÛÙYÙOXK\Ëš[™\[Ë\ËœÙœÏ\Ë\Ë›Ü™\š[™ÏYK›™^Ü™\š[™ÊÊË\Ë›˜[YO[ÏØY]	Ý\Ë›Ü™\š[™ßXXYÙŠJ^Ý\ËœÙœÏÏÏV×K\ËœÙœËš[˜ÛY\ÊJ_\ËœÙœËœ\Ú
J_\™[[Ý™TÙŠJ^Ý\ËœÙœÈO[[	‰Š\ËœÙœÏ]\ËœÙœË™š[\ŠOOOYJJ__JNÙ[˜Ý[Ûˆ˜ŠJ^Ü™]\›ˆKš\ÔÜ]Y]]˜\ˆ˜XÛ\ÜÞØÛÛœÝXÝÜŠÛX^ÙœÎ™KX^Y]ÎJ^Ý\Ë›X^ÙœÏSX]›X^
M‹OÏÌ
K\Ë›[TÙœÏL\ËœÙ‘]O[™]ÈZ[Ì\œ˜^J\Ë›X^ÙœÊŽ

K\ËœÙ‘›Ø]]O[™]È›Ø]Ì\œ˜^J\ËœÙ‘]K˜Y™™\ŠK\ËœÙ•^\™O]\Ë›™]ÔÙ•^\™J\ËœÙ‘]K\Ë›X^ÙœÊK\Ë™[›ÔÙ\œ˜^O[™]ÈÌÊÚÙ^N˜Ù\œ˜^X\NšX‹ÛØ˜[ÎŠ
OO–ØX—K˜[YNžÛ[TÙœÎŒÙ•^\™N\ËœÙ•^\™_K\]N™OOŠK›[TÙœÏ]\Ë›[TÙœËKœÙ•^\™O]\ËœÙ•^\™KJ_JK\Ë›X^Y]ÏSX]›X^
M‹ÏÌ
K\Ë›[QY]ÏL\Ë™Y]]O[™]ÈZ[Ì\œ˜^J\Ë›X^Y]Ê
K\Ë™Y]›Ø]]O[™]È›Ø]Ì\œ˜^J\Ë™Y]]K˜Y™™\ŠK\Ë™[›Ó[QY]Ï[™]ÈÌÊÝ˜[YNŒJK\Ë™[›ÑY]Ï]\Ë›™]ÑY]Ê\Ë™Y]]K\Ë›X^Y]Ê_[™]ÔÙ•^\™JK
^Û][™]ÈÊKKÊNÜ™]\›ˆ‹š[\›˜[›Ü›X]X‘ÐLÌ•RX‹›™YYÕ\]OHLŸ[™]ÑY]ÊK
^Ü™]\›ˆ™]ÈÌÊÚÙ^N˜Y]Ø\N˜]™XÍÛÝ[ÛØ˜[ÎŠ
OO–ÛØ—K˜[YN™_J_Y[œÝ\™PØ\XÚ]JÛX^ÙœÎ™KX^Y]ÎJ^Û]HLNÜ™]\›ˆO\ËœÙ•^\™Kš[XYÙKšZYÚ	‰Š\ËœÙ•^\™K™\ÜÜÙJ
K\Ë›X^ÙœÏSX]›X^
\Ë›X^ÙœÊŒ‹JK\ËœÙ‘]O[™]ÈZ[Ì\œ˜^J\Ë›X^ÙœÊŽ

K\ËœÙ‘›Ø]]O[™]È›Ø]Ì\œ˜^J\ËœÙ‘]K˜Y™™\ŠK\ËœÙ•^\™O]\Ë›™]ÔÙ•^\™J\ËœÙ‘]K\Ë›X^ÙœÊJKŠ\Ë™[›ÑY]Ë˜ÛÝ[ÏÌ
I‰Š\Ë›X^Y]ÏSX]›X^
\Ë›X^Y]ÊŒ‹
K\Ë™Y]]O[™]ÈZ[Ì\œ˜^J\Ë›X^Y]Ê
K\Ë™Y]›Ø]]O[™]È›Ø]Ì\œ˜^J\Ë™Y]]K˜Y™™\ŠK\Ë™[›ÑY]Ï]\Ë›™]ÑY]Ê\Ë™Y]]K\Ë›X^Y]ÊKHL
KŸ]\]QY]]JK
^Û]]\Ë™Y]]VÙWHOO]Ü™]\›ˆ\Ë™Y]]VÙWO]Ÿ]\]QY]›Ø]]JK
^ÜØ–ÌO]Û]]\Ë™Y]›Ø]]VÙWHOO\Ø–ÌNÜ™]\›ˆ‰‰Š\Ë™Y]›Ø]]VÙWO\Ø–ÌJKŸY[˜ÛÙQY]
KÜÙ‘š\œÝÙÛÝ[›‹[™\œ‹™Ø˜P›[™[ÙNšKÛÙYÙN˜KÙ”Û[ÛÝ›ßJ^Û]ÏYJÏHLNÜ™]\›ˆÏ]\Ë\]QY]]JÊÌ_
ÌMŽŒ
J_ËÏ]\Ë\]QY]]JÊÌKMŠ_ËÏ]\Ë\]QY]›Ø]]JÊÌ‹J_ËÏ]\Ë\]QY]›Ø]]JÊÌËÊ_ß]\]TÙ‘]JK
^Û]]\ËœÙ‘]VÙWHOO]Ü™]\›ˆ\ËœÙ‘]VÙWO]Ÿ]\]TÙ‘›Ø]]JK
^ÜØ–ÌO]Û]]\ËœÙ‘›Ø]]VÙWHOO\Ø–ÌNÜ™]\›ˆ‰‰Š\ËœÙ‘›Ø]]VÙWO\Ø–ÌJKŸY[˜ÛÙTÙŠKÜÙ•\N[™\›‹Ù[\Žœ‹]X]\›š[ÛŽšKØØ[N˜KÚ^™\Î›ßKÊ^Û]ÏYJŒÌ‹]
ÌMŽŒ
KOHLNÝO]\Ë\]TÙ‘›Ø]]JÊÌËžÏÌ
_KO]\Ë\]TÙ‘›Ø]]JÊÌKËžOÏÌ
_KO]\Ë\]TÙ‘›Ø]]JÊÌ‹ËžÏÌ
_KO]\Ë\]TÙ‘]JÊÌË
_KO]\Ë\]TÙ‘›Ø]]JÊÍOËžÏÌ
_KO]\Ë\]TÙ‘›Ø]]JÊÍKOËžOÏÌ
_KO]\Ë\]TÙ‘›Ø]]JÊÍ‹OËžÏÌ
_KO]\Ë\]TÙ‘›Ø]]JÊÍËOËÏÏÌ
_KO]\Ë\]TÙ‘›Ø]]JÊÎOËžÏÌ
_KO]\Ë\]TÙ‘›Ø]]JÊÎKOËžOÏÌ
_KO]\Ë\]TÙ‘›Ø]]JÊÌLOËžÏÌ
_KO]\Ë\]TÙ‘]JÊÌLK
_KO]\Ë\]TÙ‘›Ø]]JÊÌL‹ÏËžÏÌ
_KO]\Ë\]TÙ‘›Ø]]JÊÌLËÏËžOÏÌ
_KO]\Ë\]TÙ‘›Ø]]JÊÌMÏËžÏÌ
_KO]\Ë\]TÙ‘›Ø]]JÊÌMKÏËÏÏÌ
_NÛ]SX]›Z[ŠË›[™Ý
NÙ›ÜŠ]OLÙOÊÊÙJ^Û]XÊÌMŠÙJÝO]\Ë\]TÙ‘›Ø]]J
ÌÖÙWKž
_KO]\Ë\]TÙ‘›Ø]]J
ÌKÖÙWKžJ_KO]\Ë\]TÙ‘›Ø]]J
Ì‹ÖÙWKžŠ_KO]\Ë\]TÙ‘›Ø]]J
ÌËÖÙWKÊ__\™]\›ˆ_]\]JJ^Û]YKœ™YXÙJ
KÜÙœÎJOO™JÝ›[™Ý
K]\Ë™[œÝ\™PØ\XÚ]JÛX^Y]Î™K›[™ÝX^ÙœÎJKVÛ™]È‹™]È—KO[™]ÈËO[™]È›‹Ï[™]ÈËÏ[™]È‹ÏL[ŽÙK›[™ÝOO]\Ë™[›Ó[QY]Ë˜[YI‰Š\Ë™[›Ó[QY]Ë˜[YOYK›[™Ý\Ë›[QY]ÏYK›[™ÝHL
NÙ›ÜŠ]ÝÙY]›‹ÙœÎ_W[ÙˆK™[šY\Ê
J^Û]\Ë™[˜ÛÙQY]
ÜÙ‘š\œÝ˜ËÙÛÝ[K›[™Ý[™\›‹š[™\™Ø˜P›[™[ÙNŠ‹œ™Ø˜P›[™[ÙJKÛÙYÙN›‹œÛÙYÙKÙ”Û[ÛÝ›‹œÙ”Û[ÛÝJ_Û]OHLNÙ›ÜŠ]ÙˆJ\ËœÙ]
œØØ[KžœØØ[KžKœØØ[Kž‹œ˜Y]\ÊKœØØ[KœÙ]ØØ[\ŠJK\]SX]š^ÛÜ›

K›X]š^ÛÜ›˜ÛÛ™J
Kš[™\

K™XÛÛ\ÜÙJKKÊKœØØ[KœÙ]
ËžËžKËžŠK\]SX]š^ÛÜ›

K–ÌKœÙ]
˜ÛÛÜ‹œ‹˜ÛÛÜ‹™Ë˜ÛÛÜ‹˜‹›ÜXÚ]JK–ÌWKœÙ]
™\ÜXÙKž™\ÜXÙKžK™\ÜXÙKž‹JKO]\Ë™[˜ÛÙTÙŠËÜÙ•\N™XŠ\JK[™\š[™\Ù[\ŽšK]X]\›š[ÛŽ˜KØØ[N›ËÚ^™\ÎœßKŠ_KÊÏLNÝ\Ë›[TÙœÏXËI‰Š\ËœÙ•^\™K›™YYÕ\]OHL
KY_\™]\›žÝ\]Y›[›Õ\]Y›Ÿ_[[ÙYžJJ^Ü™]\›ˆ[˜Ý[ÛŠK‹Š^Ü™]\›ˆ™]ÈJÚ[•\\ÎžÙÜÜ]”Ì‹Ù\œ˜^NšX‹[QY]Î˜[™Ø˜Q\ÜXÙQY]Î˜]™XÍKÝ]\\ÎžÙÜÜ]”ÌŸKÛØ˜[ÎŠ
OO–ØX‹Ø—K[œ]ÎžÙÜÜ]™KÙ\œ˜^N[QY]Î›‹™Ø˜Q\ÜXÙQY]ÎœŸKÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOžÛ]ÜÙ\œ˜^N›‹[QY]Îœ‹™Ø˜Q\ÜXÙQY]Îš_OYKÙÜÜ]˜_O]Ü™]\›ˆ]Šˆ	Ø_HH	ÙK™ÜÜ]NÂˆYˆ
\ÑÜÜ]XÝ]™J	Ø_K™›YÜÊJHÂˆ›Üˆ
[Y][™^HÈY][™^	ÜŸNÈ
ÊÙY][™^
HÂˆ\TXÚÙY™Ø˜Q\ÜXÙQY]
ˆ	Ú_VÙY][™^K	ÛŸKœÙ•^\™K	ÛŸK›[TÙœËˆ	Ø_K˜Ù[\‹	Ø_Kœ™Ø˜Bˆ
NÂˆBˆBˆ
__JK›Ý]]Ë™ÜÜ]JK\Ë™[›ÔÙ\œ˜^K\Ë™[›Ó[QY]Ë\Ë™[›ÑY]Ê_[[ÙYžPÛÝŠJ^Ü™]\›ˆ[˜Ý[ÛŠK‹Š^Ü™]\›ˆ™]ÈJÚ[•\\ÎžØÛÝœÜ]Ì‹Ù\œ˜^NšX‹[QY]Î˜[™Ø˜Q\ÜXÙQY]Î˜]™XÍKÝ]\\ÎžØÛÝœÜ]ÌŸKÛØ˜[ÎŠ
OO–ØX‹Ø—K[œ]ÎžØÛÝœÜ]™KÙ\œ˜^N[QY]Î›‹™Ø˜Q\ÜXÙQY]ÎœŸKÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOžÛ]ÜÙ\œ˜^N›‹[QY]Îœ‹™Ø˜Q\ÜXÙQY]Îš_OYKØÛÝœÜ]˜_O]Ü™]\›ˆ]Šˆ	Ø_HH	ÙK˜ÛÝœÜ]NÂˆYˆ
\ÐÛÝ”Ü]XÝ]™J	Ø_K™›YÜÊJHÂˆ›Üˆ
[Y][™^HÈY][™^	ÜŸNÈ
ÊÙY][™^
HÂˆ\TXÚÙY™Ø˜Q\ÜXÙQY]
ˆ	Ú_VÙY][™^K	ÛŸKœÙ•^\™K	ÛŸK›[TÙœËˆ	Ø_K˜Ù[\‹	Ø_Kœ™Ø˜Bˆ
NÂˆBˆBˆ
__JK›Ý]]Ë˜ÛÝœÜ]JK\Ë™[›ÔÙ\œ˜^K\Ë™[›Ó[QY]Ë\Ë™[›ÑY]Ê__KX^Ý\N˜Ù\œ˜^XKXX]ŠˆÝXÝÙ\œ˜^HÂˆ[[TÙœÎÂˆ\Ø[\\Œ‘Ù•^\™NÂˆNÂ‚ˆ›ÚY[œXÚÔÙ\œ˜^Jˆ\Ø[\\Œ‘Ù•^\™K[Ù’[™^Ý]Z[›YÜËˆÝ]™XÌÈÙ[\‹Ý]™XÍ]X]\›š[Û‹Ý]™XÌÈØØ[KÝ]™XÍÚ^™\Ëˆ[[U˜[Y\ËÝ]™XÍ˜[Y\ÖÍBˆ
HÂˆ]™XÍ[\H^[™]Ú
Ù•^\™K]™XÌŠÙ’[™^
K
NÂˆ›YÜÈH[\ÎÂˆÙ[\ˆH™XÌÊZ[š]ÕÑ›Ø]
[\ž
KZ[š]ÕÑ›Ø]
[\žJKZ[š]ÕÑ›Ø]
[\žŠJNÂ‚ˆ[\H^[™]Ú
Ù•^\™K]™XÌŠKÙ’[™^
K
NÂˆ]X]\›š[ÛˆH™XÍ
Z[š]ÕÑ›Ø]
[\ž
KZ[š]ÕÑ›Ø]
[\žJKZ[š]ÕÑ›Ø]
[\žŠKZ[š]ÕÑ›Ø]
[\ÊJNÂ‚ˆ[\H^[™]Ú
Ù•^\™K]™XÌŠ‹Ù’[™^
K
NÂˆØØ[HH™XÌÊZ[š]ÕÑ›Ø]
[\ž
KZ[š]ÕÑ›Ø]
[\žJKZ[š]ÕÑ›Ø]
[\žŠJNÂ‚ˆ[\H^[™]Ú
Ù•^\™K]™XÌŠËÙ’[™^
K
NÂˆÚ^™\ÈH™XÍ
Z[š]ÕÑ›Ø]
[\ž
KZ[š]ÕÑ›Ø]
[\žJKZ[š]ÕÑ›Ø]
[\žŠKZ[š]ÕÑ›Ø]
[\ÊJNÂ‚ˆ›Üˆ
[HHÈH[U˜[Y\ÎÈ
ÊÚJHÂˆ[\H^[™]Ú
Ù•^\™K]™XÌŠ
ÈKÙ’[™^
K
NÂˆ˜[Y\ÖÚWHH™XÍ
Z[š]ÕÑ›Ø]
[\ž
KZ[š]ÕÑ›Ø]
[\žJKZ[š]ÕÑ›Ø]
[\žŠKZ[š]ÕÑ›Ø]
[\ÊJNÂˆBˆB‚ˆÛÛœÝZ[Ñ—Ñ“Q×ÕTHH‘NÂˆÛÛœÝZ[Ñ—Ñ“Q×ÒS•‘T•H]HNÂ‚ˆÛÛœÝZ[Ñ—ÕTWÐSHNÂˆÛÛœÝZ[Ñ—ÕTWÔS‘HH]NÂˆÛÛœÝZ[Ñ—ÕTWÔÔT‘HHNÂˆÛÛœÝZ[Ñ—ÕTWÐ“ÖHÝNÂˆÛÛœÝZ[Ñ—ÕTWÑSTÓÒQHNÂˆÛÛœÝZ[Ñ—ÕTWÐÖSS‘TˆH]NÂˆÛÛœÝZ[Ñ—ÕTWÐÐTÕSHHNÂˆÛÛœÝZ[Ñ—ÕTWÒS‘’S’UWÐÓÓ‘HHÝNÂ‚ˆ›Ø]]˜[X]TÙ\œ˜^Jˆ\Ø[\\Œ‘Ù•^\™K[[TÙœË[Ù‘š\œÝ[ÙÛÝ[™XÌÈÜËˆ›Ø]Û[ÛÝË[[U˜[Y\ËÝ]™XÍÝ]˜[Y\ÖÍBˆ
HÂˆ›Ø]\Ý[˜ÙPXØÝ[HH
Û[ÛÝÈOHŒ
HÈKŒÈŒˆŒÂˆ›Ø]X^^HLKŒÈŒÂˆ›Üˆ
[HHÈH[U˜[Y\ÎÈ
ÊÚJHÂˆÝ]˜[Y\ÖÚWHH™XÍ
Œ
NÂˆB‚ˆZ[›YÜÎÂˆ™XÌÈÙ[\‹ØØ[NÂˆ™XÍ]X]\›š[Û‹Ú^™\ÎÂˆ™XÍ˜[Y\ÖÍNÂ‚ˆ[Ù“\ÝHZ[ŠÙ‘š\œÝ
ÈÙÛÝ[[TÙœÊNÂˆ›Üˆ
[[™^HÙ‘š\œÝÈ[™^Ù“\ÝÈ
ÊÚ[™^
HÂˆ[œXÚÔÙ\œ˜^JÙ•^\™K[™^›YÜËÙ[\‹]X]\›š[Û‹ØØ[KÚ^™\Ë[U˜[Y\Ë˜[Y\ÊNÂˆZ[Ù•\HH›YÜÈ	ˆÑ—Ñ“Q×ÕTNÂˆ™XÌÈÙ”ÜÈH]X]™XÊ]X]\›š[Û‹ÜÈ
ˆØØ[JH
ÈÙ[\ŽÂ‚ˆ›Ø]\Ý[˜ÙNÂˆÝÚ]Ú
Ù•\JHÂˆØ\ÙHÑ—ÕTWÐS‚ˆ\Ý[˜ÙHHLKŒÈŒÂˆœ™XZÎÂˆØ\ÙHÑ—ÕTWÔS‘NˆÂˆ\Ý[˜ÙHHÙ”ÜËžŽÂˆœ™XZÎÂˆBˆØ\ÙHÑ—ÕTWÔÔT‘NˆÂˆ\Ý[˜ÙHH[™Ý
Ù”ÜÊHHÚ^™\ËÎÂˆœ™XZÎÂˆBˆØ\ÙHÑ—ÕTWÐ“ÖˆÂˆ™XÌÈHHXœÊÙ”ÜÊHHÚ^™\Ëž^ˆ
ÈÚ^™\ËÎÂˆ\Ý[˜ÙHH[™Ý
X^
KŒ
JH
ÈZ[ŠX^
KžX^
KžKKžŠJKŒ
HHÚ^™\ËÎÂˆœ™XZÎÂˆBˆØ\ÙHÑ—ÕTWÑSTÓÒQˆÂˆ™XÌÈÚ^™\ÈHÚ^™\Ëž^ŽÂˆ›Ø]ÌH[™Ý
Ù”ÜÈÈÚ^™\ÊNÂˆ›Ø]ÌHH[™Ý
Ù”ÜÈÈÝ
Ú^™\ËÚ^™\ÊJNÂˆ\Ý[˜ÙHHÌ
ˆ
ÌHKŒ
HÈÌNÂˆœ™XZÎÂˆBˆØ\ÙHÑ—ÕTWÐÖSS‘TŽˆÂˆ™XÌˆHXœÊ™XÌŠ[™Ý
Ù”ÜËžŠKÙ”ÜËžJJHHÚ^™\ËÞNÂˆ\Ý[˜ÙHHZ[ŠX^
žžJKŒ
H
È[™Ý
X^
Œ
JNÂˆœ™XZÎÂˆBˆØ\ÙHÑ—ÕTWÐÐTÕSNˆÂˆÙ”ÜËžHOHÛ[\
Ù”ÜËžKLH
ˆÚ^™\ËžKH
ˆÚ^™\ËžJNÂˆ\Ý[˜ÙHH[™Ý
Ù”ÜÊHHÚ^™\ËÎÂˆœ™XZÎÂˆBˆØ\ÙHÑ—ÕTWÒS‘’S’UWÐÓÓ‘NˆÂˆ›Ø][™ÛHHŒH
ˆH
ˆÚ^™\ËÎÂˆ™XÌˆÈH™XÌŠÚ[Š[™ÛJKÛÜÊ[™ÛJJNÂˆ™XÌˆHH™XÌŠ[™Ý
Ù”ÜËžJK\Ù”ÜËžŠNÂˆ›Ø]H[™Ý
HHÈ
ˆX^
Ý
KÊKŒ
JNÂˆ\Ý[˜ÙHH
ˆ


Kž
ˆËžHHKžH
ˆËž
HŒ
HÈLKŒˆKŒ
NÂˆœ™XZÎÂˆBˆB‚ˆYˆ

›YÜÈ	ˆÑ—Ñ“Q×ÒS•‘T•
HOHJHÂˆ\Ý[˜ÙHHY\Ý[˜ÙNÂˆB‚ˆYˆ
Û[ÛÝÈOHŒ
HÂˆYˆ
\Ý[˜ÙH\Ý[˜ÙPXØÝ[JHÂˆ\Ý[˜ÙPXØÝ[HH\Ý[˜ÙNÂˆ›Üˆ
[HHÈH[U˜[Y\ÎÈ
ÊÚJHÂˆÝ]˜[Y\ÖÚWHH˜[Y\ÖÚWNÂˆBˆBˆH[ÙHÂˆ›Ø]ØØ[Y\Ý[˜ÙHHY\Ý[˜ÙHÈÛ[ÛÝÎÂˆYˆ
ØØ[Y\Ý[˜ÙHˆX^^
HÂˆ›Ø]ØØ[HH^
X^^HØØ[Y\Ý[˜ÙJNÂˆ\Ý[˜ÙPXØÝ[H
HØØ[NÂˆ›Üˆ
[HHÈH[U˜[Y\ÎÈ
ÊÚJHÂˆÝ]˜[Y\ÖÚWH
HØØ[NÂˆBˆX^^HØØ[Y\Ý[˜ÙNÂˆB‚ˆ›Ø]ÙZYÚH^
ØØ[Y\Ý[˜ÙHHX^^
NÂˆ\Ý[˜ÙPXØÝ[H
ÏHÙZYÚÂˆ›Üˆ
[HHÈH[U˜[Y\ÎÈ
ÊÚJHÂˆÝ]˜[Y\ÖÚWH
ÏHÙZYÚ
ˆ˜[Y\ÖÚWNÂˆBˆBˆB‚ˆYˆ
Û[ÛÝÈOHŒ
HÂˆ™]\›ˆ\Ý[˜ÙPXØÝ[NÂˆH[ÙHÂˆËÈ™\žH\Ý[ÑœÈX^H™\Ý[[ˆXØÝ[][][Û‚ˆYˆ
\Ý[˜ÙPXØÝ[HOHŒ
HÂˆ™]\›ˆKŒÈŒÂˆBˆ›Üˆ
[HHÈH[U˜[Y\ÎÈ
ÊÚJHÂˆÝ]˜[Y\ÖÚWHÏH\Ý[˜ÙPXØÝ[NÂˆBˆ™]\›ˆ
[ÙÊ\Ý[˜ÙPXØÝ[JHHX^^
H
ˆÛ[ÛÝÎÂˆBˆB‚ˆ›Ø][Ù[]TÙ\œ˜^Jˆ\Ø[\\Œ‘Ù•^\™K[[TÙœË[Ù‘š\œÝ[ÙÛÝ[™XÌÈÜËˆ›Ø]Û[ÛÝË[[U˜[Y\ËÝ]™XÍ˜[Y\ÖÍKˆ›Ø]ÛÙYÙK›ÛÛ[™\ˆ
HÂˆ›Ø]\Ý[˜ÙHH]˜[X]TÙ\œ˜^JÙ•^\™K[TÙœËÙ‘š\œÝÙÛÝ[ÜËÛ[ÛÝË[U˜[Y\Ë˜[Y\ÊNÂˆYˆ
[™\
HÂˆ\Ý[˜ÙHHY\Ý[˜ÙNÂˆB‚ˆ™]\›ˆ
ÛÙYÙHOHŒ
HÈ

\Ý[˜ÙHŒ
HÈKŒˆŒ
BˆˆÛ[\
Y\Ý[˜ÙHÈÛÙYÙH
ÈKŒKŒ
NÂˆB˜
KØX]ŠˆÛÛœÝZ[QUÑ“Q×Ð“S‘H‘NÂˆÛÛœÝZ[QUÐ“S‘ÓUSTHHNÂˆÛÛœÝZ[QUÐ“S‘ÔÑUÔ‘ÐˆH]NÂˆÛÛœÝZ[QUÐ“S‘ÐQÔ‘ÐHHNÂˆÛÛœÝZ[QUÑ“Q×ÒS•‘T•HLNÂ‚ˆ›ÚYXÛÙQY]
ˆ]™XÍXÚÙYY]Ý][Ù‘š\œÝÝ][ÙÛÝ[ˆÝ]›ÛÛ[™\Ý]Z[™Ø˜P›[™[ÙKÝ]›Ø]ÛÙYÙKÝ]›Ø]Ù”Û[ÛÝˆ
HÂˆ™Ø˜P›[™[ÙHHXÚÙYY]ž	ˆQUÑ“Q×Ð“S‘Âˆ[™\H
XÚÙYY]ž	ˆQUÑ“Q×ÒS•‘T•
HOHNÂ‚ˆÙ‘š\œÝH[
XÚÙYY]žH	ˆ‘‘‘JNÂˆÙÛÝ[H[
XÚÙYY]žHˆMJNÂ‚ˆÛÙYÙHHZ[š]ÕÑ›Ø]
XÚÙYY]žŠNÂˆÙ”Û[ÛÝHZ[š]ÕÑ›Ø]
XÚÙYY]ÊNÂˆB‚ˆ›ÚY\T™Ø˜Q\ÜXÙQY]
ˆ\Ø[\\Œ‘Ù•^\™K[[TÙœË[Ù‘š\œÝ[ÙÛÝ[[›Ý]™XÌÈÜËˆ›Ø]Û[ÛÝË›Ø]ÛÙYÙK›ÛÛ[™\Z[™Ø˜P›[™[ÙK[›Ý]™XÍ™Ø˜Bˆ
HÂˆ™XÍ˜[Y\ÖÍNÂˆ›Ø][Ù[]HH[Ù[]TÙ\œ˜^JÙ•^\™K[TÙœËÙ‘š\œÝÙÛÝ[ÜËÛ[ÛÝË‹˜[Y\ËÛÙYÙK[™\
NÂˆËÈÛˆ[™›ÚY[Ýš[™È˜[Y\ÖÌH\È™XÙ\ÜØ\žHÈÛÜšÈ\›Ý[™HÛÛ\[\ˆYË‚ˆ™XÍÙ”™Ø˜HH˜[Y\ÖÌNÂˆ™XÍÙ‘\ÜXÙTØØ[HH˜[Y\ÖÌWNÂ‚ˆ™XÍ\™Ù]ÂˆÝÚ]Ú
™Ø˜P›[™[ÙJHÂˆØ\ÙHQUÐ“S‘ÓUSTN‚ˆ\™Ù]H™Ø˜H
ˆÙ”™Ø˜NÂˆœ™XZÎÂˆØ\ÙHQUÐ“S‘ÔÑUÔ‘ÐŽ‚ˆ\™Ù]H™XÍ
Ù”™Ø˜Kœ™Ø‹™Ø˜K˜H
ˆÙ”™Ø˜K˜JNÂˆœ™XZÎÂˆØ\ÙHQUÐ“S‘ÐQÔ‘ÐN‚ˆ\™Ù]H™Ø˜H
ÈÙ”™Ø˜NÂˆœ™XZÎÂˆY˜][‚ˆËÈXYÈÝ]]Yˆ›[™[ÙH›ÝÙ]ˆ\™Ù]H™XÍ
œ˜XÝ
ÜÊKKŒ
NÂˆBˆ™Ø˜HHZ^
™Ø˜K\™Ù][Ù[]JNÂˆÜÈ
ÏHÙ‘\ÜXÙTØØ[Kž^ˆ
ˆ[Ù[]NÂˆB‚ˆ›ÚY\TXÚÙY™Ø˜Q\ÜXÙQY]
]™XÍXÚÙYY]\Ø[\\Œ‘Ù•^\™K[[TÙœË[›Ý]™XÌÈÜË[›Ý]™XÍ™Ø˜JHÂˆ[Ù‘š\œÝÙÛÝ[Âˆ›ÛÛ[™\ÂˆZ[™Ø˜P›[™[ÙNÂˆ›Ø]ÛÙYÙKÙ”Û[ÛÝÂˆXÛÙQY]
XÚÙYY]Ù‘š\œÝÙÛÝ[[™\™Ø˜P›[™[ÙKÛÙYÙKÙ”Û[ÛÝ
NÂˆ\T™Ø˜Q\ÜXÙQY]
Ù•^\™K[TÙœËÙ‘š\œÝÙÛÝ[ÜËÙ”Û[ÛÝÛÙYÙK[™\™Ø˜P›[™[ÙK™Ø˜JNÂˆB˜
KØ[™]È›Ø]Ì\œ˜^JJKØXÛ\ÜÞØÛÛœÝXÝÜŠ
^Ý\ËœØØ[O[™]ÈÊÝ˜[YN‹LKÌJK\Ëœ›Ý]O[™]ÈÊÝ˜[YN›™]È›ŠKÌKÌKÌKÌ
_JK\Ë˜[œÛ]O[™]ÈLÊÝ˜[YN›™]ÈÊKÌKÌKÌ
_J_X\JJ^Ü™]\›ˆŠKÜØØ[N\ËœØØ[K›Ý]N\Ëœ›Ý]K˜[œÛ]N\Ë˜[œÛ]_J_X\Q\ŠJ^Ü™]\›ˆŠKÜ›Ý]N\Ëœ›Ý]_J_X\QÜÜ]
J^Ü™]\›ˆ
KÜØØ[N\ËœØØ[K›Ý]N\Ëœ›Ý]K˜[œÛ]N\Ë˜[œÛ]_J_]\]Qœ›ÛSX]š^
J^Û][™]ÈË[™]È›‹[™]ÈÎÙK™XÛÛ\ÜÙJ‹‹
NÛ]OJž
ÝžJÝžŠKÌËOHLNÜ™]\›ˆHOO]\ËœØØ[K˜[YI‰Š\ËœØØ[K˜[YOZKOHL
K‹™\]X[Ê\Ë˜[œÛ]K˜[YJ_
\Ë˜[œÛ]K˜[YK˜ÛÜJŠKOHL
K‹™\]X[Ê\Ëœ›Ý]K˜[YJ_
\Ëœ›Ý]K˜[YK˜ÛÜJŠKOHL
K_]\]JJ^Ü™]\›ˆK\]SX]š^ÛÜ›

K\Ë\]Qœ›ÛSX]š^
K›X]š^ÛÜ›
__KXÛ\ÜÞØÛÛœÝXÝÜŠ
^Ý\Ë˜˜\Ú\Ï[™]ÈŒÊÝ˜[YN›™]ÈßJK\Ë›Ù™œÙ][™]ÈLÊÝ˜[YN›™]ÈßJ_X\JJ^Ü™]\›ˆÊÌÊ\Ë˜˜\Ú\ËJK\Ë›Ù™œÙ]
_X\Q\ŠJ^Ü™]\›ˆÌÊ\Ë˜˜\Ú\ËJ_X\PÛÝ”Ü]
J^Ü™]\›ˆ™]ÈJÚ[•\\ÎžØÛÝœÜ]Ì‹˜\Ú\Î˜X]ØÙ™œÙ]˜™XÌØKÝ]\\ÎžØÛÝœÜ]ÌŸK[œ]ÎžØÛÝœÜ]™K˜\Ú\Î\Ë˜˜\Ú\ËÙ™œÙ]\Ë›Ù™œÙ]KÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOžÛ]ØÛÝœÜ]›‹˜\Ú\Îœ‹Ù™œÙ]š_OYNÜ™]\›ˆ[Ÿ\ŸZOÖØ	Ý˜ÛÝœÜ]K™›YÜÈHNØNš]Šˆ	Ý˜ÛÝœÜ]K™›YÜÈHNÂˆYˆ
\ÐÛÝ”Ü]XÝ]™J	ÛŸK™›YÜÊJHÂˆ	Ý˜ÛÝœÜ]K™›YÜÈH	ÛŸK™›YÜÎÂˆ	Ý˜ÛÝœÜ]Kš[™^H	ÛŸKš[™^Âˆ	Ý˜ÛÝœÜ]Kœ™Ø˜HH	ÛŸKœ™Ø˜NÂ‚ˆ	Ý˜ÛÝœÜ]K˜Ù[\ˆH	ÜŸH
ˆ	ÛŸK˜Ù[\ˆ
È	Ú_NÂ‚ˆX]ÈÛÝˆHX]Êˆ	ÛŸKž^^ž‹ž	ÛŸKž^ž^‹ž	ÛŸKž^ž^‹žKˆ	ÛŸKž^ž^‹ž	ÛŸKž^^ž‹žK	ÛŸKž^ž^‹ž‹ˆ	ÛŸKž^ž^‹žK	ÛŸKž^ž^‹ž‹	ÛŸKž^^ž‹ž‚ˆ
NÂˆÛÝˆH	ÜŸH
ˆÛÝˆ
ˆ˜[œÜÜÙJ	ÜŸJNÂˆ	Ý˜ÛÝœÜ]Kž^^žˆH™XÌÊÛÝ–ÌVÌKÛÝ–ÌWVÌWKÛÝ–Ì—VÌ—JNÂˆ	Ý˜ÛÝœÜ]Kž^ž^ˆH™XÌÊÛÝ–ÌVÌWKÛÝ–ÌVÌ—KÛÝ–ÌWVÌ—JNÂˆBˆ
__JK›Ý]]Ë˜ÛÝœÜ]]\]Qœ›ÛSX]š^
J^Û][™]ÈÊ
KœÙ]œ›ÛSX]š^
JK[™]ÈÊ
KœÙ]œ›ÛSX]š^ÛÛ[[ŠKÊKH]™\]X[Ê\Ë˜˜\Ú\Ë˜[YJ_[‹™\]X[Ê\Ë›Ù™œÙ]˜[YJNÜ™]\›ˆ‰‰Š\Ë˜˜\Ú\Ë˜[YK˜ÛÜJ
K\Ë›Ù™œÙ]˜[YK˜ÛÜJŠJKŸ]\]JJ^Ü™]\›ˆK\]SX]š^ÛÜ›

K\Ë\]Qœ›ÛSX]š^
K›X]š^ÛÜ›
__KXXÛ\ÜÈ^[™È^ØÛÛœÝXÝÜŠÛ[TÜ]Î™KÙ[™\˜]ÜŽÛÝ‘Ù[™\˜]ÜŽ›‹ÛÛœÝXÝœ‹\]Nš_J^ÚYŠÝ\\Š
K\Ë›[TÜ]ÏYOÏÌ\Ë™Ù[™\˜]Ü]\Ë˜ÛÝ‘Ù[™\˜]Ü[‹\Ë™œ˜[YU\]OZK\Ë™\œÚ[ÛL\Ë›X\[™Õ™\œÚ[ÛLŠ^Û]O\Š\ÊNÓØš™XÝ˜\ÜÚYÛŠ\ËJ__]\]U™\œÚ[ÛŠ
^Ý\Ë™\œÚ[ÛŠÏL_]\]SX\[™Õ™\œÚ[ÛŠ
^Ý\Ë›X\[™Õ™\œÚ[ÛŠÏLK\Ë™\œÚ[ÛŠÏL_\Ù]™YYÕ\]JJ^ÙI‰\Ë\]U™\œÚ[ÛŠ
__KLM‹˜LM‹YŠ™˜‹XXÛ\ÜÈ^ØÛÛœÝXÝÜŠ
^Ý\Ë™™]Ú]\ÙOL\ËœÜ]ÐÚ[šÕÔYÙO[™]ÈX\\ËœYÙUÔÜ]ÐÚ[šÏV×K\Ëœ™[™\™\]œ™[™\™\‹\Ë™^Ü]Ï]™^Ü]ÏÏÈLK\ËœYÙTÜ]Ï\‹\Ë›X^Ü]Ï]›X^Ü]ÏÏÌMÍÍÌŒM‹\Ë›X^YÙ\ÏSX]˜ÙZ[
\Ë›X^Ü]ËÜŠK\Ë›X^Ü]Ï]\Ë›X^YÙ\Êœ‹\Ë›X^Ú]›X^ÚÏÌË\Ë˜Ý\”ÚL\Ë˜]]Ñš]™O]˜]]Ñš]™OÏÈL\Ë›[Q™]Ú\œÏ]›[Q™]Ú\œÏÏÌË\Ë›Û•\]O]›Û•\]K\ËœÜ]ÐÚ[šÕÔYÙO[™]ÈX\\ËœYÙUÔÜ]ÐÚ[šÏP\œ˜^J\Ë›X^YÙ\ÊK\ËœYÙQœ™Y[\ÝP\œ˜^K™œ›ÛJÛ[™Ý\Ë›X^YÙ\ßK
K
OO
K\ËœYÙSO[™]ÈÙ]\Ë™œ™YXX›TYÙ\ÏV×K\Ë›™]Õ\ØYÏV×K\Ëœ™XYU\ØYÏV×K\Ë›Ù™YU\]\ÏV×K\Ë™™]Ú\œÏV×K\Ë™™]ÚYV×K\Ë™™]Úš[Üš]OV×K\ËœXÚÙY^\™O[™]ÈLÊÝ˜[YN\Ë›™]ÕZ[Ì\œ˜^U^\™J
_JK\Ë™^^\™O[™]ÈLÊÝ˜[YN\Ë™^Ü]ÏÝ\Ë›™]ÕZ[Ì\œ˜^U^\™J
N™K™[\Q^^\™_JNÛ]]\Ë™^Ü]ÏÙK™[\Q^Ú^\™\Î™K™[\TÚ^\™\ÎÝ\ËœÚ^\™\Ï[‹›X\
OO›™]ÈLÊÝ˜[YN™_JJK\Ëœ™XY[™^]ŠÚ[™^˜[[TÜ]Î˜[[™XÙ\Î˜\Ø[\\Œ‘KÚ[™^˜[K
Ú[™^™K[TÜ]Î[™XÙ\Î›ŸJOO›™]ÈJÚ[•\\ÎžÚ[™^˜[[TÜ]Î˜[[™XÙ\Î˜\Ø[\\Œ‘KÝ]\\ÎžÚ[™^˜[K[œ]ÎžÚ[™^™K[TÜ]Î[™XÙ\Î›ŸKÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOš]ŠˆYˆ
	ÙKš[™^HH	ÙK›[TÜ]ßJHÂˆ™]\›ŽÂˆB‚ˆ]™XÌˆ[™^ÛÛÜ™H]™XÌŠ
	ÙKš[™^HˆŠH	ˆMK	ÙKš[™^HˆM
NÂˆZ[[™^H^[™]Ú
	ÙKš[™XÙ\ßK[™^ÛÛÜ™
VÉÙKš[™^H	ˆ×NÂˆ	Ýš[™^HH[
[™^
NÂˆ
_JK›Ý]]ÊK\Ëœ™XYÜ]]ŠÚ[™^˜[™Ø“Z[“X^”ØØ[SZ[“X^˜™XÍÙÜXÚ]N˜›ÛÛKÙÜÜ]”ÌŸK
Ú[™^™K™Ø“Z[“X^”ØØ[SZ[“X^ÙÜXÚ]N›ŸJOO›™]ÈJÚ[•\\ÎžÚ[™^˜[XÚÙY^\™N˜\Ø[\\Œ‘\œ˜^X™Ø“Z[“X^”ØØ[SZ[“X^˜™XÍÙÜXÚ]N˜›ÛÛKÝ]\\ÎžÙÜÜ]”ÌŸK[œ]ÎžÚ[™^™KXÚÙY^\™N\ËœXÚÙY^\™K™Ø“Z[“X^”ØØ[SZ[“X^ÙÜXÚ]N›ŸKÛØ˜[ÎŠ
OO–ØMKÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOš]Šˆ[[™^H	ÙKš[™^NÂˆ]™XÌÈÜ]ÛÛÜ™HYÙYÜ]^ÛÛÜ™
[™^
NÂˆ]™XÍXÚÙY]HH^[™]Ú
	ÙKœXÚÙY^\™_KÜ]ÛÛÜ™
NÂ‚ˆ[œXÚÔÜ][˜ÛÙ[™ÊXÚÙY]K	Ý™ÜÜ]K˜Ù[\‹	Ý™ÜÜ]KœØØ[\Ë	Ý™ÜÜ]Kœ]X]\›š[Û‹	Ý™ÜÜ]Kœ™Ø˜K	ÙKœ™Ø“Z[“X^”ØØ[SZ[“X^JNÂˆYˆ

	Ý™ÜÜ]Kœ™Ø˜K˜HOHŒ
H[
\]X[
	Ý™ÜÜ]KœØØ[\Ë™XÌÊŒŒŒ
JJJHÂˆ™]\›ŽÂˆB‚ˆ	Ý™ÜÜ]Kš[™^H[™^Âˆ	Ý™ÜÜ]K™›YÜÈHÔÔUÑ“Q×ÐPÕU‘NÂˆYˆ
	ÙK›ÙÜXÚ]_JHÂˆ	Ý™ÜÜ]Kœ™Ø˜K˜H
H‹ŒÂˆBˆ
_JK›Ý]]ÊK\Ëœ™XYÜ]\]ŠÚ[™^˜[™Ø“Z[“X^”ØØ[SZ[“X^˜™XÍÙÜXÚ]N˜›ÛÛšY]ÓÜšYÚ[Ž˜™XÌØ[TÚ˜[ÚX^˜™XÌØKÙÜÜ]”ÌŸK
Ú[™^™K™Ø“Z[“X^”ØØ[SZ[“X^ÙÜXÚ]N›‹šY]ÓÜšYÚ[Žœ‹[TÚšKÚX^˜_JOOžÚYŠY_][Ÿ\ŸZ_XJ]›ÝÈ\œ›ÜŠ[™^[™šY]ÓÜšYÚ[ˆ\™H™\]Z\™Y
NÛ]Ï]\Ëœ™XYÜ]˜\JÚ[™^™K™Ø“Z[“X^”ØØ[SZ[“X^ÙÜXÚ]N›ŸJK™ÜÜ]ÏYMŠÌÊM
ÊK›Ý]]Ë˜Ù[\‹ŠJKÏXŠØÛÛÜ™šM
JKšY]Ñ\ŽœË[TÚšKÚU^\™N\ËœÚ^\™\ÖÌKÚ•^\™N\ËœÚ^\™\ÖÌWKÚÕ^\™N\ËœÚ^\™\ÖÌ—KÚX^˜_JKœ™ØŽÜ™]\›ˆÏ^ÊËM
ÊK›Ý]]Ëœ™ØŠKÏ]
ÙÜÜ]›Ë™ØŽ˜ßJKÙÜÜ]›ß_JK\Ëœ™XYÜ]^]ŠÚ[™^˜[KÙÜÜ]”ÌŸK
Ú[™^™_JOO›™]ÈJÚ[•\\ÎžÚ[™^˜[^^\™LN˜\Ø[\\Œ‘\œ˜^X^^\™LŽ˜\Ø[\\Œ‘\œ˜^XKÝ]\\ÎžÙÜÜ]”ÌŸK[œ]ÎžÚ[™^™K^^\™LN\ËœXÚÙY^\™K^^\™LŽ\Ë™^^\™_KÛØ˜[ÎŠ
OO–ØMKÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOš]Šˆ[[™^H	ÙKš[™^NÂˆ]™XÌÈÜ]ÛÛÜ™H]™XÌÊ[™^	ˆMK
[™^ˆ
H	ˆMK[™^ˆMŠNÂˆ]™XÍ^HH^[™]Ú
	ÙK™^^\™L_KÜ]ÛÛÜ™
NÂˆ›Ø][HH[œXÚÔÜ]^[J^JNÂˆYˆ
[HOHŒ
HÂˆ™]\›ŽÂˆB‚ˆ]™XÍ^ˆH^[™]Ú
	ÙK™^^\™LŸKÜ]ÛÛÜ™
NÂˆ[œXÚÔÜ]^
^K^‹	Ý™ÜÜ]K˜Ù[\‹	Ý™ÜÜ]KœØØ[\Ë	Ý™ÜÜ]Kœ]X]\›š[Û‹	Ý™ÜÜ]Kœ™Ø˜JNÂˆYˆ
[
\]X[
	Ý™ÜÜ]KœØØ[\Ë™XÌÊŒŒŒ
JJJHÂˆ™]\›ŽÂˆB‚ˆ	Ý™ÜÜ]Kš[™^H[™^Âˆ	Ý™ÜÜ]K™›YÜÈHÔÔUÑ“Q×ÐPÕU‘NÂˆ
_JK›Ý]]ÊK\Ëœ™XYÜ]^\]ŠÚ[™^˜[šY]ÓÜšYÚ[Ž˜™XÌØ[TÚ˜[KÙÜÜ]”ÌŸK
Ú[™^™KšY]ÓÜšYÚ[Ž[TÚ›ŸJOOžÚYŠY_][Š]›ÝÈ\œ›ÜŠ[™^[™šY]ÓÜšYÚ[ˆ\™H™\]Z\™Y
NÛ]]\Ëœ™XYÜ]^˜\JÚ[™^™_JK™ÜÜ]OYMŠÌÊM
ŠK›Ý]]Ë˜Ù[\‹
JKO[Ž
ØÛÛÜ™šM
JKšY]Ñ\ŽšK[TÚ›‹ÚU^\™N\ËœÚ^\™\ÖÌKÚ•^\™N\ËœÚ^\™\ÖÌWKÚÕ^\™PN\ËœÚ^\™\ÖÌ—KÚÕ^\™PŽ\ËœÚ^\™\ÖÌ×_JKœ™ØŽÜ™]\›ˆO^ÊKM
ŠK›Ý]]Ëœ™ØŠK]
ÙÜÜ]œ‹™ØŽ˜_JKÙÜÜ]œŸ_J_Y\ÜÜÙJ
^Ý\Ë˜]]Ñš]™OHLK\Ë›[Q™]Ú\œÏL\Ë›Û•\]O]›ÚY\ËœXÚÙY^\™K˜[YK™\ÜÜÙJ
K\ËœXÚÙY^\™K˜[YKœÛÝ\˜ÙK™]O[[\Ë™^^\™K˜[YHOOYK™[\Q^^\™I‰Š\Ë™^^\™K˜[YK™\ÜÜÙJ
K\Ë™^^\™K˜[YKœÛÝ\˜ÙK™]O[[
NÛ]]\Ë™^Ü]ÏÙK™[\Q^Ú^\™\Î™K™[\TÚ^\™\ÎÙ›ÜŠ]OLÙO›[™ÝÙJÊÊ^Û]]\ËœÚ^\™\ÖÙWK˜[YNÛˆOO]ÙWI‰Š‹™\ÜÜÙJ
K‹œÛÝ\˜ÙK™]O[[
__Y[œÝ\™TÚ^\™\Ê
^Û]]\Ë™^Ü]ÏÙK™[\Q^Ú^\™\Î™K™[\TÚ^\™\ÎÙ›ÜŠ]LÜÜŠÊÊZYŠ\ËœÚ^\™\ÖÜ—K˜[YOOO[–Ü—J^Û]]\ËœÚ^\™\ÖÜ—K˜[YOOOYK™[\UZ[ÌžÌŽÝ\ËœÚ^\™\ÖÜ—K˜[YO]\Ë›™]ÕZ[Ì\œ˜^U^\™J
__X[ØØ]TYÙJ
^Ü™]\›ˆ\ËœYÙQœ™Y[\ÝœÚY

_YÙ]Ü]ÐÚ[šÊK
^Û]]\ËœÜ]ÐÚ[šÕÔYÙK™Ù]
JNÚYŠŠ\™]\›ˆ–Ý_Z[œÙ\Ü]ÐÚ[šÔYÙJK‹Š^Ý\ËœÜ]ÐÚ[šÕÔYÙKš\ÊJ_\ËœÜ]ÐÚ[šÕÔYÙKœÙ]
K×JNÛ]O]\ËœÜ]ÐÚ[šÕÔYÙK™Ù]
JNÚYŠZJ]›ÝÈ\œ›ÜŠ[\ÜÜÚX›X
NÝZK›[™Ý	‰ŠK›[™Ý]
ÌJNÛ]O^ÜYÙN›‹NœŸNÜ™]\›ˆVÝOXK\ËœYÙSK˜Y
JK\ËœYÙUÔÜ]ÐÚ[šÖÛ—O^ÜÜ]Î™KÚ[šÎ[YNœ\™›Ü›X[˜ÙK››ÝÊ
_K\ËœYÙUÔÜ]ÐÚ[šÖÛ—_\™[[Ý™TÜ]ÐÚ[šÔYÙJKŠ^Û]]\ËœÜ]ÐÚ[šÕÔYÙK™Ù]
JNÚYŠ\Š]›ÝÈ\œ›ÜŠ[\ÜÜÚX›X
NÛ]O\–ÝNÚYŠZJ]›ÝÈ\œ›ÜŠYÙSH›Ý›Ý[™›ÜˆÜ]Îˆ	Ù_KÚ[šÎˆ	ÝKYÙNˆ	ÛŸX
NÙ›ÜŠ\ËœYÙSK™[]JJK–ÝO]›ÚYÜ‹›[™ÝŒ	‰œ–Ü‹›[™ÝLWOOO]›ÚYÊ\‹œÜ

NÙ›ÜŠ‹›[™ÝOOL	‰\ËœÜ]ÐÚ[šÕÔYÙK™[]JJK\ËœYÙUÔÜ]ÐÚ[šÖÛ—O]›ÚYÝ\ËœYÙUÔÜ]ÐÚ[šË›[™ÝŒ	‰\ËœYÙUÔÜ]ÐÚ[šÖÝ\ËœYÙUÔÜ]ÐÚ[šË›[™ÝLWOOO]›ÚYÊ]\ËœYÙUÔÜ]ÐÚ[šËœÜ

_\™[[Ý™TÜ]ÊJ^Û][™]ÈÙ]]\ËœÜ]ÐÚ[šÕÔYÙK™Ù]
JNÚYŠŠ^Ù›ÜŠÛ‹›[™ÝŒÊ^Û]O[‹œÜ

NÚYŠJ^Û]ÜYÙN›ŸOYNÝ\ËœYÙUÔÜ]ÐÚ[šÖÛ—O]›ÚY˜Y
ŠK\ËœYÙQœ™Y[\Ýœ\Ú
ŠK\ËœYÙSK™[]JJ__]\ËœÜ]ÐÚ[šÕÔYÙK™[]JJK\Ë™œ™YXX›TYÙ\Ï]\Ë™œ™YXX›TYÙ\Ë™š[\ŠOOˆ]š\ÊJJ_XŠ\Ë™™]ÚYOœÜ]ÏOOYJKŠ\Ë›Ù™YU\]\ËOœÜ]ÏOOYJKŠ\Ë›™]Õ\ØYËOOš\ÊKœYÙJJKŠ\Ëœ™XYU\ØYËOOš\ÊKœYÙJJKŠ\Ë™™]Ú\œËOœÜ]ÏOOYJKŠ\Ë™™]Úš[Üš]KOœÜ]ÏOOYJKK˜ÛX\Š
_]\ØYYÙJK‹Š^Û]OYJœŽÙØŠ\ËœXÚÙY^\™KKJ
K‰‰™ØŠ\Ë™^^\™KKJŠK\Ë˜Ý\”ÚSX]›X^
\Ë˜Ý\”ÚX]›Z[Š‹›[™ÝÊJK\Ë™[œÝ\™TÚ^\™\Ê‹›[™Ý
NÙ›ÜŠ]LÝ‹›[™ÝÝ
ÊÊ^Û][–ÝKO]\ËœÚ^\™\ÖÝK˜[YK™›Ü›X]OOLLÌOÌŽÙØŠ\ËœÚ^\™\ÖÝKKJ˜KŠ__[™]ÕZ[Ì\œ˜^U^\™JJ^Û][™]È\Š™]ÈZ[Ì\œ˜^J\Ë›X^YÙ\Ê™Š™˜Š™JK‹˜‹\Ë›X^YÙ\ÊNÜ™]\›ˆ™›Ü›X]YOOOLÚŽ“K\OWËš[\›˜[›Ü›X]YOOOLØ‘ÌÌ•RX˜‘ÐLÌ•RX›™YYÕ\]OHLœÛÝ\˜ÙK™]T™XYOHLK\Ëœ™[™\™\‹š[š]^\™J
KYš]™Q™]Ú\œÊ
^Û]OV×KV×KLÙ›ÜŠ]ÜÜ]Îœ‹Ú[šÎš_[Ùˆ\Ë™™]Úš[Üš]J^Û]O]\Ë™Ù]Ü]ÐÚ[šÊ‹JNÚYŠJ[]\Ë›X^YÙ\ÏÝœ\Ú
JN™Kœ\Ú
JKŠÏLNÙ[ÙHYŠ\Ë™™]ÚYœÛÛYJ
ÜÜ]Î™KÚ[šÎJOOœOOYI‰šOOO]
_\Ë™™]Ú\œËœÛÛYJ
ÜÜ]Î™KÚ[šÎJOOœOOYI‰šOOO]
J[ŠÏLNÙ[ÙHYŠ\Ë›X^YÙ\É‰\Ë™™]Ú\œË›[™Ý\Ë›[Q™]Ú\œÊ^ÛŠÏLNÛ]O^ÜÜ]Îœ‹Ú[šÎš_NÝ\Ë™™]Ú\œËœ\Ú
JK‹™™]ÚXÛÙPÚ[šÊJK[Š\Þ[˜ÈOžÈ\‹˜X›ÜÛÛ›Û\‹œÚYÛ˜[˜X›ÜY	‰\Ë™™]Ú\œËš[˜ÛY\ÊJI‰Š\Ë™™]ÚYœ\Ú
ÜÜ]Îœ‹Ú[šÎšK]NJK\Ë™™]Ú]\ÙOŒ	‰˜]ØZ]™]È›ÛZ\ÙJOOœÙ][Y[Ý]
K\Ë™™]Ú]\ÙJJJ_K\Þ[˜ÈOOžÙK›˜[YHOOXX›Ü\œ›Ü˜	‰˜ÛÛœÛÛKØ\›ŠJNÛ]LL
ÍL
“X]œ˜[™ÛJ
NØ]ØZ]™]È›ÛZ\ÙJOOœÙ][Y[Ý]
K
J_JK™š[˜[J

OOžÛ]]\Ë™™]Ú\œËš[™^ÙŠJNÝL	‰Š\Ë™™]Ú\œÖÝO]\Ë™™]Ú\œÖÝ\Ë™™]Ú\œË›[™ÝLWK\Ë™™]Ú\œË›[™ÝKJK\Ëœ›ØÙ\ÜÑ™]ÚY

K\Ë›Û•\]OËŠ
_JK[ŠOOžÝ\Ë˜]]Ñš]™I‰\Ë™š]™Q™]Ú\œÊ
_J__[]\\™›Ü›X[˜ÙK››ÝÊ
NÙ›ÜŠ]HÙˆœ™]™\œÙJ
JYK›O\‹\ËœYÙSK™[]JJK\ËœYÙSK˜Y
JNÛ]O[™]ÈÙ]
\ËœYÙSJNÙ›ÜŠ]ÙˆKœ™]™\œÙJ
JZK™[]J
K›O\‹\ËœYÙSK™[]J
K\ËœYÙSK˜Y

NÝ\Ë™œ™YXX›TYÙ\ÏP\œ˜^K™œ›ÛJJK›X\

ÜYÙN™_JOO™J_X[ØØ]Qœ™YXX›J
^Û]O]\Ë™œ™YXX›TYÙ\ËœÚY

NÚYŠOOO]›ÚY
\™]\›ŽÛ]]\ËœYÙUÔÜ]ÐÚ[šÖÙWNÚYŠ]
]›ÝÈ\œ›ÜŠÜ]ÐÚ[šÈ›Ý›Ý[™›ÜˆYÙNˆ	Ù_X
NÛ]ÜÜ]Î›‹Ú[šÎœŸO]Ü™]\›ˆ\Ëœ™[[Ý™TÜ]ÐÚ[šÔYÙJ‹‹JK\Ë›Ù™YU\]\Ëœ\Ú
ÜÜ]Î›‹YÙN™KÚ[šÎœ‹[TÜ]ÎœŸJK_\›ØÙ\ÜÑ™]ÚY

^Û]O\\™›Ü›X[˜ÙK››ÝÊ
NÙ›ÜŠÎÊ^Û]]\Ë™™]ÚYœÚY

NÚYŠ]
Xœ™XZÎÛ]ÜÜ]Î›‹Ú[šÎœ‹]Nš_O]O]\Ë˜[ØØ]TYÙJ
NÚYŠOOO]›ÚY	‰ŠO]\Ë˜[ØØ]Qœ™YXX›J
JOOO]›ÚY
\™]\›ŽÝ\Ëš[œÙ\Ü]ÐÚ[šÔYÙJ‹‹KJNÛ]Û[TÜ]Î›Ë^˜NœßOZNÚYŠ\Ë›Ù™YU\]\Ëœ\Ú
ÜÜ]Î›‹YÙN˜KÚ[šÎœ‹[TÜ]Î›ËÙ™YNœË›Ù™Y_JKŠK\Ë™^Ü]ÊJ^Û]OZK™^\œ˜^\ËYVÌKYVÌWKVÚK™^˜KœÚKK™^˜KœÚ‹K™^˜KœÚØKK™^˜KœÚØ—KÏ\‹™š[™[™^
OOˆYJNÜÏL	‰Š‹›[™Ý\ÊK\Ë›™]Õ\ØYËœ\Ú
ÜYÙN˜K[TÜ]Î›ËXÚÙY\œ˜^N^\œ˜^N›‹Ú\œ˜^\ÎœŸJ_Y[Ù^Û]OZKœXÚÙY\œ˜^KVÚK™^˜KœÚKK™^˜KœÚ‹K™^˜KœÚ×K]™š[™[™^
OOˆYJNÛL	‰Š›[™Ý[ŠK\Ë›™]Õ\ØYËœ\Ú
ÜYÙN˜K[TÜ]Î›ËXÚÙY\œ˜^N™KÚ\œ˜^\ÎJ___\›ØÙ\ÜÕ\ØYÊ
^Ù›ÜŠÎÊ^Û]O]\Ëœ™XYU\ØYËœÚY

NÚYŠYJXœ™XZÎÛ]ÜYÙN[TÜ]Î›‹XÚÙY\œ˜^Nœ‹^\œ˜^NšKÚ\œ˜^\Î˜_OYNÝ\Ë\ØYYÙJ‹KJ__Z\Ñ™]Ú[™Ê
^Ü™]\›ˆ\Ë™™]Ú\œË›[™ÝŒZ\Ô]Y]YY

^Ü™]\›ˆ\Ë™™]ÚY›[™ÝŒ\Ë›™]Õ\ØYË›[™ÝŒ\Ë›Ù™YU\]\Ë›[™ÝŒZ\Ô[™[™Ê
^Ü™]\›ˆ\Ëš\Ñ™]Ú[™Ê
_\Ëš\Ô]Y]YY

_XÛÛœÝ[YSÙ™YU\]\Ê
^Û]O]\Ë›Ù™YU\]\ÎÜ™]\›ˆ\Ë›Ù™YU\]\ÏV×K\Ëœ™XYU\ØYËœ\Ú
‹‹\Ë›™]Õ\ØYÊK\Ë›™]Õ\ØYÏV×K_\Ý]XÞÝ\Ë™[\UZ[ÌžJ

OOžÛ]ÝÚY™KZYÚ\›‹X^Ü]ÎœŸOY^JJKO[™]È\Š™]ÈZ[Ì\œ˜^JŠ
KKŠNÜ™]\›ˆK™›Ü›X]SKK\OWËKš[\›˜[›Ü›X]X‘ÐLÌ•RXK›™YYÕ\]OHL_JJ
_\Ý]XÞÝ\Ë™[\UZ[ÌžJ

OOžÛ]ÝÚY™KZYÚ\›‹X^Ü]ÎœŸOY^JJKO[™]È\Š™]ÈZ[Ì\œ˜^JŠŒŠKKŠNÜ™]\›ˆK™›Ü›X]Z‹K\OWËKš[\›˜[›Ü›X]X‘ÌÌ•RXK›™YYÕ\]OHL_JJ
_\Ý]XÞÝ\Ë™[\TXÚÙY^\™O]\Ë™[\UZ[Ìž\Ý]XÞÝ\Ë™[\Q^^\™O]\Ë™[\UZ[Ìž\Ý]XÞÝ\Ë™[\TÚ^\™\ÏVÝ\Ë™[\UZ[Ìž‹\Ë™[\UZ[Ìž\Ë™[\UZ[Ìž_\Ý]XÞÝ\Ë™[\Q^Ú^\™\ÏVÝ\Ë™[\UZ[Ìž\Ë™[\UZ[Ìž\Ë™[\UZ[Ìž\Ë™[\UZ[Ìž__NÙ[˜Ý[ÛˆŠK
^Ü™]\›ˆY[˜Ý[ÛˆØŠK‹Š^ÙK˜[YKš[XYÙK™]KœÝX˜\œ˜^J‹ŠÜ‹›[™Ý
KœÙ]
ŠKK˜[YK˜Y^Y\•\]J
KK˜[YK›™YYÕ\]OHLK˜[YKœÛÝ\˜ÙK™]T™XYOHL]˜\ˆØXÛ\ÜÞØÛÛœÝXÝÜŠ
^Ý\Ë™™]Ú[›Ï[™]ÈJÚ[•\\ÎžßKÝ]\\ÎžÙÜÜ]”ÌŸKÛØ˜[ÎŠ
OO–ØMKÝ][Y[ÎŠÛÝ]]Î™_JOOš]Šˆ	ÙK™ÜÜ]K™›YÜÈHNÂˆ™]\›ŽÂˆ
_JK›Ý]]Ë™ÜÜ]\™\\™Q™]ÚÜ]

^ßY\ÜÜÙJ
^ßYÙ][TÜ]Ê
^Ü™]\›ˆZ\Ô™Ø‘\Š
^Ü™]\›ˆL_YÙ][TÚ

^Ü™]\›ˆ\Ù]X^Ú
J^ßY™]ÚÜ]
Ú[™^™_J^Ü™]\›ˆ\Ë™™]Ú[›ßY›Ü‘XXÚÜ]

^ß_K˜XÛ\ÜÈH^[™ÈXžØÛÛœÝXÝÜŠO^ßJ^ÚYŠÝ\\ŠÝ\]N™OO\Ë\]JJ_JK\Ëš\Ò[š]X[^™YHLK\Ëœ™XÛÛÜ[™]ÈŠKKJK\Ë›ÜXÚ]OLK\Ë™Ù[™\˜]Ü‘\OHL\Ë™[˜X›UšY]ÕÓØš™XÝHLK\Ë™[˜X›UšY]ÕÕÛÜ›HLK\Ë™[˜X›UÛÜ›ÕšY]ÏHLK\ËœÚÚ[›š[™Ï[[\Ë™Y]Ï[[\Ëœ™Ø˜Q\ÜXÙQY]Ï[[\ËœÜ]™Ø˜O[[\Ë›X^ÚLË\ËœÚÝÓÙYÙQ[›Ï[™]ÈÌÊÝ˜[YNŒJKKœÜ]Ê]\ËœÜ]ÏYKœÜ]Ë\Ë›[TÜ]ÏYKœÜ]Ë™Ù][TÜ]Ê
NÙ[ÙHYŠKœYÙY
^ÙK™^Ü]É‰˜ÛÛœÛÛKØ\›ŠÈÙ]^Ü]ÈÚ]HYÙYÜ[Û‹Ù]Ü\šÔ™[™\™\‹œYÙY^Ü]Ø
NÛ]YK\›ÏØÚYŠKœYÙY[œÝ[˜Ù[ÙˆÍŠ]\ËœYÙYYKœYÙYÙ[Ù^Û]^Ü›ÛÝ\›™\]Y\ÝXY\Ž™Kœ™\]Y\ÝXY\‹Ú]Ü™Y[X[Î™KÚ]Ü™Y[X[ßNÚYŠKœYÙY[œÝ[˜Ù[ÙˆXŠ[‹œYÙ\YKœYÙYÙ[ÙHYŠKœYÙYOOHL
[‹™š[U\OYK™š[U\NÙ[ÙH›ÝÈ\œ›ÜŠ[˜[YYÙYÜ[Û˜
NÝ\ËœYÙY[™]ÈÍŠŠ_]\ËœÜ]Ï]\ËœYÙYY[ÙHK™^Ü]ÏÊ\Ë™^Ü]ÏYK™^Ü]È[œÝ[˜Ù[ÙˆØÙK™^Ü]Î›™]ÈØ‹K™^Ü]Ï]\Ë™^Ü]Ë\Ë›[TÜ]Ï]\Ë™^Ü]Ë›[TÜ]Ë\ËœÜ]Ï]\Ë™^Ü]ÊN™KœXÚÙYÜ]ÏÊ\ËœXÚÙYÜ]ÏYKœXÚÙYÜ]Ë\ËœXÚÙYÜ]ËœÜ][˜ÛÙ[™Ï^Ë‹‹›‹‹™KœÜ][˜ÛÙ[™ßK\ËœÜ]Ï]\ËœXÚÙYÜ]ÊN\ËœXÚÙYÜ]Ï[™]ÈŽÚYŠ\Ë™Y]X›OYK™Y]X›OÏÈL\Ëœ˜^XØ\ÝX›OYKœ˜^XØ\ÝX›OÏÈL\Ë›Z[”˜^XØ\ÝÜXÚ]OYK›Z[”˜^XØ\ÝÜXÚ]OÏËŒ‹\Ë›Û‘œ˜[YOYK›Û‘œ˜[YK\Ë˜ÛÛ^^Ý˜[œÙ›Ü›N›™]ÈØ‹šY]ÕÕÛÜ››™]ÈØ‹ÛÜ›ÕšY]Î›™]ÈØ‹šY]ÕÓØš™XÝ›™]ÈØ‹ÛÝ•˜[œÙ›Ü›N›™]È‹ÛÝ•šY]ÕÕÛÜ››™]È‹ÛÝ•ÛÜ›ÕšY]Î›™]È‹ÛÝ•šY]ÕÓØš™XÝ›™]È‹™XÛÛÜŽ›™]ÈÊÝ˜[YN›™]ÈŠ
KœÙ]ØØ[\ŠLKÌ
_JK[YN›™]ÈÊÝ˜[YNŒJK[U[YN›™]ÈÊÝ˜[YNŒJK[TÜ]Î›™]ÈÌÊÝ˜[YNŒJKÜ]Î›™]ÈØ‹[˜X›SÙ›™]ÈÌÊÝ˜[YNˆL_JKÙ[™XÙ\Î›™]ÈÊÝ˜[YNž‹Ù^N˜Ù[™XÙ\ØJ_K\Ë˜ÛÝ”Ü]ÏYK˜ÛÝ”Ü]ÏÏÈLK\Ë˜ÛÝ”Ü]É‰ˆ]\Ë™^Ü]Ê]›ÝÈ\œ›ÜŠÛÝ”Ü]È™\]Z\™\È^Ü]Ø
NÚYŠ\Ë›Øš™XÝ[ÙYšY\œÏYK›Øš™XÝ[ÙYšY\ÖÙK›Øš™XÝ[ÙYšY\—N›ÚY\ËÛÜ›[ÙYšY\œÏYKÛÜ›[ÙYšY\ÖÙKÛÜ›[ÙYšY\—N›ÚYK›Øš™XÝ[ÙYšY\œÉ‰Š\Ë›Øš™XÝ[ÙYšY\œÏYK›Øš™XÝ[ÙYšY\œÊKKÛÜ›[ÙYšY\œÉ‰Š\ËÛÜ›[ÙYšY\œÏYKÛÜ›[ÙYšY\œÊK\Ë™[˜X›SÙYK™[˜X›SÙ\Ë›ÙØØ[OYK›ÙØØ[OÏÌK\Ë˜™Z[™›Ý™X]OYK˜™Z[™›Ý™X]K\Ë˜ÛÛ™Q›ÝŒYK˜ÛÛ™Q›ÝŒ\Ë˜ÛÛ™Q›ÝYK˜ÛÛ™Q›Ý‹\Ë˜ÛÛ™Q›Ý™X]OYK˜ÛÛ™Q›Ý™X]K\Ë\]QÙ[™\˜]ÜŠ
KK\›K™š[Pž]\ßKœÝ™X[_K˜ÛÛœÝXÝÜ]ßKœXÚÙYÜ]É‰ˆYKœXÚÙYÜ]Ëš\Ò[š]X[^™Y\Ë™^Ü]É‰ˆ]\Ë™^Ü]Ëš\Ò[š]X[^™Y
]\Ëš[š]X[^™Y]\Ë˜\Þ[˜Ò[š]X[^™JJK[Š\Þ[˜Ê
OOžÚYŠ\Ë\]QÙ[™\˜]ÜŠ
K\Ëš\Ò[š]X[^™YHL\Ë™\Ü]Ú]™[
Ý\N˜[š]X[^™YJKK›Û“ØY
^Û]YK›Û“ØY
\ÊNÝ[œÝ[˜Ù[Ùˆ›ÛZ\ÙI‰˜]ØZ]\™]\›ˆ\ßJNÙ[ÙHYŠ\Ëš\Ò[š]X[^™YHL\Ëš[š]X[^™YT›ÛZ\ÙKœ™\ÛÛ™J\ÊKK›Û“ØY
^Û]YK›Û“ØY
\ÊNÝ[œÝ[˜Ù[Ùˆ›ÛZ\ÙI‰Š\Ëš[š]X[^™Y][Š

OO\ÊJ__X\Þ[˜È\Þ[˜Ò[š]X[^™JJ^Û]Ý\›š[Pž]\Î›‹š[U\Nœ‹š[S˜[YNšKÝ™X[N˜KÝ™X[S[™Ý›Ë™\]Y\ÝXY\ŽœËÚ]Ü™Y[X[Î˜ËX^Ü]Î›ÛÛœÝXÝÜ]ÎKÛ”›ÙÜ™\ÜÎ™Ü][˜ÛÙ[™Î™‹Ùœ›Û“Ù›KÙX›Ý™NšOYNÚYŠ\ËœXÚÙYÜ]Ê^ÚYŠŸ_J^Û]O^Ý\›š[Pž]\Î›‹š[U\Nœ‹š[S˜[YNšKÝ™X[N˜KÝ™X[S[™Ý›Ë™\]Y\ÝXY\ŽœËÚ]Ü™Y[X[Î˜ËX^Ü]Î›ÛÛœÝXÝKÛ”›ÙÜ™\ÜÎ™Ü][˜ÛÙ[™Î™‹Ùœ›Û“Ù›KÙX›Ý™NšNÝ\ËœXÚÙYÜ]Ëœ™Z[š]X[^™JJ_X]ØZ]\ËœXÚÙYÜ]Ëš[š]X[^™Y\ËœÜ]Ï]\ËœXÚÙYÜ]ßY[ÙHYŠ\Ë™^Ü]É‰ŠŸ_JJ^Û]O]NÝ\Ë™^Ü]Ëœ™Z[š]X[^™JÝ\›š[Pž]\Î›‹š[U\Nœ‹š[S˜[YNšKÝ™X[N˜KÝ™X[S[™Ý›Ë™\]Y\ÝXY\ŽœËÚ]Ü™Y[X[Î˜ËX^Ü]Î›ÛÛœÝXÝ™KÛ”›ÙÜ™\ÜÎ™Ùœ›Û“Ù›KÙX›Ý™NšJK]ØZ]\Ë™^Ü]Ëš[š]X[^™Y\ËœÜ]Ï]\Ë™^Ü]ß]\ËœÜ]É‰Š\Ë›[TÜ]Ï]\ËœÜ]Ë™Ù][TÜ]Ê
K\Ë\]QÙ[™\˜]ÜŠ
J_\Ý]XÞÝ\Ë™[›Õ[YO[™]ÈÊÝ˜[YNŒJ_\\ÚÜ]
K‹‹J^Ý\ËœXÚÙYÜ]ÏÝ\ËœXÚÙYÜ]Ëœ\ÚÜ]
K‹‹JN\Ë™^Ü]É‰\Ë™^Ü]Ëœ\ÚÜ]
K‹‹J_Y›Ü‘XXÚÜ]
J^Ý\ËœÜ]ÏË™›Ü‘XXÚÜ]
J_Y\ÜÜÙJ
^ÜÝ\\‹™\ÜÜÙOËŠ
K\ËœÜ]É‰\ËœÜ]ÈOO]\ËœXÚÙYÜ]É‰\ËœÜ]ÈOO]\Ë™^Ü]É‰Š\ËœÜ]Ë™\ÜÜÙJ
K\ËœÜ]Ï]›ÚY
K\ËœXÚÙYÜ]É‰J\ËœXÚÙYÜ]Ë™\ÜÜÙJ
K›ÚY
K\Ë™^Ü]É‰J\Ë™^Ü]Ë™\ÜÜÙJ
K›ÚY
_YÙ]›Ý[™[™Ð›Þ
OHL
^ÚYŠ]\Ëš[š]X[^™Y
]›ÝÈ\œ›ÜŠØ[››ÝÙ]›Ý[™[™È›Þ™Y›Ü™HÜ]Y\Ú\È[š]X[^™Y
NÛ][™]ÈÊKÌKÌKÌ
K[™]ÈÊLKÌLKÌLKÌ
K[™]ÈËOVËLKWNÜ™]\›ˆ\ËœÜ]ÏË™›Ü‘XXÚÜ]
[˜Ý[ÛŠKËËËJ^ÚYŠJ]›Z[ŠÊK‹›X^
ÊNÙ[ÙH›ÜŠ]HÙˆJY›ÜŠ]HÙˆJY›ÜŠ]ÙˆJ\‹œÙ]
JœËžJœËžK
œËžŠK‹˜\T]X]\›š[ÛŠÊK‹˜Y
ÊK›Z[ŠŠK‹›X^
Š_JK™]ÈØJŠ_\Ù]Øš™XÝ[ÙYšY\ŠJ^Ý\Ë›Øš™XÝ[ÙYšY\œÏYOÖÙWN›ÚY\Ù]ÛÜ›[ÙYšY\ŠJ^Ý\ËÛÜ›[ÙYšY\œÏYOÖÙWN›ÚYXÛÛœÝXÝÙ[™\˜]ÜŠJ^ÚYŠ\Ë˜ÛÝ”Ü]Ê\™]\›ˆ\Ë˜ÛÛœÝXÝÛÝ‘Ù[™\˜]ÜŠJNÛ]Ý˜[œÙ›Ü›NšY]ÕÓØš™XÝ›‹™XÛÛÜŽœŸOYKO]ŠÚ[™^˜[KÙÜÜ]”ÌŸK
Ú[™^š_JOOžÚYŠZJ]›ÝÈ\œ›ÜŠ[™^\È[™Yš[™Y
NÚO^XŠK›Ù[™XÙ\ËKK›[TÜ]ËK™[˜X›SÙ\ËœÚÝÓÙYÙQ[›ÊKKœÜ]ËœÙ]X^Ú
\Ë›X^Ú
KKœÜ]Ëœ™\\™Q™]ÚÜ]

NÛ]OYKœÜ]Ë™™]ÚÜ]
Ú[™^šKšY]ÓÜšYÚ[Ž›‹˜[œÛ]_JNÚYŠ\ËœÜ]™Ø˜I‰ŠOX˜ŠK\ËœÜ]™Ø˜K™[›ËKK™[˜X›SÙ
JK\ËœÚÚ[›š[™É‰ŠO]\ËœÚÚ[›š[™Ë›[ÙYžJJJK\Ë›Øš™XÝ[ÙYšY\œÊY›ÜŠ]HÙˆ\Ë›Øš™XÝ[ÙYšY\œÊXOYK˜\JÙÜÜ]˜_JK™ÜÜ]ØO]˜\QÜÜ]
JNÛ]ÏPÌÊ‹M
JK›Ý]]Ëœ™Ø˜JNÚYŠO]
ÙÜÜ]˜K™Ø˜N›ßJK\Ëœ™Ø˜Q\ÜXÙQY]É‰ŠO]\Ëœ™Ø˜Q\ÜXÙQY]Ë›[ÙYžJJJK\ËÛÜ›[ÙYšY\œÊY›ÜŠ]HÙˆ\ËÛÜ›[ÙYšY\œÊXOYK˜\JÙÜÜ]˜_JK™ÜÜ]Ü™]\›žÙÜÜ]˜__JNÝ\Ë™Ù[™\˜]ÜZK\Ë˜ÛÝ‘Ù[™\˜]Ü]›ÚYXÛÛœÝXÝÛÝ‘Ù[™\˜]ÜŠJ^Û]ØÛÝ•˜[œÙ›Ü›NÛÝ•šY]ÕÓØš™XÝ›‹™XÛÛÜŽœŸOYKO]ŠÚ[™^˜[KØÛÝœÜ]ÌŸK
Ú[™^š_JOOžÚYŠZJ]›ÝÈ\œ›ÜŠ[™^\È[™Yš[™Y
NÚO^XŠK›Ù[™XÙ\ËKK›[TÜ]ËK™[˜X›SÙ\ËœÚÝÓÙYÙQ[›ÊKKœÜ]Ëœ™\\™Q™]ÚÜ]

NÛ]OYKœÜ]Ë™™]ÚÜ]
Ú[™^šKšY]ÓÜšYÚ[Ž›‹›Ù™œÙ]JNÚYŠ\ËœÜ]™Ø˜I‰ŠOX˜ŠK\ËœÜ]™Ø˜K™[›ËKK™[˜X›SÙ
JK\Ë›Øš™XÝ[ÙYšY\œÊY›ÜŠ]HÙˆ\Ë›Øš™XÝ[ÙYšY\œÊXOYK˜\JÙÜÜ]˜_JK™ÜÜ]Û]ÏQLŠJNÚYŠ\ËœÚÚ[›š[™É‰ŠÏ]\ËœÚÚ[›š[™Ë›[ÙYžPÛÝŠÊJK\Ë˜ÛÝ“Øš™XÝ[ÙYšY\œÊY›ÜŠ]HÙˆ\Ë˜ÛÝ“Øš™XÝ[ÙYšY\œÊ[ÏYK˜\JØÛÝœÜ]›ßJK˜ÛÝœÜ]ÛÏ]˜\PÛÝ”Ü]
ÊNÛ]ÏPÌÊ‹
ÊK›Ý]]Ëœ™Ø˜JNÚYŠÏ^M
ØÛÝœÜ]›Ë™Ø˜NœßJK\Ëœ™Ø˜Q\ÜXÙQY]É‰ŠÏ]\Ëœ™Ø˜Q\ÜXÙQY]Ë›[ÙYžPÛÝŠÊJK\Ë˜ÛÝ•ÛÜ›[ÙYšY\œÊY›ÜŠ]HÙˆ\Ë˜ÛÝ•ÛÜ›[ÙYšY\œÊ[ÏYK˜\JØÛÝœÜ]›ßJK˜ÛÝœÜ]Ü™]\›žØÛÝœÜ]›ß_JNÝ\Ë™Ù[™\˜]Ü]›ÚY\Ë˜ÛÝ‘Ù[™\˜]ÜZ_]\]QÙ[™\˜]ÜŠ
^Ý\Ë™Ù[™\˜]Ü‘\OHL]\]JÜ™[™\™\Ž[YN›‹[U[YNœ‹šY]ÕÕÛÜ›šKØ[Y\˜N˜K™[™\”Ú^™N›ËÛØ˜[Y]ÎœËÙ[™XÙ\Î˜ßJ^Ý\Ë˜ÛÛ^[YK˜[YO[‹\Ë˜ÛÛ^™[U[YK˜[YO\‹K™[›Õ[YK˜[YO[‹\ËœÚÝÓÙYÙQ[›Ë˜[YO]\ËœÚÝÓÙYÙOÏËLNÛ]]\ËœÜ]ÏÏÝ\ËœXÚÙYÜ]ÏÏÝ\Ë™^Ü]ÎÛ	‰Š\Ë˜ÛÛ^œÜ]Ï[
K\Ë›[TÜ]Ï]\Ë˜ÛÛ^œÜ]Ë™Ù][TÜ]Ê
NÛ]OHLK]\ËœXÚÙYÜ]ÏË›ÙÜ]ÏÏÝ\Ë™^Ü]ÏË›ÙÜ]ÎÚYŠ\Ë˜ÛÛ^™[˜X›SÙ˜[YOYO[[	‰˜ÈO[[\Ë™[˜X›SÙOOHLI‰Š\Ë˜ÛÛ^™[˜X›SÙ˜[YOHLJK\Ë˜ÛÛ^›Ù[™XÙ\Ë˜[YOXÏË^\™OÏÞ‹\Ë˜ÛÛ^™[˜X›SÙ˜[YI‰™	‰Š\Ë˜ÛÛ^œÜ]ÏY\Ë›[TÜ]ÏXÏË›[TÜ]ÏÏÌ
K\Ë˜ÛÛ^›[TÜ]Ë˜[YO]\Ë›[TÜ]Ë\Ë˜ÛÛ^œÜ]ÈOO]\Ë›\ÝÜ]É‰Š\Ë›\ÝÜ]Ï]\Ë˜ÛÛ^œÜ]Ë\Ë™Ù[™\˜]Ü‘\OHL
K\Ë˜ÛÝ”Ü]Ê^Ý\Ë˜ÛÛ^˜ÛÝ•˜[œÙ›Ü›K\]J\ÊI‰ŠOHL
K\Ë˜ÛÛ^˜ÛÝ•šY]ÕÕÛÜ›\]Qœ›ÛSX]š^
JI‰\Ë™[˜X›UšY]ÕÕÛÜ›	‰ŠOHL
NÛ]OZK˜ÛÛ™J
Kš[™\

NÝ\Ë˜ÛÛ^˜ÛÝ•ÛÜ›ÕšY]Ë\]Qœ›ÛSX]š^
JI‰\Ë™[˜X›UÛÜ›ÕšY]É‰ŠOHL
NÛ]]\Ë›X]š^ÛÜ›˜ÛÛ™J
Kš[™\

K›][\JJNÝ\Ë˜ÛÛ^˜ÛÝ•šY]ÕÓØš™XÝ\]Qœ›ÛSX]š^

I‰Š\Ë™[˜X›UšY]ÕÓØš™XÝ\Ë˜ÛÛ^œÜ]Ëš\Ô™Ø‘\Š
JI‰ŠOHL
_Y[Ù^Ý\Ë˜ÛÛ^˜[œÙ›Ü›K\]J\ÊI‰ŠOHL
K\Ë˜ÛÛ^šY]ÕÕÛÜ›\]Qœ›ÛSX]š^
JI‰\Ë™[˜X›UšY]ÕÕÛÜ›	‰ŠOHL
NÛ]OZK˜ÛÛ™J
Kš[™\

NÝ\Ë˜ÛÛ^ÛÜ›ÕšY]Ë\]Qœ›ÛSX]š^
JI‰\Ë™[˜X›UÛÜ›ÕšY]É‰ŠOHL
NÛ][™]ÈÜŠ
K˜ÛÛ\ÜÙJ\Ë˜ÛÛ^˜[œÙ›Ü›K˜[œÛ]K˜[YK\Ë˜ÛÛ^˜[œÙ›Ü›Kœ›Ý]K˜[YK™]ÈÊ
KœÙ]ØØ[\Š\Ë˜ÛÛ^˜[œÙ›Ü›KœØØ[K˜[YJJKš[™\

K›][\JJNÝ\Ë˜ÛÛ^šY]ÕÓØš™XÝ\]Qœ›ÛSX]š^

I‰Š\Ë™[˜X›UšY]ÕÓØš™XÝ\Ë˜ÛÛ^œÜ]Ëš\Ô™Ø‘\Š
JI‰ŠOHL
_[][™]ÈŠ\Ëœ™XÛÛÜ‹œ‹\Ëœ™XÛÛÜ‹™Ë\Ëœ™XÛÛÜ‹˜‹\Ë›ÜXÚ]JNÙ‹™\]X[Ê\Ë˜ÛÛ^œ™XÛÛÜ‹˜[YJ_
\Ë˜ÛÛ^œ™XÛÛÜ‹˜[YK˜ÛÜJŠKOHL
NÛ]]\Ë™Y]X›OÊ\Ë™Y]ÏÏÖ×JK˜ÛÛ˜Ø]
ÊN–×NÝ\Ë™Y]X›I‰ˆ]\Ë™Y]É‰\Ë˜]™\œÙUš\ÚX›JOOžÛ˜ŠJI‰œœ\Ú
J_JKœÛÜ

K
OO™K›Ü™\š[™Ë]›Ü™\š[™ÊNÛ]O\›X\
OOžÚYŠKœÙœÈO[[
\™]\›žÙY]™KÙœÎ™KœÙœßNÛ]V×NÜ™]\›ˆK˜]™\œÙUš\ÚX›JOOžÙKš\ÔÜ]Y]Ù‰‰œ\Ú
J_JKÙY]™KÙœÎ_JNÚYŠK›[™ÝŒ	‰ˆ]\Ëœ™Ø˜Q\ÜXÙQY]Ê^Û]O[K›[™Ý[Kœ™YXÙJ
K
OO™JÝœÙœË›[™Ý
NÝ\Ëœ™Ø˜Q\ÜXÙQY]Ï[™]È˜ŠÛX^Y]Î™KX^ÙœÎJK\Ë™Ù[™\˜]Ü‘\OHLZYŠ\Ëœ™Ø˜Q\ÜXÙQY]Ê^Û]O]\Ëœ™Ø˜Q\ÜXÙQY]Ë\]JJNÝ_YK\]YK™[›Õ\]Y	‰Š\Ë™Ù[™\˜]Ü‘\OHL
_]\Ë™Ù[™\˜]Ü‘\I‰Š\Ë˜ÛÛœÝXÝÙ[™\˜]ÜŠ\Ë˜ÛÛ^
K\Ë™Ù[™\˜]Ü‘\OHLKOHL
KI‰\Ë\]U™\œÚ[ÛŠ
K\Ë›Û‘œ˜[YOËŠÛY\Ú\Ë[YN›‹[U[YNœŸJ_\˜^XØ\Ý
Š^ÚYŠZŸ]\Ëœ˜^XØ\ÝX›_]\ËœXÚÙYÜ]É‰ˆ]\Ë™^Ü]É‰ˆ]\ËœYÙY
\™]\›ŽÛ]]\ËœYÙYO[[O\Ý\ËœYÙYËœYÙ\Ë™^Ü]ÏÏÈLN\Ë™^Ü]ÈO[[Û™X\Ž˜K˜\Ž›Ë˜^NœßO]Ï]\Ë›X]š^ÛÜ›˜ÛÛ™J
Kš[™\

K[™]ÈÊ
KœÙ]œ›ÛSX]š^
ÊKO\Ë›ÜšYÚ[‹˜ÛÛ™J
K˜\SX]š^
ÊK\Ë™\™XÝ[Û‹˜ÛÛ™J
K˜\SX]š^Ê
KI™Ù]Ü˜^XØ\ÝØY™™\Š
KY‹›[™ÝÍOL]\Ëœ˜^XØ\Ý[™XÙ\ÏË›[TÜ]ÏÏÊÝ\ËœYÙYË›[TÜ]Î\Ë˜ÛÛ^›[TÜ]Ë˜[YJOÏÌÏ]\Ëœ˜^XØ\Ý[™XÙ\ÏËš[™XÙ\ÏÏÊÝ\ËœYÙYË™[›Ò[™XÙ\Ë˜[YKš[XYÙK™]N\Ë˜ÛÛ^™[˜X›SÙ˜[YOÝ\Ë˜ÛÛ^›Ù[™XÙ\Ë˜[YKš[XYÙK™]N›[
OÏÛ[ÚYŠJ^Û]OI™Ù]Ü˜^XØ\ÝØY™™\ŒŠ
K\Ý\ËœYÙYËœYÙ\ËœXÚÙY^\™K˜[YKš[XYÙK™]N™ÏÝ\Ë™^Ü]ÏË›ÙÜ]ÏË™^\œ˜^\ÖÌN\Ë™^Ü]ÏË™^\œ˜^\ÖÌK\Ý\ËœYÙYËœYÙ\Ë™^^\™K˜[YKš[XYÙK™]N™ÏÝ\Ë™^Ü]ÏË›ÙÜ]ÏË™^\œ˜^\ÖÌWN\Ë™^Ü]ÏË™^\œ˜^\ÖÌWNÚYŠ][Š\™]\›ŽÙ›ÜŠ]LÜÜŠÏ\
^Û]OSX]›Z[Š\ŠNÚYŠYÊY‹œÙ]
œÝX˜\œ˜^JŠ
ŠÚJJ
JKKœÙ]
‹œÝX˜\œ˜^JŠ
ŠÚJJ
JNÙ[ÙH›ÜŠ]OLØONÊÊØJ^Û]OYÖÜŠØWKÏXJÏZJÙ–Û×O]Ü×K–ÛÊÌWO]ÜÊÌWK–ÛÊÌ—O]ÜÊÌ—K–ÛÊÌ×O]ÜÊÌ×KVÛ×O[–Ü×KVÛÊÌWO[–ÜÊÌWKVÛÊÌ—O[–ÜÊÌ—KVÛÊÌ×O[–ÜÊÌ×_[]ÏYJKžKžKKž‹žžKž‹\Ë›Z[”˜^XØ\ÝÜXÚ]KKËJNÛO]\Ë˜\[™˜^XØ\ÝY™™\ŠKÊ__Y[Ù^Û]O\Ý\ËœYÙYËœYÙ\ËœXÚÙY^\™K˜[YKš[XYÙK™]N™ÏÝ\ËœXÚÙYÜ]ÏË›ÙÜ]ÏËœXÚÙY\œ˜^N\ËœXÚÙYÜ]ÏËœXÚÙY\œ˜^NÚYŠYJ\™]\›ŽÛ]JÝ\ËœYÙYËœÜ][˜ÛÙ[™Î\ËœXÚÙYÜ]ÏËœÜ][˜ÛÙ[™ÊOÏÛÙ›ÜŠ]LÛÛŠÏ\
^Û]SX]›Z[Š[ŠNÚYŠYÊY‹œÙ]
KœÝX˜\œ˜^JŠ
ŠÜŠJ
JNÙ[ÙH›ÜŠ]LÝŽÊÊÝ
^Û]YÖÛŠÝKO]
O\ŠÙ–ÚWOYVØWK–ÚJÌWOYVØJÌWK–ÚJÌ—OYVØJÌ—K–ÚJÌ×OYVØJÌ×_[]OYžJKžKžKKž‹žžKž‹\Ë›Z[”˜^XØ\ÝÜXÚ]KKË‹›”ØØ[SZ[‹›”ØØ[SX^›ÙÜXÚ]JNÛO]\Ë˜\[™˜^XØ\ÝY™™\ŠKJ__Y›ÜŠ]ÙˆKœ˜^XØ\ÝY™™\‹œÝX˜\œ˜^JJJ^Û]O\Ë™\™XÝ[Û‹˜ÛÛ™J
K›][\TØØ[\Š
K˜Y
Ë›ÜšYÚ[ŠNÛ‹œ\Ú
Ù\Ý[˜ÙNÚ[™KØš™XÝ\ßJ__\Ý]XÞÝ\Ëœ˜^XØ\ÝY™™\[™]È›Ø]Ì\œ˜^JL
_X\[™˜^XØ\ÝY™™\ŠŠ^Û]]
Û‹›[™ÝOYKœ˜^XØ\ÝY™™\‹›[™ÝÚYŠšJ^Ù›ÜŠÚOŽÊZJLŽÛ][™]È›Ø]Ì\œ˜^JJNÛ‹œÙ]
Kœ˜^XØ\ÝY™™\‹œÝX˜\œ˜^J
JKKœ˜^XØ\ÝY™™\[Ÿ\™]\›ˆKœ˜^XØ\ÝY™™\‹œÙ]
‹
K
Û‹›[™ÝX\Þ[˜ÈÜ™X]SÙÜ]ÊÜ™Ø˜P\œ˜^N™K]X[]NO^ßJ^Ý\ËœXÚÙYÜ]ÏØ]ØZ]\ËœXÚÙYÜ]Ë˜Ü™X]SÙÜ]ÊÜ]X[]N™Ø˜P\œ˜^N™_JN\Ë™^Ü]É‰˜]ØZ]\Ë™^Ü]Ë˜Ü™X]SÙÜ]ÊÜ]X[]N™Ø˜P\œ˜^N™_J__NÙ[˜Ý[ÛˆXŠK‹‹J^Ü™]\›ˆŠÚ[•\\ÎžÛÙ[™XÙ\Î˜\Ø[\\Œ‘[™^˜[[TÜ]Î˜[[˜X›SÙ˜›ÛÛÚÝÓÙYÙN˜[KÝ]\\ÎžÚ[™^˜[K[œ]ÎžÛÙ[™XÙ\Î™K[™^[TÜ]Î›‹[˜X›SÙœ‹ÚÝÓÙYÙNš_KÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOš]Šˆ[[™^H	ÙKš[™^NÂˆYˆ
	ÙKœÚÝÓÙYÙ_H
HÂˆYˆ
[™^H	ÙK›[TÜ]ßJHÂˆ™]\›ŽÂˆBˆYˆ
	ÙK™[˜X›SÙJHÂˆ]™XÌˆÙ[™^ÛÛÜ™H]™XÌŠ
[™^ˆŠH	ˆMK[™^ˆM
NÂˆZ[Ü][™^H^[™]Ú
	ÙK›Ù[™XÙ\ßKÙ[™^ÛÛÜ™
VÚ[™^	ˆ×NÂˆ	Ýš[™^HH[
Ü][™^
NÂˆH[ÙHÂˆ	Ýš[™^HH[™^ÂˆBˆH[ÙHÂˆ[Ý\H	ÙKœÚÝÓÙYÙ_HMŽÂˆYˆ
[™^HMLÍŠHÂˆ™]\›ŽÂˆBˆ	Ýš[™^HHÝ\
È[™^ÂˆBˆ
_JK›Ý]]Ëš[™^Y[˜Ý[Ûˆ˜ŠK‹Š^Ü™]\›ˆŠÚ[•\\ÎžÙÜÜ]”Ì‹™Ø˜N•‹[™^˜[[˜X›SÙ˜›ÛÛKÝ]\\ÎžÙÜÜ]”ÌŸK[œ]ÎžÙÜÜ]™K™Ø˜N[™^›‹[˜X›SÙœŸKÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOš]Šˆ	Ý™ÜÜ]HH	ÙK™ÜÜ]NÂˆYˆ
IÙK™[˜X›SÙH	‰ˆ
	ÙKš[™^HH
H	‰ˆ
	ÙKš[™^H	ÙKœ™Ø˜_K˜ÛÝ[
JHÂˆ	Ý™ÜÜ]Kœ™Ø˜HH^[™]Ú
	ÙKœ™Ø˜_K^\™KÜ]^ÛÛÜ™
	ÙKš[™^JK
NÂˆBˆ
_JK›Ý]]Ë™ÜÜ]]˜\ˆJ

OOžÛ]O[™]ÈÊ™]ÈZ[Ì\œ˜^JMŒÎ
KM‹KKÊNÜ™]\›ˆKš[\›˜[›Ü›X]X‘ÐLÌ•RXK›™YYÕ\]OHL_JJ
KØXÛ\ÜÈ^[™ÈØÛÛœÝXÝÜŠJ^ÜÝ\\ŠJK\Ë™š[SØY\[™]È›
J_[ØY
K‹Š^Ü™]\›ˆ\Ë›ØY[\›˜[
Ý\›™KÛ“ØYÛ”›ÙÜ™\ÜÎ›‹Û‘\œ›ÜŽœŸJ_X\Þ[˜ÈØY\Þ[˜ÊK
^Ü™]\›ˆ™]È›ÛZ\ÙJ
‹ŠOOžÝ\Ë›ØY
KOOžÛŠJ_KŠ_J_\\œÙJJ^Ü™]\›ˆ™]È˜ŠÜXÚÙYÜ]Î™_J_[ØY[\›˜[
ÜXÚÙYÜ]Î™K^Ü]Î\››‹š[Pž]\Îœ‹š[U\NšKš[S˜[YN˜KÝ™X[N›ËÝ™X[S[™ÝœËÛ“ØY˜ËÛ”›ÙÜ™\ÜÎ›Û‘\œ›ÜŽKÙ™›Û“Ù™‹ÙX›Ý™NœÙ˜\ÙN›_J^Üˆ[œÝ[˜Ù[Ùˆ\œ˜^PY™™\‰‰Š[™]ÈZ[\œ˜^JŠJNÛ]\Ý›ÚY\Ë›X[˜YÙ\‹œ™\ÛÛ™UT“

\Ëœ]ÏØ
JÊÏØ
JKÏ[ÏË™Ù]™XY\Š
NÝ\Ë›X[˜YÙ\‹š][TÝ\
ÏØ
K‹Ú]ÛÜšÙ\Š\Þ[˜ÈOžÛ]OYOË›ÙÏÝË›ÙÝI‰Š]JNÛ]ÏYOË››Û“ÙÏÝË››Û“Ù×ÈOO]›ÚY	‰ŠWÊNÛ]X\Þ[˜ÈOOžÛ]ÛØYYÝ[œŸOYNÚYŠOO]›ÚY	‰›	‰›
™]È›ÙÜ™\ÜÑ]™[
›ÙÜ™\ÜØÛ[™ÝÛÛ\]X›NœˆOOLØYYÝ[œŸJJKK›™^Ú[šÊ^Û]NÚYŠYÊYO[™]ÈZ[\œ˜^NÙ[Ù^Û]ÙÛ™N˜[YN›ŸOX]ØZ]Ëœ™XY

NÝÊËœ™[X\ÙSØÚÊ
KÏ]›ÚYO[™]ÈZ[\œ˜^JN™O[Ÿ[‹˜Ø[
™^Ú[šØØÚ[šÎ™_J__KOZÛ™]ÈT“
Ú[™ÝË›ØØ][Û‹š™YŠKÔÝš[™Ê
N›ÚYX]ØZ]‹˜Ø[
ØØY^Ü]Ø˜ØYXÚÙYÜ]ØÝ\›žK™\]Y\ÝXY\Ž\Ëœ™\]Y\ÝXY\‹Ú]Ü™Y[X[Î\ËÚ]Ü™Y[X[Ëš[Pž]\ÎœËœÛXÙJ
Kš[U\NšK]˜[YNšKÚ[šÙY›ÈOO]›ÚYÚ[šÙY[™ÝœË[˜ÛÙ[™Î™OËœÜ][˜ÛÙ[™ËÙ™Ù˜\ÙN›K›Û“Ù™‹ÙX›Ý™NœKÛÛ”Ý]\ÎŸJKØÙÜ]Ø[ˆ‰‰Š‹›ÙÜ]Ï]Û™]ÈØŠË‹‹˜‹›ÙÜ]ßJN›™]ÈŠË‹‹˜‹›ÙÜ]ËX^Ü]Î™OË›X^Ü]ßJJKÊ]š[š]X[^™JŠJNŠYOÏÛ™]ÈŠKš[š]X[^™JŠKÏËŠ
_JK˜Ø]Ú
OOžÝ\Ë›X[˜YÙ\‹š][Q\œ›ÜŠÏØ
KOËŠJ_JK™š[˜[J

OOžÝ\Ë›X[˜YÙ\‹š][Q[™
ÏØ
_J_X\Þ[˜ÈØY[\›˜[\Þ[˜ÊÜXÚÙYÜ]Î™K^Ü]Î\››‹š[Pž]\Îœ‹š[U\NšKš[S˜[YN˜KÝ™X[N›ËÝ™X[S[™ÝœËÛ”›ÙÜ™\ÜÎ˜ËÙ››Û“ÙKÙX›Ý™N™Ù˜\ÙN™ŸJ^Ü™]\›ˆ™]È›ÛZ\ÙJ
JOOžÝ\Ë›ØY[\›˜[
ÜXÚÙYÜ]Î™K^Ü]Î\››‹š[Pž]\Îœ‹š[U\NšKš[S˜[YN˜KÝ™X[N›ËÝ™X[S[™ÝœËÛ“ØYœÛ”›ÙÜ™\ÜÎ˜ËÛ‘\œ›ÜŽ›KÙ››Û“ÙKÙX›Ý™N™Ù˜\ÙN™ŸJ_J__NÙ[˜Ý[ÛˆØŠJ^Ýž^Û]ÚYŠ\[ÙˆOOXÝš[™Ø
]YNÙ[Ù^Û]YH[œÝ[˜Ù[Ùˆ\œ˜^PY™™\Û™]ÈZ[\œ˜^JJN™NÚYŠ‹›[™ÝMLÍŠ\™]\›ŽÝ[™]È^XÛÙ\Š
K™XÛÙJŠ_[]R”ÓÓ‹œ\œÙJ
NÚYŠ[Ÿ\[ÙˆˆOXØš™XÝ\œ˜^Kš\Ð\œ˜^JŠJ\™]\›ŽÛ][‹™\œÚ[ÛOOLŽÙ›ÜŠ]HÙ–ØYX[œØØØ[\Ø]X]ØÚJ^ÚYŠ[–ÙW_\[Ùˆ–ÙWHOXØš™XÝ\œ˜^Kš\Ð\œ˜^J–ÙWJJ\™]\›ŽÚYŠŠ^ÚYŠ[–ÙWK™š[\ß
OOOXØØ[\ØOOOXÚ
I‰ˆ[–ÙWK˜ÛÙX›ÛÚßOOOXYX[œØ	‰Š[–ÙWK›Z[œß[–ÙWK›X^ÊJ\™]\›ŸY[ÙHYŠ[–ÙWKœÚ\_[–ÙWK™š[\ßHOOX]X]Ø	‰Š[–ÙWK›Z[œß[–ÙWK›X^ÊJ\™]\›Ÿ\™]\›ˆŸXØ]Úß_]˜\ˆØXÛ\ÜÈ^ØÛÛœÝXÝÜŠ^ßJ^Ý\Ë›X^Ü]ÏL\Ë›[TÜ]ÏL\Ë™^˜O^ßK\Ë›X^ÚLË\Ëš\Ò[š]X[^™YHLK\Ë™^\œ˜^\ÏVÛ™]ÈZ[Ì\œ˜^K™]ÈZ[Ì\œ˜^WK\Ë^\™\ÏVÙK™[\U^\™KK™[\U^\™WK\Ë™^˜O^ßK\Ë™[›Ï[™]ÈŠÙ^Ü]Î\ßJK\Ë™[›Ó[TÚ[™]ÈÌÊÚÙ^N˜[TÚ˜[YNŒ\]NŠ
OO“X]›Z[Š\Ë™Ù][TÚ

K\Ë›X^Ú
_JK\Ëš[š]X[^™YT›ÛZ\ÙKœ™\ÛÛ™J\ÊK\Ëœ™Z[š]X[^™J
_\™Z[š]X[^™JJ^Ý\Ëš\Ò[š]X[^™YHLK\Ë™^˜O^ßK\Ë›X^Ü]ÏYK›X^Ü]ÏÏÌ\Ë›ÙYK›Ù\Ë››Û“ÙYK››Û“ÙK\›K™š[Pž]\ßKœÝ™X[_K˜ÛÛœÝXÝÝ\Ëš[š]X[^™Y]\Ë˜\Þ[˜Ò[š]X[^™JJK[Š

OOŠ\Ëš\Ò[š]X[^™YHL\ÊJNŠ\Ëš[š]X[^™JJK\Ëš\Ò[š]X[^™YHL\Ëš[š]X[^™YT›ÛZ\ÙKœ™\ÛÛ™J\ÊJ_Z[š]X[^™JJ^Ý\Ë™^˜OYK™^˜OÏÞßK\Ë›ÙÜ]ÏYK›ÙÜ]ËK™^\œ˜^\ÏÊ\Ë™^\œ˜^\ÏYK™^\œ˜^\Ë\Ë›X^Ü]ÏSX]™›ÛÜŠX]›Z[Š\Ë™^\œ˜^\ÖÌK›[™ÝÍ\Ë™^\œ˜^\ÖÌWK›[™ÝÍ
JK\Ë›[TÜ]ÏYK›[TÜ]ÏÏÝ\Ë›X^Ü]Ë\Ë›X^Ü]ÏSX]™›ÛÜŠ\Ë›X^Ü]ËÖŠJ–‹\Ë›[TÜ]ÏSX]›Z[Š\Ë›X^Ü]ËK›[TÜ]ÏÏÌKÌ
K\Ë\]U^\™\Ê
JNŠ\Ë›X^Ü]ÏYK›X^Ü]ÏÏÌ\Ë›[TÜ]ÏL\Ë™^\œ˜^\ÏVÛ™]ÈZ[Ì\œ˜^K™]ÈZ[Ì\œ˜^WJ_X\Þ[˜È\Þ[˜Ò[š]X[^™JJ^Û]Ý\›š[Pž]\Î›‹š[U\Nœ‹š[S˜[YNšKÝ™X[N˜KÝ™X[S[™Ý›Ë™\]Y\ÝXY\ŽœËÚ]Ü™Y[X[Î˜ËÛÛœÝXÝ›ÙK›Û“Ù™ÙX›Ý™N™ŸOYNÝ\Ë›Ù]K\Ë››Û“ÙYÛ][™]ÈØŽÚYŠÉ‰œœÙ]™\]Y\ÝXY\ŠÊKœÙ]Ú]Ü™Y[X[ÊÏÏÈLJK
ŸJI‰˜]ØZ]›ØY[\›˜[\Þ[˜ÊÙ^Ü]Î\Ë\›š[Pž]\Î›‹š[U\Nœ‹š[S˜[YNšKÝ™X[N˜KÝ™X[S[™Ý›ËÛ”›ÙÜ™\ÜÎ™K›Û”›ÙÜ™\ÜËÙX›Ý™N™ŸJK
^Û]O[
\ÊNÙH[œÝ[˜Ù[Ùˆ›ÛZ\ÙI‰˜]ØZ]__Y\ÜÜÙJ
^Ý\Ë^\™\ÖÌHOOYK™[\U^\™I‰Š\Ë^\™\ÖÌK™\ÜÜÙJ
K\Ë^\™\ÖÌKœÛÝ\˜ÙK™]O[[\Ë^\™\ÖÌOYK™[\U^\™JK\Ë^\™\ÖÌWHOOYK™[\U^\™I‰Š\Ë^\™\ÖÌWK™\ÜÜÙJ
K\Ë^\™\ÖÌWKœÛÝ\˜ÙK™]O[[\Ë^\™\ÖÌWOYK™[\U^\™JK\Ë™^\œ˜^\ÏVÛ™]ÈZ[Ì\œ˜^K™]ÈZ[Ì\œ˜^WNÙ›ÜŠ]H[ˆ\Ë™^˜J^Û]]\Ë™^˜VÙWNÚYŠ[œÝ[˜Ù[ÙˆÌÊ^Û]O]˜[YNÙH[œÝ[˜Ù[Ùˆ\‰‰ŠK™\ÜÜÙJ
KKœÛÝ\˜ÙK™]O[[
__]\Ë™^˜O^ßK\Ë™\ÜÜÙSÙÜ]Ê
_\™\\™Q™]ÚÜ]

^ßYÙ][TÜ]Ê
^Ü™]\›ˆ\Ë›[TÜ]ßZ\Ô™Ø‘\Š
^Ü™]\›ˆX]›Z[Š\Ë™Ù][TÚ

K\Ë›X^Ú
OŒYÙ][TÚ

^Ü™]\›ˆ\Ë™^˜KœÚOÝ\Ë™^˜KœÚÈ]\Ë™^˜KœÚØ_]\Ë™^˜KœÚØÌŽŒÎŒNŒ\Ù]X^Ú
J^Ý\Ë›X^ÚY_Y™]ÚÜ]
Ú[™^™KšY]ÓÜšYÚ[ŽJ^Û]J
K
OO›™]È
Ù^Ü]Î™K[™^JJJ\Ë™[›ËJNÚYŠ\Ëš\Ô™Ø‘\Š
I‰
^Û]YMŠÌÊM
ŠK›Ý]]Ë˜Ù[\‹
JKÜÚU^\™NšKÚ•^\™N˜KÚÕ^\™PN›ËÚÕ^\™PŽœßO]\Ë™[œÝ\™TÚ^\™\Ê
KÜ™ØŽ˜ßO[Ž
ØÛÛÜ™œ
JKšY]Ñ\Žœ‹[TÚ\Ë™[›Ó[TÚÚU^\™NšKÚ•^\™N˜KÚÕ^\™PN›ËÚÕ^\™PŽœßJNØÏ^ÊËM
ŠK›Ý]]Ëœ™ØŠK]
ÙÜÜ]›‹™ØŽ˜ßJ_\™]\›ˆŸY[œÝ\™TÚ^\™\Ê
^ÚYŠ]\Ë™^˜KœÚJ\™]\›žßNÛ]O]\Ë™^˜KœÚU^\™NÚYŠYJ^Û]]\Ë™^˜KœÚKÝÚY›‹ZYÚœ‹\šKX^Ü]Î˜_OY^J›[™ÝÍ
NÚYŠ›[™ÝJ
^Û]O[™]ÈZ[Ì\œ˜^JJ
NÙKœÙ]

K\Ë™^˜KœÚOYKY_YO[™]ÈLÊÝ˜[YNœŽ
‹‹KKË‘ÐLÌ•RX
KÙ^N˜ÚXJK\Ë™^˜KœÚU^\™OY_ZYŠ]\Ë™^˜KœÚŠ\™]\›žÜÚU^\™N™_NÛ]]\Ë™^˜KœÚ•^\™NÚYŠ]
^Û]O]\Ë™^˜KœÚ‹ÝÚY›‹ZYÚœ‹\šKX^Ü]Î˜_OY^JK›[™ÝÍ
NÚYŠK›[™ÝJ
^Û][™]ÈZ[Ì\œ˜^JJ
NÝœÙ]
JK\Ë™^˜KœÚ]O]][™]ÈLÊÝ˜[YNœŽ
K‹‹KKË‘ÐLÌ•RX
KÙ^N˜Ú˜JK\Ë™^˜KœÚ•^\™O]ZYŠ]\Ë™^˜KœÚØ_]\Ë™^˜KœÚØŠ\™]\›žÜÚU^\™N™KÚ•^\™NNÛ]]\Ë™^˜KœÚÕ^\™PNÚYŠ[Š^Û]O]\Ë™^˜KœÚØKÝÚYZYÚœ‹\šKX^Ü]Î˜_OY^JK›[™ÝÍ
NÚYŠK›[™ÝJ
^Û][™]ÈZ[Ì\œ˜^JJ
NÝœÙ]
JK\Ë™^˜KœÚØO]O][[™]ÈLÊÝ˜[YNœŽ
K‹KKË‘ÐLÌ•RX
KÙ^N˜ÚØJK\Ë™^˜KœÚÕ^\™PO[Ÿ[]]\Ë™^˜KœÚÕ^\™PŽÚYŠ\Š^Û]O]\Ë™^˜KœÚØ‹ÝÚYZYÚ›‹\šKX^Ü]Î˜_OY^JK›[™ÝÍ
NÚYŠK›[™ÝJ
^Û][™]ÈZ[Ì\œ˜^JJ
NÝœÙ]
JK\Ë™^˜KœÚØ]O]\[™]ÈLÊÝ˜[YNœŽ
K‹KKË‘ÐLÌ•RX
KÙ^N˜ÚØ˜JK\Ë™^˜KœÚÕ^\™P\Ÿ\™]\›žÜÚU^\™N™KÚ•^\™NÚÕ^\™PN›‹ÚÕ^\™PŽœŸ_Y[œÝ\™TÜ]ÊJ^Û]YO]\Ë›X^Ü]ÏÝ\Ë›X^Ü]Î“X]›X^
KŠ\Ë›X^Ü]ÊK]\Ë™^\œ˜^\ÖÌOÝ\Ë™^\œ˜^\ÖÌK›[™ÝÍŒÚYŠ]\Ë™^\œ˜^\ÖÌ_›Š^Ý\Ë›X^Ü]ÏY^J
K›X^Ü]ÎÛ]O[™]ÈZ[Ì\œ˜^J\Ë›X^Ü]Ê
K[™]ÈZ[Ì\œ˜^J\Ë›X^Ü]Ê
NÝ\Ë™^\œ˜^\ÖÌI‰ŠKœÙ]
\Ë™^\œ˜^\ÖÌJK‹œÙ]
\Ë™^\œ˜^\ÖÌWJJK\Ë™^\œ˜^\ÖÌOYK\Ë™^\œ˜^\ÖÌWO[Ÿ\™]\›ˆ\Ë™^\œ˜^\ßYÙ]Ü]
J^ÚYŠO]\Ë›[TÜ]Ê]›ÝÈ\œ›ÜŠ[˜[Y[™^
NÜ™]\›ˆÝŠ\Ë™^\œ˜^\ËJ_\Ù]Ü]
K‹‹KJ^ÞŠ\Ë™[œÝ\™TÜ]ÊJÌJKKžžKž‹‹ž‹žK‹ž‹‹ž‹žK‹ž‹‹ËKKœ‹K™ËK˜ŠK\Ë›[TÜ]ÏSX]›X^
\Ë›[TÜ]ËJÌJ_\\ÚÜ]
K‹‹J^ÞŠ\Ë™[œÝ\™TÜ]Ê\Ë›[TÜ]ÊÌJK\Ë›[TÜ]ËKžKžKKž‹žžKž‹‹ž‹žK‹ž‹‹Ë‹Kœ‹K™ËK˜ŠK
ÊÝ\Ë›[TÜ]ßY›Ü‘XXÚÜ]
J^ÚYŠ\Ë›[TÜ]ÊY›ÜŠ]LÝ\Ë›[TÜ]ÎÊÊÝ
^Û]TÝŠ\Ë™^\œ˜^\Ë
NÙJ‹˜Ù[\‹‹œØØ[\Ë‹œ]X]\›š[Û‹‹›ÜXÚ]K‹˜ÛÛÜŠ__]\]U^\™\Ê
^ÚYŠ\Ë^\™\ÖÌHOOYK™[\U^\™J^Û]ÝÚYZYÚ›‹\œŸO]\Ë^\™\ÖÌKš[XYÙNÝ\Ë›X^Ü]ÈOO]
›Šœ‰‰Š\Ë^\™\ÖÌK™\ÜÜÙJ
K\Ë^\™\ÖÌOYK™[\U^\™K\Ë^\™\ÖÌWK™\ÜÜÙJ
K\Ë^\™\ÖÌWOYK™[\U^\™J_ZYŠ\Ë^\™\ÖÌOOOYK™[\U^\™J^Û]ÝÚY™KZYÚ\›ŸOY^J\Ë›X^Ü]ÊNÝ\Ë^\™\ÖÌO\Ž
\Ë™^\œ˜^\ÖÌKK‹KË‘ÐLÌ•RX
K\Ë^\™\ÖÌWO\Ž
\Ë™^\œ˜^\ÖÌWKK‹KË‘ÐLÌ•RX
_Y[ÙH\Ë™^\œ˜^\ÖÌK˜Y™™\ˆOO]\Ë^\™\ÖÌKš[XYÙK™]K˜Y™™\‰‰Š\Ë^\™\ÖÌKš[XYÙK™]O[™]ÈZ[\œ˜^J\Ë™^\œ˜^\ÖÌK˜Y™™\ŠK\Ë^\™\ÖÌWKš[XYÙK™]O[™]ÈZ[\œ˜^J\Ë™^\œ˜^\ÖÌWK˜Y™™\ŠK\Ë^\™\ÖÌK›™YYÕ\]OHL\Ë^\™\ÖÌWK›™YYÕ\]OHL
_Y^˜XÝÜ]ÊŠ^Û]Y^J›[™Ý
K›X^Ü]ËO[™]ÈJÛX^Ü]ÎœŸJNÙ›ÜŠ]OLÙO›[™ÝÙJÊÊ^Û]]\Ë™Ù]Ü]
ÙWJNÚYŠŠ^Û]JÙWOŒMŠJ‹ŒNÌÎNÍNÛ‹OSX]™›ÛÜŠŠNÛ]OSX]›X^
X]›Z[ŠKX]˜XœÊŠ‹LÊKLJJKOSX]›X^
X]›Z[ŠKX]˜XœÊŠŠÌJKLJJKÏSX]›X^
X]›Z[ŠKX]˜XœÊŠ‹LJKLJJNÜ‹˜ÛÛÜ‹œŠZK‹˜ÛÛÜ‹™ÊXK‹˜ÛÛÜ‹˜Š[ßZKœ\ÚÜ]
‹˜Ù[\‹‹œØØ[\Ë‹œ]X]\›š[Û‹‹›ÜXÚ]K‹˜ÛÛÜŠ_\™]\›ˆ_\Ý]XÞÝ\Ë™[\P\œ˜^OJ

OOžÛ]ÝÚY™KZYÚ\›‹X^Ü]ÎœŸOY^JJKO[™]È\Š™]ÈZ[Ì\œ˜^JŠ
KKŠNÜ™]\›ˆK™›Ü›X]SKK\OWËKš[\›˜[›Ü›X]X‘ÐLÌ•RXK›™YYÕ\]OHL_JJ
_\Ý]XÞÝ\Ë™[\U^\™O\Ž
[KKKKË‘ÐLÌ•RX
_Y\ÜÜÙSÙÜ]Ê
^Ý\Ë›ÙÜ]É‰J\Ë›ÙÜ]Ë™\ÜÜÙJ
K›ÚY
_X\Þ[˜ÈÜ™X]SÙÜ]ÊÜ™Ø˜P\œ˜^N]X[]N›ŸO^ßJ^Û]]\[Ùˆ\Ë›ÙOX[X™\˜ÓX]›X^
KŒKX]›Z[Š‹\Ë›Ù
JN›ÌKÍNŒKKOVÝ\Ë™^\œ˜^\ÖÌKœÛXÙJ
K\Ë™^\œ˜^\ÖÌWKœÛXÙJ
WKO]Ê]ØZ]™Ù]\œ˜^J
JKœÛXÙJ
N›ÚYÏ^ÜÚN\Ë™^˜KœÚOËœÛXÙJ
KÚŽ\Ë™^˜KœÚËœÛXÙJ
KÚØN\Ë™^˜KœÚØOËœÛXÙJ
KÚØŽ\Ë™^˜KœÚØËœÛXÙJ
_KÏX]ØZ]‹Ú]ÛÜšÙ\Š\Þ[˜ÈOO˜]ØZ]K˜Ø[
Ø]X[]SÙ^Ü]Ø˜[žSÙ^Ü]ØÛ[TÜ]Î\Ë›[TÜ]Ë^\œ˜^\ÎšK^˜N›ËÙ˜\ÙNœ‹™Ø˜N˜_JJKÏ[™]ÈJÊNÝ\Ë›ÙÜ]É‰\Ë›ÙÜ]Ë™\ÜÜÙJ
K\Ë›ÙÜ]ÏXË\Ë››Û“ÙHL\Ë›ÙH[Ÿ]X[]X\Ý]XÞÝ\Ë™[\UZ[ÌžJ

OOžÛ]ÝÚY™KZYÚ\›‹X^Ü]ÎœŸOY^JJKO[™]È\Š™]ÈZ[Ì\œ˜^JŠ
KKŠNÜ™]\›ˆK™›Ü›X]SKK\OWËKš[\›˜[›Ü›X]X‘ÐLÌ•RXK›™YYÕ\]OHL_JJ
__KXÛ\ÜÈ^[™ÈÌÞØÛÛœÝXÝÜŠÙ^Ü]Î™_O^ßJ^ÜÝ\\ŠÚÙ^N˜^Ü]Ø\N•‹ÛØ˜[ÎŠ
OO–ÙK˜[YNžÝ^\™P\œ˜^LNØ‹™[\U^\™K^\™P\œ˜^LŽØ‹™[\U^\™K[TÜ]ÎŒK\]N™OOŠK^\™P\œ˜^LO]\Ë™^Ü]ÏË^\™\ÖÌOÏÝØ‹™[\U^\™KK^\™P\œ˜^L]\Ë™^Ü]ÏË^\™\ÖÌWOÏÝØ‹™[\U^\™KK›[TÜ]Ï]\Ë™^Ü]ÏË›[TÜ]ÏÏÌJ_JK\Ë™^Ü]ÏY__KXX]Šˆ™XÌÈ]˜[X]Q^ÒJ]™XÍXÚÙY]K™XÌÈšY]Ñ\ŠHÂˆ™XÌÈÚWÌHXÛÙQ^™ØŠXÚÙY]Kž
NÂˆ™XÌÈÚWÌHHXÛÙQ^™ØŠXÚÙY]KžJNÂˆ™XÌÈÚWÌˆHXÛÙQ^™ØŠXÚÙY]KžŠNÂ‚ˆ™]\›ˆÚWÌ
ˆ
LŒH
ˆšY]Ñ\‹žJBˆ
ÈÚWÌH
ˆ
ŒH
ˆšY]Ñ\‹žŠBˆ
ÈÚWÌˆ
ˆ
LŒH
ˆšY]Ñ\‹ž
NÂˆB˜
KNX]Šˆ™XÌÈ]˜[X]Q^ÒLŠ]™XÍXÚÙYK]™XÍXÚÙY‹™XÌÈšY]Ñ\ŠHÂˆ™XÌÈÚWÌHXÛÙQ^™ØŠXÚÙYKž
NÂˆ™XÌÈÚWÌHHXÛÙQ^™ØŠXÚÙYKžJNÂˆ™XÌÈÚWÌˆHXÛÙQ^™ØŠXÚÙYKžŠNÂ‚ˆ™XÌÈÚ—ÌHXÛÙQ^™ØŠXÚÙYKÊNÂˆ™XÌÈÚ—ÌHHXÛÙQ^™ØŠXÚÙY‹ž
NÂˆ™XÌÈÚ—ÌˆHXÛÙQ^™ØŠXÚÙY‹žJNÂˆ™XÌÈÚ—ÌÈHXÛÙQ^™ØŠXÚÙY‹žŠNÂˆ™XÌÈÚ—ÍHXÛÙQ^™ØŠXÚÙY‹ÊNÂ‚ˆ™XÌÈÚT™ØˆHÚWÌ
ˆ
LŒH
ˆšY]Ñ\‹žJBˆ
ÈÚWÌH
ˆ
ŒH
ˆšY]Ñ\‹žŠBˆ
ÈÚWÌˆ
ˆ
LŒH
ˆšY]Ñ\‹ž
NÂ‚ˆ™XÌÈÚ”™ØˆHÚ—Ì
ˆ
KŒLM
ˆšY]Ñ\‹ž
ˆšY]Ñ\‹žJBˆ
ÈÚ—ÌH
ˆ
LKŒLM
ˆšY]Ñ\‹žH
ˆšY]Ñ\‹žŠBˆ
ÈÚ—Ìˆ
ˆ
ŒÌMLÎLMH
ˆ
‹Œ
ˆšY]Ñ\‹žˆ
ˆšY]Ñ\‹žˆHšY]Ñ\‹ž
ˆšY]Ñ\‹žHšY]Ñ\‹žH
ˆšY]Ñ\‹žJJBˆ
ÈÚ—ÌÈ
ˆ
LKŒLM
ˆšY]Ñ\‹ž
ˆšY]Ñ\‹žŠBˆ
ÈÚ—Í
ˆ
MŒÍˆ
ˆ
šY]Ñ\‹ž
ˆšY]Ñ\‹žHšY]Ñ\‹žH
ˆšY]Ñ\‹žJJNÂ‚ˆ™]\›ˆÚT™Øˆ
ÈÚ”™ØŽÂˆB˜
KX]Šˆ™XÌÈ]˜[X]Q^ÒÊ]™XÍXÚÙYK]™XÍXÚÙY‹™XÌÈšY]Ñ\ŠHÂˆ™XÌÈÚ×ÌHXÛÙQ^™ØŠXÚÙYKž
NÂˆ™XÌÈÚ×ÌHHXÛÙQ^™ØŠXÚÙYKžJNÂˆ™XÌÈÚ×ÌˆHXÛÙQ^™ØŠXÚÙYKžŠNÂˆ™XÌÈÚ×ÌÈHXÛÙQ^™ØŠXÚÙYKÊNÂˆ™XÌÈÚ×ÍHXÛÙQ^™ØŠXÚÙY‹ž
NÂˆ™XÌÈÚ×ÍHHXÛÙQ^™ØŠXÚÙY‹žJNÂˆ™XÌÈÚ×ÍˆHXÛÙQ^™ØŠXÚÙY‹žŠNÂ‚ˆ›Ø]HšY]Ñ\‹ž
ˆšY]Ñ\‹žÂˆ›Ø]^HHšY]Ñ\‹žH
ˆšY]Ñ\‹žNÂˆ›Ø]žˆHšY]Ñ\‹žˆ
ˆšY]Ñ\‹žŽÂˆ›Ø]HHšY]Ñ\‹ž
ˆšY]Ñ\‹žNÂˆ›Ø]^ˆHšY]Ñ\‹žH
ˆšY]Ñ\‹žŽÂˆ›Ø]žHšY]Ñ\‹žˆ
ˆšY]Ñ\‹žÂ‚ˆ™]\›ˆÚ×Ì
ˆ
LNLÍˆ
ˆšY]Ñ\‹žH
ˆ
ËŒ
ˆH^JJBˆ
ÈÚ×ÌH
ˆ
‹ŽLŒLM
ˆH
ˆšY]Ñ\‹žŠH
Âˆ
ÈÚ×Ìˆ
ˆ
LMÌN
ˆšY]Ñ\‹žH
ˆ
Œ
ˆžˆHH^JJBˆ
ÈÚ×ÌÈ
ˆ
ŒÍÌÌMÍŒÈ
ˆšY]Ñ\‹žˆ
ˆ
‹Œ
ˆžˆHËŒ
ˆHËŒ
ˆ^JJBˆ
ÈÚ×Í
ˆ
LMÌN
ˆšY]Ñ\‹ž
ˆ
Œ
ˆžˆHH^JJBˆ
ÈÚ×ÍH
ˆ
KLÌMÈ
ˆšY]Ñ\‹žˆ
ˆ
H^JJBˆ
ÈÚ×Íˆ
ˆ
LNLÍˆ
ˆšY]Ñ\‹ž
ˆ
HËŒ
ˆ^JJNÂˆB˜
NÙ[˜Ý[ÛˆŽ
ØÛÛÜ™™KšY]Ñ\Ž[TÚ›‹ÚU^\™Nœ‹Ú•^\™NšKÚÕ^\™PN˜KÚÕ^\™PŽ›ßJ^Ü™]\›ˆ™]ÈJÚ[•\\ÎžØÛÛÜ™˜]™XÌØšY]Ñ\Ž˜™XÌØ[TÚ˜[ÚU^\™N˜\Ø[\\Œ‘\œ˜^XÚ•^\™N˜\Ø[\\Œ‘\œ˜^XÚÕ^\™PN˜\Ø[\\Œ‘\œ˜^XÚÕ^\™PŽ˜\Ø[\\Œ‘\œ˜^XKÝ]\\ÎžÜ™ØŽ˜™XÌØK[œ]ÎžØÛÛÜ™™KšY]Ñ\Ž[TÚ›‹ÚU^\™Nœ‹Ú•^\™NšKÚÕ^\™PN˜KÚÕ^\™PŽ›ßKÛØ˜[ÎŠ
OO–ÑX‹NKÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOžÛ]VØ™XÌÈ™ØˆH™XÌÊŒ
NØNÜ™]\›ˆKœÚU^\™I‰ŠKœÚ•^\™OÊ‹œ\Ú
‹‹š]ŠˆYˆ
	ÙK›[TÚHOHJHÂˆ™ØˆH]˜[X]Q^ÒJ^[™]Ú
	ÙKœÚU^\™_K	ÙK˜ÛÛÜ™K
K	ÙKšY]Ñ\ŸJNÂˆH[ÙHYˆ
	ÙK›[TÚHHŠHÂˆ™ØˆH]˜[X]Q^ÒLŠ^[™]Ú
	ÙKœÚU^\™_K	ÙK˜ÛÛÜ™K
K^[™]Ú
	ÙKœÚ•^\™_K	ÙK˜ÛÛÜ™K
K	ÙKšY]Ñ\ŸJNÂˆ
JKKœÚÕ^\™PI‰™KœÚÕ^\™P‰‰›‹œ\Ú
‹‹š]ŠˆYˆ
	ÙK›[TÚHHÊHÂˆ™Øˆ
ÏH]˜[X]Q^ÒÊ^[™]Ú
	ÙKœÚÕ^\™P_K	ÙK˜ÛÛÜ™K
K^[™]Ú
	ÙKœÚÕ^\™PŸK	ÙK˜ÛÛÜ™K
K	ÙKšY]Ñ\ŸJNÂˆBˆ
JK‹œ\Ú
X
JN›‹œ\Ú
‹‹š]ŠˆYˆ
	ÙK›[TÚHHJHÂˆ™ØˆH]˜[X]Q^ÒJ^[™]Ú
	ÙKœÚU^\™_K	ÙK˜ÛÛÜ™K
K	ÙKšY]Ñ\ŸJNÂˆBˆ
JJK‹œ\Ú
	Ýœ™ØŸHH™ØŽØ
KŸ_JK›Ý]]ßY[˜Ý[ÛˆŽ
K‹‹KKÊ^Û]Ï[™]È\ŠK‹ŠNÜ™]\›ˆË™›Ü›X]ZKË\OXKËš[\›˜[›Ü›X][ËË›™YYÕ\]OHLß]˜\ˆNXÛ\ÜÈ^ÜÝ]XÞÝ\ËšY]ÐÙ[\•[šY›Ü›O[™]ÈLÊÝ˜[YN›™]ÈßJ_\Ý]XÞÝ\ËšY]Ñ\•[šY›Ü›O[™]ÈLÊÝ˜[YN›™]ÈßJ_\Ý]XÞÝ\ËœÛÜ˜YX[[šY›Ü›O[™]ÈÌÊÝ˜[YNˆLJ_XÛÛœÝXÝÜŠÙ^Ü]Î™KÛÝ”Ü]ÎO^ßJ^ÚYŠ\Ë[YOL\Ë™[U[YOL\ËšY]ÕÕÛÜ›[™]ÈÜ‹\ËšY]ÓÜšYÚ[[™]ÈË\ËšY]Ñ\™XÝ[Û[™]ÈË\Ë›X^Ü]ÏL\Ë›[TÜ]ÏL\Ë\™Ù][[\Ë›X\[™ÏV×K\Ë™\œÚ[ÛKLK\Ë›X\[™Õ™\œÚ[ÛKLK\Ëœ™XY˜XÚÏ[[\Ëœ™XY˜XÚÔÜ]ÏV×KXÝŠ]›ÝÈ\œ›ÜŠÜ\šÈ™\]Z\™\È‘QKšœÈŒMÎHÜˆX›Ý™X
NÝ\Ë™^Ü]ÏYOÏÈL\Ë˜ÛÝ”Ü]Ï]ÏÈL_Y\ÜÜÙJ
^Ý\Ë\™Ù]	‰J\Ë\™Ù]™\ÜÜÙJ
K[
_YÙ]^\™\Ê
^Ü™]\›ˆ\Ë\™Ù]Ý\Ë\™Ù]^\™\Î™K™[\U^\™\ß\Ý]XÞÝ\Ë™[\U^\™OJ

OOžÛ]ÝÚY™KZYÚ\›‹X^Ü]ÎœŸOY^JJKO[™]È\Š™]ÈZ[Ì\œ˜^JŠ
KKŠNÜ™]\›ˆK™›Ü›X]SKK\OWËKš[\›˜[›Ü›X]X‘ÐLÌ•RXK›™YYÕ\]OHL_JJ
_\Ý]XÞÝ\Ë™[\U^\™\ÏVÙK™[\U^\™KK™[\U^\™W_YÙ[™\˜]SX\[™ÊJ^Û]LYK›X\
OOžÛ]]SX]˜ÙZ[
KÖŠJ–ŽÜ™]\›ˆ
Ï\‹Ø˜\ÙN›‹ÛÝ[™__JNÜ™]\›žÛX^Ü]ÎX\[™Î›Ÿ_Y[œÝ\™QÙ[™\˜]JÛX^Ü]Î™_J^ÚYŠ\Ë\™Ù]	‰ŠOÏÌJO]\Ë›X^Ü]Ê\™]\›ˆLNÝ\Ë™\ÜÜÙJ
NÛ]Y^JOÏÌJKÝÚY›‹ZYÚœ‹\š_O]ÚYŠ\Ë›X^Ü]Ï]›X^Ü]Ë\Ë\™Ù][™]È\Š‹‹KÙ\Y™™\ŽˆLKÝ[˜Ú[Y™™\ŽˆLKÙ[™\˜]SZ\X\ÎˆLKXYÑš[\Ž˜KZ[‘š[\Ž˜K›Ü›X]“K\N—ßJK\Ë\™Ù]œØÚ\ÜÛÜ•\ÝHL\Ë™^Ü]Ê^Û]O]\Ë\™Ù]^\™K˜ÛÛ™J
K]\Ë\™Ù]^\™K˜ÛÛ™J
NÝ™›Ü›X]Q\OY‹š[\›˜[›Ü›X]X‘ÐN\Ë\™Ù]^\™\ÏVÝ\Ë\™Ù]^\™KK_Y[Ù^Û]O]\Ë\™Ù]^\™K˜ÛÛ™J
NÙK™›Ü›X]QK\OY‹Kš[\›˜[›Ü›X]X‘ÐN\Ë\™Ù]^\™\ÏVÝ\Ë\™Ù]^\™KW_\™]\›ˆL\Ø]™T™[™\”Ý]JJ^Ü™]\›žÝ\™Ù]™K™Ù]™[™\•\™Ù]

KXÝ]™PÝX™Q˜XÙN™K™Ù]XÝ]™PÝX™Q˜XÙJ
KXÝ]™SZ\X\]™[™K™Ù]XÝ]™SZ\X\]™[

K‘[˜X›Y™Kž‹™[˜X›Y]]ÐÛX\Ž™K˜]]ÐÛX\Ÿ_\™\Ù]™[™\”Ý]JK
^ÙKœÙ]™[™\•\™Ù]
\™Ù]˜XÝ]™PÝX™Q˜XÙK˜XÝ]™SZ\X\]™[
KKž‹™[˜X›Y]ž‘[˜X›YK˜]]ÐÛX\]˜]]ÐÛX\Ÿ\™\\™T›ÙÜ˜[SX]\šX[
Š^Û]]ÏÛŽÚYŠ\Š]›ÝÈ\œ›ÜŠZ]\ˆÙ[™\˜]ÜˆÜˆÛÝ‘Ù[™\˜]Üˆ]\Ý™H›ÝšYY
NÛ]OYK™Ù[™\˜]Ü”›ÙÜ˜[K™Ù]
ŠNÚ_
O[™]ÈÊÙÜ˜\ŠÚ[™^˜[KßK
Ú[™^œŸKKÜ›ÛÝÎ˜_JOOžÚYŠ	‰Šš[œ]Ëš[™^\ŠK‰‰Š‹š[œ]Ëš[™^\ŠK\Ë™^Ü]Ê^ÚYŠ]\Ë˜ÛÝ”Ü]Ê^ÚYŠ
^Û]OJOO›™]ÈÊÙÜÜ]™_JJJ›Ý]]Ë™ÜÜ]
NØKœ\Ú
J_Y[ÙH›ÝÈ\œ›ÜŠÙ[™\˜]Üˆ]\Ý™H›ÝšYY
_Y[ÙHYŠŠ^Û]OU
‹›Ý]]Ë˜ÛÝœÜ]
NØKœ\Ú
J_Y[ÙHYŠ
^Û]OU
LŠ›Ý]]Ë™ÜÜ]
JNØKœ\Ú
J_Y[ÙH›ÝÈ\œ›ÜŠÙ[™\˜]Üˆ]\Ý™H›ÝšYY
_Y[Ù^ÚYŠ\Ë˜ÛÝ”Ü]Ê^Û]ŽÚYŠŠ\[‹›Ý]]Ë˜ÛÝœÜ]Ù[ÙHYŠ
\QLŠ›Ý]]Ë™ÜÜ]
NÙ[ÙH›ÝÈ\œ›ÜŠÙ[™\˜]Üˆ]\Ý™H›ÝšYY
NÛ]OTÌÊ
ŠK›Ý]]Ë˜Ù[\‹KšY]ÐÙ[\•[šY›Ü›JKÏPÌÊ
ŠK›Ý]]Ë›ÜXÚ]KÌ
›Ø]JJNÜ^M
ØÛÝœÜ]œ‹Ù[\ŽšKÜXÚ]N›ßJNÛ]ÏJ
K
OO›™]ÈLÊØÛÝœÜ]™K™Ø“Z[“X^”ØØ[SZ[“X^JJJ‹Ì
™XÍÌKLL‹WJJNØKœ\Ú
Ê_Y[ÙHYŠ
^Û]TÌÊM
›Ý]]Ë™ÜÜ]
K›Ý]]Ë˜Ù[\‹KšY]ÐÙ[\•[šY›Ü›JKPÌÊM
›Ý]]Ë™ÜÜ]
K›Ý]]Ë›ÜXÚ]KÌ
›Ø]JJKO]Í

ÙÜÜ]›Ý]]Ë™ÜÜ]Ù[\Ž›‹ÜXÚ]NœŸJKÌ
™XÍÌKLL‹WJJNØKœ\Ú
J_Y[ÙH›ÝÈ\œ›ÜŠÙ[™\˜]Üˆ]\Ý™H›ÝšYY
NÚYŠ]
]›ÝÈ\œ›ÜŠÙ[™\˜]Üˆ]\Ý™H›ÝšYY
_ZYŠ
^Û]J
K‹ŠOO›™]ÈŒÊÙÜÜ]™KšY]ÐÙ[\ŽšY]Ñ\Ž›‹ÛÜ˜YX[œŸJJJ›Ý]]Ë™ÜÜ]KšY]ÐÙ[\•[šY›Ü›KKšY]Ñ\•[šY›Ü›KKœÛÜ˜YX[[šY›Ü›JNØKœ\Ú
Š_ZYŠŠ^Û]J
K‹ŠOO›™]ÈLÊØÛÝœÜ]™KšY]ÐÙ[\ŽšY]Ñ\Ž›‹ÛÜ˜YX[œŸJJJ‹›Ý]]Ë˜ÛÝœÜ]KšY]ÐÙ[\•[šY›Ü›KKšY]Ñ\•[šY›Ü›KKœÛÜ˜YX[[šY›Ü›JNØKœ\Ú

__JK[œ]ÎžÚ[™^˜Ú[™^KÝ]]ÎžßK[\]N\Ë™^Ü]ÏÙKœ›ÙÜ˜[Q^[\]N™Kœ›ÙÜ˜[U[\]_JKK™Ù[™\˜]Ü”›ÙÜ˜[KœÙ]
‹JJKØš™XÝ˜\ÜÚYÛŠK[šY›Ü›\ËÝ\™Ù]^Y\ŽžÝ˜[YNŒK\™Ù]˜\ÙNžÝ˜[YNŒK\™Ù]ÛÝ[žÝ˜[YNŒ_JNÛ]OZKœ™\\™SX]\šX[

NÜ™]\›ˆK™[ØÜ™Y[”]XY›X]\šX[XKÜ›ÙÜ˜[NšKX]\šX[˜__\Ý]XÞÝ\Ëœ›ÙÜ˜[Q^[\]O[™]ÈÌÊMŠ
K˜ÛÛ\]U]™XÍ•™XÍ[\]J_\Ý]XÞÝ\Ëœ›ÙÜ˜[U[\]O[™]ÈÌÊMŠ
K˜ÛÛ\]U]™XÍ™XÍ[\]J_\Ý]XÞÝ\Ë™Ù[™\˜]Ü”›ÙÜ˜[O[™]ÈÙXZÓX\\Ý]XÞÝ\Ë™[ØÜ™Y[”]XY[™]È×Ê™]ÈÊÝš\ÚX›NˆL_JJ_YÙ[™\˜]JÙÙ[™\˜]ÜŽÛÝ‘Ù[™\˜]ÜŽ›‹˜\ÙNœ‹ÛÝ[šK™[™\™\Ž˜_J^ÚYŠ]\Ë\™Ù]
]›ÝÈ\œ›ÜŠ\™Ù]]\Ý™H[š]X[^™YÚ][œÝ\™QÙ[™\˜]X
NÚYŠŠÚO\Ë›X^Ü]Ê]›ÝÈ\œ›ÜŠ˜\ÙH
ÈÛÝ[^ÙYYÈX^Ü]Ø
NÛ]Ü›ÙÜ˜[N›ËX]\šX[œßO]\Ëœ™\\™T›ÙÜ˜[SX]\šX[
ŠNÛË\]J
NÛ]Ï]\ËœØ]™T™[™\”Ý]JJKSX]˜ÙZ[

ŠÚJKÖŠJ–‹OVŠœÌÙ›ÜŠË[šY›Ü›\Ë\™Ù]˜\ÙK˜[YO\‹Ë[šY›Ü›\Ë\™Ù]ÛÝ[˜[YOZNÜÊ^Û]SX]™›ÛÜŠ‹ÝJNÜË[šY›Ü›\Ë\™Ù]^Y\‹˜[YO]Û]]
KOSX]™›ÛÜŠ
‹[ŠKÖŠKÏSX]›Z[ŠÌX]˜ÙZ[

[ŠKÖŠJNÝ\Ë\™Ù]œØÚ\ÜÛÜ‹œÙ]
K‹ËZJKKœÙ]™[™\•\™Ù]
\Ë\™Ù]
KKž‹™[˜X›YHLKK˜]]ÐÛX\HLKK™[ØÜ™Y[”]XYœ™[™\ŠJKŠÏVŠŠËZJ_\™]\›ˆ\Ëœ™\Ù]™[™\”Ý]JKÊKÛ™^˜\ÙN›_\™\\™QÙ[™\˜]JÜ™[™\™\ŽØÙ[™N›‹[Y\Žœ‹Ø[Y\˜NšKÛÜ˜YX[˜K™[™\”Ú^™N›Ë™]š[Ý\ÎœËÙ[œÝ[˜Ù\Î˜ßJ^Ý\ËšY]ÕÕÛÜ›˜ÛÜJK›X]š^ÛÜ›
KK™Ù]ÛÜ›ÜÚ][ÛŠ\ËšY]ÓÜšYÚ[ŠKK™Ù]ÛÜ›\™XÝ[ÛŠ\ËšY]Ñ\™XÝ[ÛŠKKšY]ÐÙ[\•[šY›Ü›K˜[YK˜ÛÜJ\ËšY]ÓÜšYÚ[ŠKKšY]Ñ\•[šY›Ü›K˜[YK˜ÛÜJ\ËšY]Ñ\™XÝ[ÛŠKKœÛÜ˜YX[[šY›Ü›K˜[YOXK\Ë[YO\‹™Ù][\ÙY

K\Ë™[U[YO\‹™Ù][J
NÛ]V×NÛ‹˜]™\œÙJOOžÙH[œÝ[˜Ù[ÙˆX‰‰ŠZK›^Y\œßK›^Y\œË\Ý
K›^Y\œÊJI‰›œ\Ú
J_JNÛ]O[™]ÈÙ]Û‹˜]™\œÙUš\ÚX›JOOžÚYŠ˜ŠJJ^Û]YKœ\™[Ù›ÜŠÝO[[	‰ˆJ[œÝ[˜Ù[Ùˆ˜ŠNÊ]]œ\™[ÝÏÝK˜Y
J__JNÛ]P\œ˜^K™œ›ÛJJNÙ›ÜŠ]HÙˆ
]ž^ÙK™œ˜[YU\]OËŠÜ™[™\™\ŽØš™XÝ™K[YN\Ë[YK[U[YN\Ë™[U[YKšY]ÕÕÛÜ›\ËšY]ÕÕÛÜ›Ø[Y\˜NšK™[™\”Ú^™N›ËÛØ˜[Y]Î™Ù[™XÙ\Î˜É‰™H[œÝ[˜Ù[Ùˆ˜ØË™Ù]
JN›ÚYJ_XØ]Ú

^ØÛÛœÛÛK™\œ›ÜŠœ˜[YU\]H\œ›Ü˜
KK™Ù[™\˜]Ü]›ÚYK˜ÛÝ‘Ù[™\˜]Ü]›ÚYK™Ù[™\˜]Ü‘\œ›Ü][]V×NÛ‹˜]™\œÙUš\ÚX›JOOžÙH[œÝ[˜Ù[ÙˆX‰‰ŠZK›^Y\œßK›^Y\œË\Ý
K›^Y\œÊJI‰™‹œ\Ú
J_JNÛ]Y‹›X\
OO™K›[TÜ]ÊKÛX^Ü]Î›KX\[™ÎšO]\Ë™Ù[™\˜]SX\[™Ê
KÏ\Ë›X\[™Ëœ™YXÙJ
K
OOŠKœÙ]
››ÙK
KJK™]ÈX\
NÝ\Ë›X\[™ÏV×K\Ë›[TÜ]ÏL™›Ü‘XXÚ

Ø˜\ÙN™KÛÝ[KŠOOžÛ]Y–Û—KOYË™Ù]
ŠNÚI‰šK˜ÛÝ[OO\‹›[TÜ]É‰œ‹\]SX\[™Õ™\œÚ[ÛŠ
NÛ]ÙÙ[™\˜]ÜŽ˜KÛÝ‘Ù[™\˜]ÜŽ›ßO\ŽÚYŠ
_ÊI‰Œ
^Û]Ý™\œÚ[ÛŽ›‹X\[™Õ™\œÚ[ÛŽš_O\ŽÝ\Ë›X\[™Ëœ\Ú
Û›ÙNœ‹Ù[™\˜]ÜŽ˜KÛÝ‘Ù[™\˜]ÜŽ›Ë™\œÚ[ÛŽ›‹X\[™Õ™\œÚ[ÛŽšK˜\ÙN™KÛÝ[JK\Ë›[TÜ]ÏSX]›X^
\Ë›[TÜ]ËJÝ
__JNÛ]ÜÜ]Õ\]Y—ËX\[™Õ\]YŸO\Ë˜ÚXÚÕ™\œÚ[ÛœÊ\Ë›X\[™ÊNÜ™]\›ˆ\Ë™\œÚ[Û\Ë™\œÚ[ÛŠÈ
ÈHWË\Ë›X\[™Õ™\œÚ[Û\Ë›X\[™Õ™\œÚ[ÛŠÈ
ÈH]‹ÜØ[YSX\[™Îˆ]‹™\œÚ[ÛŽ\Ë™\œÚ[Û‹X\[™Õ™\œÚ[ÛŽ\Ë›X\[™Õ™\œÚ[Û‹š\ÚX›QÙ[™\˜]ÜœÎ™‹Ù[™\˜]NŠ
OOžÝ\Ë™[œÝ\™QÙ[™\˜]JÛX^Ü]Î›_JNÙ›ÜŠ]Û›ÙN™K˜\ÙN›‹ÛÝ[œŸ[Ùˆ\Ë›X\[™Ê^Û]ÙÙ[™\˜]ÜŽšKÛÝ‘Ù[™\˜]ÜŽ˜_OYNÊ_JI‰œŒ	‰\Ë™Ù[™\˜]JÙÙ[™\˜]ÜŽšKÛÝ‘Ù[™\˜]ÜŽ˜K˜\ÙN›‹ÛÝ[œ‹™[™\™\ŽJ__K™XY˜XÚÎ˜\Þ[˜Ê
OOžÛ]O]\Ë™Ù]^\™\Ê
NÝ\Ëœ™XY˜XÚÔÜ]Ë›[™ÝOOL	‰Š\Ëœ™XY˜XÚÔÜ]ÏVÛ™]ÈLÊÝ˜[YN™VÌKÙ^N˜^Ü]ØJK™]ÈLÊÝ˜[YN™VÌWKÙ^N˜^Ü]ØJWJK\Ëœ™XY˜XÚÔÜ]ÖÌK˜[YOYVÌK\Ëœ™XY˜XÚÔÜ]ÖÌWK˜[YOYVÌWK\Ëœ™XY˜XÚß[™]ÈÍŠÜ™[™\™\ŽJNÛ]]\Ëœ™XY˜XÚË]\Ë™^Ü]ÏÎO[‹™[œÝ\™PY™™\Š\Ë›[TÜ]Êœ‹™]ÈZ[Ì\œ˜^JKO]ŠÚ[™^˜[KÜ™Ø˜N˜™XÍK
Ú[™^™_JOOŠÜ™Ø˜N›™]ÈJÚ[•\\ÎžÚ[™^˜[^Ü]ÌN˜\Ø[\\Œ‘\œ˜^X^Ü]ÌŽ˜\Ø[\\Œ‘\œ˜^XKÝ]\\ÎžÜ™Ø˜N˜™XÍK[œ]ÎžÚ[™^™K^Ü]ÌN\Ëœ™XY˜XÚÔÜ]ÖÌK^Ü]ÌŽ\Ëœ™XY˜XÚÔÜ]ÖÌW_KÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOO\Ë™^Ü]ÏÚ]Šˆ[[™^]ŽH	ÙKš[™^HˆÎÂˆ]™XÌÈÛÛÜ™HÜ]^ÛÛÜ™
[™^]Ž
NÂˆ]™XÍXÚÙY]NÂˆYˆ

	ÙKš[™^H	ˆ
HOH
HÂˆXÚÙY]HH^[™]Ú
	ÙK™^Ü]Ì_KÛÛÜ™
NÂˆH[ÙHÂˆXÚÙY]HH^[™]Ú
	ÙK™^Ü]ÌŸKÛÛÜ™
NÂˆB‚ˆ[[™^[ÙH	ÙKš[™^H	ˆÎÂˆZ[]HH
[™^[ÙOH
HÈXÚÙY]Kžˆˆ
[™^[ÙOHJHÈXÚÙY]KžBˆˆ
[™^[ÙOHŠHÈXÚÙY]Kž‚ˆˆXÚÙY]KÎÂˆ	Ýœ™Ø˜NHHZ[Õ™XÍ
]JNÂˆ
Nš]Šˆ[[™^]H	ÙKš[™^HˆŽÂˆ]™XÌÈÛÛÜ™HÜ]^ÛÛÜ™
[™^]
NÂˆ]™XÍXÚÙY]HH^[™]Ú
	ÙK™^Ü]Ì_KÛÛÜ™
NÂ‚ˆ[[™^[ÙH	ÙKš[™^H	ˆÎÂˆZ[]HH
[™^[ÙOH
HÈXÚÙY]Kžˆˆ
[™^[ÙOHJHÈXÚÙY]KžBˆˆ
[™^[ÙOHŠHÈXÚÙY]Kž‚ˆˆXÚÙY]KÎÂˆ	Ýœ™Ø˜NHHZ[Õ™XÍ
]JNÂˆ
_JK›Ý]]Ëœ™Ø˜NJJNÜ™]\›ˆ]ØZ]‹œ™[™\”™XY˜XÚÊÜ™XY\Ž˜KÛÝ[\Ë›[TÜ]Êœ‹™[™\™\Ž™XY˜XÚÎš_J___XÚXÚÕ™\œÚ[ÛœÊJ^ÚYŠ\Ë›X\[™Ë›[™ÝOOYK›[™Ý
\™]\›žÜÜ]Õ\]YˆLX\[™Õ\]YˆLNÛ]]\Ë›X\[™ËœÛÛYJ
ŠOOžÛ]YVÛ—NÜ™]\›ˆ››ÙHOO\‹››Ù_˜˜\ÙHOO\‹˜˜\Ù_˜ÛÝ[OO\‹˜ÛÝ[›X\[™Õ™\œÚ[ÛˆOO\‹›X\[™Õ™\œÚ[ÛŸJNÜ™]\›ˆÞÜÜ]Õ\]YˆLX\[™Õ\]YˆLNžÜÜ]Õ\]Y\Ë›X\[™ËœÛÛYJ
ŠOO™\œÚ[ÛˆOOYVÛ—K™\œÚ[ÛŠKX\[™Õ\]Y_[X\[™ÐÚ[™ÙY

^Ü™]\›ˆ\Ë›X\[™ËœÛÛYJ
Û›ÙN™KX\[™Õ™\œÚ[ÛŽJOO™K›X\[™Õ™\œÚ[ÛˆOO]
__KNXÛ\ÜÈ^[™È^ØÛÛœÝXÝÜŠ
^ÜÝ\\Š
K\ËœÙ]]šX]JÜÚ][Û˜™]ÈJÎÊJK\ËœÙ][™^
™]ÈJÎJJ__KÎ[™]È›Ø]Ì\œ˜^JËLKLKKLKKKLKKJKÎ[™]ÈZ[M\œ˜^JÌK‹‹×JKÎXÛ\ÜÈH^[™È\ÞØÛÛœÝXÝÜŠ
^ÚYŠ]
]›ÝÈ\œ›ÜŠÜ\šÔ™[™\™\ˆÜ[ÛœÈ\™H™\]Z\™Y
NÚYŠ]œ™[™\™\Š]›ÝÈ\œ›ÜŠ™[™\™\ˆ\È™\]Z\™Y[ˆÜ\šÔ™[™\™\ˆÜ[ÛœØ
NÛ]YK›XZÙU[šY›Ü›\Ê
NÓØš™XÝ˜\ÜÚYÛŠ‹™^˜U[šY›Ü›\ÏÏÞßJNÛ][MŠ
KO]œ™[][\YY[OÏÈLO[™]ÈNÏ[™]ÈXÊÙÛÛ™\œÚ[ÛŽ—Ý™\^ÚY\Ž™\^ÚY\ÏÜ‹œÜ]™\^œ˜YÛY[ÚY\Ž™œ˜YÛY[ÚY\ÏÜ‹œÜ]œ˜YÛY[[šY›Ü›\Î›‹™[][\YY[NšK˜[œÜ\™[˜[œÜ\™[ÏÈL\\Ý™\\ÝÏÈL\Üš]N™\Üš]OÏÈLKÚYNŒ‹[ÝÓÝ™\œšYNˆL_JNÜÝ\\ŠKÊK\Ëœ™[™\”Ú^™O[™]ÈË\Ë›\Ýœ˜[YOKLK\Ë\]U[Y[Ý]Y]›ÚY\Ë›Ü™\š[™Õ^\™O[[\Ë›X^Ü]ÏL\Ë˜XÝ]™TÜ]ÏL\Ë˜XØÝ[][]ÜœÏV×K\Ëš\Ñ\ÜÜÙYHLK\ËœÛÜ[™ÏHLK\ËœÛÜ\OHLK\Ë›]\ÝX\[™Õ™\œÚ[ÛKLK\Ë›\ÝÛÜ[YOL\ËœÛÜÛÜšÙ\[[\ËœÛÜ[Y[Ý]Y]›ÚY\ËœÛÜYÙ[\[™]ÈÊ
KœÙ]ØØ[\ŠLKÌ
K\ËœÛÜY\[™]ÈÊ
KœÙ]ØØ[\Š
K\Ëœ™XY˜XÚÌÌ[™]ÈZ[Ì\œ˜^K\Ëš[š]Ø]ÚY[™]ÈÙXZÔÙ]\Ë›\ÝÙ˜^XØ\Ý[YOL\Ë›ÙÛÜšÙ\[[\Ë›ÙY\Ú\ÏV×K\Ë›Ù\OHLK\Ë›ÙYÏ[™]ÈX\\Ë›ÙYÔÜ]Ï[™]ÈX\\Ë›Ù[š]]Y]YOV×K\Ë›Ù[š]˜Z[Y[™]ÈÙXZÔÙ]\Ë›Ù[œÝ[˜Ù\Ï[™]ÈX\\Ë›Ù\]\ÏV×K\Ë›\Ý˜]™\œÙU[YOL\ËœYÙ\’YL\ËœÝ\\–OLK\Ë™›\ÚY\‘Ù[™\˜]OHLK\Ë™›\ÚY\”™XYHLK\Ëœ™XY]\ÙOLK\ËœÛÜ]\ÙOL\ËœÛÜ[^OL\ËœYÙTÚ^™UØ\›š[™ÏHLK\Ë›X]\šX[[Ë\Ë[šY›Ü›\Ï[‹\Ë™œ\Ý[PÝ[YHLK\Ëœ™[™\™\]œ™[™\™\‹\Ë›Û‘\O]›Û‘\K\Ë™\OHL\Ë˜]]Õ\]O]˜]]Õ\]OÏÈL\Ëœ™U\]O]œ™U\]OÏÈL\Ë›X^Ý]]›X^Ý]ÏÓX]œÜ\

K\Ë›Z[”^[˜Y]\Ï]›Z[”^[˜Y]\ÏÏÌ\Ë›X^^[˜Y]\Ï]›X^^[˜Y]\ÏÏÍLL‹\Ë˜XØÝ[Q^Ü]Ï]˜XØÝ[Q^Ü]ÏÏÈLK\Ë˜ÛÝ”Ü]Ï]˜ÛÝ”Ü]ÏÏÈLK\Ë›Z[[O]›Z[[OÏÌKÌMJ‹K\Ë™[˜X›L‘ÔÏ]™[˜X›L‘ÔÏÏÈLK\Ëœ™P›\[[Ý[]œ™P›\[[Ý[ÏÌ\Ë˜›\[[Ý[]˜›\[[Ý[ÏËŒË\Ë™›ØØ[\Ý[˜ÙO]™›ØØ[\Ý[˜ÙOÏÌ\Ë˜\\\™P[™ÛO]˜\\\™P[™ÛOÏÌ\Ë™˜[Ù™]™˜[Ù™ÏÌK\Ë˜Û\O]˜Û\OÏÌK\Ë™›ØØ[Y\ÝY[]™›ØØ[Y\ÝY[ÏÌK\ËœÛÜ˜YX[]œÛÜ˜YX[ÏÈL\Ë›Z[”ÛÜ[\˜[\Ï]›Z[”ÛÜ[\˜[\ÏÏÌ\Ë™[˜X›SÙ]™[˜X›SÙÏÈL\Ë™[˜X›Qš]™SÙ]™[˜X›Qš]™SÙÏÝ\Ë™[˜X›SÙ\Ë™[˜X›SÙ™]Ú[™Ï]™[˜X›SÙ™]Ú[™ÏÏÈL\Ë›ÙÜ]ÛÝ[]›ÙÜ]ÛÝ[\Ë›ÙÜ]ØØ[O]›ÙÜ]ØØ[OÏÌK\Ë›Ù™[™\”ØØ[O]›Ù™[™\”ØØ[OÏÌK\Ë›Ù[™›]O]›Ù[™›]OÏÈLK\Ë›Ù˜]™\œÙS[ÙO]›Ù˜]™\œÙS[ÙOÏØÝ[™\™\ËœYÙY^Ü]Ï]œYÙY^Ü]ÏÏÈLNÛ]Ï]J
OÛžJ
OÎMŽŒLŽŒMŽÝ\Ë›X^YÙYÜ]Ï]›X^YÙYÜ]ÏÏÜÊMLÍ‹\Ë›[SÙ™]Ú\œÏ]›[SÙ™]Ú\œÏÏÌË\Ë›ÙÛX[\[Y[Ý]\Ï]›ÙÛX[\[Y[Ý]\ÏÏÌÙLË\Ë˜™Z[™›Ý™X]O]˜™Z[™›Ý™X]OÏËŒ‹\Ë˜ÛÛ™Q›ÝŒ]˜ÛÛ™Q›ÝŒÏÎL\Ë˜ÛÛ™Q›Ý]˜ÛÛ™Q›ÝÏÌLŒ\Ë˜ÛÛ™Q›Ý™X]O]˜ÛÛ™Q›Ý™X]OÏË\Ë›Ù˜^XØ\Ý]›Ù˜^XØ\ÝOO]›ÚYÝJ
OÌYMŒYLÎ›Ù˜^XØ\Ý\Ë›Ù˜^XØ\Ý[\˜[\Ï]›Ù˜^XØ\Ý[\˜[\ÏÏÍL\Ë[Y\][Y\ÏÛ™]ÈÝK\Ë›ÝÛœÕ[Y\HH][Y\ŽÛ]Ï^Ù^Ü]Î\Ë˜XØÝ[Q^Ü]ËÛÝ”Ü]Î\Ë˜ÛÝ”Ü]ßNÝ\Ë™\Ü^O[™]ÈN
ÊK\Ë˜Ý\œ™[]\Ë™\Ü^K\Ë˜XØÝ[][]ÜœËœ\Ú
™]ÈN
ÊJK\Ë˜XØÝ[][]ÜœËœ\Ú
™]ÈN
ÊJNÛ]]\Ëœ™[™\™\‹™Ù]ÛÛ^

K™Ù]^[œÚ[ÛŠÑP‘ÓÜ›Ý›ÚÚ[™×Ý™\^
NÚYŠ	‰›œ›Ý›ÚÚ[™Õ™\^ÑP‘Ó
‘’T”ÕÕ‘T•VÐÓÓ•‘S•SÓ—ÕÑP‘Ó
K\™Ù]
^Û]ÝÚY™KZYÚ›‹ÝX›PY™™\Žœ‹Ý\\–NšK‹‹˜_O]\™Ù]ÏSX]›X^
KX]›Z[ŠOÏÌJJNÚYŠJ›ÏŽNLŸŠ›ÏŽNLŠ]›ÝÈ\œ›ÜŠ\™Ù]Ú^™HÛÈ\™ÙX
NÝ\ËœÝ\\–O[ÎÛ]ÏYJ›ËÏ[Š›Ë^Ù›Ü›X]‘\N™‹ÛÛÜ”ÜXÙN™‹‹˜_NÝ\Ë\™Ù][™]ÈœŠËË
K‰‰Š\Ë˜˜XÚÕ\™Ù][™]ÈœŠËË
J__\Ý]XÈXZÙU[šY›Ü›\Ê
^Ü™]\›žÜ™[™\”Ú^™NžÝ˜[YN›™]ÈßK™X\ŽžÝ˜[YN‹Œ_K˜\ŽžÝ˜[YNŒYLßK™[™\•ÕšY]Ô]X]žÝ˜[YN›™]È›ŸK™[™\•ÕšY]ÔÜÎžÝ˜[YN›™]ÈßK™[™\•ÕšY]Ð˜\Ú\ÎžÝ˜[YN›™]ÈßK™[™\•ÕšY]ÓÙ™œÙ]žÝ˜[YN›™]ÈßKX^Ý]ŽžÝ˜[YNŒ_KZ[”^[˜Y]\ÎžÝ˜[YNŒKX^^[˜Y]\ÎžÝ˜[YNLLŸKZ[[NžÝ˜[YNŒKÌMJ‹_K[˜X›L‘ÔÎžÝ˜[YNˆL_KÙ[™›]NžÝ˜[YNˆL_K™P›\[[Ý[žÝ˜[YNŒK›\[[Ý[žÝ˜[YN‹ŒßK›ØØ[\Ý[˜ÙNžÝ˜[YNŒK\\\™P[™ÛNžÝ˜[YNŒK˜[Ù™ŽžÝ˜[YNŒ_KÛ\NžÝ˜[YNŒKK›ØØ[Y\ÝY[žÝ˜[YNŒ_K[˜ÛÙS[™X\ŽžÝ˜[YNˆL_KÜ™\š[™ÎžÝ\N˜˜[YN™K™[\SÜ™\š[™ßK[˜X›Q^Ü]ÎžÝ˜[YNˆL_K[˜X›PÛÝ”Ü]ÎžÝ˜[YNˆL_K^Ü]ÎžÝ\N˜˜[YNšN™[\U^\™_K^Ü]ÌŽžÝ\N˜˜[YNšN™[\U^\™_K[YNžÝ˜[YNŒK[U[YNžÝ˜[YNŒKXYÑ›YÎžÝ˜[YNˆL___Y\ÜÜÙJ
^Ý\Ëš\Ñ\ÜÜÙYHLÝ\\‹™\ÜÜÙOËŠ
K\Ë\]U[Y[Ý]YOO]›ÚY	‰ŠÛX\•[Y[Ý]
\Ë\]U[Y[Ý]Y
K\Ë\]U[Y[Ý]Y]›ÚY
K\ËœÛÜ[Y[Ý]YOO]›ÚY	‰ŠÛX\•[Y[Ý]
\ËœÛÜ[Y[Ý]Y
K\ËœÛÜ[Y[Ý]Y]›ÚY
K\Ë™Ù[ÛY]žK™\ÜÜÙJ
K\Ë›X]\šX[™\ÜÜÙJ
K\Ë\™Ù]	‰J\Ë\™Ù]™\ÜÜÙJ
K›ÚY
K\Ë˜˜XÚÕ\™Ù]	‰J\Ë˜˜XÚÕ\™Ù]™\ÜÜÙJ
K›ÚY
K\Ë›Ü™\š[™Õ^\™I‰J\Ë›Ü™\š[™Õ^\™K™\ÜÜÙJ
K[
NÛ]O[™]ÈÙ]ÙK˜Y
\Ë™\Ü^JKK˜Y
\Ë˜Ý\œ™[
NÙ›ÜŠ]Ùˆ\Ë˜XØÝ[][]ÜœÊYK˜Y

NÙ›ÜŠ]ÙˆJ]™\ÜÜÙJ
NÙ›ÜŠ]HÙˆ\Ë›Ù[œÝ[˜Ù\Ë˜[Y\Ê
JYK^\™K™\ÜÜÙJ
NÝ\Ë›Ù[œÝ[˜Ù\Ë˜ÛX\Š
K\ËœÛÜÛÜšÙ\‰‰J\ËœÛÜÛÜšÙ\‹™\ÜÜÙJ
K[
K\Ë›ÙÛÜšÙ\‰‰J\Ë›ÙÛÜšÙ\‹™\ÜÜÙJ
K[
K\ËœYÙ\‰‰J\ËœYÙ\‹™\ÜÜÙJ
K›ÚY
_Y›Ü\œ›Ü’Y‘\ÜÜÙY
J^ÚYŠ]\Ëš\Ñ\ÜÜÙY
]›ÝÈ_\Ù]\J
^È]\Ëš\Ñ\ÜÜÙY	‰ˆ]\Ë™\I‰Š\Ë™\OHL\Ë›Û‘\OËŠ
J_[Û™Y›Ü™T™[™\Š‹Š^Û]OYKœÜ\šÓÝ™\œšYOÏÝ\ËO]š[™›Ëœ™[™\‹™œ˜[YKÏXHOOZK›\Ýœ˜[YNÚYŠK›\Ýœ˜[YOXKK˜]]Õ\]I‰›Ê^Û]OZKœ™U\]I‰ˆ]ž‹š\Ô™\Ù[[™ËO]ž‹š\Ô™\Ù[[™ÏÝž‹™Ù]Ø[Y\˜J
NœŽÙOÚK\]R[\›˜[
ÜØÙ[™N›‹Ø[Y\˜N˜K]]Õ\]NˆLJK˜Ø]Ú
OOšK™›Ü\œ›Ü’Y‘\ÜÜÙY
JJNšK\]U[Y[Ý]YOO]›ÚY	‰ŠK\]U[Y[Ý]Y\Ù][Y[Ý]


OOžÚK\]U[Y[Ý]Y]›ÚYK\]R[\›˜[
ÜØÙ[™N›‹Ø[Y\˜N˜K]]Õ\]NˆLJK˜Ø]Ú
OOšK™›Ü\œ›Ü’Y‘\ÜÜÙY
JJ_KJJ_[]Ï]™Ù]™[™\•\™Ù]

KÏY[˜Ý[ÛŠJ^Ü™]\›ˆOËš\Ö”™[™\•\™Ù]JÊK\‹šY]ÜÜÏÝ™Ù]Ý\œ™[šY]ÜÜ
™]ÈŠNÚYŠžŒI‰›ÏŒJZKœ™[™\”Ú^™KœÙ]
ž‹ÊNÙ[ÙHYŠÊ^ÚYŠKœ™[™\”Ú^™KœÙ]
ËÚYËšZYÚ
KÉ‰šKœ™[™\”Ú^™KžOOLI‰šKœ™[™\”Ú^™KžOOOLJ^Û]O]ž‹™Ù]Ù\ÜÚ[ÛŠ
OËœ™[™\”Ý]K˜˜\ÙS^Y\ŽÙI‰ŠKœ™[™\”Ú^™KžYK™œ˜[YXY™™\•ÚYKœ™[™\”Ú^™KžOYK™œ˜[YXY™™\’ZYÚ
__Y[ÙH™Ù]˜]Ú[™ÐY™™\”Ú^™JKœ™[™\”Ú^™JNÝ\Ë[šY›Ü›\Ëœ™[™\”Ú^™K˜[YK˜ÛÜJKœ™[™\”Ú^™JK\Ë[šY›Ü›\Ë›™X\‹˜[YO\‹›™X\‹\Ë[šY›Ü›\Ë™˜\‹˜[YO\‹™˜\ŽÛ]O]\Ë™Ù[ÛY]žNÝKš[œÝ[˜ÙPÛÝ[ZK˜XÝ]™TÜ]ÎÛ][™]ÈÜŽÚK™\Ü^K™^Ü]ß›XZÙU˜[œÛ][ÛŠK™\Ü^KšY]ÓÜšYÚ[ŠNÛ]\‹›X]š^ÛÜ›˜ÛÛ™J
Kš[™\

K›][\J
NÙ‹™XÛÛ\ÜÙJ\Ë[šY›Ü›\Ëœ™[™\•ÕšY]ÔÜË˜[YK\Ë[šY›Ü›\Ëœ™[™\•ÕšY]Ô]X]˜[YK™]ÈÊK\Ë[šY›Ü›\Ëœ™[™\•ÕšY]Ð˜\Ú\Ë˜[YKœÙ]œ›ÛSX]š^
ŠK\Ë[šY›Ü›\Ë›X^Ý]‹˜[YOZK›X^Ý]‹\Ë[šY›Ü›\Ë›Z[”^[˜Y]\Ë˜[YOZK›Z[”^[˜Y]\Ë\Ë[šY›Ü›\Ë›X^^[˜Y]\Ë˜[YOZK›X^^[˜Y]\Ë\Ë[šY›Ü›\Ë›Z[[K˜[YOZK›Z[[K\Ë[šY›Ü›\Ë™[˜X›L‘ÔË˜[YOZK™[˜X›L‘ÔË\Ë[šY›Ü›\Ë›Ù[™›]K˜[YOZK›Ù[™›]K\Ë[šY›Ü›\Ëœ™P›\[[Ý[˜[YOZKœ™P›\[[Ý[\Ë[šY›Ü›\Ë˜›\[[Ý[˜[YOZK˜›\[[Ý[\Ë[šY›Ü›\Ë™›ØØ[\Ý[˜ÙK˜[YOZK™›ØØ[\Ý[˜ÙK\Ë[šY›Ü›\Ë˜\\\™P[™ÛK˜[YOZK˜\\\™P[™ÛK\Ë[šY›Ü›\Ë™˜[Ù™‹˜[YOZK™˜[Ù™‹\Ë[šY›Ü›\Ë˜Û\K˜[YOZK˜Û\K\Ë[šY›Ü›\Ë™›ØØ[Y\ÝY[˜[YOZK™›ØØ[Y\ÝY[Û]\ÏOO[[Ý›Ý]]ÛÛÜ”ÜXÙN˜ÏÜË^\™K˜ÛÛÜ”ÜXÙNœKÛÜšÚ[™ÐÛÛÜ”ÜXÙNÚYŠ\Ë[šY›Ü›\Ë™[˜ÛÙS[™X\‹˜[YO\OOY\Ë[šY›Ü›\Ë›Ü™\š[™Ë˜[YOZK›Ü™\š[™Õ^\™OÏÙK™[\SÜ™\š[™Ë\Ë[šY›Ü›\Ë™[˜X›Q^Ü]Ë˜[YOZK™\Ü^K™^Ü]Ë\Ë[šY›Ü›\Ë™[˜X›PÛÝ”Ü]Ë˜[YOZK™\Ü^K˜ÛÝ”Ü]ËK™\Ü^K™^Ü]Ê^Û]OZK™\Ü^K™Ù]^\™\Ê
NÝ\Ë[šY›Ü›\Ë™^Ü]Ë˜[YOYVÌK\Ë[šY›Ü›\Ë™^Ü]Ì‹˜[YOYVÌW_Y[Ù^Û]OZK™\Ü^K™Ù]^\™\Ê
NÝ\Ë[šY›Ü›\Ë™^Ü]Ë˜[YOYVÌK\Ë[šY›Ü›\Ë™^Ü]Ì‹˜[YOYVÌ_]\Ë[šY›Ü›\Ë[YK˜[YOZK™\Ü^K[YK\Ë[šY›Ü›\Ë™[U[YK˜[YOZK™\Ü^K™[U[YK\Ë[šY›Ü›\Ë™XYÑ›YË˜[YO\\™›Ü›X[˜ÙK››ÝÊ
KÌYLÉLKK™\OHL_XÛX\”Ü]Ê
^Ý\Ë˜XÝ]™TÜ]ÏL\Ë™\Ü^K›[TÜ]ÏL\ËœÙ]\J
_X\Þ[˜È\]JÜØÙ[™N™KØ[Y\˜NJ^Ø]ØZ]\Ë\]R[\›˜[
ÜØÙ[™N™KØ[Y\˜N]]Õ\]NˆL_J_X\Þ[˜È\]R[\›˜[
ÜØÙ[™N™KØ[Y\˜N]]Õ\]N›ŸJ^ÚYŠ\Ëš\Ñ\ÜÜÙY
\™]\›ŽÛ]]\Ëœ™[™\™\ŽÝ\Ë›ÝÛœÕ[Y\‰‰\Ë[Y\‹\]J
NÛ]O]™Ù]ÛÜ›ÜÚ][ÛŠ™]ÈÊKO]™Ù]ÛÜ›\™XÝ[ÛŠ™]ÈÊKÏZK™\Ý[˜ÙUÊ\ËœÛÜYÙ[\ŠO‹Œ_K™Ý
\ËœÛÜY\ŠOŽNNKÏ]\Ë˜XØÝ[][]ÜœËœÜ

NÚYŠ\Ê]›ÝÈ\œ›ÜŠ›È™^XØÝ[][]Ü˜
NÚYŠÏOO]\Ë˜Ý\œ™[
]›ÝÈ\œ›ÜŠ™^XØÝ[][]Üˆ\ÈHØ[YH\ÈHÝ\œ™[XØÝ[][]Ü˜
NÛ]Ý™\œÚ[ÛŽ˜ËX\[™Õ™\œÚ[ÛŽ›š\ÚX›QÙ[™\˜]ÜœÎKÙ[™\˜]N™O\Ëœ™\\™QÙ[™\˜]JÜ™[™\™\Žœ‹ØÙ[™N™K[Y\Ž\Ë[Y\‹Ø[Y\˜NÛÜ˜YX[\ËœÛÜ˜YX[ÏÈL™[™\”Ú^™N\Ëœ™[™\”Ú^™K™]š[Ý\Î\Ë˜Ý\œ™[Ù[œÝ[˜Ù\Î\Ë™[˜X›SÙÝ\Ë›Ù[œÝ[˜Ù\Î›ÚYJNÙ›ÜŠ]HÙˆJZYŠH[œÝ[˜Ù[Ùˆ˜‰‰ˆYKš\Ò[š]X[^™Y	‰ˆ]\Ëš[š]Ø]ÚYš\ÊJJ^Ý\Ëš[š]Ø]ÚY˜Y
JNÛ]J
OOžÙKœ™[[Ý™Q]™[\Ý[™\Š[š]X[^™Y
K\Ëš[š]Ø]ÚY™[]JJK\ËœÙ]\J
_NÙK˜Y]™[\Ý[™\Š[š]X[^™Y
_[]HL[ßÈOO]\Ë˜Ý\œ™[™\œÚ[Û‹O[OO]\Ë™\Ü^K›X\[™Õ™\œÚ[ÛŽÝ\Ë›]\ÝX\[™Õ™\œÚ[Û[‰‰ˆ\	‰ŠHLJKI‰\ËœÛÜ[™É‰ŠHLJKÊ

K\Ë™›\ÚY\‘Ù[™\˜]I‰œ‹™Ù]ÛÛ^

K™›\Ú

K\Ë™\Ü^K›X\[™Õ™\œÚ[ÛOO\Ë›X\[™Õ™\œÚ[ÛÊ\Ë˜XØÝ[][]ÜœËœ\Ú
\Ë™\Ü^JK\Ë™\Ü^O\ÊN\Ë™\Ü^HOO]\Ë˜Ý\œ™[	‰\Ë˜XØÝ[][]ÜœËœ\Ú
\Ë˜Ý\œ™[
K\Ë˜Ý\œ™[\Ë\ËœÛÜ\OHL\ËœÙ]\J
JN\Ë˜XØÝ[][]ÜœËœ\Ú
ÊK\Ë™[˜X›Qš]™SÙ	‰\Ë™š]™SÙ
Ýš\ÚX›QÙ[™\˜]ÜœÎKØ[Y\˜NØÙ[™N™_JK]ØZ]\Ë™š]™TÛÜ

_X\Þ[˜Èš]™TÛÜ

^ÚYŠ\Ëš\Ñ\ÜÜÙY\ËœÛÜ[™ß]\ËœÛÜ\_\Ë›]\ÝX\[™Õ™\œÚ[ÛˆOO]\Ë˜Ý\œ™[›X\[™Õ™\œÚ[ÛŸ\Ë˜Ý\œ™[›X\[™ÐÚ[™ÙY

J\™]\›ŽÝ\ËœÛÜ[Y[Ý]YOO]›ÚY	‰ŠÛX\•[Y[Ý]
\ËœÛÜ[Y[Ý]Y
K\ËœÛÜ[Y[Ý]Y]›ÚY
NÛ]O\\™›Ü›X[˜ÙK››ÝÊ
K]\Ë›\ÝÛÜ[YOÝ\Ë›\ÝÛÜ[YJÝ\Ë›Z[”ÛÜ[\˜[\Î™NÚYŠO
^Ý\ËœÛÜ[Y[Ý]Y\Ù][Y[Ý]


OOžÝ\ËœÛÜ[Y[Ý]Y]›ÚY\Ë™š]™TÛÜ

K˜Ø]Ú
OO\Ë™›Ü\œ›Ü’Y‘\ÜÜÙY
JJ_KYJNÜ™]\›ŸZYŠ\ËœÛÜ[™ÏHL\ËœÛÜ\OHLK\Ë›\ÝÛÜ[YOYK\Ëœ™XY]\ÙOŒ	‰˜]ØZ]™]È›ÛZ\ÙJOOœÙ][Y[Ý]
K\Ëœ™XY]\ÙJJK\Ëš\Ñ\ÜÜÙY
\™]\›ŽÛ]]\Ë˜Ý\œ™[Ý\ËœÛÜYÙ[\‹˜ÛÜJ‹šY]ÓÜšYÚ[ŠK\ËœÛÜY\‹˜ÛÜJ‹šY]Ñ\™XÝ[ÛŠNÛ]Û[TÜ]Îœ‹X^Ü]Îš_O[‹OSX]›X^
KX]˜ÙZ[
KÌMŒÎ
JKÏXJŒMŒÎÝ\Ë›X^Ü]ÏSX]›X^
\Ë›X^Ü]ËÊNÛ]Ï[™]ÈZ[Ì\œ˜^J\Ë›X^Ü]ÊKÏ]Í‹™[œÝ\™PY™™\ŠK\Ëœ™XY˜XÚÌÌŠNÚYŠ\Ëœ™XY˜XÚÌÌXË]ØZ]\Ëœ™XY˜XÚÑ\
ØÝ\œ™[›‹™[™\™\Ž\Ëœ™[™\™\‹[TÜ]Îœ‹™XY˜XÚÎ˜ßJK\ËœÛÜ]\ÙOŒ	‰˜]ØZ]™]È›ÛZ\ÙJOOœÙ][Y[Ý]
K\ËœÛÜ]\ÙJJK\Ëš\Ñ\ÜÜÙY
\™]\›ŽÝ\ËœÛÜÛÜšÙ\Ÿ[™]ÈŒŽÛ]X]ØZ]\ËœÛÜÛÜšÙ\‹˜Ø[
ÛÜÜ]ÌÌ˜Û[TÜ]Îœ‹™XY˜XÚÎ˜ËÜ™\š[™ÎœßJNÚYŠ\ËœÛÜ[^OŒ	‰˜]ØZ]™]È›ÛZ\ÙJOOœÙ][Y[Ý]
K\ËœÛÜ[^JJK]\Ëš\Ñ\ÜÜÙY
^ÚYŠ\Ëœ™XY˜XÚÌÌ[œ™XY˜XÚË\Ë˜XÝ]™TÜ]Ï[˜XÝ]™TÜ]Ë\Ë›Ü™\š[™Õ^\™I‰˜O\Ë›Ü™\š[™Õ^\™Kš[XYÙKšZYÚ	‰Š\Ë›Ü™\š[™Õ^\™K™\ÜÜÙJ
K\Ë›Ü™\š[™Õ^\™O[[
K\Ë›Ü™\š[™Õ^\™J^Û]O]\Ëœ™[™\™\ŽÙKœ›Ü\Y\Ëš\Ê\Ë›Ü™\š[™Õ^\™JOÛÞJK\Ë›Ü™\š[™Õ^\™KM‹K›Ü™\š[™ÊN\Ë›Ü™\š[™Õ^\™K›™YYÕ\]OHLY[Ù^Û]O[™]ÈÊ›Ü™\š[™ËM‹KKÊNÙKš[\›˜[›Ü›X]X‘ÐLÌ•RXK›™YYÕ\]OHL\Ë›Ü™\š[™Õ^\™OY_]\Ë˜Ý\œ™[›X\[™Õ™\œÚ[ÛOO[‹›X\[™Õ™\œÚ[Û‰‰\Ë˜Ý\œ™[›X\[™Õ™\œÚ[ÛˆOO]\Ë™\Ü^K›X\[™Õ™\œÚ[Û‰‰Š\Ë˜XØÝ[][]ÜœËœ\Ú
\Ë™\Ü^JK\Ë™\Ü^O]\Ë˜Ý\œ™[
K\ËœÛÜ[™ÏHLK\ËœÙ]\J
K\Ë™š]™TÛÜ

K˜Ø]Ú
OO\Ë™›Ü\œ›Ü’Y‘\ÜÜÙY
JJ__Y[œÝ\™SÙÛÜšÙ\Š
^Ü™]\›ˆ\Ë›ÙÛÜšÙ\Ÿ[™]ÈŒ‹\Ë›ÙÛÜšÙ\ŸYY˜][Ü]\™Ù]

^Ü™]\›ˆ˜]šYØ]Ü‹ž‰‰‹ÓØÝ[\ËË\Ý
˜]šYØ]Ü‹\Ù\YÙ[
OÍYMN›˜]šYØ]Ü‹ž‰‰›žJ
I‰‹ÔØY˜\šKË\Ý
˜]šYØ]Ü‹\Ù\YÙ[
I‰J
OÍÍYM‹Ð[™›ÚYË\Ý
˜]šYØ]Ü‹\Ù\YÙ[
_Õ^™[‹Ë\Ý
˜]šYØ]Ü‹\Ù\YÙ[
OÌYMŽ›žJ
OÌMYMNŒYM_Yš]™SÙ
Ýš\ÚX›QÙ[™\˜]ÜœÎ™KØ[Y\˜NØÙ[™N›ŸJ^Û]]\Ë™Y˜][Ü]\™Ù]

KOJ\Ë›ÙÜ]ÛÝ[ÏÜŠJ\Ë›ÙÜ]ØØ[KOLÚYŠ[œÝ[˜Ù[Ùˆ[
XOLŠŠKÝœ›Ú™XÝ[Û“X]š^™[[Y[ÖÍWJKÝ\Ëœ™[™\”Ú^™KžNÙ[ÙHYŠ[œÝ[˜Ù[Ùˆ]J^Û]OJÜ]˜›ÝÛJKÝž›ÛÛKJœšYÚ]›Y
KÝž›ÛÛKYKÓX]›X^
K\Ëœ™[™\”Ú^™KžJKO[‹ÓX]›X^
K\Ëœ™[™\”Ú^™Kž
NØOSX]›Z[ŠKŠ_XJ]\Ë›Ù™[™\”ØØ[NÛ]Ï[™]ÈËÏ[™]È›ŽÚYŠ\Ë˜Ý\œ™[šY]ÕÕÛÜ›™XÛÛ\ÜÙJËË™]ÈÊK\Ë›ÙÜÓÝ™\œšYI‰›Ë˜ÛÜJ\Ë›ÙÜÓÝ™\œšYJK\Ë›Ù]X]Ý™\œšYI‰œË˜ÛÜJ\Ë›Ù]X]Ý™\œšYJK››Ü›X[^™J
K\Ë›\ÝÙ
^Ý\Ë›\ÝÙ›X^Ü]ÈOOZI‰Š\Ë›Ù\OHL
KX]˜XœÊ\Ë›\ÝÙœ^[ØØ[S[Z]XJOŒYKMJ˜I‰Š\Ë›Ù\OHL
NÛ]O[Ë™\Ý[˜ÙUÊ\Ë›\ÝÙœÜÊKSX]›X^
KYJK\Ë™Ý
\Ë›\ÝÙœ]X]
NÝ
“X]›X^
KJK[ŠKËŒJOŽNNI‰Š\Ë›Ù\OHL
_[]Ï]\Ë™[˜X›SÙÙK™š[\ŠOO™H[œÝ[˜Ù[Ùˆ˜‰‰ŠKœXÚÙYÜ]ÏË›ÙÜ]ßK™^Ü]ÏË›ÙÜ]ßKœYÙY
I‰™K™[˜X›SÙOOHLJN–×KXËœÛÛYJOO™KœYÙY
NÝ\Ë›ÙY\Ú\Ë›[™ÝOOXË›[™ÝØËœÛÛYJ
K
OO™HOO]\Ë›ÙY\Ú\ÖÝK›Y\ÚK™\œÚ[Û\Ë›ÙY\Ú\ÖÝK™\œÚ[ÛŠI‰Š\Ë›Ù\OHL
N\Ë›Ù\OHL\Ë›ÙY\Ú\ÏXË›X\
OOŠÛY\Ú™K™\œÚ[ÛŽ™K™\œÚ[ÛŠÌ_JJK\Ë›Ù[š]]Y]YOV×NÛ]O\\™›Ü›X[˜ÙK››ÝÊ
NÙ›ÜŠ]HÙˆÊ^Û]YKœXÚÙYÜ]ÏË›ÙÜ]ÏÏÙK™^Ü]ÏË›ÙÜ]ÏÏÙKœYÙYÚYŠ
^Û]O]\Ë›ÙYË™Ù]

NÙOÙK›\ÝÝXÚY]N\Ë›Ù[š]˜Z[Yš\Ê
_\Ë›Ù[š]]Y]YKœ\Ú

__]\Ë™[œÝ\™SÙÛÜšÙ\Š
KžQ^Û\Ú]™J\Þ[˜ÈOOžÝž^Ø]ØZ]\Ë™š]™SÙ^Û\Ú]™JKÚ\ÔYÙY›ÙY\Ú\Î˜ËšY]ÔÜÎ›ËšY]Ô]X]œË^[ØØ[S[Z]˜KX^Ü]Îš_J_XØ]Ú
J^Ý\Ë™›Ü\œ›Ü’Y‘\ÜÜÙY
J_Yš[˜[^Ê\Ë›Ù\_\Ë›Ù[š]]Y]YK›[™ÝŒ\ËœYÙ\Ëš\Ô]Y]YY

JI‰\ËœÙ]\J
__J_X\Þ[˜Èš]™SÙ^Û\Ú]™JKÚ\ÔYÙYÙY\Ú\Î›‹šY]ÔÜÎœ‹šY]Ô]X]šK^[ØØ[S[Z]˜KX^Ü]Î›ßJ^ÚYŠ	‰ˆ]\ËœYÙ\Š^Ý\ËœYÙ\[™]ÈXŠÜ™[™\™\Ž\Ëœ™[™\™\‹^Ü]Î\ËœYÙY^Ü]ËX^Ü]Î\Ë›X^YÙYÜ]Ë[Q™]Ú\œÎ\Ë›[SÙ™]Ú\œËÛ•\]NŠ
OO\ËœÙ]\J
_JNÛ]ÛÙYOX]ØZ]K˜Ø[
™]ÓÙ™YXØØ\XÚ]N\ËœYÙ\‹›X^Ü]ßJNÝ\ËœYÙ\’Y]ZYŠ\ËœYÙ\ŠY›ÜŠ]ÛY\Ú™_[Ùˆ\Ë›ÙY\Ú\ÊYKœYÙY	‰ˆYKœYÙYœYÙ\‰‰ŠKœYÙYœYÙ\]\ËœYÙ\ŠNÚYŠ\Ë›Ù[š]]Y]YK›[™ÝŒ
^Û]]\Ë›Ù[š]]Y]YNÙ›ÜŠ\Ë›Ù[š]]Y]YOV×NÝ›[™ÝŒÊ^Û]]œÚY

NÚYŠŠ]ž^Ø]ØZ]\Ëš[š]Ù™YJKŠK\Ë›Ù\OHLXØ]Ú
J^ÚYŠ\Ëš\Ñ\ÜÜÙY
\™]\›ŽÝ\Ë›Ù[š]˜Z[Y˜Y
ŠKÛÛœÛÛK™\œ›ÜŠ[š]Ù™YH\œ›Ü˜J___ZYŠ\ËœYÙ\Š^Û]O]\ËœYÙ\‹˜ÛÛœÝ[YSÙ™YU\]\Ê
NÙ›ÜŠ]ÜÜ]ÎYÙN›‹Ú[šÎœ‹[TÜ]ÎšKÙ™YN˜_[ÙˆJ^Û]O]\Ë›ÙYË™Ù]

NÙI‰ŠI‰œOOLÙKœ›ÛÝYÙO[ŽˆXI‰œOOL	‰™Kœ›ÛÝYÙOOO[‰‰ŠKœ›ÛÝYÙO]›ÚY˜ÛX\Š
JK\Ë›Ù\]\Ëœ\Ú
ÛÙY™K›ÙYYÙP˜\ÙN›Š\ËœYÙ\‹œYÙTÜ]ËÚ[šÐ˜\ÙNœŠ\ËœYÙ\‹œYÙTÜ]ËÛÝ[šKÙ™YQ]N˜_JJ__ZYŠ\Ë›Ù\]\Ë›[™ÝŒ
^Û]]\Ë›Ù\]\ÎÝ\Ë›Ù\]\ÏV×K]ØZ]K˜Ø[
\]SÙ™Y\ØÜ˜[™Ù\ÎJK\Ë›Ù\OHLZYŠ\Ë›Ù\J^Û]\\™›Ü›X[˜ÙK››ÝÊ
KÏ[™]ÈÎÚYŠ\Ë›\ÝÙ
^Û]OSX]›X^
K]\Ë›\ÝÙ[Y\Ý[\
NÜË˜ÛÜJŠKœÝXŠ\Ë›\ÝÙœÜÊK›][\TØØ[\Š\Ë›\Ý˜]™\œÙU[YKÙJ_]\Ë›\ÝÙ^ÜÜÎœ‹]X]šK^[ØØ[S[Z]˜KX^Ü]Î›Ë[Y\Ý[\K\Ë›Ù\OHLK]ØZ]\Ë\]SÙ[œÝ[˜Ù\ÊKË‹Ë‹KJK\Ë˜Ý\œ™[Ù]\Ë›\ÝÙ\ËœÙ]\J
_X]ØZ]\Ë˜ÛX[\Ù™Y\ÊJ_X\Þ[˜È[š]Ù™YJK
^ÚYŠ[œÝ[˜Ù[ÙˆŸ[œÝ[˜Ù[ÙˆØŠ^Û]ÛÙY›ŸOX]ØZ]K˜Ø[
[š]Ù™YXÛ[TÜ]Î›[TÜ]ÏÏÌÙ™YN™^˜K›Ù™YKœÛXÙJ
_JNÝ\Ë›ÙYËœÙ]
ÛÙY›‹\ÝÝXÚYœ\™›Ü›X[˜ÙK››ÝÊ
_JK\Ë›ÙYÔÜ]ËœÙ]
‹
_Y[Ù^Û]ÛÙY›ŸOX]ØZ]K˜Ø[
™]ÔÚ\™YÙ™YXÛÙY\ËœYÙ\’YJNÝ\Ë›ÙYËœÙ]
ÛÙY›‹\ÝÝXÚYœ\™›Ü›X[˜ÙK››ÝÊ
_JK\Ë›ÙYÔÜ]ËœÙ]
‹
__X\Þ[˜È\]SÙ[œÝ[˜Ù\ÊK‹‹KKÊ^Û]Ï[™]ÈX\Ï[™]ÈÜŠ
K˜ÛÛ\ÜÙJKK™]ÈÊ
KœÙ]ØØ[\ŠJJK[‹œ™YXÙJ
K
OOžÜËœÙ]
]ZY
NÛ]]›X]š^ÛÜ›˜ÛÛ™J
Kš[™\

K›][\JÊK]œXÚÙYÜ]ÏË›ÙÜ]ÏÏÝ™^Ü]ÏË›ÙÜ]ÏÏÝœYÙYÚYŠ\Š\™]\›ˆNÛ]O]\Ë›ÙYË™Ù]
ŠNÜ™]\›ˆZ_\ËœYÙ\‰‰œYÙY	‰šKœ›ÛÝYÙOOO]›ÚY
VÝ]ZYO^Ú[œÝ[˜ÙRY]ZYÙYšK›ÙY›ÛÝYÙNšKœ›ÛÝYÙKšY]ÕÓØš™XÝÛÛÎ›‹™[[Y[ËÙØØ[N›ÙØØ[K™Z[™›Ý™X]N˜™Z[™›Ý™X]OÏÝ\Ë˜™Z[™›Ý™X]KÛÛ™Q›ÝŒ˜ÛÛ™Q›ÝŒÏÝ\Ë˜ÛÛ™Q›ÝŒÛÛ™Q›ÝŽ˜ÛÛ™Q›ÝÏÝ\Ë˜ÛÛ™Q›Ý‹ÛÛ™Q›Ý™X]N˜ÛÛ™Q›Ý™X]OÏÝ\Ë˜ÛÛ™Q›Ý™X]_JK_KßJKO\\™›Ü›X[˜ÙK››ÝÊ
KX]ØZ]K˜Ø[
˜]™\œÙSÙ™Y\ØÛX^Ü]Îœ‹^[ØØ[S[Z]›Ë\Ý^[[Z]\Ë›\Ý^[[Z][œÝ[˜Ù\Î›˜]™\œÙS[ÙN\Ë›Ù˜]™\œÙS[Ù_JNÝ\Ë›\Ý˜]™\œÙU[YO\\™›Ü›X[˜ÙK››ÝÊ
K]NÛ]ÚÙ^R[™XÙ\Î™‹Ú[šÜÎœ^[[Z]›_OYÝ\Ë›\Ý^[[Z][NÛ]SØš™XÝ˜[Y\ÊŠKœ™YXÙJ
KÛ[TÜ]ÎJOO™JÝ
NÚYŠ\Ë\]SÙ[™XÙ\ÊËŠK\ËœYÙ\Š^Ý\ËœYÙ\‹œ›ØÙ\ÜÕ\ØYÊ
NÛ]O[‹›X\
OOžÚYŠYKœYÙY]\ËœYÙ\Š\™]\›ˆ[Û]YK™Ù]ÛÜ›ÜÚ][ÛŠ™]ÈÊNÜ™]\›žÜÜ]Î™KœYÙY\Ý[˜ÙN™\Ý[˜ÙUÊJ__JK™š[\ŠOO™HOO[[
NÈ]\ËœYÙTÚ^™UØ\›š[™É‰™K›[™Ý\ËœYÙ\‹›X^YÙ\É‰Š\ËœYÙTÚ^™UØ\›š[™ÏHLÛÛœÛÛKØ\›ŠÈYÙYÜ]Y\Ú\È^ÙYYÈX^YÙ\Îˆ	ÙK›[™ÝHˆ	Ý\ËœYÙ\‹›X^YÙ\ßX
JKKœÛÜ

K
OO™K™\Ý[˜ÙK]™\Ý[˜ÙJK\ËœYÙ\‹™™]Úš[Üš]OYK›X\

ÜÜ]Î™_JOOŠÜÜ]Î™KÚ[šÎŒJJNÙ›ÜŠ]ÙK[Ùˆ
^Û]]\Ë›ÙYÔÜ]Ë™Ù]
JNÛˆ[œÝ[˜Ù[ÙˆÍ‰‰OOL	‰\ËœYÙ\‹™™]Úš[Üš]Kœ\Ú
ÜÜ]Î›‹Ú[šÎJ_]\ËœYÙ\‹˜]]Ñš]™O]\Ë™[˜X›SÙ™]Ú[™Ë\Ë™[˜X›SÙ™]Ú[™É‰\ËœYÙ\‹™š]™Q™]Ú\œÊ
_ZYŠ\Ë›Ù˜^XØ\Ý	‰œ\™›Ü›X[˜ÙK››ÝÊ
K]\Ë›\ÝÙ˜^XØ\Ý[YO]\Ë›Ù˜^XØ\Ý[\˜[\Ê^Ý\Ë›\ÝÙ˜^XØ\Ý[YO\\™›Ü›X[˜ÙK››ÝÊ
NÛ]\\™›Ü›X[˜ÙK››ÝÊ
KX]ØZ]K˜Ø[
˜]™\œÙSÙ™Y\ØÛX^Ü]Î“X]›Z[Š\Ë›Ù˜^XØ\ÝX]œ›Ý[™

‹ŒJJK^[ØØ[S[Z]›Ë[œÝ[˜Ù\Î›˜]™\œÙS[ÙN\Ë›Ù˜]™\œÙS[Ù_JNÜ\™›Ü›X[˜ÙK››ÝÊ
K]Û]ÚÙ^R[™XÙ\ÎœŸO[ŽÓØš™XÝ˜[Y\ÊŠKœ™YXÙJ
KÛ[TÜ]ÎJOO™JÝ
NÙ›ÜŠ]ÙK[ÙˆØš™XÝ™[šY\ÊŠJ^Û]\Ë™Ù]
JNÛ‹œ˜^XØ\Ý[™XÙ\Ï]__X\Þ[˜ÈÛX[\Ù™Y\ÊJ^Û][™]ÈÙ]
\Ë›ÙY\Ú\Ë›X\

ÛY\Ú™_JOO™KœXÚÙYÜ]ÏË›ÙÜ]ÏÏÙK™^Ü]ÏË›ÙÜ]ÏÏÙKœYÙY
JK\\™›Ü›X[˜ÙK››ÝÊ
KV×NÙ›ÜŠ]ÙKW[Ùˆ\Ë›ÙYË™[šY\Ê
J]š\ÊJ_K›\ÝÝXÚY[‹]\Ë›ÙÛX[\[Y[Ý]\É‰œ‹œ\Ú
ÜÜ]Î™KÙYšK›ÙYJNÙ›ÜŠ]ÜÜ]Î™KÙY[ÙˆŠ^Ý\Ë›ÙYË™[]JJK\Ë›ÙYÔÜ]Ë™[]J
NÙ›ÜŠ]ÙK—[Ùˆ\Ë›Ù[œÝ[˜Ù\Ë™[šY\Ê
J[‹›ÙYOO]	‰Š‹^\™K™\ÜÜÙJ
K\Ë›Ù[œÝ[˜Ù\Ë™[]JJJNÙH[œÝ[˜Ù[ÙˆÍ‰‰\ËœYÙ\Ëœ™[[Ý™TÜ]ÊJ_Y›ÜŠ]ÛÙY[ÙˆŠX]ØZ]K˜Ø[
\ÜÜÙSÙ™YXÛÙYJ_]\]SÙ[™XÙ\ÊK
^Ù›ÜŠ]Û‹—[ÙˆØš™XÝ™[šY\Ê
J^Û]ÛÙY[TÜ]ÎšK[™XÙ\Î˜_O\‹ÏYK™Ù]
ŠNÚYŠËœYÙY
[ËœYÙY\]JKJNÙ[Ù^Û]O]\Ë›Ù[œÝ[˜Ù\Ë™Ù]
ÊNÙI‰˜K›[™Ý™Kš[™XÙ\Ë›[™Ý	‰ŠK^\™K™\ÜÜÙJ
KO]›ÚY
NÛ]SX]˜ÙZ[
K›[™ÝÌMŒÎ
NÚYŠJ^ÙK›[TÜ]ÏZNÛ]]\Ëœ™[™\™\ŽÝœ›Ü\Y\Ëš\ÊK^\™JI‰›ÞJK^\™KM‹‹J_Y[Ù^Û][ŠŒMŒÎÚYŠK›[™ÝOO\Š]›ÝÈ\œ›ÜŠ[™XÙ\È[™ÝOHØ\XÚ]X
NÛ]Ï[™]ÈÊKM‹‹KÊNÜËš[\›˜[›Ü›X]X‘ÐLÌ•RXË›™YYÕ\]OHLO^ÛÙY[TÜ]ÎšK[™XÙ\Î˜K^\™NœßK\Ë›Ù[œÝ[˜Ù\ËœÙ]
ËJ__[Ë\]SX\[™Õ™\œÚ[ÛŠ
__X\Þ[˜È™XY˜XÚÑ\
ØÝ\œ™[™K™[™\™\Ž[TÜ]Î›‹™XY˜XÚÎœŸJ^ÚYŠ]
]›ÝÈ\œ›ÜŠ›È™[™\™\˜
NÚYŠYK\™Ù]
]›ÝÈ\œ›ÜŠ›È\™Ù]
NÛ]OSX]˜ÙZ[
‹ÖŠJ–ŽÚYŠ‹˜ž]S[™ÝJ
]›ÝÈ\œ›ÜŠ™XY˜XÚÈY™™\ˆÛÈÛX[ˆ	Ü‹˜ž]S[™ÝH	ÚJX
NÛ]O[™]ÈZ[\œ˜^J‹˜Y™™\ŠKÏ]\ËœØ]™T™[™\”Ý]J
KÏVŠœÌÏLV×NÙ›ÜŠØÏŽÊ^Û]SX]™›ÛÜŠËÜÊKO\ŠœËÏSX]›Z[ŠÌX]˜ÙZ[

‹ZJKÖŠJKOVŠ›ÊXKœÝX˜\œ˜^JJJ
ÝJNÝœÙ]™[™\•\™Ù]
K\™Ù]ŠNÛ]]œ™XY™[™\•\™Ù]^[Ð\Þ[˜ÊK\™Ù]‹Ë›ÚYK™^Ü]ÏÌŽŒJNÛœ\Ú
ŠK\Ë™›\ÚY\”™XY	‰™Ù]ÛÛ^

K™›\Ú

KÊÏVŠ›ß\™]\›ˆ\Ëœ™\Ù]™[™\”Ý]JÊK›ÛZ\ÙK˜[

K[Š

OOœŠ_\Ø]™T™[™\”Ý]JJ^Ü™]\›žÝ\™Ù]™K™Ù]™[™\•\™Ù]

K‘[˜X›Y™Kž‹™[˜X›Y]]ÐÛX\Ž™K˜]]ÐÛX\Ÿ_\™\Ù]™[™\”Ý]JK
^ÙKœÙ]™[™\•\™Ù]
\™Ù]
KKž‹™[˜X›Y]ž‘[˜X›YK˜]]ÐÛX\]˜]]ÐÛX\Ÿ\Ý]XÞÝ\Ë™[\SÜ™\š[™ÏJ

OOžÛ]O[™]ÈÊ™]ÈZ[Ì\œ˜^JMŒÎ
KM‹JNÜ™]\›ˆK™›Ü›X]SKK\OWËKš[\›˜[›Ü›X]X‘ÐLÌ•RXK›™YYÕ\]OHL_JJ
_\™[™\ŠŠ^Ýž^ÙKœÜ\šÓÝ™\œšYO]\Ë\Ëœ™[™\™\‹œ™[™\ŠŠ_Yš[˜[^ÙKœÜ\šÓÝ™\œšYO]›ÚY_\™[™\•\™Ù]
ÜØÙ[™NØ[Y\˜N›ŸJ^Û]]\Ë˜˜XÚÕ\™Ù]ÏÝ\Ë\™Ù]ÚYŠ\Š]›ÝÈ\œ›ÜŠ›È\™Ù]
NÛ]O]\Ëœ™[™\™\‹™Ù]™[™\•\™Ù]

NÝž^Ý\Ëœ™[™\™\‹œÙ]™[™\•\™Ù]
ŠKKœÜ\šÓÝ™\œšYO]\Ë\Ëœ™[™\™\‹œ™[™\ŠŠ_Yš[˜[^ÙKœÜ\šÓÝ™\œšYO]›ÚY\Ëœ™[™\™\‹œÙ]™[™\•\™Ù]
J_\™]\›ˆˆOO]\Ë\™Ù]	‰ŠÝ\Ë\™Ù]\Ë˜˜XÚÕ\™Ù]OVÝ\Ë˜˜XÚÕ\™Ù]\Ë\™Ù]JKŸX\Þ[˜È™XY\™Ù]

^ÚYŠ]\Ë\™Ù]
]›ÝÈ\œ›ÜŠ]\Ý[š]X[^™HÚ]\™Ù]
NÛ]ÝÚY™KZYÚO]\Ë\™Ù]YJ
Ê]\ËœÝ\\”^[ß\ËœÝ\\”^[Ë›[™ÝŠI‰Š\ËœÝ\\”^[Ï[™]ÈZ[\œ˜^JŠJNÛ]]\ËœÝ\\”^[ÎØ]ØZ]\Ëœ™[™\™\‹œ™XY™[™\•\™Ù]^[Ð\Þ[˜Ê\Ë\™Ù]KŠNÛ]ÜÝ\\–Nš_O]\ÎÚYŠOOOLJ\™]\›ˆŽÛ]OYKÚKÏ]ÚKÏXJ›ÊÊ]\Ë\™Ù]^[ß\Ë\™Ù]^[Ë›[™ÝÊI‰Š\Ë\™Ù]^[Ï[™]ÈZ[\œ˜^JÊJNÛ]Ï]\Ë\™Ù]^[ËZJšNÙ›ÜŠ]LÝÎÝ
ÊÊ^Û]]
˜NÙ›ÜŠ]ÏLÛÏNÛÊÊÊ^Û]O[ÊšKÏLOLLLÙ›ÜŠ]LÛNÛŠÊÊ^Û]ÏJ
šJÛŠJ™NÙ›ÜŠ]OLÙONÙJÊÊ^Û]JÊØJÙJJÜÊÏ\–ÝKJÏ\–Ý
ÌWK
Ï\–Ý
Ì—KŠÏ\–Ý
Ì×__[]JŠÛÊJØÖÜO\ËÛÖÜ
ÌWO]KÛÖÜ
Ì—OYÛÖÜ
Ì×OY‹Û_\™]\›ˆßX\Þ[˜È™[™\”™XY\™Ù]
ÜØÙ[™N™KØ[Y\˜NJ^Ü™]\›ˆ\Ëœ™[™\•\™Ù]
ÜØÙ[™N™KØ[Y\˜NJK\Ëœ™XY\™Ù]

_\Ý]XÞÝ\Ë˜ÝX™T™[™\[[\Ý]XÞÝ\Ëœ\™[O[[X\Þ[˜È™[™\ÝX™SX\
ÜØÙ[™NÛÜ›Ù[\Ž›‹Ú^™NœLM‹™X\ŽšOKŒK˜\Ž˜OLYLËYSØš™XÝÎ›ÏV×K\]NœÏHLš[\Ž›HL_J^ÚYŠYK˜ÝX™T™[™\ŸK˜ÝX™T™[™\‹\™Ù]ÚYOO\ŸK˜ÝX™T™[™\‹›™X\ˆOOZ_K˜ÝX™T™[™\‹™˜\ˆOOXJ^ÙK˜ÝX™T™[™\‰‰™K˜ÝX™T™[™\‹\™Ù]™\ÜÜÙJ
NÛ][™]ÈÝJ‹Ù›Ü›X]‘\N™‹Ù[™\˜]SZ\X\Î›Z[‘š[\Ž›Ù˜ËXYÑš[\Ž˜ËÛÛÜ”ÜXÙN›ÐŽ™JK[™]È]JKK
NÙK˜ÝX™T™[™\^Ý\™Ù]ÝX™PØ[Y\˜N›‹™X\ŽšK˜\Ž˜__[]Ý\™Ù]KÝX™PØ[Y\˜NœOYK˜ÝX™T™[™\ŽÜœÜÚ][Û‹˜ÛÜJŠNÛ]O[™]ÈX\Ù›ÜŠ]HÙˆÊ[KœÙ]
KKš\ÚX›JKKš\ÚX›OHLNÚYŠÊ^Û]O[™]ÈÛÙKœÜÚ][Û‹˜ÛÜJŠK]ØZ]\Ë\]JÜØÙ[™NØ[Y\˜N™_J_]ž^ÙKœÜ\šÓÝ™\œšYO]\Ë\]J\Ëœ™[™\™\‹
_Yš[˜[^ÙKœÜ\šÓÝ™\œšYO]›ÚYY›ÜŠ]ÙK[ÙˆK™[šY\Ê
JYKš\ÚX›O]Ü™]\›ˆK^\™_X\Þ[˜È™XYÝX™U\™Ù]Ê
^ÚYŠYK˜ÝX™T™[™\Š]›ÝÈ\œ›ÜŠ›ÈÝX™H™[™\˜
NÛ]YK˜ÝX™T™[™\‹\™Ù]^\™KV×KV×NÙ›ÜŠ]OLÚOš[XYÙ\Ë›[™ÝÊÊÚJ^Û]ÝÚY˜KZYÚ›ßO]š[XYÙ\ÖÚWKÏXJ›ÊÏ[™]ÈZ[\œ˜^JÊNÜ‹œ\Ú
ÊNÛ]]\Ëœ™[™\™\‹œ™XY™[™\•\™Ù]^[Ð\Þ[˜ÊK˜ÝX™T™[™\‹\™Ù]KËËJNÛ‹œ\Ú

_\™]\›ˆ]ØZ]›ÛZ\ÙK˜[
ŠKŸX\Þ[˜È™[™\‘[“X\
ÜØÙ[™NÛÜ›Ù[\Ž›‹Ú^™NœLM‹™X\ŽšOKŒK˜\Ž˜OLYLËYSØš™XÝÎ›ÏV×K\]NœÏHLJ^Û]ÏX]ØZ]\Ëœ™[™\ÝX™SX\
ÜØÙ[™NÛÜ›Ù[\Ž›‹Ú^™Nœ‹™X\ŽšK˜\Ž˜KYSØš™XÝÎ›Ë\]NœËš[\ŽˆLJNÜ™]\›ˆKœ\™[_[™]ÈÙ
\Ëœ™[™\™\ŠKKœ\™[OË™œ›ÛPÝX™[X\
ÊK^\™_\™XÝ\œÙTÙ][“X\
K
^ÙK˜]™\œÙJOOžÚYŠH[œÝ[˜Ù[Ùˆ\Ê^ÚYŠ\œ˜^Kš\Ð\œ˜^JK›X]\šX[
JY›ÜŠ]ˆÙˆK›X]\šX[
[ˆ[œÝ[˜Ù[ÙˆØÉ‰Š‹™[“X\]
NÙ[ÙHK›X]\šX[[œÝ[˜Ù[ÙˆØÉ‰ŠK›X]\šX[™[“X\]
__J_X\Þ[˜ÈÙ]Ù™YS]™[
KHLJ^Û]]\Ë›Ù[œÝ[˜Ù\Ë™Ù]
JNÚYŠ\Š\™]\›ˆ[Û]OX]ØZ]\Ë™[œÝ\™SÙÛÜšÙ\Š
K™^Û\Ú]™J\Þ[˜ÈOO˜]ØZ]K˜Ø[
Ù]Ù™YS]™[ÛÙYœ‹›ÙY]™[JJNÚYŠKœXÚÙYÜ]ÏË›ÙÜ]Ê\™]\›ˆ™]È˜ŠÜXÚÙYÜ]Î™KœXÚÙYÜ]Ë›ÙÜ]Ë™^˜XÝÜ]ÊKš[™XÙ\ËŠ_JNÚYŠK™^Ü]ÏË›ÙÜ]Ê\™]\›ˆ™]È˜ŠÙ^Ü]Î™K™^Ü]Ë›ÙÜ]Ë™^˜XÝÜ]ÊKš[™XÙ\ËŠ_JNÝ›ÝÈ\œ›ÜŠÛ›HÑY[˜X›YXÚÙYÜ]È[™^Ü]È\™HÝ\ÜY
_YÙ]™[][\YY[J
^Ü™]\›ˆ\Ë›X]\šX[œ™[][\YY[_\Ù]™[][\YY[JJ^Ý\Ë›X]\šX[œ™[][\YY[HOOYI‰Š\Ë›X]\šX[œ™[][\YY[OYK\Ë›X]\šX[›™YYÕ\]OHL
__NÊÛ\ÜÈ^ØÛÛœÝXÝÜŠJ^Ý\Ë›Y\ÚYK›Y\Ú\Ë›[TÜ]ÏYK›[TÜ]ÏÏÝ\Ë›Y\Ú›[TÜ]Ë\Ë›[ÙOYK›[ÙOÏØX[Ü]X]\›š[Û˜Û]ÝÚYZYÚ›‹\œ‹X^Ü]Îš_OY^J\Ë›[TÜ]ÊNÝ\ËœÚÚ[‘]O[™]ÈZ[M\œ˜^JJ
K\ËœÚÚ[•^\™O[™]È\Š\ËœÚÚ[‘]K‹ŠK\ËœÚÚ[•^\™K™›Ü›X]SK\ËœÚÚ[•^\™K\OZ\ËœÚÚ[•^\™Kš[\›˜[›Ü›X]X‘ÐLM•RX\ËœÚÚ[•^\™K›™YYÕ\]OHL\Ë›[P›Û™\ÏYK›[P›Û™\ÏÏÌM‹\Ë˜›Û™Q]O[™]È›Ø]Ì\œ˜^J\Ë›[P›Û™\ÊŒMŠK\Ë˜›Û™U^\™O[™]ÈÊ\Ë˜›Û™Q]K\Ë›[P›Û™\ËŠK\Ë˜›Û™U^\™Kš[\›˜[›Ü›X]X‘ÐLÌ‘˜\Ë˜›Û™U^\™K›™YYÕ\]OHL\Ë˜›Û™T™\Ý]X]ÜÔØØ[O^]Š\Ë›[P›Û™\Ë

OOŠÜ]X]›™]È›‹ÜÎ›™]ÈËØØ[N›™]ÈßJJK\Ë˜›Û™T™\Ý[“X]Ï]\Ë›[ÙOOOX[™X\—Ø›[™Þ]Š\Ë›[P›Û™\Ë

OO›™]ÈÜŠN–×K\Ë[šY›Ü›O[™]ÈÌÊÚÙ^N˜ÚÚ[›š[™Ø\N›ÛØ˜[ÎŠ
OO–ÝNK˜[YNžÛ[TÜ]Î\Ë›[TÜ]Ë[P›Û™\Î\Ë›[P›Û™\ËÚÚ[•^\™N\ËœÚÚ[•^\™K›Û™U^\™N\Ë˜›Û™U^\™__J_[[ÙYžJJ^ÚYŠ\Ë›[ÙOOOX[™X\—Ø›[™
]›ÝÈ\œ›ÜŠ[™X\ˆ›[™ÚÚ[›š[™È™\]Z\™\ÈÛÝ”Ü]Ï]YX
NÜ™]\›ˆ[˜Ý[ÛŠK
^Ü™]\›ˆ™]ÈJÚ[•\\ÎžÙÜÜ]”Ì‹ÚÚ[›š[™Î›KÝ]\\ÎžÙÜÜ]”ÌŸKÛØ˜[ÎŠ
OO–ÝNK[œ]ÎžÙÜÜ]™KÚÚ[›š[™ÎKÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOžÛ]ÜÚÚ[›š[™Î›ŸOYKÙÜÜ]œŸO]Ü™]\›ˆ]Šˆ	ÜŸHH	ÙK™ÜÜ]NÂˆYˆ
\ÑÜÜ]XÝ]™J	ÜŸK™›YÜÊJHÂˆ\QÜÜ]ÚÚ[›š[™Êˆ	ÛŸK›[TÜ]Ë	ÛŸK›[P›Û™\Ëˆ	ÛŸKœÚÚ[•^\™K	ÛŸK˜›Û™U^\™Kˆ	ÜŸKš[™^	ÜŸK˜Ù[\‹	ÜŸKœ]X]\›š[Û‚ˆ
NÂˆBˆ
__JK›Ý]]Ë™ÜÜ]JK\Ë[šY›Ü›J_[[ÙYžPÛÝŠJ^Ü™]\›ˆ\Ë›[ÙOOOXX[Ü]X]\›š[Û˜Ù[˜Ý[ÛŠK
^Ü™]\›ˆ™]ÈJÚ[•\\ÎžØÛÝœÜ]Ì‹ÚÚ[›š[™Î›KÝ]\\ÎžØÛÝœÜ]ÌŸKÛØ˜[ÎŠ
OO–ÝNŽK[œ]ÎžØÛÝœÜ]™KÚÚ[›š[™ÎKÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOžÛ]ÜÚÚ[›š[™Î›ŸOYKØÛÝœÜ]œŸO]Ü™]\›ˆ]Šˆ	ÜŸHH	ÙK˜ÛÝœÜ]NÂˆYˆ
\ÐÛÝ”Ü]XÝ]™J	ÜŸK™›YÜÊJHÂˆ\PÛÝ”Ü]TÚÚ[›š[™Êˆ	ÛŸK›[TÜ]Ë	ÛŸK›[P›Û™\Ëˆ	ÛŸKœÚÚ[•^\™K	ÛŸK˜›Û™U^\™Kˆ	ÜŸKš[™^	ÜŸK˜Ù[\‹	ÜŸKž^^ž‹	ÜŸKž^ž^‚ˆ
NÂˆBˆ
__JK›Ý]]Ë˜ÛÝœÜ]JK\Ë[šY›Ü›JN™[˜Ý[ÛŠK
^Ü™]\›ˆ™]ÈJÚ[•\\ÎžØÛÝœÜ]Ì‹ÚÚ[›š[™Î›KÝ]\\ÎžØÛÝœÜ]ÌŸKÛØ˜[ÎŠ
OO–ÝNK[œ]ÎžØÛÝœÜ]™KÚÚ[›š[™ÎKÝ][Y[ÎŠÚ[œ]Î™KÝ]]ÎJOOžÛ]ÜÚÚ[›š[™Î›ŸOYKØÛÝœÜ]œŸO]Ü™]\›ˆ]Šˆ	ÜŸHH	ÙK˜ÛÝœÜ]NÂˆYˆ
\ÐÛÝ”Ü]XÝ]™J	ÜŸK™›YÜÊJHÂˆ\PÛÝ”Ü]”ÚÚ[›š[™Êˆ	ÛŸK›[TÜ]Ë	ÛŸK›[P›Û™\Ëˆ	ÛŸKœÚÚ[•^\™K	ÛŸK˜›Û™U^\™Kˆ	ÜŸKš[™^	ÜŸK˜Ù[\‹	ÜŸKž^^ž‹	ÜŸKž^ž^‚ˆ
NÂˆBˆ
__JK›Ý]]Ë˜ÛÝœÜ]JK\Ë[šY›Ü›J_\Ù]™\Ý]X]ÜÊ‹Š^Ý\Ë˜›Û™T™\Ý]X]ÜÔØØ[VÝKœ]X]˜ÛÜJŠK\Ë˜›Û™T™\Ý]X]ÜÔØØ[VÝKœÜË˜ÛÜJŠK\Ë˜›Û™T™\Ý]X]ÜÔØØ[VÝKœØØ[K˜ÛÜJK•S’UÔÐÐSJK\Ë›[ÙOOOX[™X\—Ø›[™	‰\Ë˜›Û™T™\Ý[“X]ÖÝK˜ÛÛ\ÜÙJ‹‹K•S’UÔÐÐSJKš[™\

K\ËœÙ]›Û™T]X]ÜÊ‹Š_YÙ]™\Ý]X]ÜÊKŠ^Ý˜ÛÜJ\Ë˜›Û™T™\Ý]X]ÜÔØØ[VÙWKœ]X]
K‹˜ÛÜJ\Ë˜›Û™T™\Ý]X]ÜÔØØ[VÙWKœÜÊ_\Ù]™\Ý]X]ÜÔØØ[JK‹Š^Ý\Ë˜›Û™T™\Ý]X]ÜÔØØ[VÙWKœ]X]˜ÛÜJ
K\Ë˜›Û™T™\Ý]X]ÜÔØØ[VÙWKœÜË˜ÛÜJŠK\Ë˜›Û™T™\Ý]X]ÜÔØØ[VÙWKœØØ[K˜ÛÜJŠK\Ë›[ÙOOOX[™X\—Ø›[™	‰\Ë˜›Û™T™\Ý[“X]ÖÙWK˜ÛÛ\ÜÙJ‹ŠKš[™\

K\ËœÙ]›Û™T]X]ÜÔØØ[JK‹Š_YÙ]™\Ý]X]ÜÔØØ[JK‹Š^Ý˜ÛÜJ\Ë˜›Û™T™\Ý]X]ÜÔØØ[VÙWKœ]X]
K‹˜ÛÜJ\Ë˜›Û™T™\Ý]X]ÜÔØØ[VÙWKœÜÊK‹˜ÛÜJ\Ë˜›Û™T™\Ý]X]ÜÔØØ[VÙWKœØØ[J_\Ù]™\ÝX]š^
K
^ÚYŠ\Ë›[ÙHOOX[™X\—Ø›[™
]›ÝÈ\œ›ÜŠÙ]™\ÝX]Û›HÝ\ÜY›Üˆ[™X\ˆ›[™ÚÚ[›š[™Ø
NÝ\Ë˜›Û™T™\Ý[“X]ÖÙWK˜ÛÜJ
Kš[™\

K\ËœÙ]›Û™SX]š^
K
_YÙ]™\ÝX]š^
K
^ÚYŠ\Ë›[ÙHOOX[™X\—Ø›[™
]›ÝÈ\œ›ÜŠÙ]™\ÝX]Û›HÝ\ÜY›Üˆ[™X\ˆ›[™ÚÚ[›š[™Ø
NÝ˜ÛÜJ\Ë˜›Û™T™\Ý[“X]ÖÙWJKš[™\

_\Ù]›Û™T]X]ÜÊ‹Š^ÚYŠ\Ë›[ÙOOOXX[Ü]X]\›š[Û˜
^ÙKœ™[]X]˜ÛÜJ\Ë˜›Û™T™\Ý]X]ÜÔØØ[VÝKœ]X]
Kš[™\

KKœ™[ÜË˜ÛÜJŠKœÝXŠ\Ë˜›Û™T™\Ý]X]ÜÔØØ[VÝKœÜÊKKœ™[]X]›][\JŠKK™X[œÙ]
Kœ™[ÜËžKœ™[ÜËžKKœ™[ÜËž‹
K›][\JKœ™[]X]
NÛ]O]
ŒMŽÝ\Ë˜›Û™Q]VÚJÌOYKœ™[]X]ž\Ë˜›Û™Q]VÚJÌWOYKœ™[]X]žK\Ë˜›Û™Q]VÚJÌ—OYKœ™[]X]ž‹\Ë˜›Û™Q]VÚJÌ×OYKœ™[]X]Ë\Ë˜›Û™Q]VÚJÍOKJ™K™X[ž\Ë˜›Û™Q]VÚJÍWOKJ™K™X[žK\Ë˜›Û™Q]VÚJÍ—OKJ™K™X[ž‹\Ë˜›Û™Q]VÚJÍ×OKJ™K™X[ßY[ÙH\ËœÙ]›Û™T]X]ÜÔØØ[J‹‹K•S’UÔÐÐSJ_\Ù]›Û™T]X]ÜÔØØ[J‹‹J^ÚYŠ\Ë›[ÙOOOXX[Ü]X]\›š[Û˜
]›ÝÈ\œ›ÜŠÙ]›Û™T]X]ÜÔØØ[HÛ›HÝ\ÜY›Üˆ[™X\ˆ›[™ÚÚ[›š[™Ø
NÙKœÚÚ[“X]˜ÛÛ\ÜÙJ‹‹JK\ËœÙ]›Û™SX]š^
KœÚÚ[“X]
_\Ù]›Û™SX]š^
Š^ÚYŠ\Ë›[ÙHOOX[™X\—Ø›[™
]›ÝÈ\œ›ÜŠÙ]›Û™SX]š^Û›HÝ\ÜY›Üˆ[™X\ˆ›[™ÚÚ[›š[™Ø
NÙKœÚÚ[“X]›][\SX]šXÙ\Ê\Ë˜›Û™T™\Ý[“X]ÖÝKŠNÛ]]
ŒMŽÝ\Ë˜›Û™Q]VÜŠÌOYKœÚÚ[“X]™[[Y[ÖÌK\Ë˜›Û™Q]VÜŠÌWOYKœÚÚ[“X]™[[Y[ÖÌWK\Ë˜›Û™Q]VÜŠÌ—OYKœÚÚ[“X]™[[Y[ÖÌ—K\Ë˜›Û™Q]VÜŠÌ×OYKœÚÚ[“X]™[[Y[ÖÍK\Ë˜›Û™Q]VÜŠÍOYKœÚÚ[“X]™[[Y[ÖÍWK\Ë˜›Û™Q]VÜŠÍWOYKœÚÚ[“X]™[[Y[ÖÍ—K\Ë˜›Û™Q]VÜŠÍ—OYKœÚÚ[“X]™[[Y[ÖÎK\Ë˜›Û™Q]VÜŠÍ×OYKœÚÚ[“X]™[[Y[ÖÎWK\Ë˜›Û™Q]VÜŠÎOYKœÚÚ[“X]™[[Y[ÖÌLK\Ë˜›Û™Q]VÜŠÎWOYKœÚÚ[“X]™[[Y[ÖÌL—K\Ë˜›Û™Q]VÜŠÌLOYKœÚÚ[“X]™[[Y[ÖÌL×K\Ë˜›Û™Q]VÜŠÌLWOYKœÚÚ[“X]™[[Y[ÖÌM_\Ù]Ü]›Û™\ÊKŠ^Û]YJÝ\ËœÚÚ[‘]VÜŠÌOSX]›Z[ŠMKX]›X^
X]œ›Ý[™
‹ž
ŒMJJJJÊž
K\ËœÚÚ[‘]VÜŠÌWOSX]›Z[ŠMKX]›X^
X]œ›Ý[™
‹žJŒMJJJJÊžO
K\ËœÚÚ[‘]VÜŠÌ—OSX]›Z[ŠMKX]›X^
X]œ›Ý[™
‹žŠŒMJJJJÊž
K\ËœÚÚ[‘]VÜŠÌ×OSX]›Z[ŠMKX]›X^
X]œ›Ý[™
‹ÊŒMJJJJÊÏ
_]\]P›Û™\Ê
^Ý\Ë˜›Û™U^\™K›™YYÕ\]OHL\Ë›Y\Ú›™YYÕ\]OHL\Ý]XÞÝ\Ë•S’UÔÐÐSO[™]ÈÊKKJ_\Ý]XÞÝ\Ëœ™[]X][™]È›Ÿ\Ý]XÞÝ\Ëœ™[ÜÏ[™]Èß\Ý]XÞÝ\Ë™X[[™]È›Ÿ\Ý]XÞÝ\ËœÚÚ[“X][™]ÈÜŸ_JNÝ˜\ˆ^Ý\N˜ÜÜ]ÚÚ[›š[™ØKNX]ŠˆÝXÝÜÜ]ÚÚ[›š[™ÈÂˆ[[TÜ]ÎÂˆ[[P›Û™\ÎÂˆ\Ø[\\Œ‘\œ˜^HÚÚ[•^\™NÂˆØ[\\Œ‘›Û™U^\™NÂˆNÂ˜
KX]Šˆ›ÚY\QÜÜ]ÚÚ[›š[™Êˆ[[TÜ]Ë[[P›Û™\Ëˆ\Ø[\\Œ‘\œ˜^HÚÚ[•^\™KØ[\\Œ‘›Û™U^\™Kˆ[Ü][™^[›Ý]™XÌÈÙ[\‹[›Ý]™XÍ]X]\›š[Û‚ˆ
HÂˆYˆ

Ü][™^
H
Ü][™^H[TÜ]ÊJHÂˆ™]\›ŽÂˆB‚ˆ]™XÍÚÚ[‘]HH^[™]Ú
ÚÚ[•^\™KÜ]^ÛÛÜ™
Ü][™^
K
NÂ‚ˆ›Ø]ÙZYÚÖÍNÂˆÙZYÚÖÌHH›Ø]
ÚÚ[‘]Kž	ˆ™JHÈMKŒÂˆÙZYÚÖÌWHH›Ø]
ÚÚ[‘]KžH	ˆ™JHÈMKŒÂˆÙZYÚÖÌ—HH›Ø]
ÚÚ[‘]Kžˆ	ˆ™JHÈMKŒÂˆÙZYÚÖÌ×HH›Ø]
ÚÚ[‘]KÈ	ˆ™JHÈMKŒÂ‚ˆZ[›Û™R[™XÙ\ÖÍNÂˆ›Û™R[™XÙ\ÖÌHH
ÚÚ[‘]KžˆJH	ˆ™NÂˆ›Û™R[™XÙ\ÖÌWHH
ÚÚ[‘]KžHˆJH	ˆ™NÂˆ›Û™R[™XÙ\ÖÌ—HH
ÚÚ[‘]KžˆˆJH	ˆ™NÂˆ›Û™R[™XÙ\ÖÌ×HH
ÚÚ[‘]KÈˆJH	ˆ™NÂ‚ˆ™XÍ]X]H™XÍ
Œ
NÂˆ™XÍX[H™XÍ
Œ
NÂˆ›Üˆ
[HHÈHÈJÊÊHÂˆYˆ
ÙZYÚÖÚWHˆŒ
HÂˆ[›Û™R[™^H[
›Û™R[™XÙ\ÖÚWJNÂˆ™XÍ›Û™T]X]H™XÍ
ŒŒŒKŒ
NÂˆ™XÍ›Û™QX[H™XÍ
Œ
NÂˆYˆ
›Û™R[™^[P›Û™\ÊHÂˆ›Û™T]X]H^[™]Ú
›Û™U^\™K]™XÌŠ›Û™R[™^
K
NÂˆ›Û™QX[H^[™]Ú
›Û™U^\™K]™XÌŠK›Û™R[™^
K
NÂˆB‚ˆYˆ

Hˆ
H	‰ˆ
Ý
]X]›Û™T]X]
HŒ
JHÂˆËÈ›\ÚYÛˆYˆ™^›[™\ÈÚ[[™È[ˆHÜÜÚ]H\™XÝ[Û‚ˆ›Û™T]X]HX›Û™T]X]Âˆ›Û™QX[HX›Û™QX[ÂˆBˆ]X]
ÏHÙZYÚÖÚWH
ˆ›Û™T]X]ÂˆX[
ÏHÙZYÚÖÚWH
ˆ›Û™QX[ÂˆBˆB‚ˆËÈ›Ü›X[^™HX[]X]\›š[Û‚ˆ›Ø]›Ü›HH[™Ý
]X]
NÂˆ]X]ÏH›Ü›NÂˆX[ÏH›Ü›NÂˆ™XÌÈ˜[œÛ]HH™XÌÊˆ‹Œ
ˆ
YX[È
ˆ]X]ž
ÈX[ž
ˆ]X]ÈHX[žH
ˆ]X]žˆ
ÈX[žˆ
ˆ]X]žJKˆ‹Œ
ˆ
YX[È
ˆ]X]žH
ÈX[ž
ˆ]X]žˆ
ÈX[žH
ˆ]X]ÈHX[žˆ
ˆ]X]ž
Kˆ‹Œ
ˆ
YX[È
ˆ]X]žˆHX[ž
ˆ]X]žH
ÈX[žH
ˆ]X]ž
ÈX[žˆ
ˆ]X]ÊBˆ
NÂ‚ˆÙ[\ˆH]X]™XÊ]X]Ù[\ŠH
È˜[œÛ]NÂˆ]X]\›š[ÛˆH]X]]X]
]X]]X]\›š[ÛŠNÂˆB˜
KŽX]Šˆ›ÚY\PÛÝ”Ü]TÚÚ[›š[™Êˆ[[TÜ]Ë[[P›Û™\Ëˆ\Ø[\\Œ‘\œ˜^HÚÚ[•^\™KØ[\\Œ‘›Û™U^\™Kˆ[Ü][™^[›Ý]™XÌÈÙ[\‹[›Ý]™XÌÈ^^ž‹[›Ý]™XÌÈ^ž^‚ˆ
HÂˆYˆ

Ü][™^
H
Ü][™^H[TÜ]ÊJHÂˆ™]\›ŽÂˆB‚ˆ]™XÍÚÚ[‘]HH^[™]Ú
ÚÚ[•^\™KÜ]^ÛÛÜ™
Ü][™^
K
NÂ‚ˆ›Ø]ÙZYÚÖÍNÂˆÙZYÚÖÌHH›Ø]
ÚÚ[‘]Kž	ˆ™JHÈMKŒÂˆÙZYÚÖÌWHH›Ø]
ÚÚ[‘]KžH	ˆ™JHÈMKŒÂˆÙZYÚÖÌ—HH›Ø]
ÚÚ[‘]Kžˆ	ˆ™JHÈMKŒÂˆÙZYÚÖÌ×HH›Ø]
ÚÚ[‘]KÈ	ˆ™JHÈMKŒÂ‚ˆZ[›Û™R[™XÙ\ÖÍNÂˆ›Û™R[™XÙ\ÖÌHH
ÚÚ[‘]KžˆJH	ˆ™NÂˆ›Û™R[™XÙ\ÖÌWHH
ÚÚ[‘]KžHˆJH	ˆ™NÂˆ›Û™R[™XÙ\ÖÌ—HH
ÚÚ[‘]KžˆˆJH	ˆ™NÂˆ›Û™R[™XÙ\ÖÌ×HH
ÚÚ[‘]KÈˆJH	ˆ™NÂ‚ˆ™XÍ]X]H™XÍ
Œ
NÂˆ™XÍX[H™XÍ
Œ
NÂˆ›Üˆ
[HHÈHÈJÊÊHÂˆYˆ
ÙZYÚÖÚWHˆŒ
HÂˆ[›Û™R[™^H[
›Û™R[™XÙ\ÖÚWJNÂˆ™XÍ›Û™T]X]H™XÍ
ŒŒŒKŒ
NÂˆ™XÍ›Û™QX[H™XÍ
Œ
NÂˆYˆ
›Û™R[™^[P›Û™\ÊHÂˆ›Û™T]X]H^[™]Ú
›Û™U^\™K]™XÌŠ›Û™R[™^
K
NÂˆ›Û™QX[H^[™]Ú
›Û™U^\™K]™XÌŠK›Û™R[™^
K
NÂˆB‚ˆYˆ

Hˆ
H	‰ˆ
Ý
]X]›Û™T]X]
HŒ
JHÂˆËÈ›\ÚYÛˆYˆ™^›[™\ÈÚ[[™È[ˆHÜÜÚ]H\™XÝ[Û‚ˆ›Û™T]X]HX›Û™T]X]Âˆ›Û™QX[HX›Û™QX[ÂˆBˆ]X]
ÏHÙZYÚÖÚWH
ˆ›Û™T]X]ÂˆX[
ÏHÙZYÚÖÚWH
ˆ›Û™QX[ÂˆBˆB‚ˆËÈ›Ü›X[^™HX[]X]\›š[Û‚ˆ›Ø]›Ü›HH[™Ý
]X]
NÂˆ]X]ÏH›Ü›NÂˆX[ÏH›Ü›NÂˆ™XÌÈ˜[œÛ]HH™XÌÊˆ‹Œ
ˆ
YX[È
ˆ]X]ž
ÈX[ž
ˆ]X]ÈHX[žH
ˆ]X]žˆ
ÈX[žˆ
ˆ]X]žJKˆ‹Œ
ˆ
YX[È
ˆ]X]žH
ÈX[ž
ˆ]X]žˆ
ÈX[žH
ˆ]X]ÈHX[žˆ
ˆ]X]ž
Kˆ‹Œ
ˆ
YX[È
ˆ]X]žˆHX[ž
ˆ]X]žH
ÈX[žH
ˆ]X]ž
ÈX[žˆ
ˆ]X]ÊBˆ
NÂˆX]È˜\Ú\ÈH]X]\›š[Û•ÓX]š^
]X]
NÂ‚ˆÙ[\ˆH]X]™XÊ]X]Ù[\ŠH
È˜[œÛ]NÂ‚ˆX]ÈÛÝˆHX]Ê^^ž‹ž^ž^‹ž^ž^‹žK^ž^‹ž^^ž‹žK^ž^‹ž‹^ž^‹žK^ž^‹ž‹^^ž‹žŠNÂˆÛÝˆH˜\Ú\È
ˆÛÝˆ
ˆ˜[œÜÜÙJ˜\Ú\ÊNÂˆ^^žˆH™XÌÊÛÝ–ÌVÌKÛÝ–ÌWVÌWKÛÝ–Ì—VÌ—JNÂˆ^ž^ˆH™XÌÊÛÝ–ÌVÌWKÛÝ–ÌVÌ—KÛÝ–ÌWVÌ—JNÂˆB˜
KX]Šˆ›ÚY\PÛÝ”Ü]”ÚÚ[›š[™Êˆ[[TÜ]Ë[[P›Û™\Ëˆ\Ø[\\Œ‘\œ˜^HÚÚ[•^\™KØ[\\Œ‘›Û™U^\™Kˆ[Ü][™^[›Ý]™XÌÈÙ[\‹[›Ý]™XÌÈ^^ž‹[›Ý]™XÌÈ^ž^‚ˆ
HÂˆYˆ

Ü][™^
H
Ü][™^H[TÜ]ÊJHÂˆ™]\›ŽÂˆB‚ˆ]™XÍÚÚ[‘]HH^[™]Ú
ÚÚ[•^\™KÜ]^ÛÛÜ™
Ü][™^
K
NÂ‚ˆ›Ø]ÙZYÚÖÍNÂˆÙZYÚÖÌHH›Ø]
ÚÚ[‘]Kž	ˆ™JHÈMKŒÂˆÙZYÚÖÌWHH›Ø]
ÚÚ[‘]KžH	ˆ™JHÈMKŒÂˆÙZYÚÖÌ—HH›Ø]
ÚÚ[‘]Kžˆ	ˆ™JHÈMKŒÂˆÙZYÚÖÌ×HH›Ø]
ÚÚ[‘]KÈ	ˆ™JHÈMKŒÂ‚ˆZ[›Û™R[™XÙ\ÖÍNÂˆ›Û™R[™XÙ\ÖÌHH
ÚÚ[‘]KžˆJH	ˆ™NÂˆ›Û™R[™XÙ\ÖÌWHH
ÚÚ[‘]KžHˆJH	ˆ™NÂˆ›Û™R[™XÙ\ÖÌ—HH
ÚÚ[‘]KžˆˆJH	ˆ™NÂˆ›Û™R[™XÙ\ÖÌ×HH
ÚÚ[‘]KÈˆJH	ˆ™NÂ‚ˆX]È˜\Ú\ÈHX]ÊŒ
NÂˆ™XÌÈÙ™œÙ]H™XÌÊŒ
NÂ‚ˆ›Üˆ
[HHÈHÈJÊÊHÂˆYˆ
ÙZYÚÖÚWHˆŒ
HÂˆ[›Û™R[™^H[
›Û™R[™XÙ\ÖÚWJNÂˆYˆ
›Û™R[™^[P›Û™\ÊHÂˆ™XÍŒH^[™]Ú
›Û™U^\™K]™XÌŠ›Û™R[™^
K
NÂˆ™XÍŒHH^[™]Ú
›Û™U^\™K]™XÌŠK›Û™R[™^
K
NÂˆ™XÍŒˆH^[™]Ú
›Û™U^\™K]™XÌŠ‹›Û™R[™^
K
NÂˆ˜\Ú\È
ÏHÙZYÚÖÚWH
ˆX]ÊŒžŒžKŒž‹ŒËŒKžŒKžKŒKž‹ŒKËŒ‹ž
NÂˆÙ™œÙ]
ÏHÙZYÚÖÚWH
ˆ™XÌÊŒ‹žKŒ‹ž‹Œ‹ÊNÂˆBˆBˆB‚ˆÙ[\ˆH˜\Ú\È
ˆÙ[\ˆ
ÈÙ™œÙ]Â‚ˆX]ÈÛÝˆHX]Ê^^ž‹ž^ž^‹ž^ž^‹žK^ž^‹ž^^ž‹žK^ž^‹ž‹^ž^‹žK^ž^‹ž‹^^ž‹žŠNÂˆÛÝˆH˜\Ú\È
ˆÛÝˆ
ˆ˜[œÜÜÙJ˜\Ú\ÊNÂˆ^^žˆH™XÌÊÛÝ–ÌVÌKÛÝ–ÌWVÌWKÛÝ–Ì—VÌ—JNÂˆ^ž^ˆH™XÌÊÛÝ–ÌVÌWKÛÝ–ÌVÌ—KÛÝ–ÌWVÌ—JNÂˆB˜
NÛ™]ÈØJ™]ÈÊLKLKLJK™]ÈÊKKJJK™]ÈÊLKLËJK››Ü›X[^™J
K™]ÈŠKKJK™]ÈŠKKJK™]ÈÊKKJK™]ÈØJ™]ÈÊL‹LKLŠK™]ÈÊ‹KŠJK™]ÈÊLK
K™]ÈŠKKJK™]ÈŠŒKŒKJK™]ÈÊŒKKŒJNÝ˜\ˆN^ÝÎ˜Üš\Ý˜[X‹[Y]XØ\œ[N˜[X‹\[[ž\›Þ[X[Ž˜[X‹\[[žY\Ý[Î˜[X‹]\L˜[™^Yš[™Ù\‹[Y]XØ\œ[LN˜[™^Yš[™Ù\‹\[[ž\›Þ[X[LŽ˜[™^Yš[™Ù\‹\[[žZ[\›YYX]XLÎ˜[™^Yš[™Ù\‹\[[žY\Ý[M˜[™^Yš[™Ù\‹]\L˜ZYKYš[™Ù\‹[Y]XØ\œ[LN˜ZYKYš[™Ù\‹\[[ž\›Þ[X[LŽ˜ZYKYš[™Ù\‹\[[žZ[\›YYX]XLÎ˜ZYKYš[™Ù\‹\[[žY\Ý[M˜ZYKYš[™Ù\‹]\Œ˜š[™ËYš[™Ù\‹[Y]XØ\œ[ŒN˜š[™ËYš[™Ù\‹\[[ž\›Þ[X[ŒŽ˜š[™ËYš[™Ù\‹\[[žZ[\›YYX]XŒÎ˜š[™ËYš[™Ù\‹\[[žY\Ý[˜š[™ËYš[™Ù\‹]\˜[šÞKYš[™Ù\‹[Y]XØ\œ[N˜[šÞKYš[™Ù\‹\[[ž\›Þ[X[Ž˜[šÞKYš[™Ù\‹\[[žZ[\›YYX]XÎ˜[šÞKYš[™Ù\‹\[[žY\Ý[˜[šÞKYš[™Ù\‹]\KSØš™XÝšÙ^\ÊN
KÎZœ™YXÙJ
K
OO™JÌK
KÎ^ÝÎŒŒKNŒ‹ŽŒËÎLKLN‹LŽËLÎŽMŽKLŒLLNŒLKLŽŒL‹LÎŒLËMŒMŒŒMKŒNŒM‹ŒŽŒMËŒÎŒNŒNKŒŒNŒŒKŽŒŒ‹ÎŒŒËŒKŽ^ÝÎ‹Œ‹‹ŒMKN‹ŒL‹Ž‹ŒLKÎ‹ŒKL‹ŒŒ‹LN‹ŒL‹LŽ‹ŒKLÎ‹ŒÍKM‹ŒKL‹ŒŒKLN‹ŒL‹LŽ‹ŒLÎ‹ŒÍKM‹ŒKŒ‹ŒNKŒN‹ŒLKŒŽ‹ŒÍKŒÎ‹ŒË‹Œ‹‹ŒL‹N‹ŒKŽ‹ŒËÎ‹ŒK‹ŒM_KNVÖØØX˜ØKØØLLXL˜LØMKØØLLXL˜LØMKØØŒŒXŒ˜ŒØKØØX˜ØWKŽVÖÎL—KÎNKM—KÎNKM—KÎNKM—KÎNKM—WKVØØMMKÎVØMMKÎY[˜Ý[ÛŠJ^Ü™]\›ˆK›YXYKœšYÚXšYÚ_JßJKÎSØš™XÝšÙ^\ÊÎ
KKŒ‹NJK
OO™K›Y\Ò[™Û™]ÈÎ›™]ÈÊK›YË˜^\ÖÌ—OÏÌ
K›YË˜]ÛœÖÌK˜[YOÏÌ
KJK›YË˜]ÛœÖÌWK˜[YOÏÌ
KK›YË˜^\ÖÌ×OÏÌ
K^JK
OO™KœšYÚ\Ò[™Û™]ÈÎ›™]ÈÊKœšYÚË˜^\ÖÌ—OÏÌ
KJK
OO™KœšYÚ\Ò[™ÈLN™KœšYÚË˜]ÛœÖÌOËœ™\ÜÙYÏÈLKžJK
OO™KœšYÚ\Ò[™ÈLN™KœšYÚË˜]ÛœÖÌWOËœ™\ÜÙYÏÈLKžKÔ]Y\ÝØÝ[\Ðœ›ÝÜÙ\Ÿš\Ú[Û“Ôßœ›ÝÜÙ\ŸXÛß[žXYÚXÓX\ÚNÊÛ\ÜÈ^ØÛÛœÝXÝÜŠ
^Ý\Ë›\ÝÛÛ›Û\œÕ\]OL\Ëš[™ÏV×K\Ëœ™[™\™\]œ™[™\™\‹\Ëž[˜]šYØ]Ü‹ž‹\Ë›[ÙOX[š]X[^š[™Ø\Ë›Û‘[\–]›Û‘[\–‹\Ë›Û‘^]]›Û‘^]‹\Ë™[˜X›R[™Ï]™[˜X›R[™ÏÏÈLK\Ë˜ÛÛ›Û\œÏ]˜ÛÛ›Û\œË›ÛZ\ÙKœ™\ÛÛ™J
K[Š

OOžÚYŠ]\ËžŸ]˜[ÝÓ[Øš[V‰‰™[˜Ý[ÛŠ
^Û]O[˜]šYØ]Ü‹\Ù\YÙ[ÏØÚYŠž\Ý
JJ\™]\›ˆLNÚYŠÐ[™›ÚYÚK\Ý
J_Ó[Øš[KÚK\Ý
JJ\™]\›ˆLÛ][˜]šYØ]Ü‹\Ù\YÙ[]NÜ™]\›ˆ	‰\[Ùˆ›[Øš[OOX›ÛÛX[˜Ý›[Øš[NˆL_J
J^Ý\Ë›[ÙOX›ÝÜÝ\ÜYÜ™]\›Ÿ]\Ë™[˜X›R[™É‰Š\Ëš[™ÏVÛ™]ÈÞ
Î›Y
K™]ÈÞ
ÎœšYÚ
WJNÛ]‹ŽÚYŠ™[[Y[Û]™[[Y[™[[Y[YÛYØÝ[Y[™Ù][[Y[žRY
™[[Y[Y
OÏÝ›ÚYŠYK˜Ü™X]P]ÛŠ
K]˜]ÛO[[\[Ùˆ˜]ÛOX›ÛÛX[˜ÞßN˜]ÛŠK[Š]›ÝÈ\œ›ÜŠ›È[[Y[Üˆ]Ûˆ›ÝšYY
NÛ‹œÝ[K™\Ü^OX›Û™X‹˜Û\ÜÓ\Ý˜Y
Y[˜
K\Ë˜]Û\‹\Ë™[[Y[[ŽÛ]O]›Û“[Ý\ÙSX]™SÜXÚ]OËÔÝš[™Ê
NÜ™]\›ˆHOO]›ÚY	‰Š‹˜Y]™[\Ý[™\Š[Ý\Ù[X]™X

OOžÛ‹œÝ[K›ÜXÚ]OZ_JK‹˜Y]™[\Ý[™\Š[Ý\ÙY[\˜

OOžÛ‹œÝ[K›ÜXÚ]OXJJK\Ëš[š]X[^™VŠ
_JK[Š

OO›Û”™XYOËŠ\Ë›[ÙHOOX›ÝÜÝ\ÜY
JK˜Ø]Ú
OOžØ[\
\œ›Üˆ[š]X[^š[™ÈÜ\šÖŽˆ	Ù_X
_J_X\Þ[˜È[š]X[^™VŠJ^ÚYŠ]\ËžŸ]\Ë™[[Y[
\™]\›ŽÛ]]\Ë™[[Y[^ÝœŽ–Ø[[Y\œÚ]™K]œ˜K\Ž–Ø[[Y\œÚ]™KX\˜K\œŽ–Ø[[Y\œÚ]™KX\˜[[Y\œÚ]™K]œ˜Kœ˜\Ž–Ø[[Y\œÚ]™K]œ˜[[Y\œÚ]™KX\˜_VÙK›[ÙOÏØœ˜\˜NÚYŠ[Š]›ÝÈ\œ›ÜŠ[˜[Y[ÙNˆ	ÙK›[Ù_X
NÛ][[Ù›ÜŠ]HÙˆŠZYŠ]ØZ]\Ëž‹š\ÔÙ\ÜÚ[Û”Ý\ÜY
JJ^ÜYNØœ™XZßZYŠ\Š^Ý\Ë›[ÙOX›ÝÜÝ\ÜYÜ™]\›Ÿ]\Ë›[ÙO\ŽÛ]OYKœ™Y™\™[˜ÙTÜXÙU\OÏØØØ[Ý\Ëœ™[™\™\‹ž‹™[˜X›YHL\Ëœ™[™\™\‹ž‹œÙ]™Y™\™[˜ÙTÜXÙU\JJKK™š^Y›Ý™X][ÛˆOO]›ÚY	‰\Ëœ™[™\™\‹ž‹œÙ]›Ý™X][ÛŠK™š^Y›Ý™X][ÛŠNÛ]OYK™œ˜[YPY™™\”ØØ[Q˜XÝÜÏËNÝ\Ëœ™[™\™\‹ž‹œÙ]œ˜[YXY™™\”ØØ[Q˜XÝÜŠJNÛ]ÏYKœÙ\ÜÚ[Û’[š]Ë›Ü[Û˜[™X]\™\ÏÏÖ×NÙK™[˜X›R[™É‰›Ëœ\Ú
[™]˜XÚÚ[™Ø
NÛ]ÏYKœÙ\ÜÚ[Û’[š]Ëœ™\]Z\™Y™X]\™\ÏÏÖ×NÜËœ\Ú
JK\ËœÙ\ÜÚ[Û’[š]^Ë‹‹™KœÙ\ÜÚ[Û’[š]Ü[Û˜[™X]\™\Î›Ë™\]Z\™Y™X]\™\ÎœßK˜Y]™[\Ý[™\ŠÛXÚØ

OOžÝ\ËÙÙÛVŠ
_JK\Ë\]Q[[Y[

_X\Þ[˜ÈÙÙÛVŠ
^ÚYŠ\Ëž‰‰\ËœÙ\ÜÚ[Û’[š]
^ÚYŠ\ËœÙ\ÜÚ[ÛŠ]\ËœÙ\ÜÚ[Û‹™[™

NÙ[ÙHž^Û]O]\Ë›[ÙKX]ØZ]\Ëž‹œ™\]Y\ÝÙ\ÜÚ[ÛŠK\ËœÙ\ÜÚ[Û’[š]
NÝ\ËœÙ\ÜÚ[Û]Û]J
OOžÝËœ™[[Ý™Q]™[\Ý[™\Š[™ŠKËœ™[[Ý™Q]™[\Ý[™\Šš\ÚXš[]XÚ[™ÙXJK\ËœÙ\ÜÚ[Û]›ÚY\Ë\]Q[[Y[

K\Ë›Û‘^]ËŠ
_K]š\ÚXš[]TÝ]KOJ
OOžÝËš\ÚXš[]TÝ]OOOXš\ÚX›KX›\œ™Y	‰œOOXš\ÚX›X	‰Ë™[™

K]Ëš\ÚXš[]TÝ]_NÜ™]\›ˆ\ËœÙ\ÜÚ[ÛË˜Y]™[\Ý[™\Š[™ŠK\ËœÙ\ÜÚ[ÛË˜Y]™[\Ý[™\Šš\ÚXš[]XÚ[™ÙXJK]ØZ]\Ëœ™[™\™\‹ž‹œÙ]Ù\ÜÚ[ÛŠ\ËœÙ\ÜÚ[ÛŠK\Ë›Û‘[\–ËŠ
_XØ]Ú
J^ØÛÛœÛÛK™\œ›ÜŠ\œ›Üˆ™\]Y\Ý[™ÈˆÙ\ÜÚ[Û˜J___]\]Q[[Y[

^Û]O]\Ë›[ÙK]\Ë™[[Y[ÚYŠ
^ÝœÝ[K™\Ü^OX˜Û\ÜÓ\Ýœ™[[Ý™JY[˜
NÛ]]\[Ùˆ\Ë˜]ÛOX›ÛÛX[˜ÞßN\Ë˜]ÛŽÚYŠŠ^ÚYŠ\ËœÙ\ÜÚ[ÛŠ^Û]JOOOX[[Y\œÚ]™K]œ˜Û‹™^]œ’[›‹™^]\’[
OÏÛ‹™^]’[OJOOOX[[Y\œÚ]™K]œ˜Û‹™^]œ•^›‹™^]\•^
OÏÛ‹™^]•^ÜÝš[›™\’S\Ž^ÛÛ[Z_
OOOX[[Y\œÚ]™K]œ˜ØVU”˜˜VUT˜
_Y[Ù^Û]JOOOX[[Y\œÚ]™K]œ˜Û‹™[\•œ’[›‹™[\\’[
OÏÛ‹™[\–’[OJOOOX[[Y\œÚ]™K]œ˜Û‹™[\•œ•^›‹™[\\•^
OÏÛ‹™[\–•^ÜÝš[›™\’S\Ž^ÛÛ[Z_
OOOX[[Y\œÚ]™K]œ˜ØS•Tˆ”˜˜S•TˆT˜
_]œÝ[K™\Ü^OX__\Ý]XÈÜ™X]P]ÛŠ
^Û]OYØÝ[Y[˜Ü™X]Q[[Y[
]Û˜
NÜ™]\›ˆØš™XÝ˜\ÜÚYÛŠKœÝ[KÜÜÚ][ÛŽ˜XœÛÛ]X›ÝÛN˜ŒY˜L	X˜[œÙ›Ü›N˜˜[œÛ]V
ML	JXY[™Î˜›Ü™\Ž˜œÛÛYÙ™™˜›Ü™\”˜Y]\Î˜Mœ˜XÚÙÜ›Ý[™˜™Ø˜JŒJXÛÛÜŽ˜Ù™™˜›Û˜›ÛŽØ[œË\Ù\šY˜^[YÛŽ˜Ù[\˜\Ù\”Ù[XÝ˜›Û™X’[™^˜NNXJKØÝ[Y[˜›ÙK˜\[™Ú[
JK_^”Ý\ÜY

^Ü™]\›ˆH]\ËžŸ\Ý]XÞÝ\Ë’›Ú[[[O[N\Ý]XÞÝ\Ë’“ÒS•ÒQÏZ\Ý]XÞÝ\Ë“•SWÒ“ÒS•ÏYÎ\Ý]XÞÝ\Ë’“ÒS•ÒS‘VWÎ\Ý]XÞÝ\Ë’“ÒS•ÔQUTÏ]Ž\Ý]XÞÝ\Ë’“ÒS•ÔÑQÓQS•Ï^N\Ý]XÞÝ\Ë’“ÒS•ÔÑQÓQS•ÔÕTÏXŽ\Ý]XÞÝ\Ë’“ÒS•ÕTÏ^\Ý]XÞÝ\Ë‘’S‘ÑT—ÕTÏTÎ\Ý]XÞÝ\Ë’[™PÎ\Ý]XÞÝ\Ë’S‘Ï]Î[Y

^Ü™]\›ˆ\Ëš[™ÖÌ_\šYÚ

^Ü™]\›ˆ\Ëš[™ÖÌW_]\]PÛÛ›Û\œÊJ^Û]YKœ\™[\\™›Ü›X[˜ÙK››ÝÊ
KJ‹J\Ë›\ÝÛÛ›Û\œÕ\]_ŠJKÌYLÎÝ\Ë›\ÝÛÛ›Û\œÕ\]O[ŽÛ]O^ßNÙ›ÜŠ]HÙˆ\Ëœ™[™\™\‹ž‹™Ù]Ù\ÜÚ[ÛŠ
OËš[œ]ÛÝ\˜Ù\ÏÏÖ×J^Û]YK™Ø[Y\YÝ	‰ŠKš[™Y™\ÜÏOOXYKš[™Y™\ÜÏOOXšYÚ
I‰ŠVÙKš[™Y™\Ü×O]Kš[™Y™\ÜÏOOXYÚK›Y\Ò[™HHYKš[™™Kš[™Y™\ÜÏOOXšYÚ	‰ŠKœšYÚ\Ò[™HHYKš[™
J_[]OJ\Ë˜ÛÛ›Û\œÏË™Ù]›Ý]OÏÙ^
JK\ÊNÚYŠK›][\J™]ÈÊ\Ë˜ÛÛ›Û\œÏËœ›Ý]TÜYYÏÍ\Ë˜ÛÛ›Û\œÏËœ›Ý]TÜYYÏÍ\Ë˜ÛÛ›Û\œÏËœ›ÛÜYYÏÌŠJKK›X[š][“[™Ý

OŒ
^ØK›][\TØØ[\ŠŠNÛ][™]ÈÜŠXKžKXKžKž‹V˜
KO[™]È›Š
KœÙ]œ›ÛQ][\ŠŠKÏYK™Ù]ÛÜ›ÜÚ][ÛŠ™]ÈÊNÝœ\™[ËÛÜ›ÓØØ[
ÊKœÜÚ][Û‹œÝXŠÊKœÜÚ][Û‹˜\T]X]\›š[ÛŠJKœÜÚ][Û‹˜Y
ÊKœ]X]\›š[Û‹œ™[][\JJ_[]ÏJ\Ë˜ÛÛ›Û\œÏË™Ù][Ý™OÏÑN
JK\ÊKÏ]\Ë˜ÛÛ›Û\œÏË›[Ý™TÜYYÏÌNÊ\Ë˜ÛÛ›Û\œÏË™Ù]˜\ÝÏÝ
JK\ÊI‰ŠÊMJK
\Ë˜ÛÛ›Û\œÏË™Ù]ÛÝÏÏÛž
JK\ÊI‰ŠÊU
K\Ë˜ÛÛ›Û\œÏË›[Ý™RXY[™ÏÛË˜\T]X]\›š[ÛŠKœ]X]\›š[ÛŠN\Ë˜ÛÛ›Û\œÏË›[Ý™Q\™XÝ[Û‰‰Š^œÙ]œ›ÛT]X]\›š[ÛŠKœ]X]\›š[Û‹V˜
K^žL^žLÞœÙ]œ›ÛQ][\Š^
KË˜\T]X]\›š[ÛŠÞ
JKË˜\T]X]\›š[ÛŠœ]X]\›š[ÛŠKË›][\TØØ[\ŠŠœÊKœÜÚ][Û‹˜Y
Ê_]\]R[™ÊÞ‘œ˜[YN™_J^Û]]\Ëœ™[™\™\‹ž‹™Ù]Ù\ÜÚ[ÛŠ
NÚYŠ]
\™]\›ŽÛ]]\Ëœ™[™\™\‹ž‹™Ù]™Y™\™[˜ÙTÜXÙJ
NÚYŠ‰‰™K™Ù]›Ú[ÜÙJ^Ù›ÜŠ]HÙˆ\Ëš[™ÊYI‰ŠK›\Ý›Ú[ÏYKš›Ú[ËKš›Ú[Ï]›ÚY
NÙ›ÜŠ]ˆÙˆš[œ]ÛÝ\˜Ù\Ê^ÚYŠ\‹š[™
XÛÛ[YNÛ]\‹š[™Y™\ÜËO]\Ëš[™ÖÝOOPÎ›YÌŒWNÚYŠJY›ÜŠ]Ùˆ
^Û]O\‹š[™™Ù]
NÝJNÚYŠJ^Û]YK™Ù]›Ú[ÜÙJKŠNÚYŠŠ^Û]ÜÜÚ][ÛŽ™KÜšY[][ÛŽ›ŸO\‹˜[œÙ›Ü›NÚKš›Ú[ß^ßKKš›Ú[ÖÝO^ÜÜÚ][ÛŽ›™]ÈÊKžKžKKžŠK]X]\›š[ÛŽ›™]È›Š‹ž‹žK‹ž‹‹ÊK˜Y]\ÎŽÝ_______[XZÙR›Ú[Ü]ÊJ^Û][™]ÈÞ
JNÜ™]\›ˆ›Û‘œ˜[YOJ
OOžÛ]]\Ëš[™ÖÙOOOPÎ›YÌŒWOËš›Ú[ÎÝ\]R›Ú[ÊŠ_K\Û˜\ÚÝ[™ÊJ^Ü™]\›žÝ[YN™K[™Î–Ý\Ëš[™ÖÌOËœÛ˜\ÚÝ›Ú[Ê
K\Ëš[™ÖÌWOËœÛ˜\ÚÝ›Ú[Ê
W___JNÝ˜\ˆ^YOO“X]œ›Ý[™
JŒYM
KÌYM^[™]ÈÜŠV˜
KÞ[™]È›ŽÛ™]È›ŽÝ˜\ˆÞXÛ\ÜÈ^ØÛÛœÝXÝÜŠJ^Ý\Ëš[™Y_\Ý]XÈ™]Ñœ›ÛTÛ˜\ÚÝ
Š^Û][™]ÈJ
NÜ‹š›Ú[Ï^ßNÙ›ÜŠ]HÙˆ
^Û][–ÙWNÝ	‰Š‹š›Ú[ÖÙWO^ÜÜÚ][ÛŽ›™]ÈÊœÜÖÌKœÜÖÌWKœÜÖÌ—JK]X]\›š[ÛŽ›™]È›Šœ]X]ÌKœ]X]ÌWKœ]X]Ì—Kœ]X]Ì×JK˜Y]\Îœ˜Y]\ßJ_\™]\›ˆŸ]˜[Y

^Ü™]\›ˆH]\Ëš›Ú[ß\Û˜\ÚÝ›Ú[Ê
^ÚYŠ]\Ëš›Ú[Ê\™]\›ŽÛ]O^ßNÙ›ÜŠ]Ùˆ
^Û]]\Ëš›Ú[ÖÝNÛ‰‰ŠVÝO^ÜÜÎ›‹œÜÚ][Û‹Ð\œ˜^J
K›X\
^
K]X]›‹œ]X]\›š[Û‹Ð\œ˜^J
K›X\
^
K˜Y]\Îš^
‹œ˜Y]\Ê_J_\™]\›ˆ_]Ñ›]\œ˜^J
^ÚYŠ]\Ëš›Ú[Ê\™]\›ŽÛ]O[™]È›Ø]Ì\œ˜^JMÍŠNÙVÌO]\Ëš[™OOPÎ›YÌŒNÛ]LNÙ›ÜŠ]ˆÙˆ
^Û]]\Ëš›Ú[ÖÛ—NÜ‰‰ŠVÝO\‹œÜÚ][Û‹žVÝ
ÌWO\‹œÜÚ][Û‹žKVÝ
Ì—O\‹œÜÚ][Û‹ž‹VÝ
Ì×O\‹œ]X]\›š[Û‹žVÝ
ÍO\‹œ]X]\›š[Û‹žKVÝ
ÍWO\‹œ]X]\›š[Û‹ž‹VÝ
Í—O\‹œ]X]\›š[Û‹ÊK
ÏMß\™]\›ˆ__KÞXÛ\ÜÈ^[™È˜žØÛÛœÝXÝÜŠJ^ÜÝ\\ŠßJK\ËœØÜ˜]ÚÙ[\[™]ÈË\ËœØÜ˜]Ú]X][™]È›ŠJK\ËœØÜ˜]ÚØØ[\Ï[™]ÈÊ
KœÙ]ØØ[\ŠŒJK\ËœØÜ˜]ÚÛÛÜ[™]ÈŠKKJK\Ëš[™Y_]\]R›Ú[ÊJ^ÚYŠ\Ëš\ÚX›OHLKY_]\ËœXÚÙYÜ]Ê\™]\›ŽÝ\Ëš\ÚX›OHLÛ]LÙ›ÜŠ]ˆÙˆ
^Û]YVÛ—NÜ‰‰Š\ËœØÜ˜]ÚÙ[\‹˜ÛÜJ‹œÜÚ][ÛŠK\ËœØÜ˜]Ú]X]˜ÛÜJ‹œ]X]\›š[ÛŠK\ËœØÜ˜]ÚØØ[\ËœÙ]
‹œ˜Y]\ËÍJœ‹œ˜Y]\ËKJœ‹œ˜Y]\ÊK\ËœXÚÙYÜ]ËœÙ]Ü]
\ËœØÜ˜]ÚÙ[\‹\ËœØÜ˜]ÚØØ[\Ë\ËœØÜ˜]Ú]X]ÍK\ËœØÜ˜]ÚÛÛÜŠK
ÏLJ_]\ËœXÚÙYÜ]Ë›[TÜ]Ï]\ËœXÚÙYÜ]Ë›™YYÕ\]OHL\Ë›[TÜ]Ï]\Ë\]U™\œÚ[ÛŠ
__NÛ™]ÈÊLJK™]ÈÊJK™]ÈÊLK
K™]ÈÊK
K™]ÈÊK
K™]ÈÊLK
K™]ÈÊLJK™]ÈÊJK™]ÈÊLK
K™]ÈÊK
K™]ÈÊK
K™]ÈÊLK
K™]ÈÊJK™]ÈÊLJK™]ÈÊLK
K™]ÈÊK
K™]ÈÊLK
K™]ÈÊK
K™]ÈÊK
NÝ˜\ˆYØÝ[Y[œ]Y\žTÙ[XÝÜŠÜ™\ÙX\˜ÚX\
K^YØÝ[Y[œ]Y\žTÙ[XÝÜŠÜØÙ[™X
KYØÝ[Y[œ]Y\žTÙ[XÝÜŠÜÝ]\Ø
KžYØÝ[Y[œ]Y\žTÙ[XÝÜŠÜÝ]\Ë]]X
KYØÝ[Y[œ]Y\žTÙ[XÝÜŠÜÝ]\ËY]Z[
K^YØÝ[Y[œ]Y\žTÙ[XÝÜŠÙ\œ›Ü˜
K[™]È™ÊØØ[˜\Î^[X[X\ÎˆLK[NˆLÝÙ\”™Y™\™[˜ÙN˜YÚ\\™›Ü›X[˜ÙXJNÚœÙ]^[˜][ÊX]›Z[ŠÚ[™ÝË™]šXÙT^[˜][ßKKJJKœÙ]Ú^™J˜ÛY[ÚY˜ÛY[ZYÚLJKœÙ]ÛX\ÛÛÜŠNYNMKJNÝ˜\ˆÞ[™]ÈÙÞ˜˜XÚÙÜ›Ý[™[™]ÈŠNYNMJNÝ˜\ˆÞ[™]ÈÊŒÍMÌMNMM‹ŒÍLÌŒNLNLËKŒÍLŒÌŒÍŠKž[™]È[
MŽ˜ÛY[ÚYÛ˜ÛY[ZYÚŒKL
NÝžœÜÚ][Û‹œÙ]
KÍKŒLM‹ËNLÊKž\œÙ]
LK
Kž›ÛÚÐ]
Þ
NÝ˜\ˆ^[™]È—Êž^
NÞ^\™Ù]˜ÛÜJÞ
K^™[˜X›Q[\[™ÏHL^™[\[™Ñ˜XÝÜKŒÍK^™[˜X›T[HLK^›Z[‘\Ý[˜ÙOL‹K^›X^\Ý[˜ÙON^›Z[”Û\[™ÛOKŒK^›X^Û\[™ÛOLËŒMNLLÍŽÝ˜\ˆž]žœÜÚ][Û‹˜ÛÛ™J
KSX]˜][ŒŠžžWÞžžž‹WÞžŠKÞSX]š\Ý
žžWÞžžž‹WÞžŠKÞXžžKWÞžKÞ[™]ÈÎ
Ü™[™\™\Žš›ØØ[Y\ÝY[ŒŸJNÙÞ˜Y
Þ
NÝÚ[™ÝË—×Û›ÔÝYÙL^ÜÙ]˜XÚÙÜ›Ý[™™[˜Ý[ÛŠJ^ÚYŠOOOX˜[œÜ\™[
^ÙÞ˜˜XÚÙÜ›Ý[™[[ÚœÙ]ÛX\ÛÛÜŠ
NÛ˜Û\ÜÓ\Ý˜Y
ÝYÙL‹]˜[œÜ\™[
_Y[Ù^ÙÞ˜˜XÚÙÜ›Ý[™[™]ÈŠJNÚœÙ]ÛX\ÛÛÜŠKJNÛ˜Û\ÜÓ\Ýœ™[[Ý™JÝYÙL‹]˜[œÜ\™[
_Zœ™[™\ŠÞž
_KÙ]ÛX\[N™[˜Ý[ÛŠ
^Ü™]\›ˆ™Ù]ÛX\[J
_K\Õ˜[œÜ\™[™[˜Ý[ÛŠ
^Ü™]\›ˆÞ˜˜XÚÙÜ›Ý[™OO[[	‰š™Ù]ÛX\[J
OOOLKÙ]Û\[™ÛN™[˜Ý[ÛŠ
^Ü™]\›ˆ^™Ù]Û\[™ÛJ
__NÙØÝ[Y[œ]Y\žTÙ[XÝÜ[
Ù]KX™×X
K™›Ü‘XXÚ
OO™K˜Y]™[\Ý[™\ŠÛXÚØ

OOžÙØÝ[Y[œ]Y\žTÙ[XÝÜ[
Ù]KX™×X
K™›Ü‘XXÚ
O˜Û\ÜÓ\ÝÙÙÛJXÝ]™XOOYJJNÝÚ[™ÝË—×Û›ÔÝYÙL‹œÙ]˜XÚÙÜ›Ý[™
K™]\Ù]˜™Ê_JJNÝÚ[™ÝË—×Û›ÔÝYÙL‹œÙ]˜XÚÙÜ›Ý[™
˜[œÜ\™[
NÝ˜\ˆ[[^XÜšYÚ[˜[MOLOHLO^ÛÜšYÚ[˜[žÝ\›˜‹Û[Ù[Ë˜š[˜X™[˜9c§ù§+ÛÝ[ŒÌÌK™\Z\ŽžÝ\›˜‹Û[Ù[Ë˜š[˜X™[˜ŒØØ[XÛÝ[ŒÌÌK˜XÚÙÜ›Ý[™žÝ\›˜‹Û[Ù[Ë˜š[˜X™[˜: ã9¦kùb!ºfè˜ÛÝ[ŒŽŸK™Yš[™NžÝ\›˜‹Û[Ù[Ë˜š[˜X™[˜9l`9¢`:*¯ù¥mL]ÛÝ[ŒÌÌKš[˜[žÝ\›˜‹Û[Ù[Ë˜š[˜X™[˜9ílyd"9/ë¹oªXÛÝ[ŒÌÌ_NÙ[˜Ý[ÛˆJ
^Õ	‰ŠÞœ™[[Ý™J
K™\ÜÜÙJ
K[[œ™[™\“\ÝË™\ÜÜÙJ
J_X\Þ[˜È[˜Ý[ÛˆMJJ^Û]JÊÙMNÑ^YNÙØÝ[Y[œ]Y\žTÙ[XÝÜ[
Ù]K[[Ù[X
K™›Ü‘XXÚ
O˜Û\ÜÓ\ÝÙÙÛJXÝ]™X™]\Ù]›[Ù[OOYJJNÛ][VÙWNÛ^šY[HLšY[HLKž^ÛÛ[X	Û‹›X™[xà¤º*«xàoú/¯8à¤øàiøàa8ào¸àfX^ÛÛ[X9¦¥ùcíùc%¸àè¸àáøàêøà¤¹©':*/8àeøài¸àa8ào¸àfXJ
NÝž^Û]OX]ØZ]Ú[™ÝË—×Û›ÓÜ[Š
NÚYŠOOYMJ^ÚK™š[

NÜ™]\›ŸZYŠ[™]È˜ŠÙš[Pž]\ÎšKš[S˜[YN˜Ü˜Z]œÜ˜JKÞ˜Y

K]ØZ]š[š]X[^™YOOYMJ^ÜJ
NÜ™]\›ŸYšY[HL^ÛÛ[XÔˆ0­È	Û‹˜ÛÝ[ÓØØ[TÝš[™Ê
_HØ]\ÜÚX[˜ØÝ[Y[œ]Y\žTÙ[XÝÜŠÛ[Ù[[Y]X
K^ÛÛ[X	Û‹›X™[H0­ÈÔˆ0­È	Û‹˜ÛÝ[ÓØØ[TÝš[™Ê
_HØ]\ÜÚX[˜XØ]Ú
J^ÚYŠOOYMJ\™]\›ŽÙšY[HL^^ÛÛ[X	Û‹›X™[xàkº*«xàoú/¯8àoøàjùi,y¥eøàeøào¸àeøàgÎˆ	ÙK›Y\ÜØYÙ_X^šY[HL__BÚ[™ÝË˜Y]™[\Ý[™\Š™\Ú^™X[˜Ý[ÛŠ
^ÚœÙ]^[˜][ÊX]›Z[ŠÚ[™ÝË™]šXÙT^[˜][ßKKJJKœÙ]Ú^™J˜ÛY[ÚY˜ÛY[ZYÚLJKž˜\ÜXÝ[˜ÛY[ÚYÛ˜ÛY[ZYÚž™›ÝLŠ“X]˜][ŠX][Š‹™YÕÔ˜Y
MŽ
KÌŠKÝž˜\ÜXÝ
J™‹”Q‘QËž\]T›Ú™XÝ[Û“X]š^

_KÜ\ÜÚ]™NˆLJKØÝ[Y[œ]Y\žTÙ[XÝÜ[
Ù]K[[Ù[X
K™›Ü‘XXÚ
OO™K˜Y]™[\Ý[™\ŠÛXÚØ

OOšMJK™]\Ù]›[Ù[
JJKØÝ[Y[œ]Y\žTÙ[XÝÜ[
Ù]KX[™ÛWX
K™›Ü‘XXÚ
OO™K˜Y]™[\Ý[™\ŠÛXÚØ

OO™[˜Ý[ÛŠJ^Û]SX]›X^
^™Ù]\Ý[˜ÙJ
KÞ
K^YJ“X]”KÌNÝžœÜÚ][Û‹œÙ]
Þž
Ý
“X]œÚ[ŠŠKÞžJÐÞÞžŠÝ
“X]˜ÛÜÊŠJKž›ÛÚÐ]
Þ
K^\™Ù]˜ÛÜJÞ
K^\]J
K^˜]]Ô›Ý]OHLKØÝ[Y[œ]Y\žTÙ[XÝÜ[
Ù]KX[™ÛWX
K™›Ü‘XXÚ
O˜Û\ÜÓ\ÝÙÙÛJXÝ]™X[X™\Š™]\Ù]˜[™ÛJOOOYJJKØÝ[Y[œ]Y\žTÙ[XÝÜŠÜÜ[˜
K˜Û\ÜÓ\Ýœ™[[Ý™JXÝ]™X
_J[X™\ŠK™]\Ù]˜[™ÛJJJJKØÝ[Y[œ]Y\žTÙ[XÝÜ[
Ù]K][X
K™›Ü‘XXÚ
OO™K˜Y]™[\Ý[™\ŠÛXÚØ

OO™[˜Ý[ÛŠJ^Û]SX]›X^
^™Ù]\Ý[˜ÙJ
KÞ
K]žœÜÚ][Û‹˜ÛÛ™J
KœÝXŠÞ
KSX]˜][ŒŠ‹ž‹žŠKOYJ“X]”KÌNO]
“X]˜ÛÜÊJNÝžœÜÚ][Û‹œÙ]
Þž
ØJ“X]œÚ[ŠŠKÞžJÝ
“X]œÚ[ŠJKÞžŠØJ“X]˜ÛÜÊŠJKž›ÛÚÐ]
Þ
K^\™Ù]˜ÛÜJÞ
K^\]J
K^˜]]Ô›Ý]OHLKØÝ[Y[œ]Y\žTÙ[XÝÜ[
Ù]K][X
K™›Ü‘XXÚ
O˜Û\ÜÓ\ÝÙÙÛJXÝ]™X[X™\Š™]\Ù][
OOOYJJKØÝ[Y[œ]Y\žTÙ[XÝÜŠÜÜ[˜
K˜Û\ÜÓ\Ýœ™[[Ý™JXÝ]™X
_J[X™\ŠK™]\Ù][
JJJKØÝ[Y[œ]Y\žTÙ[XÝÜŠÜÜ[˜
K˜Y]™[\Ý[™\ŠÛXÚØOOžÞ^˜]]Ô›Ý]OH^^˜]]Ô›Ý]K^˜]]Ô›Ý]TÜYYKKK˜Ý\œ™[\™Ù]˜Û\ÜÓ\ÝÙÙÛJXÝ]™X^˜]]Ô›Ý]J_JKØÝ[Y[œ]Y\žTÙ[XÝÜŠÙ[ØÜ™Y[˜
K˜Y]™[\Ý[™\ŠÛXÚØ\Þ[˜Ê
OOžÙØÝ[Y[™[ØÜ™Y[‘[[Y[Ø]ØZ]ØÝ[Y[™^][ØÜ™Y[ËŠ
N˜]ØZ]œ™\]Y\Ý[ØÜ™Y[ËŠ
_JKØÝ[Y[˜Y]™[\Ý[™\Šš\ÚXš[]XÚ[™ÙX

OOžÝOHYØÝ[Y[šY[ŸJKœÙ][š[X][Û“ÛÜ


OOžÝI‰Š^\]J
Kœ™[™\ŠÞž
J_JKMJ^
NÂ