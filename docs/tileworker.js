(()=>{var Ys="169";var Sn=0,Zs=1,Ki=2;var hs=1;var us=100;var fs=204,ds=205;var ps=0,ms=1,gs=2,jn=3,_s=4,vs=5,xs=6,ys=7,cr=0;var $s=300;var Qn=1e3,cn=1001,bs=1002;var si=1006;var ji=1008;var Js=1009;var hr=1015;var Ks=1023;var ti=2300,Li=2301,ui=2302,Ms=2400,ws=2401,Ss=2402;var ur=0;var Qi="",_e="srgb",ts="srgb-linear",fr="display-p3",js="display-p3-linear",Di="linear",Ts="srgb",Es="rec709",As="p3";var Je=7680;var Rs=519;var Cs=35044;var Dn=2e3,Ps=2001,un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,c=n.length;s<c;s++)n[s].call(this,t);t.target=null}}},ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pl=Math.PI/180,kl=180/Math.PI;function Rn(){let S=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ee[S&255]+ee[S>>8&255]+ee[S>>16&255]+ee[S>>24&255]+"-"+ee[t&255]+ee[t>>8&255]+"-"+ee[t>>16&15|64]+ee[t>>24&255]+"-"+ee[e&63|128]+ee[e>>8&255]+"-"+ee[e>>16&255]+ee[e>>24&255]+ee[i&255]+ee[i>>8&255]+ee[i>>16&255]+ee[i>>24&255]).toLowerCase()}function re(S,t,e){return Math.max(t,Math.min(e,S))}function dr(S,t){return(S%t+t)%t}function fi(S,t,e){return(1-e)*S+e*t}function vn(S,t){switch(t.constructor){case Float32Array:return S;case Uint32Array:return S/4294967295;case Uint16Array:return S/65535;case Uint8Array:return S/255;case Int32Array:return Math.max(S/2147483647,-1);case Int16Array:return Math.max(S/32767,-1);case Int8Array:return Math.max(S/127,-1);default:throw new Error("Invalid component type.")}}function ie(S,t){switch(t.constructor){case Float32Array:return S;case Uint32Array:return Math.round(S*4294967295);case Uint16Array:return Math.round(S*65535);case Uint8Array:return Math.round(S*255);case Int32Array:return Math.round(S*2147483647);case Int16Array:return Math.round(S*32767);case Int8Array:return Math.round(S*127);default:throw new Error("Invalid component type.")}}var te=class S{constructor(t=0,e=0){S.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,c=this.y-t.y;return this.x=s*i-c*n+t.x,this.y=s*n+c*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class S{constructor(t,e,i,n,s,c,a,p,r){S.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,c,a,p,r)}set(t,e,i,n,s,c,a,p,r){let o=this.elements;return o[0]=t,o[1]=n,o[2]=a,o[3]=e,o[4]=s,o[5]=p,o[6]=i,o[7]=c,o[8]=r,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,c=i[0],a=i[3],p=i[6],r=i[1],o=i[4],h=i[7],l=i[2],u=i[5],f=i[8],d=n[0],m=n[3],g=n[6],_=n[1],v=n[4],x=n[7],y=n[2],b=n[5],M=n[8];return s[0]=c*d+a*_+p*y,s[3]=c*m+a*v+p*b,s[6]=c*g+a*x+p*M,s[1]=r*d+o*_+h*y,s[4]=r*m+o*v+h*b,s[7]=r*g+o*x+h*M,s[2]=l*d+u*_+f*y,s[5]=l*m+u*v+f*b,s[8]=l*g+u*x+f*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],c=t[4],a=t[5],p=t[6],r=t[7],o=t[8];return e*c*o-e*a*r-i*s*o+i*a*p+n*s*r-n*c*p}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],c=t[4],a=t[5],p=t[6],r=t[7],o=t[8],h=o*c-a*r,l=a*p-o*s,u=r*s-c*p,f=e*h+i*l+n*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let d=1/f;return t[0]=h*d,t[1]=(n*r-o*i)*d,t[2]=(a*i-n*c)*d,t[3]=l*d,t[4]=(o*e-n*p)*d,t[5]=(n*s-a*e)*d,t[6]=u*d,t[7]=(i*p-r*e)*d,t[8]=(c*e-i*s)*d,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,c,a){let p=Math.cos(s),r=Math.sin(s);return this.set(i*p,i*r,-i*(p*c+r*a)+c+t,-n*r,n*p,-n*(-r*c+p*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(di.makeScale(t,e)),this}rotate(t){return this.premultiply(di.makeRotation(-t)),this}translate(t,e){return this.premultiply(di.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},di=new Bt;function pr(S){for(let t=S.length-1;t>=0;--t)if(S[t]>=65535)return!0;return!1}function ks(S){return document.createElementNS("http://www.w3.org/1999/xhtml",S)}var Is=new Bt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ls=new Bt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),xn={[ts]:{transfer:Di,primaries:Es,luminanceCoefficients:[.2126,.7152,.0722],toReference:S=>S,fromReference:S=>S},[_e]:{transfer:Ts,primaries:Es,luminanceCoefficients:[.2126,.7152,.0722],toReference:S=>S.convertSRGBToLinear(),fromReference:S=>S.convertLinearToSRGB()},[js]:{transfer:Di,primaries:As,luminanceCoefficients:[.2289,.6917,.0793],toReference:S=>S.applyMatrix3(Ls),fromReference:S=>S.applyMatrix3(Is)},[fr]:{transfer:Ts,primaries:As,luminanceCoefficients:[.2289,.6917,.0793],toReference:S=>S.convertSRGBToLinear().applyMatrix3(Ls),fromReference:S=>S.applyMatrix3(Is).convertLinearToSRGB()}},mr=new Set([ts,js]),fe={enabled:!0,_workingColorSpace:ts,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(S){if(!mr.has(S))throw new Error(`Unsupported working color space, "${S}".`);this._workingColorSpace=S},convert:function(S,t,e){if(this.enabled===!1||t===e||!t||!e)return S;let i=xn[t].toReference,n=xn[e].fromReference;return n(i(S))},fromWorkingColorSpace:function(S,t){return this.convert(S,this._workingColorSpace,t)},toWorkingColorSpace:function(S,t){return this.convert(S,t,this._workingColorSpace)},getPrimaries:function(S){return xn[S].primaries},getTransfer:function(S){return S===Qi?Di:xn[S].transfer},getLuminanceCoefficients:function(S,t=this._workingColorSpace){return S.fromArray(xn[t].luminanceCoefficients)}};function hn(S){return S<.04045?S*.0773993808:Math.pow(S*.9478672986+.0521327014,2.4)}function pi(S){return S<.0031308?S*12.92:1.055*Math.pow(S,.41666)-.055}var Ke,Ui=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ke===void 0&&(Ke=ks("canvas")),Ke.width=t.width,Ke.height=t.height;let i=Ke.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ke}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let c=0;c<s.length;c++)s[c]=hn(s[c]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(hn(e[i]/255)*255):e[i]=hn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gr=0,Ni=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gr++}),this.uuid=Rn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let c=0,a=n.length;c<a;c++)n[c].isDataTexture?s.push(mi(n[c].image)):s.push(mi(n[c]))}else s=mi(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function mi(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap?Ui.getDataURL(S):S.data?{data:Array.from(S.data),width:S.width,height:S.height,type:S.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _r=0,fn=class S extends un{constructor(t=S.DEFAULT_IMAGE,e=S.DEFAULT_MAPPING,i=cn,n=cn,s=si,c=ji,a=Ks,p=Js,r=S.DEFAULT_ANISOTROPY,o=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_r++}),this.uuid=Rn(),this.name="",this.source=new Ni(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=c,this.anisotropy=r,this.format=a,this.internalFormat=null,this.type=p,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=o,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$s)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qn:t.x=t.x-Math.floor(t.x);break;case cn:t.x=t.x<0?0:1;break;case bs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qn:t.y=t.y-Math.floor(t.y);break;case cn:t.y=t.y<0?0:1;break;case bs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=$s;fn.DEFAULT_ANISOTROPY=1;var Tn=class S{constructor(t=0,e=0,i=0,n=1){S.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,c=t.elements;return this.x=c[0]*e+c[4]*i+c[8]*n+c[12]*s,this.y=c[1]*e+c[5]*i+c[9]*n+c[13]*s,this.z=c[2]*e+c[6]*i+c[10]*n+c[14]*s,this.w=c[3]*e+c[7]*i+c[11]*n+c[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,p=t.elements,r=p[0],o=p[4],h=p[8],l=p[1],u=p[5],f=p[9],d=p[2],m=p[6],g=p[10];if(Math.abs(o-l)<.01&&Math.abs(h-d)<.01&&Math.abs(f-m)<.01){if(Math.abs(o+l)<.1&&Math.abs(h+d)<.1&&Math.abs(f+m)<.1&&Math.abs(r+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(r+1)/2,x=(u+1)/2,y=(g+1)/2,b=(o+l)/4,M=(h+d)/4,w=(f+m)/4;return v>x&&v>y?v<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(v),n=b/i,s=M/i):x>y?x<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(x),i=b/n,s=w/n):y<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(y),i=M/s,n=w/s),this.set(i,n,s,e),this}let _=Math.sqrt((m-f)*(m-f)+(h-d)*(h-d)+(l-o)*(l-o));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(h-d)/_,this.z=(l-o)/_,this.w=Math.acos((r+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Ne=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,c,a){let p=i[n+0],r=i[n+1],o=i[n+2],h=i[n+3],l=s[c+0],u=s[c+1],f=s[c+2],d=s[c+3];if(a===0){t[e+0]=p,t[e+1]=r,t[e+2]=o,t[e+3]=h;return}if(a===1){t[e+0]=l,t[e+1]=u,t[e+2]=f,t[e+3]=d;return}if(h!==d||p!==l||r!==u||o!==f){let m=1-a,g=p*l+r*u+o*f+h*d,_=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let y=Math.sqrt(v),b=Math.atan2(y,g*_);m=Math.sin(m*b)/y,a=Math.sin(a*b)/y}let x=a*_;if(p=p*m+l*x,r=r*m+u*x,o=o*m+f*x,h=h*m+d*x,m===1-a){let y=1/Math.sqrt(p*p+r*r+o*o+h*h);p*=y,r*=y,o*=y,h*=y}}t[e]=p,t[e+1]=r,t[e+2]=o,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,n,s,c){let a=i[n],p=i[n+1],r=i[n+2],o=i[n+3],h=s[c],l=s[c+1],u=s[c+2],f=s[c+3];return t[e]=a*f+o*h+p*u-r*l,t[e+1]=p*f+o*l+r*h-a*u,t[e+2]=r*f+o*u+a*l-p*h,t[e+3]=o*f-a*h-p*l-r*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,c=t._order,a=Math.cos,p=Math.sin,r=a(i/2),o=a(n/2),h=a(s/2),l=p(i/2),u=p(n/2),f=p(s/2);switch(c){case"XYZ":this._x=l*o*h+r*u*f,this._y=r*u*h-l*o*f,this._z=r*o*f+l*u*h,this._w=r*o*h-l*u*f;break;case"YXZ":this._x=l*o*h+r*u*f,this._y=r*u*h-l*o*f,this._z=r*o*f-l*u*h,this._w=r*o*h+l*u*f;break;case"ZXY":this._x=l*o*h-r*u*f,this._y=r*u*h+l*o*f,this._z=r*o*f+l*u*h,this._w=r*o*h-l*u*f;break;case"ZYX":this._x=l*o*h-r*u*f,this._y=r*u*h+l*o*f,this._z=r*o*f-l*u*h,this._w=r*o*h+l*u*f;break;case"YZX":this._x=l*o*h+r*u*f,this._y=r*u*h+l*o*f,this._z=r*o*f-l*u*h,this._w=r*o*h-l*u*f;break;case"XZY":this._x=l*o*h-r*u*f,this._y=r*u*h-l*o*f,this._z=r*o*f+l*u*h,this._w=r*o*h+l*u*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],c=e[1],a=e[5],p=e[9],r=e[2],o=e[6],h=e[10],l=i+a+h;if(l>0){let u=.5/Math.sqrt(l+1);this._w=.25/u,this._x=(o-p)*u,this._y=(s-r)*u,this._z=(c-n)*u}else if(i>a&&i>h){let u=2*Math.sqrt(1+i-a-h);this._w=(o-p)/u,this._x=.25*u,this._y=(n+c)/u,this._z=(s+r)/u}else if(a>h){let u=2*Math.sqrt(1+a-i-h);this._w=(s-r)/u,this._x=(n+c)/u,this._y=.25*u,this._z=(p+o)/u}else{let u=2*Math.sqrt(1+h-i-a);this._w=(c-n)/u,this._x=(s+r)/u,this._y=(p+o)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,c=t._w,a=e._x,p=e._y,r=e._z,o=e._w;return this._x=i*o+c*a+n*r-s*p,this._y=n*o+c*p+s*a-i*r,this._z=s*o+c*r+i*p-n*a,this._w=c*o-i*a-n*p-s*r,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,s=this._z,c=this._w,a=c*t._w+i*t._x+n*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=c,this._x=i,this._y=n,this._z=s,this;let p=1-a*a;if(p<=Number.EPSILON){let u=1-e;return this._w=u*c+e*this._w,this._x=u*i+e*this._x,this._y=u*n+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}let r=Math.sqrt(p),o=Math.atan2(r,a),h=Math.sin((1-e)*o)/r,l=Math.sin(e*o)/r;return this._w=c*h+this._w*l,this._x=i*h+this._x*l,this._y=n*h+this._y*l,this._z=s*h+this._z*l,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class S{constructor(t=0,e=0,i=0){S.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ds.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ds.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,c=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*c,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*c,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*c,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,c=t.y,a=t.z,p=t.w,r=2*(c*n-a*i),o=2*(a*e-s*n),h=2*(s*i-c*e);return this.x=e+p*r+c*h-a*o,this.y=i+p*o+a*r-s*h,this.z=n+p*h+s*o-c*r,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,c=e.x,a=e.y,p=e.z;return this.x=n*p-s*a,this.y=s*c-i*p,this.z=i*a-n*c,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return gi.copy(this).projectOnVector(t),this.sub(gi)}reflect(t){return this.sub(gi.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gi=new W,Ds=new Ne,Xe=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(de.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(de.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=de.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let c=0,a=s.count;c<a;c++)t.isMesh===!0?t.getVertexPosition(c,de):de.fromBufferAttribute(s,c),de.applyMatrix4(t.matrixWorld),this.expandByPoint(de);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Un.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Un.copy(i.boundingBox)),Un.applyMatrix4(t.matrixWorld),this.union(Un)}let n=t.children;for(let s=0,c=n.length;s<c;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,de),de.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yn),Nn.subVectors(this.max,yn),je.subVectors(t.a,yn),Qe.subVectors(t.b,yn),tn.subVectors(t.c,yn),ke.subVectors(Qe,je),Ie.subVectors(tn,Qe),ze.subVectors(je,tn);let e=[0,-ke.z,ke.y,0,-Ie.z,Ie.y,0,-ze.z,ze.y,ke.z,0,-ke.x,Ie.z,0,-Ie.x,ze.z,0,-ze.x,-ke.y,ke.x,0,-Ie.y,Ie.x,0,-ze.y,ze.x,0];return!_i(e,je,Qe,tn,Nn)||(e=[1,0,0,0,1,0,0,0,1],!_i(e,je,Qe,tn,Nn))?!1:(Fn.crossVectors(ke,Ie),e=[Fn.x,Fn.y,Fn.z],_i(e,je,Qe,tn,Nn))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,de).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(de).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Me[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Me[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Me[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Me[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Me[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Me[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Me[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Me[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Me),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Me=[new W,new W,new W,new W,new W,new W,new W,new W],de=new W,Un=new Xe,je=new W,Qe=new W,tn=new W,ke=new W,Ie=new W,ze=new W,yn=new W,Nn=new W,Fn=new W,He=new W;function _i(S,t,e,i,n){for(let s=0,c=S.length-3;s<=c;s+=3){He.fromArray(S,s);let a=n.x*Math.abs(He.x)+n.y*Math.abs(He.y)+n.z*Math.abs(He.z),p=t.dot(He),r=e.dot(He),o=i.dot(He);if(Math.max(-Math.max(p,r,o),Math.min(p,r,o))>a)return!1}return!0}var vr=new Xe,bn=new W,vi=new W,dn=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):vr.setFromPoints(t).getCenter(i);let n=0;for(let s=0,c=t.length;s<c;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bn.subVectors(t,this.center);let e=bn.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(bn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vi.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bn.copy(t.center).add(vi)),this.expandByPoint(bn.copy(t.center).sub(vi))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},we=new W,xi=new W,Bn=new W,Le=new W,yi=new W,On=new W,bi=new W,Fi=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,we)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=we.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(we.copy(this.origin).addScaledVector(this.direction,e),we.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){xi.copy(t).add(e).multiplyScalar(.5),Bn.copy(e).sub(t).normalize(),Le.copy(this.origin).sub(xi);let s=t.distanceTo(e)*.5,c=-this.direction.dot(Bn),a=Le.dot(this.direction),p=-Le.dot(Bn),r=Le.lengthSq(),o=Math.abs(1-c*c),h,l,u,f;if(o>0)if(h=c*p-a,l=c*a-p,f=s*o,h>=0)if(l>=-f)if(l<=f){let d=1/o;h*=d,l*=d,u=h*(h+c*l+2*a)+l*(c*h+l+2*p)+r}else l=s,h=Math.max(0,-(c*l+a)),u=-h*h+l*(l+2*p)+r;else l=-s,h=Math.max(0,-(c*l+a)),u=-h*h+l*(l+2*p)+r;else l<=-f?(h=Math.max(0,-(-c*s+a)),l=h>0?-s:Math.min(Math.max(-s,-p),s),u=-h*h+l*(l+2*p)+r):l<=f?(h=0,l=Math.min(Math.max(-s,-p),s),u=l*(l+2*p)+r):(h=Math.max(0,-(c*s+a)),l=h>0?s:Math.min(Math.max(-s,-p),s),u=-h*h+l*(l+2*p)+r);else l=c>0?-s:s,h=Math.max(0,-(c*l+a)),u=-h*h+l*(l+2*p)+r;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(xi).addScaledVector(Bn,l),u}intersectSphere(t,e){we.subVectors(t.center,this.origin);let i=we.dot(this.direction),n=we.dot(we)-i*i,s=t.radius*t.radius;if(n>s)return null;let c=Math.sqrt(s-n),a=i-c,p=i+c;return p<0?null:a<0?this.at(p,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,c,a,p,r=1/this.direction.x,o=1/this.direction.y,h=1/this.direction.z,l=this.origin;return r>=0?(i=(t.min.x-l.x)*r,n=(t.max.x-l.x)*r):(i=(t.max.x-l.x)*r,n=(t.min.x-l.x)*r),o>=0?(s=(t.min.y-l.y)*o,c=(t.max.y-l.y)*o):(s=(t.max.y-l.y)*o,c=(t.min.y-l.y)*o),i>c||s>n||((s>i||isNaN(i))&&(i=s),(c<n||isNaN(n))&&(n=c),h>=0?(a=(t.min.z-l.z)*h,p=(t.max.z-l.z)*h):(a=(t.max.z-l.z)*h,p=(t.min.z-l.z)*h),i>p||a>n)||((a>i||i!==i)&&(i=a),(p<n||n!==n)&&(n=p),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,we)!==null}intersectTriangle(t,e,i,n,s){yi.subVectors(e,t),On.subVectors(i,t),bi.crossVectors(yi,On);let c=this.direction.dot(bi),a;if(c>0){if(n)return null;a=1}else if(c<0)a=-1,c=-c;else return null;Le.subVectors(this.origin,t);let p=a*this.direction.dot(On.crossVectors(Le,On));if(p<0)return null;let r=a*this.direction.dot(yi.cross(Le));if(r<0||p+r>c)return null;let o=-a*Le.dot(bi);return o<0?null:this.at(o/c,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class S{constructor(t,e,i,n,s,c,a,p,r,o,h,l,u,f,d,m){S.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,c,a,p,r,o,h,l,u,f,d,m)}set(t,e,i,n,s,c,a,p,r,o,h,l,u,f,d,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=s,g[5]=c,g[9]=a,g[13]=p,g[2]=r,g[6]=o,g[10]=h,g[14]=l,g[3]=u,g[7]=f,g[11]=d,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new S().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/en.setFromMatrixColumn(t,0).length(),s=1/en.setFromMatrixColumn(t,1).length(),c=1/en.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*c,e[9]=i[9]*c,e[10]=i[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,c=Math.cos(i),a=Math.sin(i),p=Math.cos(n),r=Math.sin(n),o=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let l=c*o,u=c*h,f=a*o,d=a*h;e[0]=p*o,e[4]=-p*h,e[8]=r,e[1]=u+f*r,e[5]=l-d*r,e[9]=-a*p,e[2]=d-l*r,e[6]=f+u*r,e[10]=c*p}else if(t.order==="YXZ"){let l=p*o,u=p*h,f=r*o,d=r*h;e[0]=l+d*a,e[4]=f*a-u,e[8]=c*r,e[1]=c*h,e[5]=c*o,e[9]=-a,e[2]=u*a-f,e[6]=d+l*a,e[10]=c*p}else if(t.order==="ZXY"){let l=p*o,u=p*h,f=r*o,d=r*h;e[0]=l-d*a,e[4]=-c*h,e[8]=f+u*a,e[1]=u+f*a,e[5]=c*o,e[9]=d-l*a,e[2]=-c*r,e[6]=a,e[10]=c*p}else if(t.order==="ZYX"){let l=c*o,u=c*h,f=a*o,d=a*h;e[0]=p*o,e[4]=f*r-u,e[8]=l*r+d,e[1]=p*h,e[5]=d*r+l,e[9]=u*r-f,e[2]=-r,e[6]=a*p,e[10]=c*p}else if(t.order==="YZX"){let l=c*p,u=c*r,f=a*p,d=a*r;e[0]=p*o,e[4]=d-l*h,e[8]=f*h+u,e[1]=h,e[5]=c*o,e[9]=-a*o,e[2]=-r*o,e[6]=u*h+f,e[10]=l-d*h}else if(t.order==="XZY"){let l=c*p,u=c*r,f=a*p,d=a*r;e[0]=p*o,e[4]=-h,e[8]=r*o,e[1]=l*h+d,e[5]=c*o,e[9]=u*h-f,e[2]=f*h-u,e[6]=a*o,e[10]=d*h+l}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xr,t,yr)}lookAt(t,e,i){let n=this.elements;return oe.subVectors(t,e),oe.lengthSq()===0&&(oe.z=1),oe.normalize(),De.crossVectors(i,oe),De.lengthSq()===0&&(Math.abs(i.z)===1?oe.x+=1e-4:oe.z+=1e-4,oe.normalize(),De.crossVectors(i,oe)),De.normalize(),zn.crossVectors(oe,De),n[0]=De.x,n[4]=zn.x,n[8]=oe.x,n[1]=De.y,n[5]=zn.y,n[9]=oe.y,n[2]=De.z,n[6]=zn.z,n[10]=oe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,c=i[0],a=i[4],p=i[8],r=i[12],o=i[1],h=i[5],l=i[9],u=i[13],f=i[2],d=i[6],m=i[10],g=i[14],_=i[3],v=i[7],x=i[11],y=i[15],b=n[0],M=n[4],w=n[8],T=n[12],C=n[1],E=n[5],A=n[9],P=n[13],R=n[2],D=n[6],Z=n[10],tt=n[14],j=n[3],_t=n[7],yt=n[11],rt=n[15];return s[0]=c*b+a*C+p*R+r*j,s[4]=c*M+a*E+p*D+r*_t,s[8]=c*w+a*A+p*Z+r*yt,s[12]=c*T+a*P+p*tt+r*rt,s[1]=o*b+h*C+l*R+u*j,s[5]=o*M+h*E+l*D+u*_t,s[9]=o*w+h*A+l*Z+u*yt,s[13]=o*T+h*P+l*tt+u*rt,s[2]=f*b+d*C+m*R+g*j,s[6]=f*M+d*E+m*D+g*_t,s[10]=f*w+d*A+m*Z+g*yt,s[14]=f*T+d*P+m*tt+g*rt,s[3]=_*b+v*C+x*R+y*j,s[7]=_*M+v*E+x*D+y*_t,s[11]=_*w+v*A+x*Z+y*yt,s[15]=_*T+v*P+x*tt+y*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],c=t[1],a=t[5],p=t[9],r=t[13],o=t[2],h=t[6],l=t[10],u=t[14],f=t[3],d=t[7],m=t[11],g=t[15];return f*(+s*p*h-n*r*h-s*a*l+i*r*l+n*a*u-i*p*u)+d*(+e*p*u-e*r*l+s*c*l-n*c*u+n*r*o-s*p*o)+m*(+e*r*h-e*a*u-s*c*h+i*c*u+s*a*o-i*r*o)+g*(-n*a*o-e*p*h+e*a*l+n*c*h-i*c*l+i*p*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],c=t[4],a=t[5],p=t[6],r=t[7],o=t[8],h=t[9],l=t[10],u=t[11],f=t[12],d=t[13],m=t[14],g=t[15],_=h*m*r-d*l*r+d*p*u-a*m*u-h*p*g+a*l*g,v=f*l*r-o*m*r-f*p*u+c*m*u+o*p*g-c*l*g,x=o*d*r-f*h*r+f*a*u-c*d*u-o*a*g+c*h*g,y=f*h*p-o*d*p-f*a*l+c*d*l+o*a*m-c*h*m,b=e*_+i*v+n*x+s*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/b;return t[0]=_*M,t[1]=(d*l*s-h*m*s-d*n*u+i*m*u+h*n*g-i*l*g)*M,t[2]=(a*m*s-d*p*s+d*n*r-i*m*r-a*n*g+i*p*g)*M,t[3]=(h*p*s-a*l*s-h*n*r+i*l*r+a*n*u-i*p*u)*M,t[4]=v*M,t[5]=(o*m*s-f*l*s+f*n*u-e*m*u-o*n*g+e*l*g)*M,t[6]=(f*p*s-c*m*s-f*n*r+e*m*r+c*n*g-e*p*g)*M,t[7]=(c*l*s-o*p*s+o*n*r-e*l*r-c*n*u+e*p*u)*M,t[8]=x*M,t[9]=(f*h*s-o*d*s-f*i*u+e*d*u+o*i*g-e*h*g)*M,t[10]=(c*d*s-f*a*s+f*i*r-e*d*r-c*i*g+e*a*g)*M,t[11]=(o*a*s-c*h*s-o*i*r+e*h*r+c*i*u-e*a*u)*M,t[12]=y*M,t[13]=(o*d*n-f*h*n+f*i*l-e*d*l-o*i*m+e*h*m)*M,t[14]=(f*a*n-c*d*n-f*i*p+e*d*p+c*i*m-e*a*m)*M,t[15]=(c*h*n-o*a*n+o*i*p-e*h*p-c*i*l+e*a*l)*M,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,c=t.x,a=t.y,p=t.z,r=s*c,o=s*a;return this.set(r*c+i,r*a-n*p,r*p+n*a,0,r*a+n*p,o*a+i,o*p-n*c,0,r*p-n*a,o*p+n*c,s*p*p+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,c){return this.set(1,i,s,0,t,1,c,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,c=e._y,a=e._z,p=e._w,r=s+s,o=c+c,h=a+a,l=s*r,u=s*o,f=s*h,d=c*o,m=c*h,g=a*h,_=p*r,v=p*o,x=p*h,y=i.x,b=i.y,M=i.z;return n[0]=(1-(d+g))*y,n[1]=(u+x)*y,n[2]=(f-v)*y,n[3]=0,n[4]=(u-x)*b,n[5]=(1-(l+g))*b,n[6]=(m+_)*b,n[7]=0,n[8]=(f+v)*M,n[9]=(m-_)*M,n[10]=(1-(l+d))*M,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,s=en.set(n[0],n[1],n[2]).length(),c=en.set(n[4],n[5],n[6]).length(),a=en.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],pe.copy(this);let r=1/s,o=1/c,h=1/a;return pe.elements[0]*=r,pe.elements[1]*=r,pe.elements[2]*=r,pe.elements[4]*=o,pe.elements[5]*=o,pe.elements[6]*=o,pe.elements[8]*=h,pe.elements[9]*=h,pe.elements[10]*=h,e.setFromRotationMatrix(pe),i.x=s,i.y=c,i.z=a,this}makePerspective(t,e,i,n,s,c,a=Dn){let p=this.elements,r=2*s/(e-t),o=2*s/(i-n),h=(e+t)/(e-t),l=(i+n)/(i-n),u,f;if(a===Dn)u=-(c+s)/(c-s),f=-2*c*s/(c-s);else if(a===Ps)u=-c/(c-s),f=-c*s/(c-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return p[0]=r,p[4]=0,p[8]=h,p[12]=0,p[1]=0,p[5]=o,p[9]=l,p[13]=0,p[2]=0,p[6]=0,p[10]=u,p[14]=f,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,e,i,n,s,c,a=Dn){let p=this.elements,r=1/(e-t),o=1/(i-n),h=1/(c-s),l=(e+t)*r,u=(i+n)*o,f,d;if(a===Dn)f=(c+s)*h,d=-2*h;else if(a===Ps)f=s*h,d=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return p[0]=2*r,p[4]=0,p[8]=0,p[12]=-l,p[1]=0,p[5]=2*o,p[9]=0,p[13]=-u,p[2]=0,p[6]=0,p[10]=d,p[14]=-f,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},en=new W,pe=new ve,xr=new W(0,0,0),yr=new W(1,1,1),De=new W,zn=new W,oe=new W,Us=new ve,Ns=new Ne,pn=class S{constructor(t=0,e=0,i=0,n=S.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],c=n[4],a=n[8],p=n[1],r=n[5],o=n[9],h=n[2],l=n[6],u=n[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-o,u),this._z=Math.atan2(-c,s)):(this._x=Math.atan2(l,r),this._z=0);break;case"YXZ":this._x=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(p,r)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-c,r)):(this._y=0,this._z=Math.atan2(p,s));break;case"ZYX":this._y=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(l,u),this._z=Math.atan2(p,s)):(this._x=0,this._z=Math.atan2(-c,r));break;case"YZX":this._z=Math.asin(re(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-o,r),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(l,r),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-o,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Us.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Us,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ns.setFromEuler(this),this.setFromQuaternion(Ns,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var Bi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},br=0,Fs=new W,nn=new Ne,Se=new ve,Hn=new W,Mn=new W,Mr=new W,wr=new Ne,Bs=new W(1,0,0),Os=new W(0,1,0),zs=new W(0,0,1),Hs={type:"added"},Sr={type:"removed"},sn={type:"childadded",child:null},Mi={type:"childremoved",child:null},Fe=class S extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:br++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=S.DEFAULT_UP.clone();let t=new W,e=new pn,i=new Ne,n=new W(1,1,1);function s(){i.setFromEuler(e,!1)}function c(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ve},normalMatrix:{value:new Bt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=S.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=S.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nn.setFromAxisAngle(t,e),this.quaternion.multiply(nn),this}rotateOnWorldAxis(t,e){return nn.setFromAxisAngle(t,e),this.quaternion.premultiply(nn),this}rotateX(t){return this.rotateOnAxis(Bs,t)}rotateY(t){return this.rotateOnAxis(Os,t)}rotateZ(t){return this.rotateOnAxis(zs,t)}translateOnAxis(t,e){return Fs.copy(t).applyQuaternion(this.quaternion),this.position.add(Fs.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bs,t)}translateY(t){return this.translateOnAxis(Os,t)}translateZ(t){return this.translateOnAxis(zs,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Se.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Hn.copy(t):Hn.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Mn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Se.lookAt(Mn,Hn,this.up):Se.lookAt(Hn,Mn,this.up),this.quaternion.setFromRotationMatrix(Se),n&&(Se.extractRotation(n.matrixWorld),nn.setFromRotationMatrix(Se),this.quaternion.premultiply(nn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hs),sn.child=t,this.dispatchEvent(sn),sn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sr),Mi.child=t,this.dispatchEvent(Mi),Mi.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Se.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Se.multiply(t.parent.matrixWorld)),t.applyMatrix4(Se),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hs),sn.child=t,this.dispatchEvent(sn),sn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let c=this.children[i].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,c=n.length;s<c;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mn,t,Mr),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mn,wr,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,c=n.length;s<c;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(a,p){return a[p.uuid]===void 0&&(a[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let p=a.shapes;if(Array.isArray(p))for(let r=0,o=p.length;r<o;r++){let h=p[r];s(t.shapes,h)}else s(t.shapes,p)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let p=0,r=this.material.length;p<r;p++)a.push(s(t.materials,this.material[p]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let p=this.animations[a];n.animations.push(s(t.animations,p))}}if(e){let a=c(t.geometries),p=c(t.materials),r=c(t.textures),o=c(t.images),h=c(t.shapes),l=c(t.skeletons),u=c(t.animations),f=c(t.nodes);a.length>0&&(i.geometries=a),p.length>0&&(i.materials=p),r.length>0&&(i.textures=r),o.length>0&&(i.images=o),h.length>0&&(i.shapes=h),l.length>0&&(i.skeletons=l),u.length>0&&(i.animations=u),f.length>0&&(i.nodes=f)}return i.object=n,i;function c(a){let p=[];for(let r in a){let o=a[r];delete o.metadata,p.push(o)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Fe.DEFAULT_UP=new W(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var me=new W,Te=new W,wi=new W,Ee=new W,rn=new W,an=new W,Vs=new W,Si=new W,Ti=new W,Ei=new W,Ai=new Tn,Ri=new Tn,Ci=new Tn,We=class S{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),me.subVectors(t,e),n.cross(me);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){me.subVectors(n,e),Te.subVectors(i,e),wi.subVectors(t,e);let c=me.dot(me),a=me.dot(Te),p=me.dot(wi),r=Te.dot(Te),o=Te.dot(wi),h=c*r-a*a;if(h===0)return s.set(0,0,0),null;let l=1/h,u=(r*p-a*o)*l,f=(c*o-a*p)*l;return s.set(1-u-f,f,u)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Ee)===null?!1:Ee.x>=0&&Ee.y>=0&&Ee.x+Ee.y<=1}static getInterpolation(t,e,i,n,s,c,a,p){return this.getBarycoord(t,e,i,n,Ee)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(s,Ee.x),p.addScaledVector(c,Ee.y),p.addScaledVector(a,Ee.z),p)}static getInterpolatedAttribute(t,e,i,n,s,c){return Ai.setScalar(0),Ri.setScalar(0),Ci.setScalar(0),Ai.fromBufferAttribute(t,e),Ri.fromBufferAttribute(t,i),Ci.fromBufferAttribute(t,n),c.setScalar(0),c.addScaledVector(Ai,s.x),c.addScaledVector(Ri,s.y),c.addScaledVector(Ci,s.z),c}static isFrontFacing(t,e,i,n){return me.subVectors(i,e),Te.subVectors(t,e),me.cross(Te).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return me.subVectors(this.c,this.b),Te.subVectors(this.a,this.b),me.cross(Te).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return S.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return S.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return S.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return S.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return S.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,c,a;rn.subVectors(n,i),an.subVectors(s,i),Si.subVectors(t,i);let p=rn.dot(Si),r=an.dot(Si);if(p<=0&&r<=0)return e.copy(i);Ti.subVectors(t,n);let o=rn.dot(Ti),h=an.dot(Ti);if(o>=0&&h<=o)return e.copy(n);let l=p*h-o*r;if(l<=0&&p>=0&&o<=0)return c=p/(p-o),e.copy(i).addScaledVector(rn,c);Ei.subVectors(t,s);let u=rn.dot(Ei),f=an.dot(Ei);if(f>=0&&u<=f)return e.copy(s);let d=u*r-p*f;if(d<=0&&r>=0&&f<=0)return a=r/(r-f),e.copy(i).addScaledVector(an,a);let m=o*f-u*h;if(m<=0&&h-o>=0&&u-f>=0)return Vs.subVectors(s,n),a=(h-o)/(h-o+(u-f)),e.copy(n).addScaledVector(Vs,a);let g=1/(m+d+l);return c=d*g,a=l*g,e.copy(i).addScaledVector(rn,c).addScaledVector(an,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qs={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ue={h:0,s:0,l:0},Vn={h:0,s:0,l:0};function Pi(S,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?S+(t-S)*6*e:e<1/2?t:e<2/3?S+(t-S)*6*(2/3-e):S}var Nt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=fe.workingColorSpace){if(t=dr(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,c=2*i-s;this.r=Pi(c,s,t+1/3),this.g=Pi(c,s,t),this.b=Pi(c,s,t-1/3)}return fe.toWorkingColorSpace(this,n),this}setStyle(t,e=_e){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,c=n[1],a=n[2];switch(c){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],c=s.length;if(c===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){let i=Qs[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hn(t.r),this.g=hn(t.g),this.b=hn(t.b),this}copyLinearToSRGB(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return fe.fromWorkingColorSpace(ne.copy(this),t),Math.round(re(ne.r*255,0,255))*65536+Math.round(re(ne.g*255,0,255))*256+Math.round(re(ne.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(ne.copy(this),e);let i=ne.r,n=ne.g,s=ne.b,c=Math.max(i,n,s),a=Math.min(i,n,s),p,r,o=(a+c)/2;if(a===c)p=0,r=0;else{let h=c-a;switch(r=o<=.5?h/(c+a):h/(2-c-a),c){case i:p=(n-s)/h+(n<s?6:0);break;case n:p=(s-i)/h+2;break;case s:p=(i-n)/h+4;break}p/=6}return t.h=p,t.s=r,t.l=o,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(ne.copy(this),e),t.r=ne.r,t.g=ne.g,t.b=ne.b,t}getStyle(t=_e){fe.fromWorkingColorSpace(ne.copy(this),t);let e=ne.r,i=ne.g,n=ne.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ue),this.setHSL(Ue.h+t,Ue.s+e,Ue.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ue),t.getHSL(Vn);let i=fi(Ue.h,Vn.h,e),n=fi(Ue.s,Vn.s,e),s=fi(Ue.l,Vn.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ne=new Nt;Nt.NAMES=Qs;var Tr=0,ei=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tr++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=hs,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fs,this.blendDst=ds,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=jn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rs,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Je,this.stencilZFail=Je,this.stencilZPass=Je,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(i.blending=this.blending),this.side!==Sn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fs&&(i.blendSrc=this.blendSrc),this.blendDst!==ds&&(i.blendDst=this.blendDst),this.blendEquation!==us&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==jn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rs&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Je&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Je&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Je&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let c=[];for(let a in s){let p=s[a];delete p.metadata,c.push(p)}return c}if(e){let s=n(t.textures),c=n(t.images);s.length>0&&(i.textures=s),c.length>0&&(i.images=c)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},En=class extends ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=cr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var jt=new W,Gn=new te,Kt=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Cs,this.updateRanges=[],this.gpuType=hr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix3(t),this.setXY(e,Gn.x,Gn.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)jt.fromBufferAttribute(this,e),jt.applyMatrix3(t),this.setXYZ(e,jt.x,jt.y,jt.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)jt.fromBufferAttribute(this,e),jt.applyMatrix4(t),this.setXYZ(e,jt.x,jt.y,jt.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)jt.fromBufferAttribute(this,e),jt.applyNormalMatrix(t),this.setXYZ(e,jt.x,jt.y,jt.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)jt.fromBufferAttribute(this,e),jt.transformDirection(t),this.setXYZ(e,jt.x,jt.y,jt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=vn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ie(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),i=ie(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),i=ie(i,this.array),n=ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),i=ie(i,this.array),n=ie(n,this.array),s=ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Cs&&(t.usage=this.usage),t}};var Oi=class extends Kt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var zi=class extends Kt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ce=class extends Kt{constructor(t,e,i){super(new Float32Array(t),e,i)}},Er=0,he=new ve,ki=new Fe,on=new W,le=new Xe,wn=new Xe,Qt=new W,xe=class S extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Er++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pr(t)?zi:Oi)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Bt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return he.makeRotationFromQuaternion(t),this.applyMatrix4(he),this}rotateX(t){return he.makeRotationX(t),this.applyMatrix4(he),this}rotateY(t){return he.makeRotationY(t),this.applyMatrix4(he),this}rotateZ(t){return he.makeRotationZ(t),this.applyMatrix4(he),this}translate(t,e,i){return he.makeTranslation(t,e,i),this.applyMatrix4(he),this}scale(t,e,i){return he.makeScale(t,e,i),this.applyMatrix4(he),this}lookAt(t){return ki.lookAt(t),ki.updateMatrix(),this.applyMatrix4(ki.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(on).negate(),this.translate(on.x,on.y,on.z),this}setFromPoints(t){let e=[];for(let i=0,n=t.length;i<n;i++){let s=t[i];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ce(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];le.setFromBufferAttribute(s),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,le.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,le.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(le.min),this.boundingBox.expandByPoint(le.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(le.setFromBufferAttribute(t),e)for(let s=0,c=e.length;s<c;s++){let a=e[s];wn.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(le.min,wn.min),le.expandByPoint(Qt),Qt.addVectors(le.max,wn.max),le.expandByPoint(Qt)):(le.expandByPoint(wn.min),le.expandByPoint(wn.max))}le.getCenter(i);let n=0;for(let s=0,c=t.count;s<c;s++)Qt.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Qt));if(e)for(let s=0,c=e.length;s<c;s++){let a=e[s],p=this.morphTargetsRelative;for(let r=0,o=a.count;r<o;r++)Qt.fromBufferAttribute(a,r),p&&(on.fromBufferAttribute(t,r),Qt.add(on)),n=Math.max(n,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*i.count),4));let c=this.getAttribute("tangent"),a=[],p=[];for(let w=0;w<i.count;w++)a[w]=new W,p[w]=new W;let r=new W,o=new W,h=new W,l=new te,u=new te,f=new te,d=new W,m=new W;function g(w,T,C){r.fromBufferAttribute(i,w),o.fromBufferAttribute(i,T),h.fromBufferAttribute(i,C),l.fromBufferAttribute(s,w),u.fromBufferAttribute(s,T),f.fromBufferAttribute(s,C),o.sub(r),h.sub(r),u.sub(l),f.sub(l);let E=1/(u.x*f.y-f.x*u.y);isFinite(E)&&(d.copy(o).multiplyScalar(f.y).addScaledVector(h,-u.y).multiplyScalar(E),m.copy(h).multiplyScalar(u.x).addScaledVector(o,-f.x).multiplyScalar(E),a[w].add(d),a[T].add(d),a[C].add(d),p[w].add(m),p[T].add(m),p[C].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let w=0,T=_.length;w<T;++w){let C=_[w],E=C.start,A=C.count;for(let P=E,R=E+A;P<R;P+=3)g(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let v=new W,x=new W,y=new W,b=new W;function M(w){y.fromBufferAttribute(n,w),b.copy(y);let T=a[w];v.copy(T),v.sub(y.multiplyScalar(y.dot(T))).normalize(),x.crossVectors(b,T);let E=x.dot(p[w])<0?-1:1;c.setXYZW(w,v.x,v.y,v.z,E)}for(let w=0,T=_.length;w<T;++w){let C=_[w],E=C.start,A=C.count;for(let P=E,R=E+A;P<R;P+=3)M(t.getX(P+0)),M(t.getX(P+1)),M(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let l=0,u=i.count;l<u;l++)i.setXYZ(l,0,0,0);let n=new W,s=new W,c=new W,a=new W,p=new W,r=new W,o=new W,h=new W;if(t)for(let l=0,u=t.count;l<u;l+=3){let f=t.getX(l+0),d=t.getX(l+1),m=t.getX(l+2);n.fromBufferAttribute(e,f),s.fromBufferAttribute(e,d),c.fromBufferAttribute(e,m),o.subVectors(c,s),h.subVectors(n,s),o.cross(h),a.fromBufferAttribute(i,f),p.fromBufferAttribute(i,d),r.fromBufferAttribute(i,m),a.add(o),p.add(o),r.add(o),i.setXYZ(f,a.x,a.y,a.z),i.setXYZ(d,p.x,p.y,p.z),i.setXYZ(m,r.x,r.y,r.z)}else for(let l=0,u=e.count;l<u;l+=3)n.fromBufferAttribute(e,l+0),s.fromBufferAttribute(e,l+1),c.fromBufferAttribute(e,l+2),o.subVectors(c,s),h.subVectors(n,s),o.cross(h),i.setXYZ(l+0,o.x,o.y,o.z),i.setXYZ(l+1,o.x,o.y,o.z),i.setXYZ(l+2,o.x,o.y,o.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qt.fromBufferAttribute(t,e),Qt.normalize(),t.setXYZ(e,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function t(a,p){let r=a.array,o=a.itemSize,h=a.normalized,l=new r.constructor(p.length*o),u=0,f=0;for(let d=0,m=p.length;d<m;d++){a.isInterleavedBufferAttribute?u=p[d]*a.data.stride+a.offset:u=p[d]*o;for(let g=0;g<o;g++)l[f++]=r[u++]}return new Kt(l,o,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new S,i=this.index.array,n=this.attributes;for(let a in n){let p=n[a],r=t(p,i);e.setAttribute(a,r)}let s=this.morphAttributes;for(let a in s){let p=[],r=s[a];for(let o=0,h=r.length;o<h;o++){let l=r[o],u=t(l,i);p.push(u)}e.morphAttributes[a]=p}e.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let a=0,p=c.length;a<p;a++){let r=c[a];e.addGroup(r.start,r.count,r.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let p=this.parameters;for(let r in p)p[r]!==void 0&&(t[r]=p[r]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let p in i){let r=i[p];t.data.attributes[p]=r.toJSON(t.data)}let n={},s=!1;for(let p in this.morphAttributes){let r=this.morphAttributes[p],o=[];for(let h=0,l=r.length;h<l;h++){let u=r[h];o.push(u.toJSON(t.data))}o.length>0&&(n[p]=o,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let r in n){let o=n[r];this.setAttribute(r,o.clone(e))}let s=t.morphAttributes;for(let r in s){let o=[],h=s[r];for(let l=0,u=h.length;l<u;l++)o.push(h[l].clone(e));this.morphAttributes[r]=o}this.morphTargetsRelative=t.morphTargetsRelative;let c=t.groups;for(let r=0,o=c.length;r<o;r++){let h=c[r];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gs=new ve,Ve=new Fi,Wn=new dn,Ws=new W,Xn=new W,qn=new W,Yn=new W,Ii=new W,Zn=new W,Xs=new W,$n=new W,Ae=class extends Fe{constructor(t=new xe,e=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,c=n.length;s<c;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,c=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(s&&a){Zn.set(0,0,0);for(let p=0,r=s.length;p<r;p++){let o=a[p],h=s[p];o!==0&&(Ii.fromBufferAttribute(h,t),c?Zn.addScaledVector(Ii,o):Zn.addScaledVector(Ii.sub(e),o))}e.add(Zn)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wn.copy(i.boundingSphere),Wn.applyMatrix4(s),Ve.copy(t.ray).recast(t.near),!(Wn.containsPoint(Ve.origin)===!1&&(Ve.intersectSphere(Wn,Ws)===null||Ve.origin.distanceToSquared(Ws)>(t.far-t.near)**2))&&(Gs.copy(s).invert(),Ve.copy(t.ray).applyMatrix4(Gs),!(i.boundingBox!==null&&Ve.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ve)))}_computeIntersections(t,e,i){let n,s=this.geometry,c=this.material,a=s.index,p=s.attributes.position,r=s.attributes.uv,o=s.attributes.uv1,h=s.attributes.normal,l=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(c))for(let f=0,d=l.length;f<d;f++){let m=l[f],g=c[m.materialIndex],_=Math.max(m.start,u.start),v=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let x=_,y=v;x<y;x+=3){let b=a.getX(x),M=a.getX(x+1),w=a.getX(x+2);n=Jn(this,g,t,i,r,o,h,b,M,w),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let f=Math.max(0,u.start),d=Math.min(a.count,u.start+u.count);for(let m=f,g=d;m<g;m+=3){let _=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);n=Jn(this,c,t,i,r,o,h,_,v,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(p!==void 0)if(Array.isArray(c))for(let f=0,d=l.length;f<d;f++){let m=l[f],g=c[m.materialIndex],_=Math.max(m.start,u.start),v=Math.min(p.count,Math.min(m.start+m.count,u.start+u.count));for(let x=_,y=v;x<y;x+=3){let b=x,M=x+1,w=x+2;n=Jn(this,g,t,i,r,o,h,b,M,w),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let f=Math.max(0,u.start),d=Math.min(p.count,u.start+u.count);for(let m=f,g=d;m<g;m+=3){let _=m,v=m+1,x=m+2;n=Jn(this,c,t,i,r,o,h,_,v,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Ar(S,t,e,i,n,s,c,a){let p;if(t.side===Zs?p=i.intersectTriangle(c,s,n,!0,a):p=i.intersectTriangle(n,s,c,t.side===Sn,a),p===null)return null;$n.copy(a),$n.applyMatrix4(S.matrixWorld);let r=e.ray.origin.distanceTo($n);return r<e.near||r>e.far?null:{distance:r,point:$n.clone(),object:S}}function Jn(S,t,e,i,n,s,c,a,p,r){S.getVertexPosition(a,Xn),S.getVertexPosition(p,qn),S.getVertexPosition(r,Yn);let o=Ar(S,t,e,i,Xn,qn,Yn,Xs);if(o){let h=new W;We.getBarycoord(Xs,Xn,qn,Yn,h),n&&(o.uv=We.getInterpolatedAttribute(n,a,p,r,h,new te)),s&&(o.uv1=We.getInterpolatedAttribute(s,a,p,r,h,new te)),c&&(o.normal=We.getInterpolatedAttribute(c,a,p,r,h,new W),o.normal.dot(i.direction)>0&&o.normal.multiplyScalar(-1));let l={a,b:p,c:r,normal:new W,materialIndex:0};We.getNormal(Xn,qn,Yn,l.normal),o.face=l,o.barycoord=h}return o}function Rr(S){let t={};for(let e in S){t[e]={};for(let i in S[e]){let n=S[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function se(S){let t={};for(let e=0;e<S.length;e++){let i=Rr(S[e]);for(let n in i)t[n]=i[n]}return t}var Cr=`#ifdef USE_ALPHAHASH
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
}`,Pt={alphahash_fragment:Cr,alphahash_pars_fragment:Pr,alphamap_fragment:kr,alphamap_pars_fragment:Ir,alphatest_fragment:Lr,alphatest_pars_fragment:Dr,aomap_fragment:Ur,aomap_pars_fragment:Nr,batching_pars_vertex:Fr,batching_vertex:Br,begin_vertex:Or,beginnormal_vertex:zr,bsdfs:Hr,iridescence_fragment:Vr,bumpmap_pars_fragment:Gr,clipping_planes_fragment:Wr,clipping_planes_pars_fragment:Xr,clipping_planes_pars_vertex:qr,clipping_planes_vertex:Yr,color_fragment:Zr,color_pars_fragment:$r,color_pars_vertex:Jr,color_vertex:Kr,common:jr,cube_uv_reflection_fragment:Qr,defaultnormal_vertex:ta,displacementmap_pars_vertex:ea,displacementmap_vertex:na,emissivemap_fragment:ia,emissivemap_pars_fragment:sa,colorspace_fragment:ra,colorspace_pars_fragment:aa,envmap_fragment:oa,envmap_common_pars_fragment:la,envmap_pars_fragment:ca,envmap_pars_vertex:ha,envmap_physical_pars_fragment:ba,envmap_vertex:ua,fog_vertex:fa,fog_pars_vertex:da,fog_fragment:pa,fog_pars_fragment:ma,gradientmap_pars_fragment:ga,lightmap_pars_fragment:_a,lights_lambert_fragment:va,lights_lambert_pars_fragment:xa,lights_pars_begin:ya,lights_toon_fragment:Ma,lights_toon_pars_fragment:wa,lights_phong_fragment:Sa,lights_phong_pars_fragment:Ta,lights_physical_fragment:Ea,lights_physical_pars_fragment:Aa,lights_fragment_begin:Ra,lights_fragment_maps:Ca,lights_fragment_end:Pa,logdepthbuf_fragment:ka,logdepthbuf_pars_fragment:Ia,logdepthbuf_pars_vertex:La,logdepthbuf_vertex:Da,map_fragment:Ua,map_pars_fragment:Na,map_particle_fragment:Fa,map_particle_pars_fragment:Ba,metalnessmap_fragment:Oa,metalnessmap_pars_fragment:za,morphinstance_vertex:Ha,morphcolor_vertex:Va,morphnormal_vertex:Ga,morphtarget_pars_vertex:Wa,morphtarget_vertex:Xa,normal_fragment_begin:qa,normal_fragment_maps:Ya,normal_pars_fragment:Za,normal_pars_vertex:$a,normal_vertex:Ja,normalmap_pars_fragment:Ka,clearcoat_normal_fragment_begin:ja,clearcoat_normal_fragment_maps:Qa,clearcoat_pars_fragment:to,iridescence_pars_fragment:eo,opaque_fragment:no,packing:io,premultiplied_alpha_fragment:so,project_vertex:ro,dithering_fragment:ao,dithering_pars_fragment:oo,roughnessmap_fragment:lo,roughnessmap_pars_fragment:co,shadowmap_pars_fragment:ho,shadowmap_pars_vertex:uo,shadowmap_vertex:fo,shadowmask_pars_fragment:po,skinbase_vertex:mo,skinning_pars_vertex:go,skinning_vertex:_o,skinnormal_vertex:vo,specularmap_fragment:xo,specularmap_pars_fragment:yo,tonemapping_fragment:bo,tonemapping_pars_fragment:Mo,transmission_fragment:wo,transmission_pars_fragment:So,uv_pars_fragment:To,uv_pars_vertex:Eo,uv_vertex:Ao,worldpos_vertex:Ro,background_vert:Co,background_frag:Po,backgroundCube_vert:ko,backgroundCube_frag:Io,cube_vert:Lo,cube_frag:Do,depth_vert:Uo,depth_frag:No,distanceRGBA_vert:Fo,distanceRGBA_frag:Bo,equirect_vert:Oo,equirect_frag:zo,linedashed_vert:Ho,linedashed_frag:Vo,meshbasic_vert:Go,meshbasic_frag:Wo,meshlambert_vert:Xo,meshlambert_frag:qo,meshmatcap_vert:Yo,meshmatcap_frag:Zo,meshnormal_vert:$o,meshnormal_frag:Jo,meshphong_vert:Ko,meshphong_frag:jo,meshphysical_vert:Qo,meshphysical_frag:tl,meshtoon_vert:el,meshtoon_frag:nl,points_vert:il,points_frag:sl,shadow_vert:rl,shadow_frag:al,sprite_vert:ol,sprite_frag:ll},at={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},qs={basic:{uniforms:se([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:se([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:se([at.common,at.specularmap,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.fog,at.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:se([at.common,at.envmap,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.roughnessmap,at.metalnessmap,at.fog,at.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:se([at.common,at.aomap,at.lightmap,at.emissivemap,at.bumpmap,at.normalmap,at.displacementmap,at.gradientmap,at.fog,at.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:se([at.common,at.bumpmap,at.normalmap,at.displacementmap,at.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:se([at.points,at.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:se([at.common,at.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:se([at.common,at.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:se([at.common,at.bumpmap,at.normalmap,at.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:se([at.sprite,at.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distanceRGBA:{uniforms:se([at.common,at.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distanceRGBA_vert,fragmentShader:Pt.distanceRGBA_frag},shadow:{uniforms:se([at.lights,at.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};qs.physical={uniforms:se([qs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};var Ge=(1+Math.sqrt(5))/2,ln=1/Ge,Il=[new W(-Ge,ln,0),new W(Ge,ln,0),new W(-ln,0,Ge),new W(ln,0,Ge),new W(0,Ge,-ln),new W(0,Ge,ln),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)];var Ll=new Float32Array(16),Dl=new Float32Array(9),Ul=new Float32Array(4);var Nl={[ps]:ms,[gs]:xs,[_s]:ys,[jn]:vs,[ms]:ps,[xs]:gs,[ys]:_s,[vs]:jn};var An=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ni=class extends fn{constructor(t,e,i,n,s,c,a,p,r){super(t,e,i,n,s,c,a,p,r),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mn=class extends ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ur,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Kn(S,t,e){return!S||!e&&S.constructor===t?S:typeof t.BYTES_PER_ELEMENT=="number"?new t(S):Array.prototype.slice.call(S)}function cl(S){return ArrayBuffer.isView(S)&&!(S instanceof DataView)}var gn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];t:{e:{let c;n:{i:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=e[++i],t<n)break e}c=e.length;break n}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let p=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===p)break;if(n=s,s=e[--i-1],t>=s)break e}c=i,i=0;break n}break t}for(;i<c;){let a=i+c>>>1;t<e[a]?c=a:i=a+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let c=0;c!==n;++c)e[c]=i[s+c];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hi=class extends gn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ms,endingEnd:Ms}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,c=t+1,a=n[s],p=n[c];if(a===void 0)switch(this.getSettings_().endingStart){case ws:s=t,a=2*e-i;break;case Ss:s=n.length-2,a=e+n[s]-n[s+1];break;default:s=t,a=i}if(p===void 0)switch(this.getSettings_().endingEnd){case ws:c=t,p=2*i-e;break;case Ss:c=1,p=i+n[1]-n[0];break;default:c=t-1,p=e}let r=(i-e)*.5,o=this.valueSize;this._weightPrev=r/(e-a),this._weightNext=r/(p-i),this._offsetPrev=s*o,this._offsetNext=c*o}interpolate_(t,e,i,n){let s=this.resultBuffer,c=this.sampleValues,a=this.valueSize,p=t*a,r=p-a,o=this._offsetPrev,h=this._offsetNext,l=this._weightPrev,u=this._weightNext,f=(i-e)/(n-e),d=f*f,m=d*f,g=-l*m+2*l*d-l*f,_=(1+l)*m+(-1.5-2*l)*d+(-.5+l)*f+1,v=(-1-u)*m+(1.5+u)*d+.5*f,x=u*m-u*d;for(let y=0;y!==a;++y)s[y]=g*c[o+y]+_*c[r+y]+v*c[p+y]+x*c[h+y];return s}},Vi=class extends gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,c=this.sampleValues,a=this.valueSize,p=t*a,r=p-a,o=(i-e)/(n-e),h=1-o;for(let l=0;l!==a;++l)s[l]=c[r+l]*h+c[p+l]*o;return s}},Gi=class extends gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ge=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Kn(e,this.TimeBufferType),this.values=Kn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Kn(t.times,Array),values:Kn(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Gi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hi(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ti:e=this.InterpolantFactoryMethodDiscrete;break;case Li:e=this.InterpolantFactoryMethodLinear;break;case ui:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ti;case this.InterpolantFactoryMethodLinear:return Li;case this.InterpolantFactoryMethodSmooth:return ui}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,c=n-1;for(;s!==n&&i[s]<t;)++s;for(;c!==-1&&i[c]>e;)--c;if(++c,s!==0||c!==n){s>=c&&(c=Math.max(c,1),s=c-1);let a=this.getValueSize();this.times=i.slice(s,c),this.values=this.values.slice(s*a,c*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let c=null;for(let a=0;a!==s;a++){let p=i[a];if(typeof p=="number"&&isNaN(p)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,p),t=!1;break}if(c!==null&&c>p){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,p,c),t=!1;break}c=p}if(n!==void 0&&cl(n))for(let a=0,p=n.length;a!==p;++a){let r=n[a];if(isNaN(r)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,r),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ui,s=t.length-1,c=1;for(let a=1;a<s;++a){let p=!1,r=t[a],o=t[a+1];if(r!==o&&(a!==1||r!==t[0]))if(n)p=!0;else{let h=a*i,l=h-i,u=h+i;for(let f=0;f!==i;++f){let d=e[h+f];if(d!==e[l+f]||d!==e[u+f]){p=!0;break}}}if(p){if(a!==c){t[c]=t[a];let h=a*i,l=c*i;for(let u=0;u!==i;++u)e[l+u]=e[h+u]}++c}}if(s>0){t[c]=t[s];for(let a=s*i,p=c*i,r=0;r!==i;++r)e[p+r]=e[a+r];++c}return c!==t.length?(this.times=t.slice(0,c),this.values=e.slice(0,c*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};ge.prototype.TimeBufferType=Float32Array;ge.prototype.ValueBufferType=Float32Array;ge.prototype.DefaultInterpolation=Li;var qe=class extends ge{constructor(t,e,i){super(t,e,i)}};qe.prototype.ValueTypeName="bool";qe.prototype.ValueBufferType=Array;qe.prototype.DefaultInterpolation=ti;qe.prototype.InterpolantFactoryMethodLinear=void 0;qe.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends ge{};Wi.prototype.ValueTypeName="color";var Xi=class extends ge{};Xi.prototype.ValueTypeName="number";var qi=class extends gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,c=this.sampleValues,a=this.valueSize,p=(i-e)/(n-e),r=t*a;for(let o=r+a;r!==o;r+=4)Ne.slerpFlat(s,0,c,r-a,c,r,p);return s}},ii=class extends ge{InterpolantFactoryMethodLinear(t){return new qi(this.times,this.values,this.getValueSize(),t)}};ii.prototype.ValueTypeName="quaternion";ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Ye=class extends ge{constructor(t,e,i){super(t,e,i)}};Ye.prototype.ValueTypeName="string";Ye.prototype.ValueBufferType=Array;Ye.prototype.DefaultInterpolation=ti;Ye.prototype.InterpolantFactoryMethodLinear=void 0;Ye.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends ge{};Yi.prototype.ValueTypeName="vector";var Zi=class{constructor(t,e,i){let n=this,s=!1,c=0,a=0,p,r=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(o){a++,s===!1&&n.onStart!==void 0&&n.onStart(o,c,a),s=!0},this.itemEnd=function(o){c++,n.onProgress!==void 0&&n.onProgress(o,c,a),c===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(o){n.onError!==void 0&&n.onError(o)},this.resolveURL=function(o){return p?p(o):o},this.setURLModifier=function(o){return p=o,this},this.addHandler=function(o,h){return r.push(o,h),this},this.removeHandler=function(o){let h=r.indexOf(o);return h!==-1&&r.splice(h,2),this},this.getHandler=function(o){for(let h=0,l=r.length;h<l;h+=2){let u=r[h],f=r[h+1];if(u.global&&(u.lastIndex=0),u.test(o))return f}return null}}},hl=new Zi,$i=class{constructor(t){this.manager=t!==void 0?t:hl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};$i.DEFAULT_MATERIAL_NAME="__DEFAULT";var es="\\[\\]\\.:\\/",ul=new RegExp("["+es+"]","g"),ns="[^"+es+"]",fl="[^"+es.replace("\\.","")+"]",dl=/((?:WC+[\/:])*)/.source.replace("WC",ns),pl=/(WCOD+)?/.source.replace("WCOD",fl),ml=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ns),gl=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ns),_l=new RegExp("^"+dl+pl+ml+gl+"$"),vl=["material","materials","bones","map"],Ji=class{constructor(t,e,i){let n=i||$t.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},$t=class S{constructor(t,e,i){this.path=e,this.parsedPath=i||S.parseTrackName(e),this.node=S.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new S.Composite(t,e,i):new S(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ul,"")}static parseTrackName(t){let e=_l.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);vl.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let c=0;c<s.length;c++){let a=s[c];if(a.name===e||a.uuid===e)return a;let p=i(a.children);if(p)return p}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=S.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let r=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let o=0;o<t.length;o++)if(t[o].name===r){r=o;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(r!==void 0){if(t[r]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[r]}}let c=t[n];if(c===void 0){let r=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+r+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let p=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}p=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=s}else c.fromArray!==void 0&&c.toArray!==void 0?(p=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(p=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=n;this.getValue=this.GetterByBindingType[p],this.setValue=this.SetterByBindingTypeAndVersioning[p][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=Ji;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fl=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ys}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ys);var Bl={2026:{mass:800,cgH:.28,frontW:.45,izz:1150,powerICE:4e5,powerERS:35e4,ersFadeFrom:290/3.6,ersFadeTo:345/3.6,rpmIdle:4200,rpmMax:12e3,rpmLimit:12400,rpmLaunch:8500,cyl:6,gearsKmh:[98,132,166,200,236,272,310,352],shiftTime:.035,claZ:4.3,cdaZ:1.26,claX:2.7,cdaX:.82,aeroFront:.4,mu:1.95,brakeTq:9e3,brakeFront:.56,engBrake:.14,turboLag:.06,mode:"active",steerLock:.36,lineGrip:.78},2010:{mass:620,cgH:.28,frontW:.46,izz:1050,powerICE:56e4,powerERS:0,ersFadeFrom:999,ersFadeTo:1e3,rpmIdle:5e3,rpmMax:18e3,rpmLimit:18300,rpmLaunch:11500,cyl:8,gearsKmh:[118,157,194,229,261,291,321],shiftTime:.03,claZ:4.1,cdaZ:1.22,claX:4.1,cdaX:1.22,aeroFront:.41,mu:1.95,brakeTq:9e3,brakeFront:.57,engBrake:.14,turboLag:.02,mode:"none",steerLock:.36,lineGrip:.78},2006:{mass:605,cgH:.29,frontW:.46,izz:1020,powerICE:565e3,powerERS:0,ersFadeFrom:999,ersFadeTo:1e3,rpmIdle:5e3,rpmMax:19e3,rpmLimit:19300,rpmLaunch:12e3,cyl:8,gearsKmh:[116,155,191,226,258,288,318],shiftTime:.035,claZ:3.8,cdaZ:1.2,claX:3.8,cdaX:1.2,aeroFront:.41,mu:1.8,brakeTq:8800,brakeFront:.58,engBrake:.14,turboLag:.02,mode:"none",steerLock:.37,lineGrip:.75}};var er=22;function xl(S){return function(){S|=0,S=S+1831565813|0;let t=Math.imul(S^S>>>15,1|S);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function N(S,t,e=0){let i=Math.imul(S|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,2147483647);return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967296}var yl=.5*(Math.sqrt(3)-1),Cn=(3-Math.sqrt(3))/6,is=new Int8Array([1,-1,1,-1,1,-1,0,0]),ss=new Int8Array([1,1,-1,-1,0,0,1,-1]),_n=class{constructor(t){let e=xl(t*9973+17),i=new Uint8Array(256);for(let n=0;n<256;n++)i[n]=n;for(let n=255;n>0;n--){let s=e()*(n+1)|0,c=i[n];i[n]=i[s],i[s]=c}this.perm=new Uint8Array(512);for(let n=0;n<512;n++)this.perm[n]=i[n&255]}n2(t,e){let i=this.perm,n=(t+e)*yl,s=Math.floor(t+n),c=Math.floor(e+n),a=(s+c)*Cn,p=t-(s-a),r=e-(c-a),o=p>r?1:0,h=p>r?0:1,l=p-o+Cn,u=r-h+Cn,f=p-1+2*Cn,d=r-1+2*Cn,m=s&255,g=c&255,_=0,v,x;return v=.5-p*p-r*r,v>0&&(x=i[m+i[g]]&7,v*=v,_+=v*v*(is[x]*p+ss[x]*r)),v=.5-l*l-u*u,v>0&&(x=i[m+o+i[g+h]]&7,v*=v,_+=v*v*(is[x]*l+ss[x]*u)),v=.5-f*f-d*d,v>0&&(x=i[m+1+i[g+1]]&7,v*=v,_+=v*v*(is[x]*f+ss[x]*d)),70*_}fbm(t,e,i=4,n=2,s=.5){let c=1,a=1,p=0,r=0;for(let o=0;o<i;o++)p+=c*this.n2(t*a,e*a),r+=c,c*=s,a*=n;return p/r}ridge(t,e,i=4){let n=1,s=1,c=0,a=0;for(let p=0;p<i;p++){let r=1-Math.abs(this.n2(t*s,e*s));c+=n*r*r,a+=n,n*=.5,s*=2}return c/a}},K=(S,t,e)=>{let i=Math.min(1,Math.max(0,(e-S)/(t-S)));return i*i*(3-2*i)},st=(S,t,e)=>S+(t-S)*e,dt=(S,t,e)=>S<t?t:S>e?e:S;var Zt={uFogSun:{value:new W(0,1,0)},uFogSunCol:{value:new Nt(16777215)},uFogBase:{value:60},uCaus:{value:0},uCausT:{value:0},uCausTop:{value:0},uFogHazeCol:{value:new Nt(14215935)},uFogHazeAmt:{value:.36},uCaveCaus:{value:0},uCaveWaterY:{value:60},uRtxTime:{value:0},uRtxActive:{value:1},uRtxSunWarm:{value:new Nt(1.12,1.03,.91)},uRtxSkyBounce:{value:new Nt(.76,.91,1.18)},uRtxGroundBounce:{value:new Nt(.08,.07,.05)},uRtxEmissive:{value:1.28},uRtxSpecBoost:{value:.68},uRtxRoadSheen:{value:.34},uShadowCenter:{value:new W(0,0,0)},uShadowRadius:{value:168},uShadowFarAmt:{value:1}},Be=Pt;Be.fog_pars_vertex=`#ifdef USE_FOG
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
		#endif`));function wl(S){S.uniforms.uFogSun=Zt.uFogSun,S.uniforms.uFogSunCol=Zt.uFogSunCol,S.uniforms.uFogBase=Zt.uFogBase,S.uniforms.uFogHazeCol=Zt.uFogHazeCol,S.uniforms.uFogHazeAmt=Zt.uFogHazeAmt,S.uniforms.uCaus=Zt.uCaus,S.uniforms.uCausT=Zt.uCausT,S.uniforms.uCausTop=Zt.uCausTop,S.uniforms.uCaveCaus=Zt.uCaveCaus,S.uniforms.uCaveWaterY=Zt.uCaveWaterY,S.uniforms.uRtxTime=Zt.uRtxTime,S.uniforms.uRtxActive=Zt.uRtxActive,S.uniforms.uRtxSunWarm=Zt.uRtxSunWarm,S.uniforms.uRtxSkyBounce=Zt.uRtxSkyBounce,S.uniforms.uRtxGroundBounce=Zt.uRtxGroundBounce,S.uniforms.uRtxEmissive=Zt.uRtxEmissive,S.uniforms.uRtxSpecBoost=Zt.uRtxSpecBoost,S.uniforms.uRtxRoadSheen=Zt.uRtxRoadSheen,S.uniforms.uShadowCenter=Zt.uShadowCenter,S.uniforms.uShadowRadius=Zt.uShadowRadius,S.uniforms.uShadowFarAmt=Zt.uShadowFarAmt}function ai(S,t){let e=S.onBeforeCompile,i=!!(S.isMeshStandardMaterial||S.isMeshPhysicalMaterial),n=i||!!S.isMeshLambertMaterial,s=i&&!!S.map;S.onBeforeCompile=(a,p)=>{if(t?t(a,p):e&&e.call(S,a,p),wl(a),n&&a.fragmentShader.includes("#include <aomap_fragment>")){let r=a.fragmentShader.includes("vWN"),o=s&&!r;a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
        #define RTX_FAR_SHADOW 1
        uniform float uRtxTime, uRtxActive, uRtxEmissive, uRtxSpecBoost, uRtxRoadSheen;
        uniform vec3 uRtxSunWarm, uRtxSkyBounce, uRtxGroundBounce;
        uniform vec3 uShadowCenter;
        uniform float uShadowRadius, uShadowFarAmt;`);let u=i?`#include <aomap_fragment>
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
          reflectedLight.indirectSpecular += uRtxSkyBounce * (0.052 * fres * gloss2 * uRtxSpecBoost);${o?`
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
        }`;a.fragmentShader=a.fragmentShader.replace("#include <aomap_fragment>",u)}};let c=S.customProgramCacheKey;return S.customProgramCacheKey=()=>(c?c.call(S):"")+(s?"|rtxfog4r":"|rtxfog4"),S}var sc=`varying vec3 vW;
varying vec2 vDepthUv;
${Pt.fog_pars_vertex}
void main() {
  vec3 transformed = position;
  vDepthUv = uv;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vec4 mvPosition = viewMatrix * w;
  gl_Position = projectionMatrix * mvPosition;
${Pt.fog_vertex}
}`,rc=`uniform float uTime, cover, uWaterCave, uWaterGlow, uWaterClarity, uWaterFoam, uWaterAurora, uWaterSunset;
uniform vec3 zen, hor, sunDir, sunCol, deep, uWaterMid, uWaterShallow;
varying vec3 vW;
varying vec2 vDepthUv;
${Pt.common}
${Pt.fog_pars_fragment}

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
  } else if (uWaterSunset > 0.01) {
    // Dreamy sakura pastel peach-gold-rose sunset reflection across Suzuka waterways
    float sBand = exp(-max(y, 0.0) * 7.2);
    vec3 sunsetTint = mix(vec3(1.02, 0.68, 0.72), vec3(1.12, 0.76, 0.44), clamp(m2 * 0.85 + 0.15, 0.0, 1.0));
    c = mix(c, sunsetTint, sBand * 0.48 * uWaterSunset);
    c += vec3(1.06, 0.74, 0.48) * m4 * 0.30 * uWaterSunset;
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
${Pt.fog_fragment}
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

${Pt.fog_fragment}
}`;var ac={zen:{value:new Nt},hor:{value:new Nt},sunDir:{value:new W(0,1,0)},sunCol:{value:new Nt},cover:{value:.4},time:{value:0},night:{value:0},camPos:{value:new W},uAurora:{value:0},uShaftBoost:{value:1},uSunset:{value:0},uAtmoScatter:{value:0},uAtmoTint:{value:new Nt(13427455)},uCorona:{value:0},uSkyWisps:{value:0},uLavaGlow:{value:0},uOceanSurface:{value:0},uCaveGlow:{value:0}};var ri={low:{key:"low",sparks:.35,smoke:.35,skids:.4,weather:.25},medium:{key:"medium",sparks:.6,smoke:.6,skids:.65,weather:.48},high:{key:"high",sparks:.85,smoke:.85,skids:.85,weather:.72},ultra:{key:"ultra",sparks:1,smoke:1,skids:1,weather:.95}},oc=[ri.low,ri.medium,ri.high,ri.ultra];var Sl=new Float32Array(64);for(let S=0;S<64;S++)Sl[S]=Math.sin(S/64*Math.PI*2);var Ze=(S,t,e)=>t+64<<16|e+128<<8|S+128;var Tl={desert:.88,jungle:.9,taiga:.88,nether:.92,arctic:.9,shore:.88,plains:.52,darkforest:.88,cherry:.9,peaks:.88,ocean:.92,badlands:.9,meadow:.88,deepdark:.92},ir=new Set(["lavaspire","obsidian_spire","basalt_cluster","soul_fossil","lava_arch","nether_fungi_grove","glacial_ridge","iceberg","ice_cathedral","ice_arch","ice_spire_cluster","hoodoo","mesa_arch","mesa_butte","sandstone_arch","sandstone_monolith","desert_butte","desert_oasis","waterfall_cliff","lush_waterfall","lush_grotto","dripstone_cluster","magma_fissure","amethyst_geode","sculk_outcrop","shroom_grove","mossy_arch","bamboo_grove","cherry_pond","coral_arch","reef","sea_arch","kelp_spire","rock_spire","sea_stack","coastal_arch","ancient_oak","limestone_arch","boulder_cairn","giant_darkoak","giant_spruce","giant_sequoia","ancient_cherry","cherry_arch","giant_kapok","karst_spire"]);function sr(S){return ir.has(S)}var El=new Set([...ir,"boulder","fallen_giant","fossil"]),Al=new Set(["desert_oasis","waterfall_cliff","lush_waterfall","ice_cathedral","iceberg","glacial_ridge","ice_arch","ice_spire_cluster","mesa_arch","mesa_butte","hoodoo","sandstone_arch","sandstone_monolith","desert_butte","mossy_arch","coral_arch","reef","sea_arch","kelp_spire","coastal_arch","soul_fossil","lavaspire","obsidian_spire","lava_arch","nether_fungi_grove","shroom_grove","bamboo_grove","ancient_oak","limestone_arch","giant_darkoak","giant_spruce","giant_sequoia","ancient_cherry","cherry_arch","giant_kapok","karst_spire"]),Rl=new Set(["mesa_arch","coral_arch","sandstone_arch","ice_arch","mossy_arch","limestone_arch","cherry_arch","sea_arch","coastal_arch","lava_arch"]);function rr(S,t,e,i,n){let s=S.A,c=t.x-i,a=t.z-n,p=t.y,r=(o,h,l,u,f,d,m,g=.94)=>{let _=t.dir?l:o,v=t.dir?d:u,x=t.dir?o:l,y=t.dir?u:d;e.boxNoBottom(c+Math.min(_,v),p+h,a+Math.min(x,y),c+Math.max(_,v),p+f,a+Math.max(x,y),m,g,i,n)};switch(t.type){case"lavaspire":{let o=24+Math.floor(t.r*14);return r(-9.2,-4,-8,9.2,o*.3,8,s.blackstone??s.basalt),r(-6.8,o*.3,-5.8,6.8,o*.6,5.8,s.netherrack),r(-4.2,o*.6,-3.6,4.2,o*.86,3.6,s.netherrack),r(-2,o*.86,-1.8,2,o+1,1.8,s.glowstone),r(-1,0,4.5,1,o*.72,6.2,s.lava),!0}case"obsidian_spire":{let o=20+Math.floor(t.r*12);return r(-7.5,-3,-6.5,7.5,o*.34,6.5,s.basalt),r(-5,o*.34,-4.4,5,o*.68,4.4,s.obsidian),r(-2.6,o*.68,-2.4,2.6,o+.5,2.4,s.obsidian),!0}case"basalt_cluster":return r(-7.5,-2,-7,7.5,5.5,7,s.basalt),r(-5,5.5,-4.8,5,11,4.8,s.blackstone??s.basalt),r(-2.8,11,-2.6,2.8,15.5,2.6,s.basalt),!0;case"soul_fossil":return r(-10,0,-5,10,9.5,5,s.calcite??s.silver_sand),r(-9,0,-3.5,9,2.5,3.5,s.soul_soil??s.basalt),!0;case"hoodoo":{let o=16+Math.floor(t.r*6);return r(-9.5,-4,-8,9.5,o*.34,8,s.tc_orange),r(-6.8,o*.34,-5.8,6.8,o*.68,5.8,s.tc_red),r(-4.8,o*.68,-4.2,4.8,o+.5,4.2,s.tc_yellow),!0}case"mesa_arch":{let o=10+Math.floor(t.r*3),h=14+Math.floor(t.r*5);return r(-o-3.5,-4,-3.8,-o+3,h*.55,3.8,s.tc_orange),r(o-3,-4,-3.8,o+3.5,h*.55,3.8,s.tc_red),r(-o-2,h*.55,-2.8,-o+2.5,h,2.8,s.tc_red),r(o-2.5,h*.55,-2.8,o+2,h,2.8,s.tc_orange),r(-o-1,h-3.5,-2.6,o+1,h+1.2,2.6,s.tc_yellow),!0}case"coral_arch":{let o=9+Math.floor(t.r*3),h=13+Math.floor(t.r*4);return r(-o-3.2,-3,-3.2,-o+2.4,h*.62,3.2,s.coral_pink),r(o-2.4,-3,-3.2,o+3.2,h*.62,3.2,s.coral_blue),r(-o-1.5,h*.62,-2.4,o+1.5,h+1,2.4,s.coral_yellow),r(-3.5,h+1,-2,3.5,h+3.5,2,s.coral_purple),!0}case"reef":return r(-10.5,-1,-10.5,10.5,3.5,10.5,s.coral_blue),r(-6.5,3.5,-6.5,4.5,7,5.5,s.coral_pink),r(2,3.5,-7,9,7.5,2,s.coral_yellow),r(-7.5,3.5,1.5,-1.5,7.2,7.5,s.coral_purple),!0;case"sandstone_arch":{let o=8+Math.floor(t.r*3),h=11+Math.floor(t.r*4);return r(-o-3,-3,-3.2,-o+2.5,h*.55,3.2,s.sandstone),r(o-2.5,-3,-3.2,o+3,h*.55,3.2,s.desert_sandstone),r(-o-1.5,h*.55,-2.4,-o+2.2,h,2.4,s.desert_sandstone),r(o-2.2,h*.55,-2.4,o+1.5,h,2.4,s.sandstone),r(-o,h-3.2,-2.2,o,h+1.2,2.2,s.desert_sandstone),!0}case"desert_oasis":return r(-8,-1,-8,8,1,8,s.grass),r(-4.5,0,-4.5,4.5,1.2,4.5,s.water),r(5,1,2.5,6.5,12,4,s.jungletree),r(2.5,11.5,0,9,14.5,6.5,s.leaves_o),r(-6.5,1,-4.5,-5,11,-3,s.jungletree),r(-9,10.5,-7,-2.5,13.5,-.5,s.jungleleaves_o),!0;case"desert_butte":{let o=19+Math.floor(t.r*7);return r(-12.5,-4,-10,12.5,o*.25,10,s.sandstone),r(-9.8,o*.25,-7.8,9.8,o*.58,7.8,s.tc_orange),r(-6.8,o*.58,-5.4,6.8,o*.86,5.4,s.tc_red),r(-4,o*.86,-3.2,4,o+.5,3.2,s.desert_sandstone),!0}case"ice_arch":{let o=7+Math.floor(t.r*3),h=11+Math.floor(t.r*5);return r(-o-1.5,-3,-2,-o+2,h,2,s.packed_ice),r(o-2,-3,-2,o+1.5,h,2,s.blue_ice),r(-o,h-3,-2,o,h+1,2,s.packed_ice),r(-o+1,h+1,-1.5,o-1,h+2.5,1.5,s.snow),!0}case"mossy_arch":{let o=6+Math.floor(t.r*3),h=9+Math.floor(t.r*4);return r(-o-1.5,-3,-2,-o+2,h,2,s.mossycobble),r(o-2,-3,-2,o+1.5,h,2,s.stone),r(-o,h-2.5,-2,o,h+1,2,s.moss),!0}case"glacial_ridge":case"iceberg":case"ice_spire_cluster":{let o=15+Math.floor(t.r*8),h=S.st==="peaks"?s.stone:s.packed_ice;return r(-11.5,-4,-8.2,11.5,o*.3,8.2,h),r(-8.4,o*.3,-6,8.4,o*.6,6,s.packed_ice),r(-5.2,o*.6,-4,5.2,o*.85,4,s.blue_ice),r(-2.8,o*.85,-2.4,2.8,o+.8,2.4,s.snow),!0}case"ice_cathedral":{let o=22+Math.floor(t.r*5);return r(-12.5,-4,-9.2,12.5,o*.3,9.2,s.packed_ice),r(-9.2,o*.3,-7,9.2,o*.58,7,s.blue_ice),r(-5.8,o*.58,-4.6,5.8,o*.84,4.6,s.packed_ice),r(-3,o*.84,-2.6,3,o+1,2.6,s.snow),!0}case"rock_spire":{if(S.st==="shore"){let l=11+Math.floor(t.r*13);return r(-4.2,-3,-4.2,4.2,l*.55,4.2,s.stone),r(-2.5,l*.55,-2.5,2.5,l,2.5,s.stone),!0}let o=S.st==="peaks"||S.st==="arctic",h=(o?15:13)+Math.floor(t.r*7);return r(-9.2,-4,-7.8,9.2,h*.34,7.8,s.stone),r(-6.2,h*.34,-5.4,6.2,h*.68,5.4,o?s.tuff??s.stone:s.mossycobble),r(-3.4,h*.68,-3,3.4,h+.6,3,o?s.snow:s.moss),!0}case"sea_stack":{let h=(S.st==="shore"?Math.max(0,Math.floor(S.water)-p):0)+11+Math.floor(t.r*10);return r(-4.5,-3,-4.5,4.5,h*.6,4.5,s.stone),r(-2.8,h*.6,-2.8,2.8,h,2.8,S.st==="shore"?s.grass:s.coral_blue),S.st==="shore"&&r(-2.5,h+2,-2.5,2.5,h+5.5,2.5,s.pine_needles_o),!0}case"waterfall_cliff":case"lush_waterfall":{let o=15+Math.floor(t.r*8),h=t.type==="lush_waterfall";return r(-7.5,-2,-5.5,7.5,o*.45,1,h?s.moss:S.st==="peaks"?s.packed_ice:s.stone),r(-5.5,o*.45,-4.5,5.5,o,.5,h?s.azalea_leaves??s.moss:S.st==="peaks"?s.snow:s.stone),r(-2,0,.4,2,o,1.8,s.water),S.st==="cherry"&&r(-6,o,-3,-1,o+5,2,s.cherry_leaves_o),!0}case"lush_grotto":return r(-8,-2,-7.5,8,3,7.5,s.moss),r(-6,3,-6.5,6,7.5,.5,s.stone),r(-5.5,7.5,-5,5.5,10.5,3.5,s.azalea_leaves??s.moss),r(-3.2,-.5,.5,3.2,.8,5.5,s.water),!0;case"dripstone_cluster":{let o=s.dripstone??s.tc_brown;return r(-6,-2,-6,6,7,6,o),r(-3,7,-3,3,20,3,o),r(-1.5,20,-1.5,1.5,30,1.5,o),!0}case"magma_fissure":{let o=s.dripstone??s.tc_brown,h=s.deepslate??s.basalt;return r(-8,-1,-3,8,2,3,h),r(-2,0,-4,2,19,-2.5,s.lava),r(-5,0,-4,-3,14,-2,o),r(3,0,-4,5,14,-2,o),!0}case"amethyst_geode":return r(-7.5,-1,-7.5,7.5,13,7.5,s.basalt),r(-5.5,1,-5.5,5.5,11,5.5,s.calcite??s.tc_white),r(-4,2,-4,4,10,4,s.amethyst??s.coral_purple),!0;case"shroom_grove":{let o=17+Math.floor(t.r*5);return r(-2,-1,-2,2,o,2,s.mush_stem),r(-7.5,o,-7.5,7.5,o+2.4,7.5,s.mush_red),r(-5.2,o+2.4,-5.2,5.2,o+4.4,5.2,s.mush_red),r(-2.8,o+4.4,-2.8,2.8,o+5.6,2.8,s.tc_white??s.calcite??s.mush_red),r(4.5,-1,2.5,7.2,o*.65,5.2,s.mush_stem),r(1.5,o*.65,-.5,10.2,o*.65+3.2,8.2,s.mush_red),r(-10,o*.56,-7.5,-2.5,o*.56+2.6,0,s.mush_brown),!0}case"bamboo_grove":return r(-5,-2,-5,5,3,5,s.mossycobble),r(-6,0,-5,-3.5,17,-2.5,s.cactus),r(3.5,0,2.5,6,18,5,s.cactus),r(-2,0,4,1,15,6.5,s.jungleleaves_o),!0;case"cherry_pond":return r(-6,-1,-6,6,1,6,s.moss),r(-3.6,0,-3.6,3.6,1.1,3.6,s.water),r(-4.5,1,-3.5,-2.5,7,-1.5,s.cherry_log),r(-6.5,6.5,-5.5,2.5,9.5,1.5,s.cherry_leaves_o),!0;case"boulder":return r(-3.5,-1,-3.5,3.5,3.5,3.5,S.st==="desert"?s.sandstone:s.mossycobble),!0;case"fallen_giant":return r(-8,0,-1.5,8,2.5,1.5,S.st==="darkforest"?s.darkoak:S.st==="taiga"?s.pine:s.tree),!0;case"fossil":return r(-6,0,-3.5,6,4.5,3.5,s.calcite??s.silver_sand),!0;case"ancient_oak":{let o=17+Math.floor(t.r*4),h=S.st==="meadow"?s.azalea_leaves??s.leaves_o:s.leaves_o;return r(-2.5,-2,-2.5,2.5,o*.58,2.5,s.tree),r(-9.5,o*.48,-8.5,9.5,o*.82,8.5,s.leaves_o),r(-6.5,o*.78,-6.5,6.5,o+1.5,6.5,h),!0}case"limestone_arch":{let o=7+Math.floor(t.r*3),h=10+Math.floor(t.r*5);return r(-o-2,-3,-2.2,-o+2,h,2.2,s.stone),r(o-2,-3,-2.2,o+2,h,2.2,s.mossycobble),r(-o,h-3,-2,o,h+1,2,s.stone),r(-o+1,h+1,-1.8,o-1,h+2.4,1.8,S.st==="meadow"?s.azalea_leaves??s.moss:s.moss),!0}case"boulder_cairn":{if(S.st==="plains")return r(-4.2,-2,-3.6,4.2,2,3.6,s.mossycobble),r(-2.6,2,-2.2,2.6,3.2,2.2,s.grass),!0;if(S.st==="arctic")return r(-7,-2,-6,7,3.5,6,s.stone),r(-5.5,3.5,-4.5,5.5,5.5,4.5,s.snow),r(-4.5,5.5,-2.5,.5,12.5,2.5,s.pine_needles_o),!0;let o=S.st==="taiga"||S.st==="shore"?s.pine_needles_o:s.azalea_leaves??s.moss;return r(-5.5,-2,-5.5,5.5,4,5.5,S.st==="shore"?s.sandstone:s.mossycobble),r(-3.2,4,-3.2,3.2,8,3.2,s.stone),r(-2.8,7.5,-2.8,2.8,10.5,2.8,o),!0}case"giant_darkoak":{let o=19+Math.floor(t.r*5);return r(-3.2,-2,-3.2,3.2,o*.58,3.2,s.darkoak),r(-10.5,o*.5,-9.5,10.5,o*.84,9.5,s.darkoak_leaves_o),r(-7,o*.8,-7,7,o+1.5,7,s.darkoak_leaves_o),!0}case"giant_spruce":{let o=24+Math.floor(t.r*5);return r(-2.4,-2,-2.4,2.4,o*.32,2.4,s.pine),r(-7,5,-7,7,o*.48,7,s.pine_needles_o),r(-5,o*.48,-5,5,o*.76,5,s.pine_needles_o),r(-2.8,o*.76,-2.8,2.8,o+1.5,2.8,s.pine_needles_o),r(4.5,3,2,10,o*.68,7.5,s.pine_needles_o),!0}case"giant_sequoia":{let o=33+Math.floor(t.r*11);return r(-4.2,-3,-4.2,4.2,7,4.2,s.tc_red),r(-2.8,7,-2.8,2.8,o*.62,2.8,s.tc_brown),r(-8.2,o*.54,-8.2,8.2,o*.78,8.2,s.pine_needles_o),r(-6,o*.78,-6,6,o*.94,6,s.leaves_o),r(-3.6,o*.94,-3.6,3.6,o+2,3.6,s.pine_needles_o),r(4.5,-2,3.5,9.5,o*.56,8.5,s.tc_red),r(3,o*.48,2,11,o*.76,10,s.pine_needles_o),!0}case"ancient_cherry":{let o=15+Math.floor(t.r*4);return r(-2.4,-2,-2.4,2.4,o*.55,2.4,s.cherry_log),r(-10,o*.45,-8.5,10,o*.82,8.5,s.cherry_leaves_o),r(-6.5,o*.78,-6.5,6.5,o+1.5,6.5,s.cherry_leaves_o),!0}case"cherry_arch":{let o=7+Math.floor(t.r*3),h=10+Math.floor(t.r*5);return r(-o-2,-3,-2,-o+2,h,2,s.stone),r(o-2,-3,-2,o+2,h,2,s.mossycobble),r(-o,h-3,-2,o,h+1,2,s.moss),r(-o-1,h,-3.5,4,h+5.5,3.5,s.cherry_leaves_o),!0}case"giant_kapok":{let o=25+Math.floor(t.r*6);return r(-3.8,-2,-3.8,3.8,7,3.8,s.jungletree),r(-2.2,7,-2.2,2.2,o*.76,2.2,s.jungletree),r(-10.5,o*.72,-10.5,10.5,o*.94,10.5,s.jungleleaves_o),r(-7,o*.92,-7,7,o+2,7,s.jungleleaves_o),!0}case"karst_spire":{let o=21+Math.floor(t.r*7);return r(-5.5,-3,-5.5,5.5,o*.55,5.5,s.stone),r(-3.8,o*.55,-3.8,3.8,o,3.8,s.mossycobble),r(-4.2,o,-4.2,4.2,o+5,4.2,s.jungleleaves_o),!0}case"mesa_butte":{let o=18+Math.floor(t.r*6);return r(-13,-4,-10.5,13,o*.3,10.5,s.tc_brown),r(-10,o*.3,-8.2,10,o*.6,8.2,s.tc_orange),r(-7.2,o*.6,-5.8,7.2,o*.85,5.8,s.tc_red),r(-4.6,o*.85,-3.8,4.6,o+.8,3.8,s.tc_yellow),!0}case"sandstone_monolith":{let o=16+Math.floor(t.r*6);return r(-10.5,-4,-8.5,10.5,o*.32,8.5,s.sandstone),r(-7.5,o*.32,-6.2,7.5,o*.68,6.2,s.desert_sandstone),r(-4.6,o*.68,-3.8,4.6,o+.5,3.8,s.desert_stone),!0}case"sea_arch":{let o=8+Math.floor(t.r*3),h=11+Math.floor(t.r*4);return r(-o-2,-3,-2.5,-o+2,h,2.5,s.stone),r(o-2,-3,-2.5,o+2,h,2.5,s.sandstone),r(-o,h-3,-2.2,o,h+1.5,2.2,s.mossycobble),!0}case"kelp_spire":{let o=18+Math.floor(t.r*7);return r(-7.5,-2,-7.5,7.5,5.5,7.5,s.deepslate??s.stone),r(-5,5.5,-5,5,o*.65,5,s.mossycobble),r(-3,o*.65,-3,3,o,3,s.moss),!0}case"lava_arch":{let o=Math.max(0,Math.floor(S.lava)-p),h=8+Math.floor(t.r*3),l=o+12+Math.floor(t.r*5);return r(-h-2,-4,-2.5,-h+2.5,l,2.5,s.basalt),r(h-2.5,-4,-2.5,h+2,l,2.5,s.obsidian),r(-h,l-3.5,-2.2,h,l+1.5,2.2,s.blackstone??s.basalt),r(-1,0,-1,1,l-3,1,s.lava),!0}case"nether_fungi_grove":return r(-10,-3,-9.2,10,1.5,9.2,s.netherrack),r(-5.5,1.5,-5,5.5,3.2,5,s.crimson_nylium),r(-2.2,3.2,-2.2,1.5,19,1.5,s.crimson_stem),r(-7.5,18,-7.5,5.5,23.5,5.5,s.wart),r(1.5,13,-1,10.5,18.5,8,s.warped_wart),!0;case"sculk_outcrop":return r(-8.5,-2,-8.5,8.5,3,8.5,s.deepslate??s.basalt),r(-6.5,3,-6.5,6.5,6.5,6.5,s.sculk??s.deepslate),r(-4,6.5,-4,4,9.5,4,s.sculk??s.deepslate),r(-1.8,9.5,-1.8,1.8,10.8,1.8,s.sculk_catalyst??s.sculk),!0;case"coastal_arch":{let o=Math.max(0,Math.floor(S.water)-p),h=8+Math.floor(t.r*3),l=o+11+Math.floor(t.r*5);return r(-h-2,-4,-2.5,-h+2.5,l,2.5,s.stone),r(h-2.5,-4,-2.5,h+2,l,2.5,s.sandstone),r(-h,l-3.2,-2.2,h,l+1.2,2.2,s.stone),r(-4,l+1.5,-3,2,l+6.5,3,s.pine_needles_o),!0}}return!1}function ar(S,t,e){if(S._fixedStructs){let m=S._fixedStructs.get(t+","+e);if(m&&El.has(m.type))return m}let i=S.B,n=S.A,s=S.structGrid,c=i.seed+77;if(N(t,e,c)>(Tl[S.st]??.72))return null;let a=Math.floor(t*s+s*.14+N(t,e,c+1)*s*.72),p=Math.floor(e*s+s*.14+N(t,e,c+2)*s*.72),r=S.column(a,p),o=S.st==="deepdark"?23:S.st==="shore"?22:25;if(r.d<o||r.smooth)return null;let h=S.track.cross;if(h&&Math.abs(a-h.x)<75&&Math.abs(p-h.z)<75&&S.track._nearWin(a+.5,p+.5,h.iUp,S.track.qb).d<o+4)return null;let l=N(t,e,c+3),u=N(t,e,c+4)<.5?0:1,f=null;switch(S.st){case"desert":r.band?f=l<.46?"desert_butte":l<.76?"sandstone_arch":"fossil":f=l<.36?"desert_oasis":l<.68?"desert_butte":l<.88?"sandstone_arch":"fossil";break;case"jungle":f=r.fluid?null:l<.24?"giant_kapok":l<.44?"waterfall_cliff":l<.64?"mossy_arch":l<.82?"bamboo_grove":"karst_spire";break;case"taiga":f=r.fluid?null:r.top===n.snow?"rock_spire":l<.28?"giant_sequoia":l<.56?"giant_spruce":l<.72?"waterfall_cliff":l<.86?"boulder_cairn":"rock_spire";break;case"nether":{let m=typeof S.netherZone=="function"?S.netherZone(r.s):"crimson";r.fluid===2?f=l<.42?"lava_arch":l<.74?"lavaspire":"obsidian_spire":m==="soul"?f=l<.56?"soul_fossil":l<.82?"basalt_cluster":"obsidian_spire":m==="basalt"?f=l<.38?"basalt_cluster":l<.64?"lavaspire":l<.84?"obsidian_spire":"lava_arch":m==="crimson"||m==="warped"?f=l<.4?"nether_fungi_grove":l<.64?"lava_arch":l<.84?"lavaspire":"obsidian_spire":f=l<.28?"lava_arch":l<.52?"lavaspire":l<.72?"obsidian_spire":l<.88?"nether_fungi_grove":"basalt_cluster";break}case"shore":r.fluid===1?a>-260&&a<440&&p>30&&p<600?f=r.h<S.water-4&&l<.2?"reef":null:f=r.h<S.water-3?l<.42?"sea_stack":l<.72?"coastal_arch":l<.9?"reef":null:null:f=l<.3?"coastal_arch":l<.56?"waterfall_cliff":l<.8?"rock_spire":"boulder_cairn";break;case"ocean":{let m=typeof S.oceanZone=="function"?S.oceanZone(r.s):"coral_reef";m==="coral_reef"?f=l<.38?"coral_arch":l<.74?"reef":l<.9?"sea_arch":"kelp_spire":m==="ruins"||m==="sea_arches"?f=l<.42?"sea_arch":l<.72?"coral_arch":l<.88?"reef":"sea_stack":m==="kelp_shipwreck"||m==="kelp_forest"?f=l<.46?"kelp_spire":l<.74?"reef":l<.9?"sea_arch":"coral_arch":f=l<.36?"sea_stack":l<.68?"kelp_spire":l<.88?"sea_arch":"coral_arch";break}case"darkforest":f=r.fluid?null:l<.3?"giant_darkoak":l<.72?"shroom_grove":l<.88?"mossy_arch":"fallen_giant";break;case"cherry":f=r.fluid?null:l<.34?"ancient_cherry":l<.58?"cherry_arch":l<.8?"waterfall_cliff":"cherry_pond";break;case"meadow":f=r.fluid?null:l<.36?"giant_sequoia":l<.56?"waterfall_cliff":l<.74?"ancient_oak":l<.9?"boulder_cairn":"limestone_arch";break;case"plains":f=r.fluid?null:l<.46?"ancient_oak":l<.8?"boulder_cairn":l<.9?"limestone_arch":"waterfall_cliff";break;case"peaks":f=r.fluid?null:l<.28?"glacial_ridge":l<.52?"ice_spire_cluster":l<.72?"ice_arch":l<.88?"rock_spire":"waterfall_cliff";break;case"badlands":f=r.fluid?null:l<.3?"mesa_arch":l<.58?"hoodoo":l<.84?"mesa_butte":"fossil";break;case"arctic":f=r.top===n.ice?l<.34?"iceberg":l<.66?"glacial_ridge":l<.86?"ice_cathedral":"ice_arch":l<.28?"glacial_ridge":l<.52?"rock_spire":l<.74?"boulder_cairn":l<.88?"ice_cathedral":"ice_arch";break;case"deepdark":{let m=typeof S.caveSubZone=="function"?S.caveSubZone(r.s):"";(typeof S.caveZone=="function"?S.caveZone(r.s):"deepdark")==="lush"||typeof m=="string"&&m.includes("lush")?f=r.d>=36&&l<.48?"lush_waterfall":"lush_grotto":f="sculk_outcrop";break}}if(!f||Al.has(f)&&r.d<36)return null;if(Rl.has(f))for(let m of[-14,14]){let g=u?a:a+m,_=u?p+m:p;if(S.track.near(g,_,!1).d<22)return null}let d=Math.floor(r.h);return{type:f,x:a,z:p,y:d,r:l,dir:u,key:t+","+e}}function or(S,t){let e=S.A,i=new Map,n=(r,o,h,l)=>{r<-127||r>127||h<-127||h>127||o<-63||o>190||i.set(Ze(r,o,h),l)},s=(r,o,h)=>i.delete(Ze(r,o,h)),c=(r,o,h,l,u,f,d)=>{let m=typeof d=="function";for(let g=o;g<=u;g++)for(let _=r;_<=l;_++)for(let v=h;v<=f;v++)n(_,g,v,m?d(_,g,v):d)},a=(r,o,h)=>N(t.x+r*7+h*3,t.z+o*13+h*5,31),p=(r,o)=>t.dir?[o,r]:[r,o];switch(t.type){case"boulder":{let r=2.4+t.r*2.8;for(let o=-2;o<=r;o++)for(let h=-5;h<=5;h++)for(let l=-5;l<=5;l++){if(h*h+l*l+(o*1.3)**2>r*r+a(h,l,o)*3)continue;let u=S.st,f=a(h,o,l),d=u==="desert"?f<.45?e.sandstone:f<.78?e.desert_stone:e.desert_sandstone:u==="badlands"?f<.5?e.tc_orange:e.tc_red:u==="arctic"||u==="peaks"?o>=r-1?e.snow:f<.5?e.stone:e.cobble:u==="ocean"||u==="shore"?f<.4?e.mossycobble:e.stone:f<.55?e.mossycobble:e.cobble;n(h,o,l,d)}break}case"rock_spire":{if(S.st==="shore"){let v=11+Math.floor(t.r*13),x=3.2+t.r*2.2;for(let y=-4;y<=v;y++){let b=Math.max(0,1-y/(v+1)),M=x*Math.pow(b,.72),w=Math.ceil(M+2);for(let T=-w;T<=w;T++)for(let C=-w;C<=w;C++){let E=a(T,C,y>>1)*1.4;if(T*T+C*C>(M+E)*(M+E))continue;let A=a(T,y,C),P=y%4===0?e.sandstone:A<.25?e.cobble:A<.45?e.mossycobble:e.stone;n(T,y,C,P)}}for(let y=v+1;y<=v+4;y++)n(0,y,0,e.pine);for(let y=-2;y<=2;y++)for(let b=-2;b<=2;b++)y*y+b*b>4||(n(y,v+4,b,e.pine_needles_o),y*y+b*b<=1&&n(y,v+5,b,e.pine_needles_o));break}let o=S.st==="peaks"||S.st==="arctic",h=S.st==="taiga",l=S.st==="meadow",u=(o?15:13)+Math.floor(t.r*7),f=8.4+t.r*1.8,d=7.2+t.r*1.5,m=e.tuff??e.stone,g=e.deepslate??e.stone,_=[[0,0,f,d,u],[4.5,-2.5,f*.58,d*.56,Math.floor(u*.62)]];for(let v=-11;v<=11;v++)for(let x=-10;x<=10;x++){let y=-99;for(let[T,C,E,A,P]of _){let R=v-T,D=x-C,Z=Math.atan2(D,R),tt=1+.16*Math.cos(Z*4+t.r*6.28)+.08*Math.sin(Z*3-t.r*3.14),j=Math.hypot(R/(E*tt),D/(A*tt));if(j>1)continue;let _t=Math.floor(P*Math.pow(1-j,.88));_t>y&&(y=_t)}if(y<-2)continue;let[b,M]=p(v,x),w=S.st==="arctic"?2:Math.floor(u*.42);for(let T=-4;T<=y;T++){let C=a(v,T,x),E=T===y,A;o?A=E&&T>=w||T>=u-3||T>=w&&C<.3?e.snow:C<.25?g:C<.55?m:e.stone:A=E?l&&C<.32?e.azalea_leaves??e.moss:e.moss:C<.3?e.mossycobble:C<.58?e.stone:m,n(b,T,M,A)}}break}case"sea_stack":{let r=S.st==="shore",o=r?Math.max(0,Math.floor(S.water)-t.y):0,h=o+11+Math.floor(t.r*10),l=4+t.r*2.4,u=[e.coral_pink,e.coral_blue,e.coral_yellow,e.coral_purple,e.coral_red??e.coral_pink];for(let f=-6;f<=h;f++){let m=1-Math.max(0,f-o)/(h-o+3),g=l*(.48+.52*m),_=Math.ceil(g+2);for(let v=-_;v<=_;v++)for(let x=-_;x<=_;x++){if(v*v+x*x>(g+a(v,x,f)*1.2)**2)continue;let[y,b]=p(v,x);if(f>=o&&f<=o+3&&Math.abs(y)<=1&&Math.abs(b)<=Math.ceil(l))continue;let M=a(v,f,x);if(r)n(v,f,x,f===h?M<.38?e.moss:e.grass:f<=o+1?e.mossycobble:f%4===0?e.sandstone:M<.25?e.cobble:e.stone);else{let w=u[Math.floor(a(v,x,f+3)*5)];n(v,f,x,f===h&&M<.55?w:f<2&&M<.22?e.magma??e.stone:M<.28?e.mossycobble:M<.58?e.deepslate??e.stone:e.stone)}}}if(r){for(let f=h+1;f<=h+4;f++)n(0,f,0,e.pine);for(let f=-2;f<=2;f++)for(let d=-2;d<=2;d++)f*f+d*d>5||(n(f,h+4,d,e.pine_needles_o),f*f+d*d<=2&&n(f,h+5,d,e.pine_needles_o))}else{for(let f=0;f<6;f++){let d=f/6*Math.PI*2,m=Math.round(Math.cos(d)*2),g=Math.round(Math.sin(d)*2);n(m,h+1,g,u[f%5]),f%2===0&&e.sea_pickle!=null&&n(m,h+2,g,e.sea_pickle)}if(e.bubbles!=null)for(let f=h+1;f<=h+6;f++)n(0,f,0,e.bubbles)}break}case"mossy_arch":{let r=6+Math.floor(t.r*3),o=8+Math.floor(t.r*5),h=S.st==="jungle",l=S.st==="darkforest";for(let d=-r-1;d<=r+1;d++){let m=Math.min(1,Math.abs(d)/(r+1.5)),g=Math.round(o*Math.cos(m*(Math.PI*.48))+(a(d,1,2)-.5)*1.4),_=Math.abs(d)>=r-1,v=_?-4:Math.max(g-3,3),x=_?2:1;for(let y=v;y<=g;y++)for(let b=-x;b<=x;b++){if(Math.abs(b)===x&&!_&&a(d,y,b)<.35)continue;let[M,w]=p(d,b),T=a(d,y,b+5),C=y===g?T<.55?e.moss:e.grass:T<.52?e.mossycobble:T<.78?e.stone:e.cobble;n(M,y,w,C)}if(!_&&a(d,2,9)<(h?.62:.45)){let[y,b]=p(d,a(d,3,9)<.5?-1:1),M=2+Math.floor(a(d,4,9)*(h?5:3));for(let w=1;w<=M;w++)n(y,v-w,b,e.vine)}}let[u,f]=p(-r+1,0);for(let d=Math.floor(o*.65);d<=Math.floor(o*.65)+4;d++)n(u,d,f,l?e.darkoak:h?e.jungletree:e.tree);for(let d=-2;d<=2;d++)for(let m=-2;m<=2;m++)for(let g=0;g<=2;g++)d*d+m*m+g*g>5||n(u+d,Math.floor(o*.65)+4+g,f+m,l?e.darkoak_leaves_o:h?e.jungleleaves_o:e.leaves_o);break}case"fallen_giant":{let r=7+Math.floor(t.r*5),o=S.st==="darkforest",l=S.st==="taiga"?e.pine:o?e.darkoak:e.tree;for(let u=-r;u<=r;u++){let f=u<-r+3,d=f?2:1;for(let m=-d;m<=d;m++)for(let g=0;g<=(f?2:1);g++){if(!f&&Math.abs(m)===1&&g===1&&a(u,m,g)<.38||f&&Math.abs(m)===2&&g===2||!f&&m===0&&g===0&&Math.abs(u)<r-1)continue;let[_,v]=p(u,m);n(_,g,v,g>=1&&a(u,m,7)<.34?e.moss:l)}if(Math.abs(u)%3===1&&a(u,5,11)<(o?.72:.45)){let[m,g]=p(u,u&1?1:-1);n(m,2,g,a(u,6,11)<.5?e.mush_red:e.mush_brown)}}break}case"cherry_pond":{for(let f=-6;f<=6;f++)for(let d=-6;d<=6;d++){let m=Math.atan2(d,f),g=1+.12*Math.sin(m*3+t.r*6.28),_=Math.hypot(f,d)/g;if(_<=3.6)n(f,-2,d,e.stone),n(f,-1,d,e.clay),n(f,0,d,e.water),_<=2.4&&a(f,d,7)<.14&&e.waterlily!=null&&n(f,1,d,e.waterlily);else if(_<=5.8){let v=a(f,d,2);n(f,-1,d,e.stone),n(f,0,d,v<.48?e.moss:v<.74?e.grass:e.mossycobble),v<.18&&_>4.2&&n(f,1,d,v<.09?e.mossycobble:e.cherry_leaves_o)}}let[o,h]=p(-4,-3);for(let f=0;f<=7;f++){let d=f<3?0:f<5?1:2,[m,g]=p(-4+d,-3+Math.floor(d*.6));n(m,f,g,e.cherry_log),f<=2&&n(m-1,f,g,e.cherry_log)}let[l,u]=p(-2,-2);for(let[f,d,m,g]of[[0,0,7,3.8],[3,1,6,2.8],[-2,2,7,2.6]]){let _=Math.ceil(g);for(let v=0;v<=2;v++)for(let x=-_;x<=_;x++)for(let y=-_;y<=_;y++){let b=v===0?g:v===1?g*.85:g*.55;x*x+y*y>b*b+.6||n(l+f+x,m+v,u+d+y,e.cherry_leaves_o)}}for(let[f,d]of[[3,1],[1,3],[-1,2],[2,-2],[4,0]]){let m=2+Math.floor(a(f,d,11)*3);for(let g=1;g<=m;g++)n(l+f,6-g,u+d,g===m?e.cherry_leaves:e.cherry_leaves_o)}break}case"shroom_grove":{let r=e.tc_white??e.calcite??e.mush_stem;for(let l=-9;l<=9;l++)for(let u=-9;u<=9;u++){let f=l*l+u*u;f>82||(n(l,-2,u,e.dirt),n(l,-1,u,e.mossycobble),f<=68&&n(l,0,u,a(l,u,2)<.74?e.moss:e.mossycobble))}let o=(l,u,f,d,m,g,_=0,v=0)=>{for(let M=-2;M<=f;M++){let w=Math.max(0,M)/Math.max(1,f),T=l+Math.round(_*Math.sin(w*Math.PI*.65)),C=u+Math.round(v*Math.sin(w*Math.PI*.65)),E=M<=1&&d>=6?2.1:d>=6?1.35:d>=4?1.05:.75,A=Math.ceil(E);for(let P=-A;P<=A;P++)for(let R=-A;R<=A;R++)P*P+R*R>E*E+.15||n(T+P,M,C+R,e.mush_stem)}let x=l+Math.round(_*Math.sin(Math.PI*.65)),y=u+Math.round(v*Math.sin(Math.PI*.65)),b=Math.max(2,d-2);for(let M=-b;M<=b;M++)for(let w=-b;w<=b;w++){let T=M*M+w*w;if(T<2||T>b*b)continue;let C=Math.abs(M)===0||Math.abs(w)===0||Math.abs(Math.abs(M)-Math.abs(w))<=1;n(x+M,f,y+w,T<=9&&(Math.abs(M)+Math.abs(w))%3===0?e.shroomlight:C?e.mush_stem:e.calcite??e.mush_stem)}for(let M=0;M<=m;M++){let w=M/Math.max(1,m),T=d*Math.sqrt(Math.max(0,1-w*w*.92)),C=M===0?Math.max(0,T-1.55):Math.max(0,T-1.45),E=Math.ceil(T+.5);for(let A=-E;A<=E;A++)for(let P=-E;P<=E;P++){let R=Math.hypot(A,P);if(R>T+.25||M<m&&R<C)continue;let D=g?e.mush_red:e.mush_brown;if(g){let Z=Math.atan2(P,A),tt=M===1&&Math.abs(R-T+.5)<1.2&&(Math.round((Z+Math.PI)/(Math.PI*2)*8)*1-(Z+Math.PI)/(Math.PI*2)*8)**2<.035,j=M===Math.min(m-1,2)&&Math.abs(R-T+.5)<1.2&&(Math.round((Z+Math.PI+.4)/(Math.PI*2)*6)-(Z+Math.PI+.4)/(Math.PI*2)*6)**2<.045,_t=M===Math.max(2,m-1)&&R>=1.5&&R<=3.2&&(Math.abs(A)===2&&P===0||A===0&&Math.abs(P)===2),yt=M===m&&A===0&&P===0&&d>=5;(tt||j||_t||yt)&&(D=r)}n(x+A,f+M,y+P,D)}}},h=17+Math.floor(t.r*5);o(0,0,h,7.4,5,!0,t.dir?1:-1,0),o(6,4,Math.floor(h*.66),4.6,3,!0,1,1),o(-5,6,Math.floor(h*.52),3.6,3,!0,-1,1),o(-6,-4,Math.floor(h*.6),5.4,3,!1,-1,-1),o(5,-6,Math.floor(h*.42),3.8,2,!1,1,-1);break}case"hoodoo":{let r=16+Math.floor(t.r*6),o=[e.tc_brown,e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_orange,e.tc_red,e.tc_brown],h=[[0,0,9.8,8.2,r],[6,-2.2,6.2,5.2,Math.floor(r*.72)],[-5.8,2.5,5.6,4.8,Math.floor(r*.62)]];for(let l=-12;l<=12;l++)for(let u=-10;u<=10;u++){let f=-99;for(let[g,_,v,x,y]of h){let b=l-g,M=u-_,w=Math.atan2(M,b),T=1+.11*Math.sin(w*3+t.r*6.28)+.06*Math.cos(w*5-t.r*3.14),C=Math.hypot(b/(v*T),M/(x*T));if(C>1)continue;let E=C<.28?y:Math.floor(y*Math.pow(1-(C-.28)/.72,.82));E>f&&(f=E)}if(f<-2)continue;let[d,m]=p(l,u);for(let g=-5;g<=f;g++){let _=o[(Math.floor((g+12)/2)%o.length+o.length)%o.length],v=g===f&&f>=2&&a(l,u,5)<.32;n(d,g,m,v?e.red_sand:_)}}break}case"ice_arch":{let r=S.st==="peaks",o=7+Math.floor(t.r*3),h=11+Math.floor(t.r*5);for(let l=-o;l<=o;l++){let u=Math.round(h*Math.cos(l/(o+1)*(Math.PI*.5))+(a(l,1,4)-.5)*1.4),f=Math.abs(l)>=o-1,d=f?-4:Math.max(u-3,4);for(let m=d;m<=u+1;m++)for(let g=-1;g<=1;g++){if(Math.abs(g)===1&&!f&&a(l,m,g)<.32)continue;let[_,v]=p(l,g),x=a(l,m,g),y=m>u?e.snow:r&&f&&m<4&&x<.65?e.stone:x<.45?e.blue_ice:x<.85?e.packed_ice:e.ice;n(_,m,v,y)}if(!f&&Math.abs(l)%2===1){let[m,g]=p(l,0),_=1+Math.floor(a(l,5,1)*3);for(let v=1;v<=_;v++)n(m,d-v,g,v===_?e.ice:e.blue_ice)}}break}case"basalt_cluster":{let r=e.blackstone??e.basalt,o=e.magma??e.glowstone;for(let h=0;h<12;h++){let l=Math.round((a(h,1,7)-.5)*11),u=Math.round((a(h,2,7)-.5)*11),f=6+Math.floor(a(h,3,7)*15),d=a(h,4,7)<.55?1:0;for(let m=-4;m<=f;m++)for(let g=-d;g<=d;g++)for(let _=-d;_<=d;_++){if(Math.abs(g)+Math.abs(_)>d)continue;let v=a(l+g,m,u+_);n(l+g,m,u+_,m===f?e.basalt_top:m<=1&&v<.18?o:v<.25?r:e.basalt)}}for(let h=-1;h<=1;h++)for(let l=-1;l<=1;l++)n(h,0,l,h===0&&l===0?e.lava:o);break}case"fossil":{let r=e.calcite??e.silver_sand,o=5+Math.floor(t.r*4);for(let h=-o;h<=o;h++){let[l,u]=p(h,0);n(l,-1,u,S.st==="badlands"?e.red_sand:e.desert_sand),n(l,0,u,r),h&1||n(l,1,u,r)}for(let h=-o+1;h<o;h+=2){let l=1-Math.abs(h)/(o+4),u=Math.max(2,Math.round(4*l));for(let f of[-1,1])for(let d=1;d<=u;d++){let m=d<=2?d:u+1-Math.floor((d-2)*.5),[g,_]=p(h,f*d);if(n(g,m,_,r),d===u){n(g,m+1,_,r);let[v,x]=p(h,f*(d-1));n(v,m+2,x,r)}}}break}case"reef":{let r=[e.coral_blue,e.coral_pink,e.coral_purple,e.coral_yellow,e.coral_red??e.coral_pink],o=[[0,0,4.2,0],[6,3,3.4,1],[-6,2,3.5,2],[2,-6,3.2,3],[-5,-5,3,4]];for(let l=0;l<o.length;l++){let[u,f,d,m]=o[l],g=(m+Math.floor(t.r*5))%5,_=r[g],v=r[(g+1)%5],x=Math.ceil(d+1);for(let y=-2;y<=Math.ceil(d);y++)for(let b=-x;b<=x;b++)for(let M=-x;M<=x;M++)b*b+M*M+(y*1.45)**2>d*d+a(u+b,f+M,y)*1.8||n(u+b,y,f+M,a(b,y,M+l)<.24?v:_)}let h=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]];for(let l=0;l<11;l++){let u=l/11*Math.PI*2+t.r*4.2,f=l<3?2.5+l*1.2:5.5+a(l,1,19)*5,d=Math.round(Math.cos(u)*f),m=Math.round(Math.sin(u)*f),g=r[(l+Math.floor(t.r*5))%5],_=r[(l+2+Math.floor(t.r*5))%5],v=2+Math.floor(a(l,2,19)*3);for(let y=-1;y<=v;y++)n(d,y,m,g);let x=3+l%2;for(let y=0;y<x;y++){let[b,M]=h[(l*3+y*2)%h.length],w=3+Math.floor(a(l,y,23)*4),T=d,C=m,E=v;for(let A=1;A<=w;A++)(A===1||A===3)&&(T+=b,C+=M),E+=A===1?0:1,n(T,E,C,A===w&&a(l,y,27)<.35?_:g),A===2&&w>=5&&(n(T-M,E,C+b,g),n(T-M,E+1,C+b,g));y===0&&e.sea_pickle!=null&&a(l,y,31)<.55&&n(T,E+1,C,e.sea_pickle)}}if(e.bubbles!=null)for(let[l,u]of[[0,0],[5,-3],[-4,4]])for(let f=3;f<=9;f++)n(l,f,u,e.bubbles);break}case"iceberg":{let r=13+Math.floor(t.r*8),o=[[0,0,10.5,8.2,r],[5.8,2.2,6.2,5.4,Math.floor(r*.62)],[-5.4,-2,5.8,4.8,Math.floor(r*.52)]];for(let h=-12;h<=12;h++)for(let l=-10;l<=10;l++){let u=-99;for(let[m,g,_,v,x]of o){let y=h-m,b=l-g,M=Math.atan2(b,y),w=1+.14*Math.cos(M*4+t.r*6.28),T=Math.hypot(y/(_*w),b/(v*w));if(T>1)continue;let C=Math.floor(x*Math.pow(1-T,.84));C>u&&(u=C)}if(u<-2)continue;let[f,d]=p(h,l);for(let m=-5;m<=u;m++){let g=a(h,m,l),_=m>=u-1?e.snow:Math.abs(h-l)<=1&&g<.42||g<.28?e.blue_ice:g<.88?e.packed_ice:e.ice;n(f,m,d,_)}}break}case"soul_fossil":{let r=e.calcite??e.silver_sand,o=e.soul_soil??e.basalt,h=e.soul_fire,l=10;for(let u=-l;u<=l;u++){let[f,d]=p(u,0);if(n(f,-1,d,o),n(f,0,d,r),n(f,1,d,r),Math.abs(u)%2===0&&n(f,2,d,r),!(u&1)){let m=1-Math.abs(u)/(l+6),g=Math.max(3,Math.round(5*m));for(let _ of[-1,1])for(let v=1;v<=g;v++){let[x,y]=p(u,_*v),b=v<=2?v+1:4+(v-2);if(n(x,b,y,r),v===g){for(let T=1;T<=3;T++)n(x,b+T,y,r);let[M,w]=p(u,_*(v-1));n(M,b+4,w,r)}}}}for(let u=0;u<10;u++){let f=Math.round((a(u,1,17)-.5)*(l*2+2)),d=(u&1?1:-1)*(3+Math.floor(a(u,2,17)*3)),[m,g]=p(f,d);n(m,-1,g,o),n(m,0,g,o),h!=null&&n(m,1,g,h)}break}case"lavaspire":{let r=e.blackstone??e.basalt,o=e.magma??e.glowstone,h=24+Math.floor(t.r*14),l=9,u=7.8;for(let m=-10;m<=10;m++)for(let g=-9;g<=9;g++){let _=Math.atan2(g,m),v=1+.14*Math.cos(_*4+t.r*6.28),x=Math.hypot(m/(l*v),g/(u*v));if(x>1)continue;let y=Math.floor(h*Math.pow(1-x,.86)),[b,M]=p(m,g);for(let w=-4;w<=y;w++){let T=a(m,w,g),C=w<5&&T<.62?r:T<.08?e.glowstone:T<.22?o:T<.42?e.basalt:e.netherrack;n(b,w,M,C)}}for(let m=-1;m<=1;m++)for(let g=-1;g<=1;g++)n(m,h,g,m===0&&g===0?e.lava:e.glowstone);let f=Math.floor(h*.72),d=5;for(let m of[1,-1]){for(let y=1;y<=d;y++){let[b,M]=p(0,m*y);n(b,f,M,r),n(b,f+1,M,e.lava)}let[g,_]=p(0,m*(d+1));for(let y=f+1;y>=-1;y--)if(n(g,y,_,e.lava),y<f-4){let[b,M]=p(1,m*(d+1));n(b,y,M,e.lava)}let[v,x]=p(0,m*(d+2));for(let y=-2;y<=2;y++)for(let b=-2;b<=2;b++){let M=Math.abs(y)===2||Math.abs(b)===2;n(v+y,-1,x+b,M?o:e.lava)}}break}case"obsidian_spire":{let r=e.magma??e.glowstone,o=22+Math.floor(t.r*18);for(let h=-3;h<=o;h++){let l=Math.max(0,Math.round((1-h/(o+2))*3.8));for(let u=-l;u<=l;u++)for(let f=-l;f<=l;f++){if(u*u+f*f>l*l+.7)continue;let d=a(u,h,f);n(u,h,f,d<.08?r:d<.14?e.glowstone:d<.34?e.basalt:e.obsidian)}}n(0,o+1,0,r);break}case"dripstone_cluster":{let r=e.dripstone??e.tc_brown,o=e.tuff??e.stone,h=e.deepslate??e.stone,l=e.pointed_dripstone_up??r;for(let f=-8;f<=8;f++)for(let d=-8;d<=8;d++){let m=f*f+d*d;m>64||(m<=22?(n(f,-1,d,h),n(f,0,d,m<=12?e.water:a(f,d,19)<.55?r:o)):a(f,d,20)<.72&&n(f,0,d,a(f,d,21)<.55?r:o))}let u=28+Math.floor(t.r*7);for(let f=-2;f<=u;f++){let d=Math.abs(f/u-.5)*2,m=d>.7?3:d>.4?2:d>.14?1:0;for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++){if(Math.abs(g)+Math.abs(_)>m+(d>.85?1:0))continue;let v=a(g,f,_);n(g,f,_,f<=1&&v<.35?o:v<.82?r:e.tc_brown)}}for(let f=0;f<14;f++){let d=f/14*Math.PI*2+t.r*2.5+(a(f,2,14)-.5)*.4,m=3.2+a(f,1,14)*5.2,g=Math.round(Math.cos(d)*m),_=Math.round(Math.sin(d)*m),v=7+Math.floor(Math.pow(a(f,3,14),1.1)*20);for(let x=-2;x<=v;x++){let y=x<v*.25?2:x<v*.62?1:0;for(let b=-y;b<=y;b++)for(let M=-y;M<=y;M++){if(Math.abs(b)+Math.abs(M)>y)continue;let w=a(g+b,x,_+M),T=x<=0&&w<.38?o:w<.82?r:e.tc_brown;n(g+b,x,_+M,T)}}n(g,v+1,_,l)}n(4,1,-3,e.shroomlight),n(-4,1,3,e.shroomlight);break}case"magma_fissure":{let r=e.dripstone??e.tc_brown,o=e.deepslate??e.basalt,h=e.tuff??e.stone,l=e.magma??e.glowstone,u=8;for(let f=-u;f<=u;f++)for(let d=-4;d<=4;d++){let[m,g]=p(f,d);if(Math.abs(d)<=1)n(m,-2,g,e.obsidian),n(m,-1,g,e.lava),n(m,0,g,e.lava);else{let _=1+Math.floor(a(f,d,31)*4);for(let v=-2;v<=_;v++){let x=a(f,v,d),y=x<.14?l:x<.48?r:x<.78?e.basalt:h;n(m,v,g,y)}}}for(let f of[-4,4]){let[d,m]=p(f,-3),g=12+Math.floor(a(f,3,33)*10);for(let _=0;_<=g;_++){let v=_<g*.35?2:_<g*.7?1:0;for(let x=-v;x<=v;x++)for(let y=-v;y<=v;y++)Math.abs(x)+Math.abs(y)>v||n(d+x,_,m+y,_<2?e.basalt:r)}}for(let f=-1;f<=1;f++){let[d,m]=p(f,-4),[g,_]=p(f,-3);for(let v=-1;v<=20;v++)n(d,v,m,v%5===0?e.obsidian:o),v<=18&&(f===0||v<14)&&n(g,v,_,e.lava)}break}case"amethyst_geode":{let r=e.amethyst??e.coral_purple,o=e.amethyst_cluster??r,h=e.calcite??e.tc_white,l=e.deepslate??e.basalt,u=8;for(let f=-2;f<=u*2-1;f++){let d=f-u+1;for(let m=-u;m<=u;m++)for(let g=-u;g<=u;g++){let _=Math.hypot(m,d,g);if(_>u+.45||_<u-2.8)continue;let[v,x]=p(m,g);v>1&&d>-3||(_>u-.95?n(v,f,x,a(m,f,g)<.62?e.basalt:e.obsidian):_>u-1.85?n(v,f,x,h):n(v,f,x,_<u-2.35&&a(m,f,g)<.3?o:r))}}for(let[f,d,m]of[[0,0,7],[-2,1,6],[1,-2,5],[-3,-2,6],[-1,3,5],[-4,0,8]]){let[g,_]=p(f,d);for(let v=1;v<=m;v++)n(g,v,_,v===m?o:r)}for(let f=1;f<=5;f++)for(let d=-3;d<=3;d++){let[m,g]=p(f,d);n(m,-1,g,l),Math.abs(d)<=2&&f<=4&&n(m,0,g,e.water)}n(0,1,0,e.shroomlight);break}case"lush_waterfall":{let r=e.deepslate??e.stone,o=e.tuff??e.stone,h=e.azalea_leaves??e.moss,l=e.glow_berries??e.vine,u=17+Math.floor(t.r*6),f=8;for(let v=-3;v<=u;v++){let x=Math.max(0,v)/u,y=Math.round(6.5-x*2.8+(v>=u-2?2.2:0)),b=Math.round(f*(1-x*.22));for(let M=-b;M<=b;M++){let w=Math.round(M*M/(f*2.6));for(let T=-y;T<=Math.min(2,1-w+(v>=u-2?2:0));T++){let[C,E]=p(M,T),A=a(M,v,T),P=v===u||v>=u-1&&T>=0,R=v%4===0&&T>=-w,D=P?A<.48?h:e.moss:R?A<.35?h:e.moss:v<=2?A<.55?e.clay:e.moss:A<.28?e.moss:A<.56?e.stone:A<.82?o:r;n(C,v,E,D)}}}for(let[v,x,y]of[[-5,-1,u+1],[5,-1,u+1],[-6,1,5],[6,1,6]]){let[b,M]=p(v,x);if(y>u)for(let T=u;T<=u+3;T++)n(b,T,M,e.tree);let w=y>u?2:1;for(let T=-w;T<=w;T++)for(let C=-w;C<=w;C++)for(let E=0;E<=2;E++)T*T+C*C+E*E>(w===2?6:3)||n(b+T,(y>u?u+3:y)+E,M+C,a(T+v,E,C+x)<.72?h:e.moss)}for(let v=-f+2;v<=f-2;v++){if(Math.abs(v)<=1||a(v,3,17)>.72)continue;let[x,y]=p(v,2-Math.floor(v*v/(f*3))),b=4+Math.floor(a(v,4,17)*7);for(let M=1;M<=b;M++)n(x,u-1-M,y,l)}for(let v=0;v<=u;v++)for(let x=-1;x<=1;x++){let[y,b]=p(x,1);n(y,v,b,e.water)}for(let v=-7;v<=7;v++)for(let x=0;x<=7;x++){let y=v*v/36+(x-3.5)*(x-3.5)/14;if(y>1.15)continue;let[b,M]=p(v,x);n(b,-2,M,e.stone),n(b,-1,M,y<=.55?e.clay:e.moss),n(b,0,M,y<=.65?e.water:a(v,x,4)<.55?e.moss:e.clay),y>.68&&y<1.05&&a(v,x,9)<.24&&n(b,1,M,h)}let[d,m]=p(0,2);n(d,-1,m,e.shroomlight);let[g,_]=p(0,0);n(g,u-2,_,e.shroomlight);break}case"lush_grotto":{let r=e.tuff??e.stone,o=e.azalea_leaves??e.moss,h=e.glow_berries??e.vine,l=10+Math.floor(t.r*3);for(let g=-8;g<=8;g++)for(let _=-7;_<=7;_++){let v=g*g/64+_*_/49;if(v>1.05)continue;let[x,y]=p(g,_),b=(-_+6)/13,M=Math.max(0,1-v),w=Math.max(0,Math.round(b*6*Math.pow(M,.35))),T=_>=0&&_<=5&&Math.abs(g)<=4&&g*g/18+(_-2.5)*(_-2.5)/7<=1;if(T){n(x,-2,y,e.stone),n(x,-1,y,a(g,_,3)<.72?e.clay:e.moss),n(x,0,y,e.water);continue}for(let C=-3;C<=w;C++){let E=a(g,C,_),P=C===w?E<.64?e.moss:E<.84?e.clay:e.stone:C===w-1&&E<.32?e.clay:E<.58?e.stone:r;n(x,C,y,P)}!T&&w<=3&&v<.88&&a(g,_,11)<.16&&(n(x,w+1,y,o),a(g,_,12)<.45&&n(x,w+2,y,o))}for(let g=-7;g<=7;g++){let _=-6+Math.round(g*g/14),v=Math.round(l-g*g/22);for(let x=2;x<=v;x++)for(let y=_-1;y<=_+(x>=v-2?4:1);y++){if(x<v-2&&y>_+1)continue;let[b,M]=p(g,y),w=a(g,x,y),T=x===v?w<.58?e.moss:o:x===v-2&&y>=_+2||w<.25?e.moss:w<.72?e.stone:r;n(b,x,M,T)}for(let x=2;x<=4;x++){if(a(g,x,19)>.58)continue;let[y,b]=p(g,_+x),M=3+Math.floor(a(g,x,23)*5);for(let w=1;w<=M&&!(v-2-w<=1);w++)n(y,v-2-w,b,h)}}let[u,f]=p(0,2);n(u,-1,f,e.shroomlight);let[d,m]=p(-3,-3);n(d,4,m,e.shroomlight);break}case"glacial_ridge":{let r=S.st==="peaks",o=12+Math.floor(t.r*3),h=16+Math.floor(t.r*8),l=7.5;for(let u=-o;u<=o;u++){let f=Math.pow(Math.max(0,1-Math.abs(u)/(o+1)),.85),d=Math.round(h*f*(.86+.14*Math.cos(u*.42+t.r*5))),m=Math.max(2,Math.round(l*(.45+.55*f)));for(let g=-m;g<=m;g++){let _=Math.max(0,1-Math.abs(g)/(m+.8)),v=Math.floor(d*Math.pow(_,.92));if(v<-2)continue;let[x,y]=p(u,g);for(let b=-4;b<=v;b++){let M=a(u,b,g),T=b>=v-1||b>=v-2&&g>=0?e.snow:r&&b<4&&M<.72?M<.35?e.tuff??e.stone:e.stone:M<.42?e.blue_ice:M<.88?e.packed_ice:e.ice;n(x,b,y,T)}}}break}case"mesa_arch":{let r=10+Math.floor(t.r*3),o=14+Math.floor(t.r*5),h=[e.tc_brown,e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_orange,e.tc_red];for(let l=-r-4;l<=r+4;l++){let u=Math.abs(l),f=Math.min(1,u/(r+4.2)),d=Math.round(o*Math.pow(Math.cos(f*(Math.PI*.47)),.85)),m=r-2.5,g=u<m?Math.round((o-4.2)*Math.pow(Math.cos(u/m*(Math.PI*.5)),.78)):-6,_=u<m?Math.max(g,4):-6;for(let v=_;v<=d;v++){let x=Math.max(0,v)/Math.max(1,o),y=u>=m?Math.round(3.6-x*1.4):v>=d-2?2:1,b=h[(Math.floor((v+10)/2)%h.length+h.length)%h.length];for(let M=-y;M<=y;M++){if(Math.abs(M)===y&&y>=2&&(Math.abs(l)+v)%3===0&&u<m)continue;let[w,T]=p(l,M);n(w,v,T,v===d&&a(l,M,3)<.22?e.red_sand:b)}}}break}case"bamboo_grove":{for(let r=-6;r<=6;r++)for(let o=-6;o<=6;o++){let h=r*r+o*o;if(!(h>38))if(n(r,-2,o,e.stone),n(r,-1,o,e.mossycobble),h<=6)n(r,0,o,e.water);else{let l=a(r,o,4);n(r,0,o,l<.58?e.moss:l<.82?e.mossycobble:e.grass)}}for(let[r,o,h]of[[-3,-2,3],[4,-1,4],[-1,4,3]])for(let l=0;l<=h;l++)for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++)Math.abs(u)+Math.abs(f)>(l<h?2:1)||n(r+u,l,o+f,l===h?e.moss:a(r+u,l,o+f)<.6?e.mossycobble:e.stone);for(let r=0;r<24;r++){let o=r/24*Math.PI*2+t.r*3,h=2.6+a(r,1,15)*6.4,l=Math.round(Math.cos(o)*h),u=Math.round(Math.sin(o)*h),f=9+Math.floor(a(r,3,15)*13);for(let d=-1;d<=f;d++)n(l,d,u,d%3===0?e.moss:e.cactus);n(l+1,f-1,u,e.jungleleaves_o),n(l-1,f,u,e.jungleleaves_o),n(l,f,u+1,e.jungleleaves_o),n(l,f+1,u,e.jungleleaves_o)}break}case"desert_oasis":{for(let h=-8;h<=8;h++)for(let l=-8;l<=8;l++){let u=Math.atan2(l,h),f=1+.12*Math.sin(u*3+t.r*6.28),d=Math.hypot(h,l)/f;if(d<=4.3)n(h,-2,l,e.sandstone),n(h,-1,l,d<=2.4?e.clay:e.sand),n(h,0,l,e.water);else if(d<=7.4){n(h,-2,l,e.sandstone),n(h,-1,l,e.sand);let m=a(h,l,6);n(h,0,l,d<=5.8?m<.68?e.grass:e.moss:m<.55?e.grass:e.sand)}}let o=[[5,3,1,0,14],[-5,3,-1,0,12],[1,-6,0,-1,15],[-5,-4,-1,-1,11],[6,-3,1,-1,13]];for(let h=0;h<o.length;h++){let[l,u,f,d,m]=o[h],g=m+Math.floor(a(h,1,13)*2),_=l,v=u;for(let M=0;M<=g;M++)(M===4||M===8||M===11)&&(_+=f,v+=d),n(_,M,v,e.jungletree);let x=e.leaves_o,y=e.jungleleaves_o;n(_,g+1,v,y),n(_,g+2,v,x);let b=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]];for(let M=0;M<b.length;M++){let[w,T]=b[M],C=w!==0&&T!==0,E=M&1?y:x;n(_+w,g+1,v+T,E),n(_+w,g+2,v+T,x),n(_+w*2,g+1,v+T*2,E),n(_+w*2,g,v+T*2,y),C?n(_+w*3,g-1,v+T*3,E):(n(_+w*3,g,v+T*3,E),n(_+w*3,g-1,v+T*3,y),n(_+w*4,g-1,v+T*4,x))}}for(let[h,l]of[[4,6],[-6,0],[3,-6]])for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++)Math.abs(u)+Math.abs(f)>1||n(h+u,1,l+f,u===0&&f===0?e.desert_sandstone:e.sandstone);break}case"desert_butte":{let r=19+Math.floor(t.r*7),o=[[0,0,13,10.2,r],[7.5,1.5,7.2,6.2,Math.floor(r*.66)],[-7.2,-1.8,6.8,5.8,Math.floor(r*.58)]];for(let h=-15;h<=15;h++)for(let l=-12;l<=12;l++){let u=-99;for(let[m,g,_,v,x]of o){let y=h-m,b=l-g,M=Math.atan2(b,y),w=1+.14*Math.sin(M*4+t.r*6.28)+.08*Math.cos(M*7-t.r*4.2),T=Math.hypot(y/(_*w),b/(v*w));if(T>1)continue;let C=Math.floor(x*Math.pow(1-T,.76));C>u&&(u=C)}if(u<-2)continue;let[f,d]=p(h,l);for(let m=-5;m<=u;m++){let g=a(h,m,l),_;if(m<=1)_=g<.45?e.sandstone:g<.78?e.desert_sand:e.desert_sandstone;else if(m===u&&u>=r-4&&g<.52)_=g<.28?e.desert_sand:e.sandstone;else{let v=(Math.floor(m/3)%5+5)%5;_=v===0?e.tc_red:v===1?e.tc_orange:v===2?e.desert_stone:v===3?e.tc_brown:e.tc_orange,g<.18&&(_=e.desert_sandstone)}n(f,m,d,_)}}break}case"sandstone_arch":{let r=8+Math.floor(t.r*3),o=11+Math.floor(t.r*4);for(let h=-r-3;h<=r+3;h++){let l=Math.abs(h),u=Math.min(1,l/(r+3.2)),f=Math.round(o*Math.pow(Math.cos(u*(Math.PI*.47)),.88)),d=r-2.2,m=l<d?Math.round((o-3.6)*Math.pow(Math.cos(l/d*(Math.PI*.5)),.8)):-5,g=l<d?Math.max(m,4):-5;for(let _=g;_<=f;_++){let v=Math.max(0,_)/Math.max(1,o),x=l>=d?Math.round(3.2-v*1.3):_>=f-1?2:1;for(let y=-x;y<=x;y++){if(Math.abs(y)===x&&x>=2&&l<d&&(Math.abs(h)+_)%3===0)continue;let[b,M]=p(h,y),w=_===f?e.desert_sandstone:_%4===0?e.desert_stone:_%2===0?e.desert_sandstone:e.sandstone;n(b,_,M,w)}}}break}case"waterfall_cliff":{let r=S.st==="peaks",o=S.st==="cherry",h=S.st==="jungle",l=S.st==="taiga",u=S.st==="meadow",f=S.st==="shore",d=(h?18:15)+Math.floor(t.r*9),m=h?6:5;for(let g=-4;g<=d;g++){let _=Math.max(2,Math.round(5.5-g/(d+2)*2.5));for(let v=-m;v<=m;v++)if(!(Math.abs(v)===m&&g>d*.65))for(let y=-_;y<=0;y++){let[b,M]=p(v,y),w=a(v,g,y),T=g%5===0&&y===0&&(h||l||u),C=g===d?r?e.snow:o||h||l||u?e.moss:e.grass:r&&g>d-3?e.snow:f&&g%4===0?e.sandstone:T?u?e.azalea_leaves??e.moss:e.moss:w<(l||h?.42:.25)?e.mossycobble:w<.55?e.cobble:e.stone;n(b,g,M,C)}}for(let g=0;g<=d;g++)for(let _=-1;_<=1;_++){if(Math.abs(_)===1&&g>d-2)continue;let[v,x]=p(_,1),y=r&&(Math.abs(_)===1||a(_,g,7)<.35);n(v,g,x,y?a(_,g,8)<.5?e.blue_ice:e.packed_ice:e.water)}for(let g=-5;g<=5;g++)for(let _=1;_<=6;_++){let v=g*g+(_-3)*(_-3);if(v>18)continue;let[x,y]=p(g,_);n(x,-1,y,e.clay),n(x,0,y,v<=9?r&&v>5?e.ice:e.water:r?e.snow:e.mossycobble)}if(o||h||l||u||f){if(o||h)for(let y of[-m+1,m-1]){let[b,M]=p(y,1),w=h?7:4;for(let T=1;T<=w;T++)n(b,d-T,M,o?e.cherry_leaves_o:e.vine)}let[g,_]=p(-m+2,-1),v=h?e.jungletree:o?e.cherry_log:l||f?e.pine:e.tree,x=h?e.jungleleaves_o:o?e.cherry_leaves_o:l||f?e.pine_needles_o:e.leaves_o;for(let y=d+1;y<=d+5;y++)n(g,y,_,v);for(let y=-2;y<=2;y++)for(let b=-2;b<=2;b++)for(let M=0;M<=2;M++)y*y+b*b+M*M>5||n(g+y,d+5+M,_+b,x)}break}case"coral_arch":{let r=9+Math.floor(t.r*3),o=13+Math.floor(t.r*4),h=[e.coral_blue,e.coral_pink,e.coral_purple,e.coral_yellow,e.coral_red??e.coral_pink];for(let l=-r-3;l<=r+3;l++){let u=Math.abs(l),f=Math.min(1,u/(r+3.2)),d=Math.round(o*Math.pow(Math.cos(f*(Math.PI*.47)),.86)),m=r-2.2,g=u<m?Math.round((o-3.6)*Math.pow(Math.cos(u/m*(Math.PI*.5)),.8)):-5,_=u<m?Math.max(g,4):-5;for(let v=_;v<=d;v++){let x=Math.max(0,v)/Math.max(1,o),y=u>=m?Math.round(3.4-x*1.4):v>=d-1?2:1;for(let b=-y;b<=y;b++){if(Math.abs(b)===y&&y>=2&&u<m&&a(l,v,b)<.35)continue;let[M,w]=p(l,b),T=h[(Math.floor((l+v+24)/3)%5+5)%5];n(M,v,w,T)}}if(Math.abs(l)%3===0&&u<=r+1){let[v,x]=p(l,0),y=h[(Math.abs(l)+2)%5],[b,M]=p(l>0?1:-1,l&1?1:-1);if(n(v,d+1,x,y),n(v,d+2,x,y),n(v+b,d+2,x+M,y),n(v+b,d+3,x+M,y),n(v-b,d+3,x,y),e.sea_pickle!=null&&Math.abs(l)<=3&&n(v,d+3,x,e.sea_pickle),l===0&&e.bubbles!=null)for(let w=d+4;w<=d+9;w++)n(v,w,x,e.bubbles)}}break}case"ice_spire_cluster":{let r=S.st==="peaks",o=[[0,0,8.2,7,17+Math.floor(t.r*6)],[5.5,-2.5,5.5,4.8,12+Math.floor(t.r*5)],[-5.2,3,5.2,4.5,11+Math.floor(t.r*4)]];for(let h=-11;h<=11;h++)for(let l=-10;l<=10;l++){let u=-99;for(let[m,g,_,v,x]of o){let y=h-m,b=l-g,M=Math.atan2(b,y),w=1+.14*Math.cos(M*4+t.r*6.28),T=Math.hypot(y/(_*w),b/(v*w));if(T>1)continue;let C=Math.floor(x*Math.pow(1-T,.86));C>u&&(u=C)}if(u<-2)continue;let[f,d]=p(h,l);for(let m=-4;m<=u;m++){let g=a(h,m,l),_=m>=u-1?e.snow:r&&m<3&&g<.65?e.stone:g<.36?e.blue_ice:g<.88?e.packed_ice:e.ice;n(f,m,d,_)}}break}case"ice_cathedral":{let r=22+Math.floor(t.r*5),o=[[0,0,11.5,9.2,r],[-7.2,1,6.2,5.6,Math.floor(r*.68)],[7.2,-1,6.2,5.6,Math.floor(r*.64)]];for(let h=-13;h<=13;h++)for(let l=-10;l<=10;l++){let u=-99;for(let[g,_,v,x,y]of o){let b=h-g,M=l-_,w=Math.atan2(M,b),T=1+.14*Math.cos(w*4+t.r*6.28),C=Math.hypot(b/(v*T),M/(x*T));if(C>1)continue;let E=Math.floor(y*Math.pow(1-C,.85));E>u&&(u=E)}if(u<-2)continue;let[f,d]=p(h,l),m=Math.abs(h)<=3?Math.round(7.5*Math.cos(h/3.8*(Math.PI*.5))):-99;for(let g=-5;g<=u;g++){if(g>=1&&g<=m&&Math.abs(l)<=5)continue;let _=a(h,g,l),x=g>=u-1||g>=u-2&&_<.45?e.snow:g<=m+2&&Math.abs(h)<=4||_<.36?e.blue_ice:_<.88?e.packed_ice:e.ice;n(f,g,d,x)}}break}case"ancient_oak":{let r=17+Math.floor(t.r*4),o=S.st==="meadow",h=e.azalea_leaves??e.leaves_o;for(let f=-6;f<=6;f++)for(let d=-6;d<=6;d++)f*f+d*d>34||(n(f,-2,d,e.dirt),n(f,-1,d,e.mossycobble),f*f+d*d<=26&&n(f,0,d,a(f,d,2)<.55?e.moss:e.grass));for(let f=0;f<6;f++){let d=f/6*Math.PI*2+t.r*2.1;for(let m=1;m<=5;m++){let g=Math.round(Math.cos(d)*m),_=Math.round(Math.sin(d)*m),v=Math.max(0,4-m);for(let x=-1;x<=v;x++)n(g,x,_,x===v&&m>=4&&a(g,_,5)<.45?e.moss:e.tree)}}for(let f=0;f<=Math.floor(r*.62);f++){let d=f<4?2.2:1.7,m=Math.ceil(d);for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++)g*g+_*_>d*d+.3||n(g,f,_,f<=2&&a(g,f,_)<.22?e.moss:e.tree)}let l=[[5,2,r-5,4.8],[-5,3,r-4,4.6],[2,-5,r-5,4.5],[-4,-4,r-6,4.2],[0,0,r-2,5.2]],u=Math.floor(r*.52);for(let f=0;f<l.length;f++){let[d,m,g,_]=l[f],v=6;for(let y=1;y<=v;y++){let b=Math.round(d*y/v),M=Math.round(m*y/v),w=Math.round(u+(g-u)*y/v);n(b,w,M,e.tree),y<=4&&n(b,w-1,M,e.tree)}let x=Math.ceil(_);for(let y=-2;y<=3;y++)for(let b=-x;b<=x;b++)for(let M=-x;M<=x;M++){if(b*b+M*M+(y*1.45)**2>_*_+a(d+b,g+y,m+M)*3.5)continue;let T=a(d+b,g+y,m+M+f);n(d+b,g+y,m+M,o&&T<.24?h:e.leaves_o)}}for(let[f,d]of[[6,1],[-6,2],[1,-6],[-5,-3]]){let m=2+Math.floor(a(f,d,19)*3);for(let g=0;g<m;g++)n(f,r-8-g,d,e.vine)}break}case"limestone_arch":{let r=7+Math.floor(t.r*3),o=10+Math.floor(t.r*5),h=S.st==="meadow",l=e.calcite??e.stone,u=h?e.azalea_leaves??e.moss:e.moss;for(let m=-r-2;m<=r+2;m++){let g=Math.min(1,Math.abs(m)/(r+2.2)),_=Math.round(o*Math.cos(g*(Math.PI*.47))+(a(m,1,6)-.5)*1.6),v=Math.abs(m)>=r-1,x=v?-5:Math.max(_-3,4),y=v?2:1;for(let b=x;b<=_+1;b++)for(let M=-y;M<=y;M++){if(Math.abs(M)===y&&a(m,b,M)<.36)continue;let[w,T]=p(m,M),C=a(m,b,M+3),E=b>_?C<.48?u:e.grass:b%5===0&&C<.55?l:C<.38?e.mossycobble:C<.65?e.stone:e.cobble;n(w,b,T,E)}if(!v&&a(m,4,12)<.42){let[b,M]=p(m,a(m,5,12)<.5?-1:1),w=2+Math.floor(a(m,6,12)*3);for(let T=1;T<=w;T++)n(b,x-T,M,e.vine)}}let[f,d]=p(r-2,0);for(let m=0;m<=2;m++)for(let g=-1;g<=1;g++)for(let _=-1;_<=1;_++)Math.abs(g)+Math.abs(_)+m>3||n(f+g,Math.floor(o*.72)+m,d+_,h?u:e.leaves_o);break}case"boulder_cairn":{let r=S.st==="taiga",o=S.st==="shore",h=S.st==="meadow",l=S.st==="plains",u=S.st==="arctic";if(l){let m=[[0,0,0,3.8],[3,-1,0,2.5],[-3,1,0,2.4]];for(let[g,_,v,x]of m){let y=Math.ceil(x+1);for(let b=-2;b<=Math.ceil(x*.75);b++)for(let M=-y;M<=y;M++)for(let w=-y;w<=y;w++){if(M*M+w*w+(b*1.55)**2>x*x+a(g+M,_+w,v+b)*2.2)continue;let C=a(g+M,v+b,_+w),A=b>=Math.floor(x*.52)?C<.55?e.grass:e.moss:C<.48?e.mossycobble:e.stone;n(g+M,v+b,_+w,A)}}for(let[g,_,v]of[[0,0,3],[3,-1,2],[-3,1,2]])n(g,v,_,e.azalea_leaves??e.moss);break}if(u){for(let m=-7;m<=7;m++)for(let g=-6;g<=6;g++){let _=Math.hypot(m/7.2,g/6);if(_>1)continue;let v=Math.floor(5.5*Math.pow(1-_,.75)),[x,y]=p(m,g);for(let b=-3;b<=v;b++)n(x,b,y,b===v?e.snow:a(m,b,g)<.55?e.stone:e.cobble)}for(let[m,g,_,v]of[[-2,0,4,9],[3,1,3,7]]){let[x,y]=p(m,g);for(let b=_;b<=_+v-1;b++)n(x,b,y,e.pine);for(let b=_+2;b<=_+v;b++){let M=(b-(_+2))/Math.max(1,v-1),w=Math.max(0,Math.round((1-M)*3)+((_+v-b)%2===0?0:-1));for(let T=-w;T<=w;T++)for(let C=-w;C<=w;C++)Math.abs(T)+Math.abs(C)>w+(w>=2?1:0)||T===0&&C===0&&b<_+v||n(x+T,b,y+C,b===_+v||a(x+T,b,y+C)<.16?e.snow:e.pine_needles_o)}n(x,_+v+1,y,e.snow)}break}let f=h?e.azalea_leaves??e.moss:e.moss,d=[[0,0,0,4.4],[-3,1,2,3],[3,-2,1,3.2],[1,2,4,2.5]];for(let[m,g,_,v]of d){let x=Math.ceil(v+1);for(let y=-3;y<=x;y++)for(let b=-x;b<=x;b++)for(let M=-x;M<=x;M++){if(b*b+M*M+(y*1.15)**2>v*v+a(m+b,g+M,_+y)*3.2)continue;let T=a(m+b,_+y,g+M),E=y>=Math.floor(v*.72)&&T<.62?o?e.grass:f:o&&(_+y)%3===0?e.sandstone:T<.44?e.mossycobble:T<.74?e.stone:e.cobble;n(m+b,_+y,g+M,E)}}if(r||o){let[m,g]=p(1,2),_=7;for(let v=_-2;v<=_+4;v++)n(m,v,g,e.pine);for(let v=-2;v<=2;v++)for(let x=-2;x<=2;x++)v*v+x*x>5||(n(m+v,_+3,g+x,e.pine_needles_o),v*v+x*x<=2&&n(m+v,_+4,g+x,e.pine_needles_o));n(m,_+5,g,e.pine_needles_o)}else for(let[m,g,_]of[[1,2,7],[-2,1,5],[3,-1,4]])n(m,_,g,e.azalea_leaves??e.moss),a(m,g,7)<.6&&n(m+1,_,g,e.moss);break}case"giant_darkoak":{let r=19+Math.floor(t.r*5);for(let l=-7;l<=7;l++)for(let u=-7;u<=7;u++)l*l+u*u>46||(n(l,-2,u,e.dirt),n(l,-1,u,e.mossycobble),l*l+u*u<=36&&n(l,0,u,a(l,u,3)<.68?e.moss:e.mossycobble));for(let l=0;l<6;l++){let u=l/6*Math.PI*2+t.r*1.9;for(let f=2;f<=6;f++){let d=Math.round(Math.cos(u)*f),m=Math.round(Math.sin(u)*f),g=Math.max(0,6-f);for(let _=-1;_<=g;_++)n(d,_,m,_===g&&f>=4&&a(d,m,4)<.5?e.moss:e.darkoak)}}let o=Math.floor(r*.62);for(let l=0;l<=o;l++){let u=l<4?2.8:l<10?2.2:1.8,f=Math.ceil(u);for(let d=-f;d<=f;d++)for(let m=-f;m<=f;m++){let g=d*d+m*m;if(g>u*u+.4)continue;let[_,v]=p(d,m);l>=1&&l<=4&&Math.abs(_)<=1&&v<=0&&g<2.2||n(_,l,v,l<=3&&a(d,l,m)<.25?e.moss:e.darkoak)}}n(0,2,0,e.shroomlight);for(let[l,u,f]of[[3,5,0],[-3,7,1],[0,6,3]])n(l,u,f,u&1?e.mush_red:e.mush_brown);let h=[[6,2,r-5,5.2],[-6,3,r-4,5],[2,-6,r-5,4.8],[-5,-4,r-6,4.6],[0,0,r-2,5.8]];for(let l=0;l<h.length;l++){let[u,f,d,m]=h[l];for(let _=1;_<=6;_++){let v=Math.round(u*_/6),x=Math.round(f*_/6),y=Math.round(o-2+(d-(o-2))*_/6);n(v,y,x,e.darkoak),n(v,y-1,x,e.darkoak)}let g=Math.ceil(m);for(let _=-2;_<=3;_++)for(let v=-g;v<=g;v++)for(let x=-g;x<=g;x++)v*v+x*x+(_*1.55)**2>m*m+a(u+v,d+_,f+x)*3.2||n(u+v,d+_,f+x,e.darkoak_leaves_o)}for(let l=0;l<12;l++){let u=l/12*Math.PI*2+t.r*3,f=6+Math.floor(a(l,1,21)*4),d=Math.round(Math.cos(u)*f),m=Math.round(Math.sin(u)*f),g=4+Math.floor(a(l,2,21)*6);for(let _=0;_<g;_++)n(d,r-7-_,m,e.vine)}break}case"giant_spruce":{let r=24+Math.floor(t.r*5),o=(h,l,u,f)=>{for(let d=-3;d<=u-2;d++){let m=f?d<4?2:d<u*.55?1:0:d<3?1:0;for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++)m===2&&Math.abs(g)===2&&Math.abs(_)===2||m===1&&Math.abs(g)+Math.abs(_)>1&&d>=4||n(h+g,d,l+_,e.pine)}for(let d=5;d<=u+1;d++){let m=(d-5)/(u-4),g=.72+.28*((u-d)%3===0?1:(u-d)%3===1?.65:.35),_=(f?6.4:4.2)*Math.pow(Math.max(0,1-m),.82)*g,v=Math.ceil(_);for(let x=-v;x<=v;x++)for(let y=-v;y<=v;y++){let b=x*x+y*y;b>(_+a(h+x,d,l+y)*.7)**2||b===0&&d<u-1||n(h+x,d,l+y,e.pine_needles_o)}}n(h,u+2,l,e.pine_needles_o)};o(0,0,r,!0),o(6,4,Math.floor(r*.72),!1),o(-5,-5,Math.floor(r*.64),!1);for(let[h,l,u]of[[-4,3,3],[4,-4,4],[2,6,3]])for(let f=-2;f<=u;f++)for(let d=-2;d<=2;d++)for(let m=-2;m<=2;m++)d*d+m*m+f*f>u*u+1||n(h+d,f,l+m,f===u?e.moss:a(h+d,f,l+m)<.6?e.mossycobble:e.stone);break}case"giant_sequoia":{let r=S.st==="meadow",o=33+Math.floor(t.r*11),h=e.azalea_leaves??e.moss;for(let g=-10;g<=10;g++)for(let _=-10;_<=10;_++){let v=g*g+_*_;if(!(v>96)){if(n(g,-3,_,e.dirt),n(g,-2,_,e.stone),n(g,-1,_,e.mossycobble),r&&g>=-8&&g<=8&&Math.abs(_-(5+Math.round(Math.sin(g*.35)*1.4)))<=1&&v<=88)n(g,-1,_,e.clay),n(g,0,_,e.water);else if(v<=82){let x=a(g,_,5);n(g,0,_,x<.48?e.moss:x<.78?e.coniferous_litter??e.grass:e.grass),r&&v>=36&&x<.12&&n(g,1,_,h)}}}let l=(g,_,v,x,y)=>{let b=Math.floor(v*.54),M=(T,C,E,A)=>{let P=Math.sin(A*7+g*.4+_*.3),R=a(g+T,C>>2,_+E);return C<=2&&R<.2?e.moss:P>.25?R<.65?e.tc_red:e.tc_brown:P>-.35?R<.55?e.tc_brown:e.tc_red:R<.65?e.darkoak:e.pine};for(let T=-4;T<=v-2;T++){let C=Math.max(0,T)/v,E=T<9?Math.pow(1-Math.max(0,T)/9,1.55)*(y?2.1:1.1):0,A=x*(1-C*.58)+E,P=Math.ceil(A+1);for(let R=-P;R<=P;R++)for(let D=-P;D<=P;D++){let Z=Math.atan2(D,R),tt=T<10?(.45+.55*Math.max(0,Math.cos(Z*6+t.r*6.28)))*E*.55:0;Math.hypot(R,D)>A+tt||n(g+R,T,_+D,M(R,T,D,Z))}}let w=y?8:5.2;for(let T=b;T<=v+2;T++){let C=(T-b)/Math.max(1,v+2-b),E=(v-T)%4,A=E===0?1:E===1?.84:E===2?.58:.34,P=Math.sin(Math.pow(C,.72)*Math.PI*.92+.18),R=w*P*A,D=Math.ceil(R+1);for(let Z=-D;Z<=D;Z++)for(let tt=-D;tt<=D;tt++){let j=Math.hypot(Z,tt);if(j<1.1&&T<v-1)continue;let _t=Math.atan2(tt,Z),yt=.82+.26*Math.cos(_t*5+(T>>2)*1.4+t.r*6);if(j>R*yt)continue;let rt=a(g+Z,T,_+tt);E===1&&j<R*.55&&(Math.abs(Z)<=1||Math.abs(tt)<=1)&&n(g+Z,T-1,_+tt,e.tc_brown);let vt=j>R*yt*.65&&rt<.38?e.leaves_o:e.pine_needles_o;n(g+Z,T,_+tt,vt)}}n(g,v+2,_,e.pine_needles_o),n(g,v+3,_,e.leaves_o)};l(0,0,o,2.55,!0);let[u,f]=p(7,-5);l(u,f,Math.floor(o*.74),1.65,!1);let[d,m]=p(-6,-4);for(let g=-2;g<=3;g++)for(let _=-2;_<=2;_++)for(let v=-2;v<=2;v++)_*_+v*v+g*g>7||n(d+_,g,m+v,g>=2?r?h:e.moss:a(d+_,g,m+v)<.6?e.mossycobble:e.stone);break}case"ancient_cherry":{let r=15+Math.floor(t.r*4);for(let u=-7;u<=7;u++)for(let f=-7;f<=7;f++)if(!(u*u+f*f>46)&&(n(u,-2,f,e.dirt),n(u,-1,f,e.stone),u*u+f*f<=36)){let d=a(u,f,3);n(u,0,f,d<.45?e.grass:d<.74?e.moss:e.cherry_leaves_o)}for(let u=0;u<5;u++){let f=u/5*Math.PI*2+t.r*2.4;for(let d=1;d<=5;d++){let m=Math.round(Math.cos(f)*d),g=Math.round(Math.sin(f)*d),_=Math.max(0,4-d);for(let v=-1;v<=_;v++)n(m,v,g,e.cherry_log)}}let o=t.dir?1:-1,h=Math.floor(r*.56);for(let u=0;u<=h;u++){let f=Math.round(Math.pow(u/Math.max(1,h),1.2)*3*o),d=u<3?2:1;for(let m=-d;m<=d;m++)for(let g=-d;g<=d;g++)Math.abs(m)+Math.abs(g)>d||n(f+m,u,g,e.cherry_log)}let l=[[o*3+6,2,r-4,5.2],[o*3-5,3,r-3,4.8],[o*3+2,-5,r-5,4.6],[o*3-4,-4,r-4,4.4],[o*3+o,0,r-1,5.6]];for(let u=0;u<l.length;u++){let[f,d,m,g]=l[u];for(let _=1;_<=6;_++){let v=Math.round(o*3+(f-o*3)*_/6),x=Math.round(d*_/6),y=Math.round(h-1+(m-(h-1))*_/6);n(v,y,x,e.cherry_log)}for(let _=0;_<=3;_++){let v=_===0?g*.96:_===1?g:_===2?g*.78:g*.45,x=Math.ceil(v);for(let y=-x;y<=x;y++)for(let b=-x;b<=x;b++)y*y+b*b>v*v+a(f+y,m+_,d+b)*1.4||n(f+y,m+_,d+b,e.cherry_leaves_o)}}for(let u=0;u<16;u++){let f=u/16*Math.PI*2+t.r*4,d=5+a(u,1,29)*5,m=Math.round(o*3+Math.cos(f)*d),g=Math.round(Math.sin(f)*d),_=3+Math.floor(a(u,2,29)*5);for(let v=0;v<_;v++)n(m,r-5-v,g,v>=_-2?e.cherry_leaves:e.cherry_leaves_o)}break}case"cherry_arch":{let r=7+Math.floor(t.r*3),o=10+Math.floor(t.r*5);for(let f=-r-1;f<=r+1;f++){let d=Math.min(1,Math.abs(f)/(r+1.6)),m=Math.round(o*Math.cos(d*(Math.PI*.47))+(a(f,1,7)-.5)*1.4),g=Math.abs(f)>=r-1,_=g?-4:Math.max(m-3,4),v=g?2:1;for(let x=_;x<=m+1;x++)for(let y=-v;y<=v;y++){if(Math.abs(y)===v&&!g&&a(f,x,y)<.35)continue;let[b,M]=p(f,y),w=a(f,x,y+2),T=x>m?w<.58?e.moss:e.cherry_leaves_o:w<.44?e.mossycobble:w<.74?e.stone:e.cobble;n(b,x,M,T)}if(!g&&a(f,3,14)<.56){let[x,y]=p(f,a(f,4,14)<.5?-1:1),b=2+Math.floor(a(f,5,14)*4);for(let M=1;M<=b;M++)n(x,_-M,y,M===b?e.cherry_leaves:e.cherry_leaves_o)}}let[h,l]=p(-r+2,0),u=Math.floor(o*.78);for(let f=u;f<=u+5;f++)n(h,f,l,e.cherry_log);for(let f=-4;f<=4;f++)for(let d=-4;d<=4;d++)for(let m=-1;m<=3;m++)f*f+d*d+(m*1.4)**2>15+a(f,m,d)*3||n(h+f,u+5+m,l+d,e.cherry_leaves_o);break}case"giant_kapok":{let r=25+Math.floor(t.r*6);for(let l=0;l<6;l++){let u=l/6*Math.PI*2+t.r*2.2;for(let f=2;f<=6;f++){let d=Math.round(Math.cos(u)*f),m=Math.round(Math.sin(u)*f),g=Math.max(0,8-f);for(let _=-3;_<=g;_++)n(d,_,m,_===g&&f>=4&&a(d,m,6)<.5?e.moss:e.jungletree)}}let o=Math.floor(r*.78);for(let l=-3;l<=o+2;l++){let u=l<6?2.4:l<o-4?1.8:1.5,f=Math.ceil(u);for(let d=-f;d<=f;d++)for(let m=-f;m<=f;m++)d*d+m*m>u*u+.3||n(d,l,m,a(d,l,m)<.12?e.moss:e.jungletree)}let h=[[6,3,o+2,5.4],[-6,2,o+3,5.2],[2,-6,o+2,5],[-5,-5,o+1,4.8],[0,0,r-1,6]];for(let l=0;l<h.length;l++){let[u,f,d,m]=h[l];for(let _=1;_<=6;_++){let v=Math.round(u*_/6),x=Math.round(f*_/6),y=Math.round(o-3+(d-(o-3))*_/6);n(v,y,x,e.jungletree)}let g=Math.ceil(m);for(let _=-1;_<=2;_++)for(let v=-g;v<=g;v++)for(let x=-g;x<=g;x++)v*v+x*x+(_*2)**2>m*m+a(u+v,d+_,f+x)*3.5||n(u+v,d+_,f+x,e.jungleleaves_o)}for(let l=0;l<16;l++){let u=l/16*Math.PI*2+t.r*5,f=5.5+a(l,1,31)*5,d=Math.round(Math.cos(u)*f),m=Math.round(Math.sin(u)*f),g=7+Math.floor(a(l,2,31)*9);for(let _=0;_<g;_++)n(d,o-_,m,e.vine)}break}case"karst_spire":{let r=21+Math.floor(t.r*7),o=4.6+t.r*1.8,h=e.calcite??e.stone,l=e.tuff??e.stone;for(let u=-5;u<=r;u++){let f=Math.max(0,u)/r,d=u>=1&&u<=4?.84:1,m=o*d*(.36+.64*Math.pow(1-f,.58)),g=Math.ceil(m+2);for(let _=-g;_<=g;_++)for(let v=-g;v<=g;v++){let x=a(_,v,u>>1)*1.5;if(_*_+v*v>(m+x)*(m+x))continue;let y=a(_,u,v),b=u%6===0&&_*_+v*v>(m-.6)*(m-.6),M=u===r||b?e.moss:y<.14?h:y<.44?e.mossycobble:y<.72?e.stone:l;n(_,u,v,M)}}for(let u=0;u<10;u++){let f=u/10*Math.PI*2+t.r*3.1,d=o*.78,m=Math.round(Math.cos(f)*d),g=Math.round(Math.sin(f)*d),_=Math.floor(r*(.55+a(u,1,37)*.35)),v=5+Math.floor(a(u,2,37)*7);for(let x=0;x<v;x++)n(m,_-x,g,e.vine)}for(let u=r+1;u<=r+5;u++)n(0,u,0,e.jungletree);for(let u=-3;u<=3;u++)for(let f=-3;f<=3;f++)for(let d=0;d<=2;d++)u*u+f*f+d*d*1.5>10||n(u,r+5+d,f,e.jungleleaves_o);break}case"mesa_butte":{let r=18+Math.floor(t.r*6),o=[e.tc_brown,e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_lgray,e.tc_orange,e.tc_red],h=[[0,0,13.5,10.8,r],[7.2,-2.5,7.6,6.4,Math.floor(r*.68)]];for(let l=-15;l<=15;l++)for(let u=-12;u<=12;u++){let f=-99;for(let[g,_,v,x,y]of h){let b=l-g,M=u-_,w=Math.atan2(M,b),T=1+.1*Math.sin(w*4+t.r*6.28)+.06*Math.cos(w*6-t.r*3.14),C=Math.hypot(b/(v*T),M/(x*T));if(C>1)continue;let E=C<.34?y:Math.floor(y*Math.pow(1-(C-.34)/.66,.85));E>f&&(f=E)}if(f<-2)continue;let[d,m]=p(l,u);for(let g=-5;g<=f;g++){let _=o[(Math.floor((g+12)/2)%o.length+o.length)%o.length],v=g===f&&f>=r-2&&a(l,u,5)<.36;n(d,g,m,v?e.red_sand:_)}}break}case"sandstone_monolith":{let r=16+Math.floor(t.r*6);for(let o=-11;o<=11;o++)for(let h=-9;h<=9;h++){let l=Math.atan2(h,o),u=1+.12*Math.sin(l*4+t.r*6.28),f=Math.hypot(o/(10.5*u),h/(8.5*u));if(f>1)continue;let d=Math.floor(r*Math.pow(1-f,.78)),[m,g]=p(o,h);for(let _=-4;_<=d;_++){let v=_===d&&a(o,h,3)<.35?e.desert_sand:_%5===0?e.desert_stone:_%3===0?e.desert_sandstone:e.sandstone;n(m,_,g,v)}}break}case"sea_arch":{let r=8+Math.floor(t.r*3),o=11+Math.floor(t.r*4),h=[e.coral_blue,e.coral_pink,e.coral_yellow,e.coral_purple,e.coral_red??e.coral_pink];for(let l=-r-2;l<=r+2;l++){let u=Math.min(1,Math.abs(l)/(r+2.2)),f=Math.round(o*Math.cos(u*(Math.PI*.47))+(a(l,1,5)-.5)*1.5),d=Math.abs(l)>=r-1,m=d?-4:Math.max(f-3,4),g=d?2:1;for(let _=m;_<=f;_++)for(let v=-g;v<=g;v++){if(Math.abs(v)===g&&a(l,_,v)<.36)continue;let[x,y]=p(l,v),b=a(l,_,v+4),M=_===f&&b<.42?e.moss:_%4===0?e.sandstone:b<.38?e.mossycobble:b<.72?e.stone:e.deepslate??e.cobble;n(x,_,y,M)}if(Math.abs(l)%3===1&&a(l,3,19)<.72){let[_,v]=p(l,0),x=h[Math.abs(l)%5];n(_,f+1,v,x),a(l,4,19)<.55&&n(_,f+2,v,e.sea_pickle??x)}}if(e.bubbles!=null){let[l,u]=p(0,0);for(let f=0;f<=o-4;f++)n(l,f,u,e.bubbles)}break}case"kelp_spire":{let r=18+Math.floor(t.r*7),o=4.5+t.r*1.8,h=e.deepslate??e.stone,l=e.magma??e.glowstone;for(let u=-6;u<=6;u++)for(let f=-6;f<=6;f++){let d=u*u+f*f;d>34||(n(u,-2,f,h),n(u,-1,f,d<=10&&a(u,f,2)<.55?l:e.basalt),d<=14&&a(u,f,3)<.35&&n(u,0,f,l))}for(let u=0;u<=r;u++){let f=1-u/(r+2),d=o*(.28+.72*Math.pow(f,.74)),m=Math.ceil(d+2);for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++){if(g*g+_*_>(d+a(g,_,u>>1)*1.3)**2)continue;let v=a(g,u,_),x=u<=2&&v<.3?l:v<.28?e.mossycobble:v<.56?h:v<.8?e.basalt:e.stone;n(g,u,_,x)}}for(let u=0;u<10;u++){let f=u/10*Math.PI*2+t.r*3,d=3.2+a(u,1,23)*3,m=Math.round(Math.cos(f)*d),g=Math.round(Math.sin(f)*d),_=8+Math.floor(a(u,2,23)*(r-4));for(let v=0;v<=_;v++){let x=v%4===0?1:0;n(m+x,v,g,v%3===0?e.moss:v===_?e.jungleleaves_o:e.vine)}}if(e.bubbles!=null)for(let[u,f,d]of[[0,0,r+1],[3,-1,1],[-3,2,1]])for(let m=0;m<8;m++)n(u,d+m,f,e.bubbles);e.sea_pickle!=null&&(n(2,r-2,0,e.sea_pickle),n(-2,r-3,1,e.sea_pickle));break}case"lava_arch":{let r=Math.max(0,Math.floor(S.lava)-t.y),o=e.blackstone??e.basalt,h=e.magma??e.glowstone,l=8+Math.floor(t.r*3),u=r+12+Math.floor(t.r*5);for(let f=-l-2;f<=l+2;f++){let d=Math.min(1,Math.abs(f)/(l+2.2)),m=Math.round(u*Math.cos(d*(Math.PI*.45))+(a(f,1,9)-.5)*1.8),g=Math.abs(f)>=l-1,_=g?-6:Math.max(m-4,r+5),v=g?2:1;for(let x=_;x<=m;x++)for(let y=-v;y<=v;y++){if(Math.abs(y)===v&&a(f,x,y)<.35)continue;let[b,M]=p(f,y),w=a(f,x,y+7),T=w<.1?h:w<.14?e.glowstone:w<.42?e.obsidian:w<.72?e.basalt:w<.88?o:e.netherrack;n(b,x,M,T)}}for(let f of[-3,2]){let d=Math.min(1,Math.abs(f)/(l+2.2)),m=Math.round(u*Math.cos(d*(Math.PI*.45)))-2,[g,_]=p(f,0);for(let v=Math.max(-2,r-1);v<=m;v++)n(g,v,_,e.lava)}break}case"nether_fungi_grove":{let r=e.weeping_vines;for(let h=-10;h<=10;h++)for(let l=-10;l<=10;l++){let u=Math.hypot(h/10,l/9.2);if(u>1)continue;let f=u<.48?3:u<.78?1:0,d=h-l>1;for(let m=-3;m<=f;m++)n(h,m,l,m===f?d?e.warped_nylium:e.crimson_nylium:e.netherrack)}let o=(h,l,u,f,d,m)=>{let g=m?e.warped_stem:e.crimson_stem,_=m?e.warped_wart:e.wart,v=f>=14;for(let y=u-1;y<=u+f;y++){let b=v?y<u+3?2:1:0;for(let M=-b;M<=b;M++)for(let w=-b;w<=b;w++)b===2&&Math.abs(M)===2&&Math.abs(w)===2||b===1&&Math.abs(M)===1&&Math.abs(w)===1||n(h+M,y,l+w,g)}let x=u+f;for(let y=-1;y<=4;y++){let b=y===-1||y===0?d:y===1?d*.94:y===2?d*.78:y===3?d*.52:Math.max(1,d*.25),M=Math.ceil(b);for(let w=-M;w<=M;w++)for(let T=-M;T<=M;T++){let C=w*w+T*T;if(C>b*b+1||y<=0&&C<(b-1.35)**2)continue;let E=a(h+w,x+y,l+T),A=y>=0&&y<=1&&E<.24;n(h+w,x+y,l+T,A?e.shroomlight:_)}}if(!m&&r!=null)for(let[y,b]of[[d,0],[-d,0],[0,d],[0,-d],[d-1,d-1],[-d+1,-d+1]]){let M=3+Math.floor(a(h+y,l+b,11)*6);for(let w=1;w<=M;w++)n(h+y,x-1-w,l+b,r)}else n(h+1,x-1,l,e.shroomlight),n(h-1,x-1,l,e.shroomlight)};o(-1,-1,3,17+Math.floor(t.r*4),5.5,!1),o(5,3,1,14+Math.floor(t.r*4),4.5,!0),o(-6,4,1,11+Math.floor(t.r*3),3.6,!1),o(6,-4,1,12+Math.floor(t.r*3),3.8,!0),o(-5,-6,0,9+Math.floor(t.r*3),3.2,!1);break}case"sculk_outcrop":{let r=e.sculk??e.deepslate,o=e.sculk_catalyst??r,h=e.deepslate??e.basalt,l=e.tuff??e.stone,u=8+Math.floor(t.r*4),f=8.5,d=[[0,0,f,f*.85,u],[4.2,-2.5,5.2,4.6,Math.max(4,u-3)]],m=new Map;for(let _=-10;_<=10;_++)for(let v=-9;v<=9;v++){let x=-99;for(let[w,T,C,E,A]of d){let P=_-w,R=v-T,D=Math.atan2(R,P),Z=1+.12*Math.sin(D*2+t.r*6.28)+.08*Math.cos(D*3-t.r*4.1),tt=Math.hypot(P/(C*Z),R/(E*Z));if(tt>1)continue;let j=A*Math.pow(1-tt,.72),_t=Math.floor(j);_t>x&&(x=_t)}if(x<0)continue;let[y,b]=p(_,v);m.set(_+","+v,x);let M=Math.sin(_*.35+t.r*5)+Math.cos(v*.35-t.r*3)>-.65;for(let w=-3;w<=x;w++){let T=w===x,C=w===x-1,E=a(_,w,v),A;T?A=M||E<.45?r:E<.78?e.stone:l:C&&M&&E<.62?A=r:A=w<=1||E<.42?h:E<.78?e.stone:l,n(y,w,b,A)}}let g=[[0,0],[-3,2],[3,2],[5,-2],[-5,-1],[1,-4],[-2,5],[4,4]];for(let _=0;_<g.length;_++){let[v,x]=g[_],y=m.get(v+","+x);if(y===void 0||y<1)continue;let[b,M]=p(v,x);n(b,y,M,o),_<3&&n(b,y+1,M,o)}break}case"coastal_arch":{let r=Math.max(0,Math.floor(S.water)-t.y),o=8+Math.floor(t.r*3),h=r+11+Math.floor(t.r*5);for(let d=-o-2;d<=o+2;d++){let m=Math.min(1,Math.abs(d)/(o+2.2)),g=Math.round(h*Math.cos(m*(Math.PI*.44))+(a(d,1,8)-.5)*1.4),_=Math.abs(d)>=o-1,v=_?-6:Math.max(g-3,r+5),x=_?2:1;for(let y=v;y<=g;y++)for(let b=-x;b<=x;b++){if(Math.abs(b)===x&&a(d,y,b)<.36)continue;let[M,w]=p(d,b),T=a(d,y,b+6),C=y===g?T<.52?e.grass:e.moss:r>0&&y<=r+1?e.mossycobble:y%4===0?e.sandstone:T<.26?e.cobble:e.stone;n(M,y,w,C)}}let[l,u]=p(-1,0),f=h;for(let d=f+1;d<=f+5;d++)n(l,d,u,e.pine);for(let d=-3;d<=3;d++)for(let m=-3;m<=3;m++)for(let g=0;g<=1;g++)d*d+m*m>(g===0?9:4)||n(l+d,f+5+g,u+m,e.pine_needles_o);break}}return i}var ye=6,ae=32,rs=class{constructor(t){let e=t.length,i=[];for(let m=0;m<e;m++){let g=t[(m-1+e)%e],_=t[m],v=t[(m+1)%e],x=t[(m+2)%e];for(let y=0;y<16;y++){let b=y/16,M=b*b,w=M*b,T=(C,E,A,P)=>.5*(2*E+(-C+A)*b+(2*C-5*E+4*A-P)*M+(-C+3*E-3*A+P)*w);i.push([T(g[0],_[0],v[0],x[0]),T(g[1],_[1],v[1],x[1])])}}i.push(i[0]);let n=[0];for(let m=1;m<i.length;m++)n.push(n[m-1]+Math.hypot(i[m][0]-i[m-1][0],i[m][1]-i[m-1][1]));let s=n[n.length-1],c=Math.floor(s);this.N=c;let a=this.X=new Float32Array(c),p=this.Z=new Float32Array(c),r=0;for(let m=0;m<c;m++){let g=m/c*s;for(;n[r+1]<g;)r++;let _=(g-n[r])/Math.max(1e-6,n[r+1]-n[r]);a[m]=st(i[r][0],i[r+1][0],_),p[m]=st(i[r][1],i[r+1][1],_)}let o=this.TX=new Float32Array(c),h=this.TZ=new Float32Array(c);for(let m=0;m<c;m++){let g=(m-2+c)%c,_=(m+2)%c,v=a[_]-a[g],x=p[_]-p[g],y=Math.hypot(v,x)||1;o[m]=v/y,h[m]=x/y}this.H=new Float32Array(c),this._computeCurvature();let l=1e9,u=-1e9,f=1e9,d=-1e9;for(let m=0;m<c;m++)l=Math.min(l,a[m]),u=Math.max(u,a[m]),f=Math.min(f,p[m]),d=Math.max(d,p[m]);this.bounds={minX:l,maxX:u,minZ:f,maxZ:d},this._buildGrid(),this.q={d:1e9,s:0,i:0,lat:0,h:0},this._q2={d:1e9,s:0,i:0,lat:0,h:0}}_computeCurvature(){let t=this.N,e=this.TX,i=this.TZ,n=new Float32Array(t),s=this.K=new Float32Array(t);for(let h=0;h<t;h++){let l=(h-4+t)%t,u=(h+4)%t;n[h]=(e[l]*i[u]-i[l]*e[u])*.125}for(let h=0;h<t;h++){let l=0;for(let u=-3;u<=3;u++)l+=n[(h+u+t)%t];s[h]=l/7}let c=this.kerbP=new Uint8Array(t),a=this.kerbM=new Uint8Array(t),p=.0048;for(let h=0;h<t;h++){let l=s[h];if(l>p){for(let u=-8;u<=10;u++)c[(h+u+t)%t]=1;for(let u=2;u<=24;u++)a[(h+u+t)%t]=1}else if(l<-p){for(let u=-8;u<=10;u++)a[(h+u+t)%t]=1;for(let u=2;u<=24;u++)c[(h+u+t)%t]=1}}let r=new Float32Array(t),o=this.raceLat=new Float32Array(t);for(let h=0;h<t;h++)r[h]=dt(s[h]*78,-.72,.72);for(let h=0;h<t;h++){let l=0;for(let u=-8;u<=8;u++)l+=r[(h+u+t)%t];o[h]=l/17}}setHeights(t,e,i=.085,n=1/0){let s=this.N,c=new Float32Array(s);for(let m=0;m<s;m++)c[m]=t(this.X[m],this.Z[m],m);let a=(m,g)=>{let _=Math.ceil(g*2.5),v=[],x=0;for(let b=-_;b<=_;b++){let M=Math.exp(-.5*(b/g)**2);v.push(M),x+=M}let y=new Float32Array(s);for(let b=0;b<s;b++){let M=0;for(let w=-_;w<=_;w++)M+=m[(b+w+s)%s]*v[w+_];y[b]=M/x}return y},p=a(c,28),r=8,o=Math.floor(s/r),h=.0011*r*r,l=i*r,u=new Float32Array(o),f=new Float32Array(o);for(let m=0;m<o;m++)f[m]=dt(p[Math.floor(m*s/o)],e,n),u[m]=f[m];for(let m=0;m<900;m++){if(m<600)for(let g=0;g<o;g++)u[g]+=(f[g]-u[g])*.02;for(let g=0;g<o;g++){let _=u[(g-1+o)%o],v=u[(g+1)%o],x=_-2*u[g]+v;x>h?u[g]+=(x-h)/2:x<-h&&(u[g]+=(x+h)/2)}for(let g=1;g<o*2;g++){let _=u[(g-1)%o],v=g%o;u[v]=dt(u[v],_-l,_+l)}for(let g=o*2;g>0;g--){let _=u[(g+1)%o],v=g%o;u[v]=dt(u[v],_-l,_+l)}for(let g=0;g<o;g++)u[g]=dt(u[g],e,n)}let d=new Float32Array(s);for(let m=0;m<s;m++){let g=m*o/s,_=Math.floor(g),v=g-_,x=u[(_-1+o)%o],y=u[_%o],b=u[(_+1)%o],M=u[(_+2)%o];d[m]=.5*(2*y+(-x+b)*v+(2*x-5*y+4*b-M)*v*v+(-x+3*y-3*b+M)*v*v*v)}if(d=a(d,6),n<1/0)for(let m=0;m<s;m++)d[m]=dt(d[m],e,n);this.H.set(d)}_buildGrid(){let s=this.bounds,c=this.N;this.gx0=Math.floor(s.minX-360),this.gz0=Math.floor(s.minZ-360),this.gw=Math.ceil((s.maxX-s.minX+2*360)/4),this.gh=Math.ceil((s.maxZ-s.minZ+2*360)/4);let a=this.gw*this.gh,p=this.gIdx=new Int32Array(a).fill(-1),r=this.gIdx2=new Int32Array(a).fill(-1),o=this.gDist=new Float32Array(a).fill(1e18),h=new Float32Array(a).fill(1e18),l=Math.ceil(340/4),u=(f,d)=>{let m=Math.abs(f-d);return Math.min(m,c-m)>36};for(let f=0;f<c;f+=2){let d=this.X[f],m=this.Z[f],g=Math.floor((d-this.gx0)/4),_=Math.floor((m-this.gz0)/4);for(let v=-l;v<=l;v++){let x=_+v;if(x<0||x>=this.gh)continue;let y=this.gz0+(x+.5)*4-m,b=y*y;if(!(b>340*340))for(let M=-l;M<=l;M++){let w=g+M;if(w<0||w>=this.gw)continue;let T=this.gx0+(w+.5)*4-d,C=T*T+b,E=x*this.gw+w;if(C<o[E]){let A=p[E];A>=0&&o[E]<2304&&u(f,A)&&o[E]<h[E]&&(h[E]=o[E],r[E]=A),o[E]=C,p[E]=f}else C<2304&&C<h[E]&&p[E]>=0&&u(f,p[E])&&(h[E]=C,r[E]=f)}}}this.G=4}setCrossing(t,e,i){this.cross={iLow:t,iUp:e,R:i,x:(this.X[t]+this.X[e])/2,z:(this.Z[t]+this.Z[e])/2},this.qa={d:1e9,s:0,i:0,lat:0,h:0},this.qb={d:1e9,s:0,i:0,lat:0,h:0},this.hint=null}_nearWin(t,e,i,n){let s=this.N,c=this.X,a=this.Z,p=1e18,r=i;for(let o=-200;o<=200;o++){let h=(i+o+s)%s,l=t-c[h],u=e-a[h],f=l*l+u*u;f<p&&(p=f,r=h)}return this._proj(t,e,r,n)}_nearAround(t,e,i,n){let s=this.N,c=this.X,a=this.Z,p=1e18,r=i;for(let o=-10;o<=10;o++){let h=(i+o+s)%s,l=t-c[h],u=e-a[h],f=l*l+u*u;f<p&&(p=f,r=h)}return this._proj(t,e,r,n)}near(t,e,i=!0){let n=this.cross;if(n){let s=t-n.x,c=e-n.z;if(s*s+c*c<85*85){let a=this._nearWin(t,e,n.iLow,this.qa),p=this._nearWin(t,e,n.iUp,this.qb),r;if(i&&this.hint!=null){let h=this.N,l=Math.min(Math.abs(a.s-this.hint),h-Math.abs(a.s-this.hint)),u=Math.min(Math.abs(p.s-this.hint),h-Math.abs(p.s-this.hint));r=l<=u?a:p}else r=a.d<n.R?a:p.d<a.d?p:a;let o=this.q;return o.d=r.d,o.s=r.s,o.i=r.i,o.lat=r.lat,o.h=r.h,o}}return this._near(t,e,i)}_near(t,e,i=!1){let n=this.q,s=Math.floor((t-this.gx0)/this.G),c=Math.floor((e-this.gz0)/this.G);if(s<0||c<0||s>=this.gw||c>=this.gh)return n.d=1e9,n.s=0,n.i=0,n.lat=0,n;let a=c*this.gw+s,p=this.gIdx[a];if(p<0)return n.d=1e9,n.s=0,n.i=0,n.lat=0,n;let r=this.N,o=this.X,h=this.Z;if(this.gDist[a]>60*60)return n.d=Math.hypot(t-o[p],e-h[p]),n.s=p,n.i=p,n.h=this.H[p],n.lat=0,n;this._nearAround(t,e,p,n);let l=this.gIdx2[a];if(l>=0){let u=this._nearAround(t,e,l,this._q2),f=u.d<n.d;if(i&&this.hint!=null&&n.d<14&&u.d<14){let d=Math.min(Math.abs(n.s-this.hint),r-Math.abs(n.s-this.hint));f=Math.min(Math.abs(u.s-this.hint),r-Math.abs(u.s-this.hint))<d}f&&(n.d=u.d,n.s=u.s,n.i=u.i,n.lat=u.lat,n.h=u.h)}return n}_proj(t,e,i,n){let s=this.N,c=this.X,a=this.Z,p=(i+1)%s,r=(i-1+s)%s,o,h,l,u=c[p]-c[i],f=a[p]-a[i],d=((t-c[i])*u+(e-a[i])*f)/(u*u+f*f||1);d<0?(u=c[i]-c[r],f=a[i]-a[r],d=dt(((t-c[r])*u+(e-a[r])*f)/(u*u+f*f||1),0,1),h=c[r]+u*d,l=a[r]+f*d,o=i-1+d):(d=Math.min(d,1),h=c[i]+u*d,l=a[i]+f*d,o=i+d),o<0&&(o+=s);let m=t-h,g=e-l;return n.d=Math.hypot(m,g),n.lat=u*g-f*m>0?n.d:-n.d,n.s=o,n.i=i,n.h=this.hAt(o),n}hAt(t){let e=this.N;t=(t%e+e)%e;let i=Math.floor(t),n=t-i;return st(this.H[i],this.H[(i+1)%e],n)}};var Cl={uTime:{value:0},uBump:{value:.7},uDeepDark:{value:0}};var oi=class{constructor(t,e,i,n){this.B=t,this.A=i,this.mats=n,this.st=t.style||t.key,this.noise=new _n(t.seed),this.noise2=new _n(t.seed+1e3),this.noise3=new _n(t.seed+2e3),this.water=t.water,this.lava=t.lava??-999,this.hw=(t.width||er)/2,this.roadY=.048,this.flat=this.hw+5,t.sea&&this._coastSetup(t),this.track=new rs(e),this.under=!!t.underwater,this.isCave=!!t.cave||this.st==="deepdark",this._crossHint=t.bridge?this._findCrossing():null;let s=this.under?-999:Math.max(this.water,this.lava)+(t.lava?7:2.5),c=this.under?this.water-10:1/0,a={shore:.1,jungle:.1,taiga:.115,meadow:.115,badlands:.105,cherry:.1,peaks:.098,nether:.088,desert:.085,arctic:.082,ocean:.082,plains:.075,darkforest:.072,deepdark:.072}[this.st]??.1;this.track.setHeights((d,m,g)=>this.terrainRaw(d,m,0,g),s,a,c),t.bridge&&this._bridgeSetup(s),this._arches=this._setupBiomeArches(),this.group=new An,this.tiles=new Map,this.col={h:0,top:0,smooth:0,d:0,s:0,kind:0,sideTop:0,sub:0,deep:0,fluid:0,raw:0,band:0},this.pathTiles=t.path.map(d=>i[d]),this.treeGrid={desert:7,jungle:4,taiga:5,nether:5,arctic:5,shore:6,plains:6,darkforest:4,cherry:4,peaks:6,ocean:4,badlands:7,meadow:6,deepdark:6}[this.st]??6;let p=this.track;this.start={x:p.X[0],z:p.Z[0],tx:p.TX[0],tz:p.TZ[0]},this.cliff={desert:i.desert_stone,jungle:i.stone,taiga:i.stone,nether:i.netherrack,arctic:i.stone,shore:i.stone,plains:i.stone,darkforest:i.stone,cherry:i.stone,peaks:i.stone,ocean:i.stone,badlands:i.tc_orange,meadow:i.stone,deepdark:i.deepslate??i.basalt}[this.st]??i.stone,this.treeCache=new Map,this.decorCache=new Map,this.structGrid={desert:125,jungle:120,taiga:130,nether:112,arctic:118,shore:74,plains:140,darkforest:120,cherry:112,peaks:125,ocean:84,badlands:118,meadow:135,deepdark:108}[this.st]??130,this.structCache=new Map,this._structVoxKeys=[],this._fixedStructs=null,this.inflight=new Set,this.voxTreeMaxS=2,this.floraDensity=1,this.aoStrength=1,this.structMaxS=8,this.want=null,this.pool=null,this._uploadQueue=[],this.uploadBudgetMs=1.4,this.maxUploadsPerFrame=3,this._preloadCb=null,this._prevCx=null,this._prevCz=null,this._fwdX=p.TX[0],this._fwdZ=p.TZ[0],this._lookPath=[],this._want=new Map,this._todo=[],this._lastUpdateX=1e9,this._lastUpdateZ=1e9,this._lastUpdateRange=-1,this._lastUpdateDetail=-1,this._lastPending=1,this._backdropX=1e9,this._backdropZ=1e9;let r=(t.sunElev??(this.isCave?50:34))*Math.PI/180,o=(t.sunAz??200)*Math.PI/180;this._sunX=Math.cos(r)*Math.sin(o),this._sunY=Math.sin(r),this._sunZ=Math.cos(r)*Math.cos(o);let h=Math.hypot(this._sunX,this._sunZ)||1;if(this._sunStepX=this._sunX/h,this._sunStepZ=this._sunZ/h,this._sunTan=this._sunY/Math.max(.14,h),this.isCave)this._faceShade=[.88,.84,.93,.89,1,.74];else{let d=(m,g)=>dt(.855+.135*(m*this._sunX+g*this._sunZ),.71,.99);this._faceShade=[d(1,0),d(-1,0),d(0,1),d(0,-1),1,.72]}n&&n.solid&&(Cl.uDeepDark.value=this.st==="deepdark"?1:0);let l=ae+2,u=ae+1;this._tileBufs={hg:new Float32Array(l*l),top:new Uint8Array(l*l),sideTop:new Uint8Array(l*l),sub:new Uint8Array(l*l),deep:new Uint8Array(l*l),fl:new Uint8Array(l*l),sm:new Uint8Array(l*l),band:new Uint8Array(l*l),dd:new Float32Array(l*l),ch:new Float32Array(u*u),fmask:new Uint8Array(ae*ae),tmask:new Uint8Array(ae*ae),hillSh:new Uint8Array(ae*ae)},this._voxMap=new Map;let f=this.st!=="nether";this._geoSolid=new Oe(8192,f),this._geoCeil=new Oe(2048,f),this._geoPlant=new Oe(512,f),this._geoWater=new Oe(256,!1),this._geoLava=new Oe(256,!1),this._roadMeshes=[],this._roadDisposables=[],this.backdropMesh=null,n&&n.solid&&typeof document<"u"&&(this._buildRoadMeshes(),this._buildBackdropMesh())}_buildRoadMeshes(){let t=this.track,e=t.N,i=this.hw,n=this.st,s=512,c=document.createElement("canvas");c.width=s,c.height=s;let a=c.getContext("2d"),p=a.createImageData(s,s),r=p.data,o=document.createElement("canvas");o.width=s,o.height=s;let h=o.getContext("2d"),l=h.createImageData(s,s),u=l.data,f=document.createElement("canvas");f.width=s,f.height=s;let d=f.getContext("2d"),m=d.createImageData(s,s),g=m.data,_=(F,I,k,L)=>{let O=F/k,V=I/k,J=Math.floor(O),X=Math.floor(V),Y=O-J,ut=V-X,pt=Y*Y*(3-2*Y),Tt=ut*ut*(3-2*ut),nt=Math.max(1,Math.round(s/k)),xt=(J%nt+nt)%nt,gt=(xt+1)%nt,kt=(X%nt+nt)%nt,Rt=(kt+1)%nt,wt=N(xt,kt,L),mt=N(gt,kt,L),lt=N(xt,Rt,L),Et=N(gt,Rt,L);return st(st(wt,mt,pt),st(lt,Et,pt),Tt)-.5},v=36,x=38,y=43,b=68,M=66,w=58;n==="nether"?(v=30,x=26,y=30,b=56,M=34,w=32):n==="deepdark"?(v=26,x=31,y=38,b=40,M=52,w=60):n==="desert"?(v=44,x=42,y=39,b=138,M=118,w=82):n==="badlands"?(v=44,x=39,y=37,b=136,M=78,w=52):n==="ocean"||n==="shore"?(v=34,x=38,y=44,b=84,M=86,w=78):n==="arctic"||n==="peaks"?(v=38,x=42,y=49,b=112,M=122,w=134):n==="jungle"||n==="darkforest"?(v=33,x=36,y=39,b=58,M=64,w=50):n==="cherry"&&(v=37,x=38,y=43,b=82,M=74,w=76);for(let F=0;F<s;F++)for(let I=0;I<s;I++){let k=I/(s-1),L=Math.min(k,1-k),O=_(I,F,64,301)*10+_(I,F,24,303)*7,V=_(I,F,6,305)*11,J=I>>1,X=F>>1,Y=N(J,X,307)-.5,ut=N(I,F,311)-.5,pt=N(I,F,317),Tt=pt>.945?14:pt<.055?-9:0,nt=O+V+Y*16+ut*11+Tt,xt=Math.exp(-Math.pow((k-.5)/.34,2)),gt=_(I*2,F*.25,32,319)*5*xt,kt=v+nt-xt*3.5+gt,Rt=x+nt-xt*3.5+gt,wt=y+nt-xt*3+gt,mt=K(.15,.04,L)*K(0,.03,L);mt>0&&N(J,X,323)>.86&&(kt-=9*mt,Rt-=9*mt,wt-=9*mt);let lt=_(I,F,16,329)*.024,Et=dt(1-(L+lt)/.068,0,1),ct=Et*Et*.44;ct>.001&&(kt=st(kt,b+Y*18,ct),Rt=st(Rt,M+Y*18,ct),wt=st(wt,w+Y*18,ct));let ht=(F*s+I)*4;r[ht]=dt(Math.round(kt),0,255),r[ht+1]=dt(Math.round(Rt),0,255),r[ht+2]=dt(Math.round(wt),0,255),r[ht+3]=255;let Wt=st(.93,.75,xt)+ct*.14,Ct=dt(Math.round((Wt-(Tt>0?.14:0)+Y*.09+ut*.06)*255),115,252);u[ht]=u[ht+1]=u[ht+2]=Ct,u[ht+3]=255;let Dt=dt(Math.round(128+V*2.2+Y*52+ut*36+Tt*1.6),0,255);g[ht]=g[ht+1]=g[ht+2]=Dt,g[ht+3]=255}a.putImageData(p,0,0),h.putImageData(l,0,0),d.putImageData(m,0,0);let T=(F,I)=>{let k=new ni(F);return k.wrapS=cn,k.wrapT=Qn,k.magFilter=si,k.minFilter=ji,k.anisotropy=8,I&&(k.colorSpace=_e),this._roadDisposables.push(k),k},C=T(c,!0),E=T(o,!1),A=T(f,!1),P=new Float32Array(e),R=new Float32Array(e);for(let F=0;F<e;F++){let I=Math.abs(t.K[F])*i>.58,k=0,L=0,O=I?4:1;for(let J=-O;J<=O;J++){let X=(F+J+e)%e;k+=-t.TZ[X],L+=t.TX[X]}let V=Math.hypot(k,L)||1;P[F]=k/V,R[F]=L/V}let D=[-1,-.84,-.6,-.3,0,.3,.6,.84,1],Z=D.length,tt=e+1,j=new Float32Array(tt*Z*3),_t=new Float32Array(tt*Z*3),yt=new Float32Array(tt*Z*2),rt=new Float32Array(tt*Z*3),vt=new Uint32Array(e*(Z-1)*6),St=.048;for(let F=0;F<tt;F++){let I=F%e,k=(I-1+e)%e,L=(I+1)%e,O=t.X[I],V=t.Z[I],J=t.H[I]+St,X=t.TX[I],Y=t.TZ[I],ut=P[I],pt=R[I],Tt=(t.H[L]-t.H[k])*.5,nt=-X*Tt,xt=1,gt=-Y*Tt,kt=Math.hypot(nt,xt,gt)||1;nt/=kt,xt/=kt,gt/=kt;let Rt=t.raceLat[I],wt=dt(Math.abs(t.K[(I+18)%e])*42,0,.17),mt=F/14;for(let lt=0;lt<Z;lt++){let Et=D[lt],ct=Et*i,ht=F*Z+lt;j[ht*3]=O+ut*ct,j[ht*3+1]=J,j[ht*3+2]=V+pt*ct,_t[ht*3]=nt,_t[ht*3+1]=xt,_t[ht*3+2]=gt,yt[ht*2]=Et*.5+.5,yt[ht*2+1]=mt;let Wt=Math.abs(Et-Rt),Ct=Math.exp(-Wt*Wt*7)*(.24+wt),Dt=Math.abs(Et)>.94?.88:1,At=(1-Ct)*Dt;rt[ht*3]=At,rt[ht*3+1]=At,rt[ht*3+2]=At}}let zt=0;for(let F=0;F<e;F++){let I=F*Z,k=(F+1)*Z;for(let L=0;L<Z-1;L++){let O=I+L,V=I+L+1,J=k+L,X=k+L+1;vt[zt++]=O,vt[zt++]=V,vt[zt++]=X,vt[zt++]=O,vt[zt++]=X,vt[zt++]=J}}let ft=new xe;ft.setAttribute("position",new Kt(j,3)),ft.setAttribute("normal",new Kt(_t,3)),ft.setAttribute("uv",new Kt(yt,2)),ft.setAttribute("color",new Kt(rt,3)),ft.setIndex(new Kt(vt,1)),ft.computeBoundingSphere();let Xt=ai(new mn({map:C,roughnessMap:E,bumpMap:A,bumpScale:.022,vertexColors:!0,roughness:.94,metalness:.06,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),bt=new Ae(ft,Xt);bt.receiveShadow=!0,bt.castShadow=!1,bt.matrixAutoUpdate=!1,bt.updateMatrix(),this.group.add(bt),this._roadMeshes.push(bt),this._roadDisposables.push(ft,Xt);let Gt={ocean:[[.04,.78,.9],[.96,.97,.99]],badlands:[[.84,.24,.12],[.97,.93,.84]],nether:[[.98,.36,.08],[.9,.87,.84]],desert:[[.86,.14,.14],[.97,.93,.85]],deepdark:[[.06,.9,.96],[.16,.22,.29]],cherry:[[.95,.4,.62],[.98,.96,.97]]}[n]||[[.88,.13,.13],[.97,.97,.97]],It=256,ot=document.createElement("canvas");ot.width=It,ot.height=It;let Lt=ot.getContext("2d"),Ht=Lt.createImageData(It,It),Ft=Ht.data,Vt=document.createElement("canvas");Vt.width=It,Vt.height=It;let qt=Vt.getContext("2d"),Jt=qt.createImageData(It,It),Yt=Jt.data,G=Gt[0],B=Gt[1];for(let F=0;F<It;F++){let I=F/It,k=I<.5?G:B,L=I*16%1,O=L<.18?L/.18:L<.72?1:L<.88?1-(L-.72)/.16:0,V=.84+.2*O,X=Math.min(Math.abs(I-.5),I,1-I)<.009?.62:1;for(let Y=0;Y<It;Y++){let ut=Y/(It-1),pt=K(.1,.22,ut)*(1-K(.76,.88,ut)),Tt=(N(Y>>1,F>>1,341)-.5)*.065+(N(Y,F,347)-.5)*.035,nt=st(.95,V,pt)*X+Tt,xt=k[0]*255*nt,gt=k[1]*255*nt,kt=k[2]*255*nt,Rt=Math.exp(-Math.pow((ut-.36)/.2,2)),wt=N(Math.floor(Y/5),Math.floor(F/14),353)*.6+N(Y>>1,F>>2,359)*.4,mt=K(.64,.94,wt)*Rt*(.28+.34*O);if(mt>.01&&(xt=st(xt,24,mt),gt=st(gt,25,mt),kt=st(kt,28,mt)),ut<.08){let ht=1-ut/.08;xt*=1-ht*.26,gt*=1-ht*.26,kt*=1-ht*.26}else if(ut>.86){let ht=(ut-.86)/.14;xt=st(xt,98,ht*.45),gt=st(gt,98,ht*.45),kt=st(kt,96,ht*.45)}let lt=(F*It+Y)*4;Ft[lt]=dt(Math.round(xt),0,255),Ft[lt+1]=dt(Math.round(gt),0,255),Ft[lt+2]=dt(Math.round(kt),0,255),Ft[lt+3]=255;let Et=st(.5,O,pt)*X+Tt*.8,ct=dt(Math.round(Et*240),0,255);Yt[lt]=Yt[lt+1]=Yt[lt+2]=ct,Yt[lt+3]=255}}Lt.putImageData(Ht,0,0),qt.putImageData(Jt,0,0);let U=T(ot,!0),q=T(Vt,!1),z=[],it=[],et=[],$=[],H=[],Q=(F,I)=>{let k=[i-.16,i+.18,i+.92,i+1.16,i+1.24],L=[.048,.158,.116,.042,-.24],O=[0,.22,.76,.92,1],V=[.74,1,.94,.82,.54],J=[.84,.99,.9,.16],X=[-.54,.08,.44,.98];for(let Y=0;Y<e;Y++){if(!F[Y])continue;let ut=(Y-1+e)%e,pt=(Y+1)%e,Tt=!F[ut],nt=!F[pt],xt=Tt?.15:1,gt=nt?.15:1,kt=t.X[Y],Rt=t.Z[Y],wt=t.H[Y],mt=P[Y]*I,lt=R[Y]*I,Et=t.X[pt],ct=t.Z[pt],ht=t.H[pt],Wt=P[pt]*I,Ct=R[pt]*I,Dt=Y/4,At=(Y+1)/4,Ut=1-dt(Math.abs(t.K[Y])*10,0,.1);for(let Mt=0;Mt<4;Mt++){let Ot=z.length/3,ue=k[Mt],be=k[Mt+1],Pn=Mt<3?st(.048,L[Mt],xt):L[Mt],kn=Mt<3?st(.048,L[Mt+1],xt):L[Mt+1],In=Mt<3?st(.048,L[Mt],gt):L[Mt],hi=Mt<3?st(.048,L[Mt+1],gt):L[Mt+1],Ce=V[Mt]*(Mt<=1?Ut:1),Pe=V[Mt+1]*(Mt<=1?Ut:1),$e=J[Mt],Ln=X[Mt],as=mt*Ln,os=lt*Ln,ls=Wt*Ln,cs=Ct*Ln;z.push(kt+mt*ue,wt+Pn,Rt+lt*ue,kt+mt*be,wt+kn,Rt+lt*be,Et+Wt*be,ht+hi,ct+Ct*be,Et+Wt*ue,ht+In,ct+Ct*ue),it.push(as,$e,os,as,$e,os,ls,$e,cs,ls,$e,cs),et.push(O[Mt],Dt,O[Mt+1],Dt,O[Mt+1],At,O[Mt],At),$.push(Ce,Ce,Ce,Pe,Pe,Pe,Pe,Pe,Pe,Ce,Ce,Ce),I>0?H.push(Ot,Ot+1,Ot+2,Ot,Ot+2,Ot+3):H.push(Ot,Ot+2,Ot+1,Ot,Ot+3,Ot+2)}}};if(Q(t.kerbP,1),Q(t.kerbM,-1),z.length){let F=new xe;F.setAttribute("position",new ce(z,3)),F.setAttribute("normal",new ce(it,3)),F.setAttribute("uv",new ce(et,2)),F.setAttribute("color",new ce($,3)),F.setIndex(H),F.computeBoundingSphere();let I=ai(new mn({map:U,bumpMap:q,bumpScale:.06,vertexColors:!0,roughness:.56,metalness:.03})),k=new Ae(F,I);k.receiveShadow=!0,k.castShadow=!1,k.matrixAutoUpdate=!1,k.updateMatrix(),this.group.add(k),this._roadMeshes.push(k),this._roadDisposables.push(F,I)}if(t.cross){let F=[],I=[],k=[],L=[],V=i+1.45,J=(pt,Tt,nt,xt,gt,kt,Rt,wt,mt,lt)=>{let Et=F.length/3;F.push(...pt,...Tt,...nt,...xt),I.push(gt,kt,Rt,gt,kt,Rt,gt,kt,Rt,gt,kt,Rt),k.push(wt,mt,lt,wt,mt,lt,wt,mt,lt,wt,mt,lt),L.push(Et,Et+1,Et+2,Et,Et+2,Et+3)};for(let pt=-36;pt<36;pt++){let Tt=(t.cross.iUp+pt+e)%e,nt=(t.cross.iUp+pt+1+e)%e,xt=Math.min(1,Math.abs(pt)/36),gt=Math.min(1,Math.abs(pt+1)/36),kt=1.9+xt*xt*4.5,Rt=1.9+gt*gt*4.5,wt=t.X[Tt],mt=t.Z[Tt],lt=t.H[Tt]-.04,Et=P[Tt],ct=R[Tt],ht=t.X[nt],Wt=t.Z[nt],Ct=t.H[nt]-.04,Dt=P[nt],At=R[nt],Ut=[wt-Et*V,lt,mt-ct*V],Mt=[wt+Et*V,lt,mt+ct*V],Ot=[ht-Dt*V,Ct,Wt-At*V],ue=[ht+Dt*V,Ct,Wt+At*V],be=[wt-Et*V,lt-kt,mt-ct*V],Pn=[wt+Et*V,lt-kt,mt+ct*V],kn=[ht-Dt*V,Ct-Rt,Wt-At*V],In=[ht+Dt*V,Ct-Rt,Wt+At*V];J(be,Pn,In,kn,0,-1,0,.42,.44,.46),J(be,kn,Ot,Ut,-Et,0,-ct,.56,.58,.55),J(Mt,ue,In,Pn,Et,0,ct,.52,.54,.51);let hi=[wt-Et*(i-.1),lt+.02,mt-ct*(i-.1)],Ce=[ht-Dt*(i-.1),Ct+.02,Wt-At*(i-.1)],Pe=[wt+Et*(i-.1),lt+.02,mt+ct*(i-.1)],$e=[ht+Dt*(i-.1),Ct+.02,Wt+At*(i-.1)];J(Ut,Ot,Ce,hi,0,1,0,.48,.52,.44),J(Pe,$e,ue,Mt,0,1,0,.48,.52,.44)}let X=new xe;X.setAttribute("position",new ce(F,3)),X.setAttribute("normal",new ce(I,3)),X.setAttribute("color",new ce(k,3)),X.setIndex(L),X.computeBoundingSphere();let Y=ai(new mn({vertexColors:!0,roughness:.85,metalness:.02})),ut=new Ae(X,Y);ut.castShadow=!0,ut.receiveShadow=!0,ut.matrixAutoUpdate=!1,ut.updateMatrix(),this.group.add(ut),this._roadMeshes.push(ut),this._roadDisposables.push(X,Y)}}_buildBackdropMesh(){let t=this.B,e=this.st,i=(t.water>-500&&!this.under?Math.min(t.base,t.water):t.base)-54,n=t.fogColor??t.horizon??13163250,s=new Nt(n),c=new Nt(t.horizon??n),a=new Nt(t.sunColor??16773336),p=(t.sunAz??180)*Math.PI/180,r={deepdark:{low:529954,mid:1190972,top:1928322,amp:260,mode:"cavern"},nether:{low:3935496,mid:7347728,top:14175256,amp:290,mode:"volcanic"},peaks:{low:3889478,mid:6453394,top:16186111,amp:460,mode:"alpine"},badlands:{low:9386526,mid:13131054,top:15507034,amp:310,mode:"canyon"},desert:{low:12089926,mid:11160358,top:13922876,amp:270,mode:"desert_massif"},cherry:{low:5665890,mid:10782888,top:16570600,amp:310,mode:"fuji"},shore:{low:4616848,mid:7313574,top:12769508,amp:245,mode:"coast"},ocean:{low:542304,mid:1207948,top:2926792,amp:205,mode:"reef"},jungle:{low:2448692,mid:4161608,top:7907442,amp:280,mode:"karst"},taiga:{low:2903614,mid:5205356,top:15134712,amp:345,mode:"alpine"},arctic:{low:5799592,mid:9485540,top:16055039,amp:300,mode:"alpine"},darkforest:{low:2575408,mid:4484168,top:7641206,amp:175,mode:"hills"},meadow:{low:3960380,mid:6457972,top:15595263,amp:340,mode:"alpine"},plains:{low:5405772,mid:7772788,top:11454140,amp:145,mode:"headland"}},o=r[e]||r.plains,h=new Nt(o.low),l=new Nt(o.mid),u=new Nt(o.top),f=new Nt(o.mode==="volcanic"?3673096:o.mode==="canyon"||o.mode==="desert_massif"?6170660:3099512),d=[],m=[],g=[],_=[{R:1320,segs:216,hScale:.56,fogMix:.28,seedOff:1.3,terrace:3.5},{R:1680,segs:252,hScale:.86,fogMix:.48,seedOff:5.7,terrace:2.5},{R:2060,segs:288,hScale:1.15,fogMix:.7,seedOff:11.4,terrace:0}],v=new Nt;for(let M of _){let{R:w,segs:T,hScale:C,fogMix:E,seedOff:A,terrace:P}=M,R=d.length/3,D=new Float32Array(T);for(let j=0;j<T;j++){let _t=j/T*Math.PI*2,yt=Math.cos(_t)*1.55+A,rt=Math.sin(_t)*1.55-A,vt=.5+.5*this.noise.fbm(yt,rt,3),St=this.noise2.ridge(yt*1.35,rt*1.35,3),zt=this.noise3.ridge(yt*2.45+3.1,rt*2.45-2.3,2),ft;if(o.mode==="alpine"){let bt=K(.18,.72,vt);ft=.16+(.24*vt+.62*Math.pow(St,1.35)+.18*Math.pow(zt,1.6))*(.42+.58*bt)}else if(o.mode==="canyon"){let bt=.2+.42*vt+.46*Math.pow(St,1.25)+.12*zt;ft=Math.min(.96,bt)}else if(o.mode==="desert_massif"){let bt=K(.42,.76,vt*.65+St*.55);ft=.1+.16*vt+.84*bt*(.55+.45*Math.pow(zt,1.25))}else if(o.mode==="fuji"){let bt=(_t-1.1+Math.PI*3)%(Math.PI*2)-Math.PI,Gt=Math.exp(-bt*bt*5.8);ft=.16+.34*vt+.18*Math.pow(St,1.4)+.76*Gt}else if(o.mode==="headland"){let bt=K(.46,.82,vt)*(.45+.55*St);ft=.08+.26*vt+.52*bt}else o.mode==="volcanic"||o.mode==="cavern"?ft=.36+.44*Math.pow(St,1.25)+.16*zt:o.mode==="karst"?ft=.16+.62*Math.pow(St,1.55)+.16*vt:o.mode==="reef"?ft=.16+.36*vt+.38*Math.pow(St,1.4):ft=.14+.38*vt+.36*Math.pow(St,1.45)+.1*zt;let Xt=ft*o.amp*C;D[j]=Math.max(22,P>0?Math.round(Xt/P)*P*.35+Xt*.65:Xt)}let Z=new Float32Array(T);for(let j=0;j<T;j++)Z[j]=.2*D[(j-1+T)%T]+.6*D[j]+.2*D[(j+1)%T];let tt=5;for(let j=0;j<=T;j++){let _t=j%T,yt=Z[(_t-1+T)%T],rt=Z[(_t+1)%T],vt=j/T*Math.PI*2,St=Math.cos(vt)*w,zt=Math.sin(vt)*w,ft=Math.sin(vt-p),Xt=dt((rt-yt)*.045*(ft>=0?1:-1),-.35,.35),bt=.5+.5*Math.cos(vt-p),Gt=dt(.92+Xt*.55+(bt-.5)*.14,.68,1.16),It=dt(-Xt*.85,0,.32),ot=Z[_t],Lt=i-38,Ht=i+ot*.28+42,Ft=i+ot*.58+46,Vt=i+ot*.82+50,qt=i+ot+54;d.push(St,Lt,zt,St,Ht,zt,St,Ft,zt,St,Vt,zt,St,qt,zt);let Jt=(o.mode==="alpine"||o.mode==="fuji")&&ot>o.amp*C*.44,Yt=(o.mode==="alpine"||o.mode==="fuji")&&ot>o.amp*C*.6;v.copy(h).lerp(s,Math.min(.95,E*.84+.28)),m.push(v.r,v.g,v.b),v.copy(h).lerp(l,.28+bt*.18).lerp(f,It*.65).multiplyScalar(Gt).lerp(s,E*.78),m.push(v.r,v.g,v.b),v.copy(l).lerp(o.mode==="canyon"?u:l,o.mode==="canyon"?.32:0).lerp(f,It).multiplyScalar(Gt).lerp(a,bt*.1).lerp(s,E*.64),m.push(v.r,v.g,v.b),v.copy(Yt||o.mode==="canyon"?u:(o.mode==="desert_massif",l)).lerp(Jt?u:l,Jt?.58:.25).lerp(f,It*.85).multiplyScalar(.94+.08*Gt).lerp(a,bt*.14).lerp(s,E*.54),m.push(v.r,v.g,v.b),v.copy(Jt||o.mode==="cavern"||o.mode==="volcanic"||o.mode==="reef"||o.mode==="desert_massif"?u:l).lerp(f,It*.6).multiplyScalar(.96+.08*Gt).lerp(a,bt*.2).lerp(c,E*.52),m.push(v.r,v.g,v.b)}for(let j=0;j<T;j++){let _t=R+j*tt,yt=R+(j+1)*tt;for(let rt=0;rt<tt-1;rt++)g.push(_t+rt,_t+rt+1,yt+rt+1,_t+rt,yt+rt+1,yt+rt)}}let x=new xe;x.setAttribute("position",new ce(d,3)),x.setAttribute("color",new ce(m,3)),x.setIndex(g),x.computeBoundingSphere();let y=new En({vertexColors:!0,fog:!1,side:Ki,depthWrite:!0}),b=new Ae(x,y);b.position.set(this.start.x,0,this.start.z),b.castShadow=!1,b.receiveShadow=!1,b.frustumCulled=!1,b.matrixAutoUpdate=!1,b.updateMatrix(),this.group.add(b),this.backdropMesh=b,this._roadDisposables.push(x,y)}setBackdropVisible(t){this.backdropMesh&&(this.backdropMesh.visible=!!t)}_coastSetup(t){let e=t.sea,i=8,n=-1700,s=-1900,c=450,a=560,p=(o,h)=>{let l=!1;for(let u=0,f=e.length-1;u<e.length;f=u++){let[d,m]=e[u],[g,_]=e[f];m>h!=_>h&&o<(g-d)*(h-m)/(_-m)+d&&(l=!l)}return l},r=new Float32Array(c*a);for(let o=0;o<a;o++)for(let h=0;h<c;h++){let l=n+h*i,u=s+o*i,f=1e9;for(let d=0,m=e.length-1;d<e.length;m=d++){let[g,_]=e[m],[v,x]=e[d],y=v-g,b=x-_,M=y*y+b*b,w=dt(((l-g)*y+(u-_)*b)/M,0,1);f=Math.min(f,Math.hypot(g+y*w-l,_+b*w-u))}r[o*c+h]=p(l,u)?-f:f}this.coastF={f:r,G:i,x0:n,z0:s,W:c,H:a}}inland(t,e){let i=this.coastF,n=dt((t-i.x0)/i.G,0,i.W-1.001),s=dt((e-i.z0)/i.G,0,i.H-1.001),c=Math.floor(n),a=Math.floor(s),p=n-c,r=s-a,o=i.f,h=i.W;return st(st(o[a*h+c],o[a*h+c+1],p),st(o[(a+1)*h+c],o[(a+1)*h+c+1],p),r)}inTunnel(t){let e=this.B.tunnel;return!!e&&t>=e[0]&&t<=e[1]}_findCrossing(){let t=this.track,e=t.N,i=1e18,n=0,s=0;for(let c=0;c<e;c+=4)for(let a=c+300;a<e;a+=4){if(e-(a-c)<300)continue;let p=(t.X[c]-t.X[a])**2+(t.Z[c]-t.Z[a])**2;p<i&&(i=p,n=c,s=a)}for(let c=-4;c<=4;c++)for(let a=-4;a<=4;a++){let p=(n+c+e)%e,r=(s+a+e)%e,o=(t.X[p]-t.X[r])**2+(t.Z[p]-t.Z[r])**2;o<i&&(i=o,n=p,s=r)}return{ia:n,ib:s,x:(t.X[n]+t.X[s])*.5,z:(t.Z[n]+t.Z[s])*.5}}_bridgeSetup(t){let e=this.track,i=e.N,{ia:n,ib:s}=this._crossHint||this._findCrossing();e.setCrossing(n,s,this.hw+7);let c=e.H[n]+10.5-e.H[s];if(c>0){let a=Math.min(c*.4,Math.max(0,e.H[n]-t-.5)),p=c-a,r=(o,h)=>{let l=Math.max(200,34*h);for(let u=-Math.ceil(l);u<=Math.ceil(l);u++){let f=(o+u+i)%i;e.H[f]+=h*.5*(1+Math.cos(Math.PI*u/l))}};r(s,p),a>0&&r(n,-a)}}buildBridge(t,e,i,n){let s=this.track,c=s.cross,a=this.A;if(!(t>c.x+65||t+i<c.x-65||e>c.z+65||e+i<c.z-65))for(let p=e-1;p<=e+i;p++)for(let r=t-1;r<=t+i;r++){if(Math.abs(r-c.x)>62||Math.abs(p-c.z)>62)continue;let o=s._nearWin(r+.5,p+.5,c.iLow,s.qa),h=o.d;if(h>c.R+4.5)continue;let l=s._nearWin(r+.5,p+.5,c.iUp,s.qb);if(l.d>this.hw+1.8)continue;let u=Math.floor(l.h-1.15),f=K(c.R-6,c.R+4,h),d=N(r,p,74),m=h<this.hw+3.2?Math.ceil(o.h)+7:Math.floor(o.h)-2,g=l.d>this.hw+.5?d<.42?a.moss:d<.8?a.grass:a.cherry_leaves:d<.35?a.mossycobble:a.stone;n(r,u,p,g,g===a.cherry_leaves);let _=2+Math.round(f*6+d);for(let v=1;v<=_&&!(u-v<m);v++){let x=N(r,p+v,75),y=v===1&&l.d>this.hw+.4&&x<.38?a.moss:x<.34?a.mossycobble:x<.68?a.stone:a.cobble;n(r,u-v,p,y)}}}structAt(t,e,i=!0){let n=t+","+e,s=this.structCache.get(n);if(s===void 0&&(s=ar(this,t,e),s&&(s.vox=null,s.ground=null),this.structCache.set(n,s)),s&&i&&!s.vox&&(s.vox=or(this,s),s.ground=new Map,this._structVoxKeys.push(n),this._structVoxKeys.length>96)){let c=this._structVoxKeys.shift();if(c!==n){let a=this.structCache.get(c);a&&(a.vox=null,a.ground=null)}}return s}structsNear(t,e,i,n,s=!0){let c=this.structGrid,a=[];for(let p=Math.floor((t-130)/c);p<=Math.floor((i+130)/c);p++)for(let r=Math.floor((e-130)/c);r<=Math.floor((n+130)/c);r++){let o=this.structAt(p,r,s);o&&a.push(o)}return a}netherZone(t){if(this.st!=="nether")return"crimson";let e=this.track?this.track.N:6826,i=(t%e+e)%e/e;return i>=.9||i<.16?"fortress":i<.38?"crimson":i<.62?"warped":i<.8?"basalt":"soul"}netherRegion(t,e){if(this.st!=="nether"||!this.track){let p=this.noise3.fbm(t/420+9,e/420-4,3);return p>.22?"crimson":p<-.25?"warped":"rack"}let i=this.track.near(t+.5,e+.5,!1),n=this.noise3.fbm(t/220+5,e/220-3,2)*140,s=this.track.N,a=((i.d<1e8?i.s+n:t*2+e*3)%s+s)%s/s;return a>=.9||a<.16?this.noise2.n2(t/70,e/70)>.28?"crimson":"fortress":a<.38?"crimson":a<.62?a<.54&&i.d<1e8&&i.lat<-14+22*this.noise2.n2(t/95,e/95)?"crimson":"warped":a<.8?"basalt":"soul"}oceanZone(t){if(this.st!=="ocean")return"coral_reef";let e=this.track?this.track.N:5933,i=(t%e+e)%e/e;return i>=.88||i<.24?"coral_reef":i<.48?"ruins":i<.72?"kelp_shipwreck":"monument_deep"}caveSubZone(t){if(this.st!=="deepdark")return"deepdark_sanctum";let e=this.track?this.track.N:6069,i=(t%e+e)%e/e;return i>=.88||i<.16?"deepdark_sanctum":i<.42?"lush_river":i<.66?"deepdark_chasm":"lush_waterfall"}caveZone(t){if(this.st!=="deepdark")return"deepdark";let e=this.caveSubZone(t);return e==="lush_river"||e==="lush_waterfall"?"lush":"deepdark"}caveProfile(t,e=0){let i=this.track,n=i?i.N:6069,s=(Math.round(t)%n+n)%n,c=this.caveSubZone(s),a=i?i.X[s]:s*.7,p=i?i.Z[s]:s*.5,r=this.noise.fbm(a/220+3.1,p/220-5.4,2),o=this.noise2.fbm(a/115-8.2,p/115+2.9,2),h=K(-.3,.35,r),l=Math.tanh(e/10),u=this.noise2.fbm(a/140-11.4,p/140+6.7,2),f=this.noise3.fbm(a/140+14.2,p/140-9.3,2),d=((l*.5+.5)*f+(.5-l*.5)*u)*7.5,m,g;c==="lush_river"||c==="lush_waterfall"?(m=st(25,42,h)+o*4,g=st(26,39,h)+o*2.8):(m=st(26,45,h)+o*4.5,g=st(28,43,h)+o*3);let _=dt(m+d,22,48),v=dt(g+d*.18,25,46);return{sub:c,halfW:_,ceilH:v,cathedral:h}}isAncientSector(t){return this.st==="deepdark"&&this.caveZone(t)==="deepdark"}_nearestTrackCoarse(t,e){let i=this.track,n=i.N,s=i.X,c=i.Z,a=1e18,p=0;for(let r=0;r<n;r+=24){let o=t-s[r],h=e-c[r],l=o*o+h*h;l<a&&(a=l,p=r)}return{d:Math.sqrt(a),s:p}}minimapSample(t,e){if(this.st==="nether"){let y=this.track.near(t+.5,e+.5,!1),b=y.d,M=y.s;if(b>1e8){let tt=this._nearestTrackCoarse(t,e);b=tt.d,M=tt.s}let w=this.column(Math.floor(t),Math.floor(e)),T=b<this.hw?1:b<this.hw+3.5?2:0,C=K(140,620,b);if(w.fluid===2){let tt=.92+.1*this.noise3.n2(t/36,e/36),j=st(1,.72,C);return{r:dt(Math.round(244*tt*j),10,255),g:dt(Math.round(112*tt*j),10,255),b:dt(Math.round(22*tt*j),8,255),h:this.lava,fluid:2,kind:T,zone:"lava"}}let E=this.netherRegion(t,e),A=this.noise2.n2(t/55,e/55),P,R,D;E==="crimson"?(P=st(132,186,.5+.5*A),R=st(24,38,.5+.5*A),D=st(32,46,.5+.5*A)):E==="warped"?(P=st(18,34,.5+.5*A),R=st(136,186,.5+.5*A),D=st(132,174,.5+.5*A)):E==="fortress"?(P=st(48,76,.5+.5*A),R=st(34,48,.5+.5*A),D=st(42,58,.5+.5*A),A>.62&&(P=212,R=88,D=34)):E==="soul"?(P=st(74,102,.5+.5*A),R=st(58,82,.5+.5*A),D=st(52,74,.5+.5*A),A>.55&&(P=46,R=196,D=216)):(P=st(58,86,.5+.5*A),R=st(54,78,.5+.5*A),D=st(66,92,.5+.5*A));let Z=st(1.08,.54,C);return{r:dt(Math.round(P*Z),8,255),g:dt(Math.round(R*Z),8,255),b:dt(Math.round(D*Z),8,255),h:w.h,fluid:0,kind:T,zone:E}}if(this.st==="ocean"){let y=this.track.near(t+.5,e+.5,!1),b=y.d,M=y.s;if(b>1e8){let yt=this._nearestTrackCoarse(t,e);b=yt.d,M=yt.s}let w=this.noise.fbm(t/180,e/180,2),T=this.noise2.fbm(t/85+3.7,e/85-2.9,2),C=this.noise3.n2(t/32,e/32),E=M+K(30,180,b)*160*w,A=this.oceanZone(E),P=K(130,560,b),R=b<this.hw?1:b<this.hw+3.5?2:0,D=this.B.base+5*w,Z,tt,j;if(A==="coral_reef")if(T>.14){let yt=Math.floor(N(Math.floor(t/18),Math.floor(e/18),67)*5);[Z,tt,j]=[[232,92,168],[52,134,244],[242,206,56],[174,82,224],[228,64,72]][yt]}else Z=st(32,98,.5+.5*C),tt=st(152,206,.5+.5*C),j=st(188,214,.5+.5*C);else if(A==="ruins")T>.22?(Z=198,tt=182,j=136):T<-.18?(Z=216,tt=96,j=166):(Z=38,tt=148,j=184);else if(A==="kelp_shipwreck"){let yt=K(-.1,.35,T);Z=st(24,38,yt),tt=st(124,168,yt),j=st(168,112,yt)}else T>.26?(Z=74,tt=212,j=204):(Z=st(14,26,.5+.5*C),tt=st(66,108,.5+.5*C),j=st(126,168,.5+.5*C));let _t=st(1.06,.58,P);return{r:dt(Math.round(Z*_t),8,255),g:dt(Math.round(tt*_t),8,255),b:dt(Math.round(j*_t),8,255),h:D,fluid:0,kind:R,zone:A}}if(!this.isCave)return null;let i=this.track.near(t+.5,e+.5,!1),n=i.d,s=i.s;if(n>1e8){let y=this._nearestTrackCoarse(t,e);n=y.d,s=y.s}let c=this.noise.fbm(t/220,e/220,2),a=this.noise2.fbm(t/125+7.3,e/125-4.1,2),p=this.noise3.n2(t/52,e/52),r=s+K(28,190,n)*185*c,o=this.caveSubZone(r),h=1-K(20,130,n),l=K(85,520,n),u=K(22,110,n)*(24+12*c),f=this.B.base+4*c+Math.floor(u/6)*6,d,m,g,_=0,v=n<this.hw?1:n<this.hw+3.5?2:0;if(o==="lush_river"||o==="lush_waterfall")if(n>this.hw+7&&n<105&&a<-.14)d=22,m=178,g=186,_=1;else{let y=K(-.28,.22,a+h*.2);d=st(74,76,y),m=st(80,154,y),g=st(76,54,y),p>.54&&y>.45&&(d=212,m=192,g=78)}else{let y=K(-.04,.34,a+h*.18);d=st(42,10,y),m=st(48,122,y),g=st(58,140,y),p>.52&&y>.45&&(d=48,m=204,g=210)}let x=st(1.1,.48,l)*(.94+.08*c);return _===0?(d*=x,m*=x,g*=x):(d*=st(1,.65,l),m*=st(1,.65,l),g*=st(1,.65,l)),{r:dt(Math.round(d),8,255),g:dt(Math.round(m),8,255),b:dt(Math.round(g),8,255),h:f,fluid:_,kind:v,zone:o}}trackElevationWave(t,e,i,n=-1){let s=this.st;if(s==="shore"||s==="jungle"||!this.track||i>175)return 0;let c={plains:{amp:13.5,bias:6.5,fadeR:155,w:[[2,.35,.52],[3,-.8,.34],[5,1.1,.14]],flats:[[0,.055],[.46,.055],[.8,.045]]},darkforest:{amp:15.5,bias:7,fadeR:150,w:[[2,-.45,.5],[3,1.05,.36],[4,2.2,.14]],flats:[[0,.07],[.36,.055],[.72,.055]]},peaks:{amp:19.5,bias:9.5,fadeR:165,w:[[2,.2,.48],[3,-1.15,.34],[4,.7,.18]],flats:[[0,.065],[.54,.055],[.84,.045]]},arctic:{amp:14,bias:6.5,fadeR:92,w:[[2,.85,.52],[3,-.6,.32],[5,1.85,.16]],flats:[[0,.06],[.48,.055],[.82,.045]]},ocean:{amp:13.5,bias:3.5,fadeR:145,w:[[2,-.3,.5],[3,.9,.34],[5,-1.4,.16]],flats:[[0,.055],[.44,.05],[.78,.045]]},deepdark:{amp:14.5,bias:6.5,fadeR:130,w:[[2,.55,.48],[3,-.95,.34],[5,.4,.18]],flats:[[0,.06],[.42,.05],[.76,.05]]},nether:{amp:15.5,bias:6,fadeR:155,w:[[2,-.65,.5],[3,.75,.34],[4,-1.8,.16]],flats:[[0,.06],[.52,.065],[.85,.045]]},desert:{amp:16.5,bias:6.5,fadeR:155,w:[[2,1.1,.48],[3,-.45,.36],[5,2.05,.16]],flats:[[0,.06],[.46,.055],[.78,.045]]},badlands:{amp:19,bias:9,fadeR:165,w:[[2,.1,.44],[3,-.7,.38],[5,1.35,.18]],flats:[[0,.055],[.56,.055],[.86,.04]]},cherry:{amp:14.5,bias:5.5,fadeR:145,w:[[2,-.85,.5],[3,.65,.34],[5,-.4,.16]],flats:[[0,.055],[.5,.05]]},taiga:{amp:13,bias:3,fadeR:160,w:[[2,.45,.5],[3,-1.1,.34],[4,1.6,.16]],flats:[[0,.05],[.34,.055],[.74,.045]]},meadow:{amp:15,bias:4.5,fadeR:160,w:[[2,-.25,.52],[3,1.15,.32],[4,-.9,.16]],flats:[[0,.055],[.42,.05],[.76,.045]]}}[s];if(!c)return 0;let a=1-K(26,c.fadeR,i);if(a<=1e-4)return 0;let p=n;if(p<0){let m=this.track.near(t+.5,e+.5,!1);if(m.d>1e8)return 0;p=m.s}let r=this.track.N,o=(p%r+r)%r/r,h=Math.PI*2,l=0;for(let m=0;m<c.w.length;m++){let[g,_,v]=c.w[m];l+=Math.sin(h*g*o+_)*v}let u=1;for(let m=0;m<c.flats.length;m++){let[g,_]=c.flats[m],v=Math.min(Math.abs(o-g),1-Math.abs(o-g));u*=K(_,_+.055,v)}let f=1,d=this._crossHint||this.track.cross;return d&&(f=K(55,130,Math.hypot(t-d.x,e-d.z))),(c.bias+c.amp*l)*u*f*a}terrainRaw(t,e,i,n=-1){let s=this.noise,c=this.noise2,a=this.noise3,p=this.B,r=p.base,o=K(28,210,i),h=K(this.hw+11,this.hw+26,i),l=t+55*a.n2(t/340+7.1,e/340-3.3),u=e+55*a.n2(t/340-11.7,e/340+5.9),f=this.st==="shore"||this.st==="jungle"?0:this.trackElevationWave(t,e,i,n),d;switch(this.st){case"taiga":{let m=34*s.fbm(l/540,u/540,4)+12*s.fbm(l/195,u/195,3),g=K(-.55,.18,c.fbm(t/1500+3,e/1500,3)),_=175*Math.pow(s.ridge(l/640,u/640,4),1.55)*g*(.14+.86*o);d=r+m+_+f;let v=Math.abs(c.n2(l/720,u/720)),x=(1-K(.025,.085,v))*h,y=K(.28,.44,c.fbm(l/240,u/240,2))*h*(1-K(130,260,i)),b=Math.max(x,y);d=st(d,this.water-5,b*K(this.water-6,this.water+34,d));break}case"jungle":{let m=30*s.fbm(l/380,u/380,4)+12*s.fbm(l/120,u/120,3)+4*s.fbm(l/40,u/40,2),g=K(0,.45,c.fbm(t/800,e/800,2)),_=85*Math.pow(s.ridge(l/170,u/170,3),4)*g*(.2+.8*o);d=r+m+_;let v=Math.abs(c.n2(l/620,u/620)),x=(1-K(.025,.085,v))*h,y=K(.2,.36,c.fbm(l/220,u/220,2))*h,b=Math.max(x,y);d=st(d,this.water-5.5,b*.96);break}case"desert":{let m=13*Math.pow(s.ridge(l/175,u/340,2),1.35)+11*s.fbm(l/520,u/520,3),g=K(-.12,-.42,s.fbm(l/230+2.1,u/230-3.4,2)),_=m*(1-.62*g),v=c.fbm(l/560+2.4,u/560-1.8,3),x=K(.12,.34,v),y=54+98*Math.pow(s.ridge(l/290,u/290,4),1.35)+26*Math.pow(a.ridge(l/150,u/150,2),1.5),b=x*y*K(52,205,i);d=r+_+b+f;let M=K(.24,.42,c.fbm(l/205+3.1,u/205-2.4,2))*h*(1-x);d=st(d,this.water-3.8,M);break}case"arctic":{let m=16*s.fbm(l/320,u/320,3)+5*s.fbm(l/120,u/120,2),g=K(-.12,.38,c.fbm(t/1300,e/1300,3)),_=155*Math.pow(s.ridge(l/620,u/620,4),1.55)*g*K(220,580,i);d=r+5+m+_+f;let v=Math.abs(c.n2(l/450+2.1,u/450-1.7)),x=(1-K(.028,.105,v))*h*(1-K(160,310,i)),y=K(115,220,i+42*c.n2(t/260,e/260))*K(.18,.42,a.fbm(l/240,u/240,2));d=st(d,this.water-5.5,Math.max(x,y*.85));break}case"shore":{let m=this.inland(t,e)+14*a.n2(t/90,e/90);if(m<0){d=this.water-3-Math.min(9,-m*.06)-2.5*s.fbm(t/30,e/30,2);break}let g=2.5+64*K(0,360,m)+10*s.fbm(l/160,u/160,3),_=120*Math.pow(K(500,1900,m),1.3)*(.4+.6*s.ridge(l/380,u/380,4));d=this.water+g+_;let v=p.rock,x=Math.min(t-v[0],v[2]-t,e-v[1],v[3]-e)+18*c.n2(t/60,e/60);x>0&&(d=Math.max(d,this.water+4+52*K(0,22,x)+3*s.fbm(t/40,e/40,2)));break}case"darkforest":{d=r+7*s.fbm(l/460,u/460,3)+3*s.fbm(l/120,u/120,2)+34*Math.pow(s.ridge(l/900,u/900,3),2.5)*K(260,760,i)+f;let m=K(.28,.44,c.fbm(l/185,u/185,2))*h,g=(1-K(.02,.065,Math.abs(a.n2(l/680,u/680))))*h;d=st(d,this.water-4.2,Math.max(m,g));break}case"cherry":{let m=22*s.fbm(l/440,u/440,4)+7*s.fbm(l/145,u/145,3),g=K(-.4,.2,c.fbm(t/1300,e/1300,3)),_=140*Math.pow(s.ridge(l/620,u/620,4),1.55)*g*(.1+.9*o);d=r+m+_+f;let v=this.track&&this.track.cross,x=v?K(65,110,Math.hypot(t-v.x,e-v.z)):1,y=Math.abs(c.n2(l/580,u/580)),b=(1-K(.028,.095,y))*h*x,M=K(.24,.4,c.fbm(l/210,u/210,2))*h*x*(1-K(125,245,i));d=st(d,this.water-4.5,Math.max(b,M));break}case"peaks":{let m=r+8*s.fbm(l/420,u/420,3)+2.5*s.fbm(l/145,u/145,2)+f,g=Math.pow(s.ridge(l/680,u/680,4),1.45),_=Math.pow(c.ridge(l/380+4.3,u/380-2.9,3),1.65),v=(210*g+65*_*(.35+.65*g))*K(68,460,i),x=26*Math.pow(Math.max(0,.5+.5*c.fbm(l/290,u/290,3)),1.3)*K(32,180,i);d=m+v+x;let y=K(.24,.4,c.fbm(l/220+4.2,u/220-1.7,2))*h*(1-K(115,220,i));d=st(d,this.water-5.5,y);break}case"ocean":{let m=1.1*Math.pow(s.ridge(t/14,e/34,2),2),g=11*Math.pow(Math.max(0,c.fbm(l/95,u/95,3)),1.4)*(.25+.75*h),_=Math.abs(a.n2(l/460,u/460)),v=(1-K(.02,.08,_))*18*h,x=34*Math.pow(s.ridge(l/340,u/340,4),2.6)*K(90,320,i);d=r+5.5*s.fbm(l/280,u/280,3)+2.6*s.fbm(l/72,u/72,2)+m+g-v+x+f;let y=i<32?this.water-10:this.water-5;d=Math.min(d,y);break}case"badlands":{let m=r+5*s.fbm(l/380,u/380,3)+f,g=88*Math.pow(s.ridge(l/470,u/470,4),1.38),_=42*Math.pow(c.ridge(l/250+3.2,u/250-4.7,3),1.55),v=20*K(.02,.44,c.fbm(l/260,u/260,3))*K(26,118,i),x=(g+_*(.35+.65*Math.min(1,g/50)))*K(38,225,i)+v;d=m+x;let y=Math.abs(c.n2(l/460+1.8,u/460-2.3)),b=(1-K(.032,.115,y))*h*(1-K(155,320,i)),M=K(.18,.36,a.fbm(l/215-2.4,u/215+3.8,2))*h*(1-K(105,225,i)),w=Math.max(b,M),T=1-K(r+14,r+46,d);d=st(d,this.water-3.6,w*T);break}case"meadow":{let m=26*s.fbm(l/480,u/480,4)+9*s.fbm(l/170,u/170,3),g=K(-.55,.18,c.fbm(t/1500+3,e/1500,3)),_=185*Math.pow(s.ridge(l/650,u/650,4),1.55)*g*(.12+.88*o);d=r+m+_+f;let v=Math.abs(c.n2(l/580,u/580)),x=(1-K(.025,.09,v))*h,y=K(.2,.36,c.fbm(l/220-2.3,u/220+5.1,2))*h*(1-K(130,260,i));d=st(d,this.water-4.8,Math.max(x,y)*K(this.water-6,this.water+34,d));break}case"plains":{let m=9*s.fbm(l/580,u/580,3)+3.2*s.fbm(l/190,u/190,2),g=64*Math.pow(s.ridge(l/780,u/780,4),1.55)*K(260,720,i);d=r+m+g+f;let _=Math.abs(c.n2(l/640,u/640)),v=(1-K(.024,.088,_))*h,x=K(.18,.36,c.fbm(l/235+1.9,u/235-3.7,2))*h*(1-K(170,340,i));d=st(d,this.water-4.4,Math.max(v,x));break}case"nether":{let m=20*s.fbm(l/380,u/380,4)+9*s.fbm(l/140,u/140,3),g=56*Math.pow(s.ridge(l/280,u/280,4),1.75)*K(48,220,i),_=Math.floor(g/4)*4*.5+g*.5,v=this.netherRegion(t,e),x=c.fbm(l/230,u/230,3),y=v==="fortress"?.16:v==="warped"?.13:v==="crimson"?.06:.1,b=K(.06-y,.32-y,x)*h,M=Math.abs(a.n2(l/440,u/440)),w=(1-K(.028,.105,M))*h,T=Math.max(b,w),C=K(80,168,i)*(34+18*s.ridge(l/170,u/170,3));d=r+m+_+C+f,d=st(d,this.lava-5.5,T*.96);break}case"deepdark":{let m=4.2*s.fbm(l/400,u/400,3)+1.4*s.fbm(l/145,u/145,2),g=0,_=0;if(i>this.hw+4){let v=this.track.near(t+.5,e+.5,!1),x=n>=0?n:v.s,y=this.caveProfile(x,v.lat),b=y.sub==="lush_river"||y.sub==="lush_waterfall",M=Math.max(this.hw+7.5,y.halfW-12),w=K(M,y.halfW+15,i),T=(26+14*(.5+.5*s.fbm(l/170,u/170,2)))*Math.pow(w,1.32);g=Math.floor(T/2)*2*.55+T*.45;let C=c.fbm(t/115,e/115,2),E=K(this.hw+7.5,this.hw+16,i)*(1-K(Math.max(this.hw+18,y.halfW-5),y.halfW+8,i));b?_=K(-.14,.24,C)*E*12.5:_=K(-.04,.34,C)*E*5.5}if(d=r+m+f+g-_,i>this.hw+4){let v=this.track.near(t+.5,e+.5,!1),x=n>=0?n:v.s;this.caveZone(x)==="deepdark"?d=Math.max(d,this.water+1.2):d=Math.max(d,this.water-3.5)}break}}return d+this.detail(t,e,i)}detail(t,e,i){if(i<12)return 0;let n=this.noise,s=this.noise3,c=K(12,24,i),a=Math.max(0,this.noise2.fbm(t/47+5,e/47-2,2)-.18);switch(this.st){case"taiga":return c*(1.8*s.fbm(t/28,e/28,2)+.6*n.n2(t/10,e/10)+6.5*a);case"jungle":return c*(3.8*s.fbm(t/20,e/20,3)+1.4*n.n2(t/6.5,e/6.5)+20*a);case"desert":return c*(.95*Math.pow(n.ridge(t/34,e/68,2),1.4)+.45*s.fbm(t/36,e/36,2));case"arctic":return c*(1.2*s.fbm(t/26,e/34,2)+.4*n.n2(t/10,e/10)+3.5*a);case"nether":return c*(1.8*s.fbm(t/24,e/24,2)+.7*n.n2(t/9,e/9)+5*a);case"shore":return this.inland(t,e)<6?0:c*(1.6*s.fbm(t/20,e/20,2)+9*a);case"darkforest":return c*(1.1*s.fbm(t/26,e/26,2)+.4*n.n2(t/9,e/9)+3.5*a);case"cherry":return c*(1.2*s.fbm(t/28,e/28,2)+.45*n.n2(t/10,e/10)+3.8*a);case"peaks":return c*(1.3*s.fbm(t/28,e/28,2)+.45*n.n2(t/10,e/10)+3.5*a);case"ocean":return c*(.85*s.fbm(t/20,e/20,2)+3.2*a);case"badlands":return c*(.65*s.fbm(t/32,e/32,2)+1.4*a);case"meadow":return c*(1.3*s.fbm(t/28,e/28,2)+.45*n.n2(t/10,e/10)+4*a);case"plains":return c*(.85*s.fbm(t/30,e/30,2)+.3*n.n2(t/10,e/10)+2.2*a);case"deepdark":return c*(.85*s.fbm(t/34,e/34,2)+.28*n.n2(t/14,e/14))}return 0}runoff(t,e){return this.st==="shore"?this.hw+1.85:this.st==="deepdark"?this.hw+2.4:this.hw+2+3*(.5+.5*this.noise3.n2(t/41+3.7,e/41-8.1))}column(t,e){let i=this.col,n=this.A,s=this.B,c=this.track.near(t+.5,e+.5,!1);i.d=c.d,i.s=c.s,i.fluid=0,i.band=0;let a=c.d<60?this.runoff(t+.5,e+.5):this.hw+4;if(c.d<a){if(i.smooth=1,i.h=c.h,i.raw=c.h,c.d<this.hw)i.kind=1,i.top=this.pathTile(t,e,c),i.sideTop=i.top,i.sub=this.st==="nether"?n.basalt:n.stone,i.deep=i.sub;else{i.kind=2;let l=this.track.K[c.i];(l>.0048&&c.lat<0||l<-.0048&&c.lat>0)&&c.d<this.hw+3.6?(i.top=this.st==="desert"?n.sand:this.st==="badlands"?n.red_sand:this.st==="nether"?n.nether_sand:n.gravel,i.sideTop=i.top,i.sub=i.top,i.deep=n.stone):this.surfaceTiles(i,Math.floor(i.h),t,e,!1)}return i}i.smooth=0,i.kind=0;let p=c.h,r=c.d,o=this.terrainRaw(t,e,r,c.s),h;if(r>1e8)h=Math.round(o);else{let l=o-p,u=K(a-.25,a+3.8+.55*Math.abs(l),r),f=st(p,o,u);h=r<a+1.5&&l<.8?Math.floor(f+.05):Math.round(f)}return i.raw=h,s.ice&&h<this.water&&r>155?(i.h=this.water,i.top=n.ice,i.sideTop=n.packed_ice,i.sub=n.packed_ice,i.deep=n.stone,i):(i.h=h,this.surfaceTiles(i,h,t,e,!1),h<this.water&&!this.under?i.fluid=1:h<this.lava&&(i.fluid=2),i)}pathTile(t,e,i){let n=this.A,s=this.track,c=t+.5-this.start.x,a=e+.5-this.start.z,p=c*this.start.tx+a*this.start.tz,r=this.pathTiles,o=N(t,e,5),h=this.noise2.n2(t/9,e/9);return h>.4?r[1%r.length]:h<-.5?r[2%r.length]:r[Math.floor(o*o*r.length)]}surfaceTiles(t,e,i,n){let s=this.A,c=this.B,a=c.base;if(t.kind===0&&e>=this.water+1){let p=this.noise2.fbm(i/47+5,n/47-2,2),r=this.noise3.n2(i/13+40,n/13-7),o=N(i,n,61);if(p>.36+.05*r){let h=this.st;if(h==="taiga"||h==="jungle"){t.top=o<.45?s.mossycobble:o<.8?s.stone:s.cobble,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;return}if(h==="arctic"&&o<.55){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;return}}if(this.st==="taiga"&&e<a+48){if(r>.42){t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side,t.sub=s.dirt,t.deep=s.stone;return}if(r<-.62){t.top=o<.6?s.gravel:s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}if(Math.abs(r)<.025){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}}if(this.st==="jungle"&&e<a+48){if(r<-.6){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}if(r>.6){t.top=s.mossycobble,t.sideTop=s.mossycobble,t.sub=s.dirt,t.deep=s.stone;return}}if(this.st==="arctic"&&r<-.62&&o<.6){t.top=s.gravel,t.sideTop=s.gravel,t.sub=s.permafrost,t.deep=s.stone;return}}switch(this.st){case"desert":{let p=this.noise2.fbm(i/38+4.1,n/38-2.7,2),r=this.noise3.n2(i/52,n/52),o=N(i,n,62);if(e>a+25){let h=e>a+75&&r>.32;t.top=h?s.sand:e%5===0?s.tc_orange:e%3===0?s.desert_stone:s.tc_red,t.sideTop=s.tc_red,t.sub=s.tc_orange,t.deep=s.desert_stone,t.band=1}else e<this.water+2.2&&t.kind!==2?(t.top=e<this.water+.6?s.sand:s.grass,t.sideTop=e<this.water+.6?s.sand:s.grass_side,t.sub=s.sand,t.deep=s.sandstone):t.kind===0&&e<=a+9&&p<-.14?(t.top=p<-.34?o<.68?s.dry_dirt:s.tc_brown:o<.55?s.dry_dirt:s.desert_sandstone,t.sideTop=s.desert_sandstone,t.sub=s.desert_sandstone,t.deep=s.desert_stone):(t.top=t.kind===2||r>-.15?s.sand:s.desert_sand,t.sideTop=t.top,t.sub=s.sand,t.deep=s.sandstone);break}case"jungle":if(e<this.water+1){t.top=s.clay,t.sideTop=s.clay,t.sub=s.dirt,t.deep=s.stone;break}if(e>a+48){t.top=s.stone,t.sideTop=s.mossycobble,t.sub=s.stone,t.deep=s.stone;break}t.kind===2||this.noise2.n2(i/14,n/14)>.2?(t.top=s.grass,t.sideTop=s.grass_side):(t.top=s.litter,t.sideTop=s.litter_side),t.sub=s.dirt,t.deep=s.stone;break;case"taiga":{let p=5*this.noise2.n2(i/22,n/22);if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.stone;break}if(e>a+95+p){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>a+70+p){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}if(e>a+48+p){t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side,t.sub=s.dirt,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"nether":{let p=this.netherRegion(i,n),r=N(i,n,68),o=s.blackstone??s.basalt,h=s.magma??s.netherrack;if(t.sub=s.netherrack,t.deep=s.netherrack,t.sideTop=s.netherrack,e<=this.lava+2&&t.kind===0){t.top=r<.42?h:r<.78?o:s.basalt_top,t.sideTop=o,t.sub=s.basalt,t.deep=s.obsidian;break}p==="crimson"?(t.top=r<.82?s.crimson_nylium:s.netherrack,t.sideTop=s.netherrack):p==="warped"?(t.top=r<.84?s.warped_nylium:s.netherrack,t.sideTop=s.netherrack,t.sub=s.netherrack):p==="fortress"?(t.top=r<.36?o:r<.64?s.basalt_top:r<.8?s.netherrack:r<.9?h:s.crimson_nylium,t.sideTop=o,t.sub=s.basalt,t.deep=s.obsidian):p==="soul"?(t.top=r<.62?s.nether_sand:s.soul_soil,t.sideTop=s.soul_soil,t.sub=s.soul_soil,t.deep=s.basalt):p==="basalt"?(t.top=r<.48?s.basalt_top:r<.82?o:h,t.sideTop=s.basalt,t.sub=o,t.deep=s.obsidian):t.top=s.netherrack;break}case"shore":{let p=this.inland(i,n),r=N(i,n,63);if(e<this.water){if(this.noise2.n2(i/34,n/34)+.3*this.noise3.n2(i/9,n/9)>.25&&e>this.water-9){let h=[s.coral_pink,s.coral_yellow,s.coral_blue,s.coral_purple];t.top=h[Math.floor(N(Math.floor(i/3),Math.floor(n/3),64)*4)],t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}t.top=e<this.water-8?s.gravel:s.sand,t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}if(p<22&&e<this.water+5){t.top=r<.45?s.stone:r<.7?s.gravel:s.sand,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}if(e>this.water+150){t.top=e>this.water+260?s.snow:s.stone,t.sideTop=t.top===s.snow?s.snow_side:s.stone,t.sub=s.stone,t.deep=s.stone;break}if(this.noise2.n2(i/21,n/21)>.42){t.top=r<.7?s.stone:s.gravel,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"darkforest":{if(e<this.water+1){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;break}let p=this.noise3.n2(i/17+3,n/17-9);p>.35?(t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side):p<-.55?(t.top=s.moss,t.sideTop=s.moss):(t.top=s.grass,t.sideTop=s.grass_side),t.sub=s.dirt,t.deep=s.stone;break}case"cherry":case"meadow":{let p=5*this.noise2.n2(i/22,n/22);if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.stone;break}if(e>a+110+p){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>a+80+p){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"peaks":{let p=7*this.noise2.n2(i/26,n/26),r=N(i,n,65);if(e<this.water+1){t.top=r<.55?s.gravel:s.sand,t.sideTop=s.gravel,t.sub=s.stone,t.deep=s.stone;break}if(e>a+158+p){t.top=r<.38?s.packed_ice:s.snow,t.sideTop=s.snow,t.sub=s.stone,t.deep=s.stone;break}if(e>a+54+p){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.deepslate??s.stone;break}if(e>a+24+p){t.top=r<.25?s.tuff??s.gravel:r<.85?s.stone:s.deepslate??s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.deepslate??s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"ocean":{let p=this.oceanZone(t.s),r=this.noise2.fbm(i/85,n/85,3),o=N(i,n,66),h=[s.coral_blue,s.coral_pink,s.coral_purple,s.coral_yellow,s.coral_red??s.coral_pink],l=s.magma??s.obsidian;if(p==="coral_reef"){if(r>.04&&this.noise3.n2(i/7,n/7)>-.25){t.top=h[Math.floor(N(Math.floor(i/3),Math.floor(n/3),67)*5)],t.sideTop=t.top,t.sub=s.sand,t.deep=s.sandstone;break}t.top=o<.14?s.silver_sand:s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.sandstone;break}if(p==="ruins"){if(r>.18){t.top=o<.58?s.sandstone:o<.84?s.desert_sandstone:s.stone,t.sideTop=s.sandstone,t.sub=s.sandstone,t.deep=s.stone;break}if(r<-.14&&this.noise3.n2(i/7,n/7)>-.2){t.top=h[Math.floor(N(Math.floor(i/3),Math.floor(n/3),67)*5)],t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}t.top=o<.16?s.silver_sand:s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.sandstone;break}if(p==="kelp_shipwreck"){let u=this.noise3.n2(i/20+5,n/20);t.top=u>.36?s.gravel:u<-.45?s.clay:s.sand,t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}if(e<a-4&&this.noise3.n2(i/8,n/8)>.48){t.top=o<.65?l:s.obsidian,t.sideTop=s.obsidian,t.sub=s.basalt,t.deep=s.obsidian;break}if(r>.18){t.top=o<.52?s.prismarine:o<.82?s.dark_prismarine:s.stone,t.sideTop=s.prismarine,t.sub=s.stone,t.deep=s.deepslate??s.stone;break}t.top=o<.52?s.gravel:o<.8?s.stone:s.sand,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.deepslate??s.stone;break}case"badlands":{let p=this.noise2.n2(i/24+2.3,n/24-1.9),r=[s.tc_orange,s.tc_brown,s.tc_red,s.tc_yellow,s.tc_orange,s.desert_stone,s.tc_white,s.tc_red];if(e<this.water+.8)t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.sandstone;else if(e<=this.water+5.5&&t.kind===0)p>.08?(t.top=s.dry_grass,t.sideTop=s.dry_grass_side,t.sub=s.dry_dirt,t.deep=s.tc_brown):(t.top=p<-.25?s.desert_sand:s.sand,t.sideTop=t.top,t.sub=s.sand,t.deep=s.tc_orange);else if(e>a+5){let o=r[(Math.floor(e/2)%8+8)%8];t.top=o,t.sideTop=o,t.sub=s.tc_orange,t.deep=s.tc_red,t.band=1}else t.top=p>.28?s.dry_grass:p<-.2?s.red_sand:s.desert_sand,t.sideTop=t.top===s.dry_grass?s.dry_grass_side:t.top,t.sub=s.red_sand,t.deep=s.tc_orange;break}case"plains":{if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.dirt,t.deep=s.stone;break}let p=this.noise3.n2(i/30+11,n/30-4);if(t.kind===0&&p>.62){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"arctic":if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.gravel,t.deep=s.stone;break}if(e>a+46+4*this.noise2.n2(i/16,n/16)&&this.noise2.n2(i/9,n/9)>.16){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.dirt,t.deep=s.stone;break;case"deepdark":{let p=this.caveZone(t.s)==="lush",r=this.noise2.fbm(i/34,n/34,2)+.22*this.noise3.fbm(i/14,n/14,2),o=this.noise3.n2(i/11+7,n/11-5),h=N(i,n,69),l=s.sculk??s.dark_prismarine,u=s.sculk_catalyst??s.prismarine,f=s.deepslate??s.basalt,d=s.tuff??s.stone,m=s.calcite??s.tc_white;p?e<=this.water+1?(t.top=r>.12?s.moss:s.clay,t.sideTop=s.clay,t.sub=s.clay,t.deep=s.stone):r>-.2?(t.top=r>.35&&h<.16?s.mossycobble:s.moss,t.sideTop=s.moss,t.sub=s.dirt,t.deep=s.stone):(t.top=o>.25?d:s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=f):r>-.06?(t.top=o>.56&&h<.42?u:l,t.sideTop=l,t.sub=f,t.deep=f):r<-.34?(t.top=o>.3?m:h<.65?s.stone:d,t.sideTop=s.stone,t.sub=d,t.deep=f):(t.top=o>.2?d:f,t.sideTop=f,t.sub=f,t.deep=f);break}}}treeAtCell(t,e){let i=t*100003+e,n=this.treeCache.get(i);if(n!==void 0)return n;let s=this._treeAtCell(t,e);return this.treeCache.size>32e3&&this.treeCache.clear(),this.treeCache.set(i,s),s}_treeAtCell(t,e){let i=this.treeGrid,n=this.B.seed,s=this.st,c=this.A,a=t*i+Math.floor(N(t,e,n+1)*i),p=e*i+Math.floor(N(t,e,n+2)*i),r=this.noise3.fbm(a/260,p/260,2),o;switch(s){case"taiga":o=.52+.44*K(-.35,.2,r);break;case"jungle":o=.74+.24*K(-.35,.25,r);break;case"desert":o=.34;break;case"arctic":o=.3+.5*K(-.25,.3,r);break;case"nether":{let _=this.netherRegion(a,p);o=_==="crimson"||_==="warped"?.9:_==="fortress"?.34:.62;break}case"shore":o=this.inland(a,p)<10?0:.28+.38*K(-.25,.3,r);break;case"plains":o=.16+.48*K(.05,.45,r);break;case"darkforest":o=.8+.18*K(-.45,.15,r);break;case"cherry":o=.58+.38*K(-.35,.25,r);break;case"peaks":o=.3+.46*K(-.25,.25,r);break;case"ocean":o=.72+.26*K(-.22,.28,this.noise2.fbm(a/90,p/90,3));break;case"badlands":o=.34;break;case"meadow":o=.2+.42*K(.06,.44,r);break;case"deepdark":o=.42;break}if(N(t,e,n)>o)return null;let h=this.column(a,p),l=s==="darkforest"||s==="cherry"||s==="jungle"?4.2:s==="deepdark"||s==="ocean"||s==="arctic"||s==="nether"?4.6:s==="plains"?7:5.5;if(h.d<this.hw+l+3.2*N(t,e,n+6)||h.fluid||h.smooth)return null;let u=!this.under&&this.water>-100&&h.d<62&&h.h<=this.water+5.5&&(s==="jungle"||s==="darkforest"||s==="taiga"||s==="cherry"||s==="meadow"||s==="plains"||s==="peaks"||s==="arctic");if(u&&N(t,e,n+19)>(s==="jungle"||s==="darkforest"?.16:.28)||this._arches&&this._arches.length&&h.d<this.hw+16&&this.archAt(a,p,{s:h.s}))return null;let f=this.track.cross;if(f&&Math.abs(a-f.x)<60&&Math.abs(p-f.z)<60&&this.track._nearWin(a+.5,p+.5,f.iUp,this.track.qb).d<this.hw+l+2.5)return null;let d=N(t,e,n+3),m=this.B.base,g=null;if(s==="taiga")h.top===c.snow||h.top===c.stone||h.top===c.sand?g=null:h.h<m+24&&r>.12&&d<.22&&h.d>this.hw+12?g="sequoia":h.h>m+36||h.top===c.coniferous_litter?g=d<.52?"tallspruce":d<.92?"spruce":"bush":g=d<.14?"oak":d<.24?"birch":d<.62?"tallspruce":d<.9?"spruce":"bush";else if(s==="jungle")h.top===c.stone||h.top===c.clay?g=null:u?g=d<.55?"palm":"bush":g=d<.34?"giant":d<.72?"jungle":d<.92?"bush":"oak";else if(s==="desert")h.band?g=null:h.h<this.water+5||h.top===c.dry_dirt||h.top===c.tc_brown||h.top===c.grass?g=d<.62?"oasis_palm":d<.9?"cactus":"deadbush":g=d<.72?"cactus":d<.88?"oasis_palm":"deadbush";else if(s==="arctic")g=h.top===c.ice?d<.14?"spike":null:h.top===c.stone||h.top===c.sand?null:d<.46?"tallspruce":d<.88?"spruce":"spike";else if(s==="nether"){let _=this.netherRegion(a,p);_==="crimson"?g=d<.94?"crimson":"glow":_==="warped"?g=d<.94?"warped":"glow":_==="fortress"?g=d<.44?"crimson":d<.76?"obsidian_spire":"pillar":_==="basalt"?g=d<.62?"pillar":d<.88?"obsidian_spire":"glow":_==="soul"?g=d<.44?"soul_vent":d<.78?"pillar":"spire":g=d<.46?"pillar":d<.86?"spire":"glow"}else if(s==="shore")g=h.top!==c.grass?null:d<.48?"palm":d<.76?"oak":d<.9?"birch":"bush";else if(s==="plains")g=h.top!==c.grass?null:d<.34?"oak":d<.64?"bigoak":d<.82?"birch":"bush";else if(s==="darkforest")g=h.top===c.dirt?null:d<.62?"darkoak":d<.8?"redmush":d<.92?"brownmush":d<.97?"oak":"bush";else if(s==="cherry")g=h.top!==c.grass?null:d<.5?"bigcherry":d<.88?"cherry":d<.96?"cbush":"oak";else if(s==="peaks")g=h.top===c.snow||h.top===c.packed_ice?d<.24?"spike":null:h.top===c.grass?d<.48?"tallspruce":d<.92?"spruce":"bush":d<.35?"spruce":null;else if(s==="ocean"){let _=this.oceanZone(h.s);_==="coral_reef"?g=d<.72?"coral":d<.83?"wildlife_fish":d<.91?"wildlife_turtle":d<.96?"wildlife_dolphin":"magma_vent":_==="ruins"?g=d<.56?"coral":d<.74?"rock_stack_ocean":d<.85?"wildlife_turtle":d<.94?"wildlife_fish":"wildlife_dolphin":_==="kelp_shipwreck"?g=d<.56?"kelp_grove":d<.76?"coral":d<.88?"wildlife_dolphin":d<.95?"wildlife_fish":"magma_vent":g=d<.46?"rock_stack_ocean":d<.66?"kelp_grove":d<.82?"magma_vent":d<.92?"wildlife_dolphin":"coral"}else s==="badlands"?h.band?g=null:h.top===c.dry_grass||h.top===c.grass||h.h<=this.water+5.5?g=d<.42?"acacia":d<.88?"cactus":"deadbush":g=d<.74?"cactus":d<.9?"acacia":"deadbush":s==="meadow"?h.top!==c.grass?g=null:r>.14&&h.d>this.hw+11&&d<.46?g="sequoia":r>.04&&d<.32?g="tallspruce":g=d<.28?"oak":d<.54?"bigoak":d<.8?"birch":"bush":s==="deepdark"&&(this.caveZone(h.s)==="lush"?g=h.top===c.moss||h.top===c.mossycobble?d<.78?"azalea":"bush":d<.3?"azalea":null:g=(h.top===c.sculk||h.top===c.sculk_catalyst)&&d<.58?"glow_cluster":null);return g?{type:g,x:a,z:p,y:h.h,r:N(t,e,n+4),h2:N(t,e,n+5)}:null}buildTree(t,e,i=null){let n=this.A,{x:s,y:c,z:a}=t,p=t.r,r=(o,h,l,u,f,d,m=.8)=>{let g=Math.ceil(Math.max(u,f));for(let _=-g;_<=g;_++)for(let v=-g;v<=g;v++)for(let x=-g;x<=g;x++){let y=(v*v+x*x)/(u*u)+_*_/(f*f);y>1.05||y>.62&&N(o+v*7+_*3,l+x*13+_*31,9)>m||e(o+v,h+_,l+x,d,!0)}};switch(t.type){case"oak":{let o=5+Math.floor(p*3);for(let h=0;h<o;h++)e(s,c+h,a,n.tree);r(s,c+o-1,a,2.7,2.2,n.leaves,.7);break}case"bigoak":{let o=8+Math.floor(p*4);for(let l=0;l<o;l++)e(s,c+l,a,n.tree);let h=[[1,0],[-1,0],[0,1],[0,-1]];for(let l=0;l<4;l++){let[u,f]=h[l],d=c+o-4+(l&1);for(let m=1;m<=3;m++)e(s+u*m,d+(m>>1),a+f*m,n.tree);r(s+u*3,d+2,a+f*3,2.6,1.8,n.leaves,.7)}r(s,c+o,a,3.4,2.6,n.leaves,.7);break}case"birch":{let o=6+Math.floor(p*4);for(let h=0;h<o;h++)e(s,c+h,a,n.aspen);r(s,c+o-1,a,2.2,2.6,n.aspen_leaves,.75);break}case"spruce":case"tallspruce":{let o=t.type==="tallspruce",h=(o?15:9)+Math.floor(p*(o?10:9)),l=this.st==="arctic"||c>this.B.base+55;for(let f=0;f<h;f++)e(s,c+f,a,n.pine);let u=o?5:3;for(let f=u;f<=h+1;f++){let d=(h+1-f)/(h-u+1),m=f%3===0?.65:f%3===1?-.35:.25,g=f===h+1?0:Math.max(0,Math.round(d*(o?4.2:3.4)+m));for(let _=-g;_<=g;_++)for(let v=-g;v<=g;v++)_*_+v*v>g*g+.6||(_===0&&v===0&&f<h||e(s+_,c+f,a+v,n.pine_needles,!0),l&&f&1&&_*_+v*v>(g-1)*(g-1)&&g>0&&e(s+_,c+f+1,a+v,n.snow,!1,!0))}l&&e(s,c+h+2,a,n.snow,!1,!0);break}case"giant":{let o=20+Math.floor(p*10);for(let h=0;h<o;h++)for(let l=0;l<2;l++)for(let u=0;u<2;u++)e(s+l,c+h,a+u,n.jungletree);r(s,c+o,a,5.5,2.4,n.jungleleaves,.7);for(let h=0;h<14;h++){let l=h*.45+t.h2*6,u=s+Math.round(Math.cos(l)*5),f=a+Math.round(Math.sin(l)*5),d=3+Math.floor(N(u,f,5)*9);for(let m=1;m<=d;m++)e(u,c+o-1-m,f,n.vine,!0)}for(let h=0;h<3;h++){let l=t.h2*6.28+h*2.1,u=c+Math.floor(o*(.5+.12*h)),f=Math.round(Math.cos(l)*4),d=Math.round(Math.sin(l)*4);for(let m=1;m<=4;m++)e(s+Math.round(f*m/4),u+(m>>1),a+Math.round(d*m/4),n.jungletree);r(s+f,u+3,a+d,3,1.6,n.jungleleaves,.7)}break}case"jungle":{let o=9+Math.floor(p*8);for(let h=0;h<o;h++)e(s,c+h,a,n.jungletree);r(s,c+o,a,3.3,1.8,n.jungleleaves,.7);for(let h=0;h<6;h++){let l=h*1.05+t.h2*6,u=s+Math.round(Math.cos(l)*3),f=a+Math.round(Math.sin(l)*3),d=2+Math.floor(N(u,f,5)*6);for(let m=1;m<=d;m++)e(u,c+o-1-m,f,n.vine,!0)}break}case"bush":{let o=this.st==="jungle"?n.jungleleaves:n.leaves;e(s,c,a,this.st==="jungle"?n.jungletree:n.tree),r(s,c+1,a,2.2,1.4,o,.6);break}case"darkoak":{let o=6+Math.floor(p*4);for(let h=0;h<o;h++)for(let l=0;l<2;l++)for(let u=0;u<2;u++)e(s+l,c+h,a+u,n.darkoak);r(s,c+o,a,4.6+p,1.8,n.darkoak_leaves,.72),r(s,c+o+2,a,3.2,1.4,n.darkoak_leaves,.7);break}case"sequoia":{let o=26+Math.floor(p*12),h=(u,f,d)=>{let m=N(u*5+f,d*7-f,47);return Math.abs(this.noise3.n2(u*.45,d*.45+f*.08))<.18&&m<.55?n.darkoak:m<.52?n.tc_red:m<.74?n.tc_orange:m<.9?n.pine:n.darkoak};for(let u=0;u<o;u++){let f=u/o,d=f<.14?2.4:f<.32?1.85:f<.82?1.35:.95,m=Math.ceil(d);for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++){let v=g*g+_*_;v>d*d+.25||f<.24&&v>(d-.65)*(d-.65)&&Math.abs(g)===Math.abs(_)&&N(s+g,a+_+u,48)>.45||e(s+g,c+u,a+_,h(s+g,c+u,a+_))}}let l=Math.floor(o*.6);for(let u=l;u<=o+4;u++){let f=(o+4-u)/(o+4-l),d=u%3===0?1:u%3===1?-.4:.35,m=u>=o+3?1:Math.max(1,Math.round(f*5.2+d));for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++){let v=g*g+_*_;if(v>m*m+.8||v>(m-1)*(m-1)&&N(s+g*3+u,a+_*5,49)>.72||u<o&&v<=1.2)continue;let x=u%2===0||v<m*m*.45?n.pine_needles:n.leaves;e(s+g,c+u,a+_,x,!0)}}break}case"redmush":{let o=11+Math.floor(p*7),h=p>.42;for(let g=0;g<o;g++)e(s,c+g,a,n.mush_stem),h&&g<o-1&&(e(s+1,c+g,a,n.mush_stem),e(s,c+g,a+1,n.mush_stem),e(s+1,c+g,a+1,n.mush_stem));let l=h?s+.5:s,u=h?a+.5:a,f=4.2+p*2.1,d=Math.ceil(f),m=n.wool_white??n.calcite??n.mush_stem;for(let g=-1;g<=3;g++){let _=g===3?f*.36:g===2?f*.68:g===1?f*.9:f;for(let v=-d;v<=d+1;v++)for(let x=-d;x<=d+1;x++){let y=s+v,b=a+x,M=(y-l)*(y-l)+(b-u)*(b-u);if(M>_*_||g<1&&M<(_-1.35)*(_-1.35))continue;let w=g>=0&&Math.abs(v*3+x*5+g*2)%7===0&&N(y,b+g*11,57)<.52;e(y,c+o+g,b,w?m:n.mush_red)}}break}case"brownmush":{let o=10+Math.floor(p*7),h=p>.48;for(let m=0;m<o;m++)e(s,c+m,a,n.mush_stem),h&&m<o-1&&(e(s+1,c+m,a,n.mush_stem),e(s,c+m,a+1,n.mush_stem),e(s+1,c+m,a+1,n.mush_stem));let l=h?s+.5:s,u=h?a+.5:a,f=4.6+p*2,d=Math.ceil(f);for(let m=0;m<=2;m++){let g=m===2?f*.52:m===1?f*.84:f;for(let _=-d;_<=d+1;_++)for(let v=-d;v<=d+1;v++){let x=s+_,y=a+v,b=(x-l)*(x-l)+(y-u)*(y-u);b>g*g||m===0&&b<(g-1.6)*(g-1.6)||e(x,c+o+m,y,n.mush_brown)}}break}case"cherry":case"bigcherry":{let o=t.type==="bigcherry",h=(o?5:4)+Math.floor(p*2),l=t.h2*6.28,u=Math.round(Math.cos(l)),f=Math.round(Math.sin(l)),d=s,m=a;for(let _=0;_<h;_++)_>=2&&!(_&1)&&(d+=u,m+=f),e(d,c+_,m,n.cherry_log);let g=o?[0,2.05,4.15]:[0,2.6];for(let _=0;_<g.length;_++){let v=l+g[_],x=Math.round(Math.cos(v)),y=Math.round(Math.sin(v)),b=d,M=m,w=c+h-1,T=o?4:3;for(let A=1;A<=T;A++)b+=x,M+=y,A>=2&&(w+=1),e(b,w,M,n.cherry_log);let C=(o?4.4:3.7)+p*.8,E=_===0?2.4:2;r(b,w+2,M,C,E,n.cherry_leaves,.82),r(b,w+3,M,C*.65,1.3,n.cherry_leaves,.78);for(let A=0;A<(o?10:7);A++){let P=A*.72+t.h2*5,R=b+Math.round(Math.cos(P)*(C-.8)),D=M+Math.round(Math.sin(P)*(C-.8)),Z=1+Math.floor(N(R,D,12)*3);for(let tt=0;tt<Z;tt++)e(R,w-tt,D,n.cherry_leaves,!0)}}break}case"cbush":{e(s,c,a,n.cherry_log),r(s,c+1,a,2.2,1.4,n.cherry_leaves,.6);break}case"coral":{let o=[n.coral_blue,n.coral_pink,n.coral_purple,n.coral_yellow,n.coral_red??n.coral_pink],h=o[Math.floor(p*5)],l=o[Math.floor(t.h2*5)],u=o[Math.floor(N(s,a,15)*5)],f=Math.floor(N(s,a,16)*3);if(f===0){r(s,c,a,2.2+p*1.4,1.6,h,.86);let d=5+Math.floor(p*4);for(let m=0;m<d;m++){let g=m*(6.28/d)+t.h2*3,_=4+Math.floor(N(s+m,a,13)*6),v=s+Math.round(Math.cos(g)*1.8),x=a+Math.round(Math.sin(g)*1.8),y=m%3===0?h:m%3===1?l:u;for(let b=0;b<_;b++)if(e(v,c+1+b,x,y),b===Math.floor(_*.45)||b===_-2){let M=Math.round(Math.cos(g)),w=Math.round(Math.sin(g));v+=M,x+=w,e(v,c+1+b,x,y),b===Math.floor(_*.45)&&e(v-w,c+2+b,x+M,y)}i&&N(v,x,18)<.68&&i(v,c+1+_,x,m&1?n.p_coral_a:n.p_coral_b,p,.5,.98)}}else if(f===1){let d=2.6+p*1.3,m=2+t.h2*1.2;r(s,c+1,a,d,m,h,.88),r(s+1,c+2,a-1,d*.68,m*.72,l,.84),i&&(i(s,c+Math.ceil(m)+1,a,n.sea_pickle??n.p_coral_a,p,.46,.95),i(s+2,c+2,a+1,n.p_coral_b,t.h2,.48,.95),i(s-2,c+2,a-1,n.p_coral_a,p*.7,.48,.95))}else{let d=2+Math.floor(p*2);for(let m=0;m<d;m++){let g=2.8-m*.55+t.h2*.8,_=c+m*2,v=m===0?h:m===1?l:u;for(let x=-3;x<=3;x++)for(let y=-3;y<=3;y++)x*x+y*y<=g*g&&e(s+x,_,a+y,v);m>0&&(e(s,_-1,a,h),e(s+1,_-1,a,h))}i&&n.sea_pickle!=null&&i(s,c+d*2-1,a,n.sea_pickle,p,.46,.95)}break}case"rock_stack_ocean":{let o=n.deepslate??n.stone,h=10+Math.floor(p*14),l=t.h2<.35?1:t.h2>.65?-1:0;for(let u=0;u<h;u++){let f=u<h*.35?2:u<h*.72?1:0,d=u>h*.55?l:0;for(let m=-f;m<=f;m++)for(let g=-f;g<=f;g++){if(Math.abs(m)+Math.abs(g)>f+(u<3?1:0))continue;let _=N(s+m*3,a+g*5+u*7,43),v=_<.16?t.h2<.34?n.coral_purple:t.h2<.67?n.coral_pink:n.coral_blue:_<.32?n.mossycobble:_<.68?n.stone:o;e(s+m+d,c+u,a+g,v)}}i&&n.sea_pickle!=null&&i(s+l,c+h,a,n.sea_pickle,p,.44,.9);break}case"magma_vent":{let o=n.magma??n.lava,h=n.bubbles;for(let l=-1;l<=1;l++)for(let u=-1;u<=1;u++)e(s+l,c,a+u,l===0&&u===0?o:n.obsidian);if(e(s,c+1,a,o),i&&h!=null){let l=Math.min(20,Math.max(8,Math.floor(this.water-c-4)));for(let u=2;u<=l;u+=2)i(s,c+u,a,h,N(s,a+u,55),.46,1.8)}break}case"kelp_grove":{if(i){let o=5+Math.floor(p*4);for(let h=0;h<o;h++){let l=Math.round((N(s+h,a,61)-.5)*4),u=Math.round((N(s,a+h,62)-.5)*4),f=Math.min(22,Math.max(8,Math.floor(8+N(s+h,a+h,63)*14)));for(let d=0;d<f&&!(c+d>=this.water-3);d++)i(s+l,c+d,a+u,n.p_kelp,N(s+l,a+u,64),.46,1)}}break}case"wildlife_turtle":{let o=n.turtle_shell??n.moss,h=n.sand,l=Math.min(this.water-6,c+7+Math.floor(p*7)),u=t.h2<.5?1:0,f=(d,m)=>u?[m,d]:[d,m];for(let d=-1;d<=2;d++)for(let m=-1;m<=1;m++){let[g,_]=f(d,m);e(s+g,l,a+_,h,!1,!1,!0),e(s+g,l+1,a+_,o,!1,!1,!0)}for(let[d,m]of[[1,-2],[1,-3],[1,2],[1,3],[-2,-1],[-2,1]]){let[g,_]=f(d,m);e(s+g,l,a+_,o,!1,!1,!0)}{let[d,m]=f(3,0);e(s+d,l,a+m,o,!1,!1,!0)}break}case"wildlife_dolphin":{let o=n.dolphin_skin??n.silver_sand,h=Math.min(this.water-5,c+9+Math.floor(p*8)),l=t.h2<.5?1:0,u=(f,d)=>l?[d,f]:[f,d];for(let f=-3;f<=3;f++){let[d,m]=u(f,0);e(s+d,h,a+m,o,!1,!1,!0),f>=-1&&f<=2&&e(s+d,h+1,a+m,o,!1,!1,!0)}{let[f,d]=u(4,0);e(s+f,h,a+d,o,!1,!1,!0)}{let[f,d]=u(0,0);e(s+f,h+2,a+d,o,!1,!1,!0)}for(let[f,d]of[[1,-1],[1,1],[-4,-1],[-4,0],[-4,1]]){let[m,g]=u(f,d);e(s+m,h,a+g,o,!1,!1,!0)}break}case"wildlife_fish":{let o=n.clownfish??n.tc_orange,h=Math.min(this.water-5,c+4+Math.floor(p*5)),l=4+Math.floor(t.h2*3);for(let u=0;u<l;u++){let f=s+Math.round((N(s+u,a,71)-.5)*6),d=a+Math.round((N(s,a+u,72)-.5)*6),m=h+Math.floor(N(s+u,a+u,73)*4),g=u%3===0?o:u%3===1?n.coral_yellow:o;e(f,m,d,g,!1,!1,!0)}break}case"cactus":{let o=3+Math.floor(p*4);for(let h=0;h<o;h++)e(s,c+h,a,n.cactus);if(o>=5){let h=t.h2<.5?1:0,l=h?0:1,u=c+2;if(e(s+h,u,a+l,n.cactus),e(s+h*2,u,a+l*2,n.cactus),e(s+h*2,u+1,a+l*2,n.cactus),o>=6){let f=c+3;e(s-h,f,a-l,n.cactus),e(s-h*2,f,a-l*2,n.cactus),e(s-h*2,f+1,a-l*2,n.cactus)}}break}case"deadbush":e(s,c,a,n.acacia);break;case"palm":{let o=6+Math.floor(p*4),h=t.h2<.5?1:-1,l=s;for(let f=0;f<o;f++)f===Math.floor(o*.6)&&(l+=h),e(l,c+f,a,n.jungletree);let u=c+o;e(l,u,a,n.leaves,!0);for(let[f,d]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){let m=f&&d?2:3;for(let g=1;g<=m;g++)e(l+f*g,u-(g===m?1:0),a+d*g,n.leaves,!0)}break}case"oasis_palm":{let o=10+Math.floor(p*6),h=t.h2<.35?1:t.h2>.65?-1:0,l=p<.35?1:p>.65?-1:0,u=s,f=a;for(let m=0;m<o;m++)m===Math.floor(o*.5)&&(u+=h),m===Math.floor(o*.78)&&(f+=l),e(u,c+m,f,n.jungletree);let d=c+o;r(u,d,f,3.2,1.5,n.jungleleaves,.8);for(let[m,g]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){let _=m&&g?3:4;for(let v=1;v<=_;v++){let x=v>=_?2:v>=_-1?1:0;e(u+m*v,d-x,f+g*v,n.leaves,!0)}}break}case"acacia":{let o=5+Math.floor(p*2),h=t.h2<.5?1:-1;for(let l=0;l<o;l++)e(s+(l>2?h:0),c+l,a,n.acacia);for(let l=-3;l<=3;l++)for(let u=-3;u<=3;u++)l*l+u*u<=10&&e(s+h+l,c+o,a+u,n.acacia_leaves,!0);for(let l=-1;l<=1;l++)for(let u=-1;u<=1;u++)e(s+h+l,c+o+1,a+u,n.acacia_leaves,!0);break}case"spike":{let o=9+Math.floor(p*p*26);for(let h=0;h<o;h++){let l=h<o*.35?1:0;for(let u=-l;u<=l;u++)for(let f=-l;f<=l;f++){if(Math.abs(u)+Math.abs(f)>l)continue;let d=u===0&&f===0&&h<o-2?n.blue_ice:h===o-1?n.snow:n.packed_ice;e(s+u,c+h,a+f,d)}}break}case"pillar":{let o=5+Math.floor(p*p*22),h=p>.55?2:1;for(let l=0;l<o;l++)for(let u=0;u<h;u++)for(let f=0;f<h;f++)e(s+u,c+l,a+f,l===o-1?n.basalt_top:l>1&&N(s+u,c+l,a+f)<.07?n.shroomlight:n.basalt);t.h2<.45&&r(s,c+o,a,1.6,1.2,n.glowstone,.8);break}case"spire":{let o=10+Math.floor(p*p*30);for(let h=0;h<o;h++){let l=Math.max(0,Math.round((1-h/o)*2.4));for(let u=-l;u<=l;u++)for(let f=-l;f<=l;f++)u*u+f*f<=l*l+.5&&e(s+u,c+h,a+f,n.netherrack)}break}case"glow":r(s,c+1,a,1.5,1.2,n.glowstone,.8);break;case"crimson":case"warped":{let o=t.type==="crimson",h=7+Math.floor(p*11),l=o?n.crimson_stem:n.warped_stem,u=o?n.wart:n.warped_wart,f=p>.62;for(let m=0;m<h;m++)e(s,c+m,a,l),f&&m<h-2&&(e(s+1,c+m,a,l),e(s,c+m,a+1,l));let d=2.8+p*1.9;for(let m=-3;m<=2;m++)for(let g=-5;g<=5;g++)for(let _=-5;_<=5;_++){let v=g*g+_*_,x=d*(m===2?.48:m===1?.76:m===-3?.96:1);if(v>x*x||m<0&&v<(x-1.35)*(x-1.35))continue;let y=N(s+g*3,a+_*5+m*7,3),b=(m===-1||m===-2)&&v<(x-.6)*(x-.6)&&y<.085;e(s+g,c+h+m,a+_,b||y<.022?n.shroomlight:u)}if(t.h2<.58&&e(s+1,c+h-1,a,n.shroomlight),p>.72&&e(s,c+h-2,a-1,n.shroomlight),o){let m=n.weeping_vines??n.wart;for(let g=0;g<6;g++){let _=g*1.05+t.h2*6,v=s+Math.round(Math.cos(_)*(d-.7)),x=a+Math.round(Math.sin(_)*(d-.7)),y=2+Math.floor(N(v,x,8)*5);for(let b=1;b<=y;b++)i&&n.weeping_vines!=null?i(v,c+h-3-b,x,m,N(v,x+b,8),.42,1):e(v,c+h-3-b,x,n.wart,!0)}}break}case"obsidian_spire":{let o=n.blackstone??n.basalt,h=n.magma??n.netherrack,l=8+Math.floor(p*p*20),u=t.h2<.33?1:t.h2>.66?-1:0,f=p<.33?1:p>.66?-1:0;for(let d=0;d<l;d++){let m=d<l*.25?2:d<l*.62?1:0,g=d>l*.45?u:0,_=d>l*.7?f:0;for(let v=-m;v<=m;v++)for(let x=-m;x<=m;x++){if(Math.abs(v)+Math.abs(x)>m)continue;let y=N(s+v*5,a+x*7+d*3,91),b=y<.12&&d<l-2?h:y<.48?n.obsidian:y<.78?o:n.basalt;e(s+v+g,c+d,a+x+_,b)}}break}case"soul_vent":{let o=n.blackstone??n.basalt,h=n.soul_soil??n.nether_sand,l=n.calcite??n.silver_sand;for(let u=-2;u<=2;u++)for(let f=-2;f<=2;f++){let d=u*u+f*f;if(d>4)continue;let m=N(s+u,a+f,92);e(s+u,c,a+f,d<=1?h:m<.55?n.basalt:o),d===1&&m<.5&&e(s+u,c+1,a+f,n.basalt)}if(e(s,c+1,a,h),i&&n.soul_fire!=null&&i(s,c+2,a,n.soul_fire,p,.56,1.75),t.h2<.55){let u=p<.5?1:-1;for(let f=1;f<=4;f++)e(s+u*2,c+f,a,l);e(s+u*1,c+4,a,l),e(s+u*1,c+5,a,l)}break}case"stalagmite":{let o=n.dripstone??n.tc_brown,h=n.tuff??n.stone,l=n.deepslate??n.stone,u=n.pointed_dripstone_up,f=8+Math.floor(p*p*19);for(let d=0;d<f;d++){let m=d<f*.24?2:d<f*.6?1:0;for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++){if(Math.abs(g)+Math.abs(_)>m)continue;let v=N(s+g*3,a+_*5+d*7,93),x=d===0&&v<.4?v<.2?h:l:v<.84?o:n.tc_brown;e(s+g,c+d,a+_,x)}}if(i&&u!=null){i(s,c+f,a,u,p,.5,2.2);for(let[d,m]of[[2,0],[-2,0],[0,2],[0,-2]]){let g=N(s+d,a+m,99);g<.65&&i(s+d,c+1,a+m,u,g,.44,1.4+g*1.4)}}break}case"dripstone_col":{let o=n.dripstone??n.tc_brown,h=n.tuff??n.stone,l=n.deepslate??n.stone,u=32+Math.floor(p*13);for(let f=0;f<u;f++){let d=Math.abs(f/u-.5)*2,m=d>.72?3:d>.44?2:d>.14?1:0;for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++){if(Math.abs(g)+Math.abs(_)>m+(d>.84?1:0))continue;let v=N(s+g*3,a+_*5+f*7,96);e(s+g,c+f,a+_,(f<3||f>u-4)&&v<.45?v<.22?h:l:v<.84?o:n.tc_brown)}}break}case"sculk_spire":{let o=n.deepslate??n.basalt,h=n.tuff??n.stone,l=n.sculk??n.dark_prismarine,u=n.sculk_catalyst??n.prismarine,f=7+Math.floor(p*p*15),d=t.h2<.35?1:t.h2>.65?-1:0,m=p<.35?1:p>.65?-1:0;for(let g=0;g<f;g++){let _=g<f*.28?2:g<f*.65?1:0,v=g>f*.4?d:0,x=g>f*.65?m:0;for(let y=-_;y<=_;y++)for(let b=-_;b<=_;b++){if(Math.abs(y)+Math.abs(b)>_+(g<2?1:0))continue;let M=N(s+y*5,a+b*7+g*3,94);if(g>2&&Math.abs(y)+Math.abs(b)===_&&M>.72)continue;let T=this.noise3.n2((s+y+g*.8)/5.5,(a+b-g*.7)/5.5)>.28||g<=1&&M<.48?M<.18?u:l:M<.68?o:M<.88?h:n.obsidian;e(s+y+v,c+g,a+b+x,T)}}break}case"azalea":{let o=n.azalea_leaves??n.leaves,h=n.glow_berries??n.vine,l=4+Math.floor(p*3),u=t.h2<.33?1:t.h2<.66?-1:0;for(let d=0;d<l;d++)e(s+(d>=l-1?u:0),c+d,a,n.tree);let f=s+u;if(r(f,c+l,a,2.9,1.7,o,.78),r(f,c+l+1,a,2,1.1,p<.65?o:n.moss,.72),i)for(let d=0;d<3;d++){let m=d*2.1+t.h2*6,g=f+Math.round(Math.cos(m)*2),_=a+Math.round(Math.sin(m)*2),v=2+Math.floor(N(g,_,95)*3);for(let x=1;x<=v;x++)i(g,c+l-x,_,h,N(g,_+x,95),.38,1)}break}case"amethyst_spire":{let o=n.amethyst??n.coral_purple,h=n.amethyst_cluster,l=n.calcite??n.tc_white,u=n.deepslate??n.basalt;for(let d=-2;d<=2;d++)for(let m=-2;m<=2;m++){let g=d*d+m*m;g<=4&&e(s+d,c,a+m,g>=3?u:l)}let f=5+Math.floor(p*6);for(let d=1;d<=f;d++)e(s,c+d,a,o);i&&h!=null&&i(s,c+f+1,a,h,p,.5,1.4);for(let[d,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let g=1+Math.floor(N(s+d,a+m,98)*(f-2));for(let _=1;_<=g;_++)e(s+d,c+_,a+m,o);i&&h!=null&&i(s+d,c+g+1,a+m,h,N(s+d,a+m,97),.42,1.1)}break}case"glow_cluster":{let o=n.sculk??n.dark_prismarine,h=n.sculk_catalyst??n.prismarine,l=n.deepslate??n.basalt;e(s,c,a,o),e(s+1,c,a,o),e(s-1,c,a,p<.5?o:l),e(s,c,a+1,o),e(s,c,a-1,p<.6?o:l),e(s,c+1,a,h),t.h2>.45&&e(s+1,c+1,a,o),p>.62&&e(s,c+1,a+1,h);break}}}treeProxy(t){let e=this.A,i=t.r;switch(t.type){case"oak":return{y0:3,y1:7+i*2,rad:2.5,tile:e.leaves_o,trunk:e.tree};case"bigoak":return{y0:5,y1:12+i*4,rad:4.5,tile:e.leaves_o,trunk:e.tree};case"birch":return{y0:4,y1:9+i*4,rad:2,tile:e.aspen_leaves_o,trunk:e.aspen};case"spruce":return{y0:2,y1:10+i*10,rad:2.2,tile:e.pine_needles_o,trunk:e.pine,cone:!0};case"tallspruce":return{y0:4,y1:16+i*10,rad:3,tile:e.pine_needles_o,trunk:e.pine,cone:!0};case"giant":return{y0:14,y1:24+i*10,rad:5.5,tile:e.jungleleaves_o,trunk:e.jungletree};case"jungle":return{y0:7,y1:11+i*8,rad:3,tile:e.jungleleaves_o,trunk:e.jungletree};case"bush":return{y0:0,y1:2.5,rad:2,tile:this.st==="jungle"?e.jungleleaves_o:e.leaves_o};case"acacia":return{y0:5,y1:7,rad:3.2,tile:e.acacia_leaves_o,trunk:e.acacia};case"cactus":return{y0:0,y1:3+i*4,rad:.6,tile:e.cactus};case"darkoak":return{y0:5,y1:10+i*4,rad:4.8,tile:e.darkoak_leaves_o,trunk:e.darkoak};case"sequoia":return{y0:16+i*7,y1:30+i*12,rad:5.2,tile:e.pine_needles_o,trunk:e.tc_red,cone:!0};case"redmush":return{y0:10+i*7,y1:14+i*7,rad:4.8+i*1.8,tile:e.mush_red,trunk:e.mush_stem};case"brownmush":return{y0:10+i*7,y1:13+i*7,rad:5+i*1.8,tile:e.mush_brown,trunk:e.mush_stem};case"cherry":return{y0:4,y1:10+i*2,rad:4.4,tile:e.cherry_leaves_o,trunk:e.cherry_log};case"bigcherry":return{y0:5,y1:13+i*2,rad:5.4,tile:e.cherry_leaves_o,trunk:e.cherry_log};case"cbush":return{y0:0,y1:2.5,rad:2,tile:e.cherry_leaves_o};case"coral":{let n=[e.coral_blue,e.coral_pink,e.coral_purple,e.coral_yellow,e.coral_red??e.coral_pink];return{y0:0,y1:4+i*5,rad:2.4,tile:n[Math.floor(i*5)]}}case"rock_stack_ocean":return{y0:0,y1:10+i*14,rad:2,tile:e.stone,cone:!0};case"magma_vent":return{y0:0,y1:2,rad:1.4,tile:e.magma??e.obsidian};case"kelp_grove":return{y0:0,y1:14,rad:1.6,tile:e.moss};case"wildlife_turtle":return null;case"wildlife_dolphin":return null;case"wildlife_fish":return null;case"palm":return{y0:5,y1:7+i*4,rad:2.5,tile:e.leaves_o,trunk:e.jungletree};case"oasis_palm":return{y0:9,y1:12+i*6,rad:3.6,tile:e.jungleleaves_o,trunk:e.jungletree};case"spike":return{y0:0,y1:8+i*i*26,rad:1,tile:e.packed_ice};case"pillar":return{y0:0,y1:4+i*i*22,rad:i>.55?1:.5,tile:e.basalt};case"obsidian_spire":return{y0:0,y1:8+i*i*20,rad:1.6,tile:e.obsidian,cone:!0};case"soul_vent":return{y0:0,y1:4,rad:1.8,tile:e.soul_soil??e.basalt};case"spire":return{y0:0,y1:10+i*i*30,rad:1.8,tile:e.netherrack,cone:!0};case"glow":return{y0:0,y1:2.5,rad:1.4,tile:e.glowstone};case"crimson":return{y0:5+i*10-2,y1:7+i*11+2,rad:3+i*1.9,tile:e.wart,trunk:e.crimson_stem};case"warped":return{y0:5+i*10-2,y1:7+i*11+2,rad:3+i*1.9,tile:e.warped_wart,trunk:e.warped_stem};case"stalagmite":return{y0:0,y1:8+i*i*19,rad:1.5,tile:e.dripstone??e.tc_brown,cone:!0};case"dripstone_col":return{y0:0,y1:32+i*13,rad:2,tile:e.dripstone??e.tc_brown};case"sculk_spire":return{y0:0,y1:7+i*i*15,rad:1.6,tile:e.deepslate??e.obsidian,cone:!0};case"azalea":return{y0:3,y1:7+i*3,rad:2.8,tile:e.azalea_leaves??e.moss,trunk:e.tree};case"amethyst_spire":return{y0:0,y1:6+i*6,rad:1.5,tile:e.amethyst??e.coral_purple};case"glow_cluster":return{y0:0,y1:2.2,rad:1.3,tile:e.sculk_catalyst??e.warped_wart}}return null}decorAtCell(t,e){let i=t*100003+e,n=this.decorCache.get(i);if(n!==void 0)return n;let s=this._decorAtCell(t,e);return this.decorCache.size>32e3&&this.decorCache.clear(),this.decorCache.set(i,s),s}_decorAtCell(t,e){let i=ye,n=this.B.seed+500,s=this.st,c=this.A,a=t*i+1+Math.floor(N(t,e,n+1)*(i-2)),p=e*i+1+Math.floor(N(t,e,n+2)*(i-2)),r={taiga:.26,jungle:.32,desert:.16,arctic:.2,nether:.22,shore:.24,plains:.18,darkforest:.28,cherry:.24,peaks:.22,ocean:.24,badlands:.18,meadow:.2,deepdark:.2}[s]??.16,o=this.track.near(a+.5,p+.5,!1),h=o.d<70?1.6:1;if(N(t,e,n)>r*h||o.d<this.runoff(a+.5,p+.5)+1.5+3*N(t,e,n+7)||this._arches&&this._arches.length&&o.d<this.hw+15&&this.archAt(a,p,o))return null;let l=this.track.cross;if(l&&Math.abs(a-l.x)<60&&Math.abs(p-l.z)<60&&this.track._nearWin(a+.5,p+.5,l.iUp,this.track.qb).d<this.hw+4.5)return null;let u=this.column(a,p);if(u.fluid||u.smooth||u.top===c.ice)return null;let f=N(t,e,n+3),d=N(t,e,n+4),m;s==="taiga"?m=f<.36?"rock":f<.56?"log":f<.78?"shrub":f<.9?"berry":"mush_cluster":s==="jungle"?m=f<.26?"rock":f<.48?"log":f<.84?"shrub":"mush_cluster":s==="desert"?m=f<.68?"rock":"bones":s==="arctic"?m=f<.36?"rock":f<.68?"drift":"ice_drift":s==="shore"?m=this.inland(a,p)<28&&f>.66?"driftwood":f<.56?"rock":"shrub":s==="darkforest"?m=f<.22?"rock":f<.44?"log":f<.72?"shrub":"mush_cluster":s==="cherry"?m=f<.26?"rock":f<.46?"log":f<.78?"shrub":"berry":s==="peaks"?m=u.top===c.snow?f<.56?"drift":"ice_drift":f<.72?"rock":"ice_drift":s==="ocean"?m=f<.5?"rock":"coral_cluster":s==="badlands"?m=f<.7?"rock":"bones":s==="meadow"?m=f<.32?"rock":f<.52?"log":f<.8?"shrub":"berry":s==="plains"?m=f<.28?"rock":f<.5?"log":f<.78?"shrub":"berry":s==="deepdark"?this.caveZone(o.s)==="lush"?m=f<.56?"shrub":f<.8?"berry":"rock":m=f<.64?"sculk_tendril":"rock":m=this.netherRegion(a,p)==="soul"?f<.42?"bones":f<.76?"rock":"magma":f<.46?"rock":f<.78?"magma":"lava_seep";let g=4+Math.floor(d*4),_=N(t,e,n+5)<.5?0:1,v=u.h;if(m==="log"||m==="driftwood")for(let b=1;b<g;b++){let M=this.column(a+(_?0:b),p+(_?b:0));if(M.h!==v||M.smooth||M.fluid){m=m==="driftwood"?"rock":"shrub";break}}let x=m==="rock"?1+Math.floor(d*2.6):1,y=m==="rock"?x+1:m==="log"||m==="driftwood"?1:m==="shrub"||m==="berry"||m==="mush_cluster"||m==="ice_drift"||m==="crystal_cluster"?2:1;return{type:m,x:a,z:p,y:v,r:d,rad:x,top:y,dir:_,len:g}}decorAt(t,e){let i=ye;for(let n=-1;n<=1;n++)for(let s=-1;s<=1;s++){let c=this.decorAtCell(Math.floor(t/i)+n,Math.floor(e/i)+s);if(!c||c.type==="shrub"||c.type==="berry"||c.type==="drift"||c.type==="coral_cluster"||c.type==="sculk_tendril")continue;if(c.type==="log"||c.type==="driftwood"){let r=c.dir?0:1,o=c.dir,h=r?t-c.x:e-c.z;if((r?e-c.z:t-c.x)===0&&h>=0&&h<c.len)return c;continue}let a=t-c.x,p=e-c.z;if(a*a+p*p<=c.rad*c.rad+.5)return c}return null}buildDecor(t,e,i=null){let n=this.A,{x:s,y:c,z:a,r:p}=t,r=this.st,o=r==="desert"?[n.desert_stone,n.desert_stone,n.desert_sandstone]:r==="nether"?[n.netherrack,n.basalt,n.blackstone??n.netherrack]:r==="deepdark"?[n.tuff??n.stone,n.deepslate??n.basalt,n.stone]:r==="ocean"?[n.stone,n.gravel,n.mossycobble]:r==="badlands"?[n.tc_orange,n.tc_red,n.tc_yellow]:r==="shore"||r==="peaks"?[n.stone,n.cobble,n.gravel]:r==="arctic"?[n.stone,n.cobble,n.stone]:r==="jungle"?[n.mossycobble,n.mossycobble,n.stone]:[n.stone,n.mossycobble,n.cobble];switch(t.type){case"rock":{let h=t.rad;for(let l=-1;l<=h;l++)for(let u=-h;u<=h;u++)for(let f=-h;f<=h;f++){let d=(u*u+f*f)/(h*h+.3)+l*l/(h*.8+.4)**2;if(d>1.05||d>.6&&N(s+u*7,a+f*5+l*13,21)>.6)continue;let m=o[Math.floor(N(s+u,a+f+l*9,22)*3)];e(s+u,c+l,a+f,r==="arctic"&&l>=h-1&&d<.7?n.snow:m)}break}case"log":{let h=t.dir?0:1,l=t.dir,u=r==="jungle"?n.jungletree:r==="darkforest"?n.darkoak:r==="cherry"?n.cherry_log:r==="taiga"?n.pine:p<.5?n.tree:n.aspen;for(let f=0;f<t.len;f++){e(s+h*f,c,a+l*f,u);let d=N(s+f,a,23);d<.28?e(s+h*f,c+1,a+l*f,r==="jungle"||r==="darkforest"?n.moss:n.leaves,r!=="jungle"&&r!=="darkforest"):i&&d>.82&&i(s+h*f,c+1,a+l*f,n.p_mushroom,d,.38,.7)}break}case"driftwood":{let h=t.dir?0:1,l=t.dir,u=p<.55?n.aspen:n.acacia;for(let f=0;f<t.len;f++)e(s+h*f,c,a+l*f,u),f===1&&p<.5&&e(s+h*f+l,c,a+l*f+h,n.gravel);break}case"shrub":case"berry":{let h=r==="deepdark"?n.azalea_leaves??n.moss:r==="jungle"?n.jungleleaves:r==="cherry"?n.cherry_leaves:r==="darkforest"?n.darkoak_leaves:r==="shore"?p<.52?n.azalea_leaves:n.leaves:p<.5?n.leaves:n.aspen_leaves;for(let l=-1;l<=1;l++)for(let u=-1;u<=1;u++)for(let f=0;f<=1;f++)f===1&&(l||u)&&N(s+l,a+u,24)<.6||f===0&&l&&u&&N(s+l,a+u,25)<.5||e(s+l,c+f,a+u,h,!0);if(i&&t.type==="berry"){let l=[n.p_rose,n.p_dandelion,n.p_tulip,n.p_viola],u=l[Math.floor(p*4)];i(s+2,c,a,u,p,.42,.85),i(s-1,c,a+2,l[Math.floor(p*4)+1&3],p*.7,.42,.85)}break}case"bones":{let h=n.calcite??n.silver_sand,l=t.dir?1:0,u=t.dir?0:1;for(let f=0;f<4;f++)e(s+l*f,c,a+u*f,h),f&1||(e(s+l*f+u,c+1,a+u*f+l,h),e(s+l*f-u,c+1,a+u*f-l,h));break}case"drift":for(let h=-1;h<=1;h++)for(let l=-2;l<=2;l++)Math.abs(h)+Math.abs(l)<3&&e(s+h,c,a+l,n.snow);break;case"ice_drift":{e(s,c,a,n.packed_ice),e(s,c+1,a,n.blue_ice),p>.42&&e(s,c+2,a,n.blue_ice),e(s+1,c,a,n.packed_ice),e(s-1,c,a,n.snow),e(s,c,a+1,p<.5?n.blue_ice:n.snow),e(s,c,a-1,n.snow);break}case"mush_cluster":{let h=p<.5?n.mush_red:n.mush_brown;e(s,c,a,n.moss),e(s,c+1,a,n.mush_stem),e(s,c+2,a,h),e(s+1,c+2,a,h),e(s-1,c+2,a,h),e(s,c+2,a+1,h),e(s,c+2,a-1,h),r==="darkforest"&&p>.58&&e(s,c+1,a,n.shroomlight),e(s+1,c,a+1,n.moss),i&&(i(s+1,c+1,a+1,n.p_mushroom,p,.42,.85),i(s-1,c,a-1,n.p_fern,p*.6,.44,.9));break}case"magma":e(s,c,a,n.magma??n.lava),e(s+1,c,a,n.basalt),e(s-1,c,a,n.obsidian),e(s,c,a+1,n.basalt_top);break;case"coral_cluster":{let h=[n.coral_pink,n.coral_yellow,n.coral_blue,n.coral_purple,n.coral_red??n.coral_pink],l=h[Math.floor(p*5)],u=h[(Math.floor(p*5)+2)%5];e(s,c,a,l),e(s+1,c,a,u),e(s,c,a+1,l),e(s,c+1,a,u),i&&n.sea_pickle!=null&&i(s,c+2,a,n.sea_pickle,p,.44,.9),i&&i(s+1,c+1,a,p<.5?n.p_coral_a:n.p_coral_b,p*.8,.44,.9);break}case"sculk_tendril":{let h=n.sculk??n.dark_prismarine,l=n.sculk_catalyst??n.prismarine,u=n.deepslate??n.basalt;e(s,c,a,h),e(s,c+1,a,p<.52?l:h),e(s+1,c,a,h),e(s-1,c,a,u),e(s,c,a+1,p<.38?l:h);break}case"crystal_cluster":{let h=n.amethyst??n.coral_purple,l=n.calcite??n.tc_white,u=n.deepslate??n.basalt;e(s,c,a,l),e(s+1,c,a,u),e(s,c,a+1,l),e(s,c+1,a,h),p>.45&&e(s,c+2,a,h),i&&n.amethyst_cluster!=null&&(i(s,c+(p>.45?3:2),a,n.amethyst_cluster,p,.48,1.15),i(s,c+1,a+1,n.amethyst_cluster,p*.7,.42,.95));break}case"lava_seep":e(s,c,a,n.lava),e(s+1,c,a,n.deepslate??n.basalt),e(s-1,c,a,n.obsidian),e(s,c,a+1,n.magma??n.dripstone??n.tc_brown);break}}buildCaveVault(t,e,i,n,s=n,c=null,a=1){let p=this.A,r=this.noise3,o=this.noise2,h=this.hw,l=this.track,u=l.N,f=p.sculk??p.dark_prismarine,d=p.sculk_catalyst??p.prismarine,m=p.deepslate??p.basalt,g=p.tuff??p.stone,_=p.calcite??p.tc_white,v=s||n;for(let x=e-1;x<=e+i;x++)for(let y=t-1;y<=t+i;y++){let b=l.near(y+.5,x+.5,!1);if(b.d>56)continue;let M=this.caveProfile(b.s,b.lat),w=M.halfW;if(b.d>w+5)continue;let T=M.sub,C=T==="lush_river"||T==="lush_waterfall",E=Math.round(b.h),A=dt(b.d/w,0,1),P=Math.round(M.ceilH-(M.ceilH-16)*Math.pow(A,1.8)+2.2*r.fbm(y/38,x/38,2)),R=E+Math.max(16,P),D=N(y,x,83),Z=o.fbm(y/34,x/34,2)+.2*r.fbm(y/15,x/15,2),tt=Math.max(h+8,w-10),j;C?j=Z>.46&&A<.55&&D<.22?p.shroomlight:Z>-.1?D<.8?p.moss:p.mossycobble:D<.55?p.stone:g:j=Z>.04?D<.08?d:f:Z<-.34?D<.6?p.stone:_:D<.55?m:g,v(y,R,x,j),v(y,R+1,x,m),v(y,R+2,x,m),C?this._vaultLush(y,x,E,R,A,b,T,tt,D,Z,n,v,c,a):this._vaultDeepDark(y,x,E,R,A,b,T,tt,D,Z,n,v,c,a)}}_vaultDeepDark(t,e,i,n,s,c,a,p,r,o,h,l,u,f){let d=this.A,m=this.noise2,g=d.sculk??d.dark_prismarine,_=d.sculk_catalyst??d.prismarine,v=d.deepslate??d.basalt,x=d.tuff??d.stone,y=d.calcite??d.tc_white;if(o>.28&&n>i+18&&l(t,n-1,e,r<.08?_:g),c.d>=p&&c.d<=p+12){let b=K(p,p+6.5,c.d);if(b>.15){let M=Math.round(st(i+2,n,b));for(let w=i-3;w<M;w++){let T=m.fbm(t/28,(e+w*.45)/28,2),C;o>-.02&&w>=M-3?C=r<.1&&w===M-1?_:g:T>.14?C=w===M-1&&r<.12?_:g:T<-.34?C=w%4===0?y:d.stone:C=w%3===0?x:v,h(t,w,e,C)}}}}_vaultLush(t,e,i,n,s,c,a,p,r,o,h,l,u,f){let d=this.A,m=this.hw,g=this.noise3,_=this.noise2,v=d.glow_berries??d.vine,x=d.azalea_leaves??d.moss,y=d.tuff??d.stone,b=a==="lush_waterfall",M=c.d<m+2.6,w=M?i+15:i+5;if(o>.14&&n>w+3&&(l(t,n-1,e,r<.28?x:d.moss,r<.28),o>.36&&n>w+4&&l(t,n-2,e,r<.45?x:d.moss,r<.45)),u&&f<=2){let T=g.fbm(t/18+1.2,e/18-4.8,2),C=K(-.32,.38,T),A=(M?b?.11:.085:b?.24:.19)*(.45+1.25*C);if(r<A&&n>w+2){let P=Math.max(2,n-w),R=Math.min(M?11:b?18:15,P),D=2+Math.floor(Math.pow(N(t,e,85),1.05)*R),Z=N(t,e,87)<.86?v:d.vine;for(let tt=1;tt<=D;tt++)u(t,n-tt,e,Z,N(t,e+tt,85),.42,1)}}if(c.d>=p&&c.d<=p+11)if(_.fbm(t/24+9.4,e/24-4.1,2)>(b?.44:.58)&&c.d<=p+2.4){for(let C=i-4;C<=n-1;C++)h(t,C,e,d.water);c.d>=p+1.4&&(h(t,i-1,e,d.clay),h(t,i,e,d.moss))}else{let C=K(p,p+6.5,c.d);if(C>.15){let E=Math.round(st(i+2,n,C));for(let A=i-3;A<E;A++){let P=A>=E-2,R;A<=i+1?R=o>.05?d.moss:d.clay:P?R=r<.72?d.moss:x:R=A%4===0&&o>0?d.moss:A%3===0?y:d.stone,h(t,A,e,R,R===x)}}}}buildNetherRoof(t,e,i,n,s,c,a){let p=this.A,r=this.noise3,o=this.noise2,h=this.hw,l=p.blackstone??p.basalt,u=p.magma??p.netherrack,f=p.weeping_vines??p.wart,d=a>=2?2:1,m=86,g=a>=2?4:3;for(let _=e-1;_<=e+i;_+=d)for(let v=t-1;v<=t+i;v+=d){let x=this.track.near(v+.5,_+.5,!1);if(x.d>m)continue;let y=dt(x.d/m,0,1),b=Math.round(x.h),M=4.5*r.n2(v/32,_/32)+2.2*o.n2(v/11,_/11),w=b+Math.round(58+M-14*y*y),T=this.netherRegion(v,_),C=this.netherZone(x.s),E=N(v,_,83),A=o.n2(v/20,_/20),P=T==="fortress"||T==="basalt"?E<.55?l:E<.85?p.netherrack:p.basalt:A>.35&&T==="crimson"&&E<.35?p.wart:A>.38&&T==="warped"&&E<.25?p.warped_wart:E<.8?p.netherrack:l;for(let R=0;R<d;R++)for(let D=0;D<d;D++){s(v+D,w,_+R,P);for(let Z=1;Z<g;Z++)s(v+D,w+Z,_+R,Z===1?P:l);E<.26&&s(v+D,w-1,_+R,P)}if(E<.0014&&y>.22&&y<.84){let R=3+Math.floor(N(v,_,88)*3);for(let D=1;D<=R;D++)s(v,w-D,_,p.glowstone),D<=2&&(s(v+1,w-D,_,p.glowstone),s(v-1,w-D,_,p.glowstone),s(v,w-D,_+1,p.glowstone),s(v,w-D,_-1,p.glowstone))}if(c&&a<=2&&(T==="crimson"||T==="fortress")&&E>.962&&y<.86){let R=4+Math.floor(N(v,_,89)*10);for(let D=1;D<=R;D++)c(v,w-D,_,f,N(v,_+D,89),.44,1)}if(x.d>=h+13&&x.d<=76){let R=C==="crimson"||C==="warped"||C==="fortress"?38:54,D=Math.floor(x.s/R),Z=N(D,13,91)*14,tt=((x.s+Z)%R+R)%R,j=D&1?-1:1,_t=24+Math.floor(N(D,7,91)*34);if(tt<2.6&&x.lat*j>0&&Math.abs(x.d-_t)<1.65){let yt=Math.max(this.lava-1,b-18);for(let rt=yt;rt<=w-1;rt++)s(v,rt,_,p.lava)}}if((C==="crimson"||C==="warped")&&x.d<=h+19){let D=Math.floor(x.s/260),Z=N(D,19,93)*34,tt=((x.s+Z)%260+260)%260,j=6.2+2.2*r.n2(v/7,_/7);if(tt<j){let _t=C==="crimson",yt=_t?p.crimson_stem:p.warped_stem,rt=_t?p.wart:p.warped_wart,vt=b+16;if(x.d>=h+6.8&&x.d<=h+12.2&&tt>1.2&&tt<j-1.2)for(let St=this.lava-2;St<=vt+2;St++)n(v,St,_,St>vt-1?rt:yt);else if(x.d<h+16){let St=Math.round(3.4*(1-dt(x.d/(h+12),0,1)**2)+1.4*o.n2(v/6,_/6)),zt=Math.max(b+16,vt+St),ft=2+Math.round(Math.max(0,1-Math.abs(tt-j*.5)/(j*.5))*2.5);for(let Xt=0;Xt<=ft;Xt++){let bt=Xt===0&&E<.085&&x.d>2;s(v,zt+Xt,_,bt?p.shroomlight:Xt===1&&E<.25?yt:rt)}if(c&&a<=2&&E<.18&&zt-3>=b+13){let Xt=2+Math.floor(N(v,_,181)*4);for(let bt=1;bt<=Xt;bt++)c(v,zt-bt,_,f,N(v,_+bt,181),.44,1)}}}}else if(x.d<=h+22){let D=Math.floor(x.s/280),Z=N(D,23,94)*38,tt=((x.s+Z)%280+280)%280,j=7.4+2.6*r.n2(v/8,_/8);if(tt<j){let _t=b+16,yt=Math.max(0,1-Math.pow((tt-j*.5)/(j*.52),2)),rt=vt=>{let St=N(v*3+vt,_*5-vt,95);return o.n2((v+vt*.8)/7,(_-vt*.7)/7)>.58&&St<.48?u:C==="soul"&&vt>_t+2&&St<.28?p.soul_soil??l:St<.34?l:St<.62?p.basalt:St<.84?p.netherrack:p.obsidian};if(x.d>=h+6.8&&x.d<=h+13.8){let vt=_t+4+Math.round(yt*3+1.5*o.n2(v/5,_/5));for(let St=this.lava-2;St<=vt;St++)St>b+2&&St<_t-1&&yt<.22&&N(v+St,_,96)<.4||n(v,St,_,rt(St));if(x.d>=h+12.2&&tt>j*.42&&tt<j*.58&&N(D,31,97)<.55)for(let St=this.lava;St<=_t+1;St++)s(v,St,_,p.lava)}else if(x.d<h+17){let vt=Math.round(3.6*(1-dt(x.d/(h+12),0,1)**2)+1.4*o.n2(v/7,_/7)),St=Math.max(b+16,_t+vt),zt=2+Math.round(yt*3.5);for(let ft=St;ft<=St+zt;ft++)s(v,ft,_,rt(ft));E<.05&&St-2>=b+14&&(s(v,St-1,_,p.basalt),E<.018&&s(v,St-2,_,u))}}}}}_setupBiomeArches(){let t=this.st,e=this.track,i=e.N,n=this.A;if(t==="shore"||t==="nether"||t==="deepdark")return[];let s={darkforest:[[.24,21,"darkoak_tunnel",12,.86,n.darkoak_leaves_o,.14,1.15],[.68,7,"mushroom_arch",14,.78,n.mush_red,-.18,1.25]],cherry:[[.42,18,"sakura_tunnel",12,.84,n.cherry_leaves_o,.16,1.1]],badlands:[[.46,13.5,"canyon_arch",15,.86,n.tc_red,-.22,1.35]],ocean:[[.34,11.5,"coral_arch",12,.72,n.coral_pink,.2,1.15]],jungle:[[.28,16,"jungle_canopy",12,.84,n.jungleleaves_o,.12,1.05],[.74,14,"jungle_canopy",13,.84,n.jungleleaves_o,-.15,1.2]]}[t];if(!s)return[];let c=e.cross,a=this.hw+6.4,p=this.hw+12.2,r=p+3,o=[];for(let h=0;h<s.length;h++){let[l,u,f,d,m,g,_=0,v=1]=s[h],x=Math.round(l*i)%i;if(x<u+42||x>i-u-62)continue;let y=!1,b=1e9,M=-1e9,w=1e9,T=-1e9,C=-1e9;for(let A=-Math.ceil(u);A<=Math.ceil(u);A+=2){let P=((x+A)%i+i)%i,R=e.X[P],D=e.Z[P],Z=e.H[P];if(c&&Math.hypot(R-c.x,D-c.z)<88){y=!0;break}R-r<b&&(b=R-r),R+r>M&&(M=R+r),D-r<w&&(w=D-r),D+r>T&&(T=D+r),Z>C&&(C=Z)}if(y)continue;let E=d;if(this.under){if(C+14.5>this.water-2)continue;E=Math.min(d,Math.max(11,Math.floor(this.water-C-4.5)))}o.push({idx:h,sMid:x,halfLen:u,kind:f,clearH:E,shade:m,proxyTile:g,skew:_,liftScale:v,pillarIn:a,pillarOut:p,minX:b,maxX:M,minZ:w,maxZ:T,cx:e.X[x],cz:e.Z[x],cy:e.H[x],tx:e.TX[x],tz:e.TZ[x]})}return o}archAt(t,e,i){let n=this._arches;if(!n||!n.length)return null;let s=this.track.N;for(let c=0;c<n.length;c++){let a=n[c];if(t<a.minX||t>a.maxX||e<a.minZ||e>a.maxZ)continue;let p=i.s-a.sMid;if(p>s*.5?p-=s:p<-s*.5&&(p+=s),Math.abs(p)<=a.halfLen)return{a,ds:p}}return null}buildBiomeArches(t,e,i,n,s,c,a){let p=this._arches;if(!p||!p.length)return;let r=this.A,o=this.track,h=o.N,l=this.noise3,u=this.noise2,f=this.st,d=[r.tc_red,r.tc_orange,r.tc_yellow,r.tc_white,r.tc_orange,r.tc_brown,r.tc_red,r.tc_lgray],m=[r.coral_pink,r.coral_blue,r.coral_yellow,r.coral_purple,r.coral_red??r.coral_pink];for(let g=0;g<p.length;g++){let _=p[g];if(t+i<_.minX||t-1>_.maxX||e+i<_.minZ||e-1>_.maxZ)continue;let v=Math.max(t-1,Math.floor(_.minX)),x=Math.min(t+i,Math.ceil(_.maxX)),y=Math.max(e-1,Math.floor(_.minZ)),b=Math.min(e+i,Math.ceil(_.maxZ)),M=_.pillarIn,w=_.pillarOut,T=_.halfLen,C=_.clearH,E=_.kind,A=this.under?this.water-2:254;for(let P=y;P<=b;P++)for(let R=v;R<=x;R++){let D=o.near(R+.5,P+.5,!1);if(D.d>w+1.6)continue;let Z=D.s-_.sMid;Z>h*.5?Z-=h:Z<-h*.5&&(Z+=h);let tt=Z-(_.skew||0)*D.lat,j=2.4*l.n2(R/6.5,P/6.5)+.9*u.n2(R/3.5,P/3.5),_t=Math.max(2.5,T+j*.65),yt=Math.abs(tt);if(yt>_t)continue;let rt=Math.round(D.h),vt=dt(D.d/M,0,1),St=dt(D.lat/M,-1,1)*(_.skew||0)*6.5,zt=Math.round((3.8*(_.liftScale||1)+1.2*l.n2(R/9,P/9))*(1-vt*vt)+St),ft=N(R,P,113+g*7),Xt=a>=2&&T>9?s:n;if(E==="oak_canopy"||E==="darkoak_tunnel"||E==="sakura_tunnel"||E==="jungle_canopy"){let bt=E==="oak_canopy",Gt=E==="sakura_tunnel",It=E==="jungle_canopy",ot=bt?r.tree:Gt?r.cherry_log:It?r.jungletree:r.darkoak,Lt=bt?r.leaves:Gt?r.cherry_leaves:It?r.jungleleaves:r.darkoak_leaves,Ht=rt+C,Ft=D.lat>=0?0:4.7,Vt=u.n2(R/8.5+Ft,P/8.5-Ft),Jt=((Z+Ft+Vt*2.6)%11.5+11.5)%11.5<2.1;if(D.d>=M&&D.d<=M+4.2){if(Jt&&D.d<=M+2.8)for(let B=rt-4;B<=Ht+2;B++)n(R,B,P,B<=rt+1&&It&&ft<.35?r.mossycobble:ot);let Yt=rt+8+Math.round(l.n2(R/5.5,P/5.5)*1.8),G=Ht+4+Math.round(u.n2(R/7,P/7)*2);for(let B=Yt;B<=G;B++)N(R+B,P*3,131)<.78&&s(R,B,P,Lt,!0)}else if(D.d<M){let Yt=Math.round(1.6*l.n2(R/7,P/7)+.8*u.n2(R/3.8,P/3.8)),G=Math.max(rt+11,Ht+zt+Yt);Jt&&D.d>this.hw*.35&&ft<.72&&Xt(R,G+1,P,ot);let B=2+(Jt?1:0)+(l.n2(R/5,P/5)>.25?1:0);for(let U=0;U<B;U++){if(!Jt&&u.n2(R/5.2,P/5.2)>(bt?.42:.52)&&U===0)continue;let z=bt&&ft<.14?r.aspen_leaves:Lt;(U===0?Xt:s)(R,G+U,P,z,!0)}if(c&&a<=2&&G-2>=rt+10.5&&ft<(It?.17:Gt?.13:bt?.06:.1)){let q=Gt?r.cherry_leaves:It&&ft<.045&&r.glow_berries!=null?r.glow_berries:r.vine,z=Math.min(3,Math.max(1,G-(rt+10)));for(let it=1;it<=z;it++)Gt?s(R,G-it,P,r.cherry_leaves,!0):c(R,G-it,P,q,N(R,P+it,137),.4,1)}}}else if(E==="mushroom_arch"){let bt=g&1?r.mush_brown:r.mush_red,Gt=rt+C,It=D.lat>=0?.8:-.8;if(D.d>=M&&D.d<=M+3.4&&Math.abs(Z-It)<=2.4)for(let ot=rt-4;ot<=Gt+1;ot++)n(R,ot,P,r.mush_stem);else if(D.d<=M+4.8){let ot=Math.max(rt+11,Gt+zt+Math.round(.8*l.n2(R/5,P/5))),Lt=Math.round(2.8*Math.max(0,1-(yt/_t)**2));for(let Ht=ot;Ht<=ot+Lt+1;Ht++){let Vt=Ht===ot&&yt<_t-1.3&&D.d<M?ft<.12?r.shroomlight:r.mush_stem:bt;Xt(R,Ht,P,Vt)}}}else if(E==="fallen_spruce_arch"){let bt=f==="meadow"?r.tree:r.pine,Gt=f==="meadow"?r.azalea_leaves:r.pine_needles,It=rt+C,ot=dt(D.lat*.12,-2.5,2.5)+.7*l.n2(R/6,P/6),Lt=Math.abs(Z-ot);if(D.d>=M&&D.d<=w+1.2){let Ht=It+3+Math.round(2.2*l.n2(R/5.5,P/5.5));for(let Ft=rt-5;Ft<=Ht;Ft++){let Vt=N(R*3+Ft,P*5-Ft,145),qt;Ft>=It-1&&Lt<=2.6?qt=Ft===Ht&&Vt<.55?r.moss:bt:Ft===Ht?qt=Vt<.55?r.moss:r.grass:qt=Vt<.34?r.mossycobble:Vt<.62?r.stone:Vt<.84?r.dirt:r.cobble,n(R,Ft,P,qt)}if(D.lat>0&&D.d>=M+1.5&&Lt<3.4&&ft<.42)for(let Ft=1;Ft<=3;Ft++)n(R,Ht+Ft,P,Ft===3?r.moss:bt)}else if(D.d<M&&Lt<=2.6){let Ht=Math.round(1.6*(1-vt*vt)),Ft=It+Ht+1,Vt=2.35+.35*u.n2(R/5,P/5);for(let qt=-2;qt<=3;qt++){if(Lt*Lt+qt*qt>Vt*Vt)continue;let Yt=Ft+qt;if(Yt<rt+11)continue;let B=qt>=1&&Lt*Lt+(qt+1)*(qt+1)>Vt*Vt?ft<.62?r.moss:ft<.85?r.coniferous_litter:bt:bt;(qt<0?Xt:s)(R,Yt,P,B)}ft<.22&&s(R,Ft+3,P,Gt,!0),c&&a<=2&&ft<.14&&Ft-3>=rt+10.5&&c(R,Ft-3,P,r.vine,ft,.4,1.3)}}else if(E==="glacier_arch"||E==="rock_overhang"||E==="canyon_arch"||E==="rock_arch"||E==="sandstone_arch"||E==="karst_arch"||E==="sea_rock_arch"){let bt=E==="glacier_arch",Gt=E==="canyon_arch",It=E==="sandstone_arch",ot=E==="karst_arch",Lt=E==="sea_rock_arch",Ht=E==="rock_arch",Ft=Math.min(A-3,rt+C),Vt=Math.max(0,1-Math.pow(yt/_t,2)),qt=Math.round(2*l.n2(R/7.5,P/7.5)+1*u.n2(R/4,P/4)),Jt=G=>{if(Gt)return d[(Math.floor(G/2)%8+8)%8];if(It){let U=Math.sin(G*.42+l.n2(R/10,P/10)*1.8),q=N(R*3+G,P*5-G,142);return U>.35?r.desert_sandstone:U<-.45?r.desert_stone:q<.72?r.sandstone:r.desert_sandstone}if(bt)return f==="peaks"&&G<rt+6?N(R,G+P,141)<.45?r.deepslate:r.stone:u.n2((R+G)/7,(P-G)/7)>.12?r.blue_ice:r.packed_ice;if(Lt){let U=N(R*3+G,P*5-G,144);return U<.14?m[Math.floor(N(R,P+G,145)*m.length)]:U<.45?r.stone:U<.72?r.deepslate:U<.88?r.mossycobble:r.sandstone}let B=N(R*3+G,P*5-G,143);return ot?B<.42?r.mossycobble:B<.62?r.moss:B<.82?r.stone:r.cobble:B<.34?r.mossycobble:B<.6?r.cobble:r.stone},Yt=G=>bt?r.snow:Gt?r.red_sand:It?r.desert_sand:Lt?G<.35?r.sand:r.moss:ot?G<.55?r.moss:r.grass:Ht?f==="cherry"?G<.45?r.moss:r.grass:G<.42?r.moss:r.grass:G<.4?r.coniferous_litter:r.grass;if(D.d>=M&&D.d<=w+1.2){let G=Math.min(A,Ft+4+Math.round(Vt*3.5)+qt);for(let B=rt-5;B<=G;B++)B>rt+2&&B<Ft-1&&Vt<.18&&N(R+B,P,146)<.35||n(R,B,P,B===G?Yt(ft):Jt(B));if(Lt&&c&&a<=2&&r.bubbles!=null&&yt<1.1&&Math.abs(D.d-(M+.7))<.75)for(let B=rt+1;B<A-2;B+=3)c(R,B,P,r.bubbles,ft,.44,1.8)}else if(D.d<M){let G=Math.min(A-2,Math.max(rt+11,Ft+zt+Math.max(0,Math.round(l.n2(R/8.5,P/8.5))))),B=2+Math.round(Vt*4+Math.max(0,u.n2(R/6,P/6))),U=Math.min(A,G+B);for(let q=G;q<=U;q++){let z=q===U?Yt(ft):Jt(q);(q===G?Xt:s)(R,q,P,z)}if(bt&&ft<.1&&G-1>=rt+11)Xt(R,G-1,P,r.blue_ice);else if(ot){if(ft<.35&&s(R,U+1,P,r.jungleleaves,!0),c&&a<=2&&ft<.24&&G-2>=rt+10.5){let q=Math.min(3,Math.max(1,G-(rt+10)));for(let z=1;z<=q;z++)c(R,G-z,P,r.vine,N(R,P+z,148),.42,1)}}else Ht?(f==="cherry"&&ft<.44?s(R,U+1,P,r.cherry_leaves,!0):f!=="cherry"&&ft<.28&&s(R,U+1,P,ft<.14?r.azalea_leaves:r.leaves,!0),c&&a<=2&&ft<.12&&G-2>=rt+10.5&&c(R,G-1,P,r.vine,ft,.4,1.2)):E==="rock_overhang"&&ft<.28?s(R,U+1,P,r.pine_needles,!0):Lt&&c&&a<=2&&U+1<=A&&ft<.16&&c(R,U+1,P,ft<.08&&r.sea_pickle!=null?r.sea_pickle:r.p_kelp,ft,.44,.95)}}else if(E==="coral_arch"){let bt=Math.min(A-3,rt+C),Gt=Math.max(0,1-Math.pow(yt/_t,2)),It=ot=>{let Lt=Math.floor(N(Math.floor(R/3),Math.floor((P+ot)/3),161)*m.length);return N(R+ot,P,162)<.16?r.moss:m[Lt]};if(D.d>=M&&D.d<=w+1){let ot=Math.min(A,bt+3+Math.round(Gt*2));for(let Lt=rt-5;Lt<=ot;Lt++)n(R,Lt,P,It(Lt));if(c&&a<=2&&r.bubbles!=null&&yt<1.1&&Math.abs(D.d-(M+.8))<.75)for(let Lt=rt+1;Lt<A-2;Lt+=3)c(R,Lt,P,r.bubbles,ft,.44,1.8)}else if(D.d<M){let ot=Math.min(A-2,Math.max(rt+11,bt+Math.round(2.6*(1-vt*vt)+.8*l.n2(R/6,P/6)))),Lt=Math.min(A,ot+2+Math.round(Gt*2));for(let Ht=ot;Ht<=Lt;Ht++)Xt(R,Ht,P,It(Ht));if(c&&a<=2&&Lt+1<=A&&ft<.22){let Ht=ft<.11&&r.sea_pickle!=null?r.sea_pickle:ft<.16?r.p_coral_a:r.p_coral_b;c(R,Lt+1,P,Ht,ft,.45,.95)}}}}}}emitArchProxies(t,e,i,n){let s=this._arches;if(!(!s||!s.length))for(let c=0;c<s.length;c++){let a=s[c];if(a.cx<t||a.cx>=t+i||a.cz<e||a.cz>=e+i)continue;let p=-a.tz,r=a.tx,o=a.cx-t,h=a.cz-e,l=a.cy-2,u=Math.min(this.under?this.water-2:254,a.cy+a.clearH+4),f=(a.pillarIn+a.pillarOut)*.5,d=Math.max(2.5,Math.min(5.5,a.halfLen*.6)),m=a.proxyTile,g=o-p*f,_=h-r*f,v=o+p*f,x=h+r*f;n.boxNoBottom(g-d,l,_-d,g+d,u,_+d,m,.88,t,e),n.boxNoBottom(v-d,l,x-d,v+d,u,x+d,m,.88,t,e);let y=Math.min(g,v)-d*.7,b=Math.max(g,v)+d*.7,M=Math.min(_,x)-d*.7,w=Math.max(_,x)+d*.7;n.boxNoBottom(y,Math.max(l+10,u-3.5),M,b,u,w,m,.92,t,e)}}buildStreet(t,e,i,n){let s=this.A,c=this.noise3,a=this.noise2,p=this.B.tunnel;for(let r=e-1;r<=e+i;r++)for(let o=t-1;o<=t+i;o++){let h=this.track.near(o+.5,r+.5,!1),l=this.runoff(o+.5,r+.5);if(h.d>l+6.5)continue;let u=this.inTunnel(h.s),f=h.h,d=N(o,r,71);if(u){let m=p?Math.min(h.s-p[0],p[1]-h.s):99,g=2.6*a.n2(o/6.5,r/6.5);if(m+g<0&&h.d<l+1)continue;let _=Math.round(2*c.n2(o/7,r/7)+.9*a.n2(o/3.8,r/3.8)),v=Math.round(f)+Math.max(10,11+_)+Math.round((h.d/(l+6.5))**2*-3),x=w=>{let T=N(o*3+w,r*5-w,72),C=N(o,r*7+w,73);return T<.2?s.cobble:C<.14?s.mossycobble:C<.26?s.gravel:s.stone},y=l+.6;if(h.d>=y)for(let w=Math.floor(f)-1;w<=v+2;w++)n(o,w,r,x(w));let b=a.fbm(o/19+4.3,r/19-2.7,2)+.25*c.n2(o/6.5,r/6.5);if(m>14&&h.d<this.hw*.68&&b>.34)d<.24&&n(o,v+1,r,s.mossycobble);else{n(o,v,r,x(v));let w=2+Math.floor(d*3);for(let T=v+1;T<=v+w;T++)n(o,T,r,x(T));d>.48&&h.d>1.8&&n(o,v+w+1,r,d>.82?s.leaves:s.grass,d>.82)}continue}}}trunkAt(t,e){let i=this.treeGrid,n=Math.floor(t/i),s=Math.floor(e/i),c=this.treeAtCell(n,s);if(!c||c.type==="bush"||c.type==="glow"||c.type==="kelp_grove"||c.type==="wildlife_turtle"||c.type==="wildlife_dolphin"||c.type==="wildlife_fish")return null;if(c.hs)return Math.abs(t-c.x)<=c.hs&&Math.abs(e-c.z)<=c.hs?c:null;let a=c.type==="giant"||c.type==="darkoak"||c.type==="dripstone_col"||c.type==="sequoia"||c.type==="pillar"&&c.r>.55||c.type==="spire"||c.type==="spike"||c.type==="coral"||c.type==="stalagmite"||c.type==="sculk_spire"||c.type==="obsidian_spire"||c.type==="rock_stack_ocean"?2:1,p=c.type==="spire"||c.type==="spike"||c.type==="coral"||c.type==="stalagmite"||c.type==="dripstone_col"||c.type==="sculk_spire"||c.type==="obsidian_spire"||c.type==="rock_stack_ocean"||c.type==="sequoia"?-1:0;return t>=c.x+p&&t<c.x+p+a+(p?1:0)&&e>=c.z+p&&e<c.z+p+a+(p?1:0)?c:null}surface(t,e,i){let n=this.track.near(t,e);i.d=n.d,i.s=n.s,i.lat=n.lat;let s=n.d>=this.hw-.14&&n.d<=this.hw+1.24&&(n.lat>=0?this.track.kerbP[n.i]:this.track.kerbM[n.i])===1;if(i.kerb=s?1:0,n.d<this.flat&&n.d<this.runoff(t,e))return i.path=n.d<=this.hw,i.y=n.h+(s?.12:i.path?this.roadY:0),i.fluid=0,i.smooth=!0,i.grip=i.path?1:s?.9:Math.max(.84,this.B.offGrip),i.drag=i.path?0:s?.04:this.B.offDrag*.3,i;let c=this.column(Math.floor(t),Math.floor(e));i.y=c.h,i.path=!1,i.fluid=c.fluid,i.smooth=!!c.smooth;let a=this.A,p=this.B.offGrip,r=this.B.offDrag;return c.top===a.ice?(p=.22,r=.05):c.top===a.stone||c.top===a.basalt_top?(p=.8,r=.15):c.top===a.nether_sand&&(p=.5,r=1.4),i.grip=p,i.drag=r,i}obstacle(t,e,i){let n=Math.floor(t),s=Math.floor(e),c=this.track.near(t,e);if(c.d<this.flat&&c.d<this.runoff(t,e))return null;if(this.st==="shore"&&this.inTunnel(c.s)&&c.d<this.runoff(t,e)+6)return c.h+2;let a=this.archAt(t,e,c);if(a&&c.d>=a.a.pillarIn&&c.d<=a.a.pillarOut&&i<c.h+a.a.clearH+4)return c.h+a.a.clearH+4;let p=this.column(n,s);if(p.h>i+1.1)return p.h;let r=this.decorAt(n,s);if(r&&i+.5>r.y&&i<r.y+r.top)return r.y+r.top;let o=this.structGrid,h=this.structAt(Math.floor(t/o),Math.floor(e/o));if(h){let u=n-h.x,f=s-h.z,d=Math.floor(i+.4)-h.y;if(h.vox.has(Ze(u,d,f))||h.vox.has(Ze(u,d+1,f)))return i+1}let l=this.trunkAt(n,s);if(l){let u=l.type==="cactus"?l.y+2+Math.floor(l.r*3):l.hs?l.y+l.tall+6+(l.base||0):l.y+40;if(i+.5>l.y&&i<u)return u}return null}ceiling(t,e){let i=this.track;if(this.isCave){let s=i.near(t,e,!1),c=this.caveProfile(s.s,s.lat),a=c.halfW;if(s.d<=a+5){let p=dt(s.d/a,0,1),r=Math.round(s.h),o=Math.round(c.ceilH-(c.ceilH-16)*Math.pow(p,1.8)+2.2*this.noise3.fbm(t/38,e/38,2));return r+Math.max(16,o)-.5}return null}if(this.st==="nether"){let s=i.near(t,e,!1);if(s.d<=86){let c=dt(s.d/86,0,1),a=Math.round(s.h),p=4.5*this.noise3.n2(t/32,e/32)+2.2*this.noise2.n2(t/11,e/11),r=a+Math.round(58+p-14*c*c),o=this.netherZone(s.s);if(s.d<=this.hw+16)if(o==="crimson"||o==="warped"){let l=Math.floor(s.s/260);((s.s+N(l,19,93)*34)%260+260)%260<8.5&&(r=Math.min(r,a+16))}else{let l=Math.floor(s.s/280);((s.s+N(l,23,94)*38)%280+280)%280<10&&(r=Math.min(r,a+16))}return r-.5}return null}if(this.st==="shore"&&this.B.tunnel){let s=i.near(t,e,!1),c=this.runoff(t,e);if(this.inTunnel(s.s)&&s.d<=c+6.5){let a=Math.round(2*this.noise3.n2(t/7,e/7)+.9*this.noise2.n2(t/3.8,e/3.8));return Math.round(s.h)+Math.max(10,11+a)+Math.round((s.d/(c+6.5))**2*-3)-.5}}if(this._arches&&this._arches.length){let s=i.near(t,e,!1),c=this.archAt(t,e,s);if(c&&s.d<=c.a.pillarOut)return Math.round(s.h)+c.a.clearH-.5}let n=i.cross;if(n&&Math.abs(t-n.x)<60&&Math.abs(e-n.z)<60){if(i.hint!=null){let c=i.N,a=Math.min(Math.abs(i.hint-n.iLow),c-Math.abs(i.hint-n.iLow));if(Math.min(Math.abs(i.hint-n.iUp),c-Math.abs(i.hint-n.iUp))<a)return null}if(i._nearWin(t,e,n.iLow,i.qa).d<=n.R+1.5){let c=i._nearWin(t,e,n.iUp,i.qb);if(c.d<=this.hw+1.6)return Math.floor(c.h-.35)-2}}return null}sunOcclusion(t,e,i,n){if(this.isCave)return 1;let s=0,c=this.track;if(this.st==="nether")return .62;if(this.st==="shore"&&this.B.tunnel){let p=c.near(t,i,!1),r=this.B.tunnel;if(p.d<=this.runoff(t,i)+6&&p.s>=r[0]-4&&p.s<=r[1]+4&&(s=K(r[0]-4,r[0]+4,p.s)*(1-K(r[1]-4,r[1]+4,p.s)),s>=.99))return 1}let a=c.cross;if(a&&Math.abs(t-a.x)<60&&Math.abs(i-a.z)<60&&c._nearWin(t,i,a.iLow,c.qa).d<=a.R+2){let r=c._nearWin(t,i,a.iUp,c.qb);r.d<=this.hw+2.5&&e<r.h-2&&(s=Math.max(s,.88))}if(this._arches&&this._arches.length){let p=c.near(t,i,!1),r=this.archAt(t,i,p);if(r&&p.d<=r.a.pillarOut&&e<p.h+r.a.clearH+1.5){let o=K(0,Math.min(2.8,r.a.halfLen*.5),r.a.halfLen-Math.abs(r.ds));s=Math.max(s,r.a.shade*(.45+.55*o))}}if(n){let p=Array.isArray(n)?n[0]:n.x,r=Array.isArray(n)?n[1]:n.y,o=Array.isArray(n)?n[2]:n.z,h=Math.hypot(p,r,o);if(h>1e-5&&(p/=h,r/=h,o/=h),r<=.02)return 1;let l=this.treeGrid,u=[10,26,62,135];for(let f=0;f<4;f++){let d=u[f],m=t+p*d,g=e+r*d,_=i+o*d,v=this.column(Math.floor(m),Math.floor(_));if(v.h>g-1.5&&(s=Math.max(s,dt((v.h-g+1.5)*.35,0,1)),s>=.99))return 1;if(f<2&&s<.78){let x=this.treeAtCell(Math.floor(m/l),Math.floor(_/l));if(x){let y=this.treeProxy(x);if(y){let b=(y.rad+1.3)*(y.rad+1.3),M=m-x.x,w=_-x.z;M*M+w*w<=b&&g>=x.y+y.y0-1.2&&g<=x.y+y.y1+1.2&&(s=Math.max(s,.76))}}}}}return this.under&&(s=Math.max(s,.28)),dt(s,0,1)}update(t,e,i,n,s=1,c=null){this.backdropMesh&&Math.hypot(t-this._backdropX,e-this._backdropZ)>4&&(this._backdropX=t,this._backdropZ=e,this.backdropMesh.position.x=t,this.backdropMesh.position.z=e,this.backdropMesh.updateMatrix());let a=!1;if(this._prevCx!==null){let E=t-this._prevCx,A=e-this._prevCz,P=Math.hypot(E,A);if(P>.15&&P<60){let R=E/P,D=A/P;this._fwdX=this._fwdX*.68+R*.32,this._fwdZ=this._fwdZ*.68+D*.32;let Z=Math.hypot(this._fwdX,this._fwdZ)||1;this._fwdX/=Z,this._fwdZ/=Z,a=!0}}this._prevCx=t,this._prevCz=e;let p=this._fwdX,r=this._fwdZ,o=Math.hypot(t-this._lastUpdateX,e-this._lastUpdateZ),h=this.want&&n===this._lastUpdateRange&&s===this._lastUpdateDetail;if(i<20&&h&&o<2){if(this._uploadQueue.length>0&&(this._drainUploads(this.uploadBudgetMs,this.maxUploadsPerFrame),this._updateShadowCasters(t,e)),this._uploadQueue.length===0&&this.inflight.size===0&&this._lastPending===0)return 0;if(this.pool&&this.pool.ok){let E=this._uploadQueue.length+this.inflight.size;return this._lastPending=E,E}}this._lastUpdateX=t,this._lastUpdateZ=e,this._lastUpdateRange=n,this._lastUpdateDetail=s;let l=this._lookPath;if(l.length=0,l.push([t,e]),c&&c.length)for(let E=0;E<c.length;E++)l.push(c[E]);let u=this.track,f=u.near(t,e,!1);if(f.d<90){let E=u.N,A=f.i,P=p*u.TX[A]+r*u.TZ[A]>=-.15?1:-1,R=[55,130,220,320,420];for(let D=0;D<R.length;D++){let Z=((A+P*R[D])%E+E)%E;l.push([u.X[Z],u.Z[Z]])}}else a&&(l.push([t+p*90,e+r*90]),l.push([t+p*210,e+r*210]),l.push([t+p*340,e+r*340]));let d=this._want;d.clear(),this.want=d;let m=512,g=Math.floor((t-n)/m),_=Math.floor((t+n)/m),v=Math.floor((e-n)/m),x=Math.floor((e+n)/m),y=(E,A,P)=>{let R=P*.5,D=E+R,Z=A+R,tt=Math.max(0,Math.abs(t-D)-R),j=Math.max(0,Math.abs(e-Z)-R),_t=Math.hypot(tt,j);if(_t>n)return;let yt=_t;for(let Vt=0;Vt+1<l.length;Vt++){let qt=l[Vt][0],Jt=l[Vt][1],Yt=l[Vt+1][0]-qt,G=l[Vt+1][1]-Jt,B=Yt*Yt+G*G,U=B>1?dt(((D-qt)*Yt+(Z-Jt)*G)/B,0,1):0,q=Math.max(0,Math.abs(qt+Yt*U-D)-R),z=Math.max(0,Math.abs(Jt+G*U-Z)-R),it=Math.hypot(q,z);it<yt&&(yt=it)}let rt=Math.min(_t,yt*1.25),vt=P/ae,St=vt>=16?1.48:vt>=8?1.24:vt>=4?1.08:.9,zt=u.near(D,Z,!1),ft=zt.d>1e8?1e9:Math.max(0,zt.d-P*.71),Xt=this.noCorridor||vt>=16||ft<(vt>=8?P*3.8+180:vt>=4?P*2.8+90:P*2.2+45);if(vt>1&&rt<P*St*s&&Xt){y(E,A,R),y(E+R,A,R),y(E,A+R,R),y(E+R,A+R,R);return}let bt=D-t,Gt=Z-e,It=Math.hypot(bt,Gt)||1,ot=(bt*p+Gt*r)/It,Lt=ot>.35?.55:ot>-.15?.95:1.55,Ht=ot<-.25&&_t>64?190:0,Ft=Math.min(_t*Lt,yt*.55)+Ht+vt*4.5;d.set(E+","+A+","+vt,{ox:E,oz:A,S:vt,dist:Ft})};for(let E=g;E<=_;E++)for(let A=v;A<=x;A++)y(E*m,A*m,m);let b=i>=20?i*.65:this.uploadBudgetMs,M=i>=20?28:this.maxUploadsPerFrame;this._drainUploads(b,M);let w=this._todo;w.length=0;for(let[E,A]of d)this.tiles.has(E)||w.push([E,A]);w.sort((E,A)=>E[1].dist-A[1].dist);let T;if(this.pool&&this.pool.ok){if(typeof this.pool.syncQueue=="function")this.pool.syncQueue(this,w);else for(let[E,A]of w)if(!this.inflight.has(E)){if(!this.pool.request(this,E,A.ox,A.oz,A.S))break;this.inflight.add(E)}T=w.length+this._uploadQueue.length}else{let E=performance.now(),A=0;for(let[P,R]of w){if(A>0&&performance.now()-E>i)break;this.tiles.set(P,this.buildTile(R.ox,R.oz,R.S)),A++}T=w.length-A}let C=w.length;for(let[E,A]of this.tiles){if(d.has(E))continue;let P=A.ox,R=A.oz,D=A.S*ae,Z=!0;for(let tt=0;tt<C;tt++){let j=w[tt][1];if(j.ox<P+D&&j.ox+j.S*ae>P&&j.oz<R+D&&j.oz+j.S*ae>R){Z=!1;break}}Z&&(this.disposeTile(A),this.tiles.delete(E))}return this._updateShadowCasters(t,e),this._lastPending=T,T}_updateShadowCasters(t,e){let i=Zt.uShadowCenter&&Zt.uShadowCenter.value,n=Zt.uShadowRadius&&Zt.uShadowRadius.value>20?Zt.uShadowRadius.value:185,s=i?i.x:t+this._fwdX*65,c=i?i.z:e+this._fwdZ*65;for(let a of this.tiles.values()){let p=a.S*ae*.5,r=a.ox+p,o=a.oz+p,h=p*1.45+14,l=n+h,u=r-s,f=o-c,d=a.S<=2&&u*u+f*f<=l*l,m=a.meshes;for(let g=0;g<m.length;g++){let _=m[g];_.userData&&_.userData.canCast&&(_.castShadow=d)}}}getStats(){let t={1:0,2:0,4:0,8:0,16:0},e=0,i=0;for(let n of this.tiles.values()){t[n.S]=(t[n.S]||0)+1;for(let s=0;s<n.meshes.length;s++)i++,n.meshes[s].castShadow&&e++}return{tiles:this.tiles.size,inflight:this.inflight.size,uploadQueue:this._uploadQueue.length,lods:t,shadowCasters:e,totalMeshes:i}}disposeTile(t){for(let e of t.meshes)this.group.remove(e),e.geometry.dispose()}_drainUploads(t=this.uploadBudgetMs,e=this.maxUploadsPerFrame){let i=this._uploadQueue;if(!i.length)return 0;let n=this.want,s=this.tiles,c=0;for(let o=0;o<i.length;o++){let h=i[o];!s.has(h.k)&&(!n||n.has(h.k))&&(i[c++]=h)}if(i.length=c,!c)return 0;c>1&&n&&i.sort((o,h)=>{let l=n.get(o.k),u=n.get(h.k);return(l?l.dist:1e9)-(u?u.dist:1e9)});let a=performance.now(),p=0,r=0;for(;r<i.length&&p<e&&!(p>0&&performance.now()-a>t);){let o=i[r++];s.has(o.k)||n&&!n.has(o.k)||(s.set(o.k,this.meshesFrom(o.parts,o.ox,o.oz,o.S)),p++)}return r>0&&i.splice(0,r),p}receive(t,e,i,n,s){this.inflight.delete(t),!(this.tiles.has(t)||this.want&&!this.want.has(t))&&(this._uploadQueue.push({k:t,ox:e,oz:i,S:n,parts:s}),this._preloadCb&&this._preloadCb())}preloadTrackTiles(t=null,e={},i,n){let s=performance.now(),c=typeof t=="function"?t:null,a=e&&typeof e=="object"?e:{},p=null,r=null;typeof t=="number"&&typeof e=="number"?(p=t,r=e,a={range:i,detail:n}):t&&typeof t=="object"&&(a=t);let o=this.track,h=o.N,l=a.range??720,u=a.detail??1,f=a.lookDist??680,d=a.timeoutMs??2e3,m=a.startS??h-30,g=(Math.round(m)%h+h)%h,_=p??o.X[g],v=r??o.Z[g],x=[];for(let w=32;w<=f;w+=44){let T=(g+w)%h;x.push([o.X[T],o.Z[T]])}this.update(_,v,22,l,u,x);let y=this.want?this.want.size:0,b=()=>{if(!this.want)return 0;let w=0;for(let T of this.want.keys())this.tiles.has(T)&&w++;return w},M=b();return c&&c(M,y),M>=y||y===0?Promise.resolve({done:M,total:y,ms:performance.now()-s}):new Promise(w=>{let T=!1,C=()=>{if(T)return;T=!0,this._preloadCb=null,this._drainUploads(32,96);let A=b();c&&c(A,y),w({done:A,total:y,ms:performance.now()-s})},E=()=>{if(T)return;this.update(_,v,22,l,u,x);let A=b();if(c&&c(A,y),A>=y||performance.now()-s>=d){C();return}typeof requestAnimationFrame=="function"?requestAnimationFrame(E):setTimeout(E,6)};this._preloadCb=()=>{if(T)return;if(this._drainUploads(10,16),this.pool&&this.pool.ok&&this.want){for(let[P,R]of this.want)if(!(this.tiles.has(P)||this.inflight.has(P))){if(!this.pool.request(this,P,R.ox,R.oz,R.S))break;this.inflight.add(P)}}let A=b();c&&c(A,y),A>=y&&C()},E()})}buildTile(t,e,i){return this.meshesFrom(this.buildTileData(t,e,i),t,e,i)}meshesFrom(t,e,i,n){let s=[];for(let c of t){let a=new Ae(Oe.toGeometry(c.a),this.mats[c.kind]);a.position.set(e,0,i),a.userData.canCast=!!c.cast,a.castShadow=!!c.cast,a.receiveShadow=c.kind!=="lava",a.matrixAutoUpdate=!1,a.updateMatrix(),this.group.add(a),s.push(a)}return{meshes:s,S:n,ox:e,oz:i}}buildTileData(t,e,i){let n=this.A,s=ae,c=s+2,a=s+1,p=this._tileBufs,{hg:r,top:o,sideTop:h,sub:l,deep:u,fl:f,sm:d,band:m,dd:g,ch:_,fmask:v,tmask:x,hillSh:y}=p,b=!1,M=i>1?i>>1:0,w=i>=4?i>>2:0,T=this.hw+i*.85+1.4,C=this.B.base+12;for(let G=0;G<c;G++)for(let B=0;B<c;B++){let U=t+(B-1)*i+M,q=e+(G-1)*i+M,z=this.column(U,q),it=G*c+B,et=z.h,$=z.top,H=z.sideTop,Q=z.sub;if(i>=2&&!z.smooth&&z.d<T){let F=this.track.near(U+.5,q+.5,!1);F.d<T&&et>F.h-.18&&(et=Math.min(et,F.h-.18))}else if(i>=4&&!z.smooth&&!z.fluid&&z.d>T+10&&et>C){let F=this.terrainRaw(U+w,q+w,z.d,z.s),I=this.terrainRaw(U-w,q+w,z.d,z.s),k=F>I?F>et?F:et:I>et?I:et;k>et+1.2&&(et=Math.round(et*.55+k*.45),(this.st==="peaks"&&et>this.B.base+54||this.st==="taiga"&&et>this.B.base+95||(this.st==="cherry"||this.st==="meadow")&&et>this.B.base+110)&&($=n.snow,H=n.snow_side))}r[it]=et,o[it]=$,h[it]=H,l[it]=Q,u[it]=z.deep,f[it]=z.fluid,d[it]=z.smooth,m[it]=z.band,g[it]=z.d,z.smooth&&(b=!0)}for(let G=1;G<=s;G++)for(let B=1;B<=s;B++){let U=G*c+B;if(d[U]||o[U]===n.ice||f[U])continue;let q=r[U];Math.max(Math.abs(q-r[U-1]),Math.abs(q-r[U+1]),Math.abs(q-r[U-c]),Math.abs(q-r[U+c]))/i>=2.5&&(o[U]!==n.snow||this.st==="peaks"&&q<this.B.base+112)&&(o[U]=this.cliff,h[U]=this.cliff,l[U]=this.cliff)}if(b)for(let G=0;G<a;G++)for(let B=0;B<a;B++){let U=this.track.near(t+B*i,e+G*i,!1);_[G*a+B]=U.d<1e8?U.h:0}let E=this.st!=="nether",A=this._geoSolid;A.reset(E);let P=this._geoCeil;P.reset(E);let R=this._geoPlant;R.reset(E);let D=this._geoWater;D.reset(!1);let Z=this._geoLava;Z.reset(!1);let tt=this.aoStrength,j=[1,1-.16*tt,1-.3*tt,Math.max(.54,1-.44*tt)],_t=[1,1-.1*tt,1-.2*tt,Math.max(.66,1-.3*tt)],yt=this._faceShade,rt=[n.tc_orange,n.tc_white,n.tc_red,n.tc_yellow,n.tc_orange,n.tc_brown,n.tc_lgray,n.tc_red],vt=i>=8?Math.max(6,i*.75):4,St=!1,zt=!1,ft=!1;v.fill(0),x.fill(0);let Xt=[1,.9,.8,.71];if(i>=4&&!this.isCave){let G=Math.round(this._sunStepX),B=Math.round(this._sunStepZ),U=Math.round(this._sunStepX*2.5),q=Math.round(this._sunStepZ*2.5),z=Math.round(this._sunStepX*5),it=Math.round(this._sunStepZ*5),et=i*this._sunTan*.95,$=i*2.5*this._sunTan*.95,H=i*5*this._sunTan*.95;for(let Q=1;Q<=s;Q++)for(let F=1;F<=s;F++){let I=Q*c+F,k=r[I];if(d[I]||f[I]){y[(Q-1)*s+(F-1)]=0;continue}let L=0,O=dt(F+G,0,c-1),V=dt(Q+B,0,c-1),J=r[V*c+O]-(k+et);J>0&&(L+=J/(i*.75+2.5));let X=dt(F+U,0,c-1),Y=dt(Q+q,0,c-1),ut=r[Y*c+X]-(k+$);ut>0&&(L+=ut/(i*1.4+4)*.85);let pt=dt(F+z,0,c-1),Tt=dt(Q+it,0,c-1),nt=r[Tt*c+pt]-(k+H);nt>0&&(L+=nt/(i*2.4+6)*.7);let xt=L>1.35?3:L>.65?2:L>.2?1:0;y[(Q-1)*s+(F-1)]=xt}}else y.fill(0);let bt=Math.max(.55,.55*i);for(let G=1;G<=s;G++)for(let B=1;B<=s;B++){let U=G*c+B,q=r[U],z=(B-1)*i,it=(G-1)*i,et=z+i,$=it+i,H=t+z,Q=e+it,F=0,I=0,k=0,L=0;if(d[U]){F=_[(G-1)*a+B-1],I=_[(G-1)*a+B],k=_[G*a+B],L=_[G*a+B-1],Math.abs(F-q)>bt&&(F=q),Math.abs(I-q)>bt&&(I=q),Math.abs(k-q)>bt&&(k=q),Math.abs(L-q)>bt&&(L=q);let O=g[U]<this.hw-.15?.08:g[U]<this.hw+1.15?.035:0;O>0&&(F-=O,I-=O,k-=O,L-=O),A.topH(z,it,et,$,F,I,k,L,o[U],H,Q)}else if(i>=8)x[(G-1)*s+(B-1)]=1,ft=!0;else{let O=q+.5,V=r[U-1]>O?1:0,J=r[U+1]>O?1:0,X=r[U-c]>O?1:0,Y=r[U+c]>O?1:0,ut=r[U-c-1]>O?1:0,pt=r[U-c+1]>O?1:0,Tt=r[U+c+1]>O?1:0,nt=r[U+c-1]>O?1:0;V|J|X|Y|ut|pt|Tt|nt?A.top(z,it,et,$,q,o[U],j[V&&X?3:V+X+ut],j[J&&X?3:J+X+pt],j[J&&Y?3:J+Y+Tt],j[V&&Y?3:V+Y+nt],H,Q):(x[(G-1)*s+(B-1)]=1,ft=!0)}for(let O=0;O<4;O++){let V=O===0?1:O===1?-1:0,J=O===2?1:O===3?-1:0,X=(G+J)*c+B+V,Y=r[X],ut=q,pt=!1;if(d[U])if(d[X]){if(q-Y<=.45)continue;ut=q,Y=Y-.6,pt=!0}else ut=Math.min(O===0?I:O===1?F:O===2?L:F,O===0?k:O===1?L:O===2?k:I);else d[X]&&(Y-=.4);let Tt=B+V===0||B+V===c-1||G+J===0||G+J===c-1;if(Tt&&(Y=Math.min(Y,ut)-vt),Y>=ut-(i>=8&&!Tt?.75:.001))continue;let nt=ut,xt=yt[O];if(pt){A.side(O,z,it,et,$,Y,nt,this.st==="nether"?n.basalt:n.stone,xt*.86,H,Q,xt*.84,xt,xt,xt*.84);continue}if(i>=8){let Ct=nt-Y,Dt=(.96+.06*N(H,Q,53))*Xt[y[(G-1)*s+(B-1)]],At=xt*.82*Dt,Ut=Math.min(1,xt*1.01*Dt);if(m[U]&&Ct>=6){let Mt=Math.floor((Y+nt)*.5),Ot=rt[(Math.floor(nt/3)%8+8)%8],ue=rt[(Math.floor(Mt/3)%8+8)%8];A.side(O,z,it,et,$,Mt,nt,Ot,At,H,Q,At,Ut,Ut,At),A.side(O,z,it,et,$,Y,Mt,ue,At*.94,H,Q,At*.94,At,At,At*.94)}else if(Ct>=4&&h[U]!==l[U]){let Mt=Math.max(Y,nt-2);A.side(O,z,it,et,$,Mt,nt,h[U],Ut*.95,H,Q,Ut*.95,Ut,Ut,Ut*.95),A.side(O,z,it,et,$,Y,Mt,l[U],At,H,Q,At,Ut*.95,Ut*.95,At)}else A.side(O,z,it,et,$,Y,nt,Ct<=2?h[U]:m[U]?n.tc_orange:l[U],At,H,Q,At,Ut,Ut,At);continue}let gt=O<2?0:O===2?-1:1,kt=O<2?O===0?1:-1:0,Rt=r[(G+J-kt)*c+B+V-gt],wt=r[(G+J+kt)*c+B+V+gt],mt=i>=4?xt*Xt[y[(G-1)*s+(B-1)]]:xt,lt=Rt>nt-.5?1:0,Et=wt>nt-.5?1:0,ct=mt*(lt?j[1]:1),ht=mt*(Et?j[1]:1),Wt=(Ct,Dt,At)=>{if(Dt-Ct<=.001)return;let Ut=Ct<=Y+.01,Mt=Ut?mt*j[Rt>Ct+.4?2:1]:mt*(Rt>Ct+.4?j[1]:1),Ot=Ut?mt*j[wt>Ct+.4?2:1]:mt*(wt>Ct+.4?j[1]:1),ue=Dt>=nt-.01?ct:mt*(Rt>Dt-.4?j[1]:1),be=Dt>=nt-.01?ht:mt*(wt>Dt-.4?j[1]:1);A.side(O,z,it,et,$,Ct,Dt,At,Mt,H,Q,Mt,ue,be,Ot)};if(i>=4)if(m[U]&&nt-Y>=4){Wt(Math.max(Y,nt-1.5),nt,h[U]);let Ct=Math.max(2,Math.floor((nt-Y)/3));for(let Dt=Math.floor(nt-1.5);Dt>Y;Dt-=Ct){let At=Math.max(Y,Dt-Ct);Wt(At,Dt,rt[(Math.floor(Dt/2)%8+8)%8])}}else nt-Y>=3&&h[U]!==l[U]?(Wt(Math.max(Y,nt-1.5),nt,h[U]),Wt(Y,Math.max(Y,nt-1.5),l[U])):Wt(Y,nt,nt-Y<=1.5?h[U]:m[U]?n.tc_orange:l[U]);else if(m[U]){Wt(Math.max(Y,nt-1),nt,h[U]);for(let Ct=Math.floor(nt)-1;Ct>=Math.floor(Y);Ct-=1){let Dt=Math.max(Y,Ct),At=Math.min(nt-1,Ct+1);if(At>Dt){let Ut=this.st==="badlands"&&N(H,Q+Ct*11,79)<.03?n.coral_yellow:rt[(Math.floor(Ct/2)%8+8)%8];Wt(Dt,At,Ut)}}}else Wt(Math.max(Y,nt-1),nt,h[U]),Wt(Math.max(Y,nt-4),nt-1,l[U]),Wt(Y,nt-4,u[U])}if(f[U]===1&&this.water>q){let O=this.water-q>=14&&this.water-r[U-1]>=14&&this.water-r[U+1]>=14&&this.water-r[U-c]>=14&&this.water-r[U+c]>=14;v[(G-1)*s+(B-1)]=O?1:3,St=!0}else f[U]===2&&this.lava>q&&(v[(G-1)*s+(B-1)]=2,zt=!0);if(i===1&&(!f[U]||f[U]===1&&this.st==="shore")&&!d[U]){let O=this.plantFor(H,Q,o[U],q);if(O>=0)if(O===n.pointed_dripstone_up){let V=1.2+N(H,Q,79)*1.9;R.crossScaled(z+.5,q,it+.5,O,N(H,Q,77),.48,V,.84,1)}else if(O===n.amethyst_cluster){let V=.95+N(H,Q,79)*.85;R.crossScaled(z+.5,q,it+.5,O,N(H,Q,77),.46,V,.9,1)}else R.cross(z+.5,q,it+.5,O,N(H,Q,77));else if(O===-2){let V=3+Math.floor(N(H,Q,78)*5);for(let J=0;J<V;J++)R.cross(z+.5,q+J,it+.5,n.p_papyrus,N(H,Q,77))}else if(O===-3){let V=6+Math.floor(N(H,Q,78)*14);for(let J=0;J<V;J++)R.cross(z+.5,q+J,it+.5,n.p_kelp,N(H,Q,77))}}i===1&&f[U]===1&&(this.st==="jungle"||this.st==="taiga")&&N(H,Q,91)<.045*this.floraDensity&&R.top(z,it,et,$,this.water-.09,n.waterlily,1,1,1,1,H,Q)}if(ft)for(let G=0;G<s;G++)for(let B=0;B<s;B++){if(!x[G*s+B])continue;let U=(G+1)*c+(B+1),q=r[U],z=o[U],it=y[G*s+B],et=1;for(;B+et<s&&x[G*s+B+et];){let L=(G+1)*c+(B+et+1);if(r[L]!==q||o[L]!==z||y[G*s+B+et]!==it)break;et++}let $=1;t:for(;G+$<s;){let L=(G+$)*s+B,O=(G+$+1)*c+(B+1);for(let V=0;V<et;V++)if(!x[L+V]||r[O+V]!==q||o[O+V]!==z||y[L+V]!==it)break t;$++}for(let L=0;L<$;L++){let O=(G+L)*s+B;for(let V=0;V<et;V++)x[O+V]=0}let H=B*i,Q=G*i,F=(B+et)*i,I=(G+$)*i,k=i>=4?Xt[it]*(.96+.055*N(t+H,e+Q,51)):1;A.top(H,Q,F,I,q,z,k,k,k,k,t+H,e+Q)}if(this.under)D.flat(0,0,s*i,s*i,this.water-.12,1,0);else if(St||zt){let G=this.water-.12,B=(U,q)=>{let z=.25*(r[(q-1)*c+(U-1)]+r[(q-1)*c+U]+r[q*c+(U-1)]+r[q*c+U]),it=Math.max(0,this.water-z);return[dt(it/14,0,1),dt(1-it/2.2,0,1)]};for(let U=0;U<s;U++)for(let q=0;q<s;q++){let z=v[U*s+q];if(!z)continue;if(z===3){v[U*s+q]=0;let I=q*i,k=U*i,L=I+i,O=k+i,[V,J]=B(q+1,U+1),[X,Y]=B(q+2,U+1),[ut,pt]=B(q+2,U+2),[Tt,nt]=B(q+1,U+2);D.waterQuad(I,k,L,O,G,V,J,X,Y,ut,pt,Tt,nt);continue}let it=1;for(;q+it<s&&v[U*s+q+it]===z;)it++;let et=1;t:for(;U+et<s;){let I=(U+et)*s+q;for(let k=0;k<it;k++)if(v[I+k]!==z)break t;et++}for(let I=0;I<et;I++){let k=(U+I)*s+q;for(let L=0;L<it;L++)v[k+L]=0}let $=q*i,H=U*i,Q=(q+it)*i,F=(U+et)*i;z===1?D.flat($,H,Q,F,G,1,0):Z.top($,H,Q,F,this.lava-.12,n.lava,1,1,1,1,t+$,e+H)}}let Gt=this.treeGrid,It=7,ot=s*i,Lt=Math.floor((t-It)/Gt),Ht=Math.floor((t+ot+It)/Gt),Ft=Math.floor((e-It)/Gt),Vt=Math.floor((e+ot+It)/Gt);if(i<=this.voxTreeMaxS){let G=this._voxMap;G.clear();let B=(Q,F,I,k,L=!1,O=!1,V=!1)=>{let J=Q-t,X=I-e;if(J<-1||X<-1||J>ot||X>ot||F<0||F>255)return;let Y=F<<16|X+1<<8|J+1,ut=G.get(Y);ut!==void 0&&!(ut&256)&&L||G.set(Y,k|(L?256:0)|(O?512:0)|(V?1024:0))},U=(Q,F,I,k,L=!1)=>B(Q,F,I,k,L,!1,!0),q=(Q,F,I,k,L=!1,O=!1,V=!1)=>{let J=Q-t,X=I-e;if(J<-1||X<-1||J>ot||X>ot||F<0||F>255)return;let Y=dt(Math.floor(J/i)+1,0,c-1),pt=dt(Math.floor(X/i)+1,0,c-1)*c+Y;g[pt]<this.hw+1.1&&F>=r[pt]-.5&&F<r[pt]+5||B(Q,F,I,k,L,O,V)},z=(Q,F,I,k,L=.25,O=.45,V=1)=>{let J=Q-t,X=I-e;J<0||X<0||J>=ot||X>=ot||F<0||F>255||R.crossScaled(J+.5,F,X+.5,k,L,O,V,.88,1)};for(let Q=Ft;Q<=Vt;Q++)for(let F=Lt;F<=Ht;F++){let I=this.treeAtCell(F,Q);I&&this.buildTree(I,q,z)}for(let Q=Math.floor((e-4)/ye);Q<=Math.floor((e+ot+4)/ye);Q++)for(let F=Math.floor((t-4)/ye);F<=Math.floor((t+ot+4)/ye);F++){let I=this.decorAtCell(F,Q);I&&(i>=2&&(I.type==="shrub"||I.type==="berry"||I.type==="bones"||I.type==="drift"||I.type==="coral_cluster"||I.type==="sculk_tendril")||this.buildDecor(I,q,z))}let it=(Q,F)=>{let I=dt(Math.floor(Q/i)+1,0,c-1),k=dt(Math.floor(F/i)+1,0,c-1);return r[k*c+I]};this.st==="shore"&&this.buildStreet(t,e,ot,B),this.isCave&&this.buildCaveVault(t,e,ot,B,U,z,i),this.st==="nether"&&this.buildNetherRoof(t,e,ot,B,U,z,i),this._arches&&this._arches.length&&this.buildBiomeArches(t,e,ot,B,U,z,i),this.track.cross&&this.buildBridge(t,e,ot,B);let et={[n.leaves]:n.leaves_o,[n.jungleleaves]:n.jungleleaves_o,[n.pine_needles]:n.pine_needles_o,[n.aspen_leaves]:n.aspen_leaves_o,[n.acacia_leaves]:n.acacia_leaves_o,[n.cherry_leaves]:n.cherry_leaves_o,[n.darkoak_leaves]:n.darkoak_leaves_o},$=(Q,F,I)=>F<0||F<it(Q,I)-.01?1:Q<-1||I<-1||Q>ot||I>ot||F>255?0:G.get(F<<16|I+1<<8|Q+1)!==void 0?1:0,H=(Q,F,I,k)=>k[Q&&F?3:Q+F+I];for(let[Q,F]of G){let I=(Q&255)-1,k=(Q>>8&255)-1,L=Q>>16;if(I<0||k<0||I>=ot||k>=ot||L<it(I,k)-.01)continue;let O=F&255,V=!!(F&256),J=F&1024?P:A;V&&i>1&&(O=et[O]??O);let X=V?_t:j;for(let Y=0;Y<6;Y++){let ut=I+(Y===0?1:Y===1?-1:0),pt=L+(Y===4?1:Y===5?-1:0),Tt=k+(Y===2?1:Y===3?-1:0),nt=G.get(pt<<16|Tt+1<<8|ut+1);if(nt!==void 0&&(!(nt&256)||V)||pt<it(ut,Tt)-.01)continue;let xt=O;Y>=4&&!V&&(O===n.tree?xt=n.tree_top:O===n.jungletree?xt=n.jungletree_top:O===n.pine?xt=n.pine_top:O===n.aspen?xt=n.aspen_top:O===n.cherry_log?xt=n.cherry_log_top:O===n.darkoak?xt=n.darkoak_top:O===n.mush_stem?xt=n.mush_stem:O===n.crimson_stem||O===n.warped_stem?xt=O:O===n.acacia?xt=n.acacia_top:O===n.cactus?xt=n.cactus_top:O===n.basalt&&(xt=n.basalt_top));let gt=V?(Y===5?.78:Y===4?1:.94)*(.94+.1*N(t+I+L*3,e+k-L*5,97)):yt[Y];if(i>=2){J.cubeAO(Y,I,L,k,xt,gt,gt,gt,gt,t,e);continue}let kt,Rt,wt,mt;if(Y===0){let lt=$(ut,L-1,k),Et=$(ut,L+1,k),ct=$(ut,L,k-1),ht=$(ut,L,k+1);kt=gt*H(lt,ct,$(ut,L-1,k-1),X),Rt=gt*H(Et,ct,$(ut,L+1,k-1),X),wt=gt*H(Et,ht,$(ut,L+1,k+1),X),mt=gt*H(lt,ht,$(ut,L-1,k+1),X)}else if(Y===1){let lt=$(ut,L-1,k),Et=$(ut,L+1,k),ct=$(ut,L,k-1),ht=$(ut,L,k+1);kt=gt*H(lt,ht,$(ut,L-1,k+1),X),Rt=gt*H(Et,ht,$(ut,L+1,k+1),X),wt=gt*H(Et,ct,$(ut,L+1,k-1),X),mt=gt*H(lt,ct,$(ut,L-1,k-1),X)}else if(Y===2){let lt=$(I-1,L,Tt),Et=$(I+1,L,Tt),ct=$(I,L-1,Tt),ht=$(I,L+1,Tt);kt=gt*H(Et,ct,$(I+1,L-1,Tt),X),Rt=gt*H(Et,ht,$(I+1,L+1,Tt),X),wt=gt*H(lt,ht,$(I-1,L+1,Tt),X),mt=gt*H(lt,ct,$(I-1,L-1,Tt),X)}else if(Y===3){let lt=$(I-1,L,Tt),Et=$(I+1,L,Tt),ct=$(I,L-1,Tt),ht=$(I,L+1,Tt);kt=gt*H(lt,ct,$(I-1,L-1,Tt),X),Rt=gt*H(lt,ht,$(I-1,L+1,Tt),X),wt=gt*H(Et,ht,$(I+1,L+1,Tt),X),mt=gt*H(Et,ct,$(I+1,L-1,Tt),X)}else if(Y===4){let lt=$(I-1,pt,k),Et=$(I+1,pt,k),ct=$(I,pt,k-1),ht=$(I,pt,k+1);kt=gt*H(lt,ct,$(I-1,pt,k-1),X),Rt=gt*H(lt,ht,$(I-1,pt,k+1),X),wt=gt*H(Et,ht,$(I+1,pt,k+1),X),mt=gt*H(Et,ct,$(I+1,pt,k-1),X)}else{let lt=$(I-1,pt,k),Et=$(I+1,pt,k),ct=$(I,pt,k-1),ht=$(I,pt,k+1);kt=gt*H(lt,ct,$(I-1,pt,k-1),X),Rt=gt*H(Et,ct,$(I+1,pt,k-1),X),wt=gt*H(Et,ht,$(I+1,pt,k+1),X),mt=gt*H(lt,ht,$(I-1,pt,k+1),X)}J.cubeAO(Y,I,L,k,xt,kt,Rt,wt,mt,t,e)}}}else{if(i===2)for(let U=Math.floor(e/ye);U<=Math.floor((e+ot)/ye);U++)for(let q=Math.floor(t/ye);q<=Math.floor((t+ot)/ye);q++){let z=this.decorAtCell(q,U);if(!z||z.type!=="rock")continue;let it=z.x-t,et=z.z-e;it<0||et<0||it>=ot||et>=ot||A.box(it+.5-z.rad,z.y,et+.5-z.rad,it+.5+z.rad,z.y+z.rad+.6,et+.5+z.rad,this.st==="arctic"?n.snow:this.st==="desert"?n.desert_stone:this.st==="nether"?n.netherrack:this.st==="deepdark"?n.tuff??n.basalt:this.st==="badlands"?n.tc_orange:this.st==="ocean"||this.st==="shore"||this.st==="peaks"?n.stone:n.mossycobble,.85,t,e)}if(this.st==="nether"&&i<=8){let U=n.blackstone??n.basalt,q=(z,it)=>{let et=this.track.near(z,it,!1),$=dt(et.d/86,0,1);return et.h+58-14*$*$};for(let z=1;z<=s;z++)for(let it=1;it<=s;it++){let et=z*c+it;if(g[et]>88)continue;let $=(it-1)*i,H=(z-1)*i,Q=$+i,F=H+i,I=t+$,k=e+H,L=q(I,k),O=q(I+i,k),V=q(I+i,k+i),J=q(I,k+i),X=N(I,k,87),Y=X<.004&&g[et]>24?n.glowstone:X<.78?n.netherrack:U;P.bottomH($,H,Q,F,L,O,V,J,Y,.8,I,k)}}if(this.isCave&&i<=8){let U=n.deepslate??n.basalt,q=n.tuff??n.stone,z=n.sculk??n.dark_prismarine,it=(et,$)=>{let H=this.track.near(et,$,!1),Q=this.caveProfile(H.s,H.lat),F=dt(H.d/Q.halfW,0,1);return H.h+Math.max(16,Q.ceilH-(Q.ceilH-16)*Math.pow(F,1.8))};for(let et=1;et<=s;et++)for(let $=1;$<=s;$++){let H=et*c+$;if(g[H]>56)continue;let Q=($-1)*i,F=(et-1)*i,I=Q+i,k=F+i,L=t+Q,O=e+F,V=this.track.near(L+i*.5,O+i*.5,!1),J=this.caveProfile(V.s,V.lat);if(g[H]>J.halfW+6)continue;let X=it(L,O),Y=it(L+i,O),ut=it(L+i,O+i),pt=it(L,O+i),Tt=J.sub==="lush_river"||J.sub==="lush_waterfall",nt=N(L,O,87),xt=Tt?nt<.55?n.moss:nt<.85?n.stone:q:nt<.34?z:nt<.78?U:q;P.bottomH(Q,F,I,k,X,Y,ut,pt,xt,.8,L,O)}}i>=4&&i<=8&&this._arches&&this._arches.length&&this.emitArchProxies(t,e,ot,A);let G=i>=16?.075:i>=8?.22:1,B=i>=16?2:1;for(let U=Ft;U<=Vt;U+=B)for(let q=Lt;q<=Ht;q+=B){if(i>=8&&N(q,U,404)>G)continue;let z=this.treeAtCell(q,U);if(!z||i>=8&&(z.type==="bush"||z.type==="cbush"||z.type==="cactus"||z.type==="glow"||z.type==="deadbush"))continue;let it=i>=16?1.85:i>=8?1.38:1,et=z.x-t,$=z.z-e;if(et<0||$<0||et>=ot||$>=ot)continue;let H=this.treeProxy(z);if(!H)continue;H.solid||(H.rad*=it);let Q=.86+.1*N(q,U,409);if(i>=8)if(H.cone&&i===8){let F=H.y1-H.y0;A.boxNoBottom(et+.5-H.rad,z.y+H.y0,$+.5-H.rad,et+.5+H.rad,z.y+H.y0+F*.55,$+.5+H.rad,H.tile,Q,t,e),A.boxNoBottom(et+.5-H.rad*.52,z.y+H.y0+F*.55,$+.5-H.rad*.52,et+.5+H.rad*.52,z.y+H.y1,$+.5+H.rad*.52,H.tile,Q*1.04,t,e)}else A.boxNoBottom(et+.5-H.rad,z.y+H.y0*.5,$+.5-H.rad,et+.5+H.rad,z.y+H.y1,$+.5+H.rad,H.tile,Q,t,e);else if(H.trunk&&H.y0>0&&A.boxNoBottom(et+.5-.5,z.y,$,et+1,z.y+H.y0,$+1,H.trunk,.9,t,e),H.cone){let I=H.y1-H.y0;for(let k=0;k<2;k++){let L=H.rad*(1-k/2)+.5;A.boxNoBottom(et+.5-L,z.y+H.y0+I*k/2,$+.5-L,et+.5+L,z.y+H.y0+I*(k+1)/2,$+.5+L,H.tile,Q,t,e)}}else A.boxNoBottom(et+.5-H.rad,z.y+H.y0,$+.5-H.rad,et+.5+H.rad,z.y+H.y1,$+.5+H.rad,H.tile,Q,t,e)}}let qt=Math.max(this.structMaxS,16);if(i<=qt){let G=i>=4,B=(q,z,it)=>j[q&&z?3:q+z+it],U=i>=2;for(let q of this.structsNear(t,e,t+ot,e+ot,!G)){if(q.x<t||q.x>=t+ot||q.z<e||q.z>=e+ot)continue;if(G){if(i>=16&&!sr(q.type))continue;rr(this,q,A,t,e);continue}if(i>this.structMaxS)continue;let z=q.vox;if(!z)continue;let it=n.glow_berries??-1,et=n.weeping_vines??-1,$=n.chain??-1,H=n.lantern??-1,Q=n.sea_pickle??-1,F=n.bubbles??-1,I=L=>L===n.glass||L===n.vine||L===it||L===n.water||L===et||L===$||L===H||L===Q||L===F,k=(L,O,V)=>{let J=z.get(Ze(L,O,V));return J!==void 0&&!I(J)?1:0};for(let[L,O]of z){let V=(L&255)-128,J=(L>>16)-64,X=(L>>8&255)-128,Y=q.x+V,ut=q.z+X,pt=q.y+J,Tt=V*1e3+X,nt=q.ground.get(Tt);if(nt===void 0&&(nt=this.column(Y,ut).h,q.ground.set(Tt,nt)),pt<nt-1.01)continue;let xt=Y-t,gt=ut-e,kt=O===n.vine||O===it||O===et||O===$||O===H||O===Q||O===F;for(let Rt=0;Rt<6;Rt++){let wt=V+(Rt===0?1:Rt===1?-1:0),mt=J+(Rt===4?1:Rt===5?-1:0),lt=X+(Rt===2?1:Rt===3?-1:0),Et=z.get(Ze(wt,mt,lt));if(Et!==void 0&&!I(Et)&&!kt||Et!==void 0&&kt&&Et===O)continue;let ct=yt[Rt];if(U){A.cubeAO(Rt,xt,pt,gt,O,ct,ct,ct,ct,t,e);continue}let ht,Wt,Ct,Dt;if(Rt===0){let At=k(wt,J-1,X),Ut=k(wt,J+1,X),Mt=k(wt,J,X-1),Ot=k(wt,J,X+1);ht=ct*B(At,Mt,k(wt,J-1,X-1)),Wt=ct*B(Ut,Mt,k(wt,J+1,X-1)),Ct=ct*B(Ut,Ot,k(wt,J+1,X+1)),Dt=ct*B(At,Ot,k(wt,J-1,X+1))}else if(Rt===1){let At=k(wt,J-1,X),Ut=k(wt,J+1,X),Mt=k(wt,J,X-1),Ot=k(wt,J,X+1);ht=ct*B(At,Ot,k(wt,J-1,X+1)),Wt=ct*B(Ut,Ot,k(wt,J+1,X+1)),Ct=ct*B(Ut,Mt,k(wt,J+1,X-1)),Dt=ct*B(At,Mt,k(wt,J-1,X-1))}else if(Rt===2){let At=k(V-1,J,lt),Ut=k(V+1,J,lt),Mt=k(V,J-1,lt),Ot=k(V,J+1,lt);ht=ct*B(Ut,Mt,k(V+1,J-1,lt)),Wt=ct*B(Ut,Ot,k(V+1,J+1,lt)),Ct=ct*B(At,Ot,k(V-1,J+1,lt)),Dt=ct*B(At,Mt,k(V-1,J-1,lt))}else if(Rt===3){let At=k(V-1,J,lt),Ut=k(V+1,J,lt),Mt=k(V,J-1,lt),Ot=k(V,J+1,lt);ht=ct*B(At,Mt,k(V-1,J-1,lt)),Wt=ct*B(At,Ot,k(V-1,J+1,lt)),Ct=ct*B(Ut,Ot,k(V+1,J+1,lt)),Dt=ct*B(Ut,Mt,k(V+1,J-1,lt))}else if(Rt===4){let At=k(V-1,mt,X),Ut=k(V+1,mt,X),Mt=k(V,mt,X-1),Ot=k(V,mt,X+1);ht=ct*B(At,Mt,k(V-1,mt,X-1)),Wt=ct*B(At,Ot,k(V-1,mt,X+1)),Ct=ct*B(Ut,Ot,k(V+1,mt,X+1)),Dt=ct*B(Ut,Mt,k(V+1,mt,X-1))}else{let At=k(V-1,mt,X),Ut=k(V+1,mt,X),Mt=k(V,mt,X-1),Ot=k(V,mt,X+1);ht=ct*B(At,Mt,k(V-1,mt,X-1)),Wt=ct*B(Ut,Mt,k(V+1,mt,X-1)),Ct=ct*B(Ut,Ot,k(V+1,mt,X+1)),Dt=ct*B(At,Ot,k(V-1,mt,X+1))}A.cubeAO(Rt,xt,pt,gt,O,ht,Wt,Ct,Dt,t,e)}}}}let Jt=[],Yt=(G,B,U)=>{G.count&&Jt.push({kind:B,cast:U,a:G.arrays()})};return Yt(A,"solid",i<=2),Yt(P,"solid",!1),Yt(R,"plant",!1),Yt(D,"water",!1),Yt(Z,"lava",!1),Jt}plantFor(t,e,i,n=0){let s=this.floraDensity;if(s<=0)return-1;let c=N(t,e,31);if(s<1&&N(t,e,37)>s)return-1;let a=this.A,p=this.st,r=this.noise3.n2(t/18,e/18);if(p==="taiga"&&(i===a.grass||i===a.coniferous_litter)){if(i===a.coniferous_litter&&c<.3)return c<.22?a.p_fern:a.p_mushroom;if(c<.28+.18*r)return c<.12?a.p_fern:c<.22?a.p_grass:a.p_grass2;if(r>.2&&c<.5)return[a.p_rose,a.p_dandelion,a.p_tulip,a.p_viola][Math.floor(c*1e3)&3]}else if(p==="jungle"&&(i===a.litter||i===a.grass)){if(r>.3&&c<.15)return-2;if(c<.36)return c<.19?a.p_junglegrass:a.p_fern;if(r<-.25&&c<.44)return[a.p_rose,a.p_tulip,a.p_viola,a.p_grass2][Math.floor(c*1e3)&3];if(c<.4)return a.p_grass2}else if(p==="desert"){if(i===a.grass&&c<.42)return c<.24?a.p_grass2:[a.p_dandelion,a.p_tulip][Math.floor(c*1e3)&1];if((i===a.dry_dirt||i===a.tc_brown)&&c<.16)return c<.09?a.p_dry_grass:c<.13?a.p_dry_shrub:a.p_grass;if(c<.024)return a.p_dry_shrub;if(c<.042)return a.p_dry_grass}else if(p==="nether"){if((i===a.crimson_nylium||i===a.warped_nylium)&&c<.11||c<.016)return a.p_mushroom}else if(p==="plains"&&i===a.grass){if(r>.04&&c<.56)return c<.36?a.p_dandelion:a.p_grass2;if(c<.36)return c<.19?a.p_grass:a.p_grass2;if(r<-.2&&c<.54)return[a.p_dandelion,a.p_rose,a.p_tulip,a.p_viola][Math.floor(c*1e3)&3]}else if(p==="shore"){if(n<this.water-.5)return i===a.sand&&c<.18?a.p_seagrass:i!==a.sand&&i!==a.gravel&&c<.18?c<.09?a.p_coral_a:a.p_coral_b:i===a.gravel&&r>.18&&c<.07&&n<this.water-6?-3:-1;if(i===a.grass){if(c<.24)return c<.13?a.p_grass:c<.2?a.p_grass2:a.p_fern;if(r>.14&&c<.4)return[a.p_rose,a.p_dandelion,a.p_tulip,a.p_viola][Math.floor(c*1e3)&3]}}else if(p==="ocean"){if(i===a.sand||i===a.silver_sand){if(r>.04&&c<.2)return-3;if(a.sea_pickle!=null&&c<.065)return a.sea_pickle;if(c<.38)return a.p_seagrass}else if(i===a.gravel||i===a.stone){if(c<.16)return-3;if(c<.28)return a.p_seagrass}else if(i!==a.clay&&i!==a.magma&&i!==a.obsidian){if(a.sea_pickle!=null&&c<.1)return a.sea_pickle;if(c<.4)return c<.22?a.p_coral_a:a.p_coral_b}}else if(p==="darkforest"){if(i===a.grass&&c<.36)return c<.16?a.p_grass:c<.3?a.p_fern:[a.p_viola,a.p_rose][Math.floor(c*1e3)&1];if(i===a.coniferous_litter&&c<.16)return c<.11?a.p_mushroom:a.p_fern;if(i===a.moss&&c<.24)return c<.18?a.p_fern:a.p_mushroom}else if(p==="cherry"&&i===a.grass){if(c<.64+.22*Math.max(0,r))return c<.48?a.p_petals:c<.58?a.p_grass2:a.p_grass;if(r<-.22&&c<.68)return c<.64?a.p_grass2:a.p_tulip}else if(p==="meadow"&&i===a.grass){if(c<.38)return c<.16?a.p_grass2:c<.28?a.p_fern:a.p_grass;if(c<.5+.32*(.5+.5*r))return[a.p_rose,a.p_dandelion,a.p_tulip,a.p_viola][Math.floor(c*1e3)&3]}else if(p==="peaks"){if(i===a.grass&&c<.28)return c<.1?[a.p_viola,a.p_dandelion][Math.floor(c*1e3)&1]:a.p_grass;if(i===a.stone&&c<.018)return a.p_dry_shrub}else if(p==="badlands"){if((i===a.dry_grass||i===a.grass)&&c<.48)return c<.28?a.p_dry_grass:c<.39?a.p_grass:c<.44?a.p_dandelion:a.p_dry_shrub;if((i===a.sand||i===a.desert_sand)&&c<.14)return c<.08?a.p_dry_grass:c<.11?a.p_dry_shrub:a.p_dandelion;if(i===a.red_sand&&c<.026)return c<.014?a.p_dry_shrub:a.p_dry_grass}else if(p==="arctic"&&i===a.snow){if(c<.014)return a.p_dry_shrub}else if(p==="deepdark"){if(i===a.moss&&c<.56)return c<.22?a.p_grass2:c<.36?a.p_fern:c<.46?a.p_grass:c<.53?a.p_petals:a.p_rose;if(i===a.mossycobble&&c<.24)return c<.14?a.p_fern:a.p_grass;if((i===a.sculk||i===a.dark_prismarine)&&c<.025)return a.p_mushroom}return-1}setQuality(t,e=!1){let i={low:{voxTreeMaxS:1,floraDensity:.45,aoStrength:.85,structMaxS:4,uploadBudgetMs:1,maxUploadsPerFrame:2},medium:{voxTreeMaxS:2,floraDensity:.75,aoStrength:1,structMaxS:8,uploadBudgetMs:1.2,maxUploadsPerFrame:3},high:{voxTreeMaxS:2,floraDensity:1,aoStrength:1,structMaxS:8,uploadBudgetMs:1.4,maxUploadsPerFrame:3},ultra:{voxTreeMaxS:2,floraDensity:1.2,aoStrength:1.08,structMaxS:8,uploadBudgetMs:1.8,maxUploadsPerFrame:4}},n=typeof t=="string"?i[t]||i.high:t||{};n.quality&&i[n.quality]&&Object.assign(n,i[n.quality]),n.voxTreeMaxS!=null&&(this.voxTreeMaxS=n.voxTreeMaxS),n.floraDensity!=null&&(this.floraDensity=n.floraDensity),n.aoStrength!=null&&(this.aoStrength=n.aoStrength),n.structMaxS!=null&&(this.structMaxS=n.structMaxS),n.uploadBudgetMs!=null&&(this.uploadBudgetMs=n.uploadBudgetMs),n.maxUploadsPerFrame!=null&&(this.maxUploadsPerFrame=n.maxUploadsPerFrame),this.pool&&this.pool.ok&&this.pool.setOptions({voxTreeMaxS:this.voxTreeMaxS,floraDensity:this.floraDensity,aoStrength:this.aoStrength,structMaxS:this.structMaxS}),e&&this.rebuildTiles()}rebuildTiles(){for(let t of this.tiles.values())this.disposeTile(t);this.tiles.clear(),this.inflight.clear(),this._uploadQueue.length=0,this._lastUpdateX=1e9,this._lastUpdateZ=1e9,this._lastPending=1}dispose(){this._preloadCb=null,this._uploadQueue.length=0;for(let t of this.tiles.values())this.disposeTile(t);if(this.tiles.clear(),this.backdropMesh&&(this.group.remove(this.backdropMesh),this.backdropMesh=null),this._roadMeshes){for(let t of this._roadMeshes)this.group.remove(t);this._roadMeshes.length=0}if(this._roadDisposables){for(let t of this._roadDisposables)t&&typeof t.dispose=="function"&&t.dispose();this._roadDisposables.length=0}}},Oe=class S{constructor(t=2048,e=!0){this._cap=t,this.p=new Float32Array(t*3),this.nm=new Int8Array(t*3),this.uv=new Float32Array(t*2),this.tl=new Uint8Array(t),this.c=new Uint8Array(t*3),this.ix=new Uint32Array((t>>2)*6),this.vCount=0,this.iCount=0,this.count=0,this.mnx=1e9,this.mny=1e9,this.mnz=1e9,this.mxx=-1e9,this.mxy=-1e9,this.mxz=-1e9,this.coolAO=e}reset(t=this.coolAO){this.vCount=0,this.iCount=0,this.count=0,this.mnx=1e9,this.mny=1e9,this.mnz=1e9,this.mxx=-1e9,this.mxy=-1e9,this.mxz=-1e9,this.coolAO=t}_grow(t,e){if(t>this._cap){let i=this._cap;for(;i<t;)i<<=1;let n=new Float32Array(i*3);n.set(this.p),this.p=n;let s=new Int8Array(i*3);s.set(this.nm),this.nm=s;let c=new Float32Array(i*2);c.set(this.uv),this.uv=c;let a=new Uint8Array(i);a.set(this.tl),this.tl=a;let p=new Uint8Array(i*3);p.set(this.c),this.c=p,this._cap=i}if(e>this.ix.length){let i=this.ix.length||3072;for(;i<e;)i<<=1;let n=new Uint32Array(i);n.set(this.ix),this.ix=n}}_v(t,e,i,n,s,c,a,p,r,o){let h=this.vCount++,l=h*3,u=h*2;this.p[l]=t,this.p[l+1]=e,this.p[l+2]=i,this.nm[l]=Math.round(n*127),this.nm[l+1]=Math.round(s*127),this.nm[l+2]=Math.round(c*127),this.uv[u]=a,this.uv[u+1]=p,this.tl[h]=r;let f=o>1?1:o<0?0:o;if(this.coolAO&&f<.92){let d=(.92-f)*.11;this.c[l]=f*(1-d*.65)*255+.5|0,this.c[l+1]=f*(1-d*.22)*255+.5|0,this.c[l+2]=Math.min(1,f*(1+d*.55))*255+.5|0}else{let d=f*255+.5|0;this.c[l]=d,this.c[l+1]=d,this.c[l+2]=d}t<this.mnx&&(this.mnx=t),t>this.mxx&&(this.mxx=t),e<this.mny&&(this.mny=e),e>this.mxy&&(this.mxy=e),i<this.mnz&&(this.mnz=i),i>this.mxz&&(this.mxz=i)}_q(t){let e=this.count*4,i=this.iCount,n=this.ix;t?(n[i]=e+1,n[i+1]=e+2,n[i+2]=e+3,n[i+3]=e+1,n[i+4]=e+3,n[i+5]=e):(n[i]=e,n[i+1]=e+1,n[i+2]=e+2,n[i+3]=e,n[i+4]=e+2,n[i+5]=e+3),this.iCount=i+6,this.count++}top(t,e,i,n,s,c,a,p,r,o,h,l){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let u=i-t,f=n-e;this._v(t,s,e,0,1,0,h,l,c,a),this._v(t,s,n,0,1,0,h,l+f,c,o),this._v(i,s,n,0,1,0,h+u,l+f,c,r),this._v(i,s,e,0,1,0,h+u,l,c,p),this._q(a+r<o+p)}flat(t,e,i,n,s,c=1,a=0){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,s,e,0,1,0,c,a,0,1),this._v(t,s,n,0,1,0,c,a,0,1),this._v(i,s,n,0,1,0,c,a,0,1),this._v(i,s,e,0,1,0,c,a,0,1),this._q(!1)}waterQuad(t,e,i,n,s,c,a,p,r,o,h,l,u){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,s,e,0,1,0,c,a,0,1),this._v(t,s,n,0,1,0,l,u,0,1),this._v(i,s,n,0,1,0,o,h,0,1),this._v(i,s,e,0,1,0,p,r,0,1),this._q(!1)}topH(t,e,i,n,s,c,a,p,r,o,h){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let l=i-t,u=n-e,f=(s+p-(c+a))/(2*l),d=(s+c-(p+a))/(2*u),m=Math.hypot(f,1,d),g=f/m,_=1/m,v=d/m;this._v(t,s,e,g,_,v,o,h,r,1),this._v(t,p,n,g,_,v,o,h+u,r,1),this._v(i,a,n,g,_,v,o+l,h+u,r,1),this._v(i,c,e,g,_,v,o+l,h,r,1),this._q(!1)}side(t,e,i,n,s,c,a,p,r,o,h,l=r,u=1,f=1,d=r){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),t===0?(this._v(n,c,i,1,0,0,h,c,p,l),this._v(n,a,i,1,0,0,h,a,p,u),this._v(n,a,s,1,0,0,h+(s-i),a,p,f),this._v(n,c,s,1,0,0,h+(s-i),c,p,d)):t===1?(this._v(e,c,s,-1,0,0,h+(s-i),c,p,l),this._v(e,a,s,-1,0,0,h+(s-i),a,p,u),this._v(e,a,i,-1,0,0,h,a,p,f),this._v(e,c,i,-1,0,0,h,c,p,d)):t===2?(this._v(n,c,s,0,0,1,o+(n-e),c,p,l),this._v(n,a,s,0,0,1,o+(n-e),a,p,u),this._v(e,a,s,0,0,1,o,a,p,f),this._v(e,c,s,0,0,1,o,c,p,d)):(this._v(e,c,i,0,0,-1,o,c,p,l),this._v(e,a,i,0,0,-1,o,a,p,u),this._v(n,a,i,0,0,-1,o+(n-e),a,p,f),this._v(n,c,i,0,0,-1,o+(n-e),c,p,d)),this._q(l+f<u+d)}cube(t,e,i,n,s,c,a,p){let r=e,o=e+1,h=n,l=n+1,u=i,f=i+1,d=a+e,m=p+n;t<4?this.side(t,r,h,o,l,u,f,s,c,d,m,c,c,c,c):t===4?this.top(r,h,o,l,f,s,c,c,c,c,d,m):this.bottom(r,h,o,l,u,s,c*.8,d,m)}cubeAO(t,e,i,n,s,c,a,p,r,o,h){let l=e,u=e+1,f=n,d=n+1,m=i,g=i+1,_=o+e,v=h+n;t<4?this.side(t,l,f,u,d,m,g,s,c,_,v,c,a,p,r):t===4?this.top(l,f,u,d,g,s,c,r,p,a,_,v):this.bottom(l,f,u,d,m,s,c,_,v,c,a,p,r)}bottom(t,e,i,n,s,c,a,p,r,o=a,h=a,l=a,u=a){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,s,e,0,-1,0,p,r,c,o),this._v(i,s,e,0,-1,0,p+(i-t),r,c,h),this._v(i,s,n,0,-1,0,p+(i-t),r+(n-e),c,l),this._v(t,s,n,0,-1,0,p,r+(n-e),c,u),this._q(o+l<h+u)}bottomH(t,e,i,n,s,c,a,p,r,o,h,l){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let u=i-t,f=n-e;this._v(t,s,e,0,-1,0,h,l,r,o),this._v(i,c,e,0,-1,0,h+u,l,r,o),this._v(i,a,n,0,-1,0,h+u,l+f,r,o),this._v(t,p,n,0,-1,0,h,l+f,r,o),this._q(!1)}box(t,e,i,n,s,c,a,p,r,o){let h=r+t,l=o+i;this.top(t,i,n,c,s,a,p,p,p,p,h,l),this.bottom(t,i,n,c,e,a,p*.72,h,l);for(let u=0;u<4;u++){let f=u<2?p*.87:p*.92;this.side(u,t,i,n,c,e,s,a,f*.9,h,l,f*.9,f,f,f*.9)}}boxNoBottom(t,e,i,n,s,c,a,p,r,o){let h=r+t,l=o+i;this.top(t,i,n,c,s,a,p,p,p,p,h,l);for(let u=0;u<4;u++){let f=u<2?p*.87:p*.92;this.side(u,t,i,n,c,e,s,a,f*.9,h,l,f*.9,f,f,f*.9)}}cross(t,e,i,n,s){this.crossScaled(t,e,i,n,s,.45,1,.82,1)}crossScaled(t,e,i,n,s,c=.45,a=1,p=.84,r=1){(this.vCount+8>this._cap||this.iCount+12>this.ix.length)&&this._grow(this.vCount+8,this.iCount+12);let o=s*Math.PI,h=Math.cos(o)*c,l=Math.sin(o)*c;this._v(t-h,e,i-l,0,1,0,0,0,n,p),this._v(t-h,e+a,i-l,0,1,0,0,.999,n,r),this._v(t+h,e+a,i+l,0,1,0,.999,.999,n,r),this._v(t+h,e,i+l,0,1,0,.999,0,n,p),this._q(!1),this._v(t+l,e,i-h,0,1,0,0,0,n,p),this._v(t+l,e+a,i-h,0,1,0,0,.999,n,r),this._v(t-l,e+a,i+h,0,1,0,.999,.999,n,r),this._v(t-l,e,i+h,0,1,0,.999,0,n,p),this._q(!1)}arrays(){let t=this.vCount,e=this.iCount,i=t>65535?this.ix.slice(0,e):new Uint16Array(this.ix.subarray(0,e));return{p:this.p.slice(0,t*3),nm:this.nm.slice(0,t*3),uv:this.uv.slice(0,t*2),tl:this.tl.slice(0,t),c:this.c.slice(0,t*3),ix:i,bs:[(this.mnx+this.mxx)*.5,(this.mny+this.mxy)*.5,(this.mnz+this.mxz)*.5,.5*Math.hypot(this.mxx-this.mnx,this.mxy-this.mny,this.mxz-this.mnz)]}}static toGeometry(t){let e=new xe;return e.setAttribute("position",new Kt(t.p,3)),e.setAttribute("normal",new Kt(t.nm,3,!0)),e.setAttribute("uv",new Kt(t.uv,2)),e.setAttribute("tl",new Kt(t.tl,1,!1)),e.setAttribute("color",new Kt(t.c,3,!0)),e.setIndex(new Kt(t.ix,1)),e.boundingSphere=new dn(new W(t.bs[0],t.bs[1],t.bs[2]),t.bs[3]),e}build(){return S.toGeometry(this.arrays())}};var Re=null,li=0,ci=[];function lr(S,t){!S||!t||(typeof S.setQuality=="function"?(t.quality&&S.setQuality(t.quality),(t.floraDensity!=null||t.aoStrength!=null||t.structMaxS!=null||t.voxTreeMaxS!=null)&&S.setQuality(t)):t.voxTreeMaxS!=null&&(S.voxTreeMaxS=t.voxTreeMaxS))}self.onmessage=S=>{let t=S.data;try{if(t.type==="init"){li=t.gen,Re&&typeof Re.dispose=="function"&&Re.dispose(),Re=new oi(t.biome,t.track,t.A,{}),lr(Re,t.opts);return}if(t.type==="opts"){t.gen===li&&Re&&lr(Re,t.opts);return}if(t.type==="job"){if(t.gen!==li||!Re){self.postMessage({type:"tile",gen:t.gen,key:t.key,ox:t.ox,oz:t.oz,S:t.S,parts:[]});return}let e=Re.buildTileData(t.ox,t.oz,t.S);ci.length=0;for(let i=0;i<e.length;i++){let n=e[i].a;ci.push(n.p.buffer,n.nm.buffer,n.uv.buffer,n.tl.buffer,n.c.buffer,n.ix.buffer)}self.postMessage({type:"tile",gen:li,key:t.key,ox:t.ox,oz:t.oz,S:t.S,parts:e},ci),ci.length=0}}catch(e){self.postMessage({type:"error",msg:String(e&&e.stack||e)})}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
