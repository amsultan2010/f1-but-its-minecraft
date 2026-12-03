(()=>{var Cs="169";var dn=0,Ps=1,Is=2;var qi=1;var Yi=100;var Zi=204,$i=205;var Ji=0,Ki=1,ji=2,Bn=3,Qi=4,ts=5,es=6,ns=7,Ls=0;var Ds=300;var zn=1e3,Ke=1001,is=1002,Us=1003;var Zs=1006;var Oi=1008;var ks=1009;var $s=1015;var Ns=1023;var Hn=2300,yi=2301,jn=2302,ss=2400,rs=2401,as=2402;var Fs=0;var Bi="",ue="srgb",zi="srgb-linear",Js="display-p3",Os="display-p3-linear",bi="linear",os="srgb",ls="rec709",cs="p3";var Be=7680;var hs=519;var us=35044;var bn=2e3,fs=2001,Qe=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,l=i.length;s<l;s++)i[s].call(this,t);t.target=null}}},qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ul=Math.PI/180,fl=180/Math.PI;function vn(){let v=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qt[v&255]+qt[v>>8&255]+qt[v>>16&255]+qt[v>>24&255]+"-"+qt[t&255]+qt[t>>8&255]+"-"+qt[t>>16&15|64]+qt[t>>24&255]+"-"+qt[e&63|128]+qt[e>>8&255]+"-"+qt[e>>16&255]+qt[e>>24&255]+qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]).toLowerCase()}function Kt(v,t,e){return Math.max(t,Math.min(e,v))}function Ks(v,t){return(v%t+t)%t}function Qn(v,t,e){return(1-e)*v+e*t}function on(v,t){switch(t.constructor){case Float32Array:return v;case Uint32Array:return v/4294967295;case Uint16Array:return v/65535;case Uint8Array:return v/255;case Int32Array:return Math.max(v/2147483647,-1);case Int16Array:return Math.max(v/32767,-1);case Int8Array:return Math.max(v/127,-1);default:throw new Error("Invalid component type.")}}function $t(v,t){switch(t.constructor){case Float32Array:return v;case Uint32Array:return Math.round(v*4294967295);case Uint16Array:return Math.round(v*65535);case Uint8Array:return Math.round(v*255);case Int32Array:return Math.round(v*2147483647);case Int16Array:return Math.round(v*32767);case Int8Array:return Math.round(v*127);default:throw new Error("Invalid component type.")}}var Nt=class v{constructor(t=0,e=0){v.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,l=this.y-t.y;return this.x=s*n-l*i+t.x,this.y=s*i+l*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yt=class v{constructor(t,e,n,i,s,l,h,d,o){v.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,l,h,d,o)}set(t,e,n,i,s,l,h,d,o){let r=this.elements;return r[0]=t,r[1]=i,r[2]=h,r[3]=e,r[4]=s,r[5]=d,r[6]=n,r[7]=l,r[8]=o,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,l=n[0],h=n[3],d=n[6],o=n[1],r=n[4],a=n[7],c=n[2],u=n[5],f=n[8],m=i[0],p=i[3],g=i[6],_=i[1],x=i[4],M=i[7],y=i[2],w=i[5],D=i[8];return s[0]=l*m+h*_+d*y,s[3]=l*p+h*x+d*w,s[6]=l*g+h*M+d*D,s[1]=o*m+r*_+a*y,s[4]=o*p+r*x+a*w,s[7]=o*g+r*M+a*D,s[2]=c*m+u*_+f*y,s[5]=c*p+u*x+f*w,s[8]=c*g+u*M+f*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],l=t[4],h=t[5],d=t[6],o=t[7],r=t[8];return e*l*r-e*h*o-n*s*r+n*h*d+i*s*o-i*l*d}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],l=t[4],h=t[5],d=t[6],o=t[7],r=t[8],a=r*l-h*o,c=h*d-r*s,u=o*s-l*d,f=e*a+n*c+i*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/f;return t[0]=a*m,t[1]=(i*o-r*n)*m,t[2]=(h*n-i*l)*m,t[3]=c*m,t[4]=(r*e-i*d)*m,t[5]=(i*s-h*e)*m,t[6]=u*m,t[7]=(n*d-o*e)*m,t[8]=(l*e-n*s)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,l,h){let d=Math.cos(s),o=Math.sin(s);return this.set(n*d,n*o,-n*(d*l+o*h)+l+t,-i*o,i*d,-i*(-o*l+d*h)+h+e,0,0,1),this}scale(t,e){return this.premultiply(ti.makeScale(t,e)),this}rotate(t){return this.premultiply(ti.makeRotation(-t)),this}translate(t,e){return this.premultiply(ti.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ti=new yt;function js(v){for(let t=v.length-1;t>=0;--t)if(v[t]>=65535)return!0;return!1}function ds(v){return document.createElementNS("http://www.w3.org/1999/xhtml",v)}var ps=new yt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ms=new yt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ln={[zi]:{transfer:bi,primaries:ls,luminanceCoefficients:[.2126,.7152,.0722],toReference:v=>v,fromReference:v=>v},[ue]:{transfer:os,primaries:ls,luminanceCoefficients:[.2126,.7152,.0722],toReference:v=>v.convertSRGBToLinear(),fromReference:v=>v.convertLinearToSRGB()},[Os]:{transfer:bi,primaries:cs,luminanceCoefficients:[.2289,.6917,.0793],toReference:v=>v.applyMatrix3(ms),fromReference:v=>v.applyMatrix3(ps)},[Js]:{transfer:os,primaries:cs,luminanceCoefficients:[.2289,.6917,.0793],toReference:v=>v.convertSRGBToLinear().applyMatrix3(ms),fromReference:v=>v.applyMatrix3(ps).convertLinearToSRGB()}},Qs=new Set([zi,Os]),se={enabled:!0,_workingColorSpace:zi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(v){if(!Qs.has(v))throw new Error(`Unsupported working color space, "${v}".`);this._workingColorSpace=v},convert:function(v,t,e){if(this.enabled===!1||t===e||!t||!e)return v;let n=ln[t].toReference,i=ln[e].fromReference;return i(n(v))},fromWorkingColorSpace:function(v,t){return this.convert(v,this._workingColorSpace,t)},toWorkingColorSpace:function(v,t){return this.convert(v,t,this._workingColorSpace)},getPrimaries:function(v){return ln[v].primaries},getTransfer:function(v){return v===Bi?bi:ln[v].transfer},getLuminanceCoefficients:function(v,t=this._workingColorSpace){return v.fromArray(ln[t].luminanceCoefficients)}};function je(v){return v<.04045?v*.0773993808:Math.pow(v*.9478672986+.0521327014,2.4)}function ei(v){return v<.0031308?v*12.92:1.055*Math.pow(v,.41666)-.055}var ze,Mi=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ze===void 0&&(ze=ds("canvas")),ze.width=t.width,ze.height=t.height;let n=ze.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ze}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ds("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let l=0;l<s.length;l++)s[l]=je(s[l]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(je(e[n]/255)*255):e[n]=je(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tr=0,wi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=vn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let l=0,h=i.length;l<h;l++)i[l].isDataTexture?s.push(ni(i[l].image)):s.push(ni(i[l]))}else s=ni(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function ni(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap?Mi.getDataURL(v):v.data?{data:Array.from(v.data),width:v.width,height:v.height,type:v.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var er=0,tn=class v extends Qe{constructor(t=v.DEFAULT_IMAGE,e=v.DEFAULT_MAPPING,n=Ke,i=Ke,s=Zs,l=Oi,h=Ns,d=ks,o=v.DEFAULT_ANISOTROPY,r=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=vn(),this.name="",this.source=new wi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=l,this.anisotropy=o,this.format=h,this.internalFormat=null,this.type=d,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=r,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ds)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zn:t.x=t.x-Math.floor(t.x);break;case Ke:t.x=t.x<0?0:1;break;case is:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zn:t.y=t.y-Math.floor(t.y);break;case Ke:t.y=t.y<0?0:1;break;case is:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Ds;tn.DEFAULT_ANISOTROPY=1;var pn=class v{constructor(t=0,e=0,n=0,i=1){v.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,l=t.elements;return this.x=l[0]*e+l[4]*n+l[8]*i+l[12]*s,this.y=l[1]*e+l[5]*n+l[9]*i+l[13]*s,this.z=l[2]*e+l[6]*n+l[10]*i+l[14]*s,this.w=l[3]*e+l[7]*n+l[11]*i+l[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,d=t.elements,o=d[0],r=d[4],a=d[8],c=d[1],u=d[5],f=d[9],m=d[2],p=d[6],g=d[10];if(Math.abs(r-c)<.01&&Math.abs(a-m)<.01&&Math.abs(f-p)<.01){if(Math.abs(r+c)<.1&&Math.abs(a+m)<.1&&Math.abs(f+p)<.1&&Math.abs(o+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(o+1)/2,M=(u+1)/2,y=(g+1)/2,w=(r+c)/4,D=(a+m)/4,L=(f+p)/4;return x>M&&x>y?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=w/n,s=D/n):M>y?M<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(M),n=w/i,s=L/i):y<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(y),n=D/s,i=L/s),this.set(n,i,s,e),this}let _=Math.sqrt((p-f)*(p-f)+(a-m)*(a-m)+(c-r)*(c-r));return Math.abs(_)<.001&&(_=1),this.x=(p-f)/_,this.y=(a-m)/_,this.z=(c-r)/_,this.w=Math.acos((o+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Te=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,l,h){let d=n[i+0],o=n[i+1],r=n[i+2],a=n[i+3],c=s[l+0],u=s[l+1],f=s[l+2],m=s[l+3];if(h===0){t[e+0]=d,t[e+1]=o,t[e+2]=r,t[e+3]=a;return}if(h===1){t[e+0]=c,t[e+1]=u,t[e+2]=f,t[e+3]=m;return}if(a!==m||d!==c||o!==u||r!==f){let p=1-h,g=d*c+o*u+r*f+a*m,_=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let y=Math.sqrt(x),w=Math.atan2(y,g*_);p=Math.sin(p*w)/y,h=Math.sin(h*w)/y}let M=h*_;if(d=d*p+c*M,o=o*p+u*M,r=r*p+f*M,a=a*p+m*M,p===1-h){let y=1/Math.sqrt(d*d+o*o+r*r+a*a);d*=y,o*=y,r*=y,a*=y}}t[e]=d,t[e+1]=o,t[e+2]=r,t[e+3]=a}static multiplyQuaternionsFlat(t,e,n,i,s,l){let h=n[i],d=n[i+1],o=n[i+2],r=n[i+3],a=s[l],c=s[l+1],u=s[l+2],f=s[l+3];return t[e]=h*f+r*a+d*u-o*c,t[e+1]=d*f+r*c+o*a-h*u,t[e+2]=o*f+r*u+h*c-d*a,t[e+3]=r*f-h*a-d*c-o*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,l=t._order,h=Math.cos,d=Math.sin,o=h(n/2),r=h(i/2),a=h(s/2),c=d(n/2),u=d(i/2),f=d(s/2);switch(l){case"XYZ":this._x=c*r*a+o*u*f,this._y=o*u*a-c*r*f,this._z=o*r*f+c*u*a,this._w=o*r*a-c*u*f;break;case"YXZ":this._x=c*r*a+o*u*f,this._y=o*u*a-c*r*f,this._z=o*r*f-c*u*a,this._w=o*r*a+c*u*f;break;case"ZXY":this._x=c*r*a-o*u*f,this._y=o*u*a+c*r*f,this._z=o*r*f+c*u*a,this._w=o*r*a-c*u*f;break;case"ZYX":this._x=c*r*a-o*u*f,this._y=o*u*a+c*r*f,this._z=o*r*f-c*u*a,this._w=o*r*a+c*u*f;break;case"YZX":this._x=c*r*a+o*u*f,this._y=o*u*a+c*r*f,this._z=o*r*f-c*u*a,this._w=o*r*a-c*u*f;break;case"XZY":this._x=c*r*a-o*u*f,this._y=o*u*a-c*r*f,this._z=o*r*f+c*u*a,this._w=o*r*a+c*u*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+l)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],l=e[1],h=e[5],d=e[9],o=e[2],r=e[6],a=e[10],c=n+h+a;if(c>0){let u=.5/Math.sqrt(c+1);this._w=.25/u,this._x=(r-d)*u,this._y=(s-o)*u,this._z=(l-i)*u}else if(n>h&&n>a){let u=2*Math.sqrt(1+n-h-a);this._w=(r-d)/u,this._x=.25*u,this._y=(i+l)/u,this._z=(s+o)/u}else if(h>a){let u=2*Math.sqrt(1+h-n-a);this._w=(s-o)/u,this._x=(i+l)/u,this._y=.25*u,this._z=(d+r)/u}else{let u=2*Math.sqrt(1+a-n-h);this._w=(l-i)/u,this._x=(s+o)/u,this._y=(d+r)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,l=t._w,h=e._x,d=e._y,o=e._z,r=e._w;return this._x=n*r+l*h+i*o-s*d,this._y=i*r+l*d+s*h-n*o,this._z=s*r+l*o+n*d-i*h,this._w=l*r-n*h-i*d-s*o,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,l=this._w,h=l*t._w+n*t._x+i*t._y+s*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=l,this._x=n,this._y=i,this._z=s,this;let d=1-h*h;if(d<=Number.EPSILON){let u=1-e;return this._w=u*l+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}let o=Math.sqrt(d),r=Math.atan2(o,h),a=Math.sin((1-e)*r)/o,c=Math.sin(e*r)/o;return this._w=l*a+this._w*c,this._x=n*a+this._x*c,this._y=i*a+this._y*c,this._z=s*a+this._z*c,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class v{constructor(t=0,e=0,n=0){v.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gs.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gs.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,l=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*l,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*l,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*l,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,l=t.y,h=t.z,d=t.w,o=2*(l*i-h*n),r=2*(h*e-s*i),a=2*(s*n-l*e);return this.x=e+d*o+l*a-h*r,this.y=n+d*r+h*o-s*a,this.z=i+d*a+s*r-l*o,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,l=e.x,h=e.y,d=e.z;return this.x=i*d-s*h,this.y=s*l-n*d,this.z=n*h-i*l,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ii.copy(this).projectOnVector(t),this.sub(ii)}reflect(t){return this.sub(ii.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ii=new P,gs=new Te,De=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(re.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(re.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=re.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let l=0,h=s.count;l<h;l++)t.isMesh===!0?t.getVertexPosition(l,re):re.fromBufferAttribute(s,l),re.applyMatrix4(t.matrixWorld),this.expandByPoint(re);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mn.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mn.copy(n.boundingBox)),Mn.applyMatrix4(t.matrixWorld),this.union(Mn)}let i=t.children;for(let s=0,l=i.length;s<l;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,re),re.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cn),wn.subVectors(this.max,cn),He.subVectors(t.a,cn),Ve.subVectors(t.b,cn),Ge.subVectors(t.c,cn),be.subVectors(Ve,He),Me.subVectors(Ge,Ve),Re.subVectors(He,Ge);let e=[0,-be.z,be.y,0,-Me.z,Me.y,0,-Re.z,Re.y,be.z,0,-be.x,Me.z,0,-Me.x,Re.z,0,-Re.x,-be.y,be.x,0,-Me.y,Me.x,0,-Re.y,Re.x,0];return!si(e,He,Ve,Ge,wn)||(e=[1,0,0,0,1,0,0,0,1],!si(e,He,Ve,Ge,wn))?!1:(Sn.crossVectors(be,Me),e=[Sn.x,Sn.y,Sn.z],si(e,He,Ve,Ge,wn))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,re).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(re).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ge[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ge[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ge[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ge[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ge[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ge[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ge[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ge[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ge),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ge=[new P,new P,new P,new P,new P,new P,new P,new P],re=new P,Mn=new De,He=new P,Ve=new P,Ge=new P,be=new P,Me=new P,Re=new P,cn=new P,wn=new P,Sn=new P,Ce=new P;function si(v,t,e,n,i){for(let s=0,l=v.length-3;s<=l;s+=3){Ce.fromArray(v,s);let h=i.x*Math.abs(Ce.x)+i.y*Math.abs(Ce.y)+i.z*Math.abs(Ce.z),d=t.dot(Ce),o=e.dot(Ce),r=n.dot(Ce);if(Math.max(-Math.max(d,o,r),Math.min(d,o,r))>h)return!1}return!0}var nr=new De,hn=new P,ri=new P,en=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):nr.setFromPoints(t).getCenter(n);let i=0;for(let s=0,l=t.length;s<l;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hn.subVectors(t,this.center);let e=hn.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(hn,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ri.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hn.copy(t.center).add(ri)),this.expandByPoint(hn.copy(t.center).sub(ri))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},_e=new P,ai=new P,En=new P,we=new P,oi=new P,Tn=new P,li=new P,Si=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_e)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_e.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_e.copy(this.origin).addScaledVector(this.direction,e),_e.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ai.copy(t).add(e).multiplyScalar(.5),En.copy(e).sub(t).normalize(),we.copy(this.origin).sub(ai);let s=t.distanceTo(e)*.5,l=-this.direction.dot(En),h=we.dot(this.direction),d=-we.dot(En),o=we.lengthSq(),r=Math.abs(1-l*l),a,c,u,f;if(r>0)if(a=l*d-h,c=l*h-d,f=s*r,a>=0)if(c>=-f)if(c<=f){let m=1/r;a*=m,c*=m,u=a*(a+l*c+2*h)+c*(l*a+c+2*d)+o}else c=s,a=Math.max(0,-(l*c+h)),u=-a*a+c*(c+2*d)+o;else c=-s,a=Math.max(0,-(l*c+h)),u=-a*a+c*(c+2*d)+o;else c<=-f?(a=Math.max(0,-(-l*s+h)),c=a>0?-s:Math.min(Math.max(-s,-d),s),u=-a*a+c*(c+2*d)+o):c<=f?(a=0,c=Math.min(Math.max(-s,-d),s),u=c*(c+2*d)+o):(a=Math.max(0,-(l*s+h)),c=a>0?s:Math.min(Math.max(-s,-d),s),u=-a*a+c*(c+2*d)+o);else c=l>0?-s:s,a=Math.max(0,-(l*c+h)),u=-a*a+c*(c+2*d)+o;return n&&n.copy(this.origin).addScaledVector(this.direction,a),i&&i.copy(ai).addScaledVector(En,c),u}intersectSphere(t,e){_e.subVectors(t.center,this.origin);let n=_e.dot(this.direction),i=_e.dot(_e)-n*n,s=t.radius*t.radius;if(i>s)return null;let l=Math.sqrt(s-i),h=n-l,d=n+l;return d<0?null:h<0?this.at(d,e):this.at(h,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,l,h,d,o=1/this.direction.x,r=1/this.direction.y,a=1/this.direction.z,c=this.origin;return o>=0?(n=(t.min.x-c.x)*o,i=(t.max.x-c.x)*o):(n=(t.max.x-c.x)*o,i=(t.min.x-c.x)*o),r>=0?(s=(t.min.y-c.y)*r,l=(t.max.y-c.y)*r):(s=(t.max.y-c.y)*r,l=(t.min.y-c.y)*r),n>l||s>i||((s>n||isNaN(n))&&(n=s),(l<i||isNaN(i))&&(i=l),a>=0?(h=(t.min.z-c.z)*a,d=(t.max.z-c.z)*a):(h=(t.max.z-c.z)*a,d=(t.min.z-c.z)*a),n>d||h>i)||((h>n||n!==n)&&(n=h),(d<i||i!==i)&&(i=d),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,_e)!==null}intersectTriangle(t,e,n,i,s){oi.subVectors(e,t),Tn.subVectors(n,t),li.crossVectors(oi,Tn);let l=this.direction.dot(li),h;if(l>0){if(i)return null;h=1}else if(l<0)h=-1,l=-l;else return null;we.subVectors(this.origin,t);let d=h*this.direction.dot(Tn.crossVectors(we,Tn));if(d<0)return null;let o=h*this.direction.dot(oi.cross(we));if(o<0||d+o>l)return null;let r=-h*we.dot(li);return r<0?null:this.at(r/l,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fe=class v{constructor(t,e,n,i,s,l,h,d,o,r,a,c,u,f,m,p){v.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,l,h,d,o,r,a,c,u,f,m,p)}set(t,e,n,i,s,l,h,d,o,r,a,c,u,f,m,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=l,g[9]=h,g[13]=d,g[2]=o,g[6]=r,g[10]=a,g[14]=c,g[3]=u,g[7]=f,g[11]=m,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new v().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/We.setFromMatrixColumn(t,0).length(),s=1/We.setFromMatrixColumn(t,1).length(),l=1/We.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*l,e[9]=n[9]*l,e[10]=n[10]*l,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,l=Math.cos(n),h=Math.sin(n),d=Math.cos(i),o=Math.sin(i),r=Math.cos(s),a=Math.sin(s);if(t.order==="XYZ"){let c=l*r,u=l*a,f=h*r,m=h*a;e[0]=d*r,e[4]=-d*a,e[8]=o,e[1]=u+f*o,e[5]=c-m*o,e[9]=-h*d,e[2]=m-c*o,e[6]=f+u*o,e[10]=l*d}else if(t.order==="YXZ"){let c=d*r,u=d*a,f=o*r,m=o*a;e[0]=c+m*h,e[4]=f*h-u,e[8]=l*o,e[1]=l*a,e[5]=l*r,e[9]=-h,e[2]=u*h-f,e[6]=m+c*h,e[10]=l*d}else if(t.order==="ZXY"){let c=d*r,u=d*a,f=o*r,m=o*a;e[0]=c-m*h,e[4]=-l*a,e[8]=f+u*h,e[1]=u+f*h,e[5]=l*r,e[9]=m-c*h,e[2]=-l*o,e[6]=h,e[10]=l*d}else if(t.order==="ZYX"){let c=l*r,u=l*a,f=h*r,m=h*a;e[0]=d*r,e[4]=f*o-u,e[8]=c*o+m,e[1]=d*a,e[5]=m*o+c,e[9]=u*o-f,e[2]=-o,e[6]=h*d,e[10]=l*d}else if(t.order==="YZX"){let c=l*d,u=l*o,f=h*d,m=h*o;e[0]=d*r,e[4]=m-c*a,e[8]=f*a+u,e[1]=a,e[5]=l*r,e[9]=-h*r,e[2]=-o*r,e[6]=u*a+f,e[10]=c-m*a}else if(t.order==="XZY"){let c=l*d,u=l*o,f=h*d,m=h*o;e[0]=d*r,e[4]=-a,e[8]=o*r,e[1]=c*a+m,e[5]=l*r,e[9]=u*a-f,e[2]=f*a-u,e[6]=h*r,e[10]=m*a+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ir,t,sr)}lookAt(t,e,n){let i=this.elements;return ee.subVectors(t,e),ee.lengthSq()===0&&(ee.z=1),ee.normalize(),Se.crossVectors(n,ee),Se.lengthSq()===0&&(Math.abs(n.z)===1?ee.x+=1e-4:ee.z+=1e-4,ee.normalize(),Se.crossVectors(n,ee)),Se.normalize(),An.crossVectors(ee,Se),i[0]=Se.x,i[4]=An.x,i[8]=ee.x,i[1]=Se.y,i[5]=An.y,i[9]=ee.y,i[2]=Se.z,i[6]=An.z,i[10]=ee.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,l=n[0],h=n[4],d=n[8],o=n[12],r=n[1],a=n[5],c=n[9],u=n[13],f=n[2],m=n[6],p=n[10],g=n[14],_=n[3],x=n[7],M=n[11],y=n[15],w=i[0],D=i[4],L=i[8],F=i[12],H=i[1],N=i[5],V=i[9],Y=i[13],st=i[2],pt=i[6],$=i[10],nt=i[14],j=i[3],ht=i[7],vt=i[11],bt=i[15];return s[0]=l*w+h*H+d*st+o*j,s[4]=l*D+h*N+d*pt+o*ht,s[8]=l*L+h*V+d*$+o*vt,s[12]=l*F+h*Y+d*nt+o*bt,s[1]=r*w+a*H+c*st+u*j,s[5]=r*D+a*N+c*pt+u*ht,s[9]=r*L+a*V+c*$+u*vt,s[13]=r*F+a*Y+c*nt+u*bt,s[2]=f*w+m*H+p*st+g*j,s[6]=f*D+m*N+p*pt+g*ht,s[10]=f*L+m*V+p*$+g*vt,s[14]=f*F+m*Y+p*nt+g*bt,s[3]=_*w+x*H+M*st+y*j,s[7]=_*D+x*N+M*pt+y*ht,s[11]=_*L+x*V+M*$+y*vt,s[15]=_*F+x*Y+M*nt+y*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],l=t[1],h=t[5],d=t[9],o=t[13],r=t[2],a=t[6],c=t[10],u=t[14],f=t[3],m=t[7],p=t[11],g=t[15];return f*(+s*d*a-i*o*a-s*h*c+n*o*c+i*h*u-n*d*u)+m*(+e*d*u-e*o*c+s*l*c-i*l*u+i*o*r-s*d*r)+p*(+e*o*a-e*h*u-s*l*a+n*l*u+s*h*r-n*o*r)+g*(-i*h*r-e*d*a+e*h*c+i*l*a-n*l*c+n*d*r)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],l=t[4],h=t[5],d=t[6],o=t[7],r=t[8],a=t[9],c=t[10],u=t[11],f=t[12],m=t[13],p=t[14],g=t[15],_=a*p*o-m*c*o+m*d*u-h*p*u-a*d*g+h*c*g,x=f*c*o-r*p*o-f*d*u+l*p*u+r*d*g-l*c*g,M=r*m*o-f*a*o+f*h*u-l*m*u-r*h*g+l*a*g,y=f*a*d-r*m*d-f*h*c+l*m*c+r*h*p-l*a*p,w=e*_+n*x+i*M+s*y;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/w;return t[0]=_*D,t[1]=(m*c*s-a*p*s-m*i*u+n*p*u+a*i*g-n*c*g)*D,t[2]=(h*p*s-m*d*s+m*i*o-n*p*o-h*i*g+n*d*g)*D,t[3]=(a*d*s-h*c*s-a*i*o+n*c*o+h*i*u-n*d*u)*D,t[4]=x*D,t[5]=(r*p*s-f*c*s+f*i*u-e*p*u-r*i*g+e*c*g)*D,t[6]=(f*d*s-l*p*s-f*i*o+e*p*o+l*i*g-e*d*g)*D,t[7]=(l*c*s-r*d*s+r*i*o-e*c*o-l*i*u+e*d*u)*D,t[8]=M*D,t[9]=(f*a*s-r*m*s-f*n*u+e*m*u+r*n*g-e*a*g)*D,t[10]=(l*m*s-f*h*s+f*n*o-e*m*o-l*n*g+e*h*g)*D,t[11]=(r*h*s-l*a*s-r*n*o+e*a*o+l*n*u-e*h*u)*D,t[12]=y*D,t[13]=(r*m*i-f*a*i+f*n*c-e*m*c-r*n*p+e*a*p)*D,t[14]=(f*h*i-l*m*i-f*n*d+e*m*d+l*n*p-e*h*p)*D,t[15]=(l*a*i-r*h*i+r*n*d-e*a*d-l*n*c+e*h*c)*D,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,l=t.x,h=t.y,d=t.z,o=s*l,r=s*h;return this.set(o*l+n,o*h-i*d,o*d+i*h,0,o*h+i*d,r*h+n,r*d-i*l,0,o*d-i*h,r*d+i*l,s*d*d+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,l){return this.set(1,n,s,0,t,1,l,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,l=e._y,h=e._z,d=e._w,o=s+s,r=l+l,a=h+h,c=s*o,u=s*r,f=s*a,m=l*r,p=l*a,g=h*a,_=d*o,x=d*r,M=d*a,y=n.x,w=n.y,D=n.z;return i[0]=(1-(m+g))*y,i[1]=(u+M)*y,i[2]=(f-x)*y,i[3]=0,i[4]=(u-M)*w,i[5]=(1-(c+g))*w,i[6]=(p+_)*w,i[7]=0,i[8]=(f+x)*D,i[9]=(p-_)*D,i[10]=(1-(c+m))*D,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=We.set(i[0],i[1],i[2]).length(),l=We.set(i[4],i[5],i[6]).length(),h=We.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],ae.copy(this);let o=1/s,r=1/l,a=1/h;return ae.elements[0]*=o,ae.elements[1]*=o,ae.elements[2]*=o,ae.elements[4]*=r,ae.elements[5]*=r,ae.elements[6]*=r,ae.elements[8]*=a,ae.elements[9]*=a,ae.elements[10]*=a,e.setFromRotationMatrix(ae),n.x=s,n.y=l,n.z=h,this}makePerspective(t,e,n,i,s,l,h=bn){let d=this.elements,o=2*s/(e-t),r=2*s/(n-i),a=(e+t)/(e-t),c=(n+i)/(n-i),u,f;if(h===bn)u=-(l+s)/(l-s),f=-2*l*s/(l-s);else if(h===fs)u=-l/(l-s),f=-l*s/(l-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return d[0]=o,d[4]=0,d[8]=a,d[12]=0,d[1]=0,d[5]=r,d[9]=c,d[13]=0,d[2]=0,d[6]=0,d[10]=u,d[14]=f,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,e,n,i,s,l,h=bn){let d=this.elements,o=1/(e-t),r=1/(n-i),a=1/(l-s),c=(e+t)*o,u=(n+i)*r,f,m;if(h===bn)f=(l+s)*a,m=-2*a;else if(h===fs)f=s*a,m=-1*a;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return d[0]=2*o,d[4]=0,d[8]=0,d[12]=-c,d[1]=0,d[5]=2*r,d[9]=0,d[13]=-u,d[2]=0,d[6]=0,d[10]=m,d[14]=-f,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},We=new P,ae=new fe,ir=new P(0,0,0),sr=new P(1,1,1),Se=new P,An=new P,ee=new P,_s=new fe,vs=new Te,Ue=class v{constructor(t=0,e=0,n=0,i=v.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],l=i[4],h=i[8],d=i[1],o=i[5],r=i[9],a=i[2],c=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Kt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-r,u),this._z=Math.atan2(-l,s)):(this._x=Math.atan2(c,o),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(r,-1,1)),Math.abs(r)<.9999999?(this._y=Math.atan2(h,u),this._z=Math.atan2(d,o)):(this._y=Math.atan2(-a,s),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-a,u),this._z=Math.atan2(-l,o)):(this._y=0,this._z=Math.atan2(d,s));break;case"ZYX":this._y=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,u),this._z=Math.atan2(d,s)):(this._x=0,this._z=Math.atan2(-l,o));break;case"YZX":this._z=Math.asin(Kt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-r,o),this._y=Math.atan2(-a,s)):(this._x=0,this._y=Math.atan2(h,u));break;case"XZY":this._z=Math.asin(-Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(c,o),this._y=Math.atan2(h,s)):(this._x=Math.atan2(-r,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _s.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_s,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vs.setFromEuler(this),this.setFromQuaternion(vs,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ue.DEFAULT_ORDER="XYZ";var Ei=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rr=0,xs=new P,Xe=new Te,ve=new fe,Rn=new P,un=new P,ar=new P,or=new Te,ys=new P(1,0,0),bs=new P(0,1,0),Ms=new P(0,0,1),ws={type:"added"},lr={type:"removed"},qe={type:"childadded",child:null},ci={type:"childremoved",child:null},Ae=class v extends Qe{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=v.DEFAULT_UP.clone();let t=new P,e=new Ue,n=new Te,i=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function l(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fe},normalMatrix:{value:new yt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=v.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=v.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ei,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xe.setFromAxisAngle(t,e),this.quaternion.multiply(Xe),this}rotateOnWorldAxis(t,e){return Xe.setFromAxisAngle(t,e),this.quaternion.premultiply(Xe),this}rotateX(t){return this.rotateOnAxis(ys,t)}rotateY(t){return this.rotateOnAxis(bs,t)}rotateZ(t){return this.rotateOnAxis(Ms,t)}translateOnAxis(t,e){return xs.copy(t).applyQuaternion(this.quaternion),this.position.add(xs.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ys,t)}translateY(t){return this.translateOnAxis(bs,t)}translateZ(t){return this.translateOnAxis(Ms,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ve.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Rn.copy(t):Rn.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),un.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ve.lookAt(un,Rn,this.up):ve.lookAt(Rn,un,this.up),this.quaternion.setFromRotationMatrix(ve),i&&(ve.extractRotation(i.matrixWorld),Xe.setFromRotationMatrix(ve),this.quaternion.premultiply(Xe.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ws),qe.child=t,this.dispatchEvent(qe),qe.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lr),ci.child=t,this.dispatchEvent(ci),ci.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ve.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ve.multiply(t.parent.matrixWorld)),t.applyMatrix4(ve),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ws),qe.child=t,this.dispatchEvent(qe),qe.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let l=this.children[n].getObjectByProperty(t,e);if(l!==void 0)return l}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(un,t,ar),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(un,or,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(h,d){return h[d.uuid]===void 0&&(h[d.uuid]=d.toJSON(t)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let d=h.shapes;if(Array.isArray(d))for(let o=0,r=d.length;o<r;o++){let a=d[o];s(t.shapes,a)}else s(t.shapes,d)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let d=0,o=this.material.length;d<o;d++)h.push(s(t.materials,this.material[d]));i.material=h}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let h=0;h<this.children.length;h++)i.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let h=0;h<this.animations.length;h++){let d=this.animations[h];i.animations.push(s(t.animations,d))}}if(e){let h=l(t.geometries),d=l(t.materials),o=l(t.textures),r=l(t.images),a=l(t.shapes),c=l(t.skeletons),u=l(t.animations),f=l(t.nodes);h.length>0&&(n.geometries=h),d.length>0&&(n.materials=d),o.length>0&&(n.textures=o),r.length>0&&(n.images=r),a.length>0&&(n.shapes=a),c.length>0&&(n.skeletons=c),u.length>0&&(n.animations=u),f.length>0&&(n.nodes=f)}return n.object=i,n;function l(h){let d=[];for(let o in h){let r=h[o];delete r.metadata,d.push(r)}return d}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ae.DEFAULT_UP=new P(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var oe=new P,xe=new P,hi=new P,ye=new P,Ye=new P,Ze=new P,Ss=new P,ui=new P,fi=new P,di=new P,pi=new pn,mi=new pn,gi=new pn,Le=class v{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),oe.subVectors(t,e),i.cross(oe);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){oe.subVectors(i,e),xe.subVectors(n,e),hi.subVectors(t,e);let l=oe.dot(oe),h=oe.dot(xe),d=oe.dot(hi),o=xe.dot(xe),r=xe.dot(hi),a=l*o-h*h;if(a===0)return s.set(0,0,0),null;let c=1/a,u=(o*d-h*r)*c,f=(l*r-h*d)*c;return s.set(1-u-f,f,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ye)===null?!1:ye.x>=0&&ye.y>=0&&ye.x+ye.y<=1}static getInterpolation(t,e,n,i,s,l,h,d){return this.getBarycoord(t,e,n,i,ye)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(s,ye.x),d.addScaledVector(l,ye.y),d.addScaledVector(h,ye.z),d)}static getInterpolatedAttribute(t,e,n,i,s,l){return pi.setScalar(0),mi.setScalar(0),gi.setScalar(0),pi.fromBufferAttribute(t,e),mi.fromBufferAttribute(t,n),gi.fromBufferAttribute(t,i),l.setScalar(0),l.addScaledVector(pi,s.x),l.addScaledVector(mi,s.y),l.addScaledVector(gi,s.z),l}static isFrontFacing(t,e,n,i){return oe.subVectors(n,e),xe.subVectors(t,e),oe.cross(xe).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oe.subVectors(this.c,this.b),xe.subVectors(this.a,this.b),oe.cross(xe).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return v.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return v.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return v.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return v.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return v.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,l,h;Ye.subVectors(i,n),Ze.subVectors(s,n),ui.subVectors(t,n);let d=Ye.dot(ui),o=Ze.dot(ui);if(d<=0&&o<=0)return e.copy(n);fi.subVectors(t,i);let r=Ye.dot(fi),a=Ze.dot(fi);if(r>=0&&a<=r)return e.copy(i);let c=d*a-r*o;if(c<=0&&d>=0&&r<=0)return l=d/(d-r),e.copy(n).addScaledVector(Ye,l);di.subVectors(t,s);let u=Ye.dot(di),f=Ze.dot(di);if(f>=0&&u<=f)return e.copy(s);let m=u*o-d*f;if(m<=0&&o>=0&&f<=0)return h=o/(o-f),e.copy(n).addScaledVector(Ze,h);let p=r*f-u*a;if(p<=0&&a-r>=0&&u-f>=0)return Ss.subVectors(s,i),h=(a-r)/(a-r+(u-f)),e.copy(i).addScaledVector(Ss,h);let g=1/(p+m+c);return l=m*g,h=c*g,e.copy(n).addScaledVector(Ye,l).addScaledVector(Ze,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bs={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ee={h:0,s:0,l:0},Cn={h:0,s:0,l:0};function _i(v,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?v+(t-v)*6*e:e<1/2?t:e<2/3?v+(t-v)*6*(2/3-e):v}var mt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=se.workingColorSpace){if(t=Ks(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,l=2*n-s;this.r=_i(l,s,t+1/3),this.g=_i(l,s,t),this.b=_i(l,s,t-1/3)}return se.toWorkingColorSpace(this,i),this}setStyle(t,e=ue){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,l=i[1],h=i[2];switch(l){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],l=s.length;if(l===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(l===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ue){let n=Bs[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=je(t.r),this.g=je(t.g),this.b=je(t.b),this}copyLinearToSRGB(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ue){return se.fromWorkingColorSpace(Yt.copy(this),t),Math.round(Kt(Yt.r*255,0,255))*65536+Math.round(Kt(Yt.g*255,0,255))*256+Math.round(Kt(Yt.b*255,0,255))}getHexString(t=ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Yt.copy(this),e);let n=Yt.r,i=Yt.g,s=Yt.b,l=Math.max(n,i,s),h=Math.min(n,i,s),d,o,r=(h+l)/2;if(h===l)d=0,o=0;else{let a=l-h;switch(o=r<=.5?a/(l+h):a/(2-l-h),l){case n:d=(i-s)/a+(i<s?6:0);break;case i:d=(s-n)/a+2;break;case s:d=(n-i)/a+4;break}d/=6}return t.h=d,t.s=o,t.l=r,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Yt.copy(this),e),t.r=Yt.r,t.g=Yt.g,t.b=Yt.b,t}getStyle(t=ue){se.fromWorkingColorSpace(Yt.copy(this),t);let e=Yt.r,n=Yt.g,i=Yt.b;return t!==ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ee),this.setHSL(Ee.h+t,Ee.s+e,Ee.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ee),t.getHSL(Cn);let n=Qn(Ee.h,Cn.h,e),i=Qn(Ee.s,Cn.s,e),s=Qn(Ee.l,Cn.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new mt;mt.NAMES=Bs;var cr=0,mn=class extends Qe{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cr++}),this.uuid=vn(),this.name="",this.type="Material",this.blending=qi,this.side=dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zi,this.blendDst=$i,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Bn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hs,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Be,this.stencilZFail=Be,this.stencilZPass=Be,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(n.blending=this.blending),this.side!==dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Zi&&(n.blendSrc=this.blendSrc),this.blendDst!==$i&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hs&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Be&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Be&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Be&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let l=[];for(let h in s){let d=s[h];delete d.metadata,l.push(d)}return l}if(e){let s=i(t.textures),l=i(t.images);s.length>0&&(n.textures=s),l.length>0&&(n.images=l)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},gn=class extends mn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ue,this.combine=Ls,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ot=new P,Pn=new Nt,Ft=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=us,this.updateRanges=[],this.gpuType=$s,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix3(t),this.setXY(e,Pn.x,Pn.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ot.fromBufferAttribute(this,e),Ot.applyMatrix3(t),this.setXYZ(e,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ot.fromBufferAttribute(this,e),Ot.applyMatrix4(t),this.setXYZ(e,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ot.fromBufferAttribute(this,e),Ot.applyNormalMatrix(t),this.setXYZ(e,Ot.x,Ot.y,Ot.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ot.fromBufferAttribute(this,e),Ot.transformDirection(t),this.setXYZ(e,Ot.x,Ot.y,Ot.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=on(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$t(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=on(e,this.array)),e}setX(t,e){return this.normalized&&(e=$t(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=on(e,this.array)),e}setY(t,e){return this.normalized&&(e=$t(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=on(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$t(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=on(e,this.array)),e}setW(t,e){return this.normalized&&(e=$t(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$t(e,this.array),n=$t(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=$t(e,this.array),n=$t(n,this.array),i=$t(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=$t(e,this.array),n=$t(n,this.array),i=$t(i,this.array),s=$t(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==us&&(t.usage=this.usage),t}};var Ti=class extends Ft{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ai=class extends Ft{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Zt=class extends Ft{constructor(t,e,n){super(new Float32Array(t),e,n)}},hr=0,ie=new fe,vi=new Ae,$e=new P,ne=new De,fn=new De,Gt=new P,le=class v extends Qe{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hr++}),this.uuid=vn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(js(t)?Ai:Ti)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new yt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ie.makeRotationFromQuaternion(t),this.applyMatrix4(ie),this}rotateX(t){return ie.makeRotationX(t),this.applyMatrix4(ie),this}rotateY(t){return ie.makeRotationY(t),this.applyMatrix4(ie),this}rotateZ(t){return ie.makeRotationZ(t),this.applyMatrix4(ie),this}translate(t,e,n){return ie.makeTranslation(t,e,n),this.applyMatrix4(ie),this}scale(t,e,n){return ie.makeScale(t,e,n),this.applyMatrix4(ie),this}lookAt(t){return vi.lookAt(t),vi.updateMatrix(),this.applyMatrix4(vi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($e).negate(),this.translate($e.x,$e.y,$e.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Zt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new De);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];ne.setFromBufferAttribute(s),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,ne.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,ne.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(ne.min),this.boundingBox.expandByPoint(ne.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new en);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let n=this.boundingSphere.center;if(ne.setFromBufferAttribute(t),e)for(let s=0,l=e.length;s<l;s++){let h=e[s];fn.setFromBufferAttribute(h),this.morphTargetsRelative?(Gt.addVectors(ne.min,fn.min),ne.expandByPoint(Gt),Gt.addVectors(ne.max,fn.max),ne.expandByPoint(Gt)):(ne.expandByPoint(fn.min),ne.expandByPoint(fn.max))}ne.getCenter(n);let i=0;for(let s=0,l=t.count;s<l;s++)Gt.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Gt));if(e)for(let s=0,l=e.length;s<l;s++){let h=e[s],d=this.morphTargetsRelative;for(let o=0,r=h.count;o<r;o++)Gt.fromBufferAttribute(h,o),d&&($e.fromBufferAttribute(t,o),Gt.add($e)),i=Math.max(i,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*n.count),4));let l=this.getAttribute("tangent"),h=[],d=[];for(let L=0;L<n.count;L++)h[L]=new P,d[L]=new P;let o=new P,r=new P,a=new P,c=new Nt,u=new Nt,f=new Nt,m=new P,p=new P;function g(L,F,H){o.fromBufferAttribute(n,L),r.fromBufferAttribute(n,F),a.fromBufferAttribute(n,H),c.fromBufferAttribute(s,L),u.fromBufferAttribute(s,F),f.fromBufferAttribute(s,H),r.sub(o),a.sub(o),u.sub(c),f.sub(c);let N=1/(u.x*f.y-f.x*u.y);isFinite(N)&&(m.copy(r).multiplyScalar(f.y).addScaledVector(a,-u.y).multiplyScalar(N),p.copy(a).multiplyScalar(u.x).addScaledVector(r,-f.x).multiplyScalar(N),h[L].add(m),h[F].add(m),h[H].add(m),d[L].add(p),d[F].add(p),d[H].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let L=0,F=_.length;L<F;++L){let H=_[L],N=H.start,V=H.count;for(let Y=N,st=N+V;Y<st;Y+=3)g(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}let x=new P,M=new P,y=new P,w=new P;function D(L){y.fromBufferAttribute(i,L),w.copy(y);let F=h[L];x.copy(F),x.sub(y.multiplyScalar(y.dot(F))).normalize(),M.crossVectors(w,F);let N=M.dot(d[L])<0?-1:1;l.setXYZW(L,x.x,x.y,x.z,N)}for(let L=0,F=_.length;L<F;++L){let H=_[L],N=H.start,V=H.count;for(let Y=N,st=N+V;Y<st;Y+=3)D(t.getX(Y+0)),D(t.getX(Y+1)),D(t.getX(Y+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ft(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let c=0,u=n.count;c<u;c++)n.setXYZ(c,0,0,0);let i=new P,s=new P,l=new P,h=new P,d=new P,o=new P,r=new P,a=new P;if(t)for(let c=0,u=t.count;c<u;c+=3){let f=t.getX(c+0),m=t.getX(c+1),p=t.getX(c+2);i.fromBufferAttribute(e,f),s.fromBufferAttribute(e,m),l.fromBufferAttribute(e,p),r.subVectors(l,s),a.subVectors(i,s),r.cross(a),h.fromBufferAttribute(n,f),d.fromBufferAttribute(n,m),o.fromBufferAttribute(n,p),h.add(r),d.add(r),o.add(r),n.setXYZ(f,h.x,h.y,h.z),n.setXYZ(m,d.x,d.y,d.z),n.setXYZ(p,o.x,o.y,o.z)}else for(let c=0,u=e.count;c<u;c+=3)i.fromBufferAttribute(e,c+0),s.fromBufferAttribute(e,c+1),l.fromBufferAttribute(e,c+2),r.subVectors(l,s),a.subVectors(i,s),r.cross(a),n.setXYZ(c+0,r.x,r.y,r.z),n.setXYZ(c+1,r.x,r.y,r.z),n.setXYZ(c+2,r.x,r.y,r.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Gt.fromBufferAttribute(t,e),Gt.normalize(),t.setXYZ(e,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function t(h,d){let o=h.array,r=h.itemSize,a=h.normalized,c=new o.constructor(d.length*r),u=0,f=0;for(let m=0,p=d.length;m<p;m++){h.isInterleavedBufferAttribute?u=d[m]*h.data.stride+h.offset:u=d[m]*r;for(let g=0;g<r;g++)c[f++]=o[u++]}return new Ft(c,r,a)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new v,n=this.index.array,i=this.attributes;for(let h in i){let d=i[h],o=t(d,n);e.setAttribute(h,o)}let s=this.morphAttributes;for(let h in s){let d=[],o=s[h];for(let r=0,a=o.length;r<a;r++){let c=o[r],u=t(c,n);d.push(u)}e.morphAttributes[h]=d}e.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let h=0,d=l.length;h<d;h++){let o=l[h];e.addGroup(o.start,o.count,o.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let d=this.parameters;for(let o in d)d[o]!==void 0&&(t[o]=d[o]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let d in n){let o=n[d];t.data.attributes[d]=o.toJSON(t.data)}let i={},s=!1;for(let d in this.morphAttributes){let o=this.morphAttributes[d],r=[];for(let a=0,c=o.length;a<c;a++){let u=o[a];r.push(u.toJSON(t.data))}r.length>0&&(i[d]=r,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(t.data.groups=JSON.parse(JSON.stringify(l)));let h=this.boundingSphere;return h!==null&&(t.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let o in i){let r=i[o];this.setAttribute(o,r.clone(e))}let s=t.morphAttributes;for(let o in s){let r=[],a=s[o];for(let c=0,u=a.length;c<u;c++)r.push(a[c].clone(e));this.morphAttributes[o]=r}this.morphTargetsRelative=t.morphTargetsRelative;let l=t.groups;for(let o=0,r=l.length;o<r;o++){let a=l[o];this.addGroup(a.start,a.count,a.materialIndex)}let h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());let d=t.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Es=new fe,Pe=new Si,In=new en,Ts=new P,Ln=new P,Dn=new P,Un=new P,xi=new P,kn=new P,As=new P,Nn=new P,de=class extends Ae{constructor(t=new le,e=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,l=i.length;s<l;s++){let h=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,l=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let h=this.morphTargetInfluences;if(s&&h){kn.set(0,0,0);for(let d=0,o=s.length;d<o;d++){let r=h[d],a=s[d];r!==0&&(xi.fromBufferAttribute(a,t),l?kn.addScaledVector(xi,r):kn.addScaledVector(xi.sub(e),r))}e.add(kn)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),In.copy(n.boundingSphere),In.applyMatrix4(s),Pe.copy(t.ray).recast(t.near),!(In.containsPoint(Pe.origin)===!1&&(Pe.intersectSphere(In,Ts)===null||Pe.origin.distanceToSquared(Ts)>(t.far-t.near)**2))&&(Es.copy(s).invert(),Pe.copy(t.ray).applyMatrix4(Es),!(n.boundingBox!==null&&Pe.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pe)))}_computeIntersections(t,e,n){let i,s=this.geometry,l=this.material,h=s.index,d=s.attributes.position,o=s.attributes.uv,r=s.attributes.uv1,a=s.attributes.normal,c=s.groups,u=s.drawRange;if(h!==null)if(Array.isArray(l))for(let f=0,m=c.length;f<m;f++){let p=c[f],g=l[p.materialIndex],_=Math.max(p.start,u.start),x=Math.min(h.count,Math.min(p.start+p.count,u.start+u.count));for(let M=_,y=x;M<y;M+=3){let w=h.getX(M),D=h.getX(M+1),L=h.getX(M+2);i=Fn(this,g,t,n,o,r,a,w,D,L),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let f=Math.max(0,u.start),m=Math.min(h.count,u.start+u.count);for(let p=f,g=m;p<g;p+=3){let _=h.getX(p),x=h.getX(p+1),M=h.getX(p+2);i=Fn(this,l,t,n,o,r,a,_,x,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(d!==void 0)if(Array.isArray(l))for(let f=0,m=c.length;f<m;f++){let p=c[f],g=l[p.materialIndex],_=Math.max(p.start,u.start),x=Math.min(d.count,Math.min(p.start+p.count,u.start+u.count));for(let M=_,y=x;M<y;M+=3){let w=M,D=M+1,L=M+2;i=Fn(this,g,t,n,o,r,a,w,D,L),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let f=Math.max(0,u.start),m=Math.min(d.count,u.start+u.count);for(let p=f,g=m;p<g;p+=3){let _=p,x=p+1,M=p+2;i=Fn(this,l,t,n,o,r,a,_,x,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function ur(v,t,e,n,i,s,l,h){let d;if(t.side===Ps?d=n.intersectTriangle(l,s,i,!0,h):d=n.intersectTriangle(i,s,l,t.side===dn,h),d===null)return null;Nn.copy(h),Nn.applyMatrix4(v.matrixWorld);let o=e.ray.origin.distanceTo(Nn);return o<e.near||o>e.far?null:{distance:o,point:Nn.clone(),object:v}}function Fn(v,t,e,n,i,s,l,h,d,o){v.getVertexPosition(h,Ln),v.getVertexPosition(d,Dn),v.getVertexPosition(o,Un);let r=ur(v,t,e,n,Ln,Dn,Un,As);if(r){let a=new P;Le.getBarycoord(As,Ln,Dn,Un,a),i&&(r.uv=Le.getInterpolatedAttribute(i,h,d,o,a,new Nt)),s&&(r.uv1=Le.getInterpolatedAttribute(s,h,d,o,a,new Nt)),l&&(r.normal=Le.getInterpolatedAttribute(l,h,d,o,a,new P),r.normal.dot(n.direction)>0&&r.normal.multiplyScalar(-1));let c={a:h,b:d,c:o,normal:new P,materialIndex:0};Le.getNormal(Ln,Dn,Un,c.normal),r.face=c,r.barycoord=a}return r}function fr(v){let t={};for(let e in v){t[e]={};for(let n in v[e]){let i=v[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Jt(v){let t={};for(let e=0;e<v.length;e++){let n=fr(v[e]);for(let i in n)t[i]=n[i]}return t}var dr=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pr=`#ifdef USE_ALPHAHASH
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
#endif`,mr=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gr=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_r=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vr=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xr=`#ifdef USE_AOMAP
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
#endif`,yr=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,br=`#ifdef USE_BATCHING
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
#endif`,Mr=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wr=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sr=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Er=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tr=`#ifdef USE_IRIDESCENCE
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
#endif`,Ar=`#ifdef USE_BUMPMAP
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
#endif`,Rr=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ir=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lr=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dr=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ur=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kr=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nr=`#define PI 3.141592653589793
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
} // validated`,Fr=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Or=`vec3 transformedNormal = objectNormal;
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
#endif`,Br=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zr=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hr=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vr=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gr="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wr=`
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
}`,Xr=`#ifdef USE_ENVMAP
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
#endif`,qr=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yr=`#ifdef USE_ENVMAP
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
#endif`,Zr=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$r=`#ifdef USE_ENVMAP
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
#endif`,Jr=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kr=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jr=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qr=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ta=`#ifdef USE_GRADIENTMAP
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
}`,ea=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,na=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ia=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sa=`uniform bool receiveShadow;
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
#endif`,ra=`#ifdef USE_ENVMAP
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
#endif`,aa=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,oa=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,la=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ca=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ha=`PhysicalMaterial material;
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
#endif`,ua=`struct PhysicalMaterial {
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
}`,fa=`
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
#endif`,da=`#if defined( RE_IndirectDiffuse )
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
#endif`,pa=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ma=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ga=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_a=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,va=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xa=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ya=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ba=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ma=`#if defined( USE_POINTS_UV )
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
#endif`,wa=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sa=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ea=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ta=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Aa=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ra=`#ifdef USE_MORPHTARGETS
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
#endif`,Ca=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pa=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ia=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,La=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Da=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ua=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ka=`#ifdef USE_NORMALMAP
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
#endif`,Na=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fa=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Oa=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ba=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,za=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ha=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Va=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ga=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wa=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xa=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qa=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ya=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Za=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$a=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ja=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ka=`float getShadowMask() {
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
}`,ja=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qa=`#ifdef USE_SKINNING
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
#endif`,to=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eo=`#ifdef USE_SKINNING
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
#endif`,no=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,io=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,so=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ro=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ao=`#ifdef USE_TRANSMISSION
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
#endif`,oo=`#ifdef USE_TRANSMISSION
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
#endif`,lo=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,co=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ho=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uo=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fo=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,po=`uniform sampler2D t2D;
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
}`,mo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,go=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_o=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vo=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xo=`#include <common>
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
}`,yo=`#if DEPTH_PACKING == 3200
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
}`,bo=`#define DISTANCE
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
}`,Mo=`#define DISTANCE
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
}`,wo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,So=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eo=`uniform float scale;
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
}`,To=`uniform vec3 diffuse;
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
}`,Ao=`#include <common>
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
}`,Ro=`uniform vec3 diffuse;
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
}`,Co=`#define LAMBERT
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
}`,Po=`#define LAMBERT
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
}`,Io=`#define MATCAP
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
}`,Lo=`#define MATCAP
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
}`,Do=`#define NORMAL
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
}`,Uo=`#define NORMAL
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
}`,ko=`#define PHONG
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
}`,No=`#define PHONG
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
}`,Fo=`#define STANDARD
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
}`,Oo=`#define STANDARD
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
}`,Bo=`#define TOON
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
}`,zo=`#define TOON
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
}`,Ho=`uniform float size;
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
}`,Vo=`uniform vec3 diffuse;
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
}`,Go=`#include <common>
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
}`,Wo=`uniform vec3 color;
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
}`,Xo=`uniform float rotation;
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
}`,qo=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:dr,alphahash_pars_fragment:pr,alphamap_fragment:mr,alphamap_pars_fragment:gr,alphatest_fragment:_r,alphatest_pars_fragment:vr,aomap_fragment:xr,aomap_pars_fragment:yr,batching_pars_vertex:br,batching_vertex:Mr,begin_vertex:wr,beginnormal_vertex:Sr,bsdfs:Er,iridescence_fragment:Tr,bumpmap_pars_fragment:Ar,clipping_planes_fragment:Rr,clipping_planes_pars_fragment:Cr,clipping_planes_pars_vertex:Pr,clipping_planes_vertex:Ir,color_fragment:Lr,color_pars_fragment:Dr,color_pars_vertex:Ur,color_vertex:kr,common:Nr,cube_uv_reflection_fragment:Fr,defaultnormal_vertex:Or,displacementmap_pars_vertex:Br,displacementmap_vertex:zr,emissivemap_fragment:Hr,emissivemap_pars_fragment:Vr,colorspace_fragment:Gr,colorspace_pars_fragment:Wr,envmap_fragment:Xr,envmap_common_pars_fragment:qr,envmap_pars_fragment:Yr,envmap_pars_vertex:Zr,envmap_physical_pars_fragment:ra,envmap_vertex:$r,fog_vertex:Jr,fog_pars_vertex:Kr,fog_fragment:jr,fog_pars_fragment:Qr,gradientmap_pars_fragment:ta,lightmap_pars_fragment:ea,lights_lambert_fragment:na,lights_lambert_pars_fragment:ia,lights_pars_begin:sa,lights_toon_fragment:aa,lights_toon_pars_fragment:oa,lights_phong_fragment:la,lights_phong_pars_fragment:ca,lights_physical_fragment:ha,lights_physical_pars_fragment:ua,lights_fragment_begin:fa,lights_fragment_maps:da,lights_fragment_end:pa,logdepthbuf_fragment:ma,logdepthbuf_pars_fragment:ga,logdepthbuf_pars_vertex:_a,logdepthbuf_vertex:va,map_fragment:xa,map_pars_fragment:ya,map_particle_fragment:ba,map_particle_pars_fragment:Ma,metalnessmap_fragment:wa,metalnessmap_pars_fragment:Sa,morphinstance_vertex:Ea,morphcolor_vertex:Ta,morphnormal_vertex:Aa,morphtarget_pars_vertex:Ra,morphtarget_vertex:Ca,normal_fragment_begin:Pa,normal_fragment_maps:Ia,normal_pars_fragment:La,normal_pars_vertex:Da,normal_vertex:Ua,normalmap_pars_fragment:ka,clearcoat_normal_fragment_begin:Na,clearcoat_normal_fragment_maps:Fa,clearcoat_pars_fragment:Oa,iridescence_pars_fragment:Ba,opaque_fragment:za,packing:Ha,premultiplied_alpha_fragment:Va,project_vertex:Ga,dithering_fragment:Wa,dithering_pars_fragment:Xa,roughnessmap_fragment:qa,roughnessmap_pars_fragment:Ya,shadowmap_pars_fragment:Za,shadowmap_pars_vertex:$a,shadowmap_vertex:Ja,shadowmask_pars_fragment:Ka,skinbase_vertex:ja,skinning_pars_vertex:Qa,skinning_vertex:to,skinnormal_vertex:eo,specularmap_fragment:no,specularmap_pars_fragment:io,tonemapping_fragment:so,tonemapping_pars_fragment:ro,transmission_fragment:ao,transmission_pars_fragment:oo,uv_pars_fragment:lo,uv_pars_vertex:co,uv_vertex:ho,worldpos_vertex:uo,background_vert:fo,background_frag:po,backgroundCube_vert:mo,backgroundCube_frag:go,cube_vert:_o,cube_frag:vo,depth_vert:xo,depth_frag:yo,distanceRGBA_vert:bo,distanceRGBA_frag:Mo,equirect_vert:wo,equirect_frag:So,linedashed_vert:Eo,linedashed_frag:To,meshbasic_vert:Ao,meshbasic_frag:Ro,meshlambert_vert:Co,meshlambert_frag:Po,meshmatcap_vert:Io,meshmatcap_frag:Lo,meshnormal_vert:Do,meshnormal_frag:Uo,meshphong_vert:ko,meshphong_frag:No,meshphysical_vert:Fo,meshphysical_frag:Oo,meshtoon_vert:Bo,meshtoon_frag:zo,points_vert:Ho,points_frag:Vo,shadow_vert:Go,shadow_frag:Wo,sprite_vert:Xo,sprite_frag:qo},X={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},Rs={basic:{uniforms:Jt([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Jt([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new mt(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Jt([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Jt([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Jt([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new mt(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Jt([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Jt([X.points,X.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Jt([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Jt([X.common,X.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Jt([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Jt([X.sprite,X.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:Jt([X.common,X.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:Jt([X.lights,X.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Rs.physical={uniforms:Jt([Rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Ie=(1+Math.sqrt(5))/2,Je=1/Ie,dl=[new P(-Ie,Je,0),new P(Ie,Je,0),new P(-Je,0,Ie),new P(Je,0,Ie),new P(0,Ie,-Je),new P(0,Ie,Je),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];var pl=new Float32Array(16),ml=new Float32Array(9),gl=new Float32Array(4);var _l={[Ji]:Ki,[ji]:es,[Qi]:ns,[Bn]:ts,[Ki]:Ji,[es]:ji,[ns]:Qi,[ts]:Bn};var _n=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Vn=class extends tn{constructor(t,e,n,i,s,l,h,d,o){super(t,e,n,i,s,l,h,d,o),this.isCanvasTexture=!0,this.needsUpdate=!0}};var nn=class extends mn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fs,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ue,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Gn=class extends mn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fs,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ue,this.combine=Ls,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function On(v,t,e){return!v||!e&&v.constructor===t?v:typeof t.BYTES_PER_ELEMENT=="number"?new t(v):Array.prototype.slice.call(v)}function Yo(v){return ArrayBuffer.isView(v)&&!(v instanceof DataView)}var sn=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let l;n:{i:if(!(t<i)){for(let h=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===h)break;if(s=i,i=e[++n],t<i)break e}l=e.length;break n}if(!(t>=s)){let h=e[1];t<h&&(n=2,s=h);for(let d=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===d)break;if(i=s,s=e[--n-1],t>=s)break e}l=n,n=0;break n}break t}for(;n<l;){let h=n+l>>>1;t<e[h]?l=h:n=h+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let l=0;l!==i;++l)e[l]=n[s+l];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ri=class extends sn{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ss,endingEnd:ss}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,l=t+1,h=i[s],d=i[l];if(h===void 0)switch(this.getSettings_().endingStart){case rs:s=t,h=2*e-n;break;case as:s=i.length-2,h=e+i[s]-i[s+1];break;default:s=t,h=n}if(d===void 0)switch(this.getSettings_().endingEnd){case rs:l=t,d=2*n-e;break;case as:l=1,d=n+i[1]-i[0];break;default:l=t-1,d=e}let o=(n-e)*.5,r=this.valueSize;this._weightPrev=o/(e-h),this._weightNext=o/(d-n),this._offsetPrev=s*r,this._offsetNext=l*r}interpolate_(t,e,n,i){let s=this.resultBuffer,l=this.sampleValues,h=this.valueSize,d=t*h,o=d-h,r=this._offsetPrev,a=this._offsetNext,c=this._weightPrev,u=this._weightNext,f=(n-e)/(i-e),m=f*f,p=m*f,g=-c*p+2*c*m-c*f,_=(1+c)*p+(-1.5-2*c)*m+(-.5+c)*f+1,x=(-1-u)*p+(1.5+u)*m+.5*f,M=u*p-u*m;for(let y=0;y!==h;++y)s[y]=g*l[r+y]+_*l[o+y]+x*l[d+y]+M*l[a+y];return s}},Ci=class extends sn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,l=this.sampleValues,h=this.valueSize,d=t*h,o=d-h,r=(n-e)/(i-e),a=1-r;for(let c=0;c!==h;++c)s[c]=l[o+c]*a+l[d+c]*r;return s}},Pi=class extends sn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},ce=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=On(e,this.TimeBufferType),this.values=On(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:On(t.times,Array),values:On(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Pi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ci(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ri(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Hn:e=this.InterpolantFactoryMethodDiscrete;break;case yi:e=this.InterpolantFactoryMethodLinear;break;case jn:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hn;case this.InterpolantFactoryMethodLinear:return yi;case this.InterpolantFactoryMethodSmooth:return jn}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,l=i-1;for(;s!==i&&n[s]<t;)++s;for(;l!==-1&&n[l]>e;)--l;if(++l,s!==0||l!==i){s>=l&&(l=Math.max(l,1),s=l-1);let h=this.getValueSize();this.times=n.slice(s,l),this.values=this.values.slice(s*h,l*h)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let l=null;for(let h=0;h!==s;h++){let d=n[h];if(typeof d=="number"&&isNaN(d)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,h,d),t=!1;break}if(l!==null&&l>d){console.error("THREE.KeyframeTrack: Out of order keys.",this,h,d,l),t=!1;break}l=d}if(i!==void 0&&Yo(i))for(let h=0,d=i.length;h!==d;++h){let o=i[h];if(isNaN(o)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,h,o),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===jn,s=t.length-1,l=1;for(let h=1;h<s;++h){let d=!1,o=t[h],r=t[h+1];if(o!==r&&(h!==1||o!==t[0]))if(i)d=!0;else{let a=h*n,c=a-n,u=a+n;for(let f=0;f!==n;++f){let m=e[a+f];if(m!==e[c+f]||m!==e[u+f]){d=!0;break}}}if(d){if(h!==l){t[l]=t[h];let a=h*n,c=l*n;for(let u=0;u!==n;++u)e[c+u]=e[a+u]}++l}}if(s>0){t[l]=t[s];for(let h=s*n,d=l*n,o=0;o!==n;++o)e[d+o]=e[h+o];++l}return l!==t.length?(this.times=t.slice(0,l),this.values=e.slice(0,l*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};ce.prototype.TimeBufferType=Float32Array;ce.prototype.ValueBufferType=Float32Array;ce.prototype.DefaultInterpolation=yi;var ke=class extends ce{constructor(t,e,n){super(t,e,n)}};ke.prototype.ValueTypeName="bool";ke.prototype.ValueBufferType=Array;ke.prototype.DefaultInterpolation=Hn;ke.prototype.InterpolantFactoryMethodLinear=void 0;ke.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends ce{};Ii.prototype.ValueTypeName="color";var Li=class extends ce{};Li.prototype.ValueTypeName="number";var Di=class extends sn{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,l=this.sampleValues,h=this.valueSize,d=(n-e)/(i-e),o=t*h;for(let r=o+h;o!==r;o+=4)Te.slerpFlat(s,0,l,o-h,l,o,d);return s}},Wn=class extends ce{InterpolantFactoryMethodLinear(t){return new Di(this.times,this.values,this.getValueSize(),t)}};Wn.prototype.ValueTypeName="quaternion";Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ne=class extends ce{constructor(t,e,n){super(t,e,n)}};Ne.prototype.ValueTypeName="string";Ne.prototype.ValueBufferType=Array;Ne.prototype.DefaultInterpolation=Hn;Ne.prototype.InterpolantFactoryMethodLinear=void 0;Ne.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends ce{};Ui.prototype.ValueTypeName="vector";var ki=class{constructor(t,e,n){let i=this,s=!1,l=0,h=0,d,o=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(r){h++,s===!1&&i.onStart!==void 0&&i.onStart(r,l,h),s=!0},this.itemEnd=function(r){l++,i.onProgress!==void 0&&i.onProgress(r,l,h),l===h&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(r){i.onError!==void 0&&i.onError(r)},this.resolveURL=function(r){return d?d(r):r},this.setURLModifier=function(r){return d=r,this},this.addHandler=function(r,a){return o.push(r,a),this},this.removeHandler=function(r){let a=o.indexOf(r);return a!==-1&&o.splice(a,2),this},this.getHandler=function(r){for(let a=0,c=o.length;a<c;a+=2){let u=o[a],f=o[a+1];if(u.global&&(u.lastIndex=0),u.test(r))return f}return null}}},Zo=new ki,Ni=class{constructor(t){this.manager=t!==void 0?t:Zo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ni.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hi="\\[\\]\\.:\\/",$o=new RegExp("["+Hi+"]","g"),Vi="[^"+Hi+"]",Jo="[^"+Hi.replace("\\.","")+"]",Ko=/((?:WC+[\/:])*)/.source.replace("WC",Vi),jo=/(WCOD+)?/.source.replace("WCOD",Jo),Qo=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vi),tl=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vi),el=new RegExp("^"+Ko+jo+Qo+tl+"$"),nl=["material","materials","bones","map"],Fi=class{constructor(t,e,n){let i=n||It.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},It=class v{constructor(t,e,n){this.path=e,this.parsedPath=n||v.parseTrackName(e),this.node=v.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new v.Composite(t,e,n):new v(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($o,"")}static parseTrackName(t){let e=el.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);nl.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let l=0;l<s.length;l++){let h=s[l];if(h.name===e||h.uuid===e)return h;let d=n(h.children);if(d)return d}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=v.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let o=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let r=0;r<t.length;r++)if(t[r].name===o){o=r;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(o!==void 0){if(t[o]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[o]}}let l=t[i];if(l===void 0){let o=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+o+"."+i+" but it wasn't found.",t);return}let h=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?h=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}d=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=s}else l.fromArray!==void 0&&l.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(d=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=i;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Fi;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vl=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cs}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cs);var xl={2026:{mass:800,cgH:.28,frontW:.45,izz:1150,powerICE:4e5,powerERS:35e4,ersFadeFrom:290/3.6,ersFadeTo:345/3.6,rpmIdle:4200,rpmMax:12e3,rpmLimit:12400,rpmLaunch:8500,cyl:6,gearsKmh:[98,132,166,200,236,272,310,352],shiftTime:.035,claZ:4.3,cdaZ:1.26,claX:2.7,cdaX:.82,aeroFront:.4,mu:1.95,brakeTq:9e3,brakeFront:.56,engBrake:.14,turboLag:.06,mode:"active",steerLock:.36,lineGrip:.78},2010:{mass:620,cgH:.28,frontW:.46,izz:1050,powerICE:56e4,powerERS:0,ersFadeFrom:999,ersFadeTo:1e3,rpmIdle:5e3,rpmMax:18e3,rpmLimit:18300,rpmLaunch:11500,cyl:8,gearsKmh:[118,157,194,229,261,291,321],shiftTime:.03,claZ:4.1,cdaZ:1.22,claX:4.1,cdaX:1.22,aeroFront:.41,mu:1.95,brakeTq:9e3,brakeFront:.57,engBrake:.14,turboLag:.02,mode:"none",steerLock:.36,lineGrip:.78},2006:{mass:605,cgH:.29,frontW:.46,izz:1020,powerICE:565e3,powerERS:0,ersFadeFrom:999,ersFadeTo:1e3,rpmIdle:5e3,rpmMax:19e3,rpmLimit:19300,rpmLaunch:12e3,cyl:8,gearsKmh:[116,155,191,226,258,288,318],shiftTime:.035,claZ:3.8,cdaZ:1.2,claX:3.8,cdaX:1.2,aeroFront:.41,mu:1.8,brakeTq:8800,brakeFront:.58,engBrake:.14,turboLag:.02,mode:"none",steerLock:.37,lineGrip:.75}};var Hs=22;function il(v){return function(){v|=0,v=v+1831565813|0;let t=Math.imul(v^v>>>15,1|v);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function G(v,t,e=0){let n=Math.imul(v|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,2147483647);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}var sl=.5*(Math.sqrt(3)-1),xn=(3-Math.sqrt(3))/6,Gi=new Int8Array([1,-1,1,-1,1,-1,0,0]),Wi=new Int8Array([1,1,-1,-1,0,0,1,-1]),rn=class{constructor(t){let e=il(t*9973+17),n=new Uint8Array(256);for(let i=0;i<256;i++)n[i]=i;for(let i=255;i>0;i--){let s=e()*(i+1)|0,l=n[i];n[i]=n[s],n[s]=l}this.perm=new Uint8Array(512);for(let i=0;i<512;i++)this.perm[i]=n[i&255]}n2(t,e){let n=this.perm,i=(t+e)*sl,s=Math.floor(t+i),l=Math.floor(e+i),h=(s+l)*xn,d=t-(s-h),o=e-(l-h),r=d>o?1:0,a=d>o?0:1,c=d-r+xn,u=o-a+xn,f=d-1+2*xn,m=o-1+2*xn,p=s&255,g=l&255,_=0,x,M;return x=.5-d*d-o*o,x>0&&(M=n[p+n[g]]&7,x*=x,_+=x*x*(Gi[M]*d+Wi[M]*o)),x=.5-c*c-u*u,x>0&&(M=n[p+r+n[g+a]]&7,x*=x,_+=x*x*(Gi[M]*c+Wi[M]*u)),x=.5-f*f-m*m,x>0&&(M=n[p+1+n[g+1]]&7,x*=x,_+=x*x*(Gi[M]*f+Wi[M]*m)),70*_}fbm(t,e,n=4,i=2,s=.5){let l=1,h=1,d=0,o=0;for(let r=0;r<n;r++)d+=l*this.n2(t*h,e*h),o+=l,l*=s,h*=i;return d/o}ridge(t,e,n=4){let i=1,s=1,l=0,h=0;for(let d=0;d<n;d++){let o=1-Math.abs(this.n2(t*s,e*s));l+=i*o*o,h+=i,i*=.5,s*=2}return l/h}},at=(v,t,e)=>{let n=Math.min(1,Math.max(0,(e-v)/(t-v)));return n*n*(3-2*n)},jt=(v,t,e)=>v+(t-v)*e,Dt=(v,t,e)=>v<t?t:v>e?e:v;var Wt={uFogSun:{value:new P(0,1,0)},uFogSunCol:{value:new mt(16777215)},uFogBase:{value:60},uCaus:{value:0},uCausT:{value:0},uCausTop:{value:0},uFogHazeCol:{value:new mt(14215935)},uFogHazeAmt:{value:.36},uCaveCaus:{value:0},uCaveWaterY:{value:60},uRtxTime:{value:0},uRtxActive:{value:1},uRtxSunWarm:{value:new mt(1.12,1.03,.91)},uRtxSkyBounce:{value:new mt(.76,.91,1.18)},uRtxGroundBounce:{value:new mt(.08,.07,.05)},uRtxEmissive:{value:1.28},uRtxSpecBoost:{value:.68}},qn=dt;qn.fog_pars_vertex=`#ifdef USE_FOG
varying float vFogDepth;
varying vec3 vFogW;
#endif`;qn.fog_vertex=`#ifdef USE_FOG
vFogDepth = - mvPosition.z;
vFogW = (modelMatrix * vec4(transformed, 1.0)).xyz;
#endif`;qn.fog_pars_fragment=`#ifdef USE_FOG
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
  // Fast shimmering dual-wave underwater caustics net
  float causNet(vec2 p) {
    vec2 q = p;
    float s1 = sin(q.x * 1.15 + sin(q.y * 1.25 + uCausT * 0.95));
    float s2 = cos(q.y * 1.10 + cos(q.x * 1.20 - uCausT * 0.80));
    float s3 = sin((q.x + q.y) * 0.85 - uCausT * 0.65);
    float v = abs(s1 * s2) * 0.65 + abs(s3) * 0.35;
    return pow(clamp(1.0 - v, 0.0, 1.0), 4.2);
  }
