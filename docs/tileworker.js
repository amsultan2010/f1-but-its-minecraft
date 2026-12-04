(()=>{var Ys="169";var Sn=0,Zs=1,Ki=2;var hs=1;var us=100;var fs=204,ds=205;var ps=0,ms=1,gs=2,jn=3,_s=4,vs=5,xs=6,ys=7,cr=0;var $s=300;var Qn=1e3,cn=1001,bs=1002;var si=1006;var ji=1008;var Js=1009;var hr=1015;var Ks=1023;var ti=2300,Li=2301,ui=2302,Ms=2400,ws=2401,Ss=2402;var ur=0;var Qi="",_e="srgb",ts="srgb-linear",fr="display-p3",js="display-p3-linear",Di="linear",Ts="srgb",Es="rec709",As="p3";var Je=7680;var Rs=519;var Cs=35044;var Dn=2e3,Ps=2001,un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,h=n.length;s<h;s++)n[s].call(this,t);t.target=null}}},ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pl=Math.PI/180,kl=180/Math.PI;function Rn(){let M=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ee[M&255]+ee[M>>8&255]+ee[M>>16&255]+ee[M>>24&255]+"-"+ee[t&255]+ee[t>>8&255]+"-"+ee[t>>16&15|64]+ee[t>>24&255]+"-"+ee[e&63|128]+ee[e>>8&255]+"-"+ee[e>>16&255]+ee[e>>24&255]+ee[i&255]+ee[i>>8&255]+ee[i>>16&255]+ee[i>>24&255]).toLowerCase()}function re(M,t,e){return Math.max(t,Math.min(e,M))}function dr(M,t){return(M%t+t)%t}function fi(M,t,e){return(1-e)*M+e*t}function vn(M,t){switch(t.constructor){case Float32Array:return M;case Uint32Array:return M/4294967295;case Uint16Array:return M/65535;case Uint8Array:return M/255;case Int32Array:return Math.max(M/2147483647,-1);case Int16Array:return Math.max(M/32767,-1);case Int8Array:return Math.max(M/127,-1);default:throw new Error("Invalid component type.")}}function ie(M,t){switch(t.constructor){case Float32Array:return M;case Uint32Array:return Math.round(M*4294967295);case Uint16Array:return Math.round(M*65535);case Uint8Array:return Math.round(M*255);case Int32Array:return Math.round(M*2147483647);case Int16Array:return Math.round(M*32767);case Int8Array:return Math.round(M*127);default:throw new Error("Invalid component type.")}}var te=class M{constructor(t=0,e=0){M.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,h=this.y-t.y;return this.x=s*i-h*n+t.x,this.y=s*n+h*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ft=class M{constructor(t,e,i,n,s,h,a,p,r){M.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,h,a,p,r)}set(t,e,i,n,s,h,a,p,r){let c=this.elements;return c[0]=t,c[1]=n,c[2]=a,c[3]=e,c[4]=s,c[5]=p,c[6]=i,c[7]=h,c[8]=r,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,h=i[0],a=i[3],p=i[6],r=i[1],c=i[4],l=i[7],o=i[2],f=i[5],u=i[8],d=n[0],m=n[3],g=n[6],_=n[1],v=n[4],x=n[7],y=n[2],b=n[5],w=n[8];return s[0]=h*d+a*_+p*y,s[3]=h*m+a*v+p*b,s[6]=h*g+a*x+p*w,s[1]=r*d+c*_+l*y,s[4]=r*m+c*v+l*b,s[7]=r*g+c*x+l*w,s[2]=o*d+f*_+u*y,s[5]=o*m+f*v+u*b,s[8]=o*g+f*x+u*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],h=t[4],a=t[5],p=t[6],r=t[7],c=t[8];return e*h*c-e*a*r-i*s*c+i*a*p+n*s*r-n*h*p}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],h=t[4],a=t[5],p=t[6],r=t[7],c=t[8],l=c*h-a*r,o=a*p-c*s,f=r*s-h*p,u=e*l+i*o+n*f;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let d=1/u;return t[0]=l*d,t[1]=(n*r-c*i)*d,t[2]=(a*i-n*h)*d,t[3]=o*d,t[4]=(c*e-n*p)*d,t[5]=(n*s-a*e)*d,t[6]=f*d,t[7]=(i*p-r*e)*d,t[8]=(h*e-i*s)*d,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,h,a){let p=Math.cos(s),r=Math.sin(s);return this.set(i*p,i*r,-i*(p*h+r*a)+h+t,-n*r,n*p,-n*(-r*h+p*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(di.makeScale(t,e)),this}rotate(t){return this.premultiply(di.makeRotation(-t)),this}translate(t,e){return this.premultiply(di.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},di=new Ft;function pr(M){for(let t=M.length-1;t>=0;--t)if(M[t]>=65535)return!0;return!1}function ks(M){return document.createElementNS("http://www.w3.org/1999/xhtml",M)}var Is=new Ft().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ls=new Ft().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),xn={[ts]:{transfer:Di,primaries:Es,luminanceCoefficients:[.2126,.7152,.0722],toReference:M=>M,fromReference:M=>M},[_e]:{transfer:Ts,primaries:Es,luminanceCoefficients:[.2126,.7152,.0722],toReference:M=>M.convertSRGBToLinear(),fromReference:M=>M.convertLinearToSRGB()},[js]:{transfer:Di,primaries:As,luminanceCoefficients:[.2289,.6917,.0793],toReference:M=>M.applyMatrix3(Ls),fromReference:M=>M.applyMatrix3(Is)},[fr]:{transfer:Ts,primaries:As,luminanceCoefficients:[.2289,.6917,.0793],toReference:M=>M.convertSRGBToLinear().applyMatrix3(Ls),fromReference:M=>M.applyMatrix3(Is).convertLinearToSRGB()}},mr=new Set([ts,js]),fe={enabled:!0,_workingColorSpace:ts,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(M){if(!mr.has(M))throw new Error(`Unsupported working color space, "${M}".`);this._workingColorSpace=M},convert:function(M,t,e){if(this.enabled===!1||t===e||!t||!e)return M;let i=xn[t].toReference,n=xn[e].fromReference;return n(i(M))},fromWorkingColorSpace:function(M,t){return this.convert(M,this._workingColorSpace,t)},toWorkingColorSpace:function(M,t){return this.convert(M,t,this._workingColorSpace)},getPrimaries:function(M){return xn[M].primaries},getTransfer:function(M){return M===Qi?Di:xn[M].transfer},getLuminanceCoefficients:function(M,t=this._workingColorSpace){return M.fromArray(xn[t].luminanceCoefficients)}};function hn(M){return M<.04045?M*.0773993808:Math.pow(M*.9478672986+.0521327014,2.4)}function pi(M){return M<.0031308?M*12.92:1.055*Math.pow(M,.41666)-.055}var Ke,Ui=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ke===void 0&&(Ke=ks("canvas")),Ke.width=t.width,Ke.height=t.height;let i=Ke.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ke}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let h=0;h<s.length;h++)s[h]=hn(s[h]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(hn(e[i]/255)*255):e[i]=hn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gr=0,Ni=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gr++}),this.uuid=Rn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let h=0,a=n.length;h<a;h++)n[h].isDataTexture?s.push(mi(n[h].image)):s.push(mi(n[h]))}else s=mi(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function mi(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap?Ui.getDataURL(M):M.data?{data:Array.from(M.data),width:M.width,height:M.height,type:M.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _r=0,fn=class M extends un{constructor(t=M.DEFAULT_IMAGE,e=M.DEFAULT_MAPPING,i=cn,n=cn,s=si,h=ji,a=Ks,p=Js,r=M.DEFAULT_ANISOTROPY,c=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_r++}),this.uuid=Rn(),this.name="",this.source=new Ni(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=h,this.anisotropy=r,this.format=a,this.internalFormat=null,this.type=p,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$s)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qn:t.x=t.x-Math.floor(t.x);break;case cn:t.x=t.x<0?0:1;break;case bs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qn:t.y=t.y-Math.floor(t.y);break;case cn:t.y=t.y<0?0:1;break;case bs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=$s;fn.DEFAULT_ANISOTROPY=1;var Tn=class M{constructor(t=0,e=0,i=0,n=1){M.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,h=t.elements;return this.x=h[0]*e+h[4]*i+h[8]*n+h[12]*s,this.y=h[1]*e+h[5]*i+h[9]*n+h[13]*s,this.z=h[2]*e+h[6]*i+h[10]*n+h[14]*s,this.w=h[3]*e+h[7]*i+h[11]*n+h[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,p=t.elements,r=p[0],c=p[4],l=p[8],o=p[1],f=p[5],u=p[9],d=p[2],m=p[6],g=p[10];if(Math.abs(c-o)<.01&&Math.abs(l-d)<.01&&Math.abs(u-m)<.01){if(Math.abs(c+o)<.1&&Math.abs(l+d)<.1&&Math.abs(u+m)<.1&&Math.abs(r+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(r+1)/2,x=(f+1)/2,y=(g+1)/2,b=(c+o)/4,w=(l+d)/4,T=(u+m)/4;return v>x&&v>y?v<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(v),n=b/i,s=w/i):x>y?x<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(x),i=b/n,s=T/n):y<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(y),i=w/s,n=T/s),this.set(i,n,s,e),this}let _=Math.sqrt((m-u)*(m-u)+(l-d)*(l-d)+(o-c)*(o-c));return Math.abs(_)<.001&&(_=1),this.x=(m-u)/_,this.y=(l-d)/_,this.z=(o-c)/_,this.w=Math.acos((r+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Ne=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,h,a){let p=i[n+0],r=i[n+1],c=i[n+2],l=i[n+3],o=s[h+0],f=s[h+1],u=s[h+2],d=s[h+3];if(a===0){t[e+0]=p,t[e+1]=r,t[e+2]=c,t[e+3]=l;return}if(a===1){t[e+0]=o,t[e+1]=f,t[e+2]=u,t[e+3]=d;return}if(l!==d||p!==o||r!==f||c!==u){let m=1-a,g=p*o+r*f+c*u+l*d,_=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let y=Math.sqrt(v),b=Math.atan2(y,g*_);m=Math.sin(m*b)/y,a=Math.sin(a*b)/y}let x=a*_;if(p=p*m+o*x,r=r*m+f*x,c=c*m+u*x,l=l*m+d*x,m===1-a){let y=1/Math.sqrt(p*p+r*r+c*c+l*l);p*=y,r*=y,c*=y,l*=y}}t[e]=p,t[e+1]=r,t[e+2]=c,t[e+3]=l}static multiplyQuaternionsFlat(t,e,i,n,s,h){let a=i[n],p=i[n+1],r=i[n+2],c=i[n+3],l=s[h],o=s[h+1],f=s[h+2],u=s[h+3];return t[e]=a*u+c*l+p*f-r*o,t[e+1]=p*u+c*o+r*l-a*f,t[e+2]=r*u+c*f+a*o-p*l,t[e+3]=c*u-a*l-p*o-r*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,h=t._order,a=Math.cos,p=Math.sin,r=a(i/2),c=a(n/2),l=a(s/2),o=p(i/2),f=p(n/2),u=p(s/2);switch(h){case"XYZ":this._x=o*c*l+r*f*u,this._y=r*f*l-o*c*u,this._z=r*c*u+o*f*l,this._w=r*c*l-o*f*u;break;case"YXZ":this._x=o*c*l+r*f*u,this._y=r*f*l-o*c*u,this._z=r*c*u-o*f*l,this._w=r*c*l+o*f*u;break;case"ZXY":this._x=o*c*l-r*f*u,this._y=r*f*l+o*c*u,this._z=r*c*u+o*f*l,this._w=r*c*l-o*f*u;break;case"ZYX":this._x=o*c*l-r*f*u,this._y=r*f*l+o*c*u,this._z=r*c*u-o*f*l,this._w=r*c*l+o*f*u;break;case"YZX":this._x=o*c*l+r*f*u,this._y=r*f*l+o*c*u,this._z=r*c*u-o*f*l,this._w=r*c*l-o*f*u;break;case"XZY":this._x=o*c*l-r*f*u,this._y=r*f*l-o*c*u,this._z=r*c*u+o*f*l,this._w=r*c*l+o*f*u;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],h=e[1],a=e[5],p=e[9],r=e[2],c=e[6],l=e[10],o=i+a+l;if(o>0){let f=.5/Math.sqrt(o+1);this._w=.25/f,this._x=(c-p)*f,this._y=(s-r)*f,this._z=(h-n)*f}else if(i>a&&i>l){let f=2*Math.sqrt(1+i-a-l);this._w=(c-p)/f,this._x=.25*f,this._y=(n+h)/f,this._z=(s+r)/f}else if(a>l){let f=2*Math.sqrt(1+a-i-l);this._w=(s-r)/f,this._x=(n+h)/f,this._y=.25*f,this._z=(p+c)/f}else{let f=2*Math.sqrt(1+l-i-a);this._w=(h-n)/f,this._x=(s+r)/f,this._y=(p+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,h=t._w,a=e._x,p=e._y,r=e._z,c=e._w;return this._x=i*c+h*a+n*r-s*p,this._y=n*c+h*p+s*a-i*r,this._z=s*c+h*r+i*p-n*a,this._w=h*c-i*a-n*p-s*r,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,s=this._z,h=this._w,a=h*t._w+i*t._x+n*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=h,this._x=i,this._y=n,this._z=s,this;let p=1-a*a;if(p<=Number.EPSILON){let f=1-e;return this._w=f*h+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let r=Math.sqrt(p),c=Math.atan2(r,a),l=Math.sin((1-e)*c)/r,o=Math.sin(e*c)/r;return this._w=h*l+this._w*o,this._x=i*l+this._x*o,this._y=n*l+this._y*o,this._z=s*l+this._z*o,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class M{constructor(t=0,e=0,i=0){M.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ds.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ds.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,h=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*h,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*h,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*h,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,h=t.y,a=t.z,p=t.w,r=2*(h*n-a*i),c=2*(a*e-s*n),l=2*(s*i-h*e);return this.x=e+p*r+h*l-a*c,this.y=i+p*c+a*r-s*l,this.z=n+p*l+s*c-h*r,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,h=e.x,a=e.y,p=e.z;return this.x=n*p-s*a,this.y=s*h-i*p,this.z=i*a-n*h,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return gi.copy(this).projectOnVector(t),this.sub(gi)}reflect(t){return this.sub(gi.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gi=new W,Ds=new Ne,Xe=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(de.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(de.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=de.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let h=0,a=s.count;h<a;h++)t.isMesh===!0?t.getVertexPosition(h,de):de.fromBufferAttribute(s,h),de.applyMatrix4(t.matrixWorld),this.expandByPoint(de);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Un.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Un.copy(i.boundingBox)),Un.applyMatrix4(t.matrixWorld),this.union(Un)}let n=t.children;for(let s=0,h=n.length;s<h;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,de),de.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yn),Nn.subVectors(this.max,yn),je.subVectors(t.a,yn),Qe.subVectors(t.b,yn),tn.subVectors(t.c,yn),ke.subVectors(Qe,je),Ie.subVectors(tn,Qe),ze.subVectors(je,tn);let e=[0,-ke.z,ke.y,0,-Ie.z,Ie.y,0,-ze.z,ze.y,ke.z,0,-ke.x,Ie.z,0,-Ie.x,ze.z,0,-ze.x,-ke.y,ke.x,0,-Ie.y,Ie.x,0,-ze.y,ze.x,0];return!_i(e,je,Qe,tn,Nn)||(e=[1,0,0,0,1,0,0,0,1],!_i(e,je,Qe,tn,Nn))?!1:(Fn.crossVectors(ke,Ie),e=[Fn.x,Fn.y,Fn.z],_i(e,je,Qe,tn,Nn))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,de).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(de).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Me[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Me[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Me[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Me[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Me[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Me[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Me[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Me[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Me),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Me=[new W,new W,new W,new W,new W,new W,new W,new W],de=new W,Un=new Xe,je=new W,Qe=new W,tn=new W,ke=new W,Ie=new W,ze=new W,yn=new W,Nn=new W,Fn=new W,He=new W;function _i(M,t,e,i,n){for(let s=0,h=M.length-3;s<=h;s+=3){He.fromArray(M,s);let a=n.x*Math.abs(He.x)+n.y*Math.abs(He.y)+n.z*Math.abs(He.z),p=t.dot(He),r=e.dot(He),c=i.dot(He);if(Math.max(-Math.max(p,r,c),Math.min(p,r,c))>a)return!1}return!0}var vr=new Xe,bn=new W,vi=new W,dn=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):vr.setFromPoints(t).getCenter(i);let n=0;for(let s=0,h=t.length;s<h;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bn.subVectors(t,this.center);let e=bn.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(bn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vi.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bn.copy(t.center).add(vi)),this.expandByPoint(bn.copy(t.center).sub(vi))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},we=new W,xi=new W,Bn=new W,Le=new W,yi=new W,On=new W,bi=new W,Fi=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,we)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=we.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(we.copy(this.origin).addScaledVector(this.direction,e),we.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){xi.copy(t).add(e).multiplyScalar(.5),Bn.copy(e).sub(t).normalize(),Le.copy(this.origin).sub(xi);let s=t.distanceTo(e)*.5,h=-this.direction.dot(Bn),a=Le.dot(this.direction),p=-Le.dot(Bn),r=Le.lengthSq(),c=Math.abs(1-h*h),l,o,f,u;if(c>0)if(l=h*p-a,o=h*a-p,u=s*c,l>=0)if(o>=-u)if(o<=u){let d=1/c;l*=d,o*=d,f=l*(l+h*o+2*a)+o*(h*l+o+2*p)+r}else o=s,l=Math.max(0,-(h*o+a)),f=-l*l+o*(o+2*p)+r;else o=-s,l=Math.max(0,-(h*o+a)),f=-l*l+o*(o+2*p)+r;else o<=-u?(l=Math.max(0,-(-h*s+a)),o=l>0?-s:Math.min(Math.max(-s,-p),s),f=-l*l+o*(o+2*p)+r):o<=u?(l=0,o=Math.min(Math.max(-s,-p),s),f=o*(o+2*p)+r):(l=Math.max(0,-(h*s+a)),o=l>0?s:Math.min(Math.max(-s,-p),s),f=-l*l+o*(o+2*p)+r);else o=h>0?-s:s,l=Math.max(0,-(h*o+a)),f=-l*l+o*(o+2*p)+r;return i&&i.copy(this.origin).addScaledVector(this.direction,l),n&&n.copy(xi).addScaledVector(Bn,o),f}intersectSphere(t,e){we.subVectors(t.center,this.origin);let i=we.dot(this.direction),n=we.dot(we)-i*i,s=t.radius*t.radius;if(n>s)return null;let h=Math.sqrt(s-n),a=i-h,p=i+h;return p<0?null:a<0?this.at(p,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,h,a,p,r=1/this.direction.x,c=1/this.direction.y,l=1/this.direction.z,o=this.origin;return r>=0?(i=(t.min.x-o.x)*r,n=(t.max.x-o.x)*r):(i=(t.max.x-o.x)*r,n=(t.min.x-o.x)*r),c>=0?(s=(t.min.y-o.y)*c,h=(t.max.y-o.y)*c):(s=(t.max.y-o.y)*c,h=(t.min.y-o.y)*c),i>h||s>n||((s>i||isNaN(i))&&(i=s),(h<n||isNaN(n))&&(n=h),l>=0?(a=(t.min.z-o.z)*l,p=(t.max.z-o.z)*l):(a=(t.max.z-o.z)*l,p=(t.min.z-o.z)*l),i>p||a>n)||((a>i||i!==i)&&(i=a),(p<n||n!==n)&&(n=p),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,we)!==null}intersectTriangle(t,e,i,n,s){yi.subVectors(e,t),On.subVectors(i,t),bi.crossVectors(yi,On);let h=this.direction.dot(bi),a;if(h>0){if(n)return null;a=1}else if(h<0)a=-1,h=-h;else return null;Le.subVectors(this.origin,t);let p=a*this.direction.dot(On.crossVectors(Le,On));if(p<0)return null;let r=a*this.direction.dot(yi.cross(Le));if(r<0||p+r>h)return null;let c=-a*Le.dot(bi);return c<0?null:this.at(c/h,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class M{constructor(t,e,i,n,s,h,a,p,r,c,l,o,f,u,d,m){M.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,h,a,p,r,c,l,o,f,u,d,m)}set(t,e,i,n,s,h,a,p,r,c,l,o,f,u,d,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=s,g[5]=h,g[9]=a,g[13]=p,g[2]=r,g[6]=c,g[10]=l,g[14]=o,g[3]=f,g[7]=u,g[11]=d,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new M().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/en.setFromMatrixColumn(t,0).length(),s=1/en.setFromMatrixColumn(t,1).length(),h=1/en.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*h,e[9]=i[9]*h,e[10]=i[10]*h,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,h=Math.cos(i),a=Math.sin(i),p=Math.cos(n),r=Math.sin(n),c=Math.cos(s),l=Math.sin(s);if(t.order==="XYZ"){let o=h*c,f=h*l,u=a*c,d=a*l;e[0]=p*c,e[4]=-p*l,e[8]=r,e[1]=f+u*r,e[5]=o-d*r,e[9]=-a*p,e[2]=d-o*r,e[6]=u+f*r,e[10]=h*p}else if(t.order==="YXZ"){let o=p*c,f=p*l,u=r*c,d=r*l;e[0]=o+d*a,e[4]=u*a-f,e[8]=h*r,e[1]=h*l,e[5]=h*c,e[9]=-a,e[2]=f*a-u,e[6]=d+o*a,e[10]=h*p}else if(t.order==="ZXY"){let o=p*c,f=p*l,u=r*c,d=r*l;e[0]=o-d*a,e[4]=-h*l,e[8]=u+f*a,e[1]=f+u*a,e[5]=h*c,e[9]=d-o*a,e[2]=-h*r,e[6]=a,e[10]=h*p}else if(t.order==="ZYX"){let o=h*c,f=h*l,u=a*c,d=a*l;e[0]=p*c,e[4]=u*r-f,e[8]=o*r+d,e[1]=p*l,e[5]=d*r+o,e[9]=f*r-u,e[2]=-r,e[6]=a*p,e[10]=h*p}else if(t.order==="YZX"){let o=h*p,f=h*r,u=a*p,d=a*r;e[0]=p*c,e[4]=d-o*l,e[8]=u*l+f,e[1]=l,e[5]=h*c,e[9]=-a*c,e[2]=-r*c,e[6]=f*l+u,e[10]=o-d*l}else if(t.order==="XZY"){let o=h*p,f=h*r,u=a*p,d=a*r;e[0]=p*c,e[4]=-l,e[8]=r*c,e[1]=o*l+d,e[5]=h*c,e[9]=f*l-u,e[2]=u*l-f,e[6]=a*c,e[10]=d*l+o}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xr,t,yr)}lookAt(t,e,i){let n=this.elements;return oe.subVectors(t,e),oe.lengthSq()===0&&(oe.z=1),oe.normalize(),De.crossVectors(i,oe),De.lengthSq()===0&&(Math.abs(i.z)===1?oe.x+=1e-4:oe.z+=1e-4,oe.normalize(),De.crossVectors(i,oe)),De.normalize(),zn.crossVectors(oe,De),n[0]=De.x,n[4]=zn.x,n[8]=oe.x,n[1]=De.y,n[5]=zn.y,n[9]=oe.y,n[2]=De.z,n[6]=zn.z,n[10]=oe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,h=i[0],a=i[4],p=i[8],r=i[12],c=i[1],l=i[5],o=i[9],f=i[13],u=i[2],d=i[6],m=i[10],g=i[14],_=i[3],v=i[7],x=i[11],y=i[15],b=n[0],w=n[4],T=n[8],L=n[12],O=n[1],P=n[5],C=n[9],A=n[13],S=n[2],E=n[6],D=n[10],et=n[14],H=n[3],pt=n[7],it=n[11],wt=n[15];return s[0]=h*b+a*O+p*S+r*H,s[4]=h*w+a*P+p*E+r*pt,s[8]=h*T+a*C+p*D+r*it,s[12]=h*L+a*A+p*et+r*wt,s[1]=c*b+l*O+o*S+f*H,s[5]=c*w+l*P+o*E+f*pt,s[9]=c*T+l*C+o*D+f*it,s[13]=c*L+l*A+o*et+f*wt,s[2]=u*b+d*O+m*S+g*H,s[6]=u*w+d*P+m*E+g*pt,s[10]=u*T+d*C+m*D+g*it,s[14]=u*L+d*A+m*et+g*wt,s[3]=_*b+v*O+x*S+y*H,s[7]=_*w+v*P+x*E+y*pt,s[11]=_*T+v*C+x*D+y*it,s[15]=_*L+v*A+x*et+y*wt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],h=t[1],a=t[5],p=t[9],r=t[13],c=t[2],l=t[6],o=t[10],f=t[14],u=t[3],d=t[7],m=t[11],g=t[15];return u*(+s*p*l-n*r*l-s*a*o+i*r*o+n*a*f-i*p*f)+d*(+e*p*f-e*r*o+s*h*o-n*h*f+n*r*c-s*p*c)+m*(+e*r*l-e*a*f-s*h*l+i*h*f+s*a*c-i*r*c)+g*(-n*a*c-e*p*l+e*a*o+n*h*l-i*h*o+i*p*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],h=t[4],a=t[5],p=t[6],r=t[7],c=t[8],l=t[9],o=t[10],f=t[11],u=t[12],d=t[13],m=t[14],g=t[15],_=l*m*r-d*o*r+d*p*f-a*m*f-l*p*g+a*o*g,v=u*o*r-c*m*r-u*p*f+h*m*f+c*p*g-h*o*g,x=c*d*r-u*l*r+u*a*f-h*d*f-c*a*g+h*l*g,y=u*l*p-c*d*p-u*a*o+h*d*o+c*a*m-h*l*m,b=e*_+i*v+n*x+s*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=_*w,t[1]=(d*o*s-l*m*s-d*n*f+i*m*f+l*n*g-i*o*g)*w,t[2]=(a*m*s-d*p*s+d*n*r-i*m*r-a*n*g+i*p*g)*w,t[3]=(l*p*s-a*o*s-l*n*r+i*o*r+a*n*f-i*p*f)*w,t[4]=v*w,t[5]=(c*m*s-u*o*s+u*n*f-e*m*f-c*n*g+e*o*g)*w,t[6]=(u*p*s-h*m*s-u*n*r+e*m*r+h*n*g-e*p*g)*w,t[7]=(h*o*s-c*p*s+c*n*r-e*o*r-h*n*f+e*p*f)*w,t[8]=x*w,t[9]=(u*l*s-c*d*s-u*i*f+e*d*f+c*i*g-e*l*g)*w,t[10]=(h*d*s-u*a*s+u*i*r-e*d*r-h*i*g+e*a*g)*w,t[11]=(c*a*s-h*l*s-c*i*r+e*l*r+h*i*f-e*a*f)*w,t[12]=y*w,t[13]=(c*d*n-u*l*n+u*i*o-e*d*o-c*i*m+e*l*m)*w,t[14]=(u*a*n-h*d*n-u*i*p+e*d*p+h*i*m-e*a*m)*w,t[15]=(h*l*n-c*a*n+c*i*p-e*l*p-h*i*o+e*a*o)*w,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,h=t.x,a=t.y,p=t.z,r=s*h,c=s*a;return this.set(r*h+i,r*a-n*p,r*p+n*a,0,r*a+n*p,c*a+i,c*p-n*h,0,r*p-n*a,c*p+n*h,s*p*p+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,h){return this.set(1,i,s,0,t,1,h,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,h=e._y,a=e._z,p=e._w,r=s+s,c=h+h,l=a+a,o=s*r,f=s*c,u=s*l,d=h*c,m=h*l,g=a*l,_=p*r,v=p*c,x=p*l,y=i.x,b=i.y,w=i.z;return n[0]=(1-(d+g))*y,n[1]=(f+x)*y,n[2]=(u-v)*y,n[3]=0,n[4]=(f-x)*b,n[5]=(1-(o+g))*b,n[6]=(m+_)*b,n[7]=0,n[8]=(u+v)*w,n[9]=(m-_)*w,n[10]=(1-(o+d))*w,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,s=en.set(n[0],n[1],n[2]).length(),h=en.set(n[4],n[5],n[6]).length(),a=en.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],pe.copy(this);let r=1/s,c=1/h,l=1/a;return pe.elements[0]*=r,pe.elements[1]*=r,pe.elements[2]*=r,pe.elements[4]*=c,pe.elements[5]*=c,pe.elements[6]*=c,pe.elements[8]*=l,pe.elements[9]*=l,pe.elements[10]*=l,e.setFromRotationMatrix(pe),i.x=s,i.y=h,i.z=a,this}makePerspective(t,e,i,n,s,h,a=Dn){let p=this.elements,r=2*s/(e-t),c=2*s/(i-n),l=(e+t)/(e-t),o=(i+n)/(i-n),f,u;if(a===Dn)f=-(h+s)/(h-s),u=-2*h*s/(h-s);else if(a===Ps)f=-h/(h-s),u=-h*s/(h-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return p[0]=r,p[4]=0,p[8]=l,p[12]=0,p[1]=0,p[5]=c,p[9]=o,p[13]=0,p[2]=0,p[6]=0,p[10]=f,p[14]=u,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,e,i,n,s,h,a=Dn){let p=this.elements,r=1/(e-t),c=1/(i-n),l=1/(h-s),o=(e+t)*r,f=(i+n)*c,u,d;if(a===Dn)u=(h+s)*l,d=-2*l;else if(a===Ps)u=s*l,d=-1*l;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return p[0]=2*r,p[4]=0,p[8]=0,p[12]=-o,p[1]=0,p[5]=2*c,p[9]=0,p[13]=-f,p[2]=0,p[6]=0,p[10]=d,p[14]=-u,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},en=new W,pe=new ve,xr=new W(0,0,0),yr=new W(1,1,1),De=new W,zn=new W,oe=new W,Us=new ve,Ns=new Ne,pn=class M{constructor(t=0,e=0,i=0,n=M.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],h=n[4],a=n[8],p=n[1],r=n[5],c=n[9],l=n[2],o=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-h,s)):(this._x=Math.atan2(o,r),this._z=0);break;case"YXZ":this._x=Math.asin(-re(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(p,r)):(this._y=Math.atan2(-l,s),this._z=0);break;case"ZXY":this._x=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(-l,f),this._z=Math.atan2(-h,r)):(this._y=0,this._z=Math.atan2(p,s));break;case"ZYX":this._y=Math.asin(-re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(o,f),this._z=Math.atan2(p,s)):(this._x=0,this._z=Math.atan2(-h,r));break;case"YZX":this._z=Math.asin(re(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-c,r),this._y=Math.atan2(-l,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(o,r),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Us.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Us,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ns.setFromEuler(this),this.setFromQuaternion(Ns,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var Bi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},br=0,Fs=new W,nn=new Ne,Se=new ve,Hn=new W,Mn=new W,Mr=new W,wr=new Ne,Bs=new W(1,0,0),Os=new W(0,1,0),zs=new W(0,0,1),Hs={type:"added"},Sr={type:"removed"},sn={type:"childadded",child:null},Mi={type:"childremoved",child:null},Fe=class M extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:br++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=M.DEFAULT_UP.clone();let t=new W,e=new pn,i=new Ne,n=new W(1,1,1);function s(){i.setFromEuler(e,!1)}function h(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ve},normalMatrix:{value:new Ft}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=M.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=M.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nn.setFromAxisAngle(t,e),this.quaternion.multiply(nn),this}rotateOnWorldAxis(t,e){return nn.setFromAxisAngle(t,e),this.quaternion.premultiply(nn),this}rotateX(t){return this.rotateOnAxis(Bs,t)}rotateY(t){return this.rotateOnAxis(Os,t)}rotateZ(t){return this.rotateOnAxis(zs,t)}translateOnAxis(t,e){return Fs.copy(t).applyQuaternion(this.quaternion),this.position.add(Fs.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bs,t)}translateY(t){return this.translateOnAxis(Os,t)}translateZ(t){return this.translateOnAxis(zs,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Se.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Hn.copy(t):Hn.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Mn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Se.lookAt(Mn,Hn,this.up):Se.lookAt(Hn,Mn,this.up),this.quaternion.setFromRotationMatrix(Se),n&&(Se.extractRotation(n.matrixWorld),nn.setFromRotationMatrix(Se),this.quaternion.premultiply(nn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hs),sn.child=t,this.dispatchEvent(sn),sn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sr),Mi.child=t,this.dispatchEvent(Mi),Mi.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Se.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Se.multiply(t.parent.matrixWorld)),t.applyMatrix4(Se),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hs),sn.child=t,this.dispatchEvent(sn),sn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let h=this.children[i].getObjectByProperty(t,e);if(h!==void 0)return h}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,h=n.length;s<h;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mn,t,Mr),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mn,wr,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,h=n.length;s<h;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(a,p){return a[p.uuid]===void 0&&(a[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let p=a.shapes;if(Array.isArray(p))for(let r=0,c=p.length;r<c;r++){let l=p[r];s(t.shapes,l)}else s(t.shapes,p)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let p=0,r=this.material.length;p<r;p++)a.push(s(t.materials,this.material[p]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let p=this.animations[a];n.animations.push(s(t.animations,p))}}if(e){let a=h(t.geometries),p=h(t.materials),r=h(t.textures),c=h(t.images),l=h(t.shapes),o=h(t.skeletons),f=h(t.animations),u=h(t.nodes);a.length>0&&(i.geometries=a),p.length>0&&(i.materials=p),r.length>0&&(i.textures=r),c.length>0&&(i.images=c),l.length>0&&(i.shapes=l),o.length>0&&(i.skeletons=o),f.length>0&&(i.animations=f),u.length>0&&(i.nodes=u)}return i.object=n,i;function h(a){let p=[];for(let r in a){let c=a[r];delete c.metadata,p.push(c)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Fe.DEFAULT_UP=new W(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var me=new W,Te=new W,wi=new W,Ee=new W,rn=new W,an=new W,Vs=new W,Si=new W,Ti=new W,Ei=new W,Ai=new Tn,Ri=new Tn,Ci=new Tn,We=class M{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),me.subVectors(t,e),n.cross(me);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){me.subVectors(n,e),Te.subVectors(i,e),wi.subVectors(t,e);let h=me.dot(me),a=me.dot(Te),p=me.dot(wi),r=Te.dot(Te),c=Te.dot(wi),l=h*r-a*a;if(l===0)return s.set(0,0,0),null;let o=1/l,f=(r*p-a*c)*o,u=(h*c-a*p)*o;return s.set(1-f-u,u,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ee)===null?!1:Ee.x>=0&&Ee.y>=0&&Ee.x+Ee.y<=1}static getInterpolation(t,e,i,n,s,h,a,p){return this.getBarycoord(t,e,i,n,Ee)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(s,Ee.x),p.addScaledVector(h,Ee.y),p.addScaledVector(a,Ee.z),p)}static getInterpolatedAttribute(t,e,i,n,s,h){return Ai.setScalar(0),Ri.setScalar(0),Ci.setScalar(0),Ai.fromBufferAttribute(t,e),Ri.fromBufferAttribute(t,i),Ci.fromBufferAttribute(t,n),h.setScalar(0),h.addScaledVector(Ai,s.x),h.addScaledVector(Ri,s.y),h.addScaledVector(Ci,s.z),h}static isFrontFacing(t,e,i,n){return me.subVectors(i,e),Te.subVectors(t,e),me.cross(Te).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return me.subVectors(this.c,this.b),Te.subVectors(this.a,this.b),me.cross(Te).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return M.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return M.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return M.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return M.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return M.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,h,a;rn.subVectors(n,i),an.subVectors(s,i),Si.subVectors(t,i);let p=rn.dot(Si),r=an.dot(Si);if(p<=0&&r<=0)return e.copy(i);Ti.subVectors(t,n);let c=rn.dot(Ti),l=an.dot(Ti);if(c>=0&&l<=c)return e.copy(n);let o=p*l-c*r;if(o<=0&&p>=0&&c<=0)return h=p/(p-c),e.copy(i).addScaledVector(rn,h);Ei.subVectors(t,s);let f=rn.dot(Ei),u=an.dot(Ei);if(u>=0&&f<=u)return e.copy(s);let d=f*r-p*u;if(d<=0&&r>=0&&u<=0)return a=r/(r-u),e.copy(i).addScaledVector(an,a);let m=c*u-f*l;if(m<=0&&l-c>=0&&f-u>=0)return Vs.subVectors(s,n),a=(l-c)/(l-c+(f-u)),e.copy(n).addScaledVector(Vs,a);let g=1/(m+d+o);return h=d*g,a=o*g,e.copy(i).addScaledVector(rn,h).addScaledVector(an,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qs={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ue={h:0,s:0,l:0},Vn={h:0,s:0,l:0};function Pi(M,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?M+(t-M)*6*e:e<1/2?t:e<2/3?M+(t-M)*6*(2/3-e):M}var Bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=fe.workingColorSpace){if(t=dr(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,h=2*i-s;this.r=Pi(h,s,t+1/3),this.g=Pi(h,s,t),this.b=Pi(h,s,t-1/3)}return fe.toWorkingColorSpace(this,n),this}setStyle(t,e=_e){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,h=n[1],a=n[2];switch(h){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],h=s.length;if(h===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(h===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){let i=Qs[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hn(t.r),this.g=hn(t.g),this.b=hn(t.b),this}copyLinearToSRGB(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return fe.fromWorkingColorSpace(ne.copy(this),t),Math.round(re(ne.r*255,0,255))*65536+Math.round(re(ne.g*255,0,255))*256+Math.round(re(ne.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(ne.copy(this),e);let i=ne.r,n=ne.g,s=ne.b,h=Math.max(i,n,s),a=Math.min(i,n,s),p,r,c=(a+h)/2;if(a===h)p=0,r=0;else{let l=h-a;switch(r=c<=.5?l/(h+a):l/(2-h-a),h){case i:p=(n-s)/l+(n<s?6:0);break;case n:p=(s-i)/l+2;break;case s:p=(i-n)/l+4;break}p/=6}return t.h=p,t.s=r,t.l=c,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(ne.copy(this),e),t.r=ne.r,t.g=ne.g,t.b=ne.b,t}getStyle(t=_e){fe.fromWorkingColorSpace(ne.copy(this),t);let e=ne.r,i=ne.g,n=ne.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ue),this.setHSL(Ue.h+t,Ue.s+e,Ue.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ue),t.getHSL(Vn);let i=fi(Ue.h,Vn.h,e),n=fi(Ue.s,Vn.s,e),s=fi(Ue.l,Vn.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ne=new Bt;Bt.NAMES=Qs;var Tr=0,ei=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tr++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=hs,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fs,this.blendDst=ds,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=jn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rs,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Je,this.stencilZFail=Je,this.stencilZPass=Je,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(i.blending=this.blending),this.side!==Sn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fs&&(i.blendSrc=this.blendSrc),this.blendDst!==ds&&(i.blendDst=this.blendDst),this.blendEquation!==us&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==jn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rs&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Je&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Je&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Je&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let h=[];for(let a in s){let p=s[a];delete p.metadata,h.push(p)}return h}if(e){let s=n(t.textures),h=n(t.images);s.length>0&&(i.textures=s),h.length>0&&(i.images=h)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},En=class extends ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=cr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Kt=new W,Gn=new te,Jt=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Cs,this.updateRanges=[],this.gpuType=hr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix3(t),this.setXY(e,Gn.x,Gn.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Kt.fromBufferAttribute(this,e),Kt.applyMatrix3(t),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Kt.fromBufferAttribute(this,e),Kt.applyMatrix4(t),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Kt.fromBufferAttribute(this,e),Kt.applyNormalMatrix(t),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Kt.fromBufferAttribute(this,e),Kt.transformDirection(t),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=vn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ie(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),i=ie(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),i=ie(i,this.array),n=ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),i=ie(i,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Cs&&(t.usage=this.usage),t}};var Oi=class extends Jt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var zi=class extends Jt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ce=class extends Jt{constructor(t,e,i){super(new Float32Array(t),e,i)}},Er=0,he=new ve,ki=new Fe,on=new W,le=new Xe,wn=new Xe,Qt=new W,xe=class M extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Er++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pr(t)?zi:Oi)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ft().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return he.makeRotationFromQuaternion(t),this.applyMatrix4(he),this}rotateX(t){return he.makeRotationX(t),this.applyMatrix4(he),this}rotateY(t){return he.makeRotationY(t),this.applyMatrix4(he),this}rotateZ(t){return he.makeRotationZ(t),this.applyMatrix4(he),this}translate(t,e,i){return he.makeTranslation(t,e,i),this.applyMatrix4(he),this}scale(t,e,i){return he.makeScale(t,e,i),this.applyMatrix4(he),this}lookAt(t){return ki.lookAt(t),ki.updateMatrix(),this.applyMatrix4(ki.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(on).negate(),this.translate(on.x,on.y,on.z),this}setFromPoints(t){let e=[];for(let i=0,n=t.length;i<n;i++){let s=t[i];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ce(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];le.setFromBufferAttribute(s),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,le.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,le.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(le.min),this.boundingBox.expandByPoint(le.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(le.setFromBufferAttribute(t),e)for(let s=0,h=e.length;s<h;s++){let a=e[s];wn.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(le.min,wn.min),le.expandByPoint(Qt),Qt.addVectors(le.max,wn.max),le.expandByPoint(Qt)):(le.expandByPoint(wn.min),le.expandByPoint(wn.max))}le.getCenter(i);let n=0;for(let s=0,h=t.count;s<h;s++)Qt.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Qt));if(e)for(let s=0,h=e.length;s<h;s++){let a=e[s],p=this.morphTargetsRelative;for(let r=0,c=a.count;r<c;r++)Qt.fromBufferAttribute(a,r),p&&(on.fromBufferAttribute(t,r),Qt.add(on)),n=Math.max(n,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*i.count),4));let h=this.getAttribute("tangent"),a=[],p=[];for(let T=0;T<i.count;T++)a[T]=new W,p[T]=new W;let r=new W,c=new W,l=new W,o=new te,f=new te,u=new te,d=new W,m=new W;function g(T,L,O){r.fromBufferAttribute(i,T),c.fromBufferAttribute(i,L),l.fromBufferAttribute(i,O),o.fromBufferAttribute(s,T),f.fromBufferAttribute(s,L),u.fromBufferAttribute(s,O),c.sub(r),l.sub(r),f.sub(o),u.sub(o);let P=1/(f.x*u.y-u.x*f.y);isFinite(P)&&(d.copy(c).multiplyScalar(u.y).addScaledVector(l,-f.y).multiplyScalar(P),m.copy(l).multiplyScalar(f.x).addScaledVector(c,-u.x).multiplyScalar(P),a[T].add(d),a[L].add(d),a[O].add(d),p[T].add(m),p[L].add(m),p[O].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let T=0,L=_.length;T<L;++T){let O=_[T],P=O.start,C=O.count;for(let A=P,S=P+C;A<S;A+=3)g(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let v=new W,x=new W,y=new W,b=new W;function w(T){y.fromBufferAttribute(n,T),b.copy(y);let L=a[T];v.copy(L),v.sub(y.multiplyScalar(y.dot(L))).normalize(),x.crossVectors(b,L);let P=x.dot(p[T])<0?-1:1;h.setXYZW(T,v.x,v.y,v.z,P)}for(let T=0,L=_.length;T<L;++T){let O=_[T],P=O.start,C=O.count;for(let A=P,S=P+C;A<S;A+=3)w(t.getX(A+0)),w(t.getX(A+1)),w(t.getX(A+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let o=0,f=i.count;o<f;o++)i.setXYZ(o,0,0,0);let n=new W,s=new W,h=new W,a=new W,p=new W,r=new W,c=new W,l=new W;if(t)for(let o=0,f=t.count;o<f;o+=3){let u=t.getX(o+0),d=t.getX(o+1),m=t.getX(o+2);n.fromBufferAttribute(e,u),s.fromBufferAttribute(e,d),h.fromBufferAttribute(e,m),c.subVectors(h,s),l.subVectors(n,s),c.cross(l),a.fromBufferAttribute(i,u),p.fromBufferAttribute(i,d),r.fromBufferAttribute(i,m),a.add(c),p.add(c),r.add(c),i.setXYZ(u,a.x,a.y,a.z),i.setXYZ(d,p.x,p.y,p.z),i.setXYZ(m,r.x,r.y,r.z)}else for(let o=0,f=e.count;o<f;o+=3)n.fromBufferAttribute(e,o+0),s.fromBufferAttribute(e,o+1),h.fromBufferAttribute(e,o+2),c.subVectors(h,s),l.subVectors(n,s),c.cross(l),i.setXYZ(o+0,c.x,c.y,c.z),i.setXYZ(o+1,c.x,c.y,c.z),i.setXYZ(o+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qt.fromBufferAttribute(t,e),Qt.normalize(),t.setXYZ(e,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function t(a,p){let r=a.array,c=a.itemSize,l=a.normalized,o=new r.constructor(p.length*c),f=0,u=0;for(let d=0,m=p.length;d<m;d++){a.isInterleavedBufferAttribute?f=p[d]*a.data.stride+a.offset:f=p[d]*c;for(let g=0;g<c;g++)o[u++]=r[f++]}return new Jt(o,c,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new M,i=this.index.array,n=this.attributes;for(let a in n){let p=n[a],r=t(p,i);e.setAttribute(a,r)}let s=this.morphAttributes;for(let a in s){let p=[],r=s[a];for(let c=0,l=r.length;c<l;c++){let o=r[c],f=t(o,i);p.push(f)}e.morphAttributes[a]=p}e.morphTargetsRelative=this.morphTargetsRelative;let h=this.groups;for(let a=0,p=h.length;a<p;a++){let r=h[a];e.addGroup(r.start,r.count,r.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let p=this.parameters;for(let r in p)p[r]!==void 0&&(t[r]=p[r]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let p in i){let r=i[p];t.data.attributes[p]=r.toJSON(t.data)}let n={},s=!1;for(let p in this.morphAttributes){let r=this.morphAttributes[p],c=[];for(let l=0,o=r.length;l<o;l++){let f=r[l];c.push(f.toJSON(t.data))}c.length>0&&(n[p]=c,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let r in n){let c=n[r];this.setAttribute(r,c.clone(e))}let s=t.morphAttributes;for(let r in s){let c=[],l=s[r];for(let o=0,f=l.length;o<f;o++)c.push(l[o].clone(e));this.morphAttributes[r]=c}this.morphTargetsRelative=t.morphTargetsRelative;let h=t.groups;for(let r=0,c=h.length;r<c;r++){let l=h[r];this.addGroup(l.start,l.count,l.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gs=new ve,Ve=new Fi,Wn=new dn,Ws=new W,Xn=new W,qn=new W,Yn=new W,Ii=new W,Zn=new W,Xs=new W,$n=new W,Ae=class extends Fe{constructor(t=new xe,e=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,h=n.length;s<h;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,h=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(s&&a){Zn.set(0,0,0);for(let p=0,r=s.length;p<r;p++){let c=a[p],l=s[p];c!==0&&(Ii.fromBufferAttribute(l,t),h?Zn.addScaledVector(Ii,c):Zn.addScaledVector(Ii.sub(e),c))}e.add(Zn)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wn.copy(i.boundingSphere),Wn.applyMatrix4(s),Ve.copy(t.ray).recast(t.near),!(Wn.containsPoint(Ve.origin)===!1&&(Ve.intersectSphere(Wn,Ws)===null||Ve.origin.distanceToSquared(Ws)>(t.far-t.near)**2))&&(Gs.copy(s).invert(),Ve.copy(t.ray).applyMatrix4(Gs),!(i.boundingBox!==null&&Ve.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ve)))}_computeIntersections(t,e,i){let n,s=this.geometry,h=this.material,a=s.index,p=s.attributes.position,r=s.attributes.uv,c=s.attributes.uv1,l=s.attributes.normal,o=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(h))for(let u=0,d=o.length;u<d;u++){let m=o[u],g=h[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,y=v;x<y;x+=3){let b=a.getX(x),w=a.getX(x+1),T=a.getX(x+2);n=Jn(this,g,t,i,r,c,l,b,w,T),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let u=Math.max(0,f.start),d=Math.min(a.count,f.start+f.count);for(let m=u,g=d;m<g;m+=3){let _=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);n=Jn(this,h,t,i,r,c,l,_,v,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(p!==void 0)if(Array.isArray(h))for(let u=0,d=o.length;u<d;u++){let m=o[u],g=h[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(p.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,y=v;x<y;x+=3){let b=x,w=x+1,T=x+2;n=Jn(this,g,t,i,r,c,l,b,w,T),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let u=Math.max(0,f.start),d=Math.min(p.count,f.start+f.count);for(let m=u,g=d;m<g;m+=3){let _=m,v=m+1,x=m+2;n=Jn(this,h,t,i,r,c,l,_,v,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Ar(M,t,e,i,n,s,h,a){let p;if(t.side===Zs?p=i.intersectTriangle(h,s,n,!0,a):p=i.intersectTriangle(n,s,h,t.side===Sn,a),p===null)return null;$n.copy(a),$n.applyMatrix4(M.matrixWorld);let r=e.ray.origin.distanceTo($n);return r<e.near||r>e.far?null:{distance:r,point:$n.clone(),object:M}}function Jn(M,t,e,i,n,s,h,a,p,r){M.getVertexPosition(a,Xn),M.getVertexPosition(p,qn),M.getVertexPosition(r,Yn);let c=Ar(M,t,e,i,Xn,qn,Yn,Xs);if(c){let l=new W;We.getBarycoord(Xs,Xn,qn,Yn,l),n&&(c.uv=We.getInterpolatedAttribute(n,a,p,r,l,new te)),s&&(c.uv1=We.getInterpolatedAttribute(s,a,p,r,l,new te)),h&&(c.normal=We.getInterpolatedAttribute(h,a,p,r,l,new W),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let o={a,b:p,c:r,normal:new W,materialIndex:0};We.getNormal(Xn,qn,Yn,o.normal),c.face=o,c.barycoord=l}return c}function Rr(M){let t={};for(let e in M){t[e]={};for(let i in M[e]){let n=M[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function se(M){let t={};for(let e=0;e<M.length;e++){let i=Rr(M[e]);for(let n in i)t[n]=i[n]}return t}var Cr=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pr=`#ifdef USE_ALPHAHASH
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
#endif`,kr=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ir=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lr=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dr=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ur=`#ifdef USE_AOMAP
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
#endif`,Nr=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fr=`#ifdef USE_BATCHING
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
#endif`,Br=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Or=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zr=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hr=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vr=`#ifdef USE_IRIDESCENCE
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
#endif`,Gr=`#ifdef USE_BUMPMAP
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
#endif`,Wr=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yr=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zr=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$r=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jr=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kr=`#if defined( USE_COLOR_ALPHA )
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
#endif`,jr=`#define PI 3.141592653589793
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
} // validated`,Qr=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ta=`vec3 transformedNormal = objectNormal;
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
#endif`,ea=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,na=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ia=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sa=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ra="gl_FragColor = linearToOutputTexel( gl_FragColor );",aa=`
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
}`,oa=`#ifdef USE_ENVMAP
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
#endif`,la=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ca=`#ifdef USE_ENVMAP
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
#endif`,ha=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ua=`#ifdef USE_ENVMAP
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
#endif`,fa=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,da=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pa=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ma=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ga=`#ifdef USE_GRADIENTMAP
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
}`,_a=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,va=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xa=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ya=`uniform bool receiveShadow;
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
#endif`,ba=`#ifdef USE_ENVMAP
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
#endif`,Ma=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wa=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sa=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ta=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ea=`PhysicalMaterial material;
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
#endif`,Aa=`struct PhysicalMaterial {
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
}`,Ra=`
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
#endif`,Ca=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pa=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ka=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ia=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,La=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Da=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ua=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Na=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fa=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ba=`#if defined( USE_POINTS_UV )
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
#endif`,Oa=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,za=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ha=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Va=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ga=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wa=`#ifdef USE_MORPHTARGETS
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
#endif`,Xa=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qa=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ya=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Za=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$a=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ja=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ka=`#ifdef USE_NORMALMAP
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
#endif`,ja=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qa=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,to=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,eo=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,no=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,io=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,so=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ro=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ao=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oo=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lo=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,co=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ho=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uo=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fo=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,po=`float getShadowMask() {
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
}`,mo=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,go=`#ifdef USE_SKINNING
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
#endif`,_o=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vo=`#ifdef USE_SKINNING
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
#endif`,xo=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yo=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bo=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mo=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wo=`#ifdef USE_TRANSMISSION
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
#endif`,So=`#ifdef USE_TRANSMISSION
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
#endif`,To=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eo=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ao=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ro=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Co=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Po=`uniform sampler2D t2D;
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
}`,ko=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Io=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Do=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uo=`#include <common>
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
}`,No=`#if DEPTH_PACKING == 3200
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
}`,Fo=`#define DISTANCE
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
}`,Bo=`#define DISTANCE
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
}`,Oo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zo=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ho=`uniform float scale;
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
}`,Vo=`uniform vec3 diffuse;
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
}`,Go=`#include <common>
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
}`,Wo=`uniform vec3 diffuse;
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
}`,Xo=`#define LAMBERT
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
}`,qo=`#define LAMBERT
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
}`,Yo=`#define MATCAP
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
}`,Zo=`#define MATCAP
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
}`,$o=`#define NORMAL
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
}`,Jo=`#define NORMAL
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
}`,Ko=`#define PHONG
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
}`,jo=`#define PHONG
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
}`,Qo=`#define STANDARD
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
}`,tl=`#define STANDARD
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
}`,el=`#define TOON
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
}`,nl=`#define TOON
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
}`,il=`uniform float size;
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
}`,sl=`uniform vec3 diffuse;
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
}`,rl=`#include <common>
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
}`,al=`uniform vec3 color;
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
}`,ol=`uniform float rotation;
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
}`,ll=`uniform vec3 diffuse;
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
}`,Lt={alphahash_fragment:Cr,alphahash_pars_fragment:Pr,alphamap_fragment:kr,alphamap_pars_fragment:Ir,alphatest_fragment:Lr,alphatest_pars_fragment:Dr,aomap_fragment:Ur,aomap_pars_fragment:Nr,batching_pars_vertex:Fr,batching_vertex:Br,begin_vertex:Or,beginnormal_vertex:zr,bsdfs:Hr,iridescence_fragment:Vr,bumpmap_pars_fragment:Gr,clipping_planes_fragment:Wr,clipping_planes_pars_fragment:Xr,clipping_planes_pars_vertex:qr,clipping_planes_vertex:Yr,color_fragment:Zr,color_pars_fragment:$r,color_pars_vertex:Jr,color_vertex:Kr,common:jr,cube_uv_reflection_fragment:Qr,defaultnormal_vertex:ta,displacementmap_pars_vertex:ea,displacementmap_vertex:na,emissivemap_fragment:ia,emissivemap_pars_fragment:sa,colorspace_fragment:ra,colorspace_pars_fragment:aa,envmap_fragment:oa,envmap_common_pars_fragment:la,envmap_pars_fragment:ca,envmap_pars_vertex:ha,envmap_physical_pars_fragment:ba,envmap_vertex:ua,fog_vertex:fa,fog_pars_vertex:da,fog_fragment:pa,fog_pars_fragment:ma,gradientmap_pars_fragment:ga,lightmap_pars_fragment:_a,lights_lambert_fragment:va,lights_lambert_pars_fragment:xa,lights_pars_begin:ya,lights_toon_fragment:Ma,lights_toon_pars_fragment:wa,lights_phong_fragment:Sa,lights_phong_pars_fragment:Ta,lights_physical_fragment:Ea,lights_physical_pars_fragment:Aa,lights_fragment_begin:Ra,lights_fragment_maps:Ca,lights_fragment_end:Pa,logdepthbuf_fragment:ka,logdepthbuf_pars_fragment:Ia,logdepthbuf_pars_vertex:La,logdepthbuf_vertex:Da,map_fragment:Ua,map_pars_fragment:Na,map_particle_fragment:Fa,map_particle_pars_fragment:Ba,metalnessmap_fragment:Oa,metalnessmap_pars_fragment:za,morphinstance_vertex:Ha,morphcolor_vertex:Va,morphnormal_vertex:Ga,morphtarget_pars_vertex:Wa,morphtarget_vertex:Xa,normal_fragment_begin:qa,normal_fragment_maps:Ya,normal_pars_fragment:Za,normal_pars_vertex:$a,normal_vertex:Ja,normalmap_pars_fragment:Ka,clearcoat_normal_fragment_begin:ja,clearcoat_normal_fragment_maps:Qa,clearcoat_pars_fragment:to,iridescence_pars_fragment:eo,opaque_fragment:no,packing:io,premultiplied_alpha_fragment:so,project_vertex:ro,dithering_fragment:ao,dithering_pars_fragment:oo,roughnessmap_fragment:lo,roughnessmap_pars_fragment:co,shadowmap_pars_fragment:ho,shadowmap_pars_vertex:uo,shadowmap_vertex:fo,shadowmask_pars_fragment:po,skinbase_vertex:mo,skinning_pars_vertex:go,skinning_vertex:_o,skinnormal_vertex:vo,specularmap_fragment:xo,specularmap_pars_fragment:yo,tonemapping_fragment:bo,tonemapping_pars_fragment:Mo,transmission_fragment:wo,transmission_pars_fragment:So,uv_pars_fragment:To,uv_pars_vertex:Eo,uv_vertex:Ao,worldpos_vertex:Ro,background_vert:Co,background_frag:Po,backgroundCube_vert:ko,backgroundCube_frag:Io,cube_vert:Lo,cube_frag:Do,depth_vert:Uo,depth_frag:No,distanceRGBA_vert:Fo,distanceRGBA_frag:Bo,equirect_vert:Oo,equirect_frag:zo,linedashed_vert:Ho,linedashed_frag:Vo,meshbasic_vert:Go,meshbasic_frag:Wo,meshlambert_vert:Xo,meshlambert_frag:qo,meshmatcap_vert:Yo,meshmatcap_frag:Zo,meshnormal_vert:$o,meshnormal_frag:Jo,meshphong_vert:Ko,meshphong_frag:jo,meshphysical_vert:Qo,meshphysical_frag:tl,meshtoon_vert:el,meshtoon_frag:nl,points_vert:il,points_frag:sl,shadow_vert:rl,shadow_frag:al,sprite_vert:ol,sprite_frag:ll},ot={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},qs={basic:{uniforms:se([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:se([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:se([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:se([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:se([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:se([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:se([ot.points,ot.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:se([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:se([ot.common,ot.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:se([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:se([ot.sprite,ot.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distanceRGBA:{uniforms:se([ot.common,ot.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distanceRGBA_vert,fragmentShader:Lt.distanceRGBA_frag},shadow:{uniforms:se([ot.lights,ot.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};qs.physical={uniforms:se([qs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var Ge=(1+Math.sqrt(5))/2,ln=1/Ge,Il=[new W(-Ge,ln,0),new W(Ge,ln,0),new W(-ln,0,Ge),new W(ln,0,Ge),new W(0,Ge,-ln),new W(0,Ge,ln),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)];var Ll=new Float32Array(16),Dl=new Float32Array(9),Ul=new Float32Array(4);var Nl={[ps]:ms,[gs]:xs,[_s]:ys,[jn]:vs,[ms]:ps,[xs]:gs,[ys]:_s,[vs]:jn};var An=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ni=class extends fn{constructor(t,e,i,n,s,h,a,p,r){super(t,e,i,n,s,h,a,p,r),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mn=class extends ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ur,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Kn(M,t,e){return!M||!e&&M.constructor===t?M:typeof t.BYTES_PER_ELEMENT=="number"?new t(M):Array.prototype.slice.call(M)}function cl(M){return ArrayBuffer.isView(M)&&!(M instanceof DataView)}var gn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];t:{e:{let h;n:{i:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=e[++i],t<n)break e}h=e.length;break n}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let p=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===p)break;if(n=s,s=e[--i-1],t>=s)break e}h=i,i=0;break n}break t}for(;i<h;){let a=i+h>>>1;t<e[a]?h=a:i=a+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let h=0;h!==n;++h)e[h]=i[s+h];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hi=class extends gn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ms,endingEnd:Ms}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,h=t+1,a=n[s],p=n[h];if(a===void 0)switch(this.getSettings_().endingStart){case ws:s=t,a=2*e-i;break;case Ss:s=n.length-2,a=e+n[s]-n[s+1];break;default:s=t,a=i}if(p===void 0)switch(this.getSettings_().endingEnd){case ws:h=t,p=2*i-e;break;case Ss:h=1,p=i+n[1]-n[0];break;default:h=t-1,p=e}let r=(i-e)*.5,c=this.valueSize;this._weightPrev=r/(e-a),this._weightNext=r/(p-i),this._offsetPrev=s*c,this._offsetNext=h*c}interpolate_(t,e,i,n){let s=this.resultBuffer,h=this.sampleValues,a=this.valueSize,p=t*a,r=p-a,c=this._offsetPrev,l=this._offsetNext,o=this._weightPrev,f=this._weightNext,u=(i-e)/(n-e),d=u*u,m=d*u,g=-o*m+2*o*d-o*u,_=(1+o)*m+(-1.5-2*o)*d+(-.5+o)*u+1,v=(-1-f)*m+(1.5+f)*d+.5*u,x=f*m-f*d;for(let y=0;y!==a;++y)s[y]=g*h[c+y]+_*h[r+y]+v*h[p+y]+x*h[l+y];return s}},Vi=class extends gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,h=this.sampleValues,a=this.valueSize,p=t*a,r=p-a,c=(i-e)/(n-e),l=1-c;for(let o=0;o!==a;++o)s[o]=h[r+o]*l+h[p+o]*c;return s}},Gi=class extends gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ge=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Kn(e,this.TimeBufferType),this.values=Kn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Kn(t.times,Array),values:Kn(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Gi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hi(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ti:e=this.InterpolantFactoryMethodDiscrete;break;case Li:e=this.InterpolantFactoryMethodLinear;break;case ui:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ti;case this.InterpolantFactoryMethodLinear:return Li;case this.InterpolantFactoryMethodSmooth:return ui}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,h=n-1;for(;s!==n&&i[s]<t;)++s;for(;h!==-1&&i[h]>e;)--h;if(++h,s!==0||h!==n){s>=h&&(h=Math.max(h,1),s=h-1);let a=this.getValueSize();this.times=i.slice(s,h),this.values=this.values.slice(s*a,h*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let h=null;for(let a=0;a!==s;a++){let p=i[a];if(typeof p=="number"&&isNaN(p)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,p),t=!1;break}if(h!==null&&h>p){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,p,h),t=!1;break}h=p}if(n!==void 0&&cl(n))for(let a=0,p=n.length;a!==p;++a){let r=n[a];if(isNaN(r)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,r),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ui,s=t.length-1,h=1;for(let a=1;a<s;++a){let p=!1,r=t[a],c=t[a+1];if(r!==c&&(a!==1||r!==t[0]))if(n)p=!0;else{let l=a*i,o=l-i,f=l+i;for(let u=0;u!==i;++u){let d=e[l+u];if(d!==e[o+u]||d!==e[f+u]){p=!0;break}}}if(p){if(a!==h){t[h]=t[a];let l=a*i,o=h*i;for(let f=0;f!==i;++f)e[o+f]=e[l+f]}++h}}if(s>0){t[h]=t[s];for(let a=s*i,p=h*i,r=0;r!==i;++r)e[p+r]=e[a+r];++h}return h!==t.length?(this.times=t.slice(0,h),this.values=e.slice(0,h*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};ge.prototype.TimeBufferType=Float32Array;ge.prototype.ValueBufferType=Float32Array;ge.prototype.DefaultInterpolation=Li;var qe=class extends ge{constructor(t,e,i){super(t,e,i)}};qe.prototype.ValueTypeName="bool";qe.prototype.ValueBufferType=Array;qe.prototype.DefaultInterpolation=ti;qe.prototype.InterpolantFactoryMethodLinear=void 0;qe.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends ge{};Wi.prototype.ValueTypeName="color";var Xi=class extends ge{};Xi.prototype.ValueTypeName="number";var qi=class extends gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,h=this.sampleValues,a=this.valueSize,p=(i-e)/(n-e),r=t*a;for(let c=r+a;r!==c;r+=4)Ne.slerpFlat(s,0,h,r-a,h,r,p);return s}},ii=class extends ge{InterpolantFactoryMethodLinear(t){return new qi(this.times,this.values,this.getValueSize(),t)}};ii.prototype.ValueTypeName="quaternion";ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Ye=class extends ge{constructor(t,e,i){super(t,e,i)}};Ye.prototype.ValueTypeName="string";Ye.prototype.ValueBufferType=Array;Ye.prototype.DefaultInterpolation=ti;Ye.prototype.InterpolantFactoryMethodLinear=void 0;Ye.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends ge{};Yi.prototype.ValueTypeName="vector";var Zi=class{constructor(t,e,i){let n=this,s=!1,h=0,a=0,p,r=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(c){a++,s===!1&&n.onStart!==void 0&&n.onStart(c,h,a),s=!0},this.itemEnd=function(c){h++,n.onProgress!==void 0&&n.onProgress(c,h,a),h===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return p?p(c):c},this.setURLModifier=function(c){return p=c,this},this.addHandler=function(c,l){return r.push(c,l),this},this.removeHandler=function(c){let l=r.indexOf(c);return l!==-1&&r.splice(l,2),this},this.getHandler=function(c){for(let l=0,o=r.length;l<o;l+=2){let f=r[l],u=r[l+1];if(f.global&&(f.lastIndex=0),f.test(c))return u}return null}}},hl=new Zi,$i=class{constructor(t){this.manager=t!==void 0?t:hl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};$i.DEFAULT_MATERIAL_NAME="__DEFAULT";var es="\\[\\]\\.:\\/",ul=new RegExp("["+es+"]","g"),ns="[^"+es+"]",fl="[^"+es.replace("\\.","")+"]",dl=/((?:WC+[\/:])*)/.source.replace("WC",ns),pl=/(WCOD+)?/.source.replace("WCOD",fl),ml=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ns),gl=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ns),_l=new RegExp("^"+dl+pl+ml+gl+"$"),vl=["material","materials","bones","map"],Ji=class{constructor(t,e,i){let n=i||Zt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Zt=class M{constructor(t,e,i){this.path=e,this.parsedPath=i||M.parseTrackName(e),this.node=M.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new M.Composite(t,e,i):new M(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ul,"")}static parseTrackName(t){let e=_l.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);vl.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let h=0;h<s.length;h++){let a=s[h];if(a.name===e||a.uuid===e)return a;let p=i(a.children);if(p)return p}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=M.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let r=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===r){r=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(r!==void 0){if(t[r]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[r]}}let h=t[n];if(h===void 0){let r=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+r+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let p=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}p=this.BindingType.ArrayElement,this.resolvedProperty=h,this.propertyIndex=s}else h.fromArray!==void 0&&h.toArray!==void 0?(p=this.BindingType.HasFromToArray,this.resolvedProperty=h):Array.isArray(h)?(p=this.BindingType.EntireArray,this.resolvedProperty=h):this.propertyName=n;this.getValue=this.GetterByBindingType[p],this.setValue=this.SetterByBindingTypeAndVersioning[p][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=Ji;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fl=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ys}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ys);var Bl={2026:{mass:800,cgH:.28,frontW:.45,izz:1150,powerICE:4e5,powerERS:35e4,ersFadeFrom:290/3.6,ersFadeTo:345/3.6,rpmIdle:4200,rpmMax:12e3,rpmLimit:12400,rpmLaunch:8500,cyl:6,gearsKmh:[98,132,166,200,236,272,310,352],shiftTime:.035,claZ:4.3,cdaZ:1.26,claX:2.7,cdaX:.82,aeroFront:.4,mu:1.95,brakeTq:9e3,brakeFront:.56,engBrake:.14,turboLag:.06,mode:"active",steerLock:.36,lineGrip:.78},2010:{mass:620,cgH:.28,frontW:.46,izz:1050,powerICE:56e4,powerERS:0,ersFadeFrom:999,ersFadeTo:1e3,rpmIdle:5e3,rpmMax:18e3,rpmLimit:18300,rpmLaunch:11500,cyl:8,gearsKmh:[118,157,194,229,261,291,321],shiftTime:.03,claZ:4.1,cdaZ:1.22,claX:4.1,cdaX:1.22,aeroFront:.41,mu:1.95,brakeTq:9e3,brakeFront:.57,engBrake:.14,turboLag:.02,mode:"none",steerLock:.36,lineGrip:.78},2006:{mass:605,cgH:.29,frontW:.46,izz:1020,powerICE:565e3,powerERS:0,ersFadeFrom:999,ersFadeTo:1e3,rpmIdle:5e3,rpmMax:19e3,rpmLimit:19300,rpmLaunch:12e3,cyl:8,gearsKmh:[116,155,191,226,258,288,318],shiftTime:.035,claZ:3.8,cdaZ:1.2,claX:3.8,cdaX:1.2,aeroFront:.41,mu:1.8,brakeTq:8800,brakeFront:.58,engBrake:.14,turboLag:.02,mode:"none",steerLock:.37,lineGrip:.75}};var er=22;function xl(M){return function(){M|=0,M=M+1831565813|0;let t=Math.imul(M^M>>>15,1|M);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function I(M,t,e=0){let i=Math.imul(M|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,2147483647);return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967296}var yl=.5*(Math.sqrt(3)-1),Cn=(3-Math.sqrt(3))/6,is=new Int8Array([1,-1,1,-1,1,-1,0,0]),ss=new Int8Array([1,1,-1,-1,0,0,1,-1]),_n=class{constructor(t){let e=xl(t*9973+17),i=new Uint8Array(256);for(let n=0;n<256;n++)i[n]=n;for(let n=255;n>0;n--){let s=e()*(n+1)|0,h=i[n];i[n]=i[s],i[s]=h}this.perm=new Uint8Array(512);for(let n=0;n<512;n++)this.perm[n]=i[n&255]}n2(t,e){let i=this.perm,n=(t+e)*yl,s=Math.floor(t+n),h=Math.floor(e+n),a=(s+h)*Cn,p=t-(s-a),r=e-(h-a),c=p>r?1:0,l=p>r?0:1,o=p-c+Cn,f=r-l+Cn,u=p-1+2*Cn,d=r-1+2*Cn,m=s&255,g=h&255,_=0,v,x;return v=.5-p*p-r*r,v>0&&(x=i[m+i[g]]&7,v*=v,_+=v*v*(is[x]*p+ss[x]*r)),v=.5-o*o-f*f,v>0&&(x=i[m+c+i[g+l]]&7,v*=v,_+=v*v*(is[x]*o+ss[x]*f)),v=.5-u*u-d*d,v>0&&(x=i[m+1+i[g+1]]&7,v*=v,_+=v*v*(is[x]*u+ss[x]*d)),70*_}fbm(t,e,i=4,n=2,s=.5){let h=1,a=1,p=0,r=0;for(let c=0;c<i;c++)p+=h*this.n2(t*a,e*a),r+=h,h*=s,a*=n;return p/r}ridge(t,e,i=4){let n=1,s=1,h=0,a=0;for(let p=0;p<i;p++){let r=1-Math.abs(this.n2(t*s,e*s));h+=n*r*r,a+=n,n*=.5,s*=2}return h/a}},j=(M,t,e)=>{let i=Math.min(1,Math.max(0,(e-M)/(t-M)));return i*i*(3-2*i)},Q=(M,t,e)=>M+(t-M)*e,ft=(M,t,e)=>M<t?t:M>e?e:M;var qt={uFogSun:{value:new W(0,1,0)},uFogSunCol:{value:new Bt(16777215)},uFogBase:{value:60},uCaus:{value:0},uCausT:{value:0},uCausTop:{value:0},uFogHazeCol:{value:new Bt(14215935)},uFogHazeAmt:{value:.36},uCaveCaus:{value:0},uCaveWaterY:{value:60},uRtxTime:{value:0},uRtxActive:{value:1},uRtxSunWarm:{value:new Bt(1.12,1.03,.91)},uRtxSkyBounce:{value:new Bt(.76,.91,1.18)},uRtxGroundBounce:{value:new Bt(.08,.07,.05)},uRtxEmissive:{value:1.28},uRtxSpecBoost:{value:.68},uRtxRoadSheen:{value:.34},uShadowCenter:{value:new W(0,0,0)},uShadowRadius:{value:168},uShadowFarAmt:{value:1}},Be=Lt;Be.fog_pars_vertex=`#ifdef USE_FOG
varying float vFogDepth;
varying vec3 vFogW;
#endif`;Be.fog_vertex=`#ifdef USE_FOG
vFogDepth = - mvPosition.z;
vFogW = (modelMatrix * vec4(transformed, 1.0)).xyz;
#endif`;Be.fog_pars_fragment=`#ifdef USE_FOG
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
#endif`;Be.fog_fragment=`#ifdef USE_FOG
  vec3 fv = vFogW - cameraPosition; float fd = length(fv); vec3 fdir = fv / max(fd, 1e-3);
  if (uCaus > 0.001) {
    // Vivid sunlit underwater caustic ribbons dancing across sandy seabed, coral reefs & ruins
    float cd = clamp((uCausTop - vFogW.y) / 68.0, 0.0, 1.0);
    float cDist = 1.0 - smoothstep(85.0, 195.0, fd);
    float cNet = causNet(vFogW.xz * 0.22 + vec2(uCausT * 0.04, -uCausT * 0.03)) * 2.25
               + causNet(vFogW.xz * 0.46 + vec2(3.1 - uCausT * 0.05, 1.7)) * 0.92;
    vec3 cTint = mix(vec3(0.46, 0.96, 1.08), vec3(0.96, 1.00, 0.90), clamp(cNet * 0.42, 0.0, 1.0));
    gl_FragColor.rgb *= 1.0 + uCaus * (1.0 - cd * 0.52) * cDist * cNet * cTint * 0.88;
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
  if (uCaus > 0.001) {
    // Bright sunlit tropical underwater vertical column gradient (radiant sky-aqua above -> rich sapphire below)
    float upGrad = smoothstep(-0.22, 0.52, fdir.y);
    vec3 deepOceanFog = mix(fogColor * vec3(0.76, 0.90, 1.12), uFogHazeCol * 0.72, 0.35);
    vec3 brightOceanFog = mix(uFogHazeCol, vec3(0.28, 0.80, 1.02), 0.32);
    baseFog = mix(deepOceanFog, brightOceanFog, upGrad);
    mie *= 0.85;
  }
  vec3 fc = baseFog + uFogSunCol * mie;
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fc, clamp(fogF, 0.0, 0.96));
#endif`;var nr=`		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif`;Be.lights_fragment_begin&&Be.lights_fragment_begin.includes(nr)&&(Be.lights_fragment_begin=Be.lights_fragment_begin.replace(nr,`		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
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
		#endif`));function wl(M){M.uniforms.uFogSun=qt.uFogSun,M.uniforms.uFogSunCol=qt.uFogSunCol,M.uniforms.uFogBase=qt.uFogBase,M.uniforms.uFogHazeCol=qt.uFogHazeCol,M.uniforms.uFogHazeAmt=qt.uFogHazeAmt,M.uniforms.uCaus=qt.uCaus,M.uniforms.uCausT=qt.uCausT,M.uniforms.uCausTop=qt.uCausTop,M.uniforms.uCaveCaus=qt.uCaveCaus,M.uniforms.uCaveWaterY=qt.uCaveWaterY,M.uniforms.uRtxTime=qt.uRtxTime,M.uniforms.uRtxActive=qt.uRtxActive,M.uniforms.uRtxSunWarm=qt.uRtxSunWarm,M.uniforms.uRtxSkyBounce=qt.uRtxSkyBounce,M.uniforms.uRtxGroundBounce=qt.uRtxGroundBounce,M.uniforms.uRtxEmissive=qt.uRtxEmissive,M.uniforms.uRtxSpecBoost=qt.uRtxSpecBoost,M.uniforms.uRtxRoadSheen=qt.uRtxRoadSheen,M.uniforms.uShadowCenter=qt.uShadowCenter,M.uniforms.uShadowRadius=qt.uShadowRadius,M.uniforms.uShadowFarAmt=qt.uShadowFarAmt}function ai(M,t){let e=M.onBeforeCompile,i=!!(M.isMeshStandardMaterial||M.isMeshPhysicalMaterial),n=i||!!M.isMeshLambertMaterial,s=i&&!!M.map;M.onBeforeCompile=(a,p)=>{if(t?t(a,p):e&&e.call(M,a,p),wl(a),n&&a.fragmentShader.includes("#include <aomap_fragment>")){let r=a.fragmentShader.includes("vWN"),c=s&&!r;a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
        #define RTX_FAR_SHADOW 1
        uniform float uRtxTime, uRtxActive, uRtxEmissive, uRtxSpecBoost, uRtxRoadSheen;
        uniform vec3 uRtxSunWarm, uRtxSkyBounce, uRtxGroundBounce;
        uniform vec3 uShadowCenter;
        uniform float uShadowRadius, uShadowFarAmt;`);let f=i?`#include <aomap_fragment>
        if (uRtxActive > 0.5) {${r?`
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
          reflectedLight.indirectSpecular += uRtxSkyBounce * (0.052 * fres * gloss2 * uRtxSpecBoost);${c?`
          // Subtle motorsport wet-asphalt Fresnel sheen gated by direct sunlight so car shadows stay deep & grounded
          #ifdef USE_FOG
            float roadLit = clamp(dot(reflectedLight.directDiffuse, vec3(0.45, 0.45, 0.45)), 0.0, 1.0);
            float tarmacVar = 0.80 + 0.20 * sin(vFogW.x * 0.19 + vFogW.z * 0.13) * cos(vFogW.x * 0.11 - vFogW.z * 0.21);
            vec3 rViewW = normalize(cameraPosition - vFogW);
            vec3 rReflW = reflect(-rViewW, vec3(0.0, 1.0, 0.0));
            float rSun = max(dot(rReflW, uFogSun), 0.0);
            float rs2 = rSun * rSun;
            float rs4 = rs2 * rs2;
            float rs16 = rs4 * rs4;
            float roadGlint = (rs16 * rs4 * 0.52 + rs4 * 0.07) * tarmacVar * uRtxRoadSheen * roadLit;
            reflectedLight.directSpecular += uRtxSunWarm * roadGlint * (0.28 + 0.72 * fres);
            reflectedLight.indirectSpecular += uRtxSkyBounce * (0.072 * fres * tarmacVar * uRtxRoadSheen * (0.30 + 0.70 * roadLit));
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
        }`;a.fragmentShader=a.fragmentShader.replace("#include <aomap_fragment>",f)}};let h=M.customProgramCacheKey;return M.customProgramCacheKey=()=>(h?h.call(M):"")+(s?"|rtxfog4r":"|rtxfog4"),M}var sc=`varying vec3 vW;
varying vec2 vDepthUv;
${Lt.fog_pars_vertex}
void main() {
  vec3 transformed = position;
  vDepthUv = uv;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vec4 mvPosition = viewMatrix * w;
  gl_Position = projectionMatrix * mvPosition;
${Lt.fog_vertex}
}`,rc=`uniform float uTime, cover, uWaterCave, uWaterGlow, uWaterClarity, uWaterFoam, uWaterAurora;
uniform vec3 zen, hor, sunDir, sunCol, deep, uWaterMid, uWaterShallow;
varying vec3 vW;
varying vec2 vDepthUv;
${Lt.common}
${Lt.fog_pars_fragment}

float wHash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float wNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(wHash(i), wHash(i + vec2(1.0, 0.0)), f.x),
    mix(wHash(i + vec2(0.0, 1.0)), wHash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

// 5-octave non-collinear analytical Gerstner-like swell + wind chop + capillary ripples
// with Nyquist distance anti-aliasing so far water stays silky smooth (zero sparkle noise/grid!)
void waterWave(vec2 p, float t, float dist, float calm, out float h, out vec2 grad) {
  float swellFade = 1.0 / (1.0 + dist * 0.0022);
  float midFade = 1.0 / (1.0 + dist * 0.0115);
  float fineFade = 1.0 / (1.0 + dist * 0.038);

  // Broad Mediterranean swells (non-axis-aligned irrational directions -> zero checkerboard)
  float a1 = p.x * 0.29 + p.y * 0.21 + t * 0.92;
  float a2 = p.x * -0.23 + p.y * 0.37 - t * 0.78;
  // Medium cross-chop wind waves
  float a3 = p.x * 0.64 + p.y * -0.49 + t * 1.48;
  float a4 = p.x * -0.82 + p.y * -0.61 - t * 1.26;
  // Fine capillary surface detail (attenuates cleanly before sub-pixel aliasing)
  float a5 = p.x * 1.52 + p.y * 1.14 + t * 2.15;

  float w1 = 0.088 * swellFade * calm;
  float w2 = 0.068 * swellFade * calm;
  float w3 = 0.044 * midFade * calm;
  float w4 = 0.032 * midFade * calm;
  float w5 = 0.020 * fineFade * calm;

  float s1 = sin(a1), s2 = sin(a2), s3 = sin(a3), s4 = sin(a4), s5 = sin(a5);
  float c1 = cos(a1) * (1.0 + 0.24 * s1);
  float c2 = cos(a2) * (1.0 + 0.20 * s2);
  float c3 = cos(a3);
  float c4 = cos(a4);
  float c5 = cos(a5);

  h = (s1 + 0.12 * s1 * s1) * w1
    + (s2 + 0.10 * s2 * s2) * w2
    + s3 * w3 + s4 * w4 + s5 * w5;

  grad = vec2(
    c1 * 0.29 * w1 + c2 * -0.23 * w2 + c3 * 0.64 * w3 + c4 * -0.82 * w4 + c5 * 1.52 * w5,
    c1 * 0.21 * w1 + c2 *  0.37 * w2 + c3 * -0.49 * w3 + c4 * -0.61 * w4 + c5 * 1.14 * w5
  );
}

vec3 skyReflect(vec3 R, vec3 sd) {
  float y = max(R.y, 0.0);
  vec3 c = mix(hor, zen, pow(clamp(y, 0.0, 1.0), 0.42));
  float horGlow = exp(-y * 7.5);
  float mu = max(dot(R, sd), 0.0);
  float m2 = mu * mu;
  float m4 = m2 * m2;
  c = mix(c, hor * 1.14 + sunCol * 0.16 * (1.0 - uWaterCave), horGlow * 0.62);
  c += sunCol * (m4 * mu * 0.28 + m4 * m4 * 0.36) * (1.0 - uWaterCave);
  if (cover > 0.01 && uWaterCave < 0.5) {
    vec2 cp = R.xz / (y + 0.09) * 0.82 + cameraPosition.xz * 0.00038 + vec2(uTime * 0.0055, uTime * 0.002);
    float cl = wNoise(cp * 1.55) * 0.68 + wNoise(cp * 3.2 + vec2(5.7, 2.3)) * 0.32;
    float dens = smoothstep(0.92 - cover * 0.62, 1.14 - cover * 0.50, cl) * smoothstep(0.02, 0.22, y);
    vec3 cloudCol = mix(vec3(0.96, 0.98, 1.02), vec3(1.06, 1.02, 0.96) + sunCol * 0.14, m2);
    c = mix(c, cloudCol * 1.08, dens * 0.82);
  }
  if (uWaterCave > 0.5) {
    // Warm dripstone/lava & cool amethyst/sculk reflections dancing on cave pools
    float glowWave = 0.5 + 0.5 * sin(R.x * 5.8 + uTime * 0.4) * cos(R.z * 5.8 - uTime * 0.3);
    c += mix(vec3(0.06, 0.40, 0.46), vec3(0.50, 0.26, 0.08), glowWave) * uWaterGlow * 0.54;
  } else if (uWaterAurora > 0.01 && y > 0.04) {
    // Shimmering 360-degree emerald-cyan-violet Northern Lights reflections across arctic waterways
    float az = atan(R.z, R.x + 1e-5);
    float y1 = 0.16 + 0.075 * sin(az * 2.0 + uTime * 0.18) + 0.042 * sin(az * 5.0 - uTime * 0.13 + 1.1);
    float dy1 = y - y1;
    float env1 = smoothstep(-0.035, 0.015, dy1) * exp(-max(dy1, 0.0) * 7.5);
    float fold1 = 0.45 + 0.55 * sin(az * 18.0 + uTime * 0.85);
    vec3 aCol = mix(vec3(0.04, 1.02, 0.50), vec3(0.58, 0.18, 1.02), clamp(dy1 * 5.0, 0.0, 1.0));
    c *= mix(1.0, 0.55, smoothstep(0.06, 0.30, y) * uWaterAurora);
    c += aCol * env1 * (0.45 + 0.55 * fold1) * uWaterAurora * 0.85;
  }
  return c;
}

void main() {
  vec3 Vvec = cameraPosition - vW;
  float dist = length(Vvec);
  vec3 V = Vvec / max(dist, 1e-3);
  vec3 sd = normalize(sunDir);

  // Underwater underside view (Miami sunlit ocean ceiling + Snell's Window!)
  if (cameraPosition.y < vW.y - 0.12) {
    float hU; vec2 gU;
    waterWave(vW.xz, uTime, dist, 1.0, hU, gU);
    vec3 un = normalize(vec3(gU.x * 1.55, -1.0, gU.y * 1.55));
    float cosV = max(dot(un, V), 0.0);
    // Snell's critical angle portal: bright shimmering sunlit sky overhead, total internal reflection outside
    float snellWin = smoothstep(0.38, 0.72, cosV);
    float sunLook = max(dot(-V, sd), 0.0);
    float sl2 = sunLook * sunLook;
    float sl8 = (sl2 * sl2) * (sl2 * sl2);
    float sunRipple = clamp(sl8 * 1.65 + smoothstep(0.72, 0.96, sunLook + hU * 0.55) * 0.85, 0.0, 2.2);
    float skyShimmer = causNet(vW.xz * 0.26 + un.xz * 1.1 + vec2(uTime * 0.07, -uTime * 0.05));
    vec3 tirCol = mix(deep * 1.38, uWaterMid * 1.16, smoothstep(0.02, 0.44, cosV))
                + uWaterShallow * skyShimmer * 0.22;
    vec3 portalCol = mix(vec3(0.16, 0.80, 1.02), vec3(0.76, 0.97, 1.05), snellWin * 0.78)
                   + sunCol * sunRipple * 0.92 + vec3(0.55, 0.96, 1.0) * skyShimmer * 0.24;
    vec3 underCol = mix(tirCol, portalCol, snellWin);
    float underAlpha = mix(0.90, 0.62, snellWin);
    gl_FragColor = vec4(underCol, underAlpha);
${Lt.fog_fragment}
    return;
  }

  // Detect per-vertex depth & shoreline foam encoding from world.js (auto-falls back if unencoded)
  float hasDepth = step(0.001, vDepthUv.x + vDepthUv.y);
  float depth01;
  float shoreEdge;
  if (hasDepth > 0.5) {
    depth01 = clamp(vDepthUv.x, 0.0, 1.0);
    shoreEdge = clamp(vDepthUv.y, 0.0, 1.0);
  } else {
    float coastVar = wNoise(vW.xz * 0.028);
    depth01 = clamp(0.24 + 0.56 * coastVar, 0.0, 1.0);
    shoreEdge = 0.0;
  }

  float calm = mix(1.0, 0.48, shoreEdge);
  float h; vec2 grad;
  waterWave(vW.xz, uTime, dist, calm, h, grad);
  // Smoothly reduce wave slope intensity with distance so distant ocean reflections stay glassy & clean
  float normalScale = mix(1.95, 0.82, smoothstep(45.0, 320.0, dist));
  vec3 n = normalize(vec3(-grad.x * normalScale, 1.0, -grad.y * normalScale));

  float ndv = max(dot(n, V), 0.0);
  float f1 = 1.0 - ndv;
  float f2 = f1 * f1;
  // Physical water Schlick Fresnel (F0 = 0.024): crystal clear when looking down, mirror-like at grazing angles
  float fres = 0.024 + 0.976 * (f2 * f2 * f1);
  vec3 R = reflect(-V, n);
  vec3 skyc = skyReflect(R, sd);

  // 3-stop Beer-Lambert optical absorption: luminous turquoise shallows -> vibrant azure mid -> rich cobalt deep
  vec3 shallowToMid = mix(uWaterShallow, uWaterMid, smoothstep(0.0, 0.44, depth01));
  vec3 waterBody = mix(shallowToMid, deep, smoothstep(0.30, 0.96, depth01));

  // Subsurface sun scattering through sunlit wave crests (emerald-turquoise glow toward sun)
  float sssView = max(dot(-V, sd), 0.0);
  float sssCrest = clamp(h * 3.8 + 0.35, 0.0, 1.0);
  float sss = (sssView * sssView * sssView * 0.55 + 0.14) * sssCrest * (1.0 - uWaterCave) * (0.45 + 0.55 * (1.0 - depth01));
  waterBody += uWaterShallow * sunCol * sss * 0.36;

  // Refracted dancing caustics visible in clear shallow & mid water (skipped beyond 175m)
  if (dist < 175.0) {
    float cFade = (1.0 - smoothstep(105.0, 175.0, dist)) * (1.0 - depth01 * 0.72) * (1.0 - fres * 0.65);
    if (cFade > 0.005) {
      float caust = causNet(vW.xz * 0.32 + n.xz * 0.95 + vec2(uTime * 0.07, -uTime * 0.05));
      waterBody += mix(uWaterShallow, vec3(0.72, 1.0, 1.0), 0.45) * caust * cFade * (0.28 + 0.34 * uWaterClarity);
    }
  }

  // Distance-stabilized dual-lobe warm solar glint path (silky golden sun ribbon, zero noisy distant flicker)
  float rds = max(dot(R, sd), 0.0);
  float r2 = rds * rds;
  float r4 = r2 * r2;
  float r16 = r4 * r4;
  float r32 = r16 * r16;
  float r128 = r32 * r32 * r32 * r32;
  float glintFade = 1.0 / (1.0 + dist * 0.0075);
  float tightGlint = r128 * r128 * (9.5 * glintFade + 1.8);
  float broadGlint = r32 * (0.42 + 0.24 * (1.0 - glintFade)) + r16 * 0.10;
  vec3 specCol = sunCol * (tightGlint + broadGlint) * (1.0 - uWaterCave * 0.72);

  // Subtle organic shoreline foam lapping against cliffs, beaches, piers & rocks
  float foam = 0.0;
  if (shoreEdge > 0.015 && uWaterFoam > 0.01 && dist < 240.0) {
    float fDistFade = 1.0 - smoothstep(160.0, 240.0, dist);
    float fNoise = wNoise(vW.xz * 0.62 + vec2(uTime * 0.22, -uTime * 0.16)) * 0.62
                 + wNoise(vW.xz * 1.48 - vec2(uTime * 0.30, uTime * 0.24)) * 0.38;
    float lap = 0.5 + 0.5 * sin(shoreEdge * 12.0 - uTime * 2.1 + fNoise * 4.2);
    float innerLip = smoothstep(0.58, 0.92, shoreEdge + (fNoise - 0.45) * 0.35);
    float laceBand = smoothstep(0.18, 0.78, shoreEdge) * smoothstep(0.46, 0.76, fNoise * 0.75 + lap * 0.35) * 0.55;
    foam = clamp((innerLip * 0.82 + laceBand) * fDistFade * uWaterFoam, 0.0, 0.86);
  }
  // Faint sunlit whitecap whisper on peak open-water wave crests
  float crest = smoothstep(0.115, 0.19, h) * (1.0 / (1.0 + dist * 0.025)) * 0.12 * (1.0 - shoreEdge);

  // Compose crystal water body + Fresnel sky reflection + warm sun path + organic foam
  float reflMix = clamp(fres * mix(0.86, 1.0, depth01), 0.0, 0.95);
  vec3 col = mix(waterBody, skyc, reflMix) + specCol;
  vec3 foamCol = mix(vec3(0.84, 0.97, 1.0), vec3(0.98, 0.99, 1.0), 0.65) * (0.76 + 0.24 * (1.0 - uWaterCave));
  col = mix(col, foamCol, clamp(foam + crest, 0.0, 0.90));

  // Beer-Lambert optical translucency: crystal-clear shallow seabed visibility -> deep cobalt opacity
  float opticalDepth = 0.26 + depth01 * (3.15 - 1.55 * uWaterClarity);
  float bodyAlpha = 1.0 - exp(-opticalDepth);
  float alpha = clamp(max(mix(bodyAlpha, 0.97, fres), foam * 0.88), 0.24, 0.98);
  gl_FragColor = vec4(col, alpha);

${Lt.fog_fragment}
}`;var ac={zen:{value:new Bt},hor:{value:new Bt},sunDir:{value:new W(0,1,0)},sunCol:{value:new Bt},cover:{value:.4},time:{value:0},night:{value:0},camPos:{value:new W},uAurora:{value:0},uShaftBoost:{value:1}};var ri={low:{key:"low",sparks:.35,smoke:.35,skids:.4,weather:.25},medium:{key:"medium",sparks:.6,smoke:.6,skids:.65,weather:.48},high:{key:"high",sparks:.85,smoke:.85,skids:.85,weather:.72},ultra:{key:"ultra",sparks:1,smoke:1,skids:1,weather:.95}},oc=[ri.low,ri.medium,ri.high,ri.ultra];var Sl=new Float32Array(64);for(let M=0;M<64;M++)Sl[M]=Math.sin(M/64*Math.PI*2);var Ze=(M,t,e)=>t+64<<16|e+128<<8|M+128;var Tl={desert:.88,jungle:.9,taiga:.88,nether:.92,arctic:.9,shore:.88,plains:.86,darkforest:.88,cherry:.9,peaks:.88,ocean:.92,badlands:.9,meadow:.88,deepdark:.92},ir=new Set(["lavaspire","obsidian_spire","basalt_cluster","soul_fossil","lava_arch","nether_fungi_grove","glacial_ridge","iceberg","ice_cathedral","ice_arch","ice_spire_cluster","hoodoo","mesa_arch","mesa_butte","sandstone_arch","sandstone_monolith","desert_oasis","waterfall_cliff","lush_waterfall","dripstone_cluster","magma_fissure","amethyst_geode","sculk_outcrop","shroom_grove","mossy_arch","bamboo_grove","cherry_pond","coral_arch","reef","sea_arch","kelp_spire","rock_spire","sea_stack","coastal_arch","ancient_oak","limestone_arch","boulder_cairn","giant_darkoak","giant_spruce","ancient_cherry","cherry_arch","giant_kapok","karst_spire"]);function sr(M){return ir.has(M)}var El=new Set([...ir,"boulder","fallen_giant","fossil"]),Al=new Set(["desert_oasis","waterfall_cliff","lush_waterfall","ice_cathedral","iceberg","glacial_ridge","ice_arch","ice_spire_cluster","mesa_arch","mesa_butte","hoodoo","sandstone_arch","sandstone_monolith","mossy_arch","coral_arch","reef","sea_arch","kelp_spire","coastal_arch","soul_fossil","lavaspire","obsidian_spire","lava_arch","nether_fungi_grove","shroom_grove","bamboo_grove","ancient_oak","limestone_arch","giant_darkoak","giant_spruce","ancient_cherry","cherry_arch","giant_kapok","karst_spire"]),Rl=new Set(["mesa_arch","coral_arch","sandstone_arch","ice_arch","mossy_arch","limestone_arch","cherry_arch","sea_arch","coastal_arch","lava_arch"]);function rr(M,t,e,i,n){let s=M.A,h=t.x-i,a=t.z-n,p=t.y,r=(c,l,o,f,u,d,m,g=.94)=>{let _=t.dir?o:c,v=t.dir?d:f,x=t.dir?c:o,y=t.dir?f:d;e.boxNoBottom(h+Math.min(_,v),p+l,a+Math.min(x,y),h+Math.max(_,v),p+u,a+Math.max(x,y),m,g,i,n)};switch(t.type){case"lavaspire":{let c=26+Math.floor(t.r*20);return r(-4.5,-2,-4.5,4.5,c*.45,4.5,s.netherrack),r(-2.5,c*.45,-2.5,2.5,c,2.5,s.netherrack),r(-1.5,c,-1.5,1.5,c+2,1.5,s.glowstone),r(-.8,0,2.5,.8,c*.78,4.2,s.lava),!0}case"obsidian_spire":{let c=22+Math.floor(t.r*18);return r(-3.8,-2,-3.8,3.8,c*.5,3.8,s.obsidian),r(-2.2,c*.5,-2.2,2.2,c,2.2,s.obsidian),r(-1.2,c,-1.2,1.2,c+2,1.2,s.magma??s.glowstone),!0}case"basalt_cluster":return r(-5,-2,-5,5,7,5,s.basalt),r(-3,7,-3,3,15,3,s.blackstone??s.basalt),r(2,5,1,6,13,5,s.basalt),!0;case"soul_fossil":return r(-10,0,-5,10,9.5,5,s.calcite??s.silver_sand),r(-9,0,-3.5,9,2.5,3.5,s.soul_soil??s.basalt),!0;case"hoodoo":{let c=18+Math.floor(t.r*8);return r(-6,-3,-6,6,3,6,s.tc_orange),r(-2.4,3,-2.4,2.4,c*.72,2.4,s.tc_red),r(-4.2,c*.72,-4.2,4.2,c+1,4.2,s.tc_yellow),r(3.5,3,-2,7.5,c*.62,2,s.tc_orange),!0}case"mesa_arch":{let c=9+Math.floor(t.r*3),l=14+Math.floor(t.r*6);return r(-c-2,-4,-2.5,-c+2.5,l,2.5,s.tc_orange),r(c-2.5,-4,-2.5,c+2,l,2.5,s.tc_red),r(-c-1,l-3.5,-2.2,c+1,l+1.5,2.2,s.tc_yellow),!0}case"coral_arch":{let c=8+Math.floor(t.r*3),l=14+Math.floor(t.r*4);return r(-c-1.5,-3,-2,-c+2,l,2,s.coral_pink),r(c-2,-3,-2,c+1.5,l,2,s.coral_blue),r(-c,l-3,-2,c,l+1.5,2,s.coral_yellow),r(-3,l+1.5,-1.5,3,l+4.5,1.5,s.coral_purple),!0}case"reef":return r(-9,-1,-9,9,4,9,s.coral_blue),r(-5,4,-5,5,8,5,s.coral_pink),r(2,4,-6,8,9,1,s.coral_yellow),!0;case"sandstone_arch":{let c=7+Math.floor(t.r*3),l=10+Math.floor(t.r*5);return r(-c-1.5,-3,-2,-c+2,l,2,s.sandstone),r(c-2,-3,-2,c+1.5,l,2,s.desert_sandstone),r(-c,l-3,-2,c,l+1.5,2,s.desert_sandstone),!0}case"desert_oasis":return r(-7,-1,-7,7,1,7,s.grass),r(-4,0,-4,4,1.2,4,s.water),r(3.5,1,1.5,7.5,11,5.5,s.leaves_o),r(-7,1,-5.5,-3,10,-1.5,s.leaves_o),!0;case"ice_arch":{let c=7+Math.floor(t.r*3),l=11+Math.floor(t.r*5);return r(-c-1.5,-3,-2,-c+2,l,2,s.packed_ice),r(c-2,-3,-2,c+1.5,l,2,s.blue_ice),r(-c,l-3,-2,c,l+1,2,s.packed_ice),r(-c+1,l+1,-1.5,c-1,l+2.5,1.5,s.snow),!0}case"mossy_arch":{let c=6+Math.floor(t.r*3),l=9+Math.floor(t.r*4);return r(-c-1.5,-3,-2,-c+2,l,2,s.mossycobble),r(c-2,-3,-2,c+1.5,l,2,s.stone),r(-c,l-2.5,-2,c,l+1,2,s.moss),!0}case"glacial_ridge":case"iceberg":case"ice_spire_cluster":{let c=13+Math.floor(t.r*13);return r(-6.5,-2,-4.5,6.5,c*.55,4.5,s.packed_ice),r(-3.8,c*.55,-2.8,3.8,c,2.8,s.blue_ice),r(-2.2,c,-1.8,2.2,c+2.5,1.8,s.snow),!0}case"ice_cathedral":return r(-8.5,-4,-5.5,8.5,10,5.5,s.packed_ice),r(-7.5,10,-3.5,-3.5,22,3.5,s.blue_ice),r(3.5,10,-3.5,7.5,21,3.5,s.blue_ice),r(-3,10,-3,3,27,3,s.packed_ice),r(-2,25,-2,2,29,2,s.snow),!0;case"rock_spire":{let c=11+Math.floor(t.r*13);return r(-4.2,-3,-4.2,4.2,c*.55,4.2,s.stone),r(-2.5,c*.55,-2.5,2.5,c,2.5,M.st==="peaks"?s.snow:M.st==="taiga"?s.mossycobble:s.stone),!0}case"sea_stack":{let l=(M.st==="shore"?Math.max(0,Math.floor(M.water)-p):0)+11+Math.floor(t.r*10);return r(-4.5,-3,-4.5,4.5,l*.6,4.5,s.stone),r(-2.8,l*.6,-2.8,2.8,l,2.8,M.st==="shore"?s.grass:s.coral_blue),M.st==="shore"&&r(-2.5,l+2,-2.5,2.5,l+5.5,2.5,s.pine_needles_o),!0}case"waterfall_cliff":case"lush_waterfall":{let c=15+Math.floor(t.r*8);return r(-5.8,-2,-4.5,5.8,c,.5,t.type==="lush_waterfall"?s.moss:M.st==="peaks"?s.packed_ice:s.stone),r(-1.8,0,.4,1.8,c,1.8,s.water),M.st==="cherry"&&r(-6,c,-3,-1,c+5,2,s.cherry_leaves_o),!0}case"dripstone_cluster":{let c=s.dripstone??s.tc_brown;return r(-6,-2,-6,6,7,6,c),r(-3,7,-3,3,20,3,c),r(-1.5,20,-1.5,1.5,30,1.5,c),!0}case"magma_fissure":{let c=s.dripstone??s.tc_brown,l=s.deepslate??s.basalt;return r(-8,-1,-3,8,2,3,l),r(-2,0,-4,2,19,-2.5,s.lava),r(-5,0,-4,-3,14,-2,c),r(3,0,-4,5,14,-2,c),!0}case"amethyst_geode":return r(-7.5,-1,-7.5,7.5,13,7.5,s.basalt),r(-5.5,1,-5.5,5.5,11,5.5,s.calcite??s.tc_white),r(-4,2,-4,4,10,4,s.amethyst??s.coral_purple),!0;case"shroom_grove":return r(-1.8,-1,-1.8,1.8,11,1.8,s.mush_stem),r(-5.8,11,-5.8,5.8,14.5,5.8,s.mush_red),r(-1.5,10,-1.5,1.5,11,1.5,s.shroomlight),r(4,6,1,9,8.8,6,s.mush_brown),!0;case"bamboo_grove":return r(-5,-2,-5,5,3,5,s.mossycobble),r(-6,0,-5,-3.5,17,-2.5,s.cactus),r(3.5,0,2.5,6,18,5,s.cactus),r(-2,0,4,1,15,6.5,s.jungleleaves_o),!0;case"cherry_pond":return r(-5,-1,-5,5,1,5,s.moss),r(-3.2,0,-3.2,3.2,1.1,3.2,s.water),r(-6,1,-5,-1,9,0,s.cherry_leaves_o),!0;case"boulder":return r(-3.5,-1,-3.5,3.5,3.5,3.5,M.st==="desert"?s.sandstone:s.mossycobble),!0;case"fallen_giant":return r(-8,0,-1.5,8,2.5,1.5,M.st==="darkforest"?s.darkoak:M.st==="taiga"?s.pine:s.tree),!0;case"fossil":return r(-6,0,-3.5,6,4.5,3.5,s.calcite??s.silver_sand),!0;case"ancient_oak":{let c=17+Math.floor(t.r*4),l=M.st==="meadow"?s.azalea_leaves??s.leaves_o:s.leaves_o;return r(-2.5,-2,-2.5,2.5,c*.58,2.5,s.tree),r(-9.5,c*.48,-8.5,9.5,c*.82,8.5,s.leaves_o),r(-6.5,c*.78,-6.5,6.5,c+1.5,6.5,l),!0}case"limestone_arch":{let c=7+Math.floor(t.r*3),l=10+Math.floor(t.r*5);return r(-c-2,-3,-2.2,-c+2,l,2.2,s.stone),r(c-2,-3,-2.2,c+2,l,2.2,s.mossycobble),r(-c,l-3,-2,c,l+1,2,s.stone),r(-c+1,l+1,-1.8,c-1,l+2.4,1.8,M.st==="meadow"?s.azalea_leaves??s.moss:s.moss),!0}case"boulder_cairn":{let c=M.st==="taiga"||M.st==="shore"?s.pine_needles_o:s.azalea_leaves??s.moss;return r(-5.5,-2,-5.5,5.5,4,5.5,M.st==="shore"?s.sandstone:s.mossycobble),r(-3.2,4,-3.2,3.2,8,3.2,s.stone),r(-2.8,7.5,-2.8,2.8,10.5,2.8,c),!0}case"giant_darkoak":{let c=19+Math.floor(t.r*5);return r(-3.2,-2,-3.2,3.2,c*.58,3.2,s.darkoak),r(-10.5,c*.5,-9.5,10.5,c*.84,9.5,s.darkoak_leaves_o),r(-7,c*.8,-7,7,c+1.5,7,s.darkoak_leaves_o),!0}case"giant_spruce":{let c=24+Math.floor(t.r*5);return r(-2.2,-2,-2.2,2.2,c*.35,2.2,s.pine),r(-6.5,5,-6.5,6.5,c*.52,6.5,s.pine_needles_o),r(-4.5,c*.52,-4.5,4.5,c*.8,4.5,s.pine_needles_o),r(-2.2,c*.8,-2.2,2.2,c+2,2.2,s.pine_needles_o),r(4.5,3,2,10,c*.68,7.5,s.pine_needles_o),!0}case"ancient_cherry":{let c=15+Math.floor(t.r*4);return r(-2.4,-2,-2.4,2.4,c*.55,2.4,s.cherry_log),r(-10,c*.45,-8.5,10,c*.82,8.5,s.cherry_leaves_o),r(-6.5,c*.78,-6.5,6.5,c+1.5,6.5,s.cherry_leaves_o),!0}case"cherry_arch":{let c=7+Math.floor(t.r*3),l=10+Math.floor(t.r*5);return r(-c-2,-3,-2,-c+2,l,2,s.stone),r(c-2,-3,-2,c+2,l,2,s.mossycobble),r(-c,l-3,-2,c,l+1,2,s.moss),r(-c-1,l,-3.5,4,l+5.5,3.5,s.cherry_leaves_o),!0}case"giant_kapok":{let c=25+Math.floor(t.r*6);return r(-3.8,-2,-3.8,3.8,7,3.8,s.jungletree),r(-2.2,7,-2.2,2.2,c*.76,2.2,s.jungletree),r(-10.5,c*.72,-10.5,10.5,c*.94,10.5,s.jungleleaves_o),r(-7,c*.92,-7,7,c+2,7,s.jungleleaves_o),!0}case"karst_spire":{let c=21+Math.floor(t.r*7);return r(-5.5,-3,-5.5,5.5,c*.55,5.5,s.stone),r(-3.8,c*.55,-3.8,3.8,c,3.8,s.mossycobble),r(-4.2,c,-4.2,4.2,c+5,4.2,s.jungleleaves_o),!0}case"mesa_butte":{let c=16+Math.floor(t.r*6);return r(-10.5,-4,-9.5,10.5,c*.35,9.5,s.tc_orange),r(-7.5,c*.35,-6.8,7.5,c*.78,6.8,s.tc_red),r(-7,c*.78,-6.2,7,c+1,6.2,s.tc_yellow),!0}case"sandstone_monolith":{let c=18+Math.floor(t.r*8);return r(-5.5,-3,-5.5,5.5,c*.36,5.5,s.sandstone),r(-3.2,c*.36,-3.2,3.2,c*.84,3.2,s.desert_sandstone),r(-4.2,c*.84,-4.2,4.2,c+1,4.2,s.sandstone),r(4.5,-2,-2.5,8.5,c*.52,2.5,s.desert_stone),!0}case"sea_arch":{let c=8+Math.floor(t.r*3),l=11+Math.floor(t.r*4);return r(-c-2,-3,-2.5,-c+2,l,2.5,s.stone),r(c-2,-3,-2.5,c+2,l,2.5,s.sandstone),r(-c,l-3,-2.2,c,l+1.5,2.2,s.mossycobble),!0}case"kelp_spire":{let c=18+Math.floor(t.r*7);return r(-5,-2,-5,5,5,5,s.deepslate??s.stone),r(-3,5,-3,3,c,3,s.mossycobble),r(-4,6,-4,4,c*.75,4,s.moss),r(3.5,0,-2,7.5,c*.58,2,s.basalt),!0}case"lava_arch":{let c=Math.max(0,Math.floor(M.lava)-p),l=8+Math.floor(t.r*3),o=c+12+Math.floor(t.r*5);return r(-l-2,-4,-2.5,-l+2.5,o,2.5,s.basalt),r(l-2.5,-4,-2.5,l+2,o,2.5,s.obsidian),r(-l,o-3.5,-2.2,l,o+1.5,2.2,s.blackstone??s.basalt),r(-1,0,-1,1,o-3,1,s.lava),!0}case"nether_fungi_grove":return r(-8,-2,-8,8,1.5,8,s.crimson_nylium),r(-2,1,-2,2,13,2,s.crimson_stem),r(-6.5,13,-6.5,6.5,18,6.5,s.wart),r(3,1,2,10,14,9,s.warped_wart),!0;case"sculk_outcrop":return r(-6,-2,-6,6,4,6,s.deepslate??s.basalt),r(-3.2,4,-3.2,3.2,15,3.2,s.sculk??s.deepslate),r(2.5,2,-4.5,6.5,11,-.5,s.sculk_catalyst??s.sculk),!0;case"coastal_arch":{let c=Math.max(0,Math.floor(M.water)-p),l=8+Math.floor(t.r*3),o=c+11+Math.floor(t.r*5);return r(-l-2,-4,-2.5,-l+2.5,o,2.5,s.stone),r(l-2.5,-4,-2.5,l+2,o,2.5,s.sandstone),r(-l,o-3.2,-2.2,l,o+1.2,2.2,s.stone),r(-4,o+1.5,-3,2,o+6.5,3,s.pine_needles_o),!0}}return!1}function ar(M,t,e){if(M._fixedStructs){let m=M._fixedStructs.get(t+","+e);if(m&&El.has(m.type))return m}let i=M.B,n=M.A,s=M.structGrid,h=i.seed+77;if(I(t,e,h)>(Tl[M.st]??.72))return null;let a=Math.floor(t*s+s*.14+I(t,e,h+1)*s*.72),p=Math.floor(e*s+s*.14+I(t,e,h+2)*s*.72),r=M.column(a,p),c=M.st==="deepdark"?23:M.st==="shore"?22:25;if(r.d<c||r.smooth)return null;let l=M.track.cross;if(l&&Math.abs(a-l.x)<75&&Math.abs(p-l.z)<75&&M.track._nearWin(a+.5,p+.5,l.iUp,M.track.qb).d<c+4)return null;let o=I(t,e,h+3),f=I(t,e,h+4)<.5?0:1,u=null;switch(M.st){case"desert":r.band?u=o<.36?"sandstone_arch":o<.72?"sandstone_monolith":o<.88?"fossil":"boulder":u=o<.28?"sandstone_arch":o<.54?"desert_oasis":o<.78?"sandstone_monolith":o<.9?"fossil":"boulder";break;case"jungle":u=r.fluid?null:o<.24?"giant_kapok":o<.44?"waterfall_cliff":o<.64?"mossy_arch":o<.82?"bamboo_grove":"karst_spire";break;case"taiga":u=r.fluid?null:r.top===n.snow?"rock_spire":o<.28?"giant_spruce":o<.5?"rock_spire":o<.7?"waterfall_cliff":o<.88?"boulder_cairn":"fallen_giant";break;case"nether":{let m=typeof M.netherZone=="function"?M.netherZone(r.s):"crimson";r.fluid===2?u=o<.42?"lava_arch":o<.74?"lavaspire":"obsidian_spire":m==="soul"?u=o<.56?"soul_fossil":o<.82?"basalt_cluster":"obsidian_spire":m==="basalt"?u=o<.38?"basalt_cluster":o<.64?"lavaspire":o<.84?"obsidian_spire":"lava_arch":m==="crimson"||m==="warped"?u=o<.4?"nether_fungi_grove":o<.64?"lava_arch":o<.84?"lavaspire":"obsidian_spire":u=o<.28?"lava_arch":o<.52?"lavaspire":o<.72?"obsidian_spire":o<.88?"nether_fungi_grove":"basalt_cluster";break}case"shore":r.fluid===1?a>-260&&a<440&&p>30&&p<600?u=r.h<M.water-4&&o<.2?"reef":null:u=r.h<M.water-3?o<.42?"sea_stack":o<.72?"coastal_arch":o<.9?"reef":null:null:u=o<.3?"coastal_arch":o<.56?"waterfall_cliff":o<.8?"rock_spire":"boulder_cairn";break;case"ocean":{let m=typeof M.oceanZone=="function"?M.oceanZone(r.s):"coral_reef";m==="coral_reef"?u=o<.38?"coral_arch":o<.74?"reef":o<.9?"sea_arch":"kelp_spire":m==="ruins"||m==="sea_arches"?u=o<.42?"sea_arch":o<.72?"coral_arch":o<.88?"reef":"sea_stack":m==="kelp_shipwreck"||m==="kelp_forest"?u=o<.46?"kelp_spire":o<.74?"reef":o<.9?"sea_arch":"coral_arch":u=o<.36?"sea_stack":o<.68?"kelp_spire":o<.88?"sea_arch":"coral_arch";break}case"darkforest":u=r.fluid?null:o<.34?"giant_darkoak":o<.64?"shroom_grove":o<.86?"mossy_arch":"fallen_giant";break;case"cherry":u=r.fluid?null:o<.34?"ancient_cherry":o<.58?"cherry_arch":o<.8?"waterfall_cliff":"cherry_pond";break;case"meadow":u=r.fluid?null:o<.24?"waterfall_cliff":o<.46?"limestone_arch":o<.68?"ancient_oak":o<.86?"rock_spire":"boulder_cairn";break;case"plains":u=r.fluid?null:o<.28?"ancient_oak":o<.5?"limestone_arch":o<.7?"waterfall_cliff":o<.88?"boulder_cairn":"fallen_giant";break;case"peaks":u=r.fluid?null:o<.28?"glacial_ridge":o<.52?"ice_spire_cluster":o<.72?"ice_arch":o<.88?"rock_spire":"waterfall_cliff";break;case"badlands":u=r.fluid?null:o<.3?"mesa_arch":o<.58?"hoodoo":o<.84?"mesa_butte":"fossil";break;case"arctic":u=r.top===n.ice?o<.32?"ice_cathedral":o<.62?"iceberg":o<.84?"ice_arch":"glacial_ridge":o<.28?"ice_cathedral":o<.52?"ice_spire_cluster":o<.74?"ice_arch":o<.9?"glacial_ridge":"iceberg";break;case"deepdark":{let m=typeof M.caveSubZone=="function"?M.caveSubZone(r.s):typeof M.caveZone=="function"?M.caveZone(r.s):"deepdark";m==="dripstone_cathedral"||m==="dripstone"?u=o<.76?"dripstone_cluster":"magma_fissure":m==="lava_dripstone"||m==="volcanic"?u=o<.58?"magma_fissure":"dripstone_cluster":m==="amethyst_geode"||m==="amethyst"?u=o<.78?"amethyst_geode":"dripstone_cluster":m==="lush_river"||m==="lush_waterfall"||m==="lush"?u=o<.76?"lush_waterfall":"dripstone_cluster":u=o<.68?"sculk_outcrop":o<.86?"dripstone_cluster":"amethyst_geode";break}}if(!u||Al.has(u)&&r.d<36)return null;if(Rl.has(u))for(let m of[-14,14]){let g=f?a:a+m,_=f?p+m:p;if(M.track.near(g,_,!1).d<22)return null}let d=Math.floor(r.h);return{type:u,x:a,z:p,y:d,r:o,dir:f,key:t+","+e}}function or(M,t){let e=M.A,i=new Map,n=(r,c,l,o)=>{r<-127||r>127||l<-127||l>127||c<-63||c>190||i.set(Ze(r,c,l),o)},s=(r,c,l)=>i.delete(Ze(r,c,l)),h=(r,c,l,o,f,u,d)=>{let m=typeof d=="function";for(let g=c;g<=f;g++)for(let _=r;_<=o;_++)for(let v=l;v<=u;v++)n(_,g,v,m?d(_,g,v):d)},a=(r,c,l)=>I(t.x+r*7+l*3,t.z+c*13+l*5,31),p=(r,c)=>t.dir?[c,r]:[r,c];switch(t.type){case"boulder":{let r=2.4+t.r*2.8;for(let c=-2;c<=r;c++)for(let l=-5;l<=5;l++)for(let o=-5;o<=5;o++){if(l*l+o*o+(c*1.3)**2>r*r+a(l,o,c)*3)continue;let f=M.st,u=a(l,c,o),d=f==="desert"?u<.45?e.sandstone:u<.78?e.desert_stone:e.desert_sandstone:f==="badlands"?u<.5?e.tc_orange:e.tc_red:f==="arctic"||f==="peaks"?c>=r-1?e.snow:u<.5?e.stone:e.cobble:f==="ocean"||f==="shore"?u<.4?e.mossycobble:e.stone:u<.55?e.mossycobble:e.cobble;n(l,c,o,d)}break}case"rock_spire":{let r=11+Math.floor(t.r*13),c=3.2+t.r*2.2,l=M.st==="peaks"||M.st==="arctic",o=M.st==="taiga",f=M.st==="shore",u=M.st==="meadow";for(let d=-4;d<=r;d++){let m=Math.max(0,1-d/(r+1)),g=c*Math.pow(m,.72),_=Math.ceil(g+2);for(let v=-_;v<=_;v++)for(let x=-_;x<=_;x++){let y=a(v,x,d>>1)*1.4;if(v*v+x*x>(g+y)*(g+y))continue;let b=a(v,d,x),w=l&&d>=r-2?e.snow:(o||u)&&d===r?e.moss:f&&d%4===0?e.sandstone:b<.25?e.cobble:b<(o?.62:.45)&&!l?e.mossycobble:e.stone;n(v,d,x,w)}}if(o||u)for(let[d,m,g]of[[-4,2,4],[4,-2,3],[3,3,5]])for(let _=-2;_<=g;_++)for(let v=-1;v<=1;v++)for(let x=-1;x<=1;x++)Math.abs(v)+Math.abs(x)>(_<g?2:1)||n(d+v,_,m+x,_===g?u?e.azalea_leaves??e.moss:e.moss:a(d+v,_,m+x)<.6?e.mossycobble:e.cobble);else if(f){for(let d=r+1;d<=r+4;d++)n(0,d,0,e.pine);for(let d=-2;d<=2;d++)for(let m=-2;m<=2;m++)d*d+m*m>4||(n(d,r+4,m,e.pine_needles_o),d*d+m*m<=1&&n(d,r+5,m,e.pine_needles_o))}break}case"sea_stack":{let r=M.st==="shore",c=r?Math.max(0,Math.floor(M.water)-t.y):0,l=c+11+Math.floor(t.r*10),o=4+t.r*2.4,f=[e.coral_pink,e.coral_blue,e.coral_yellow,e.coral_purple,e.coral_red??e.coral_pink];for(let u=-6;u<=l;u++){let m=1-Math.max(0,u-c)/(l-c+3),g=o*(.48+.52*m),_=Math.ceil(g+2);for(let v=-_;v<=_;v++)for(let x=-_;x<=_;x++){if(v*v+x*x>(g+a(v,x,u)*1.2)**2)continue;let[y,b]=p(v,x);if(u>=c&&u<=c+3&&Math.abs(y)<=1&&Math.abs(b)<=Math.ceil(o))continue;let w=a(v,u,x);if(r)n(v,u,x,u===l?w<.38?e.moss:e.grass:u<=c+1?e.mossycobble:u%4===0?e.sandstone:w<.25?e.cobble:e.stone);else{let T=f[Math.floor(a(v,x,u+3)*5)];n(v,u,x,u===l&&w<.55?T:u<2&&w<.22?e.magma??e.stone:w<.28?e.mossycobble:w<.58?e.deepslate??e.stone:e.stone)}}}if(r){for(let u=l+1;u<=l+4;u++)n(0,u,0,e.pine);for(let u=-2;u<=2;u++)for(let d=-2;d<=2;d++)u*u+d*d>5||(n(u,l+4,d,e.pine_needles_o),u*u+d*d<=2&&n(u,l+5,d,e.pine_needles_o))}else{for(let u=0;u<6;u++){let d=u/6*Math.PI*2,m=Math.round(Math.cos(d)*2),g=Math.round(Math.sin(d)*2);n(m,l+1,g,f[u%5]),u%2===0&&e.sea_pickle!=null&&n(m,l+2,g,e.sea_pickle)}if(e.bubbles!=null)for(let u=l+1;u<=l+6;u++)n(0,u,0,e.bubbles)}break}case"mossy_arch":{let r=6+Math.floor(t.r*3),c=8+Math.floor(t.r*5),l=M.st==="jungle",o=M.st==="darkforest";for(let d=-r-1;d<=r+1;d++){let m=Math.min(1,Math.abs(d)/(r+1.5)),g=Math.round(c*Math.cos(m*(Math.PI*.48))+(a(d,1,2)-.5)*1.4),_=Math.abs(d)>=r-1,v=_?-4:Math.max(g-3,3),x=_?2:1;for(let y=v;y<=g;y++)for(let b=-x;b<=x;b++){if(Math.abs(b)===x&&!_&&a(d,y,b)<.35)continue;let[w,T]=p(d,b),L=a(d,y,b+5),O=y===g?L<.55?e.moss:e.grass:L<.52?e.mossycobble:L<.78?e.stone:e.cobble;n(w,y,T,O)}if(!_&&a(d,2,9)<(l?.62:.45)){let[y,b]=p(d,a(d,3,9)<.5?-1:1),w=2+Math.floor(a(d,4,9)*(l?5:3));for(let T=1;T<=w;T++)n(y,v-T,b,e.vine)}}let[f,u]=p(-r+1,0);for(let d=Math.floor(c*.65);d<=Math.floor(c*.65)+4;d++)n(f,d,u,o?e.darkoak:l?e.jungletree:e.tree);for(let d=-2;d<=2;d++)for(let m=-2;m<=2;m++)for(let g=0;g<=2;g++)d*d+m*m+g*g>5||n(f+d,Math.floor(c*.65)+4+g,u+m,o?e.darkoak_leaves_o:l?e.jungleleaves_o:e.leaves_o);break}case"fallen_giant":{let r=7+Math.floor(t.r*5),c=M.st==="darkforest",o=M.st==="taiga"?e.pine:c?e.darkoak:e.tree;for(let f=-r;f<=r;f++){let u=f<-r+3,d=u?2:1;for(let m=-d;m<=d;m++)for(let g=0;g<=(u?2:1);g++){if(!u&&Math.abs(m)===1&&g===1&&a(f,m,g)<.38||u&&Math.abs(m)===2&&g===2||!u&&m===0&&g===0&&Math.abs(f)<r-1)continue;let[_,v]=p(f,m);n(_,g,v,g>=1&&a(f,m,7)<.34?e.moss:o)}if(Math.abs(f)%3===1&&a(f,5,11)<(c?.72:.45)){let[m,g]=p(f,f&1?1:-1);n(m,2,g,a(f,6,11)<.5?e.mush_red:e.mush_brown)}}break}case"cherry_pond":{for(let o=-5;o<=5;o++)for(let f=-5;f<=5;f++){let u=o*o+f*f;if(u<=11)n(o,-2,f,e.stone),n(o,-1,f,e.clay),n(o,0,f,e.water);else if(u<=24){let d=a(o,f,2);n(o,-1,f,e.stone),n(o,0,f,d<.42?e.mossycobble:d<.72?e.moss:e.stone),d<.24&&n(o,1,f,d<.12?e.mossycobble:e.cherry_leaves_o)}}let[c,l]=p(-4,-3);for(let o=0;o<=6;o++){let f=o>=4?1:0;n(c+f,o,l+f,e.cherry_log)}for(let o=-3;o<=3;o++)for(let f=-3;f<=3;f++)for(let u=0;u<=3;u++)o*o+f*f+u*u*1.4>10||n(c+1+o,6+u,l+1+f,e.cherry_leaves_o);for(let[o,f]of[[2,1],[1,2],[-1,2],[2,-1]])for(let u=1;u<=3;u++)n(c+1+o,6-u,l+1+f,e.cherry_leaves);break}case"shroom_grove":{let r=e.calcite??e.mush_stem;for(let o=-7;o<=7;o++)for(let f=-7;f<=7;f++){let u=o*o+f*f;u>49||(n(o,-2,f,e.cobble),n(o,-1,f,e.mossycobble),u<=36&&n(o,0,f,a(o,f,2)<.68?e.moss:e.mossycobble))}let c=12+Math.floor(t.r*3);for(let o=-1;o<=c;o++){let f=o<=1?2:1;for(let u=-f;u<=f;u++)for(let d=-f;d<=f;d++)f===2&&Math.abs(u)===2&&Math.abs(d)===2||n(u,o,d,e.mush_stem)}for(let o=-4;o<=4;o++)for(let f=-4;f<=4;f++){let u=o*o+f*f;u>=4&&u<=16&&n(o,c,f,(Math.abs(o)+Math.abs(f))%3===0?e.shroomlight:e.mush_stem)}for(let o=0;o<=3;o++){let f=o===0||o===1?5:o===2?4:2;for(let u=-f;u<=f;u++)for(let d=-f;d<=f;d++){let m=u*u+d*d;if(m>f*f+2||o===0&&m<(f-1)*(f-1))continue;let g=a(u,o,d)<.14&&o>=1;n(u,c+o,d,g?r:e.mush_red)}}for(let[o,f]of[[4,0],[-4,0],[0,4],[0,-4],[3,3],[-3,3],[3,-3],[-3,-3]]){let u=2+Math.floor(a(o,f,8)*3);for(let d=1;d<=u;d++)n(o,c-d,f,e.vine)}let l=[[6,3,7,!1],[-6,-2,8,!0],[2,-6,6,!1],[-3,6,5,!0]];for(let o=0;o<l.length;o++){let[f,u,d,m]=l[o],g=d+Math.floor(a(o,1,3)*2);for(let v=-1;v<g;v++)n(f,v,u,e.mush_stem);let _=m?2:3;for(let v=-_;v<=_;v++)for(let x=-_;x<=_;x++)v*v+x*x>_*_+1||(n(f+v,g,u+x,m?a(v,o,x)<.14?r:e.mush_red:e.mush_brown),m&&(Math.abs(v)===_||Math.abs(x)===_)&&n(f+v,g-1,u+x,e.mush_red));n(f,g-1,u+(m?1:-1),e.shroomlight)}break}case"hoodoo":{let r=18+Math.floor(t.r*8),c=[e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_orange,e.tc_brown,e.tc_red];for(let o=-5;o<=2;o++){let f=7-Math.max(0,o),u=c[(o+7)%c.length];for(let d=-f;d<=f;d++)for(let m=-f;m<=f;m++)d*d+m*m>(f+a(d,m,o)*1.1)**2||n(d,o,m,o===2&&a(d,m,5)<.3?e.red_sand:u)}let l=(o,f,u,d)=>{for(let m=0;m<=u;m++){let g=m/u,_=g>.36&&g<.74?1.5*d:g>=.74?3.5*d*(1-(g-.74)*.9):3.2*d*(1-g*.55),v=Math.ceil(_+1),x=c[(Math.floor(m/2)%c.length+c.length)%c.length];for(let y=-v;y<=v;y++)for(let b=-v;b<=v;b++)y*y+b*b>(_+a(o+y,f+b,m>>1)*.75)**2||n(o+y,m,f+b,x)}};l(0,0,r,1.1),l(5,-2,Math.floor(r*.68),.75),l(-5,3,Math.floor(r*.58),.72),l(2,5,Math.floor(r*.46),.62);break}case"ice_arch":{let r=M.st==="peaks",c=7+Math.floor(t.r*3),l=11+Math.floor(t.r*5);for(let o=-c;o<=c;o++){let f=Math.round(l*Math.cos(o/(c+1)*(Math.PI*.5))+(a(o,1,4)-.5)*1.4),u=Math.abs(o)>=c-1,d=u?-4:Math.max(f-3,4);for(let m=d;m<=f+1;m++)for(let g=-1;g<=1;g++){if(Math.abs(g)===1&&!u&&a(o,m,g)<.32)continue;let[_,v]=p(o,g),x=a(o,m,g),y=m>f?e.snow:r&&u&&m<4&&x<.65?e.stone:x<.45?e.blue_ice:x<.85?e.packed_ice:e.ice;n(_,m,v,y)}if(!u&&Math.abs(o)%2===1){let[m,g]=p(o,0),_=1+Math.floor(a(o,5,1)*3);for(let v=1;v<=_;v++)n(m,d-v,g,v===_?e.ice:e.blue_ice)}}break}case"basalt_cluster":{let r=e.blackstone??e.basalt,c=e.magma??e.glowstone;for(let l=0;l<12;l++){let o=Math.round((a(l,1,7)-.5)*11),f=Math.round((a(l,2,7)-.5)*11),u=6+Math.floor(a(l,3,7)*15),d=a(l,4,7)<.55?1:0;for(let m=-4;m<=u;m++)for(let g=-d;g<=d;g++)for(let _=-d;_<=d;_++){if(Math.abs(g)+Math.abs(_)>d)continue;let v=a(o+g,m,f+_);n(o+g,m,f+_,m===u?e.basalt_top:m<=1&&v<.18?c:v<.25?r:e.basalt)}}for(let l=-1;l<=1;l++)for(let o=-1;o<=1;o++)n(l,0,o,l===0&&o===0?e.lava:c);break}case"fossil":{let r=e.calcite??e.silver_sand,c=5+Math.floor(t.r*4);for(let l=-c;l<=c;l++){let[o,f]=p(l,0);n(o,-1,f,M.st==="badlands"?e.red_sand:e.desert_sand),n(o,0,f,r),l&1||n(o,1,f,r)}for(let l=-c+1;l<c;l+=2){let o=1-Math.abs(l)/(c+4),f=Math.max(2,Math.round(4*o));for(let u of[-1,1])for(let d=1;d<=f;d++){let m=d<=2?d:f+1-Math.floor((d-2)*.5),[g,_]=p(l,u*d);if(n(g,m,_,r),d===f){n(g,m+1,_,r);let[v,x]=p(l,u*(d-1));n(v,m+2,x,r)}}}break}case"reef":{let r=[e.coral_blue,e.coral_pink,e.coral_purple,e.coral_yellow,e.coral_red??e.coral_pink];for(let c=0;c<9;c++){let l=Math.round((a(c,1,9)-.5)*20),o=Math.round((a(c,2,9)-.5)*20),f=2.4+a(c,3,9)*3,u=Math.floor(a(c,4,9)*5),d=r[u],m=r[(u+2)%5];for(let g=-1;g<=f;g++)for(let _=-5;_<=5;_++)for(let v=-5;v<=5;v++)_*_+v*v+(g*1.35)**2>f*f+a(_+l,v+o,g)*2.5||n(l+_,g,o+v,a(_,g,v+c)<.28?m:d);for(let g=0;g<4;g++){let _=l+Math.round((a(c,g,11)-.5)*5),v=o+Math.round((a(g,c,12)-.5)*5),x=3+Math.floor(a(c,g,13)*6);for(let y=0;y<x;y++){let b=y>=x-2?g&1?1:-1:0;n(_+b,Math.floor(f)+y,v,g&1?m:d)}e.sea_pickle!=null&&g===0&&n(_,Math.floor(f)+x,v,e.sea_pickle)}}if(e.bubbles!=null)for(let c=1;c<=7;c++)n(0,c,0,e.bubbles);e.sea_pickle!=null&&(n(2,2,1,e.sea_pickle),n(-2,2,-1,e.sea_pickle));break}case"iceberg":{let r=6+t.r*5,c=13+t.r*13;for(let l=-5;l<=c;l++){let o=Math.max(0,1-Math.max(0,l)/(c+2)),f=r*Math.pow(o,.78),u=Math.ceil(f+3);for(let d=-u;d<=u;d++)for(let m=-u;m<=u;m++){let g=a(d,m,l>>2)*2.1;if(d*d+m*m>(f+g)*(f+g))continue;let _=Math.abs(d-m)<=1&&l>2&&l<c-2&&a(d,l,m)<.38;n(d,l,m,l>=c-2?e.snow:_||a(d,l,m)<.25?e.blue_ice:a(d,l,m)<.9?e.packed_ice:e.ice)}}for(let[l,o,f]of[[4,3,Math.floor(c*.64)],[-4,-3,Math.floor(c*.56)]])for(let u=-3;u<=f;u++){let d=u<f*.4?2:u<f*.75?1:0;for(let m=-d;m<=d;m++)for(let g=-d;g<=d;g++)Math.abs(m)+Math.abs(g)>d||n(l+m,u,o+g,u===f?e.snow:m===0&&g===0?e.blue_ice:e.packed_ice)}break}case"soul_fossil":{let r=e.calcite??e.silver_sand,c=e.soul_soil??e.basalt,l=e.soul_fire,o=10;for(let f=-o;f<=o;f++){let[u,d]=p(f,0);if(n(u,-1,d,c),n(u,0,d,r),n(u,1,d,r),Math.abs(f)%2===0&&n(u,2,d,r),!(f&1)){let m=1-Math.abs(f)/(o+6),g=Math.max(3,Math.round(5*m));for(let _ of[-1,1])for(let v=1;v<=g;v++){let[x,y]=p(f,_*v),b=v<=2?v+1:4+(v-2);if(n(x,b,y,r),v===g){for(let L=1;L<=3;L++)n(x,b+L,y,r);let[w,T]=p(f,_*(v-1));n(w,b+4,T,r)}}}}for(let f=0;f<10;f++){let u=Math.round((a(f,1,17)-.5)*(o*2+2)),d=(f&1?1:-1)*(3+Math.floor(a(f,2,17)*3)),[m,g]=p(u,d);n(m,-1,g,c),n(m,0,g,c),l!=null&&n(m,1,g,l)}break}case"lavaspire":{let r=e.blackstone??e.basalt,c=e.magma??e.glowstone,l=26+Math.floor(t.r*22);for(let u=-3;u<l;u++){let d=Math.max(0,Math.round((1-u/l)*4.6));for(let m=-d;m<=d;m++)for(let g=-d;g<=d;g++){if(m*m+g*g>d*d+.6)continue;let _=a(m,g,u),v=u<4&&_<.55?r:_<.08?e.glowstone:_<.2?c:_<.34?e.basalt:e.netherrack;n(m,u,g,v)}}for(let u=-1;u<=1;u++)for(let d=-1;d<=1;d++)n(u,l,d,u===0&&d===0?e.lava:e.glowstone);let o=Math.floor(l*.78),f=Math.round((1-o/l)*4.6)+1;for(let u of[1,-1]){let[d,m]=p(0,u*f);for(let v=o;v>=-1;v--)n(d,v,m,e.lava);let[g,_]=p(0,u*(f+1));for(let v=-2;v<=2;v++)for(let x=-2;x<=2;x++){let y=Math.abs(v)===2||Math.abs(x)===2;n(g+v,-1,_+x,y?c:e.lava)}}break}case"obsidian_spire":{let r=e.magma??e.glowstone,c=22+Math.floor(t.r*18);for(let l=-3;l<=c;l++){let o=Math.max(0,Math.round((1-l/(c+2))*3.8));for(let f=-o;f<=o;f++)for(let u=-o;u<=o;u++){if(f*f+u*u>o*o+.7)continue;let d=a(f,l,u);n(f,l,u,d<.08?r:d<.14?e.glowstone:d<.34?e.basalt:e.obsidian)}}n(0,c+1,0,r);break}case"dripstone_cluster":{let r=e.dripstone??e.tc_brown,c=e.tuff??e.stone,l=e.deepslate??e.stone,o=e.pointed_dripstone_up??r;for(let u=-8;u<=8;u++)for(let d=-8;d<=8;d++){let m=u*u+d*d;m>64||(m<=22?(n(u,-1,d,l),n(u,0,d,m<=12?e.water:a(u,d,19)<.55?r:c)):a(u,d,20)<.72&&n(u,0,d,a(u,d,21)<.55?r:c))}let f=28+Math.floor(t.r*7);for(let u=-2;u<=f;u++){let d=Math.abs(u/f-.5)*2,m=d>.7?3:d>.4?2:d>.14?1:0;for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++){if(Math.abs(g)+Math.abs(_)>m+(d>.85?1:0))continue;let v=a(g,u,_);n(g,u,_,u<=1&&v<.35?c:v<.82?r:e.tc_brown)}}for(let u=0;u<14;u++){let d=u/14*Math.PI*2+t.r*2.5+(a(u,2,14)-.5)*.4,m=3.2+a(u,1,14)*5.2,g=Math.round(Math.cos(d)*m),_=Math.round(Math.sin(d)*m),v=7+Math.floor(Math.pow(a(u,3,14),1.1)*20);for(let x=-2;x<=v;x++){let y=x<v*.25?2:x<v*.62?1:0;for(let b=-y;b<=y;b++)for(let w=-y;w<=y;w++){if(Math.abs(b)+Math.abs(w)>y)continue;let T=a(g+b,x,_+w),L=x<=0&&T<.38?c:T<.82?r:e.tc_brown;n(g+b,x,_+w,L)}}n(g,v+1,_,o)}n(4,1,-3,e.shroomlight),n(-4,1,3,e.shroomlight);break}case"magma_fissure":{let r=e.dripstone??e.tc_brown,c=e.deepslate??e.basalt,l=e.tuff??e.stone,o=e.magma??e.glowstone,f=8;for(let u=-f;u<=f;u++)for(let d=-4;d<=4;d++){let[m,g]=p(u,d);if(Math.abs(d)<=1)n(m,-2,g,e.obsidian),n(m,-1,g,e.lava),n(m,0,g,e.lava);else{let _=1+Math.floor(a(u,d,31)*4);for(let v=-2;v<=_;v++){let x=a(u,v,d),y=x<.14?o:x<.48?r:x<.78?e.basalt:l;n(m,v,g,y)}}}for(let u of[-4,4]){let[d,m]=p(u,-3),g=12+Math.floor(a(u,3,33)*10);for(let _=0;_<=g;_++){let v=_<g*.35?2:_<g*.7?1:0;for(let x=-v;x<=v;x++)for(let y=-v;y<=v;y++)Math.abs(x)+Math.abs(y)>v||n(d+x,_,m+y,_<2?e.basalt:r)}}for(let u=-1;u<=1;u++){let[d,m]=p(u,-4),[g,_]=p(u,-3);for(let v=-1;v<=20;v++)n(d,v,m,v%5===0?e.obsidian:c),v<=18&&(u===0||v<14)&&n(g,v,_,e.lava)}break}case"amethyst_geode":{let r=e.amethyst??e.coral_purple,c=e.amethyst_cluster??r,l=e.calcite??e.tc_white,o=e.deepslate??e.basalt,f=8;for(let u=-2;u<=f*2-1;u++){let d=u-f+1;for(let m=-f;m<=f;m++)for(let g=-f;g<=f;g++){let _=Math.hypot(m,d,g);if(_>f+.45||_<f-2.8)continue;let[v,x]=p(m,g);v>1&&d>-3||(_>f-.95?n(v,u,x,a(m,u,g)<.62?e.basalt:e.obsidian):_>f-1.85?n(v,u,x,l):n(v,u,x,_<f-2.35&&a(m,u,g)<.3?c:r))}}for(let[u,d,m]of[[0,0,7],[-2,1,6],[1,-2,5],[-3,-2,6],[-1,3,5],[-4,0,8]]){let[g,_]=p(u,d);for(let v=1;v<=m;v++)n(g,v,_,v===m?c:r)}for(let u=1;u<=5;u++)for(let d=-3;d<=3;d++){let[m,g]=p(u,d);n(m,-1,g,o),Math.abs(d)<=2&&u<=4&&n(m,0,g,e.water)}n(0,1,0,e.shroomlight);break}case"lush_waterfall":{let r=e.deepslate??e.stone,c=e.tuff??e.stone,l=e.azalea_leaves??e.moss,o=e.glow_berries??e.vine,f=19+Math.floor(t.r*8),u=7;for(let g=-2;g<=f;g++){let _=Math.max(2,Math.round(5.5-g/(f+2)*2.4));for(let v=-u;v<=u;v++)if(!(Math.abs(v)===u&&g>f*.65))for(let x=-_;x<=0;x++){let[y,b]=p(v,x),w=a(v,g,x),T=g%5===0&&x===0,L=g>=f-1?w<.45?l:e.moss:T?e.moss:g<=2?w<.55?e.clay:e.moss:w<.3?e.moss:w<.55?c:w<.8?e.stone:r;n(y,g,b,L)}}for(let[g,_,v]of[[-4,-1,4],[4,-1,3]]){let[x,y]=p(g,_);for(let b=f;b<=f+v;b++)n(x,b,y,e.tree);for(let b=-2;b<=2;b++)for(let w=-2;w<=2;w++)for(let T=0;T<=2;T++)b*b+w*w+T*T>6||n(x+b,f+v+T,y+w,a(b,T,w)<.72?l:e.moss)}for(let g of[-6,-4,-3,3,4,6]){let[_,v]=p(g,1),x=4+Math.floor(a(g,3,17)*6);for(let y=1;y<=x;y++)n(_,f-y,v,o)}for(let g=0;g<=f;g++)for(let _=-2;_<=2;_++){if(Math.abs(_)===2&&g>f*.55)continue;let[v,x]=p(_,1);n(v,g,x,e.water)}for(let g=-6;g<=6;g++)for(let _=1;_<=7;_++){let v=g*g*.75+(_-3.5)*(_-3.5);if(v>22)continue;let[x,y]=p(g,_);n(x,-1,y,v<=5?e.moss:e.clay),n(x,0,y,v<=12?e.water:a(g,_,4)<.52?e.moss:e.clay)}let[d,m]=p(0,0);n(d,3,m,e.glowstone),n(d,f-2,m,e.shroomlight);break}case"glacial_ridge":{let r=M.st==="peaks",c=9+Math.floor(t.r*5);for(let l=-c;l<=c;l++){let o=1-Math.abs(l)/(c+2),f=Math.round(o*(19+t.r*11)+a(l,1,8)*6),u=Math.round(l*.16);for(let d=-4;d<=f;d++){let m=d<f*.42?3:d<f*.76?2:d<f-2?1:0;for(let g=-m;g<=m;g++){let[_,v]=p(l,g+Math.round(d/Math.max(1,f)*u)),x=a(l,d,g),y=d>=f-2?e.snow:r&&d<3&&x<.55?e.stone:x<.45?e.blue_ice:x<.88?e.packed_ice:e.ice;n(_,d,v,y)}}}break}case"mesa_arch":{let r=9+Math.floor(t.r*3),c=14+Math.floor(t.r*6),l=[e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_brown,e.tc_orange,e.tc_red];for(let o=-r-2;o<=r+2;o++){let f=Math.min(1,Math.abs(o)/(r+2.5)),u=Math.round(c*Math.cos(f*(Math.PI*.46))),d=Math.abs(o)>=r-2,m=d?-6:Math.max(u-4,4),g=d?2:1;for(let _=m;_<=u;_++){let v=l[(Math.floor(_/2)%l.length+l.length)%l.length];for(let x=-g;x<=g;x++){if(Math.abs(x)===2&&_>c*.55&&a(o,_,x)<.5)continue;let[y,b]=p(o,x);n(y,_,b,_===u&&a(o,x,3)<.25?e.red_sand:v)}}}break}case"bamboo_grove":{for(let r=-6;r<=6;r++)for(let c=-6;c<=6;c++){let l=r*r+c*c;if(!(l>38))if(n(r,-2,c,e.stone),n(r,-1,c,e.mossycobble),l<=6)n(r,0,c,e.water);else{let o=a(r,c,4);n(r,0,c,o<.58?e.moss:o<.82?e.mossycobble:e.grass)}}for(let[r,c,l]of[[-3,-2,3],[4,-1,4],[-1,4,3]])for(let o=0;o<=l;o++)for(let f=-1;f<=1;f++)for(let u=-1;u<=1;u++)Math.abs(f)+Math.abs(u)>(o<l?2:1)||n(r+f,o,c+u,o===l?e.moss:a(r+f,o,c+u)<.6?e.mossycobble:e.stone);for(let r=0;r<24;r++){let c=r/24*Math.PI*2+t.r*3,l=2.6+a(r,1,15)*6.4,o=Math.round(Math.cos(c)*l),f=Math.round(Math.sin(c)*l),u=9+Math.floor(a(r,3,15)*13);for(let d=-1;d<=u;d++)n(o,d,f,d%3===0?e.moss:e.cactus);n(o+1,u-1,f,e.jungleleaves_o),n(o-1,u,f,e.jungleleaves_o),n(o,u,f+1,e.jungleleaves_o),n(o,u+1,f,e.jungleleaves_o)}break}case"desert_oasis":{for(let c=-7;c<=7;c++)for(let l=-7;l<=7;l++){let o=c*c+l*l;o<=18?(n(c,-2,l,e.sandstone),n(c,-1,l,e.sand),n(c,0,l,e.water)):o<=44&&(n(c,-1,l,e.sandstone),n(c,0,l,a(c,l,6)<.58?e.grass:a(c,l,7)<.82?e.moss:e.sandstone))}for(let[c,l,o,f,u]of[[5,3,1,0,10],[-5,2,-1,0,9],[1,-6,0,-1,11],[-4,-4,-1,-1,8]]){let d=c,m=l;for(let g=1;g<=u;g++)(g===4||g===7)&&(d+=o,m+=f),n(d,g,m,e.jungletree);for(let[g,_]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]])n(d+g,u+1,m+_,e.leaves_o),n(d+g*2,u,m+_*2,e.leaves_o),(g===0||_===0)&&n(d+g*3,u-1,m+_*3,e.leaves_o);n(d,u+1,m,e.leaves_o)}for(let[c,l]of[[5,-2],[-5,-1],[3,5]])n(c,1,l,e.sandstone),a(c,l,9)<.6&&n(c,2,l,e.desert_sandstone);break}case"sandstone_arch":{let r=7+Math.floor(t.r*3),c=10+Math.floor(t.r*5);for(let l=-r-1;l<=r+1;l++){let o=Math.min(1,Math.abs(l)/(r+1.5)),f=Math.round(c*Math.cos(o*(Math.PI*.48))+(a(l,1,3)-.5)*1.2),u=Math.abs(l)>=r-1,d=u?-4:Math.max(f-3,4),m=u?2:1;for(let g=d;g<=f;g++)for(let _=-m;_<=m;_++){if(Math.abs(_)===2&&g>c*.55&&a(l,g,_)<.45)continue;let[v,x]=p(l,_),y=a(l,g,_);n(v,g,x,g===f?e.desert_sandstone:g%4===0?e.desert_stone:y<.45?e.desert_sandstone:e.sandstone)}}break}case"waterfall_cliff":{let r=M.st==="peaks",c=M.st==="cherry",l=M.st==="jungle",o=M.st==="taiga",f=M.st==="meadow",u=M.st==="shore",d=(l?18:15)+Math.floor(t.r*9),m=l?6:5;for(let g=-4;g<=d;g++){let _=Math.max(2,Math.round(5.5-g/(d+2)*2.5));for(let v=-m;v<=m;v++)if(!(Math.abs(v)===m&&g>d*.65))for(let y=-_;y<=0;y++){let[b,w]=p(v,y),T=a(v,g,y),L=g%5===0&&y===0&&(l||o||f),O=g===d?r?e.snow:c||l||o||f?e.moss:e.grass:r&&g>d-3?e.snow:u&&g%4===0?e.sandstone:L?f?e.azalea_leaves??e.moss:e.moss:T<(o||l?.42:.25)?e.mossycobble:T<.55?e.cobble:e.stone;n(b,g,w,O)}}for(let g=0;g<=d;g++)for(let _=-1;_<=1;_++){if(Math.abs(_)===1&&g>d-2)continue;let[v,x]=p(_,1),y=r&&(Math.abs(_)===1||a(_,g,7)<.35);n(v,g,x,y?a(_,g,8)<.5?e.blue_ice:e.packed_ice:e.water)}for(let g=-5;g<=5;g++)for(let _=1;_<=6;_++){let v=g*g+(_-3)*(_-3);if(v>18)continue;let[x,y]=p(g,_);n(x,-1,y,e.clay),n(x,0,y,v<=9?r&&v>5?e.ice:e.water:r?e.snow:e.mossycobble)}if(c||l||o||f||u){if(c||l)for(let y of[-m+1,m-1]){let[b,w]=p(y,1),T=l?7:4;for(let L=1;L<=T;L++)n(b,d-L,w,c?e.cherry_leaves_o:e.vine)}let[g,_]=p(-m+2,-1),v=l?e.jungletree:c?e.cherry_log:o||u?e.pine:e.tree,x=l?e.jungleleaves_o:c?e.cherry_leaves_o:o||u?e.pine_needles_o:e.leaves_o;for(let y=d+1;y<=d+5;y++)n(g,y,_,v);for(let y=-2;y<=2;y++)for(let b=-2;b<=2;b++)for(let w=0;w<=2;w++)y*y+b*b+w*w>5||n(g+y,d+5+w,_+b,x)}break}case"coral_arch":{let r=8+Math.floor(t.r*3),c=14+Math.floor(t.r*4),l=[e.coral_blue,e.coral_pink,e.coral_purple,e.coral_yellow,e.coral_red??e.coral_pink];for(let o=-r-1;o<=r+1;o++){let f=Math.min(1,Math.abs(o)/(r+1.5)),u=Math.round(c*Math.cos(f*(Math.PI*.48))),d=Math.abs(o)>=r-1,m=d?-4:Math.max(u-3,4),g=d?2:1;for(let _=m;_<=u+1;_++)for(let v=-g;v<=g;v++){if(Math.abs(v)===2&&a(o,_,v)<.45)continue;let[x,y]=p(o,v),b=l[(Math.floor((o+_+24)/2)%5+5)%5];n(x,_,y,b)}if(Math.abs(o)%3===0){let[_,v]=p(o,0),x=l[(Math.abs(o)+2)%5],y=2+Math.floor(a(o,7,11)*4);for(let b=1;b<=y;b++)n(_,u+1+b,v,b===y&&e.sea_pickle!=null?e.sea_pickle:x);if(o===0&&e.bubbles!=null)for(let b=u+y+2;b<=u+y+6;b++)n(_,b,v,e.bubbles)}}break}case"ice_spire_cluster":{for(let r=0;r<7;r++){let c=Math.round((a(r,1,27)-.5)*11),l=Math.round((a(r,2,27)-.5)*11),o=10+Math.floor(a(r,3,27)*17);for(let f=-3;f<=o;f++){let u=f<o*.3?2:f<o*.68?1:0;for(let d=-u;d<=u;d++)for(let m=-u;m<=u;m++){if(Math.abs(d)+Math.abs(m)>u)continue;let g=f>=o-1?e.snow:d===0&&m===0&&f<o-2?e.blue_ice:a(c+d,f,l+m)<.85?e.packed_ice:e.ice;n(c+d,f,l+m,g)}}}break}case"ice_cathedral":{for(let r=-9;r<=9;r++)for(let c=-6;c<=6;c++)if(!(r*r*.6+c*c>42+a(r,c,1)*8))for(let l=-5;l<=1;l++)n(r,l,c,l===1?e.snow:a(r,l,c)<.36?e.blue_ice:e.packed_ice);for(let r=-6;r<=6;r++){let c=Math.round(13*Math.cos(r/7.2*(Math.PI*.5))),o=Math.abs(r)>=4?1:Math.max(c-3,5);for(let f=o;f<=c+1;f++)for(let u=-2;u<=2;u++){if(Math.abs(u)===2&&a(r,f,u)<.52)continue;let[d,m]=p(r,u);n(d,f,m,f>c?e.snow:a(r,f,u)<.48?e.blue_ice:e.packed_ice)}}for(let r=12;r<=28;r++){let c=1-(r-12)/17,l=Math.max(0,Math.round(c*3.4));for(let o=-l;o<=l;o++)for(let f=-l;f<=l;f++){if(Math.abs(o)+Math.abs(f)>l+(l>=2?1:0))continue;let u=a(o,r,f);n(o,r,f,r>=26?e.snow:Math.abs(o)===l||Math.abs(f)===l||u<.38?e.blue_ice:u<.88?e.packed_ice:e.ice)}}for(let[r,c,l]of[[-7,1,23],[7,-1,21],[-4,-3,17],[4,3,18]])for(let o=1;o<=l;o++){let f=o<l*.45?2:o<l*.78?1:0;for(let u=-f;u<=f;u++)for(let d=-f;d<=f;d++){if(f===2&&Math.abs(u)===2&&Math.abs(d)===2)continue;let[m,g]=p(r+u,c+d);n(m,o,g,o>=l-1?e.snow:a(r+u,o,d)<.48?e.blue_ice:e.packed_ice)}}break}case"ancient_oak":{let r=17+Math.floor(t.r*4),c=M.st==="meadow",l=e.azalea_leaves??e.leaves_o;for(let u=-6;u<=6;u++)for(let d=-6;d<=6;d++)u*u+d*d>34||(n(u,-2,d,e.dirt),n(u,-1,d,e.mossycobble),u*u+d*d<=26&&n(u,0,d,a(u,d,2)<.55?e.moss:e.grass));for(let u=0;u<6;u++){let d=u/6*Math.PI*2+t.r*2.1;for(let m=1;m<=5;m++){let g=Math.round(Math.cos(d)*m),_=Math.round(Math.sin(d)*m),v=Math.max(0,4-m);for(let x=-1;x<=v;x++)n(g,x,_,x===v&&m>=4&&a(g,_,5)<.45?e.moss:e.tree)}}for(let u=0;u<=Math.floor(r*.62);u++){let d=u<4?2.2:1.7,m=Math.ceil(d);for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++)g*g+_*_>d*d+.3||n(g,u,_,u<=2&&a(g,u,_)<.22?e.moss:e.tree)}let o=[[5,2,r-5,4.8],[-5,3,r-4,4.6],[2,-5,r-5,4.5],[-4,-4,r-6,4.2],[0,0,r-2,5.2]],f=Math.floor(r*.52);for(let u=0;u<o.length;u++){let[d,m,g,_]=o[u],v=6;for(let y=1;y<=v;y++){let b=Math.round(d*y/v),w=Math.round(m*y/v),T=Math.round(f+(g-f)*y/v);n(b,T,w,e.tree),y<=4&&n(b,T-1,w,e.tree)}let x=Math.ceil(_);for(let y=-2;y<=3;y++)for(let b=-x;b<=x;b++)for(let w=-x;w<=x;w++){if(b*b+w*w+(y*1.45)**2>_*_+a(d+b,g+y,m+w)*3.5)continue;let L=a(d+b,g+y,m+w+u);n(d+b,g+y,m+w,c&&L<.24?l:e.leaves_o)}}for(let[u,d]of[[6,1],[-6,2],[1,-6],[-5,-3]]){let m=2+Math.floor(a(u,d,19)*3);for(let g=0;g<m;g++)n(u,r-8-g,d,e.vine)}break}case"limestone_arch":{let r=7+Math.floor(t.r*3),c=10+Math.floor(t.r*5),l=M.st==="meadow",o=e.calcite??e.stone,f=l?e.azalea_leaves??e.moss:e.moss;for(let m=-r-2;m<=r+2;m++){let g=Math.min(1,Math.abs(m)/(r+2.2)),_=Math.round(c*Math.cos(g*(Math.PI*.47))+(a(m,1,6)-.5)*1.6),v=Math.abs(m)>=r-1,x=v?-5:Math.max(_-3,4),y=v?2:1;for(let b=x;b<=_+1;b++)for(let w=-y;w<=y;w++){if(Math.abs(w)===y&&a(m,b,w)<.36)continue;let[T,L]=p(m,w),O=a(m,b,w+3),P=b>_?O<.48?f:e.grass:b%5===0&&O<.55?o:O<.38?e.mossycobble:O<.65?e.stone:e.cobble;n(T,b,L,P)}if(!v&&a(m,4,12)<.42){let[b,w]=p(m,a(m,5,12)<.5?-1:1),T=2+Math.floor(a(m,6,12)*3);for(let L=1;L<=T;L++)n(b,x-L,w,e.vine)}}let[u,d]=p(r-2,0);for(let m=0;m<=2;m++)for(let g=-1;g<=1;g++)for(let _=-1;_<=1;_++)Math.abs(g)+Math.abs(_)+m>3||n(u+g,Math.floor(c*.72)+m,d+_,l?f:e.leaves_o);break}case"boulder_cairn":{let r=M.st==="taiga",c=M.st==="shore",o=M.st==="meadow"?e.azalea_leaves??e.moss:e.moss,f=[[0,0,0,4.4],[-3,1,2,3],[3,-2,1,3.2],[1,2,4,2.5]];for(let[u,d,m,g]of f){let _=Math.ceil(g+1);for(let v=-3;v<=_;v++)for(let x=-_;x<=_;x++)for(let y=-_;y<=_;y++){if(x*x+y*y+(v*1.15)**2>g*g+a(u+x,d+y,m+v)*3.2)continue;let w=a(u+x,m+v,d+y),L=v>=Math.floor(g*.72)&&w<.62?c?e.grass:o:c&&(m+v)%3===0?e.sandstone:w<.44?e.mossycobble:w<.74?e.stone:e.cobble;n(u+x,m+v,d+y,L)}}if(r||c){let[u,d]=p(1,2),m=7;for(let g=m-2;g<=m+4;g++)n(u,g,d,e.pine);for(let g=-2;g<=2;g++)for(let _=-2;_<=2;_++)g*g+_*_>5||(n(u+g,m+3,d+_,e.pine_needles_o),g*g+_*_<=2&&n(u+g,m+4,d+_,e.pine_needles_o));n(u,m+5,d,e.pine_needles_o)}else for(let[u,d,m]of[[1,2,7],[-2,1,5],[3,-1,4]])n(u,m,d,e.azalea_leaves??e.moss),a(u,d,7)<.6&&n(u+1,m,d,e.moss);break}case"giant_darkoak":{let r=19+Math.floor(t.r*5);for(let o=-7;o<=7;o++)for(let f=-7;f<=7;f++)o*o+f*f>46||(n(o,-2,f,e.dirt),n(o,-1,f,e.mossycobble),o*o+f*f<=36&&n(o,0,f,a(o,f,3)<.68?e.moss:e.mossycobble));for(let o=0;o<6;o++){let f=o/6*Math.PI*2+t.r*1.9;for(let u=2;u<=6;u++){let d=Math.round(Math.cos(f)*u),m=Math.round(Math.sin(f)*u),g=Math.max(0,6-u);for(let _=-1;_<=g;_++)n(d,_,m,_===g&&u>=4&&a(d,m,4)<.5?e.moss:e.darkoak)}}let c=Math.floor(r*.62);for(let o=0;o<=c;o++){let f=o<4?2.8:o<10?2.2:1.8,u=Math.ceil(f);for(let d=-u;d<=u;d++)for(let m=-u;m<=u;m++){let g=d*d+m*m;if(g>f*f+.4)continue;let[_,v]=p(d,m);o>=1&&o<=4&&Math.abs(_)<=1&&v<=0&&g<2.2||n(_,o,v,o<=3&&a(d,o,m)<.25?e.moss:e.darkoak)}}n(0,2,0,e.shroomlight);for(let[o,f,u]of[[3,5,0],[-3,7,1],[0,6,3]])n(o,f,u,f&1?e.mush_red:e.mush_brown);let l=[[6,2,r-5,5.2],[-6,3,r-4,5],[2,-6,r-5,4.8],[-5,-4,r-6,4.6],[0,0,r-2,5.8]];for(let o=0;o<l.length;o++){let[f,u,d,m]=l[o];for(let _=1;_<=6;_++){let v=Math.round(f*_/6),x=Math.round(u*_/6),y=Math.round(c-2+(d-(c-2))*_/6);n(v,y,x,e.darkoak),n(v,y-1,x,e.darkoak)}let g=Math.ceil(m);for(let _=-2;_<=3;_++)for(let v=-g;v<=g;v++)for(let x=-g;x<=g;x++)v*v+x*x+(_*1.55)**2>m*m+a(f+v,d+_,u+x)*3.2||n(f+v,d+_,u+x,e.darkoak_leaves_o)}for(let o=0;o<12;o++){let f=o/12*Math.PI*2+t.r*3,u=6+Math.floor(a(o,1,21)*4),d=Math.round(Math.cos(f)*u),m=Math.round(Math.sin(f)*u),g=4+Math.floor(a(o,2,21)*6);for(let _=0;_<g;_++)n(d,r-7-_,m,e.vine)}break}case"giant_spruce":{let r=24+Math.floor(t.r*5),c=(l,o,f,u)=>{for(let d=-3;d<=f-2;d++){let m=u?d<4?2:d<f*.55?1:0:d<3?1:0;for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++)m===2&&Math.abs(g)===2&&Math.abs(_)===2||m===1&&Math.abs(g)+Math.abs(_)>1&&d>=4||n(l+g,d,o+_,e.pine)}for(let d=5;d<=f+1;d++){let m=(d-5)/(f-4),g=.72+.28*((f-d)%3===0?1:(f-d)%3===1?.65:.35),_=(u?6.4:4.2)*Math.pow(Math.max(0,1-m),.82)*g,v=Math.ceil(_);for(let x=-v;x<=v;x++)for(let y=-v;y<=v;y++){let b=x*x+y*y;b>(_+a(l+x,d,o+y)*.7)**2||b===0&&d<f-1||n(l+x,d,o+y,e.pine_needles_o)}}n(l,f+2,o,e.pine_needles_o)};c(0,0,r,!0),c(6,4,Math.floor(r*.72),!1),c(-5,-5,Math.floor(r*.64),!1);for(let[l,o,f]of[[-4,3,3],[4,-4,4],[2,6,3]])for(let u=-2;u<=f;u++)for(let d=-2;d<=2;d++)for(let m=-2;m<=2;m++)d*d+m*m+u*u>f*f+1||n(l+d,u,o+m,u===f?e.moss:a(l+d,u,o+m)<.6?e.mossycobble:e.stone);break}case"ancient_cherry":{let r=15+Math.floor(t.r*4);for(let f=-7;f<=7;f++)for(let u=-7;u<=7;u++)if(!(f*f+u*u>44)&&(n(f,-2,u,e.dirt),n(f,-1,u,e.stone),f*f+u*u<=34)){let d=a(f,u,3);n(f,0,u,d<.52?e.moss:d<.78?e.grass:e.cherry_leaves_o)}for(let f=0;f<5;f++){let u=f/5*Math.PI*2+t.r*2.4;for(let d=1;d<=5;d++){let m=Math.round(Math.cos(u)*d),g=Math.round(Math.sin(u)*d),_=Math.max(0,4-d);for(let v=-1;v<=_;v++)n(m,v,g,e.cherry_log)}}let c=t.dir?1:-1;for(let f=0;f<=Math.floor(r*.58);f++){let u=Math.round(f/(r*.58)*2*c),d=f<3?2:1;for(let m=-d;m<=d;m++)for(let g=-d;g<=d;g++)Math.abs(m)+Math.abs(g)>d+(f<3?0:1)||n(u+m,f,g,e.cherry_log)}let l=[[c*2+5,2,r-4,4.8],[c*2-5,3,r-3,4.6],[c*2+1,-5,r-5,4.4],[c*2-4,-4,r-4,4.2],[c*2,0,r-1,5.2]],o=Math.floor(r*.5);for(let f=0;f<l.length;f++){let[u,d,m,g]=l[f];for(let v=1;v<=6;v++){let x=Math.round(c+(u-c)*v/6),y=Math.round(d*v/6),b=Math.round(o+(m-o)*v/6);n(x,b,y,e.cherry_log)}let _=Math.ceil(g);for(let v=-2;v<=3;v++)for(let x=-_;x<=_;x++)for(let y=-_;y<=_;y++)x*x+y*y+(v*1.55)**2>g*g+a(u+x,m+v,d+y)*3||n(u+x,m+v,d+y,e.cherry_leaves_o)}for(let f=0;f<14;f++){let u=f/14*Math.PI*2+t.r*4,d=4.5+a(f,1,29)*4.8,m=Math.round(c*2+Math.cos(u)*d),g=Math.round(Math.sin(u)*d),_=3+Math.floor(a(f,2,29)*5);for(let v=0;v<_;v++)n(m,r-6-v,g,v===_-1?e.cherry_leaves:e.cherry_leaves_o)}break}case"cherry_arch":{let r=7+Math.floor(t.r*3),c=10+Math.floor(t.r*5);for(let u=-r-1;u<=r+1;u++){let d=Math.min(1,Math.abs(u)/(r+1.6)),m=Math.round(c*Math.cos(d*(Math.PI*.47))+(a(u,1,7)-.5)*1.4),g=Math.abs(u)>=r-1,_=g?-4:Math.max(m-3,4),v=g?2:1;for(let x=_;x<=m+1;x++)for(let y=-v;y<=v;y++){if(Math.abs(y)===v&&!g&&a(u,x,y)<.35)continue;let[b,w]=p(u,y),T=a(u,x,y+2),L=x>m?T<.58?e.moss:e.cherry_leaves_o:T<.44?e.mossycobble:T<.74?e.stone:e.cobble;n(b,x,w,L)}if(!g&&a(u,3,14)<.56){let[x,y]=p(u,a(u,4,14)<.5?-1:1),b=2+Math.floor(a(u,5,14)*4);for(let w=1;w<=b;w++)n(x,_-w,y,w===b?e.cherry_leaves:e.cherry_leaves_o)}}let[l,o]=p(-r+2,0),f=Math.floor(c*.78);for(let u=f;u<=f+5;u++)n(l,u,o,e.cherry_log);for(let u=-4;u<=4;u++)for(let d=-4;d<=4;d++)for(let m=-1;m<=3;m++)u*u+d*d+(m*1.4)**2>15+a(u,m,d)*3||n(l+u,f+5+m,o+d,e.cherry_leaves_o);break}case"giant_kapok":{let r=25+Math.floor(t.r*6);for(let o=0;o<6;o++){let f=o/6*Math.PI*2+t.r*2.2;for(let u=2;u<=6;u++){let d=Math.round(Math.cos(f)*u),m=Math.round(Math.sin(f)*u),g=Math.max(0,8-u);for(let _=-3;_<=g;_++)n(d,_,m,_===g&&u>=4&&a(d,m,6)<.5?e.moss:e.jungletree)}}let c=Math.floor(r*.78);for(let o=-3;o<=c+2;o++){let f=o<6?2.4:o<c-4?1.8:1.5,u=Math.ceil(f);for(let d=-u;d<=u;d++)for(let m=-u;m<=u;m++)d*d+m*m>f*f+.3||n(d,o,m,a(d,o,m)<.12?e.moss:e.jungletree)}let l=[[6,3,c+2,5.4],[-6,2,c+3,5.2],[2,-6,c+2,5],[-5,-5,c+1,4.8],[0,0,r-1,6]];for(let o=0;o<l.length;o++){let[f,u,d,m]=l[o];for(let _=1;_<=6;_++){let v=Math.round(f*_/6),x=Math.round(u*_/6),y=Math.round(c-3+(d-(c-3))*_/6);n(v,y,x,e.jungletree)}let g=Math.ceil(m);for(let _=-1;_<=2;_++)for(let v=-g;v<=g;v++)for(let x=-g;x<=g;x++)v*v+x*x+(_*2)**2>m*m+a(f+v,d+_,u+x)*3.5||n(f+v,d+_,u+x,e.jungleleaves_o)}for(let o=0;o<16;o++){let f=o/16*Math.PI*2+t.r*5,u=5.5+a(o,1,31)*5,d=Math.round(Math.cos(f)*u),m=Math.round(Math.sin(f)*u),g=7+Math.floor(a(o,2,31)*9);for(let _=0;_<g;_++)n(d,c-_,m,e.vine)}break}case"karst_spire":{let r=21+Math.floor(t.r*7),c=4.6+t.r*1.8,l=e.calcite??e.stone,o=e.tuff??e.stone;for(let f=-5;f<=r;f++){let u=Math.max(0,f)/r,d=f>=1&&f<=4?.84:1,m=c*d*(.36+.64*Math.pow(1-u,.58)),g=Math.ceil(m+2);for(let _=-g;_<=g;_++)for(let v=-g;v<=g;v++){let x=a(_,v,f>>1)*1.5;if(_*_+v*v>(m+x)*(m+x))continue;let y=a(_,f,v),b=f%6===0&&_*_+v*v>(m-.6)*(m-.6),w=f===r||b?e.moss:y<.14?l:y<.44?e.mossycobble:y<.72?e.stone:o;n(_,f,v,w)}}for(let f=0;f<10;f++){let u=f/10*Math.PI*2+t.r*3.1,d=c*.78,m=Math.round(Math.cos(u)*d),g=Math.round(Math.sin(u)*d),_=Math.floor(r*(.55+a(f,1,37)*.35)),v=5+Math.floor(a(f,2,37)*7);for(let x=0;x<v;x++)n(m,_-x,g,e.vine)}for(let f=r+1;f<=r+5;f++)n(0,f,0,e.jungletree);for(let f=-3;f<=3;f++)for(let u=-3;u<=3;u++)for(let d=0;d<=2;d++)f*f+u*u+d*d*1.5>10||n(f,r+5+d,u,e.jungleleaves_o);break}case"mesa_butte":{let r=16+Math.floor(t.r*6),c=[e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_brown,e.tc_lgray,e.tc_orange,e.tc_red];for(let l=-5;l<=r;l++){let o=Math.max(0,l)/r,f=o<.38?11.5-o*10.5:o<.86?7.6-(o-.38)*1.6:7,u=f*.82,d=Math.ceil(f+2),m=Math.ceil(u+2),g=c[(Math.floor((l+8)/2)%c.length+c.length)%c.length];for(let _=-d;_<=d;_++)for(let v=-m;v<=m;v++){let x=Math.atan2(v,_),y=Math.sin(x*5+t.r*6)*1.1+(a(_,v,l>>2)-.5)*1.3;if((_/(f+y))**2+(v/(u+y*.8))**2>1)continue;let[w,T]=p(_,v),L=l===r&&a(_,v,5)<.42;n(w,l,T,L?e.red_sand:g)}}break}case"sandstone_monolith":{let r=18+Math.floor(t.r*8);for(let c=-4;c<=r;c++){let l=Math.max(0,c)/r,o=l<.28?5.2-l*5:l<.72?3.5-Math.sin((l-.28)*Math.PI*1.8)*.9:4.2*(1-(l-.72)*.65),f=Math.ceil(o+2);for(let u=-f;u<=f;u++)for(let d=-f;d<=f;d++){let m=a(u,d,c>>1)*1.2;if(u*u+(d*1.25)**2>(o+m)**2)continue;let[g,_]=p(u,d),v=a(u,c,d),x=c===r&&v<.4?e.desert_sand:c%5===0?e.desert_stone:c%3===0?e.desert_sandstone:e.sandstone;n(g,c,_,x)}}for(let[c,l,o]of[[6,1,Math.floor(r*.56)],[-6,-2,Math.floor(r*.44)]])for(let f=-3;f<=o;f++){let u=f<o*.45?2:1;for(let d=-u;d<=u;d++)for(let m=-1;m<=1;m++){if(Math.abs(d)===u&&Math.abs(m)===1&&f>2)continue;let[g,_]=p(c+d,l+m);n(g,f,_,f%4===0?e.desert_stone:f%2===0?e.desert_sandstone:e.sandstone)}}break}case"sea_arch":{let r=8+Math.floor(t.r*3),c=11+Math.floor(t.r*4),l=[e.coral_blue,e.coral_pink,e.coral_yellow,e.coral_purple,e.coral_red??e.coral_pink];for(let o=-r-2;o<=r+2;o++){let f=Math.min(1,Math.abs(o)/(r+2.2)),u=Math.round(c*Math.cos(f*(Math.PI*.47))+(a(o,1,5)-.5)*1.5),d=Math.abs(o)>=r-1,m=d?-4:Math.max(u-3,4),g=d?2:1;for(let _=m;_<=u;_++)for(let v=-g;v<=g;v++){if(Math.abs(v)===g&&a(o,_,v)<.36)continue;let[x,y]=p(o,v),b=a(o,_,v+4),w=_===u&&b<.42?e.moss:_%4===0?e.sandstone:b<.38?e.mossycobble:b<.72?e.stone:e.deepslate??e.cobble;n(x,_,y,w)}if(Math.abs(o)%3===1&&a(o,3,19)<.72){let[_,v]=p(o,0),x=l[Math.abs(o)%5];n(_,u+1,v,x),a(o,4,19)<.55&&n(_,u+2,v,e.sea_pickle??x)}}if(e.bubbles!=null){let[o,f]=p(0,0);for(let u=0;u<=c-4;u++)n(o,u,f,e.bubbles)}break}case"kelp_spire":{let r=18+Math.floor(t.r*7),c=4.5+t.r*1.8,l=e.deepslate??e.stone,o=e.magma??e.glowstone;for(let f=-6;f<=6;f++)for(let u=-6;u<=6;u++){let d=f*f+u*u;d>34||(n(f,-2,u,l),n(f,-1,u,d<=10&&a(f,u,2)<.55?o:e.basalt),d<=14&&a(f,u,3)<.35&&n(f,0,u,o))}for(let f=0;f<=r;f++){let u=1-f/(r+2),d=c*(.28+.72*Math.pow(u,.74)),m=Math.ceil(d+2);for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++){if(g*g+_*_>(d+a(g,_,f>>1)*1.3)**2)continue;let v=a(g,f,_),x=f<=2&&v<.3?o:v<.28?e.mossycobble:v<.56?l:v<.8?e.basalt:e.stone;n(g,f,_,x)}}for(let f=0;f<10;f++){let u=f/10*Math.PI*2+t.r*3,d=3.2+a(f,1,23)*3,m=Math.round(Math.cos(u)*d),g=Math.round(Math.sin(u)*d),_=8+Math.floor(a(f,2,23)*(r-4));for(let v=0;v<=_;v++){let x=v%4===0?1:0;n(m+x,v,g,v%3===0?e.moss:v===_?e.jungleleaves_o:e.vine)}}if(e.bubbles!=null)for(let[f,u,d]of[[0,0,r+1],[3,-1,1],[-3,2,1]])for(let m=0;m<8;m++)n(f,d+m,u,e.bubbles);e.sea_pickle!=null&&(n(2,r-2,0,e.sea_pickle),n(-2,r-3,1,e.sea_pickle));break}case"lava_arch":{let r=Math.max(0,Math.floor(M.lava)-t.y),c=e.blackstone??e.basalt,l=e.magma??e.glowstone,o=8+Math.floor(t.r*3),f=r+12+Math.floor(t.r*5);for(let u=-o-2;u<=o+2;u++){let d=Math.min(1,Math.abs(u)/(o+2.2)),m=Math.round(f*Math.cos(d*(Math.PI*.45))+(a(u,1,9)-.5)*1.8),g=Math.abs(u)>=o-1,_=g?-6:Math.max(m-4,r+5),v=g?2:1;for(let x=_;x<=m;x++)for(let y=-v;y<=v;y++){if(Math.abs(y)===v&&a(u,x,y)<.35)continue;let[b,w]=p(u,y),T=a(u,x,y+7),L=T<.1?l:T<.14?e.glowstone:T<.42?e.obsidian:T<.72?e.basalt:T<.88?c:e.netherrack;n(b,x,w,L)}}for(let u of[-3,2]){let d=Math.min(1,Math.abs(u)/(o+2.2)),m=Math.round(f*Math.cos(d*(Math.PI*.45)))-2,[g,_]=p(u,0);for(let v=Math.max(-2,r-1);v<=m;v++)n(g,v,_,e.lava)}break}case"nether_fungi_grove":{let r=e.weeping_vines;for(let l=-8;l<=8;l++)for(let o=-8;o<=8;o++)l*l+o*o>60||(n(l,-2,o,e.netherrack),n(l,-1,o,e.netherrack),n(l,0,o,l+o>0?e.warped_nylium:e.crimson_nylium));let c=(l,o,f,u,d)=>{let m=d?e.warped_stem:e.crimson_stem,g=d?e.warped_wart:e.wart,_=f>=15;for(let v=0;v<=f;v++){let x=_?v<3?2:1:0;for(let y=-x;y<=x;y++)for(let b=-x;b<=x;b++)x===2&&Math.abs(y)===2&&Math.abs(b)===2||x===1&&Math.abs(y)===1&&Math.abs(b)===1||n(l+y,v,o+b,m)}for(let v=0;v<=4;v++){let x=v===0||v===1?u:v===2?u-.8:v===3?u-1.8:Math.max(1,u-3),y=Math.ceil(x);for(let b=-y;b<=y;b++)for(let w=-y;w<=y;w++){let T=b*b+w*w;if(T>x*x+1.2||v===0&&T<(x-1.3)**2)continue;let L=a(l+b,f+v,o+w),O=v<=1&&L<.2;n(l+b,f+v,o+w,O?e.shroomlight:g)}}if(!d&&r!=null)for(let[v,x]of[[u,0],[-u,0],[0,u],[0,-u]]){let y=3+Math.floor(a(l+v,o+x,11)*5);for(let b=1;b<=y;b++)n(l+v,f-b,o+x,r)}};c(-1,-1,16+Math.floor(t.r*4),5,!1),c(5,4,12+Math.floor(t.r*3),4,!0),c(-6,4,9+Math.floor(t.r*3),3,!0),c(5,-5,10+Math.floor(t.r*3),3,!1);break}case"sculk_outcrop":{let r=e.sculk??e.deepslate,c=e.sculk_catalyst??r,l=e.deepslate??e.basalt,o=e.tuff??e.stone;for(let u=-7;u<=7;u++)for(let d=-7;d<=7;d++){let m=u*u+d*d,g=a(u,d,4)*14;if(m>36+g)continue;let _=a(u,d,9);n(u,-2,d,l),n(u,-1,d,_<.45?l:o),n(u,0,d,_<.54?r:_<.72?c:l),m<=16&&_<.6&&n(u,1,d,_<.25?c:r)}let f=[[0,0,14+Math.floor(t.r*5),1,0],[4,-2,10+Math.floor(t.r*4),1,-1],[-4,2,9+Math.floor(t.r*4),-1,1],[-2,-4,7+Math.floor(t.r*3),0,-1],[3,4,8+Math.floor(t.r*3),1,1]];for(let u=0;u<f.length;u++){let[d,m,g,_,v]=f[u];for(let x=0;x<=g;x++){let y=x<g*.32?2:x<g*.72?1:0,b=Math.floor(x/g*2.2),w=d+_*b,T=m+v*b;for(let L=-y;L<=y;L++)for(let O=-y;O<=y;O++){if(Math.abs(L)+Math.abs(O)>y+0)continue;let[P,C]=p(w+L,T+O),A=a(w+L,x,T+O+u),S=x===g||A<.22?c:A<.62?r:A<.86?l:o;n(P,x,C,S)}}}break}case"coastal_arch":{let r=Math.max(0,Math.floor(M.water)-t.y),c=8+Math.floor(t.r*3),l=r+11+Math.floor(t.r*5);for(let d=-c-2;d<=c+2;d++){let m=Math.min(1,Math.abs(d)/(c+2.2)),g=Math.round(l*Math.cos(m*(Math.PI*.44))+(a(d,1,8)-.5)*1.4),_=Math.abs(d)>=c-1,v=_?-6:Math.max(g-3,r+5),x=_?2:1;for(let y=v;y<=g;y++)for(let b=-x;b<=x;b++){if(Math.abs(b)===x&&a(d,y,b)<.36)continue;let[w,T]=p(d,b),L=a(d,y,b+6),O=y===g?L<.52?e.grass:e.moss:r>0&&y<=r+1?e.mossycobble:y%4===0?e.sandstone:L<.26?e.cobble:e.stone;n(w,y,T,O)}}let[o,f]=p(-1,0),u=l;for(let d=u+1;d<=u+5;d++)n(o,d,f,e.pine);for(let d=-3;d<=3;d++)for(let m=-3;m<=3;m++)for(let g=0;g<=1;g++)d*d+m*m>(g===0?9:4)||n(o+d,u+5+g,f+m,e.pine_needles_o);break}}return i}var ye=6,ae=32,rs=class{constructor(t){let e=t.length,i=[];for(let m=0;m<e;m++){let g=t[(m-1+e)%e],_=t[m],v=t[(m+1)%e],x=t[(m+2)%e];for(let y=0;y<16;y++){let b=y/16,w=b*b,T=w*b,L=(O,P,C,A)=>.5*(2*P+(-O+C)*b+(2*O-5*P+4*C-A)*w+(-O+3*P-3*C+A)*T);i.push([L(g[0],_[0],v[0],x[0]),L(g[1],_[1],v[1],x[1])])}}i.push(i[0]);let n=[0];for(let m=1;m<i.length;m++)n.push(n[m-1]+Math.hypot(i[m][0]-i[m-1][0],i[m][1]-i[m-1][1]));let s=n[n.length-1],h=Math.floor(s);this.N=h;let a=this.X=new Float32Array(h),p=this.Z=new Float32Array(h),r=0;for(let m=0;m<h;m++){let g=m/h*s;for(;n[r+1]<g;)r++;let _=(g-n[r])/Math.max(1e-6,n[r+1]-n[r]);a[m]=Q(i[r][0],i[r+1][0],_),p[m]=Q(i[r][1],i[r+1][1],_)}let c=this.TX=new Float32Array(h),l=this.TZ=new Float32Array(h);for(let m=0;m<h;m++){let g=(m-2+h)%h,_=(m+2)%h,v=a[_]-a[g],x=p[_]-p[g],y=Math.hypot(v,x)||1;c[m]=v/y,l[m]=x/y}this.H=new Float32Array(h),this._computeCurvature();let o=1e9,f=-1e9,u=1e9,d=-1e9;for(let m=0;m<h;m++)o=Math.min(o,a[m]),f=Math.max(f,a[m]),u=Math.min(u,p[m]),d=Math.max(d,p[m]);this.bounds={minX:o,maxX:f,minZ:u,maxZ:d},this._buildGrid(),this.q={d:1e9,s:0,i:0,lat:0,h:0},this._q2={d:1e9,s:0,i:0,lat:0,h:0}}_computeCurvature(){let t=this.N,e=this.TX,i=this.TZ,n=new Float32Array(t),s=this.K=new Float32Array(t);for(let l=0;l<t;l++){let o=(l-4+t)%t,f=(l+4)%t;n[l]=(e[o]*i[f]-i[o]*e[f])*.125}for(let l=0;l<t;l++){let o=0;for(let f=-3;f<=3;f++)o+=n[(l+f+t)%t];s[l]=o/7}let h=this.kerbP=new Uint8Array(t),a=this.kerbM=new Uint8Array(t),p=.0048;for(let l=0;l<t;l++){let o=s[l];if(o>p){for(let f=-8;f<=10;f++)h[(l+f+t)%t]=1;for(let f=2;f<=24;f++)a[(l+f+t)%t]=1}else if(o<-p){for(let f=-8;f<=10;f++)a[(l+f+t)%t]=1;for(let f=2;f<=24;f++)h[(l+f+t)%t]=1}}let r=new Float32Array(t),c=this.raceLat=new Float32Array(t);for(let l=0;l<t;l++)r[l]=ft(s[l]*78,-.72,.72);for(let l=0;l<t;l++){let o=0;for(let f=-8;f<=8;f++)o+=r[(l+f+t)%t];c[l]=o/17}}setHeights(t,e,i=.085,n=1/0){let s=this.N,h=new Float32Array(s);for(let m=0;m<s;m++)h[m]=t(this.X[m],this.Z[m],m);let a=(m,g)=>{let _=Math.ceil(g*2.5),v=[],x=0;for(let b=-_;b<=_;b++){let w=Math.exp(-.5*(b/g)**2);v.push(w),x+=w}let y=new Float32Array(s);for(let b=0;b<s;b++){let w=0;for(let T=-_;T<=_;T++)w+=m[(b+T+s)%s]*v[T+_];y[b]=w/x}return y},p=a(h,28),r=8,c=Math.floor(s/r),l=.0011*r*r,o=i*r,f=new Float32Array(c),u=new Float32Array(c);for(let m=0;m<c;m++)u[m]=ft(p[Math.floor(m*s/c)],e,n),f[m]=u[m];for(let m=0;m<900;m++){if(m<600)for(let g=0;g<c;g++)f[g]+=(u[g]-f[g])*.02;for(let g=0;g<c;g++){let _=f[(g-1+c)%c],v=f[(g+1)%c],x=_-2*f[g]+v;x>l?f[g]+=(x-l)/2:x<-l&&(f[g]+=(x+l)/2)}for(let g=1;g<c*2;g++){let _=f[(g-1)%c],v=g%c;f[v]=ft(f[v],_-o,_+o)}for(let g=c*2;g>0;g--){let _=f[(g+1)%c],v=g%c;f[v]=ft(f[v],_-o,_+o)}for(let g=0;g<c;g++)f[g]=ft(f[g],e,n)}let d=new Float32Array(s);for(let m=0;m<s;m++){let g=m*c/s,_=Math.floor(g),v=g-_,x=f[(_-1+c)%c],y=f[_%c],b=f[(_+1)%c],w=f[(_+2)%c];d[m]=.5*(2*y+(-x+b)*v+(2*x-5*y+4*b-w)*v*v+(-x+3*y-3*b+w)*v*v*v)}if(d=a(d,6),n<1/0)for(let m=0;m<s;m++)d[m]=ft(d[m],e,n);this.H.set(d)}_buildGrid(){let s=this.bounds,h=this.N;this.gx0=Math.floor(s.minX-360),this.gz0=Math.floor(s.minZ-360),this.gw=Math.ceil((s.maxX-s.minX+2*360)/4),this.gh=Math.ceil((s.maxZ-s.minZ+2*360)/4);let a=this.gw*this.gh,p=this.gIdx=new Int32Array(a).fill(-1),r=this.gIdx2=new Int32Array(a).fill(-1),c=this.gDist=new Float32Array(a).fill(1e18),l=new Float32Array(a).fill(1e18),o=Math.ceil(340/4),f=(u,d)=>{let m=Math.abs(u-d);return Math.min(m,h-m)>36};for(let u=0;u<h;u+=2){let d=this.X[u],m=this.Z[u],g=Math.floor((d-this.gx0)/4),_=Math.floor((m-this.gz0)/4);for(let v=-o;v<=o;v++){let x=_+v;if(x<0||x>=this.gh)continue;let y=this.gz0+(x+.5)*4-m,b=y*y;if(!(b>340*340))for(let w=-o;w<=o;w++){let T=g+w;if(T<0||T>=this.gw)continue;let L=this.gx0+(T+.5)*4-d,O=L*L+b,P=x*this.gw+T;if(O<c[P]){let C=p[P];C>=0&&c[P]<2304&&f(u,C)&&c[P]<l[P]&&(l[P]=c[P],r[P]=C),c[P]=O,p[P]=u}else O<2304&&O<l[P]&&p[P]>=0&&f(u,p[P])&&(l[P]=O,r[P]=u)}}}this.G=4}setCrossing(t,e,i){this.cross={iLow:t,iUp:e,R:i,x:(this.X[t]+this.X[e])/2,z:(this.Z[t]+this.Z[e])/2},this.qa={d:1e9,s:0,i:0,lat:0,h:0},this.qb={d:1e9,s:0,i:0,lat:0,h:0},this.hint=null}_nearWin(t,e,i,n){let s=this.N,h=this.X,a=this.Z,p=1e18,r=i;for(let c=-200;c<=200;c++){let l=(i+c+s)%s,o=t-h[l],f=e-a[l],u=o*o+f*f;u<p&&(p=u,r=l)}return this._proj(t,e,r,n)}_nearAround(t,e,i,n){let s=this.N,h=this.X,a=this.Z,p=1e18,r=i;for(let c=-10;c<=10;c++){let l=(i+c+s)%s,o=t-h[l],f=e-a[l],u=o*o+f*f;u<p&&(p=u,r=l)}return this._proj(t,e,r,n)}near(t,e,i=!0){let n=this.cross;if(n){let s=t-n.x,h=e-n.z;if(s*s+h*h<85*85){let a=this._nearWin(t,e,n.iLow,this.qa),p=this._nearWin(t,e,n.iUp,this.qb),r;if(i&&this.hint!=null){let l=this.N,o=Math.min(Math.abs(a.s-this.hint),l-Math.abs(a.s-this.hint)),f=Math.min(Math.abs(p.s-this.hint),l-Math.abs(p.s-this.hint));r=o<=f?a:p}else r=a.d<n.R?a:p.d<a.d?p:a;let c=this.q;return c.d=r.d,c.s=r.s,c.i=r.i,c.lat=r.lat,c.h=r.h,c}}return this._near(t,e,i)}_near(t,e,i=!1){let n=this.q,s=Math.floor((t-this.gx0)/this.G),h=Math.floor((e-this.gz0)/this.G);if(s<0||h<0||s>=this.gw||h>=this.gh)return n.d=1e9,n.s=0,n.i=0,n.lat=0,n;let a=h*this.gw+s,p=this.gIdx[a];if(p<0)return n.d=1e9,n.s=0,n.i=0,n.lat=0,n;let r=this.N,c=this.X,l=this.Z;if(this.gDist[a]>60*60)return n.d=Math.hypot(t-c[p],e-l[p]),n.s=p,n.i=p,n.h=this.H[p],n.lat=0,n;this._nearAround(t,e,p,n);let o=this.gIdx2[a];if(o>=0){let f=this._nearAround(t,e,o,this._q2),u=f.d<n.d;if(i&&this.hint!=null&&n.d<14&&f.d<14){let d=Math.min(Math.abs(n.s-this.hint),r-Math.abs(n.s-this.hint));u=Math.min(Math.abs(f.s-this.hint),r-Math.abs(f.s-this.hint))<d}u&&(n.d=f.d,n.s=f.s,n.i=f.i,n.lat=f.lat,n.h=f.h)}return n}_proj(t,e,i,n){let s=this.N,h=this.X,a=this.Z,p=(i+1)%s,r=(i-1+s)%s,c,l,o,f=h[p]-h[i],u=a[p]-a[i],d=((t-h[i])*f+(e-a[i])*u)/(f*f+u*u||1);d<0?(f=h[i]-h[r],u=a[i]-a[r],d=ft(((t-h[r])*f+(e-a[r])*u)/(f*f+u*u||1),0,1),l=h[r]+f*d,o=a[r]+u*d,c=i-1+d):(d=Math.min(d,1),l=h[i]+f*d,o=a[i]+u*d,c=i+d),c<0&&(c+=s);let m=t-l,g=e-o;return n.d=Math.hypot(m,g),n.lat=f*g-u*m>0?n.d:-n.d,n.s=c,n.i=i,n.h=this.hAt(c),n}hAt(t){let e=this.N;t=(t%e+e)%e;let i=Math.floor(t),n=t-i;return Q(this.H[i],this.H[(i+1)%e],n)}};var Cl={uTime:{value:0},uBump:{value:.7},uDeepDark:{value:0}};var oi=class{constructor(t,e,i,n){this.B=t,this.A=i,this.mats=n,this.st=t.style||t.key,this.noise=new _n(t.seed),this.noise2=new _n(t.seed+1e3),this.noise3=new _n(t.seed+2e3),this.water=t.water,this.lava=t.lava??-999,this.hw=(t.width||er)/2,this.roadY=.048,this.flat=this.hw+5,t.sea&&this._coastSetup(t),this.track=new rs(e),this.under=!!t.underwater,this.isCave=!!t.cave||this.st==="deepdark",this._crossHint=t.bridge?this._findCrossing():null;let s=this.under?-999:Math.max(this.water,this.lava)+(t.lava?7:2.5),h=this.under?this.water-10:1/0,a={shore:.1,jungle:.1,taiga:.115,meadow:.115,badlands:.105,cherry:.1,peaks:.098,nether:.088,desert:.085,arctic:.082,ocean:.082,plains:.075,darkforest:.072,deepdark:.072}[this.st]??.1;this.track.setHeights((d,m,g)=>this.terrainRaw(d,m,0,g),s,a,h),t.bridge&&this._bridgeSetup(s),this._arches=this._setupBiomeArches(),this.group=new An,this.tiles=new Map,this.col={h:0,top:0,smooth:0,d:0,s:0,kind:0,sideTop:0,sub:0,deep:0,fluid:0,raw:0,band:0},this.pathTiles=t.path.map(d=>i[d]),this.treeGrid={desert:7,jungle:4,taiga:5,nether:5,arctic:5,shore:6,plains:6,darkforest:4,cherry:4,peaks:6,ocean:4,badlands:7,meadow:6,deepdark:6}[this.st]??6;let p=this.track;this.start={x:p.X[0],z:p.Z[0],tx:p.TX[0],tz:p.TZ[0]},this.cliff={desert:i.desert_stone,jungle:i.stone,taiga:i.stone,nether:i.netherrack,arctic:i.stone,shore:i.stone,plains:i.stone,darkforest:i.stone,cherry:i.stone,peaks:i.stone,ocean:i.stone,badlands:i.tc_orange,meadow:i.stone,deepdark:i.deepslate??i.basalt}[this.st]??i.stone,this.treeCache=new Map,this.decorCache=new Map,this.structGrid={desert:125,jungle:120,taiga:130,nether:112,arctic:118,shore:74,plains:140,darkforest:120,cherry:112,peaks:125,ocean:84,badlands:118,meadow:135,deepdark:108}[this.st]??130,this.structCache=new Map,this._structVoxKeys=[],this._fixedStructs=null,this.inflight=new Set,this.voxTreeMaxS=2,this.floraDensity=1,this.aoStrength=1,this.structMaxS=8,this.want=null,this.pool=null,this._uploadQueue=[],this.uploadBudgetMs=1.4,this.maxUploadsPerFrame=3,this._preloadCb=null,this._prevCx=null,this._prevCz=null,this._fwdX=p.TX[0],this._fwdZ=p.TZ[0],this._lookPath=[],this._want=new Map,this._todo=[],this._lastUpdateX=1e9,this._lastUpdateZ=1e9,this._lastUpdateRange=-1,this._lastUpdateDetail=-1,this._lastPending=1,this._backdropX=1e9,this._backdropZ=1e9;let r=(t.sunElev??(this.isCave?50:34))*Math.PI/180,c=(t.sunAz??200)*Math.PI/180;this._sunX=Math.cos(r)*Math.sin(c),this._sunY=Math.sin(r),this._sunZ=Math.cos(r)*Math.cos(c);let l=Math.hypot(this._sunX,this._sunZ)||1;if(this._sunStepX=this._sunX/l,this._sunStepZ=this._sunZ/l,this._sunTan=this._sunY/Math.max(.14,l),this.isCave)this._faceShade=[.88,.84,.93,.89,1,.74];else{let d=(m,g)=>ft(.855+.135*(m*this._sunX+g*this._sunZ),.71,.99);this._faceShade=[d(1,0),d(-1,0),d(0,1),d(0,-1),1,.72]}n&&n.solid&&(Cl.uDeepDark.value=this.st==="deepdark"?1:0);let o=ae+2,f=ae+1;this._tileBufs={hg:new Float32Array(o*o),top:new Uint8Array(o*o),sideTop:new Uint8Array(o*o),sub:new Uint8Array(o*o),deep:new Uint8Array(o*o),fl:new Uint8Array(o*o),sm:new Uint8Array(o*o),band:new Uint8Array(o*o),dd:new Float32Array(o*o),ch:new Float32Array(f*f),fmask:new Uint8Array(ae*ae),tmask:new Uint8Array(ae*ae),hillSh:new Uint8Array(ae*ae)},this._voxMap=new Map;let u=this.st!=="nether";this._geoSolid=new Oe(8192,u),this._geoCeil=new Oe(2048,u),this._geoPlant=new Oe(512,u),this._geoWater=new Oe(256,!1),this._geoLava=new Oe(256,!1),this._roadMeshes=[],this._roadDisposables=[],this.backdropMesh=null,n&&n.solid&&typeof document<"u"&&(this._buildRoadMeshes(),this._buildBackdropMesh())}_buildRoadMeshes(){let t=this.track,e=t.N,i=this.hw,n=this.st,s=512,h=document.createElement("canvas");h.width=s,h.height=s;let a=h.getContext("2d"),p=a.createImageData(s,s),r=p.data,c=document.createElement("canvas");c.width=s,c.height=s;let l=c.getContext("2d"),o=l.createImageData(s,s),f=o.data,u=document.createElement("canvas");u.width=s,u.height=s;let d=u.getContext("2d"),m=d.createImageData(s,s),g=m.data,_=(U,k,R,N)=>{let V=U/R,B=k/R,Z=Math.floor(V),G=Math.floor(B),q=V-Z,dt=B-G,gt=q*q*(3-2*q),bt=dt*dt*(3-2*dt),st=Math.max(1,Math.round(s/R)),vt=(Z%st+st)%st,lt=(vt+1)%st,Pt=(G%st+st)%st,Rt=(Pt+1)%st,yt=I(vt,Pt,N),_t=I(lt,Pt,N),ct=I(vt,Rt,N),Mt=I(lt,Rt,N);return Q(Q(yt,_t,gt),Q(ct,Mt,gt),bt)-.5},v=36,x=38,y=43,b=68,w=66,T=58;n==="nether"?(v=30,x=26,y=30,b=56,w=34,T=32):n==="deepdark"?(v=26,x=31,y=38,b=40,w=52,T=60):n==="desert"?(v=44,x=42,y=39,b=138,w=118,T=82):n==="badlands"?(v=44,x=39,y=37,b=136,w=78,T=52):n==="ocean"||n==="shore"?(v=34,x=38,y=44,b=84,w=86,T=78):n==="arctic"||n==="peaks"?(v=38,x=42,y=49,b=112,w=122,T=134):n==="jungle"||n==="darkforest"?(v=33,x=36,y=39,b=58,w=64,T=50):n==="cherry"&&(v=37,x=38,y=43,b=82,w=74,T=76);for(let U=0;U<s;U++)for(let k=0;k<s;k++){let R=k/(s-1),N=Math.min(R,1-R),V=_(k,U,64,301)*10+_(k,U,24,303)*7,B=_(k,U,6,305)*11,Z=k>>1,G=U>>1,q=I(Z,G,307)-.5,dt=I(k,U,311)-.5,gt=I(k,U,317),bt=gt>.945?14:gt<.055?-9:0,st=V+B+q*16+dt*11+bt,vt=Math.exp(-Math.pow((R-.5)/.34,2)),lt=_(k*2,U*.25,32,319)*5*vt,Pt=v+st-vt*3.5+lt,Rt=x+st-vt*3.5+lt,yt=y+st-vt*3+lt,_t=j(.15,.04,N)*j(0,.03,N);_t>0&&I(Z,G,323)>.86&&(Pt-=9*_t,Rt-=9*_t,yt-=9*_t);let ct=_(k,U,16,329)*.024,Mt=ft(1-(N+ct)/.068,0,1),ht=Mt*Mt*.44;ht>.001&&(Pt=Q(Pt,b+q*18,ht),Rt=Q(Rt,w+q*18,ht),yt=Q(yt,T+q*18,ht));let ut=(U*s+k)*4;r[ut]=ft(Math.round(Pt),0,255),r[ut+1]=ft(Math.round(Rt),0,255),r[ut+2]=ft(Math.round(yt),0,255),r[ut+3]=255;let Gt=Q(.93,.75,vt)+ht*.14,It=ft(Math.round((Gt-(bt>0?.14:0)+q*.09+dt*.06)*255),115,252);f[ut]=f[ut+1]=f[ut+2]=It,f[ut+3]=255;let Ut=ft(Math.round(128+B*2.2+q*52+dt*36+bt*1.6),0,255);g[ut]=g[ut+1]=g[ut+2]=Ut,g[ut+3]=255}a.putImageData(p,0,0),l.putImageData(o,0,0),d.putImageData(m,0,0);let L=(U,k)=>{let R=new ni(U);return R.wrapS=cn,R.wrapT=Qn,R.magFilter=si,R.minFilter=ji,R.anisotropy=8,k&&(R.colorSpace=_e),this._roadDisposables.push(R),R},O=L(h,!0),P=L(c,!1),C=L(u,!1),A=new Float32Array(e),S=new Float32Array(e);for(let U=0;U<e;U++){let k=Math.abs(t.K[U])*i>.58,R=0,N=0,V=k?4:1;for(let Z=-V;Z<=V;Z++){let G=(U+Z+e)%e;R+=-t.TZ[G],N+=t.TX[G]}let B=Math.hypot(R,N)||1;A[U]=R/B,S[U]=N/B}let E=[-1,-.84,-.6,-.3,0,.3,.6,.84,1],D=E.length,et=e+1,H=new Float32Array(et*D*3),pt=new Float32Array(et*D*3),it=new Float32Array(et*D*2),wt=new Float32Array(et*D*3),St=new Uint32Array(e*(D-1)*6),nt=.048;for(let U=0;U<et;U++){let k=U%e,R=(k-1+e)%e,N=(k+1)%e,V=t.X[k],B=t.Z[k],Z=t.H[k]+nt,G=t.TX[k],q=t.TZ[k],dt=A[k],gt=S[k],bt=(t.H[N]-t.H[R])*.5,st=-G*bt,vt=1,lt=-q*bt,Pt=Math.hypot(st,vt,lt)||1;st/=Pt,vt/=Pt,lt/=Pt;let Rt=t.raceLat[k],yt=ft(Math.abs(t.K[(k+18)%e])*42,0,.17),_t=U/14;for(let ct=0;ct<D;ct++){let Mt=E[ct],ht=Mt*i,ut=U*D+ct;H[ut*3]=V+dt*ht,H[ut*3+1]=Z,H[ut*3+2]=B+gt*ht,pt[ut*3]=st,pt[ut*3+1]=vt,pt[ut*3+2]=lt,it[ut*2]=Mt*.5+.5,it[ut*2+1]=_t;let Gt=Math.abs(Mt-Rt),It=Math.exp(-Gt*Gt*7)*(.24+yt),Ut=Math.abs(Mt)>.94?.88:1,At=(1-It)*Ut;wt[ut*3]=At,wt[ut*3+1]=At,wt[ut*3+2]=At}}let Wt=0;for(let U=0;U<e;U++){let k=U*D,R=(U+1)*D;for(let N=0;N<D-1;N++){let V=k+N,B=k+N+1,Z=R+N,G=R+N+1;St[Wt++]=V,St[Wt++]=B,St[Wt++]=G,St[Wt++]=V,St[Wt++]=G,St[Wt++]=Z}}let kt=new xe;kt.setAttribute("position",new Jt(H,3)),kt.setAttribute("normal",new Jt(pt,3)),kt.setAttribute("uv",new Jt(it,2)),kt.setAttribute("color",new Jt(wt,3)),kt.setIndex(new Jt(St,1)),kt.computeBoundingSphere();let Ht=ai(new mn({map:O,roughnessMap:P,bumpMap:C,bumpScale:.022,vertexColors:!0,roughness:.94,metalness:.06,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),Dt=new Ae(kt,Ht);Dt.receiveShadow=!0,Dt.castShadow=!1,Dt.matrixAutoUpdate=!1,Dt.updateMatrix(),this.group.add(Dt),this._roadMeshes.push(Dt),this._roadDisposables.push(kt,Ht);let Ot={ocean:[[.04,.78,.9],[.96,.97,.99]],badlands:[[.84,.24,.12],[.97,.93,.84]],nether:[[.98,.36,.08],[.9,.87,.84]],desert:[[.86,.14,.14],[.97,.93,.85]],deepdark:[[.06,.9,.96],[.16,.22,.29]],cherry:[[.95,.4,.62],[.98,.96,.97]]}[n]||[[.88,.13,.13],[.97,.97,.97]],Tt=256,mt=document.createElement("canvas");mt.width=Tt,mt.height=Tt;let Vt=mt.getContext("2d"),Yt=Vt.createImageData(Tt,Tt),Xt=Yt.data,$t=document.createElement("canvas");$t.width=Tt,$t.height=Tt;let jt=$t.getContext("2d"),Et=jt.createImageData(Tt,Tt),Ct=Et.data,K=Ot[0],Y=Ot[1];for(let U=0;U<Tt;U++){let k=U/Tt,R=k<.5?K:Y,N=k*16%1,V=N<.18?N/.18:N<.72?1:N<.88?1-(N-.72)/.16:0,B=.84+.2*V,G=Math.min(Math.abs(k-.5),k,1-k)<.009?.62:1;for(let q=0;q<Tt;q++){let dt=q/(Tt-1),gt=j(.1,.22,dt)*(1-j(.76,.88,dt)),bt=(I(q>>1,U>>1,341)-.5)*.065+(I(q,U,347)-.5)*.035,st=Q(.95,B,gt)*G+bt,vt=R[0]*255*st,lt=R[1]*255*st,Pt=R[2]*255*st,Rt=Math.exp(-Math.pow((dt-.36)/.2,2)),yt=I(Math.floor(q/5),Math.floor(U/14),353)*.6+I(q>>1,U>>2,359)*.4,_t=j(.64,.94,yt)*Rt*(.28+.34*V);if(_t>.01&&(vt=Q(vt,24,_t),lt=Q(lt,25,_t),Pt=Q(Pt,28,_t)),dt<.08){let ut=1-dt/.08;vt*=1-ut*.26,lt*=1-ut*.26,Pt*=1-ut*.26}else if(dt>.86){let ut=(dt-.86)/.14;vt=Q(vt,98,ut*.45),lt=Q(lt,98,ut*.45),Pt=Q(Pt,96,ut*.45)}let ct=(U*Tt+q)*4;Xt[ct]=ft(Math.round(vt),0,255),Xt[ct+1]=ft(Math.round(lt),0,255),Xt[ct+2]=ft(Math.round(Pt),0,255),Xt[ct+3]=255;let Mt=Q(.5,V,gt)*G+bt*.8,ht=ft(Math.round(Mt*240),0,255);Ct[ct]=Ct[ct+1]=Ct[ct+2]=ht,Ct[ct+3]=255}}Vt.putImageData(Yt,0,0),jt.putImageData(Et,0,0);let F=L(mt,!0),J=L($t,!1),X=[],at=[],rt=[],$=[],z=[],tt=(U,k)=>{let R=[i-.16,i+.18,i+.92,i+1.16,i+1.24],N=[.048,.158,.116,.042,-.24],V=[0,.22,.76,.92,1],B=[.74,1,.94,.82,.54],Z=[.84,.99,.9,.16],G=[-.54,.08,.44,.98];for(let q=0;q<e;q++){if(!U[q])continue;let dt=(q-1+e)%e,gt=(q+1)%e,bt=!U[dt],st=!U[gt],vt=bt?.15:1,lt=st?.15:1,Pt=t.X[q],Rt=t.Z[q],yt=t.H[q],_t=A[q]*k,ct=S[q]*k,Mt=t.X[gt],ht=t.Z[gt],ut=t.H[gt],Gt=A[gt]*k,It=S[gt]*k,Ut=q/4,At=(q+1)/4,Nt=1-ft(Math.abs(t.K[q])*10,0,.1);for(let xt=0;xt<4;xt++){let zt=X.length/3,ue=R[xt],be=R[xt+1],Pn=xt<3?Q(.048,N[xt],vt):N[xt],kn=xt<3?Q(.048,N[xt+1],vt):N[xt+1],In=xt<3?Q(.048,N[xt],lt):N[xt],hi=xt<3?Q(.048,N[xt+1],lt):N[xt+1],Ce=B[xt]*(xt<=1?Nt:1),Pe=B[xt+1]*(xt<=1?Nt:1),$e=Z[xt],Ln=G[xt],as=_t*Ln,os=ct*Ln,ls=Gt*Ln,cs=It*Ln;X.push(Pt+_t*ue,yt+Pn,Rt+ct*ue,Pt+_t*be,yt+kn,Rt+ct*be,Mt+Gt*be,ut+hi,ht+It*be,Mt+Gt*ue,ut+In,ht+It*ue),at.push(as,$e,os,as,$e,os,ls,$e,cs,ls,$e,cs),rt.push(V[xt],Ut,V[xt+1],Ut,V[xt+1],At,V[xt],At),$.push(Ce,Ce,Ce,Pe,Pe,Pe,Pe,Pe,Pe,Ce,Ce,Ce),k>0?z.push(zt,zt+1,zt+2,zt,zt+2,zt+3):z.push(zt,zt+2,zt+1,zt,zt+3,zt+2)}}};if(tt(t.kerbP,1),tt(t.kerbM,-1),X.length){let U=new xe;U.setAttribute("position",new ce(X,3)),U.setAttribute("normal",new ce(at,3)),U.setAttribute("uv",new ce(rt,2)),U.setAttribute("color",new ce($,3)),U.setIndex(z),U.computeBoundingSphere();let k=ai(new mn({map:F,bumpMap:J,bumpScale:.06,vertexColors:!0,roughness:.56,metalness:.03})),R=new Ae(U,k);R.receiveShadow=!0,R.castShadow=!1,R.matrixAutoUpdate=!1,R.updateMatrix(),this.group.add(R),this._roadMeshes.push(R),this._roadDisposables.push(U,k)}if(t.cross){let U=[],k=[],R=[],N=[],B=i+1.45,Z=(gt,bt,st,vt,lt,Pt,Rt,yt,_t,ct)=>{let Mt=U.length/3;U.push(...gt,...bt,...st,...vt),k.push(lt,Pt,Rt,lt,Pt,Rt,lt,Pt,Rt,lt,Pt,Rt),R.push(yt,_t,ct,yt,_t,ct,yt,_t,ct,yt,_t,ct),N.push(Mt,Mt+1,Mt+2,Mt,Mt+2,Mt+3)};for(let gt=-36;gt<36;gt++){let bt=(t.cross.iUp+gt+e)%e,st=(t.cross.iUp+gt+1+e)%e,vt=Math.min(1,Math.abs(gt)/36),lt=Math.min(1,Math.abs(gt+1)/36),Pt=1.9+vt*vt*4.5,Rt=1.9+lt*lt*4.5,yt=t.X[bt],_t=t.Z[bt],ct=t.H[bt]-.04,Mt=A[bt],ht=S[bt],ut=t.X[st],Gt=t.Z[st],It=t.H[st]-.04,Ut=A[st],At=S[st],Nt=[yt-Mt*B,ct,_t-ht*B],xt=[yt+Mt*B,ct,_t+ht*B],zt=[ut-Ut*B,It,Gt-At*B],ue=[ut+Ut*B,It,Gt+At*B],be=[yt-Mt*B,ct-Pt,_t-ht*B],Pn=[yt+Mt*B,ct-Pt,_t+ht*B],kn=[ut-Ut*B,It-Rt,Gt-At*B],In=[ut+Ut*B,It-Rt,Gt+At*B];Z(be,Pn,In,kn,0,-1,0,.42,.44,.46),Z(be,kn,zt,Nt,-Mt,0,-ht,.56,.58,.55),Z(xt,ue,In,Pn,Mt,0,ht,.52,.54,.51);let hi=[yt-Mt*(i-.1),ct+.02,_t-ht*(i-.1)],Ce=[ut-Ut*(i-.1),It+.02,Gt-At*(i-.1)],Pe=[yt+Mt*(i-.1),ct+.02,_t+ht*(i-.1)],$e=[ut+Ut*(i-.1),It+.02,Gt+At*(i-.1)];Z(Nt,zt,Ce,hi,0,1,0,.48,.52,.44),Z(Pe,$e,ue,xt,0,1,0,.48,.52,.44)}let G=new xe;G.setAttribute("position",new ce(U,3)),G.setAttribute("normal",new ce(k,3)),G.setAttribute("color",new ce(R,3)),G.setIndex(N),G.computeBoundingSphere();let q=ai(new mn({vertexColors:!0,roughness:.85,metalness:.02})),dt=new Ae(G,q);dt.castShadow=!0,dt.receiveShadow=!0,dt.matrixAutoUpdate=!1,dt.updateMatrix(),this.group.add(dt),this._roadMeshes.push(dt),this._roadDisposables.push(G,q)}}_buildBackdropMesh(){let t=this.B,e=this.st,i=(t.water>-500&&!this.under?Math.min(t.base,t.water):t.base)-52,n=t.fogColor??t.horizon??13163250,s=new Bt(n),h=new Bt(t.horizon??n),a=new Bt(t.sunColor??16773336),p=(t.sunAz??180)*Math.PI/180,r={deepdark:{low:596262,mid:1456205,top:2530232,step:20,amp:360,mode:"cavern"},nether:{low:4591626,mid:8135186,top:15094298,step:18,amp:345,mode:"volcanic"},peaks:{low:4743808,mid:7639216,top:16251903,step:16,amp:450,mode:"alpine"},badlands:{low:11028002,mid:14445874,top:15904872,step:22,amp:275,mode:"mesa"},desert:{low:13674600,mid:15254142,top:16178856,step:14,amp:205,mode:"dune"},cherry:{low:6059674,mid:10784694,top:16571627,step:16,amp:320,mode:"fuji"},shore:{low:4616848,mid:7313574,top:12769508,step:16,amp:250,mode:"coast"},ocean:{low:542304,mid:1207948,top:2926792,step:14,amp:225,mode:"reef"},jungle:{low:2448692,mid:4161608,top:7907442,step:16,amp:295,mode:"karst"},taiga:{low:3562062,mid:5929592,top:14871798,step:16,amp:355,mode:"alpine"},arctic:{low:6064316,mid:9224428,top:16055039,step:16,amp:315,mode:"alpine"},darkforest:{low:2706482,mid:4615498,top:7772790,step:14,amp:205,mode:"hills"},meadow:{low:4750406,mid:7181946,top:15398140,step:16,amp:330,mode:"alpine"},plains:{low:6063698,mid:8365176,top:11717304,step:12,amp:185,mode:"hills"}},c=r[e]||r.plains,l=new Bt(c.low),o=new Bt(c.mid),f=new Bt(c.top),u=[],d=[],m=[],g=[{R:1260,segs:180,hScale:.56,fogMix:.3,seedOff:1.3},{R:1600,segs:210,hScale:.86,fogMix:.5,seedOff:5.7},{R:1950,segs:240,hScale:1.14,fogMix:.72,seedOff:11.4}],_=new Bt;for(let b of g){let{R:w,segs:T,hScale:L,fogMix:O,seedOff:P}=b,C=u.length/3,A=new Float32Array(T);for(let S=0;S<T;S++){let E=S/T*Math.PI*2,D=Math.cos(E)*2.9+P,et=Math.sin(E)*2.9-P,H=.5+.5*this.noise.fbm(D,et,4),pt=this.noise2.ridge(D*2.2,et*2.2,4),it=.5+.5*this.noise3.n2(D*5.2,et*5.2),wt;if(c.mode==="mesa")wt=H>.54?.94:H>.4?.6:H>.27?.36:.14;else if(c.mode==="volcanic"||c.mode==="cavern")wt=.44+.48*Math.pow(pt,1.2)+.22*it;else if(c.mode==="fuji"){let Wt=Math.exp(-Math.pow((E-1.1+Math.PI*3)%(Math.PI*2)-Math.PI,2)*5.2);wt=.2+.36*H+.12*it+.78*Wt}else c.mode==="karst"?wt=.18+.72*Math.pow(pt,1.85)+.14*it:c.mode==="reef"?wt=.18+.4*H+.48*Math.pow(pt,1.45)+.1*it:c.mode==="dune"?wt=.16+.46*H+.14*it+.22*Math.pow(pt,1.8):wt=.18+.4*H+.56*Math.pow(pt,1.65)+.12*it;let St=wt*c.amp*L,nt=Math.max(8,c.step*.65);A[S]=Math.max(26,Math.round(St/nt)*nt)}for(let S=0;S<=T;S++){let E=S%T,D=A[(E-1+T)%T],et=A[(E+1)%T],H=ft(.92+(et-D)*.0038,.76,1.12),pt=S/T*Math.PI*2,it=Math.cos(pt)*w,wt=Math.sin(pt)*w,St=A[E],nt=i-35,Wt=i+St*.36+44,kt=i+St*.76+48,Ht=i+St+52;u.push(it,nt,wt,it,Wt,wt,it,kt,wt,it,Ht,wt);let Dt=.5+.5*Math.cos(pt-p),Ot=(c.mode==="alpine"||c.mode==="fuji")&&St>c.amp*L*.54;_.copy(l).lerp(s,Math.min(.94,O*.82+.28)),d.push(_.r,_.g,_.b),_.copy(l).lerp(o,.35+Dt*.22).multiplyScalar(H).lerp(s,O*.8),d.push(_.r,_.g,_.b),_.copy(c.mode==="mesa"?f:o).multiplyScalar(H).lerp(a,Dt*.14).lerp(s,O*.62),d.push(_.r,_.g,_.b),_.copy(Ot||c.mode==="cavern"||c.mode==="volcanic"||c.mode==="reef"?f:o).multiplyScalar(.94+.08*H).lerp(a,Dt*.18).lerp(h,O*.56),d.push(_.r,_.g,_.b)}for(let S=0;S<T;S++){let E=C+S*4,D=C+(S+1)*4;m.push(E,E+1,D+1,E,D+1,D),m.push(E+1,E+2,D+2,E+1,D+2,D+1),m.push(E+2,E+3,D+3,E+2,D+3,D+2)}}let v=new xe;v.setAttribute("position",new ce(u,3)),v.setAttribute("color",new ce(d,3)),v.setIndex(m),v.computeBoundingSphere();let x=new En({vertexColors:!0,fog:!1,side:Ki,depthWrite:!0}),y=new Ae(v,x);y.position.set(this.start.x,0,this.start.z),y.castShadow=!1,y.receiveShadow=!1,y.frustumCulled=!1,y.matrixAutoUpdate=!1,y.updateMatrix(),this.group.add(y),this.backdropMesh=y,this._roadDisposables.push(v,x)}setBackdropVisible(t){this.backdropMesh&&(this.backdropMesh.visible=!!t)}_coastSetup(t){let e=t.sea,i=8,n=-1700,s=-1900,h=450,a=560,p=(c,l)=>{let o=!1;for(let f=0,u=e.length-1;f<e.length;u=f++){let[d,m]=e[f],[g,_]=e[u];m>l!=_>l&&c<(g-d)*(l-m)/(_-m)+d&&(o=!o)}return o},r=new Float32Array(h*a);for(let c=0;c<a;c++)for(let l=0;l<h;l++){let o=n+l*i,f=s+c*i,u=1e9;for(let d=0,m=e.length-1;d<e.length;m=d++){let[g,_]=e[m],[v,x]=e[d],y=v-g,b=x-_,w=y*y+b*b,T=ft(((o-g)*y+(f-_)*b)/w,0,1);u=Math.min(u,Math.hypot(g+y*T-o,_+b*T-f))}r[c*h+l]=p(o,f)?-u:u}this.coastF={f:r,G:i,x0:n,z0:s,W:h,H:a}}inland(t,e){let i=this.coastF,n=ft((t-i.x0)/i.G,0,i.W-1.001),s=ft((e-i.z0)/i.G,0,i.H-1.001),h=Math.floor(n),a=Math.floor(s),p=n-h,r=s-a,c=i.f,l=i.W;return Q(Q(c[a*l+h],c[a*l+h+1],p),Q(c[(a+1)*l+h],c[(a+1)*l+h+1],p),r)}inTunnel(t){let e=this.B.tunnel;return!!e&&t>=e[0]&&t<=e[1]}_findCrossing(){let t=this.track,e=t.N,i=1e18,n=0,s=0;for(let h=0;h<e;h+=4)for(let a=h+300;a<e;a+=4){if(e-(a-h)<300)continue;let p=(t.X[h]-t.X[a])**2+(t.Z[h]-t.Z[a])**2;p<i&&(i=p,n=h,s=a)}for(let h=-4;h<=4;h++)for(let a=-4;a<=4;a++){let p=(n+h+e)%e,r=(s+a+e)%e,c=(t.X[p]-t.X[r])**2+(t.Z[p]-t.Z[r])**2;c<i&&(i=c,n=p,s=r)}return{ia:n,ib:s,x:(t.X[n]+t.X[s])*.5,z:(t.Z[n]+t.Z[s])*.5}}_bridgeSetup(t){let e=this.track,i=e.N,{ia:n,ib:s}=this._crossHint||this._findCrossing();e.setCrossing(n,s,this.hw+7);let h=e.H[n]+10.5-e.H[s];if(h>0){let a=Math.min(h*.4,Math.max(0,e.H[n]-t-.5)),p=h-a,r=(c,l)=>{let o=Math.max(200,34*l);for(let f=-Math.ceil(o);f<=Math.ceil(o);f++){let u=(c+f+i)%i;e.H[u]+=l*.5*(1+Math.cos(Math.PI*f/o))}};r(s,p),a>0&&r(n,-a)}}buildBridge(t,e,i,n){let s=this.track,h=s.cross,a=this.A;if(!(t>h.x+65||t+i<h.x-65||e>h.z+65||e+i<h.z-65))for(let p=e-1;p<=e+i;p++)for(let r=t-1;r<=t+i;r++){if(Math.abs(r-h.x)>62||Math.abs(p-h.z)>62)continue;let c=s._nearWin(r+.5,p+.5,h.iLow,s.qa),l=c.d;if(l>h.R+4.5)continue;let o=s._nearWin(r+.5,p+.5,h.iUp,s.qb);if(o.d>this.hw+1.8)continue;let f=Math.floor(o.h-1.15),u=j(h.R-6,h.R+4,l),d=I(r,p,74),m=l<this.hw+3.2?Math.ceil(c.h)+7:Math.floor(c.h)-2,g=o.d>this.hw+.5?d<.42?a.moss:d<.8?a.grass:a.cherry_leaves:d<.35?a.mossycobble:a.stone;n(r,f,p,g,g===a.cherry_leaves);let _=2+Math.round(u*6+d);for(let v=1;v<=_&&!(f-v<m);v++){let x=I(r,p+v,75),y=v===1&&o.d>this.hw+.4&&x<.38?a.moss:x<.34?a.mossycobble:x<.68?a.stone:a.cobble;n(r,f-v,p,y)}}}structAt(t,e,i=!0){let n=t+","+e,s=this.structCache.get(n);if(s===void 0&&(s=ar(this,t,e),s&&(s.vox=null,s.ground=null),this.structCache.set(n,s)),s&&i&&!s.vox&&(s.vox=or(this,s),s.ground=new Map,this._structVoxKeys.push(n),this._structVoxKeys.length>96)){let h=this._structVoxKeys.shift();if(h!==n){let a=this.structCache.get(h);a&&(a.vox=null,a.ground=null)}}return s}structsNear(t,e,i,n,s=!0){let h=this.structGrid,a=[];for(let p=Math.floor((t-130)/h);p<=Math.floor((i+130)/h);p++)for(let r=Math.floor((e-130)/h);r<=Math.floor((n+130)/h);r++){let c=this.structAt(p,r,s);c&&a.push(c)}return a}netherZone(t){if(this.st!=="nether")return"crimson";let e=this.track?this.track.N:6826,i=(t%e+e)%e/e;return i>=.9||i<.16?"fortress":i<.38?"crimson":i<.62?"warped":i<.8?"basalt":"soul"}netherRegion(t,e){if(this.st!=="nether"||!this.track){let p=this.noise3.fbm(t/420+9,e/420-4,3);return p>.22?"crimson":p<-.25?"warped":"rack"}let i=this.track.near(t+.5,e+.5,!1),n=this.noise3.fbm(t/220+5,e/220-3,2)*140,s=this.track.N,a=((i.d<1e8?i.s+n:t*2+e*3)%s+s)%s/s;return a>=.9||a<.16?this.noise2.n2(t/70,e/70)>.28?"crimson":"fortress":a<.38?"crimson":a<.62?a<.54&&i.d<1e8&&i.lat<-14+22*this.noise2.n2(t/95,e/95)?"crimson":"warped":a<.8?"basalt":"soul"}oceanZone(t){if(this.st!=="ocean")return"coral_reef";let e=this.track?this.track.N:5933,i=(t%e+e)%e/e;return i>=.88||i<.24?"coral_reef":i<.48?"ruins":i<.72?"kelp_shipwreck":"monument_deep"}caveSubZone(t){if(this.st!=="deepdark")return"ancient_city";let e=this.track?this.track.N:6069,i=(t%e+e)%e/e;return i>=.9||i<.08?"ancient_city":i<.28?"dripstone_cathedral":i<.42?"lush_river":i<.56?"amethyst_geode":i<.72?"lava_dripstone":i<.81?"lush_waterfall":"ancient_viaducts"}caveZone(t){if(this.st!=="deepdark")return"deepdark";let e=this.caveSubZone(t);return e==="dripstone_cathedral"||e==="lava_dripstone"?"dripstone":e==="lush_river"||e==="lush_waterfall"?"lush":e==="amethyst_geode"?"amethyst":"deepdark"}caveProfile(t,e=0){let i=this.track,n=i?i.N:6069,s=(Math.round(t)%n+n)%n,h=this.caveSubZone(s),a=i?i.X[s]:s*.7,p=i?i.Z[s]:s*.5,r=this.noise.fbm(a/165+3.1,p/165-5.4,3),c=this.noise2.fbm(a/72-8.2,p/72+2.9,2),l=j(-.24,.34,r),o=Math.tanh(e/8.5),f=this.noise2.fbm(a/95-11.4,p/95+6.7,2),u=this.noise3.fbm(a/95+14.2,p/95-9.3,2),d=((o*.5+.5)*u+(.5-o*.5)*f)*11,m,g;switch(h){case"dripstone_cathedral":m=Q(19,41,l)+c*6.5,g=Q(29,50,l)+c*4.5;break;case"lava_dripstone":m=Q(17,39,l)+c*6.5,g=Q(27,48,l)+c*4.5;break;case"ancient_city":m=Q(16,42,l)+c*7.5,g=Q(26,50,l)+c*5;break;case"ancient_viaducts":m=Q(17,43,l)+c*7.5,g=Q(27,51,l)+c*5;break;case"lush_river":m=Q(18,38,l)+c*6,g=Q(26,44,l)+c*4;break;case"lush_waterfall":m=Q(16,34,l)+c*5.5,g=Q(28,45,l)+c*4;break;case"amethyst_geode":m=Q(16,35,l)+c*6,g=Q(26,44,l)+c*4.5;break;default:m=Q(18,38,l)+c*6,g=Q(27,46,l)+c*4}let _=ft(m+d,15,49),v=ft(g+d*.25,24,54);return{sub:h,halfW:_,ceilH:v,cathedral:l}}isAncientSector(t){return this.st==="deepdark"&&this.caveZone(t)==="deepdark"}_nearestTrackCoarse(t,e){let i=this.track,n=i.N,s=i.X,h=i.Z,a=1e18,p=0;for(let r=0;r<n;r+=24){let c=t-s[r],l=e-h[r],o=c*c+l*l;o<a&&(a=o,p=r)}return{d:Math.sqrt(a),s:p}}minimapSample(t,e){if(this.st==="nether"){let y=this.track.near(t+.5,e+.5,!1),b=y.d,w=y.s;if(b>1e8){let et=this._nearestTrackCoarse(t,e);b=et.d,w=et.s}let T=this.column(Math.floor(t),Math.floor(e)),L=b<this.hw?1:b<this.hw+3.5?2:0,O=j(140,620,b);if(T.fluid===2){let et=.92+.1*this.noise3.n2(t/36,e/36),H=Q(1,.72,O);return{r:ft(Math.round(244*et*H),10,255),g:ft(Math.round(112*et*H),10,255),b:ft(Math.round(22*et*H),8,255),h:this.lava,fluid:2,kind:L,zone:"lava"}}let P=this.netherRegion(t,e),C=this.noise2.n2(t/55,e/55),A,S,E;P==="crimson"?(A=Q(132,186,.5+.5*C),S=Q(24,38,.5+.5*C),E=Q(32,46,.5+.5*C)):P==="warped"?(A=Q(18,34,.5+.5*C),S=Q(136,186,.5+.5*C),E=Q(132,174,.5+.5*C)):P==="fortress"?(A=Q(48,76,.5+.5*C),S=Q(34,48,.5+.5*C),E=Q(42,58,.5+.5*C),C>.62&&(A=212,S=88,E=34)):P==="soul"?(A=Q(74,102,.5+.5*C),S=Q(58,82,.5+.5*C),E=Q(52,74,.5+.5*C),C>.55&&(A=46,S=196,E=216)):(A=Q(58,86,.5+.5*C),S=Q(54,78,.5+.5*C),E=Q(66,92,.5+.5*C));let D=Q(1.08,.54,O);return{r:ft(Math.round(A*D),8,255),g:ft(Math.round(S*D),8,255),b:ft(Math.round(E*D),8,255),h:T.h,fluid:0,kind:L,zone:P}}if(this.st==="ocean"){let y=this.track.near(t+.5,e+.5,!1),b=y.d,w=y.s;if(b>1e8){let it=this._nearestTrackCoarse(t,e);b=it.d,w=it.s}let T=this.noise.fbm(t/180,e/180,2),L=this.noise2.fbm(t/85+3.7,e/85-2.9,2),O=this.noise3.n2(t/32,e/32),P=w+j(30,180,b)*160*T,C=this.oceanZone(P),A=j(130,560,b),S=b<this.hw?1:b<this.hw+3.5?2:0,E=this.B.base+5*T,D,et,H;if(C==="coral_reef")if(L>.14){let it=Math.floor(I(Math.floor(t/18),Math.floor(e/18),67)*5);[D,et,H]=[[232,92,168],[52,134,244],[242,206,56],[174,82,224],[228,64,72]][it]}else D=Q(32,98,.5+.5*O),et=Q(152,206,.5+.5*O),H=Q(188,214,.5+.5*O);else if(C==="ruins")L>.22?(D=198,et=182,H=136):L<-.18?(D=216,et=96,H=166):(D=38,et=148,H=184);else if(C==="kelp_shipwreck"){let it=j(-.1,.35,L);D=Q(24,38,it),et=Q(124,168,it),H=Q(168,112,it)}else L>.26?(D=74,et=212,H=204):(D=Q(14,26,.5+.5*O),et=Q(66,108,.5+.5*O),H=Q(126,168,.5+.5*O));let pt=Q(1.06,.58,A);return{r:ft(Math.round(D*pt),8,255),g:ft(Math.round(et*pt),8,255),b:ft(Math.round(H*pt),8,255),h:E,fluid:0,kind:S,zone:C}}if(!this.isCave)return null;let i=this.track.near(t+.5,e+.5,!1),n=i.d,s=i.s;if(n>1e8){let y=this._nearestTrackCoarse(t,e);n=y.d,s=y.s}let h=this.noise.fbm(t/220,e/220,2),a=this.noise2.fbm(t/125+7.3,e/125-4.1,2),p=this.noise3.n2(t/52,e/52),r=s+j(28,190,n)*185*h,c=this.caveSubZone(r),l=1-j(20,130,n),o=j(85,520,n),f=j(22,110,n)*(24+12*h),u=this.B.base+4*h+Math.floor(f/6)*6,d,m,g,_=0,v=n<this.hw?1:n<this.hw+3.5?2:0;if(c==="ancient_city"||c==="ancient_viaducts"){let y=j(.06,.38,a+l*.16);d=Q(26,12,y),m=Q(35,118,y),g=Q(48,136,y),p>.54&&y>.48&&(d=34,m=186,g=198)}else if(c==="dripstone_cathedral")if(n>this.hw+8&&n<96&&a<-.24)d=26,m=144,g=166,_=1;else{let y=j(-.26,.24,a+.12*p);d=Q(74,158,y),m=Q(72,116,y),g=Q(68,82,y)}else if(c==="lava_dripstone")if(n>this.hw+9&&n<115&&a<-.16)d=236,m=104,g=22,_=2;else{let y=j(-.22,.28,a+.12*p);d=Q(52,138,y),m=Q(44,86,y),g=Q(46,62,y)}else if(c==="lush_river"||c==="lush_waterfall")if(n>this.hw+7&&n<105&&a<-.14)d=22,m=172,g=182,_=1;else{let y=j(-.32,.2,a+l*.18);d=Q(58,72,y),m=Q(66,146,y),g=Q(60,48,y),p>.56&&y>.45&&(d=166,m=172,g=64)}else n>this.hw+9&&n<90&&a<-.32?(d=30,m=136,g=160,_=1):a>.24?(d=152,m=74,g=218):a>.12?(d=178,m=182,g=192):(d=44,m=44,g=62);let x=Q(1.1,.48,o)*(.94+.08*h);return _===0?(d*=x,m*=x,g*=x):(d*=Q(1,.65,o),m*=Q(1,.65,o),g*=Q(1,.65,o)),{r:ft(Math.round(d),8,255),g:ft(Math.round(m),8,255),b:ft(Math.round(g),8,255),h:u,fluid:_,kind:v,zone:c}}trackElevationWave(t,e,i,n=-1){let s=this.st;if(s==="shore"||s==="jungle"||!this.track||i>175)return 0;let h={plains:{amp:13.5,bias:6.5,fadeR:155,w:[[2,.35,.52],[3,-.8,.34],[5,1.1,.14]],flats:[[0,.055],[.46,.055],[.8,.045]]},darkforest:{amp:15.5,bias:7,fadeR:150,w:[[2,-.45,.5],[3,1.05,.36],[4,2.2,.14]],flats:[[0,.07],[.36,.055],[.72,.055]]},peaks:{amp:19.5,bias:9.5,fadeR:165,w:[[2,.2,.48],[3,-1.15,.34],[4,.7,.18]],flats:[[0,.065],[.54,.055],[.84,.045]]},arctic:{amp:14,bias:6.5,fadeR:92,w:[[2,.85,.52],[3,-.6,.32],[5,1.85,.16]],flats:[[0,.06],[.48,.055],[.82,.045]]},ocean:{amp:13.5,bias:3.5,fadeR:145,w:[[2,-.3,.5],[3,.9,.34],[5,-1.4,.16]],flats:[[0,.055],[.44,.05],[.78,.045]]},deepdark:{amp:14.5,bias:6.5,fadeR:130,w:[[2,.55,.48],[3,-.95,.34],[5,.4,.18]],flats:[[0,.06],[.42,.05],[.76,.05]]},nether:{amp:15.5,bias:6,fadeR:155,w:[[2,-.65,.5],[3,.75,.34],[4,-1.8,.16]],flats:[[0,.06],[.52,.065],[.85,.045]]},desert:{amp:16.5,bias:6.5,fadeR:155,w:[[2,1.1,.48],[3,-.45,.36],[5,2.05,.16]],flats:[[0,.06],[.46,.055],[.78,.045]]},badlands:{amp:19,bias:9,fadeR:165,w:[[2,.1,.44],[3,-.7,.38],[5,1.35,.18]],flats:[[0,.055],[.56,.055],[.86,.04]]},cherry:{amp:14.5,bias:5.5,fadeR:145,w:[[2,-.85,.5],[3,.65,.34],[5,-.4,.16]],flats:[[0,.055],[.5,.05]]},taiga:{amp:13,bias:3,fadeR:160,w:[[2,.45,.5],[3,-1.1,.34],[4,1.6,.16]],flats:[[0,.05],[.34,.055],[.74,.045]]},meadow:{amp:15,bias:4.5,fadeR:160,w:[[2,-.25,.52],[3,1.15,.32],[4,-.9,.16]],flats:[[0,.055],[.42,.05],[.76,.045]]}}[s];if(!h)return 0;let a=1-j(26,h.fadeR,i);if(a<=1e-4)return 0;let p=n;if(p<0){let m=this.track.near(t+.5,e+.5,!1);if(m.d>1e8)return 0;p=m.s}let r=this.track.N,c=(p%r+r)%r/r,l=Math.PI*2,o=0;for(let m=0;m<h.w.length;m++){let[g,_,v]=h.w[m];o+=Math.sin(l*g*c+_)*v}let f=1;for(let m=0;m<h.flats.length;m++){let[g,_]=h.flats[m],v=Math.min(Math.abs(c-g),1-Math.abs(c-g));f*=j(_,_+.055,v)}let u=1,d=this._crossHint||this.track.cross;return d&&(u=j(55,130,Math.hypot(t-d.x,e-d.z))),(h.bias+h.amp*o)*f*u*a}terrainRaw(t,e,i,n=-1){let s=this.noise,h=this.noise2,a=this.noise3,p=this.B,r=p.base,c=j(28,210,i),l=j(this.hw+11,this.hw+26,i),o=t+55*a.n2(t/340+7.1,e/340-3.3),f=e+55*a.n2(t/340-11.7,e/340+5.9),u=this.st==="shore"||this.st==="jungle"?0:this.trackElevationWave(t,e,i,n),d;switch(this.st){case"taiga":{let m=42*s.fbm(o/520,f/520,4)+16*s.fbm(o/170,f/170,3)+4*s.fbm(o/40,f/40,2),g=j(-.55,.15,h.fbm(t/1500+3,e/1500,3)),_=190*Math.pow(s.ridge(o/600,f/600,5),2.1)*g*(.15+.85*c);d=r+m+_+u;let v=Math.abs(h.n2(o/720,f/720)),x=(1-j(.025,.08,v))*l,y=j(.28,.44,h.fbm(o/240,f/240,2))*l*(1-j(130,260,i)),b=Math.max(x,y);d=Q(d,this.water-5,b*j(this.water-6,this.water+34,d));break}case"jungle":{let m=30*s.fbm(o/380,f/380,4)+12*s.fbm(o/120,f/120,3)+4*s.fbm(o/40,f/40,2),g=j(0,.45,h.fbm(t/800,e/800,2)),_=85*Math.pow(s.ridge(o/170,f/170,3),4)*g*(.2+.8*c);d=r+m+_;let v=Math.abs(h.n2(o/620,f/620)),x=(1-j(.025,.085,v))*l,y=j(.2,.36,h.fbm(o/220,f/220,2))*l,b=Math.max(x,y);d=Q(d,this.water-5.5,b*.96);break}case"desert":{let m=18*Math.pow(s.ridge(o/80,f/200,3),1.5)+22*s.fbm(o/600,f/600,3)+6*s.fbm(o/160,f/160,2),g=h.fbm(t/650,e/650,4),_=j(.12,.2,g)*(34+22*s.fbm(t/170,e/170,2));_=Math.floor(_/6)*6+j(0,1,_%6/6)*0,d=r+m+_*(.1+.9*c)+u;let v=j(.28,.44,h.fbm(o/200+3.1,f/200-2.4,2))*l*(1-j(.06,.15,g));d=Q(d,this.water-4.2,v);break}case"arctic":{let m=r+4+14*s.fbm(o/300,f/300,4)+4*s.fbm(o/60,f/60,2)+u,g=r-9+3*s.fbm(o/90,f/90,3),_=1-j(42,130,i+48*h.n2(t/260,e/260)),v=j(-.1,.4,h.fbm(t/1300,e/1300,3)),x=170*Math.pow(s.ridge(o/520,f/520,5),2.5)*v*j(260,620,i);d=Q(g,m,_)+x;break}case"shore":{let m=this.inland(t,e)+14*a.n2(t/90,e/90);if(m<0){d=this.water-3-Math.min(9,-m*.06)-2.5*s.fbm(t/30,e/30,2);break}let g=2.5+64*j(0,360,m)+10*s.fbm(o/160,f/160,3),_=120*Math.pow(j(500,1900,m),1.3)*(.4+.6*s.ridge(o/380,f/380,4));d=this.water+g+_;let v=p.rock,x=Math.min(t-v[0],v[2]-t,e-v[1],v[3]-e)+18*h.n2(t/60,e/60);x>0&&(d=Math.max(d,this.water+4+52*j(0,22,x)+3*s.fbm(t/40,e/40,2)));break}case"darkforest":{d=r+7*s.fbm(o/460,f/460,3)+3*s.fbm(o/120,f/120,2)+34*Math.pow(s.ridge(o/900,f/900,3),2.5)*j(260,760,i)+u;let m=j(.28,.44,h.fbm(o/185,f/185,2))*l,g=(1-j(.02,.065,Math.abs(a.n2(o/680,f/680))))*l;d=Q(d,this.water-4.2,Math.max(m,g));break}case"cherry":{let m=24*s.fbm(o/420,f/420,4)+9*s.fbm(o/130,f/130,3),g=j(-.4,.2,h.fbm(t/1300,e/1300,3)),_=150*Math.pow(s.ridge(o/560,f/560,5),2.2)*g*(.1+.9*c);d=r+m+_+u;let v=this.track&&this.track.cross,x=v?j(65,110,Math.hypot(t-v.x,e-v.z)):1,y=Math.abs(h.n2(o/720,f/720)),b=(1-j(.025,.075,y))*l*x,w=j(.28,.44,h.fbm(o/210,f/210,2))*l*x*(1-j(120,240,i));d=Q(d,this.water-4.5,Math.max(b,w));break}case"peaks":{let m=r+9*s.fbm(o/360,f/360,3)+4*s.fbm(o/110,f/110,2)+u,g=300*Math.pow(s.ridge(o/420,f/420,5),1.9)*j(70,420,i),_=90*Math.pow(s.ridge(o/150,f/150,3),3)*j(60,240,i);d=m+g+_;let v=j(.26,.42,h.fbm(o/210+4.2,f/210-1.7,2))*l*(1-j(115,220,i));d=Q(d,this.water-5.5,v);break}case"ocean":{let m=1.1*Math.pow(s.ridge(t/14,e/34,2),2),g=11*Math.pow(Math.max(0,h.fbm(o/95,f/95,3)),1.4)*(.25+.75*l),_=Math.abs(a.n2(o/460,f/460)),v=(1-j(.02,.08,_))*18*l,x=34*Math.pow(s.ridge(o/340,f/340,4),2.6)*j(90,320,i);d=r+5.5*s.fbm(o/280,f/280,3)+2.6*s.fbm(o/72,f/72,2)+m+g-v+x+u;let y=i<32?this.water-10:this.water-5;d=Math.min(d,y);break}case"badlands":{let m=r+6*s.fbm(o/280,f/280,3)+u,g=h.fbm(t/520,e/520,4),_=j(.05,.13,g)*(34+26*s.fbm(t/190,e/190,2));_=Math.floor(_/5)*5;let v=j(-.05,-.25,g)*j(30,90,i),x=Math.max(0,a.n2(t/11,e/11)-.5)/.5,y=v*Math.floor(Math.pow(x,.55)*42/3)*3;d=m+_*(.15+.85*c)+y;break}case"meadow":{let m=30*s.fbm(o/460,f/460,4)+12*s.fbm(o/150,f/150,3),g=j(-.55,.15,h.fbm(t/1500+3,e/1500,3)),_=200*Math.pow(s.ridge(o/600,f/600,5),2.1)*g*(.12+.88*c);d=r+m+_+u;let v=Math.abs(h.n2(o/700,f/700)),x=(1-j(.025,.085,v))*l,y=j(.22,.38,h.fbm(o/220-2.3,f/220+5.1,2))*l*(1-j(130,260,i));d=Q(d,this.water-5,Math.max(x,y)*j(this.water-6,this.water+34,d));break}case"plains":{let m=10*s.fbm(o/560,f/560,3)+4*s.fbm(o/170,f/170,2),g=68*Math.pow(s.ridge(o/860,f/860,4),2.3)*j(320,860,i);d=r+m+g+u;let _=Math.abs(h.n2(o/760,f/760)),v=(1-j(.02,.07,_))*l,x=j(.28,.44,h.fbm(o/215+1.9,f/215-3.7,2))*l;d=Q(d,this.water-4.2,Math.max(v,x));break}case"nether":{let m=24*s.fbm(o/360,f/360,4)+12*s.fbm(o/120,f/120,3)+4*s.fbm(o/42,f/42,2),g=62*Math.pow(s.ridge(o/220,f/220,4),2.5)*j(55,220,i),_=this.netherRegion(t,e),v=h.fbm(o/240,f/240,3),x=_==="fortress"?.14:_==="warped"?.1:_==="basalt"?.08:-.04,y=j(.08-x,.34-x,v)*l,b=Math.abs(a.n2(o/460,f/460)),w=(1-j(.025,.1,b))*l,T=Math.max(y,w),L=j(78,165,i)*(36+22*s.ridge(o/140,f/140,3));d=r+m+g+L+u,d=Q(d,this.lava-5.5,T*.96);break}case"deepdark":{let m=6.5*s.fbm(o/360,f/360,3)+2.6*s.fbm(o/110,f/110,2),g=0,_=0;if(i>this.hw+4){let v=this.track.near(t+.5,e+.5,!1),x=n>=0?n:v.s,y=this.caveProfile(x,v.lat),b=y.sub,w=Math.max(this.hw+6.5,y.halfW-11),T=j(w,y.halfW+14,i),L=10*a.fbm(t/26,e/26,2);g=Math.max(0,(30+28*s.ridge(o/115,f/115,4)+L)*T)+2.2*h.n2(t/14,e/14)*T;let P=h.fbm(t/95,e/95,3)+.25*a.n2(t/32,e/32),C=j(this.hw+7,this.hw+15,i)*(1-j(Math.max(this.hw+16,y.halfW-4),y.halfW+9,i));b==="lush_river"||b==="lush_waterfall"?_=j(-.1,.24,P)*C*14:b==="lava_dripstone"?_=j(-.08,.26,P)*C*25:b==="dripstone_cathedral"?_=j(.05,.34,P)*C*13:b==="ancient_viaducts"||b==="ancient_city"?_=j(.02,.34,P)*C*22:_=j(.12,.4,P)*C*12}d=r+m+u+g-_;break}}return d+this.detail(t,e,i)}detail(t,e,i){if(i<12)return 0;let n=this.noise,s=this.noise3,h=j(12,24,i),a=Math.max(0,this.noise2.fbm(t/47+5,e/47-2,2)-.18);switch(this.st){case"taiga":return h*(3.2*s.fbm(t/24,e/24,3)+1.2*n.n2(t/7.5,e/7.5)+16*a);case"jungle":return h*(3.8*s.fbm(t/20,e/20,3)+1.4*n.n2(t/6.5,e/6.5)+20*a);case"desert":return h*(3.5*Math.pow(n.ridge(t/16,e/34,2),2)+1.2*s.fbm(t/22,e/22,2)+9*a);case"arctic":return h*(2.6*s.fbm(t/18,e/30,3)+.8*n.n2(t/6,e/6)+12*a);case"nether":return h*(4.2*s.fbm(t/16,e/16,3)+1.8*n.n2(t/5.5,e/5.5)+18*a);case"shore":return this.inland(t,e)<6?0:h*(1.6*s.fbm(t/20,e/20,2)+9*a);case"darkforest":return h*(1.4*s.fbm(t/22,e/22,2)+.6*n.n2(t/7,e/7)+6*a);case"cherry":return h*(2.2*s.fbm(t/22,e/22,3)+.8*n.n2(t/7,e/7)+11*a);case"peaks":return h*(3*s.fbm(t/18,e/18,3)+1.2*n.n2(t/6,e/6)+14*a);case"ocean":return h*(1*s.fbm(t/16,e/16,2)+5*a);case"badlands":return h*(.8*s.fbm(t/24,e/24,2)+3*a);case"meadow":return h*(2.6*s.fbm(t/24,e/24,3)+.9*n.n2(t/7.5,e/7.5)+13*a);case"plains":return h*(1*s.fbm(t/26,e/26,2)+.4*n.n2(t/8,e/8)+3*a);case"deepdark":return h*(3.4*s.fbm(t/16,e/16,3)+1.6*n.n2(t/5.5,e/5.5)+14*a)}return 0}runoff(t,e){return this.st==="shore"?this.hw+1.85:this.st==="deepdark"?this.hw+2.4:this.hw+2+3*(.5+.5*this.noise3.n2(t/41+3.7,e/41-8.1))}column(t,e){let i=this.col,n=this.A,s=this.B,h=this.track.near(t+.5,e+.5,!1);i.d=h.d,i.s=h.s,i.fluid=0,i.band=0;let a=h.d<60?this.runoff(t+.5,e+.5):this.hw+4;if(h.d<a){if(i.smooth=1,i.h=h.h,i.raw=h.h,h.d<this.hw)i.kind=1,i.top=this.pathTile(t,e,h),i.sideTop=i.top,i.sub=this.st==="nether"?n.basalt:n.stone,i.deep=i.sub;else{i.kind=2;let o=this.track.K[h.i];(o>.0048&&h.lat<0||o<-.0048&&h.lat>0)&&h.d<this.hw+3.6?(i.top=this.st==="desert"?n.sand:this.st==="badlands"?n.red_sand:this.st==="nether"?n.nether_sand:n.gravel,i.sideTop=i.top,i.sub=i.top,i.deep=n.stone):this.surfaceTiles(i,Math.floor(i.h),t,e,!1)}return i}i.smooth=0,i.kind=0;let p=h.h,r=h.d,c=this.terrainRaw(t,e,r,h.s),l;if(r>1e8)l=Math.round(c);else{let o=c-p,f=j(a-.25,a+3.8+.55*Math.abs(o),r),u=Q(p,c,f);l=r<a+1.5&&o<.8?Math.floor(u+.05):Math.round(u)}return i.raw=l,s.ice&&l<this.water?(i.h=this.water,i.top=n.ice,i.sideTop=n.packed_ice,i.sub=n.packed_ice,i.deep=n.stone,i):(i.h=l,this.surfaceTiles(i,l,t,e,!1),l<this.water&&!this.under?i.fluid=1:l<this.lava&&(i.fluid=2),i)}pathTile(t,e,i){let n=this.A,s=this.track,h=t+.5-this.start.x,a=e+.5-this.start.z,p=h*this.start.tx+a*this.start.tz,r=this.pathTiles,c=I(t,e,5),l=this.noise2.n2(t/9,e/9);return l>.4?r[1%r.length]:l<-.5?r[2%r.length]:r[Math.floor(c*c*r.length)]}surfaceTiles(t,e,i,n){let s=this.A,h=this.B,a=h.base;if(t.kind===0&&e>=this.water+1){let p=this.noise2.fbm(i/47+5,n/47-2,2),r=this.noise3.n2(i/13+40,n/13-7),c=I(i,n,61);if(p>.36+.05*r){let l=this.st;if(l==="taiga"||l==="jungle"){t.top=c<.45?s.mossycobble:c<.8?s.stone:s.cobble,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;return}if(l==="desert"&&e<=a+20){t.top=c<.7?s.desert_stone:s.desert_sandstone,t.sideTop=s.desert_stone,t.sub=s.desert_stone,t.deep=s.desert_stone;return}if(l==="arctic"&&c<.55){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;return}}if(this.st==="taiga"&&e<a+48){if(r>.42){t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side,t.sub=s.dirt,t.deep=s.stone;return}if(r<-.62){t.top=c<.6?s.gravel:s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}if(Math.abs(r)<.025){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}}if(this.st==="jungle"&&e<a+48){if(r<-.6){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}if(r>.6){t.top=s.mossycobble,t.sideTop=s.mossycobble,t.sub=s.dirt,t.deep=s.stone;return}}if(this.st==="desert"&&e<=a+20){if(r>.55){t.top=s.desert_sandstone,t.sideTop=s.desert_sandstone,t.sub=s.desert_sandstone,t.deep=s.desert_stone;return}if(r<-.6){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.sandstone;return}}if(this.st==="arctic"&&r<-.62&&c<.6){t.top=s.gravel,t.sideTop=s.gravel,t.sub=s.permafrost,t.deep=s.stone;return}}switch(this.st){case"desert":e>a+20?(t.top=s.red_sand,t.sideTop=s.tc_orange,t.sub=s.tc_orange,t.deep=s.tc_red,t.band=1):e<this.water+2&&t.kind!==2?(t.top=e<this.water+1?s.sand:s.grass,t.sideTop=e<this.water+1?s.sand:s.grass_side,t.sub=s.sand,t.deep=s.sandstone):(t.top=t.kind===2?s.sand:s.desert_sand,t.sideTop=t.top,t.sub=t.top,t.deep=s.desert_sandstone);break;case"jungle":if(e<this.water+1){t.top=s.clay,t.sideTop=s.clay,t.sub=s.dirt,t.deep=s.stone;break}if(e>a+48){t.top=s.stone,t.sideTop=s.mossycobble,t.sub=s.stone,t.deep=s.stone;break}t.kind===2||this.noise2.n2(i/14,n/14)>.2?(t.top=s.grass,t.sideTop=s.grass_side):(t.top=s.litter,t.sideTop=s.litter_side),t.sub=s.dirt,t.deep=s.stone;break;case"taiga":{let p=5*this.noise2.n2(i/22,n/22);if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.stone;break}if(e>a+95+p){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>a+70+p){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}if(e>a+48+p){t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side,t.sub=s.dirt,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"nether":{let p=this.netherRegion(i,n),r=I(i,n,68),c=s.blackstone??s.basalt,l=s.magma??s.netherrack;if(t.sub=s.netherrack,t.deep=s.netherrack,t.sideTop=s.netherrack,e<=this.lava+2&&t.kind===0){t.top=r<.42?l:r<.78?c:s.basalt_top,t.sideTop=c,t.sub=s.basalt,t.deep=s.obsidian;break}p==="crimson"?(t.top=r<.82?s.crimson_nylium:s.netherrack,t.sideTop=s.netherrack):p==="warped"?(t.top=r<.84?s.warped_nylium:s.netherrack,t.sideTop=s.netherrack,t.sub=s.netherrack):p==="fortress"?(t.top=r<.36?c:r<.64?s.basalt_top:r<.8?s.netherrack:r<.9?l:s.crimson_nylium,t.sideTop=c,t.sub=s.basalt,t.deep=s.obsidian):p==="soul"?(t.top=r<.62?s.nether_sand:s.soul_soil,t.sideTop=s.soul_soil,t.sub=s.soul_soil,t.deep=s.basalt):p==="basalt"?(t.top=r<.48?s.basalt_top:r<.82?c:l,t.sideTop=s.basalt,t.sub=c,t.deep=s.obsidian):t.top=s.netherrack;break}case"shore":{let p=this.inland(i,n),r=I(i,n,63);if(e<this.water){if(this.noise2.n2(i/34,n/34)+.3*this.noise3.n2(i/9,n/9)>.25&&e>this.water-9){let l=[s.coral_pink,s.coral_yellow,s.coral_blue,s.coral_purple];t.top=l[Math.floor(I(Math.floor(i/3),Math.floor(n/3),64)*4)],t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}t.top=e<this.water-8?s.gravel:s.sand,t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}if(p<22&&e<this.water+5){t.top=r<.45?s.stone:r<.7?s.gravel:s.sand,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}if(e>this.water+150){t.top=e>this.water+260?s.snow:s.stone,t.sideTop=t.top===s.snow?s.snow_side:s.stone,t.sub=s.stone,t.deep=s.stone;break}if(this.noise2.n2(i/21,n/21)>.42){t.top=r<.7?s.stone:s.gravel,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"darkforest":{if(e<this.water+1){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;break}let p=this.noise3.n2(i/17+3,n/17-9);p>.35?(t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side):p<-.55?(t.top=s.moss,t.sideTop=s.moss):(t.top=s.grass,t.sideTop=s.grass_side),t.sub=s.dirt,t.deep=s.stone;break}case"cherry":case"meadow":{let p=5*this.noise2.n2(i/22,n/22);if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.stone;break}if(e>a+110+p){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>a+80+p){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"peaks":{let p=6*this.noise2.n2(i/18,n/18),r=I(i,n,65);if(e<this.water+1){t.top=s.gravel,t.sideTop=s.gravel,t.sub=s.stone,t.deep=s.stone;break}if(e>a+170+p){t.top=r<.6?s.packed_ice:s.snow,t.sideTop=s.packed_ice,t.sub=s.packed_ice,t.deep=s.stone;break}if(e>a+55+p){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>a+22+p){t.top=r<.2?s.gravel:s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"ocean":{let p=this.oceanZone(t.s),r=this.noise2.fbm(i/85,n/85,3),c=I(i,n,66),l=[s.coral_blue,s.coral_pink,s.coral_purple,s.coral_yellow,s.coral_red??s.coral_pink],o=s.magma??s.obsidian;if(p==="coral_reef"){if(r>.04&&this.noise3.n2(i/7,n/7)>-.25){t.top=l[Math.floor(I(Math.floor(i/3),Math.floor(n/3),67)*5)],t.sideTop=t.top,t.sub=s.sand,t.deep=s.sandstone;break}t.top=c<.14?s.silver_sand:s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.sandstone;break}if(p==="ruins"){if(r>.18){t.top=c<.58?s.sandstone:c<.84?s.desert_sandstone:s.stone,t.sideTop=s.sandstone,t.sub=s.sandstone,t.deep=s.stone;break}if(r<-.14&&this.noise3.n2(i/7,n/7)>-.2){t.top=l[Math.floor(I(Math.floor(i/3),Math.floor(n/3),67)*5)],t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}t.top=c<.16?s.silver_sand:s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.sandstone;break}if(p==="kelp_shipwreck"){let f=this.noise3.n2(i/20+5,n/20);t.top=f>.36?s.gravel:f<-.45?s.clay:s.sand,t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}if(e<a-4&&this.noise3.n2(i/8,n/8)>.48){t.top=c<.65?o:s.obsidian,t.sideTop=s.obsidian,t.sub=s.basalt,t.deep=s.obsidian;break}if(r>.18){t.top=c<.52?s.prismarine:c<.82?s.dark_prismarine:s.stone,t.sideTop=s.prismarine,t.sub=s.stone,t.deep=s.deepslate??s.stone;break}t.top=c<.52?s.gravel:c<.8?s.stone:s.sand,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.deepslate??s.stone;break}case"badlands":{if(e<this.water+1){t.top=s.red_sand,t.sideTop=s.red_sand,t.sub=s.red_sand,t.deep=s.tc_orange;break}if(e>a+6){let p=e>a+26&&this.noise3.n2(i/60,n/60)>.1;t.top=p?I(i,n,68)<.6?s.dry_dirt:s.grass:s.red_sand,t.sideTop=s.tc_orange,t.sub=s.tc_orange,t.deep=s.tc_red,t.band=1;break}t.top=s.red_sand,t.sideTop=s.red_sand,t.sub=s.red_sand,t.deep=s.tc_orange;break}case"plains":{if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.dirt,t.deep=s.stone;break}let p=this.noise3.n2(i/30+11,n/30-4);if(t.kind===0&&p>.62){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"arctic":if(e>a+45+4*this.noise2.n2(i/14,n/14)&&this.noise2.n2(i/7,n/7)>.1){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.permafrost,t.deep=s.stone;break;case"deepdark":{let p=this.caveSubZone(t.s),r=this.noise2.fbm(i/22,n/22,2),c=this.noise3.n2(i/10+7,n/10-5),l=I(i,n,69),o=s.sculk??s.dark_prismarine,f=s.sculk_catalyst??s.prismarine,u=s.deepslate??s.basalt,d=s.tuff??s.stone,m=s.dripstone??s.tc_brown,g=s.amethyst??s.coral_purple,_=s.calcite??s.tc_white;if(p==="ancient_city"||p==="ancient_viaducts"){let v=Math.abs(this.noise3.fbm(i/16-3.1,n/16+5.7,2));r>.08||v<.14?(t.top=c>.48||l<.14&&r>.22?f:o,t.sideTop=o,t.sub=u,t.deep=s.obsidian):r<-.34&&c>.35?(t.top=l<.55?s.basalt_top:s.obsidian,t.sideTop=s.basalt,t.sub=u,t.deep=s.obsidian):(t.top=l<.46?u:l<.78?d:s.stone,t.sideTop=u,t.sub=u,t.deep=s.obsidian)}else p==="dripstone_cathedral"?e<=this.water+1?(t.top=l<.55?m:d,t.sideTop=u,t.sub=u,t.deep=u):r>-.14?(t.top=l<.78?m:l<.92?s.tc_brown:d,t.sideTop=m,t.sub=d,t.deep=u):(t.top=l<.52?d:l<.84?u:s.stone,t.sideTop=d,t.sub=u,t.deep=s.obsidian):p==="lava_dripstone"?e<=this.lava+2?(t.top=l<.55?s.basalt_top:s.obsidian,t.sideTop=s.basalt,t.sub=s.obsidian,t.deep=s.obsidian):r>-.08?(t.top=l<.74?m:l<.9?s.tc_brown:s.basalt_top,t.sideTop=m,t.sub=u,t.deep=s.basalt):(t.top=l<.45?s.basalt_top:l<.8?u:d,t.sideTop=s.basalt,t.sub=u,t.deep=s.obsidian):p==="amethyst_geode"?e<=this.water+1?(t.top=l<.55?d:u,t.sideTop=u,t.sub=u,t.deep=s.obsidian):r>.34&&c>.18?(t.top=c>.44?g:_,t.sideTop=_,t.sub=u,t.deep=s.obsidian):r>.2?(t.top=_,t.sideTop=d,t.sub=u,t.deep=s.obsidian):(t.top=l<.48?u:l<.82?d:s.basalt_top,t.sideTop=u,t.sub=u,t.deep=s.obsidian):e<=this.water+1?(t.top=l<.62?s.clay:s.moss,t.sideTop=s.clay,t.sub=s.clay,t.deep=d):r>-.18?(t.top=l<.78?s.moss:l<.92?s.mossycobble:s.clay,t.sideTop=s.moss,t.sub=s.dirt,t.deep=d):(t.top=l<.45?d:l<.78?s.stone:s.mossycobble,t.sideTop=d,t.sub=u,t.deep=u);break}}}treeAtCell(t,e){let i=t*100003+e,n=this.treeCache.get(i);if(n!==void 0)return n;let s=this._treeAtCell(t,e);return this.treeCache.size>32e3&&this.treeCache.clear(),this.treeCache.set(i,s),s}_treeAtCell(t,e){let i=this.treeGrid,n=this.B.seed,s=this.st,h=this.A,a=t*i+Math.floor(I(t,e,n+1)*i),p=e*i+Math.floor(I(t,e,n+2)*i),r=this.noise3.fbm(a/260,p/260,2),c;switch(s){case"taiga":c=.52+.44*j(-.35,.2,r);break;case"jungle":c=.74+.24*j(-.35,.25,r);break;case"desert":c=.28;break;case"arctic":c=.3+.5*j(-.25,.3,r);break;case"nether":{let _=this.netherRegion(a,p);c=_==="crimson"||_==="warped"?.9:_==="fortress"?.34:.62;break}case"shore":c=this.inland(a,p)<10?0:.28+.38*j(-.25,.3,r);break;case"plains":c=.16+.48*j(.05,.45,r);break;case"darkforest":c=.8+.18*j(-.45,.15,r);break;case"cherry":c=.58+.38*j(-.35,.25,r);break;case"peaks":c=.3+.46*j(-.25,.25,r);break;case"ocean":c=.62+.34*j(-.2,.3,this.noise2.fbm(a/95,p/95,3));break;case"badlands":c=.3;break;case"meadow":c=.16+.36*j(.1,.48,r);break;case"deepdark":c=.62;break}if(I(t,e,n)>c)return null;let l=this.column(a,p),o=s==="darkforest"||s==="cherry"||s==="jungle"?4.2:s==="deepdark"||s==="ocean"||s==="arctic"||s==="nether"?4.6:s==="plains"?7:5.5;if(l.d<this.hw+o+3.2*I(t,e,n+6)||l.fluid||l.smooth)return null;let f=!this.under&&this.water>-100&&l.d<62&&l.h<=this.water+5.5&&(s==="jungle"||s==="darkforest"||s==="taiga"||s==="cherry"||s==="meadow"||s==="plains"||s==="peaks"||s==="arctic");if(f&&I(t,e,n+19)>(s==="jungle"||s==="darkforest"?.16:.28)||this._arches&&this._arches.length&&l.d<this.hw+16&&this.archAt(a,p,{s:l.s}))return null;let u=this.track.cross;if(u&&Math.abs(a-u.x)<60&&Math.abs(p-u.z)<60&&this.track._nearWin(a+.5,p+.5,u.iUp,this.track.qb).d<this.hw+o+2.5)return null;let d=I(t,e,n+3),m=this.B.base,g=null;if(s==="taiga")l.top===h.snow||l.top===h.stone||l.top===h.sand?g=null:l.h>m+36||l.top===h.coniferous_litter?g=d<.48?"tallspruce":d<.88?"spruce":"bush":g=d<.18?"oak":d<.32?"birch":d<.66?"tallspruce":d<.88?"spruce":d<.94?"bigoak":"bush";else if(s==="jungle")l.top===h.stone||l.top===h.clay?g=null:f?g=d<.55?"palm":"bush":g=d<.34?"giant":d<.72?"jungle":d<.92?"bush":"oak";else if(s==="desert")g=l.band?null:l.h<this.water+5?d<.85?"palm":null:d<.8?"cactus":d<.92?"acacia":"deadbush";else if(s==="arctic")g=l.top===h.ice?d<.16?"spike":null:l.top===h.stone?null:d<.38?"tallspruce":d<.72?"spruce":"spike";else if(s==="nether"){let _=this.netherRegion(a,p);_==="crimson"?g=d<.94?"crimson":"glow":_==="warped"?g=d<.94?"warped":"glow":_==="fortress"?g=d<.44?"crimson":d<.76?"obsidian_spire":"pillar":_==="basalt"?g=d<.62?"pillar":d<.88?"obsidian_spire":"glow":_==="soul"?g=d<.44?"soul_vent":d<.78?"pillar":"spire":g=d<.46?"pillar":d<.86?"spire":"glow"}else if(s==="shore")g=l.top!==h.grass?null:d<.48?"palm":d<.76?"oak":d<.9?"birch":"bush";else if(s==="plains")g=l.top!==h.grass?null:d<.34?"oak":d<.64?"bigoak":d<.82?"birch":"bush";else if(s==="darkforest")g=l.top===h.dirt?null:d<.74?"darkoak":d<.83?"redmush":d<.9?"brownmush":d<.96?"oak":"bush";else if(s==="cherry")g=l.top!==h.grass?null:d<.5?"bigcherry":d<.88?"cherry":d<.96?"cbush":"oak";else if(s==="peaks")g=l.top===h.snow||l.top===h.packed_ice?d<.24?"spike":null:l.top===h.grass?d<.48?"tallspruce":d<.92?"spruce":"bush":d<.35?"spruce":null;else if(s==="ocean"){let _=this.oceanZone(l.s);_==="coral_reef"?g=d<.72?"coral":d<.83?"wildlife_fish":d<.91?"wildlife_turtle":d<.96?"wildlife_dolphin":"magma_vent":_==="ruins"?g=d<.56?"coral":d<.74?"rock_stack_ocean":d<.85?"wildlife_turtle":d<.94?"wildlife_fish":"wildlife_dolphin":_==="kelp_shipwreck"?g=d<.56?"kelp_grove":d<.76?"coral":d<.88?"wildlife_dolphin":d<.95?"wildlife_fish":"magma_vent":g=d<.46?"rock_stack_ocean":d<.66?"kelp_grove":d<.82?"magma_vent":d<.92?"wildlife_dolphin":"coral"}else if(s==="badlands")g=l.top===h.grass||l.top===h.dry_dirt?d<.72?"oak":"deadbush":l.band?null:d<.68?"cactus":"deadbush";else if(s==="meadow")g=l.top!==h.grass?null:d<.3?"oak":d<.6?"bigoak":d<.84?"birch":"bush";else if(s==="deepdark"){let _=this.caveSubZone(l.s);_==="ancient_city"||_==="ancient_viaducts"?g=d<.42?"sculk_spire":d<.68?"stalagmite":d<.88?"glow_cluster":"amethyst_spire":_==="dripstone_cathedral"?g=d<.36?"dripstone_col":d<.92?"stalagmite":"glow_cluster":_==="lava_dripstone"?g=d<.34?"dripstone_col":d<.84?"stalagmite":"obsidian_spire":_==="amethyst_geode"?g=d<.62?"amethyst_spire":d<.84?"stalagmite":"glow_cluster":g=d<.68?"azalea":d<.88?"stalagmite":"glow_cluster"}return g?{type:g,x:a,z:p,y:l.h,r:I(t,e,n+4),h2:I(t,e,n+5)}:null}buildTree(t,e,i=null){let n=this.A,{x:s,y:h,z:a}=t,p=t.r,r=(c,l,o,f,u,d,m=.8)=>{let g=Math.ceil(Math.max(f,u));for(let _=-g;_<=g;_++)for(let v=-g;v<=g;v++)for(let x=-g;x<=g;x++){let y=(v*v+x*x)/(f*f)+_*_/(u*u);y>1.05||y>.62&&I(c+v*7+_*3,o+x*13+_*31,9)>m||e(c+v,l+_,o+x,d,!0)}};switch(t.type){case"oak":{let c=5+Math.floor(p*3);for(let l=0;l<c;l++)e(s,h+l,a,n.tree);r(s,h+c-1,a,2.7,2.2,n.leaves,.7);break}case"bigoak":{let c=8+Math.floor(p*4);for(let o=0;o<c;o++)e(s,h+o,a,n.tree);let l=[[1,0],[-1,0],[0,1],[0,-1]];for(let o=0;o<4;o++){let[f,u]=l[o],d=h+c-4+(o&1);for(let m=1;m<=3;m++)e(s+f*m,d+(m>>1),a+u*m,n.tree);r(s+f*3,d+2,a+u*3,2.6,1.8,n.leaves,.7)}r(s,h+c,a,3.4,2.6,n.leaves,.7);break}case"birch":{let c=6+Math.floor(p*4);for(let l=0;l<c;l++)e(s,h+l,a,n.aspen);r(s,h+c-1,a,2.2,2.6,n.aspen_leaves,.75);break}case"spruce":case"tallspruce":{let c=t.type==="tallspruce",l=(c?15:9)+Math.floor(p*(c?10:9)),o=this.st==="arctic"||h>this.B.base+55;for(let u=0;u<l;u++)e(s,h+u,a,n.pine);let f=c?5:3;for(let u=f;u<=l+1;u++){let d=(l+1-u)/(l-f+1),m=u%3===0?.65:u%3===1?-.35:.25,g=u===l+1?0:Math.max(0,Math.round(d*(c?4.2:3.4)+m));for(let _=-g;_<=g;_++)for(let v=-g;v<=g;v++)_*_+v*v>g*g+.6||(_===0&&v===0&&u<l||e(s+_,h+u,a+v,n.pine_needles,!0),o&&u&1&&_*_+v*v>(g-1)*(g-1)&&g>0&&e(s+_,h+u+1,a+v,n.snow,!1,!0))}o&&e(s,h+l+2,a,n.snow,!1,!0);break}case"giant":{let c=20+Math.floor(p*10);for(let l=0;l<c;l++)for(let o=0;o<2;o++)for(let f=0;f<2;f++)e(s+o,h+l,a+f,n.jungletree);r(s,h+c,a,5.5,2.4,n.jungleleaves,.7);for(let l=0;l<14;l++){let o=l*.45+t.h2*6,f=s+Math.round(Math.cos(o)*5),u=a+Math.round(Math.sin(o)*5),d=3+Math.floor(I(f,u,5)*9);for(let m=1;m<=d;m++)e(f,h+c-1-m,u,n.vine,!0)}for(let l=0;l<3;l++){let o=t.h2*6.28+l*2.1,f=h+Math.floor(c*(.5+.12*l)),u=Math.round(Math.cos(o)*4),d=Math.round(Math.sin(o)*4);for(let m=1;m<=4;m++)e(s+Math.round(u*m/4),f+(m>>1),a+Math.round(d*m/4),n.jungletree);r(s+u,f+3,a+d,3,1.6,n.jungleleaves,.7)}break}case"jungle":{let c=9+Math.floor(p*8);for(let l=0;l<c;l++)e(s,h+l,a,n.jungletree);r(s,h+c,a,3.3,1.8,n.jungleleaves,.7);for(let l=0;l<6;l++){let o=l*1.05+t.h2*6,f=s+Math.round(Math.cos(o)*3),u=a+Math.round(Math.sin(o)*3),d=2+Math.floor(I(f,u,5)*6);for(let m=1;m<=d;m++)e(f,h+c-1-m,u,n.vine,!0)}break}case"bush":{let c=this.st==="jungle"?n.jungleleaves:n.leaves;e(s,h,a,this.st==="jungle"?n.jungletree:n.tree),r(s,h+1,a,2.2,1.4,c,.6);break}case"darkoak":{let c=6+Math.floor(p*4);for(let l=0;l<c;l++)for(let o=0;o<2;o++)for(let f=0;f<2;f++)e(s+o,h+l,a+f,n.darkoak);r(s,h+c,a,4.6+p,1.8,n.darkoak_leaves,.72),r(s,h+c+2,a,3.2,1.4,n.darkoak_leaves,.7);break}case"redmush":{let c=5+Math.floor(p*4);for(let l=0;l<c;l++)e(s,h+l,a,n.mush_stem);for(let l=-2;l<=1;l++)for(let o=-3;o<=3;o++)for(let f=-3;f<=3;f++){let u=l===1?2:3,d=Math.max(Math.abs(o),Math.abs(f));d>u||l<1&&d<u||l===1&&d===u&&Math.abs(o)===Math.abs(f)||Math.abs(o)===3&&Math.abs(f)===3||e(s+o,h+c+l,a+f,n.mush_red)}break}case"brownmush":{let c=5+Math.floor(p*4);for(let l=0;l<c;l++)e(s,h+l,a,n.mush_stem);for(let l=-4;l<=4;l++)for(let o=-4;o<=4;o++)!(Math.abs(l)===4&&Math.abs(o)>=3)&&!(Math.abs(o)===4&&Math.abs(l)>=3)&&e(s+l,h+c,a+o,n.mush_brown);break}case"cherry":case"bigcherry":{let c=t.type==="bigcherry",l=(c?6:4)+Math.floor(p*2);for(let u=0;u<l;u++)e(s,h+u,a,n.cherry_log);let o=t.h2*6.28,f=c?[0,2.1,4.2]:[0,Math.PI];for(let u=0;u<f.length;u++){let d=o+f[u],m=Math.round(Math.cos(d)),g=Math.round(Math.sin(d)),_=s,v=a,x=h+l-1,y=c?4:3;for(let w=1;w<=y;w++)_+=m,v+=g,x+=1,e(_,x,v,n.cherry_log);let b=u===0?2.5:2.1;r(_,x+2,v,(c?4.2:3.6)+p*.8,b,n.cherry_leaves,.78);for(let w=0;w<(c?9:7);w++){let T=w*.8+t.h2*5,L=_+Math.round(Math.cos(T)*3),O=v+Math.round(Math.sin(T)*3),P=1+Math.floor(I(L,O,12)*3);for(let C=0;C<P;C++)e(L,x-C,O,n.cherry_leaves,!0)}}break}case"cbush":{e(s,h,a,n.cherry_log),r(s,h+1,a,2.2,1.4,n.cherry_leaves,.6);break}case"coral":{let c=[n.coral_blue,n.coral_pink,n.coral_purple,n.coral_yellow,n.coral_red??n.coral_pink],l=c[Math.floor(p*5)],o=c[Math.floor(t.h2*5)],f=c[Math.floor(I(s,a,15)*5)],u=Math.floor(I(s,a,16)*3);if(u===0){r(s,h,a,1.8+p*1.4,1.3,l,.82);let d=4+Math.floor(p*3);for(let m=0;m<d;m++){let g=m*(6.28/d)+t.h2*3,_=3+Math.floor(I(s+m,a,13)*6),v=s+Math.round(Math.cos(g)*1.6),x=a+Math.round(Math.sin(g)*1.6),y=m%3===0?l:m%3===1?o:f;for(let b=0;b<_;b++)e(v,h+1+b,x,y),(b===Math.floor(_*.5)||b===_-2)&&(v+=Math.round(Math.cos(g)),x+=Math.round(Math.sin(g)),e(v,h+1+b,x,y));i&&I(v,x,18)<.55&&i(v,h+1+_,x,m&1?n.p_coral_a:n.p_coral_b,p,.48,.95)}}else if(u===1){let d=2+Math.floor(p*2);for(let m=0;m<d;m++){let g=2.6-m*.6+t.h2*.8,_=h+m*2,v=m===0?l:o;for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++)x*x+y*y<=g*g&&e(s+x,_,a+y,v);m>0&&e(s,_-1,a,l)}i&&n.sea_pickle!=null&&i(s,h+d*2-1,a,n.sea_pickle,p,.44,.9)}else{let d=4+Math.floor(p*5);r(s,h,a,2.2,1.5,l,.85);for(let m=1;m<=d;m++){let g=Math.round(Math.sin(m*.6+t.h2*6)*1.4);e(s+g,h+m,a,m>d*.5?o:l),m<d-1&&e(s+g+1,h+m,a+(m&1),l)}i&&n.sea_pickle!=null&&t.h2<.6&&i(s+1,h+2,a,n.sea_pickle,t.h2,.42,.85)}break}case"rock_stack_ocean":{let c=n.deepslate??n.stone,l=10+Math.floor(p*14),o=t.h2<.35?1:t.h2>.65?-1:0;for(let f=0;f<l;f++){let u=f<l*.35?2:f<l*.72?1:0,d=f>l*.55?o:0;for(let m=-u;m<=u;m++)for(let g=-u;g<=u;g++){if(Math.abs(m)+Math.abs(g)>u+(f<3?1:0))continue;let _=I(s+m*3,a+g*5+f*7,43),v=_<.16?t.h2<.34?n.coral_purple:t.h2<.67?n.coral_pink:n.coral_blue:_<.32?n.mossycobble:_<.68?n.stone:c;e(s+m+d,h+f,a+g,v)}}i&&n.sea_pickle!=null&&i(s+o,h+l,a,n.sea_pickle,p,.44,.9);break}case"magma_vent":{let c=n.magma??n.lava,l=n.bubbles;for(let o=-1;o<=1;o++)for(let f=-1;f<=1;f++)e(s+o,h,a+f,o===0&&f===0?c:n.obsidian);if(e(s,h+1,a,c),i&&l!=null){let o=Math.min(20,Math.max(8,Math.floor(this.water-h-4)));for(let f=2;f<=o;f+=2)i(s,h+f,a,l,I(s,a+f,55),.46,1.8)}break}case"kelp_grove":{if(i){let c=5+Math.floor(p*4);for(let l=0;l<c;l++){let o=Math.round((I(s+l,a,61)-.5)*4),f=Math.round((I(s,a+l,62)-.5)*4),u=Math.min(22,Math.max(8,Math.floor(8+I(s+l,a+l,63)*14)));for(let d=0;d<u&&!(h+d>=this.water-3);d++)i(s+o,h+d,a+f,n.p_kelp,I(s+o,a+f,64),.46,1)}}break}case"wildlife_turtle":{let c=n.turtle_shell??n.moss,l=n.sand,o=Math.min(this.water-6,h+7+Math.floor(p*7)),f=t.h2<.5?1:0,u=(d,m)=>f?[m,d]:[d,m];for(let d=-1;d<=2;d++)for(let m=-1;m<=1;m++){let[g,_]=u(d,m);e(s+g,o,a+_,l,!1,!1,!0),e(s+g,o+1,a+_,c,!1,!1,!0)}for(let[d,m]of[[1,-2],[1,-3],[1,2],[1,3],[-2,-1],[-2,1]]){let[g,_]=u(d,m);e(s+g,o,a+_,c,!1,!1,!0)}{let[d,m]=u(3,0);e(s+d,o,a+m,c,!1,!1,!0)}break}case"wildlife_dolphin":{let c=n.dolphin_skin??n.silver_sand,l=Math.min(this.water-5,h+9+Math.floor(p*8)),o=t.h2<.5?1:0,f=(u,d)=>o?[d,u]:[u,d];for(let u=-3;u<=3;u++){let[d,m]=f(u,0);e(s+d,l,a+m,c,!1,!1,!0),u>=-1&&u<=2&&e(s+d,l+1,a+m,c,!1,!1,!0)}{let[u,d]=f(4,0);e(s+u,l,a+d,c,!1,!1,!0)}{let[u,d]=f(0,0);e(s+u,l+2,a+d,c,!1,!1,!0)}for(let[u,d]of[[1,-1],[1,1],[-4,-1],[-4,0],[-4,1]]){let[m,g]=f(u,d);e(s+m,l,a+g,c,!1,!1,!0)}break}case"wildlife_fish":{let c=n.clownfish??n.tc_orange,l=Math.min(this.water-5,h+4+Math.floor(p*5)),o=4+Math.floor(t.h2*3);for(let f=0;f<o;f++){let u=s+Math.round((I(s+f,a,71)-.5)*6),d=a+Math.round((I(s,a+f,72)-.5)*6),m=l+Math.floor(I(s+f,a+f,73)*4),g=f%3===0?c:f%3===1?n.coral_yellow:c;e(u,m,d,g,!1,!1,!0)}break}case"cactus":{let c=3+Math.floor(p*4);for(let l=0;l<c;l++)e(s,h+l,a,n.cactus);if(c>=5){let l=t.h2<.5?1:0,o=l?0:1,f=h+2;if(e(s+l,f,a+o,n.cactus),e(s+l*2,f,a+o*2,n.cactus),e(s+l*2,f+1,a+o*2,n.cactus),c>=6){let u=h+3;e(s-l,u,a-o,n.cactus),e(s-l*2,u,a-o*2,n.cactus),e(s-l*2,u+1,a-o*2,n.cactus)}}break}case"deadbush":e(s,h,a,n.acacia);break;case"palm":{let c=6+Math.floor(p*4),l=t.h2<.5?1:-1,o=s;for(let u=0;u<c;u++)u===Math.floor(c*.6)&&(o+=l),e(o,h+u,a,n.jungletree);let f=h+c;e(o,f,a,n.leaves,!0);for(let[u,d]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){let m=u&&d?2:3;for(let g=1;g<=m;g++)e(o+u*g,f-(g===m?1:0),a+d*g,n.leaves,!0)}break}case"acacia":{let c=5+Math.floor(p*2),l=t.h2<.5?1:-1;for(let o=0;o<c;o++)e(s+(o>2?l:0),h+o,a,n.acacia);for(let o=-3;o<=3;o++)for(let f=-3;f<=3;f++)o*o+f*f<=10&&e(s+l+o,h+c,a+f,n.acacia_leaves,!0);for(let o=-1;o<=1;o++)for(let f=-1;f<=1;f++)e(s+l+o,h+c+1,a+f,n.acacia_leaves,!0);break}case"spike":{let c=9+Math.floor(p*p*26);for(let l=0;l<c;l++){let o=l<c*.35?1:0;for(let f=-o;f<=o;f++)for(let u=-o;u<=o;u++){if(Math.abs(f)+Math.abs(u)>o)continue;let d=f===0&&u===0&&l<c-2?n.blue_ice:l===c-1?n.snow:n.packed_ice;e(s+f,h+l,a+u,d)}}break}case"pillar":{let c=5+Math.floor(p*p*22),l=p>.55?2:1;for(let o=0;o<c;o++)for(let f=0;f<l;f++)for(let u=0;u<l;u++)e(s+f,h+o,a+u,o===c-1?n.basalt_top:o>1&&I(s+f,h+o,a+u)<.07?n.shroomlight:n.basalt);t.h2<.45&&r(s,h+c,a,1.6,1.2,n.glowstone,.8);break}case"spire":{let c=10+Math.floor(p*p*30);for(let l=0;l<c;l++){let o=Math.max(0,Math.round((1-l/c)*2.4));for(let f=-o;f<=o;f++)for(let u=-o;u<=o;u++)f*f+u*u<=o*o+.5&&e(s+f,h+l,a+u,n.netherrack)}break}case"glow":r(s,h+1,a,1.5,1.2,n.glowstone,.8);break;case"crimson":case"warped":{let c=t.type==="crimson",l=7+Math.floor(p*11),o=c?n.crimson_stem:n.warped_stem,f=c?n.wart:n.warped_wart,u=p>.62;for(let m=0;m<l;m++)e(s,h+m,a,o),u&&m<l-2&&(e(s+1,h+m,a,o),e(s,h+m,a+1,o));let d=2.8+p*1.9;for(let m=-3;m<=2;m++)for(let g=-5;g<=5;g++)for(let _=-5;_<=5;_++){let v=g*g+_*_,x=d*(m===2?.48:m===1?.76:m===-3?.96:1);if(v>x*x||m<0&&v<(x-1.35)*(x-1.35))continue;let y=I(s+g*3,a+_*5+m*7,3),b=(m===-1||m===-2)&&v<(x-.6)*(x-.6)&&y<.085;e(s+g,h+l+m,a+_,b||y<.022?n.shroomlight:f)}if(t.h2<.58&&e(s+1,h+l-1,a,n.shroomlight),p>.72&&e(s,h+l-2,a-1,n.shroomlight),c){let m=n.weeping_vines??n.wart;for(let g=0;g<6;g++){let _=g*1.05+t.h2*6,v=s+Math.round(Math.cos(_)*(d-.7)),x=a+Math.round(Math.sin(_)*(d-.7)),y=2+Math.floor(I(v,x,8)*5);for(let b=1;b<=y;b++)i&&n.weeping_vines!=null?i(v,h+l-3-b,x,m,I(v,x+b,8),.42,1):e(v,h+l-3-b,x,n.wart,!0)}}break}case"obsidian_spire":{let c=n.blackstone??n.basalt,l=n.magma??n.netherrack,o=8+Math.floor(p*p*20),f=t.h2<.33?1:t.h2>.66?-1:0,u=p<.33?1:p>.66?-1:0;for(let d=0;d<o;d++){let m=d<o*.25?2:d<o*.62?1:0,g=d>o*.45?f:0,_=d>o*.7?u:0;for(let v=-m;v<=m;v++)for(let x=-m;x<=m;x++){if(Math.abs(v)+Math.abs(x)>m)continue;let y=I(s+v*5,a+x*7+d*3,91),b=y<.12&&d<o-2?l:y<.48?n.obsidian:y<.78?c:n.basalt;e(s+v+g,h+d,a+x+_,b)}}break}case"soul_vent":{let c=n.blackstone??n.basalt,l=n.soul_soil??n.nether_sand,o=n.calcite??n.silver_sand;for(let f=-2;f<=2;f++)for(let u=-2;u<=2;u++){let d=f*f+u*u;if(d>4)continue;let m=I(s+f,a+u,92);e(s+f,h,a+u,d<=1?l:m<.55?n.basalt:c),d===1&&m<.5&&e(s+f,h+1,a+u,n.basalt)}if(e(s,h+1,a,l),i&&n.soul_fire!=null&&i(s,h+2,a,n.soul_fire,p,.56,1.75),t.h2<.55){let f=p<.5?1:-1;for(let u=1;u<=4;u++)e(s+f*2,h+u,a,o);e(s+f*1,h+4,a,o),e(s+f*1,h+5,a,o)}break}case"stalagmite":{let c=n.dripstone??n.tc_brown,l=n.tuff??n.stone,o=n.deepslate??n.stone,f=n.pointed_dripstone_up,u=8+Math.floor(p*p*19);for(let d=0;d<u;d++){let m=d<u*.24?2:d<u*.6?1:0;for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++){if(Math.abs(g)+Math.abs(_)>m)continue;let v=I(s+g*3,a+_*5+d*7,93),x=d===0&&v<.4?v<.2?l:o:v<.84?c:n.tc_brown;e(s+g,h+d,a+_,x)}}if(i&&f!=null){i(s,h+u,a,f,p,.5,2.2);for(let[d,m]of[[2,0],[-2,0],[0,2],[0,-2]]){let g=I(s+d,a+m,99);g<.65&&i(s+d,h+1,a+m,f,g,.44,1.4+g*1.4)}}break}case"dripstone_col":{let c=n.dripstone??n.tc_brown,l=n.tuff??n.stone,o=n.deepslate??n.stone,f=32+Math.floor(p*13);for(let u=0;u<f;u++){let d=Math.abs(u/f-.5)*2,m=d>.72?3:d>.44?2:d>.14?1:0;for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++){if(Math.abs(g)+Math.abs(_)>m+(d>.84?1:0))continue;let v=I(s+g*3,a+_*5+u*7,96);e(s+g,h+u,a+_,(u<3||u>f-4)&&v<.45?v<.22?l:o:v<.84?c:n.tc_brown)}}break}case"sculk_spire":{let c=n.deepslate??n.basalt,l=n.tuff??n.stone,o=n.sculk??n.dark_prismarine,f=n.sculk_catalyst??n.prismarine,u=7+Math.floor(p*p*15),d=t.h2<.35?1:t.h2>.65?-1:0,m=p<.35?1:p>.65?-1:0;for(let g=0;g<u;g++){let _=g<u*.28?2:g<u*.65?1:0,v=g>u*.4?d:0,x=g>u*.65?m:0;for(let y=-_;y<=_;y++)for(let b=-_;b<=_;b++){if(Math.abs(y)+Math.abs(b)>_+(g<2?1:0))continue;let w=I(s+y*5,a+b*7+g*3,94);if(g>2&&Math.abs(y)+Math.abs(b)===_&&w>.72)continue;let L=this.noise3.n2((s+y+g*.8)/5.5,(a+b-g*.7)/5.5)>.28||g<=1&&w<.48?w<.18?f:o:w<.68?c:w<.88?l:n.obsidian;e(s+y+v,h+g,a+b+x,L)}}break}case"azalea":{let c=n.azalea_leaves??n.leaves,l=n.glow_berries??n.vine,o=4+Math.floor(p*3),f=t.h2<.33?1:t.h2<.66?-1:0;for(let d=0;d<o;d++)e(s+(d>=o-1?f:0),h+d,a,n.tree);let u=s+f;if(r(u,h+o,a,2.9,1.7,c,.78),r(u,h+o+1,a,2,1.1,p<.65?c:n.moss,.72),i)for(let d=0;d<3;d++){let m=d*2.1+t.h2*6,g=u+Math.round(Math.cos(m)*2),_=a+Math.round(Math.sin(m)*2),v=2+Math.floor(I(g,_,95)*3);for(let x=1;x<=v;x++)i(g,h+o-x,_,l,I(g,_+x,95),.38,1)}break}case"amethyst_spire":{let c=n.amethyst??n.coral_purple,l=n.amethyst_cluster,o=n.calcite??n.tc_white,f=n.deepslate??n.basalt;for(let d=-2;d<=2;d++)for(let m=-2;m<=2;m++){let g=d*d+m*m;g<=4&&e(s+d,h,a+m,g>=3?f:o)}let u=5+Math.floor(p*6);for(let d=1;d<=u;d++)e(s,h+d,a,c);i&&l!=null&&i(s,h+u+1,a,l,p,.5,1.4);for(let[d,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let g=1+Math.floor(I(s+d,a+m,98)*(u-2));for(let _=1;_<=g;_++)e(s+d,h+_,a+m,c);i&&l!=null&&i(s+d,h+g+1,a+m,l,I(s+d,a+m,97),.42,1.1)}break}case"glow_cluster":{let c=n.sculk??n.dark_prismarine,l=n.sculk_catalyst??n.warped_wart,o=t.h2<.55?l:n.shroomlight;e(s,h,a,c),r(s,h+1,a,1.2+p*.5,1,o,.72);break}}}treeProxy(t){let e=this.A,i=t.r;switch(t.type){case"oak":return{y0:3,y1:7+i*2,rad:2.5,tile:e.leaves_o,trunk:e.tree};case"bigoak":return{y0:5,y1:12+i*4,rad:4.5,tile:e.leaves_o,trunk:e.tree};case"birch":return{y0:4,y1:9+i*4,rad:2,tile:e.aspen_leaves_o,trunk:e.aspen};case"spruce":return{y0:2,y1:10+i*10,rad:2.2,tile:e.pine_needles_o,trunk:e.pine,cone:!0};case"tallspruce":return{y0:4,y1:16+i*10,rad:3,tile:e.pine_needles_o,trunk:e.pine,cone:!0};case"giant":return{y0:14,y1:24+i*10,rad:5.5,tile:e.jungleleaves_o,trunk:e.jungletree};case"jungle":return{y0:7,y1:11+i*8,rad:3,tile:e.jungleleaves_o,trunk:e.jungletree};case"bush":return{y0:0,y1:2.5,rad:2,tile:this.st==="jungle"?e.jungleleaves_o:e.leaves_o};case"acacia":return{y0:5,y1:7,rad:3.2,tile:e.acacia_leaves_o,trunk:e.acacia};case"cactus":return{y0:0,y1:3+i*4,rad:.6,tile:e.cactus};case"darkoak":return{y0:5,y1:10+i*4,rad:4.8,tile:e.darkoak_leaves_o,trunk:e.darkoak};case"redmush":return{y0:5+i*4-2,y1:5+i*4+2,rad:3,tile:e.mush_red,trunk:e.mush_stem};case"brownmush":return{y0:5+i*4,y1:6+i*4,rad:4,tile:e.mush_brown,trunk:e.mush_stem};case"cherry":return{y0:4,y1:10+i*2,rad:4.4,tile:e.cherry_leaves_o,trunk:e.cherry_log};case"bigcherry":return{y0:5,y1:13+i*2,rad:5.4,tile:e.cherry_leaves_o,trunk:e.cherry_log};case"cbush":return{y0:0,y1:2.5,rad:2,tile:e.cherry_leaves_o};case"coral":{let n=[e.coral_blue,e.coral_pink,e.coral_purple,e.coral_yellow,e.coral_red??e.coral_pink];return{y0:0,y1:4+i*5,rad:2.4,tile:n[Math.floor(i*5)]}}case"rock_stack_ocean":return{y0:0,y1:10+i*14,rad:2,tile:e.stone,cone:!0};case"magma_vent":return{y0:0,y1:2,rad:1.4,tile:e.magma??e.obsidian};case"kelp_grove":return{y0:0,y1:14,rad:1.6,tile:e.moss};case"wildlife_turtle":return null;case"wildlife_dolphin":return null;case"wildlife_fish":return null;case"palm":return{y0:5,y1:7+i*4,rad:2.5,tile:e.leaves_o,trunk:e.jungletree};case"spike":return{y0:0,y1:8+i*i*26,rad:1,tile:e.packed_ice};case"pillar":return{y0:0,y1:4+i*i*22,rad:i>.55?1:.5,tile:e.basalt};case"obsidian_spire":return{y0:0,y1:8+i*i*20,rad:1.6,tile:e.obsidian,cone:!0};case"soul_vent":return{y0:0,y1:4,rad:1.8,tile:e.soul_soil??e.basalt};case"spire":return{y0:0,y1:10+i*i*30,rad:1.8,tile:e.netherrack,cone:!0};case"glow":return{y0:0,y1:2.5,rad:1.4,tile:e.glowstone};case"crimson":return{y0:5+i*10-2,y1:7+i*11+2,rad:3+i*1.9,tile:e.wart,trunk:e.crimson_stem};case"warped":return{y0:5+i*10-2,y1:7+i*11+2,rad:3+i*1.9,tile:e.warped_wart,trunk:e.warped_stem};case"stalagmite":return{y0:0,y1:8+i*i*19,rad:1.5,tile:e.dripstone??e.tc_brown,cone:!0};case"dripstone_col":return{y0:0,y1:32+i*13,rad:2,tile:e.dripstone??e.tc_brown};case"sculk_spire":return{y0:0,y1:7+i*i*15,rad:1.6,tile:e.deepslate??e.obsidian,cone:!0};case"azalea":return{y0:3,y1:7+i*3,rad:2.8,tile:e.azalea_leaves??e.moss,trunk:e.tree};case"amethyst_spire":return{y0:0,y1:6+i*6,rad:1.5,tile:e.amethyst??e.coral_purple};case"glow_cluster":return{y0:0,y1:2.2,rad:1.3,tile:e.sculk_catalyst??e.warped_wart}}return null}decorAtCell(t,e){let i=t*100003+e,n=this.decorCache.get(i);if(n!==void 0)return n;let s=this._decorAtCell(t,e);return this.decorCache.size>32e3&&this.decorCache.clear(),this.decorCache.set(i,s),s}_decorAtCell(t,e){let i=ye,n=this.B.seed+500,s=this.st,h=this.A,a=t*i+1+Math.floor(I(t,e,n+1)*(i-2)),p=e*i+1+Math.floor(I(t,e,n+2)*(i-2)),r={taiga:.26,jungle:.32,desert:.16,arctic:.2,nether:.22,shore:.24,plains:.18,darkforest:.28,cherry:.24,peaks:.22,ocean:.24,badlands:.18,meadow:.2,deepdark:.28}[s]??.16,c=this.track.near(a+.5,p+.5,!1),l=c.d<70?1.6:1;if(I(t,e,n)>r*l||c.d<this.runoff(a+.5,p+.5)+1.5+3*I(t,e,n+7)||this._arches&&this._arches.length&&c.d<this.hw+15&&this.archAt(a,p,c))return null;let o=this.track.cross;if(o&&Math.abs(a-o.x)<60&&Math.abs(p-o.z)<60&&this.track._nearWin(a+.5,p+.5,o.iUp,this.track.qb).d<this.hw+4.5)return null;let f=this.column(a,p);if(f.fluid||f.smooth||f.top===h.ice)return null;let u=I(t,e,n+3),d=I(t,e,n+4),m;if(s==="taiga")m=u<.36?"rock":u<.56?"log":u<.78?"shrub":u<.9?"berry":"mush_cluster";else if(s==="jungle")m=u<.26?"rock":u<.48?"log":u<.84?"shrub":"mush_cluster";else if(s==="desert")m=u<.68?"rock":"bones";else if(s==="arctic")m=u<.36?"rock":u<.68?"drift":"ice_drift";else if(s==="shore")m=this.inland(a,p)<28&&u>.66?"driftwood":u<.56?"rock":"shrub";else if(s==="darkforest")m=u<.22?"rock":u<.44?"log":u<.72?"shrub":"mush_cluster";else if(s==="cherry")m=u<.26?"rock":u<.46?"log":u<.78?"shrub":"berry";else if(s==="peaks")m=f.top===h.snow?u<.56?"drift":"ice_drift":u<.72?"rock":"ice_drift";else if(s==="ocean")m=u<.5?"rock":"coral_cluster";else if(s==="badlands")m=u<.7?"rock":"bones";else if(s==="meadow")m=u<.32?"rock":u<.52?"log":u<.8?"shrub":"berry";else if(s==="plains")m=u<.28?"rock":u<.5?"log":u<.78?"shrub":"berry";else if(s==="deepdark"){let b=this.caveSubZone(c.s);b==="ancient_city"||b==="ancient_viaducts"?m=u<.48?"sculk_tendril":u<.82?"rock":"crystal_cluster":b==="dripstone_cathedral"?m=u<.76?"rock":"lava_seep":b==="lava_dripstone"?m=u<.42?"lava_seep":u<.68?"magma":"rock":b==="amethyst_geode"?m=u<.58?"crystal_cluster":"rock":m=u<.46?"shrub":u<.72?"mush_cluster":"rock"}else m=this.netherRegion(a,p)==="soul"?u<.42?"bones":u<.76?"rock":"magma":u<.46?"rock":u<.78?"magma":"lava_seep";let g=4+Math.floor(d*4),_=I(t,e,n+5)<.5?0:1,v=f.h;if(m==="log"||m==="driftwood")for(let b=1;b<g;b++){let w=this.column(a+(_?0:b),p+(_?b:0));if(w.h!==v||w.smooth||w.fluid){m=m==="driftwood"?"rock":"shrub";break}}let x=m==="rock"?1+Math.floor(d*2.6):1,y=m==="rock"?x+1:m==="log"||m==="driftwood"?1:m==="shrub"||m==="berry"||m==="mush_cluster"||m==="ice_drift"||m==="crystal_cluster"?2:1;return{type:m,x:a,z:p,y:v,r:d,rad:x,top:y,dir:_,len:g}}decorAt(t,e){let i=ye;for(let n=-1;n<=1;n++)for(let s=-1;s<=1;s++){let h=this.decorAtCell(Math.floor(t/i)+n,Math.floor(e/i)+s);if(!h||h.type==="shrub"||h.type==="berry"||h.type==="drift"||h.type==="coral_cluster"||h.type==="sculk_tendril")continue;if(h.type==="log"||h.type==="driftwood"){let r=h.dir?0:1,c=h.dir,l=r?t-h.x:e-h.z;if((r?e-h.z:t-h.x)===0&&l>=0&&l<h.len)return h;continue}let a=t-h.x,p=e-h.z;if(a*a+p*p<=h.rad*h.rad+.5)return h}return null}buildDecor(t,e,i=null){let n=this.A,{x:s,y:h,z:a,r:p}=t,r=this.st,c=r==="desert"?[n.desert_stone,n.desert_stone,n.desert_sandstone]:r==="nether"?[n.netherrack,n.basalt,n.blackstone??n.netherrack]:r==="deepdark"?[n.tuff??n.stone,n.deepslate??n.basalt,n.dripstone??n.tc_brown]:r==="ocean"?[n.stone,n.gravel,n.mossycobble]:r==="badlands"?[n.tc_orange,n.tc_red,n.tc_yellow]:r==="shore"||r==="peaks"?[n.stone,n.cobble,n.gravel]:r==="arctic"?[n.stone,n.cobble,n.stone]:r==="jungle"?[n.mossycobble,n.mossycobble,n.stone]:[n.stone,n.mossycobble,n.cobble];switch(t.type){case"rock":{let l=t.rad;for(let o=-1;o<=l;o++)for(let f=-l;f<=l;f++)for(let u=-l;u<=l;u++){let d=(f*f+u*u)/(l*l+.3)+o*o/(l*.8+.4)**2;if(d>1.05||d>.6&&I(s+f*7,a+u*5+o*13,21)>.6)continue;let m=c[Math.floor(I(s+f,a+u+o*9,22)*3)];e(s+f,h+o,a+u,r==="arctic"&&o>=l-1&&d<.7?n.snow:m)}break}case"log":{let l=t.dir?0:1,o=t.dir,f=r==="jungle"?n.jungletree:r==="darkforest"?n.darkoak:r==="cherry"?n.cherry_log:r==="taiga"?n.pine:p<.5?n.tree:n.aspen;for(let u=0;u<t.len;u++){e(s+l*u,h,a+o*u,f);let d=I(s+u,a,23);d<.28?e(s+l*u,h+1,a+o*u,r==="jungle"||r==="darkforest"?n.moss:n.leaves,r!=="jungle"&&r!=="darkforest"):i&&d>.82&&i(s+l*u,h+1,a+o*u,n.p_mushroom,d,.38,.7)}break}case"driftwood":{let l=t.dir?0:1,o=t.dir,f=p<.55?n.aspen:n.acacia;for(let u=0;u<t.len;u++)e(s+l*u,h,a+o*u,f),u===1&&p<.5&&e(s+l*u+o,h,a+o*u+l,n.gravel);break}case"shrub":case"berry":{let l=r==="deepdark"?n.azalea_leaves??n.moss:r==="jungle"?n.jungleleaves:r==="cherry"?n.cherry_leaves:r==="darkforest"?n.darkoak_leaves:r==="shore"?p<.52?n.azalea_leaves:n.leaves:p<.5?n.leaves:n.aspen_leaves;for(let o=-1;o<=1;o++)for(let f=-1;f<=1;f++)for(let u=0;u<=1;u++)u===1&&(o||f)&&I(s+o,a+f,24)<.6||u===0&&o&&f&&I(s+o,a+f,25)<.5||e(s+o,h+u,a+f,l,!0);if(i&&t.type==="berry"){let o=[n.p_rose,n.p_dandelion,n.p_tulip,n.p_viola],f=o[Math.floor(p*4)];i(s+2,h,a,f,p,.42,.85),i(s-1,h,a+2,o[Math.floor(p*4)+1&3],p*.7,.42,.85)}break}case"bones":{let l=n.calcite??n.silver_sand,o=t.dir?1:0,f=t.dir?0:1;for(let u=0;u<4;u++)e(s+o*u,h,a+f*u,l),u&1||(e(s+o*u+f,h+1,a+f*u+o,l),e(s+o*u-f,h+1,a+f*u-o,l));break}case"drift":for(let l=-1;l<=1;l++)for(let o=-2;o<=2;o++)Math.abs(l)+Math.abs(o)<3&&e(s+l,h,a+o,n.snow);break;case"ice_drift":{e(s,h,a,n.packed_ice),e(s,h+1,a,n.blue_ice),p>.42&&e(s,h+2,a,n.blue_ice),e(s+1,h,a,n.packed_ice),e(s-1,h,a,n.snow),e(s,h,a+1,p<.5?n.blue_ice:n.snow),e(s,h,a-1,n.snow);break}case"mush_cluster":{let l=p<.5?n.mush_red:n.mush_brown;e(s,h,a,n.moss),e(s,h+1,a,n.mush_stem),e(s,h+2,a,l),e(s+1,h+2,a,l),e(s-1,h+2,a,l),e(s,h+2,a+1,l),e(s,h+2,a-1,l),r==="darkforest"&&p>.58&&e(s,h+1,a,n.shroomlight),e(s+1,h,a+1,n.moss),i&&(i(s+1,h+1,a+1,n.p_mushroom,p,.42,.85),i(s-1,h,a-1,n.p_fern,p*.6,.44,.9));break}case"magma":e(s,h,a,n.magma??n.lava),e(s+1,h,a,n.basalt),e(s-1,h,a,n.obsidian),e(s,h,a+1,n.basalt_top);break;case"coral_cluster":{let l=[n.coral_pink,n.coral_yellow,n.coral_blue,n.coral_purple,n.coral_red??n.coral_pink],o=l[Math.floor(p*5)],f=l[(Math.floor(p*5)+2)%5];e(s,h,a,o),e(s+1,h,a,f),e(s,h,a+1,o),e(s,h+1,a,f),i&&n.sea_pickle!=null&&i(s,h+2,a,n.sea_pickle,p,.44,.9),i&&i(s+1,h+1,a,p<.5?n.p_coral_a:n.p_coral_b,p*.8,.44,.9);break}case"sculk_tendril":{let l=n.sculk??n.dark_prismarine,o=n.sculk_catalyst??n.prismarine,f=n.deepslate??n.basalt;e(s,h,a,l),e(s,h+1,a,p<.52?o:l),e(s+1,h,a,l),e(s-1,h,a,f),e(s,h,a+1,p<.38?o:l);break}case"crystal_cluster":{let l=n.amethyst??n.coral_purple,o=n.calcite??n.tc_white,f=n.deepslate??n.basalt;e(s,h,a,o),e(s+1,h,a,f),e(s,h,a+1,o),e(s,h+1,a,l),p>.45&&e(s,h+2,a,l),i&&n.amethyst_cluster!=null&&(i(s,h+(p>.45?3:2),a,n.amethyst_cluster,p,.48,1.15),i(s,h+1,a+1,n.amethyst_cluster,p*.7,.42,.95));break}case"lava_seep":e(s,h,a,n.lava),e(s+1,h,a,n.deepslate??n.basalt),e(s-1,h,a,n.obsidian),e(s,h,a+1,n.magma??n.dripstone??n.tc_brown);break}}buildCaveVault(t,e,i,n,s=n,h=null,a=1){let p=this.A,r=this.noise3,c=this.noise2,l=this.hw,o=this.track,f=o.N,u=p.sculk??p.dark_prismarine,d=p.sculk_catalyst??p.prismarine,m=p.deepslate??p.basalt,g=p.tuff??p.stone,_=p.dripstone??p.tc_brown,v=p.calcite??p.tc_white,x=s||n;for(let y=e-1;y<=e+i;y++)for(let b=t-1;b<=t+i;b++){let w=o.near(b+.5,y+.5,!1);if(w.d>58)continue;let T=this.caveProfile(w.s,w.lat),L=T.halfW;if(w.d>L+5)continue;let O=T.sub,P=Math.round(w.h),C=ft(w.d/L,0,1),A=Math.round(T.ceilH-(T.ceilH-16)*Math.pow(C,1.85)+4.6*r.fbm(b/22,y/22,2)+1.9*c.n2(b/7.5,y/7.5)),S=P+Math.max(16,A),E=I(b,y,83),D=c.fbm(b/20,y/20,2),et=Math.max(l+7.2,L-10.5),H;if(O==="ancient_city"||O==="ancient_viaducts"){let pt=Math.abs(r.n2(b/13+2.4,y/13-4.1));H=D>.24||pt<.14?E<.18?d:u:E<.52?m:E<.84?g:p.basalt}else O==="dripstone_cathedral"||O==="lava_dripstone"?H=D>-.08?E<.72?_:p.tc_brown:E<.45?g:E<.82?m:p.stone:O==="amethyst_geode"?H=D>.42&&E<.55?v:E<.45?m:E<.8?g:p.basalt:H=D>.54&&C<.46&&E<.26?p.shroomlight:D>.04?E<.68?p.moss:p.mossycobble:E<.46?g:E<.78?p.stone:p.clay;x(b,S,y,H),x(b,S+1,y,m),x(b,S+2,y,m),O==="ancient_city"||O==="ancient_viaducts"?this._vaultDeepDark(b,y,P,S,C,w,O,et,E,f,n,x,h,a):O==="dripstone_cathedral"||O==="lava_dripstone"?this._vaultDripstone(b,y,P,S,C,w,O,et,E,D,n,x,h,a):O==="amethyst_geode"?this._vaultAmethyst(b,y,P,S,C,w,et,E,D,n,x,h,a):this._vaultLush(b,y,P,S,C,w,O,et,E,D,n,x,h,a)}}_vaultDeepDark(t,e,i,n,s,h,a,p,r,c,l,o,f,u){let d=this.A,m=this.hw,g=this.noise3,_=this.noise2,v=d.sculk??d.dark_prismarine,x=d.sculk_catalyst??d.prismarine,y=d.deepslate??d.basalt,b=d.tuff??d.stone,w=d.amethyst??d.coral_purple,T=d.amethyst_cluster,L=d.magma??d.lava,O=h.d<m+3?i+15:i+12,P=_.fbm(t/32+4.7,e/32-8.3,2)+.3*g.n2(t/11,e/11);if(P>.44&&h.d<=p+4){let A=Math.round(ft((P-.44)*26,2,11)),S=Math.max(O+1,n-A);for(let E=S;E<n;E++){let D=I(t*3+E,e*5-E,82),et=g.n2((t+E*.9)/8,(e-E*.8)/8),H=E===S&&et>.16?D<.26?x:v:et>.36?D<.18?x:v:D<.56?y:D<.84?b:d.basalt;o(t,E,e,H)}f&&T!=null&&u<=2&&r<.045&&S>O+2&&_.n2(t/15,e/15)>.4&&f(t,S-1.3,e,T,r,.48,1.3)}let C=g.n2(t/14-3.2,e/14+6.1);if(r<(C>.15?.052:.016)&&h.d>1.5&&n>O+3){let A=Math.min(13,n-O),S=2+Math.floor(Math.pow(I(t,e,84),1.3)*A),E=C>.25||r<.022;for(let D=1;D<=S;D++){let et=I(t,e+D*7,85),H=E&&D>=S-2?et<.28?x:v:et<.55?y:et<.85?b:d.obsidian;o(t,n-D,e,H)}if(S>=6&&h.d>m*.6)for(let D=1;D<=3;D++)o(t+1,n-D,e,y),o(t,n-D,e+1,E?v:b)}if(h.d>=p&&h.d<=p+12){if(g.fbm(t/18+7.1,e/18-5.4,2)>.46&&h.d<=p+4.5)for(let E=i-8;E<=n;E++){if(_.n2((t+E*.6)/6.5,(e-E*.6)/6.5)<-.45&&E>i+3&&E<n-3)continue;let et=I(t*3+E,e*5-E,88),pt=g.n2((t+E*1.1)/9,(e-E*.9)/9)>.26?et<.22?x:v:et<.5?y:et<.78?b:d.basalt;l(t,E,e,pt)}else if(r<.48&&h.d>=p+1.8){let E=_.fbm(t/26-9.2,e/26+4.4,2),D=E<-.5&&h.d<=p+3.5,et=E>.54&&h.d<=p+4;for(let H=i-4;H<n;H++){let pt=I(t*3+H,e*5-H,86),it=g.n2((t+H*1.2)/9.5,(e-H*1)/9.5),wt=Math.abs(_.n2((t-H*.7)/11,(e+H*.8)/11)),St;D&&H>=i&&H<=i+10&&wt<.16?St=pt<.55?L:d.obsidian:et&&H>=i+3&&H<=i+14&&wt<.22?St=pt<.65?w:d.calcite??b:it>.24||wt<.12?St=pt<.22?x:v:St=pt<.44?y:pt<.74?b:pt<.9?d.basalt:d.stone,l(t,H,e,St)}}}}_vaultDripstone(t,e,i,n,s,h,a,p,r,c,l,o,f,u){let d=this.A,m=this.hw,g=this.noise3,_=this.noise2,v=d.dripstone??d.tc_brown,x=d.tuff??d.stone,y=d.deepslate??d.basalt,b=d.pointed_dripstone_down,w=a==="lava_dripstone",T=h.d<m+3?i+15:i+11,L=_.fbm(t/34-5.1,e/34+3.8,2)+.28*g.n2(t/10,e/10);if(L>.44&&h.d<=p+3){let C=Math.round(ft((L-.44)*24,2,10)),A=Math.max(T+2,n-C);for(let S=A;S<n;S++){let E=I(t+S*3,e-S*5,89),D=w&&S===A&&E<.08?d.magma:E<.58?v:E<.84?x:d.tc_brown;o(t,S,e,D)}f&&b!=null&&u<=2&&r<.28&&A>T+2&&f(t,A-2,e,b,r,.5,2)}let O=g.n2(t/13+2.7,e/13-4.3),P=O>.12?.095:.025;if(r<P&&h.d>1.2){let C=Math.max(2,n-T-2),A=Math.min(17,C),S=3+Math.floor(Math.pow(I(t,e,84),1.15)*A);for(let E=1;E<=S;E++)o(t,n-E,e,E===1?w?y:x:E%4===0?d.tc_brown:v);if(S>=6&&h.d>m*.45){let E=Math.min(4,Math.floor(S*.38));for(let D=1;D<=E;D++)o(t+1,n-D,e,v),o(t-1,n-D,e,v),D<=E-1&&(o(t,n-D,e+1,v),o(t,n-D,e-1,v))}if(f&&b!=null){let E=S>=8?2.4:1.7;f(t,n-S-E,e,b,r,S>=8?.56:.46,E)}}else if(f&&b!=null&&u<=2&&r<(O>.05?.24:.11)&&n>T+3){let C=1.3+I(t,e,85)*1.9;f(t,n-C,e,b,r,.44,C)}if(h.d>=p&&h.d<=p+12){let C=_.fbm(t/22+8.3,e/22-4.7,2)+.22*g.n2(t/7,e/7),A=_.fbm(t/26-6.4,e/26+5.2,2),S=g.fbm(t/17-3.9,e/17+7.4,2);if(C>(w?.42:.6)&&h.d<=p+2.8){for(let E=i-6;E<=n-2;E++){let D=C<(w?.47:.64);l(t,E,e,D&&I(t,E+e,91)<.45?d.magma:d.lava)}h.d>=p+1.5&&l(t,i-1,e,d.obsidian)}else if(!w&&A>.56&&h.d<=p+2.4)for(let E=i-3;E<=n-2;E++)l(t,E,e,d.water);else if(S>.44&&h.d<=p+4.2){let E=Math.max(12,n-(i-4));for(let D=i-4;D<=n;D++){if(Math.abs((D-(i-4))/E-.5)*2<.35&&S<.54&&_.n2(t/5,(e+D)/5)<0)continue;let H=I(t*3+D,e*5-D,87),pt=(D<=i+1||D>=n-2)&&H<.42?x:H<.8?v:d.tc_brown;l(t,D,e,pt)}}else if(r<.46&&h.d>=p+2.2)for(let E=i-3;E<n;E++){let D=I(t*3+E,e*5-E,86),et=Math.sin(E*.26+g.n2(t/11,e/11)*3.1),H;w?H=Math.abs(_.n2((t+E*.7)/9,(e-E*.6)/9))<.08&&E<i+14?d.magma:et>.48?D<.78?v:d.tc_brown:et<-.54?D<.55?d.basalt:d.obsidian:D<.48?y:x:H=et>.4?D<.14?d.tc_orange:D<.82?v:d.tc_brown:et<-.45?D<.65?x:y:D<.54?v:D<.82?x:d.stone,l(t,E,e,H)}}}_vaultLush(t,e,i,n,s,h,a,p,r,c,l,o,f,u){let d=this.A,m=this.hw,g=this.noise3,_=this.noise2,v=d.glow_berries??d.vine,x=d.azalea_leaves??d.moss,y=d.tuff??d.stone,b=d.deepslate??d.basalt,w=d.dripstone??d.tc_brown,T=a==="lush_waterfall",L=h.d<m+3?i+15:i+11,O=_.fbm(t/28+3.4,e/28-6.1,2)+.25*g.n2(t/9,e/9);if(O>.36&&h.d<=p+2){let C=Math.round(ft((O-.36)*18,1,6)),A=Math.max(L+2,n-C);for(let S=A;S<n;S++){let E=S===n-1&&r<.22,D=E?d.dirt:S===A&&r<.42?x:d.moss;o(t,S,e,D,!E&&D===x)}if(f&&u<=2&&r<.22&&A>L+1){let S=Math.min(5,Math.max(2,A-L));for(let E=1;E<=S;E++)f(t,A-E,e,v,I(t,e+E,171),.4,1)}}let P=_.fbm(t/30-7.1,e/30+5.8,2);if(P>.52&&s<.4?(o(t,n+1,e,d.glowstone),o(t,n,e,P>.62?d.shroomlight:d.moss)):c>.22&&r<.14&&(o(t,n-1,e,r<.06?x:d.moss),r<.045&&n>L+3&&o(t,n-2,e,d.moss)),f&&u<=2){let C=g.fbm(t/16+1.2,e/16-4.8,2),S=(h.d>m+1?T?.072:.056:T?.036:.026)*j(-.35,.45,C)*1.65;if(r<S&&n>L+2){let E=Math.min(T?13:11,Math.max(2,n-L)),D=2+Math.floor(Math.pow(I(t,e,85),1.3)*E),et=I(t,e,87)<.72?v:d.vine;for(let H=1;H<=D;H++)f(t,n-H,e,et,I(t,e+H,85),.38,1)}}if(h.d>=p&&h.d<=p+11){if(_.fbm(t/20+9.4,e/20-4.1,2)+.22*g.n2(t/7,e/7)>(T?.42:.56)&&h.d<=p+2.6){for(let A=i-5;A<=n-1;A++)l(t,A,e,d.water);h.d>=p+1.4&&(l(t,i-1,e,d.clay),l(t,i,e,d.moss))}else if(r<.46&&h.d>=p+2.2)for(let A=i-3;A<n;A++){let S=I(t*3+A,e*5-A,86),E=Math.sin(A*.32+g.n2(t/10,e/10)*2.6),D;A<=i+2&&S<.62?D=S<.34?d.clay:d.moss:E>.46?D=S<.6?d.moss:S<.82?x:d.mossycobble:E<-.52?D=S<.45?d.clay:w:D=S<.42?y:S<.74?d.stone:b,l(t,A,e,D)}}}_vaultAmethyst(t,e,i,n,s,h,a,p,r,c,l,o,f){let u=this.A,d=this.noise3,m=this.noise2,g=u.amethyst??u.coral_purple,_=u.amethyst_cluster,v=u.calcite??u.tc_white,x=u.tuff??u.stone,y=u.deepslate??u.basalt,b=h.d<this.hw+3?i+15:i+12,w=Math.abs(m.fbm((t+e*.35)/26+4.1,(e-t*.35)/26-2.9,2));if(w<.11&&n>b+3){let T=Math.min(5,Math.max(1,Math.round((.11-w)*42))),L=Math.max(b+1,n-T);for(let O=L;O<n;O++)l(t,O,e,O===L&&w<.06?g:O<=L+1?v:y);o&&_!=null&&f<=2&&w<.065&&p<.24&&L>b+1&&o(t,L-1.35,e,_,p,.48,1.35)}else r>.38&&p<.045&&o&&_!=null&&f<=2&&(l(t,n-1,e,v),o(t,n-2.3,e,_,p,.46,1.3));if(h.d>=a&&h.d<=a+11){let L=Math.floor(t/44),O=Math.floor(e/44),P=!1;for(let C=-1;C<=1&&!P;C++)for(let A=-1;A<=1&&!P;A++){let S=L+A,E=O+C;if(I(S,E,191)>.58)continue;let D=S*44+6+I(S,E,192)*32,et=E*44+6+I(S,E,193)*32,H=5.8+I(S,E,194)*4.2;if(Math.hypot(t-D,e-et)>H+1)continue;let it=i+6+Math.floor(I(S,E,195)*10);P=!0;let wt=Math.max(i,Math.floor(it-H)),St=Math.min(n-1,Math.ceil(it+H));for(let nt=wt;nt<=St;nt++){let Wt=.85*d.n2((t+nt)/6,(e-nt)/6),kt=Math.hypot(t-D,(nt-it)*1.05,e-et)+Wt;kt>H||(kt>H-1.3?c(t,nt,e,I(t,nt+e,88)<.65?u.basalt:u.obsidian):kt>H-2.5?c(t,nt,e,v):h.d>=a+2.6||kt>H-3.6?c(t,nt,e,g):o&&_!=null&&f<=2&&kt>=H-4.4&&I(t+nt,e,89)<.26&&o(t,nt,e,_,p,.48,1.25))}}if(!P&&p<.44&&h.d>=a+2.2)for(let C=i-3;C<n;C++){let A=I(t*3+C,e*5-C,86),E=d.n2((t+C*1.3)/9,(e-C*1.1)/9)>.58?A<.68?v:g:A<.42?y:A<.78?x:u.basalt;c(t,C,e,E)}}}buildNetherRoof(t,e,i,n,s,h,a){let p=this.A,r=this.noise3,c=this.noise2,l=this.hw,o=p.blackstone??p.basalt,f=p.magma??p.netherrack,u=p.weeping_vines??p.wart,d=a>=2?2:1,m=86,g=a>=2?4:3;for(let _=e-1;_<=e+i;_+=d)for(let v=t-1;v<=t+i;v+=d){let x=this.track.near(v+.5,_+.5,!1);if(x.d>m)continue;let y=ft(x.d/m,0,1),b=Math.round(x.h),w=4.5*r.n2(v/32,_/32)+2.2*c.n2(v/11,_/11),T=b+Math.round(58+w-14*y*y),L=this.netherRegion(v,_),O=this.netherZone(x.s),P=I(v,_,83),C=c.n2(v/20,_/20),A=L==="fortress"||L==="basalt"?P<.55?o:P<.85?p.netherrack:p.basalt:C>.35&&L==="crimson"&&P<.35?p.wart:C>.38&&L==="warped"&&P<.25?p.warped_wart:P<.8?p.netherrack:o;for(let S=0;S<d;S++)for(let E=0;E<d;E++){s(v+E,T,_+S,A);for(let D=1;D<g;D++)s(v+E,T+D,_+S,D===1?A:o);P<.26&&s(v+E,T-1,_+S,A)}if(P<.0014&&y>.22&&y<.84){let S=3+Math.floor(I(v,_,88)*3);for(let E=1;E<=S;E++)s(v,T-E,_,p.glowstone),E<=2&&(s(v+1,T-E,_,p.glowstone),s(v-1,T-E,_,p.glowstone),s(v,T-E,_+1,p.glowstone),s(v,T-E,_-1,p.glowstone))}if(h&&a<=2&&(L==="crimson"||L==="fortress")&&P>.962&&y<.86){let S=4+Math.floor(I(v,_,89)*10);for(let E=1;E<=S;E++)h(v,T-E,_,u,I(v,_+E,89),.44,1)}if(x.d>=l+14&&x.d<=74){let S=O==="crimson"||O==="fortress"?44:62,E=Math.floor(x.s/S),D=I(E,13,91)*14,et=((x.s+D)%S+S)%S,H=E&1?-1:1,pt=25+Math.floor(I(E,7,91)*35);if(et<2.2&&x.lat*H>0&&Math.abs(x.d-pt)<1.45){let it=Math.max(this.lava-1,b-18);for(let wt=it;wt<=T-1;wt++)s(v,wt,_,p.lava)}}if((O==="crimson"||O==="warped")&&x.d<=l+19){let E=Math.floor(x.s/92),D=I(E,19,93)*18,et=((x.s+D)%92+92)%92,H=6.2+2.2*r.n2(v/7,_/7);if(et<H){let pt=O==="crimson",it=pt?p.crimson_stem:p.warped_stem,wt=pt?p.wart:p.warped_wart,St=b+16;if(x.d>=l+6.8&&x.d<=l+12.2&&et>1.2&&et<H-1.2)for(let nt=this.lava-2;nt<=St+2;nt++)n(v,nt,_,nt>St-1?wt:it);else if(x.d<l+16){let nt=Math.round(3.4*(1-ft(x.d/(l+12),0,1)**2)+1.4*c.n2(v/6,_/6)),Wt=Math.max(b+16,St+nt),kt=2+Math.round(Math.max(0,1-Math.abs(et-H*.5)/(H*.5))*2.5);for(let Ht=0;Ht<=kt;Ht++){let Dt=Ht===0&&P<.085&&x.d>2;s(v,Wt+Ht,_,Dt?p.shroomlight:Ht===1&&P<.25?it:wt)}if(h&&a<=2&&P<.18&&Wt-3>=b+13){let Ht=2+Math.floor(I(v,_,181)*4);for(let Dt=1;Dt<=Ht;Dt++)h(v,Wt-Dt,_,u,I(v,_+Dt,181),.44,1)}}}}else if(x.d<=l+22){let S=O==="fortress"?106:98,E=Math.floor(x.s/S),D=I(E,23,94)*20,et=((x.s+D)%S+S)%S,H=7.4+2.6*r.n2(v/8,_/8);if(et<H){let pt=b+16,it=Math.max(0,1-Math.pow((et-H*.5)/(H*.52),2)),wt=St=>{let nt=I(v*3+St,_*5-St,95);return c.n2((v+St*.8)/7,(_-St*.7)/7)>.58&&nt<.48?f:O==="soul"&&St>pt+2&&nt<.28?p.soul_soil??o:nt<.34?o:nt<.62?p.basalt:nt<.84?p.netherrack:p.obsidian};if(x.d>=l+6.8&&x.d<=l+13.8){let St=pt+4+Math.round(it*3+1.5*c.n2(v/5,_/5));for(let nt=this.lava-2;nt<=St;nt++)nt>b+2&&nt<pt-1&&it<.22&&I(v+nt,_,96)<.4||n(v,nt,_,wt(nt));if(x.d>=l+12.2&&et>H*.42&&et<H*.58&&I(E,31,97)<.55)for(let nt=this.lava;nt<=pt+1;nt++)s(v,nt,_,p.lava)}else if(x.d<l+17){let St=Math.round(3.6*(1-ft(x.d/(l+12),0,1)**2)+1.4*c.n2(v/7,_/7)),nt=Math.max(b+16,pt+St),Wt=2+Math.round(it*3.5);for(let kt=nt;kt<=nt+Wt;kt++)s(v,kt,_,wt(kt));P<.05&&nt-2>=b+14&&(s(v,nt-1,_,p.basalt),P<.018&&s(v,nt-2,_,f))}}}}}_setupBiomeArches(){let t=this.st,e=this.track,i=e.N,n=this.A;if(t==="shore"||t==="nether"||t==="deepdark")return[];let s={plains:[[.14,15,"oak_canopy",12,.8,n.leaves_o],[.29,7.5,"rock_arch",13,.76,n.mossycobble],[.47,17,"oak_canopy",12,.82,n.leaves_o],[.64,8,"rock_arch",14,.78,n.stone],[.82,14.5,"oak_canopy",12,.8,n.leaves_o]],darkforest:[[.12,18,"darkoak_tunnel",12,.86,n.darkoak_leaves_o],[.27,6,"mushroom_arch",13,.78,n.mush_red],[.43,21,"darkoak_tunnel",12,.86,n.darkoak_leaves_o],[.59,6,"mushroom_arch",13,.78,n.mush_brown],[.74,19,"darkoak_tunnel",12,.86,n.darkoak_leaves_o],[.88,6,"mushroom_arch",13,.78,n.mush_red]],taiga:[[.13,6.5,"fallen_spruce_arch",13,.72,n.pine],[.28,11.5,"rock_overhang",13,.86,n.stone],[.46,7,"fallen_spruce_arch",13,.74,n.pine],[.63,11,"rock_overhang",13,.86,n.stone],[.81,6.5,"fallen_spruce_arch",13,.72,n.pine]],cherry:[[.12,15,"sakura_tunnel",12,.82,n.cherry_leaves_o],[.27,8,"rock_arch",13,.78,n.mossycobble],[.44,17,"sakura_tunnel",12,.84,n.cherry_leaves_o],[.62,8.5,"rock_arch",13,.78,n.mossycobble],[.78,16,"sakura_tunnel",12,.82,n.cherry_leaves_o]],peaks:[[.14,8,"glacier_arch",13,.8,n.packed_ice],[.31,12,"glacier_arch",13,.84,n.blue_ice],[.5,8.5,"glacier_arch",14,.78,n.packed_ice],[.68,12.5,"glacier_arch",13,.84,n.blue_ice],[.85,8,"glacier_arch",13,.8,n.packed_ice]],badlands:[[.12,10.5,"canyon_arch",14,.85,n.tc_red],[.28,8.5,"canyon_arch",13,.82,n.tc_orange],[.44,12.5,"canyon_arch",14,.86,n.tc_brown],[.61,9,"canyon_arch",13,.84,n.tc_yellow],[.76,11.5,"canyon_arch",14,.85,n.tc_red],[.89,8,"canyon_arch",13,.82,n.tc_orange]],desert:[[.13,8.5,"sandstone_arch",14,.8,n.sandstone],[.28,10.5,"sandstone_arch",14,.82,n.desert_sandstone],[.45,9,"sandstone_arch",13,.8,n.sandstone],[.62,11,"sandstone_arch",14,.82,n.desert_sandstone],[.78,8.5,"sandstone_arch",14,.8,n.sandstone],[.9,9.5,"sandstone_arch",13,.8,n.desert_sandstone]],arctic:[[.14,8,"glacier_arch",13,.78,n.blue_ice],[.32,11.5,"glacier_arch",13,.82,n.packed_ice],[.51,8,"glacier_arch",14,.78,n.blue_ice],[.7,12,"glacier_arch",13,.82,n.packed_ice],[.86,7.5,"glacier_arch",13,.78,n.blue_ice]],meadow:[[.15,8.5,"rock_arch",14,.8,n.mossycobble],[.32,6.5,"fallen_spruce_arch",13,.72,n.tree],[.5,9.5,"rock_arch",14,.8,n.stone],[.68,6.5,"fallen_spruce_arch",13,.72,n.tree],[.85,8.5,"rock_arch",14,.8,n.mossycobble]],ocean:[[.12,9,"coral_arch",12,.72,n.coral_pink],[.27,8,"sea_rock_arch",12,.74,n.stone],[.44,9.5,"coral_arch",12,.72,n.coral_blue],[.6,8.5,"sea_rock_arch",12,.74,n.mossycobble],[.76,9,"coral_arch",12,.72,n.coral_purple],[.89,8,"sea_rock_arch",12,.74,n.stone]],jungle:[[.13,14.5,"jungle_canopy",12,.84,n.jungleleaves_o],[.29,8.5,"karst_arch",13,.84,n.mossycobble],[.47,15.5,"jungle_canopy",12,.84,n.jungleleaves_o],[.65,9,"karst_arch",13,.84,n.mossycobble],[.82,14,"jungle_canopy",12,.84,n.jungleleaves_o]]}[t];if(!s)return[];let h=e.cross,a=this.hw+6.4,p=this.hw+12.2,r=p+3,c=[];for(let l=0;l<s.length;l++){let[o,f,u,d,m,g]=s[l],_=Math.round(o*i)%i;if(_<f+42||_>i-f-62)continue;let v=!1,x=1e9,y=-1e9,b=1e9,w=-1e9,T=-1e9;for(let O=-Math.ceil(f);O<=Math.ceil(f);O+=2){let P=((_+O)%i+i)%i,C=e.X[P],A=e.Z[P],S=e.H[P];if(h&&Math.hypot(C-h.x,A-h.z)<88){v=!0;break}C-r<x&&(x=C-r),C+r>y&&(y=C+r),A-r<b&&(b=A-r),A+r>w&&(w=A+r),S>T&&(T=S)}if(v)continue;let L=d;if(this.under){if(T+14.5>this.water-2)continue;L=Math.min(d,Math.max(11,Math.floor(this.water-T-4.5)))}c.push({idx:l,sMid:_,halfLen:f,kind:u,clearH:L,shade:m,proxyTile:g,pillarIn:a,pillarOut:p,minX:x,maxX:y,minZ:b,maxZ:w,cx:e.X[_],cz:e.Z[_],cy:e.H[_],tx:e.TX[_],tz:e.TZ[_]})}return c}archAt(t,e,i){let n=this._arches;if(!n||!n.length)return null;let s=this.track.N;for(let h=0;h<n.length;h++){let a=n[h];if(t<a.minX||t>a.maxX||e<a.minZ||e>a.maxZ)continue;let p=i.s-a.sMid;if(p>s*.5?p-=s:p<-s*.5&&(p+=s),Math.abs(p)<=a.halfLen)return{a,ds:p}}return null}buildBiomeArches(t,e,i,n,s,h,a){let p=this._arches;if(!p||!p.length)return;let r=this.A,c=this.track,l=c.N,o=this.noise3,f=this.noise2,u=this.st,d=[r.tc_red,r.tc_orange,r.tc_yellow,r.tc_white,r.tc_orange,r.tc_brown,r.tc_red,r.tc_lgray],m=[r.coral_pink,r.coral_blue,r.coral_yellow,r.coral_purple,r.coral_red??r.coral_pink];for(let g=0;g<p.length;g++){let _=p[g];if(t+i<_.minX||t-1>_.maxX||e+i<_.minZ||e-1>_.maxZ)continue;let v=Math.max(t-1,Math.floor(_.minX)),x=Math.min(t+i,Math.ceil(_.maxX)),y=Math.max(e-1,Math.floor(_.minZ)),b=Math.min(e+i,Math.ceil(_.maxZ)),w=_.pillarIn,T=_.pillarOut,L=_.halfLen,O=_.clearH,P=_.kind,C=this.under?this.water-2:254;for(let A=y;A<=b;A++)for(let S=v;S<=x;S++){let E=c.near(S+.5,A+.5,!1);if(E.d>T+1.6)continue;let D=E.s-_.sMid;D>l*.5?D-=l:D<-l*.5&&(D+=l);let et=2.2*o.n2(S/6.5,A/6.5)+.9*f.n2(S/3.5,A/3.5),H=Math.max(2.5,L+et*.65),pt=Math.abs(D);if(pt>H)continue;let it=Math.round(E.h),wt=ft(E.d/w,0,1),St=Math.round((3.4+1.1*o.n2(S/9,A/9))*(1-wt*wt)),nt=I(S,A,113+g*7),Wt=a>=2&&L>9?s:n;if(P==="oak_canopy"||P==="darkoak_tunnel"||P==="sakura_tunnel"||P==="jungle_canopy"){let kt=P==="oak_canopy",Ht=P==="sakura_tunnel",Dt=P==="jungle_canopy",Ot=kt?r.tree:Ht?r.cherry_log:Dt?r.jungletree:r.darkoak,Tt=kt?r.leaves:Ht?r.cherry_leaves:Dt?r.jungleleaves:r.darkoak_leaves,mt=it+O,Vt=E.lat>=0?0:4.7,Yt=f.n2(S/8.5+Vt,A/8.5-Vt),$t=((D+Vt+Yt*2.6)%11.5+11.5)%11.5<2.1;if(E.d>=w&&E.d<=w+4.2){if($t&&E.d<=w+2.8)for(let Ct=it-4;Ct<=mt+2;Ct++)n(S,Ct,A,Ct<=it+1&&Dt&&nt<.35?r.mossycobble:Ot);let jt=it+8+Math.round(o.n2(S/5.5,A/5.5)*1.8),Et=mt+4+Math.round(f.n2(S/7,A/7)*2);for(let Ct=jt;Ct<=Et;Ct++)I(S+Ct,A*3,131)<.78&&s(S,Ct,A,Tt,!0)}else if(E.d<w){let jt=Math.round(1.6*o.n2(S/7,A/7)+.8*f.n2(S/3.8,A/3.8)),Et=Math.max(it+11,mt+St+jt);$t&&E.d>this.hw*.35&&nt<.72&&Wt(S,Et+1,A,Ot);let Ct=2+($t?1:0)+(o.n2(S/5,A/5)>.25?1:0);for(let K=0;K<Ct;K++){if(!$t&&f.n2(S/5.2,A/5.2)>(kt?.42:.52)&&K===0)continue;let F=kt&&nt<.14?r.aspen_leaves:Tt;(K===0?Wt:s)(S,Et+K,A,F,!0)}if(h&&a<=2&&Et-2>=it+10.5&&nt<(Dt?.17:Ht?.13:kt?.06:.1)){let Y=Ht?r.cherry_leaves:Dt&&nt<.045&&r.glow_berries!=null?r.glow_berries:r.vine,F=Math.min(3,Math.max(1,Et-(it+10)));for(let J=1;J<=F;J++)Ht?s(S,Et-J,A,r.cherry_leaves,!0):h(S,Et-J,A,Y,I(S,A+J,137),.4,1)}}}else if(P==="mushroom_arch"){let kt=g&1?r.mush_brown:r.mush_red,Ht=it+O,Dt=E.lat>=0?.8:-.8;if(E.d>=w&&E.d<=w+3.4&&Math.abs(D-Dt)<=2.4)for(let Ot=it-4;Ot<=Ht+1;Ot++)n(S,Ot,A,r.mush_stem);else if(E.d<=w+4.8){let Ot=Math.max(it+11,Ht+St+Math.round(.8*o.n2(S/5,A/5))),Tt=Math.round(2.8*Math.max(0,1-(pt/H)**2));for(let mt=Ot;mt<=Ot+Tt+1;mt++){let Yt=mt===Ot&&pt<H-1.3&&E.d<w?nt<.12?r.shroomlight:r.mush_stem:kt;Wt(S,mt,A,Yt)}}}else if(P==="fallen_spruce_arch"){let kt=u==="meadow"?r.tree:r.pine,Ht=u==="meadow"?r.azalea_leaves:r.pine_needles,Dt=it+O,Ot=ft(E.lat*.12,-2.5,2.5)+.7*o.n2(S/6,A/6),Tt=Math.abs(D-Ot);if(E.d>=w&&E.d<=T+1.2){let mt=Dt+3+Math.round(2.2*o.n2(S/5.5,A/5.5));for(let Vt=it-5;Vt<=mt;Vt++){let Yt=I(S*3+Vt,A*5-Vt,145),Xt;Vt>=Dt-1&&Tt<=2.6?Xt=Vt===mt&&Yt<.55?r.moss:kt:Vt===mt?Xt=Yt<.55?r.moss:r.grass:Xt=Yt<.34?r.mossycobble:Yt<.62?r.stone:Yt<.84?r.dirt:r.cobble,n(S,Vt,A,Xt)}if(E.lat>0&&E.d>=w+1.5&&Tt<3.4&&nt<.42)for(let Vt=1;Vt<=3;Vt++)n(S,mt+Vt,A,Vt===3?r.moss:kt)}else if(E.d<w&&Tt<=2.6){let mt=Math.round(1.6*(1-wt*wt)),Vt=Dt+mt+1,Yt=2.35+.35*f.n2(S/5,A/5);for(let Xt=-2;Xt<=3;Xt++){if(Tt*Tt+Xt*Xt>Yt*Yt)continue;let jt=Vt+Xt;if(jt<it+11)continue;let Ct=Xt>=1&&Tt*Tt+(Xt+1)*(Xt+1)>Yt*Yt?nt<.62?r.moss:nt<.85?r.coniferous_litter:kt:kt;(Xt<0?Wt:s)(S,jt,A,Ct)}nt<.22&&s(S,Vt+3,A,Ht,!0),h&&a<=2&&nt<.14&&Vt-3>=it+10.5&&h(S,Vt-3,A,r.vine,nt,.4,1.3)}}else if(P==="glacier_arch"||P==="rock_overhang"||P==="canyon_arch"||P==="rock_arch"||P==="sandstone_arch"||P==="karst_arch"||P==="sea_rock_arch"){let kt=P==="glacier_arch",Ht=P==="canyon_arch",Dt=P==="sandstone_arch",Ot=P==="karst_arch",Tt=P==="sea_rock_arch",mt=P==="rock_arch",Vt=Math.min(C-3,it+O),Yt=Math.max(0,1-Math.pow(pt/H,2)),Xt=Math.round(2*o.n2(S/7.5,A/7.5)+1*f.n2(S/4,A/4)),$t=Et=>{if(Ht)return d[(Math.floor(Et/2)%8+8)%8];if(Dt){let K=Math.sin(Et*.42+o.n2(S/10,A/10)*1.8),Y=I(S*3+Et,A*5-Et,142);return K>.35?r.desert_sandstone:K<-.45?r.desert_stone:Y<.72?r.sandstone:r.desert_sandstone}if(kt)return u==="peaks"&&Et<it+6?I(S,Et+A,141)<.45?r.deepslate:r.stone:f.n2((S+Et)/7,(A-Et)/7)>.12?r.blue_ice:r.packed_ice;if(Tt){let K=I(S*3+Et,A*5-Et,144);return K<.14?m[Math.floor(I(S,A+Et,145)*m.length)]:K<.45?r.stone:K<.72?r.deepslate:K<.88?r.mossycobble:r.sandstone}let Ct=I(S*3+Et,A*5-Et,143);return Ot?Ct<.42?r.mossycobble:Ct<.62?r.moss:Ct<.82?r.stone:r.cobble:Ct<.34?r.mossycobble:Ct<.6?r.cobble:r.stone},jt=Et=>kt?r.snow:Ht?r.red_sand:Dt?r.desert_sand:Tt?Et<.35?r.sand:r.moss:Ot?Et<.55?r.moss:r.grass:mt?u==="cherry"?Et<.45?r.moss:r.grass:Et<.42?r.moss:r.grass:Et<.4?r.coniferous_litter:r.grass;if(E.d>=w&&E.d<=T+1.2){let Et=Math.min(C,Vt+4+Math.round(Yt*3.5)+Xt);for(let Ct=it-5;Ct<=Et;Ct++)Ct>it+2&&Ct<Vt-1&&Yt<.18&&I(S+Ct,A,146)<.35||n(S,Ct,A,Ct===Et?jt(nt):$t(Ct));if(Tt&&h&&a<=2&&r.bubbles!=null&&pt<1.1&&Math.abs(E.d-(w+.7))<.75)for(let Ct=it+1;Ct<C-2;Ct+=3)h(S,Ct,A,r.bubbles,nt,.44,1.8)}else if(E.d<w){let Et=Math.min(C-2,Math.max(it+11,Vt+St+Math.max(0,Math.round(o.n2(S/8.5,A/8.5))))),Ct=2+Math.round(Yt*4+Math.max(0,f.n2(S/6,A/6))),K=Math.min(C,Et+Ct);for(let Y=Et;Y<=K;Y++){let F=Y===K?jt(nt):$t(Y);(Y===Et?Wt:s)(S,Y,A,F)}if(kt&&nt<.1&&Et-1>=it+11)Wt(S,Et-1,A,r.blue_ice);else if(Ot){if(nt<.35&&s(S,K+1,A,r.jungleleaves,!0),h&&a<=2&&nt<.24&&Et-2>=it+10.5){let Y=Math.min(3,Math.max(1,Et-(it+10)));for(let F=1;F<=Y;F++)h(S,Et-F,A,r.vine,I(S,A+F,148),.42,1)}}else mt?(u==="cherry"&&nt<.44?s(S,K+1,A,r.cherry_leaves,!0):u!=="cherry"&&nt<.28&&s(S,K+1,A,nt<.14?r.azalea_leaves:r.leaves,!0),h&&a<=2&&nt<.12&&Et-2>=it+10.5&&h(S,Et-1,A,r.vine,nt,.4,1.2)):P==="rock_overhang"&&nt<.28?s(S,K+1,A,r.pine_needles,!0):Tt&&h&&a<=2&&K+1<=C&&nt<.16&&h(S,K+1,A,nt<.08&&r.sea_pickle!=null?r.sea_pickle:r.p_kelp,nt,.44,.95)}}else if(P==="coral_arch"){let kt=Math.min(C-3,it+O),Ht=Math.max(0,1-Math.pow(pt/H,2)),Dt=Ot=>{let Tt=Math.floor(I(Math.floor(S/3),Math.floor((A+Ot)/3),161)*m.length);return I(S+Ot,A,162)<.16?r.moss:m[Tt]};if(E.d>=w&&E.d<=T+1){let Ot=Math.min(C,kt+3+Math.round(Ht*2));for(let Tt=it-5;Tt<=Ot;Tt++)n(S,Tt,A,Dt(Tt));if(h&&a<=2&&r.bubbles!=null&&pt<1.1&&Math.abs(E.d-(w+.8))<.75)for(let Tt=it+1;Tt<C-2;Tt+=3)h(S,Tt,A,r.bubbles,nt,.44,1.8)}else if(E.d<w){let Ot=Math.min(C-2,Math.max(it+11,kt+Math.round(2.6*(1-wt*wt)+.8*o.n2(S/6,A/6)))),Tt=Math.min(C,Ot+2+Math.round(Ht*2));for(let mt=Ot;mt<=Tt;mt++)Wt(S,mt,A,Dt(mt));if(h&&a<=2&&Tt+1<=C&&nt<.22){let mt=nt<.11&&r.sea_pickle!=null?r.sea_pickle:nt<.16?r.p_coral_a:r.p_coral_b;h(S,Tt+1,A,mt,nt,.45,.95)}}}}}}emitArchProxies(t,e,i,n){let s=this._arches;if(!(!s||!s.length))for(let h=0;h<s.length;h++){let a=s[h];if(a.cx<t||a.cx>=t+i||a.cz<e||a.cz>=e+i)continue;let p=-a.tz,r=a.tx,c=a.cx-t,l=a.cz-e,o=a.cy-2,f=Math.min(this.under?this.water-2:254,a.cy+a.clearH+4),u=(a.pillarIn+a.pillarOut)*.5,d=Math.max(2.5,Math.min(5.5,a.halfLen*.6)),m=a.proxyTile,g=c-p*u,_=l-r*u,v=c+p*u,x=l+r*u;n.boxNoBottom(g-d,o,_-d,g+d,f,_+d,m,.88,t,e),n.boxNoBottom(v-d,o,x-d,v+d,f,x+d,m,.88,t,e);let y=Math.min(g,v)-d*.7,b=Math.max(g,v)+d*.7,w=Math.min(_,x)-d*.7,T=Math.max(_,x)+d*.7;n.boxNoBottom(y,Math.max(o+10,f-3.5),w,b,f,T,m,.92,t,e)}}buildStreet(t,e,i,n){let s=this.A,h=this.noise3,a=this.noise2,p=this.B.tunnel;for(let r=e-1;r<=e+i;r++)for(let c=t-1;c<=t+i;c++){let l=this.track.near(c+.5,r+.5,!1),o=this.runoff(c+.5,r+.5);if(l.d>o+6.5)continue;let f=this.inTunnel(l.s),u=l.h,d=I(c,r,71);if(f){let m=p?Math.min(l.s-p[0],p[1]-l.s):99,g=2.6*a.n2(c/6.5,r/6.5);if(m+g<0&&l.d<o+1)continue;let _=Math.round(2*h.n2(c/7,r/7)+.9*a.n2(c/3.8,r/3.8)),v=Math.round(u)+Math.max(10,11+_)+Math.round((l.d/(o+6.5))**2*-3),x=T=>{let L=I(c*3+T,r*5-T,72),O=I(c,r*7+T,73);return L<.2?s.cobble:O<.14?s.mossycobble:O<.26?s.gravel:s.stone},y=o+.6;if(l.d>=y)for(let T=Math.floor(u)-1;T<=v+2;T++)n(c,T,r,x(T));let b=a.fbm(c/19+4.3,r/19-2.7,2)+.25*h.n2(c/6.5,r/6.5);if(m>14&&l.d<this.hw*.68&&b>.34)d<.24&&n(c,v+1,r,s.mossycobble);else{n(c,v,r,x(v));let T=2+Math.floor(d*3);for(let L=v+1;L<=v+T;L++)n(c,L,r,x(L));d>.48&&l.d>1.8&&n(c,v+T+1,r,d>.82?s.leaves:s.grass,d>.82)}continue}}}trunkAt(t,e){let i=this.treeGrid,n=Math.floor(t/i),s=Math.floor(e/i),h=this.treeAtCell(n,s);if(!h||h.type==="bush"||h.type==="glow"||h.type==="kelp_grove"||h.type==="wildlife_turtle"||h.type==="wildlife_dolphin"||h.type==="wildlife_fish")return null;if(h.hs)return Math.abs(t-h.x)<=h.hs&&Math.abs(e-h.z)<=h.hs?h:null;let a=h.type==="giant"||h.type==="darkoak"||h.type==="dripstone_col"||h.type==="pillar"&&h.r>.55||h.type==="spire"||h.type==="spike"||h.type==="coral"||h.type==="stalagmite"||h.type==="sculk_spire"||h.type==="obsidian_spire"||h.type==="rock_stack_ocean"?2:1,p=h.type==="spire"||h.type==="spike"||h.type==="coral"||h.type==="stalagmite"||h.type==="dripstone_col"||h.type==="sculk_spire"||h.type==="obsidian_spire"||h.type==="rock_stack_ocean"?-1:0;return t>=h.x+p&&t<h.x+p+a+(p?1:0)&&e>=h.z+p&&e<h.z+p+a+(p?1:0)?h:null}surface(t,e,i){let n=this.track.near(t,e);i.d=n.d,i.s=n.s,i.lat=n.lat;let s=n.d>=this.hw-.14&&n.d<=this.hw+1.24&&(n.lat>=0?this.track.kerbP[n.i]:this.track.kerbM[n.i])===1;if(i.kerb=s?1:0,n.d<this.flat&&n.d<this.runoff(t,e))return i.path=n.d<=this.hw,i.y=n.h+(s?.12:i.path?this.roadY:0),i.fluid=0,i.smooth=!0,i.grip=i.path?1:s?.9:Math.max(.84,this.B.offGrip),i.drag=i.path?0:s?.04:this.B.offDrag*.3,i;let h=this.column(Math.floor(t),Math.floor(e));i.y=h.h,i.path=!1,i.fluid=h.fluid,i.smooth=!!h.smooth;let a=this.A,p=this.B.offGrip,r=this.B.offDrag;return h.top===a.ice?(p=.22,r=.05):h.top===a.stone||h.top===a.basalt_top?(p=.8,r=.15):h.top===a.nether_sand&&(p=.5,r=1.4),i.grip=p,i.drag=r,i}obstacle(t,e,i){let n=Math.floor(t),s=Math.floor(e),h=this.track.near(t,e);if(h.d<this.flat&&h.d<this.runoff(t,e))return null;if(this.st==="shore"&&this.inTunnel(h.s)&&h.d<this.runoff(t,e)+6)return h.h+2;let a=this.archAt(t,e,h);if(a&&h.d>=a.a.pillarIn&&h.d<=a.a.pillarOut&&i<h.h+a.a.clearH+4)return h.h+a.a.clearH+4;let p=this.column(n,s);if(p.h>i+1.1)return p.h;let r=this.decorAt(n,s);if(r&&i+.5>r.y&&i<r.y+r.top)return r.y+r.top;let c=this.structGrid,l=this.structAt(Math.floor(t/c),Math.floor(e/c));if(l){let f=n-l.x,u=s-l.z,d=Math.floor(i+.4)-l.y;if(l.vox.has(Ze(f,d,u))||l.vox.has(Ze(f,d+1,u)))return i+1}let o=this.trunkAt(n,s);if(o){let f=o.type==="cactus"?o.y+2+Math.floor(o.r*3):o.hs?o.y+o.tall+6+(o.base||0):o.y+40;if(i+.5>o.y&&i<f)return f}return null}ceiling(t,e){let i=this.track;if(this.isCave){let s=i.near(t,e,!1),h=this.caveProfile(s.s,s.lat),a=h.halfW;if(s.d<=a+5){let p=ft(s.d/a,0,1),r=Math.round(s.h),c=Math.round(h.ceilH-(h.ceilH-16)*Math.pow(p,1.85)+4.6*this.noise3.fbm(t/22,e/22,2)+1.9*this.noise2.n2(t/7.5,e/7.5)),l=r+Math.max(16,c),o=h.sub,f=s.d<this.hw+3?r+15:r+12;if(o==="ancient_city"||o==="ancient_viaducts"){let u=this.noise2.fbm(t/32+4.7,e/32-8.3,2)+.3*this.noise3.n2(t/11,e/11);u>.44&&(l=Math.min(l,Math.max(f+1,l-Math.round(ft((u-.44)*26,2,11)))))}else if(o==="dripstone_cathedral"||o==="lava_dripstone"){let u=this.noise2.fbm(t/34-5.1,e/34+3.8,2)+.28*this.noise3.n2(t/10,e/10);u>.44&&(l=Math.min(l,Math.max(f+2,l-Math.round(ft((u-.44)*24,2,10)))))}else if(o==="lush_river"||o==="lush_waterfall"){let u=this.noise2.fbm(t/28+3.4,e/28-6.1,2)+.25*this.noise3.n2(t/9,e/9);u>.36&&(l=Math.min(l,Math.max(f+2,l-Math.round(ft((u-.36)*18,1,6)))))}else if(o==="amethyst_geode"){let u=Math.abs(this.noise2.fbm((t+e*.35)/26+4.1,(e-t*.35)/26-2.9,2));u<.11&&(l=Math.min(l,Math.max(f+1,l-Math.min(5,Math.max(1,Math.round((.11-u)*42))))))}return l-.5}return null}if(this.st==="nether"){let s=i.near(t,e,!1);if(s.d<=86){let h=ft(s.d/86,0,1),a=Math.round(s.h),p=4.5*this.noise3.n2(t/32,e/32)+2.2*this.noise2.n2(t/11,e/11),r=a+Math.round(58+p-14*h*h),c=this.netherZone(s.s);if(s.d<=this.hw+16)if(c==="crimson"||c==="warped"){let o=Math.floor(s.s/92);((s.s+I(o,19,93)*18)%92+92)%92<8.5&&(r=Math.min(r,a+16))}else{let l=c==="fortress"?106:98,o=Math.floor(s.s/l);((s.s+I(o,23,94)*20)%l+l)%l<10&&(r=Math.min(r,a+16))}return r-.5}return null}if(this.st==="shore"&&this.B.tunnel){let s=i.near(t,e,!1),h=this.runoff(t,e);if(this.inTunnel(s.s)&&s.d<=h+6.5){let a=Math.round(2*this.noise3.n2(t/7,e/7)+.9*this.noise2.n2(t/3.8,e/3.8));return Math.round(s.h)+Math.max(10,11+a)+Math.round((s.d/(h+6.5))**2*-3)-.5}}if(this._arches&&this._arches.length){let s=i.near(t,e,!1),h=this.archAt(t,e,s);if(h&&s.d<=h.a.pillarOut)return Math.round(s.h)+h.a.clearH-.5}let n=i.cross;if(n&&Math.abs(t-n.x)<60&&Math.abs(e-n.z)<60){if(i.hint!=null){let h=i.N,a=Math.min(Math.abs(i.hint-n.iLow),h-Math.abs(i.hint-n.iLow));if(Math.min(Math.abs(i.hint-n.iUp),h-Math.abs(i.hint-n.iUp))<a)return null}if(i._nearWin(t,e,n.iLow,i.qa).d<=n.R+1.5){let h=i._nearWin(t,e,n.iUp,i.qb);if(h.d<=this.hw+1.6)return Math.floor(h.h-.35)-2}}return null}sunOcclusion(t,e,i,n){if(this.isCave)return 1;let s=0,h=this.track;if(this.st==="nether")return .62;if(this.st==="shore"&&this.B.tunnel){let p=h.near(t,i,!1),r=this.B.tunnel;if(p.d<=this.runoff(t,i)+6&&p.s>=r[0]-4&&p.s<=r[1]+4&&(s=j(r[0]-4,r[0]+4,p.s)*(1-j(r[1]-4,r[1]+4,p.s)),s>=.99))return 1}let a=h.cross;if(a&&Math.abs(t-a.x)<60&&Math.abs(i-a.z)<60&&h._nearWin(t,i,a.iLow,h.qa).d<=a.R+2){let r=h._nearWin(t,i,a.iUp,h.qb);r.d<=this.hw+2.5&&e<r.h-2&&(s=Math.max(s,.88))}if(this._arches&&this._arches.length){let p=h.near(t,i,!1),r=this.archAt(t,i,p);if(r&&p.d<=r.a.pillarOut&&e<p.h+r.a.clearH+1.5){let c=j(0,Math.min(2.8,r.a.halfLen*.5),r.a.halfLen-Math.abs(r.ds));s=Math.max(s,r.a.shade*(.45+.55*c))}}if(n){let p=Array.isArray(n)?n[0]:n.x,r=Array.isArray(n)?n[1]:n.y,c=Array.isArray(n)?n[2]:n.z,l=Math.hypot(p,r,c);if(l>1e-5&&(p/=l,r/=l,c/=l),r<=.02)return 1;let o=this.treeGrid,f=[10,26,62,135];for(let u=0;u<4;u++){let d=f[u],m=t+p*d,g=e+r*d,_=i+c*d,v=this.column(Math.floor(m),Math.floor(_));if(v.h>g-1.5&&(s=Math.max(s,ft((v.h-g+1.5)*.35,0,1)),s>=.99))return 1;if(u<2&&s<.78){let x=this.treeAtCell(Math.floor(m/o),Math.floor(_/o));if(x){let y=this.treeProxy(x);if(y){let b=(y.rad+1.3)*(y.rad+1.3),w=m-x.x,T=_-x.z;w*w+T*T<=b&&g>=x.y+y.y0-1.2&&g<=x.y+y.y1+1.2&&(s=Math.max(s,.76))}}}}}return this.under&&(s=Math.max(s,.28)),ft(s,0,1)}update(t,e,i,n,s=1,h=null){this.backdropMesh&&Math.hypot(t-this._backdropX,e-this._backdropZ)>4&&(this._backdropX=t,this._backdropZ=e,this.backdropMesh.position.x=t,this.backdropMesh.position.z=e,this.backdropMesh.updateMatrix());let a=!1;if(this._prevCx!==null){let P=t-this._prevCx,C=e-this._prevCz,A=Math.hypot(P,C);if(A>.15&&A<60){let S=P/A,E=C/A;this._fwdX=this._fwdX*.68+S*.32,this._fwdZ=this._fwdZ*.68+E*.32;let D=Math.hypot(this._fwdX,this._fwdZ)||1;this._fwdX/=D,this._fwdZ/=D,a=!0}}this._prevCx=t,this._prevCz=e;let p=this._fwdX,r=this._fwdZ,c=Math.hypot(t-this._lastUpdateX,e-this._lastUpdateZ),l=this.want&&n===this._lastUpdateRange&&s===this._lastUpdateDetail;if(i<20&&l&&c<2){if(this._uploadQueue.length>0&&(this._drainUploads(this.uploadBudgetMs,this.maxUploadsPerFrame),this._updateShadowCasters(t,e)),this._uploadQueue.length===0&&this.inflight.size===0&&this._lastPending===0)return 0;if(this.pool&&this.pool.ok){let P=this._uploadQueue.length+this.inflight.size;return this._lastPending=P,P}}this._lastUpdateX=t,this._lastUpdateZ=e,this._lastUpdateRange=n,this._lastUpdateDetail=s;let o=this._lookPath;if(o.length=0,o.push([t,e]),h&&h.length)for(let P=0;P<h.length;P++)o.push(h[P]);let f=this.track,u=f.near(t,e,!1);if(u.d<90){let P=f.N,C=u.i,A=p*f.TX[C]+r*f.TZ[C]>=-.15?1:-1,S=[55,130,220,320,420];for(let E=0;E<S.length;E++){let D=((C+A*S[E])%P+P)%P;o.push([f.X[D],f.Z[D]])}}else a&&(o.push([t+p*90,e+r*90]),o.push([t+p*210,e+r*210]),o.push([t+p*340,e+r*340]));let d=this._want;d.clear(),this.want=d;let m=512,g=Math.floor((t-n)/m),_=Math.floor((t+n)/m),v=Math.floor((e-n)/m),x=Math.floor((e+n)/m),y=(P,C,A)=>{let S=A*.5,E=P+S,D=C+S,et=Math.max(0,Math.abs(t-E)-S),H=Math.max(0,Math.abs(e-D)-S),pt=Math.hypot(et,H);if(pt>n)return;let it=pt;for(let $t=0;$t+1<o.length;$t++){let jt=o[$t][0],Et=o[$t][1],Ct=o[$t+1][0]-jt,K=o[$t+1][1]-Et,Y=Ct*Ct+K*K,F=Y>1?ft(((E-jt)*Ct+(D-Et)*K)/Y,0,1):0,J=Math.max(0,Math.abs(jt+Ct*F-E)-S),X=Math.max(0,Math.abs(Et+K*F-D)-S),at=Math.hypot(J,X);at<it&&(it=at)}let wt=Math.min(pt,it*1.25),St=A/ae,nt=St>=16?1.48:St>=8?1.24:St>=4?1.08:.9,Wt=f.near(E,D,!1),kt=Wt.d>1e8?1e9:Math.max(0,Wt.d-A*.71),Ht=this.noCorridor||St>=16||kt<(St>=8?A*3.8+180:St>=4?A*2.8+90:A*2.2+45);if(St>1&&wt<A*nt*s&&Ht){y(P,C,S),y(P+S,C,S),y(P,C+S,S),y(P+S,C+S,S);return}let Dt=E-t,Ot=D-e,Tt=Math.hypot(Dt,Ot)||1,mt=(Dt*p+Ot*r)/Tt,Vt=mt>.35?.55:mt>-.15?.95:1.55,Yt=mt<-.25&&pt>64?190:0,Xt=Math.min(pt*Vt,it*.55)+Yt+St*4.5;d.set(P+","+C+","+St,{ox:P,oz:C,S:St,dist:Xt})};for(let P=g;P<=_;P++)for(let C=v;C<=x;C++)y(P*m,C*m,m);let b=i>=20?i*.65:this.uploadBudgetMs,w=i>=20?28:this.maxUploadsPerFrame;this._drainUploads(b,w);let T=this._todo;T.length=0;for(let[P,C]of d)this.tiles.has(P)||T.push([P,C]);T.sort((P,C)=>P[1].dist-C[1].dist);let L;if(this.pool&&this.pool.ok){if(typeof this.pool.syncQueue=="function")this.pool.syncQueue(this,T);else for(let[P,C]of T)if(!this.inflight.has(P)){if(!this.pool.request(this,P,C.ox,C.oz,C.S))break;this.inflight.add(P)}L=T.length+this._uploadQueue.length}else{let P=performance.now(),C=0;for(let[A,S]of T){if(C>0&&performance.now()-P>i)break;this.tiles.set(A,this.buildTile(S.ox,S.oz,S.S)),C++}L=T.length-C}let O=T.length;for(let[P,C]of this.tiles){if(d.has(P))continue;let A=C.ox,S=C.oz,E=C.S*ae,D=!0;for(let et=0;et<O;et++){let H=T[et][1];if(H.ox<A+E&&H.ox+H.S*ae>A&&H.oz<S+E&&H.oz+H.S*ae>S){D=!1;break}}D&&(this.disposeTile(C),this.tiles.delete(P))}return this._updateShadowCasters(t,e),this._lastPending=L,L}_updateShadowCasters(t,e){let i=qt.uShadowCenter&&qt.uShadowCenter.value,n=qt.uShadowRadius&&qt.uShadowRadius.value>20?qt.uShadowRadius.value:185,s=i?i.x:t+this._fwdX*65,h=i?i.z:e+this._fwdZ*65;for(let a of this.tiles.values()){let p=a.S*ae*.5,r=a.ox+p,c=a.oz+p,l=p*1.45+14,o=n+l,f=r-s,u=c-h,d=a.S<=2&&f*f+u*u<=o*o,m=a.meshes;for(let g=0;g<m.length;g++){let _=m[g];_.userData&&_.userData.canCast&&(_.castShadow=d)}}}getStats(){let t={1:0,2:0,4:0,8:0,16:0},e=0,i=0;for(let n of this.tiles.values()){t[n.S]=(t[n.S]||0)+1;for(let s=0;s<n.meshes.length;s++)i++,n.meshes[s].castShadow&&e++}return{tiles:this.tiles.size,inflight:this.inflight.size,uploadQueue:this._uploadQueue.length,lods:t,shadowCasters:e,totalMeshes:i}}disposeTile(t){for(let e of t.meshes)this.group.remove(e),e.geometry.dispose()}_drainUploads(t=this.uploadBudgetMs,e=this.maxUploadsPerFrame){let i=this._uploadQueue;if(!i.length)return 0;let n=this.want,s=this.tiles,h=0;for(let c=0;c<i.length;c++){let l=i[c];!s.has(l.k)&&(!n||n.has(l.k))&&(i[h++]=l)}if(i.length=h,!h)return 0;h>1&&n&&i.sort((c,l)=>{let o=n.get(c.k),f=n.get(l.k);return(o?o.dist:1e9)-(f?f.dist:1e9)});let a=performance.now(),p=0,r=0;for(;r<i.length&&p<e&&!(p>0&&performance.now()-a>t);){let c=i[r++];s.has(c.k)||n&&!n.has(c.k)||(s.set(c.k,this.meshesFrom(c.parts,c.ox,c.oz,c.S)),p++)}return r>0&&i.splice(0,r),p}receive(t,e,i,n,s){this.inflight.delete(t),!(this.tiles.has(t)||this.want&&!this.want.has(t))&&(this._uploadQueue.push({k:t,ox:e,oz:i,S:n,parts:s}),this._preloadCb&&this._preloadCb())}preloadTrackTiles(t=null,e={},i,n){let s=performance.now(),h=typeof t=="function"?t:null,a=e&&typeof e=="object"?e:{},p=null,r=null;typeof t=="number"&&typeof e=="number"?(p=t,r=e,a={range:i,detail:n}):t&&typeof t=="object"&&(a=t);let c=this.track,l=c.N,o=a.range??720,f=a.detail??1,u=a.lookDist??680,d=a.timeoutMs??2e3,m=a.startS??l-30,g=(Math.round(m)%l+l)%l,_=p??c.X[g],v=r??c.Z[g],x=[];for(let T=32;T<=u;T+=44){let L=(g+T)%l;x.push([c.X[L],c.Z[L]])}this.update(_,v,22,o,f,x);let y=this.want?this.want.size:0,b=()=>{if(!this.want)return 0;let T=0;for(let L of this.want.keys())this.tiles.has(L)&&T++;return T},w=b();return h&&h(w,y),w>=y||y===0?Promise.resolve({done:w,total:y,ms:performance.now()-s}):new Promise(T=>{let L=!1,O=()=>{if(L)return;L=!0,this._preloadCb=null,this._drainUploads(32,96);let C=b();h&&h(C,y),T({done:C,total:y,ms:performance.now()-s})},P=()=>{if(L)return;this.update(_,v,22,o,f,x);let C=b();if(h&&h(C,y),C>=y||performance.now()-s>=d){O();return}typeof requestAnimationFrame=="function"?requestAnimationFrame(P):setTimeout(P,6)};this._preloadCb=()=>{if(L)return;if(this._drainUploads(10,16),this.pool&&this.pool.ok&&this.want){for(let[A,S]of this.want)if(!(this.tiles.has(A)||this.inflight.has(A))){if(!this.pool.request(this,A,S.ox,S.oz,S.S))break;this.inflight.add(A)}}let C=b();h&&h(C,y),C>=y&&O()},P()})}buildTile(t,e,i){return this.meshesFrom(this.buildTileData(t,e,i),t,e,i)}meshesFrom(t,e,i,n){let s=[];for(let h of t){let a=new Ae(Oe.toGeometry(h.a),this.mats[h.kind]);a.position.set(e,0,i),a.userData.canCast=!!h.cast,a.castShadow=!!h.cast,a.receiveShadow=h.kind!=="lava",a.matrixAutoUpdate=!1,a.updateMatrix(),this.group.add(a),s.push(a)}return{meshes:s,S:n,ox:e,oz:i}}buildTileData(t,e,i){let n=this.A,s=ae,h=s+2,a=s+1,p=this._tileBufs,{hg:r,top:c,sideTop:l,sub:o,deep:f,fl:u,sm:d,band:m,dd:g,ch:_,fmask:v,tmask:x,hillSh:y}=p,b=!1,w=i>1?i>>1:0,T=i>=4?i>>2:0,L=this.hw+i*.85+1.4,O=this.B.base+12;for(let K=0;K<h;K++)for(let Y=0;Y<h;Y++){let F=t+(Y-1)*i+w,J=e+(K-1)*i+w,X=this.column(F,J),at=K*h+Y,rt=X.h,$=X.top,z=X.sideTop,tt=X.sub;if(i>=2&&!X.smooth&&X.d<L){let U=this.track.near(F+.5,J+.5,!1);U.d<L&&rt>U.h-.18&&(rt=Math.min(rt,U.h-.18))}else if(i>=4&&!X.smooth&&!X.fluid&&X.d>L+10&&rt>O){let U=this.terrainRaw(F+T,J+T,X.d,X.s),k=this.terrainRaw(F-T,J+T,X.d,X.s),R=U>k?U>rt?U:rt:k>rt?k:rt;R>rt+1.2&&(rt=Math.round(rt*.35+R*.65),(this.st==="peaks"&&rt>this.B.base+55||this.st==="taiga"&&rt>this.B.base+95||(this.st==="cherry"||this.st==="meadow")&&rt>this.B.base+110)&&($=n.snow,z=n.snow_side))}r[at]=rt,c[at]=$,l[at]=z,o[at]=tt,f[at]=X.deep,u[at]=X.fluid,d[at]=X.smooth,m[at]=X.band,g[at]=X.d,X.smooth&&(b=!0)}for(let K=1;K<=s;K++)for(let Y=1;Y<=s;Y++){let F=K*h+Y;if(d[F]||c[F]===n.ice||u[F])continue;let J=r[F];Math.max(Math.abs(J-r[F-1]),Math.abs(J-r[F+1]),Math.abs(J-r[F-h]),Math.abs(J-r[F+h]))/i>=2.5&&c[F]!==n.snow&&(c[F]=this.cliff,l[F]=this.cliff,o[F]=this.cliff)}if(b)for(let K=0;K<a;K++)for(let Y=0;Y<a;Y++){let F=this.track.near(t+Y*i,e+K*i,!1);_[K*a+Y]=F.d<1e8?F.h:0}let P=this.st!=="nether",C=this._geoSolid;C.reset(P);let A=this._geoCeil;A.reset(P);let S=this._geoPlant;S.reset(P);let E=this._geoWater;E.reset(!1);let D=this._geoLava;D.reset(!1);let et=this.aoStrength,H=[1,1-.16*et,1-.3*et,Math.max(.54,1-.44*et)],pt=[1,1-.1*et,1-.2*et,Math.max(.66,1-.3*et)],it=this._faceShade,wt=[n.tc_orange,n.tc_white,n.tc_red,n.tc_yellow,n.tc_orange,n.tc_brown,n.tc_lgray,n.tc_red],St=i>=8?Math.max(6,i*.75):4,nt=!1,Wt=!1,kt=!1;v.fill(0),x.fill(0);let Ht=[1,.9,.8,.71];if(i>=4&&!this.isCave){let K=Math.round(this._sunStepX),Y=Math.round(this._sunStepZ),F=Math.round(this._sunStepX*2.5),J=Math.round(this._sunStepZ*2.5),X=Math.round(this._sunStepX*5),at=Math.round(this._sunStepZ*5),rt=i*this._sunTan*.95,$=i*2.5*this._sunTan*.95,z=i*5*this._sunTan*.95;for(let tt=1;tt<=s;tt++)for(let U=1;U<=s;U++){let k=tt*h+U,R=r[k];if(d[k]||u[k]){y[(tt-1)*s+(U-1)]=0;continue}let N=0,V=ft(U+K,0,h-1),B=ft(tt+Y,0,h-1),Z=r[B*h+V]-(R+rt);Z>0&&(N+=Z/(i*.75+2.5));let G=ft(U+F,0,h-1),q=ft(tt+J,0,h-1),dt=r[q*h+G]-(R+$);dt>0&&(N+=dt/(i*1.4+4)*.85);let gt=ft(U+X,0,h-1),bt=ft(tt+at,0,h-1),st=r[bt*h+gt]-(R+z);st>0&&(N+=st/(i*2.4+6)*.7);let vt=N>1.35?3:N>.65?2:N>.2?1:0;y[(tt-1)*s+(U-1)]=vt}}else y.fill(0);let Dt=Math.max(.55,.55*i);for(let K=1;K<=s;K++)for(let Y=1;Y<=s;Y++){let F=K*h+Y,J=r[F],X=(Y-1)*i,at=(K-1)*i,rt=X+i,$=at+i,z=t+X,tt=e+at,U=0,k=0,R=0,N=0;if(d[F]){U=_[(K-1)*a+Y-1],k=_[(K-1)*a+Y],R=_[K*a+Y],N=_[K*a+Y-1],Math.abs(U-J)>Dt&&(U=J),Math.abs(k-J)>Dt&&(k=J),Math.abs(R-J)>Dt&&(R=J),Math.abs(N-J)>Dt&&(N=J);let V=g[F]<this.hw-.15?.08:g[F]<this.hw+1.15?.035:0;V>0&&(U-=V,k-=V,R-=V,N-=V),C.topH(X,at,rt,$,U,k,R,N,c[F],z,tt)}else if(i>=8)x[(K-1)*s+(Y-1)]=1,kt=!0;else{let V=J+.5,B=r[F-1]>V?1:0,Z=r[F+1]>V?1:0,G=r[F-h]>V?1:0,q=r[F+h]>V?1:0,dt=r[F-h-1]>V?1:0,gt=r[F-h+1]>V?1:0,bt=r[F+h+1]>V?1:0,st=r[F+h-1]>V?1:0;B|Z|G|q|dt|gt|bt|st?C.top(X,at,rt,$,J,c[F],H[B&&G?3:B+G+dt],H[Z&&G?3:Z+G+gt],H[Z&&q?3:Z+q+bt],H[B&&q?3:B+q+st],z,tt):(x[(K-1)*s+(Y-1)]=1,kt=!0)}for(let V=0;V<4;V++){let B=V===0?1:V===1?-1:0,Z=V===2?1:V===3?-1:0,G=(K+Z)*h+Y+B,q=r[G],dt=J,gt=!1;if(d[F])if(d[G]){if(J-q<=.45)continue;dt=J,q=q-.6,gt=!0}else dt=Math.min(V===0?k:V===1?U:V===2?N:U,V===0?R:V===1?N:V===2?R:k);else d[G]&&(q-=.4);let bt=Y+B===0||Y+B===h-1||K+Z===0||K+Z===h-1;if(bt&&(q=Math.min(q,dt)-St),q>=dt-(i>=8&&!bt?.75:.001))continue;let st=dt,vt=it[V];if(gt){C.side(V,X,at,rt,$,q,st,this.st==="nether"?n.basalt:n.stone,vt*.86,z,tt,vt*.84,vt,vt,vt*.84);continue}if(i>=8){let It=st-q,Ut=(.96+.06*I(z,tt,53))*Ht[y[(K-1)*s+(Y-1)]],At=vt*.82*Ut,Nt=Math.min(1,vt*1.01*Ut);if(m[F]&&It>=6){let xt=Math.floor((q+st)*.5),zt=wt[(Math.floor(st/3)%8+8)%8],ue=wt[(Math.floor(xt/3)%8+8)%8];C.side(V,X,at,rt,$,xt,st,zt,At,z,tt,At,Nt,Nt,At),C.side(V,X,at,rt,$,q,xt,ue,At*.94,z,tt,At*.94,At,At,At*.94)}else if(It>=4&&l[F]!==o[F]){let xt=Math.max(q,st-2);C.side(V,X,at,rt,$,xt,st,l[F],Nt*.95,z,tt,Nt*.95,Nt,Nt,Nt*.95),C.side(V,X,at,rt,$,q,xt,o[F],At,z,tt,At,Nt*.95,Nt*.95,At)}else C.side(V,X,at,rt,$,q,st,It<=2?l[F]:m[F]?n.tc_orange:o[F],At,z,tt,At,Nt,Nt,At);continue}let lt=V<2?0:V===2?-1:1,Pt=V<2?V===0?1:-1:0,Rt=r[(K+Z-Pt)*h+Y+B-lt],yt=r[(K+Z+Pt)*h+Y+B+lt],_t=i>=4?vt*Ht[y[(K-1)*s+(Y-1)]]:vt,ct=Rt>st-.5?1:0,Mt=yt>st-.5?1:0,ht=_t*(ct?H[1]:1),ut=_t*(Mt?H[1]:1),Gt=(It,Ut,At)=>{if(Ut-It<=.001)return;let Nt=It<=q+.01,xt=Nt?_t*H[Rt>It+.4?2:1]:_t*(Rt>It+.4?H[1]:1),zt=Nt?_t*H[yt>It+.4?2:1]:_t*(yt>It+.4?H[1]:1),ue=Ut>=st-.01?ht:_t*(Rt>Ut-.4?H[1]:1),be=Ut>=st-.01?ut:_t*(yt>Ut-.4?H[1]:1);C.side(V,X,at,rt,$,It,Ut,At,xt,z,tt,xt,ue,be,zt)};if(i>=4)if(m[F]&&st-q>=4){Gt(Math.max(q,st-1.5),st,l[F]);let It=Math.max(2,Math.floor((st-q)/3));for(let Ut=Math.floor(st-1.5);Ut>q;Ut-=It){let At=Math.max(q,Ut-It);Gt(At,Ut,wt[(Math.floor(Ut/2)%8+8)%8])}}else st-q>=3&&l[F]!==o[F]?(Gt(Math.max(q,st-1.5),st,l[F]),Gt(q,Math.max(q,st-1.5),o[F])):Gt(q,st,st-q<=1.5?l[F]:m[F]?n.tc_orange:o[F]);else if(m[F]){Gt(Math.max(q,st-1),st,l[F]);for(let It=Math.floor(st)-1;It>=Math.floor(q);It-=1){let Ut=Math.max(q,It),At=Math.min(st-1,It+1);if(At>Ut){let Nt=this.st==="badlands"&&I(z,tt+It*11,79)<.03?n.coral_yellow:wt[(Math.floor(It/2)%8+8)%8];Gt(Ut,At,Nt)}}}else Gt(Math.max(q,st-1),st,l[F]),Gt(Math.max(q,st-4),st-1,o[F]),Gt(q,st-4,f[F])}if(u[F]===1&&this.water>J){let V=this.water-J>=14&&this.water-r[F-1]>=14&&this.water-r[F+1]>=14&&this.water-r[F-h]>=14&&this.water-r[F+h]>=14;v[(K-1)*s+(Y-1)]=V?1:3,nt=!0}else u[F]===2&&this.lava>J&&(v[(K-1)*s+(Y-1)]=2,Wt=!0);if(i===1&&(!u[F]||u[F]===1&&this.st==="shore")&&!d[F]){let V=this.plantFor(z,tt,c[F],J);if(V>=0)if(V===n.pointed_dripstone_up){let B=1.2+I(z,tt,79)*1.9;S.crossScaled(X+.5,J,at+.5,V,I(z,tt,77),.48,B,.84,1)}else if(V===n.amethyst_cluster){let B=.95+I(z,tt,79)*.85;S.crossScaled(X+.5,J,at+.5,V,I(z,tt,77),.46,B,.9,1)}else S.cross(X+.5,J,at+.5,V,I(z,tt,77));else if(V===-2){let B=3+Math.floor(I(z,tt,78)*5);for(let Z=0;Z<B;Z++)S.cross(X+.5,J+Z,at+.5,n.p_papyrus,I(z,tt,77))}else if(V===-3){let B=6+Math.floor(I(z,tt,78)*14);for(let Z=0;Z<B;Z++)S.cross(X+.5,J+Z,at+.5,n.p_kelp,I(z,tt,77))}}i===1&&u[F]===1&&(this.st==="jungle"||this.st==="taiga")&&I(z,tt,91)<.045*this.floraDensity&&S.top(X,at,rt,$,this.water-.09,n.waterlily,1,1,1,1,z,tt)}if(kt)for(let K=0;K<s;K++)for(let Y=0;Y<s;Y++){if(!x[K*s+Y])continue;let F=(K+1)*h+(Y+1),J=r[F],X=c[F],at=y[K*s+Y],rt=1;for(;Y+rt<s&&x[K*s+Y+rt];){let N=(K+1)*h+(Y+rt+1);if(r[N]!==J||c[N]!==X||y[K*s+Y+rt]!==at)break;rt++}let $=1;t:for(;K+$<s;){let N=(K+$)*s+Y,V=(K+$+1)*h+(Y+1);for(let B=0;B<rt;B++)if(!x[N+B]||r[V+B]!==J||c[V+B]!==X||y[N+B]!==at)break t;$++}for(let N=0;N<$;N++){let V=(K+N)*s+Y;for(let B=0;B<rt;B++)x[V+B]=0}let z=Y*i,tt=K*i,U=(Y+rt)*i,k=(K+$)*i,R=i>=4?Ht[at]*(.96+.055*I(t+z,e+tt,51)):1;C.top(z,tt,U,k,J,X,R,R,R,R,t+z,e+tt)}if(this.under)E.flat(0,0,s*i,s*i,this.water-.12,1,0);else if(nt||Wt){let K=this.water-.12,Y=(F,J)=>{let X=.25*(r[(J-1)*h+(F-1)]+r[(J-1)*h+F]+r[J*h+(F-1)]+r[J*h+F]),at=Math.max(0,this.water-X);return[ft(at/14,0,1),ft(1-at/2.2,0,1)]};for(let F=0;F<s;F++)for(let J=0;J<s;J++){let X=v[F*s+J];if(!X)continue;if(X===3){v[F*s+J]=0;let k=J*i,R=F*i,N=k+i,V=R+i,[B,Z]=Y(J+1,F+1),[G,q]=Y(J+2,F+1),[dt,gt]=Y(J+2,F+2),[bt,st]=Y(J+1,F+2);E.waterQuad(k,R,N,V,K,B,Z,G,q,dt,gt,bt,st);continue}let at=1;for(;J+at<s&&v[F*s+J+at]===X;)at++;let rt=1;t:for(;F+rt<s;){let k=(F+rt)*s+J;for(let R=0;R<at;R++)if(v[k+R]!==X)break t;rt++}for(let k=0;k<rt;k++){let R=(F+k)*s+J;for(let N=0;N<at;N++)v[R+N]=0}let $=J*i,z=F*i,tt=(J+at)*i,U=(F+rt)*i;X===1?E.flat($,z,tt,U,K,1,0):D.top($,z,tt,U,this.lava-.12,n.lava,1,1,1,1,t+$,e+z)}}let Ot=this.treeGrid,Tt=7,mt=s*i,Vt=Math.floor((t-Tt)/Ot),Yt=Math.floor((t+mt+Tt)/Ot),Xt=Math.floor((e-Tt)/Ot),$t=Math.floor((e+mt+Tt)/Ot);if(i<=this.voxTreeMaxS){let K=this._voxMap;K.clear();let Y=(tt,U,k,R,N=!1,V=!1,B=!1)=>{let Z=tt-t,G=k-e;if(Z<-1||G<-1||Z>mt||G>mt||U<0||U>255)return;let q=U<<16|G+1<<8|Z+1,dt=K.get(q);dt!==void 0&&!(dt&256)&&N||K.set(q,R|(N?256:0)|(V?512:0)|(B?1024:0))},F=(tt,U,k,R,N=!1)=>Y(tt,U,k,R,N,!1,!0),J=(tt,U,k,R,N=!1,V=!1,B=!1)=>{let Z=tt-t,G=k-e;if(Z<-1||G<-1||Z>mt||G>mt||U<0||U>255)return;let q=ft(Math.floor(Z/i)+1,0,h-1),gt=ft(Math.floor(G/i)+1,0,h-1)*h+q;g[gt]<this.hw+1.1&&U>=r[gt]-.5&&U<r[gt]+5||Y(tt,U,k,R,N,V,B)},X=(tt,U,k,R,N=.25,V=.45,B=1)=>{let Z=tt-t,G=k-e;Z<0||G<0||Z>=mt||G>=mt||U<0||U>255||S.crossScaled(Z+.5,U,G+.5,R,N,V,B,.88,1)};for(let tt=Xt;tt<=$t;tt++)for(let U=Vt;U<=Yt;U++){let k=this.treeAtCell(U,tt);k&&this.buildTree(k,J,X)}for(let tt=Math.floor((e-4)/ye);tt<=Math.floor((e+mt+4)/ye);tt++)for(let U=Math.floor((t-4)/ye);U<=Math.floor((t+mt+4)/ye);U++){let k=this.decorAtCell(U,tt);k&&(i>=2&&(k.type==="shrub"||k.type==="berry"||k.type==="bones"||k.type==="drift"||k.type==="coral_cluster"||k.type==="sculk_tendril")||this.buildDecor(k,J,X))}let at=(tt,U)=>{let k=ft(Math.floor(tt/i)+1,0,h-1),R=ft(Math.floor(U/i)+1,0,h-1);return r[R*h+k]};this.st==="shore"&&this.buildStreet(t,e,mt,Y),this.isCave&&this.buildCaveVault(t,e,mt,Y,F,X,i),this.st==="nether"&&this.buildNetherRoof(t,e,mt,Y,F,X,i),this._arches&&this._arches.length&&this.buildBiomeArches(t,e,mt,Y,F,X,i),this.track.cross&&this.buildBridge(t,e,mt,Y);let rt={[n.leaves]:n.leaves_o,[n.jungleleaves]:n.jungleleaves_o,[n.pine_needles]:n.pine_needles_o,[n.aspen_leaves]:n.aspen_leaves_o,[n.acacia_leaves]:n.acacia_leaves_o,[n.cherry_leaves]:n.cherry_leaves_o,[n.darkoak_leaves]:n.darkoak_leaves_o},$=(tt,U,k)=>U<0||U<at(tt,k)-.01?1:tt<-1||k<-1||tt>mt||k>mt||U>255?0:K.get(U<<16|k+1<<8|tt+1)!==void 0?1:0,z=(tt,U,k,R)=>R[tt&&U?3:tt+U+k];for(let[tt,U]of K){let k=(tt&255)-1,R=(tt>>8&255)-1,N=tt>>16;if(k<0||R<0||k>=mt||R>=mt||N<at(k,R)-.01)continue;let V=U&255,B=!!(U&256),Z=U&1024?A:C;B&&i>1&&(V=rt[V]??V);let G=B?pt:H;for(let q=0;q<6;q++){let dt=k+(q===0?1:q===1?-1:0),gt=N+(q===4?1:q===5?-1:0),bt=R+(q===2?1:q===3?-1:0),st=K.get(gt<<16|bt+1<<8|dt+1);if(st!==void 0&&(!(st&256)||B)||gt<at(dt,bt)-.01)continue;let vt=V;q>=4&&!B&&(V===n.tree?vt=n.tree_top:V===n.jungletree?vt=n.jungletree_top:V===n.pine?vt=n.pine_top:V===n.aspen?vt=n.aspen_top:V===n.cherry_log?vt=n.cherry_log_top:V===n.darkoak?vt=n.darkoak_top:V===n.mush_stem?vt=n.mush_stem:V===n.crimson_stem||V===n.warped_stem?vt=V:V===n.acacia?vt=n.acacia_top:V===n.cactus?vt=n.cactus_top:V===n.basalt&&(vt=n.basalt_top));let lt=B?(q===5?.78:q===4?1:.94)*(.94+.1*I(t+k+N*3,e+R-N*5,97)):it[q];if(i>=2){Z.cubeAO(q,k,N,R,vt,lt,lt,lt,lt,t,e);continue}let Pt,Rt,yt,_t;if(q===0){let ct=$(dt,N-1,R),Mt=$(dt,N+1,R),ht=$(dt,N,R-1),ut=$(dt,N,R+1);Pt=lt*z(ct,ht,$(dt,N-1,R-1),G),Rt=lt*z(Mt,ht,$(dt,N+1,R-1),G),yt=lt*z(Mt,ut,$(dt,N+1,R+1),G),_t=lt*z(ct,ut,$(dt,N-1,R+1),G)}else if(q===1){let ct=$(dt,N-1,R),Mt=$(dt,N+1,R),ht=$(dt,N,R-1),ut=$(dt,N,R+1);Pt=lt*z(ct,ut,$(dt,N-1,R+1),G),Rt=lt*z(Mt,ut,$(dt,N+1,R+1),G),yt=lt*z(Mt,ht,$(dt,N+1,R-1),G),_t=lt*z(ct,ht,$(dt,N-1,R-1),G)}else if(q===2){let ct=$(k-1,N,bt),Mt=$(k+1,N,bt),ht=$(k,N-1,bt),ut=$(k,N+1,bt);Pt=lt*z(Mt,ht,$(k+1,N-1,bt),G),Rt=lt*z(Mt,ut,$(k+1,N+1,bt),G),yt=lt*z(ct,ut,$(k-1,N+1,bt),G),_t=lt*z(ct,ht,$(k-1,N-1,bt),G)}else if(q===3){let ct=$(k-1,N,bt),Mt=$(k+1,N,bt),ht=$(k,N-1,bt),ut=$(k,N+1,bt);Pt=lt*z(ct,ht,$(k-1,N-1,bt),G),Rt=lt*z(ct,ut,$(k-1,N+1,bt),G),yt=lt*z(Mt,ut,$(k+1,N+1,bt),G),_t=lt*z(Mt,ht,$(k+1,N-1,bt),G)}else if(q===4){let ct=$(k-1,gt,R),Mt=$(k+1,gt,R),ht=$(k,gt,R-1),ut=$(k,gt,R+1);Pt=lt*z(ct,ht,$(k-1,gt,R-1),G),Rt=lt*z(ct,ut,$(k-1,gt,R+1),G),yt=lt*z(Mt,ut,$(k+1,gt,R+1),G),_t=lt*z(Mt,ht,$(k+1,gt,R-1),G)}else{let ct=$(k-1,gt,R),Mt=$(k+1,gt,R),ht=$(k,gt,R-1),ut=$(k,gt,R+1);Pt=lt*z(ct,ht,$(k-1,gt,R-1),G),Rt=lt*z(Mt,ht,$(k+1,gt,R-1),G),yt=lt*z(Mt,ut,$(k+1,gt,R+1),G),_t=lt*z(ct,ut,$(k-1,gt,R+1),G)}Z.cubeAO(q,k,N,R,vt,Pt,Rt,yt,_t,t,e)}}}else{if(i===2)for(let F=Math.floor(e/ye);F<=Math.floor((e+mt)/ye);F++)for(let J=Math.floor(t/ye);J<=Math.floor((t+mt)/ye);J++){let X=this.decorAtCell(J,F);if(!X||X.type!=="rock")continue;let at=X.x-t,rt=X.z-e;at<0||rt<0||at>=mt||rt>=mt||C.box(at+.5-X.rad,X.y,rt+.5-X.rad,at+.5+X.rad,X.y+X.rad+.6,rt+.5+X.rad,this.st==="arctic"?n.snow:this.st==="desert"?n.desert_stone:this.st==="nether"?n.netherrack:this.st==="deepdark"?n.tuff??n.basalt:this.st==="badlands"?n.tc_orange:this.st==="ocean"||this.st==="shore"||this.st==="peaks"?n.stone:n.mossycobble,.85,t,e)}if(this.st==="nether"&&i<=8){let F=n.blackstone??n.basalt,J=(X,at)=>{let rt=this.track.near(X,at,!1),$=ft(rt.d/86,0,1);return rt.h+58-14*$*$};for(let X=1;X<=s;X++)for(let at=1;at<=s;at++){let rt=X*h+at;if(g[rt]>88)continue;let $=(at-1)*i,z=(X-1)*i,tt=$+i,U=z+i,k=t+$,R=e+z,N=J(k,R),V=J(k+i,R),B=J(k+i,R+i),Z=J(k,R+i),G=I(k,R,87),q=G<.004&&g[rt]>24?n.glowstone:G<.78?n.netherrack:F;A.bottomH($,z,tt,U,N,V,B,Z,q,.8,k,R)}}if(this.isCave&&i<=8){let F=n.deepslate??n.basalt,J=n.tuff??n.stone,X=n.dripstone??n.tc_brown,at=n.sculk??n.dark_prismarine,rt=n.calcite??n.tc_white,$=(z,tt)=>{let U=this.track.near(z,tt,!1),k=this.caveProfile(U.s,U.lat),R=ft(U.d/k.halfW,0,1);return U.h+Math.max(16,k.ceilH-(k.ceilH-16)*Math.pow(R,1.85))};for(let z=1;z<=s;z++)for(let tt=1;tt<=s;tt++){let U=z*h+tt;if(g[U]>58)continue;let k=(tt-1)*i,R=(z-1)*i,N=k+i,V=R+i,B=t+k,Z=e+R,G=this.track.near(B+i*.5,Z+i*.5,!1),q=this.caveProfile(G.s,G.lat);if(g[U]>q.halfW+6)continue;let dt=$(B,Z),gt=$(B+i,Z),bt=$(B+i,Z+i),st=$(B,Z+i),vt=q.sub,lt=I(B,Z,87),Pt;vt==="ancient_city"||vt==="ancient_viaducts"?Pt=lt<.22?at:F:vt==="dripstone_cathedral"||vt==="lava_dripstone"?Pt=lt<.56?X:lt<.8?J:F:vt==="amethyst_geode"?Pt=lt<.16?rt:lt<.55?F:J:Pt=lt<.42?n.moss:lt<.72?J:F,A.bottomH(k,R,N,V,dt,gt,bt,st,Pt,.78,B,Z)}}i>=4&&i<=8&&this._arches&&this._arches.length&&this.emitArchProxies(t,e,mt,C);let K=i>=16?.075:i>=8?.22:1,Y=i>=16?2:1;for(let F=Xt;F<=$t;F+=Y)for(let J=Vt;J<=Yt;J+=Y){if(i>=8&&I(J,F,404)>K)continue;let X=this.treeAtCell(J,F);if(!X||i>=8&&(X.type==="bush"||X.type==="cbush"||X.type==="cactus"||X.type==="glow"||X.type==="deadbush"))continue;let at=i>=16?1.85:i>=8?1.38:1,rt=X.x-t,$=X.z-e;if(rt<0||$<0||rt>=mt||$>=mt)continue;let z=this.treeProxy(X);if(!z)continue;z.solid||(z.rad*=at);let tt=.86+.1*I(J,F,409);if(i>=8)if(z.cone&&i===8){let U=z.y1-z.y0;C.boxNoBottom(rt+.5-z.rad,X.y+z.y0,$+.5-z.rad,rt+.5+z.rad,X.y+z.y0+U*.55,$+.5+z.rad,z.tile,tt,t,e),C.boxNoBottom(rt+.5-z.rad*.52,X.y+z.y0+U*.55,$+.5-z.rad*.52,rt+.5+z.rad*.52,X.y+z.y1,$+.5+z.rad*.52,z.tile,tt*1.04,t,e)}else C.boxNoBottom(rt+.5-z.rad,X.y+z.y0*.5,$+.5-z.rad,rt+.5+z.rad,X.y+z.y1,$+.5+z.rad,z.tile,tt,t,e);else if(z.trunk&&z.y0>0&&C.boxNoBottom(rt+.5-.5,X.y,$,rt+1,X.y+z.y0,$+1,z.trunk,.9,t,e),z.cone){let k=z.y1-z.y0;for(let R=0;R<2;R++){let N=z.rad*(1-R/2)+.5;C.boxNoBottom(rt+.5-N,X.y+z.y0+k*R/2,$+.5-N,rt+.5+N,X.y+z.y0+k*(R+1)/2,$+.5+N,z.tile,tt,t,e)}}else C.boxNoBottom(rt+.5-z.rad,X.y+z.y0,$+.5-z.rad,rt+.5+z.rad,X.y+z.y1,$+.5+z.rad,z.tile,tt,t,e)}}let jt=Math.max(this.structMaxS,16);if(i<=jt){let K=i>=4,Y=(J,X,at)=>H[J&&X?3:J+X+at],F=i>=2;for(let J of this.structsNear(t,e,t+mt,e+mt,!K)){if(J.x<t||J.x>=t+mt||J.z<e||J.z>=e+mt)continue;if(K){if(i>=16&&!sr(J.type))continue;rr(this,J,C,t,e);continue}if(i>this.structMaxS)continue;let X=J.vox;if(!X)continue;let at=n.glow_berries??-1,rt=n.weeping_vines??-1,$=n.chain??-1,z=n.lantern??-1,tt=n.sea_pickle??-1,U=n.bubbles??-1,k=N=>N===n.glass||N===n.vine||N===at||N===n.water||N===rt||N===$||N===z||N===tt||N===U,R=(N,V,B)=>{let Z=X.get(Ze(N,V,B));return Z!==void 0&&!k(Z)?1:0};for(let[N,V]of X){let B=(N&255)-128,Z=(N>>16)-64,G=(N>>8&255)-128,q=J.x+B,dt=J.z+G,gt=J.y+Z,bt=B*1e3+G,st=J.ground.get(bt);if(st===void 0&&(st=this.column(q,dt).h,J.ground.set(bt,st)),gt<st-1.01)continue;let vt=q-t,lt=dt-e,Pt=V===n.vine||V===at||V===rt||V===$||V===z||V===tt||V===U;for(let Rt=0;Rt<6;Rt++){let yt=B+(Rt===0?1:Rt===1?-1:0),_t=Z+(Rt===4?1:Rt===5?-1:0),ct=G+(Rt===2?1:Rt===3?-1:0),Mt=X.get(Ze(yt,_t,ct));if(Mt!==void 0&&!k(Mt)&&!Pt||Mt!==void 0&&Pt&&Mt===V)continue;let ht=it[Rt];if(F){C.cubeAO(Rt,vt,gt,lt,V,ht,ht,ht,ht,t,e);continue}let ut,Gt,It,Ut;if(Rt===0){let At=R(yt,Z-1,G),Nt=R(yt,Z+1,G),xt=R(yt,Z,G-1),zt=R(yt,Z,G+1);ut=ht*Y(At,xt,R(yt,Z-1,G-1)),Gt=ht*Y(Nt,xt,R(yt,Z+1,G-1)),It=ht*Y(Nt,zt,R(yt,Z+1,G+1)),Ut=ht*Y(At,zt,R(yt,Z-1,G+1))}else if(Rt===1){let At=R(yt,Z-1,G),Nt=R(yt,Z+1,G),xt=R(yt,Z,G-1),zt=R(yt,Z,G+1);ut=ht*Y(At,zt,R(yt,Z-1,G+1)),Gt=ht*Y(Nt,zt,R(yt,Z+1,G+1)),It=ht*Y(Nt,xt,R(yt,Z+1,G-1)),Ut=ht*Y(At,xt,R(yt,Z-1,G-1))}else if(Rt===2){let At=R(B-1,Z,ct),Nt=R(B+1,Z,ct),xt=R(B,Z-1,ct),zt=R(B,Z+1,ct);ut=ht*Y(Nt,xt,R(B+1,Z-1,ct)),Gt=ht*Y(Nt,zt,R(B+1,Z+1,ct)),It=ht*Y(At,zt,R(B-1,Z+1,ct)),Ut=ht*Y(At,xt,R(B-1,Z-1,ct))}else if(Rt===3){let At=R(B-1,Z,ct),Nt=R(B+1,Z,ct),xt=R(B,Z-1,ct),zt=R(B,Z+1,ct);ut=ht*Y(At,xt,R(B-1,Z-1,ct)),Gt=ht*Y(At,zt,R(B-1,Z+1,ct)),It=ht*Y(Nt,zt,R(B+1,Z+1,ct)),Ut=ht*Y(Nt,xt,R(B+1,Z-1,ct))}else if(Rt===4){let At=R(B-1,_t,G),Nt=R(B+1,_t,G),xt=R(B,_t,G-1),zt=R(B,_t,G+1);ut=ht*Y(At,xt,R(B-1,_t,G-1)),Gt=ht*Y(At,zt,R(B-1,_t,G+1)),It=ht*Y(Nt,zt,R(B+1,_t,G+1)),Ut=ht*Y(Nt,xt,R(B+1,_t,G-1))}else{let At=R(B-1,_t,G),Nt=R(B+1,_t,G),xt=R(B,_t,G-1),zt=R(B,_t,G+1);ut=ht*Y(At,xt,R(B-1,_t,G-1)),Gt=ht*Y(Nt,xt,R(B+1,_t,G-1)),It=ht*Y(Nt,zt,R(B+1,_t,G+1)),Ut=ht*Y(At,zt,R(B-1,_t,G+1))}C.cubeAO(Rt,vt,gt,lt,V,ut,Gt,It,Ut,t,e)}}}}let Et=[],Ct=(K,Y,F)=>{K.count&&Et.push({kind:Y,cast:F,a:K.arrays()})};return Ct(C,"solid",i<=2),Ct(A,"solid",!1),Ct(S,"plant",!1),Ct(E,"water",!1),Ct(D,"lava",!1),Et}plantFor(t,e,i,n=0){let s=this.floraDensity;if(s<=0)return-1;let h=I(t,e,31);if(s<1&&I(t,e,37)>s)return-1;let a=this.A,p=this.st,r=this.noise3.n2(t/18,e/18);if(p==="taiga"&&(i===a.grass||i===a.coniferous_litter)){if(i===a.coniferous_litter&&h<.3)return h<.22?a.p_fern:a.p_mushroom;if(h<.28+.18*r)return h<.12?a.p_fern:h<.22?a.p_grass:a.p_grass2;if(r>.2&&h<.5)return[a.p_rose,a.p_dandelion,a.p_tulip,a.p_viola][Math.floor(h*1e3)&3]}else if(p==="jungle"&&(i===a.litter||i===a.grass)){if(r>.3&&h<.15)return-2;if(h<.36)return h<.19?a.p_junglegrass:a.p_fern;if(r<-.25&&h<.44)return[a.p_rose,a.p_tulip,a.p_viola,a.p_grass2][Math.floor(h*1e3)&3];if(h<.4)return a.p_grass2}else if(p==="desert"){if(i===a.grass&&h<.34)return h<.22?a.p_grass2:[a.p_dandelion,a.p_tulip][Math.floor(h*1e3)&1];if(h<.022)return a.p_dry_shrub;if(h<.036)return a.p_dry_grass}else if(p==="nether"){if((i===a.crimson_nylium||i===a.warped_nylium)&&h<.11||h<.016)return a.p_mushroom}else if(p==="plains"&&i===a.grass){if(r>.12&&h<.46)return h<.3?a.p_dandelion:a.p_grass2;if(h<.3)return h<.17?a.p_grass:a.p_grass2;if(r<-.22&&h<.52)return[a.p_rose,a.p_tulip,a.p_viola,a.p_dandelion][Math.floor(h*1e3)&3]}else if(p==="shore"){if(n<this.water-.5)return i===a.sand&&h<.18?a.p_seagrass:i!==a.sand&&i!==a.gravel&&h<.18?h<.09?a.p_coral_a:a.p_coral_b:i===a.gravel&&r>.18&&h<.07&&n<this.water-6?-3:-1;if(i===a.grass){if(h<.24)return h<.13?a.p_grass:h<.2?a.p_grass2:a.p_fern;if(r>.14&&h<.4)return[a.p_rose,a.p_dandelion,a.p_tulip,a.p_viola][Math.floor(h*1e3)&3]}}else if(p==="ocean"){if(i===a.sand||i===a.silver_sand){if(r>.04&&h<.2)return-3;if(a.sea_pickle!=null&&h<.065)return a.sea_pickle;if(h<.38)return a.p_seagrass}else if(i===a.gravel||i===a.stone){if(h<.16)return-3;if(h<.28)return a.p_seagrass}else if(i!==a.clay&&i!==a.magma&&i!==a.obsidian){if(a.sea_pickle!=null&&h<.1)return a.sea_pickle;if(h<.4)return h<.22?a.p_coral_a:a.p_coral_b}}else if(p==="darkforest"){if(i===a.grass&&h<.36)return h<.16?a.p_grass:h<.3?a.p_fern:[a.p_viola,a.p_rose][Math.floor(h*1e3)&1];if(i===a.coniferous_litter&&h<.16)return h<.11?a.p_mushroom:a.p_fern;if(i===a.moss&&h<.24)return h<.18?a.p_fern:a.p_mushroom}else if(p==="cherry"&&i===a.grass){if(h<.54+.24*Math.max(0,r))return h<.42?a.p_petals:a.p_grass;if(r<-.26&&h<.56)return h<.53?a.p_grass2:a.p_tulip}else if(p==="meadow"&&i===a.grass){if(h<.24)return h<.13?a.p_grass2:a.p_grass;if(h<.36+.34*(.5+.5*r))return[a.p_rose,a.p_dandelion,a.p_tulip,a.p_viola][Math.floor(h*1e3)&3]}else if(p==="peaks"){if(i===a.grass&&h<.28)return h<.1?[a.p_viola,a.p_dandelion][Math.floor(h*1e3)&1]:a.p_grass;if(i===a.stone&&h<.018)return a.p_dry_shrub}else if(p==="badlands"){if(i===a.red_sand&&h<.022)return h<.014?a.p_dry_shrub:a.p_dry_grass;if((i===a.grass||i===a.dry_dirt)&&h<.32)return h<.26?a.p_dry_grass:a.p_dry_shrub}else if(p==="arctic"&&i===a.snow){if(h<.014)return a.p_dry_shrub}else if(p==="deepdark"){if(i===a.dripstone&&a.pointed_dripstone_up!=null&&h<.26||i===a.tuff&&a.pointed_dripstone_up!=null&&r>.05&&h<.16)return a.pointed_dripstone_up;if((i===a.amethyst||i===a.calcite)&&a.amethyst_cluster!=null&&h<.32)return a.amethyst_cluster;if(i===a.moss&&h<.34)return h<.15?a.p_fern:h<.26?a.p_grass:a.p_petals;if((i===a.sculk||i===a.dark_prismarine)&&h<.05)return a.p_mushroom}return-1}setQuality(t,e=!1){let i={low:{voxTreeMaxS:1,floraDensity:.45,aoStrength:.85,structMaxS:4,uploadBudgetMs:1,maxUploadsPerFrame:2},medium:{voxTreeMaxS:2,floraDensity:.75,aoStrength:1,structMaxS:8,uploadBudgetMs:1.2,maxUploadsPerFrame:3},high:{voxTreeMaxS:2,floraDensity:1,aoStrength:1,structMaxS:8,uploadBudgetMs:1.4,maxUploadsPerFrame:3},ultra:{voxTreeMaxS:2,floraDensity:1.2,aoStrength:1.08,structMaxS:8,uploadBudgetMs:1.8,maxUploadsPerFrame:4}},n=typeof t=="string"?i[t]||i.high:t||{};n.quality&&i[n.quality]&&Object.assign(n,i[n.quality]),n.voxTreeMaxS!=null&&(this.voxTreeMaxS=n.voxTreeMaxS),n.floraDensity!=null&&(this.floraDensity=n.floraDensity),n.aoStrength!=null&&(this.aoStrength=n.aoStrength),n.structMaxS!=null&&(this.structMaxS=n.structMaxS),n.uploadBudgetMs!=null&&(this.uploadBudgetMs=n.uploadBudgetMs),n.maxUploadsPerFrame!=null&&(this.maxUploadsPerFrame=n.maxUploadsPerFrame),this.pool&&this.pool.ok&&this.pool.setOptions({voxTreeMaxS:this.voxTreeMaxS,floraDensity:this.floraDensity,aoStrength:this.aoStrength,structMaxS:this.structMaxS}),e&&this.rebuildTiles()}rebuildTiles(){for(let t of this.tiles.values())this.disposeTile(t);this.tiles.clear(),this.inflight.clear(),this._uploadQueue.length=0,this._lastUpdateX=1e9,this._lastUpdateZ=1e9,this._lastPending=1}dispose(){this._preloadCb=null,this._uploadQueue.length=0;for(let t of this.tiles.values())this.disposeTile(t);if(this.tiles.clear(),this.backdropMesh&&(this.group.remove(this.backdropMesh),this.backdropMesh=null),this._roadMeshes){for(let t of this._roadMeshes)this.group.remove(t);this._roadMeshes.length=0}if(this._roadDisposables){for(let t of this._roadDisposables)t&&typeof t.dispose=="function"&&t.dispose();this._roadDisposables.length=0}}},Oe=class M{constructor(t=2048,e=!0){this._cap=t,this.p=new Float32Array(t*3),this.nm=new Int8Array(t*3),this.uv=new Float32Array(t*2),this.tl=new Uint8Array(t),this.c=new Uint8Array(t*3),this.ix=new Uint32Array((t>>2)*6),this.vCount=0,this.iCount=0,this.count=0,this.mnx=1e9,this.mny=1e9,this.mnz=1e9,this.mxx=-1e9,this.mxy=-1e9,this.mxz=-1e9,this.coolAO=e}reset(t=this.coolAO){this.vCount=0,this.iCount=0,this.count=0,this.mnx=1e9,this.mny=1e9,this.mnz=1e9,this.mxx=-1e9,this.mxy=-1e9,this.mxz=-1e9,this.coolAO=t}_grow(t,e){if(t>this._cap){let i=this._cap;for(;i<t;)i<<=1;let n=new Float32Array(i*3);n.set(this.p),this.p=n;let s=new Int8Array(i*3);s.set(this.nm),this.nm=s;let h=new Float32Array(i*2);h.set(this.uv),this.uv=h;let a=new Uint8Array(i);a.set(this.tl),this.tl=a;let p=new Uint8Array(i*3);p.set(this.c),this.c=p,this._cap=i}if(e>this.ix.length){let i=this.ix.length||3072;for(;i<e;)i<<=1;let n=new Uint32Array(i);n.set(this.ix),this.ix=n}}_v(t,e,i,n,s,h,a,p,r,c){let l=this.vCount++,o=l*3,f=l*2;this.p[o]=t,this.p[o+1]=e,this.p[o+2]=i,this.nm[o]=Math.round(n*127),this.nm[o+1]=Math.round(s*127),this.nm[o+2]=Math.round(h*127),this.uv[f]=a,this.uv[f+1]=p,this.tl[l]=r;let u=c>1?1:c<0?0:c;if(this.coolAO&&u<.92){let d=(.92-u)*.11;this.c[o]=u*(1-d*.65)*255+.5|0,this.c[o+1]=u*(1-d*.22)*255+.5|0,this.c[o+2]=Math.min(1,u*(1+d*.55))*255+.5|0}else{let d=u*255+.5|0;this.c[o]=d,this.c[o+1]=d,this.c[o+2]=d}t<this.mnx&&(this.mnx=t),t>this.mxx&&(this.mxx=t),e<this.mny&&(this.mny=e),e>this.mxy&&(this.mxy=e),i<this.mnz&&(this.mnz=i),i>this.mxz&&(this.mxz=i)}_q(t){let e=this.count*4,i=this.iCount,n=this.ix;t?(n[i]=e+1,n[i+1]=e+2,n[i+2]=e+3,n[i+3]=e+1,n[i+4]=e+3,n[i+5]=e):(n[i]=e,n[i+1]=e+1,n[i+2]=e+2,n[i+3]=e,n[i+4]=e+2,n[i+5]=e+3),this.iCount=i+6,this.count++}top(t,e,i,n,s,h,a,p,r,c,l,o){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let f=i-t,u=n-e;this._v(t,s,e,0,1,0,l,o,h,a),this._v(t,s,n,0,1,0,l,o+u,h,c),this._v(i,s,n,0,1,0,l+f,o+u,h,r),this._v(i,s,e,0,1,0,l+f,o,h,p),this._q(a+r<c+p)}flat(t,e,i,n,s,h=1,a=0){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,s,e,0,1,0,h,a,0,1),this._v(t,s,n,0,1,0,h,a,0,1),this._v(i,s,n,0,1,0,h,a,0,1),this._v(i,s,e,0,1,0,h,a,0,1),this._q(!1)}waterQuad(t,e,i,n,s,h,a,p,r,c,l,o,f){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,s,e,0,1,0,h,a,0,1),this._v(t,s,n,0,1,0,o,f,0,1),this._v(i,s,n,0,1,0,c,l,0,1),this._v(i,s,e,0,1,0,p,r,0,1),this._q(!1)}topH(t,e,i,n,s,h,a,p,r,c,l){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let o=i-t,f=n-e,u=(s+p-(h+a))/(2*o),d=(s+h-(p+a))/(2*f),m=Math.hypot(u,1,d),g=u/m,_=1/m,v=d/m;this._v(t,s,e,g,_,v,c,l,r,1),this._v(t,p,n,g,_,v,c,l+f,r,1),this._v(i,a,n,g,_,v,c+o,l+f,r,1),this._v(i,h,e,g,_,v,c+o,l,r,1),this._q(!1)}side(t,e,i,n,s,h,a,p,r,c,l,o=r,f=1,u=1,d=r){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),t===0?(this._v(n,h,i,1,0,0,l,h,p,o),this._v(n,a,i,1,0,0,l,a,p,f),this._v(n,a,s,1,0,0,l+(s-i),a,p,u),this._v(n,h,s,1,0,0,l+(s-i),h,p,d)):t===1?(this._v(e,h,s,-1,0,0,l+(s-i),h,p,o),this._v(e,a,s,-1,0,0,l+(s-i),a,p,f),this._v(e,a,i,-1,0,0,l,a,p,u),this._v(e,h,i,-1,0,0,l,h,p,d)):t===2?(this._v(n,h,s,0,0,1,c+(n-e),h,p,o),this._v(n,a,s,0,0,1,c+(n-e),a,p,f),this._v(e,a,s,0,0,1,c,a,p,u),this._v(e,h,s,0,0,1,c,h,p,d)):(this._v(e,h,i,0,0,-1,c,h,p,o),this._v(e,a,i,0,0,-1,c,a,p,f),this._v(n,a,i,0,0,-1,c+(n-e),a,p,u),this._v(n,h,i,0,0,-1,c+(n-e),h,p,d)),this._q(o+u<f+d)}cube(t,e,i,n,s,h,a,p){let r=e,c=e+1,l=n,o=n+1,f=i,u=i+1,d=a+e,m=p+n;t<4?this.side(t,r,l,c,o,f,u,s,h,d,m,h,h,h,h):t===4?this.top(r,l,c,o,u,s,h,h,h,h,d,m):this.bottom(r,l,c,o,f,s,h*.8,d,m)}cubeAO(t,e,i,n,s,h,a,p,r,c,l){let o=e,f=e+1,u=n,d=n+1,m=i,g=i+1,_=c+e,v=l+n;t<4?this.side(t,o,u,f,d,m,g,s,h,_,v,h,a,p,r):t===4?this.top(o,u,f,d,g,s,h,r,p,a,_,v):this.bottom(o,u,f,d,m,s,h,_,v,h,a,p,r)}bottom(t,e,i,n,s,h,a,p,r,c=a,l=a,o=a,f=a){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,s,e,0,-1,0,p,r,h,c),this._v(i,s,e,0,-1,0,p+(i-t),r,h,l),this._v(i,s,n,0,-1,0,p+(i-t),r+(n-e),h,o),this._v(t,s,n,0,-1,0,p,r+(n-e),h,f),this._q(c+o<l+f)}bottomH(t,e,i,n,s,h,a,p,r,c,l,o){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let f=i-t,u=n-e;this._v(t,s,e,0,-1,0,l,o,r,c),this._v(i,h,e,0,-1,0,l+f,o,r,c),this._v(i,a,n,0,-1,0,l+f,o+u,r,c),this._v(t,p,n,0,-1,0,l,o+u,r,c),this._q(!1)}box(t,e,i,n,s,h,a,p,r,c){let l=r+t,o=c+i;this.top(t,i,n,h,s,a,p,p,p,p,l,o),this.bottom(t,i,n,h,e,a,p*.72,l,o);for(let f=0;f<4;f++){let u=f<2?p*.87:p*.92;this.side(f,t,i,n,h,e,s,a,u*.9,l,o,u*.9,u,u,u*.9)}}boxNoBottom(t,e,i,n,s,h,a,p,r,c){let l=r+t,o=c+i;this.top(t,i,n,h,s,a,p,p,p,p,l,o);for(let f=0;f<4;f++){let u=f<2?p*.87:p*.92;this.side(f,t,i,n,h,e,s,a,u*.9,l,o,u*.9,u,u,u*.9)}}cross(t,e,i,n,s){this.crossScaled(t,e,i,n,s,.45,1,.82,1)}crossScaled(t,e,i,n,s,h=.45,a=1,p=.84,r=1){(this.vCount+8>this._cap||this.iCount+12>this.ix.length)&&this._grow(this.vCount+8,this.iCount+12);let c=s*Math.PI,l=Math.cos(c)*h,o=Math.sin(c)*h;this._v(t-l,e,i-o,0,1,0,0,0,n,p),this._v(t-l,e+a,i-o,0,1,0,0,.999,n,r),this._v(t+l,e+a,i+o,0,1,0,.999,.999,n,r),this._v(t+l,e,i+o,0,1,0,.999,0,n,p),this._q(!1),this._v(t+o,e,i-l,0,1,0,0,0,n,p),this._v(t+o,e+a,i-l,0,1,0,0,.999,n,r),this._v(t-o,e+a,i+l,0,1,0,.999,.999,n,r),this._v(t-o,e,i+l,0,1,0,.999,0,n,p),this._q(!1)}arrays(){let t=this.vCount,e=this.iCount,i=t>65535?this.ix.slice(0,e):new Uint16Array(this.ix.subarray(0,e));return{p:this.p.slice(0,t*3),nm:this.nm.slice(0,t*3),uv:this.uv.slice(0,t*2),tl:this.tl.slice(0,t),c:this.c.slice(0,t*3),ix:i,bs:[(this.mnx+this.mxx)*.5,(this.mny+this.mxy)*.5,(this.mnz+this.mxz)*.5,.5*Math.hypot(this.mxx-this.mnx,this.mxy-this.mny,this.mxz-this.mnz)]}}static toGeometry(t){let e=new xe;return e.setAttribute("position",new Jt(t.p,3)),e.setAttribute("normal",new Jt(t.nm,3,!0)),e.setAttribute("uv",new Jt(t.uv,2)),e.setAttribute("tl",new Jt(t.tl,1,!1)),e.setAttribute("color",new Jt(t.c,3,!0)),e.setIndex(new Jt(t.ix,1)),e.boundingSphere=new dn(new W(t.bs[0],t.bs[1],t.bs[2]),t.bs[3]),e}build(){return M.toGeometry(this.arrays())}};var Re=null,li=0,ci=[];function lr(M,t){!M||!t||(typeof M.setQuality=="function"?(t.quality&&M.setQuality(t.quality),(t.floraDensity!=null||t.aoStrength!=null||t.structMaxS!=null||t.voxTreeMaxS!=null)&&M.setQuality(t)):t.voxTreeMaxS!=null&&(M.voxTreeMaxS=t.voxTreeMaxS))}self.onmessage=M=>{let t=M.data;try{if(t.type==="init"){li=t.gen,Re&&typeof Re.dispose=="function"&&Re.dispose(),Re=new oi(t.biome,t.track,t.A,{}),lr(Re,t.opts);return}if(t.type==="opts"){t.gen===li&&Re&&lr(Re,t.opts);return}if(t.type==="job"){if(t.gen!==li||!Re){self.postMessage({type:"tile",gen:t.gen,key:t.key,ox:t.ox,oz:t.oz,S:t.S,parts:[]});return}let e=Re.buildTileData(t.ox,t.oz,t.S);ci.length=0;for(let i=0;i<e.length;i++){let n=e[i].a;ci.push(n.p.buffer,n.nm.buffer,n.uv.buffer,n.tl.buffer,n.c.buffer,n.ix.buffer)}self.postMessage({type:"tile",gen:li,key:t.key,ox:t.ox,oz:t.oz,S:t.S,parts:e},ci),ci.length=0}}catch(e){self.postMessage({type:"error",msg:String(e&&e.stack||e)})}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
