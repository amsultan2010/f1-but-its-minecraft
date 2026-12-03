(()=>{var Ds="169";var vn=0,Us=1,ks=2;var Ji=1;var Ki=100;var ji=204,Qi=205;var ts=0,es=1,ns=2,Wn=3,is=4,ss=5,rs=6,as=7,Ns=0;var Fs=300;var Xn=1e3,sn=1001,os=1002,Bs=1003;var Os=1006;var Vi=1008;var zs=1009;var tr=1015;var Hs=1023;var qn=2300,Si=2301,ni=2302,ls=2400,cs=2401,hs=2402;var Vs=0;var Gi="",me="srgb",Wi="srgb-linear",er="display-p3",Gs="display-p3-linear",Ei="linear",us="srgb",fs="rec709",ds="p3";var Xe=7680;var ps=519;var ms=35044;var Tn=2e3,gs=2001,an=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _l=Math.PI/180,vl=180/Math.PI;function wn(){let x=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kt[x&255]+Kt[x>>8&255]+Kt[x>>16&255]+Kt[x>>24&255]+"-"+Kt[t&255]+Kt[t>>8&255]+"-"+Kt[t>>16&15|64]+Kt[t>>24&255]+"-"+Kt[e&63|128]+Kt[e>>8&255]+"-"+Kt[e>>16&255]+Kt[e>>24&255]+Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]).toLowerCase()}function ne(x,t,e){return Math.max(t,Math.min(e,x))}function nr(x,t){return(x%t+t)%t}function ii(x,t,e){return(1-e)*x+e*t}function fn(x,t){switch(t.constructor){case Float32Array:return x;case Uint32Array:return x/4294967295;case Uint16Array:return x/65535;case Uint8Array:return x/255;case Int32Array:return Math.max(x/2147483647,-1);case Int16Array:return Math.max(x/32767,-1);case Int8Array:return Math.max(x/127,-1);default:throw new Error("Invalid component type.")}}function te(x,t){switch(t.constructor){case Float32Array:return x;case Uint32Array:return Math.round(x*4294967295);case Uint16Array:return Math.round(x*65535);case Uint8Array:return Math.round(x*255);case Int32Array:return Math.round(x*2147483647);case Int16Array:return Math.round(x*32767);case Int8Array:return Math.round(x*127);default:throw new Error("Invalid component type.")}}var Zt=class x{constructor(t=0,e=0){x.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yt=class x{constructor(t,e,i,n,s,o,h,f,l){x.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,h,f,l)}set(t,e,i,n,s,o,h,f,l){let a=this.elements;return a[0]=t,a[1]=n,a[2]=h,a[3]=e,a[4]=s,a[5]=f,a[6]=i,a[7]=o,a[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],h=i[3],f=i[6],l=i[1],a=i[4],r=i[7],c=i[2],d=i[5],u=i[8],p=n[0],m=n[3],g=n[6],_=n[1],v=n[4],y=n[7],b=n[2],w=n[5],C=n[8];return s[0]=o*p+h*_+f*b,s[3]=o*m+h*v+f*w,s[6]=o*g+h*y+f*C,s[1]=l*p+a*_+r*b,s[4]=l*m+a*v+r*w,s[7]=l*g+a*y+r*C,s[2]=c*p+d*_+u*b,s[5]=c*m+d*v+u*w,s[8]=c*g+d*y+u*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],h=t[5],f=t[6],l=t[7],a=t[8];return e*o*a-e*h*l-i*s*a+i*h*f+n*s*l-n*o*f}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],h=t[5],f=t[6],l=t[7],a=t[8],r=a*o-h*l,c=h*f-a*s,d=l*s-o*f,u=e*r+i*c+n*d;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/u;return t[0]=r*p,t[1]=(n*l-a*i)*p,t[2]=(h*i-n*o)*p,t[3]=c*p,t[4]=(a*e-n*f)*p,t[5]=(n*s-h*e)*p,t[6]=d*p,t[7]=(i*f-l*e)*p,t[8]=(o*e-i*s)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,h){let f=Math.cos(s),l=Math.sin(s);return this.set(i*f,i*l,-i*(f*o+l*h)+o+t,-n*l,n*f,-n*(-l*o+f*h)+h+e,0,0,1),this}scale(t,e){return this.premultiply(si.makeScale(t,e)),this}rotate(t){return this.premultiply(si.makeRotation(-t)),this}translate(t,e){return this.premultiply(si.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},si=new yt;function ir(x){for(let t=x.length-1;t>=0;--t)if(x[t]>=65535)return!0;return!1}function _s(x){return document.createElementNS("http://www.w3.org/1999/xhtml",x)}var vs=new yt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),xs=new yt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),dn={[Wi]:{transfer:Ei,primaries:fs,luminanceCoefficients:[.2126,.7152,.0722],toReference:x=>x,fromReference:x=>x},[me]:{transfer:us,primaries:fs,luminanceCoefficients:[.2126,.7152,.0722],toReference:x=>x.convertSRGBToLinear(),fromReference:x=>x.convertLinearToSRGB()},[Gs]:{transfer:Ei,primaries:ds,luminanceCoefficients:[.2289,.6917,.0793],toReference:x=>x.applyMatrix3(xs),fromReference:x=>x.applyMatrix3(vs)},[er]:{transfer:us,primaries:ds,luminanceCoefficients:[.2289,.6917,.0793],toReference:x=>x.convertSRGBToLinear().applyMatrix3(xs),fromReference:x=>x.applyMatrix3(vs).convertLinearToSRGB()}},sr=new Set([Wi,Gs]),ce={enabled:!0,_workingColorSpace:Wi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(x){if(!sr.has(x))throw new Error(`Unsupported working color space, "${x}".`);this._workingColorSpace=x},convert:function(x,t,e){if(this.enabled===!1||t===e||!t||!e)return x;let i=dn[t].toReference,n=dn[e].fromReference;return n(i(x))},fromWorkingColorSpace:function(x,t){return this.convert(x,this._workingColorSpace,t)},toWorkingColorSpace:function(x,t){return this.convert(x,t,this._workingColorSpace)},getPrimaries:function(x){return dn[x].primaries},getTransfer:function(x){return x===Gi?Ei:dn[x].transfer},getLuminanceCoefficients:function(x,t=this._workingColorSpace){return x.fromArray(dn[t].luminanceCoefficients)}};function rn(x){return x<.04045?x*.0773993808:Math.pow(x*.9478672986+.0521327014,2.4)}function ri(x){return x<.0031308?x*12.92:1.055*Math.pow(x,.41666)-.055}var qe,Ti=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{qe===void 0&&(qe=_s("canvas")),qe.width=t.width,qe.height=t.height;let i=qe.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=qe}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_s("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=rn(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(rn(e[i]/255)*255):e[i]=rn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rr=0,Ai=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=wn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,h=n.length;o<h;o++)n[o].isDataTexture?s.push(ai(n[o].image)):s.push(ai(n[o]))}else s=ai(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function ai(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap?Ti.getDataURL(x):x.data?{data:Array.from(x.data),width:x.width,height:x.height,type:x.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ar=0,on=class x extends an{constructor(t=x.DEFAULT_IMAGE,e=x.DEFAULT_MAPPING,i=sn,n=sn,s=Os,o=Vi,h=Hs,f=zs,l=x.DEFAULT_ANISOTROPY,a=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ar++}),this.uuid=wn(),this.name="",this.source=new Ai(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=h,this.internalFormat=null,this.type=f,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=a,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fs)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xn:t.x=t.x-Math.floor(t.x);break;case sn:t.x=t.x<0?0:1;break;case os:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xn:t.y=t.y-Math.floor(t.y);break;case sn:t.y=t.y<0?0:1;break;case os:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Fs;on.DEFAULT_ANISOTROPY=1;var xn=class x{constructor(t=0,e=0,i=0,n=1){x.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,f=t.elements,l=f[0],a=f[4],r=f[8],c=f[1],d=f[5],u=f[9],p=f[2],m=f[6],g=f[10];if(Math.abs(a-c)<.01&&Math.abs(r-p)<.01&&Math.abs(u-m)<.01){if(Math.abs(a+c)<.1&&Math.abs(r+p)<.1&&Math.abs(u+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,y=(d+1)/2,b=(g+1)/2,w=(a+c)/4,C=(r+p)/4,M=(u+m)/4;return v>y&&v>b?v<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(v),n=w/i,s=C/i):y>b?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=w/n,s=M/n):b<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(b),i=C/s,n=M/s),this.set(i,n,s,e),this}let _=Math.sqrt((m-u)*(m-u)+(r-p)*(r-p)+(c-a)*(c-a));return Math.abs(_)<.001&&(_=1),this.x=(m-u)/_,this.y=(r-p)/_,this.z=(c-a)/_,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Ie=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,h){let f=i[n+0],l=i[n+1],a=i[n+2],r=i[n+3],c=s[o+0],d=s[o+1],u=s[o+2],p=s[o+3];if(h===0){t[e+0]=f,t[e+1]=l,t[e+2]=a,t[e+3]=r;return}if(h===1){t[e+0]=c,t[e+1]=d,t[e+2]=u,t[e+3]=p;return}if(r!==p||f!==c||l!==d||a!==u){let m=1-h,g=f*c+l*d+a*u+r*p,_=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let b=Math.sqrt(v),w=Math.atan2(b,g*_);m=Math.sin(m*w)/b,h=Math.sin(h*w)/b}let y=h*_;if(f=f*m+c*y,l=l*m+d*y,a=a*m+u*y,r=r*m+p*y,m===1-h){let b=1/Math.sqrt(f*f+l*l+a*a+r*r);f*=b,l*=b,a*=b,r*=b}}t[e]=f,t[e+1]=l,t[e+2]=a,t[e+3]=r}static multiplyQuaternionsFlat(t,e,i,n,s,o){let h=i[n],f=i[n+1],l=i[n+2],a=i[n+3],r=s[o],c=s[o+1],d=s[o+2],u=s[o+3];return t[e]=h*u+a*r+f*d-l*c,t[e+1]=f*u+a*c+l*r-h*d,t[e+2]=l*u+a*d+h*c-f*r,t[e+3]=a*u-h*r-f*c-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,o=t._order,h=Math.cos,f=Math.sin,l=h(i/2),a=h(n/2),r=h(s/2),c=f(i/2),d=f(n/2),u=f(s/2);switch(o){case"XYZ":this._x=c*a*r+l*d*u,this._y=l*d*r-c*a*u,this._z=l*a*u+c*d*r,this._w=l*a*r-c*d*u;break;case"YXZ":this._x=c*a*r+l*d*u,this._y=l*d*r-c*a*u,this._z=l*a*u-c*d*r,this._w=l*a*r+c*d*u;break;case"ZXY":this._x=c*a*r-l*d*u,this._y=l*d*r+c*a*u,this._z=l*a*u+c*d*r,this._w=l*a*r-c*d*u;break;case"ZYX":this._x=c*a*r-l*d*u,this._y=l*d*r+c*a*u,this._z=l*a*u-c*d*r,this._w=l*a*r+c*d*u;break;case"YZX":this._x=c*a*r+l*d*u,this._y=l*d*r+c*a*u,this._z=l*a*u-c*d*r,this._w=l*a*r-c*d*u;break;case"XZY":this._x=c*a*r-l*d*u,this._y=l*d*r-c*a*u,this._z=l*a*u+c*d*r,this._w=l*a*r+c*d*u;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],h=e[5],f=e[9],l=e[2],a=e[6],r=e[10],c=i+h+r;if(c>0){let d=.5/Math.sqrt(c+1);this._w=.25/d,this._x=(a-f)*d,this._y=(s-l)*d,this._z=(o-n)*d}else if(i>h&&i>r){let d=2*Math.sqrt(1+i-h-r);this._w=(a-f)/d,this._x=.25*d,this._y=(n+o)/d,this._z=(s+l)/d}else if(h>r){let d=2*Math.sqrt(1+h-i-r);this._w=(s-l)/d,this._x=(n+o)/d,this._y=.25*d,this._z=(f+a)/d}else{let d=2*Math.sqrt(1+r-i-h);this._w=(o-n)/d,this._x=(s+l)/d,this._y=(f+a)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,h=e._x,f=e._y,l=e._z,a=e._w;return this._x=i*a+o*h+n*l-s*f,this._y=n*a+o*f+s*h-i*l,this._z=s*a+o*l+i*f-n*h,this._w=o*a-i*h-n*f-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,s=this._z,o=this._w,h=o*t._w+i*t._x+n*t._y+s*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;let f=1-h*h;if(f<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*n+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}let l=Math.sqrt(f),a=Math.atan2(l,h),r=Math.sin((1-e)*a)/l,c=Math.sin(e*a)/l;return this._w=o*r+this._w*c,this._x=i*r+this._x*c,this._y=n*r+this._y*c,this._z=s*r+this._z*c,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class x{constructor(t=0,e=0,i=0){x.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ys.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ys.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,h=t.z,f=t.w,l=2*(o*n-h*i),a=2*(h*e-s*n),r=2*(s*i-o*e);return this.x=e+f*l+o*r-h*a,this.y=i+f*a+h*l-s*r,this.z=n+f*r+s*a-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,o=e.x,h=e.y,f=e.z;return this.x=n*f-s*h,this.y=s*o-i*f,this.z=i*h-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return oi.copy(this).projectOnVector(t),this.sub(oi)}reflect(t){return this.sub(oi.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ne(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oi=new k,ys=new Ie,ze=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(he.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(he.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=he.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,h=s.count;o<h;o++)t.isMesh===!0?t.getVertexPosition(o,he):he.fromBufferAttribute(s,o),he.applyMatrix4(t.matrixWorld),this.expandByPoint(he);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),An.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),An.copy(i.boundingBox)),An.applyMatrix4(t.matrixWorld),this.union(An)}let n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,he),he.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pn),Rn.subVectors(this.max,pn),Ye.subVectors(t.a,pn),Ze.subVectors(t.b,pn),$e.subVectors(t.c,pn),Te.subVectors(Ze,Ye),Ae.subVectors($e,Ze),ke.subVectors(Ye,$e);let e=[0,-Te.z,Te.y,0,-Ae.z,Ae.y,0,-ke.z,ke.y,Te.z,0,-Te.x,Ae.z,0,-Ae.x,ke.z,0,-ke.x,-Te.y,Te.x,0,-Ae.y,Ae.x,0,-ke.y,ke.x,0];return!li(e,Ye,Ze,$e,Rn)||(e=[1,0,0,0,1,0,0,0,1],!li(e,Ye,Ze,$e,Rn))?!1:(Cn.crossVectors(Te,Ae),e=[Cn.x,Cn.y,Cn.z],li(e,Ye,Ze,$e,Rn))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,he).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(he).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ye[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ye[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ye[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ye[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ye[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ye[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ye[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ye[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ye),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ye=[new k,new k,new k,new k,new k,new k,new k,new k],he=new k,An=new ze,Ye=new k,Ze=new k,$e=new k,Te=new k,Ae=new k,ke=new k,pn=new k,Rn=new k,Cn=new k,Ne=new k;function li(x,t,e,i,n){for(let s=0,o=x.length-3;s<=o;s+=3){Ne.fromArray(x,s);let h=n.x*Math.abs(Ne.x)+n.y*Math.abs(Ne.y)+n.z*Math.abs(Ne.z),f=t.dot(Ne),l=e.dot(Ne),a=i.dot(Ne);if(Math.max(-Math.max(f,l,a),Math.min(f,l,a))>h)return!1}return!0}var or=new ze,mn=new k,ci=new k,ln=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):or.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mn.subVectors(t,this.center);let e=mn.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(mn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ci.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mn.copy(t.center).add(ci)),this.expandByPoint(mn.copy(t.center).sub(ci))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},be=new k,hi=new k,Pn=new k,Re=new k,ui=new k,In=new k,fi=new k,Ri=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,be)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=be.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(be.copy(this.origin).addScaledVector(this.direction,e),be.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){hi.copy(t).add(e).multiplyScalar(.5),Pn.copy(e).sub(t).normalize(),Re.copy(this.origin).sub(hi);let s=t.distanceTo(e)*.5,o=-this.direction.dot(Pn),h=Re.dot(this.direction),f=-Re.dot(Pn),l=Re.lengthSq(),a=Math.abs(1-o*o),r,c,d,u;if(a>0)if(r=o*f-h,c=o*h-f,u=s*a,r>=0)if(c>=-u)if(c<=u){let p=1/a;r*=p,c*=p,d=r*(r+o*c+2*h)+c*(o*r+c+2*f)+l}else c=s,r=Math.max(0,-(o*c+h)),d=-r*r+c*(c+2*f)+l;else c=-s,r=Math.max(0,-(o*c+h)),d=-r*r+c*(c+2*f)+l;else c<=-u?(r=Math.max(0,-(-o*s+h)),c=r>0?-s:Math.min(Math.max(-s,-f),s),d=-r*r+c*(c+2*f)+l):c<=u?(r=0,c=Math.min(Math.max(-s,-f),s),d=c*(c+2*f)+l):(r=Math.max(0,-(o*s+h)),c=r>0?s:Math.min(Math.max(-s,-f),s),d=-r*r+c*(c+2*f)+l);else c=o>0?-s:s,r=Math.max(0,-(o*c+h)),d=-r*r+c*(c+2*f)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,r),n&&n.copy(hi).addScaledVector(Pn,c),d}intersectSphere(t,e){be.subVectors(t.center,this.origin);let i=be.dot(this.direction),n=be.dot(be)-i*i,s=t.radius*t.radius;if(n>s)return null;let o=Math.sqrt(s-n),h=i-o,f=i+o;return f<0?null:h<0?this.at(f,e):this.at(h,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,h,f,l=1/this.direction.x,a=1/this.direction.y,r=1/this.direction.z,c=this.origin;return l>=0?(i=(t.min.x-c.x)*l,n=(t.max.x-c.x)*l):(i=(t.max.x-c.x)*l,n=(t.min.x-c.x)*l),a>=0?(s=(t.min.y-c.y)*a,o=(t.max.y-c.y)*a):(s=(t.max.y-c.y)*a,o=(t.min.y-c.y)*a),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),r>=0?(h=(t.min.z-c.z)*r,f=(t.max.z-c.z)*r):(h=(t.max.z-c.z)*r,f=(t.min.z-c.z)*r),i>f||h>n)||((h>i||i!==i)&&(i=h),(f<n||n!==n)&&(n=f),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,be)!==null}intersectTriangle(t,e,i,n,s){ui.subVectors(e,t),In.subVectors(i,t),fi.crossVectors(ui,In);let o=this.direction.dot(fi),h;if(o>0){if(n)return null;h=1}else if(o<0)h=-1,o=-o;else return null;Re.subVectors(this.origin,t);let f=h*this.direction.dot(In.crossVectors(Re,In));if(f<0)return null;let l=h*this.direction.dot(ui.cross(Re));if(l<0||f+l>o)return null;let a=-h*Re.dot(fi);return a<0?null:this.at(a/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class x{constructor(t,e,i,n,s,o,h,f,l,a,r,c,d,u,p,m){x.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,h,f,l,a,r,c,d,u,p,m)}set(t,e,i,n,s,o,h,f,l,a,r,c,d,u,p,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=s,g[5]=o,g[9]=h,g[13]=f,g[2]=l,g[6]=a,g[10]=r,g[14]=c,g[3]=d,g[7]=u,g[11]=p,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new x().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Je.setFromMatrixColumn(t,0).length(),s=1/Je.setFromMatrixColumn(t,1).length(),o=1/Je.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),h=Math.sin(i),f=Math.cos(n),l=Math.sin(n),a=Math.cos(s),r=Math.sin(s);if(t.order==="XYZ"){let c=o*a,d=o*r,u=h*a,p=h*r;e[0]=f*a,e[4]=-f*r,e[8]=l,e[1]=d+u*l,e[5]=c-p*l,e[9]=-h*f,e[2]=p-c*l,e[6]=u+d*l,e[10]=o*f}else if(t.order==="YXZ"){let c=f*a,d=f*r,u=l*a,p=l*r;e[0]=c+p*h,e[4]=u*h-d,e[8]=o*l,e[1]=o*r,e[5]=o*a,e[9]=-h,e[2]=d*h-u,e[6]=p+c*h,e[10]=o*f}else if(t.order==="ZXY"){let c=f*a,d=f*r,u=l*a,p=l*r;e[0]=c-p*h,e[4]=-o*r,e[8]=u+d*h,e[1]=d+u*h,e[5]=o*a,e[9]=p-c*h,e[2]=-o*l,e[6]=h,e[10]=o*f}else if(t.order==="ZYX"){let c=o*a,d=o*r,u=h*a,p=h*r;e[0]=f*a,e[4]=u*l-d,e[8]=c*l+p,e[1]=f*r,e[5]=p*l+c,e[9]=d*l-u,e[2]=-l,e[6]=h*f,e[10]=o*f}else if(t.order==="YZX"){let c=o*f,d=o*l,u=h*f,p=h*l;e[0]=f*a,e[4]=p-c*r,e[8]=u*r+d,e[1]=r,e[5]=o*a,e[9]=-h*a,e[2]=-l*a,e[6]=d*r+u,e[10]=c-p*r}else if(t.order==="XZY"){let c=o*f,d=o*l,u=h*f,p=h*l;e[0]=f*a,e[4]=-r,e[8]=l*a,e[1]=c*r+p,e[5]=o*a,e[9]=d*r-u,e[2]=u*r-d,e[6]=h*a,e[10]=p*r+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lr,t,cr)}lookAt(t,e,i){let n=this.elements;return se.subVectors(t,e),se.lengthSq()===0&&(se.z=1),se.normalize(),Ce.crossVectors(i,se),Ce.lengthSq()===0&&(Math.abs(i.z)===1?se.x+=1e-4:se.z+=1e-4,se.normalize(),Ce.crossVectors(i,se)),Ce.normalize(),Ln.crossVectors(se,Ce),n[0]=Ce.x,n[4]=Ln.x,n[8]=se.x,n[1]=Ce.y,n[5]=Ln.y,n[9]=se.y,n[2]=Ce.z,n[6]=Ln.z,n[10]=se.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],h=i[4],f=i[8],l=i[12],a=i[1],r=i[5],c=i[9],d=i[13],u=i[2],p=i[6],m=i[10],g=i[14],_=i[3],v=i[7],y=i[11],b=i[15],w=n[0],C=n[4],M=n[8],O=n[12],X=n[1],R=n[5],E=n[9],D=n[13],B=n[2],Z=n[6],ot=n[10],ct=n[14],K=n[3],dt=n[7],bt=n[11],Et=n[15];return s[0]=o*w+h*X+f*B+l*K,s[4]=o*C+h*R+f*Z+l*dt,s[8]=o*M+h*E+f*ot+l*bt,s[12]=o*O+h*D+f*ct+l*Et,s[1]=a*w+r*X+c*B+d*K,s[5]=a*C+r*R+c*Z+d*dt,s[9]=a*M+r*E+c*ot+d*bt,s[13]=a*O+r*D+c*ct+d*Et,s[2]=u*w+p*X+m*B+g*K,s[6]=u*C+p*R+m*Z+g*dt,s[10]=u*M+p*E+m*ot+g*bt,s[14]=u*O+p*D+m*ct+g*Et,s[3]=_*w+v*X+y*B+b*K,s[7]=_*C+v*R+y*Z+b*dt,s[11]=_*M+v*E+y*ot+b*bt,s[15]=_*O+v*D+y*ct+b*Et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],h=t[5],f=t[9],l=t[13],a=t[2],r=t[6],c=t[10],d=t[14],u=t[3],p=t[7],m=t[11],g=t[15];return u*(+s*f*r-n*l*r-s*h*c+i*l*c+n*h*d-i*f*d)+p*(+e*f*d-e*l*c+s*o*c-n*o*d+n*l*a-s*f*a)+m*(+e*l*r-e*h*d-s*o*r+i*o*d+s*h*a-i*l*a)+g*(-n*h*a-e*f*r+e*h*c+n*o*r-i*o*c+i*f*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],h=t[5],f=t[6],l=t[7],a=t[8],r=t[9],c=t[10],d=t[11],u=t[12],p=t[13],m=t[14],g=t[15],_=r*m*l-p*c*l+p*f*d-h*m*d-r*f*g+h*c*g,v=u*c*l-a*m*l-u*f*d+o*m*d+a*f*g-o*c*g,y=a*p*l-u*r*l+u*h*d-o*p*d-a*h*g+o*r*g,b=u*r*f-a*p*f-u*h*c+o*p*c+a*h*m-o*r*m,w=e*_+i*v+n*y+s*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return t[0]=_*C,t[1]=(p*c*s-r*m*s-p*n*d+i*m*d+r*n*g-i*c*g)*C,t[2]=(h*m*s-p*f*s+p*n*l-i*m*l-h*n*g+i*f*g)*C,t[3]=(r*f*s-h*c*s-r*n*l+i*c*l+h*n*d-i*f*d)*C,t[4]=v*C,t[5]=(a*m*s-u*c*s+u*n*d-e*m*d-a*n*g+e*c*g)*C,t[6]=(u*f*s-o*m*s-u*n*l+e*m*l+o*n*g-e*f*g)*C,t[7]=(o*c*s-a*f*s+a*n*l-e*c*l-o*n*d+e*f*d)*C,t[8]=y*C,t[9]=(u*r*s-a*p*s-u*i*d+e*p*d+a*i*g-e*r*g)*C,t[10]=(o*p*s-u*h*s+u*i*l-e*p*l-o*i*g+e*h*g)*C,t[11]=(a*h*s-o*r*s-a*i*l+e*r*l+o*i*d-e*h*d)*C,t[12]=b*C,t[13]=(a*p*n-u*r*n+u*i*c-e*p*c-a*i*m+e*r*m)*C,t[14]=(u*h*n-o*p*n-u*i*f+e*p*f+o*i*m-e*h*m)*C,t[15]=(o*r*n-a*h*n+a*i*f-e*r*f-o*i*c+e*h*c)*C,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,h=t.y,f=t.z,l=s*o,a=s*h;return this.set(l*o+i,l*h-n*f,l*f+n*h,0,l*h+n*f,a*h+i,a*f-n*o,0,l*f-n*h,a*f+n*o,s*f*f+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,o=e._y,h=e._z,f=e._w,l=s+s,a=o+o,r=h+h,c=s*l,d=s*a,u=s*r,p=o*a,m=o*r,g=h*r,_=f*l,v=f*a,y=f*r,b=i.x,w=i.y,C=i.z;return n[0]=(1-(p+g))*b,n[1]=(d+y)*b,n[2]=(u-v)*b,n[3]=0,n[4]=(d-y)*w,n[5]=(1-(c+g))*w,n[6]=(m+_)*w,n[7]=0,n[8]=(u+v)*C,n[9]=(m-_)*C,n[10]=(1-(c+p))*C,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,s=Je.set(n[0],n[1],n[2]).length(),o=Je.set(n[4],n[5],n[6]).length(),h=Je.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],ue.copy(this);let l=1/s,a=1/o,r=1/h;return ue.elements[0]*=l,ue.elements[1]*=l,ue.elements[2]*=l,ue.elements[4]*=a,ue.elements[5]*=a,ue.elements[6]*=a,ue.elements[8]*=r,ue.elements[9]*=r,ue.elements[10]*=r,e.setFromRotationMatrix(ue),i.x=s,i.y=o,i.z=h,this}makePerspective(t,e,i,n,s,o,h=Tn){let f=this.elements,l=2*s/(e-t),a=2*s/(i-n),r=(e+t)/(e-t),c=(i+n)/(i-n),d,u;if(h===Tn)d=-(o+s)/(o-s),u=-2*o*s/(o-s);else if(h===gs)d=-o/(o-s),u=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return f[0]=l,f[4]=0,f[8]=r,f[12]=0,f[1]=0,f[5]=a,f[9]=c,f[13]=0,f[2]=0,f[6]=0,f[10]=d,f[14]=u,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,i,n,s,o,h=Tn){let f=this.elements,l=1/(e-t),a=1/(i-n),r=1/(o-s),c=(e+t)*l,d=(i+n)*a,u,p;if(h===Tn)u=(o+s)*r,p=-2*r;else if(h===gs)u=s*r,p=-1*r;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return f[0]=2*l,f[4]=0,f[8]=0,f[12]=-c,f[1]=0,f[5]=2*a,f[9]=0,f[13]=-d,f[2]=0,f[6]=0,f[10]=p,f[14]=-u,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Je=new k,ue=new ge,lr=new k(0,0,0),cr=new k(1,1,1),Ce=new k,Ln=new k,se=new k,bs=new ge,Ms=new Ie,He=class x{constructor(t=0,e=0,i=0,n=x.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],o=n[4],h=n[8],f=n[1],l=n[5],a=n[9],r=n[2],c=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(ne(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-a,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(c,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(h,d),this._z=Math.atan2(f,l)):(this._y=Math.atan2(-r,s),this._z=0);break;case"ZXY":this._x=Math.asin(ne(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-r,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(f,s));break;case"ZYX":this._y=Math.asin(-ne(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(c,d),this._z=Math.atan2(f,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-a,l),this._y=Math.atan2(-r,s)):(this._x=0,this._y=Math.atan2(h,d));break;case"XZY":this._z=Math.asin(-ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,l),this._y=Math.atan2(h,s)):(this._x=Math.atan2(-a,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return bs.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bs,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ms.setFromEuler(this),this.setFromQuaternion(Ms,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};He.DEFAULT_ORDER="XYZ";var Ci=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hr=0,ws=new k,Ke=new Ie,Me=new ge,Dn=new k,gn=new k,ur=new k,fr=new Ie,Ss=new k(1,0,0),Es=new k(0,1,0),Ts=new k(0,0,1),As={type:"added"},dr={type:"removed"},je={type:"childadded",child:null},di={type:"childremoved",child:null},Le=class x extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hr++}),this.uuid=wn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=x.DEFAULT_UP.clone();let t=new k,e=new He,i=new Ie,n=new k(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ge},normalMatrix:{value:new yt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=x.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=x.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ci,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ke.setFromAxisAngle(t,e),this.quaternion.multiply(Ke),this}rotateOnWorldAxis(t,e){return Ke.setFromAxisAngle(t,e),this.quaternion.premultiply(Ke),this}rotateX(t){return this.rotateOnAxis(Ss,t)}rotateY(t){return this.rotateOnAxis(Es,t)}rotateZ(t){return this.rotateOnAxis(Ts,t)}translateOnAxis(t,e){return ws.copy(t).applyQuaternion(this.quaternion),this.position.add(ws.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ss,t)}translateY(t){return this.translateOnAxis(Es,t)}translateZ(t){return this.translateOnAxis(Ts,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Me.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Dn.copy(t):Dn.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),gn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Me.lookAt(gn,Dn,this.up):Me.lookAt(Dn,gn,this.up),this.quaternion.setFromRotationMatrix(Me),n&&(Me.extractRotation(n.matrixWorld),Ke.setFromRotationMatrix(Me),this.quaternion.premultiply(Ke.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(As),je.child=t,this.dispatchEvent(je),je.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dr),di.child=t,this.dispatchEvent(di),di.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Me.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Me.multiply(t.parent.matrixWorld)),t.applyMatrix4(Me),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(As),je.child=t,this.dispatchEvent(je),je.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gn,t,ur),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gn,fr,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(h,f){return h[f.uuid]===void 0&&(h[f.uuid]=f.toJSON(t)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let f=h.shapes;if(Array.isArray(f))for(let l=0,a=f.length;l<a;l++){let r=f[l];s(t.shapes,r)}else s(t.shapes,f)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let f=0,l=this.material.length;f<l;f++)h.push(s(t.materials,this.material[f]));n.material=h}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let h=0;h<this.children.length;h++)n.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let h=0;h<this.animations.length;h++){let f=this.animations[h];n.animations.push(s(t.animations,f))}}if(e){let h=o(t.geometries),f=o(t.materials),l=o(t.textures),a=o(t.images),r=o(t.shapes),c=o(t.skeletons),d=o(t.animations),u=o(t.nodes);h.length>0&&(i.geometries=h),f.length>0&&(i.materials=f),l.length>0&&(i.textures=l),a.length>0&&(i.images=a),r.length>0&&(i.shapes=r),c.length>0&&(i.skeletons=c),d.length>0&&(i.animations=d),u.length>0&&(i.nodes=u)}return i.object=n,i;function o(h){let f=[];for(let l in h){let a=h[l];delete a.metadata,f.push(a)}return f}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Le.DEFAULT_UP=new k(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fe=new k,we=new k,pi=new k,Se=new k,Qe=new k,tn=new k,Rs=new k,mi=new k,gi=new k,_i=new k,vi=new xn,xi=new xn,yi=new xn,Oe=class x{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),fe.subVectors(t,e),n.cross(fe);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){fe.subVectors(n,e),we.subVectors(i,e),pi.subVectors(t,e);let o=fe.dot(fe),h=fe.dot(we),f=fe.dot(pi),l=we.dot(we),a=we.dot(pi),r=o*l-h*h;if(r===0)return s.set(0,0,0),null;let c=1/r,d=(l*f-h*a)*c,u=(o*a-h*f)*c;return s.set(1-d-u,u,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Se)===null?!1:Se.x>=0&&Se.y>=0&&Se.x+Se.y<=1}static getInterpolation(t,e,i,n,s,o,h,f){return this.getBarycoord(t,e,i,n,Se)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(s,Se.x),f.addScaledVector(o,Se.y),f.addScaledVector(h,Se.z),f)}static getInterpolatedAttribute(t,e,i,n,s,o){return vi.setScalar(0),xi.setScalar(0),yi.setScalar(0),vi.fromBufferAttribute(t,e),xi.fromBufferAttribute(t,i),yi.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(vi,s.x),o.addScaledVector(xi,s.y),o.addScaledVector(yi,s.z),o}static isFrontFacing(t,e,i,n){return fe.subVectors(i,e),we.subVectors(t,e),fe.cross(we).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fe.subVectors(this.c,this.b),we.subVectors(this.a,this.b),fe.cross(we).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return x.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return x.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return x.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return x.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return x.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,o,h;Qe.subVectors(n,i),tn.subVectors(s,i),mi.subVectors(t,i);let f=Qe.dot(mi),l=tn.dot(mi);if(f<=0&&l<=0)return e.copy(i);gi.subVectors(t,n);let a=Qe.dot(gi),r=tn.dot(gi);if(a>=0&&r<=a)return e.copy(n);let c=f*r-a*l;if(c<=0&&f>=0&&a<=0)return o=f/(f-a),e.copy(i).addScaledVector(Qe,o);_i.subVectors(t,s);let d=Qe.dot(_i),u=tn.dot(_i);if(u>=0&&d<=u)return e.copy(s);let p=d*l-f*u;if(p<=0&&l>=0&&u<=0)return h=l/(l-u),e.copy(i).addScaledVector(tn,h);let m=a*u-d*r;if(m<=0&&r-a>=0&&d-u>=0)return Rs.subVectors(s,n),h=(r-a)/(r-a+(d-u)),e.copy(n).addScaledVector(Rs,h);let g=1/(m+p+c);return o=p*g,h=c*g,e.copy(i).addScaledVector(Qe,o).addScaledVector(tn,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ws={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pe={h:0,s:0,l:0},Un={h:0,s:0,l:0};function bi(x,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?x+(t-x)*6*e:e<1/2?t:e<2/3?x+(t-x)*6*(2/3-e):x}var vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=ce.workingColorSpace){if(t=nr(t,1),e=ne(e,0,1),i=ne(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=bi(o,s,t+1/3),this.g=bi(o,s,t),this.b=bi(o,s,t-1/3)}return ce.toWorkingColorSpace(this,n),this}setStyle(t,e=me){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=n[1],h=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=me){let i=Ws[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rn(t.r),this.g=rn(t.g),this.b=rn(t.b),this}copyLinearToSRGB(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=me){return ce.fromWorkingColorSpace(jt.copy(this),t),Math.round(ne(jt.r*255,0,255))*65536+Math.round(ne(jt.g*255,0,255))*256+Math.round(ne(jt.b*255,0,255))}getHexString(t=me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(jt.copy(this),e);let i=jt.r,n=jt.g,s=jt.b,o=Math.max(i,n,s),h=Math.min(i,n,s),f,l,a=(h+o)/2;if(h===o)f=0,l=0;else{let r=o-h;switch(l=a<=.5?r/(o+h):r/(2-o-h),o){case i:f=(n-s)/r+(n<s?6:0);break;case n:f=(s-i)/r+2;break;case s:f=(i-n)/r+4;break}f/=6}return t.h=f,t.s=l,t.l=a,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(jt.copy(this),e),t.r=jt.r,t.g=jt.g,t.b=jt.b,t}getStyle(t=me){ce.fromWorkingColorSpace(jt.copy(this),t);let e=jt.r,i=jt.g,n=jt.b;return t!==me?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Pe),this.setHSL(Pe.h+t,Pe.s+e,Pe.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Pe),t.getHSL(Un);let i=ii(Pe.h,Un.h,e),n=ii(Pe.s,Un.s,e),s=ii(Pe.l,Un.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new vt;vt.NAMES=Ws;var pr=0,yn=class extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pr++}),this.uuid=wn(),this.name="",this.type="Material",this.blending=Ji,this.side=vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ji,this.blendDst=Qi,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=Wn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ps,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xe,this.stencilZFail=Xe,this.stencilZPass=Xe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(i.blending=this.blending),this.side!==vn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ji&&(i.blendSrc=this.blendSrc),this.blendDst!==Qi&&(i.blendDst=this.blendDst),this.blendEquation!==Ki&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Wn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ps&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xe&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Xe&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Xe&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let o=[];for(let h in s){let f=s[h];delete f.metadata,o.push(f)}return o}if(e){let s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},bn=class extends yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=Ns,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qt=new k,kn=new Zt,Gt=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ms,this.updateRanges=[],this.gpuType=tr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)kn.fromBufferAttribute(this,e),kn.applyMatrix3(t),this.setXY(e,kn.x,kn.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qt.fromBufferAttribute(this,e),qt.applyMatrix3(t),this.setXYZ(e,qt.x,qt.y,qt.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qt.fromBufferAttribute(this,e),qt.applyMatrix4(t),this.setXYZ(e,qt.x,qt.y,qt.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qt.fromBufferAttribute(this,e),qt.applyNormalMatrix(t),this.setXYZ(e,qt.x,qt.y,qt.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qt.fromBufferAttribute(this,e),qt.transformDirection(t),this.setXYZ(e,qt.x,qt.y,qt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=fn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=te(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fn(e,this.array)),e}setX(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fn(e,this.array)),e}setY(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fn(e,this.array)),e}setW(t,e){return this.normalized&&(e=te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=te(e,this.array),i=te(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=te(e,this.array),i=te(i,this.array),n=te(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=te(e,this.array),i=te(i,this.array),n=te(n,this.array),s=te(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ms&&(t.usage=this.usage),t}};var Pi=class extends Gt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ii=class extends Gt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Qt=class extends Gt{constructor(t,e,i){super(new Float32Array(t),e,i)}},mr=0,le=new ge,Mi=new Le,en=new k,re=new ze,_n=new ze,$t=new k,de=class x extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mr++}),this.uuid=wn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ir(t)?Ii:Pi)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new yt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return le.makeRotationFromQuaternion(t),this.applyMatrix4(le),this}rotateX(t){return le.makeRotationX(t),this.applyMatrix4(le),this}rotateY(t){return le.makeRotationY(t),this.applyMatrix4(le),this}rotateZ(t){return le.makeRotationZ(t),this.applyMatrix4(le),this}translate(t,e,i){return le.makeTranslation(t,e,i),this.applyMatrix4(le),this}scale(t,e,i){return le.makeScale(t,e,i),this.applyMatrix4(le),this}lookAt(t){return Mi.lookAt(t),Mi.updateMatrix(),this.applyMatrix4(Mi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(en).negate(),this.translate(en.x,en.y,en.z),this}setFromPoints(t){let e=[];for(let i=0,n=t.length;i<n;i++){let s=t[i];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Qt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ze);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];re.setFromBufferAttribute(s),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,re.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,re.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(re.min),this.boundingBox.expandByPoint(re.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(re.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let h=e[s];_n.setFromBufferAttribute(h),this.morphTargetsRelative?($t.addVectors(re.min,_n.min),re.expandByPoint($t),$t.addVectors(re.max,_n.max),re.expandByPoint($t)):(re.expandByPoint(_n.min),re.expandByPoint(_n.max))}re.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)$t.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared($t));if(e)for(let s=0,o=e.length;s<o;s++){let h=e[s],f=this.morphTargetsRelative;for(let l=0,a=h.count;l<a;l++)$t.fromBufferAttribute(h,l),f&&(en.fromBufferAttribute(t,l),$t.add(en)),n=Math.max(n,i.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),h=[],f=[];for(let M=0;M<i.count;M++)h[M]=new k,f[M]=new k;let l=new k,a=new k,r=new k,c=new Zt,d=new Zt,u=new Zt,p=new k,m=new k;function g(M,O,X){l.fromBufferAttribute(i,M),a.fromBufferAttribute(i,O),r.fromBufferAttribute(i,X),c.fromBufferAttribute(s,M),d.fromBufferAttribute(s,O),u.fromBufferAttribute(s,X),a.sub(l),r.sub(l),d.sub(c),u.sub(c);let R=1/(d.x*u.y-u.x*d.y);isFinite(R)&&(p.copy(a).multiplyScalar(u.y).addScaledVector(r,-d.y).multiplyScalar(R),m.copy(r).multiplyScalar(d.x).addScaledVector(a,-u.x).multiplyScalar(R),h[M].add(p),h[O].add(p),h[X].add(p),f[M].add(m),f[O].add(m),f[X].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let M=0,O=_.length;M<O;++M){let X=_[M],R=X.start,E=X.count;for(let D=R,B=R+E;D<B;D+=3)g(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let v=new k,y=new k,b=new k,w=new k;function C(M){b.fromBufferAttribute(n,M),w.copy(b);let O=h[M];v.copy(O),v.sub(b.multiplyScalar(b.dot(O))).normalize(),y.crossVectors(w,O);let R=y.dot(f[M])<0?-1:1;o.setXYZW(M,v.x,v.y,v.z,R)}for(let M=0,O=_.length;M<O;++M){let X=_[M],R=X.start,E=X.count;for(let D=R,B=R+E;D<B;D+=3)C(t.getX(D+0)),C(t.getX(D+1)),C(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Gt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let c=0,d=i.count;c<d;c++)i.setXYZ(c,0,0,0);let n=new k,s=new k,o=new k,h=new k,f=new k,l=new k,a=new k,r=new k;if(t)for(let c=0,d=t.count;c<d;c+=3){let u=t.getX(c+0),p=t.getX(c+1),m=t.getX(c+2);n.fromBufferAttribute(e,u),s.fromBufferAttribute(e,p),o.fromBufferAttribute(e,m),a.subVectors(o,s),r.subVectors(n,s),a.cross(r),h.fromBufferAttribute(i,u),f.fromBufferAttribute(i,p),l.fromBufferAttribute(i,m),h.add(a),f.add(a),l.add(a),i.setXYZ(u,h.x,h.y,h.z),i.setXYZ(p,f.x,f.y,f.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let c=0,d=e.count;c<d;c+=3)n.fromBufferAttribute(e,c+0),s.fromBufferAttribute(e,c+1),o.fromBufferAttribute(e,c+2),a.subVectors(o,s),r.subVectors(n,s),a.cross(r),i.setXYZ(c+0,a.x,a.y,a.z),i.setXYZ(c+1,a.x,a.y,a.z),i.setXYZ(c+2,a.x,a.y,a.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)$t.fromBufferAttribute(t,e),$t.normalize(),t.setXYZ(e,$t.x,$t.y,$t.z)}toNonIndexed(){function t(h,f){let l=h.array,a=h.itemSize,r=h.normalized,c=new l.constructor(f.length*a),d=0,u=0;for(let p=0,m=f.length;p<m;p++){h.isInterleavedBufferAttribute?d=f[p]*h.data.stride+h.offset:d=f[p]*a;for(let g=0;g<a;g++)c[u++]=l[d++]}return new Gt(c,a,r)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new x,i=this.index.array,n=this.attributes;for(let h in n){let f=n[h],l=t(f,i);e.setAttribute(h,l)}let s=this.morphAttributes;for(let h in s){let f=[],l=s[h];for(let a=0,r=l.length;a<r;a++){let c=l[a],d=t(c,i);f.push(d)}e.morphAttributes[h]=f}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let h=0,f=o.length;h<f;h++){let l=o[h];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let f=this.parameters;for(let l in f)f[l]!==void 0&&(t[l]=f[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let f in i){let l=i[f];t.data.attributes[f]=l.toJSON(t.data)}let n={},s=!1;for(let f in this.morphAttributes){let l=this.morphAttributes[f],a=[];for(let r=0,c=l.length;r<c;r++){let d=l[r];a.push(d.toJSON(t.data))}a.length>0&&(n[f]=a,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let h=this.boundingSphere;return h!==null&&(t.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let l in n){let a=n[l];this.setAttribute(l,a.clone(e))}let s=t.morphAttributes;for(let l in s){let a=[],r=s[l];for(let c=0,d=r.length;c<d;c++)a.push(r[c].clone(e));this.morphAttributes[l]=a}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,a=o.length;l<a;l++){let r=o[l];this.addGroup(r.start,r.count,r.materialIndex)}let h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());let f=t.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cs=new ge,Fe=new Ri,Nn=new ln,Ps=new k,Fn=new k,Bn=new k,On=new k,wi=new k,zn=new k,Is=new k,Hn=new k,_e=class extends Le{constructor(t=new de,e=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let h=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let h=this.morphTargetInfluences;if(s&&h){zn.set(0,0,0);for(let f=0,l=s.length;f<l;f++){let a=h[f],r=s[f];a!==0&&(wi.fromBufferAttribute(r,t),o?zn.addScaledVector(wi,a):zn.addScaledVector(wi.sub(e),a))}e.add(zn)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Nn.copy(i.boundingSphere),Nn.applyMatrix4(s),Fe.copy(t.ray).recast(t.near),!(Nn.containsPoint(Fe.origin)===!1&&(Fe.intersectSphere(Nn,Ps)===null||Fe.origin.distanceToSquared(Ps)>(t.far-t.near)**2))&&(Cs.copy(s).invert(),Fe.copy(t.ray).applyMatrix4(Cs),!(i.boundingBox!==null&&Fe.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fe)))}_computeIntersections(t,e,i){let n,s=this.geometry,o=this.material,h=s.index,f=s.attributes.position,l=s.attributes.uv,a=s.attributes.uv1,r=s.attributes.normal,c=s.groups,d=s.drawRange;if(h!==null)if(Array.isArray(o))for(let u=0,p=c.length;u<p;u++){let m=c[u],g=o[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(h.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,b=v;y<b;y+=3){let w=h.getX(y),C=h.getX(y+1),M=h.getX(y+2);n=Vn(this,g,t,i,l,a,r,w,C,M),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let u=Math.max(0,d.start),p=Math.min(h.count,d.start+d.count);for(let m=u,g=p;m<g;m+=3){let _=h.getX(m),v=h.getX(m+1),y=h.getX(m+2);n=Vn(this,o,t,i,l,a,r,_,v,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(f!==void 0)if(Array.isArray(o))for(let u=0,p=c.length;u<p;u++){let m=c[u],g=o[m.materialIndex],_=Math.max(m.start,d.start),v=Math.min(f.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,b=v;y<b;y+=3){let w=y,C=y+1,M=y+2;n=Vn(this,g,t,i,l,a,r,w,C,M),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let u=Math.max(0,d.start),p=Math.min(f.count,d.start+d.count);for(let m=u,g=p;m<g;m+=3){let _=m,v=m+1,y=m+2;n=Vn(this,o,t,i,l,a,r,_,v,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function gr(x,t,e,i,n,s,o,h){let f;if(t.side===Us?f=i.intersectTriangle(o,s,n,!0,h):f=i.intersectTriangle(n,s,o,t.side===vn,h),f===null)return null;Hn.copy(h),Hn.applyMatrix4(x.matrixWorld);let l=e.ray.origin.distanceTo(Hn);return l<e.near||l>e.far?null:{distance:l,point:Hn.clone(),object:x}}function Vn(x,t,e,i,n,s,o,h,f,l){x.getVertexPosition(h,Fn),x.getVertexPosition(f,Bn),x.getVertexPosition(l,On);let a=gr(x,t,e,i,Fn,Bn,On,Is);if(a){let r=new k;Oe.getBarycoord(Is,Fn,Bn,On,r),n&&(a.uv=Oe.getInterpolatedAttribute(n,h,f,l,r,new Zt)),s&&(a.uv1=Oe.getInterpolatedAttribute(s,h,f,l,r,new Zt)),o&&(a.normal=Oe.getInterpolatedAttribute(o,h,f,l,r,new k),a.normal.dot(i.direction)>0&&a.normal.multiplyScalar(-1));let c={a:h,b:f,c:l,normal:new k,materialIndex:0};Oe.getNormal(Fn,Bn,On,c.normal),a.face=c,a.barycoord=r}return a}function _r(x){let t={};for(let e in x){t[e]={};for(let i in x[e]){let n=x[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function ee(x){let t={};for(let e=0;e<x.length;e++){let i=_r(x[e]);for(let n in i)t[n]=i[n]}return t}var vr=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xr=`#ifdef USE_ALPHAHASH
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
#endif`,yr=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,br=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mr=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wr=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sr=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Er=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tr=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ar=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rr=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cr=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pr=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ir=`#ifdef USE_IRIDESCENCE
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
#endif`,Lr=`#ifdef USE_BUMPMAP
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
#endif`,Dr=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ur=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nr=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fr=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Br=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Or=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zr=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Hr=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Vr=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Gr=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Wr=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xr=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qr=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yr=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zr="gl_FragColor = linearToOutputTexel( gl_FragColor );",$r=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jr=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Kr=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,jr=`#ifdef USE_ENVMAP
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
#endif`,Qr=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ta=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ea=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,na=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ia=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sa=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ra=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,aa=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,oa=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,la=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ca=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,ha=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,ua=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fa=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,da=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pa=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ma=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,ga=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_a=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,va=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,xa=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ya=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ba=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ma=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wa=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sa=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ea=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ta=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Aa=`#if defined( USE_POINTS_UV )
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
#endif`,Ra=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ca=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pa=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ia=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,La=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Da=`#ifdef USE_MORPHTARGETS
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
#endif`,Ua=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ka=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Na=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Fa=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ba=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oa=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,za=`#ifdef USE_NORMALMAP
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
#endif`,Ha=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Va=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ga=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wa=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xa=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qa=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ya=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Za=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$a=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ja=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ka=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ja=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qa=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,to=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,eo=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,no=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,io=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,so=`#ifdef USE_SKINNING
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
#endif`,ro=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ao=`#ifdef USE_SKINNING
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
#endif`,oo=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,lo=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,co=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ho=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uo=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,fo=`#ifdef USE_TRANSMISSION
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
#endif`,po=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mo=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,go=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_o=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vo=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xo=`uniform sampler2D t2D;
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
}`,yo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bo=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wo=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,So=`#include <common>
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
}`,Eo=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,To=`#define DISTANCE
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
}`,Ao=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ro=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Co=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Po=`uniform float scale;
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
}`,Io=`uniform vec3 diffuse;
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
}`,Lo=`#include <common>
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
}`,Do=`uniform vec3 diffuse;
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
}`,Uo=`#define LAMBERT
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
}`,ko=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,No=`#define MATCAP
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
}`,Fo=`#define MATCAP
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
}`,Bo=`#define NORMAL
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
}`,Oo=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,zo=`#define PHONG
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
}`,Ho=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Vo=`#define STANDARD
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
}`,Go=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Wo=`#define TOON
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
}`,Xo=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,qo=`uniform float size;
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
}`,Yo=`uniform vec3 diffuse;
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
}`,Zo=`#include <common>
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
}`,$o=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Jo=`uniform float rotation;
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
}`,Ko=`uniform vec3 diffuse;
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
}`,pt={alphahash_fragment:vr,alphahash_pars_fragment:xr,alphamap_fragment:yr,alphamap_pars_fragment:br,alphatest_fragment:Mr,alphatest_pars_fragment:wr,aomap_fragment:Sr,aomap_pars_fragment:Er,batching_pars_vertex:Tr,batching_vertex:Ar,begin_vertex:Rr,beginnormal_vertex:Cr,bsdfs:Pr,iridescence_fragment:Ir,bumpmap_pars_fragment:Lr,clipping_planes_fragment:Dr,clipping_planes_pars_fragment:Ur,clipping_planes_pars_vertex:kr,clipping_planes_vertex:Nr,color_fragment:Fr,color_pars_fragment:Br,color_pars_vertex:Or,color_vertex:zr,common:Hr,cube_uv_reflection_fragment:Vr,defaultnormal_vertex:Gr,displacementmap_pars_vertex:Wr,displacementmap_vertex:Xr,emissivemap_fragment:qr,emissivemap_pars_fragment:Yr,colorspace_fragment:Zr,colorspace_pars_fragment:$r,envmap_fragment:Jr,envmap_common_pars_fragment:Kr,envmap_pars_fragment:jr,envmap_pars_vertex:Qr,envmap_physical_pars_fragment:ha,envmap_vertex:ta,fog_vertex:ea,fog_pars_vertex:na,fog_fragment:ia,fog_pars_fragment:sa,gradientmap_pars_fragment:ra,lightmap_pars_fragment:aa,lights_lambert_fragment:oa,lights_lambert_pars_fragment:la,lights_pars_begin:ca,lights_toon_fragment:ua,lights_toon_pars_fragment:fa,lights_phong_fragment:da,lights_phong_pars_fragment:pa,lights_physical_fragment:ma,lights_physical_pars_fragment:ga,lights_fragment_begin:_a,lights_fragment_maps:va,lights_fragment_end:xa,logdepthbuf_fragment:ya,logdepthbuf_pars_fragment:ba,logdepthbuf_pars_vertex:Ma,logdepthbuf_vertex:wa,map_fragment:Sa,map_pars_fragment:Ea,map_particle_fragment:Ta,map_particle_pars_fragment:Aa,metalnessmap_fragment:Ra,metalnessmap_pars_fragment:Ca,morphinstance_vertex:Pa,morphcolor_vertex:Ia,morphnormal_vertex:La,morphtarget_pars_vertex:Da,morphtarget_vertex:Ua,normal_fragment_begin:ka,normal_fragment_maps:Na,normal_pars_fragment:Fa,normal_pars_vertex:Ba,normal_vertex:Oa,normalmap_pars_fragment:za,clearcoat_normal_fragment_begin:Ha,clearcoat_normal_fragment_maps:Va,clearcoat_pars_fragment:Ga,iridescence_pars_fragment:Wa,opaque_fragment:Xa,packing:qa,premultiplied_alpha_fragment:Ya,project_vertex:Za,dithering_fragment:$a,dithering_pars_fragment:Ja,roughnessmap_fragment:Ka,roughnessmap_pars_fragment:ja,shadowmap_pars_fragment:Qa,shadowmap_pars_vertex:to,shadowmap_vertex:eo,shadowmask_pars_fragment:no,skinbase_vertex:io,skinning_pars_vertex:so,skinning_vertex:ro,skinnormal_vertex:ao,specularmap_fragment:oo,specularmap_pars_fragment:lo,tonemapping_fragment:co,tonemapping_pars_fragment:ho,transmission_fragment:uo,transmission_pars_fragment:fo,uv_pars_fragment:po,uv_pars_vertex:mo,uv_vertex:go,worldpos_vertex:_o,background_vert:vo,background_frag:xo,backgroundCube_vert:yo,backgroundCube_frag:bo,cube_vert:Mo,cube_frag:wo,depth_vert:So,depth_frag:Eo,distanceRGBA_vert:To,distanceRGBA_frag:Ao,equirect_vert:Ro,equirect_frag:Co,linedashed_vert:Po,linedashed_frag:Io,meshbasic_vert:Lo,meshbasic_frag:Do,meshlambert_vert:Uo,meshlambert_frag:ko,meshmatcap_vert:No,meshmatcap_frag:Fo,meshnormal_vert:Bo,meshnormal_frag:Oo,meshphong_vert:zo,meshphong_frag:Ho,meshphysical_vert:Vo,meshphysical_frag:Go,meshtoon_vert:Wo,meshtoon_frag:Xo,points_vert:qo,points_frag:Yo,shadow_vert:Zo,shadow_frag:$o,sprite_vert:Jo,sprite_frag:Ko},j={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Ls={basic:{uniforms:ee([j.common,j.specularmap,j.envmap,j.aomap,j.lightmap,j.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:ee([j.common,j.specularmap,j.envmap,j.aomap,j.lightmap,j.emissivemap,j.bumpmap,j.normalmap,j.displacementmap,j.fog,j.lights,{emissive:{value:new vt(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:ee([j.common,j.specularmap,j.envmap,j.aomap,j.lightmap,j.emissivemap,j.bumpmap,j.normalmap,j.displacementmap,j.fog,j.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:ee([j.common,j.envmap,j.aomap,j.lightmap,j.emissivemap,j.bumpmap,j.normalmap,j.displacementmap,j.roughnessmap,j.metalnessmap,j.fog,j.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:ee([j.common,j.aomap,j.lightmap,j.emissivemap,j.bumpmap,j.normalmap,j.displacementmap,j.gradientmap,j.fog,j.lights,{emissive:{value:new vt(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:ee([j.common,j.bumpmap,j.normalmap,j.displacementmap,j.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:ee([j.points,j.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:ee([j.common,j.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:ee([j.common,j.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:ee([j.common,j.bumpmap,j.normalmap,j.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:ee([j.sprite,j.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:ee([j.common,j.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:ee([j.lights,j.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};Ls.physical={uniforms:ee([Ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Be=(1+Math.sqrt(5))/2,nn=1/Be,xl=[new k(-Be,nn,0),new k(Be,nn,0),new k(-nn,0,Be),new k(nn,0,Be),new k(0,Be,-nn),new k(0,Be,nn),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];var yl=new Float32Array(16),bl=new Float32Array(9),Ml=new Float32Array(4);var wl={[ts]:es,[ns]:rs,[is]:as,[Wn]:ss,[es]:ts,[rs]:ns,[as]:is,[ss]:Wn};var Mn=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Yn=class extends on{constructor(t,e,i,n,s,o,h,f,l){super(t,e,i,n,s,o,h,f,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var cn=class extends yn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vs,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Zn=class extends yn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vs,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=Ns,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Gn(x,t,e){return!x||!e&&x.constructor===t?x:typeof t.BYTES_PER_ELEMENT=="number"?new t(x):Array.prototype.slice.call(x)}function jo(x){return ArrayBuffer.isView(x)&&!(x instanceof DataView)}var hn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];t:{e:{let o;n:{i:if(!(t<n)){for(let h=i+2;;){if(n===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===h)break;if(s=n,n=e[++i],t<n)break e}o=e.length;break n}if(!(t>=s)){let h=e[1];t<h&&(i=2,s=h);for(let f=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===f)break;if(n=s,s=e[--i-1],t>=s)break e}o=i,i=0;break n}break t}for(;i<o;){let h=i+o>>>1;t<e[h]?o=h:i=h+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let o=0;o!==n;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Li=class extends hn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ls,endingEnd:ls}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,o=t+1,h=n[s],f=n[o];if(h===void 0)switch(this.getSettings_().endingStart){case cs:s=t,h=2*e-i;break;case hs:s=n.length-2,h=e+n[s]-n[s+1];break;default:s=t,h=i}if(f===void 0)switch(this.getSettings_().endingEnd){case cs:o=t,f=2*i-e;break;case hs:o=1,f=i+n[1]-n[0];break;default:o=t-1,f=e}let l=(i-e)*.5,a=this.valueSize;this._weightPrev=l/(e-h),this._weightNext=l/(f-i),this._offsetPrev=s*a,this._offsetNext=o*a}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,h=this.valueSize,f=t*h,l=f-h,a=this._offsetPrev,r=this._offsetNext,c=this._weightPrev,d=this._weightNext,u=(i-e)/(n-e),p=u*u,m=p*u,g=-c*m+2*c*p-c*u,_=(1+c)*m+(-1.5-2*c)*p+(-.5+c)*u+1,v=(-1-d)*m+(1.5+d)*p+.5*u,y=d*m-d*p;for(let b=0;b!==h;++b)s[b]=g*o[a+b]+_*o[l+b]+v*o[f+b]+y*o[r+b];return s}},Di=class extends hn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,h=this.valueSize,f=t*h,l=f-h,a=(i-e)/(n-e),r=1-a;for(let c=0;c!==h;++c)s[c]=o[l+c]*r+o[f+c]*a;return s}},Ui=class extends hn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},pe=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gn(e,this.TimeBufferType),this.values=Gn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Gn(t.times,Array),values:Gn(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ui(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Di(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Li(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qn:e=this.InterpolantFactoryMethodDiscrete;break;case Si:e=this.InterpolantFactoryMethodLinear;break;case ni:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qn;case this.InterpolantFactoryMethodLinear:return Si;case this.InterpolantFactoryMethodSmooth:return ni}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,o=n-1;for(;s!==n&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let h=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*h,o*h)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let h=0;h!==s;h++){let f=i[h];if(typeof f=="number"&&isNaN(f)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,h,f),t=!1;break}if(o!==null&&o>f){console.error("THREE.KeyframeTrack: Out of order keys.",this,h,f,o),t=!1;break}o=f}if(n!==void 0&&jo(n))for(let h=0,f=n.length;h!==f;++h){let l=n[h];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,h,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ni,s=t.length-1,o=1;for(let h=1;h<s;++h){let f=!1,l=t[h],a=t[h+1];if(l!==a&&(h!==1||l!==t[0]))if(n)f=!0;else{let r=h*i,c=r-i,d=r+i;for(let u=0;u!==i;++u){let p=e[r+u];if(p!==e[c+u]||p!==e[d+u]){f=!0;break}}}if(f){if(h!==o){t[o]=t[h];let r=h*i,c=o*i;for(let d=0;d!==i;++d)e[c+d]=e[r+d]}++o}}if(s>0){t[o]=t[s];for(let h=s*i,f=o*i,l=0;l!==i;++l)e[f+l]=e[h+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};pe.prototype.TimeBufferType=Float32Array;pe.prototype.ValueBufferType=Float32Array;pe.prototype.DefaultInterpolation=Si;var Ve=class extends pe{constructor(t,e,i){super(t,e,i)}};Ve.prototype.ValueTypeName="bool";Ve.prototype.ValueBufferType=Array;Ve.prototype.DefaultInterpolation=qn;Ve.prototype.InterpolantFactoryMethodLinear=void 0;Ve.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends pe{};ki.prototype.ValueTypeName="color";var Ni=class extends pe{};Ni.prototype.ValueTypeName="number";var Fi=class extends hn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,h=this.valueSize,f=(i-e)/(n-e),l=t*h;for(let a=l+h;l!==a;l+=4)Ie.slerpFlat(s,0,o,l-h,o,l,f);return s}},$n=class extends pe{InterpolantFactoryMethodLinear(t){return new Fi(this.times,this.values,this.getValueSize(),t)}};$n.prototype.ValueTypeName="quaternion";$n.prototype.InterpolantFactoryMethodSmooth=void 0;var Ge=class extends pe{constructor(t,e,i){super(t,e,i)}};Ge.prototype.ValueTypeName="string";Ge.prototype.ValueBufferType=Array;Ge.prototype.DefaultInterpolation=qn;Ge.prototype.InterpolantFactoryMethodLinear=void 0;Ge.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends pe{};Bi.prototype.ValueTypeName="vector";var Oi=class{constructor(t,e,i){let n=this,s=!1,o=0,h=0,f,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(a){h++,s===!1&&n.onStart!==void 0&&n.onStart(a,o,h),s=!0},this.itemEnd=function(a){o++,n.onProgress!==void 0&&n.onProgress(a,o,h),o===h&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(a){n.onError!==void 0&&n.onError(a)},this.resolveURL=function(a){return f?f(a):a},this.setURLModifier=function(a){return f=a,this},this.addHandler=function(a,r){return l.push(a,r),this},this.removeHandler=function(a){let r=l.indexOf(a);return r!==-1&&l.splice(r,2),this},this.getHandler=function(a){for(let r=0,c=l.length;r<c;r+=2){let d=l[r],u=l[r+1];if(d.global&&(d.lastIndex=0),d.test(a))return u}return null}}},Qo=new Oi,zi=class{constructor(t){this.manager=t!==void 0?t:Qo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xi="\\[\\]\\.:\\/",tl=new RegExp("["+Xi+"]","g"),qi="[^"+Xi+"]",el="[^"+Xi.replace("\\.","")+"]",nl=/((?:WC+[\/:])*)/.source.replace("WC",qi),il=/(WCOD+)?/.source.replace("WCOD",el),sl=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qi),rl=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qi),al=new RegExp("^"+nl+il+sl+rl+"$"),ol=["material","materials","bones","map"],Hi=class{constructor(t,e,i){let n=i||Ot.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ot=class x{constructor(t,e,i){this.path=e,this.parsedPath=i||x.parseTrackName(e),this.node=x.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new x.Composite(t,e,i):new x(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tl,"")}static parseTrackName(t){let e=al.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);ol.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let h=s[o];if(h.name===e||h.uuid===e)return h;let f=i(h.children);if(f)return f}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=x.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let a=0;a<t.length;a++)if(t[a].name===l){l=a;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[n];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let h=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?h=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}f=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(f=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=Hi;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sl=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ds}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ds);var El={2026:{mass:800,cgH:.28,frontW:.45,izz:1150,powerICE:4e5,powerERS:35e4,ersFadeFrom:290/3.6,ersFadeTo:345/3.6,rpmIdle:4200,rpmMax:12e3,rpmLimit:12400,rpmLaunch:8500,cyl:6,gearsKmh:[98,132,166,200,236,272,310,352],shiftTime:.035,claZ:4.3,cdaZ:1.26,claX:2.7,cdaX:.82,aeroFront:.4,mu:1.95,brakeTq:9e3,brakeFront:.56,engBrake:.14,turboLag:.06,mode:"active",steerLock:.36,lineGrip:.78},2010:{mass:620,cgH:.28,frontW:.46,izz:1050,powerICE:56e4,powerERS:0,ersFadeFrom:999,ersFadeTo:1e3,rpmIdle:5e3,rpmMax:18e3,rpmLimit:18300,rpmLaunch:11500,cyl:8,gearsKmh:[118,157,194,229,261,291,321],shiftTime:.03,claZ:4.1,cdaZ:1.22,claX:4.1,cdaX:1.22,aeroFront:.41,mu:1.95,brakeTq:9e3,brakeFront:.57,engBrake:.14,turboLag:.02,mode:"none",steerLock:.36,lineGrip:.78},2006:{mass:605,cgH:.29,frontW:.46,izz:1020,powerICE:565e3,powerERS:0,ersFadeFrom:999,ersFadeTo:1e3,rpmIdle:5e3,rpmMax:19e3,rpmLimit:19300,rpmLaunch:12e3,cyl:8,gearsKmh:[116,155,191,226,258,288,318],shiftTime:.035,claZ:3.8,cdaZ:1.2,claX:3.8,cdaX:1.2,aeroFront:.41,mu:1.8,brakeTq:8800,brakeFront:.58,engBrake:.14,turboLag:.02,mode:"none",steerLock:.37,lineGrip:.75}};var qs=22;function ll(x){return function(){x|=0,x=x+1831565813|0;let t=Math.imul(x^x>>>15,1|x);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function V(x,t,e=0){let i=Math.imul(x|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,2147483647);return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967296}var cl=.5*(Math.sqrt(3)-1),Sn=(3-Math.sqrt(3))/6,Yi=new Int8Array([1,-1,1,-1,1,-1,0,0]),Zi=new Int8Array([1,1,-1,-1,0,0,1,-1]),un=class{constructor(t){let e=ll(t*9973+17),i=new Uint8Array(256);for(let n=0;n<256;n++)i[n]=n;for(let n=255;n>0;n--){let s=e()*(n+1)|0,o=i[n];i[n]=i[s],i[s]=o}this.perm=new Uint8Array(512);for(let n=0;n<512;n++)this.perm[n]=i[n&255]}n2(t,e){let i=this.perm,n=(t+e)*cl,s=Math.floor(t+n),o=Math.floor(e+n),h=(s+o)*Sn,f=t-(s-h),l=e-(o-h),a=f>l?1:0,r=f>l?0:1,c=f-a+Sn,d=l-r+Sn,u=f-1+2*Sn,p=l-1+2*Sn,m=s&255,g=o&255,_=0,v,y;return v=.5-f*f-l*l,v>0&&(y=i[m+i[g]]&7,v*=v,_+=v*v*(Yi[y]*f+Zi[y]*l)),v=.5-c*c-d*d,v>0&&(y=i[m+a+i[g+r]]&7,v*=v,_+=v*v*(Yi[y]*c+Zi[y]*d)),v=.5-u*u-p*p,v>0&&(y=i[m+1+i[g+1]]&7,v*=v,_+=v*v*(Yi[y]*u+Zi[y]*p)),70*_}fbm(t,e,i=4,n=2,s=.5){let o=1,h=1,f=0,l=0;for(let a=0;a<i;a++)f+=o*this.n2(t*h,e*h),l+=o,o*=s,h*=n;return f/l}ridge(t,e,i=4){let n=1,s=1,o=0,h=0;for(let f=0;f<i;f++){let l=1-Math.abs(this.n2(t*s,e*s));o+=n*l*l,h+=n,n*=.5,s*=2}return o/h}},tt=(x,t,e)=>{let i=Math.min(1,Math.max(0,(e-x)/(t-x)));return i*i*(3-2*i)},It=(x,t,e)=>x+(t-x)*e,Tt=(x,t,e)=>x<t?t:x>e?e:x;var Nt={uFogSun:{value:new k(0,1,0)},uFogSunCol:{value:new vt(16777215)},uFogBase:{value:60},uCaus:{value:0},uCausT:{value:0},uCausTop:{value:0},uFogHazeCol:{value:new vt(14215935)},uFogHazeAmt:{value:.36},uCaveCaus:{value:0},uCaveWaterY:{value:60},uRtxTime:{value:0},uRtxActive:{value:1},uRtxSunWarm:{value:new vt(1.12,1.03,.91)},uRtxSkyBounce:{value:new vt(.76,.91,1.18)},uRtxGroundBounce:{value:new vt(.08,.07,.05)},uRtxEmissive:{value:1.28},uRtxSpecBoost:{value:.68},uRtxRoadSheen:{value:.34},uShadowCenter:{value:new k(0,0,0)},uShadowRadius:{value:168},uShadowFarAmt:{value:1}},De=pt;De.fog_pars_vertex=`#ifdef USE_FOG
varying float vFogDepth;
varying vec3 vFogW;
#endif`;De.fog_vertex=`#ifdef USE_FOG
vFogDepth = - mvPosition.z;
vFogW = (modelMatrix * vec4(transformed, 1.0)).xyz;
#endif`;De.fog_pars_fragment=`#ifdef USE_FOG
  uniform vec3 fogColor; varying float vFogDepth; varying vec3 vFogW;
  #ifdef FOG_EXP2
    uniform float fogDensity;
  #else
    uniform float fogNear; uniform float fogFar;
  #endif
  uniform vec3 uFogSun; uniform vec3 uFogSunCol; uniform float uFogBase;
  uniform vec3 uFogHazeCol; uniform float uFogHazeAmt;
  uniform float uCaus, uCausT, uCausTop;
  uniform float uCaveCaus, uCaveWaterY;
  // Fast shimmering dual-wave underwater caustics net (zero pow / nested trig)
  float causNet(vec2 p) {
    float t = uCausT * 0.90;
    float s1 = sin(p.x * 1.18 + p.y * 0.42 + t);
    float s2 = cos(p.y * 1.14 - p.x * 0.48 - t * 0.85);
    float s3 = sin((p.x - p.y) * 0.92 + t * 0.65);
    float c = clamp(1.0 - (abs(s1 * s2) * 0.68 + abs(s3) * 0.32), 0.0, 1.0);
    float c2 = c * c;
    return c2 * c2;
  }
#endif`;De.fog_fragment=`#ifdef USE_FOG
  if (uCaus > 0.001) {
    float cd = clamp((uCausTop - vFogW.y) / 62.0, 0.0, 1.0);
    float cNet = causNet(vFogW.xz * 0.24) * 2.1 + causNet(vFogW.xz * 0.52 + 3.1) * 0.80;
    vec3 cTint = mix(vec3(0.42, 0.96, 1.06), vec3(0.92, 1.0, 0.82), clamp(cNet * 0.45, 0.0, 1.0));
    gl_FragColor.rgb *= 1.0 + uCaus * (1.0 - cd * 0.58) * cNet * cTint;
  }
  if (uCaveCaus > 0.001) {
    float relY = vFogW.y - uCaveWaterY;
    if (relY > -9.0 && relY < 4.5) {
      float band = relY <= 0.0
        ? (1.0 - smoothstep(0.0, 9.0, -relY))
        : (1.0 - smoothstep(0.0, 4.5, relY)) * 0.55;
      float cn = causNet(vFogW.xz * 0.36 + vec2(0.0, uCausT * 0.12));
      gl_FragColor.rgb += vec3(0.10, 0.58, 0.52) * cn * band * uCaveCaus * 0.34;
    }
  }
  vec3 fv = vFogW - cameraPosition; float fd = length(fv); vec3 fdir = fv / max(fd, 1e-3);
  #ifdef FOG_EXP2
    float df = max(fd * fogDensity, 0.0);
    float fogF = 1.0 - exp(-df * sqrt(df));
  #else
    float fogF = smoothstep(fogNear, fogFar, fd);
  #endif
  // Preserve distant mountain & ridge silhouettes while smoothly blending warm lower horizon haze
  float hgt = clamp((vFogW.y - uFogBase) / 115.0, 0.0, 1.0);
  fogF *= mix(1.0, 0.40, hgt);
  float sunDot = max(dot(fdir, uFogSun), 0.0);
  float s2 = sunDot * sunDot;
  float s4 = s2 * s2;
  float s16 = s4 * s4;
  float mie = s4 * sunDot * 0.52 + s16 * s4 * 0.28;
  float horBand = exp(-max(fdir.y, 0.0) * 6.2);
  vec3 baseFog = mix(fogColor, uFogHazeCol, clamp(horBand * uFogHazeAmt, 0.0, 0.74));
  vec3 fc = baseFog + uFogSunCol * mie;
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fc, clamp(fogF, 0.0, 0.96));
#endif`;var Ys=`		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif`;De.lights_fragment_begin&&De.lights_fragment_begin.includes(Ys)&&(De.lights_fragment_begin=De.lights_fragment_begin.replace(Ys,`		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		{
			float rtxSh = ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
			#if defined( RTX_FAR_SHADOW ) && defined( USE_FOG )
			if ( directLight.visible && receiveShadow && uShadowFarAmt > 0.001 ) {
				vec3 scProj = vDirectionalShadowCoord[ i ].xyz / max( vDirectionalShadowCoord[ i ].w, 1e-5 );
				vec2 scD = abs( scProj.xy - 0.5 ) * 2.0;
				float scEdge = max( max( scD.x, scD.y ), length( scD ) * 0.94 );
				float zEdge = max( smoothstep( 0.94, 1.0, scProj.z ), 1.0 - smoothstep( 0.0, 0.04, scProj.z ) );
				float shFade = max( smoothstep( 0.76, 0.98, scEdge ), zEdge );
				if ( shFade > 0.001 ) {
					float rtxNdl = max( dot( geometryNormal, directLight.direction ), 0.0 );
					float slopeSh = smoothstep( 0.03, 0.36, rtxNdl );
					float cavAo = 1.0;
					#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
						float vLum = dot( vColor.rgb, vec3( 0.30, 0.59, 0.11 ) );
						cavAo = smoothstep( 0.24, 0.80, vLum );
					#endif
					float relH = vFogW.y - uFogBase;
					float valleySh = mix( 0.74, 1.0, smoothstep( -20.0, -1.5, relH ) );
					float ridgeMod = 0.92 + 0.08 * sin( vFogW.x * 0.016 + vFogW.z * 0.012 ) * cos( vFogW.x * 0.011 - vFogW.z * 0.018 );
					float farSh = mix( 1.0, clamp( slopeSh * mix( 0.38, 1.0, cavAo ) * valleySh * ridgeMod, 0.24, 1.0 ), uShadowFarAmt );
					rtxSh = mix( rtxSh, farSh, shFade );
				}
			}
			#endif
			directLight.color *= rtxSh;
		}
		#else
		#if defined( RTX_FAR_SHADOW ) && defined( USE_FOG )
		if ( directLight.visible && uShadowFarAmt > 0.001 ) {
			float rtxNdl = max( dot( geometryNormal, directLight.direction ), 0.0 );
			float slopeSh = smoothstep( 0.03, 0.36, rtxNdl );
			float cavAo = 1.0;
			#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
				float vLum = dot( vColor.rgb, vec3( 0.30, 0.59, 0.11 ) );
				cavAo = smoothstep( 0.24, 0.80, vLum );
			#endif
			float relH = vFogW.y - uFogBase;
			float valleySh = mix( 0.74, 1.0, smoothstep( -20.0, -1.5, relH ) );
			float farSh = mix( 1.0, clamp( slopeSh * mix( 0.42, 1.0, cavAo ) * valleySh, 0.28, 1.0 ), uShadowFarAmt );
			directLight.color *= farSh;
		}
		#endif
		#endif`));function fl(x){x.uniforms.uFogSun=Nt.uFogSun,x.uniforms.uFogSunCol=Nt.uFogSunCol,x.uniforms.uFogBase=Nt.uFogBase,x.uniforms.uFogHazeCol=Nt.uFogHazeCol,x.uniforms.uFogHazeAmt=Nt.uFogHazeAmt,x.uniforms.uCaus=Nt.uCaus,x.uniforms.uCausT=Nt.uCausT,x.uniforms.uCausTop=Nt.uCausTop,x.uniforms.uCaveCaus=Nt.uCaveCaus,x.uniforms.uCaveWaterY=Nt.uCaveWaterY,x.uniforms.uRtxTime=Nt.uRtxTime,x.uniforms.uRtxActive=Nt.uRtxActive,x.uniforms.uRtxSunWarm=Nt.uRtxSunWarm,x.uniforms.uRtxSkyBounce=Nt.uRtxSkyBounce,x.uniforms.uRtxGroundBounce=Nt.uRtxGroundBounce,x.uniforms.uRtxEmissive=Nt.uRtxEmissive,x.uniforms.uRtxSpecBoost=Nt.uRtxSpecBoost,x.uniforms.uRtxRoadSheen=Nt.uRtxRoadSheen,x.uniforms.uShadowCenter=Nt.uShadowCenter,x.uniforms.uShadowRadius=Nt.uShadowRadius,x.uniforms.uShadowFarAmt=Nt.uShadowFarAmt}function En(x,t){let e=x.onBeforeCompile,i=!!(x.isMeshStandardMaterial||x.isMeshPhysicalMaterial),n=i||!!x.isMeshLambertMaterial,s=i&&!!x.map;x.onBeforeCompile=(h,f)=>{if(t?t(h,f):e&&e.call(x,h,f),fl(h),n&&h.fragmentShader.includes("#include <aomap_fragment>")){let l=h.fragmentShader.includes("vWN"),a=s&&!l;h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
        #define RTX_FAR_SHADOW 1
        uniform float uRtxTime, uRtxActive, uRtxEmissive, uRtxSpecBoost, uRtxRoadSheen;
        uniform vec3 uRtxSunWarm, uRtxSkyBounce, uRtxGroundBounce;
        uniform vec3 uShadowCenter;
        uniform float uShadowRadius, uShadowFarAmt;`);let d=i?`#include <aomap_fragment>
        if (uRtxActive > 0.5) {${l?`
          // Crisp BSL/Complementary Minecraft directional face shading: warm sunlit top vs sapphire-cool vertical sides
          float topFace = clamp(vWN.y, 0.0, 1.0);
          float sideFace = clamp(1.0 - abs(vWN.y), 0.0, 1.0);
          float gndMask = clamp(-vWN.y * 0.5 + 0.5, 0.0, 1.0);
          float skyMask = clamp(vWN.y * 0.5 + 0.5, 0.0, 1.0);
          reflectedLight.directDiffuse *= uRtxSunWarm * (1.0 + 0.05 * topFace);
          reflectedLight.indirectDiffuse *= mix(vec3(1.0), uRtxSkyBounce, 0.40 + 0.48 * skyMask)
                                          * mix(vec3(1.0), vec3(0.90, 0.96, 1.08), sideFace * 0.44);
          reflectedLight.indirectDiffuse += diffuseColor.rgb * uRtxGroundBounce * (0.36 + 0.64 * gndMask);`:`
          reflectedLight.directDiffuse *= uRtxSunWarm;
          reflectedLight.indirectDiffuse *= mix(vec3(1.0), uRtxSkyBounce, 0.62);
          reflectedLight.indirectDiffuse += diffuseColor.rgb * uRtxGroundBounce * 0.48;`}
          // Fast squaring-chain Fresnel + crisp micro-bump specular glints on ice/crystal/wet/polished blocks
          float gloss = clamp(1.0 - roughnessFactor, 0.0, 1.0);
          float gloss2 = gloss * gloss;
          vec3 Vdir = normalize(vViewPosition);
          float f1 = 1.0 - max(dot(normal, Vdir), 0.0);
          float f2 = f1 * f1;
          float fres = f2 * f2;
          reflectedLight.directSpecular *= (1.0 + uRtxSpecBoost * (0.48 + 1.02 * gloss2));
          reflectedLight.indirectSpecular += uRtxSkyBounce * (0.052 * fres * gloss2 * uRtxSpecBoost);${a?`
          // Subtle motorsport wet-asphalt Fresnel sheen & grazing sun specular along road surface
          #ifdef USE_FOG
            float tarmacVar = 0.80 + 0.20 * sin(vFogW.x * 0.19 + vFogW.z * 0.13) * cos(vFogW.x * 0.11 - vFogW.z * 0.21);
            vec3 rViewW = normalize(cameraPosition - vFogW);
            vec3 rReflW = reflect(-rViewW, vec3(0.0, 1.0, 0.0));
            float rSun = max(dot(rReflW, uFogSun), 0.0);
            float rs2 = rSun * rSun;
            float rs4 = rs2 * rs2;
            float rs16 = rs4 * rs4;
            float roadGlint = (rs16 * rs4 * 0.55 + rs4 * 0.08) * tarmacVar * uRtxRoadSheen;
            reflectedLight.directSpecular += uRtxSunWarm * roadGlint * (0.28 + 0.72 * fres);
            reflectedLight.indirectSpecular += uRtxSkyBounce * (0.095 * fres * tarmacVar * uRtxRoadSheen);
          #endif`:""}
          // Vivid breathing glow on sculk, glow berries, amethyst, lava, sea/soul lanterns
          float emLum = dot(totalEmissiveRadiance, vec3(0.3, 0.6, 0.1));
          if (emLum > 0.005) {
            #ifdef USE_FOG
              float ep = 0.93 + 0.07 * sin(uRtxTime * 2.1 + vFogW.x * 0.14 + vFogW.z * 0.14);
            #else
              float ep = 0.95 + 0.05 * sin(uRtxTime * 2.1);
            #endif
            totalEmissiveRadiance *= uRtxEmissive * ep;
          }
        }`:`#include <aomap_fragment>
        if (uRtxActive > 0.5) {
          reflectedLight.directDiffuse *= mix(vec3(1.0), uRtxSunWarm, 0.68);
          reflectedLight.indirectDiffuse *= mix(vec3(1.0), uRtxSkyBounce, 0.40);
          float emLum = dot(totalEmissiveRadiance, vec3(0.3, 0.6, 0.1));
          if (emLum > 0.005) totalEmissiveRadiance *= uRtxEmissive;
        }`;h.fragmentShader=h.fragmentShader.replace("#include <aomap_fragment>",d)}};let o=x.customProgramCacheKey;return x.customProgramCacheKey=()=>(o?o.call(x):"")+(s?"|rtxfog4r":"|rtxfog4"),x}var Xl=`varying vec3 vW;
${pt.fog_pars_vertex}
void main() {
  vec3 transformed = position;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vec4 mvPosition = viewMatrix * w;
  gl_Position = projectionMatrix * mvPosition;
${pt.fog_vertex}
}`,ql=`uniform float uTime, cover, uWaterCave, uWaterGlow, uWaterClarity;
uniform vec3 zen, hor, sunDir, sunCol, deep, uWaterShallow;
varying vec3 vW;
${pt.common}
${pt.fog_pars_fragment}

// Fast 3-wave analytical ripples (25% lower fragment ALU, zero per-pixel fbm loops)
void waterWave(vec2 p, float t, float distFade, out float h, out vec2 grad) {
  float a1 = p.x * 0.56 + p.y * 0.34 + t * 1.42;
  float a2 = p.x * -0.46 + p.y * 0.74 - t * 1.12;
  float a3 = p.x * 1.48 + p.y * -1.12 + t * 2.25;
  float w1 = 0.098, w2 = 0.074, w3 = 0.044 * distFade;
  h = sin(a1) * w1 + sin(a2) * w2 + sin(a3) * w3;
  grad = vec2(
    cos(a1) * 0.56 * w1 + cos(a2) * -0.46 * w2 + cos(a3) * 1.48 * w3,
    cos(a1) * 0.34 * w1 + cos(a2) * 0.74 * w2 + cos(a3) * -1.12 * w3
  );
}

vec3 skyReflect(vec3 R, vec3 sd) {
  float y = max(R.y, 0.0);
  vec3 c = mix(hor, zen, sqrt(y));
  float horGlow = exp(-y * 7.2);
  c = mix(c, hor * 1.16 + sunCol * 0.14 * (1.0 - uWaterCave), horGlow * 0.58);
  if (cover > 0.01 && uWaterCave < 0.5) {
    vec2 cp = R.xz / (y + 0.10) * 0.75 + cameraPosition.xz * 0.00035 + vec2(uTime * 0.005, uTime * 0.002);
    float cl = sin(cp.x * 2.1 + cp.y * 0.7) * 0.5 + cos(cp.y * 2.4 - cp.x * 0.6) * 0.5;
    float dens = smoothstep(0.62 - cover * 0.48, 0.92 - cover * 0.35, cl * 0.5 + 0.5) * smoothstep(0.02, 0.22, y);
    c = mix(c, vec3(1.0, 0.98, 0.95) * 1.12, dens * 0.76);
  }
  if (uWaterCave > 0.5) {
    // Warm dripstone/lantern & cool amethyst/sculk reflections dancing on cave pools
    float glowWave = 0.5 + 0.5 * sin(R.x * 5.8 + uTime * 0.4) * cos(R.z * 5.8 - uTime * 0.3);
    c += mix(vec3(0.06, 0.38, 0.42), vec3(0.46, 0.26, 0.08), glowWave) * uWaterGlow * 0.52;
  }
  return c;
}

void main() {
  vec3 Vvec = cameraPosition - vW;
  float dist = length(Vvec);
  vec3 V = Vvec / max(dist, 1e-3);
  float distFade = 1.0 / (1.0 + dist * 0.014);

  float h; vec2 grad;
  waterWave(vW.xz, uTime, distFade, h, grad);
  vec3 n = normalize(vec3(-grad.x * 1.75, 1.0, -grad.y * 1.75));

  float ndv = max(dot(n, V), 0.0);
  float f1 = 1.0 - ndv;
  float f2 = f1 * f1;
  float fres = 0.032 + 0.968 * (f2 * f2 * f1);
  vec3 R = reflect(-V, n);
  vec3 sd = sunDir;
  vec3 skyc = skyReflect(R, sd);

  // Crystal-clear Fresnel depth gradient + refracted dancing caustics (skip caustics beyond 180m)
  float caust = dist < 180.0
    ? causNet(vW.xz * 0.34 + n.xz * 0.8 + vec2(uTime * 0.08, -uTime * 0.06)) * (1.0 - smoothstep(110.0, 180.0, dist))
    : 0.0;
  float shallowMix = clamp((1.0 - fres) * uWaterClarity * (0.48 + 0.52 * (0.5 + h * 3.0)), 0.0, 0.88);
  vec3 waterBody = mix(deep, uWaterShallow, shallowMix);
  waterBody += mix(uWaterShallow, vec3(0.55, 0.98, 1.0), 0.48) * caust * (0.30 + 0.36 * uWaterClarity) * (1.0 - fres * 0.68);

  // Crisp RTX diamond sun sparkle (fast squaring chain instead of pow(rds, 320))
  float rds = max(dot(R, sd), 0.0);
  float r2 = rds * rds;
  float r4 = r2 * r2;
  float r16 = r4 * r4;
  float r32 = r16 * r16;
  float r128 = r32 * r32 * r32 * r32;
  float sparkle = r128 * r128 * 16.0 * (0.55 + 0.45 * distFade) + r32 * 0.56;
  vec3 specCol = sunCol * sparkle * (1.0 - uWaterCave * 0.65);

  // Subtle translucent foam shimmer on sunlit wave crests
  float crest = smoothstep(0.11, 0.18, h) * distFade * 0.18;
  vec3 col = mix(waterBody, skyc, clamp(fres, 0.0, 0.94)) + specCol + vec3(0.86, 0.96, 1.0) * crest;
  float alpha = mix(mix(0.66, 0.82, 1.0 - uWaterClarity), 0.97, fres);
  gl_FragColor = vec4(col, alpha);

${pt.fog_fragment}
}`;var Yl={zen:{value:new vt},hor:{value:new vt},sunDir:{value:new k(0,1,0)},sunCol:{value:new vt},cover:{value:.4},time:{value:0},night:{value:0},camPos:{value:new k}};var Jn={low:{key:"low",sparks:.35,smoke:.35,skids:.4,weather:.22},medium:{key:"medium",sparks:.6,smoke:.6,skids:.65,weather:.42},high:{key:"high",sparks:.85,smoke:.85,skids:.85,weather:.58},ultra:{key:"ultra",sparks:1,smoke:1,skids:1,weather:.82}},Zl=[Jn.low,Jn.medium,Jn.high,Jn.ultra];var dl=new Float32Array(64);for(let x=0;x<64;x++)dl[x]=Math.sin(x/64*Math.PI*2);var We=(x,t,e)=>t+64<<16|e+128<<8|x+128;var pl={desert:.86,jungle:.88,taiga:.82,nether:.9,arctic:.88,shore:.88,plains:.78,darkforest:.86,cherry:.88,peaks:.86,ocean:.92,badlands:.88,meadow:.8,deepdark:.92},ml=new Set(["pyramid","temple","monument","lighthouse","windmill","lavaspire","obsidian_spire","nether_fortress_arch","ancient_portal","ancient_viaduct","glacial_ridge","iceberg","hoodoo","mesa_arch","torii_shrine","waterfall_cliff","lush_waterfall","dripstone_cluster","magma_fissure","amethyst_geode","shroom_grove","coral_arch","prismarine_arch","sandstone_arch","ice_arch","ice_spire_cluster","rock_spire","sea_stack","sailboat","bridge","plains_cottage","woodland_tower","taiga_cabin","cherry_pagoda","mineshaft_portal","ruined_portal","coastal_villa"]);function Zs(x){return ml.has(x)}function $s(x,t,e,i,n){let s=x.A,o=t.x-i,h=t.z-n,f=t.y,l=(a,r,c,d,u,p,m,g=.94)=>{let _=t.dir?c:a,v=t.dir?p:d,y=t.dir?a:c,b=t.dir?d:p;e.boxNoBottom(o+Math.min(_,v),f+r,h+Math.min(y,b),o+Math.max(_,v),f+u,h+Math.max(y,b),m,g,i,n)};switch(t.type){case"pyramid":return l(-15,-2,-15,15,5,15,s.sandstone_block),l(-10,5,-10,10,10,10,s.desert_stone_brick),l(-5,10,-5,5,15,5,s.sandstone_block),l(-2,15,-2,2,17,2,s.tc_orange),!0;case"temple":return l(-9,-2,-9,9,5,9,s.mossycobble),l(-6,5,-6,6,9,6,s.cobble),l(-4,9,-4,4,13,4,s.mossycobble),l(-1,13,-1,1,16,1,s.shroomlight),!0;case"monument":return l(-14,-1,-14,14,5,14,s.prismarine),l(-9,5,-9,9,10,9,s.dark_prismarine),l(-3,10,-3,3,14,3,s.glowstone),!0;case"lighthouse":return l(-4,-3,-4,4,3,4,s.stone_brick),l(-3,3,-3,3,11,3,s.wool_red),l(-2.5,11,-2.5,2.5,20,2.5,s.wool_white),l(-2.5,20,-2.5,2.5,25,2.5,s.glowstone),l(-2,25,-2,2,27,2,s.wool_red),!0;case"windmill":return l(-3.5,-2,-3.5,3.5,4,3.5,s.stone_brick),l(-2.2,4,-2.2,2.2,15,2.2,s.planks),l(-6.5,10.5,-3.5,6.5,13,-2.2,s.wool_white),l(-1.2,6,-3.5,1.2,18,-2.2,s.wool_white),!0;case"lavaspire":{let a=24+Math.floor(t.r*20);return l(-4.5,-2,-4.5,4.5,a*.45,4.5,s.netherrack),l(-2.5,a*.45,-2.5,2.5,a,2.5,s.netherrack),l(-1.5,a,-1.5,1.5,a+2,1.5,s.glowstone),l(-.8,0,2.5,.8,a*.78,4.2,s.lava),!0}case"obsidian_spire":{let a=22+Math.floor(t.r*18);return l(-3.5,-2,-3.5,3.5,a*.5,3.5,s.obsidian),l(-2,a*.5,-2,2,a,2,s.obsidian),l(-1,a,-1,1,a+2,1,s.glowstone),!0}case"nether_fortress_arch":return l(-8.5,-3,-2.5,-5.5,17,2.5,s.nether_brick),l(5.5,-3,-2.5,8.5,17,2.5,s.nether_brick),l(-7,13,-2.5,7,16,2.5,s.nether_brick),l(-7.5,17,-1,-6.5,19,1,s.glowstone),l(6.5,17,-1,7.5,19,1,s.glowstone),!0;case"ancient_portal":{let a=s.deepslate_bricks??s.obsidian,r=s.soul_lantern??s.blue_ice;return l(-12,-2,-2.5,-8.5,21,2.5,a),l(8.5,-2,-2.5,12,21,2.5,a),l(-13,18,-2.5,13,24,2.5,a),l(-3.5,20,-2.8,3.5,22,2.8,r),!0}case"ancient_viaduct":{let a=s.deepslate_bricks??s.obsidian,r=s.soul_lantern??s.blue_ice;return l(-11.5,-4,-2,-8.5,21,2,a),l(-1.5,-4,-2,1.5,13,2,a),l(8.5,-4,-2,11.5,13,2,a),l(-13,11,-2.2,13,14,2.2,a),l(-11,14,-1,-9,16,1,r),!0}case"torii_shrine":return l(-5,-2,-1,-3,10,1,s.crimson_stem),l(3,-2,-1,5,10,1,s.crimson_stem),l(-6.5,8.5,-1.2,6.5,11,1.2,s.crimson_stem),!0;case"hoodoo":{let a=12+Math.floor(t.r*10);return l(-3,-2,-3,3,a*.45,3,s.tc_orange),l(-1.8,a*.45,-1.8,1.8,a*.78,1.8,s.tc_red),l(-3.2,a*.78,-3.2,3.2,a+1,3.2,s.tc_yellow),!0}case"mesa_arch":case"sandstone_arch":case"ice_arch":case"coral_arch":case"prismarine_arch":{let a=6+Math.floor(t.r*3),r=8+Math.floor(t.r*5),c=t.type==="mesa_arch"?s.tc_orange:t.type==="sandstone_arch"?s.sandstone_block:t.type==="ice_arch"?s.packed_ice:t.type==="coral_arch"?s.coral_pink:s.prismarine;return l(-a-1,-2,-1.5,-a+1.5,r,1.5,c),l(a-1.5,-2,-1.5,a+1,r,1.5,c),l(-a,r-2.5,-1.5,a,r+1,1.5,c),!0}case"glacial_ridge":case"iceberg":case"ice_spire_cluster":{let a=12+Math.floor(t.r*14);return l(-6,-2,-4,6,a*.55,4,s.packed_ice),l(-3.5,a*.55,-2.5,3.5,a,2.5,s.blue_ice),l(-2,a,-1.5,2,a+2,1.5,s.snow),!0}case"rock_spire":case"sea_stack":{let a=10+Math.floor(t.r*12);return l(-4,-3,-4,4,a*.55,4,s.stone),l(-2.4,a*.55,-2.4,2.4,a,2.4,t.type==="sea_stack"?s.grass:x.st==="peaks"?s.snow:s.stone),!0}case"waterfall_cliff":case"lush_waterfall":{let a=14+Math.floor(t.r*8);return l(-5.5,-2,-4,5.5,a,.5,t.type==="lush_waterfall"?s.moss:s.stone),l(-1.5,0,.4,1.5,a,1.6,s.water),!0}case"dripstone_cluster":{let a=s.dripstone??s.tc_brown;return l(-6,-2,-6,6,7,6,a),l(-3,7,-3,3,20,3,a),l(-1.5,20,-1.5,1.5,30,1.5,a),!0}case"magma_fissure":{let a=s.dripstone??s.tc_brown,r=s.deepslate??s.basalt;return l(-8,-1,-3,8,2,3,r),l(-2,0,-4,2,19,-2.5,s.lava),l(-5,0,-4,-3,14,-2,a),l(3,0,-4,5,14,-2,a),!0}case"amethyst_geode":return l(-7.5,-1,-7.5,7.5,13,7.5,s.basalt),l(-5.5,1,-5.5,5.5,11,5.5,s.calcite??s.tc_white),l(-4,2,-4,4,10,4,s.amethyst??s.coral_purple),!0;case"shroom_grove":return l(-1,0,-1,1,7,1,s.mush_stem),l(-3,7,-3,3,9.5,3,s.mush_red),l(2,5,0,6,7,4,s.mush_brown),!0;case"sailboat":return l(-6,0,-2,6,2,2,s.planks),l(0,2,-.5,4.5,11,.8,s.wool_white),!0;case"bridge":return l(-2.5,4,-36,2.5,7,36,s.nether_brick),!0;case"plains_cottage":case"taiga_cabin":case"coastal_villa":{let a=t.type==="coastal_villa"?s.wool_white:t.type==="taiga_cabin"?s.pine:s.planks,r=t.type==="coastal_villa"?s.brick:t.type==="taiga_cabin"?s.pine_planks:s.darkoak;return l(-5,-2,-4,5,5,4,a),l(-5.5,5,-4.5,5.5,8,4.5,r),!0}case"woodland_tower":return l(-4.5,-2,-4.5,4.5,11,4.5,s.darkoak),l(-5.5,11,-5.5,5.5,14,5.5,s.cobble),!0;case"cherry_pagoda":return l(-5,-2,-5,5,5,5,s.crimson_stem),l(-6.5,5,-6.5,6.5,7,6.5,s.darkoak),l(-3.5,7,-3.5,3.5,12,3.5,s.cherry_leaves_o),l(-4.5,12,-4.5,4.5,14,4.5,s.darkoak),!0;case"mineshaft_portal":return l(-5,-2,-3,5,6,3,s.tc_orange),l(-3,0,2.5,3,5,4,s.darkoak),!0;case"ruined_portal":return l(-5,-1,-1.5,5,13,1.5,s.obsidian),l(-2.5,2,-1,2.5,10,1,s.amethyst??s.coral_purple),!0}return!1}function Js(x,t,e){let i=x.B,n=x.A,s=x.structGrid,o=i.seed+77;if(V(t,e,o)>(pl[x.st]??.72))return null;let h=Math.floor(t*s+s*.14+V(t,e,o+1)*s*.72),f=Math.floor(e*s+s*.14+V(t,e,o+2)*s*.72),l=x.column(h,f),a=x.st==="deepdark"?23:x.st==="shore"?22:25;if(l.d<a||l.smooth)return null;let r=x.track.cross;if(r&&Math.abs(h-r.x)<75&&Math.abs(f-r.z)<75&&x.track._nearWin(h+.5,f+.5,r.iUp,x.track.qb).d<a+4)return null;let c=V(t,e,o+3),d=V(t,e,o+4)<.5?0:1,u=null;switch(x.st){case"desert":l.band?u=c<.58?"sandstone_arch":"boulder":u=c<.28?"pyramid":c<.48?"desert_oasis":c<.68?"sandstone_arch":c<.82?"well":c<.92?"fossil":"boulder";break;case"jungle":u=l.fluid?null:c<.28?"temple":c<.52?"bamboo_grove":c<.74?"waterfall_cliff":c<.92?"mossy_arch":"boulder";break;case"taiga":u=l.fluid?null:l.top===n.snow?"rock_spire":c<.28?"taiga_cabin":c<.5?"rock_spire":c<.72?"waterfall_cliff":c<.88?"stone_ruin":"fallen_giant";break;case"nether":l.fluid===2?u=c<.3?"bridge":c<.66?"lavaspire":"obsidian_spire":u=c<.24?"lavaspire":c<.46?"nether_fortress_arch":c<.66?"ruined_portal":c<.84?"obsidian_spire":"basalt_cluster";break;case"shore":l.fluid===1?u=l.h<x.water-2?c<.36?"sailboat":c<.54?"buoy":c<.76?"sea_stack":c<.9?"reef":"shipwreck":c<.5?"sea_stack":"buoy":u=c<.3?"lighthouse":c<.56?"coastal_villa":c<.78?"waterfall_cliff":"rock_spire";break;case"ocean":u=c<.28?"coral_arch":c<.52?"reef":c<.72?"prismarine_arch":c<.84?"ruins":c<.92?"shipwreck":"monument";break;case"darkforest":u=l.fluid?null:c<.38?"shroom_grove":c<.66?"woodland_tower":c<.86?"mossy_arch":"fallen_giant";break;case"cherry":u=l.fluid?null:c<.3?"torii_shrine":c<.56?"cherry_pagoda":c<.78?"cherry_pond":"waterfall_cliff";break;case"meadow":u=l.fluid?null:c<.32?"windmill":c<.58?"plains_cottage":c<.8?"waterfall_cliff":"stone_ruin";break;case"plains":u=l.fluid?null:c<.38?"plains_cottage":c<.68?"windmill":c<.88?"stone_ruin":"fallen_giant";break;case"peaks":u=l.fluid?null:c<.32?"glacial_ridge":c<.56?"ice_spire_cluster":c<.74?"taiga_cabin":c<.9?"ice_arch":"waterfall_cliff";break;case"badlands":u=l.fluid?null:c<.36?"hoodoo":c<.64?"mesa_arch":c<.86?"mineshaft_portal":"fossil";break;case"arctic":u=l.top===n.ice?c<.42?"ice_spire_cluster":c<.72?"iceberg":"ice_arch":c<.34?"ice_spire_cluster":c<.58?"ice_arch":c<.8?"igloo":"iceberg";break;case"deepdark":{let m=typeof x.caveSubZone=="function"?x.caveSubZone(l.s):typeof x.caveZone=="function"?x.caveZone(l.s):"ancient_city";m==="ancient_city"?u=c<.44?"ancient_portal":c<.78?"ancient_viaduct":"sculk_shrine":m==="ancient_viaducts"?u=c<.56?"ancient_viaduct":c<.84?"ancient_portal":"sculk_shrine":m==="dripstone_cathedral"?u=c<.78?"dripstone_cluster":"magma_fissure":m==="lava_dripstone"?u=c<.54?"magma_fissure":"dripstone_cluster":m==="amethyst_geode"?u=c<.78?"amethyst_geode":"dripstone_cluster":u=c<.72?"lush_waterfall":"dripstone_cluster";break}}if(!u||(u==="pyramid"||u==="temple"||u==="monument"||u==="bridge"||u==="lighthouse"||u==="windmill"||u==="desert_oasis"||u==="waterfall_cliff"||u==="lush_waterfall"||u==="ancient_viaduct"||u==="plains_cottage"||u==="coastal_villa"||u==="taiga_cabin"||u==="woodland_tower"||u==="cherry_pagoda"||u==="mineshaft_portal"||u==="ruined_portal")&&l.d<36)return null;if(u==="bridge")for(let m of[-42,42]){let g=d?h:h+m,_=d?f+m:f;if(x.track.near(g,_,!1).d<36)return null}let p=Math.floor(u==="sailboat"||u==="buoy"?x.water:l.h);return{type:u,x:h,z:f,y:p,r:c,dir:d,key:t+","+e}}function Ks(x,t){let e=x.A,i=new Map,n=(l,a,r,c)=>{l<-127||l>127||r<-127||r>127||a<-63||a>190||i.set(We(l,a,r),c)},s=(l,a,r)=>i.delete(We(l,a,r)),o=(l,a,r,c,d,u,p)=>{let m=typeof p=="function";for(let g=a;g<=d;g++)for(let _=l;_<=c;_++)for(let v=r;v<=u;v++)n(_,g,v,m?p(_,g,v):p)},h=(l,a,r)=>V(t.x+l*7+r*3,t.z+a*13+r*5,31),f=(l,a)=>t.dir?[a,l]:[l,a];switch(t.type){case"pyramid":{o(-15,-6,-15,15,-1,15,e.sandstone);for(let a=0;a<=15;a++){let r=15-a,c=a===4||a===9||a===13?e.desert_stone_brick:a===15?e.tc_orange:e.sandstone_block;o(-r,a,-r,r,a,r,c)}for(let a=0;a<5;a++)for(let r=-1;r<=1;r++)for(let c=0;c<5;c++){let[d,u]=f(r,-15+c);s(d,a,u)}for(let[a,r]of[[-15,-15],[15,-15],[-15,15],[15,15]])o(a-1,0,r-1,a+1,8,r+1,(c,d)=>d===8?e.tc_orange:d===5?e.desert_stone_brick:e.desert_sandstone);break}case"well":o(-3,-3,-3,3,0,3,e.sandstone),o(-2,1,-2,2,1,2,e.sandstone_block),s(0,1,0),s(0,0,0),n(0,0,0,e.water);for(let[l,a]of[[-2,-2],[2,-2],[-2,2],[2,2]])o(l,2,a,l,4,a,e.sandstone);o(-2,5,-2,2,5,2,e.sandstone_block);break;case"temple":{let l=[[8,5],[6,4],[4,4]],a=0;o(-9,-6,-9,9,-1,9,e.mossycobble);for(let[r,c]of l)o(-r,a,-r,r,a+c-1,r,(d,u,p)=>h(d,p,u)<.5?e.mossycobble:e.cobble),a+=c;for(let r=0;r<3;r++)for(let c=-1;c<=1;c++){let[d,u]=f(c,-8);s(d,r,u);let[p,m]=f(c,-7);s(p,r,m)}for(let r=0;r<32;r++){let c=Math.floor(h(r,1,2)*4),d=Math.floor(h(r,2,3)*15)-7,u=2+Math.floor(h(r,3,4)*6),[p,m]=c===0?[d,-9]:c===1?[d,9]:c===2?[-9,d]:[9,d];for(let g=0;g<u;g++)n(p,5-g,m,e.vine)}o(-1,a,-1,1,a+1,1,e.mossycobble),n(0,a+2,0,e.shroomlight);break}case"shipwreck":{let l=9+Math.floor(t.r*5);for(let a=-l;a<=l;a++){let r=a>l-4?Math.max(0,2-(a-(l-4))):2;if(!(h(a,0,1)<.12))for(let c=-r;c<=r;c++){let[d,u]=f(a,c),p=Math.abs(c)===r;n(d,0,u,e.planks),(p||a===-l)&&(n(d,1,u,e.planks),a<l-6&&h(a,c,2)>.35&&n(d,2,u,e.pine_planks))}}for(let a=1;a<6;a++){let[r,c]=f(-2,0);n(r,a,c,e.tree)}{let[a,r]=f(-l+2,0);o(a-1,1,r-1,a+1,2,r+1,e.pine_planks)}break}case"ruins":{let l=3+Math.floor(t.r*2);for(let a=-l;a<=l;a++)for(let r=-l;r<=l;r++)if(n(a,0,r,h(a,r,3)<.5?e.prismarine:e.stone_brick),Math.abs(a)===l||Math.abs(r)===l){let c=1+Math.floor(h(a,r,4)*4);for(let d=1;d<=c;d++)n(a,d,r,h(a,d,r)<.35?e.mossycobble:e.stone_brick)}break}case"monument":{for(let a=0;a<=9;a++){let r=14-a;for(let c=-r;c<=r;c++)for(let d=-r;d<=r;d++)a>0&&Math.max(Math.abs(c),Math.abs(d))<r-1||n(c,a,d,a%3===2?e.dark_prismarine:e.prismarine)}for(let[a,r]of[[-13,-13],[13,-13],[-13,13],[13,13]])o(a-1,0,r-1,a+1,12,r+1,(c,d)=>d>10?e.glowstone:e.dark_prismarine);o(-3,9,-3,3,13,3,(a,r,c)=>Math.abs(a)===3||Math.abs(c)===3?e.prismarine:e.glowstone);break}case"boulder":{let l=2.2+t.r*2.8;for(let a=-2;a<=l;a++)for(let r=-5;r<=5;r++)for(let c=-5;c<=5;c++){if(r*r+c*c+(a*1.3)**2>l*l+h(r,c,a)*3)continue;let d=x.st,u=h(r,a,c),p=d==="desert"?u<.5?e.sandstone:e.desert_stone:d==="badlands"?u<.5?e.tc_orange:e.tc_red:d==="arctic"||d==="peaks"?a>=l-1?e.snow:u<.5?e.stone:e.cobble:d==="ocean"||d==="shore"?u<.4?e.mossycobble:e.stone:u<.55?e.mossycobble:e.cobble;n(r,a,c,p)}break}case"rock_spire":{let l=10+Math.floor(t.r*14),a=3.2+t.r*2.2,r=x.st==="peaks"||x.st==="arctic";for(let c=-3;c<=l;c++){let d=Math.max(0,1-c/(l+1)),u=a*Math.pow(d,.72),p=Math.ceil(u+2);for(let m=-p;m<=p;m++)for(let g=-p;g<=p;g++){let _=h(m,g,c>>1)*1.4;if(m*m+g*g>(u+_)*(u+_))continue;let v=h(m,c,g),y=r&&c>=l-2?e.snow:v<.25?e.cobble:v<.45&&x.st!=="peaks"?e.mossycobble:e.stone;n(m,c,g,y)}}break}case"sea_stack":{let l=9+Math.floor(t.r*11),a=3.5+t.r*2.5;for(let r=-6;r<=l;r++){let c=1-Math.max(0,r)/(l+3),d=a*(.45+.55*c),u=Math.ceil(d+2);for(let p=-u;p<=u;p++)for(let m=-u;m<=u;m++)p*p+m*m>(d+h(p,m,r)*1.2)**2||n(p,r,m,r===l?e.grass:r<1?e.mossycobble:h(p,r,m)<.25?e.cobble:e.stone)}break}case"mossy_arch":{let l=5+Math.floor(t.r*3),a=6+Math.floor(t.r*4),r=x.st==="cherry",c=x.st==="jungle";for(let d=-l;d<=l;d++){let u=Math.round(a*Math.cos(d/(l+1)*(Math.PI*.5))),p=Math.abs(d)>=l-1,m=p?-3:Math.max(u-2,2);for(let g=m;g<=u;g++)for(let _=-1;_<=1;_++){if(Math.abs(_)===1&&h(d,g,_)<.35)continue;let[v,y]=f(d,_),b=h(d,g,_+5),w=g===u&&b<.45?r?e.moss:e.grass:b<.5?e.mossycobble:e.stone;n(v,g,y,w)}if(!p&&(c||r)&&h(d,2,9)<.45){let[g,_]=f(d,h(d,3,9)<.5?-1:1),v=2+Math.floor(h(d,4,9)*4);for(let y=1;y<=v;y++)n(g,u-2-y,_,r?e.cherry_leaves:e.vine)}}break}case"fallen_giant":{let l=7+Math.floor(t.r*5),a=x.st==="taiga"?e.pine:x.st==="darkforest"?e.darkoak:e.tree;for(let r=-l;r<=l;r++)for(let c=-1;c<=1;c++)for(let d=0;d<=1;d++){if(Math.abs(c)===1&&d===1&&h(r,c,d)<.4)continue;let[u,p]=f(r,c);n(u,d,p,d===1&&h(r,c,7)<.3?e.moss:a)}break}case"cherry_pond":{for(let a=-5;a<=5;a++)for(let r=-5;r<=5;r++){let c=a*a+r*r;if(c<=10)n(a,-1,r,e.clay),n(a,0,r,e.water);else if(c<=22){let d=h(a,r,2);n(a,0,r,d<.45?e.mossycobble:d<.75?e.stone:e.moss),d<.28&&n(a,1,r,d<.14?e.mossycobble:e.cherry_leaves)}}n(3,1,0,e.cobble),n(3,2,0,e.shroomlight),n(3,3,0,e.cherry_leaves);break}case"shroom_grove":{let l=[[0,0,7,!0],[4,2,5,!1],[-3,-2,6,!0]];for(let a=0;a<l.length;a++){let[r,c,d,u]=l[a],p=d+Math.floor(h(a,1,3)*3);for(let g=-1;g<p;g++)n(r,g,c,e.mush_stem);let m=u?2:3;for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++)g*g+_*_>m*m+1||(n(r+g,p,c+_,u?e.mush_red:e.mush_brown),u&&(Math.abs(g)===m||Math.abs(_)===m)&&n(r+g,p-1,c+_,e.mush_red))}break}case"hoodoo":{let l=12+Math.floor(t.r*10),a=[e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_orange,e.tc_brown,e.tc_red];for(let r=-3;r<=l;r++){let c=r>l*.4&&r<l*.78?1.4:r>=l*.78?2.8:2.6*(1-r/(l*1.8)),d=Math.ceil(c+1),u=a[(Math.floor(r/2)%a.length+a.length)%a.length];for(let p=-d;p<=d;p++)for(let m=-d;m<=d;m++)p*p+m*m>(c+h(p,m,r>>1)*.7)**2||n(p,r,m,u)}break}case"ice_arch":{let l=5+Math.floor(t.r*3),a=8+Math.floor(t.r*5);for(let r=-l;r<=l;r++){let c=Math.round(a*Math.cos(r/(l+1)*(Math.PI*.5))),u=Math.abs(r)>=l-1?-3:Math.max(c-2,3);for(let p=u;p<=c+1;p++)for(let m=-1;m<=1;m++){if(Math.abs(m)===1&&h(r,p,m)<.4)continue;let[g,_]=f(r,m);n(g,p,_,p>c?e.snow:h(r,p,m)<.35?e.blue_ice:e.packed_ice)}}break}case"basalt_cluster":{for(let l=0;l<9;l++){let a=Math.round((h(l,1,7)-.5)*9),r=Math.round((h(l,2,7)-.5)*9),c=5+Math.floor(h(l,3,7)*14),d=h(l,4,7)<.45?1:0;for(let u=-3;u<=c;u++)for(let p=-d;p<=d;p++)for(let m=-d;m<=d;m++)Math.abs(p)+Math.abs(m)>d||n(a+p,u,r+m,u===c?e.basalt_top:h(a+p,u,r+m)<.08?e.shroomlight:e.basalt)}n(0,1,0,e.glowstone);break}case"fossil":{let l=4+Math.floor(t.r*4);for(let a=-l;a<=l;a++){let[r,c]=f(a,0);n(r,0,c,e.silver_sand)}for(let a=-l+1;a<l;a+=2)for(let r=-3;r<=3;r++){let c=3-Math.round(Math.abs(r)*.9),[d,u]=f(a,r);n(d,c,u,e.silver_sand)}break}case"reef":{let l=[e.coral_pink,e.coral_yellow,e.coral_blue,e.coral_purple];for(let a=0;a<6;a++){let r=Math.round((h(a,1,9)-.5)*16),c=Math.round((h(a,2,9)-.5)*16),d=2+h(a,3,9)*2.5,u=l[Math.floor(h(a,4,9)*4)];for(let p=-1;p<=d;p++)for(let m=-5;m<=5;m++)for(let g=-5;g<=5;g++)m*m+g*g+(p*1.4)**2>d*d+h(m+r,g+c,p)*2.5||n(r+m,p,c+g,h(m,p,g+a)<.2?l[a+1&3]:u);for(let p=0;p<3;p++){let m=r+Math.round((h(a,p,11)-.5)*4),g=c+Math.round((h(p,a,12)-.5)*4),_=2+Math.floor(h(a,p,13)*4);for(let v=0;v<_;v++)n(m,Math.floor(d)+v,g,u)}}break}case"igloo":{o(-5,-3,-5,5,-1,5,e.snow);for(let a=0;a<=5;a++)for(let r=-5;r<=5;r++)for(let c=-5;c<=5;c++)r*r+c*c+(a*1.05)**2<=4.5*4.5&&n(r,a,c,e.snow);for(let a=-7;a<=-4;a++)for(let r=-1;r<=1;r++)for(let c=0;c<=2;c++){let[d,u]=f(r,a);n(d,c,u,e.snow)}for(let a=-7;a<=-3;a++)for(let r=0;r<=1;r++){let[c,d]=f(0,a);s(c,r,d)}n(0,1,0,e.glowstone);for(let a of[-4,4]){let[r,c]=f(a,0);n(r,1,c,e.glass)}n(0,6,0,e.packed_ice);break}case"iceberg":{let l=5+t.r*5,a=7+t.r*12;for(let r=-4;r<=a;r++){let c=l*(1-Math.max(0,r)/(a+2))**.8;for(let d=-12;d<=12;d++)for(let u=-12;u<=12;u++){let p=h(d,u,0)*1.6;d*d+u*u>(c+p)*(c+p)||n(d,r,u,r>=a-1?e.snow:h(d,r,u)<.22?e.blue_ice:e.packed_ice)}}break}case"bridge":{let l=x.lava+7-t.y,a=40;for(let r=-a;r<=a;r++){for(let c=-2;c<=2;c++){let[d,u]=f(c,r);n(d,l,u,e.nether_brick)}if(r%2===0)for(let c of[-2,2]){let[d,u]=f(c,r);n(d,l+1,u,e.nether_brick)}if((r%12+12)%12===0){let[c,d]=f(0,r),u=Math.floor(x.column(t.x+c,t.z+d).h)-t.y;for(let p=Math.max(-40,u-2);p<l;p++)for(let m=-1;m<=1;m++){let[g,_]=f(m,r);n(g,p,_,e.nether_brick)}}}break}case"lavaspire":{let l=24+Math.floor(t.r*22);for(let m=-2;m<l;m++){let g=Math.max(0,Math.round((1-m/l)*4.2));for(let _=-g;_<=g;_++)for(let v=-g;v<=g;v++)_*_+v*v<=g*g+.5&&n(_,m,v,h(_,v,m)<.1?e.glowstone:e.netherrack)}for(let m=-1;m<=1;m++)for(let g=-1;g<=1;g++)n(m,l,g,e.glowstone);let a=Math.floor(l*.75),r=Math.round((1-a/l)*4.2)+1,[c,d]=f(0,r);for(let m=a;m>=-1;m--)n(c,m,d,e.lava);let[u,p]=f(0,r+1);for(let m=-2;m<=2;m++)for(let g=-2;g<=2;g++)n(u+m,-1,p+g,e.lava);break}case"ancient_portal":{let l=e.sculk??e.dark_prismarine,a=e.sculk_catalyst??e.prismarine,r=e.deepslate??e.basalt,c=e.deepslate_bricks??e.stone_brick,d=e.soul_lantern??e.blue_ice,u=e.calcite??e.tc_white,p=10,m=20;o(-p-4,-5,-5,p+4,0,5,(g,_,v)=>{let y=h(g,v,_);return y<.34?l:y<.44?a:y<.76?c:r}),o(-p-2,1,-4,p+2,1,4,(g,_,v)=>Math.abs(v)===4?l:h(g,v,2)<.22?a:c);for(let g=0;g<3;g++)for(let _=-5;_<=5;_++){let[v,y]=f(_,5+g),[b,w]=f(_,-5-g);n(v,1-g,y,c),n(b,1-g,w,c)}for(let g=2;g<=m;g++)for(let _ of[-p,p])for(let v=-2;v<=2;v++)for(let y=-2;y<=2;y++){if(Math.abs(v)===2&&Math.abs(y)===2&&g>6)continue;let[b,w]=f(_+v,y),C=Math.abs(y)===2&&g%4===0;n(b,g,w,v===0&&y===0&&(g===6||g===12||g===17)?d:C?l:g%3===0?c:r)}for(let g=-p-4;g<=p+4;g++){let _=m+(Math.abs(g)>p-2?5:Math.abs(g)<3?3:1);for(let v=m-2;v<=_;v++)for(let y=-2;y<=2;y++){if(Math.abs(y)===2&&v===_)continue;let[b,w]=f(g,y),C=Math.abs(g)===3&&v===m+1&&Math.abs(y)===2,M=v===m-2&&Math.abs(g)<p-2&&(g&1)===0&&Math.abs(y)<=1;n(b,v,w,C?d:M?u:v===_?c:h(g,v,y)<.28?l:r)}}for(let g of[-p+2,-4,4,p-2])for(let _ of[-4,4]){let[v,y]=f(g,_);n(v,2,y,c),n(v,3,y,l),n(v,4,y,d),n(v,5,y,c)}for(let g=0;g<48;g++){let _=Math.round((h(g,1,5)-.5)*(p*2+8)),v=Math.round((h(g,2,5)-.5)*12),[y,b]=f(_,v);n(y,2,b,h(g,3,5)<.24?a:l)}break}case"ancient_viaduct":{let l=e.sculk??e.dark_prismarine,a=e.sculk_catalyst??e.prismarine,r=e.deepslate??e.basalt,c=e.deepslate_bricks??e.stone_brick,d=e.soul_lantern??e.blue_ice,u=12,p=14;for(let _ of[-10,0,10])for(let v=-8;v<=u;v++){let y=v<1||v>=u-2;for(let b=-1;b<=1;b++)for(let w=-2;w<=2;w++){if(!y&&Math.abs(w)===2&&Math.abs(b)===1)continue;let[C,M]=f(_+b,w),X=b===0&&Math.abs(w)===2&&(v===4||v===9)?d:v<=0&&h(_+b,v,w)<.42?h(_,w,3)<.2?a:l:v%3===0?c:r;n(C,v,M,X)}}for(let _=-p;_<=p;_++){let v=Math.min(Math.abs(_+10),Math.abs(_),Math.abs(_-10)),y=u-Math.max(1,Math.round(4-v*.65));if(!(_>6&&_<9&&h(_,1,7)<.75))for(let b=y;b<=u+2;b++)for(let w=-2;w<=2;w++){if(b>u&&Math.abs(w)<2||b===u+2&&((_&1)===1||h(_,w,9)<.35))continue;let[C,M]=f(_,w);n(C,b,M,b===u?c:h(_,b,w)<.22?l:r)}}for(let _=u+1;_<=u+9;_++)for(let v=-2;v<=2;v++)for(let y=-2;y<=2;y++){if(!(Math.abs(v)===2||Math.abs(y)===2)||_>u+6&&h(v,_,y)<.42)continue;let[w,C]=f(-10+v,y);n(w,_,C,_%2===0?c:r)}let[m,g]=f(-10,0);n(m,u+1,g,l),n(m,u+2,g,c),n(m,u+3,g,d);for(let _=1;_<=10;_++)for(let v=-1;v<=1;v++){let[y,b]=f(v,2+_),w=u-_;n(y,w,b,c),w>-2&&n(y,w-1,b,r)}break}case"sculk_shrine":{let l=e.sculk??e.dark_prismarine,a=e.sculk_catalyst??e.prismarine,r=e.deepslate??e.basalt,c=e.deepslate_bricks??e.stone_brick,d=e.soul_lantern??e.blue_ice,u=6;for(let p=-u;p<=u;p++)for(let m=-u;m<=u;m++){let g=p*p+m*m;if(g>u*u)continue;let _=h(p,m,2);n(p,0,m,_<.45?l:_<.65?a:c),g<=12&&n(p,1,m,_<.4?l:r)}n(0,2,0,c),n(0,3,0,l),n(0,4,0,a),n(0,5,0,d),n(0,6,0,c);for(let[p,m]of[[4,0],[-4,0],[0,4],[0,-4]])n(p,1,m,c),n(p,2,m,l),n(p,3,m,a),n(p,4,m,d);break}case"dripstone_cluster":{let l=e.dripstone??e.tc_brown,a=e.tuff??e.stone,r=e.deepslate??e.stone;for(let d=-7;d<=7;d++)for(let u=-7;u<=7;u++){let p=d*d+u*u;p>49||(p<=18?(n(d,-1,u,r),n(d,0,u,p<=10?e.water:h(d,u,19)<.55?l:a)):h(d,u,20)<.72&&n(d,0,u,h(d,u,21)<.55?l:a))}let c=26+Math.floor(t.r*8);for(let d=-2;d<=c;d++){let u=Math.abs(d/c-.5)*2,p=u>.72?3:u>.42?2:u>.14?1:0;for(let m=-p;m<=p;m++)for(let g=-p;g<=p;g++){if(Math.abs(m)+Math.abs(g)>p+(u>.85?1:0))continue;let _=h(m,d,g);n(m,d,g,d<=1&&_<.35?a:_<.82?l:e.tc_brown)}}for(let d=0;d<12;d++){let u=d/12*Math.PI*2+t.r*2.5,p=3.2+h(d,1,14)*4.8,m=Math.round(Math.cos(u)*p),g=Math.round(Math.sin(u)*p),_=6+Math.floor(Math.pow(h(d,3,14),1.15)*18);for(let v=-2;v<=_;v++){let y=v<_*.25?2:v<_*.62?1:0;for(let b=-y;b<=y;b++)for(let w=-y;w<=y;w++){if(Math.abs(b)+Math.abs(w)>y)continue;let C=h(m+b,v,g+w),M=v<=0&&C<.38?a:C<.82?l:e.tc_brown;n(m+b,v,g+w,M)}}}n(4,1,-3,e.shroomlight),n(-4,1,3,e.shroomlight);break}case"magma_fissure":{let l=e.dripstone??e.tc_brown,a=e.deepslate??e.basalt,r=e.tuff??e.stone,c=9;for(let d=-c;d<=c;d++)for(let u=-4;u<=4;u++){let[p,m]=f(d,u);if(Math.abs(u)<=1)n(p,-2,m,e.obsidian),n(p,-1,m,e.lava),n(p,0,m,e.lava);else{let g=1+Math.floor(h(d,u,31)*4);for(let _=-2;_<=g;_++){let v=h(d,_,u),y=v<.08?e.shroomlight:v<.48?l:v<.78?e.basalt:r;n(p,_,m,y)}}}for(let d of[-4,4]){let[u,p]=f(d,-3),m=12+Math.floor(h(d,3,33)*10);for(let g=0;g<=m;g++){let _=g<m*.35?2:g<m*.7?1:0;for(let v=-_;v<=_;v++)for(let y=-_;y<=_;y++)Math.abs(v)+Math.abs(y)>_||n(u+v,g,p+y,g<2?e.basalt:l)}}for(let d=-1;d<=1;d++){let[u,p]=f(d,-4),[m,g]=f(d,-3);for(let _=-1;_<=20;_++)n(u,_,p,_%5===0?e.obsidian:a),_<=18&&(d===0||_<14)&&n(m,_,g,e.lava)}break}case"amethyst_geode":{let l=e.amethyst??e.coral_purple,a=e.calcite??e.tc_white,r=e.deepslate??e.basalt,c=8;for(let d=-1;d<=c*2-1;d++){let u=d-c+1;for(let p=-c;p<=c;p++)for(let m=-c;m<=c;m++){let g=Math.hypot(p,u,m);if(g>c+.45||g<c-2.6)continue;let[_,v]=f(p,m);_>1&&u>-2||(g>c-.9?n(_,d,v,h(p,d,m)<.62?e.basalt:e.obsidian):g>c-1.75?n(_,d,v,a):n(_,d,v,l))}}for(let[d,u,p]of[[0,0,5],[-2,1,4],[1,-2,3],[-2,-2,4],[-1,3,3]]){let[m,g]=f(d,u);for(let _=1;_<=p;_++)n(m,_,g,l)}for(let d=1;d<=4;d++)for(let u=-2;u<=2;u++){let[p,m]=f(d,u);n(p,-1,m,r),Math.abs(u)<=1&&d<=3&&n(p,0,m,e.water)}n(0,1,0,e.shroomlight);break}case"lush_waterfall":{let l=e.deepslate??e.stone,a=e.tuff??e.stone,r=e.azalea_leaves??e.moss,c=18+Math.floor(t.r*8),d=7;for(let _=-2;_<=c;_++){let v=Math.max(2,Math.round(5.5-_/(c+2)*2.4));for(let y=-d;y<=d;y++)if(!(Math.abs(y)===d&&_>c*.65))for(let b=-v;b<=0;b++){let[w,C]=f(y,b),M=h(y,_,b),O=_%5===0&&b===0,X=_>=c-1?M<.45?r:e.moss:O?e.moss:_<=2?M<.55?e.clay:e.moss:M<.3?e.moss:M<.55?a:M<.8?e.stone:l;n(w,_,C,X)}}let[u,p]=f(-4,-1);for(let _=c;_<=c+4;_++)n(u,_,p,e.tree);for(let _=-2;_<=2;_++)for(let v=-2;v<=2;v++)for(let y=0;y<=2;y++)_*_+v*v+y*y>6||n(u+_,c+4+y,p+v,h(_,y,v)<.72?r:e.moss);for(let _=0;_<=c;_++)for(let v=-2;v<=2;v++){if(Math.abs(v)===2&&_>c*.55)continue;let[y,b]=f(v,1);n(y,_,b,e.water)}for(let _=-6;_<=6;_++)for(let v=1;v<=7;v++){let y=_*_*.75+(v-3.5)*(v-3.5);if(y>22)continue;let[b,w]=f(_,v);n(b,-1,w,y<=5?e.prismarine:e.clay),n(b,0,w,y<=12?e.water:h(_,v,4)<.52?e.moss:e.clay)}let[m,g]=f(0,0);n(m,3,g,e.glowstone),n(m,c-2,g,e.shroomlight);break}case"lighthouse":{o(-4,-5,-4,4,1,4,(a,r,c)=>h(a,c,r)<.35?e.cobble:e.stone_brick);for(let a=2;a<=20;a++){let r=a<10?3:2,c=Math.floor(a/3)&1?e.wool_white:e.wool_red;for(let d=-r;d<=r;d++)for(let u=-r;u<=r;u++)d*d+u*u>r*r+1||n(d,a,u,c)}o(-3,21,-3,3,21,3,e.stone_brick);for(let a=22;a<=24;a++)for(let r=-2;r<=2;r++)for(let c=-2;c<=2;c++){let d=Math.abs(r)===2||Math.abs(c)===2;n(r,a,c,d?e.glass:e.glowstone)}o(-2,25,-2,2,25,2,e.wool_red),o(-1,26,-1,1,26,1,e.wool_red),n(0,27,0,e.glowstone);break}case"sailboat":{for(let a=-7;a<=7;a++){let r=Math.abs(a)>5?0:Math.abs(a)>3?1:2;for(let c=-r;c<=r;c++){let[d,u]=f(a,c);n(d,0,u,e.planks),(Math.abs(c)===r||Math.abs(a)===7)&&n(d,1,u,e.pine_planks)}}for(let a=1;a<=11;a++){let[r,c]=f(0,0);n(r,a,c,e.tree)}for(let a=3;a<=10;a++){let r=a<5?3:a<8?4:2;for(let c=1;c<=r;c++){let[d,u]=f(c,c===r?1:0);n(d,a,u,a===6||a===7?e.wool_red:e.wool_white)}}break}case"buoy":{o(-1,0,-1,1,0,1,e.wool_red),n(0,1,0,e.wool_white),n(0,2,0,e.wool_red),n(0,3,0,e.glowstone);break}case"torii_shrine":{for(let l of[-4,4]){let[a,r]=f(l,0);o(a-1,-3,r-1,a+1,0,r+1,e.stone_brick);for(let c=1;c<=9;c++)n(a,c,r,e.crimson_stem)}for(let l=-6;l<=6;l++){let[a,r]=f(l,0);n(a,7,r,e.crimson_stem),n(a,9,r,e.crimson_stem),n(a,10,r,Math.abs(l)>=5?e.darkoak:e.obsidian),Math.abs(l)===6&&n(a,11,r,e.darkoak)}for(let l of[-6,6]){let[a,r]=f(l,3);n(a,0,r,e.mossycobble),n(a,1,r,e.cobble),n(a,2,r,e.shroomlight),n(a,3,r,e.stone_brick)}break}case"obsidian_spire":{let l=22+Math.floor(t.r*18);for(let a=-3;a<=l;a++){let r=Math.max(0,Math.round((1-a/(l+2))*3.6));for(let c=-r;c<=r;c++)for(let d=-r;d<=r;d++){if(c*c+d*d>r*r+.6)continue;let u=h(c,a,d);n(c,a,d,u<.08?e.shroomlight:u<.14?e.glowstone:u<.3?e.basalt:e.obsidian)}}n(0,l+1,0,e.glowstone);break}case"prismarine_arch":{let l=6+Math.floor(t.r*3),a=9+Math.floor(t.r*4);for(let r=-l;r<=l;r++){let c=Math.round(a*Math.cos(r/(l+1)*(Math.PI*.5))),u=Math.abs(r)>=l-1?-3:Math.max(c-2,3);for(let p=u;p<=c;p++)for(let m=-1;m<=1;m++){let[g,_]=f(r,m),v=m===0&&p===c&&Math.abs(r)%3===0;n(g,p,_,v?e.glowstone:r+p&1?e.prismarine:e.dark_prismarine)}}break}case"glacial_ridge":{let l=7+Math.floor(t.r*4);for(let a=-l;a<=l;a++){let r=Math.round((1-Math.abs(a)/(l+2))*(14+t.r*10)+h(a,1,8)*5);for(let c=-3;c<=r;c++){let d=c<r*.45?2:c<r*.8?1:0;for(let u=-d;u<=d;u++){let[p,m]=f(a,u),g=c>=r-1?e.snow:h(a,c,u)<.35?e.blue_ice:e.packed_ice;n(p,c,m,g)}}}break}case"mesa_arch":{let l=6+Math.floor(t.r*3),a=8+Math.floor(t.r*5),r=[e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_brown,e.tc_orange];for(let c=-l;c<=l;c++){let d=Math.round(a*Math.cos(c/(l+1)*(Math.PI*.5))),p=Math.abs(c)>=l-1?-3:Math.max(d-3,2);for(let m=p;m<=d;m++){let g=r[(Math.floor(m/2)%r.length+r.length)%r.length];for(let _=-1;_<=1;_++){let[v,y]=f(c,_);n(v,m,y,g)}}}break}case"bamboo_grove":{o(-2,-1,-2,2,0,2,e.mossycobble);for(let l=0;l<14;l++){let a=Math.round((h(l,1,15)-.5)*10),r=Math.round((h(l,2,15)-.5)*10),c=8+Math.floor(h(l,3,15)*10);for(let d=0;d<=c;d++)n(a,d,r,d%3===0?e.moss:e.cactus);n(a+1,c-1,r,e.jungleleaves),n(a-1,c,r,e.jungleleaves),n(a,c+1,r,e.jungleleaves)}break}case"desert_oasis":{for(let a=-6;a<=6;a++)for(let r=-6;r<=6;r++){let c=a*a+r*r;c<=14?(n(a,-1,r,e.sand),n(a,0,r,e.water)):c<=32&&n(a,0,r,h(a,r,6)<.7?e.grass:e.sandstone)}for(let[a,r,c]of[[4,2,1],[-4,1,-1],[0,-5,1]]){let d=a;for(let u=1;u<=8;u++)u===5&&(d+=c),n(d,u,r,e.jungletree);for(let[u,p]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1]])n(d+u,9,r+p,e.leaves),n(d+u*2,8,r+p*2,e.leaves);n(d,9,r,e.leaves)}break}case"sandstone_arch":{let l=6+Math.floor(t.r*3),a=9+Math.floor(t.r*4);for(let r=-l;r<=l;r++){let c=Math.round(a*Math.cos(r/(l+1)*(Math.PI*.5))),u=Math.abs(r)>=l-1?-3:Math.max(c-2,3);for(let p=u;p<=c;p++)for(let m=-1;m<=1;m++){let[g,_]=f(r,m);n(g,p,_,p===c?e.desert_sandstone:h(r,p,m)<.35?e.sandstone_block:e.sandstone)}}break}case"windmill":{o(-3,-4,-3,3,2,3,(d,u,p)=>h(d,p,u)<.4?e.cobble:e.stone_brick);for(let d=3;d<=14;d++){let u=d<9?2:1;for(let p=-u;p<=u;p++)for(let m=-u;m<=u;m++){let g=Math.abs(p)===u&&Math.abs(m)===u;n(p,d,m,g?e.tree:e.planks)}}o(-2,15,-2,2,15,2,e.pine_planks),n(0,16,0,e.pine_planks);let a=12,[r,c]=f(0,-3);n(r,a,c,e.tree);for(let d=1;d<=6;d++)for(let[u,p]of[[d,0],[-d,0],[0,d],[0,-d]]){let[m,g]=f(u,-3);if(n(m,a+p,g,e.tree),d>=2){let[_,v]=f(u+(p?1:0),-3);n(_,a+p+(u?1:0),v,e.wool_white)}}break}case"stone_ruin":{for(let a=-4;a<=4;a++)for(let r=-4;r<=4;r++)h(a,r,1)<.65&&n(a,0,r,h(a,r,2)<.45?e.mossycobble:e.stone_brick);for(let[a,r]of[[-4,-4],[4,-4],[-4,4],[4,4]]){let c=4+Math.floor(h(a,r,3)*5);for(let d=1;d<=c;d++)n(a,d,r,h(a,d,r)<.4?e.mossycobble:e.stone_brick)}for(let a=-4;a<=4;a++){let[r,c]=f(a,-4);n(r,5,c,e.stone_brick),h(a,5,9)<.4&&n(r,4,c,e.vine)}break}case"waterfall_cliff":{let l=14+Math.floor(t.r*9),a=5,r=x.st==="peaks",c=x.st==="cherry",d=x.st==="jungle";for(let u=-3;u<=l;u++){let p=Math.max(2,Math.round(5-u/(l+2)*2.5));for(let m=-a;m<=a;m++)if(!(Math.abs(m)===a&&u>l*.65))for(let _=-p;_<=0;_++){let[v,y]=f(m,_),b=h(m,u,_),w=u===l?r?e.snow:c?e.moss:e.grass:r&&u>l-3?e.snow:b<.25?e.mossycobble:b<.45?e.cobble:e.stone;n(v,u,y,w)}}for(let u=0;u<=l;u++)for(let p=-1;p<=1;p++){if(Math.abs(p)===1&&u>l-2)continue;let[m,g]=f(p,1);n(m,u,g,e.water)}for(let u=-4;u<=4;u++)for(let p=1;p<=5;p++){let m=u*u+(p-2.5)*(p-2.5);if(m>13)continue;let[g,_]=f(u,p);n(g,-1,_,e.clay),n(g,0,_,m<=6?e.water:h(u,p,4)<.32?e.snow:e.mossycobble)}if(c||d)for(let u of[-a+1,a-1]){let[p,m]=f(u,0);for(let g=1;g<=4;g++)n(p,l-g,m,c?e.cherry_leaves:e.vine)}break}case"nether_fortress_arch":{for(let r of[-7,7]){for(let u=-5;u<=17;u++)for(let p=-1;p<=1;p++)for(let m=-2;m<=2;m++){let[g,_]=f(r+p,m),v=u===17&&(Math.abs(p)===1||Math.abs(m)===2);n(g,u,_,v?e.basalt_top:h(r+p,u,m)<.14?e.obsidian:e.nether_brick)}let[c,d]=f(r,0);n(c,18,d,e.shroomlight),n(c,19,d,e.glowstone)}for(let r=-7;r<=7;r++)for(let c=-2;c<=2;c++){let[d,u]=f(r,c);n(d,13,u,e.nether_brick),n(d,14,u,e.nether_brick),Math.abs(c)===2&&!(r&1)&&n(d,15,u,e.nether_brick)}for(let r of[-5,5]){let[c,d]=f(r,0);for(let u=-2;u<=12;u++)n(c,u,d,e.lava)}break}case"coral_arch":{let l=7+Math.floor(t.r*3),a=10+Math.floor(t.r*4),r=[e.coral_pink,e.coral_yellow,e.coral_blue,e.coral_purple];for(let c=-l;c<=l;c++){let d=Math.round(a*Math.cos(c/(l+1)*(Math.PI*.5))),p=Math.abs(c)>=l-1?-3:Math.max(d-2,3);for(let m=p;m<=d+1;m++)for(let g=-1;g<=1;g++){let[_,v]=f(c,g),y=g===0&&m===d&&Math.abs(c)%3===0,b=r[Math.floor((c+m+20)/2)&3];n(_,m,v,y?e.glowstone:b)}}break}case"ice_spire_cluster":{for(let l=0;l<6;l++){let a=Math.round((h(l,1,27)-.5)*11),r=Math.round((h(l,2,27)-.5)*11),c=10+Math.floor(h(l,3,27)*16);for(let d=-2;d<=c;d++){let u=d<c*.3?2:d<c*.68?1:0;for(let p=-u;p<=u;p++)for(let m=-u;m<=u;m++){if(Math.abs(p)+Math.abs(m)>u)continue;let g=d>=c-1?e.snow:p===0&&m===0&&d<c-2?e.blue_ice:e.packed_ice;n(a+p,d,r+m,g)}}}n(0,1,0,e.packed_ice),n(0,2,0,e.glowstone),n(0,3,0,e.blue_ice);break}case"plains_cottage":{o(-5,-4,-4,5,0,4,(l,a,r)=>h(l,r,a)<.45?e.cobble:e.stone_brick);for(let l=1;l<=4;l++)for(let a=-4;a<=4;a++)for(let r=-3;r<=3;r++){if(!(Math.abs(a)===4||Math.abs(r)===3))continue;let d=Math.abs(a)===4&&Math.abs(r)===3,u=(l===2||l===3)&&(Math.abs(a)===2&&Math.abs(r)===3||Math.abs(r)===1&&Math.abs(a)===4),[p,m]=f(a,r);n(p,l,m,d?e.tree:u?e.glass:e.planks)}n(0,2,0,e.glowstone),n(0,3,0,e.glowstone);for(let l=0;l<=4;l++)for(let a=-5;a<=5;a++)for(let r=-4+l;r<=4-l;r++){if(l>0&&Math.abs(a)<5&&Math.abs(r)<4-l)continue;let[c,d]=f(a,r);n(c,5+l,d,Math.abs(a)===5?e.tree:e.pine_planks)}for(let l=5;l<=7;l++)for(let a=-2;a<=0;a++){let[r,c]=f(l,a);n(r,1,c,e.dry_grass),l===6&&a===-1&&n(r,2,c,e.dry_grass)}break}case"coastal_villa":{o(-5,-5,-4,5,0,4,(l,a,r)=>h(l,r,a)<.4?e.cobble:e.stone_brick);for(let l=1;l<=6;l++)for(let a=-4;a<=4;a++)for(let r=-3;r<=3;r++){if(Math.abs(a)!==4&&Math.abs(r)!==3)continue;let c=Math.abs(a)===4&&Math.abs(r)===3,d=(l===2||l===5)&&(Math.abs(a)===2||Math.abs(r)===1),[u,p]=f(a,r);n(u,l,p,c?e.sandstone_block:d?e.glass:e.wool_white)}n(0,2,0,e.glowstone),n(0,5,0,e.glowstone);for(let l=0;l<=3;l++)for(let a=-5+l;a<=5-l;a++)for(let r=-4+l;r<=4-l;r++){let[c,d]=f(a,r);n(c,7+l,d,e.brick)}break}case"taiga_cabin":{o(-5,-4,-4,5,0,4,(d,u,p)=>h(d,p,u)<.5?e.mossycobble:e.cobble);for(let d=1;d<=4;d++)for(let u=-4;u<=4;u++)for(let p=-3;p<=3;p++){if(Math.abs(u)!==4&&Math.abs(p)!==3)continue;let m=d===2&&(Math.abs(u)===1||Math.abs(p)===0),[g,_]=f(u,p);n(g,d,_,m?e.glass:d===1?e.mossycobble:e.pine)}n(0,2,0,e.glowstone);for(let d=0;d<=4;d++)for(let u=-5;u<=5;u++)for(let p=-4+d;p<=4-d;p++){let[m,g]=f(u,p);n(m,5+d,g,x.st==="peaks"&&d>=2?e.snow:e.pine_planks)}let[l,a]=f(3,2);for(let d=1;d<=11;d++)n(l,d,a,d%3===0?e.mossycobble:e.cobble);let[r,c]=f(0,-4);n(r,1,c,e.pine),n(r,2,c,e.shroomlight);break}case"woodland_tower":{o(-5,-4,-5,5,1,5,(l,a,r)=>h(l,r,a)<.4?e.mossycobble:e.cobble);for(let l=2;l<=11;l++)for(let a=-4;a<=4;a++)for(let r=-4;r<=4;r++){if(Math.abs(a)!==4&&Math.abs(r)!==4)continue;let c=Math.abs(a)===4&&Math.abs(r)===4,d=(l===4||l===5||l===8||l===9)&&(Math.abs(a)<=1||Math.abs(r)<=1);n(a,l,r,c?e.darkoak:d?e.glass:l===6?e.darkoak:e.planks)}n(0,4,0,e.glowstone),n(0,8,0,e.glowstone);for(let l=0;l<=4;l++)for(let a=-5+l;a<=5-l;a++)for(let r=-5+l;r<=5-l;r++)n(a,12+l,r,l===0?e.cobble:e.darkoak);break}case"cherry_pagoda":{o(-5,-3,-5,5,0,5,e.stone_brick);let l=[[4,1,4],[3,6,4],[2,11,3]];for(let[a,r,c]of l){for(let u=r;u<r+c;u++){for(let p of[-a,a])for(let m of[-a,a])n(p,u,m,e.crimson_stem);u===r+1&&n(0,u,0,e.shroomlight)}let d=a+2;for(let u=-d;u<=d;u++)for(let p=-d;p<=d;p++){if(Math.max(Math.abs(u),Math.abs(p))<a)continue;let m=Math.abs(u)===d&&Math.abs(p)===d;n(u,r+c+(m?1:0),p,m?e.cherry_leaves:e.darkoak)}}n(0,15,0,e.shroomlight),n(0,16,0,e.crimson_stem);break}case"mineshaft_portal":{let l=[e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_brown];for(let c=-2;c<=7;c++){let d=l[(Math.floor(c/2)%l.length+l.length)%l.length];for(let u=-5;u<=5;u++)for(let p=-4;p<=1;p++){if(Math.abs(u)<=2&&c>=0&&c<=4&&p>=-2)continue;let[m,g]=f(u,p);n(m,c,g,h(u,c,p)<.08?e.coral_yellow:d)}}for(let c of[-3,3])for(let d=0;d<=5;d++){let[u,p]=f(c,2);n(u,d,p,e.darkoak)}for(let c=-3;c<=3;c++){let[d,u]=f(c,2);n(d,5,u,e.darkoak)}let[a,r]=f(0,2);n(a,4,r,e.glowstone);break}case"ruined_portal":{let l=e.amethyst??e.coral_purple;o(-6,-3,-4,6,0,4,(a,r,c)=>{let d=h(a,c,r);return d<.25?e.netherrack:d<.48?e.obsidian:d<.6?e.glowstone:e.nether_brick});for(let a=1;a<=13;a++)for(let r of[-4,4]){let[c,d]=f(r,0);a>10&&r>0&&h(r,a,1)<.5||n(c,a,d,a===13?e.coral_yellow:e.obsidian)}for(let a=-4;a<=4;a++){let[r,c]=f(a,0);a<=2&&n(r,13,c,a===0?e.coral_yellow:e.obsidian)}for(let a=1;a<=11;a++)for(let r=-3;r<=3;r++){if(a>9&&r>1)continue;let[c,d]=f(r,0);n(c,a,d,l)}break}}return i}var ve=6,ie=32,$i=class{constructor(t){let e=t.length,i=[];for(let m=0;m<e;m++){let g=t[(m-1+e)%e],_=t[m],v=t[(m+1)%e],y=t[(m+2)%e];for(let b=0;b<16;b++){let w=b/16,C=w*w,M=C*w,O=(X,R,E,D)=>.5*(2*R+(-X+E)*w+(2*X-5*R+4*E-D)*C+(-X+3*R-3*E+D)*M);i.push([O(g[0],_[0],v[0],y[0]),O(g[1],_[1],v[1],y[1])])}}i.push(i[0]);let n=[0];for(let m=1;m<i.length;m++)n.push(n[m-1]+Math.hypot(i[m][0]-i[m-1][0],i[m][1]-i[m-1][1]));let s=n[n.length-1],o=Math.floor(s);this.N=o;let h=this.X=new Float32Array(o),f=this.Z=new Float32Array(o),l=0;for(let m=0;m<o;m++){let g=m/o*s;for(;n[l+1]<g;)l++;let _=(g-n[l])/Math.max(1e-6,n[l+1]-n[l]);h[m]=It(i[l][0],i[l+1][0],_),f[m]=It(i[l][1],i[l+1][1],_)}let a=this.TX=new Float32Array(o),r=this.TZ=new Float32Array(o);for(let m=0;m<o;m++){let g=(m-2+o)%o,_=(m+2)%o,v=h[_]-h[g],y=f[_]-f[g],b=Math.hypot(v,y)||1;a[m]=v/b,r[m]=y/b}this.H=new Float32Array(o),this._computeCurvature();let c=1e9,d=-1e9,u=1e9,p=-1e9;for(let m=0;m<o;m++)c=Math.min(c,h[m]),d=Math.max(d,h[m]),u=Math.min(u,f[m]),p=Math.max(p,f[m]);this.bounds={minX:c,maxX:d,minZ:u,maxZ:p},this._buildGrid(),this.q={d:1e9,s:0,i:0,lat:0,h:0},this._q2={d:1e9,s:0,i:0,lat:0,h:0}}_computeCurvature(){let t=this.N,e=this.TX,i=this.TZ,n=new Float32Array(t),s=this.K=new Float32Array(t);for(let r=0;r<t;r++){let c=(r-4+t)%t,d=(r+4)%t;n[r]=(e[c]*i[d]-i[c]*e[d])*.125}for(let r=0;r<t;r++){let c=0;for(let d=-3;d<=3;d++)c+=n[(r+d+t)%t];s[r]=c/7}let o=this.kerbP=new Uint8Array(t),h=this.kerbM=new Uint8Array(t),f=.0048;for(let r=0;r<t;r++){let c=s[r];if(c>f){for(let d=-8;d<=10;d++)o[(r+d+t)%t]=1;for(let d=2;d<=24;d++)h[(r+d+t)%t]=1}else if(c<-f){for(let d=-8;d<=10;d++)h[(r+d+t)%t]=1;for(let d=2;d<=24;d++)o[(r+d+t)%t]=1}}let l=new Float32Array(t),a=this.raceLat=new Float32Array(t);for(let r=0;r<t;r++)l[r]=Tt(s[r]*78,-.72,.72);for(let r=0;r<t;r++){let c=0;for(let d=-8;d<=8;d++)c+=l[(r+d+t)%t];a[r]=c/17}}setHeights(t,e,i=.085){let n=this.N,s=new Float32Array(n);for(let p=0;p<n;p++)s[p]=t(this.X[p],this.Z[p]);let o=(p,m)=>{let g=Math.ceil(m*2.5),_=[],v=0;for(let b=-g;b<=g;b++){let w=Math.exp(-.5*(b/m)**2);_.push(w),v+=w}let y=new Float32Array(n);for(let b=0;b<n;b++){let w=0;for(let C=-g;C<=g;C++)w+=p[(b+C+n)%n]*_[C+g];y[b]=w/v}return y},h=o(s,28),f=8,l=Math.floor(n/f),a=.0011*f*f,r=i*f,c=new Float32Array(l),d=new Float32Array(l);for(let p=0;p<l;p++)d[p]=Math.max(e,h[Math.floor(p*n/l)]),c[p]=d[p];for(let p=0;p<900;p++){if(p<600)for(let m=0;m<l;m++)c[m]+=(d[m]-c[m])*.02;for(let m=0;m<l;m++){let g=c[(m-1+l)%l],_=c[(m+1)%l],v=g-2*c[m]+_;v>a?c[m]+=(v-a)/2:v<-a&&(c[m]+=(v+a)/2)}for(let m=1;m<l*2;m++){let g=c[(m-1)%l],_=m%l;c[_]=Tt(c[_],g-r,g+r)}for(let m=l*2;m>0;m--){let g=c[(m+1)%l],_=m%l;c[_]=Tt(c[_],g-r,g+r)}for(let m=0;m<l;m++)c[m]=Math.max(c[m],e)}let u=new Float32Array(n);for(let p=0;p<n;p++){let m=p*l/n,g=Math.floor(m),_=m-g,v=c[(g-1+l)%l],y=c[g%l],b=c[(g+1)%l],w=c[(g+2)%l];u[p]=.5*(2*y+(-v+b)*_+(2*v-5*y+4*b-w)*_*_+(-v+3*y-3*b+w)*_*_*_)}u=o(u,6),this.H.set(u)}_buildGrid(){let s=this.bounds,o=this.N;this.gx0=Math.floor(s.minX-360),this.gz0=Math.floor(s.minZ-360),this.gw=Math.ceil((s.maxX-s.minX+2*360)/4),this.gh=Math.ceil((s.maxZ-s.minZ+2*360)/4);let h=this.gw*this.gh,f=this.gIdx=new Int32Array(h).fill(-1),l=this.gIdx2=new Int32Array(h).fill(-1),a=this.gDist=new Float32Array(h).fill(1e18),r=new Float32Array(h).fill(1e18),c=Math.ceil(340/4),d=(u,p)=>{let m=Math.abs(u-p);return Math.min(m,o-m)>36};for(let u=0;u<o;u+=2){let p=this.X[u],m=this.Z[u],g=Math.floor((p-this.gx0)/4),_=Math.floor((m-this.gz0)/4);for(let v=-c;v<=c;v++){let y=_+v;if(y<0||y>=this.gh)continue;let b=this.gz0+(y+.5)*4-m,w=b*b;if(!(w>340*340))for(let C=-c;C<=c;C++){let M=g+C;if(M<0||M>=this.gw)continue;let O=this.gx0+(M+.5)*4-p,X=O*O+w,R=y*this.gw+M;if(X<a[R]){let E=f[R];E>=0&&a[R]<2304&&d(u,E)&&a[R]<r[R]&&(r[R]=a[R],l[R]=E),a[R]=X,f[R]=u}else X<2304&&X<r[R]&&f[R]>=0&&d(u,f[R])&&(r[R]=X,l[R]=u)}}}this.G=4}setCrossing(t,e,i){this.cross={iLow:t,iUp:e,R:i,x:(this.X[t]+this.X[e])/2,z:(this.Z[t]+this.Z[e])/2},this.qa={d:1e9,s:0,i:0,lat:0,h:0},this.qb={d:1e9,s:0,i:0,lat:0,h:0},this.hint=null}_nearWin(t,e,i,n){let s=this.N,o=this.X,h=this.Z,f=1e18,l=i;for(let a=-200;a<=200;a++){let r=(i+a+s)%s,c=t-o[r],d=e-h[r],u=c*c+d*d;u<f&&(f=u,l=r)}return this._proj(t,e,l,n)}_nearAround(t,e,i,n){let s=this.N,o=this.X,h=this.Z,f=1e18,l=i;for(let a=-10;a<=10;a++){let r=(i+a+s)%s,c=t-o[r],d=e-h[r],u=c*c+d*d;u<f&&(f=u,l=r)}return this._proj(t,e,l,n)}near(t,e,i=!0){let n=this.cross;if(n){let s=t-n.x,o=e-n.z;if(s*s+o*o<85*85){let h=this._nearWin(t,e,n.iLow,this.qa),f=this._nearWin(t,e,n.iUp,this.qb),l;if(i&&this.hint!=null){let r=this.N,c=Math.min(Math.abs(h.s-this.hint),r-Math.abs(h.s-this.hint)),d=Math.min(Math.abs(f.s-this.hint),r-Math.abs(f.s-this.hint));l=c<=d?h:f}else l=h.d<n.R?h:f.d<h.d?f:h;let a=this.q;return a.d=l.d,a.s=l.s,a.i=l.i,a.lat=l.lat,a.h=l.h,a}}return this._near(t,e,i)}_near(t,e,i=!1){let n=this.q,s=Math.floor((t-this.gx0)/this.G),o=Math.floor((e-this.gz0)/this.G);if(s<0||o<0||s>=this.gw||o>=this.gh)return n.d=1e9,n.s=0,n.i=0,n.lat=0,n;let h=o*this.gw+s,f=this.gIdx[h];if(f<0)return n.d=1e9,n.s=0,n.i=0,n.lat=0,n;let l=this.N,a=this.X,r=this.Z;if(this.gDist[h]>60*60)return n.d=Math.hypot(t-a[f],e-r[f]),n.s=f,n.i=f,n.h=this.H[f],n.lat=0,n;this._nearAround(t,e,f,n);let c=this.gIdx2[h];if(c>=0){let d=this._nearAround(t,e,c,this._q2),u=d.d<n.d;if(i&&this.hint!=null&&n.d<14&&d.d<14){let p=Math.min(Math.abs(n.s-this.hint),l-Math.abs(n.s-this.hint));u=Math.min(Math.abs(d.s-this.hint),l-Math.abs(d.s-this.hint))<p}u&&(n.d=d.d,n.s=d.s,n.i=d.i,n.lat=d.lat,n.h=d.h)}return n}_proj(t,e,i,n){let s=this.N,o=this.X,h=this.Z,f=(i+1)%s,l=(i-1+s)%s,a,r,c,d=o[f]-o[i],u=h[f]-h[i],p=((t-o[i])*d+(e-h[i])*u)/(d*d+u*u||1);p<0?(d=o[i]-o[l],u=h[i]-h[l],p=Tt(((t-o[l])*d+(e-h[l])*u)/(d*d+u*u||1),0,1),r=o[l]+d*p,c=h[l]+u*p,a=i-1+p):(p=Math.min(p,1),r=o[i]+d*p,c=h[i]+u*p,a=i+p),a<0&&(a+=s);let m=t-r,g=e-c;return n.d=Math.hypot(m,g),n.lat=d*g-u*m>0?n.d:-n.d,n.s=a,n.i=i,n.h=this.hAt(a),n}hAt(t){let e=this.N;t=(t%e+e)%e;let i=Math.floor(t),n=t-i;return It(this.H[i],this.H[(i+1)%e],n)}};var gl={uTime:{value:0},uBump:{value:.7},uDeepDark:{value:0}};var Kn=class{constructor(t,e,i,n){this.B=t,this.A=i,this.mats=n,this.st=t.style||t.key,this.noise=new un(t.seed),this.noise2=new un(t.seed+1e3),this.noise3=new un(t.seed+2e3),this.water=t.water,this.lava=t.lava??-999,this.hw=(t.width||qs)/2,this.flat=this.hw+5,t.sea&&this._coastSetup(t),this.track=new $i(e),this.under=!!t.underwater,this.isCave=!!t.cave||this.st==="deepdark";let s=this.under?-999:Math.max(this.water,this.lava)+(t.lava?7:2.5);this.track.setHeights((d,u)=>this.terrainRaw(d,u,0),s,{taiga:.115,arctic:.06,plains:.03,shore:.1,darkforest:.03,cherry:.09,peaks:.05,ocean:.06,badlands:.1,meadow:.115,deepdark:.045}[this.st]??.1),t.bridge&&this._bridgeSetup(s),this.group=new Mn,this.tiles=new Map,this.col={h:0,top:0,smooth:0,d:0,s:0,kind:0,sideTop:0,sub:0,deep:0,fluid:0,raw:0,band:0},this.pathTiles=t.path.map(d=>i[d]),this.treeGrid={desert:7,jungle:4,taiga:5,nether:5,arctic:5,shore:6,plains:6,darkforest:4,cherry:4,peaks:6,ocean:4,badlands:7,meadow:6,deepdark:6}[this.st]??6;let o=this.track;this.start={x:o.X[0],z:o.Z[0],tx:o.TX[0],tz:o.TZ[0]},this.cliff={desert:i.desert_stone,jungle:i.stone,taiga:i.stone,nether:i.netherrack,arctic:i.stone,shore:i.stone,plains:i.stone,darkforest:i.stone,cherry:i.stone,peaks:i.stone,ocean:i.stone,badlands:i.tc_orange,meadow:i.stone,deepdark:i.deepslate??i.basalt}[this.st]??i.stone,this.treeCache=new Map,this.decorCache=new Map,this.structGrid={desert:125,jungle:120,taiga:130,nether:112,arctic:118,shore:74,plains:140,darkforest:120,cherry:112,peaks:125,ocean:84,badlands:118,meadow:135,deepdark:108}[this.st]??130,this.structCache=new Map,this._structVoxKeys=[],this.inflight=new Set,this.voxTreeMaxS=2,this.floraDensity=1,this.aoStrength=1,this.structMaxS=8,this.want=null,this.pool=null,this._uploadQueue=[],this.uploadBudgetMs=1.4,this.maxUploadsPerFrame=3,this._preloadCb=null,this._prevCx=null,this._prevCz=null,this._fwdX=o.TX[0],this._fwdZ=o.TZ[0],this._lookPath=[],this._want=new Map,this._todo=[],this._lastUpdateX=1e9,this._lastUpdateZ=1e9,this._lastUpdateRange=-1,this._lastUpdateDetail=-1,this._lastPending=1,this._backdropX=1e9,this._backdropZ=1e9;let h=(t.sunElev??(this.isCave?50:34))*Math.PI/180,f=(t.sunAz??200)*Math.PI/180;this._sunX=Math.cos(h)*Math.sin(f),this._sunY=Math.sin(h),this._sunZ=Math.cos(h)*Math.cos(f);let l=Math.hypot(this._sunX,this._sunZ)||1;if(this._sunStepX=this._sunX/l,this._sunStepZ=this._sunZ/l,this._sunTan=this._sunY/Math.max(.14,l),this.isCave)this._faceShade=[.88,.84,.93,.89,1,.74];else{let d=(u,p)=>Tt(.855+.135*(u*this._sunX+p*this._sunZ),.71,.99);this._faceShade=[d(1,0),d(-1,0),d(0,1),d(0,-1),1,.72]}n&&n.solid&&(gl.uDeepDark.value=this.st==="deepdark"?1:0);let a=ie+2,r=ie+1;this._tileBufs={hg:new Float32Array(a*a),top:new Uint8Array(a*a),sideTop:new Uint8Array(a*a),sub:new Uint8Array(a*a),deep:new Uint8Array(a*a),fl:new Uint8Array(a*a),sm:new Uint8Array(a*a),band:new Uint8Array(a*a),dd:new Float32Array(a*a),ch:new Float32Array(r*r),fmask:new Uint8Array(ie*ie),tmask:new Uint8Array(ie*ie),hillSh:new Uint8Array(ie*ie)},this._voxMap=new Map;let c=this.st!=="nether";this._geoSolid=new Ue(8192,c),this._geoCeil=new Ue(2048,c),this._geoPlant=new Ue(512,c),this._geoWater=new Ue(256,!1),this._geoLava=new Ue(256,!1),this._roadMeshes=[],this._roadDisposables=[],this.backdropMesh=null,n&&n.solid&&typeof document<"u"&&(this._buildRoadMeshes(),this._buildBackdropMesh())}_buildRoadMeshes(){let t=this.track,e=t.N,i=this.hw,n=this.st,s=document.createElement("canvas");s.width=256,s.height=256;let o=s.getContext("2d"),h=o.createImageData(256,256),f=h.data,l=46,a=48,r=54;n==="nether"?(l=38,a=32,r=36):n==="deepdark"?(l=30,a=37,r=45):n==="desert"||n==="badlands"?(l=56,a=52,r=47):n==="ocean"||n==="shore"?(l=42,a=47,r=54):n==="arctic"&&(l=48,a=52,r=60);for(let et=0;et<256;et++)for(let it=0;it<256;it++){let at=it/255,xt=it>>1,Ct=et>>1,$=V(xt,Ct,301)-.5,Rt=V(it,et,307)-.5,_t=it===84||it===171?-7:0,zt=l+$*18+Rt*8+_t,Pt=a+$*18+Rt*8+_t,Ft=r+$*18+Rt*8+_t,Ut=Math.min(at,1-at);if(Ut<.028){let z=1-Ut/.028;zt+=z*10,Pt+=z*9,Ft+=z*7}if(at>=.028&&at<=.044||at>=.956&&at<=.972){let z=.92+.08*V(xt,Ct,313);zt=242*z,Pt=242*z,Ft=244*z}let At=(et*256+it)*4;f[At]=Tt(Math.round(zt),0,255),f[At+1]=Tt(Math.round(Pt),0,255),f[At+2]=Tt(Math.round(Ft),0,255),f[At+3]=255}o.putImageData(h,0,0);let c=new Yn(s);c.wrapS=sn,c.wrapT=Xn,c.magFilter=Bs,c.minFilter=Vi,c.anisotropy=8,c.colorSpace=me,this._roadDisposables.push(c);let d=new Float32Array(e),u=new Float32Array(e);for(let et=0;et<e;et++){let it=Math.abs(t.K[et])*i>.58,at=0,xt=0,Ct=it?4:1;for(let Rt=-Ct;Rt<=Ct;Rt++){let _t=(et+Rt+e)%e;at+=-t.TZ[_t],xt+=t.TX[_t]}let $=Math.hypot(at,xt)||1;d[et]=at/$,u[et]=xt/$}let p=[-1,-.74,-.32,.32,.74,1],m=p.length,g=e+1,_=new Float32Array(g*m*3),v=new Float32Array(g*m*3),y=new Float32Array(g*m*2),b=new Float32Array(g*m*3),w=new Uint32Array(e*(m-1)*6),C=.048;for(let et=0;et<g;et++){let it=et%e,at=(it-1+e)%e,xt=(it+1)%e,Ct=t.X[it],$=t.Z[it],Rt=t.H[it]+C,_t=t.TX[it],zt=t.TZ[it],Pt=d[it],Ft=u[it],Ut=(t.H[xt]-t.H[at])*.5,At=-_t*Ut,z=1,N=-zt*Ut,F=Math.hypot(At,z,N)||1;At/=F,z/=F,N/=F;let W=t.raceLat[it],U=Tt(Math.abs(t.K[(it+18)%e])*38,0,.14),Y=et/16;for(let T=0;T<m;T++){let I=p[T],P=I*i,A=et*m+T;_[A*3]=Ct+Pt*P,_[A*3+1]=Rt,_[A*3+2]=$+Ft*P,v[A*3]=At,v[A*3+1]=z,v[A*3+2]=N,y[A*2]=I*.5+.5,y[A*2+1]=Y;let L=Math.abs(I-W),S=Math.exp(-L*L*7.5)*(.2+U),H=Math.abs(I)>.95?.9:1,G=(1-S)*H;b[A*3]=G,b[A*3+1]=G,b[A*3+2]=G}}let M=0;for(let et=0;et<e;et++){let it=et*m,at=(et+1)*m;for(let xt=0;xt<m-1;xt++){let Ct=it+xt,$=it+xt+1,Rt=at+xt,_t=at+xt+1;w[M++]=Ct,w[M++]=$,w[M++]=_t,w[M++]=Ct,w[M++]=_t,w[M++]=Rt}}let O=new de;O.setAttribute("position",new Gt(_,3)),O.setAttribute("normal",new Gt(v,3)),O.setAttribute("uv",new Gt(y,2)),O.setAttribute("color",new Gt(b,3)),O.setIndex(new Gt(w,1)),O.computeBoundingSphere();let X=En(new cn({map:c,vertexColors:!0,roughness:.78,metalness:.04,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),R=new _e(O,X);R.receiveShadow=!0,R.castShadow=!1,R.matrixAutoUpdate=!1,R.updateMatrix(),this.group.add(R),this._roadMeshes.push(R),this._roadDisposables.push(O,X);let E={ocean:[[0,.72,.84],[.95,.96,.98]],badlands:[[.78,.25,.14],[.96,.92,.84]],nether:[[.98,.34,.09],[.88,.84,.82]],desert:[[.82,.14,.14],[.96,.92,.84]],deepdark:[[.06,.88,.95],[.18,.23,.3]],cherry:[[.94,.45,.64],[.97,.95,.96]]}[n]||[[.85,.14,.14],[.95,.95,.95]],D=[],B=[],Z=[],ot=[],ct=(et,it)=>{let at=[i-.14,i+.32,i+1.18,i+1.24],xt=[.048,.165,.075,-.22],Ct=[.76,1,.92,.58];for(let $=0;$<e;$++){if(!et[$])continue;let Rt=($+1)%e,_t=E[$>>1&1],zt=t.X[$],Pt=t.Z[$],Ft=t.H[$],Ut=d[$]*it,At=u[$]*it,z=t.X[Rt],N=t.Z[Rt],F=t.H[Rt],W=d[Rt]*it,U=u[Rt]*it;for(let Y=0;Y<3;Y++){let T=D.length/3,I=at[Y],P=at[Y+1],A=xt[Y],L=xt[Y+1],S=Ct[Y],H=Ct[Y+1],G=Y===2?.15:Y===0?.92:.98,q=Y===2?.98:Y===0?-.38:.18,st=Ut*q,ht=At*q,nt=W*q,J=U*q;D.push(zt+Ut*I,Ft+A,Pt+At*I,zt+Ut*P,Ft+L,Pt+At*P,z+W*P,F+L,N+U*P,z+W*I,F+A,N+U*I),B.push(st,G,ht,st,G,ht,nt,G,J,nt,G,J),Z.push(_t[0]*S,_t[1]*S,_t[2]*S,_t[0]*H,_t[1]*H,_t[2]*H,_t[0]*H,_t[1]*H,_t[2]*H,_t[0]*S,_t[1]*S,_t[2]*S),it>0?ot.push(T,T+1,T+2,T,T+2,T+3):ot.push(T,T+2,T+1,T,T+3,T+2)}}};if(ct(t.kerbP,1),ct(t.kerbM,-1),D.length){let et=new de;et.setAttribute("position",new Qt(D,3)),et.setAttribute("normal",new Qt(B,3)),et.setAttribute("color",new Qt(Z,3)),et.setIndex(ot),et.computeBoundingSphere();let it=En(new cn({vertexColors:!0,roughness:.62,metalness:.02})),at=new _e(et,it);at.receiveShadow=!0,at.castShadow=!1,at.matrixAutoUpdate=!1,at.updateMatrix(),this.group.add(at),this._roadMeshes.push(at),this._roadDisposables.push(et,it)}let K=[],dt=[],bt=[],Et=[],Lt=(et,it,at,xt,Ct,$,Rt,_t=.058)=>{let zt=(Math.round(et)%e+e)%e,Pt=(Math.round(it)%e+e)%e,Ft=t.X[zt],Ut=t.Z[zt],At=t.H[zt]+_t,z=d[zt],N=u[zt],F=t.X[Pt],W=t.Z[Pt],U=t.H[Pt]+_t,Y=d[Pt],T=u[Pt],I=K.length/3;K.push(Ft+z*at,At,Ut+N*at,Ft+z*xt,At,Ut+N*xt,F+Y*xt,U,W+T*xt,F+Y*at,U,W+T*at),dt.push(0,1,0,0,1,0,0,1,0,0,1,0),bt.push(Ct,$,Rt,Ct,$,Rt,Ct,$,Rt,Ct,$,Rt),Et.push(I,I+1,I+2,I,I+2,I+3)};Lt(-1.4,-.8,-(i-.55),i-.55,.94,.94,.94,.056);let ae=Math.min(2.6,i*.34),oe=.22;for(let et=0;et<10;et++){let it=e-8-et*8,xt=(et&1?1:-1)*Math.min(i*.42,3.6),Ct=xt-ae*.5,$=xt+ae*.5;Lt(it-.35,it,Ct,$,.93,.93,.94,.057),Lt(it-3.2,it,Ct,Ct+oe,.93,.93,.94,.057),Lt(it-3.2,it,$-oe,$,.93,.93,.94,.057),Lt(it-1.15,it-.92,Ct+.35,$-.35,.96,.8,.12,.057)}if(K.length){let et=new de;et.setAttribute("position",new Qt(K,3)),et.setAttribute("normal",new Qt(dt,3)),et.setAttribute("color",new Qt(bt,3)),et.setIndex(Et),et.computeBoundingSphere();let it=En(new Zn({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),at=new _e(et,it);at.receiveShadow=!0,at.castShadow=!1,at.matrixAutoUpdate=!1,at.updateMatrix(),this.group.add(at),this._roadMeshes.push(at),this._roadDisposables.push(et,it)}if(t.cross){let et=[],it=[],at=[],xt=[],$=i+1.45,Rt=(Ft,Ut,At,z,N,F,W,U,Y,T)=>{let I=et.length/3;et.push(...Ft,...Ut,...At,...z),it.push(N,F,W,N,F,W,N,F,W,N,F,W),at.push(U,Y,T,U,Y,T,U,Y,T,U,Y,T),xt.push(I,I+1,I+2,I,I+2,I+3)};for(let Ft=-36;Ft<36;Ft++){let Ut=(t.cross.iUp+Ft+e)%e,At=(t.cross.iUp+Ft+1+e)%e,z=Math.min(1,Math.abs(Ft)/36),N=Math.min(1,Math.abs(Ft+1)/36),F=1.9+z*z*4.5,W=1.9+N*N*4.5,U=t.X[Ut],Y=t.Z[Ut],T=t.H[Ut]-.04,I=d[Ut],P=u[Ut],A=t.X[At],L=t.Z[At],S=t.H[At]-.04,H=d[At],G=u[At],q=[U-I*$,T,Y-P*$],st=[U+I*$,T,Y+P*$],ht=[A-H*$,S,L-G*$],nt=[A+H*$,S,L+G*$],J=[U-I*$,T-F,Y-P*$],ut=[U+I*$,T-F,Y+P*$],lt=[A-H*$,S-W,L-G*$],rt=[A+H*$,S-W,L+G*$];Rt(J,ut,rt,lt,0,-1,0,.42,.44,.46),Rt(J,lt,ht,q,-I,0,-P,.56,.58,.55),Rt(st,nt,rt,ut,I,0,P,.52,.54,.51);let Q=[U-I*(i-.1),T+.02,Y-P*(i-.1)],ft=[A-H*(i-.1),S+.02,L-G*(i-.1)],mt=[U+I*(i-.1),T+.02,Y+P*(i-.1)],gt=[A+H*(i-.1),S+.02,L+G*(i-.1)];Rt(q,ht,ft,Q,0,1,0,.48,.52,.44),Rt(mt,gt,nt,st,0,1,0,.48,.52,.44)}let _t=new de;_t.setAttribute("position",new Qt(et,3)),_t.setAttribute("normal",new Qt(it,3)),_t.setAttribute("color",new Qt(at,3)),_t.setIndex(xt),_t.computeBoundingSphere();let zt=En(new cn({vertexColors:!0,roughness:.85,metalness:.02})),Pt=new _e(_t,zt);Pt.castShadow=!0,Pt.receiveShadow=!0,Pt.matrixAutoUpdate=!1,Pt.updateMatrix(),this.group.add(Pt),this._roadMeshes.push(Pt),this._roadDisposables.push(_t,zt)}}_buildBackdropMesh(){let t=this.B,e=this.st,i=(t.water>-500&&!this.under?Math.min(t.base,t.water):t.base)-52,n=t.fogColor??t.horizon??13163250,s=new vt(n),o=new vt(t.horizon??n),h=new vt(t.sunColor??16773336),f=(t.sunAz??180)*Math.PI/180,l={deepdark:{low:727590,mid:1388866,top:2131100,step:20,amp:340,mode:"cavern"},nether:{low:4329482,mid:7479314,top:13912856,step:18,amp:320,mode:"fortress"},peaks:{low:5137534,mid:7769254,top:16054527,step:16,amp:420,mode:"alpine"},badlands:{low:10767912,mid:13791288,top:15444068,step:22,amp:245,mode:"mesa"},desert:{low:13346930,mid:14859906,top:15915174,step:14,amp:180,mode:"dune"},cherry:{low:6322328,mid:10194864,top:16308454,step:16,amp:290,mode:"fuji"},shore:{low:5009546,mid:7508894,top:11979478,step:16,amp:230,mode:"coast"},ocean:{low:672346,mid:1204862,top:2527920,step:14,amp:205,mode:"reef"},jungle:{low:2776118,mid:4422217,top:7511150,step:16,amp:275,mode:"karst"},taiga:{low:3889230,mid:6059636,top:14477040,step:16,amp:325,mode:"alpine"},arctic:{low:6589110,mid:9617124,top:15792383,step:16,amp:280,mode:"alpine"},darkforest:{low:3166262,mid:5008206,top:7902840,step:14,amp:180,mode:"hills"},meadow:{low:5011530,mid:7377016,top:15003384,step:16,amp:300,mode:"alpine"},plains:{low:6324822,mid:8428668,top:11190452,step:12,amp:155,mode:"hills"}},a=l[e]||l.plains,r=new vt(a.low),c=new vt(a.mid),d=new vt(a.top),u=[],p=[],m=[],g=[{R:1260,segs:180,hScale:.56,fogMix:.3,seedOff:1.3},{R:1600,segs:210,hScale:.86,fogMix:.5,seedOff:5.7},{R:1950,segs:240,hScale:1.14,fogMix:.72,seedOff:11.4}],_=new vt;for(let w of g){let{R:C,segs:M,hScale:O,fogMix:X,seedOff:R}=w,E=u.length/3,D=new Float32Array(M);for(let B=0;B<M;B++){let Z=B/M*Math.PI*2,ot=Math.cos(Z)*2.9+R,ct=Math.sin(Z)*2.9-R,K=.5+.5*this.noise.fbm(ot,ct,4),dt=this.noise2.ridge(ot*2.2,ct*2.2,4),bt=.5+.5*this.noise3.n2(ot*5.2,ct*5.2),Et;if(a.mode==="mesa")Et=K>.54?.94:K>.4?.6:K>.27?.36:.14;else if(a.mode==="fortress"||a.mode==="cavern")Et=.44+.46*Math.pow(dt,1.2)+.16*bt+(B%9===0?.24:0);else if(a.mode==="fuji"){let oe=Math.exp(-Math.pow((Z-1.1+Math.PI*3)%(Math.PI*2)-Math.PI,2)*5.2);Et=.2+.36*K+.12*bt+.78*oe}else a.mode==="karst"?Et=.18+.72*Math.pow(dt,1.85)+.14*bt:a.mode==="reef"?Et=.18+.4*K+.48*Math.pow(dt,1.45)+.1*bt:a.mode==="dune"?Et=.16+.44*K+.08*bt+(B%23===0?.44:0):Et=.18+.4*K+.56*Math.pow(dt,1.65)+.12*bt;let Lt=Et*a.amp*O,ae=Math.max(8,a.step*.65);D[B]=Math.max(26,Math.round(Lt/ae)*ae)}for(let B=0;B<=M;B++){let Z=B%M,ot=D[(Z-1+M)%M],ct=D[(Z+1)%M],K=Tt(.92+(ct-ot)*.0038,.76,1.12),dt=B/M*Math.PI*2,bt=Math.cos(dt)*C,Et=Math.sin(dt)*C,Lt=D[Z],ae=i-35,oe=i+Lt*.36+44,et=i+Lt*.76+48,it=i+Lt+52;u.push(bt,ae,Et,bt,oe,Et,bt,et,Et,bt,it,Et);let at=.5+.5*Math.cos(dt-f),xt=(a.mode==="alpine"||a.mode==="fuji")&&Lt>a.amp*O*.54;_.copy(r).lerp(s,Math.min(.94,X*.82+.28)),p.push(_.r,_.g,_.b),_.copy(r).lerp(c,.35+at*.22).multiplyScalar(K).lerp(s,X*.8),p.push(_.r,_.g,_.b),_.copy(a.mode==="mesa"?d:c).multiplyScalar(K).lerp(h,at*.14).lerp(s,X*.62),p.push(_.r,_.g,_.b),_.copy(xt||a.mode==="cavern"||a.mode==="fortress"||a.mode==="reef"?d:c).multiplyScalar(.94+.08*K).lerp(h,at*.18).lerp(o,X*.56),p.push(_.r,_.g,_.b)}for(let B=0;B<M;B++){let Z=E+B*4,ot=E+(B+1)*4;m.push(Z,Z+1,ot+1,Z,ot+1,ot),m.push(Z+1,Z+2,ot+2,Z+1,ot+2,ot+1),m.push(Z+2,Z+3,ot+3,Z+2,ot+3,ot+2)}}let v=new de;v.setAttribute("position",new Qt(u,3)),v.setAttribute("color",new Qt(p,3)),v.setIndex(m),v.computeBoundingSphere();let y=new bn({vertexColors:!0,fog:!1,side:ks,depthWrite:!0}),b=new _e(v,y);b.position.set(this.start.x,0,this.start.z),b.castShadow=!1,b.receiveShadow=!1,b.frustumCulled=!1,b.matrixAutoUpdate=!1,b.updateMatrix(),this.group.add(b),this.backdropMesh=b,this._roadDisposables.push(v,y)}setBackdropVisible(t){this.backdropMesh&&(this.backdropMesh.visible=!!t)}_coastSetup(t){let e=t.sea,i=8,n=-1700,s=-1900,o=450,h=560,f=(a,r)=>{let c=!1;for(let d=0,u=e.length-1;d<e.length;u=d++){let[p,m]=e[d],[g,_]=e[u];m>r!=_>r&&a<(g-p)*(r-m)/(_-m)+p&&(c=!c)}return c},l=new Float32Array(o*h);for(let a=0;a<h;a++)for(let r=0;r<o;r++){let c=n+r*i,d=s+a*i,u=1e9;for(let p=0,m=e.length-1;p<e.length;m=p++){let[g,_]=e[m],[v,y]=e[p],b=v-g,w=y-_,C=b*b+w*w,M=Tt(((c-g)*b+(d-_)*w)/C,0,1);u=Math.min(u,Math.hypot(g+b*M-c,_+w*M-d))}l[a*o+r]=f(c,d)?-u:u}this.coastF={f:l,G:i,x0:n,z0:s,W:o,H:h}}inland(t,e){let i=this.coastF,n=Tt((t-i.x0)/i.G,0,i.W-1.001),s=Tt((e-i.z0)/i.G,0,i.H-1.001),o=Math.floor(n),h=Math.floor(s),f=n-o,l=s-h,a=i.f,r=i.W;return It(It(a[h*r+o],a[h*r+o+1],f),It(a[(h+1)*r+o],a[(h+1)*r+o+1],f),l)}inTunnel(t){let e=this.B.tunnel;return!!e&&t>=e[0]&&t<=e[1]}_bridgeSetup(t){let e=this.track,i=e.N,n=1e18,s=0,o=0;for(let f=0;f<i;f+=4)for(let l=f+300;l<i;l+=4){if(i-(l-f)<300)continue;let a=(e.X[f]-e.X[l])**2+(e.Z[f]-e.Z[l])**2;a<n&&(n=a,s=f,o=l)}for(let f=-4;f<=4;f++)for(let l=-4;l<=4;l++){let a=(s+f+i)%i,r=(o+l+i)%i,c=(e.X[a]-e.X[r])**2+(e.Z[a]-e.Z[r])**2;c<n&&(n=c,s=a,o=r)}e.setCrossing(s,o,this.hw+7);let h=e.H[s]+10.5-e.H[o];if(h>0){let f=Math.min(h*.4,Math.max(0,e.H[s]-t-.5)),l=h-f,a=(r,c)=>{let d=Math.max(200,34*c);for(let u=-Math.ceil(d);u<=Math.ceil(d);u++){let p=(r+u+i)%i;e.H[p]+=c*.5*(1+Math.cos(Math.PI*u/d))}};a(o,l),f>0&&a(s,-f)}}buildBridge(t,e,i,n){let s=this.track,o=s.cross,h=this.A;if(!(t>o.x+65||t+i<o.x-65||e>o.z+65||e+i<o.z-65))for(let f=e-1;f<=e+i;f++)for(let l=t-1;l<=t+i;l++){if(Math.abs(l-o.x)>62||Math.abs(f-o.z)>62)continue;let a=s._nearWin(l+.5,f+.5,o.iLow,s.qa),r=a.d;if(r>o.R+4.5)continue;let c=s._nearWin(l+.5,f+.5,o.iUp,s.qb);if(c.d>this.hw+1.6)continue;let d=Math.floor(c.h-1.15),u=tt(o.R-6,o.R+4,r),p=V(l,f,74),m=r<this.hw+3.2?Math.ceil(a.h)+7:Math.floor(a.h)-2;n(l,d,f,c.d>this.hw+.6?h.grass:h.stone_brick);let g=2+Math.round(u*6+p);for(let _=1;_<=g&&!(d-_<m);_++)n(l,d-_,f,V(l,f+_,75)<.25?h.mossycobble:h.stone_brick)}}structAt(t,e,i=!0){let n=t+","+e,s=this.structCache.get(n);if(s===void 0&&(s=Js(this,t,e),s&&(s.vox=null,s.ground=null),this.structCache.set(n,s)),s&&i&&!s.vox&&(s.vox=Ks(this,s),s.ground=new Map,this._structVoxKeys.push(n),this._structVoxKeys.length>96)){let o=this._structVoxKeys.shift();if(o!==n){let h=this.structCache.get(o);h&&(h.vox=null,h.ground=null)}}return s}structsNear(t,e,i,n,s=!0){let o=this.structGrid,h=[];for(let f=Math.floor((t-130)/o);f<=Math.floor((i+130)/o);f++)for(let l=Math.floor((e-130)/o);l<=Math.floor((n+130)/o);l++){let a=this.structAt(f,l,s);a&&h.push(a)}return h}netherRegion(t,e){let i=this.noise3.fbm(t/420+9,e/420-4,3);if(i>.22)return"crimson";if(i<-.25)return"warped";let n=this.noise2.n2(t/34,e/34);return n>.45?"soul":n<-.5?"basalt":"rack"}caveSubZone(t){if(this.st!=="deepdark")return"ancient_city";let e=this.track?this.track.N:6069,i=(t%e+e)%e/e;return i>=.9||i<.08?"ancient_city":i<.28?"dripstone_cathedral":i<.42?"lush_river":i<.56?"amethyst_geode":i<.72?"lava_dripstone":i<.81?"lush_waterfall":"ancient_viaducts"}caveZone(t){if(this.st!=="deepdark")return"deepdark";let e=this.caveSubZone(t);return e==="dripstone_cathedral"||e==="lava_dripstone"?"dripstone":e==="lush_river"||e==="lush_waterfall"?"lush":e==="amethyst_geode"?"amethyst":"deepdark"}caveProfile(t){let e=this.track?this.track.N:6069,i=(t%e+e)%e,n=this.caveSubZone(i),s=Math.sin(i*.017)*5+Math.cos(i*.0073+1.2)*4,o,h;switch(n){case"dripstone_cathedral":o=43+s*.9,h=44+s*.55;break;case"lava_dripstone":o=41+s*.9,h=42+s*.55;break;case"ancient_city":o=40+s*.7,h=38+s*.45;break;case"ancient_viaducts":o=42+s*.8,h=40+s*.45;break;case"lush_river":o=38+s*.8,h=36+s*.45;break;case"lush_waterfall":o=33+s*.7,h=37+s*.45;break;case"amethyst_geode":o=34+s*.7,h=36+s*.45;break;default:o=38+s*.7,h=38+s*.45}return{sub:n,halfW:Tt(o,25,48),ceilH:Tt(h,32,48)}}isAncientSector(t){return this.st==="deepdark"&&this.caveZone(t)==="deepdark"}_nearestTrackCoarse(t,e){let i=this.track,n=i.N,s=i.X,o=i.Z,h=1e18,f=0;for(let l=0;l<n;l+=24){let a=t-s[l],r=e-o[l],c=a*a+r*r;c<h&&(h=c,f=l)}return{d:Math.sqrt(h),s:f}}minimapSample(t,e){if(!this.isCave)return null;let i=this.track.near(t+.5,e+.5,!1),n=i.d,s=i.s;if(n>1e8){let b=this._nearestTrackCoarse(t,e);n=b.d,s=b.s}let o=this.noise.fbm(t/220,e/220,2),h=this.noise2.fbm(t/125+7.3,e/125-4.1,2),f=this.noise3.n2(t/52,e/52),l=s+tt(28,190,n)*185*o,a=this.caveSubZone(l),r=1-tt(20,130,n),c=tt(85,520,n),d=tt(22,110,n)*(24+12*o),u=this.B.base+4*o+Math.floor(d/6)*6,p,m,g,_=0,v=n<this.hw?1:n<this.hw+3.5?2:0;if(a==="ancient_city"||a==="ancient_viaducts"){let b=tt(.06,.38,h+r*.16);p=It(26,12,b),m=It(35,118,b),g=It(48,136,b),f>.54&&b>.48&&(p=34,m=186,g=198)}else if(a==="dripstone_cathedral")if(n>this.hw+8&&n<96&&h<-.24)p=26,m=144,g=166,_=1;else{let b=tt(-.26,.24,h+.12*f);p=It(74,158,b),m=It(72,116,b),g=It(68,82,b)}else if(a==="lava_dripstone")if(n>this.hw+9&&n<115&&h<-.16)p=236,m=104,g=22,_=2;else{let b=tt(-.22,.28,h+.12*f);p=It(52,138,b),m=It(44,86,b),g=It(46,62,b)}else if(a==="lush_river"||a==="lush_waterfall")if(n>this.hw+7&&n<105&&h<-.14)p=22,m=172,g=182,_=1;else{let b=tt(-.32,.2,h+r*.18);p=It(58,72,b),m=It(66,146,b),g=It(60,48,b),f>.56&&b>.45&&(p=166,m=172,g=64)}else n>this.hw+9&&n<90&&h<-.32?(p=30,m=136,g=160,_=1):h>.24?(p=152,m=74,g=218):h>.12?(p=178,m=182,g=192):(p=44,m=44,g=62);let y=It(1.1,.48,c)*(.94+.08*o);return _===0?(p*=y,m*=y,g*=y):(p*=It(1,.65,c),m*=It(1,.65,c),g*=It(1,.65,c)),{r:Tt(Math.round(p),8,255),g:Tt(Math.round(m),8,255),b:Tt(Math.round(g),8,255),h:u,fluid:_,kind:v,zone:a}}terrainRaw(t,e,i){let n=this.noise,s=this.noise2,o=this.noise3,h=this.B,f=h.base,l=tt(28,210,i),a=t+55*o.n2(t/340+7.1,e/340-3.3),r=e+55*o.n2(t/340-11.7,e/340+5.9),c;switch(this.st){case"taiga":{let d=42*n.fbm(a/520,r/520,4)+16*n.fbm(a/170,r/170,3)+4*n.fbm(a/40,r/40,2),u=tt(-.55,.15,s.fbm(t/1500+3,e/1500,3)),p=190*Math.pow(n.ridge(a/600,r/600,5),2.1)*u*(.15+.85*l);c=f+d+p;let m=Math.abs(s.n2(a/900,r/900)),g=(1-tt(.02,.07,m))*(.3+.7*l);c=It(c,this.water-4,g*tt(this.water-6,this.water+30,c));break}case"jungle":{let d=34*n.fbm(a/380,r/380,4)+14*n.fbm(a/120,r/120,3)+4*n.fbm(a/40,r/40,2),u=tt(0,.45,s.fbm(t/800,e/800,2)),p=85*Math.pow(n.ridge(a/170,r/170,3),4)*u*(.2+.8*l);c=f+d+p;let m=Math.abs(s.n2(a/700,r/700)),g=1-tt(.03,.09,m);c=It(c,this.water-5,g*.95);break}case"desert":{let d=18*Math.pow(n.ridge(a/80,r/200,3),1.5)+22*n.fbm(a/600,r/600,3)+6*n.fbm(a/160,r/160,2),u=s.fbm(t/650,e/650,4),p=tt(.12,.2,u)*(34+22*n.fbm(t/170,e/170,2));p=Math.floor(p/6)*6+tt(0,1,p%6/6)*0,c=f+d+p*(.1+.9*l);break}case"arctic":{let d=f+4+14*n.fbm(a/300,r/300,4)+4*n.fbm(a/60,r/60,2),u=f-9+3*n.fbm(a/90,r/90,3),p=1-tt(70,210,i+60*s.n2(t/300,e/300)),m=tt(-.1,.4,s.fbm(t/1300,e/1300,3)),g=170*Math.pow(n.ridge(a/520,r/520,5),2.5)*m*tt(260,620,i);c=It(u,d,p)+g;break}case"shore":{let d=this.inland(t,e)+14*o.n2(t/90,e/90);if(d<0){c=this.water-3-Math.min(9,-d*.06)-2.5*n.fbm(t/30,e/30,2);break}let u=2.5+64*tt(0,360,d)+10*n.fbm(a/160,r/160,3),p=120*Math.pow(tt(500,1900,d),1.3)*(.4+.6*n.ridge(a/380,r/380,4));c=this.water+u+p;let m=h.rock,g=Math.min(t-m[0],m[2]-t,e-m[1],m[3]-e)+18*s.n2(t/60,e/60);g>0&&(c=Math.max(c,this.water+4+52*tt(0,22,g)+3*n.fbm(t/40,e/40,2)));break}case"darkforest":{c=f+4*n.fbm(a/520,r/520,3)+2*n.fbm(a/120,r/120,2)+30*Math.pow(n.ridge(a/900,r/900,3),2.5)*tt(300,800,i);let d=tt(.42,.55,s.fbm(t/160,e/160,2))*tt(40,90,i);c=It(c,this.water-3,d);break}case"cherry":{let d=24*n.fbm(a/420,r/420,4)+9*n.fbm(a/130,r/130,3),u=tt(-.4,.2,s.fbm(t/1300,e/1300,3)),p=150*Math.pow(n.ridge(a/560,r/560,5),2.2)*u*(.1+.9*l);c=f+d+p;let m=Math.abs(s.n2(a/800,r/800));c=It(c,this.water-3,(1-tt(.02,.06,m))*tt(50,120,i));break}case"peaks":{let d=f+5*n.fbm(a/400,r/400,3)+3*n.fbm(a/110,r/110,2),u=300*Math.pow(n.ridge(a/420,r/420,5),1.9)*tt(70,420,i),p=90*Math.pow(n.ridge(a/150,r/150,3),3)*tt(60,240,i);c=d+u+p;break}case"ocean":{let d=1.2*Math.pow(n.ridge(t/14,e/34,2),2),u=14*Math.pow(Math.max(0,s.fbm(a/110,r/110,3)),1.5)*(.3+.7*l),p=Math.abs(o.n2(a/520,r/520)),m=(1-tt(.02,.07,p))*26*tt(40,120,i);c=f+6*n.fbm(a/300,r/300,3)+3*n.fbm(a/70,r/70,2)+d+u-m+60*Math.pow(n.ridge(a/700,r/700,4),3)*tt(250,700,i);break}case"badlands":{let d=f+3*n.fbm(a/300,r/300,3),u=s.fbm(t/520,e/520,4),p=tt(.05,.13,u)*(34+26*n.fbm(t/190,e/190,2));p=Math.floor(p/5)*5;let m=tt(-.05,-.25,u)*tt(30,90,i),g=Math.max(0,o.n2(t/11,e/11)-.5)/.5,_=m*Math.floor(Math.pow(g,.55)*42/3)*3;c=d+p*(.15+.85*l)+_;break}case"meadow":{let d=30*n.fbm(a/460,r/460,4)+12*n.fbm(a/150,r/150,3),u=tt(-.55,.15,s.fbm(t/1500+3,e/1500,3)),p=200*Math.pow(n.ridge(a/600,r/600,5),2.1)*u*(.12+.88*l);c=f+d+p;break}case"plains":{let d=7*n.fbm(a/650,r/650,3)+3*n.fbm(a/180,r/180,2),u=60*Math.pow(n.ridge(a/900,r/900,4),2.4)*tt(380,900,i);c=f+d+u;let p=Math.abs(s.n2(a/1100,r/1100));c=It(c,this.water-3,(1-tt(.015,.05,p))*tt(60,140,i));break}case"nether":{let d=40*n.fbm(a/420,r/420,4)+16*n.fbm(a/130,r/130,3)+6*n.fbm(a/45,r/45,2),u=95*Math.pow(n.ridge(a/260,r/260,4),3)*(.2+.8*l),p=tt(-.1,.3,s.fbm(t/520,e/520,3))*l;c=f+d+u-p*48;break}case"deepdark":{let d=5.5*n.fbm(a/380,r/380,3)+2.2*n.fbm(a/110,r/110,2),u=this.track.near(t+.5,e+.5,!1),p=this.caveProfile(u.s),m=p.sub,g=Math.max(22,p.halfW-14),_=tt(g,p.halfW+18,i),v=(32+24*n.ridge(a/145,r/145,4))*_,y=Math.floor(v/3)*3+v%3*.35,b=s.fbm(t/115,e/115,3),w=tt(this.hw+7,this.hw+16,i)*(1-tt(p.halfW-4,p.halfW+10,i)),C=0;m==="lush_river"||m==="lush_waterfall"?C=tt(-.08,.24,b)*w*14:m==="lava_dripstone"?C=tt(-.06,.26,b)*w*25:m==="dripstone_cathedral"?C=tt(.06,.34,b)*w*13:m==="ancient_viaducts"||m==="ancient_city"?C=tt(.04,.36,b)*w*20:C=tt(.14,.42,b)*w*12,c=f+d+y-C;break}}return c+this.detail(t,e,i)}detail(t,e,i){if(i<12)return 0;let n=this.noise,s=this.noise3,o=tt(12,24,i),h=Math.max(0,this.noise2.fbm(t/47+5,e/47-2,2)-.18);switch(this.st){case"taiga":return o*(3.2*s.fbm(t/24,e/24,3)+1.2*n.n2(t/7.5,e/7.5)+16*h);case"jungle":return o*(3.8*s.fbm(t/20,e/20,3)+1.4*n.n2(t/6.5,e/6.5)+20*h);case"desert":return o*(3.5*Math.pow(n.ridge(t/16,e/34,2),2)+1.2*s.fbm(t/22,e/22,2)+9*h);case"arctic":return o*(2.6*s.fbm(t/18,e/30,3)+.8*n.n2(t/6,e/6)+12*h);case"nether":return o*(4.2*s.fbm(t/16,e/16,3)+1.8*n.n2(t/5.5,e/5.5)+18*h);case"shore":return this.inland(t,e)<6?0:o*(1.6*s.fbm(t/20,e/20,2)+9*h);case"darkforest":return o*(1.4*s.fbm(t/22,e/22,2)+.6*n.n2(t/7,e/7)+6*h);case"cherry":return o*(2.2*s.fbm(t/22,e/22,3)+.8*n.n2(t/7,e/7)+11*h);case"peaks":return o*(3*s.fbm(t/18,e/18,3)+1.2*n.n2(t/6,e/6)+14*h);case"ocean":return o*(1*s.fbm(t/16,e/16,2)+5*h);case"badlands":return o*(.8*s.fbm(t/24,e/24,2)+3*h);case"meadow":return o*(2.6*s.fbm(t/24,e/24,3)+.9*n.n2(t/7.5,e/7.5)+13*h);case"plains":return o*(1*s.fbm(t/26,e/26,2)+.4*n.n2(t/8,e/8)+3*h);case"deepdark":return o*(3.4*s.fbm(t/16,e/16,3)+1.6*n.n2(t/5.5,e/5.5)+14*h)}return 0}runoff(t,e){return this.st==="shore"?this.hw+1.85:this.st==="deepdark"?this.hw+2.4:this.hw+2+3*(.5+.5*this.noise3.n2(t/41+3.7,e/41-8.1))}column(t,e){let i=this.col,n=this.A,s=this.B,o=this.track.near(t+.5,e+.5,!1);i.d=o.d,i.s=o.s,i.fluid=0,i.band=0;let h=o.d<60?this.runoff(t+.5,e+.5):this.hw+4;if(o.d<h){if(i.smooth=1,i.h=o.h,i.raw=o.h,o.d<this.hw)i.kind=1,i.top=this.pathTile(t,e,o),i.sideTop=i.top,i.sub=this.st==="nether"?n.nether_brick:n.stone_brick,i.deep=i.sub;else{i.kind=2;let c=this.track.K[o.i];(c>.0048&&o.lat<0||c<-.0048&&o.lat>0)&&o.d<this.hw+3.6?(i.top=this.st==="desert"?n.sand:this.st==="badlands"?n.red_sand:this.st==="nether"?n.nether_sand:n.gravel,i.sideTop=i.top,i.sub=i.top,i.deep=n.stone):this.surfaceTiles(i,Math.floor(i.h),t,e,!1)}return i}i.smooth=0,i.kind=0;let f=o.h,l=o.d,a=this.terrainRaw(t,e,l),r;if(l>1e8)r=Math.round(a);else{let c=a-f,d=tt(h-.25,h+3.8+.55*Math.abs(c),l),u=It(f,a,d);r=l<h+1.5&&c<.8?Math.floor(u+.05):Math.round(u)}return i.raw=r,s.ice&&r<this.water?(i.h=this.water,i.top=n.ice,i.sideTop=n.packed_ice,i.sub=n.packed_ice,i.deep=n.stone,i):(i.h=r,this.surfaceTiles(i,r,t,e,!1),r<this.water&&!this.under?i.fluid=1:r<this.lava&&(i.fluid=2),i)}pathTile(t,e,i){let n=this.A,s=this.track,o=t+.5-this.start.x,h=e+.5-this.start.z,f=o*this.start.tx+h*this.start.tz,l=this.pathTiles,a=V(t,e,5),r=this.noise2.n2(t/9,e/9);return r>.4?l[1%l.length]:r<-.5?l[2%l.length]:l[Math.floor(a*a*l.length)]}surfaceTiles(t,e,i,n){let s=this.A,o=this.B,h=o.base;if(t.kind===0&&e>=this.water+1){let f=this.noise2.fbm(i/47+5,n/47-2,2),l=this.noise3.n2(i/13+40,n/13-7),a=V(i,n,61);if(f>.36+.05*l){let r=this.st;if(r==="taiga"||r==="jungle"){t.top=a<.45?s.mossycobble:a<.8?s.stone:s.cobble,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;return}if(r==="desert"&&e<=h+20){t.top=a<.7?s.desert_stone:s.desert_sandstone,t.sideTop=s.desert_stone,t.sub=s.desert_stone,t.deep=s.desert_stone;return}if(r==="arctic"&&a<.55){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;return}}if(this.st==="taiga"&&e<h+48){if(l>.42){t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side,t.sub=s.dirt,t.deep=s.stone;return}if(l<-.62){t.top=a<.6?s.gravel:s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}if(Math.abs(l)<.025){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}}if(this.st==="jungle"&&e<h+48){if(l<-.6){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}if(l>.6){t.top=s.mossycobble,t.sideTop=s.mossycobble,t.sub=s.dirt,t.deep=s.stone;return}}if(this.st==="desert"&&e<=h+20){if(l>.55){t.top=s.desert_sandstone,t.sideTop=s.desert_sandstone,t.sub=s.desert_sandstone,t.deep=s.desert_stone;return}if(l<-.6){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.sandstone;return}}if(this.st==="arctic"&&l<-.62&&a<.6){t.top=s.gravel,t.sideTop=s.gravel,t.sub=s.permafrost,t.deep=s.stone;return}}switch(this.st){case"desert":e>h+20?(t.top=s.red_sand,t.sideTop=s.tc_orange,t.sub=s.tc_orange,t.deep=s.tc_red,t.band=1):e<this.water+2&&t.kind!==2?(t.top=e<this.water+1?s.sand:s.grass,t.sideTop=e<this.water+1?s.sand:s.grass_side,t.sub=s.sand,t.deep=s.sandstone):(t.top=t.kind===2?s.sand:s.desert_sand,t.sideTop=t.top,t.sub=t.top,t.deep=s.desert_sandstone);break;case"jungle":if(e<this.water+1){t.top=s.clay,t.sideTop=s.clay,t.sub=s.dirt,t.deep=s.stone;break}if(e>h+48){t.top=s.stone,t.sideTop=s.mossycobble,t.sub=s.stone,t.deep=s.stone;break}t.kind===2||this.noise2.n2(i/14,n/14)>.2?(t.top=s.grass,t.sideTop=s.grass_side):(t.top=s.litter,t.sideTop=s.litter_side),t.sub=s.dirt,t.deep=s.stone;break;case"taiga":{let f=5*this.noise2.n2(i/22,n/22);if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.stone;break}if(e>h+95+f){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>h+70+f){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}if(e>h+48+f){t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side,t.sub=s.dirt,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"nether":{let f=this.netherRegion(i,n);t.sub=s.netherrack,t.deep=s.netherrack,t.sideTop=s.netherrack,f==="crimson"?t.top=s.crimson_nylium:f==="warped"?t.top=s.warped_nylium:f==="soul"?(t.top=s.nether_sand,t.sideTop=s.soul_soil,t.sub=s.soul_soil):f==="basalt"?(t.top=s.basalt_top,t.sideTop=s.basalt,t.sub=s.basalt):t.top=s.netherrack;break}case"shore":{let f=this.inland(i,n),l=V(i,n,63);if(e<this.water){if(this.noise2.n2(i/34,n/34)+.3*this.noise3.n2(i/9,n/9)>.25&&e>this.water-9){let r=[s.coral_pink,s.coral_yellow,s.coral_blue,s.coral_purple];t.top=r[Math.floor(V(Math.floor(i/3),Math.floor(n/3),64)*4)],t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}t.top=e<this.water-8?s.gravel:s.sand,t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}if(f<22&&e<this.water+5){t.top=l<.45?s.stone:l<.7?s.gravel:s.sand,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}if(e>this.water+150){t.top=e>this.water+260?s.snow:s.stone,t.sideTop=t.top===s.snow?s.snow_side:s.stone,t.sub=s.stone,t.deep=s.stone;break}if(this.noise2.n2(i/21,n/21)>.42){t.top=l<.7?s.stone:s.gravel,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"darkforest":{if(e<this.water+1){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;break}let f=this.noise3.n2(i/17+3,n/17-9);f>.35?(t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side):f<-.55?(t.top=s.moss,t.sideTop=s.moss):(t.top=s.grass,t.sideTop=s.grass_side),t.sub=s.dirt,t.deep=s.stone;break}case"cherry":case"meadow":{let f=5*this.noise2.n2(i/22,n/22);if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.stone;break}if(e>h+110+f){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>h+80+f){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"peaks":{let f=6*this.noise2.n2(i/18,n/18),l=V(i,n,65);if(e<this.water+1){t.top=s.gravel,t.sideTop=s.gravel,t.sub=s.stone,t.deep=s.stone;break}if(e>h+170+f){t.top=l<.6?s.packed_ice:s.snow,t.sideTop=s.packed_ice,t.sub=s.packed_ice,t.deep=s.stone;break}if(e>h+55+f){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>h+22+f){t.top=l<.2?s.gravel:s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"ocean":{let f=this.noise2.fbm(i/110,n/110,3),l=V(i,n,66);if(f>.12&&this.noise3.n2(i/7,n/7)>-.3){let r=[s.coral_pink,s.coral_yellow,s.coral_blue,s.coral_purple];t.top=r[Math.floor(V(Math.floor(i/4),Math.floor(n/4),67)*4)],t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}let a=this.noise3.n2(i/23+5,n/23);t.top=a>.45?s.gravel:a<-.6?s.clay:l<.04?s.silver_sand:s.sand,t.sideTop=t.top===s.clay?s.clay:s.sand,t.sub=s.sand,t.deep=s.stone;break}case"badlands":{if(e<this.water+1){t.top=s.red_sand,t.sideTop=s.red_sand,t.sub=s.red_sand,t.deep=s.tc_orange;break}if(e>h+6){let f=e>h+26&&this.noise3.n2(i/60,n/60)>.1;t.top=f?V(i,n,68)<.6?s.dry_dirt:s.grass:s.red_sand,t.sideTop=s.tc_orange,t.sub=s.tc_orange,t.deep=s.tc_red,t.band=1;break}t.top=s.red_sand,t.sideTop=s.red_sand,t.sub=s.red_sand,t.deep=s.tc_orange;break}case"plains":{if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.dirt,t.deep=s.stone;break}let f=this.noise3.n2(i/30+11,n/30-4);if(t.kind===0&&f>.62){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"arctic":if(e>h+45+4*this.noise2.n2(i/14,n/14)&&this.noise2.n2(i/7,n/7)>.1){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.permafrost,t.deep=s.stone;break;case"deepdark":{let f=this.caveSubZone(t.s),l=this.noise2.fbm(i/22,n/22,2),a=this.noise3.n2(i/10+7,n/10-5),r=V(i,n,69),c=s.sculk??s.dark_prismarine,d=s.sculk_catalyst??s.prismarine,u=s.deepslate??s.basalt,p=s.deepslate_bricks??s.stone_brick,m=s.tuff??s.stone,g=s.dripstone??s.tc_brown,_=s.amethyst??s.coral_purple,v=s.calcite??s.tc_white;f==="ancient_city"||f==="ancient_viaducts"?t.d<this.hw+7&&l>.04||l>.1?(t.top=a>.56||r<.09&&l>.28?d:c,t.sideTop=c,t.sub=u,t.deep=s.obsidian):(t.top=r<.48?p:r<.8?u:m,t.sideTop=u,t.sub=u,t.deep=s.obsidian):f==="dripstone_cathedral"?e<=this.water+1?(t.top=r<.55?g:m,t.sideTop=u,t.sub=u,t.deep=u):l>-.14?(t.top=r<.78?g:r<.92?s.tc_brown:m,t.sideTop=g,t.sub=m,t.deep=u):(t.top=r<.52?m:r<.84?u:s.stone,t.sideTop=m,t.sub=u,t.deep=s.obsidian):f==="lava_dripstone"?e<=this.lava+2?(t.top=r<.55?s.basalt_top:s.obsidian,t.sideTop=s.basalt,t.sub=s.obsidian,t.deep=s.obsidian):l>-.08?(t.top=r<.74?g:r<.9?s.tc_brown:s.basalt_top,t.sideTop=g,t.sub=u,t.deep=s.basalt):(t.top=r<.45?s.basalt_top:r<.8?u:m,t.sideTop=s.basalt,t.sub=u,t.deep=s.obsidian):f==="amethyst_geode"?e<=this.water+1?(t.top=r<.55?m:u,t.sideTop=u,t.sub=u,t.deep=s.obsidian):l>.34&&a>.18?(t.top=a>.44?_:v,t.sideTop=v,t.sub=u,t.deep=s.obsidian):l>.2?(t.top=v,t.sideTop=m,t.sub=u,t.deep=s.obsidian):(t.top=r<.48?u:r<.82?m:s.basalt_top,t.sideTop=u,t.sub=u,t.deep=s.obsidian):e<=this.water+1?(t.top=r<.62?s.clay:s.moss,t.sideTop=s.clay,t.sub=s.clay,t.deep=m):l>-.18?(t.top=r<.78?s.moss:r<.92?s.mossycobble:s.clay,t.sideTop=s.moss,t.sub=s.dirt,t.deep=m):(t.top=r<.45?m:r<.78?s.stone:s.mossycobble,t.sideTop=m,t.sub=u,t.deep=u);break}}}treeAtCell(t,e){let i=t*100003+e,n=this.treeCache.get(i);if(n!==void 0)return n;let s=this._treeAtCell(t,e);return this.treeCache.size>32e3&&this.treeCache.clear(),this.treeCache.set(i,s),s}_treeAtCell(t,e){let i=this.treeGrid,n=this.B.seed,s=this.st,o=this.A,h=t*i+Math.floor(V(t,e,n+1)*i),f=e*i+Math.floor(V(t,e,n+2)*i),l=this.noise3.fbm(h/260,f/260,2),a;switch(s){case"taiga":a=.52+.44*tt(-.35,.2,l);break;case"jungle":a=.74+.24*tt(-.35,.25,l);break;case"desert":a=.28;break;case"arctic":a=.3+.5*tt(-.25,.3,l);break;case"nether":{let g=this.netherRegion(h,f);a=g==="crimson"||g==="warped"?.88:.56;break}case"shore":a=this.inland(h,f)<10?0:.28+.38*tt(-.25,.3,l);break;case"plains":a=.16+.48*tt(.05,.45,l);break;case"darkforest":a=.8+.18*tt(-.45,.15,l);break;case"cherry":a=.58+.38*tt(-.35,.25,l);break;case"peaks":a=.3+.46*tt(-.25,.25,l);break;case"ocean":a=.46+.42*tt(-.1,.35,this.noise2.fbm(h/110,f/110,3));break;case"badlands":a=.3;break;case"meadow":a=.16+.36*tt(.1,.48,l);break;case"deepdark":a=.62;break}if(V(t,e,n)>a)return null;let r=this.column(h,f),c=s==="darkforest"||s==="cherry"||s==="jungle"?4.2:s==="deepdark"||s==="ocean"||s==="arctic"||s==="nether"?4.6:s==="plains"?7:5.5;if(r.d<this.hw+c+3.2*V(t,e,n+6)||r.fluid||r.smooth)return null;let d=this.track.cross;if(d&&Math.abs(h-d.x)<60&&Math.abs(f-d.z)<60&&this.track._nearWin(h+.5,f+.5,d.iUp,this.track.qb).d<this.hw+c+2.5)return null;let u=V(t,e,n+3),p=this.B.base,m=null;if(s==="taiga")r.top===o.snow||r.top===o.stone||r.top===o.sand?m=null:r.h>p+36||r.top===o.coniferous_litter?m=u<.48?"tallspruce":u<.88?"spruce":"bush":m=u<.18?"oak":u<.32?"birch":u<.66?"tallspruce":u<.88?"spruce":u<.94?"bigoak":"bush";else if(s==="jungle")r.top===o.stone||r.top===o.clay?m=null:m=u<.34?"giant":u<.72?"jungle":u<.92?"bush":"oak";else if(s==="desert")m=r.band?null:r.h<this.water+5?u<.85?"palm":null:u<.8?"cactus":u<.92?"acacia":"deadbush";else if(s==="arctic")m=r.top===o.ice?u<.16?"spike":null:r.top===o.stone?null:u<.38?"tallspruce":u<.72?"spruce":"spike";else if(s==="nether"){let g=this.netherRegion(h,f);g==="crimson"?m=u<.8?"crimson":"glow":g==="warped"?m=u<.8?"warped":"glow":g==="basalt"?m=u<.76?"pillar":"glow":g==="soul"?m=u<.42?"spire":"glow":m=u<.42?"pillar":u<.78?"spire":"glow"}else if(s==="shore")m=r.top!==o.grass?null:u<.48?"palm":u<.76?"oak":u<.9?"birch":"bush";else if(s==="plains")m=r.top!==o.grass?null:u<.34?"oak":u<.64?"bigoak":u<.82?"birch":"bush";else if(s==="darkforest")m=r.top===o.dirt?null:u<.74?"darkoak":u<.83?"redmush":u<.9?"brownmush":u<.96?"oak":"bush";else if(s==="cherry")m=r.top!==o.grass?null:u<.5?"bigcherry":u<.88?"cherry":u<.96?"cbush":"oak";else if(s==="peaks")m=r.top===o.snow||r.top===o.packed_ice?u<.24?"spike":null:r.top===o.grass?u<.48?"tallspruce":u<.92?"spruce":"bush":u<.35?"spruce":null;else if(s==="ocean")m=u<.74?"coral":"pillar_p";else if(s==="badlands")m=r.top===o.grass||r.top===o.dry_dirt?u<.72?"oak":"deadbush":r.band?null:u<.68?"cactus":"deadbush";else if(s==="meadow")m=r.top!==o.grass?null:u<.3?"oak":u<.6?"bigoak":u<.84?"birch":"bush";else if(s==="deepdark"){let g=this.caveSubZone(r.s);g==="ancient_city"||g==="ancient_viaducts"?m=u<.44?"sculk_pillar":u<.72?"ruined_arch_pier":u<.9?"glow_cluster":"stalagmite":g==="dripstone_cathedral"?m=u<.36?"dripstone_col":u<.92?"stalagmite":"glow_cluster":g==="lava_dripstone"?m=u<.34?"dripstone_col":u<.88?"stalagmite":"pillar":g==="amethyst_geode"?m=u<.62?"amethyst_spire":u<.84?"stalagmite":"glow_cluster":m=u<.68?"azalea":u<.88?"stalagmite":"glow_cluster"}return m?{type:m,x:h,z:f,y:r.h,r:V(t,e,n+4),h2:V(t,e,n+5)}:null}buildTree(t,e,i=null){let n=this.A,{x:s,y:o,z:h}=t,f=t.r,l=(a,r,c,d,u,p,m=.8)=>{let g=Math.ceil(Math.max(d,u));for(let _=-g;_<=g;_++)for(let v=-g;v<=g;v++)for(let y=-g;y<=g;y++){let b=(v*v+y*y)/(d*d)+_*_/(u*u);b>1.05||b>.62&&V(a+v*7+_*3,c+y*13+_*31,9)>m||e(a+v,r+_,c+y,p,!0)}};switch(t.type){case"oak":{let a=5+Math.floor(f*3);for(let r=0;r<a;r++)e(s,o+r,h,n.tree);l(s,o+a-1,h,2.7,2.2,n.leaves,.7);break}case"bigoak":{let a=8+Math.floor(f*4);for(let c=0;c<a;c++)e(s,o+c,h,n.tree);let r=[[1,0],[-1,0],[0,1],[0,-1]];for(let c=0;c<4;c++){let[d,u]=r[c],p=o+a-4+(c&1);for(let m=1;m<=3;m++)e(s+d*m,p+(m>>1),h+u*m,n.tree);l(s+d*3,p+2,h+u*3,2.6,1.8,n.leaves,.7)}l(s,o+a,h,3.4,2.6,n.leaves,.7);break}case"birch":{let a=6+Math.floor(f*4);for(let r=0;r<a;r++)e(s,o+r,h,n.aspen);l(s,o+a-1,h,2.2,2.6,n.aspen_leaves,.75);break}case"spruce":case"tallspruce":{let a=t.type==="tallspruce",r=(a?15:9)+Math.floor(f*(a?10:9)),c=this.st==="arctic"||o>this.B.base+55;for(let u=0;u<r;u++)e(s,o+u,h,n.pine);let d=a?5:3;for(let u=d;u<=r+1;u++){let p=(r+1-u)/(r-d+1),m=u%3===0?.65:u%3===1?-.35:.25,g=u===r+1?0:Math.max(0,Math.round(p*(a?4.2:3.4)+m));for(let _=-g;_<=g;_++)for(let v=-g;v<=g;v++)_*_+v*v>g*g+.6||(_===0&&v===0&&u<r||e(s+_,o+u,h+v,n.pine_needles,!0),c&&u&1&&_*_+v*v>(g-1)*(g-1)&&g>0&&e(s+_,o+u+1,h+v,n.snow,!1,!0))}c&&e(s,o+r+2,h,n.snow,!1,!0);break}case"giant":{let a=20+Math.floor(f*10);for(let r=0;r<a;r++)for(let c=0;c<2;c++)for(let d=0;d<2;d++)e(s+c,o+r,h+d,n.jungletree);l(s,o+a,h,5.5,2.4,n.jungleleaves,.7);for(let r=0;r<14;r++){let c=r*.45+t.h2*6,d=s+Math.round(Math.cos(c)*5),u=h+Math.round(Math.sin(c)*5),p=3+Math.floor(V(d,u,5)*9);for(let m=1;m<=p;m++)e(d,o+a-1-m,u,n.vine,!0)}for(let r=0;r<3;r++){let c=t.h2*6.28+r*2.1,d=o+Math.floor(a*(.5+.12*r)),u=Math.round(Math.cos(c)*4),p=Math.round(Math.sin(c)*4);for(let m=1;m<=4;m++)e(s+Math.round(u*m/4),d+(m>>1),h+Math.round(p*m/4),n.jungletree);l(s+u,d+3,h+p,3,1.6,n.jungleleaves,.7)}break}case"jungle":{let a=9+Math.floor(f*8);for(let r=0;r<a;r++)e(s,o+r,h,n.jungletree);l(s,o+a,h,3.3,1.8,n.jungleleaves,.7);for(let r=0;r<6;r++){let c=r*1.05+t.h2*6,d=s+Math.round(Math.cos(c)*3),u=h+Math.round(Math.sin(c)*3),p=2+Math.floor(V(d,u,5)*6);for(let m=1;m<=p;m++)e(d,o+a-1-m,u,n.vine,!0)}break}case"bush":{let a=this.st==="jungle"?n.jungleleaves:n.leaves;e(s,o,h,this.st==="jungle"?n.jungletree:n.tree),l(s,o+1,h,2.2,1.4,a,.6);break}case"darkoak":{let a=6+Math.floor(f*4);for(let r=0;r<a;r++)for(let c=0;c<2;c++)for(let d=0;d<2;d++)e(s+c,o+r,h+d,n.darkoak);l(s,o+a,h,4.6+f,1.8,n.darkoak_leaves,.72),l(s,o+a+2,h,3.2,1.4,n.darkoak_leaves,.7);break}case"redmush":{let a=5+Math.floor(f*4);for(let r=0;r<a;r++)e(s,o+r,h,n.mush_stem);for(let r=-2;r<=1;r++)for(let c=-3;c<=3;c++)for(let d=-3;d<=3;d++){let u=r===1?2:3,p=Math.max(Math.abs(c),Math.abs(d));p>u||r<1&&p<u||r===1&&p===u&&Math.abs(c)===Math.abs(d)||Math.abs(c)===3&&Math.abs(d)===3||e(s+c,o+a+r,h+d,n.mush_red)}break}case"brownmush":{let a=5+Math.floor(f*4);for(let r=0;r<a;r++)e(s,o+r,h,n.mush_stem);for(let r=-4;r<=4;r++)for(let c=-4;c<=4;c++)!(Math.abs(r)===4&&Math.abs(c)>=3)&&!(Math.abs(c)===4&&Math.abs(r)>=3)&&e(s+r,o+a,h+c,n.mush_brown);break}case"cherry":case"bigcherry":{let a=t.type==="bigcherry",r=(a?6:4)+Math.floor(f*2);for(let u=0;u<r;u++)e(s,o+u,h,n.cherry_log);let c=t.h2*6.28,d=a?[0,2.1,4.2]:[0,Math.PI];for(let u=0;u<d.length;u++){let p=c+d[u],m=Math.round(Math.cos(p)),g=Math.round(Math.sin(p)),_=s,v=h,y=o+r-1,b=a?4:3;for(let C=1;C<=b;C++)_+=m,v+=g,y+=1,e(_,y,v,n.cherry_log);let w=u===0?2.5:2.1;l(_,y+2,v,(a?4.2:3.6)+f*.8,w,n.cherry_leaves,.78);for(let C=0;C<(a?9:7);C++){let M=C*.8+t.h2*5,O=_+Math.round(Math.cos(M)*3),X=v+Math.round(Math.sin(M)*3),R=1+Math.floor(V(O,X,12)*3);for(let E=0;E<R;E++)e(O,y-E,X,n.cherry_leaves,!0)}}break}case"cbush":{e(s,o,h,n.cherry_log),l(s,o+1,h,2.2,1.4,n.cherry_leaves,.6);break}case"coral":{let a=[n.coral_pink,n.coral_yellow,n.coral_blue,n.coral_purple],r=a[Math.floor(f*4)],c=a[Math.floor(t.h2*4)];l(s,o,h,1.6+f*1.4,1.3,r,.8);for(let d=0;d<4;d++){let u=d*1.57+t.h2*3,p=2+Math.floor(V(s+d,h,13)*4),m=s+Math.round(Math.cos(u)*1.5),g=h+Math.round(Math.sin(u)*1.5);for(let _=0;_<p;_++)e(m,o+1+_,g,d&1?c:r),_===p-2&&(m+=Math.round(Math.cos(u)),g+=Math.round(Math.sin(u)))}break}case"pillar_p":{let a=4+Math.floor(f*f*15);for(let r=0;r<a;r++)for(let c=0;c<2;c++)for(let d=0;d<2;d++)e(s+c,o+r,h+d,V(s+c,o+r,h+d)<.45?n.prismarine:n.dark_prismarine);e(s,o+a,h,n.glowstone),e(s+1,o+a,h+1,n.glowstone);break}case"cactus":{let a=3+Math.floor(f*4);for(let r=0;r<a;r++)e(s,o+r,h,n.cactus);if(a>=5){let r=t.h2<.5?1:0,c=r?0:1,d=o+2;if(e(s+r,d,h+c,n.cactus),e(s+r*2,d,h+c*2,n.cactus),e(s+r*2,d+1,h+c*2,n.cactus),a>=6){let u=o+3;e(s-r,u,h-c,n.cactus),e(s-r*2,u,h-c*2,n.cactus),e(s-r*2,u+1,h-c*2,n.cactus)}}break}case"deadbush":e(s,o,h,n.acacia);break;case"palm":{let a=6+Math.floor(f*4),r=t.h2<.5?1:-1,c=s;for(let u=0;u<a;u++)u===Math.floor(a*.6)&&(c+=r),e(c,o+u,h,n.jungletree);let d=o+a;e(c,d,h,n.leaves,!0);for(let[u,p]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){let m=u&&p?2:3;for(let g=1;g<=m;g++)e(c+u*g,d-(g===m?1:0),h+p*g,n.leaves,!0)}break}case"acacia":{let a=5+Math.floor(f*2),r=t.h2<.5?1:-1;for(let c=0;c<a;c++)e(s+(c>2?r:0),o+c,h,n.acacia);for(let c=-3;c<=3;c++)for(let d=-3;d<=3;d++)c*c+d*d<=10&&e(s+r+c,o+a,h+d,n.acacia_leaves,!0);for(let c=-1;c<=1;c++)for(let d=-1;d<=1;d++)e(s+r+c,o+a+1,h+d,n.acacia_leaves,!0);break}case"spike":{let a=9+Math.floor(f*f*26);for(let r=0;r<a;r++){let c=r<a*.35?1:0;for(let d=-c;d<=c;d++)for(let u=-c;u<=c;u++){if(Math.abs(d)+Math.abs(u)>c)continue;let p=d===0&&u===0&&r<a-2?n.blue_ice:r===a-1?n.snow:n.packed_ice;e(s+d,o+r,h+u,p)}}break}case"pillar":{let a=5+Math.floor(f*f*22),r=f>.55?2:1;for(let c=0;c<a;c++)for(let d=0;d<r;d++)for(let u=0;u<r;u++)e(s+d,o+c,h+u,c===a-1?n.basalt_top:c>1&&V(s+d,o+c,h+u)<.07?n.shroomlight:n.basalt);t.h2<.45&&l(s,o+a,h,1.6,1.2,n.glowstone,.8);break}case"spire":{let a=10+Math.floor(f*f*30);for(let r=0;r<a;r++){let c=Math.max(0,Math.round((1-r/a)*2.4));for(let d=-c;d<=c;d++)for(let u=-c;u<=c;u++)d*d+u*u<=c*c+.5&&e(s+d,o+r,h+u,n.netherrack)}break}case"glow":l(s,o+1,h,1.5,1.2,n.glowstone,.8);break;case"crimson":case"warped":{let a=t.type==="crimson",r=5+Math.floor(f*9),c=a?n.crimson_stem:n.warped_stem,d=a?n.wart:n.warped_wart;for(let p=0;p<r;p++)e(s,o+p,h,c);let u=2.4+f*1.6;for(let p=-2;p<=1;p++)for(let m=-4;m<=4;m++)for(let g=-4;g<=4;g++){let _=m*m+g*g,v=u*(p===1?.6:1);_>v*v||p<0&&_<(v-1.2)*(v-1.2)||e(s+m,o+r+p,h+g,V(s+m*3,h+g*5+p,3)<.12?n.shroomlight:d)}if(a)for(let p=0;p<6;p++){let m=p*1.05+t.h2*6,g=s+Math.round(Math.cos(m)*(u-.8)),_=h+Math.round(Math.sin(m)*(u-.8)),v=2+Math.floor(V(g,_,8)*5);for(let y=1;y<=v;y++)e(g,o+r-2-y,_,n.wart,!0)}break}case"stalagmite":{let a=n.dripstone??n.tc_brown,r=n.tuff??n.stone,c=n.deepslate??n.stone,d=n.pointed_dripstone_up,u=8+Math.floor(f*f*19);for(let p=0;p<u;p++){let m=p<u*.24?2:p<u*.6?1:0;for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++){if(Math.abs(g)+Math.abs(_)>m)continue;let v=V(s+g*3,h+_*5+p*7,93),y=p===0&&v<.4?v<.2?r:c:v<.84?a:n.tc_brown;e(s+g,o+p,h+_,y)}}if(i&&d!=null){i(s,o+u,h,d,f,.5,2.2);for(let[p,m]of[[2,0],[-2,0],[0,2],[0,-2]]){let g=V(s+p,h+m,99);g<.65&&i(s+p,o+1,h+m,d,g,.44,1.4+g*1.4)}}break}case"dripstone_col":{let a=n.dripstone??n.tc_brown,r=n.tuff??n.stone,c=n.deepslate??n.stone,d=32+Math.floor(f*13);for(let u=0;u<d;u++){let p=Math.abs(u/d-.5)*2,m=p>.72?3:p>.44?2:p>.14?1:0;for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++){if(Math.abs(g)+Math.abs(_)>m+(p>.84?1:0))continue;let v=V(s+g*3,h+_*5+u*7,96);e(s+g,o+u,h+_,(u<3||u>d-4)&&v<.45?v<.22?r:c:v<.84?a:n.tc_brown)}}break}case"sculk_pillar":{let a=n.deepslate_bricks??n.stone_brick,r=n.deepslate??n.basalt,c=n.sculk??n.dark_prismarine,d=n.sculk_catalyst??n.prismarine,u=n.soul_lantern??n.blue_ice,p=n.soul_fire,m=10+Math.floor(f*12);for(let g=0;g<m;g++){let _=g<3;for(let v=0;v<=(_?1:0);v++)for(let y=0;y<=(_?1:0);y++){let b=V(s+v,h+y+g*3,94),w=g===0&&b<.58?b<.18?d:c:g===1&&b<.34?c:g%3===0?a:r;e(s+v,o+g,h+y,w)}}e(s,o+m,h,u),e(s,o+m+1,h,n.soul_soil??a),i&&p!=null&&i(s,o+m+2,h,p,f,.52,1.5);break}case"ruined_arch_pier":{let a=n.deepslate_bricks??n.stone_brick,r=n.deepslate??n.basalt,c=n.sculk??n.dark_prismarine,d=n.sculk_catalyst??n.prismarine,u=n.soul_fire,p=14+Math.floor(f*12),m=t.h2<.5?1:0,g=m?0:1;for(let _=0;_<p;_++){let v=_<3||_>=p-3;for(let y=-1;y<=1;y++)for(let b=-1;b<=1;b++){if(!v&&Math.abs(y)+Math.abs(b)>1||_>=p-2&&V(s+y*5,h+b*7+_,91)<.35)continue;let w=V(s+y,h+b+_*3,92),C=_<=1&&w<.42?w<.12?d:c:_%2===0?a:r;e(s+y,o+_,h+b,C)}}for(let _=2;_<=4;_++)e(s+m*_,o+p-3,h+g*_,a),_<=3&&e(s+m*_,o+p-2,h+g*_,r);e(s,o+p,h,n.soul_soil??r),i&&u!=null&&i(s,o+p+1,h,u,t.h2,.56,1.8);break}case"azalea":{let a=n.azalea_leaves??n.leaves,r=n.glow_berries??n.vine,c=4+Math.floor(f*3),d=t.h2<.33?1:t.h2<.66?-1:0;for(let p=0;p<c;p++)e(s+(p>=c-1?d:0),o+p,h,n.tree);let u=s+d;if(l(u,o+c,h,2.9,1.7,a,.78),l(u,o+c+1,h,2,1.1,f<.65?a:n.moss,.72),i)for(let p=0;p<3;p++){let m=p*2.1+t.h2*6,g=u+Math.round(Math.cos(m)*2),_=h+Math.round(Math.sin(m)*2),v=2+Math.floor(V(g,_,95)*3);for(let y=1;y<=v;y++)i(g,o+c-y,_,r,V(g,_+y,95),.38,1)}break}case"amethyst_spire":{let a=n.amethyst??n.coral_purple,r=n.amethyst_cluster,c=n.calcite??n.tc_white,d=n.deepslate??n.basalt;for(let p=-2;p<=2;p++)for(let m=-2;m<=2;m++){let g=p*p+m*m;g<=4&&e(s+p,o,h+m,g>=3?d:c)}let u=5+Math.floor(f*6);for(let p=1;p<=u;p++)e(s,o+p,h,a);i&&r!=null&&i(s,o+u+1,h,r,f,.5,1.4);for(let[p,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let g=1+Math.floor(V(s+p,h+m,98)*(u-2));for(let _=1;_<=g;_++)e(s+p,o+_,h+m,a);i&&r!=null&&i(s+p,o+g+1,h+m,r,V(s+p,h+m,97),.42,1.1)}break}case"glow_cluster":{let a=n.sculk??n.dark_prismarine,r=n.sculk_catalyst??n.warped_wart,c=t.h2<.55?r:n.shroomlight;e(s,o,h,a),l(s,o+1,h,1.2+f*.5,1,c,.72);break}}}treeProxy(t){let e=this.A,i=t.r;switch(t.type){case"oak":return{y0:3,y1:7+i*2,rad:2.5,tile:e.leaves_o,trunk:e.tree};case"bigoak":return{y0:5,y1:12+i*4,rad:4.5,tile:e.leaves_o,trunk:e.tree};case"birch":return{y0:4,y1:9+i*4,rad:2,tile:e.aspen_leaves_o,trunk:e.aspen};case"spruce":return{y0:2,y1:10+i*10,rad:2.2,tile:e.pine_needles_o,trunk:e.pine,cone:!0};case"tallspruce":return{y0:4,y1:16+i*10,rad:3,tile:e.pine_needles_o,trunk:e.pine,cone:!0};case"giant":return{y0:14,y1:24+i*10,rad:5.5,tile:e.jungleleaves_o,trunk:e.jungletree};case"jungle":return{y0:7,y1:11+i*8,rad:3,tile:e.jungleleaves_o,trunk:e.jungletree};case"bush":return{y0:0,y1:2.5,rad:2,tile:this.st==="jungle"?e.jungleleaves_o:e.leaves_o};case"acacia":return{y0:5,y1:7,rad:3.2,tile:e.acacia_leaves_o,trunk:e.acacia};case"cactus":return{y0:0,y1:3+i*4,rad:.6,tile:e.cactus};case"darkoak":return{y0:5,y1:10+i*4,rad:4.8,tile:e.darkoak_leaves_o,trunk:e.darkoak};case"redmush":return{y0:5+i*4-2,y1:5+i*4+2,rad:3,tile:e.mush_red,trunk:e.mush_stem};case"brownmush":return{y0:5+i*4,y1:6+i*4,rad:4,tile:e.mush_brown,trunk:e.mush_stem};case"cherry":return{y0:4,y1:10+i*2,rad:4.4,tile:e.cherry_leaves_o,trunk:e.cherry_log};case"bigcherry":return{y0:5,y1:13+i*2,rad:5.4,tile:e.cherry_leaves_o,trunk:e.cherry_log};case"cbush":return{y0:0,y1:2.5,rad:2,tile:e.cherry_leaves_o};case"coral":return{y0:0,y1:3+i*3,rad:2,tile:e.coral_pink};case"pillar_p":return{y0:0,y1:3+i*i*14,rad:1,tile:e.stone};case"palm":return{y0:5,y1:7+i*4,rad:2.5,tile:e.leaves_o,trunk:e.jungletree};case"spike":return{y0:0,y1:8+i*i*26,rad:1,tile:e.packed_ice};case"pillar":return{y0:0,y1:4+i*i*22,rad:i>.55?1:.5,tile:e.basalt};case"spire":return{y0:0,y1:10+i*i*30,rad:1.8,tile:e.netherrack,cone:!0};case"glow":return{y0:0,y1:2.5,rad:1.4,tile:e.glowstone};case"crimson":return{y0:5+i*9-2,y1:5+i*9+1.5,rad:2.6+i*1.6,tile:e.wart,trunk:e.crimson_stem};case"warped":return{y0:5+i*9-2,y1:5+i*9+1.5,rad:2.6+i*1.6,tile:e.warped_wart,trunk:e.warped_stem};case"stalagmite":return{y0:0,y1:8+i*i*19,rad:1.5,tile:e.dripstone??e.tc_brown,cone:!0};case"dripstone_col":return{y0:0,y1:32+i*13,rad:2,tile:e.dripstone??e.tc_brown};case"sculk_pillar":return{y0:0,y1:10+i*12,rad:1.1,tile:e.deepslate_bricks??e.obsidian};case"ruined_arch_pier":return{y0:0,y1:14+i*12,rad:1.8,tile:e.deepslate_bricks??e.deepslate};case"azalea":return{y0:3,y1:7+i*3,rad:2.8,tile:e.azalea_leaves??e.moss,trunk:e.tree};case"amethyst_spire":return{y0:0,y1:6+i*6,rad:1.5,tile:e.amethyst??e.coral_purple};case"glow_cluster":return{y0:0,y1:2.2,rad:1.3,tile:e.sculk_catalyst??e.warped_wart}}return null}decorAtCell(t,e){let i=t*100003+e,n=this.decorCache.get(i);if(n!==void 0)return n;let s=this._decorAtCell(t,e);return this.decorCache.size>32e3&&this.decorCache.clear(),this.decorCache.set(i,s),s}_decorAtCell(t,e){let i=ve,n=this.B.seed+500,s=this.st,o=this.A,h=t*i+1+Math.floor(V(t,e,n+1)*(i-2)),f=e*i+1+Math.floor(V(t,e,n+2)*(i-2)),l={taiga:.24,jungle:.3,desert:.12,arctic:.16,nether:.2,shore:.18,plains:.14,darkforest:.26,cherry:.2,peaks:.2,ocean:.2,badlands:.14,meadow:.16,deepdark:.26}[s]??.14,a=this.track.near(h+.5,f+.5,!1),r=a.d<70?1.6:1;if(V(t,e,n)>l*r||a.d<this.runoff(h+.5,f+.5)+1.5+3*V(t,e,n+7))return null;let c=this.track.cross;if(c&&Math.abs(h-c.x)<60&&Math.abs(f-c.z)<60&&this.track._nearWin(h+.5,f+.5,c.iUp,this.track.qb).d<this.hw+4.5)return null;let d=this.column(h,f);if(d.fluid||d.smooth||d.top===o.ice)return null;let u=V(t,e,n+3),p=V(t,e,n+4),m;if(s==="taiga")m=u<.42?"rock":u<.62?"log":u<.9?"shrub":"berry";else if(s==="jungle")m=u<.3?"rock":u<.48?"log":"shrub";else if(s==="desert")m=u<.75?"rock":"bones";else if(s==="arctic")m=u<.55?"rock":u<.82?"drift":"frost_lantern";else if(s==="shore")m=u<.65?"rock":"shrub";else if(s==="darkforest")m=u<.3?"rock":u<.55?"log":"shrub";else if(s==="cherry")m=u<.3?"rock":u<.48?"log":u<.76?"shrub":"stone_lantern";else if(s==="peaks")m=d.top===o.snow?"drift":"rock";else if(s==="ocean")m=u<.72?"rock":"sea_lantern";else if(s==="badlands")m=u<.8?"rock":"bones";else if(s==="meadow")m=u<.35?"rock":u<.55?"hay":u<.72?"log":"shrub";else if(s==="plains")m=u<.25?"rock":u<.55?"hay":u<.85?"shrub":"log";else if(s==="deepdark"){let w=this.caveSubZone(a.s);w==="ancient_city"||w==="ancient_viaducts"?m=u<.42?"sculk_sensor":u<.78?"soul_brazier":"rock":w==="dripstone_cathedral"?m=u<.78?"rock":"lava_seep":w==="lava_dripstone"?m=u<.46?"lava_seep":"rock":w==="amethyst_geode"?m=u<.65?"rock":"sculk_sensor":m=u<.52?"shrub":"rock"}else m=u<.52?"rock":"magma";let g=4+Math.floor(p*4),_=V(t,e,n+5)<.5?0:1,v=d.h;if(m==="log")for(let w=1;w<g;w++){let C=this.column(h+(_?0:w),f+(_?w:0));if(C.h!==v||C.smooth||C.fluid){m="shrub";break}}let y=m==="rock"?1+Math.floor(p*2.6):1,b=m==="rock"?y+1:m==="log"?1:m==="shrub"||m==="berry"?2:1;return{type:m,x:h,z:f,y:v,r:p,rad:y,top:b,dir:_,len:g}}decorAt(t,e){let i=ve;for(let n=-1;n<=1;n++)for(let s=-1;s<=1;s++){let o=this.decorAtCell(Math.floor(t/i)+n,Math.floor(e/i)+s);if(!o||o.type==="shrub"||o.type==="berry"||o.type==="drift")continue;if(o.type==="hay"){if(t>=o.x&&t<=o.x+1&&e>=o.z&&e<=o.z+1)return o;continue}if(o.type==="log"){let l=o.dir?0:1,a=o.dir,r=l?t-o.x:e-o.z;if((l?e-o.z:t-o.x)===0&&r>=0&&r<o.len)return o;continue}let h=t-o.x,f=e-o.z;if(h*h+f*f<=o.rad*o.rad+.5)return o}return null}buildDecor(t,e,i=null){let n=this.A,{x:s,y:o,z:h,r:f}=t,l=this.st,a=l==="desert"?[n.desert_stone,n.desert_stone,n.desert_sandstone]:l==="nether"?[n.netherrack,n.basalt,n.netherrack]:l==="deepdark"?[n.tuff??n.stone,n.deepslate??n.basalt,n.dripstone??n.tc_brown]:l==="ocean"?[n.stone,n.gravel,n.mossycobble]:l==="badlands"?[n.tc_orange,n.tc_red,n.tc_yellow]:l==="shore"||l==="peaks"?[n.stone,n.cobble,n.gravel]:l==="arctic"?[n.stone,n.cobble,n.stone]:l==="jungle"?[n.mossycobble,n.mossycobble,n.stone]:[n.stone,n.mossycobble,n.cobble];switch(t.type){case"rock":{let r=t.rad;for(let c=-1;c<=r;c++)for(let d=-r;d<=r;d++)for(let u=-r;u<=r;u++){let p=(d*d+u*u)/(r*r+.3)+c*c/(r*.8+.4)**2;if(p>1.05||p>.6&&V(s+d*7,h+u*5+c*13,21)>.6)continue;let m=a[Math.floor(V(s+d,h+u+c*9,22)*3)];e(s+d,o+c,h+u,l==="arctic"&&c>=r-1&&p<.7?n.snow:m)}break}case"log":{let r=t.dir?0:1,c=t.dir,d=l==="jungle"?n.jungletree:l==="darkforest"?n.darkoak:l==="cherry"?n.cherry_log:f<.5?n.tree:n.aspen;for(let u=0;u<t.len;u++)e(s+r*u,o,h+c*u,d),l!=="jungle"&&V(s+u,h,23)<.25&&e(s+r*u,o+1,h+c*u,n.leaves,!0);break}case"shrub":case"berry":{let r=l==="deepdark"?n.azalea_leaves??n.moss:l==="jungle"?n.jungleleaves:l==="cherry"?n.cherry_leaves:l==="darkforest"?n.darkoak_leaves:f<.5?n.leaves:n.aspen_leaves;for(let c=-1;c<=1;c++)for(let d=-1;d<=1;d++)for(let u=0;u<=1;u++)u===1&&(c||d)&&V(s+c,h+d,24)<.6||u===0&&c&&d&&V(s+c,h+d,25)<.5||e(s+c,o+u,h+d,r,!0);break}case"hay":for(let r=0;r<2;r++)for(let c=0;c<2;c++)e(s+r,o+(r&&c?1:0),h+c,n.dry_grass);break;case"bones":for(let r=0;r<3;r++)e(s+(t.dir?r:0),o,h+(t.dir?0:r),n.silver_sand);break;case"drift":for(let r=-1;r<=1;r++)for(let c=-2;c<=2;c++)Math.abs(r)+Math.abs(c)<3&&e(s+r,o,h+c,n.snow);break;case"magma":e(s,o,h,n.glowstone),e(s+1,o,h,n.basalt),e(s,o,h+1,n.basalt_top);break;case"stone_lantern":e(s,o,h,n.mossycobble),e(s,o+1,h,n.cobble),e(s,o+2,h,n.shroomlight),e(s,o+3,h,n.stone_brick);break;case"frost_lantern":e(s,o,h,n.packed_ice),e(s,o+1,h,n.blue_ice),e(s,o+2,h,n.glowstone),e(s,o+3,h,n.snow);break;case"sea_lantern":e(s,o,h,n.prismarine),e(s,o+1,h,n.glowstone),e(s+1,o,h,n.coral_pink),e(s,o,h+1,n.coral_yellow);break;case"sculk_sensor":{let r=n.sculk??n.dark_prismarine,c=n.sculk_catalyst??n.prismarine,d=n.soul_lantern??n.warped_wart;e(s,o,h,r),e(s,o+1,h,f<.45?c:r),f<.45&&e(s,o+2,h,d),e(s+1,o,h,r),e(s,o,h+1,c);break}case"soul_brazier":{let r=n.deepslate_bricks??n.stone_brick,c=n.deepslate??n.basalt,d=n.sculk??n.dark_prismarine,u=n.soul_fire;e(s,o,h,r),e(s,o+1,h,n.soul_soil??c),e(s+1,o,h,c),e(s-1,o,h,c),e(s,o,h+1,d),e(s,o,h-1,c),i&&u!=null?i(s,o+2,h,u,f,.52,1.45):e(s,o+2,h,n.soul_lantern??n.blue_ice);break}case"lava_seep":e(s,o,h,n.lava),e(s+1,o,h,n.deepslate??n.basalt),e(s-1,o,h,n.obsidian),e(s,o,h+1,n.dripstone??n.tc_brown);break}}buildCaveVault(t,e,i,n,s=n,o=null,h=1){let f=this.A,l=this.noise3,a=this.noise2,r=this.hw,c=this.track,d=c.N,u=f.sculk??f.dark_prismarine,p=f.sculk_catalyst??f.prismarine,m=f.deepslate??f.basalt,g=f.deepslate_bricks??f.stone_brick,_=f.tuff??f.stone,v=f.dripstone??f.tc_brown,y=f.calcite??f.tc_white,b=f.soul_lantern??f.blue_ice,w=f.soul_fire,C=s||n;for(let M=e-1;M<=e+i;M++)for(let O=t-1;O<=t+i;O++){let X=c.near(O+.5,M+.5,!1);if(X.d>54)continue;let R=this.caveProfile(X.s),E=R.halfW;if(X.d>E+4)continue;let D=R.sub,B=Math.round(X.h),Z=Tt(X.d/E,0,1),ot=Math.round(R.ceilH-(R.ceilH-18)*Z*Z+3.8*l.n2(O/18,M/18)+1.6*a.n2(O/7,M/7)),ct=B+Math.max(18,ot),K=V(O,M,83),dt=a.n2(O/18,M/18),bt=Math.max(r+12,E-11),Et;D==="ancient_city"||D==="ancient_viaducts"?Et=dt>.36?K<.12?p:u:K<.36?g:K<.78?m:f.obsidian:D==="dripstone_cathedral"||D==="lava_dripstone"?Et=dt>-.05?K<.72?v:f.tc_brown:K<.45?_:K<.82?m:f.stone:D==="amethyst_geode"?Et=dt>.48&&K<.55?y:K<.45?m:K<.8?_:f.basalt:Et=dt>.52&&Z<.45&&K<.32?f.glowstone:dt>.05?K<.68?f.moss:f.mossycobble:K<.46?_:K<.78?f.stone:f.clay,C(O,ct,M,Et),C(O,ct+1,M,m),D==="ancient_city"||D==="ancient_viaducts"?this._vaultDeepDark(O,M,B,ct,Z,X,D,bt,K,d,n,C,o,h):D==="dripstone_cathedral"||D==="lava_dripstone"?this._vaultDripstone(O,M,B,ct,Z,X,D,bt,K,dt,n,C,o,h):D==="amethyst_geode"?this._vaultAmethyst(O,M,B,ct,Z,X,bt,K,dt,n,C,o,h):this._vaultLush(O,M,B,ct,Z,X,D,bt,K,dt,n,C,o,h),X.d>=r+2.7&&X.d<=r+4&&(X.s%28+28)%28<1.15&&(D==="ancient_city"||D==="ancient_viaducts"?(n(O,B,M,g),n(O,B+1,M,u),n(O,B+2,M,f.soul_soil??g),o&&w!=null?o(O,B+3,M,w,K,.5,1.45):n(O,B+3,M,b)):D==="dripstone_cathedral"||D==="lava_dripstone"?(n(O,B,M,v),n(O,B+1,M,_),n(O,B+2,M,f.shroomlight),n(O,B+3,M,v)):D==="amethyst_geode"?(n(O,B,M,m),n(O,B+1,M,y),n(O,B+2,M,f.amethyst??f.coral_purple),o&&f.amethyst_cluster!=null&&o(O,B+3,M,f.amethyst_cluster,K,.45,1.1)):(n(O,B,M,f.moss),n(O,B+1,M,f.mossycobble),n(O,B+2,M,f.glowstone),n(O,B+3,M,f.moss)))}}_vaultDeepDark(t,e,i,n,s,o,h,f,l,a,r,c,d,u){let p=this.A,m=this.hw,g=this.noise3,_=p.sculk??p.dark_prismarine,v=p.sculk_catalyst??p.prismarine,y=p.deepslate??p.basalt,b=p.deepslate_bricks??p.stone_brick,w=p.soul_lantern??p.blue_ice,C=p.soul_fire,M=(o.s%a+a)%a,O=M>=38&&M<=49,X=M>=a-116&&M<=a-105;if(h==="ancient_city"&&(O||X)){let D=O?M-43.5:M-(a-110.5),B=Math.abs(D)<=3.2,Z=Math.abs(D)>=2.2;if(B){if(o.d>=m+2.8&&o.d<=m+8.5){let ot=i+27;for(let ct=i-2;ct<=Math.min(n,ot);ct++){let K=ct%4===0||o.d<m+3.9&&ct>=i+3&&ct<=i+21,bt=Z&&o.d>=m+4.4&&o.d<=m+5.6&&(ct===i+6||ct===i+13||ct===i+20)?w:ct<=i+1&&V(t,e+ct,88)<.45?V(t,e,89)<.2?v:_:K?b:y;r(t,ct,e,bt)}d&&C!=null&&o.d>=m+6.6&&o.d<=m+7.8&&Math.abs(D)<1.2&&(r(t,i+9,e,p.soul_soil??y),d(t,i+10,e,C,l,.58,2))}if(o.d<=m+10.5){let ot=o.d>=m+2&&o.d<=m+7.5?6:o.d<3?3:0,ct=i+16+(o.d<m-2?1:0),K=Math.min(n,i+24+ot);for(let dt=ct;dt<=K;dt++){let bt=Z&&Math.abs(o.d-4.8)<=1.2&&dt>=i+20&&dt<=i+21,Et=dt===ct&&(Math.round(o.d)&1)===0&&o.d<m+1,Lt=bt?w:Et?p.calcite??p.tc_white:dt===ct||dt===K?_:t+dt+e&1?b:y;c(t,dt,e,Lt)}d&&C!=null&&Math.abs(D)<1&&Math.abs(o.d-(m+4.5))<.85&&K+1<n&&(c(t,K+1,e,p.soul_soil??y),d(t,K+2,e,C,l,.62,2.2))}}}let R=h==="ancient_viaducts"?42:58,E=(o.s%R+R)%R;if(E<3.2&&!(O||X)){let D=i+Math.max(17,Math.round(27-10*s*s));if(!(h==="ancient_viaducts"&&g.n2(t/8,e/8)>.34&&s<.35)){for(let Z=D;Z<n;Z++){let ot=Z===D||Z===D+1;c(t,Z,e,ot?_:t+Z+e&1?b:y)}(Math.abs(o.d-(m+2.5))<.85||o.d<1)&&E<1.2&&(c(t,D-1,e,y),c(t,D-2,e,w))}if(o.d>=m+9.5&&o.d<=m+13.5)for(let Z=i-10;Z<=D;Z++){let ct=(Z===i+4||Z===i+11)&&o.d<m+10.8?w:Z<=i+1?V(t,e+Z,88)<.35?_:b:Z%3===0?b:y;r(t,Z,e,ct)}}else if(l<.036&&o.d>m*.6){let D=2+Math.floor(V(t,e,84)*5);for(let B=1;B<=D;B++)c(t,n-B,e,B===D?_:y)}if(o.d>=f&&o.d<=f+10){if((o.s%22+22)%22<3&&o.d<=f+3.2)for(let D=i-4;D<=n;D++){let Z=(D===i+4||D===i+12)&&o.d<f+1.4?w:D<=i+2?V(t,e+D,88)<.28?v:_:D%3===0?b:y;r(t,D,e,Z)}else if(l<.44&&o.d>=f+2.5)for(let D=i-2;D<n;D++){let B=V(t*3+D,e*5-D,86),Z=g.n2((t+D*1.4)/8,(e-D*1.1)/8);r(t,D,e,Z>.4?B<.14?v:_:B<.48?b:y)}}}_vaultDripstone(t,e,i,n,s,o,h,f,l,a,r,c,d,u){let p=this.A,m=this.hw,g=this.noise3,_=p.dripstone??p.tc_brown,v=p.tuff??p.stone,y=p.deepslate??p.basalt,b=p.pointed_dripstone_down,w=h==="lava_dripstone",C=o.d<m+3?i+15:i+11;if(l<.068&&o.d>1.2){let M=Math.max(2,n-C-2),O=Math.min(16,M),X=3+Math.floor(Math.pow(V(t,e,84),1.2)*O);for(let R=1;R<=X;R++)c(t,n-R,e,R===1?w?y:v:R%4===0?p.tc_brown:_);if(X>=6&&o.d>m*.45){let R=Math.min(4,Math.floor(X*.38));for(let E=1;E<=R;E++)c(t+1,n-E,e,_),c(t-1,n-E,e,_),E<=R-1&&(c(t,n-E,e+1,_),c(t,n-E,e-1,_))}if(d&&b!=null){let R=X>=8?2.4:1.7;d(t,n-X-R,e,b,l,X>=8?.56:.46,R)}}else if(d&&b!=null&&u<=2&&l<.21&&n>C+3){let M=1.3+V(t,e,85)*1.9;d(t,n-M,e,b,l,.44,M)}if(o.d>=f&&o.d<=f+11){let M=(o.s%34+34)%34,O=w?38:82,X=(o.s%O+O)%O;if(X>=16&&X<=(w?19.8:18.6)&&o.d<=f+2.4){for(let R=i-6;R<=n-2;R++)r(t,R,e,p.lava);o.d>=f+1.5&&r(t,i-1,e,p.obsidian)}else if(!w&&(o.s%74+74)%74>=52&&(o.s%74+74)%74<=54.4&&o.d<=f+2.2)for(let R=i-3;R<=n-2;R++)r(t,R,e,p.water);else if(M<3.6&&o.d<=f+3.6){let R=Math.max(12,n-(i-4));for(let E=i-4;E<=n;E++){if(Math.abs((E-(i-4))/R-.5)*2<.35&&(M<.7||M>2.9||o.d<f+.8))continue;let B=V(t*3+E,e*5-E,87),Z=(E<=i+1||E>=n-2)&&B<.4?v:B<.82?_:p.tc_brown;r(t,E,e,Z)}}else if(l<.44&&o.d>=f+2.4)for(let R=i-3;R<n;R++){let E=V(t*3+R,e*5-R,86),D=Math.sin(R*.28+g.n2(t/12,e/12)*2.4),B;w?B=D>.52?E<.78?_:p.tc_brown:D<-.58?E<.55?p.basalt:p.obsidian:E<.48?y:v:B=D>.42?E<.14?p.tc_orange:E<.82?_:p.tc_brown:D<-.45?E<.65?v:y:E<.54?_:E<.82?v:p.stone,r(t,R,e,B)}}}_vaultLush(t,e,i,n,s,o,h,f,l,a,r,c,d,u){let p=this.A,m=this.hw,g=this.noise3,_=p.glow_berries??p.vine,v=p.azalea_leaves??p.moss,y=p.tuff??p.stone,b=p.deepslate??p.basalt,w=p.dripstone??p.tc_brown,C=h==="lush_waterfall",M=o.d<m+3?i+15:i+11,O=(o.s%52+52)%52;if(O>=20&&O<=27&&s<.36){let X=Math.hypot((O-23.5)*.9,o.d*.32);X<3.2&&(c(t,n+1,e,p.glowstone),c(t,n,e,X<1.8?p.shroomlight:p.moss))}else a>.24&&l<.14&&(c(t,n-1,e,l<.05?v:p.moss),l<.04&&n>M+3&&c(t,n-2,e,p.moss));if(d&&u<=2){let X=o.d>m+1?C?.068:.052:C?.036:.026;if((a>-.15||o.d>m+3)&&l<X&&n>M+2){let R=Math.min(C?12:10,Math.max(2,n-M)),E=2+Math.floor(Math.pow(V(t,e,85),1.35)*R);for(let D=1;D<=E;D++)d(t,n-D,e,_,V(t,e+D,85),.38,1)}}if(o.d>=f&&o.d<=f+10){let X=C?34:62,R=(o.s%X+X)%X;if(R>=10&&R<=(C?15.2:13.8)&&o.d<=f+2.4){for(let E=i-5;E<=n-1;E++)r(t,E,e,p.water);o.d>=f+1.4&&(r(t,i-1,e,p.prismarine),r(t,i,e,p.clay))}else if(l<.44&&o.d>=f+2.4)for(let E=i-3;E<n;E++){let D=V(t*3+E,e*5-E,86),B=Math.sin(E*.34+g.n2(t/11,e/11)*2),Z;E<=i+2&&D<.62?Z=D<.34?p.clay:p.moss:B>.48?Z=D<.62?p.moss:D<.82?v:p.mossycobble:B<-.52?Z=D<.45?p.clay:w:Z=D<.42?y:D<.74?p.stone:b,r(t,E,e,Z)}}}_vaultAmethyst(t,e,i,n,s,o,h,f,l,a,r,c,d){let u=this.A,p=this.noise3,m=u.amethyst??u.coral_purple,g=u.amethyst_cluster,_=u.calcite??u.tc_white,v=u.tuff??u.stone,y=u.deepslate??u.basalt,b=(o.s%48+48)%48;if(b<2.2?(r(t,n-1,e,_),b<1.1&&f<.45&&r(t,n-2,e,f<.16?m:_)):l>.46&&f<.045&&c&&g!=null&&d<=2&&(r(t,n-1,e,_),c(t,n-2.3,e,g,f,.46,1.3)),o.d>=h&&o.d<=h+10){let w=(o.s%50+50)%50;if(w>=16&&w<=30&&o.d<=h+5.2){let C=i+10,M=w-23,O=o.d-(h+1.2);for(let X=i+1;X<=i+19;X++){let R=X-C,E=Math.hypot(M,R,O*.72);E>7.4||(E>6.1?a(t,X,e,V(t,X+e,88)<.65?u.basalt:u.obsidian):E>4.9?a(t,X,e,_):o.d>=h+2.2||E>3.7?a(t,X,e,m):c&&g!=null&&d<=2&&E>=2.8&&V(t+X,e,89)<.24&&c(t,X,e,g,f,.48,1.25))}}else if(f<.42&&o.d>=h+2.5)for(let C=i-3;C<n;C++){let M=V(t*3+C,e*5-C,86),X=p.n2((t+C*1.3)/9,(e-C*1.1)/9)>.64?M<.75?_:m:M<.42?y:M<.78?v:u.basalt;a(t,C,e,X)}}}buildStreet(t,e,i,n){let s=this.A,o=this.noise3;for(let h=e-1;h<=e+i;h++)for(let f=t-1;f<=t+i;f++){let l=this.track.near(f+.5,h+.5,!1),a=this.runoff(f+.5,h+.5);if(l.d>a+6.5)continue;let r=this.inTunnel(l.s),c=l.h,d=V(f,h,71);if(r){let u=Math.round(c)+10+Math.round(1.6*o.n2(f/7,h/7)+(l.d/(a+6.5))**2*-3.2),p=g=>V(f*3+g,h*5-g,72)<.18?s.cobble:V(f,h*7+g,73)<.12?s.gravel:s.stone,m=a+.6;if(l.d>=m){let g=l.d<m+1.2&&(l.s%18+18)%18<1.2;for(let _=Math.floor(c)-1;_<=u+2;_++)n(f,_,h,g&&_===Math.round(c)+4?s.glowstone:p(_))}n(f,u,h,p(u));for(let g=u+1;g<=u+3+Math.floor(d*2);g++)n(f,g,h,p(g));d>.6&&l.d>2&&n(f,u+4,h,s.grass);continue}}}trunkAt(t,e){let i=this.treeGrid,n=Math.floor(t/i),s=Math.floor(e/i),o=this.treeAtCell(n,s);if(!o||o.type==="bush"||o.type==="glow")return null;if(o.hs)return Math.abs(t-o.x)<=o.hs&&Math.abs(e-o.z)<=o.hs?o:null;let h=o.type==="giant"||o.type==="darkoak"||o.type==="pillar_p"||o.type==="dripstone_col"||o.type==="ruined_arch_pier"||o.type==="pillar"&&o.r>.55||o.type==="spire"||o.type==="spike"||o.type==="coral"||o.type==="stalagmite"?2:1,f=o.type==="spire"||o.type==="spike"||o.type==="coral"||o.type==="stalagmite"||o.type==="dripstone_col"||o.type==="ruined_arch_pier"?-1:0;return t>=o.x+f&&t<o.x+f+h+(f?1:0)&&e>=o.z+f&&e<o.z+f+h+(f?1:0)?o:null}surface(t,e,i){let n=this.track.near(t,e);i.d=n.d,i.s=n.s,i.lat=n.lat;let s=n.d>=this.hw-.14&&n.d<=this.hw+1.24&&(n.lat>=0?this.track.kerbP[n.i]:this.track.kerbM[n.i])===1;if(i.kerb=s?1:0,n.d<this.flat&&n.d<this.runoff(t,e))return i.y=n.h+(s?.08:0),i.path=n.d<this.hw,i.fluid=0,i.smooth=!0,i.grip=i.path?1:s?.9:Math.max(.84,this.B.offGrip),i.drag=i.path?0:s?.04:this.B.offDrag*.3,i;let o=this.column(Math.floor(t),Math.floor(e));i.y=o.h,i.path=!1,i.fluid=o.fluid,i.smooth=!!o.smooth;let h=this.A,f=this.B.offGrip,l=this.B.offDrag;return o.top===h.ice?(f=.22,l=.05):o.top===h.stone||o.top===h.basalt_top?(f=.8,l=.15):o.top===h.nether_sand&&(f=.5,l=1.4),i.grip=f,i.drag=l,i}obstacle(t,e,i){let n=Math.floor(t),s=Math.floor(e),o=this.track.near(t,e);if(o.d<this.flat&&o.d<this.runoff(t,e))return null;if(this.st==="shore"&&this.inTunnel(o.s)&&o.d<this.runoff(t,e)+6)return o.h+2;let h=this.column(n,s);if(h.h>i+1.1)return h.h;let f=this.decorAt(n,s);if(f&&i+.5>f.y&&i<f.y+f.top)return f.y+f.top;let l=this.structGrid,a=this.structAt(Math.floor(t/l),Math.floor(e/l));if(a){let c=n-a.x,d=s-a.z,u=Math.floor(i+.4)-a.y;if(a.vox.has(We(c,u,d))||a.vox.has(We(c,u+1,d)))return i+1}let r=this.trunkAt(n,s);if(r){let c=r.type==="cactus"?r.y+2+Math.floor(r.r*3):r.hs?r.y+r.tall+6+(r.base||0):r.y+40;if(i+.5>r.y&&i<c)return c}return null}ceiling(t,e){let i=this.track;if(this.isCave){let s=i.near(t,e,!1),o=this.caveProfile(s.s),h=o.halfW;if(s.d<=h+4){let f=Tt(s.d/h,0,1),l=Math.round(s.h),a=Math.round(o.ceilH-(o.ceilH-18)*f*f+3.8*this.noise3.n2(t/18,e/18)+1.6*this.noise2.n2(t/7,e/7)),r=l+Math.max(18,a),c=o.sub;if(c==="ancient_city"||c==="ancient_viaducts"){let d=i.N,u=(s.s%d+d)%d;if(c==="ancient_city"&&(u>=38&&u<=49||u>=d-116&&u<=d-105))r=Math.min(r,l+16);else{let p=c==="ancient_viaducts"?42:58;(s.s%p+p)%p<3.5&&(r=Math.min(r,l+Math.max(17,Math.round(27-10*f*f))))}}return r-.5}return null}if(this.st==="shore"&&this.B.tunnel){let s=i.near(t,e,!1),o=this.runoff(t,e);if(this.inTunnel(s.s)&&s.d<=o+6.5)return Math.round(s.h)+10+Math.round(1.6*this.noise3.n2(t/7,e/7)+(s.d/(o+6.5))**2*-3.2)-.5}let n=i.cross;if(n&&Math.abs(t-n.x)<60&&Math.abs(e-n.z)<60){if(i.hint!=null){let o=i.N,h=Math.min(Math.abs(i.hint-n.iLow),o-Math.abs(i.hint-n.iLow));if(Math.min(Math.abs(i.hint-n.iUp),o-Math.abs(i.hint-n.iUp))<h)return null}if(i._nearWin(t,e,n.iLow,i.qa).d<=n.R+1.5){let o=i._nearWin(t,e,n.iUp,i.qb);if(o.d<=this.hw+1.6)return Math.floor(o.h-.35)-2}}return null}sunOcclusion(t,e,i,n){if(this.isCave)return 1;let s=0,o=this.track;if(this.st==="shore"&&this.B.tunnel){let f=o.near(t,i,!1),l=this.B.tunnel;if(f.d<=this.runoff(t,i)+6&&f.s>=l[0]-4&&f.s<=l[1]+4&&(s=tt(l[0]-4,l[0]+4,f.s)*(1-tt(l[1]-4,l[1]+4,f.s)),s>=.99))return 1}let h=o.cross;if(h&&Math.abs(t-h.x)<60&&Math.abs(i-h.z)<60&&o._nearWin(t,i,h.iLow,o.qa).d<=h.R+2){let l=o._nearWin(t,i,h.iUp,o.qb);l.d<=this.hw+2.5&&e<l.h-2&&(s=Math.max(s,.88))}if(n){let f=Array.isArray(n)?n[0]:n.x,l=Array.isArray(n)?n[1]:n.y,a=Array.isArray(n)?n[2]:n.z,r=Math.hypot(f,l,a);if(r>1e-5&&(f/=r,l/=r,a/=r),l<=.02)return 1;let c=this.treeGrid,d=[10,26,62,135];for(let u=0;u<4;u++){let p=d[u],m=t+f*p,g=e+l*p,_=i+a*p,v=this.column(Math.floor(m),Math.floor(_));if(v.h>g-1.5&&(s=Math.max(s,Tt((v.h-g+1.5)*.35,0,1)),s>=.99))return 1;if(u<2&&s<.78){let y=this.treeAtCell(Math.floor(m/c),Math.floor(_/c));if(y){let b=this.treeProxy(y);if(b){let w=(b.rad+1.3)*(b.rad+1.3),C=m-y.x,M=_-y.z;C*C+M*M<=w&&g>=y.y+b.y0-1.2&&g<=y.y+b.y1+1.2&&(s=Math.max(s,.76))}}}}}return this.under&&(s=Math.max(s,.28)),Tt(s,0,1)}update(t,e,i,n,s=1,o=null){this.backdropMesh&&Math.hypot(t-this._backdropX,e-this._backdropZ)>4&&(this._backdropX=t,this._backdropZ=e,this.backdropMesh.position.x=t,this.backdropMesh.position.z=e,this.backdropMesh.updateMatrix());let h=!1;if(this._prevCx!==null){let R=t-this._prevCx,E=e-this._prevCz,D=Math.hypot(R,E);if(D>.15&&D<60){let B=R/D,Z=E/D;this._fwdX=this._fwdX*.68+B*.32,this._fwdZ=this._fwdZ*.68+Z*.32;let ot=Math.hypot(this._fwdX,this._fwdZ)||1;this._fwdX/=ot,this._fwdZ/=ot,h=!0}}this._prevCx=t,this._prevCz=e;let f=this._fwdX,l=this._fwdZ,a=Math.hypot(t-this._lastUpdateX,e-this._lastUpdateZ),r=this.want&&n===this._lastUpdateRange&&s===this._lastUpdateDetail;if(i<20&&r&&a<2){if(this._uploadQueue.length>0&&(this._drainUploads(this.uploadBudgetMs,this.maxUploadsPerFrame),this._updateShadowCasters(t,e)),this._uploadQueue.length===0&&this.inflight.size===0&&this._lastPending===0)return 0;if(this.pool&&this.pool.ok){let R=this._uploadQueue.length+this.inflight.size;return this._lastPending=R,R}}this._lastUpdateX=t,this._lastUpdateZ=e,this._lastUpdateRange=n,this._lastUpdateDetail=s;let c=this._lookPath;if(c.length=0,c.push([t,e]),o&&o.length)for(let R=0;R<o.length;R++)c.push(o[R]);let d=this.track,u=d.near(t,e,!1);if(u.d<90){let R=d.N,E=u.i,D=f*d.TX[E]+l*d.TZ[E]>=-.15?1:-1,B=[55,130,220,320,420];for(let Z=0;Z<B.length;Z++){let ot=((E+D*B[Z])%R+R)%R;c.push([d.X[ot],d.Z[ot]])}}else h&&(c.push([t+f*90,e+l*90]),c.push([t+f*210,e+l*210]),c.push([t+f*340,e+l*340]));let p=this._want;p.clear(),this.want=p;let m=512,g=Math.floor((t-n)/m),_=Math.floor((t+n)/m),v=Math.floor((e-n)/m),y=Math.floor((e+n)/m),b=(R,E,D)=>{let B=D*.5,Z=R+B,ot=E+B,ct=Math.max(0,Math.abs(t-Z)-B),K=Math.max(0,Math.abs(e-ot)-B),dt=Math.hypot(ct,K);if(dt>n)return;let bt=dt;for(let Pt=0;Pt+1<c.length;Pt++){let Ft=c[Pt][0],Ut=c[Pt][1],At=c[Pt+1][0]-Ft,z=c[Pt+1][1]-Ut,N=At*At+z*z,F=N>1?Tt(((Z-Ft)*At+(ot-Ut)*z)/N,0,1):0,W=Math.max(0,Math.abs(Ft+At*F-Z)-B),U=Math.max(0,Math.abs(Ut+z*F-ot)-B),Y=Math.hypot(W,U);Y<bt&&(bt=Y)}let Et=Math.min(dt,bt*1.25),Lt=D/ie,ae=Lt>=16?1.48:Lt>=8?1.24:Lt>=4?1.08:.9,oe=d.near(Z,ot,!1),et=oe.d>1e8?1e9:Math.max(0,oe.d-D*.71),it=this.noCorridor||Lt>=16||et<(Lt>=8?D*3.8+180:Lt>=4?D*2.8+90:D*2.2+45);if(Lt>1&&Et<D*ae*s&&it){b(R,E,B),b(R+B,E,B),b(R,E+B,B),b(R+B,E+B,B);return}let at=Z-t,xt=ot-e,Ct=Math.hypot(at,xt)||1,$=(at*f+xt*l)/Ct,Rt=$>.35?.55:$>-.15?.95:1.55,_t=$<-.25&&dt>64?190:0,zt=Math.min(dt*Rt,bt*.55)+_t+Lt*4.5;p.set(R+","+E+","+Lt,{ox:R,oz:E,S:Lt,dist:zt})};for(let R=g;R<=_;R++)for(let E=v;E<=y;E++)b(R*m,E*m,m);let w=i>=20?i*.65:this.uploadBudgetMs,C=i>=20?28:this.maxUploadsPerFrame;this._drainUploads(w,C);let M=this._todo;M.length=0;for(let[R,E]of p)this.tiles.has(R)||M.push([R,E]);M.sort((R,E)=>R[1].dist-E[1].dist);let O;if(this.pool&&this.pool.ok){if(typeof this.pool.syncQueue=="function")this.pool.syncQueue(this,M);else for(let[R,E]of M)if(!this.inflight.has(R)){if(!this.pool.request(this,R,E.ox,E.oz,E.S))break;this.inflight.add(R)}O=M.length+this._uploadQueue.length}else{let R=performance.now(),E=0;for(let[D,B]of M){if(E>0&&performance.now()-R>i)break;this.tiles.set(D,this.buildTile(B.ox,B.oz,B.S)),E++}O=M.length-E}let X=M.length;for(let[R,E]of this.tiles){if(p.has(R))continue;let D=E.ox,B=E.oz,Z=E.S*ie,ot=!0;for(let ct=0;ct<X;ct++){let K=M[ct][1];if(K.ox<D+Z&&K.ox+K.S*ie>D&&K.oz<B+Z&&K.oz+K.S*ie>B){ot=!1;break}}ot&&(this.disposeTile(E),this.tiles.delete(R))}return this._updateShadowCasters(t,e),this._lastPending=O,O}_updateShadowCasters(t,e){let i=Nt.uShadowCenter&&Nt.uShadowCenter.value,n=Nt.uShadowRadius&&Nt.uShadowRadius.value>20?Nt.uShadowRadius.value:185,s=i?i.x:t+this._fwdX*65,o=i?i.z:e+this._fwdZ*65;for(let h of this.tiles.values()){let f=h.S*ie*.5,l=h.ox+f,a=h.oz+f,r=f*1.45+14,c=n+r,d=l-s,u=a-o,p=h.S<=2&&d*d+u*u<=c*c,m=h.meshes;for(let g=0;g<m.length;g++){let _=m[g];_.userData&&_.userData.canCast&&(_.castShadow=p)}}}getStats(){let t={1:0,2:0,4:0,8:0,16:0},e=0,i=0;for(let n of this.tiles.values()){t[n.S]=(t[n.S]||0)+1;for(let s=0;s<n.meshes.length;s++)i++,n.meshes[s].castShadow&&e++}return{tiles:this.tiles.size,inflight:this.inflight.size,uploadQueue:this._uploadQueue.length,lods:t,shadowCasters:e,totalMeshes:i}}disposeTile(t){for(let e of t.meshes)this.group.remove(e),e.geometry.dispose()}_drainUploads(t=this.uploadBudgetMs,e=this.maxUploadsPerFrame){let i=this._uploadQueue;if(!i.length)return 0;let n=this.want,s=this.tiles,o=0;for(let a=0;a<i.length;a++){let r=i[a];!s.has(r.k)&&(!n||n.has(r.k))&&(i[o++]=r)}if(i.length=o,!o)return 0;o>1&&n&&i.sort((a,r)=>{let c=n.get(a.k),d=n.get(r.k);return(c?c.dist:1e9)-(d?d.dist:1e9)});let h=performance.now(),f=0,l=0;for(;l<i.length&&f<e&&!(f>0&&performance.now()-h>t);){let a=i[l++];s.has(a.k)||n&&!n.has(a.k)||(s.set(a.k,this.meshesFrom(a.parts,a.ox,a.oz,a.S)),f++)}return l>0&&i.splice(0,l),f}receive(t,e,i,n,s){this.inflight.delete(t),!(this.tiles.has(t)||this.want&&!this.want.has(t))&&(this._uploadQueue.push({k:t,ox:e,oz:i,S:n,parts:s}),this._preloadCb&&this._preloadCb())}preloadTrackTiles(t=null,e={},i,n){let s=performance.now(),o=typeof t=="function"?t:null,h=e&&typeof e=="object"?e:{},f=null,l=null;typeof t=="number"&&typeof e=="number"?(f=t,l=e,h={range:i,detail:n}):t&&typeof t=="object"&&(h=t);let a=this.track,r=a.N,c=h.range??720,d=h.detail??1,u=h.lookDist??680,p=h.timeoutMs??2e3,m=h.startS??r-30,g=(Math.round(m)%r+r)%r,_=f??a.X[g],v=l??a.Z[g],y=[];for(let M=32;M<=u;M+=44){let O=(g+M)%r;y.push([a.X[O],a.Z[O]])}this.update(_,v,22,c,d,y);let b=this.want?this.want.size:0,w=()=>{if(!this.want)return 0;let M=0;for(let O of this.want.keys())this.tiles.has(O)&&M++;return M},C=w();return o&&o(C,b),C>=b||b===0?Promise.resolve({done:C,total:b,ms:performance.now()-s}):new Promise(M=>{let O=!1,X=()=>{if(O)return;O=!0,this._preloadCb=null,this._drainUploads(32,96);let E=w();o&&o(E,b),M({done:E,total:b,ms:performance.now()-s})},R=()=>{if(O)return;this.update(_,v,22,c,d,y);let E=w();if(o&&o(E,b),E>=b||performance.now()-s>=p){X();return}typeof requestAnimationFrame=="function"?requestAnimationFrame(R):setTimeout(R,6)};this._preloadCb=()=>{if(O)return;if(this._drainUploads(10,16),this.pool&&this.pool.ok&&this.want){for(let[D,B]of this.want)if(!(this.tiles.has(D)||this.inflight.has(D))){if(!this.pool.request(this,D,B.ox,B.oz,B.S))break;this.inflight.add(D)}}let E=w();o&&o(E,b),E>=b&&X()},R()})}buildTile(t,e,i){return this.meshesFrom(this.buildTileData(t,e,i),t,e,i)}meshesFrom(t,e,i,n){let s=[];for(let o of t){let h=new _e(Ue.toGeometry(o.a),this.mats[o.kind]);h.position.set(e,0,i),h.userData.canCast=!!o.cast,h.castShadow=!!o.cast,h.receiveShadow=o.kind!=="lava",h.matrixAutoUpdate=!1,h.updateMatrix(),this.group.add(h),s.push(h)}return{meshes:s,S:n,ox:e,oz:i}}buildTileData(t,e,i){let n=this.A,s=ie,o=s+2,h=s+1,f=this._tileBufs,{hg:l,top:a,sideTop:r,sub:c,deep:d,fl:u,sm:p,band:m,dd:g,ch:_,fmask:v,tmask:y,hillSh:b}=f,w=!1,C=i>1?i>>1:0,M=i>=4?i>>2:0,O=this.hw+i*.85+1.4,X=this.B.base+12;for(let z=0;z<o;z++)for(let N=0;N<o;N++){let F=t+(N-1)*i+C,W=e+(z-1)*i+C,U=this.column(F,W),Y=z*o+N,T=U.h,I=U.top,P=U.sideTop,A=U.sub;if(i>=2&&!U.smooth&&U.d<O){let L=this.track.near(F+.5,W+.5,!1);L.d<O&&T>L.h-.18&&(T=Math.min(T,L.h-.18))}else if(i>=4&&!U.smooth&&!U.fluid&&U.d>O+10&&T>X){let L=this.terrainRaw(F+M,W+M,U.d),S=this.terrainRaw(F-M,W+M,U.d),H=L>S?L>T?L:T:S>T?S:T;H>T+1.2&&(T=Math.round(T*.35+H*.65),(this.st==="peaks"&&T>this.B.base+55||this.st==="taiga"&&T>this.B.base+95||(this.st==="cherry"||this.st==="meadow")&&T>this.B.base+110)&&(I=n.snow,P=n.snow_side))}l[Y]=T,a[Y]=I,r[Y]=P,c[Y]=A,d[Y]=U.deep,u[Y]=U.fluid,p[Y]=U.smooth,m[Y]=U.band,g[Y]=U.d,U.smooth&&(w=!0)}for(let z=1;z<=s;z++)for(let N=1;N<=s;N++){let F=z*o+N;if(p[F]||a[F]===n.ice||u[F])continue;let W=l[F];Math.max(Math.abs(W-l[F-1]),Math.abs(W-l[F+1]),Math.abs(W-l[F-o]),Math.abs(W-l[F+o]))/i>=2.5&&a[F]!==n.snow&&(a[F]=this.cliff,r[F]=this.cliff,c[F]=this.cliff)}if(w)for(let z=0;z<h;z++)for(let N=0;N<h;N++){let F=this.track.near(t+N*i,e+z*i,!1);_[z*h+N]=F.d<1e8?F.h:0}let R=this.st!=="nether",E=this._geoSolid;E.reset(R);let D=this._geoCeil;D.reset(R);let B=this._geoPlant;B.reset(R);let Z=this._geoWater;Z.reset(!1);let ot=this._geoLava;ot.reset(!1);let ct=this.aoStrength,K=[1,1-.16*ct,1-.3*ct,Math.max(.54,1-.44*ct)],dt=[1,1-.1*ct,1-.2*ct,Math.max(.66,1-.3*ct)],bt=this._faceShade,Et=[n.tc_orange,n.tc_white,n.tc_red,n.tc_yellow,n.tc_orange,n.tc_brown,n.tc_lgray,n.tc_red],Lt=i>=8?Math.max(6,i*.75):4,ae=!1,oe=!1,et=!1;v.fill(0),y.fill(0);let it=[1,.9,.8,.71];if(i>=4&&!this.isCave){let z=Math.round(this._sunStepX),N=Math.round(this._sunStepZ),F=Math.round(this._sunStepX*2.5),W=Math.round(this._sunStepZ*2.5),U=Math.round(this._sunStepX*5),Y=Math.round(this._sunStepZ*5),T=i*this._sunTan*.95,I=i*2.5*this._sunTan*.95,P=i*5*this._sunTan*.95;for(let A=1;A<=s;A++)for(let L=1;L<=s;L++){let S=A*o+L,H=l[S];if(p[S]||u[S]){b[(A-1)*s+(L-1)]=0;continue}let G=0,q=Tt(L+z,0,o-1),st=Tt(A+N,0,o-1),ht=l[st*o+q]-(H+T);ht>0&&(G+=ht/(i*.75+2.5));let nt=Tt(L+F,0,o-1),J=Tt(A+W,0,o-1),ut=l[J*o+nt]-(H+I);ut>0&&(G+=ut/(i*1.4+4)*.85);let lt=Tt(L+U,0,o-1),rt=Tt(A+Y,0,o-1),Q=l[rt*o+lt]-(H+P);Q>0&&(G+=Q/(i*2.4+6)*.7);let ft=G>1.35?3:G>.65?2:G>.2?1:0;b[(A-1)*s+(L-1)]=ft}}else b.fill(0);let at=Math.max(.55,.55*i);for(let z=1;z<=s;z++)for(let N=1;N<=s;N++){let F=z*o+N,W=l[F],U=(N-1)*i,Y=(z-1)*i,T=U+i,I=Y+i,P=t+U,A=e+Y,L=0,S=0,H=0,G=0;if(p[F]){L=_[(z-1)*h+N-1],S=_[(z-1)*h+N],H=_[z*h+N],G=_[z*h+N-1],Math.abs(L-W)>at&&(L=W),Math.abs(S-W)>at&&(S=W),Math.abs(H-W)>at&&(H=W),Math.abs(G-W)>at&&(G=W);let q=g[F]<this.hw-.15?.08:g[F]<this.hw+1.15?.035:0;q>0&&(L-=q,S-=q,H-=q,G-=q),E.topH(U,Y,T,I,L,S,H,G,a[F],P,A)}else if(i>=8)y[(z-1)*s+(N-1)]=1,et=!0;else{let q=W+.5,st=l[F-1]>q?1:0,ht=l[F+1]>q?1:0,nt=l[F-o]>q?1:0,J=l[F+o]>q?1:0,ut=l[F-o-1]>q?1:0,lt=l[F-o+1]>q?1:0,rt=l[F+o+1]>q?1:0,Q=l[F+o-1]>q?1:0;st|ht|nt|J|ut|lt|rt|Q?E.top(U,Y,T,I,W,a[F],K[st&&nt?3:st+nt+ut],K[ht&&nt?3:ht+nt+lt],K[ht&&J?3:ht+J+rt],K[st&&J?3:st+J+Q],P,A):(y[(z-1)*s+(N-1)]=1,et=!0)}for(let q=0;q<4;q++){let st=q===0?1:q===1?-1:0,ht=q===2?1:q===3?-1:0,nt=(z+ht)*o+N+st,J=l[nt],ut=W,lt=!1;if(p[F])if(p[nt]){if(W-J<=.45)continue;ut=W,J=J-.6,lt=!0}else ut=Math.min(q===0?S:q===1?L:q===2?G:L,q===0?H:q===1?G:q===2?H:S);else p[nt]&&(J-=.4);let rt=N+st===0||N+st===o-1||z+ht===0||z+ht===o-1;if(rt&&(J=Math.min(J,ut)-Lt),J>=ut-(i>=8&&!rt?.75:.001))continue;let Q=ut,ft=bt[q];if(lt){E.side(q,U,Y,T,I,J,Q,this.st==="nether"?n.nether_brick:n.stone_brick,ft*.86,P,A,ft*.84,ft,ft,ft*.84);continue}if(i>=8){let Ht=Q-J,Yt=(.96+.06*V(P,A,53))*it[b[(z-1)*s+(N-1)]],Vt=ft*.82*Yt,Jt=Math.min(1,ft*1.01*Yt);if(m[F]&&Ht>=6){let xe=Math.floor((J+Q)*.5),ti=Et[(Math.floor(Q/3)%8+8)%8],ei=Et[(Math.floor(xe/3)%8+8)%8];E.side(q,U,Y,T,I,xe,Q,ti,Vt,P,A,Vt,Jt,Jt,Vt),E.side(q,U,Y,T,I,J,xe,ei,Vt*.94,P,A,Vt*.94,Vt,Vt,Vt*.94)}else if(Ht>=4&&r[F]!==c[F]){let xe=Math.max(J,Q-2);E.side(q,U,Y,T,I,xe,Q,r[F],Jt*.95,P,A,Jt*.95,Jt,Jt,Jt*.95),E.side(q,U,Y,T,I,J,xe,c[F],Vt,P,A,Vt,Jt*.95,Jt*.95,Vt)}else E.side(q,U,Y,T,I,J,Q,Ht<=2?r[F]:m[F]?n.tc_orange:c[F],Vt,P,A,Vt,Jt,Jt,Vt);continue}let mt=q<2?0:q===2?-1:1,gt=q<2?q===0?1:-1:0,Wt=l[(z+ht-gt)*o+N+st-mt],Xt=l[(z+ht+gt)*o+N+st+mt],Bt=i>=4?ft*it[b[(z-1)*s+(N-1)]]:ft,kt=Wt>Q-.5?1:0,Mt=Xt>Q-.5?1:0,wt=Bt*(kt?K[1]:1),St=Bt*(Mt?K[1]:1),Dt=(Ht,Yt,Vt)=>{if(Yt-Ht<=.001)return;let Jt=Ht<=J+.01,xe=Jt?Bt*K[Wt>Ht+.4?2:1]:Bt*(Wt>Ht+.4?K[1]:1),ti=Jt?Bt*K[Xt>Ht+.4?2:1]:Bt*(Xt>Ht+.4?K[1]:1),ei=Yt>=Q-.01?wt:Bt*(Wt>Yt-.4?K[1]:1),Qs=Yt>=Q-.01?St:Bt*(Xt>Yt-.4?K[1]:1);E.side(q,U,Y,T,I,Ht,Yt,Vt,xe,P,A,xe,ei,Qs,ti)};if(i>=4)if(m[F]&&Q-J>=4){Dt(Math.max(J,Q-1.5),Q,r[F]);let Ht=Math.max(2,Math.floor((Q-J)/3));for(let Yt=Math.floor(Q-1.5);Yt>J;Yt-=Ht){let Vt=Math.max(J,Yt-Ht);Dt(Vt,Yt,Et[(Math.floor(Yt/2)%8+8)%8])}}else Q-J>=3&&r[F]!==c[F]?(Dt(Math.max(J,Q-1.5),Q,r[F]),Dt(J,Math.max(J,Q-1.5),c[F])):Dt(J,Q,Q-J<=1.5?r[F]:m[F]?n.tc_orange:c[F]);else if(m[F]){Dt(Math.max(J,Q-1),Q,r[F]);for(let Ht=Math.floor(Q)-1;Ht>=Math.floor(J);Ht-=1){let Yt=Math.max(J,Ht),Vt=Math.min(Q-1,Ht+1);if(Vt>Yt){let Jt=this.st==="badlands"&&V(P,A+Ht*11,79)<.03?n.coral_yellow:Et[(Math.floor(Ht/2)%8+8)%8];Dt(Yt,Vt,Jt)}}}else Dt(Math.max(J,Q-1),Q,r[F]),Dt(Math.max(J,Q-4),Q-1,c[F]),Dt(J,Q-4,d[F])}if(u[F]===1&&this.water>W?(v[(z-1)*s+(N-1)]=1,ae=!0):u[F]===2&&this.lava>W&&(v[(z-1)*s+(N-1)]=2,oe=!0),i===1&&(!u[F]||u[F]===1&&this.st==="shore")&&!p[F]){let q=this.plantFor(P,A,a[F],W);if(q>=0)if(q===n.pointed_dripstone_up){let st=1.2+V(P,A,79)*1.9;B.crossScaled(U+.5,W,Y+.5,q,V(P,A,77),.48,st,.84,1)}else if(q===n.amethyst_cluster){let st=.95+V(P,A,79)*.85;B.crossScaled(U+.5,W,Y+.5,q,V(P,A,77),.46,st,.9,1)}else B.cross(U+.5,W,Y+.5,q,V(P,A,77));else if(q===-2){let st=3+Math.floor(V(P,A,78)*5);for(let ht=0;ht<st;ht++)B.cross(U+.5,W+ht,Y+.5,n.p_papyrus,V(P,A,77))}else if(q===-3){let st=6+Math.floor(V(P,A,78)*14);for(let ht=0;ht<st;ht++)B.cross(U+.5,W+ht,Y+.5,n.p_kelp,V(P,A,77))}}i===1&&u[F]===1&&(this.st==="jungle"||this.st==="taiga")&&V(P,A,91)<.045*this.floraDensity&&B.top(U,Y,T,I,this.water-.09,n.waterlily,1,1,1,1,P,A)}if(et)for(let z=0;z<s;z++)for(let N=0;N<s;N++){if(!y[z*s+N])continue;let F=(z+1)*o+(N+1),W=l[F],U=a[F],Y=b[z*s+N],T=1;for(;N+T<s&&y[z*s+N+T];){let G=(z+1)*o+(N+T+1);if(l[G]!==W||a[G]!==U||b[z*s+N+T]!==Y)break;T++}let I=1;t:for(;z+I<s;){let G=(z+I)*s+N,q=(z+I+1)*o+(N+1);for(let st=0;st<T;st++)if(!y[G+st]||l[q+st]!==W||a[q+st]!==U||b[G+st]!==Y)break t;I++}for(let G=0;G<I;G++){let q=(z+G)*s+N;for(let st=0;st<T;st++)y[q+st]=0}let P=N*i,A=z*i,L=(N+T)*i,S=(z+I)*i,H=i>=4?it[Y]*(.96+.055*V(t+P,e+A,51)):1;E.top(P,A,L,S,W,U,H,H,H,H,t+P,e+A)}if(ae||oe)for(let z=0;z<s;z++)for(let N=0;N<s;N++){let F=v[z*s+N];if(!F)continue;let W=1;for(;N+W<s&&v[z*s+N+W]===F;)W++;let U=1;t:for(;z+U<s;){let A=(z+U)*s+N;for(let L=0;L<W;L++)if(v[A+L]!==F)break t;U++}for(let A=0;A<U;A++){let L=(z+A)*s+N;for(let S=0;S<W;S++)v[L+S]=0}let Y=N*i,T=z*i,I=(N+W)*i,P=(z+U)*i;F===1?Z.flat(Y,T,I,P,this.water-.12):ot.top(Y,T,I,P,this.lava-.12,n.lava,1,1,1,1,t+Y,e+T)}let xt=this.treeGrid,Ct=7,$=s*i,Rt=Math.floor((t-Ct)/xt),_t=Math.floor((t+$+Ct)/xt),zt=Math.floor((e-Ct)/xt),Pt=Math.floor((e+$+Ct)/xt);if(i<=this.voxTreeMaxS){let z=this._voxMap;z.clear();let N=(A,L,S,H,G=!1,q=!1,st=!1)=>{let ht=A-t,nt=S-e;if(ht<-1||nt<-1||ht>$||nt>$||L<0||L>255)return;let J=L<<16|nt+1<<8|ht+1,ut=z.get(J);ut!==void 0&&!(ut&256)&&G||z.set(J,H|(G?256:0)|(q?512:0)|(st?1024:0))},F=(A,L,S,H,G=!1)=>N(A,L,S,H,G,!1,!0),W=(A,L,S,H,G=!1,q=!1)=>{let st=A-t,ht=S-e;if(st<-1||ht<-1||st>$||ht>$||L<0||L>255)return;let nt=Tt(Math.floor(st/i)+1,0,o-1),ut=Tt(Math.floor(ht/i)+1,0,o-1)*o+nt;g[ut]<this.hw+1.1&&L>=l[ut]-.5&&L<l[ut]+5||N(A,L,S,H,G,q)},U=(A,L,S,H,G=.25,q=.45,st=1)=>{let ht=A-t,nt=S-e;ht<0||nt<0||ht>=$||nt>=$||L<0||L>255||B.crossScaled(ht+.5,L,nt+.5,H,G,q,st,.88,1)};for(let A=zt;A<=Pt;A++)for(let L=Rt;L<=_t;L++){let S=this.treeAtCell(L,A);S&&this.buildTree(S,W,U)}for(let A=Math.floor((e-4)/ve);A<=Math.floor((e+$+4)/ve);A++)for(let L=Math.floor((t-4)/ve);L<=Math.floor((t+$+4)/ve);L++){let S=this.decorAtCell(L,A);S&&(i>=2&&(S.type==="shrub"||S.type==="berry"||S.type==="bones"||S.type==="drift"||S.type==="hay")||this.buildDecor(S,W,U))}let Y=(A,L)=>{let S=Tt(Math.floor(A/i)+1,0,o-1),H=Tt(Math.floor(L/i)+1,0,o-1);return l[H*o+S]};this.st==="shore"&&this.buildStreet(t,e,$,N),this.isCave&&this.buildCaveVault(t,e,$,N,F,U,i),this.track.cross&&this.buildBridge(t,e,$,N);let T={[n.leaves]:n.leaves_o,[n.jungleleaves]:n.jungleleaves_o,[n.pine_needles]:n.pine_needles_o,[n.aspen_leaves]:n.aspen_leaves_o,[n.acacia_leaves]:n.acacia_leaves_o,[n.cherry_leaves]:n.cherry_leaves_o,[n.darkoak_leaves]:n.darkoak_leaves_o},I=(A,L,S)=>L<0||L<Y(A,S)-.01?1:A<-1||S<-1||A>$||S>$||L>255?0:z.get(L<<16|S+1<<8|A+1)!==void 0?1:0,P=(A,L,S,H)=>H[A&&L?3:A+L+S];for(let[A,L]of z){let S=(A&255)-1,H=(A>>8&255)-1,G=A>>16;if(S<0||H<0||S>=$||H>=$||G<Y(S,H)-.01)continue;let q=L&255,st=!!(L&256),ht=L&1024?D:E;st&&i>1&&(q=T[q]??q);let nt=st?dt:K;for(let J=0;J<6;J++){let ut=S+(J===0?1:J===1?-1:0),lt=G+(J===4?1:J===5?-1:0),rt=H+(J===2?1:J===3?-1:0),Q=z.get(lt<<16|rt+1<<8|ut+1);if(Q!==void 0&&(!(Q&256)||st)||lt<Y(ut,rt)-.01)continue;let ft=q;J>=4&&!st&&(q===n.tree?ft=n.tree_top:q===n.jungletree?ft=n.jungletree_top:q===n.pine?ft=n.pine_top:q===n.aspen?ft=n.aspen_top:q===n.cherry_log?ft=n.cherry_log_top:q===n.darkoak?ft=n.darkoak_top:q===n.mush_stem?ft=n.mush_stem:q===n.crimson_stem||q===n.warped_stem?ft=q:q===n.acacia?ft=n.acacia_top:q===n.cactus?ft=n.cactus_top:q===n.basalt&&(ft=n.basalt_top));let mt=st?(J===5?.78:J===4?1:.94)*(.94+.1*V(t+S+G*3,e+H-G*5,97)):bt[J];if(i>=2){ht.cubeAO(J,S,G,H,ft,mt,mt,mt,mt,t,e);continue}let gt,Wt,Xt,Bt;if(J===0){let kt=I(ut,G-1,H),Mt=I(ut,G+1,H),wt=I(ut,G,H-1),St=I(ut,G,H+1);gt=mt*P(kt,wt,I(ut,G-1,H-1),nt),Wt=mt*P(Mt,wt,I(ut,G+1,H-1),nt),Xt=mt*P(Mt,St,I(ut,G+1,H+1),nt),Bt=mt*P(kt,St,I(ut,G-1,H+1),nt)}else if(J===1){let kt=I(ut,G-1,H),Mt=I(ut,G+1,H),wt=I(ut,G,H-1),St=I(ut,G,H+1);gt=mt*P(kt,St,I(ut,G-1,H+1),nt),Wt=mt*P(Mt,St,I(ut,G+1,H+1),nt),Xt=mt*P(Mt,wt,I(ut,G+1,H-1),nt),Bt=mt*P(kt,wt,I(ut,G-1,H-1),nt)}else if(J===2){let kt=I(S-1,G,rt),Mt=I(S+1,G,rt),wt=I(S,G-1,rt),St=I(S,G+1,rt);gt=mt*P(Mt,wt,I(S+1,G-1,rt),nt),Wt=mt*P(Mt,St,I(S+1,G+1,rt),nt),Xt=mt*P(kt,St,I(S-1,G+1,rt),nt),Bt=mt*P(kt,wt,I(S-1,G-1,rt),nt)}else if(J===3){let kt=I(S-1,G,rt),Mt=I(S+1,G,rt),wt=I(S,G-1,rt),St=I(S,G+1,rt);gt=mt*P(kt,wt,I(S-1,G-1,rt),nt),Wt=mt*P(kt,St,I(S-1,G+1,rt),nt),Xt=mt*P(Mt,St,I(S+1,G+1,rt),nt),Bt=mt*P(Mt,wt,I(S+1,G-1,rt),nt)}else if(J===4){let kt=I(S-1,lt,H),Mt=I(S+1,lt,H),wt=I(S,lt,H-1),St=I(S,lt,H+1);gt=mt*P(kt,wt,I(S-1,lt,H-1),nt),Wt=mt*P(kt,St,I(S-1,lt,H+1),nt),Xt=mt*P(Mt,St,I(S+1,lt,H+1),nt),Bt=mt*P(Mt,wt,I(S+1,lt,H-1),nt)}else{let kt=I(S-1,lt,H),Mt=I(S+1,lt,H),wt=I(S,lt,H-1),St=I(S,lt,H+1);gt=mt*P(kt,wt,I(S-1,lt,H-1),nt),Wt=mt*P(Mt,wt,I(S+1,lt,H-1),nt),Xt=mt*P(Mt,St,I(S+1,lt,H+1),nt),Bt=mt*P(kt,St,I(S-1,lt,H+1),nt)}ht.cubeAO(J,S,G,H,ft,gt,Wt,Xt,Bt,t,e)}}}else{if(i===2)for(let F=Math.floor(e/ve);F<=Math.floor((e+$)/ve);F++)for(let W=Math.floor(t/ve);W<=Math.floor((t+$)/ve);W++){let U=this.decorAtCell(W,F);if(!U||U.type!=="rock")continue;let Y=U.x-t,T=U.z-e;Y<0||T<0||Y>=$||T>=$||E.box(Y+.5-U.rad,U.y,T+.5-U.rad,Y+.5+U.rad,U.y+U.rad+.6,T+.5+U.rad,this.st==="arctic"?n.snow:this.st==="desert"?n.desert_stone:this.st==="nether"?n.netherrack:this.st==="deepdark"?n.tuff??n.basalt:this.st==="plains"?n.dry_grass:this.st==="badlands"?n.tc_orange:this.st==="ocean"||this.st==="shore"||this.st==="peaks"?n.stone:n.mossycobble,.85,t,e)}if(this.isCave&&i<=8){let F=n.deepslate??n.basalt,W=n.tuff??n.stone,U=n.dripstone??n.tc_brown,Y=n.sculk??n.dark_prismarine,T=n.calcite??n.tc_white;for(let I=1;I<=s;I++)for(let P=1;P<=s;P++){let A=I*o+P;if(g[A]>52)continue;let L=(P-1)*i,S=(I-1)*i,H=L+i,G=S+i,q=t+L,st=e+S,ht=this.track.near(q+i*.5,st+i*.5,!1),nt=this.caveProfile(ht.s);if(g[A]>nt.halfW+4)continue;let J=Tt(g[A]/nt.halfW,0,1),ut=ht.h+nt.ceilH-16*J*J,lt=nt.sub,rt=V(q,st,87),Q;lt==="ancient_city"||lt==="ancient_viaducts"?Q=rt<.22?Y:F:lt==="dripstone_cathedral"||lt==="lava_dripstone"?Q=rt<.56?U:rt<.8?W:F:lt==="amethyst_geode"?Q=rt<.16?T:rt<.55?F:W:Q=rt<.42?n.moss:rt<.72?W:F,D.bottom(L,S,H,G,ut,Q,.78,q,st)}}let z=i>=16?.075:i>=8?.22:1,N=i>=16?2:1;for(let F=zt;F<=Pt;F+=N)for(let W=Rt;W<=_t;W+=N){if(i>=8&&V(W,F,404)>z)continue;let U=this.treeAtCell(W,F);if(!U||i>=8&&(U.type==="bush"||U.type==="cbush"||U.type==="cactus"||U.type==="glow"||U.type==="deadbush"))continue;let Y=i>=16?1.85:i>=8?1.38:1,T=U.x-t,I=U.z-e;if(T<0||I<0||T>=$||I>=$)continue;let P=this.treeProxy(U);if(!P)continue;P.solid||(P.rad*=Y);let A=.86+.1*V(W,F,409);if(i>=8)if(P.cone&&i===8){let L=P.y1-P.y0;E.boxNoBottom(T+.5-P.rad,U.y+P.y0,I+.5-P.rad,T+.5+P.rad,U.y+P.y0+L*.55,I+.5+P.rad,P.tile,A,t,e),E.boxNoBottom(T+.5-P.rad*.52,U.y+P.y0+L*.55,I+.5-P.rad*.52,T+.5+P.rad*.52,U.y+P.y1,I+.5+P.rad*.52,P.tile,A*1.04,t,e)}else E.boxNoBottom(T+.5-P.rad,U.y+P.y0*.5,I+.5-P.rad,T+.5+P.rad,U.y+P.y1,I+.5+P.rad,P.tile,A,t,e);else if(P.trunk&&P.y0>0&&E.boxNoBottom(T+.5-.5,U.y,I,T+1,U.y+P.y0,I+1,P.trunk,.9,t,e),P.cone){let S=P.y1-P.y0;for(let H=0;H<2;H++){let G=P.rad*(1-H/2)+.5;E.boxNoBottom(T+.5-G,U.y+P.y0+S*H/2,I+.5-G,T+.5+G,U.y+P.y0+S*(H+1)/2,I+.5+G,P.tile,A,t,e)}}else E.boxNoBottom(T+.5-P.rad,U.y+P.y0,I+.5-P.rad,T+.5+P.rad,U.y+P.y1,I+.5+P.rad,P.tile,A,t,e)}}let Ft=Math.max(this.structMaxS,16);if(i<=Ft){let z=i>=4,N=(W,U,Y)=>K[W&&U?3:W+U+Y],F=i>=2;for(let W of this.structsNear(t,e,t+$,e+$,!z)){if(W.x<t||W.x>=t+$||W.z<e||W.z>=e+$)continue;if(z){if(i>=16&&!Zs(W.type))continue;$s(this,W,E,t,e);continue}if(i>this.structMaxS)continue;let U=W.vox;if(!U)continue;let Y=n.glow_berries??-1,T=(I,P,A)=>{let L=U.get(We(I,P,A));return L!==void 0&&L!==n.glass&&L!==n.vine&&L!==Y&&L!==n.water?1:0};for(let[I,P]of U){let A=(I&255)-128,L=(I>>16)-64,S=(I>>8&255)-128,H=W.x+A,G=W.z+S,q=W.y+L,st=A*1e3+S,ht=W.ground.get(st);if(ht===void 0&&(ht=this.column(H,G).h,W.ground.set(st,ht)),q<ht-1.01)continue;let nt=H-t,J=G-e,ut=P===n.vine||P===Y;for(let lt=0;lt<6;lt++){let rt=A+(lt===0?1:lt===1?-1:0),Q=L+(lt===4?1:lt===5?-1:0),ft=S+(lt===2?1:lt===3?-1:0),mt=U.get(We(rt,Q,ft));if(mt!==void 0&&mt!==n.glass&&mt!==n.vine&&mt!==Y&&mt!==n.water&&!ut||mt!==void 0&&ut&&(mt===n.vine||mt===Y))continue;let gt=bt[lt];if(F){E.cubeAO(lt,nt,q,J,P,gt,gt,gt,gt,t,e);continue}let Wt,Xt,Bt,kt;if(lt===0){let Mt=T(rt,L-1,S),wt=T(rt,L+1,S),St=T(rt,L,S-1),Dt=T(rt,L,S+1);Wt=gt*N(Mt,St,T(rt,L-1,S-1)),Xt=gt*N(wt,St,T(rt,L+1,S-1)),Bt=gt*N(wt,Dt,T(rt,L+1,S+1)),kt=gt*N(Mt,Dt,T(rt,L-1,S+1))}else if(lt===1){let Mt=T(rt,L-1,S),wt=T(rt,L+1,S),St=T(rt,L,S-1),Dt=T(rt,L,S+1);Wt=gt*N(Mt,Dt,T(rt,L-1,S+1)),Xt=gt*N(wt,Dt,T(rt,L+1,S+1)),Bt=gt*N(wt,St,T(rt,L+1,S-1)),kt=gt*N(Mt,St,T(rt,L-1,S-1))}else if(lt===2){let Mt=T(A-1,L,ft),wt=T(A+1,L,ft),St=T(A,L-1,ft),Dt=T(A,L+1,ft);Wt=gt*N(wt,St,T(A+1,L-1,ft)),Xt=gt*N(wt,Dt,T(A+1,L+1,ft)),Bt=gt*N(Mt,Dt,T(A-1,L+1,ft)),kt=gt*N(Mt,St,T(A-1,L-1,ft))}else if(lt===3){let Mt=T(A-1,L,ft),wt=T(A+1,L,ft),St=T(A,L-1,ft),Dt=T(A,L+1,ft);Wt=gt*N(Mt,St,T(A-1,L-1,ft)),Xt=gt*N(Mt,Dt,T(A-1,L+1,ft)),Bt=gt*N(wt,Dt,T(A+1,L+1,ft)),kt=gt*N(wt,St,T(A+1,L-1,ft))}else if(lt===4){let Mt=T(A-1,Q,S),wt=T(A+1,Q,S),St=T(A,Q,S-1),Dt=T(A,Q,S+1);Wt=gt*N(Mt,St,T(A-1,Q,S-1)),Xt=gt*N(Mt,Dt,T(A-1,Q,S+1)),Bt=gt*N(wt,Dt,T(A+1,Q,S+1)),kt=gt*N(wt,St,T(A+1,Q,S-1))}else{let Mt=T(A-1,Q,S),wt=T(A+1,Q,S),St=T(A,Q,S-1),Dt=T(A,Q,S+1);Wt=gt*N(Mt,St,T(A-1,Q,S-1)),Xt=gt*N(wt,St,T(A+1,Q,S-1)),Bt=gt*N(wt,Dt,T(A+1,Q,S+1)),kt=gt*N(Mt,Dt,T(A-1,Q,S+1))}E.cubeAO(lt,nt,q,J,P,Wt,Xt,Bt,kt,t,e)}}}}let Ut=[],At=(z,N,F)=>{z.count&&Ut.push({kind:N,cast:F,a:z.arrays()})};return At(E,"solid",i<=2),At(D,"solid",!1),At(B,"plant",!1),At(Z,"water",!1),At(ot,"lava",!1),Ut}plantFor(t,e,i,n=0){let s=this.floraDensity;if(s<=0)return-1;let o=V(t,e,31);if(s<1&&V(t,e,37)>s)return-1;let h=this.A,f=this.st,l=this.noise3.n2(t/18,e/18);if(f==="taiga"&&(i===h.grass||i===h.coniferous_litter)){if(i===h.coniferous_litter&&o<.24)return o<.18?h.p_fern:h.p_mushroom;if(o<.24+.16*l)return o<.1?h.p_fern:o<.18?h.p_grass:h.p_grass2;if(l>.28&&o<.44)return[h.p_rose,h.p_dandelion,h.p_tulip,h.p_viola][Math.floor(o*1e3)&3]}else if(f==="jungle"&&(i===h.litter||i===h.grass)){if(l>.35&&o<.12)return-2;if(o<.3)return o<.16?h.p_junglegrass:h.p_fern;if(o<.34)return h.p_grass2}else if(f==="desert"){if(o<.012)return h.p_dry_shrub;if(o<.02)return h.p_dry_grass}else if(f==="nether"){if((i===h.crimson_nylium||i===h.warped_nylium)&&o<.08||o<.012)return h.p_mushroom}else if(f==="plains"&&i===h.grass){if(l>.18&&o<.38)return o<.26?h.p_dandelion:h.p_grass2;if(o<.26)return o<.15?h.p_grass:h.p_grass2;if(l<-.32&&o<.44)return[h.p_rose,h.p_tulip,h.p_viola,h.p_dandelion][Math.floor(o*1e3)&3]}else if(f==="shore"){if(n<this.water-.5)return i===h.sand&&o<.14?h.p_seagrass:i!==h.sand&&i!==h.gravel&&o<.12?o<.06?h.p_coral_a:h.p_coral_b:i===h.gravel&&l>.2&&o<.05&&n<this.water-6?-3:-1;if(i===h.grass){if(o<.16)return h.p_grass;if(l>.35&&o<.22)return[h.p_rose,h.p_dandelion][Math.floor(o*1e3)&1]}}else if(f==="ocean"){if(i===h.sand||i===h.silver_sand){if(l>.12&&o<.16)return-3;if(o<.26)return h.p_seagrass}else if(i===h.gravel){if(o<.1)return-3}else if(i!==h.clay&&o<.24)return o<.12?h.p_coral_a:h.p_coral_b}else if(f==="darkforest"){if(i===h.grass&&o<.28)return o<.14?h.p_grass:h.p_fern;if(i===h.coniferous_litter&&o<.1)return h.p_mushroom;if(i===h.moss&&o<.16)return h.p_fern}else if(f==="cherry"&&i===h.grass){if(o<.46+.24*Math.max(0,l))return o<.36?h.p_petals:h.p_grass;if(l<-.3&&o<.5)return h.p_grass2}else if(f==="meadow"&&i===h.grass){if(o<.22)return o<.12?h.p_grass2:h.p_grass;if(o<.3+.32*(.5+.5*l))return[h.p_rose,h.p_dandelion,h.p_tulip,h.p_viola][Math.floor(o*1e3)&3]}else if(f==="peaks"){if(i===h.grass&&o<.2)return o<.03?h.p_viola:h.p_grass;if(i===h.stone&&o<.01)return h.p_dry_shrub}else if(f==="badlands"){if(i===h.red_sand&&o<.012)return h.p_dry_shrub;if((i===h.grass||i===h.dry_dirt)&&o<.25)return h.p_dry_grass}else if(f==="arctic"&&i===h.snow){if(o<.008)return h.p_dry_shrub}else if(f==="deepdark"){if(i===h.dripstone&&h.pointed_dripstone_up!=null&&o<.24||i===h.tuff&&h.pointed_dripstone_up!=null&&l>.05&&o<.14)return h.pointed_dripstone_up;if((i===h.amethyst||i===h.calcite)&&h.amethyst_cluster!=null&&o<.28)return h.amethyst_cluster;if(i===h.moss&&o<.3)return o<.14?h.p_fern:o<.25?h.p_grass:h.p_petals;if((i===h.sculk||i===h.dark_prismarine)&&o<.04)return h.p_mushroom}return-1}setQuality(t,e=!1){let i={low:{voxTreeMaxS:1,floraDensity:.45,aoStrength:.85,structMaxS:4,uploadBudgetMs:1,maxUploadsPerFrame:2},medium:{voxTreeMaxS:2,floraDensity:.75,aoStrength:1,structMaxS:8,uploadBudgetMs:1.2,maxUploadsPerFrame:3},high:{voxTreeMaxS:2,floraDensity:1,aoStrength:1,structMaxS:8,uploadBudgetMs:1.4,maxUploadsPerFrame:3},ultra:{voxTreeMaxS:2,floraDensity:1.2,aoStrength:1.08,structMaxS:8,uploadBudgetMs:1.8,maxUploadsPerFrame:4}},n=typeof t=="string"?i[t]||i.high:t||{};n.quality&&i[n.quality]&&Object.assign(n,i[n.quality]),n.voxTreeMaxS!=null&&(this.voxTreeMaxS=n.voxTreeMaxS),n.floraDensity!=null&&(this.floraDensity=n.floraDensity),n.aoStrength!=null&&(this.aoStrength=n.aoStrength),n.structMaxS!=null&&(this.structMaxS=n.structMaxS),n.uploadBudgetMs!=null&&(this.uploadBudgetMs=n.uploadBudgetMs),n.maxUploadsPerFrame!=null&&(this.maxUploadsPerFrame=n.maxUploadsPerFrame),this.pool&&this.pool.ok&&this.pool.setOptions({voxTreeMaxS:this.voxTreeMaxS,floraDensity:this.floraDensity,aoStrength:this.aoStrength,structMaxS:this.structMaxS}),e&&this.rebuildTiles()}rebuildTiles(){for(let t of this.tiles.values())this.disposeTile(t);this.tiles.clear(),this.inflight.clear(),this._uploadQueue.length=0,this._lastUpdateX=1e9,this._lastUpdateZ=1e9,this._lastPending=1}dispose(){this._preloadCb=null,this._uploadQueue.length=0;for(let t of this.tiles.values())this.disposeTile(t);if(this.tiles.clear(),this.backdropMesh&&(this.group.remove(this.backdropMesh),this.backdropMesh=null),this._roadMeshes){for(let t of this._roadMeshes)this.group.remove(t);this._roadMeshes.length=0}if(this._roadDisposables){for(let t of this._roadDisposables)t&&typeof t.dispose=="function"&&t.dispose();this._roadDisposables.length=0}}},Ue=class x{constructor(t=2048,e=!0){this._cap=t,this.p=new Float32Array(t*3),this.nm=new Int8Array(t*3),this.uv=new Float32Array(t*2),this.tl=new Uint8Array(t),this.c=new Uint8Array(t*3),this.ix=new Uint32Array((t>>2)*6),this.vCount=0,this.iCount=0,this.count=0,this.mnx=1e9,this.mny=1e9,this.mnz=1e9,this.mxx=-1e9,this.mxy=-1e9,this.mxz=-1e9,this.coolAO=e}reset(t=this.coolAO){this.vCount=0,this.iCount=0,this.count=0,this.mnx=1e9,this.mny=1e9,this.mnz=1e9,this.mxx=-1e9,this.mxy=-1e9,this.mxz=-1e9,this.coolAO=t}_grow(t,e){if(t>this._cap){let i=this._cap;for(;i<t;)i<<=1;let n=new Float32Array(i*3);n.set(this.p),this.p=n;let s=new Int8Array(i*3);s.set(this.nm),this.nm=s;let o=new Float32Array(i*2);o.set(this.uv),this.uv=o;let h=new Uint8Array(i);h.set(this.tl),this.tl=h;let f=new Uint8Array(i*3);f.set(this.c),this.c=f,this._cap=i}if(e>this.ix.length){let i=this.ix.length||3072;for(;i<e;)i<<=1;let n=new Uint32Array(i);n.set(this.ix),this.ix=n}}_v(t,e,i,n,s,o,h,f,l,a){let r=this.vCount++,c=r*3,d=r*2;this.p[c]=t,this.p[c+1]=e,this.p[c+2]=i,this.nm[c]=Math.round(n*127),this.nm[c+1]=Math.round(s*127),this.nm[c+2]=Math.round(o*127),this.uv[d]=h,this.uv[d+1]=f,this.tl[r]=l;let u=a>1?1:a<0?0:a;if(this.coolAO&&u<.92){let p=(.92-u)*.11;this.c[c]=u*(1-p*.65)*255+.5|0,this.c[c+1]=u*(1-p*.22)*255+.5|0,this.c[c+2]=Math.min(1,u*(1+p*.55))*255+.5|0}else{let p=u*255+.5|0;this.c[c]=p,this.c[c+1]=p,this.c[c+2]=p}t<this.mnx&&(this.mnx=t),t>this.mxx&&(this.mxx=t),e<this.mny&&(this.mny=e),e>this.mxy&&(this.mxy=e),i<this.mnz&&(this.mnz=i),i>this.mxz&&(this.mxz=i)}_q(t){let e=this.count*4,i=this.iCount,n=this.ix;t?(n[i]=e+1,n[i+1]=e+2,n[i+2]=e+3,n[i+3]=e+1,n[i+4]=e+3,n[i+5]=e):(n[i]=e,n[i+1]=e+1,n[i+2]=e+2,n[i+3]=e,n[i+4]=e+2,n[i+5]=e+3),this.iCount=i+6,this.count++}top(t,e,i,n,s,o,h,f,l,a,r,c){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let d=i-t,u=n-e;this._v(t,s,e,0,1,0,r,c,o,h),this._v(t,s,n,0,1,0,r,c+u,o,a),this._v(i,s,n,0,1,0,r+d,c+u,o,l),this._v(i,s,e,0,1,0,r+d,c,o,f),this._q(h+l<a+f)}flat(t,e,i,n,s){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,s,e,0,1,0,0,0,0,1),this._v(t,s,n,0,1,0,0,0,0,1),this._v(i,s,n,0,1,0,0,0,0,1),this._v(i,s,e,0,1,0,0,0,0,1),this._q(!1)}topH(t,e,i,n,s,o,h,f,l,a,r){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let c=i-t,d=n-e,u=(s+f-(o+h))/(2*c),p=(s+o-(f+h))/(2*d),m=Math.hypot(u,1,p),g=u/m,_=1/m,v=p/m;this._v(t,s,e,g,_,v,a,r,l,1),this._v(t,f,n,g,_,v,a,r+d,l,1),this._v(i,h,n,g,_,v,a+c,r+d,l,1),this._v(i,o,e,g,_,v,a+c,r,l,1),this._q(!1)}side(t,e,i,n,s,o,h,f,l,a,r,c=l,d=1,u=1,p=l){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),t===0?(this._v(n,o,i,1,0,0,r,o,f,c),this._v(n,h,i,1,0,0,r,h,f,d),this._v(n,h,s,1,0,0,r+(s-i),h,f,u),this._v(n,o,s,1,0,0,r+(s-i),o,f,p)):t===1?(this._v(e,o,s,-1,0,0,r+(s-i),o,f,c),this._v(e,h,s,-1,0,0,r+(s-i),h,f,d),this._v(e,h,i,-1,0,0,r,h,f,u),this._v(e,o,i,-1,0,0,r,o,f,p)):t===2?(this._v(n,o,s,0,0,1,a+(n-e),o,f,c),this._v(n,h,s,0,0,1,a+(n-e),h,f,d),this._v(e,h,s,0,0,1,a,h,f,u),this._v(e,o,s,0,0,1,a,o,f,p)):(this._v(e,o,i,0,0,-1,a,o,f,c),this._v(e,h,i,0,0,-1,a,h,f,d),this._v(n,h,i,0,0,-1,a+(n-e),h,f,u),this._v(n,o,i,0,0,-1,a+(n-e),o,f,p)),this._q(c+u<d+p)}cube(t,e,i,n,s,o,h,f){let l=e,a=e+1,r=n,c=n+1,d=i,u=i+1,p=h+e,m=f+n;t<4?this.side(t,l,r,a,c,d,u,s,o,p,m,o,o,o,o):t===4?this.top(l,r,a,c,u,s,o,o,o,o,p,m):this.bottom(l,r,a,c,d,s,o*.8,p,m)}cubeAO(t,e,i,n,s,o,h,f,l,a,r){let c=e,d=e+1,u=n,p=n+1,m=i,g=i+1,_=a+e,v=r+n;t<4?this.side(t,c,u,d,p,m,g,s,o,_,v,o,h,f,l):t===4?this.top(c,u,d,p,g,s,o,l,f,h,_,v):this.bottom(c,u,d,p,m,s,o,_,v,o,h,f,l)}bottom(t,e,i,n,s,o,h,f,l,a=h,r=h,c=h,d=h){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,s,e,0,-1,0,f,l,o,a),this._v(i,s,e,0,-1,0,f+(i-t),l,o,r),this._v(i,s,n,0,-1,0,f+(i-t),l+(n-e),o,c),this._v(t,s,n,0,-1,0,f,l+(n-e),o,d),this._q(a+c<r+d)}box(t,e,i,n,s,o,h,f,l,a){let r=l+t,c=a+i;this.top(t,i,n,o,s,h,f,f,f,f,r,c),this.bottom(t,i,n,o,e,h,f*.72,r,c);for(let d=0;d<4;d++){let u=d<2?f*.87:f*.92;this.side(d,t,i,n,o,e,s,h,u*.9,r,c,u*.9,u,u,u*.9)}}boxNoBottom(t,e,i,n,s,o,h,f,l,a){let r=l+t,c=a+i;this.top(t,i,n,o,s,h,f,f,f,f,r,c);for(let d=0;d<4;d++){let u=d<2?f*.87:f*.92;this.side(d,t,i,n,o,e,s,h,u*.9,r,c,u*.9,u,u,u*.9)}}cross(t,e,i,n,s){this.crossScaled(t,e,i,n,s,.45,1,.82,1)}crossScaled(t,e,i,n,s,o=.45,h=1,f=.84,l=1){(this.vCount+8>this._cap||this.iCount+12>this.ix.length)&&this._grow(this.vCount+8,this.iCount+12);let a=s*Math.PI,r=Math.cos(a)*o,c=Math.sin(a)*o;this._v(t-r,e,i-c,0,1,0,0,0,n,f),this._v(t-r,e+h,i-c,0,1,0,0,.999,n,l),this._v(t+r,e+h,i+c,0,1,0,.999,.999,n,l),this._v(t+r,e,i+c,0,1,0,.999,0,n,f),this._q(!1),this._v(t+c,e,i-r,0,1,0,0,0,n,f),this._v(t+c,e+h,i-r,0,1,0,0,.999,n,l),this._v(t-c,e+h,i+r,0,1,0,.999,.999,n,l),this._v(t-c,e,i+r,0,1,0,.999,0,n,f),this._q(!1)}arrays(){let t=this.vCount,e=this.iCount,i=t>65535?this.ix.slice(0,e):new Uint16Array(this.ix.subarray(0,e));return{p:this.p.slice(0,t*3),nm:this.nm.slice(0,t*3),uv:this.uv.slice(0,t*2),tl:this.tl.slice(0,t),c:this.c.slice(0,t*3),ix:i,bs:[(this.mnx+this.mxx)*.5,(this.mny+this.mxy)*.5,(this.mnz+this.mxz)*.5,.5*Math.hypot(this.mxx-this.mnx,this.mxy-this.mny,this.mxz-this.mnz)]}}static toGeometry(t){let e=new de;return e.setAttribute("position",new Gt(t.p,3)),e.setAttribute("normal",new Gt(t.nm,3,!0)),e.setAttribute("uv",new Gt(t.uv,2)),e.setAttribute("tl",new Gt(t.tl,1,!1)),e.setAttribute("color",new Gt(t.c,3,!0)),e.setIndex(new Gt(t.ix,1)),e.boundingSphere=new ln(new k(t.bs[0],t.bs[1],t.bs[2]),t.bs[3]),e}build(){return x.toGeometry(this.arrays())}};var Ee=null,jn=0,Qn=[];function js(x,t){!x||!t||(typeof x.setQuality=="function"?(t.quality&&x.setQuality(t.quality),(t.floraDensity!=null||t.aoStrength!=null||t.structMaxS!=null||t.voxTreeMaxS!=null)&&x.setQuality(t)):t.voxTreeMaxS!=null&&(x.voxTreeMaxS=t.voxTreeMaxS))}self.onmessage=x=>{let t=x.data;try{if(t.type==="init"){jn=t.gen,Ee&&typeof Ee.dispose=="function"&&Ee.dispose(),Ee=new Kn(t.biome,t.track,t.A,{}),js(Ee,t.opts);return}if(t.type==="opts"){t.gen===jn&&Ee&&js(Ee,t.opts);return}if(t.type==="job"){if(t.gen!==jn||!Ee){self.postMessage({type:"tile",gen:t.gen,key:t.key,ox:t.ox,oz:t.oz,S:t.S,parts:[]});return}let e=Ee.buildTileData(t.ox,t.oz,t.S);Qn.length=0;for(let i=0;i<e.length;i++){let n=e[i].a;Qn.push(n.p.buffer,n.nm.buffer,n.uv.buffer,n.tl.buffer,n.c.buffer,n.ix.buffer)}self.postMessage({type:"tile",gen:jn,key:t.key,ox:t.ox,oz:t.oz,S:t.S,parts:e},Qn),Qn.length=0}}catch(e){self.postMessage({type:"error",msg:String(e&&e.stack||e)})}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