#endif`;qn.fog_fragment=`#ifdef USE_FOG
  if (uCaus > 0.001) {
    float cd = clamp((uCausTop - vFogW.y) / 62.0, 0.0, 1.0);
    float cNet = causNet(vFogW.xz * 0.24) * 2.1 + causNet(vFogW.xz * 0.54 + 3.1) * 0.85;
    vec3 cTint = mix(vec3(0.45, 0.96, 1.05), vec3(0.92, 1.0, 0.82), clamp(cNet * 0.45, 0.0, 1.0));
    gl_FragColor.rgb *= 1.0 + uCaus * (1.0 - cd * 0.58) * cNet * cTint;
  }
  if (uCaveCaus > 0.001) {
    float relY = vFogW.y - uCaveWaterY;
    if (relY > -9.0 && relY < 4.5) {
      float band = relY <= 0.0
        ? (1.0 - smoothstep(0.0, 9.0, -relY))
        : (1.0 - smoothstep(0.0, 4.5, relY)) * 0.55;
      float cn = causNet(vFogW.xz * 0.36 + vec2(0.0, uCausT * 0.12));
      gl_FragColor.rgb += vec3(0.10, 0.56, 0.50) * cn * band * uCaveCaus * 0.32;
    }
  }
  vec3 fv = vFogW - cameraPosition; float fd = length(fv); vec3 fdir = fv / max(fd, 1e-3);
  #ifdef FOG_EXP2
    float fogF = 1.0 - exp(-pow(max(fd * fogDensity, 0.0), 1.45));
  #else
    float fogF = smoothstep(fogNear, fogFar, fd);
  #endif
  // Preserve distant mountain & ridge silhouettes while smoothly blending lower horizon haze
  float hgt = clamp((vFogW.y - uFogBase) / 115.0, 0.0, 1.0);
  fogF *= mix(1.0, 0.42, hgt);
  vec3 sunN = normalize(uFogSun + vec3(0.0, 1e-4, 0.0));
  float sunDot = max(dot(fdir, sunN), 0.0);
  float mie = pow(sunDot, 5.0) * 0.48 + pow(sunDot, 22.0) * 0.24;
  float horBand = exp(-max(fdir.y, 0.0) * 6.5);
  vec3 baseFog = mix(fogColor, uFogHazeCol, clamp(horBand * uFogHazeAmt, 0.0, 0.72));
  vec3 fc = baseFog + uFogSunCol * mie;
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fc, clamp(fogF, 0.0, 0.96));
#endif`;function ol(v){v.uniforms.uFogSun=Wt.uFogSun,v.uniforms.uFogSunCol=Wt.uFogSunCol,v.uniforms.uFogBase=Wt.uFogBase,v.uniforms.uFogHazeCol=Wt.uFogHazeCol,v.uniforms.uFogHazeAmt=Wt.uFogHazeAmt,v.uniforms.uCaus=Wt.uCaus,v.uniforms.uCausT=Wt.uCausT,v.uniforms.uCausTop=Wt.uCausTop,v.uniforms.uCaveCaus=Wt.uCaveCaus,v.uniforms.uCaveWaterY=Wt.uCaveWaterY,v.uniforms.uRtxTime=Wt.uRtxTime,v.uniforms.uRtxActive=Wt.uRtxActive,v.uniforms.uRtxSunWarm=Wt.uRtxSunWarm,v.uniforms.uRtxSkyBounce=Wt.uRtxSkyBounce,v.uniforms.uRtxGroundBounce=Wt.uRtxGroundBounce,v.uniforms.uRtxEmissive=Wt.uRtxEmissive,v.uniforms.uRtxSpecBoost=Wt.uRtxSpecBoost}function yn(v,t){let e=v.onBeforeCompile,n=!!(v.isMeshStandardMaterial||v.isMeshPhysicalMaterial),i=n||!!v.isMeshLambertMaterial;v.onBeforeCompile=(l,h)=>{if(t?t(l,h):e&&e.call(v,l,h),ol(l),i&&l.fragmentShader.includes("#include <aomap_fragment>")){let d=l.fragmentShader.includes("vWN");l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uRtxTime, uRtxActive, uRtxEmissive, uRtxSpecBoost;
        uniform vec3 uRtxSunWarm, uRtxSkyBounce, uRtxGroundBounce;`);let o=n?`#include <aomap_fragment>
        if (uRtxActive > 0.5) {
          // Warm sunlight punch vs cool-azure sky-bounce contrast (Minecraft RTX / BSL look)
          reflectedLight.directDiffuse *= uRtxSunWarm;
          float skyMask = ${d?"clamp(vWN.y * 0.5 + 0.5, 0.0, 1.0)":"0.65"};
          float gndMask = ${d?"clamp(-vWN.y * 0.5 + 0.5, 0.0, 1.0)":"0.25"};
          reflectedLight.indirectDiffuse *= mix(vec3(1.0), uRtxSkyBounce, 0.35 + 0.45 * skyMask);
          reflectedLight.indirectDiffuse += diffuseColor.rgb * uRtxGroundBounce * (0.35 + 0.65 * gndMask);
          // Crisp micro-bump specular glints on glossy/ice/crystal/wet/polished surfaces
          float gloss = clamp(1.0 - roughnessFactor, 0.0, 1.0);
          float gloss2 = gloss * gloss;
          vec3 Vdir = normalize(vViewPosition);
          float fres = pow(1.0 - max(dot(normal, Vdir), 0.0), 4.0);
          reflectedLight.directSpecular *= (1.0 + uRtxSpecBoost * (0.45 + 0.95 * gloss2));
          reflectedLight.indirectSpecular += uRtxSkyBounce * (0.045 * fres * gloss2 * uRtxSpecBoost);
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
          reflectedLight.directDiffuse *= mix(vec3(1.0), uRtxSunWarm, 0.65);
          reflectedLight.indirectDiffuse *= mix(vec3(1.0), uRtxSkyBounce, 0.35);
          float emLum = dot(totalEmissiveRadiance, vec3(0.3, 0.6, 0.1));
          if (emLum > 0.005) totalEmissiveRadiance *= uRtxEmissive;
        }`;l.fragmentShader=l.fragmentShader.replace("#include <aomap_fragment>",o)}};let s=v.customProgramCacheKey;return v.customProgramCacheKey=()=>(s?s.call(v):"")+"|rtxfog2",v}var kl=`varying vec3 vW;
${dt.fog_pars_vertex}
void main() {
  vec3 transformed = position;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vec4 mvPosition = viewMatrix * w;
  gl_Position = projectionMatrix * mvPosition;
${dt.fog_vertex}
}`,Nl=`uniform float uTime, cover, uWaterCave, uWaterGlow, uWaterClarity;
uniform vec3 zen, hor, sunDir, sunCol, deep, uWaterShallow;
varying vec3 vW;
${dt.common}
${dt.fog_pars_fragment}

// Fast analytical multi-directional ripples (zero expensive per-pixel fbm loops -> locked 60 FPS)
void waterWave(vec2 p, float t, float distFade, out float h, out vec2 grad) {
  float a1 = p.x * 0.58 + p.y * 0.34 + t * 1.45;
  float a2 = p.x * -0.44 + p.y * 0.72 - t * 1.15;
  float a3 = p.x * 1.32 + p.y * -0.96 + t * 2.10;
  float a4 = p.x * 2.45 + p.y * 1.92 - t * 2.75;
  float w1 = 0.095, w2 = 0.072, w3 = 0.036 * distFade, w4 = 0.018 * distFade;
  h = sin(a1) * w1 + sin(a2) * w2 + sin(a3) * w3 + sin(a4) * w4;
  grad = vec2(
    cos(a1) * 0.58 * w1 + cos(a2) * -0.44 * w2 + cos(a3) * 1.32 * w3 + cos(a4) * 2.45 * w4,
    cos(a1) * 0.34 * w1 + cos(a2) * 0.72 * w2 + cos(a3) * -0.96 * w3 + cos(a4) * 1.92 * w4
  );
}

vec3 skyReflect(vec3 R, vec3 sd) {
  float y = max(R.y, 0.0);
  vec3 c = mix(hor, zen, pow(y, 0.44));
  float horGlow = exp(-y * 7.5);
  c = mix(c, hor * 1.14 + sunCol * 0.12 * (1.0 - uWaterCave), horGlow * 0.55);
  if (cover > 0.01 && uWaterCave < 0.5) {
    vec2 cp = R.xz / (y + 0.10) * 0.75 + cameraPosition.xz * 0.00035 + vec2(uTime * 0.005, uTime * 0.002);
    float cl = sin(cp.x * 2.1 + sin(cp.y * 1.7)) * 0.5 + cos(cp.y * 2.4 - sin(cp.x * 1.5)) * 0.5;
    float dens = smoothstep(0.62 - cover * 0.48, 0.92 - cover * 0.35, cl * 0.5 + 0.5) * smoothstep(0.02, 0.22, y);
    c = mix(c, vec3(1.0, 0.98, 0.95) * 1.12, dens * 0.78);
  }
  if (uWaterCave > 0.5) {
    // Warm dripstone/lantern & cool amethyst/sculk reflections dancing on cave pools
    float glowWave = 0.5 + 0.5 * sin(R.x * 6.0 + uTime * 0.4) * cos(R.z * 6.0 - uTime * 0.3);
    c += mix(vec3(0.06, 0.34, 0.38), vec3(0.42, 0.24, 0.08), glowWave) * uWaterGlow * 0.48;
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
  vec3 n = normalize(vec3(-grad.x * 1.65, 1.0, -grad.y * 1.65));

  float ndv = max(dot(n, V), 0.0);
  float fres = 0.035 + 0.965 * pow(1.0 - ndv, 4.6);
  vec3 R = reflect(-V, n);
  vec3 sd = normalize(sunDir + vec3(0.0, 1e-4, 0.0));
  vec3 skyc = skyReflect(R, sd);

  // Subtle shoreline & clear-water depth tint + shimmering refracted caustics
  float caust = causNet(vW.xz * 0.34 + n.xz * 0.8 + vec2(uTime * 0.08, -uTime * 0.06));
  float shallowMix = clamp((1.0 - fres) * uWaterClarity * (0.45 + 0.55 * (0.5 + h * 3.0)), 0.0, 0.85);
  vec3 waterBody = mix(deep, uWaterShallow, shallowMix);
  waterBody += mix(uWaterShallow, vec3(0.55, 0.98, 1.0), 0.45) * caust * (0.28 + 0.35 * uWaterClarity) * (1.0 - fres * 0.7);

  // Crisp RTX sun sparkle: diamond glints on wavelets + broad sunlit sheen
  float rds = max(dot(R, sd), 0.0);
  float sparkle = pow(rds, 320.0) * 15.0 * (0.55 + 0.45 * distFade) + pow(rds, 32.0) * 0.52;
  vec3 specCol = sunCol * sparkle * (1.0 - uWaterCave * 0.65);

  // Subtle translucent foam shimmer on wave crests
  float crest = smoothstep(0.11, 0.19, h) * distFade * 0.16;
  vec3 col = mix(waterBody, skyc, clamp(fres, 0.0, 0.94)) + specCol + vec3(0.85, 0.95, 1.0) * crest;
  float alpha = mix(mix(0.68, 0.82, 1.0 - uWaterClarity), 0.97, fres);
  gl_FragColor = vec4(col, alpha);

${dt.fog_fragment}
}`;var Fl={zen:{value:new mt},hor:{value:new mt},sunDir:{value:new P(0,1,0)},sunCol:{value:new mt},cover:{value:.4},time:{value:0},night:{value:0},camPos:{value:new P}};var Ol={uniforms:{tDiffuse:{value:null},sunPos:{value:new Nt(.5,.5)},sunVis:{value:0},sunCol:{value:new mt(1,.96,.88)},sat:{value:1.15},sharp:{value:.3},rays:{value:.42},aspect:{value:1.7},flare:{value:.38},contrast:{value:1.19},shadowTint:{value:new mt(.9,.96,1.09)},hiTint:{value:new mt(1.07,1.01,.92)},px:{value:new Nt(.001,.001)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 sunPos, px;
    uniform float sunVis, sat, sharp, rays, aspect, flare, contrast;
    uniform vec3 sunCol, shadowTint, hiTint;
    varying vec2 vUv;
    float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
    void main() {
      vec3 col = texture2D(tDiffuse, vUv).rgb;
      // Luminance-guarded micro-sharpen (unsharp mask) for crisp voxel edges & car decals without halos
      if (sharp > 0.001) {
        vec3 nb = texture2D(tDiffuse, vUv + vec2(px.x, 0.0)).rgb
                + texture2D(tDiffuse, vUv - vec2(px.x, 0.0)).rgb
                + texture2D(tDiffuse, vUv + vec2(0.0, px.y)).rgb
                + texture2D(tDiffuse, vUv - vec2(0.0, px.y)).rgb;
        vec3 detail = clamp(col - nb * 0.25, -0.068, 0.068);
        float hiGuard = 1.0 - smoothstep(1.05, 2.5, luma(col)) * 0.68;
        col = max(col + detail * sharp * 1.65 * hiGuard, 0.0);
      }
      // Lightweight 5-tap color-space volumetric sun shafts & subtle optical flare (zero depth-buffer reads)
      if (sunVis > 0.005 && rays > 0.005) {
        vec2 qd = (vUv - sunPos) * vec2(aspect, 1.0);
        float dist = length(qd);
        float inFrame = smoothstep(-0.22, 0.04, sunPos.x) * smoothstep(1.22, 0.96, sunPos.x)
                      * smoothstep(-0.22, 0.04, sunPos.y) * smoothstep(1.22, 0.96, sunPos.y);
        // Fast 5-tap radial scatter toward sunPos: samples bright sky openings around mountains/trees/bridges
        float shaftAcc = 0.0;
        vec2 stepUv = (sunPos - vUv) * 0.14;
        vec2 sUv = vUv;
        float decay = 1.0;
        for (int i = 0; i < 5; i++) {
          sUv += stepUv;
          vec2 clUv = clamp(sUv, 0.005, 0.995);
          float sl = luma(texture2D(tDiffuse, clUv).rgb);
          shaftAcc += smoothstep(0.72, 1.85, sl) * decay;
          decay *= 0.78;
        }
        float shaftFalloff = exp(-dist * 1.85);
        float veil = (exp(-dist * 2.2) * 0.11 + exp(-dist * 6.5) * 0.15) * rays * sunVis;
        float occ = 0.30;
        if (inFrame > 0.001) {
          vec2 sp = clamp(sunPos, 0.015, 0.985);
          float s0 = luma(texture2D(tDiffuse, sp).rgb);
          float s1 = luma(texture2D(tDiffuse, clamp(sp + vec2(0.014, 0.008), 0.01, 0.99)).rgb);
          float s2 = luma(texture2D(tDiffuse, clamp(sp - vec2(0.014, 0.008), 0.01, 0.99)).rgb);
          float sunLum = max(s0, (s1 + s2) * 0.5);
          occ = mix(0.30, smoothstep(0.72, 1.95, sunLum), inFrame);
        }
        float shaftTerm = shaftAcc * 0.075 * shaftFalloff * rays * sunVis * (0.35 + 0.65 * occ);
        col += sunCol * (veil * (0.32 + 0.68 * occ) + shaftTerm);
        if (flare > 0.001 && inFrame > 0.01 && occ > 0.02) {
          vec2 axis = vec2(0.5) - sunPos;
          float fl = 0.0;
          for (int k = 1; k <= 3; k++) {
            float fk = float(k);
            vec2 c = sunPos + axis * (0.48 * fk);
            float r = 0.020 + 0.017 * fk;
            float d = length((vUv - c) * vec2(aspect, 1.0));
            fl += (1.0 - smoothstep(r * 0.45, r, d)) * (0.08 / fk);
          }
          float ring = smoothstep(0.022, 0.0, abs(dist - 0.30)) * 0.032;
          col += sunCol * (fl + ring) * occ * inFrame * sunVis * flare;
        }
      }
      // BSL/Complementary/RTX split toning: deep cool-azure shadows, rich sunlit warmth in highlights
      float l = luma(col);
      col *= mix(shadowTint, hiTint, smoothstep(0.05, 0.86, l));
      // Subtle bounded filmic S-curve contrast (preserves cave shadow floor & HDR headroom)
      float l2 = max(luma(col), 0.0);
      float t = clamp(l2, 0.0, 1.0);
      float sBoost = (t * t * (3.0 - 2.0 * t) - t) * (contrast - 1.0);
      col = max(col * (1.0 + sBoost / max(l2, 0.075)), 0.0);
      // Vibrance-protected saturation so terrain & foliage pop vividly without neon-clipping liveries
      float l3 = luma(col);
      float cMax = max(col.r, max(col.g, col.b));
      float cMin = min(col.r, min(col.g, col.b));
      float curSat = (cMax - cMin) / max(cMax, 0.001);
      float effSat = mix(sat, 1.0 + (sat - 1.0) * 0.46, smoothstep(0.45, 0.92, curSat));
      col = max(mix(vec3(l3), col, effSat), 0.0);
      // Gentle cinematic vignette
      vec2 v = (vUv - 0.5) * vec2(aspect * 0.72, 1.0);
      col *= mix(0.85, 1.0, smoothstep(1.06, 0.34, length(v)));
      gl_FragColor = vec4(col, 1.0);
    }`};var Xn={low:{key:"low",sparks:.35,smoke:.35,skids:.4,weather:.25},medium:{key:"medium",sparks:.6,smoke:.6,skids:.65,weather:.5},high:{key:"high",sparks:.85,smoke:.85,skids:.85,weather:.78},ultra:{key:"ultra",sparks:1,smoke:1,skids:1,weather:1}},Bl=[Xn.low,Xn.medium,Xn.high,Xn.ultra];var Fe=(v,t,e)=>t+64<<16|e+128<<8|v+128;var ll={desert:.86,jungle:.88,taiga:.82,nether:.9,arctic:.88,shore:.88,plains:.78,darkforest:.86,cherry:.88,peaks:.86,ocean:.92,badlands:.88,meadow:.8,deepdark:.92},cl=new Set(["pyramid","temple","monument","lighthouse","windmill","lavaspire","obsidian_spire","nether_fortress_arch","ancient_portal","glacial_ridge","iceberg","hoodoo","mesa_arch","torii_shrine","waterfall_cliff","lush_waterfall","dripstone_cluster","amethyst_geode","shroom_grove","coral_arch","prismarine_arch","sandstone_arch","ice_arch","ice_spire_cluster","rock_spire","sea_stack","sailboat","bridge","plains_cottage","woodland_tower","taiga_cabin","cherry_pagoda","mineshaft_portal","ruined_portal","coastal_villa"]);function Vs(v){return cl.has(v)}function Gs(v,t,e,n,i){let s=v.A,l=t.x-n,h=t.z-i,d=t.y,o=(r,a,c,u,f,m,p,g=.94)=>{let _=t.dir?c:r,x=t.dir?m:u,M=t.dir?r:c,y=t.dir?u:m;e.boxNoBottom(l+Math.min(_,x),d+a,h+Math.min(M,y),l+Math.max(_,x),d+f,h+Math.max(M,y),p,g,n,i)};switch(t.type){case"pyramid":return o(-15,-2,-15,15,5,15,s.sandstone_block),o(-10,5,-10,10,10,10,s.desert_stone_brick),o(-5,10,-5,5,15,5,s.sandstone_block),o(-2,15,-2,2,17,2,s.tc_orange),!0;case"temple":return o(-9,-2,-9,9,5,9,s.mossycobble),o(-6,5,-6,6,9,6,s.cobble),o(-4,9,-4,4,13,4,s.mossycobble),o(-1,13,-1,1,16,1,s.shroomlight),!0;case"monument":return o(-14,-1,-14,14,5,14,s.prismarine),o(-9,5,-9,9,10,9,s.dark_prismarine),o(-3,10,-3,3,14,3,s.glowstone),!0;case"lighthouse":return o(-4,-3,-4,4,3,4,s.stone_brick),o(-3,3,-3,3,11,3,s.wool_red),o(-2.5,11,-2.5,2.5,20,2.5,s.wool_white),o(-2.5,20,-2.5,2.5,25,2.5,s.glowstone),o(-2,25,-2,2,27,2,s.wool_red),!0;case"windmill":return o(-3.5,-2,-3.5,3.5,4,3.5,s.stone_brick),o(-2.2,4,-2.2,2.2,15,2.2,s.planks),o(-6.5,10.5,-3.5,6.5,13,-2.2,s.wool_white),o(-1.2,6,-3.5,1.2,18,-2.2,s.wool_white),!0;case"lavaspire":{let r=24+Math.floor(t.r*20);return o(-4.5,-2,-4.5,4.5,r*.45,4.5,s.netherrack),o(-2.5,r*.45,-2.5,2.5,r,2.5,s.netherrack),o(-1.5,r,-1.5,1.5,r+2,1.5,s.glowstone),o(-.8,0,2.5,.8,r*.78,4.2,s.lava),!0}case"obsidian_spire":{let r=22+Math.floor(t.r*18);return o(-3.5,-2,-3.5,3.5,r*.5,3.5,s.obsidian),o(-2,r*.5,-2,2,r,2,s.obsidian),o(-1,r,-1,1,r+2,1,s.glowstone),!0}case"nether_fortress_arch":return o(-8.5,-3,-2.5,-5.5,17,2.5,s.nether_brick),o(5.5,-3,-2.5,8.5,17,2.5,s.nether_brick),o(-7,13,-2.5,7,16,2.5,s.nether_brick),o(-7.5,17,-1,-6.5,19,1,s.glowstone),o(6.5,17,-1,7.5,19,1,s.glowstone),!0;case"ancient_portal":{let r=s.deepslate_bricks??s.obsidian,a=s.soul_lantern??s.blue_ice;return o(-11.5,-2,-2.5,-8.5,19,2.5,r),o(8.5,-2,-2.5,11.5,19,2.5,r),o(-12,17,-2.5,12,22,2.5,r),o(-3,18,-2.8,3,20,2.8,a),!0}case"torii_shrine":return o(-5,-2,-1,-3,10,1,s.crimson_stem),o(3,-2,-1,5,10,1,s.crimson_stem),o(-6.5,8.5,-1.2,6.5,11,1.2,s.crimson_stem),!0;case"hoodoo":{let r=12+Math.floor(t.r*10);return o(-3,-2,-3,3,r*.45,3,s.tc_orange),o(-1.8,r*.45,-1.8,1.8,r*.78,1.8,s.tc_red),o(-3.2,r*.78,-3.2,3.2,r+1,3.2,s.tc_yellow),!0}case"mesa_arch":case"sandstone_arch":case"ice_arch":case"coral_arch":case"prismarine_arch":{let r=6+Math.floor(t.r*3),a=8+Math.floor(t.r*5),c=t.type==="mesa_arch"?s.tc_orange:t.type==="sandstone_arch"?s.sandstone_block:t.type==="ice_arch"?s.packed_ice:t.type==="coral_arch"?s.coral_pink:s.prismarine;return o(-r-1,-2,-1.5,-r+1.5,a,1.5,c),o(r-1.5,-2,-1.5,r+1,a,1.5,c),o(-r,a-2.5,-1.5,r,a+1,1.5,c),!0}case"glacial_ridge":case"iceberg":case"ice_spire_cluster":{let r=12+Math.floor(t.r*14);return o(-6,-2,-4,6,r*.55,4,s.packed_ice),o(-3.5,r*.55,-2.5,3.5,r,2.5,s.blue_ice),o(-2,r,-1.5,2,r+2,1.5,s.snow),!0}case"rock_spire":case"sea_stack":{let r=10+Math.floor(t.r*12);return o(-4,-3,-4,4,r*.55,4,s.stone),o(-2.4,r*.55,-2.4,2.4,r,2.4,t.type==="sea_stack"?s.grass:v.st==="peaks"?s.snow:s.stone),!0}case"waterfall_cliff":case"lush_waterfall":{let r=14+Math.floor(t.r*8);return o(-5.5,-2,-4,5.5,r,.5,t.type==="lush_waterfall"?s.moss:s.stone),o(-1.5,0,.4,1.5,r,1.6,s.water),!0}case"dripstone_cluster":{let r=s.dripstone??s.tc_brown;return o(-5,-2,-5,5,6,5,r),o(-2.5,6,-2.5,2.5,16,2.5,r),!0}case"amethyst_geode":return o(-6,-1,-6,6,11,6,s.deepslate??s.basalt),o(-4,1,-4,4,9,4,s.amethyst??s.coral_purple),!0;case"shroom_grove":return o(-1,0,-1,1,7,1,s.mush_stem),o(-3,7,-3,3,9.5,3,s.mush_red),o(2,5,0,6,7,4,s.mush_brown),!0;case"sailboat":return o(-6,0,-2,6,2,2,s.planks),o(0,2,-.5,4.5,11,.8,s.wool_white),!0;case"bridge":return o(-2.5,4,-36,2.5,7,36,s.nether_brick),!0;case"plains_cottage":case"taiga_cabin":case"coastal_villa":{let r=t.type==="coastal_villa"?s.wool_white:t.type==="taiga_cabin"?s.pine:s.planks,a=t.type==="coastal_villa"?s.brick:t.type==="taiga_cabin"?s.pine_planks:s.darkoak;return o(-5,-2,-4,5,5,4,r),o(-5.5,5,-4.5,5.5,8,4.5,a),!0}case"woodland_tower":return o(-4.5,-2,-4.5,4.5,11,4.5,s.darkoak),o(-5.5,11,-5.5,5.5,14,5.5,s.cobble),!0;case"cherry_pagoda":return o(-5,-2,-5,5,5,5,s.crimson_stem),o(-6.5,5,-6.5,6.5,7,6.5,s.darkoak),o(-3.5,7,-3.5,3.5,12,3.5,s.cherry_leaves_o),o(-4.5,12,-4.5,4.5,14,4.5,s.darkoak),!0;case"mineshaft_portal":return o(-5,-2,-3,5,6,3,s.tc_orange),o(-3,0,2.5,3,5,4,s.darkoak),!0;case"ruined_portal":return o(-5,-1,-1.5,5,13,1.5,s.obsidian),o(-2.5,2,-1,2.5,10,1,s.amethyst??s.coral_purple),!0}return!1}function Ws(v,t,e){let n=v.B,i=v.A,s=v.structGrid,l=n.seed+77;if(G(t,e,l)>(ll[v.st]??.72))return null;let h=Math.floor(t*s+s*.14+G(t,e,l+1)*s*.72),d=Math.floor(e*s+s*.14+G(t,e,l+2)*s*.72),o=v.column(h,d),r=v.st==="deepdark"?23:v.st==="shore"?22:25;if(o.d<r||o.smooth)return null;let a=v.track.cross;if(a&&Math.abs(h-a.x)<75&&Math.abs(d-a.z)<75&&v.track._nearWin(h+.5,d+.5,a.iUp,v.track.qb).d<r+4)return null;let c=G(t,e,l+3),u=G(t,e,l+4)<.5?0:1,f=null;switch(v.st){case"desert":o.band?f=c<.58?"sandstone_arch":"boulder":f=c<.28?"pyramid":c<.48?"desert_oasis":c<.68?"sandstone_arch":c<.82?"well":c<.92?"fossil":"boulder";break;case"jungle":f=o.fluid?null:c<.28?"temple":c<.52?"bamboo_grove":c<.74?"waterfall_cliff":c<.92?"mossy_arch":"boulder";break;case"taiga":f=o.fluid?null:o.top===i.snow?"rock_spire":c<.28?"taiga_cabin":c<.5?"rock_spire":c<.72?"waterfall_cliff":c<.88?"stone_ruin":"fallen_giant";break;case"nether":o.fluid===2?f=c<.3?"bridge":c<.66?"lavaspire":"obsidian_spire":f=c<.24?"lavaspire":c<.46?"nether_fortress_arch":c<.66?"ruined_portal":c<.84?"obsidian_spire":"basalt_cluster";break;case"shore":o.fluid===1?f=o.h<v.water-2?c<.36?"sailboat":c<.54?"buoy":c<.76?"sea_stack":c<.9?"reef":"shipwreck":c<.5?"sea_stack":"buoy":f=c<.3?"lighthouse":c<.56?"coastal_villa":c<.78?"waterfall_cliff":"rock_spire";break;case"ocean":f=c<.28?"coral_arch":c<.52?"reef":c<.72?"prismarine_arch":c<.84?"ruins":c<.92?"shipwreck":"monument";break;case"darkforest":f=o.fluid?null:c<.38?"shroom_grove":c<.66?"woodland_tower":c<.86?"mossy_arch":"fallen_giant";break;case"cherry":f=o.fluid?null:c<.3?"torii_shrine":c<.56?"cherry_pagoda":c<.78?"cherry_pond":"waterfall_cliff";break;case"meadow":f=o.fluid?null:c<.32?"windmill":c<.58?"plains_cottage":c<.8?"waterfall_cliff":"stone_ruin";break;case"plains":f=o.fluid?null:c<.38?"plains_cottage":c<.68?"windmill":c<.88?"stone_ruin":"fallen_giant";break;case"peaks":f=o.fluid?null:c<.32?"glacial_ridge":c<.56?"ice_spire_cluster":c<.74?"taiga_cabin":c<.9?"ice_arch":"waterfall_cliff";break;case"badlands":f=o.fluid?null:c<.36?"hoodoo":c<.64?"mesa_arch":c<.86?"mineshaft_portal":"fossil";break;case"arctic":f=o.top===i.ice?c<.42?"ice_spire_cluster":c<.72?"iceberg":"ice_arch":c<.34?"ice_spire_cluster":c<.58?"ice_arch":c<.8?"igloo":"iceberg";break;case"deepdark":{let p=typeof v.caveZone=="function"?v.caveZone(o.s):c<.34?"deepdark":c<.67?"dripstone":"lush";p==="deepdark"?f=c<.48?"ancient_portal":c<.84?"sculk_shrine":"amethyst_geode":p==="dripstone"?f=c<.62?"dripstone_cluster":c<.86?"magma_fissure":"amethyst_geode":f=c<.44?"lush_waterfall":c<.8?"amethyst_geode":"dripstone_cluster";break}}if(!f||(f==="pyramid"||f==="temple"||f==="monument"||f==="bridge"||f==="lighthouse"||f==="windmill"||f==="desert_oasis"||f==="waterfall_cliff"||f==="lush_waterfall"||f==="plains_cottage"||f==="coastal_villa"||f==="taiga_cabin"||f==="woodland_tower"||f==="cherry_pagoda"||f==="mineshaft_portal"||f==="ruined_portal")&&o.d<36)return null;if(f==="bridge")for(let p of[-42,42]){let g=u?h:h+p,_=u?d+p:d;if(v.track.near(g,_,!1).d<36)return null}let m=Math.floor(f==="sailboat"||f==="buoy"?v.water:o.h);return{type:f,x:h,z:d,y:m,r:c,dir:u,key:t+","+e}}function Xs(v,t){let e=v.A,n=new Map,i=(o,r,a,c)=>{o<-127||o>127||a<-127||a>127||r<-63||r>190||n.set(Fe(o,r,a),c)},s=(o,r,a)=>n.delete(Fe(o,r,a)),l=(o,r,a,c,u,f,m)=>{let p=typeof m=="function";for(let g=r;g<=u;g++)for(let _=o;_<=c;_++)for(let x=a;x<=f;x++)i(_,g,x,p?m(_,g,x):m)},h=(o,r,a)=>G(t.x+o*7+a*3,t.z+r*13+a*5,31),d=(o,r)=>t.dir?[r,o]:[o,r];switch(t.type){case"pyramid":{l(-15,-6,-15,15,-1,15,e.sandstone);for(let r=0;r<=15;r++){let a=15-r,c=r===4||r===9||r===13?e.desert_stone_brick:r===15?e.tc_orange:e.sandstone_block;l(-a,r,-a,a,r,a,c)}for(let r=0;r<5;r++)for(let a=-1;a<=1;a++)for(let c=0;c<5;c++){let[u,f]=d(a,-15+c);s(u,r,f)}for(let[r,a]of[[-15,-15],[15,-15],[-15,15],[15,15]])l(r-1,0,a-1,r+1,8,a+1,(c,u)=>u===8?e.tc_orange:u===5?e.desert_stone_brick:e.desert_sandstone);break}case"well":l(-3,-3,-3,3,0,3,e.sandstone),l(-2,1,-2,2,1,2,e.sandstone_block),s(0,1,0),s(0,0,0),i(0,0,0,e.water);for(let[o,r]of[[-2,-2],[2,-2],[-2,2],[2,2]])l(o,2,r,o,4,r,e.sandstone);l(-2,5,-2,2,5,2,e.sandstone_block);break;case"temple":{let o=[[8,5],[6,4],[4,4]],r=0;l(-9,-6,-9,9,-1,9,e.mossycobble);for(let[a,c]of o)l(-a,r,-a,a,r+c-1,a,(u,f,m)=>h(u,m,f)<.5?e.mossycobble:e.cobble),r+=c;for(let a=0;a<3;a++)for(let c=-1;c<=1;c++){let[u,f]=d(c,-8);s(u,a,f);let[m,p]=d(c,-7);s(m,a,p)}for(let a=0;a<32;a++){let c=Math.floor(h(a,1,2)*4),u=Math.floor(h(a,2,3)*15)-7,f=2+Math.floor(h(a,3,4)*6),[m,p]=c===0?[u,-9]:c===1?[u,9]:c===2?[-9,u]:[9,u];for(let g=0;g<f;g++)i(m,5-g,p,e.vine)}l(-1,r,-1,1,r+1,1,e.mossycobble),i(0,r+2,0,e.shroomlight);break}case"shipwreck":{let o=9+Math.floor(t.r*5);for(let r=-o;r<=o;r++){let a=r>o-4?Math.max(0,2-(r-(o-4))):2;if(!(h(r,0,1)<.12))for(let c=-a;c<=a;c++){let[u,f]=d(r,c),m=Math.abs(c)===a;i(u,0,f,e.planks),(m||r===-o)&&(i(u,1,f,e.planks),r<o-6&&h(r,c,2)>.35&&i(u,2,f,e.pine_planks))}}for(let r=1;r<6;r++){let[a,c]=d(-2,0);i(a,r,c,e.tree)}{let[r,a]=d(-o+2,0);l(r-1,1,a-1,r+1,2,a+1,e.pine_planks)}break}case"ruins":{let o=3+Math.floor(t.r*2);for(let r=-o;r<=o;r++)for(let a=-o;a<=o;a++)if(i(r,0,a,h(r,a,3)<.5?e.prismarine:e.stone_brick),Math.abs(r)===o||Math.abs(a)===o){let c=1+Math.floor(h(r,a,4)*4);for(let u=1;u<=c;u++)i(r,u,a,h(r,u,a)<.35?e.mossycobble:e.stone_brick)}break}case"monument":{for(let r=0;r<=9;r++){let a=14-r;for(let c=-a;c<=a;c++)for(let u=-a;u<=a;u++)r>0&&Math.max(Math.abs(c),Math.abs(u))<a-1||i(c,r,u,r%3===2?e.dark_prismarine:e.prismarine)}for(let[r,a]of[[-13,-13],[13,-13],[-13,13],[13,13]])l(r-1,0,a-1,r+1,12,a+1,(c,u)=>u>10?e.glowstone:e.dark_prismarine);l(-3,9,-3,3,13,3,(r,a,c)=>Math.abs(r)===3||Math.abs(c)===3?e.prismarine:e.glowstone);break}case"boulder":{let o=2.2+t.r*2.8;for(let r=-2;r<=o;r++)for(let a=-5;a<=5;a++)for(let c=-5;c<=5;c++){if(a*a+c*c+(r*1.3)**2>o*o+h(a,c,r)*3)continue;let u=v.st,f=h(a,r,c),m=u==="desert"?f<.5?e.sandstone:e.desert_stone:u==="badlands"?f<.5?e.tc_orange:e.tc_red:u==="arctic"||u==="peaks"?r>=o-1?e.snow:f<.5?e.stone:e.cobble:u==="ocean"||u==="shore"?f<.4?e.mossycobble:e.stone:f<.55?e.mossycobble:e.cobble;i(a,r,c,m)}break}case"rock_spire":{let o=10+Math.floor(t.r*14),r=3.2+t.r*2.2,a=v.st==="peaks"||v.st==="arctic";for(let c=-3;c<=o;c++){let u=Math.max(0,1-c/(o+1)),f=r*Math.pow(u,.72),m=Math.ceil(f+2);for(let p=-m;p<=m;p++)for(let g=-m;g<=m;g++){let _=h(p,g,c>>1)*1.4;if(p*p+g*g>(f+_)*(f+_))continue;let x=h(p,c,g),M=a&&c>=o-2?e.snow:x<.25?e.cobble:x<.45&&v.st!=="peaks"?e.mossycobble:e.stone;i(p,c,g,M)}}break}case"sea_stack":{let o=9+Math.floor(t.r*11),r=3.5+t.r*2.5;for(let a=-6;a<=o;a++){let c=1-Math.max(0,a)/(o+3),u=r*(.45+.55*c),f=Math.ceil(u+2);for(let m=-f;m<=f;m++)for(let p=-f;p<=f;p++)m*m+p*p>(u+h(m,p,a)*1.2)**2||i(m,a,p,a===o?e.grass:a<1?e.mossycobble:h(m,a,p)<.25?e.cobble:e.stone)}break}case"mossy_arch":{let o=5+Math.floor(t.r*3),r=6+Math.floor(t.r*4),a=v.st==="cherry",c=v.st==="jungle";for(let u=-o;u<=o;u++){let f=Math.round(r*Math.cos(u/(o+1)*(Math.PI*.5))),m=Math.abs(u)>=o-1,p=m?-3:Math.max(f-2,2);for(let g=p;g<=f;g++)for(let _=-1;_<=1;_++){if(Math.abs(_)===1&&h(u,g,_)<.35)continue;let[x,M]=d(u,_),y=h(u,g,_+5),w=g===f&&y<.45?a?e.moss:e.grass:y<.5?e.mossycobble:e.stone;i(x,g,M,w)}if(!m&&(c||a)&&h(u,2,9)<.45){let[g,_]=d(u,h(u,3,9)<.5?-1:1),x=2+Math.floor(h(u,4,9)*4);for(let M=1;M<=x;M++)i(g,f-2-M,_,a?e.cherry_leaves:e.vine)}}break}case"fallen_giant":{let o=7+Math.floor(t.r*5),r=v.st==="taiga"?e.pine:v.st==="darkforest"?e.darkoak:e.tree;for(let a=-o;a<=o;a++)for(let c=-1;c<=1;c++)for(let u=0;u<=1;u++){if(Math.abs(c)===1&&u===1&&h(a,c,u)<.4)continue;let[f,m]=d(a,c);i(f,u,m,u===1&&h(a,c,7)<.3?e.moss:r)}break}case"cherry_pond":{for(let r=-5;r<=5;r++)for(let a=-5;a<=5;a++){let c=r*r+a*a;if(c<=10)i(r,-1,a,e.clay),i(r,0,a,e.water);else if(c<=22){let u=h(r,a,2);i(r,0,a,u<.45?e.mossycobble:u<.75?e.stone:e.moss),u<.28&&i(r,1,a,u<.14?e.mossycobble:e.cherry_leaves)}}i(3,1,0,e.cobble),i(3,2,0,e.shroomlight),i(3,3,0,e.cherry_leaves);break}case"shroom_grove":{let o=[[0,0,7,!0],[4,2,5,!1],[-3,-2,6,!0]];for(let r=0;r<o.length;r++){let[a,c,u,f]=o[r],m=u+Math.floor(h(r,1,3)*3);for(let g=-1;g<m;g++)i(a,g,c,e.mush_stem);let p=f?2:3;for(let g=-p;g<=p;g++)for(let _=-p;_<=p;_++)g*g+_*_>p*p+1||(i(a+g,m,c+_,f?e.mush_red:e.mush_brown),f&&(Math.abs(g)===p||Math.abs(_)===p)&&i(a+g,m-1,c+_,e.mush_red))}break}case"hoodoo":{let o=12+Math.floor(t.r*10),r=[e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_orange,e.tc_brown,e.tc_red];for(let a=-3;a<=o;a++){let c=a>o*.4&&a<o*.78?1.4:a>=o*.78?2.8:2.6*(1-a/(o*1.8)),u=Math.ceil(c+1),f=r[(Math.floor(a/2)%r.length+r.length)%r.length];for(let m=-u;m<=u;m++)for(let p=-u;p<=u;p++)m*m+p*p>(c+h(m,p,a>>1)*.7)**2||i(m,a,p,f)}break}case"ice_arch":{let o=5+Math.floor(t.r*3),r=8+Math.floor(t.r*5);for(let a=-o;a<=o;a++){let c=Math.round(r*Math.cos(a/(o+1)*(Math.PI*.5))),f=Math.abs(a)>=o-1?-3:Math.max(c-2,3);for(let m=f;m<=c+1;m++)for(let p=-1;p<=1;p++){if(Math.abs(p)===1&&h(a,m,p)<.4)continue;let[g,_]=d(a,p);i(g,m,_,m>c?e.snow:h(a,m,p)<.35?e.blue_ice:e.packed_ice)}}break}case"basalt_cluster":{for(let o=0;o<9;o++){let r=Math.round((h(o,1,7)-.5)*9),a=Math.round((h(o,2,7)-.5)*9),c=5+Math.floor(h(o,3,7)*14),u=h(o,4,7)<.45?1:0;for(let f=-3;f<=c;f++)for(let m=-u;m<=u;m++)for(let p=-u;p<=u;p++)Math.abs(m)+Math.abs(p)>u||i(r+m,f,a+p,f===c?e.basalt_top:h(r+m,f,a+p)<.08?e.shroomlight:e.basalt)}i(0,1,0,e.glowstone);break}case"fossil":{let o=4+Math.floor(t.r*4);for(let r=-o;r<=o;r++){let[a,c]=d(r,0);i(a,0,c,e.silver_sand)}for(let r=-o+1;r<o;r+=2)for(let a=-3;a<=3;a++){let c=3-Math.round(Math.abs(a)*.9),[u,f]=d(r,a);i(u,c,f,e.silver_sand)}break}case"reef":{let o=[e.coral_pink,e.coral_yellow,e.coral_blue,e.coral_purple];for(let r=0;r<6;r++){let a=Math.round((h(r,1,9)-.5)*16),c=Math.round((h(r,2,9)-.5)*16),u=2+h(r,3,9)*2.5,f=o[Math.floor(h(r,4,9)*4)];for(let m=-1;m<=u;m++)for(let p=-5;p<=5;p++)for(let g=-5;g<=5;g++)p*p+g*g+(m*1.4)**2>u*u+h(p+a,g+c,m)*2.5||i(a+p,m,c+g,h(p,m,g+r)<.2?o[r+1&3]:f);for(let m=0;m<3;m++){let p=a+Math.round((h(r,m,11)-.5)*4),g=c+Math.round((h(m,r,12)-.5)*4),_=2+Math.floor(h(r,m,13)*4);for(let x=0;x<_;x++)i(p,Math.floor(u)+x,g,f)}}break}case"igloo":{l(-5,-3,-5,5,-1,5,e.snow);for(let r=0;r<=5;r++)for(let a=-5;a<=5;a++)for(let c=-5;c<=5;c++)a*a+c*c+(r*1.05)**2<=4.5*4.5&&i(a,r,c,e.snow);for(let r=-7;r<=-4;r++)for(let a=-1;a<=1;a++)for(let c=0;c<=2;c++){let[u,f]=d(a,r);i(u,c,f,e.snow)}for(let r=-7;r<=-3;r++)for(let a=0;a<=1;a++){let[c,u]=d(0,r);s(c,a,u)}i(0,1,0,e.glowstone);for(let r of[-4,4]){let[a,c]=d(r,0);i(a,1,c,e.glass)}i(0,6,0,e.packed_ice);break}case"iceberg":{let o=5+t.r*5,r=7+t.r*12;for(let a=-4;a<=r;a++){let c=o*(1-Math.max(0,a)/(r+2))**.8;for(let u=-12;u<=12;u++)for(let f=-12;f<=12;f++){let m=h(u,f,0)*1.6;u*u+f*f>(c+m)*(c+m)||i(u,a,f,a>=r-1?e.snow:h(u,a,f)<.22?e.blue_ice:e.packed_ice)}}break}case"bridge":{let o=v.lava+7-t.y,r=40;for(let a=-r;a<=r;a++){for(let c=-2;c<=2;c++){let[u,f]=d(c,a);i(u,o,f,e.nether_brick)}if(a%2===0)for(let c of[-2,2]){let[u,f]=d(c,a);i(u,o+1,f,e.nether_brick)}if((a%12+12)%12===0){let[c,u]=d(0,a),f=Math.floor(v.column(t.x+c,t.z+u).h)-t.y;for(let m=Math.max(-40,f-2);m<o;m++)for(let p=-1;p<=1;p++){let[g,_]=d(p,a);i(g,m,_,e.nether_brick)}}}break}case"lavaspire":{let o=24+Math.floor(t.r*22);for(let p=-2;p<o;p++){let g=Math.max(0,Math.round((1-p/o)*4.2));for(let _=-g;_<=g;_++)for(let x=-g;x<=g;x++)_*_+x*x<=g*g+.5&&i(_,p,x,h(_,x,p)<.1?e.glowstone:e.netherrack)}for(let p=-1;p<=1;p++)for(let g=-1;g<=1;g++)i(p,o,g,e.glowstone);let r=Math.floor(o*.75),a=Math.round((1-r/o)*4.2)+1,[c,u]=d(0,a);for(let p=r;p>=-1;p--)i(c,p,u,e.lava);let[f,m]=d(0,a+1);for(let p=-2;p<=2;p++)for(let g=-2;g<=2;g++)i(f+p,-1,m+g,e.lava);break}case"ancient_portal":{let o=e.sculk??e.dark_prismarine,r=e.sculk_catalyst??e.prismarine,a=e.deepslate??e.basalt,c=e.deepslate_bricks??e.stone_brick,u=e.soul_lantern??e.blue_ice,f=10,m=18;l(-f-3,-5,-4,f+3,0,4,(p,g,_)=>{let x=h(p,_,g);return x<.32?o:x<.44?r:x<.74?c:a}),l(-f,1,-3,f,1,3,(p,g,_)=>Math.abs(_)===3?o:h(p,_,2)<.25?r:c);for(let p=2;p<=m;p++)for(let g of[-f,f])for(let _=-1;_<=1;_++)for(let x=-2;x<=2;x++){let[M,y]=d(g+_,x),w=Math.abs(x)===2&&p%4===0;i(M,p,y,_===0&&x===0&&(p===6||p===12)?u:w?o:p%3===0?c:a)}for(let p=-f-3;p<=f+3;p++){let g=m+(Math.abs(p)>f-2?4:Math.abs(p)<3?3:1);for(let _=m-1;_<=g;_++)for(let x=-2;x<=2;x++){if(Math.abs(x)===2&&_===g)continue;let[M,y]=d(p,x),w=Math.abs(p)===2&&_===m+1&&Math.abs(x)===2;i(M,_,y,w?u:_===g?c:h(p,_,x)<.28?o:a)}}for(let p of[-f+2,-4,4,f-2])for(let g of[-3,3]){let[_,x]=d(p,g);i(_,2,x,c),i(_,3,x,a),i(_,4,x,u),i(_,5,x,c)}for(let p=0;p<40;p++){let g=Math.round((h(p,1,5)-.5)*(f*2+6)),_=Math.round((h(p,2,5)-.5)*10),[x,M]=d(g,_);i(x,2,M,h(p,3,5)<.25?r:o)}break}case"sculk_shrine":{let o=e.sculk??e.dark_prismarine,r=e.sculk_catalyst??e.prismarine,a=e.deepslate??e.basalt,c=e.deepslate_bricks??e.stone_brick,u=e.soul_lantern??e.blue_ice,f=6;for(let m=-f;m<=f;m++)for(let p=-f;p<=f;p++){let g=m*m+p*p;if(g>f*f)continue;let _=h(m,p,2);i(m,0,p,_<.45?o:_<.65?r:c),g<=12&&i(m,1,p,_<.4?o:a)}i(0,2,0,c),i(0,3,0,o),i(0,4,0,r),i(0,5,0,u),i(0,6,0,c);for(let[m,p]of[[4,0],[-4,0],[0,4],[0,-4]])i(m,1,p,c),i(m,2,p,o),i(m,3,p,r),i(m,4,p,u);break}case"dripstone_cluster":{let o=e.dripstone??e.tc_brown,r=e.deepslate??e.stone;for(let a=0;a<11;a++){let c=Math.round((h(a,1,14)-.5)*14),u=Math.round((h(a,2,14)-.5)*14),f=8+Math.floor(h(a,3,14)*16);for(let m=-2;m<=f;m++){let p=m<f*.3?2:m<f*.68?1:0;for(let g=-p;g<=p;g++)for(let _=-p;_<=p;_++){if(Math.abs(g)+Math.abs(_)>p)continue;let x=h(c+g,m,u+_),M=m<=1&&x<.35?r:x<.8?o:e.tc_brown;i(c+g,m,u+_,M)}}}for(let a=-3;a<=3;a++)for(let c=-3;c<=3;c++){let u=a*a+c*c;u<=5?i(a,0,c,e.lava):u<=11&&h(a,c,19)<.5&&i(a,0,c,h(a,c,20)<.25?e.shroomlight:o)}break}case"magma_fissure":{let o=e.dripstone??e.tc_brown,r=e.deepslate??e.basalt,a=7;for(let f=-a;f<=a;f++)for(let m=-3;m<=3;m++){let[p,g]=d(f,m);if(Math.abs(m)<=1)i(p,-1,g,e.obsidian),i(p,0,g,e.lava);else{let _=1+Math.floor(h(f,m,31)*4);for(let x=-1;x<=_;x++){let M=h(f,x,m),y=M<.1?e.glowstone:M<.45?o:M<.82?r:e.stone;i(p,x,g,y)}}}let[c,u]=d(0,-3);for(let f=0;f<=14;f++){i(c,f,u,f%5===0?e.glowstone:r);let[m,p]=d(0,-2);f<=12&&i(m,f,p,e.lava)}break}case"amethyst_geode":{let o=e.amethyst??e.coral_purple,r=e.calcite??e.tc_white,a=e.deepslate??e.basalt,c=7;for(let u=-1;u<=c*2-1;u++){let f=u-c+1;for(let m=-c;m<=c;m++)for(let p=-c;p<=c;p++){let g=Math.hypot(m,f,p);if(g>c+.45||g<c-2.4)continue;let[_,x]=d(m,p);_>1&&f>-2||(g>c-.85?i(_,u,x,h(m,u,p)<.6?a:e.obsidian):g>c-1.65?i(_,u,x,r):i(_,u,x,o))}}i(0,2,0,o),i(0,3,0,o),i(0,4,0,o),i(-1,2,1,o),i(-1,3,1,o),i(1,2,-1,o),i(-2,4,0,o),i(0,1,2,e.shroomlight);break}case"lush_waterfall":{let o=e.deepslate??e.stone,r=e.dripstone??e.tc_brown,a=e.glow_berries??e.vine,c=e.amethyst??e.coral_purple,u=e.calcite??e.tc_white,f=16+Math.floor(t.r*8),m=6;for(let p=-2;p<=f;p++){let g=Math.max(2,Math.round(5-p/(f+2)*2.2));for(let _=-m;_<=m;_++)if(!(Math.abs(_)===m&&p>f*.7))for(let x=-g;x<=0;x++){let[M,y]=d(_,x),w=h(_,p,x),L=_>=3&&p>=4&&p<=9&&x===0?_===3||_===5||p===4||p===9?u:c:p===f||w<.36?e.moss:w<.56?e.mossycobble:w<.78?r:o;i(M,p,y,L)}}for(let p=0;p<=f;p++)for(let g=-1;g<=1;g++){let[_,x]=d(g,1);i(_,p,x,e.water)}for(let p=-5;p<=5;p++)for(let g=1;g<=6;g++){let _=p*p+(g-3)*(g-3);if(_>18)continue;let[x,M]=d(p,g);i(x,-1,M,_<=4?e.prismarine:e.clay),i(x,0,M,_<=9?e.water:h(p,g,4)<.6?e.moss:e.mossycobble)}for(let p of[-m+1,-3,-2,2,4,m-1]){let[g,_]=d(p,1),x=4+Math.floor(h(p,7,9)*6);for(let M=0;M<x;M++)i(g,f-M,_,a)}break}case"lighthouse":{l(-4,-5,-4,4,1,4,(r,a,c)=>h(r,c,a)<.35?e.cobble:e.stone_brick);for(let r=2;r<=20;r++){let a=r<10?3:2,c=Math.floor(r/3)&1?e.wool_white:e.wool_red;for(let u=-a;u<=a;u++)for(let f=-a;f<=a;f++)u*u+f*f>a*a+1||i(u,r,f,c)}l(-3,21,-3,3,21,3,e.stone_brick);for(let r=22;r<=24;r++)for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++){let u=Math.abs(a)===2||Math.abs(c)===2;i(a,r,c,u?e.glass:e.glowstone)}l(-2,25,-2,2,25,2,e.wool_red),l(-1,26,-1,1,26,1,e.wool_red),i(0,27,0,e.glowstone);break}case"sailboat":{for(let r=-7;r<=7;r++){let a=Math.abs(r)>5?0:Math.abs(r)>3?1:2;for(let c=-a;c<=a;c++){let[u,f]=d(r,c);i(u,0,f,e.planks),(Math.abs(c)===a||Math.abs(r)===7)&&i(u,1,f,e.pine_planks)}}for(let r=1;r<=11;r++){let[a,c]=d(0,0);i(a,r,c,e.tree)}for(let r=3;r<=10;r++){let a=r<5?3:r<8?4:2;for(let c=1;c<=a;c++){let[u,f]=d(c,c===a?1:0);i(u,r,f,r===6||r===7?e.wool_red:e.wool_white)}}break}case"buoy":{l(-1,0,-1,1,0,1,e.wool_red),i(0,1,0,e.wool_white),i(0,2,0,e.wool_red),i(0,3,0,e.glowstone);break}case"torii_shrine":{for(let o of[-4,4]){let[r,a]=d(o,0);l(r-1,-3,a-1,r+1,0,a+1,e.stone_brick);for(let c=1;c<=9;c++)i(r,c,a,e.crimson_stem)}for(let o=-6;o<=6;o++){let[r,a]=d(o,0);i(r,7,a,e.crimson_stem),i(r,9,a,e.crimson_stem),i(r,10,a,Math.abs(o)>=5?e.darkoak:e.obsidian),Math.abs(o)===6&&i(r,11,a,e.darkoak)}for(let o of[-6,6]){let[r,a]=d(o,3);i(r,0,a,e.mossycobble),i(r,1,a,e.cobble),i(r,2,a,e.shroomlight),i(r,3,a,e.stone_brick)}break}case"obsidian_spire":{let o=22+Math.floor(t.r*18);for(let r=-3;r<=o;r++){let a=Math.max(0,Math.round((1-r/(o+2))*3.6));for(let c=-a;c<=a;c++)for(let u=-a;u<=a;u++){if(c*c+u*u>a*a+.6)continue;let f=h(c,r,u);i(c,r,u,f<.08?e.shroomlight:f<.14?e.glowstone:f<.3?e.basalt:e.obsidian)}}i(0,o+1,0,e.glowstone);break}case"prismarine_arch":{let o=6+Math.floor(t.r*3),r=9+Math.floor(t.r*4);for(let a=-o;a<=o;a++){let c=Math.round(r*Math.cos(a/(o+1)*(Math.PI*.5))),f=Math.abs(a)>=o-1?-3:Math.max(c-2,3);for(let m=f;m<=c;m++)for(let p=-1;p<=1;p++){let[g,_]=d(a,p),x=p===0&&m===c&&Math.abs(a)%3===0;i(g,m,_,x?e.glowstone:a+m&1?e.prismarine:e.dark_prismarine)}}break}case"glacial_ridge":{let o=7+Math.floor(t.r*4);for(let r=-o;r<=o;r++){let a=Math.round((1-Math.abs(r)/(o+2))*(14+t.r*10)+h(r,1,8)*5);for(let c=-3;c<=a;c++){let u=c<a*.45?2:c<a*.8?1:0;for(let f=-u;f<=u;f++){let[m,p]=d(r,f),g=c>=a-1?e.snow:h(r,c,f)<.35?e.blue_ice:e.packed_ice;i(m,c,p,g)}}}break}case"mesa_arch":{let o=6+Math.floor(t.r*3),r=8+Math.floor(t.r*5),a=[e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_brown,e.tc_orange];for(let c=-o;c<=o;c++){let u=Math.round(r*Math.cos(c/(o+1)*(Math.PI*.5))),m=Math.abs(c)>=o-1?-3:Math.max(u-3,2);for(let p=m;p<=u;p++){let g=a[(Math.floor(p/2)%a.length+a.length)%a.length];for(let _=-1;_<=1;_++){let[x,M]=d(c,_);i(x,p,M,g)}}}break}case"bamboo_grove":{l(-2,-1,-2,2,0,2,e.mossycobble);for(let o=0;o<14;o++){let r=Math.round((h(o,1,15)-.5)*10),a=Math.round((h(o,2,15)-.5)*10),c=8+Math.floor(h(o,3,15)*10);for(let u=0;u<=c;u++)i(r,u,a,u%3===0?e.moss:e.cactus);i(r+1,c-1,a,e.jungleleaves),i(r-1,c,a,e.jungleleaves),i(r,c+1,a,e.jungleleaves)}break}case"desert_oasis":{for(let r=-6;r<=6;r++)for(let a=-6;a<=6;a++){let c=r*r+a*a;c<=14?(i(r,-1,a,e.sand),i(r,0,a,e.water)):c<=32&&i(r,0,a,h(r,a,6)<.7?e.grass:e.sandstone)}for(let[r,a,c]of[[4,2,1],[-4,1,-1],[0,-5,1]]){let u=r;for(let f=1;f<=8;f++)f===5&&(u+=c),i(u,f,a,e.jungletree);for(let[f,m]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1]])i(u+f,9,a+m,e.leaves),i(u+f*2,8,a+m*2,e.leaves);i(u,9,a,e.leaves)}break}case"sandstone_arch":{let o=6+Math.floor(t.r*3),r=9+Math.floor(t.r*4);for(let a=-o;a<=o;a++){let c=Math.round(r*Math.cos(a/(o+1)*(Math.PI*.5))),f=Math.abs(a)>=o-1?-3:Math.max(c-2,3);for(let m=f;m<=c;m++)for(let p=-1;p<=1;p++){let[g,_]=d(a,p);i(g,m,_,m===c?e.desert_sandstone:h(a,m,p)<.35?e.sandstone_block:e.sandstone)}}break}case"windmill":{l(-3,-4,-3,3,2,3,(u,f,m)=>h(u,m,f)<.4?e.cobble:e.stone_brick);for(let u=3;u<=14;u++){let f=u<9?2:1;for(let m=-f;m<=f;m++)for(let p=-f;p<=f;p++){let g=Math.abs(m)===f&&Math.abs(p)===f;i(m,u,p,g?e.tree:e.planks)}}l(-2,15,-2,2,15,2,e.pine_planks),i(0,16,0,e.pine_planks);let r=12,[a,c]=d(0,-3);i(a,r,c,e.tree);for(let u=1;u<=6;u++)for(let[f,m]of[[u,0],[-u,0],[0,u],[0,-u]]){let[p,g]=d(f,-3);if(i(p,r+m,g,e.tree),u>=2){let[_,x]=d(f+(m?1:0),-3);i(_,r+m+(f?1:0),x,e.wool_white)}}break}case"stone_ruin":{for(let r=-4;r<=4;r++)for(let a=-4;a<=4;a++)h(r,a,1)<.65&&i(r,0,a,h(r,a,2)<.45?e.mossycobble:e.stone_brick);for(let[r,a]of[[-4,-4],[4,-4],[-4,4],[4,4]]){let c=4+Math.floor(h(r,a,3)*5);for(let u=1;u<=c;u++)i(r,u,a,h(r,u,a)<.4?e.mossycobble:e.stone_brick)}for(let r=-4;r<=4;r++){let[a,c]=d(r,-4);i(a,5,c,e.stone_brick),h(r,5,9)<.4&&i(a,4,c,e.vine)}break}case"waterfall_cliff":{let o=14+Math.floor(t.r*9),r=5,a=v.st==="peaks",c=v.st==="cherry",u=v.st==="jungle";for(let f=-3;f<=o;f++){let m=Math.max(2,Math.round(5-f/(o+2)*2.5));for(let p=-r;p<=r;p++)if(!(Math.abs(p)===r&&f>o*.65))for(let _=-m;_<=0;_++){let[x,M]=d(p,_),y=h(p,f,_),w=f===o?a?e.snow:c?e.moss:e.grass:a&&f>o-3?e.snow:y<.25?e.mossycobble:y<.45?e.cobble:e.stone;i(x,f,M,w)}}for(let f=0;f<=o;f++)for(let m=-1;m<=1;m++){if(Math.abs(m)===1&&f>o-2)continue;let[p,g]=d(m,1);i(p,f,g,e.water)}for(let f=-4;f<=4;f++)for(let m=1;m<=5;m++){let p=f*f+(m-2.5)*(m-2.5);if(p>13)continue;let[g,_]=d(f,m);i(g,-1,_,e.clay),i(g,0,_,p<=6?e.water:h(f,m,4)<.32?e.snow:e.mossycobble)}if(c||u)for(let f of[-r+1,r-1]){let[m,p]=d(f,0);for(let g=1;g<=4;g++)i(m,o-g,p,c?e.cherry_leaves:e.vine)}break}case"nether_fortress_arch":{for(let a of[-7,7]){for(let f=-5;f<=17;f++)for(let m=-1;m<=1;m++)for(let p=-2;p<=2;p++){let[g,_]=d(a+m,p),x=f===17&&(Math.abs(m)===1||Math.abs(p)===2);i(g,f,_,x?e.basalt_top:h(a+m,f,p)<.14?e.obsidian:e.nether_brick)}let[c,u]=d(a,0);i(c,18,u,e.shroomlight),i(c,19,u,e.glowstone)}for(let a=-7;a<=7;a++)for(let c=-2;c<=2;c++){let[u,f]=d(a,c);i(u,13,f,e.nether_brick),i(u,14,f,e.nether_brick),Math.abs(c)===2&&!(a&1)&&i(u,15,f,e.nether_brick)}for(let a of[-5,5]){let[c,u]=d(a,0);for(let f=-2;f<=12;f++)i(c,f,u,e.lava)}break}case"coral_arch":{let o=7+Math.floor(t.r*3),r=10+Math.floor(t.r*4),a=[e.coral_pink,e.coral_yellow,e.coral_blue,e.coral_purple];for(let c=-o;c<=o;c++){let u=Math.round(r*Math.cos(c/(o+1)*(Math.PI*.5))),m=Math.abs(c)>=o-1?-3:Math.max(u-2,3);for(let p=m;p<=u+1;p++)for(let g=-1;g<=1;g++){let[_,x]=d(c,g),M=g===0&&p===u&&Math.abs(c)%3===0,y=a[Math.floor((c+p+20)/2)&3];i(_,p,x,M?e.glowstone:y)}}break}case"ice_spire_cluster":{for(let o=0;o<6;o++){let r=Math.round((h(o,1,27)-.5)*11),a=Math.round((h(o,2,27)-.5)*11),c=10+Math.floor(h(o,3,27)*16);for(let u=-2;u<=c;u++){let f=u<c*.3?2:u<c*.68?1:0;for(let m=-f;m<=f;m++)for(let p=-f;p<=f;p++){if(Math.abs(m)+Math.abs(p)>f)continue;let g=u>=c-1?e.snow:m===0&&p===0&&u<c-2?e.blue_ice:e.packed_ice;i(r+m,u,a+p,g)}}}i(0,1,0,e.packed_ice),i(0,2,0,e.glowstone),i(0,3,0,e.blue_ice);break}case"plains_cottage":{l(-5,-4,-4,5,0,4,(o,r,a)=>h(o,a,r)<.45?e.cobble:e.stone_brick);for(let o=1;o<=4;o++)for(let r=-4;r<=4;r++)for(let a=-3;a<=3;a++){if(!(Math.abs(r)===4||Math.abs(a)===3))continue;let u=Math.abs(r)===4&&Math.abs(a)===3,f=(o===2||o===3)&&(Math.abs(r)===2&&Math.abs(a)===3||Math.abs(a)===1&&Math.abs(r)===4),[m,p]=d(r,a);i(m,o,p,u?e.tree:f?e.glass:e.planks)}i(0,2,0,e.glowstone),i(0,3,0,e.glowstone);for(let o=0;o<=4;o++)for(let r=-5;r<=5;r++)for(let a=-4+o;a<=4-o;a++){if(o>0&&Math.abs(r)<5&&Math.abs(a)<4-o)continue;let[c,u]=d(r,a);i(c,5+o,u,Math.abs(r)===5?e.tree:e.pine_planks)}for(let o=5;o<=7;o++)for(let r=-2;r<=0;r++){let[a,c]=d(o,r);i(a,1,c,e.dry_grass),o===6&&r===-1&&i(a,2,c,e.dry_grass)}break}case"coastal_villa":{l(-5,-5,-4,5,0,4,(o,r,a)=>h(o,a,r)<.4?e.cobble:e.stone_brick);for(let o=1;o<=6;o++)for(let r=-4;r<=4;r++)for(let a=-3;a<=3;a++){if(Math.abs(r)!==4&&Math.abs(a)!==3)continue;let c=Math.abs(r)===4&&Math.abs(a)===3,u=(o===2||o===5)&&(Math.abs(r)===2||Math.abs(a)===1),[f,m]=d(r,a);i(f,o,m,c?e.sandstone_block:u?e.glass:e.wool_white)}i(0,2,0,e.glowstone),i(0,5,0,e.glowstone);for(let o=0;o<=3;o++)for(let r=-5+o;r<=5-o;r++)for(let a=-4+o;a<=4-o;a++){let[c,u]=d(r,a);i(c,7+o,u,e.brick)}break}case"taiga_cabin":{l(-5,-4,-4,5,0,4,(u,f,m)=>h(u,m,f)<.5?e.mossycobble:e.cobble);for(let u=1;u<=4;u++)for(let f=-4;f<=4;f++)for(let m=-3;m<=3;m++){if(Math.abs(f)!==4&&Math.abs(m)!==3)continue;let p=u===2&&(Math.abs(f)===1||Math.abs(m)===0),[g,_]=d(f,m);i(g,u,_,p?e.glass:u===1?e.mossycobble:e.pine)}i(0,2,0,e.glowstone);for(let u=0;u<=4;u++)for(let f=-5;f<=5;f++)for(let m=-4+u;m<=4-u;m++){let[p,g]=d(f,m);i(p,5+u,g,v.st==="peaks"&&u>=2?e.snow:e.pine_planks)}let[o,r]=d(3,2);for(let u=1;u<=11;u++)i(o,u,r,u%3===0?e.mossycobble:e.cobble);let[a,c]=d(0,-4);i(a,1,c,e.pine),i(a,2,c,e.shroomlight);break}case"woodland_tower":{l(-5,-4,-5,5,1,5,(o,r,a)=>h(o,a,r)<.4?e.mossycobble:e.cobble);for(let o=2;o<=11;o++)for(let r=-4;r<=4;r++)for(let a=-4;a<=4;a++){if(Math.abs(r)!==4&&Math.abs(a)!==4)continue;let c=Math.abs(r)===4&&Math.abs(a)===4,u=(o===4||o===5||o===8||o===9)&&(Math.abs(r)<=1||Math.abs(a)<=1);i(r,o,a,c?e.darkoak:u?e.glass:o===6?e.darkoak:e.planks)}i(0,4,0,e.glowstone),i(0,8,0,e.glowstone);for(let o=0;o<=4;o++)for(let r=-5+o;r<=5-o;r++)for(let a=-5+o;a<=5-o;a++)i(r,12+o,a,o===0?e.cobble:e.darkoak);break}case"cherry_pagoda":{l(-5,-3,-5,5,0,5,e.stone_brick);let o=[[4,1,4],[3,6,4],[2,11,3]];for(let[r,a,c]of o){for(let f=a;f<a+c;f++){for(let m of[-r,r])for(let p of[-r,r])i(m,f,p,e.crimson_stem);f===a+1&&i(0,f,0,e.shroomlight)}let u=r+2;for(let f=-u;f<=u;f++)for(let m=-u;m<=u;m++){if(Math.max(Math.abs(f),Math.abs(m))<r)continue;let p=Math.abs(f)===u&&Math.abs(m)===u;i(f,a+c+(p?1:0),m,p?e.cherry_leaves:e.darkoak)}}i(0,15,0,e.shroomlight),i(0,16,0,e.crimson_stem);break}case"mineshaft_portal":{let o=[e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_brown];for(let c=-2;c<=7;c++){let u=o[(Math.floor(c/2)%o.length+o.length)%o.length];for(let f=-5;f<=5;f++)for(let m=-4;m<=1;m++){if(Math.abs(f)<=2&&c>=0&&c<=4&&m>=-2)continue;let[p,g]=d(f,m);i(p,c,g,h(f,c,m)<.08?e.coral_yellow:u)}}for(let c of[-3,3])for(let u=0;u<=5;u++){let[f,m]=d(c,2);i(f,u,m,e.darkoak)}for(let c=-3;c<=3;c++){let[u,f]=d(c,2);i(u,5,f,e.darkoak)}let[r,a]=d(0,2);i(r,4,a,e.glowstone);break}case"ruined_portal":{let o=e.amethyst??e.coral_purple;l(-6,-3,-4,6,0,4,(r,a,c)=>{let u=h(r,c,a);return u<.25?e.netherrack:u<.48?e.obsidian:u<.6?e.glowstone:e.nether_brick});for(let r=1;r<=13;r++)for(let a of[-4,4]){let[c,u]=d(a,0);r>10&&a>0&&h(a,r,1)<.5||i(c,r,u,r===13?e.coral_yellow:e.obsidian)}for(let r=-4;r<=4;r++){let[a,c]=d(r,0);r<=2&&i(a,13,c,r===0?e.coral_yellow:e.obsidian)}for(let r=1;r<=11;r++)for(let a=-3;a<=3;a++){if(r>9&&a>1)continue;let[c,u]=d(a,0);i(c,r,u,o)}break}}return n}var pe=6,he=32,Xi=class{constructor(t){let e=t.length,n=[];for(let p=0;p<e;p++){let g=t[(p-1+e)%e],_=t[p],x=t[(p+1)%e],M=t[(p+2)%e];for(let y=0;y<16;y++){let w=y/16,D=w*w,L=D*w,F=(H,N,V,Y)=>.5*(2*N+(-H+V)*w+(2*H-5*N+4*V-Y)*D+(-H+3*N-3*V+Y)*L);n.push([F(g[0],_[0],x[0],M[0]),F(g[1],_[1],x[1],M[1])])}}n.push(n[0]);let i=[0];for(let p=1;p<n.length;p++)i.push(i[p-1]+Math.hypot(n[p][0]-n[p-1][0],n[p][1]-n[p-1][1]));let s=i[i.length-1],l=Math.floor(s);this.N=l;let h=this.X=new Float32Array(l),d=this.Z=new Float32Array(l),o=0;for(let p=0;p<l;p++){let g=p/l*s;for(;i[o+1]<g;)o++;let _=(g-i[o])/Math.max(1e-6,i[o+1]-i[o]);h[p]=jt(n[o][0],n[o+1][0],_),d[p]=jt(n[o][1],n[o+1][1],_)}let r=this.TX=new Float32Array(l),a=this.TZ=new Float32Array(l);for(let p=0;p<l;p++){let g=(p-2+l)%l,_=(p+2)%l,x=h[_]-h[g],M=d[_]-d[g],y=Math.hypot(x,M)||1;r[p]=x/y,a[p]=M/y}this.H=new Float32Array(l),this._computeCurvature();let c=1e9,u=-1e9,f=1e9,m=-1e9;for(let p=0;p<l;p++)c=Math.min(c,h[p]),u=Math.max(u,h[p]),f=Math.min(f,d[p]),m=Math.max(m,d[p]);this.bounds={minX:c,maxX:u,minZ:f,maxZ:m},this._buildGrid(),this.q={d:1e9,s:0,i:0,lat:0,h:0},this._q2={d:1e9,s:0,i:0,lat:0,h:0}}_computeCurvature(){let t=this.N,e=this.TX,n=this.TZ,i=new Float32Array(t),s=this.K=new Float32Array(t);for(let a=0;a<t;a++){let c=(a-4+t)%t,u=(a+4)%t;i[a]=(e[c]*n[u]-n[c]*e[u])*.125}for(let a=0;a<t;a++){let c=0;for(let u=-3;u<=3;u++)c+=i[(a+u+t)%t];s[a]=c/7}let l=this.kerbP=new Uint8Array(t),h=this.kerbM=new Uint8Array(t),d=.0048;for(let a=0;a<t;a++){let c=s[a];if(c>d){for(let u=-8;u<=10;u++)l[(a+u+t)%t]=1;for(let u=2;u<=24;u++)h[(a+u+t)%t]=1}else if(c<-d){for(let u=-8;u<=10;u++)h[(a+u+t)%t]=1;for(let u=2;u<=24;u++)l[(a+u+t)%t]=1}}let o=new Float32Array(t),r=this.raceLat=new Float32Array(t);for(let a=0;a<t;a++)o[a]=Dt(s[a]*78,-.72,.72);for(let a=0;a<t;a++){let c=0;for(let u=-8;u<=8;u++)c+=o[(a+u+t)%t];r[a]=c/17}}setHeights(t,e,n=.085){let i=this.N,s=new Float32Array(i);for(let m=0;m<i;m++)s[m]=t(this.X[m],this.Z[m]);let l=(m,p)=>{let g=Math.ceil(p*2.5),_=[],x=0;for(let y=-g;y<=g;y++){let w=Math.exp(-.5*(y/p)**2);_.push(w),x+=w}let M=new Float32Array(i);for(let y=0;y<i;y++){let w=0;for(let D=-g;D<=g;D++)w+=m[(y+D+i)%i]*_[D+g];M[y]=w/x}return M},h=l(s,28),d=8,o=Math.floor(i/d),r=.0011*d*d,a=n*d,c=new Float32Array(o),u=new Float32Array(o);for(let m=0;m<o;m++)u[m]=Math.max(e,h[Math.floor(m*i/o)]),c[m]=u[m];for(let m=0;m<900;m++){if(m<600)for(let p=0;p<o;p++)c[p]+=(u[p]-c[p])*.02;for(let p=0;p<o;p++){let g=c[(p-1+o)%o],_=c[(p+1)%o],x=g-2*c[p]+_;x>r?c[p]+=(x-r)/2:x<-r&&(c[p]+=(x+r)/2)}for(let p=1;p<o*2;p++){let g=c[(p-1)%o],_=p%o;c[_]=Dt(c[_],g-a,g+a)}for(let p=o*2;p>0;p--){let g=c[(p+1)%o],_=p%o;c[_]=Dt(c[_],g-a,g+a)}for(let p=0;p<o;p++)c[p]=Math.max(c[p],e)}let f=new Float32Array(i);for(let m=0;m<i;m++){let p=m*o/i,g=Math.floor(p),_=p-g,x=c[(g-1+o)%o],M=c[g%o],y=c[(g+1)%o],w=c[(g+2)%o];f[m]=.5*(2*M+(-x+y)*_+(2*x-5*M+4*y-w)*_*_+(-x+3*M-3*y+w)*_*_*_)}f=l(f,6),this.H.set(f)}_buildGrid(){let s=this.bounds,l=this.N;this.gx0=Math.floor(s.minX-360),this.gz0=Math.floor(s.minZ-360),this.gw=Math.ceil((s.maxX-s.minX+2*360)/4),this.gh=Math.ceil((s.maxZ-s.minZ+2*360)/4);let h=this.gw*this.gh,d=this.gIdx=new Int32Array(h).fill(-1),o=this.gIdx2=new Int32Array(h).fill(-1),r=this.gDist=new Float32Array(h).fill(1e18),a=new Float32Array(h).fill(1e18),c=Math.ceil(340/4),u=(f,m)=>{let p=Math.abs(f-m);return Math.min(p,l-p)>36};for(let f=0;f<l;f+=2){let m=this.X[f],p=this.Z[f],g=Math.floor((m-this.gx0)/4),_=Math.floor((p-this.gz0)/4);for(let x=-c;x<=c;x++){let M=_+x;if(M<0||M>=this.gh)continue;let y=this.gz0+(M+.5)*4-p,w=y*y;if(!(w>340*340))for(let D=-c;D<=c;D++){let L=g+D;if(L<0||L>=this.gw)continue;let F=this.gx0+(L+.5)*4-m,H=F*F+w,N=M*this.gw+L;if(H<r[N]){let V=d[N];V>=0&&r[N]<2304&&u(f,V)&&r[N]<a[N]&&(a[N]=r[N],o[N]=V),r[N]=H,d[N]=f}else H<2304&&H<a[N]&&d[N]>=0&&u(f,d[N])&&(a[N]=H,o[N]=f)}}}this.G=4}setCrossing(t,e,n){this.cross={iLow:t,iUp:e,R:n,x:(this.X[t]+this.X[e])/2,z:(this.Z[t]+this.Z[e])/2},this.qa={d:1e9,s:0,i:0,lat:0,h:0},this.qb={d:1e9,s:0,i:0,lat:0,h:0},this.hint=null}_nearWin(t,e,n,i){let s=this.N,l=this.X,h=this.Z,d=1e18,o=n;for(let r=-200;r<=200;r++){let a=(n+r+s)%s,c=t-l[a],u=e-h[a],f=c*c+u*u;f<d&&(d=f,o=a)}return this._proj(t,e,o,i)}_nearAround(t,e,n,i){let s=this.N,l=this.X,h=this.Z,d=1e18,o=n;for(let r=-10;r<=10;r++){let a=(n+r+s)%s,c=t-l[a],u=e-h[a],f=c*c+u*u;f<d&&(d=f,o=a)}return this._proj(t,e,o,i)}near(t,e,n=!0){let i=this.cross;if(i){let s=t-i.x,l=e-i.z;if(s*s+l*l<85*85){let h=this._nearWin(t,e,i.iLow,this.qa),d=this._nearWin(t,e,i.iUp,this.qb),o;if(n&&this.hint!=null){let a=this.N,c=Math.min(Math.abs(h.s-this.hint),a-Math.abs(h.s-this.hint)),u=Math.min(Math.abs(d.s-this.hint),a-Math.abs(d.s-this.hint));o=c<=u?h:d}else o=h.d<i.R?h:d.d<h.d?d:h;let r=this.q;return r.d=o.d,r.s=o.s,r.i=o.i,r.lat=o.lat,r.h=o.h,r}}return this._near(t,e,n)}_near(t,e,n=!1){let i=this.q,s=Math.floor((t-this.gx0)/this.G),l=Math.floor((e-this.gz0)/this.G);if(s<0||l<0||s>=this.gw||l>=this.gh)return i.d=1e9,i;let h=l*this.gw+s,d=this.gIdx[h];if(d<0)return i.d=1e9,i;let o=this.N,r=this.X,a=this.Z;if(this.gDist[h]>60*60)return i.d=Math.hypot(t-r[d],e-a[d]),i.s=d,i.i=d,i.h=this.H[d],i.lat=0,i;this._nearAround(t,e,d,i);let c=this.gIdx2[h];if(c>=0){let u=this._nearAround(t,e,c,this._q2),f=u.d<i.d;if(n&&this.hint!=null&&i.d<14&&u.d<14){let m=Math.min(Math.abs(i.s-this.hint),o-Math.abs(i.s-this.hint));f=Math.min(Math.abs(u.s-this.hint),o-Math.abs(u.s-this.hint))<m}f&&(i.d=u.d,i.s=u.s,i.i=u.i,i.lat=u.lat,i.h=u.h)}return i}_proj(t,e,n,i){let s=this.N,l=this.X,h=this.Z,d=(n+1)%s,o=(n-1+s)%s,r,a,c,u=l[d]-l[n],f=h[d]-h[n],m=((t-l[n])*u+(e-h[n])*f)/(u*u+f*f||1);m<0?(u=l[n]-l[o],f=h[n]-h[o],m=Dt(((t-l[o])*u+(e-h[o])*f)/(u*u+f*f||1),0,1),a=l[o]+u*m,c=h[o]+f*m,r=n-1+m):(m=Math.min(m,1),a=l[n]+u*m,c=h[n]+f*m,r=n+m),r<0&&(r+=s);let p=t-a,g=e-c;return i.d=Math.hypot(p,g),i.lat=u*g-f*p>0?i.d:-i.d,i.s=r,i.i=n,i.h=this.hAt(r),i}hAt(t){let e=this.N;t=(t%e+e)%e;let n=Math.floor(t),i=t-n;return jt(this.H[n],this.H[(n+1)%e],i)}};var hl={uTime:{value:0},uBump:{value:.7},uDeepDark:{value:0}};var Yn=class{constructor(t,e,n,i){this.B=t,this.A=n,this.mats=i,this.st=t.style||t.key,this.noise=new rn(t.seed),this.noise2=new rn(t.seed+1e3),this.noise3=new rn(t.seed+2e3),this.water=t.water,this.lava=t.lava??-999,this.hw=(t.width||Hs)/2,this.flat=this.hw+5,t.sea&&this._coastSetup(t),this.track=new Xi(e),this.under=!!t.underwater,this.isCave=!!t.cave||this.st==="deepdark";let s=this.under?-999:Math.max(this.water,this.lava)+(t.lava?7:2.5);this.track.setHeights((r,a)=>this.terrainRaw(r,a,0),s,{taiga:.115,arctic:.06,plains:.03,shore:.1,darkforest:.03,cherry:.09,peaks:.05,ocean:.06,badlands:.1,meadow:.115,deepdark:.045}[this.st]??.1),t.bridge&&this._bridgeSetup(s),this.group=new _n,this.tiles=new Map,this.col={h:0,top:0,smooth:0,d:0,s:0,kind:0,sideTop:0,sub:0,deep:0,fluid:0,raw:0,band:0},this.pathTiles=t.path.map(r=>n[r]),this.treeGrid={desert:7,jungle:4,taiga:5,nether:5,arctic:5,shore:6,plains:6,darkforest:4,cherry:4,peaks:6,ocean:4,badlands:7,meadow:6,deepdark:6}[this.st]??6;let l=this.track;this.start={x:l.X[0],z:l.Z[0],tx:l.TX[0],tz:l.TZ[0]},this.cliff={desert:n.desert_stone,jungle:n.stone,taiga:n.stone,nether:n.netherrack,arctic:n.stone,shore:n.stone,plains:n.stone,darkforest:n.stone,cherry:n.stone,peaks:n.stone,ocean:n.stone,badlands:n.tc_orange,meadow:n.stone,deepdark:n.deepslate??n.basalt}[this.st]??n.stone,this.treeCache=new Map,this.decorCache=new Map,this.structGrid={desert:125,jungle:120,taiga:130,nether:112,arctic:118,shore:74,plains:140,darkforest:120,cherry:112,peaks:125,ocean:84,badlands:118,meadow:135,deepdark:108}[this.st]??130,this.structCache=new Map,this.inflight=new Set,this.voxTreeMaxS=2,this.floraDensity=1,this.aoStrength=1,this.structMaxS=8,this.want=null,this.pool=null,this._uploadQueue=[],this.uploadBudgetMs=2,this.maxUploadsPerFrame=6,this._preloadCb=null,this._prevCx=null,this._prevCz=null,this._fwdX=l.TX[0],this._fwdZ=l.TZ[0],this._lookPath=[],i&&i.solid&&(hl.uDeepDark.value=this.st==="deepdark"?1:0);let h=he+2,d=he+1;this._tileBufs={hg:new Float32Array(h*h),top:new Uint8Array(h*h),sideTop:new Uint8Array(h*h),sub:new Uint8Array(h*h),deep:new Uint8Array(h*h),fl:new Uint8Array(h*h),sm:new Uint8Array(h*h),band:new Uint8Array(h*h),dd:new Float32Array(h*h),ch:new Float32Array(d*d),fmask:new Uint8Array(he*he),tmask:new Uint8Array(he*he)},this._voxMap=new Map;let o=this.st!=="nether";this._geoSolid=new Oe(8192,o),this._geoPlant=new Oe(512,o),this._geoWater=new Oe(256,!1),this._geoLava=new Oe(256,!1),this._roadMeshes=[],this._roadDisposables=[],this.backdropMesh=null,i&&i.solid&&typeof document<"u"&&(this._buildRoadMeshes(),this._buildBackdropMesh())}_buildRoadMeshes(){let t=this.track,e=t.N,n=this.hw,i=this.st,s=document.createElement("canvas");s.width=256,s.height=256;let l=s.getContext("2d"),h=l.createImageData(256,256),d=h.data,o=46,r=48,a=54;i==="nether"?(o=38,r=32,a=36):i==="deepdark"?(o=30,r=37,a=45):i==="desert"||i==="badlands"?(o=56,r=52,a=47):i==="ocean"||i==="shore"?(o=42,r=47,a=54):i==="arctic"&&(o=48,r=52,a=60);for(let tt=0;tt<256;tt++)for(let et=0;et<256;et++){let q=et/255,xt=et>>1,Tt=tt>>1,rt=G(xt,Tt,301)-.5,Mt=G(et,tt,307)-.5,ut=et===84||et===171?-7:0,Pt=o+rt*18+Mt*8+ut,Et=r+rt*18+Mt*8+ut,B=a+rt*18+Mt*8+ut,I=Math.min(q,1-q);if(I<.028){let O=1-I/.028;Pt+=O*10,Et+=O*9,B+=O*7}if(q>=.028&&q<=.044||q>=.956&&q<=.972){let O=.92+.08*G(xt,Tt,313);Pt=242*O,Et=242*O,B=244*O}let C=(tt*256+et)*4;d[C]=Dt(Math.round(Pt),0,255),d[C+1]=Dt(Math.round(Et),0,255),d[C+2]=Dt(Math.round(B),0,255),d[C+3]=255}l.putImageData(h,0,0);let c=new Vn(s);c.wrapS=Ke,c.wrapT=zn,c.magFilter=Us,c.minFilter=Oi,c.anisotropy=8,c.colorSpace=ue,this._roadDisposables.push(c);let u=new Float32Array(e),f=new Float32Array(e);for(let tt=0;tt<e;tt++){let et=Math.abs(t.K[tt])*n>.58,q=0,xt=0,Tt=et?4:1;for(let Mt=-Tt;Mt<=Tt;Mt++){let ut=(tt+Mt+e)%e;q+=-t.TZ[ut],xt+=t.TX[ut]}let rt=Math.hypot(q,xt)||1;u[tt]=q/rt,f[tt]=xt/rt}let m=[-1,-.74,-.32,.32,.74,1],p=m.length,g=e+1,_=new Float32Array(g*p*3),x=new Float32Array(g*p*3),M=new Float32Array(g*p*2),y=new Float32Array(g*p*3),w=new Uint32Array(e*(p-1)*6),D=.048;for(let tt=0;tt<g;tt++){let et=tt%e,q=(et-1+e)%e,xt=(et+1)%e,Tt=t.X[et],rt=t.Z[et],Mt=t.H[et]+D,ut=t.TX[et],Pt=t.TZ[et],Et=u[et],B=f[et],I=(t.H[xt]-t.H[q])*.5,C=-ut*I,O=1,k=-Pt*I,R=Math.hypot(C,O,k)||1;C/=R,O/=R,k/=R;let E=t.raceLat[et],z=Dt(Math.abs(t.K[(et+18)%e])*38,0,.14),T=tt/16;for(let b=0;b<p;b++){let S=m[b],A=S*n,W=tt*p+b;_[W*3]=Tt+Et*A,_[W*3+1]=Mt,_[W*3+2]=rt+B*A,x[W*3]=C,x[W*3+1]=O,x[W*3+2]=k,M[W*2]=S*.5+.5,M[W*2+1]=T;let ot=Math.abs(S-E),U=Math.exp(-ot*ot*7.5)*(.2+z),Q=Math.abs(S)>.95?.9:1,J=(1-U)*Q;y[W*3]=J,y[W*3+1]=J,y[W*3+2]=J}}let L=0;for(let tt=0;tt<e;tt++){let et=tt*p,q=(tt+1)*p;for(let xt=0;xt<p-1;xt++){let Tt=et+xt,rt=et+xt+1,Mt=q+xt,ut=q+xt+1;w[L++]=Tt,w[L++]=rt,w[L++]=ut,w[L++]=Tt,w[L++]=ut,w[L++]=Mt}}let F=new le;F.setAttribute("position",new Ft(_,3)),F.setAttribute("normal",new Ft(x,3)),F.setAttribute("uv",new Ft(M,2)),F.setAttribute("color",new Ft(y,3)),F.setIndex(new Ft(w,1)),F.computeBoundingSphere();let H=yn(new nn({map:c,vertexColors:!0,roughness:.78,metalness:.04,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),N=new de(F,H);N.receiveShadow=!0,N.castShadow=!1,N.matrixAutoUpdate=!1,N.updateMatrix(),this.group.add(N),this._roadMeshes.push(N),this._roadDisposables.push(F,H);let V={ocean:[[0,.72,.84],[.95,.96,.98]],badlands:[[.78,.25,.14],[.96,.92,.84]],nether:[[.98,.34,.09],[.88,.84,.82]],desert:[[.82,.14,.14],[.96,.92,.84]],deepdark:[[.06,.88,.95],[.18,.23,.3]],cherry:[[.94,.45,.64],[.97,.95,.96]]}[i]||[[.85,.14,.14],[.95,.95,.95]],Y=[],st=[],pt=[],$=[],nt=(tt,et)=>{let q=[n-.14,n+.32,n+1.18,n+1.24],xt=[.048,.165,.075,-.22],Tt=[.76,1,.92,.58];for(let rt=0;rt<e;rt++){if(!tt[rt])continue;let Mt=(rt+1)%e,ut=V[rt>>1&1],Pt=t.X[rt],Et=t.Z[rt],B=t.H[rt],I=u[rt]*et,C=f[rt]*et,O=t.X[Mt],k=t.Z[Mt],R=t.H[Mt],E=u[Mt]*et,z=f[Mt]*et;for(let T=0;T<3;T++){let b=Y.length/3,S=q[T],A=q[T+1],W=xt[T],ot=xt[T+1],U=Tt[T],Q=Tt[T+1],J=T===2?.15:T===0?.92:.98,ct=T===2?.98:T===0?-.38:.18,Z=I*ct,Lt=C*ct,lt=E*ct,it=z*ct;Y.push(Pt+I*S,B+W,Et+C*S,Pt+I*A,B+ot,Et+C*A,O+E*A,R+ot,k+z*A,O+E*S,R+W,k+z*S),st.push(Z,J,Lt,Z,J,Lt,lt,J,it,lt,J,it),pt.push(ut[0]*U,ut[1]*U,ut[2]*U,ut[0]*Q,ut[1]*Q,ut[2]*Q,ut[0]*Q,ut[1]*Q,ut[2]*Q,ut[0]*U,ut[1]*U,ut[2]*U),et>0?$.push(b,b+1,b+2,b,b+2,b+3):$.push(b,b+2,b+1,b,b+3,b+2)}}};if(nt(t.kerbP,1),nt(t.kerbM,-1),Y.length){let tt=new le;tt.setAttribute("position",new Zt(Y,3)),tt.setAttribute("normal",new Zt(st,3)),tt.setAttribute("color",new Zt(pt,3)),tt.setIndex($),tt.computeBoundingSphere();let et=yn(new nn({vertexColors:!0,roughness:.62,metalness:.02})),q=new de(tt,et);q.receiveShadow=!0,q.castShadow=!0,q.matrixAutoUpdate=!1,q.updateMatrix(),this.group.add(q),this._roadMeshes.push(q),this._roadDisposables.push(tt,et)}let j=[],ht=[],vt=[],bt=[],Vt=(tt,et,q,xt,Tt,rt,Mt,ut=.058)=>{let Pt=(Math.round(tt)%e+e)%e,Et=(Math.round(et)%e+e)%e,B=t.X[Pt],I=t.Z[Pt],C=t.H[Pt]+ut,O=u[Pt],k=f[Pt],R=t.X[Et],E=t.Z[Et],z=t.H[Et]+ut,T=u[Et],b=f[Et],S=j.length/3;j.push(B+O*q,C,I+k*q,B+O*xt,C,I+k*xt,R+T*xt,z,E+b*xt,R+T*q,z,E+b*q),ht.push(0,1,0,0,1,0,0,1,0,0,1,0),vt.push(Tt,rt,Mt,Tt,rt,Mt,Tt,rt,Mt,Tt,rt,Mt),bt.push(S,S+1,S+2,S,S+2,S+3)};Vt(-1.4,-.8,-(n-.55),n-.55,.94,.94,.94,.056);let Qt=Math.min(2.6,n*.34),te=.22;for(let tt=0;tt<10;tt++){let et=e-8-tt*8,xt=(tt&1?1:-1)*Math.min(n*.42,3.6),Tt=xt-Qt*.5,rt=xt+Qt*.5;Vt(et-.35,et,Tt,rt,.93,.93,.94,.057),Vt(et-3.2,et,Tt,Tt+te,.93,.93,.94,.057),Vt(et-3.2,et,rt-te,rt,.93,.93,.94,.057),Vt(et-1.15,et-.92,Tt+.35,rt-.35,.96,.8,.12,.057)}if(j.length){let tt=new le;tt.setAttribute("position",new Zt(j,3)),tt.setAttribute("normal",new Zt(ht,3)),tt.setAttribute("color",new Zt(vt,3)),tt.setIndex(bt),tt.computeBoundingSphere();let et=yn(new Gn({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),q=new de(tt,et);q.receiveShadow=!0,q.matrixAutoUpdate=!1,q.updateMatrix(),this.group.add(q),this._roadMeshes.push(q),this._roadDisposables.push(tt,et)}if(t.cross){let tt=[],et=[],q=[],xt=[],rt=n+1.45,Mt=(B,I,C,O,k,R,E,z,T,b)=>{let S=tt.length/3;tt.push(...B,...I,...C,...O),et.push(k,R,E,k,R,E,k,R,E,k,R,E),q.push(z,T,b,z,T,b,z,T,b,z,T,b),xt.push(S,S+1,S+2,S,S+2,S+3)};for(let B=-36;B<36;B++){let I=(t.cross.iUp+B+e)%e,C=(t.cross.iUp+B+1+e)%e,O=Math.min(1,Math.abs(B)/36),k=Math.min(1,Math.abs(B+1)/36),R=1.9+O*O*4.5,E=1.9+k*k*4.5,z=t.X[I],T=t.Z[I],b=t.H[I]-.04,S=u[I],A=f[I],W=t.X[C],ot=t.Z[C],U=t.H[C]-.04,Q=u[C],J=f[C],ct=[z-S*rt,b,T-A*rt],Z=[z+S*rt,b,T+A*rt],Lt=[W-Q*rt,U,ot-J*rt],lt=[W+Q*rt,U,ot+J*rt],it=[z-S*rt,b-R,T-A*rt],K=[z+S*rt,b-R,T+A*rt],ft=[W-Q*rt,U-E,ot-J*rt],Ut=[W+Q*rt,U-E,ot+J*rt];Mt(it,K,Ut,ft,0,-1,0,.42,.44,.46),Mt(it,ft,Lt,ct,-S,0,-A,.56,.58,.55),Mt(Z,lt,Ut,K,S,0,A,.52,.54,.51);let gt=[z-S*(n-.1),b+.02,T-A*(n-.1)],wt=[W-Q*(n-.1),U+.02,ot-J*(n-.1)],St=[z+S*(n-.1),b+.02,T+A*(n-.1)],At=[W+Q*(n-.1),U+.02,ot+J*(n-.1)];Mt(ct,Lt,wt,gt,0,1,0,.48,.52,.44),Mt(St,At,lt,Z,0,1,0,.48,.52,.44)}let ut=new le;ut.setAttribute("position",new Zt(tt,3)),ut.setAttribute("normal",new Zt(et,3)),ut.setAttribute("color",new Zt(q,3)),ut.setIndex(xt),ut.computeBoundingSphere();let Pt=yn(new nn({vertexColors:!0,roughness:.85,metalness:.02})),Et=new de(ut,Pt);Et.castShadow=!0,Et.receiveShadow=!0,Et.matrixAutoUpdate=!1,Et.updateMatrix(),this.group.add(Et),this._roadMeshes.push(Et),this._roadDisposables.push(ut,Pt)}}_buildBackdropMesh(){let t=this.B,e=this.st,n=(t.water>-500&&!this.under?Math.min(t.base,t.water):t.base)-52,i=t.fogColor??t.horizon??13163250,s=new mt(i),l=new mt(t.horizon??i),h=new mt(t.sunColor??16773336),d=(t.sunAz??180)*Math.PI/180,o={deepdark:{low:727590,mid:1388866,top:2131100,step:20,amp:340,mode:"cavern"},nether:{low:4329482,mid:7479314,top:13912856,step:18,amp:320,mode:"fortress"},peaks:{low:5137534,mid:7769254,top:16054527,step:16,amp:420,mode:"alpine"},badlands:{low:10767912,mid:13791288,top:15444068,step:22,amp:245,mode:"mesa"},desert:{low:13346930,mid:14859906,top:15915174,step:14,amp:180,mode:"dune"},cherry:{low:6322328,mid:10194864,top:16308454,step:16,amp:290,mode:"fuji"},shore:{low:5009546,mid:7508894,top:11979478,step:16,amp:230,mode:"coast"},ocean:{low:672346,mid:1204862,top:2527920,step:14,amp:205,mode:"reef"},jungle:{low:2776118,mid:4422217,top:7511150,step:16,amp:275,mode:"karst"},taiga:{low:3889230,mid:6059636,top:14477040,step:16,amp:325,mode:"alpine"},arctic:{low:6589110,mid:9617124,top:15792383,step:16,amp:280,mode:"alpine"},darkforest:{low:3166262,mid:5008206,top:7902840,step:14,amp:180,mode:"hills"},meadow:{low:5011530,mid:7377016,top:15003384,step:16,amp:300,mode:"alpine"},plains:{low:6324822,mid:8428668,top:11190452,step:12,amp:155,mode:"hills"}},r=o[e]||o.plains,a=new mt(r.low),c=new mt(r.mid),u=new mt(r.top),f=[],m=[],p=[],g=[{R:1260,segs:180,hScale:.56,fogMix:.3,seedOff:1.3},{R:1600,segs:210,hScale:.86,fogMix:.5,seedOff:5.7},{R:1950,segs:240,hScale:1.14,fogMix:.72,seedOff:11.4}],_=new mt;for(let w of g){let{R:D,segs:L,hScale:F,fogMix:H,seedOff:N}=w,V=f.length/3,Y=new Float32Array(L);for(let st=0;st<L;st++){let pt=st/L*Math.PI*2,$=Math.cos(pt)*2.9+N,nt=Math.sin(pt)*2.9-N,j=.5+.5*this.noise.fbm($,nt,4),ht=this.noise2.ridge($*2.2,nt*2.2,4),vt=.5+.5*this.noise3.n2($*5.2,nt*5.2),bt;if(r.mode==="mesa")bt=j>.54?.94:j>.4?.6:j>.27?.36:.14;else if(r.mode==="fortress"||r.mode==="cavern")bt=.44+.46*Math.pow(ht,1.2)+.16*vt+(st%9===0?.24:0);else if(r.mode==="fuji"){let te=Math.exp(-Math.pow((pt-1.1+Math.PI*3)%(Math.PI*2)-Math.PI,2)*5.2);bt=.2+.36*j+.12*vt+.78*te}else r.mode==="karst"?bt=.18+.72*Math.pow(ht,1.85)+.14*vt:r.mode==="reef"?bt=.18+.4*j+.48*Math.pow(ht,1.45)+.1*vt:r.mode==="dune"?bt=.16+.44*j+.08*vt+(st%23===0?.44:0):bt=.18+.4*j+.56*Math.pow(ht,1.65)+.12*vt;let Vt=bt*r.amp*F,Qt=Math.max(8,r.step*.65);Y[st]=Math.max(26,Math.round(Vt/Qt)*Qt)}for(let st=0;st<=L;st++){let pt=st%L,$=Y[(pt-1+L)%L],nt=Y[(pt+1)%L],j=Dt(.92+(nt-$)*.0038,.76,1.12),ht=st/L*Math.PI*2,vt=Math.cos(ht)*D,bt=Math.sin(ht)*D,Vt=Y[pt],Qt=n-35,te=n+Vt*.36+44,tt=n+Vt*.76+48,et=n+Vt+52;f.push(vt,Qt,bt,vt,te,bt,vt,tt,bt,vt,et,bt);let q=.5+.5*Math.cos(ht-d),xt=(r.mode==="alpine"||r.mode==="fuji")&&Vt>r.amp*F*.54;_.copy(a).lerp(s,Math.min(.94,H*.82+.28)),m.push(_.r,_.g,_.b),_.copy(a).lerp(c,.35+q*.22).multiplyScalar(j).lerp(s,H*.8),m.push(_.r,_.g,_.b),_.copy(r.mode==="mesa"?u:c).multiplyScalar(j).lerp(h,q*.14).lerp(s,H*.62),m.push(_.r,_.g,_.b),_.copy(xt||r.mode==="cavern"||r.mode==="fortress"||r.mode==="reef"?u:c).multiplyScalar(.94+.08*j).lerp(h,q*.18).lerp(l,H*.56),m.push(_.r,_.g,_.b)}for(let st=0;st<L;st++){let pt=V+st*4,$=V+(st+1)*4;p.push(pt,pt+1,$+1,pt,$+1,$),p.push(pt+1,pt+2,$+2,pt+1,$+2,$+1),p.push(pt+2,pt+3,$+3,pt+2,$+3,$+2)}}let x=new le;x.setAttribute("position",new Zt(f,3)),x.setAttribute("color",new Zt(m,3)),x.setIndex(p),x.computeBoundingSphere();let M=new gn({vertexColors:!0,fog:!1,side:Is,depthWrite:!0}),y=new de(x,M);y.position.set(this.start.x,0,this.start.z),y.frustumCulled=!1,y.matrixAutoUpdate=!1,y.updateMatrix(),this.group.add(y),this.backdropMesh=y,this._roadDisposables.push(x,M)}setBackdropVisible(t){this.backdropMesh&&(this.backdropMesh.visible=!!t)}_coastSetup(t){let e=t.sea,n=8,i=-1700,s=-1900,l=450,h=560,d=(r,a)=>{let c=!1;for(let u=0,f=e.length-1;u<e.length;f=u++){let[m,p]=e[u],[g,_]=e[f];p>a!=_>a&&r<(g-m)*(a-p)/(_-p)+m&&(c=!c)}return c},o=new Float32Array(l*h);for(let r=0;r<h;r++)for(let a=0;a<l;a++){let c=i+a*n,u=s+r*n,f=1e9;for(let m=0,p=e.length-1;m<e.length;p=m++){let[g,_]=e[p],[x,M]=e[m],y=x-g,w=M-_,D=y*y+w*w,L=Dt(((c-g)*y+(u-_)*w)/D,0,1);f=Math.min(f,Math.hypot(g+y*L-c,_+w*L-u))}o[r*l+a]=d(c,u)?-f:f}this.coastF={f:o,G:n,x0:i,z0:s,W:l,H:h}}inland(t,e){let n=this.coastF,i=Dt((t-n.x0)/n.G,0,n.W-1.001),s=Dt((e-n.z0)/n.G,0,n.H-1.001),l=Math.floor(i),h=Math.floor(s),d=i-l,o=s-h,r=n.f,a=n.W;return jt(jt(r[h*a+l],r[h*a+l+1],d),jt(r[(h+1)*a+l],r[(h+1)*a+l+1],d),o)}inTunnel(t){let e=this.B.tunnel;return!!e&&t>=e[0]&&t<=e[1]}_bridgeSetup(t){let e=this.track,n=e.N,i=1e18,s=0,l=0;for(let d=0;d<n;d+=4)for(let o=d+300;o<n;o+=4){if(n-(o-d)<300)continue;let r=(e.X[d]-e.X[o])**2+(e.Z[d]-e.Z[o])**2;r<i&&(i=r,s=d,l=o)}for(let d=-4;d<=4;d++)for(let o=-4;o<=4;o++){let r=(s+d+n)%n,a=(l+o+n)%n,c=(e.X[r]-e.X[a])**2+(e.Z[r]-e.Z[a])**2;c<i&&(i=c,s=r,l=a)}e.setCrossing(s,l,this.hw+7);let h=e.H[s]+10.5-e.H[l];if(h>0){let d=Math.min(h*.4,Math.max(0,e.H[s]-t-.5)),o=h-d,r=(a,c)=>{let u=Math.max(200,34*c);for(let f=-Math.ceil(u);f<=Math.ceil(u);f++){let m=(a+f+n)%n;e.H[m]+=c*.5*(1+Math.cos(Math.PI*f/u))}};r(l,o),d>0&&r(s,-d)}}buildBridge(t,e,n,i){let s=this.track,l=s.cross,h=this.A;if(!(t>l.x+65||t+n<l.x-65||e>l.z+65||e+n<l.z-65))for(let d=e-1;d<=e+n;d++)for(let o=t-1;o<=t+n;o++){if(Math.abs(o-l.x)>62||Math.abs(d-l.z)>62)continue;let r=s._nearWin(o+.5,d+.5,l.iLow,s.qa),a=r.d;if(a>l.R+4.5)continue;let c=s._nearWin(o+.5,d+.5,l.iUp,s.qb);if(c.d>this.hw+1.6)continue;let u=Math.floor(c.h-1.15),f=at(l.R-6,l.R+4,a),m=G(o,d,74),p=a<this.hw+3.2?Math.ceil(r.h)+7:Math.floor(r.h)-2;i(o,u,d,c.d>this.hw+.6?h.grass:h.stone_brick);let g=2+Math.round(f*6+m);for(let _=1;_<=g&&!(u-_<p);_++)i(o,u-_,d,G(o,d+_,75)<.25?h.mossycobble:h.stone_brick)}}structAt(t,e,n=!0){let i=t+","+e,s=this.structCache.get(i);return s===void 0&&(s=Ws(this,t,e),s&&(s.vox=null,s.ground=null),this.structCache.set(i,s)),s&&n&&!s.vox&&(s.vox=Xs(this,s),s.ground=new Map),s}structsNear(t,e,n,i,s=!0){let l=this.structGrid,h=[];for(let d=Math.floor((t-130)/l);d<=Math.floor((n+130)/l);d++)for(let o=Math.floor((e-130)/l);o<=Math.floor((i+130)/l);o++){let r=this.structAt(d,o,s);r&&h.push(r)}return h}netherRegion(t,e){let n=this.noise3.fbm(t/420+9,e/420-4,3);if(n>.22)return"crimson";if(n<-.25)return"warped";let i=this.noise2.n2(t/34,e/34);return i>.45?"soul":i<-.5?"basalt":"rack"}caveZone(t){if(this.st!=="deepdark")return"deepdark";let e=this.track?this.track.N:6e3,n=(t%e+e)%e;if(n>=e-220||n<48)return"deepdark";if(n<170)return"dripstone";if(n<340)return"lush";let i=Math.floor((n-340)/380)%3;return i===0?"deepdark":i===1?"dripstone":"lush"}isAncientSector(t){return this.st==="deepdark"&&this.caveZone(t)==="deepdark"}terrainRaw(t,e,n){let i=this.noise,s=this.noise2,l=this.noise3,h=this.B,d=h.base,o=at(28,210,n),r=t+55*l.n2(t/340+7.1,e/340-3.3),a=e+55*l.n2(t/340-11.7,e/340+5.9),c;switch(this.st){case"taiga":{let u=42*i.fbm(r/520,a/520,4)+16*i.fbm(r/170,a/170,3)+4*i.fbm(r/40,a/40,2),f=at(-.55,.15,s.fbm(t/1500+3,e/1500,3)),m=190*Math.pow(i.ridge(r/600,a/600,5),2.1)*f*(.15+.85*o);c=d+u+m;let p=Math.abs(s.n2(r/900,a/900)),g=(1-at(.02,.07,p))*(.3+.7*o);c=jt(c,this.water-4,g*at(this.water-6,this.water+30,c));break}case"jungle":{let u=34*i.fbm(r/380,a/380,4)+14*i.fbm(r/120,a/120,3)+4*i.fbm(r/40,a/40,2),f=at(0,.45,s.fbm(t/800,e/800,2)),m=85*Math.pow(i.ridge(r/170,a/170,3),4)*f*(.2+.8*o);c=d+u+m;let p=Math.abs(s.n2(r/700,a/700)),g=1-at(.03,.09,p);c=jt(c,this.water-5,g*.95);break}case"desert":{let u=18*Math.pow(i.ridge(r/80,a/200,3),1.5)+22*i.fbm(r/600,a/600,3)+6*i.fbm(r/160,a/160,2),f=s.fbm(t/650,e/650,4),m=at(.12,.2,f)*(34+22*i.fbm(t/170,e/170,2));m=Math.floor(m/6)*6+at(0,1,m%6/6)*0,c=d+u+m*(.1+.9*o);break}case"arctic":{let u=d+4+14*i.fbm(r/300,a/300,4)+4*i.fbm(r/60,a/60,2),f=d-9+3*i.fbm(r/90,a/90,3),m=1-at(70,210,n+60*s.n2(t/300,e/300)),p=at(-.1,.4,s.fbm(t/1300,e/1300,3)),g=170*Math.pow(i.ridge(r/520,a/520,5),2.5)*p*at(260,620,n);c=jt(f,u,m)+g;break}case"shore":{let u=this.inland(t,e)+14*l.n2(t/90,e/90);if(u<0){c=this.water-3-Math.min(9,-u*.06)-2.5*i.fbm(t/30,e/30,2);break}let f=2.5+64*at(0,360,u)+10*i.fbm(r/160,a/160,3),m=120*Math.pow(at(500,1900,u),1.3)*(.4+.6*i.ridge(r/380,a/380,4));c=this.water+f+m;let p=h.rock,g=Math.min(t-p[0],p[2]-t,e-p[1],p[3]-e)+18*s.n2(t/60,e/60);g>0&&(c=Math.max(c,this.water+4+52*at(0,22,g)+3*i.fbm(t/40,e/40,2)));break}case"darkforest":{c=d+4*i.fbm(r/520,a/520,3)+2*i.fbm(r/120,a/120,2)+30*Math.pow(i.ridge(r/900,a/900,3),2.5)*at(300,800,n);let u=at(.42,.55,s.fbm(t/160,e/160,2))*at(40,90,n);c=jt(c,this.water-3,u);break}case"cherry":{let u=24*i.fbm(r/420,a/420,4)+9*i.fbm(r/130,a/130,3),f=at(-.4,.2,s.fbm(t/1300,e/1300,3)),m=150*Math.pow(i.ridge(r/560,a/560,5),2.2)*f*(.1+.9*o);c=d+u+m;let p=Math.abs(s.n2(r/800,a/800));c=jt(c,this.water-3,(1-at(.02,.06,p))*at(50,120,n));break}case"peaks":{let u=d+5*i.fbm(r/400,a/400,3)+3*i.fbm(r/110,a/110,2),f=300*Math.pow(i.ridge(r/420,a/420,5),1.9)*at(70,420,n),m=90*Math.pow(i.ridge(r/150,a/150,3),3)*at(60,240,n);c=u+f+m;break}case"ocean":{let u=1.2*Math.pow(i.ridge(t/14,e/34,2),2),f=14*Math.pow(Math.max(0,s.fbm(r/110,a/110,3)),1.5)*(.3+.7*o),m=Math.abs(l.n2(r/520,a/520)),p=(1-at(.02,.07,m))*26*at(40,120,n);c=d+6*i.fbm(r/300,a/300,3)+3*i.fbm(r/70,a/70,2)+u+f-p+60*Math.pow(i.ridge(r/700,a/700,4),3)*at(250,700,n);break}case"badlands":{let u=d+3*i.fbm(r/300,a/300,3),f=s.fbm(t/520,e/520,4),m=at(.05,.13,f)*(34+26*i.fbm(t/190,e/190,2));m=Math.floor(m/5)*5;let p=at(-.05,-.25,f)*at(30,90,n),g=Math.max(0,l.n2(t/11,e/11)-.5)/.5,_=p*Math.floor(Math.pow(g,.55)*42/3)*3;c=u+m*(.15+.85*o)+_;break}case"meadow":{let u=30*i.fbm(r/460,a/460,4)+12*i.fbm(r/150,a/150,3),f=at(-.55,.15,s.fbm(t/1500+3,e/1500,3)),m=200*Math.pow(i.ridge(r/600,a/600,5),2.1)*f*(.12+.88*o);c=d+u+m;break}case"plains":{let u=7*i.fbm(r/650,a/650,3)+3*i.fbm(r/180,a/180,2),f=60*Math.pow(i.ridge(r/900,a/900,4),2.4)*at(380,900,n);c=d+u+f;let m=Math.abs(s.n2(r/1100,a/1100));c=jt(c,this.water-3,(1-at(.015,.05,m))*at(60,140,n));break}case"nether":{let u=40*i.fbm(r/420,a/420,4)+16*i.fbm(r/130,a/130,3)+6*i.fbm(r/45,a/45,2),f=95*Math.pow(i.ridge(r/260,a/260,4),3)*(.2+.8*o),m=at(-.1,.3,s.fbm(t/520,e/520,3))*o;c=d+u+f-m*48;break}case"deepdark":{let u=6*i.fbm(r/380,a/380,3)+2.5*i.fbm(r/110,a/110,2),f=at(26,70,n),m=(30+24*i.ridge(r/145,a/145,4))*f,p=Math.floor(m/3)*3+m%3*.35,_=at(.16,.46,s.fbm(t/170,e/170,3))*at(26,54,n)*28;c=d+u+p-_;break}}return c+this.detail(t,e,n)}detail(t,e,n){if(n<12)return 0;let i=this.noise,s=this.noise3,l=at(12,24,n),h=Math.max(0,this.noise2.fbm(t/47+5,e/47-2,2)-.18);switch(this.st){case"taiga":return l*(3.2*s.fbm(t/24,e/24,3)+1.2*i.n2(t/7.5,e/7.5)+16*h);case"jungle":return l*(3.8*s.fbm(t/20,e/20,3)+1.4*i.n2(t/6.5,e/6.5)+20*h);case"desert":return l*(3.5*Math.pow(i.ridge(t/16,e/34,2),2)+1.2*s.fbm(t/22,e/22,2)+9*h);case"arctic":return l*(2.6*s.fbm(t/18,e/30,3)+.8*i.n2(t/6,e/6)+12*h);case"nether":return l*(4.2*s.fbm(t/16,e/16,3)+1.8*i.n2(t/5.5,e/5.5)+18*h);case"shore":return this.inland(t,e)<6?0:l*(1.6*s.fbm(t/20,e/20,2)+9*h);case"darkforest":return l*(1.4*s.fbm(t/22,e/22,2)+.6*i.n2(t/7,e/7)+6*h);case"cherry":return l*(2.2*s.fbm(t/22,e/22,3)+.8*i.n2(t/7,e/7)+11*h);case"peaks":return l*(3*s.fbm(t/18,e/18,3)+1.2*i.n2(t/6,e/6)+14*h);case"ocean":return l*(1*s.fbm(t/16,e/16,2)+5*h);case"badlands":return l*(.8*s.fbm(t/24,e/24,2)+3*h);case"meadow":return l*(2.6*s.fbm(t/24,e/24,3)+.9*i.n2(t/7.5,e/7.5)+13*h);case"plains":return l*(1*s.fbm(t/26,e/26,2)+.4*i.n2(t/8,e/8)+3*h);case"deepdark":return l*(3.4*s.fbm(t/16,e/16,3)+1.6*i.n2(t/5.5,e/5.5)+14*h)}return 0}runoff(t,e){return this.st==="shore"?this.hw+1.85:this.st==="deepdark"?this.hw+2.4:this.hw+2+3*(.5+.5*this.noise3.n2(t/41+3.7,e/41-8.1))}column(t,e){let n=this.col,i=this.A,s=this.B,l=this.track.near(t+.5,e+.5,!1);n.d=l.d,n.s=l.s,n.fluid=0,n.band=0;let h=l.d<60?this.runoff(t+.5,e+.5):this.hw+4;if(l.d<h){if(n.smooth=1,n.h=l.h,n.raw=l.h,l.d<this.hw)n.kind=1,n.top=this.pathTile(t,e,l),n.sideTop=n.top,n.sub=this.st==="nether"?i.nether_brick:i.stone_brick,n.deep=n.sub;else{n.kind=2;let c=this.track.K[l.i];(c>.0048&&l.lat<0||c<-.0048&&l.lat>0)&&l.d<this.hw+3.6?(n.top=this.st==="desert"?i.sand:this.st==="badlands"?i.red_sand:this.st==="nether"?i.nether_sand:i.gravel,n.sideTop=n.top,n.sub=n.top,n.deep=i.stone):this.surfaceTiles(n,Math.floor(n.h),t,e,!1)}return n}n.smooth=0,n.kind=0;let d=l.h,o=l.d,r=this.terrainRaw(t,e,o),a;if(o>1e8)a=Math.round(r);else{let c=r-d,u=at(h-.25,h+3.8+.55*Math.abs(c),o),f=jt(d,r,u);a=o<h+1.5&&c<.8?Math.floor(f+.05):Math.round(f)}return n.raw=a,s.ice&&a<this.water?(n.h=this.water,n.top=i.ice,n.sideTop=i.packed_ice,n.sub=i.packed_ice,n.deep=i.stone,n):(n.h=a,this.surfaceTiles(n,a,t,e,!1),a<this.water&&!this.under?n.fluid=1:a<this.lava&&(n.fluid=2),n)}pathTile(t,e,n){let i=this.A,s=this.track,l=t+.5-this.start.x,h=e+.5-this.start.z,d=l*this.start.tx+h*this.start.tz,o=this.pathTiles,r=G(t,e,5),a=this.noise2.n2(t/9,e/9);return a>.4?o[1%o.length]:a<-.5?o[2%o.length]:o[Math.floor(r*r*o.length)]}surfaceTiles(t,e,n,i){let s=this.A,l=this.B,h=l.base;if(t.kind===0&&e>=this.water+1){let d=this.noise2.fbm(n/47+5,i/47-2,2),o=this.noise3.n2(n/13+40,i/13-7),r=G(n,i,61);if(d>.36+.05*o){let a=this.st;if(a==="taiga"||a==="jungle"){t.top=r<.45?s.mossycobble:r<.8?s.stone:s.cobble,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;return}if(a==="desert"&&e<=h+20){t.top=r<.7?s.desert_stone:s.desert_sandstone,t.sideTop=s.desert_stone,t.sub=s.desert_stone,t.deep=s.desert_stone;return}if(a==="arctic"&&r<.55){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;return}}if(this.st==="taiga"&&e<h+48){if(o>.42){t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side,t.sub=s.dirt,t.deep=s.stone;return}if(o<-.62){t.top=r<.6?s.gravel:s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}if(Math.abs(o)<.025){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}}if(this.st==="jungle"&&e<h+48){if(o<-.6){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}if(o>.6){t.top=s.mossycobble,t.sideTop=s.mossycobble,t.sub=s.dirt,t.deep=s.stone;return}}if(this.st==="desert"&&e<=h+20){if(o>.55){t.top=s.desert_sandstone,t.sideTop=s.desert_sandstone,t.sub=s.desert_sandstone,t.deep=s.desert_stone;return}if(o<-.6){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.sandstone;return}}if(this.st==="arctic"&&o<-.62&&r<.6){t.top=s.gravel,t.sideTop=s.gravel,t.sub=s.permafrost,t.deep=s.stone;return}}switch(this.st){case"desert":e>h+20?(t.top=s.red_sand,t.sideTop=s.tc_orange,t.sub=s.tc_orange,t.deep=s.tc_red,t.band=1):e<this.water+2&&t.kind!==2?(t.top=e<this.water+1?s.sand:s.grass,t.sideTop=e<this.water+1?s.sand:s.grass_side,t.sub=s.sand,t.deep=s.sandstone):(t.top=t.kind===2?s.sand:s.desert_sand,t.sideTop=t.top,t.sub=t.top,t.deep=s.desert_sandstone);break;case"jungle":if(e<this.water+1){t.top=s.clay,t.sideTop=s.clay,t.sub=s.dirt,t.deep=s.stone;break}if(e>h+48){t.top=s.stone,t.sideTop=s.mossycobble,t.sub=s.stone,t.deep=s.stone;break}t.kind===2||this.noise2.n2(n/14,i/14)>.2?(t.top=s.grass,t.sideTop=s.grass_side):(t.top=s.litter,t.sideTop=s.litter_side),t.sub=s.dirt,t.deep=s.stone;break;case"taiga":{let d=5*this.noise2.n2(n/22,i/22);if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.stone;break}if(e>h+95+d){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>h+70+d){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}if(e>h+48+d){t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side,t.sub=s.dirt,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"nether":{let d=this.netherRegion(n,i);t.sub=s.netherrack,t.deep=s.netherrack,t.sideTop=s.netherrack,d==="crimson"?t.top=s.crimson_nylium:d==="warped"?t.top=s.warped_nylium:d==="soul"?(t.top=s.nether_sand,t.sideTop=s.soul_soil,t.sub=s.soul_soil):d==="basalt"?(t.top=s.basalt_top,t.sideTop=s.basalt,t.sub=s.basalt):t.top=s.netherrack;break}case"shore":{let d=this.inland(n,i),o=G(n,i,63);if(e<this.water){if(this.noise2.n2(n/34,i/34)+.3*this.noise3.n2(n/9,i/9)>.25&&e>this.water-9){let a=[s.coral_pink,s.coral_yellow,s.coral_blue,s.coral_purple];t.top=a[Math.floor(G(Math.floor(n/3),Math.floor(i/3),64)*4)],t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}t.top=e<this.water-8?s.gravel:s.sand,t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}if(d<22&&e<this.water+5){t.top=o<.45?s.stone:o<.7?s.gravel:s.sand,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}if(e>this.water+150){t.top=e>this.water+260?s.snow:s.stone,t.sideTop=t.top===s.snow?s.snow_side:s.stone,t.sub=s.stone,t.deep=s.stone;break}if(this.noise2.n2(n/21,i/21)>.42){t.top=o<.7?s.stone:s.gravel,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"darkforest":{if(e<this.water+1){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;break}let d=this.noise3.n2(n/17+3,i/17-9);d>.35?(t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side):d<-.55?(t.top=s.moss,t.sideTop=s.moss):(t.top=s.grass,t.sideTop=s.grass_side),t.sub=s.dirt,t.deep=s.stone;break}case"cherry":case"meadow":{let d=5*this.noise2.n2(n/22,i/22);if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.stone;break}if(e>h+110+d){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>h+80+d){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"peaks":{let d=6*this.noise2.n2(n/18,i/18),o=G(n,i,65);if(e<this.water+1){t.top=s.gravel,t.sideTop=s.gravel,t.sub=s.stone,t.deep=s.stone;break}if(e>h+170+d){t.top=o<.6?s.packed_ice:s.snow,t.sideTop=s.packed_ice,t.sub=s.packed_ice,t.deep=s.stone;break}if(e>h+55+d){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>h+22+d){t.top=o<.2?s.gravel:s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"ocean":{let d=this.noise2.fbm(n/110,i/110,3),o=G(n,i,66);if(d>.12&&this.noise3.n2(n/7,i/7)>-.3){let a=[s.coral_pink,s.coral_yellow,s.coral_blue,s.coral_purple];t.top=a[Math.floor(G(Math.floor(n/4),Math.floor(i/4),67)*4)],t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}let r=this.noise3.n2(n/23+5,i/23);t.top=r>.45?s.gravel:r<-.6?s.clay:o<.04?s.silver_sand:s.sand,t.sideTop=t.top===s.clay?s.clay:s.sand,t.sub=s.sand,t.deep=s.stone;break}case"badlands":{if(e<this.water+1){t.top=s.red_sand,t.sideTop=s.red_sand,t.sub=s.red_sand,t.deep=s.tc_orange;break}if(e>h+6){let d=e>h+26&&this.noise3.n2(n/60,i/60)>.1;t.top=d?G(n,i,68)<.6?s.dry_dirt:s.grass:s.red_sand,t.sideTop=s.tc_orange,t.sub=s.tc_orange,t.deep=s.tc_red,t.band=1;break}t.top=s.red_sand,t.sideTop=s.red_sand,t.sub=s.red_sand,t.deep=s.tc_orange;break}case"plains":{if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.dirt,t.deep=s.stone;break}let d=this.noise3.n2(n/30+11,i/30-4);if(t.kind===0&&d>.62){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"arctic":if(e>h+45+4*this.noise2.n2(n/14,i/14)&&this.noise2.n2(n/7,i/7)>.1){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.permafrost,t.deep=s.stone;break;case"deepdark":{let d=this.caveZone(t.s),o=this.noise2.fbm(n/18,i/18,2),r=this.noise3.n2(n/9+7,i/9-5),a=G(n,i,69),c=s.sculk??s.dark_prismarine,u=s.sculk_catalyst??s.prismarine,f=s.deepslate??s.basalt,m=s.deepslate_bricks??s.stone_brick,p=s.dripstone??s.tc_brown,g=s.amethyst??s.coral_purple,_=s.calcite??s.tc_white;d==="deepdark"?t.d<this.hw+8&&o>.08||o>.14?(t.top=r>.46||a<.12&&o>.28?u:c,t.sideTop=c,t.sub=f,t.deep=s.obsidian):(t.top=a<.42?m:a<.78?f:s.obsidian,t.sideTop=f,t.sub=f,t.deep=s.obsidian):d==="dripstone"?o>-.05?(t.top=a<.74?p:a<.9?s.tc_brown:s.stone,t.sideTop=p,t.sub=f,t.deep=f):(t.top=a<.03?s.coral_yellow:a<.055?s.coral_blue:a<.45?f:a<.75?s.stone:s.cobble,t.sideTop=f,t.sub=f,t.deep=s.obsidian):e<=this.water+1?(t.top=a<.55?s.clay:s.moss,t.sideTop=s.clay,t.sub=s.stone,t.deep=f):r>.62&&o<-.08?(t.top=r>.74?g:_,t.sideTop=_,t.sub=f,t.deep=f):o>-.22?(t.top=a<.76?s.moss:s.mossycobble,t.sideTop=s.moss,t.sub=s.dirt,t.deep=f):(t.top=a<.45?p:a<.75?s.mossycobble:f,t.sideTop=f,t.sub=f,t.deep=s.obsidian);break}}}treeAtCell(t,e){let n=t*100003+e,i=this.treeCache.get(n);if(i!==void 0)return i;let s=this._treeAtCell(t,e);return this.treeCache.size>6e4&&this.treeCache.clear(),this.treeCache.set(n,s),s}_treeAtCell(t,e){let n=this.treeGrid,i=this.B.seed,s=this.st,l=this.A,h=t*n+Math.floor(G(t,e,i+1)*n),d=e*n+Math.floor(G(t,e,i+2)*n),o=this.noise3.fbm(h/260,d/260,2),r;switch(s){case"taiga":r=.52+.44*at(-.35,.2,o);break;case"jungle":r=.74+.24*at(-.35,.25,o);break;case"desert":r=.28;break;case"arctic":r=.3+.5*at(-.25,.3,o);break;case"nether":{let g=this.netherRegion(h,d);r=g==="crimson"||g==="warped"?.88:.56;break}case"shore":r=this.inland(h,d)<10?0:.28+.38*at(-.25,.3,o);break;case"plains":r=.16+.48*at(.05,.45,o);break;case"darkforest":r=.8+.18*at(-.45,.15,o);break;case"cherry":r=.58+.38*at(-.35,.25,o);break;case"peaks":r=.3+.46*at(-.25,.25,o);break;case"ocean":r=.46+.42*at(-.1,.35,this.noise2.fbm(h/110,d/110,3));break;case"badlands":r=.3;break;case"meadow":r=.16+.36*at(.1,.48,o);break;case"deepdark":r=.62;break}if(G(t,e,i)>r)return null;let a=this.column(h,d),c=s==="darkforest"||s==="cherry"||s==="jungle"?4.2:s==="deepdark"||s==="ocean"||s==="arctic"||s==="nether"?4.6:s==="plains"?7:5.5;if(a.d<this.hw+c+3.2*G(t,e,i+6)||a.fluid||a.smooth)return null;let u=this.track.cross;if(u&&Math.abs(h-u.x)<60&&Math.abs(d-u.z)<60&&this.track._nearWin(h+.5,d+.5,u.iUp,this.track.qb).d<this.hw+c+2.5)return null;let f=G(t,e,i+3),m=this.B.base,p=null;if(s==="taiga")a.top===l.snow||a.top===l.stone||a.top===l.sand?p=null:a.h>m+36||a.top===l.coniferous_litter?p=f<.48?"tallspruce":f<.88?"spruce":"bush":p=f<.18?"oak":f<.32?"birch":f<.66?"tallspruce":f<.88?"spruce":f<.94?"bigoak":"bush";else if(s==="jungle")a.top===l.stone||a.top===l.clay?p=null:p=f<.34?"giant":f<.72?"jungle":f<.92?"bush":"oak";else if(s==="desert")p=a.band?null:a.h<this.water+5?f<.85?"palm":null:f<.8?"cactus":f<.92?"acacia":"deadbush";else if(s==="arctic")p=a.top===l.ice?f<.16?"spike":null:a.top===l.stone?null:f<.38?"tallspruce":f<.72?"spruce":"spike";else if(s==="nether"){let g=this.netherRegion(h,d);g==="crimson"?p=f<.8?"crimson":"glow":g==="warped"?p=f<.8?"warped":"glow":g==="basalt"?p=f<.76?"pillar":"glow":g==="soul"?p=f<.42?"spire":"glow":p=f<.42?"pillar":f<.78?"spire":"glow"}else if(s==="shore")p=a.top!==l.grass?null:f<.48?"palm":f<.76?"oak":f<.9?"birch":"bush";else if(s==="plains")p=a.top!==l.grass?null:f<.34?"oak":f<.64?"bigoak":f<.82?"birch":"bush";else if(s==="darkforest")p=a.top===l.dirt?null:f<.74?"darkoak":f<.83?"redmush":f<.9?"brownmush":f<.96?"oak":"bush";else if(s==="cherry")p=a.top!==l.grass?null:f<.5?"bigcherry":f<.88?"cherry":f<.96?"cbush":"oak";else if(s==="peaks")p=a.top===l.snow||a.top===l.packed_ice?f<.24?"spike":null:a.top===l.grass?f<.48?"tallspruce":f<.92?"spruce":"bush":f<.35?"spruce":null;else if(s==="ocean")p=f<.74?"coral":"pillar_p";else if(s==="badlands")p=a.top===l.grass||a.top===l.dry_dirt?f<.72?"oak":"deadbush":a.band?null:f<.68?"cactus":"deadbush";else if(s==="meadow")p=a.top!==l.grass?null:f<.3?"oak":f<.6?"bigoak":f<.84?"birch":"bush";else if(s==="deepdark"){let g=this.caveZone(a.s);g==="deepdark"?p=f<.56?"sculk_pillar":f<.84?"glow_cluster":"stalagmite":g==="dripstone"?p=f<.34?"dripstone_col":f<.86?"stalagmite":"glow_cluster":p=f<.42?"azalea":f<.74?"amethyst_spire":f<.9?"stalagmite":"glow_cluster"}return p?{type:p,x:h,z:d,y:a.h,r:G(t,e,i+4),h2:G(t,e,i+5)}:null}buildTree(t,e){let n=this.A,{x:i,y:s,z:l}=t,h=t.r,d=(o,r,a,c,u,f,m=.8)=>{let p=Math.ceil(Math.max(c,u));for(let g=-p;g<=p;g++)for(let _=-p;_<=p;_++)for(let x=-p;x<=p;x++){let M=(_*_+x*x)/(c*c)+g*g/(u*u);M>1.05||M>.62&&G(o+_*7+g*3,a+x*13+g*31,9)>m||e(o+_,r+g,a+x,f,!0)}};switch(t.type){case"oak":{let o=5+Math.floor(h*3);for(let r=0;r<o;r++)e(i,s+r,l,n.tree);d(i,s+o-1,l,2.7,2.2,n.leaves,.7);break}case"bigoak":{let o=8+Math.floor(h*4);for(let a=0;a<o;a++)e(i,s+a,l,n.tree);let r=[[1,0],[-1,0],[0,1],[0,-1]];for(let a=0;a<4;a++){let[c,u]=r[a],f=s+o-4+(a&1);for(let m=1;m<=3;m++)e(i+c*m,f+(m>>1),l+u*m,n.tree);d(i+c*3,f+2,l+u*3,2.6,1.8,n.leaves,.7)}d(i,s+o,l,3.4,2.6,n.leaves,.7);break}case"birch":{let o=6+Math.floor(h*4);for(let r=0;r<o;r++)e(i,s+r,l,n.aspen);d(i,s+o-1,l,2.2,2.6,n.aspen_leaves,.75);break}case"spruce":case"tallspruce":{let o=t.type==="tallspruce",r=(o?15:9)+Math.floor(h*(o?10:9)),a=this.st==="arctic"||s>this.B.base+55;for(let u=0;u<r;u++)e(i,s+u,l,n.pine);let c=o?5:3;for(let u=c;u<=r+1;u++){let f=(r+1-u)/(r-c+1),m=u%3===0?.65:u%3===1?-.35:.25,p=u===r+1?0:Math.max(0,Math.round(f*(o?4.2:3.4)+m));for(let g=-p;g<=p;g++)for(let _=-p;_<=p;_++)g*g+_*_>p*p+.6||(g===0&&_===0&&u<r||e(i+g,s+u,l+_,n.pine_needles,!0),a&&u&1&&g*g+_*_>(p-1)*(p-1)&&p>0&&e(i+g,s+u+1,l+_,n.snow,!1,!0))}a&&e(i,s+r+2,l,n.snow,!1,!0);break}case"giant":{let o=20+Math.floor(h*10);for(let r=0;r<o;r++)for(let a=0;a<2;a++)for(let c=0;c<2;c++)e(i+a,s+r,l+c,n.jungletree);d(i,s+o,l,5.5,2.4,n.jungleleaves,.7);for(let r=0;r<14;r++){let a=r*.45+t.h2*6,c=i+Math.round(Math.cos(a)*5),u=l+Math.round(Math.sin(a)*5),f=3+Math.floor(G(c,u,5)*9);for(let m=1;m<=f;m++)e(c,s+o-1-m,u,n.vine,!0)}for(let r=0;r<3;r++){let a=t.h2*6.28+r*2.1,c=s+Math.floor(o*(.5+.12*r)),u=Math.round(Math.cos(a)*4),f=Math.round(Math.sin(a)*4);for(let m=1;m<=4;m++)e(i+Math.round(u*m/4),c+(m>>1),l+Math.round(f*m/4),n.jungletree);d(i+u,c+3,l+f,3,1.6,n.jungleleaves,.7)}break}case"jungle":{let o=9+Math.floor(h*8);for(let r=0;r<o;r++)e(i,s+r,l,n.jungletree);d(i,s+o,l,3.3,1.8,n.jungleleaves,.7);for(let r=0;r<6;r++){let a=r*1.05+t.h2*6,c=i+Math.round(Math.cos(a)*3),u=l+Math.round(Math.sin(a)*3),f=2+Math.floor(G(c,u,5)*6);for(let m=1;m<=f;m++)e(c,s+o-1-m,u,n.vine,!0)}break}case"bush":{let o=this.st==="jungle"?n.jungleleaves:n.leaves;e(i,s,l,this.st==="jungle"?n.jungletree:n.tree),d(i,s+1,l,2.2,1.4,o,.6);break}case"darkoak":{let o=6+Math.floor(h*4);for(let r=0;r<o;r++)for(let a=0;a<2;a++)for(let c=0;c<2;c++)e(i+a,s+r,l+c,n.darkoak);d(i,s+o,l,4.6+h,1.8,n.darkoak_leaves,.72),d(i,s+o+2,l,3.2,1.4,n.darkoak_leaves,.7);break}case"redmush":{let o=5+Math.floor(h*4);for(let r=0;r<o;r++)e(i,s+r,l,n.mush_stem);for(let r=-2;r<=1;r++)for(let a=-3;a<=3;a++)for(let c=-3;c<=3;c++){let u=r===1?2:3,f=Math.max(Math.abs(a),Math.abs(c));f>u||r<1&&f<u||r===1&&f===u&&Math.abs(a)===Math.abs(c)||Math.abs(a)===3&&Math.abs(c)===3||e(i+a,s+o+r,l+c,n.mush_red)}break}case"brownmush":{let o=5+Math.floor(h*4);for(let r=0;r<o;r++)e(i,s+r,l,n.mush_stem);for(let r=-4;r<=4;r++)for(let a=-4;a<=4;a++)!(Math.abs(r)===4&&Math.abs(a)>=3)&&!(Math.abs(a)===4&&Math.abs(r)>=3)&&e(i+r,s+o,l+a,n.mush_brown);break}case"cherry":case"bigcherry":{let o=t.type==="bigcherry",r=(o?6:4)+Math.floor(h*2);for(let u=0;u<r;u++)e(i,s+u,l,n.cherry_log);let a=t.h2*6.28,c=o?[0,2.1,4.2]:[0,Math.PI];for(let u=0;u<c.length;u++){let f=a+c[u],m=Math.round(Math.cos(f)),p=Math.round(Math.sin(f)),g=i,_=l,x=s+r-1,M=o?4:3;for(let w=1;w<=M;w++)g+=m,_+=p,x+=1,e(g,x,_,n.cherry_log);let y=u===0?2.5:2.1;d(g,x+2,_,(o?4.2:3.6)+h*.8,y,n.cherry_leaves,.78);for(let w=0;w<(o?9:7);w++){let D=w*.8+t.h2*5,L=g+Math.round(Math.cos(D)*3),F=_+Math.round(Math.sin(D)*3),H=1+Math.floor(G(L,F,12)*3);for(let N=0;N<H;N++)e(L,x-N,F,n.cherry_leaves,!0)}}break}case"cbush":{e(i,s,l,n.cherry_log),d(i,s+1,l,2.2,1.4,n.cherry_leaves,.6);break}case"coral":{let o=[n.coral_pink,n.coral_yellow,n.coral_blue,n.coral_purple],r=o[Math.floor(h*4)],a=o[Math.floor(t.h2*4)];d(i,s,l,1.6+h*1.4,1.3,r,.8);for(let c=0;c<4;c++){let u=c*1.57+t.h2*3,f=2+Math.floor(G(i+c,l,13)*4),m=i+Math.round(Math.cos(u)*1.5),p=l+Math.round(Math.sin(u)*1.5);for(let g=0;g<f;g++)e(m,s+1+g,p,c&1?a:r),g===f-2&&(m+=Math.round(Math.cos(u)),p+=Math.round(Math.sin(u)))}break}case"pillar_p":{let o=4+Math.floor(h*h*15);for(let r=0;r<o;r++)for(let a=0;a<2;a++)for(let c=0;c<2;c++)e(i+a,s+r,l+c,G(i+a,s+r,l+c)<.45?n.prismarine:n.dark_prismarine);e(i,s+o,l,n.glowstone),e(i+1,s+o,l+1,n.glowstone);break}case"cactus":{let o=3+Math.floor(h*4);for(let r=0;r<o;r++)e(i,s+r,l,n.cactus);if(o>=5){let r=t.h2<.5?1:0,a=r?0:1,c=s+2;if(e(i+r,c,l+a,n.cactus),e(i+r*2,c,l+a*2,n.cactus),e(i+r*2,c+1,l+a*2,n.cactus),o>=6){let u=s+3;e(i-r,u,l-a,n.cactus),e(i-r*2,u,l-a*2,n.cactus),e(i-r*2,u+1,l-a*2,n.cactus)}}break}case"deadbush":e(i,s,l,n.acacia);break;case"palm":{let o=6+Math.floor(h*4),r=t.h2<.5?1:-1,a=i;for(let u=0;u<o;u++)u===Math.floor(o*.6)&&(a+=r),e(a,s+u,l,n.jungletree);let c=s+o;e(a,c,l,n.leaves,!0);for(let[u,f]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){let m=u&&f?2:3;for(let p=1;p<=m;p++)e(a+u*p,c-(p===m?1:0),l+f*p,n.leaves,!0)}break}case"acacia":{let o=5+Math.floor(h*2),r=t.h2<.5?1:-1;for(let a=0;a<o;a++)e(i+(a>2?r:0),s+a,l,n.acacia);for(let a=-3;a<=3;a++)for(let c=-3;c<=3;c++)a*a+c*c<=10&&e(i+r+a,s+o,l+c,n.acacia_leaves,!0);for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)e(i+r+a,s+o+1,l+c,n.acacia_leaves,!0);break}case"spike":{let o=9+Math.floor(h*h*26);for(let r=0;r<o;r++){let a=r<o*.35?1:0;for(let c=-a;c<=a;c++)for(let u=-a;u<=a;u++){if(Math.abs(c)+Math.abs(u)>a)continue;let f=c===0&&u===0&&r<o-2?n.blue_ice:r===o-1?n.snow:n.packed_ice;e(i+c,s+r,l+u,f)}}break}case"pillar":{let o=5+Math.floor(h*h*22),r=h>.55?2:1;for(let a=0;a<o;a++)for(let c=0;c<r;c++)for(let u=0;u<r;u++)e(i+c,s+a,l+u,a===o-1?n.basalt_top:a>1&&G(i+c,s+a,l+u)<.07?n.shroomlight:n.basalt);t.h2<.45&&d(i,s+o,l,1.6,1.2,n.glowstone,.8);break}case"spire":{let o=10+Math.floor(h*h*30);for(let r=0;r<o;r++){let a=Math.max(0,Math.round((1-r/o)*2.4));for(let c=-a;c<=a;c++)for(let u=-a;u<=a;u++)c*c+u*u<=a*a+.5&&e(i+c,s+r,l+u,n.netherrack)}break}case"glow":d(i,s+1,l,1.5,1.2,n.glowstone,.8);break;case"crimson":case"warped":{let o=t.type==="crimson",r=5+Math.floor(h*9),a=o?n.crimson_stem:n.warped_stem,c=o?n.wart:n.warped_wart;for(let f=0;f<r;f++)e(i,s+f,l,a);let u=2.4+h*1.6;for(let f=-2;f<=1;f++)for(let m=-4;m<=4;m++)for(let p=-4;p<=4;p++){let g=m*m+p*p,_=u*(f===1?.6:1);g>_*_||f<0&&g<(_-1.2)*(_-1.2)||e(i+m,s+r+f,l+p,G(i+m*3,l+p*5+f,3)<.12?n.shroomlight:c)}if(o)for(let f=0;f<6;f++){let m=f*1.05+t.h2*6,p=i+Math.round(Math.cos(m)*(u-.8)),g=l+Math.round(Math.sin(m)*(u-.8)),_=2+Math.floor(G(p,g,8)*5);for(let x=1;x<=_;x++)e(p,s+r-2-x,g,n.wart,!0)}break}case"stalagmite":{let o=n.dripstone??n.tc_brown,r=n.deepslate??n.stone,a=7+Math.floor(h*h*16);for(let c=0;c<a;c++){let u=c<a*.25?2:c<a*.62?1:0;for(let f=-u;f<=u;f++)for(let m=-u;m<=u;m++){if(Math.abs(f)+Math.abs(m)>u)continue;let p=G(i+f*3,l+m*5+c*7,93),g=c===0&&p<.35?r:p<.82?o:n.tc_brown;e(i+f,s+c,l+m,g)}}break}case"dripstone_col":{let o=n.dripstone??n.tc_brown,r=n.deepslate??n.stone,a=24+Math.floor(h*10);for(let c=0;c<a;c++){let u=Math.abs(c/a-.5)*2,f=u>.68?2:u>.22?1:0;for(let m=-f;m<=f;m++)for(let p=-f;p<=f;p++){if(Math.abs(m)+Math.abs(p)>f+(u>.82?1:0))continue;let g=G(i+m*3,l+p*5+c*7,96);e(i+m,s+c,l+p,(c<2||c>a-3)&&g<.45?r:g<.84?o:n.tc_brown)}}break}case"sculk_pillar":{let o=n.deepslate_bricks??n.stone_brick,r=n.deepslate??n.basalt,a=n.sculk??n.dark_prismarine,c=n.sculk_catalyst??n.prismarine,u=n.soul_lantern??n.blue_ice,f=9+Math.floor(h*10);for(let m=0;m<f;m++){let p=m<2;for(let g=0;g<=(p?1:0);g++)for(let _=0;_<=(p?1:0);_++){let x=G(i+g,l+_+m*3,94),M=m===0&&x<.55?x<.18?c:a:m===1&&x<.3?a:m%3===0?o:r;e(i+g,s+m,l+_,M)}}e(i,s+f,l,u),e(i,s+f+1,l,o);break}case"azalea":{let o=n.glow_berries??n.vine,r=4+Math.floor(h*3);for(let a=0;a<r;a++)e(i,s+a,l,n.tree);d(i,s+r,l,2.8,1.8,n.moss,.8),d(i,s+r+1,l,2,1.2,h<.55?n.cherry_leaves:n.leaves,.72);for(let a=0;a<4;a++){let c=a*1.57+t.h2*5,u=i+Math.round(Math.cos(c)*2),f=l+Math.round(Math.sin(c)*2),m=2+Math.floor(G(u,f,95)*3);for(let p=1;p<=m;p++)e(u,s+r-p,f,o,!0)}break}case"amethyst_spire":{let o=n.amethyst??n.coral_purple,r=n.calcite??n.tc_white,a=n.deepslate??n.basalt;for(let u=-2;u<=2;u++)for(let f=-2;f<=2;f++){let m=u*u+f*f;m<=4&&e(i+u,s,l+f,m>=3?a:r)}let c=4+Math.floor(h*5);for(let u=1;u<=c;u++)e(i,s+u,l,o);for(let[u,f]of[[1,0],[-1,0],[0,1],[0,-1]]){let m=1+Math.floor(G(i+u,l+f,98)*(c-1));for(let p=1;p<=m;p++)e(i+u,s+p,l+f,o)}break}case"glow_cluster":{let o=n.sculk??n.dark_prismarine,r=n.sculk_catalyst??n.warped_wart,a=n.amethyst??n.coral_purple,c=t.h2<.45?r:t.h2<.75?a:n.shroomlight;e(i,s,l,o),d(i,s+1,l,1.3+h*.6,1.2,c,.78);break}}}treeProxy(t){let e=this.A,n=t.r;switch(t.type){case"oak":return{y0:3,y1:7+n*2,rad:2.5,tile:e.leaves_o,trunk:e.tree};case"bigoak":return{y0:5,y1:12+n*4,rad:4.5,tile:e.leaves_o,trunk:e.tree};case"birch":return{y0:4,y1:9+n*4,rad:2,tile:e.aspen_leaves_o,trunk:e.aspen};case"spruce":return{y0:2,y1:10+n*10,rad:2.2,tile:e.pine_needles_o,trunk:e.pine,cone:!0};case"tallspruce":return{y0:4,y1:16+n*10,rad:3,tile:e.pine_needles_o,trunk:e.pine,cone:!0};case"giant":return{y0:14,y1:24+n*10,rad:5.5,tile:e.jungleleaves_o,trunk:e.jungletree};case"jungle":return{y0:7,y1:11+n*8,rad:3,tile:e.jungleleaves_o,trunk:e.jungletree};case"bush":return{y0:0,y1:2.5,rad:2,tile:this.st==="jungle"?e.jungleleaves_o:e.leaves_o};case"acacia":return{y0:5,y1:7,rad:3.2,tile:e.acacia_leaves_o,trunk:e.acacia};case"cactus":return{y0:0,y1:3+n*4,rad:.6,tile:e.cactus};case"darkoak":return{y0:5,y1:10+n*4,rad:4.8,tile:e.darkoak_leaves_o,trunk:e.darkoak};case"redmush":return{y0:5+n*4-2,y1:5+n*4+2,rad:3,tile:e.mush_red,trunk:e.mush_stem};case"brownmush":return{y0:5+n*4,y1:6+n*4,rad:4,tile:e.mush_brown,trunk:e.mush_stem};case"cherry":return{y0:4,y1:10+n*2,rad:4.4,tile:e.cherry_leaves_o,trunk:e.cherry_log};case"bigcherry":return{y0:5,y1:13+n*2,rad:5.4,tile:e.cherry_leaves_o,trunk:e.cherry_log};case"cbush":return{y0:0,y1:2.5,rad:2,tile:e.cherry_leaves_o};case"coral":return{y0:0,y1:3+n*3,rad:2,tile:e.coral_pink};case"pillar_p":return{y0:0,y1:3+n*n*14,rad:1,tile:e.stone};case"palm":return{y0:5,y1:7+n*4,rad:2.5,tile:e.leaves_o,trunk:e.jungletree};case"spike":return{y0:0,y1:8+n*n*26,rad:1,tile:e.packed_ice};case"pillar":return{y0:0,y1:4+n*n*22,rad:n>.55?1:.5,tile:e.basalt};case"spire":return{y0:0,y1:10+n*n*30,rad:1.8,tile:e.netherrack,cone:!0};case"glow":return{y0:0,y1:2.5,rad:1.4,tile:e.glowstone};case"crimson":return{y0:5+n*9-2,y1:5+n*9+1.5,rad:2.6+n*1.6,tile:e.wart,trunk:e.crimson_stem};case"warped":return{y0:5+n*9-2,y1:5+n*9+1.5,rad:2.6+n*1.6,tile:e.warped_wart,trunk:e.warped_stem};case"stalagmite":return{y0:0,y1:7+n*n*16,rad:1.4,tile:e.dripstone??e.tc_brown,cone:!0};case"dripstone_col":return{y0:0,y1:24+n*10,rad:1.8,tile:e.dripstone??e.tc_brown};case"sculk_pillar":return{y0:0,y1:9+n*10,rad:1,tile:e.deepslate_bricks??e.obsidian};case"azalea":return{y0:3,y1:7+n*3,rad:2.8,tile:e.moss,trunk:e.tree};case"amethyst_spire":return{y0:0,y1:5+n*5,rad:1.4,tile:e.amethyst??e.coral_purple};case"glow_cluster":return{y0:0,y1:2.4,rad:1.4,tile:e.sculk_catalyst??e.warped_wart}}return null}decorAtCell(t,e){let n=t*100003+e,i=this.decorCache.get(n);if(i!==void 0)return i;let s=this._decorAtCell(t,e);return this.decorCache.size>6e4&&this.decorCache.clear(),this.decorCache.set(n,s),s}_decorAtCell(t,e){let n=pe,i=this.B.seed+500,s=this.st,l=this.A,h=t*n+1+Math.floor(G(t,e,i+1)*(n-2)),d=e*n+1+Math.floor(G(t,e,i+2)*(n-2)),o={taiga:.24,jungle:.3,desert:.12,arctic:.16,nether:.2,shore:.18,plains:.14,darkforest:.26,cherry:.2,peaks:.2,ocean:.2,badlands:.14,meadow:.16,deepdark:.26}[s]??.14,r=this.track.near(h+.5,d+.5,!1),a=r.d<70?1.6:1;if(G(t,e,i)>o*a||r.d<this.runoff(h+.5,d+.5)+1.5+3*G(t,e,i+7))return null;let c=this.track.cross;if(c&&Math.abs(h-c.x)<60&&Math.abs(d-c.z)<60&&this.track._nearWin(h+.5,d+.5,c.iUp,this.track.qb).d<this.hw+4.5)return null;let u=this.column(h,d);if(u.fluid||u.smooth||u.top===l.ice)return null;let f=G(t,e,i+3),m=G(t,e,i+4),p;if(s==="taiga")p=f<.42?"rock":f<.62?"log":f<.9?"shrub":"berry";else if(s==="jungle")p=f<.3?"rock":f<.48?"log":"shrub";else if(s==="desert")p=f<.75?"rock":"bones";else if(s==="arctic")p=f<.55?"rock":f<.82?"drift":"frost_lantern";else if(s==="shore")p=f<.65?"rock":"shrub";else if(s==="darkforest")p=f<.3?"rock":f<.55?"log":"shrub";else if(s==="cherry")p=f<.3?"rock":f<.48?"log":f<.76?"shrub":"stone_lantern";else if(s==="peaks")p=u.top===l.snow?"drift":"rock";else if(s==="ocean")p=f<.72?"rock":"sea_lantern";else if(s==="badlands")p=f<.8?"rock":"bones";else if(s==="meadow")p=f<.35?"rock":f<.55?"hay":f<.72?"log":"shrub";else if(s==="plains")p=f<.25?"rock":f<.55?"hay":f<.85?"shrub":"log";else if(s==="deepdark"){let w=this.caveZone(r.s);p=w==="deepdark"?f<.65?"sculk_sensor":"rock":w==="dripstone"?f<.68?"rock":"lava_seep":f<.5?"shrub":f<.8?"rock":"lava_seep"}else p=f<.52?"rock":"magma";let g=4+Math.floor(m*4),_=G(t,e,i+5)<.5?0:1,x=u.h;if(p==="log")for(let w=1;w<g;w++){let D=this.column(h+(_?0:w),d+(_?w:0));if(D.h!==x||D.smooth||D.fluid){p="shrub";break}}let M=p==="rock"?1+Math.floor(m*2.6):1,y=p==="rock"?M+1:p==="log"?1:p==="shrub"||p==="berry"?2:1;return{type:p,x:h,z:d,y:x,r:m,rad:M,top:y,dir:_,len:g}}decorAt(t,e){let n=pe;for(let i=-1;i<=1;i++)for(let s=-1;s<=1;s++){let l=this.decorAtCell(Math.floor(t/n)+i,Math.floor(e/n)+s);if(!l||l.type==="shrub"||l.type==="berry"||l.type==="drift")continue;if(l.type==="hay"){if(t>=l.x&&t<=l.x+1&&e>=l.z&&e<=l.z+1)return l;continue}if(l.type==="log"){let o=l.dir?0:1,r=l.dir,a=o?t-l.x:e-l.z;if((o?e-l.z:t-l.x)===0&&a>=0&&a<l.len)return l;continue}let h=t-l.x,d=e-l.z;if(h*h+d*d<=l.rad*l.rad+.5)return l}return null}buildDecor(t,e){let n=this.A,{x:i,y:s,z:l,r:h}=t,d=this.st,o=d==="desert"?[n.desert_stone,n.desert_stone,n.desert_sandstone]:d==="nether"?[n.netherrack,n.basalt,n.netherrack]:d==="deepdark"?[n.basalt,n.obsidian,n.dark_prismarine]:d==="ocean"?[n.stone,n.gravel,n.mossycobble]:d==="badlands"?[n.tc_orange,n.tc_red,n.tc_yellow]:d==="shore"||d==="peaks"?[n.stone,n.cobble,n.gravel]:d==="arctic"?[n.stone,n.cobble,n.stone]:d==="jungle"?[n.mossycobble,n.mossycobble,n.stone]:[n.stone,n.mossycobble,n.cobble];switch(t.type){case"rock":{let r=t.rad;for(let a=-1;a<=r;a++)for(let c=-r;c<=r;c++)for(let u=-r;u<=r;u++){let f=(c*c+u*u)/(r*r+.3)+a*a/(r*.8+.4)**2;if(f>1.05||f>.6&&G(i+c*7,l+u*5+a*13,21)>.6)continue;let m=o[Math.floor(G(i+c,l+u+a*9,22)*3)];e(i+c,s+a,l+u,d==="arctic"&&a>=r-1&&f<.7?n.snow:m)}break}case"log":{let r=t.dir?0:1,a=t.dir,c=d==="jungle"?n.jungletree:d==="darkforest"?n.darkoak:d==="cherry"?n.cherry_log:h<.5?n.tree:n.aspen;for(let u=0;u<t.len;u++)e(i+r*u,s,l+a*u,c),d!=="jungle"&&G(i+u,l,23)<.25&&e(i+r*u,s+1,l+a*u,n.leaves,!0);break}case"shrub":case"berry":{let r=d==="jungle"?n.jungleleaves:d==="cherry"?n.cherry_leaves:d==="darkforest"?n.darkoak_leaves:h<.5?n.leaves:n.aspen_leaves;for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++)for(let u=0;u<=1;u++)u===1&&(a||c)&&G(i+a,l+c,24)<.6||u===0&&a&&c&&G(i+a,l+c,25)<.5||e(i+a,s+u,l+c,r,!0);break}case"hay":for(let r=0;r<2;r++)for(let a=0;a<2;a++)e(i+r,s+(r&&a?1:0),l+a,n.dry_grass);break;case"bones":for(let r=0;r<3;r++)e(i+(t.dir?r:0),s,l+(t.dir?0:r),n.silver_sand);break;case"drift":for(let r=-1;r<=1;r++)for(let a=-2;a<=2;a++)Math.abs(r)+Math.abs(a)<3&&e(i+r,s,l+a,n.snow);break;case"magma":e(i,s,l,n.glowstone),e(i+1,s,l,n.basalt),e(i,s,l+1,n.basalt_top);break;case"stone_lantern":e(i,s,l,n.mossycobble),e(i,s+1,l,n.cobble),e(i,s+2,l,n.shroomlight),e(i,s+3,l,n.stone_brick);break;case"frost_lantern":e(i,s,l,n.packed_ice),e(i,s+1,l,n.blue_ice),e(i,s+2,l,n.glowstone),e(i,s+3,l,n.snow);break;case"sea_lantern":e(i,s,l,n.prismarine),e(i,s+1,l,n.glowstone),e(i+1,s,l,n.coral_pink),e(i,s,l+1,n.coral_yellow);break;case"sculk_sensor":{let r=n.sculk??n.dark_prismarine,a=n.sculk_catalyst??n.prismarine,c=n.soul_lantern??n.warped_wart;e(i,s,l,r),e(i,s+1,l,h<.45?a:r),h<.45&&e(i,s+2,l,c),e(i+1,s,l,r),e(i,s,l+1,a);break}case"lava_seep":e(i,s,l,n.lava),e(i+1,s,l,n.deepslate??n.basalt),e(i-1,s,l,n.obsidian),e(i,s,l+1,n.dripstone??n.tc_brown);break}}buildCaveVault(t,e,n,i){let s=this.A,l=this.noise3,h=this.noise2,d=this.hw,o=d+30,r=d+13,a=this.track,c=s.sculk??s.dark_prismarine,u=s.sculk_catalyst??s.prismarine,f=s.deepslate??s.basalt,m=s.deepslate_bricks??s.stone_brick,p=s.dripstone??s.tc_brown,g=s.glow_berries??s.vine,_=s.amethyst??s.coral_purple,x=s.calcite??s.tc_white,M=s.soul_lantern??s.blue_ice;for(let y=e-1;y<=e+n;y++)for(let w=t-1;w<=t+n;w++){let D=a.near(w+.5,y+.5,!1);if(D.d>o+4)continue;let L=Math.round(D.h),F=this.caveZone(D.s),H=Dt(D.d/o,0,1),N=Math.round(32-14*H*H+3.4*l.n2(w/16,y/16)+1.5*h.n2(w/6,y/6)),V=L+Math.max(17,N),Y=G(w,y,83),st=h.n2(w/18,y/18),pt;if(F==="deepdark"?pt=st>.34?Y<.14?u:c:Y<.38?m:Y<.8?f:s.obsidian:F==="dripstone"?pt=st>.08?Y<.72?p:s.tc_brown:Y<.45?f:Y<.82?s.stone:s.cobble:pt=st>-.15?Y<.76?s.moss:s.mossycobble:Y<.4?p:Y<.76?f:s.stone,i(w,V,y,pt),i(w,V+1,y,f),F==="dripstone"){if(Y<.088&&D.d>1.5){let $=Math.min(11,Math.max(2,V-(L+14))),nt=2+Math.floor(G(w,y,84)*$);for(let j=1;j<=nt;j++)i(w,V-j,y,j===1?f:p);nt>=6&&D.d>d*.6&&(i(w+1,V-1,y,p),i(w,V-1,y+1,p),i(w+1,V-2,y,p))}}else if(F==="lush"){if(st>-.2&&Y<.14||D.d>d-1&&Y<.2){let $=Math.min(10,Math.max(2,V-(L+14))),nt=3+Math.floor(G(w,y,85)*$);for(let j=1;j<=nt;j++)i(w,V-j,y,g,!0)}else if(Y>.96&&D.d>3.5){let $=2+Math.floor(G(w,y,84)*5);for(let nt=1;nt<=$;nt++)i(w,V-nt,y,p)}}else{let $=(D.s%54+54)%54;if($<2.8){let nt=L+Math.max(17,Math.round(25-8.5*H*H));for(let j=nt;j<V;j++){let ht=j===nt||j===nt+1;i(w,j,y,ht?c:w+j+y&1?m:f)}(Math.abs(D.d-(d+2.5))<.85||D.d<1)&&$<1.2&&(i(w,nt-1,y,f),i(w,nt-2,y,M))}else if(Y<.032&&D.d>d*.7){let nt=2+Math.floor(G(w,y,84)*4);for(let j=1;j<=nt;j++)i(w,V-j,y,j===nt?c:f)}}if(D.d>=d+2.6&&D.d<=d+3.9&&(D.s%26+26)%26<1.15&&(F==="deepdark"?(i(w,L,y,m),i(w,L+1,y,c),i(w,L+2,y,m),i(w,L+3,y,M),i(w,L+4,y,f)):F==="dripstone"?(i(w,L,y,p),i(w,L+1,y,p),i(w,L+2,y,s.shroomlight),i(w,L+3,y,p)):(i(w,L,y,s.moss),i(w,L+1,y,s.mossycobble),i(w,L+2,y,s.glowstone),i(w,L+3,y,s.moss))),D.d>=r&&D.d<=r+9){let $=(D.s%72+72)%72;if(F==="lush"&&$>=18&&$<=21.5&&D.d<=r+2.4)for(let nt=L-2;nt<=V-1;nt++)i(w,nt,y,s.water);else if(F==="lush"&&$>=44&&$<=54&&D.d<=r+3.8){let nt=L+8,j=$-49;for(let ht=L+1;ht<=L+15;ht++){let vt=ht-nt,bt=Math.hypot(j,vt);bt>5.8||(bt>4.4?i(w,ht,y,x):(D.d>=r+1.4||bt>3.2)&&i(w,ht,y,_))}}else if((F==="dripstone"||F==="lush")&&$>=62&&$<=64.5&&D.d<=r+2.2)for(let nt=L-2;nt<=V-2;nt++)i(w,nt,y,s.lava);else if(F==="deepdark"&&(D.s%24+24)%24<2.8&&D.d<=r+3)for(let nt=L-1;nt<=V;nt++){let ht=(nt===L+4||nt===L+11)&&D.d<r+1.3?M:nt<=L+1?G(w,y+nt,88)<.25?u:c:nt%3===0?m:f;i(w,nt,y,ht)}else if(Y<.42&&D.d>=r+2.5){let nt=V-1;for(let j=L;j<=nt;j++){let ht=G(w*3+j,y*5-j,86),vt=l.n2((w+j*1.4)/7.5,(y-j*1.1)/7.5),bt;F==="deepdark"?bt=vt>.42?ht<.16?u:c:ht<.42?m:f:F==="dripstone"?bt=vt>.56?ht<.35?s.coral_yellow:ht<.65?s.coral_blue:p:ht<.56?p:ht<.82?f:s.stone:bt=j<=L+7&&ht<.58?ht<.12?s.mossycobble:s.moss:vt>.58?_:ht<.32?p:ht<.7?f:s.stone,i(w,j,y,bt)}}}}}buildStreet(t,e,n,i){let s=this.A,l=this.noise3;for(let h=e-1;h<=e+n;h++)for(let d=t-1;d<=t+n;d++){let o=this.track.near(d+.5,h+.5,!1),r=this.runoff(d+.5,h+.5);if(o.d>r+6.5)continue;let a=this.inTunnel(o.s),c=o.h,u=G(d,h,71);if(a){let f=Math.round(c)+10+Math.round(1.6*l.n2(d/7,h/7)+(o.d/(r+6.5))**2*-3.2),m=g=>G(d*3+g,h*5-g,72)<.18?s.cobble:G(d,h*7+g,73)<.12?s.gravel:s.stone,p=r+.6;if(o.d>=p){let g=o.d<p+1.2&&(o.s%18+18)%18<1.2;for(let _=Math.floor(c)-1;_<=f+2;_++)i(d,_,h,g&&_===Math.round(c)+4?s.glowstone:m(_))}i(d,f,h,m(f));for(let g=f+1;g<=f+3+Math.floor(u*2);g++)i(d,g,h,m(g));u>.6&&o.d>2&&i(d,f+4,h,s.grass);continue}}}trunkAt(t,e){let n=this.treeGrid,i=Math.floor(t/n),s=Math.floor(e/n),l=this.treeAtCell(i,s);if(!l||l.type==="bush"||l.type==="glow")return null;if(l.hs)return Math.abs(t-l.x)<=l.hs&&Math.abs(e-l.z)<=l.hs?l:null;let h=l.type==="giant"||l.type==="darkoak"||l.type==="pillar_p"||l.type==="pillar"&&l.r>.55||l.type==="spire"||l.type==="spike"||l.type==="coral"?2:1,d=l.type==="spire"||l.type==="spike"||l.type==="coral"?-1:0;return t>=l.x+d&&t<l.x+d+h+(d?1:0)&&e>=l.z+d&&e<l.z+d+h+(d?1:0)?l:null}surface(t,e,n){let i=this.track.near(t,e);n.d=i.d,n.s=i.s,n.lat=i.lat;let s=i.d>=this.hw-.14&&i.d<=this.hw+1.24&&(i.lat>=0?this.track.kerbP[i.i]:this.track.kerbM[i.i])===1;if(n.kerb=s?1:0,i.d<this.flat&&i.d<this.runoff(t,e))return n.y=i.h+(s?.08:0),n.path=i.d<this.hw,n.fluid=0,n.smooth=!0,n.grip=n.path?1:s?.9:Math.max(.84,this.B.offGrip),n.drag=n.path?0:s?.04:this.B.offDrag*.3,n;let l=this.column(Math.floor(t),Math.floor(e));n.y=l.h,n.path=!1,n.fluid=l.fluid,n.smooth=!!l.smooth;let h=this.A,d=this.B.offGrip,o=this.B.offDrag;return l.top===h.ice?(d=.22,o=.05):l.top===h.stone||l.top===h.basalt_top?(d=.8,o=.15):l.top===h.nether_sand&&(d=.5,o=1.4),n.grip=d,n.drag=o,n}obstacle(t,e,n){let i=Math.floor(t),s=Math.floor(e),l=this.track.near(t,e);if(l.d<this.flat&&l.d<this.runoff(t,e))return null;if(this.st==="shore"&&this.inTunnel(l.s)&&l.d<this.runoff(t,e)+6)return l.h+2;let h=this.column(i,s);if(h.h>n+1.1)return h.h;let d=this.decorAt(i,s);if(d&&n+.5>d.y&&n<d.y+d.top)return d.y+d.top;let o=this.structGrid,r=this.structAt(Math.floor(t/o),Math.floor(e/o));if(r){let c=i-r.x,u=s-r.z,f=Math.floor(n+.4)-r.y;if(r.vox.has(Fe(c,f,u))||r.vox.has(Fe(c,f+1,u)))return n+1}let a=this.trunkAt(i,s);if(a){let c=a.type==="cactus"?a.y+2+Math.floor(a.r*3):a.hs?a.y+a.tall+6+(a.base||0):a.y+40;if(n+.5>a.y&&n<c)return c}return null}ceiling(t,e){let n=this.track;if(this.isCave){let s=n.near(t,e,!1),l=this.hw+30;if(s.d<=l+4){let h=Dt(s.d/l,0,1),d=Math.round(s.h),o=Math.round(32-14*h*h+3.4*this.noise3.n2(t/16,e/16)+1.5*this.noise2.n2(t/6,e/6)),r=d+Math.max(17,o);return this.caveZone(s.s)==="deepdark"&&(s.s%54+54)%54<3.5&&(r=Math.min(r,d+Math.max(17,Math.round(25-8.5*h*h)))),r-.5}return null}if(this.st==="shore"&&this.B.tunnel){let s=n.near(t,e,!1),l=this.runoff(t,e);if(this.inTunnel(s.s)&&s.d<=l+6.5)return Math.round(s.h)+10+Math.round(1.6*this.noise3.n2(t/7,e/7)+(s.d/(l+6.5))**2*-3.2)-.5}let i=n.cross;if(i&&Math.abs(t-i.x)<60&&Math.abs(e-i.z)<60){if(n.hint!=null){let l=n.N,h=Math.min(Math.abs(n.hint-i.iLow),l-Math.abs(n.hint-i.iLow));if(Math.min(Math.abs(n.hint-i.iUp),l-Math.abs(n.hint-i.iUp))<h)return null}if(n._nearWin(t,e,i.iLow,n.qa).d<=i.R+1.5){let l=n._nearWin(t,e,i.iUp,n.qb);if(l.d<=this.hw+1.6)return Math.floor(l.h-.35)-2}}return null}sunOcclusion(t,e,n,i){if(this.isCave)return 1;let s=0,l=this.track;if(this.st==="shore"&&this.B.tunnel){let d=l.near(t,n,!1),o=this.B.tunnel;if(d.d<=this.runoff(t,n)+6&&d.s>=o[0]-4&&d.s<=o[1]+4&&(s=at(o[0]-4,o[0]+4,d.s)*(1-at(o[1]-4,o[1]+4,d.s)),s>=.99))return 1}let h=l.cross;if(h&&Math.abs(t-h.x)<60&&Math.abs(n-h.z)<60&&l._nearWin(t,n,h.iLow,l.qa).d<=h.R+2){let o=l._nearWin(t,n,h.iUp,l.qb);o.d<=this.hw+2.5&&e<o.h-2&&(s=Math.max(s,.88))}if(i){let d=Array.isArray(i)?i[0]:i.x,o=Array.isArray(i)?i[1]:i.y,r=Array.isArray(i)?i[2]:i.z,a=Math.hypot(d,o,r);if(a>1e-5&&(d/=a,o/=a,r/=a),o<=.02)return 1;let c=this.treeGrid,u=[10,26,62,135];for(let f=0;f<4;f++){let m=u[f],p=t+d*m,g=e+o*m,_=n+r*m,x=this.column(Math.floor(p),Math.floor(_));if(x.h>g-1.5&&(s=Math.max(s,Dt((x.h-g+1.5)*.35,0,1)),s>=.99))return 1;if(f<2&&s<.78){let M=this.treeAtCell(Math.floor(p/c),Math.floor(_/c));if(M){let y=this.treeProxy(M);if(y){let w=(y.rad+1.3)*(y.rad+1.3),D=p-M.x,L=_-M.z;D*D+L*L<=w&&g>=M.y+y.y0-1.2&&g<=M.y+y.y1+1.2&&(s=Math.max(s,.76))}}}}}return this.under&&(s=Math.max(s,.28)),Dt(s,0,1)}update(t,e,n,i,s=1,l=null){this.backdropMesh&&(this.backdropMesh.position.x=t,this.backdropMesh.position.z=e,this.backdropMesh.updateMatrix());let h=!1;if(this._prevCx!==null){let F=t-this._prevCx,H=e-this._prevCz,N=Math.hypot(F,H);if(N>.15&&N<60){let V=F/N,Y=H/N;this._fwdX=this._fwdX*.68+V*.32,this._fwdZ=this._fwdZ*.68+Y*.32;let st=Math.hypot(this._fwdX,this._fwdZ)||1;this._fwdX/=st,this._fwdZ/=st,h=!0}}this._prevCx=t,this._prevCz=e;let d=this._fwdX,o=this._fwdZ,r=this._lookPath;if(r.length=0,r.push([t,e]),l&&l.length)for(let F=0;F<l.length;F++)r.push(l[F]);let a=this.track,c=a.near(t,e,!1);if(c.d<90){let F=a.N,H=c.i,N=d*a.TX[H]+o*a.TZ[H]>=-.15?1:-1,V=[55,130,220,320,420];for(let Y=0;Y<V.length;Y++){let st=((H+N*V[Y])%F+F)%F;r.push([a.X[st],a.Z[st]])}}else h&&(r.push([t+d*90,e+o*90]),r.push([t+d*210,e+o*210]),r.push([t+d*340,e+o*340]));let u=new Map;this.want=u;let f=512,m=Math.floor((t-i)/f),p=Math.floor((t+i)/f),g=Math.floor((e-i)/f),_=Math.floor((e+i)/f),x=(F,H,N)=>{let V=N*.5,Y=F+V,st=H+V,pt=Math.max(0,Math.abs(t-Y)-V),$=Math.max(0,Math.abs(e-st)-V),nt=Math.hypot(pt,$);if(nt>i)return;let j=nt;for(let ut=0;ut+1<r.length;ut++){let Pt=r[ut][0],Et=r[ut][1],B=r[ut+1][0]-Pt,I=r[ut+1][1]-Et,C=B*B+I*I,O=C>1?Dt(((Y-Pt)*B+(st-Et)*I)/C,0,1):0,k=Math.max(0,Math.abs(Pt+B*O-Y)-V),R=Math.max(0,Math.abs(Et+I*O-st)-V),E=Math.hypot(k,R);E<j&&(j=E)}let ht=Math.min(nt,j*1.25),vt=N/he,bt=vt>=16?1.48:vt>=8?1.24:vt>=4?1.08:.9,Vt=a.near(Y,st,!1),Qt=Vt.d>1e8?1e9:Math.max(0,Vt.d-N*.71),te=this.noCorridor||vt>=16||Qt<(vt>=8?N*3.8+180:vt>=4?N*2.8+90:N*2.2+45);if(vt>1&&ht<N*bt*s&&te){x(F,H,V),x(F+V,H,V),x(F,H+V,V),x(F+V,H+V,V);return}let tt=Y-t,et=st-e,q=Math.hypot(tt,et)||1,xt=(tt*d+et*o)/q,Tt=xt>.35?.55:xt>-.15?.95:1.55,rt=xt<-.25&&nt>64?190:0,Mt=Math.min(nt*Tt,j*.55)+rt+vt*4.5;u.set(F+","+H+","+vt,{ox:F,oz:H,S:vt,dist:Mt})};for(let F=m;F<=p;F++)for(let H=g;H<=_;H++)x(F*f,H*f,f);let M=n>=20?n*.65:this.uploadBudgetMs,y=n>=20?28:this.maxUploadsPerFrame;this._drainUploads(M,y);let w=[];for(let[F,H]of u)this.tiles.has(F)||w.push([F,H]);w.sort((F,H)=>F[1].dist-H[1].dist);let D;if(this.pool&&this.pool.ok){if(typeof this.pool.syncQueue=="function")this.pool.syncQueue(this,w);else for(let[F,H]of w)if(!this.inflight.has(F)){if(!this.pool.request(this,F,H.ox,H.oz,H.S))break;this.inflight.add(F)}D=w.length+this._uploadQueue.length}else{let F=performance.now(),H=0;for(let[N,V]of w){if(H>0&&performance.now()-F>n)break;this.tiles.set(N,this.buildTile(V.ox,V.oz,V.S)),H++}D=w.length-H}let L=w.length;for(let[F,H]of this.tiles){if(u.has(F))continue;let N=H.ox,V=H.oz,Y=H.S*he,st=!0;for(let pt=0;pt<L;pt++){let $=w[pt][1];if($.ox<N+Y&&$.ox+$.S*he>N&&$.oz<V+Y&&$.oz+$.S*he>V){st=!1;break}}st&&(this.disposeTile(H),this.tiles.delete(F))}return D}getStats(){let t={1:0,2:0,4:0,8:0,16:0};for(let e of this.tiles.values())t[e.S]=(t[e.S]||0)+1;return{tiles:this.tiles.size,inflight:this.inflight.size,uploadQueue:this._uploadQueue.length,lods:t}}disposeTile(t){for(let e of t.meshes)this.group.remove(e),e.geometry.dispose()}_drainUploads(t=this.uploadBudgetMs,e=this.maxUploadsPerFrame){let n=this._uploadQueue;if(!n.length)return 0;let i=this.want,s=this.tiles,l=0;for(let r=0;r<n.length;r++){let a=n[r];!s.has(a.k)&&(!i||i.has(a.k))&&(n[l++]=a)}if(n.length=l,!l)return 0;l>1&&i&&n.sort((r,a)=>{let c=i.get(r.k),u=i.get(a.k);return(c?c.dist:1e9)-(u?u.dist:1e9)});let h=performance.now(),d=0,o=0;for(;o<n.length&&d<e&&!(d>0&&performance.now()-h>t);){let r=n[o++];s.has(r.k)||i&&!i.has(r.k)||(s.set(r.k,this.meshesFrom(r.parts,r.ox,r.oz,r.S)),d++)}return o>0&&n.splice(0,o),d}receive(t,e,n,i,s){this.inflight.delete(t),!(this.tiles.has(t)||this.want&&!this.want.has(t))&&(this._uploadQueue.push({k:t,ox:e,oz:n,S:i,parts:s}),this._preloadCb&&this._preloadCb())}preloadTrackTiles(t=null,e={},n,i){let s=performance.now(),l=typeof t=="function"?t:null,h=e&&typeof e=="object"?e:{},d=null,o=null;typeof t=="number"&&typeof e=="number"?(d=t,o=e,h={range:n,detail:i}):t&&typeof t=="object"&&(h=t);let r=this.track,a=r.N,c=h.range??720,u=h.detail??1,f=h.lookDist??680,m=h.timeoutMs??2e3,p=h.startS??a-30,g=(Math.round(p)%a+a)%a,_=d??r.X[g],x=o??r.Z[g],M=[];for(let L=32;L<=f;L+=44){let F=(g+L)%a;M.push([r.X[F],r.Z[F]])}this.update(_,x,22,c,u,M);let y=this.want?this.want.size:0,w=()=>{if(!this.want)return 0;let L=0;for(let F of this.want.keys())this.tiles.has(F)&&L++;return L},D=w();return l&&l(D,y),D>=y||y===0?Promise.resolve({done:D,total:y,ms:performance.now()-s}):new Promise(L=>{let F=!1,H=()=>{if(F)return;F=!0,this._preloadCb=null,this._drainUploads(32,96);let V=w();l&&l(V,y),L({done:V,total:y,ms:performance.now()-s})},N=()=>{if(F)return;this.update(_,x,22,c,u,M);let V=w();if(l&&l(V,y),V>=y||performance.now()-s>=m){H();return}typeof requestAnimationFrame=="function"?requestAnimationFrame(N):setTimeout(N,6)};this._preloadCb=()=>{if(F)return;if(this._drainUploads(10,16),this.pool&&this.pool.ok&&this.want){for(let[Y,st]of this.want)if(!(this.tiles.has(Y)||this.inflight.has(Y))){if(!this.pool.request(this,Y,st.ox,st.oz,st.S))break;this.inflight.add(Y)}}let V=w();l&&l(V,y),V>=y&&H()},N()})}buildTile(t,e,n){return this.meshesFrom(this.buildTileData(t,e,n),t,e,n)}meshesFrom(t,e,n,i){let s=[];for(let l of t){let h=new de(Oe.toGeometry(l.a),this.mats[l.kind]);h.position.set(e,0,n),h.castShadow=l.cast,h.receiveShadow=!0,h.matrixAutoUpdate=!1,h.updateMatrix(),this.group.add(h),s.push(h)}return{meshes:s,S:i,ox:e,oz:n}}buildTileData(t,e,n){let i=this.A,s=he,l=s+2,h=s+1,d=this._tileBufs,{hg:o,top:r,sideTop:a,sub:c,deep:u,fl:f,sm:m,band:p,dd:g,ch:_,fmask:x,tmask:M}=d,y=!1,w=n>1?n>>1:0,D=n>=4?n>>2:0,L=this.hw+n*.85+1.4,F=this.B.base+12;for(let B=0;B<l;B++)for(let I=0;I<l;I++){let C=t+(I-1)*n+w,O=e+(B-1)*n+w,k=this.column(C,O),R=B*l+I,E=k.h,z=k.top,T=k.sideTop,b=k.sub;if(n>=2&&!k.smooth&&k.d<L){let S=this.track.near(C+.5,O+.5,!1);S.d<L&&E>S.h-.18&&(E=Math.min(E,S.h-.18))}else if(n>=4&&!k.smooth&&!k.fluid&&k.d>L+10&&E>F){let S=this.terrainRaw(C+D,O+D,k.d),A=this.terrainRaw(C-D,O+D,k.d),W=S>A?S>E?S:E:A>E?A:E;W>E+1.2&&(E=Math.round(E*.35+W*.65),(this.st==="peaks"&&E>this.B.base+55||this.st==="taiga"&&E>this.B.base+95||(this.st==="cherry"||this.st==="meadow")&&E>this.B.base+110)&&(z=i.snow,T=i.snow_side))}o[R]=E,r[R]=z,a[R]=T,c[R]=b,u[R]=k.deep,f[R]=k.fluid,m[R]=k.smooth,p[R]=k.band,g[R]=k.d,k.smooth&&(y=!0)}for(let B=1;B<=s;B++)for(let I=1;I<=s;I++){let C=B*l+I;if(m[C]||r[C]===i.ice||f[C])continue;let O=o[C];Math.max(Math.abs(O-o[C-1]),Math.abs(O-o[C+1]),Math.abs(O-o[C-l]),Math.abs(O-o[C+l]))/n>=2.5&&r[C]!==i.snow&&(r[C]=this.cliff,a[C]=this.cliff,c[C]=this.cliff)}if(y)for(let B=0;B<h;B++)for(let I=0;I<h;I++){let C=this.track.near(t+I*n,e+B*n,!1);_[B*h+I]=C.d<1e8?C.h:0}let H=this.st!=="nether",N=this._geoSolid;N.reset(H);let V=this._geoPlant;V.reset(H);let Y=this._geoWater;Y.reset(!1);let st=this._geoLava;st.reset(!1);let pt=this.aoStrength,$=[1,1-.16*pt,1-.3*pt,Math.max(.54,1-.44*pt)],nt=[1,1-.1*pt,1-.2*pt,Math.max(.66,1-.3*pt)],j=[.88,.86,.93,.91,1,.72],ht=[i.tc_orange,i.tc_white,i.tc_red,i.tc_yellow,i.tc_orange,i.tc_brown,i.tc_lgray,i.tc_red],vt=n>=8?Math.max(6,n*.75):4,bt=!1,Vt=!1,Qt=!1;x.fill(0),M.fill(0);let te=Math.max(.55,.55*n);for(let B=1;B<=s;B++)for(let I=1;I<=s;I++){let C=B*l+I,O=o[C],k=(I-1)*n,R=(B-1)*n,E=k+n,z=R+n,T=t+k,b=e+R,S=0,A=0,W=0,ot=0;if(m[C]){S=_[(B-1)*h+I-1],A=_[(B-1)*h+I],W=_[B*h+I],ot=_[B*h+I-1],Math.abs(S-O)>te&&(S=O),Math.abs(A-O)>te&&(A=O),Math.abs(W-O)>te&&(W=O),Math.abs(ot-O)>te&&(ot=O);let U=g[C]<this.hw-.15?.08:g[C]<this.hw+1.15?.035:0;U>0&&(S-=U,A-=U,W-=U,ot-=U),N.topH(k,R,E,z,S,A,W,ot,r[C],T,b)}else if(n>=8)M[(B-1)*s+(I-1)]=1,Qt=!0;else{let U=O+.5,Q=o[C-1]>U?1:0,J=o[C+1]>U?1:0,ct=o[C-l]>U?1:0,Z=o[C+l]>U?1:0,Lt=o[C-l-1]>U?1:0,lt=o[C-l+1]>U?1:0,it=o[C+l+1]>U?1:0,K=o[C+l-1]>U?1:0;Q|J|ct|Z|Lt|lt|it|K?N.top(k,R,E,z,O,r[C],$[Q&&ct?3:Q+ct+Lt],$[J&&ct?3:J+ct+lt],$[J&&Z?3:J+Z+it],$[Q&&Z?3:Q+Z+K],T,b):(M[(B-1)*s+(I-1)]=1,Qt=!0)}for(let U=0;U<4;U++){let Q=U===0?1:U===1?-1:0,J=U===2?1:U===3?-1:0,ct=(B+J)*l+I+Q,Z=o[ct],Lt=O,lt=!1;if(m[C])if(m[ct]){if(O-Z<=.45)continue;Lt=O,Z=Z-.6,lt=!0}else Lt=Math.min(U===0?A:U===1?S:U===2?ot:S,U===0?W:U===1?ot:U===2?W:A);else m[ct]&&(Z-=.4);let it=I+Q===0||I+Q===l-1||B+J===0||B+J===l-1;if(it&&(Z=Math.min(Z,Lt)-vt),Z>=Lt-(n>=8&&!it?.75:.001))continue;let K=Lt,ft=j[U];if(lt){N.side(U,k,R,E,z,Z,K,this.st==="nether"?i.nether_brick:i.stone_brick,ft*.86,T,b,ft*.84,ft,ft,ft*.84);continue}if(n>=8){let _t=K-Z,Ht=.96+.07*G(T,b,53),kt=ft*.84*Ht,Xt=Math.min(1,ft*1.01*Ht);if(p[C]&&_t>=6){let me=Math.floor((Z+K)*.5),Jn=ht[(Math.floor(K/3)%8+8)%8],Kn=ht[(Math.floor(me/3)%8+8)%8];N.side(U,k,R,E,z,me,K,Jn,kt,T,b,kt,Xt,Xt,kt),N.side(U,k,R,E,z,Z,me,Kn,kt*.94,T,b,kt*.94,kt,kt,kt*.94)}else if(_t>=4&&a[C]!==c[C]){let me=Math.max(Z,K-2);N.side(U,k,R,E,z,me,K,a[C],Xt*.95,T,b,Xt*.95,Xt,Xt,Xt*.95),N.side(U,k,R,E,z,Z,me,c[C],kt,T,b,kt,Xt*.95,Xt*.95,kt)}else N.side(U,k,R,E,z,Z,K,_t<=2?a[C]:p[C]?i.tc_orange:c[C],kt,T,b,kt,Xt,Xt,kt);continue}let Ut=U<2?0:U===2?-1:1,gt=U<2?U===0?1:-1:0,wt=o[(B+J-gt)*l+I+Q-Ut],St=o[(B+J+gt)*l+I+Q+Ut],At=wt>K-.5?1:0,Ct=St>K-.5?1:0,Bt=ft*(At?$[1]:1),zt=ft*(Ct?$[1]:1),Rt=(_t,Ht,kt)=>{if(Ht-_t<=.001)return;let Xt=_t<=Z+.01,me=Xt?ft*$[wt>_t+.4?2:1]:ft*(wt>_t+.4?$[1]:1),Jn=Xt?ft*$[St>_t+.4?2:1]:ft*(St>_t+.4?$[1]:1),Kn=Ht>=K-.01?Bt:ft*(wt>Ht-.4?$[1]:1),Ys=Ht>=K-.01?zt:ft*(St>Ht-.4?$[1]:1);N.side(U,k,R,E,z,_t,Ht,kt,me,T,b,me,Kn,Ys,Jn)};if(n>=4)if(p[C]&&K-Z>=4){Rt(Math.max(Z,K-1.5),K,a[C]);let _t=Math.max(2,Math.floor((K-Z)/3));for(let Ht=Math.floor(K-1.5);Ht>Z;Ht-=_t){let kt=Math.max(Z,Ht-_t);Rt(kt,Ht,ht[(Math.floor(Ht/2)%8+8)%8])}}else K-Z>=3&&a[C]!==c[C]?(Rt(Math.max(Z,K-1.5),K,a[C]),Rt(Z,Math.max(Z,K-1.5),c[C])):Rt(Z,K,K-Z<=1.5?a[C]:p[C]?i.tc_orange:c[C]);else if(p[C]){Rt(Math.max(Z,K-1),K,a[C]);for(let _t=Math.floor(K)-1;_t>=Math.floor(Z);_t-=1){let Ht=Math.max(Z,_t),kt=Math.min(K-1,_t+1);if(kt>Ht){let Xt=this.st==="badlands"&&G(T,b+_t*11,79)<.03?i.coral_yellow:ht[(Math.floor(_t/2)%8+8)%8];Rt(Ht,kt,Xt)}}}else Rt(Math.max(Z,K-1),K,a[C]),Rt(Math.max(Z,K-4),K-1,c[C]),Rt(Z,K-4,u[C])}if(f[C]===1&&this.water>O?(x[(B-1)*s+(I-1)]=1,bt=!0):f[C]===2&&this.lava>O&&(x[(B-1)*s+(I-1)]=2,Vt=!0),n===1&&(!f[C]||f[C]===1&&this.st==="shore")&&!m[C]){let U=this.plantFor(T,b,r[C],O);if(U>=0)V.cross(k+.5,O,R+.5,U,G(T,b,77));else if(U===-2){let Q=3+Math.floor(G(T,b,78)*5);for(let J=0;J<Q;J++)V.cross(k+.5,O+J,R+.5,i.p_papyrus,G(T,b,77))}else if(U===-3){let Q=6+Math.floor(G(T,b,78)*14);for(let J=0;J<Q;J++)V.cross(k+.5,O+J,R+.5,i.p_kelp,G(T,b,77))}}n===1&&f[C]===1&&(this.st==="jungle"||this.st==="taiga")&&G(T,b,91)<.045*this.floraDensity&&V.top(k,R,E,z,this.water-.09,i.waterlily,1,1,1,1,T,b)}if(Qt)for(let B=0;B<s;B++)for(let I=0;I<s;I++){if(!M[B*s+I])continue;let C=(B+1)*l+(I+1),O=o[C],k=r[C],R=1;for(;I+R<s&&M[B*s+I+R];){let W=(B+1)*l+(I+R+1);if(o[W]!==O||r[W]!==k)break;R++}let E=1;t:for(;B+E<s;){let W=(B+E)*s+I,ot=(B+E+1)*l+(I+1);for(let U=0;U<R;U++)if(!M[W+U]||o[ot+U]!==O||r[ot+U]!==k)break t;E++}for(let W=0;W<E;W++){let ot=(B+W)*s+I;for(let U=0;U<R;U++)M[ot+U]=0}let z=I*n,T=B*n,b=(I+R)*n,S=(B+E)*n,A=n>=4?.955+.065*G(t+z,e+T,51):1;N.top(z,T,b,S,O,k,A,A,A,A,t+z,e+T)}if(bt||Vt)for(let B=0;B<s;B++)for(let I=0;I<s;I++){let C=x[B*s+I];if(!C)continue;let O=1;for(;I+O<s&&x[B*s+I+O]===C;)O++;let k=1;t:for(;B+k<s;){let b=(B+k)*s+I;for(let S=0;S<O;S++)if(x[b+S]!==C)break t;k++}for(let b=0;b<k;b++){let S=(B+b)*s+I;for(let A=0;A<O;A++)x[S+A]=0}let R=I*n,E=B*n,z=(I+O)*n,T=(B+k)*n;C===1?Y.flat(R,E,z,T,this.water-.12):st.top(R,E,z,T,this.lava-.12,i.lava,1,1,1,1,t+R,e+E)}let tt=this.treeGrid,et=7,q=s*n,xt=Math.floor((t-et)/tt),Tt=Math.floor((t+q+et)/tt),rt=Math.floor((e-et)/tt),Mt=Math.floor((e+q+et)/tt);if(n<=this.voxTreeMaxS){let B=this._voxMap;B.clear();let I=(z,T,b,S,A=!1,W=!1)=>{let ot=z-t,U=b-e;if(ot<-1||U<-1||ot>q||U>q||T<0||T>255)return;let Q=T<<16|U+1<<8|ot+1,J=B.get(Q);J!==void 0&&!(J&256)&&A||B.set(Q,S|(A?256:0)|(W?512:0))},C=(z,T,b,S,A=!1,W=!1)=>{let ot=z-t,U=b-e;if(ot<-1||U<-1||ot>q||U>q||T<0||T>255)return;let Q=Dt(Math.floor(ot/n)+1,0,l-1),ct=Dt(Math.floor(U/n)+1,0,l-1)*l+Q;g[ct]<this.hw+1.1&&T>=o[ct]-.5&&T<o[ct]+5||I(z,T,b,S,A,W)};for(let z=rt;z<=Mt;z++)for(let T=xt;T<=Tt;T++){let b=this.treeAtCell(T,z);b&&this.buildTree(b,C)}for(let z=Math.floor((e-4)/pe);z<=Math.floor((e+q+4)/pe);z++)for(let T=Math.floor((t-4)/pe);T<=Math.floor((t+q+4)/pe);T++){let b=this.decorAtCell(T,z);b&&this.buildDecor(b,C)}let O=(z,T)=>{let b=Dt(Math.floor(z/n)+1,0,l-1),S=Dt(Math.floor(T/n)+1,0,l-1);return o[S*l+b]};this.st==="shore"&&this.buildStreet(t,e,q,I),this.isCave&&this.buildCaveVault(t,e,q,I),this.track.cross&&this.buildBridge(t,e,q,I);let k={[i.leaves]:i.leaves_o,[i.jungleleaves]:i.jungleleaves_o,[i.pine_needles]:i.pine_needles_o,[i.aspen_leaves]:i.aspen_leaves_o,[i.acacia_leaves]:i.acacia_leaves_o,[i.cherry_leaves]:i.cherry_leaves_o,[i.darkoak_leaves]:i.darkoak_leaves_o},R=(z,T,b)=>T<0||T<O(z,b)-.01?1:z<-1||b<-1||z>q||b>q||T>255?0:B.get(T<<16|b+1<<8|z+1)!==void 0?1:0,E=(z,T,b,S)=>S[z&&T?3:z+T+b];for(let[z,T]of B){let b=(z&255)-1,S=(z>>8&255)-1,A=z>>16;if(b<0||S<0||b>=q||S>=q||A<O(b,S)-.01)continue;let W=T&255,ot=!!(T&256);ot&&n>1&&(W=k[W]??W);let U=ot?nt:$;for(let Q=0;Q<6;Q++){let J=b+(Q===0?1:Q===1?-1:0),ct=A+(Q===4?1:Q===5?-1:0),Z=S+(Q===2?1:Q===3?-1:0),Lt=B.get(ct<<16|Z+1<<8|J+1);if(Lt!==void 0&&(!(Lt&256)||ot)||ct<O(J,Z)-.01)continue;let lt=W;Q>=4&&!ot&&(W===i.tree?lt=i.tree_top:W===i.jungletree?lt=i.jungletree_top:W===i.pine?lt=i.pine_top:W===i.aspen?lt=i.aspen_top:W===i.cherry_log?lt=i.cherry_log_top:W===i.darkoak?lt=i.darkoak_top:W===i.mush_stem?lt=i.mush_stem:W===i.crimson_stem||W===i.warped_stem?lt=W:W===i.acacia?lt=i.acacia_top:W===i.cactus?lt=i.cactus_top:W===i.basalt&&(lt=i.basalt_top));let it=ot?(Q===5?.78:Q===4?1:.94)*(.94+.1*G(t+b+A*3,e+S-A*5,97)):j[Q];if(n>=2){N.cubeAO(Q,b,A,S,lt,it,it,it,it,t,e);continue}let K,ft,Ut,gt;if(Q===0){let wt=R(J,A-1,S),St=R(J,A+1,S),At=R(J,A,S-1),Ct=R(J,A,S+1);K=it*E(wt,At,R(J,A-1,S-1),U),ft=it*E(St,At,R(J,A+1,S-1),U),Ut=it*E(St,Ct,R(J,A+1,S+1),U),gt=it*E(wt,Ct,R(J,A-1,S+1),U)}else if(Q===1){let wt=R(J,A-1,S),St=R(J,A+1,S),At=R(J,A,S-1),Ct=R(J,A,S+1);K=it*E(wt,Ct,R(J,A-1,S+1),U),ft=it*E(St,Ct,R(J,A+1,S+1),U),Ut=it*E(St,At,R(J,A+1,S-1),U),gt=it*E(wt,At,R(J,A-1,S-1),U)}else if(Q===2){let wt=R(b-1,A,Z),St=R(b+1,A,Z),At=R(b,A-1,Z),Ct=R(b,A+1,Z);K=it*E(St,At,R(b+1,A-1,Z),U),ft=it*E(St,Ct,R(b+1,A+1,Z),U),Ut=it*E(wt,Ct,R(b-1,A+1,Z),U),gt=it*E(wt,At,R(b-1,A-1,Z),U)}else if(Q===3){let wt=R(b-1,A,Z),St=R(b+1,A,Z),At=R(b,A-1,Z),Ct=R(b,A+1,Z);K=it*E(wt,At,R(b-1,A-1,Z),U),ft=it*E(wt,Ct,R(b-1,A+1,Z),U),Ut=it*E(St,Ct,R(b+1,A+1,Z),U),gt=it*E(St,At,R(b+1,A-1,Z),U)}else if(Q===4){let wt=R(b-1,ct,S),St=R(b+1,ct,S),At=R(b,ct,S-1),Ct=R(b,ct,S+1);K=it*E(wt,At,R(b-1,ct,S-1),U),ft=it*E(wt,Ct,R(b-1,ct,S+1),U),Ut=it*E(St,Ct,R(b+1,ct,S+1),U),gt=it*E(St,At,R(b+1,ct,S-1),U)}else{let wt=R(b-1,ct,S),St=R(b+1,ct,S),At=R(b,ct,S-1),Ct=R(b,ct,S+1);K=it*E(wt,At,R(b-1,ct,S-1),U),ft=it*E(St,At,R(b+1,ct,S-1),U),Ut=it*E(St,Ct,R(b+1,ct,S+1),U),gt=it*E(wt,Ct,R(b-1,ct,S+1),U)}N.cubeAO(Q,b,A,S,lt,K,ft,Ut,gt,t,e)}}}else{if(n===2)for(let C=Math.floor(e/pe);C<=Math.floor((e+q)/pe);C++)for(let O=Math.floor(t/pe);O<=Math.floor((t+q)/pe);O++){let k=this.decorAtCell(O,C);if(!k||k.type!=="rock")continue;let R=k.x-t,E=k.z-e;R<0||E<0||R>=q||E>=q||N.box(R+.5-k.rad,k.y,E+.5-k.rad,R+.5+k.rad,k.y+k.rad+.6,E+.5+k.rad,this.st==="arctic"?i.snow:this.st==="desert"?i.desert_stone:this.st==="nether"?i.netherrack:this.st==="deepdark"?i.basalt:this.st==="plains"?i.dry_grass:this.st==="badlands"?i.tc_orange:this.st==="ocean"||this.st==="shore"||this.st==="peaks"?i.stone:i.mossycobble,.85,t,e)}if(this.isCave&&n<=8){let C=this.hw+30,O=i.deepslate??i.basalt,k=i.dripstone??i.tc_brown,R=i.sculk??i.dark_prismarine,E=i.glow_berries??i.shroomlight;for(let z=1;z<=s;z++)for(let T=1;T<=s;T++){let b=z*l+T;if(g[b]>C)continue;let S=(T-1)*n,A=(z-1)*n,W=S+n,ot=A+n,U=t+S,Q=e+A,J=Dt(g[b]/C,0,1),ct=o[b]+32-14*J*J,Z=this.track.near(U+n*.5,Q+n*.5,!1),Lt=this.caveZone(Z.s),lt=G(U,Q,87),it=Lt==="deepdark"?lt<.25?R:O:Lt==="dripstone"?lt<.58?k:O:lt<.14?E:lt<.65?i.moss:O;N.bottom(S,A,W,ot,ct,it,.76,U,Q)}}let B=n>=16?.075:n>=8?.22:1,I=n>=16?2:1;for(let C=rt;C<=Mt;C+=I)for(let O=xt;O<=Tt;O+=I){if(n>=8&&G(O,C,404)>B)continue;let k=this.treeAtCell(O,C);if(!k||n>=8&&(k.type==="bush"||k.type==="cbush"||k.type==="cactus"||k.type==="glow"||k.type==="deadbush"))continue;let R=n>=16?1.85:n>=8?1.38:1,E=k.x-t,z=k.z-e;if(E<0||z<0||E>=q||z>=q)continue;let T=this.treeProxy(k);if(!T)continue;T.solid||(T.rad*=R);let b=.86+.1*G(O,C,409);if(n>=8)if(T.cone&&n===8){let S=T.y1-T.y0;N.boxNoBottom(E+.5-T.rad,k.y+T.y0,z+.5-T.rad,E+.5+T.rad,k.y+T.y0+S*.55,z+.5+T.rad,T.tile,b,t,e),N.boxNoBottom(E+.5-T.rad*.52,k.y+T.y0+S*.55,z+.5-T.rad*.52,E+.5+T.rad*.52,k.y+T.y1,z+.5+T.rad*.52,T.tile,b*1.04,t,e)}else N.boxNoBottom(E+.5-T.rad,k.y+T.y0*.5,z+.5-T.rad,E+.5+T.rad,k.y+T.y1,z+.5+T.rad,T.tile,b,t,e);else if(T.trunk&&T.y0>0&&N.boxNoBottom(E+.5-.5,k.y,z,E+1,k.y+T.y0,z+1,T.trunk,.9,t,e),T.cone){let A=T.y1-T.y0;for(let W=0;W<2;W++){let ot=T.rad*(1-W/2)+.5;N.boxNoBottom(E+.5-ot,k.y+T.y0+A*W/2,z+.5-ot,E+.5+ot,k.y+T.y0+A*(W+1)/2,z+.5+ot,T.tile,b,t,e)}}else N.boxNoBottom(E+.5-T.rad,k.y+T.y0,z+.5-T.rad,E+.5+T.rad,k.y+T.y1,z+.5+T.rad,T.tile,b,t,e)}}let ut=Math.max(this.structMaxS,16);if(n<=ut){let B=n>=8,I=(O,k,R)=>$[O&&k?3:O+k+R],C=n>=4;for(let O of this.structsNear(t,e,t+q,e+q,!B)){if(O.x<t||O.x>=t+q||O.z<e||O.z>=e+q)continue;if(B){if(n>=16&&!Vs(O.type))continue;Gs(this,O,N,t,e);continue}if(n>this.structMaxS)continue;let k=O.vox;if(!k)continue;let R=i.glow_berries??-1,E=(z,T,b)=>{let S=k.get(Fe(z,T,b));return S!==void 0&&S!==i.glass&&S!==i.vine&&S!==R&&S!==i.water?1:0};for(let[z,T]of k){let b=(z&255)-128,S=(z>>16)-64,A=(z>>8&255)-128,W=O.x+b,ot=O.z+A,U=O.y+S,Q=b*1e3+A,J=O.ground.get(Q);if(J===void 0&&(J=this.column(W,ot).h,O.ground.set(Q,J)),U<J-1.01)continue;let ct=W-t,Z=ot-e,Lt=T===i.vine||T===R;for(let lt=0;lt<6;lt++){let it=b+(lt===0?1:lt===1?-1:0),K=S+(lt===4?1:lt===5?-1:0),ft=A+(lt===2?1:lt===3?-1:0),Ut=k.get(Fe(it,K,ft));if(Ut!==void 0&&Ut!==i.glass&&Ut!==i.vine&&Ut!==R&&Ut!==i.water&&!Lt||Ut!==void 0&&Lt&&(Ut===i.vine||Ut===R))continue;let gt=j[lt];if(C){N.cubeAO(lt,ct,U,Z,T,gt,gt,gt,gt,t,e);continue}let wt,St,At,Ct;if(lt===0){let Bt=E(it,S-1,A),zt=E(it,S+1,A),Rt=E(it,S,A-1),_t=E(it,S,A+1);wt=gt*I(Bt,Rt,E(it,S-1,A-1)),St=gt*I(zt,Rt,E(it,S+1,A-1)),At=gt*I(zt,_t,E(it,S+1,A+1)),Ct=gt*I(Bt,_t,E(it,S-1,A+1))}else if(lt===1){let Bt=E(it,S-1,A),zt=E(it,S+1,A),Rt=E(it,S,A-1),_t=E(it,S,A+1);wt=gt*I(Bt,_t,E(it,S-1,A+1)),St=gt*I(zt,_t,E(it,S+1,A+1)),At=gt*I(zt,Rt,E(it,S+1,A-1)),Ct=gt*I(Bt,Rt,E(it,S-1,A-1))}else if(lt===2){let Bt=E(b-1,S,ft),zt=E(b+1,S,ft),Rt=E(b,S-1,ft),_t=E(b,S+1,ft);wt=gt*I(zt,Rt,E(b+1,S-1,ft)),St=gt*I(zt,_t,E(b+1,S+1,ft)),At=gt*I(Bt,_t,E(b-1,S+1,ft)),Ct=gt*I(Bt,Rt,E(b-1,S-1,ft))}else if(lt===3){let Bt=E(b-1,S,ft),zt=E(b+1,S,ft),Rt=E(b,S-1,ft),_t=E(b,S+1,ft);wt=gt*I(Bt,Rt,E(b-1,S-1,ft)),St=gt*I(Bt,_t,E(b-1,S+1,ft)),At=gt*I(zt,_t,E(b+1,S+1,ft)),Ct=gt*I(zt,Rt,E(b+1,S-1,ft))}else if(lt===4){let Bt=E(b-1,K,A),zt=E(b+1,K,A),Rt=E(b,K,A-1),_t=E(b,K,A+1);wt=gt*I(Bt,Rt,E(b-1,K,A-1)),St=gt*I(Bt,_t,E(b-1,K,A+1)),At=gt*I(zt,_t,E(b+1,K,A+1)),Ct=gt*I(zt,Rt,E(b+1,K,A-1))}else{let Bt=E(b-1,K,A),zt=E(b+1,K,A),Rt=E(b,K,A-1),_t=E(b,K,A+1);wt=gt*I(Bt,Rt,E(b-1,K,A-1)),St=gt*I(zt,Rt,E(b+1,K,A-1)),At=gt*I(zt,_t,E(b+1,K,A+1)),Ct=gt*I(Bt,_t,E(b-1,K,A+1))}N.cubeAO(lt,ct,U,Z,T,wt,St,At,Ct,t,e)}}}}let Pt=[],Et=(B,I,C)=>{B.count&&Pt.push({kind:I,cast:C,a:B.arrays()})};return Et(N,"solid",n<=2),Et(V,"plant",!1),Et(Y,"water",!1),Et(st,"lava",!1),Pt}plantFor(t,e,n,i=0){let s=this.floraDensity;if(s<=0)return-1;let l=G(t,e,31);if(s<1&&G(t,e,37)>s)return-1;let h=this.A,d=this.st,o=this.noise3.n2(t/18,e/18);if(d==="taiga"&&(n===h.grass||n===h.coniferous_litter)){if(n===h.coniferous_litter&&l<.24)return l<.18?h.p_fern:h.p_mushroom;if(l<.24+.16*o)return l<.1?h.p_fern:l<.18?h.p_grass:h.p_grass2;if(o>.28&&l<.44)return[h.p_rose,h.p_dandelion,h.p_tulip,h.p_viola][Math.floor(l*1e3)&3]}else if(d==="jungle"&&(n===h.litter||n===h.grass)){if(o>.35&&l<.12)return-2;if(l<.3)return l<.16?h.p_junglegrass:h.p_fern;if(l<.34)return h.p_grass2}else if(d==="desert"){if(l<.012)return h.p_dry_shrub;if(l<.02)return h.p_dry_grass}else if(d==="nether"){if((n===h.crimson_nylium||n===h.warped_nylium)&&l<.08||l<.012)return h.p_mushroom}else if(d==="plains"&&n===h.grass){if(o>.18&&l<.38)return l<.26?h.p_dandelion:h.p_grass2;if(l<.26)return l<.15?h.p_grass:h.p_grass2;if(o<-.32&&l<.44)return[h.p_rose,h.p_tulip,h.p_viola,h.p_dandelion][Math.floor(l*1e3)&3]}else if(d==="shore"){if(i<this.water-.5)return n===h.sand&&l<.14?h.p_seagrass:n!==h.sand&&n!==h.gravel&&l<.12?l<.06?h.p_coral_a:h.p_coral_b:n===h.gravel&&o>.2&&l<.05&&i<this.water-6?-3:-1;if(n===h.grass){if(l<.16)return h.p_grass;if(o>.35&&l<.22)return[h.p_rose,h.p_dandelion][Math.floor(l*1e3)&1]}}else if(d==="ocean"){if(n===h.sand||n===h.silver_sand){if(o>.12&&l<.16)return-3;if(l<.26)return h.p_seagrass}else if(n===h.gravel){if(l<.1)return-3}else if(n!==h.clay&&l<.24)return l<.12?h.p_coral_a:h.p_coral_b}else if(d==="darkforest"){if(n===h.grass&&l<.28)return l<.14?h.p_grass:h.p_fern;if(n===h.coniferous_litter&&l<.1)return h.p_mushroom;if(n===h.moss&&l<.16)return h.p_fern}else if(d==="cherry"&&n===h.grass){if(l<.46+.24*Math.max(0,o))return l<.36?h.p_petals:h.p_grass;if(o<-.3&&l<.5)return h.p_grass2}else if(d==="meadow"&&n===h.grass){if(l<.22)return l<.12?h.p_grass2:h.p_grass;if(l<.3+.32*(.5+.5*o))return[h.p_rose,h.p_dandelion,h.p_tulip,h.p_viola][Math.floor(l*1e3)&3]}else if(d==="peaks"){if(n===h.grass&&l<.2)return l<.03?h.p_viola:h.p_grass;if(n===h.stone&&l<.01)return h.p_dry_shrub}else if(d==="badlands"){if(n===h.red_sand&&l<.012)return h.p_dry_shrub;if((n===h.grass||n===h.dry_dirt)&&l<.25)return h.p_dry_grass}else if(d==="arctic"&&n===h.snow){if(l<.008)return h.p_dry_shrub}else if(d==="deepdark"){if(n===h.moss&&l<.34)return l<.16?h.p_fern:l<.28?h.p_grass:h.p_petals;if((n===h.sculk||n===h.dark_prismarine||n===h.warped_nylium)&&l<.06)return h.p_mushroom}return-1}setQuality(t,e=!1){let n={low:{voxTreeMaxS:1,floraDensity:.45,aoStrength:.85,structMaxS:4},medium:{voxTreeMaxS:2,floraDensity:.75,aoStrength:1,structMaxS:8},high:{voxTreeMaxS:2,floraDensity:1,aoStrength:1,structMaxS:8},ultra:{voxTreeMaxS:2,floraDensity:1.2,aoStrength:1.08,structMaxS:8}},i=typeof t=="string"?n[t]||n.high:t||{};i.quality&&n[i.quality]&&Object.assign(i,n[i.quality]),i.voxTreeMaxS!=null&&(this.voxTreeMaxS=i.voxTreeMaxS),i.floraDensity!=null&&(this.floraDensity=i.floraDensity),i.aoStrength!=null&&(this.aoStrength=i.aoStrength),i.structMaxS!=null&&(this.structMaxS=i.structMaxS),this.pool&&this.pool.ok&&this.pool.setOptions({voxTreeMaxS:this.voxTreeMaxS,floraDensity:this.floraDensity,aoStrength:this.aoStrength,structMaxS:this.structMaxS}),e&&this.rebuildTiles()}rebuildTiles(){for(let t of this.tiles.values())this.disposeTile(t);this.tiles.clear(),this.inflight.clear(),this._uploadQueue.length=0}dispose(){this._preloadCb=null,this._uploadQueue.length=0;for(let t of this.tiles.values())this.disposeTile(t);if(this.tiles.clear(),this.backdropMesh&&(this.group.remove(this.backdropMesh),this.backdropMesh=null),this._roadMeshes){for(let t of this._roadMeshes)this.group.remove(t);this._roadMeshes.length=0}if(this._roadDisposables){for(let t of this._roadDisposables)t&&typeof t.dispose=="function"&&t.dispose();this._roadDisposables.length=0}}},Oe=class v{constructor(t=2048,e=!0){this._cap=t,this.p=new Float32Array(t*3),this.nm=new Int8Array(t*3),this.uv=new Float32Array(t*2),this.tl=new Uint8Array(t),this.c=new Uint8Array(t*3),this.ix=new Uint32Array((t>>2)*6),this.vCount=0,this.iCount=0,this.count=0,this.mnx=1e9,this.mny=1e9,this.mnz=1e9,this.mxx=-1e9,this.mxy=-1e9,this.mxz=-1e9,this.coolAO=e}reset(t=this.coolAO){this.vCount=0,this.iCount=0,this.count=0,this.mnx=1e9,this.mny=1e9,this.mnz=1e9,this.mxx=-1e9,this.mxy=-1e9,this.mxz=-1e9,this.coolAO=t}_grow(t,e){if(t>this._cap){let n=this._cap;for(;n<t;)n<<=1;let i=new Float32Array(n*3);i.set(this.p),this.p=i;let s=new Int8Array(n*3);s.set(this.nm),this.nm=s;let l=new Float32Array(n*2);l.set(this.uv),this.uv=l;let h=new Uint8Array(n);h.set(this.tl),this.tl=h;let d=new Uint8Array(n*3);d.set(this.c),this.c=d,this._cap=n}if(e>this.ix.length){let n=this.ix.length||3072;for(;n<e;)n<<=1;let i=new Uint32Array(n);i.set(this.ix),this.ix=i}}_v(t,e,n,i,s,l,h,d,o,r){let a=this.vCount++,c=a*3,u=a*2;this.p[c]=t,this.p[c+1]=e,this.p[c+2]=n,this.nm[c]=Math.round(i*127),this.nm[c+1]=Math.round(s*127),this.nm[c+2]=Math.round(l*127),this.uv[u]=h,this.uv[u+1]=d,this.tl[a]=o;let f=r>1?1:r<0?0:r;if(this.coolAO&&f<.92){let m=(.92-f)*.11;this.c[c]=f*(1-m*.65)*255+.5|0,this.c[c+1]=f*(1-m*.22)*255+.5|0,this.c[c+2]=Math.min(1,f*(1+m*.55))*255+.5|0}else{let m=f*255+.5|0;this.c[c]=m,this.c[c+1]=m,this.c[c+2]=m}t<this.mnx&&(this.mnx=t),t>this.mxx&&(this.mxx=t),e<this.mny&&(this.mny=e),e>this.mxy&&(this.mxy=e),n<this.mnz&&(this.mnz=n),n>this.mxz&&(this.mxz=n)}_q(t){let e=this.count*4,n=this.iCount,i=this.ix;t?(i[n]=e+1,i[n+1]=e+2,i[n+2]=e+3,i[n+3]=e+1,i[n+4]=e+3,i[n+5]=e):(i[n]=e,i[n+1]=e+1,i[n+2]=e+2,i[n+3]=e,i[n+4]=e+2,i[n+5]=e+3),this.iCount=n+6,this.count++}top(t,e,n,i,s,l,h,d,o,r,a,c){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let u=n-t,f=i-e;this._v(t,s,e,0,1,0,a,c,l,h),this._v(t,s,i,0,1,0,a,c+f,l,r),this._v(n,s,i,0,1,0,a+u,c+f,l,o),this._v(n,s,e,0,1,0,a+u,c,l,d),this._q(h+o<r+d)}flat(t,e,n,i,s){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,s,e,0,1,0,0,0,0,1),this._v(t,s,i,0,1,0,0,0,0,1),this._v(n,s,i,0,1,0,0,0,0,1),this._v(n,s,e,0,1,0,0,0,0,1),this._q(!1)}topH(t,e,n,i,s,l,h,d,o,r,a){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let c=n-t,u=i-e,f=(s+d-(l+h))/(2*c),m=(s+l-(d+h))/(2*u),p=Math.hypot(f,1,m),g=f/p,_=1/p,x=m/p;this._v(t,s,e,g,_,x,r,a,o,1),this._v(t,d,i,g,_,x,r,a+u,o,1),this._v(n,h,i,g,_,x,r+c,a+u,o,1),this._v(n,l,e,g,_,x,r+c,a,o,1),this._q(!1)}side(t,e,n,i,s,l,h,d,o,r,a,c=o,u=1,f=1,m=o){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),t===0?(this._v(i,l,n,1,0,0,a,l,d,c),this._v(i,h,n,1,0,0,a,h,d,u),this._v(i,h,s,1,0,0,a+(s-n),h,d,f),this._v(i,l,s,1,0,0,a+(s-n),l,d,m)):t===1?(this._v(e,l,s,-1,0,0,a+(s-n),l,d,c),this._v(e,h,s,-1,0,0,a+(s-n),h,d,u),this._v(e,h,n,-1,0,0,a,h,d,f),this._v(e,l,n,-1,0,0,a,l,d,m)):t===2?(this._v(i,l,s,0,0,1,r+(i-e),l,d,c),this._v(i,h,s,0,0,1,r+(i-e),h,d,u),this._v(e,h,s,0,0,1,r,h,d,f),this._v(e,l,s,0,0,1,r,l,d,m)):(this._v(e,l,n,0,0,-1,r,l,d,c),this._v(e,h,n,0,0,-1,r,h,d,u),this._v(i,h,n,0,0,-1,r+(i-e),h,d,f),this._v(i,l,n,0,0,-1,r+(i-e),l,d,m)),this._q(c+f<u+m)}cube(t,e,n,i,s,l,h,d){let o=e,r=e+1,a=i,c=i+1,u=n,f=n+1,m=h+e,p=d+i;t<4?this.side(t,o,a,r,c,u,f,s,l,m,p,l,l,l,l):t===4?this.top(o,a,r,c,f,s,l,l,l,l,m,p):this.bottom(o,a,r,c,u,s,l*.8,m,p)}cubeAO(t,e,n,i,s,l,h,d,o,r,a){let c=e,u=e+1,f=i,m=i+1,p=n,g=n+1,_=r+e,x=a+i;t<4?this.side(t,c,f,u,m,p,g,s,l,_,x,l,h,d,o):t===4?this.top(c,f,u,m,g,s,l,o,d,h,_,x):this.bottom(c,f,u,m,p,s,l,_,x,l,h,d,o)}bottom(t,e,n,i,s,l,h,d,o,r=h,a=h,c=h,u=h){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,s,e,0,-1,0,d,o,l,r),this._v(n,s,e,0,-1,0,d+(n-t),o,l,a),this._v(n,s,i,0,-1,0,d+(n-t),o+(i-e),l,c),this._v(t,s,i,0,-1,0,d,o+(i-e),l,u),this._q(r+c<a+u)}box(t,e,n,i,s,l,h,d,o,r){let a=o+t,c=r+n;this.top(t,n,i,l,s,h,d,d,d,d,a,c),this.bottom(t,n,i,l,e,h,d*.72,a,c);for(let u=0;u<4;u++){let f=u<2?d*.87:d*.92;this.side(u,t,n,i,l,e,s,h,f*.9,a,c,f*.9,f,f,f*.9)}}boxNoBottom(t,e,n,i,s,l,h,d,o,r){let a=o+t,c=r+n;this.top(t,n,i,l,s,h,d,d,d,d,a,c);for(let u=0;u<4;u++){let f=u<2?d*.87:d*.92;this.side(u,t,n,i,l,e,s,h,f*.9,a,c,f*.9,f,f,f*.9)}}cross(t,e,n,i,s){(this.vCount+8>this._cap||this.iCount+12>this.ix.length)&&this._grow(this.vCount+8,this.iCount+12);let l=.45,h=1,d=s*Math.PI,o=Math.cos(d)*l,r=Math.sin(d)*l;this._v(t-o,e,n-r,0,1,0,0,0,i,.82),this._v(t-o,e+h,n-r,0,1,0,0,.999,i,1),this._v(t+o,e+h,n+r,0,1,0,.999,.999,i,1),this._v(t+o,e,n+r,0,1,0,.999,0,i,.82),this._q(!1),this._v(t+r,e,n-o,0,1,0,0,0,i,.82),this._v(t+r,e+h,n-o,0,1,0,0,.999,i,1),this._v(t-r,e+h,n+o,0,1,0,.999,.999,i,1),this._v(t-r,e,n+o,0,1,0,.999,0,i,.82),this._q(!1)}arrays(){let t=this.vCount,e=this.iCount,n=t>65535?this.ix.slice(0,e):new Uint16Array(this.ix.subarray(0,e));return{p:this.p.slice(0,t*3),nm:this.nm.slice(0,t*3),uv:this.uv.slice(0,t*2),tl:this.tl.slice(0,t),c:this.c.slice(0,t*3),ix:n,bs:[(this.mnx+this.mxx)*.5,(this.mny+this.mxy)*.5,(this.mnz+this.mxz)*.5,.5*Math.hypot(this.mxx-this.mnx,this.mxy-this.mny,this.mxz-this.mnz)]}}static toGeometry(t){let e=new le;return e.setAttribute("position",new Ft(t.p,3)),e.setAttribute("normal",new Ft(t.nm,3,!0)),e.setAttribute("uv",new Ft(t.uv,2)),e.setAttribute("tl",new Ft(t.tl,1,!1)),e.setAttribute("color",new Ft(t.c,3,!0)),e.setIndex(new Ft(t.ix,1)),e.boundingSphere=new en(new P(t.bs[0],t.bs[1],t.bs[2]),t.bs[3]),e}build(){return v.toGeometry(this.arrays())}};var an=null,Zn=0,$n=[];function qs(v,t){!v||!t||(typeof v.setQuality=="function"?(t.quality&&v.setQuality(t.quality),(t.floraDensity!=null||t.aoStrength!=null||t.structMaxS!=null||t.voxTreeMaxS!=null)&&v.setQuality(t)):t.voxTreeMaxS!=null&&(v.voxTreeMaxS=t.voxTreeMaxS))}self.onmessage=v=>{let t=v.data;try{if(t.type==="init"){Zn=t.gen,an=new Yn(t.biome,t.track,t.A,{}),qs(an,t.opts);return}if(t.type==="opts"){t.gen===Zn&&an&&qs(an,t.opts);return}if(t.type==="job"){if(t.gen!==Zn||!an){self.postMessage({type:"tile",gen:t.gen,key:t.key,ox:t.ox,oz:t.oz,S:t.S,parts:[]});return}let e=an.buildTileData(t.ox,t.oz,t.S);$n.length=0;for(let n=0;n<e.length;n++){let i=e[n].a;$n.push(i.p.buffer,i.nm.buffer,i.uv.buffer,i.tl.buffer,i.c.buffer,i.ix.buffer)}self.postMessage({type:"tile",gen:Zn,key:t.key,ox:t.ox,oz:t.oz,S:t.S,parts:e},$n),$n.length=0}}catch(e){self.postMessage({type:"error",msg:String(e&&e.stack||e)})}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
