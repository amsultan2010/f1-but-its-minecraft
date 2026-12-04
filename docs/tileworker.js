(()=>{var Ys="169";var Sn=0,Zs=1,ji=2;var hs=1;var us=100;var fs=204,ds=205;var ps=0,ms=1,gs=2,Kn=3,_s=4,vs=5,xs=6,ys=7,fr=0;var $s=300;var Qn=1e3,cn=1001,Ms=1002;var si=1006;var Ki=1008;var Js=1009;var dr=1015;var js=1023;var ti=2300,Li=2301,ui=2302,bs=2400,ws=2401,Ss=2402;var pr=0;var Qi="",_e="srgb",ts="srgb-linear",mr="display-p3",Ks="display-p3-linear",Di="linear",Ts="srgb",Es="rec709",As="p3";var Je=7680;var Rs=519;var Cs=35044;var Dn=2e3,Ps=2001,un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let n=s.indexOf(e);n!==-1&&s.splice(n,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let n=0,r=s.length;n<r;n++)s[n].call(this,t);t.target=null}}},ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ll=Math.PI/180,Dl=180/Math.PI;function Rn(){let E=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ee[E&255]+ee[E>>8&255]+ee[E>>16&255]+ee[E>>24&255]+"-"+ee[t&255]+ee[t>>8&255]+"-"+ee[t>>16&15|64]+ee[t>>24&255]+"-"+ee[e&63|128]+ee[e>>8&255]+"-"+ee[e>>16&255]+ee[e>>24&255]+ee[i&255]+ee[i>>8&255]+ee[i>>16&255]+ee[i>>24&255]).toLowerCase()}function re(E,t,e){return Math.max(t,Math.min(e,E))}function gr(E,t){return(E%t+t)%t}function fi(E,t,e){return(1-e)*E+e*t}function vn(E,t){switch(t.constructor){case Float32Array:return E;case Uint32Array:return E/4294967295;case Uint16Array:return E/65535;case Uint8Array:return E/255;case Int32Array:return Math.max(E/2147483647,-1);case Int16Array:return Math.max(E/32767,-1);case Int8Array:return Math.max(E/127,-1);default:throw new Error("Invalid component type.")}}function ie(E,t){switch(t.constructor){case Float32Array:return E;case Uint32Array:return Math.round(E*4294967295);case Uint16Array:return Math.round(E*65535);case Uint8Array:return Math.round(E*255);case Int32Array:return Math.round(E*2147483647);case Int16Array:return Math.round(E*32767);case Int8Array:return Math.round(E*127);default:throw new Error("Invalid component type.")}}var te=class E{constructor(t=0,e=0){E.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),n=this.x-t.x,r=this.y-t.y;return this.x=n*i-r*s+t.x,this.y=n*s+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class E{constructor(t,e,i,s,n,r,a,l,f){E.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,n,r,a,l,f)}set(t,e,i,s,n,r,a,l,f){let _=this.elements;return _[0]=t,_[1]=s,_[2]=a,_[3]=e,_[4]=n,_[5]=l,_[6]=i,_[7]=r,_[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,n=this.elements,r=i[0],a=i[3],l=i[6],f=i[1],_=i[4],c=i[7],o=i[2],u=i[5],p=i[8],d=s[0],m=s[3],h=s[6],g=s[1],v=s[4],x=s[7],y=s[2],M=s[5],w=s[8];return n[0]=r*d+a*g+l*y,n[3]=r*m+a*v+l*M,n[6]=r*h+a*x+l*w,n[1]=f*d+_*g+c*y,n[4]=f*m+_*v+c*M,n[7]=f*h+_*x+c*w,n[2]=o*d+u*g+p*y,n[5]=o*m+u*v+p*M,n[8]=o*h+u*x+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],n=t[3],r=t[4],a=t[5],l=t[6],f=t[7],_=t[8];return e*r*_-e*a*f-i*n*_+i*a*l+s*n*f-s*r*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],n=t[3],r=t[4],a=t[5],l=t[6],f=t[7],_=t[8],c=_*r-a*f,o=a*l-_*n,u=f*n-r*l,p=e*c+i*o+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let d=1/p;return t[0]=c*d,t[1]=(s*f-_*i)*d,t[2]=(a*i-s*r)*d,t[3]=o*d,t[4]=(_*e-s*l)*d,t[5]=(s*n-a*e)*d,t[6]=u*d,t[7]=(i*l-f*e)*d,t[8]=(r*e-i*n)*d,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,n,r,a){let l=Math.cos(n),f=Math.sin(n);return this.set(i*l,i*f,-i*(l*r+f*a)+r+t,-s*f,s*l,-s*(-f*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(di.makeScale(t,e)),this}rotate(t){return this.premultiply(di.makeRotation(-t)),this}translate(t,e){return this.premultiply(di.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},di=new Ht;function _r(E){for(let t=E.length-1;t>=0;--t)if(E[t]>=65535)return!0;return!1}function ks(E){return document.createElementNS("http://www.w3.org/1999/xhtml",E)}var Is=new Ht().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ls=new Ht().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),xn={[ts]:{transfer:Di,primaries:Es,luminanceCoefficients:[.2126,.7152,.0722],toReference:E=>E,fromReference:E=>E},[_e]:{transfer:Ts,primaries:Es,luminanceCoefficients:[.2126,.7152,.0722],toReference:E=>E.convertSRGBToLinear(),fromReference:E=>E.convertLinearToSRGB()},[Ks]:{transfer:Di,primaries:As,luminanceCoefficients:[.2289,.6917,.0793],toReference:E=>E.applyMatrix3(Ls),fromReference:E=>E.applyMatrix3(Is)},[mr]:{transfer:Ts,primaries:As,luminanceCoefficients:[.2289,.6917,.0793],toReference:E=>E.convertSRGBToLinear().applyMatrix3(Ls),fromReference:E=>E.applyMatrix3(Is).convertLinearToSRGB()}},vr=new Set([ts,Ks]),fe={enabled:!0,_workingColorSpace:ts,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(E){if(!vr.has(E))throw new Error(`Unsupported working color space, "${E}".`);this._workingColorSpace=E},convert:function(E,t,e){if(this.enabled===!1||t===e||!t||!e)return E;let i=xn[t].toReference,s=xn[e].fromReference;return s(i(E))},fromWorkingColorSpace:function(E,t){return this.convert(E,this._workingColorSpace,t)},toWorkingColorSpace:function(E,t){return this.convert(E,t,this._workingColorSpace)},getPrimaries:function(E){return xn[E].primaries},getTransfer:function(E){return E===Qi?Di:xn[E].transfer},getLuminanceCoefficients:function(E,t=this._workingColorSpace){return E.fromArray(xn[t].luminanceCoefficients)}};function hn(E){return E<.04045?E*.0773993808:Math.pow(E*.9478672986+.0521327014,2.4)}function pi(E){return E<.0031308?E*12.92:1.055*Math.pow(E,.41666)-.055}var je,Ui=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{je===void 0&&(je=ks("canvas")),je.width=t.width,je.height=t.height;let i=je.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=je}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ks("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),n=s.data;for(let r=0;r<n.length;r++)n[r]=hn(n[r]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(hn(e[i]/255)*255):e[i]=hn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xr=0,Ni=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xr++}),this.uuid=Rn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let n;if(Array.isArray(s)){n=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?n.push(mi(s[r].image)):n.push(mi(s[r]))}else n=mi(s);i.url=n}return e||(t.images[this.uuid]=i),i}};function mi(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap?Ui.getDataURL(E):E.data?{data:Array.from(E.data),width:E.width,height:E.height,type:E.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var yr=0,fn=class E extends un{constructor(t=E.DEFAULT_IMAGE,e=E.DEFAULT_MAPPING,i=cn,s=cn,n=si,r=Ki,a=js,l=Js,f=E.DEFAULT_ANISOTROPY,_=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yr++}),this.uuid=Rn(),this.name="",this.source=new Ni(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=n,this.minFilter=r,this.anisotropy=f,this.format=a,this.internalFormat=null,this.type=l,this.offset=new te(0,0),this.repeat=new te(1,1),this.center=new te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$s)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qn:t.x=t.x-Math.floor(t.x);break;case cn:t.x=t.x<0?0:1;break;case Ms:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qn:t.y=t.y-Math.floor(t.y);break;case cn:t.y=t.y<0?0:1;break;case Ms:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=$s;fn.DEFAULT_ANISOTROPY=1;var Tn=class E{constructor(t=0,e=0,i=0,s=1){E.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,n=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s+r[12]*n,this.y=r[1]*e+r[5]*i+r[9]*s+r[13]*n,this.z=r[2]*e+r[6]*i+r[10]*s+r[14]*n,this.w=r[3]*e+r[7]*i+r[11]*s+r[15]*n,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,n,l=t.elements,f=l[0],_=l[4],c=l[8],o=l[1],u=l[5],p=l[9],d=l[2],m=l[6],h=l[10];if(Math.abs(_-o)<.01&&Math.abs(c-d)<.01&&Math.abs(p-m)<.01){if(Math.abs(_+o)<.1&&Math.abs(c+d)<.1&&Math.abs(p+m)<.1&&Math.abs(f+u+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(f+1)/2,x=(u+1)/2,y=(h+1)/2,M=(_+o)/4,w=(c+d)/4,b=(p+m)/4;return v>x&&v>y?v<.01?(i=0,s=.707106781,n=.707106781):(i=Math.sqrt(v),s=M/i,n=w/i):x>y?x<.01?(i=.707106781,s=0,n=.707106781):(s=Math.sqrt(x),i=M/s,n=b/s):y<.01?(i=.707106781,s=.707106781,n=0):(n=Math.sqrt(y),i=w/n,s=b/n),this.set(i,s,n,e),this}let g=Math.sqrt((m-p)*(m-p)+(c-d)*(c-d)+(o-_)*(o-_));return Math.abs(g)<.001&&(g=1),this.x=(m-p)/g,this.y=(c-d)/g,this.z=(o-_)/g,this.w=Math.acos((f+u+h-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Ne=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,n,r,a){let l=i[s+0],f=i[s+1],_=i[s+2],c=i[s+3],o=n[r+0],u=n[r+1],p=n[r+2],d=n[r+3];if(a===0){t[e+0]=l,t[e+1]=f,t[e+2]=_,t[e+3]=c;return}if(a===1){t[e+0]=o,t[e+1]=u,t[e+2]=p,t[e+3]=d;return}if(c!==d||l!==o||f!==u||_!==p){let m=1-a,h=l*o+f*u+_*p+c*d,g=h>=0?1:-1,v=1-h*h;if(v>Number.EPSILON){let y=Math.sqrt(v),M=Math.atan2(y,h*g);m=Math.sin(m*M)/y,a=Math.sin(a*M)/y}let x=a*g;if(l=l*m+o*x,f=f*m+u*x,_=_*m+p*x,c=c*m+d*x,m===1-a){let y=1/Math.sqrt(l*l+f*f+_*_+c*c);l*=y,f*=y,_*=y,c*=y}}t[e]=l,t[e+1]=f,t[e+2]=_,t[e+3]=c}static multiplyQuaternionsFlat(t,e,i,s,n,r){let a=i[s],l=i[s+1],f=i[s+2],_=i[s+3],c=n[r],o=n[r+1],u=n[r+2],p=n[r+3];return t[e]=a*p+_*c+l*u-f*o,t[e+1]=l*p+_*o+f*c-a*u,t[e+2]=f*p+_*u+a*o-l*c,t[e+3]=_*p-a*c-l*o-f*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,n=t._z,r=t._order,a=Math.cos,l=Math.sin,f=a(i/2),_=a(s/2),c=a(n/2),o=l(i/2),u=l(s/2),p=l(n/2);switch(r){case"XYZ":this._x=o*_*c+f*u*p,this._y=f*u*c-o*_*p,this._z=f*_*p+o*u*c,this._w=f*_*c-o*u*p;break;case"YXZ":this._x=o*_*c+f*u*p,this._y=f*u*c-o*_*p,this._z=f*_*p-o*u*c,this._w=f*_*c+o*u*p;break;case"ZXY":this._x=o*_*c-f*u*p,this._y=f*u*c+o*_*p,this._z=f*_*p+o*u*c,this._w=f*_*c-o*u*p;break;case"ZYX":this._x=o*_*c-f*u*p,this._y=f*u*c+o*_*p,this._z=f*_*p-o*u*c,this._w=f*_*c+o*u*p;break;case"YZX":this._x=o*_*c+f*u*p,this._y=f*u*c+o*_*p,this._z=f*_*p-o*u*c,this._w=f*_*c-o*u*p;break;case"XZY":this._x=o*_*c-f*u*p,this._y=f*u*c-o*_*p,this._z=f*_*p+o*u*c,this._w=f*_*c+o*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],n=e[8],r=e[1],a=e[5],l=e[9],f=e[2],_=e[6],c=e[10],o=i+a+c;if(o>0){let u=.5/Math.sqrt(o+1);this._w=.25/u,this._x=(_-l)*u,this._y=(n-f)*u,this._z=(r-s)*u}else if(i>a&&i>c){let u=2*Math.sqrt(1+i-a-c);this._w=(_-l)/u,this._x=.25*u,this._y=(s+r)/u,this._z=(n+f)/u}else if(a>c){let u=2*Math.sqrt(1+a-i-c);this._w=(n-f)/u,this._x=(s+r)/u,this._y=.25*u,this._z=(l+_)/u}else{let u=2*Math.sqrt(1+c-i-a);this._w=(r-s)/u,this._x=(n+f)/u,this._y=(l+_)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,n=t._z,r=t._w,a=e._x,l=e._y,f=e._z,_=e._w;return this._x=i*_+r*a+s*f-n*l,this._y=s*_+r*l+n*a-i*f,this._z=n*_+r*f+i*l-s*a,this._w=r*_-i*a-s*l-n*f,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,n=this._z,r=this._w,a=r*t._w+i*t._x+s*t._y+n*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=i,this._y=s,this._z=n,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*r+e*this._w,this._x=u*i+e*this._x,this._y=u*s+e*this._y,this._z=u*n+e*this._z,this.normalize(),this}let f=Math.sqrt(l),_=Math.atan2(f,a),c=Math.sin((1-e)*_)/f,o=Math.sin(e*_)/f;return this._w=r*c+this._w*o,this._x=i*c+this._x*o,this._y=s*c+this._y*o,this._z=n*c+this._z*o,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),n*Math.sin(e),n*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class E{constructor(t=0,e=0,i=0){E.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ds.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ds.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6]*s,this.y=n[1]*e+n[4]*i+n[7]*s,this.z=n[2]*e+n[5]*i+n[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,n=t.elements,r=1/(n[3]*e+n[7]*i+n[11]*s+n[15]);return this.x=(n[0]*e+n[4]*i+n[8]*s+n[12])*r,this.y=(n[1]*e+n[5]*i+n[9]*s+n[13])*r,this.z=(n[2]*e+n[6]*i+n[10]*s+n[14])*r,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,n=t.x,r=t.y,a=t.z,l=t.w,f=2*(r*s-a*i),_=2*(a*e-n*s),c=2*(n*i-r*e);return this.x=e+l*f+r*c-a*_,this.y=i+l*_+a*f-n*c,this.z=s+l*c+n*_-r*f,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,n=t.elements;return this.x=n[0]*e+n[4]*i+n[8]*s,this.y=n[1]*e+n[5]*i+n[9]*s,this.z=n[2]*e+n[6]*i+n[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,n=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-n*a,this.y=n*r-i*l,this.z=i*a-s*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return gi.copy(this).projectOnVector(t),this.sub(gi)}reflect(t){return this.sub(gi.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(re(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gi=new J,Ds=new Ne,Xe=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(de.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(de.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=de.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let n=i.getAttribute("position");if(e===!0&&n!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=n.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,de):de.fromBufferAttribute(n,r),de.applyMatrix4(t.matrixWorld),this.expandByPoint(de);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Un.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Un.copy(i.boundingBox)),Un.applyMatrix4(t.matrixWorld),this.union(Un)}let s=t.children;for(let n=0,r=s.length;n<r;n++)this.expandByObject(s[n],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,de),de.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yn),Nn.subVectors(this.max,yn),Ke.subVectors(t.a,yn),Qe.subVectors(t.b,yn),tn.subVectors(t.c,yn),ke.subVectors(Qe,Ke),Ie.subVectors(tn,Qe),Oe.subVectors(Ke,tn);let e=[0,-ke.z,ke.y,0,-Ie.z,Ie.y,0,-Oe.z,Oe.y,ke.z,0,-ke.x,Ie.z,0,-Ie.x,Oe.z,0,-Oe.x,-ke.y,ke.x,0,-Ie.y,Ie.x,0,-Oe.y,Oe.x,0];return!_i(e,Ke,Qe,tn,Nn)||(e=[1,0,0,0,1,0,0,0,1],!_i(e,Ke,Qe,tn,Nn))?!1:(Fn.crossVectors(ke,Ie),e=[Fn.x,Fn.y,Fn.z],_i(e,Ke,Qe,tn,Nn))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,de).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(de).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(be[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),be[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),be[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),be[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),be[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),be[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),be[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),be[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(be),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},be=[new J,new J,new J,new J,new J,new J,new J,new J],de=new J,Un=new Xe,Ke=new J,Qe=new J,tn=new J,ke=new J,Ie=new J,Oe=new J,yn=new J,Nn=new J,Fn=new J,He=new J;function _i(E,t,e,i,s){for(let n=0,r=E.length-3;n<=r;n+=3){He.fromArray(E,n);let a=s.x*Math.abs(He.x)+s.y*Math.abs(He.y)+s.z*Math.abs(He.z),l=t.dot(He),f=e.dot(He),_=i.dot(He);if(Math.max(-Math.max(l,f,_),Math.min(l,f,_))>a)return!1}return!0}var Mr=new Xe,Mn=new J,vi=new J,dn=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Mr.setFromPoints(t).getCenter(i);let s=0;for(let n=0,r=t.length;n<r;n++)s=Math.max(s,i.distanceToSquared(t[n]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Mn.subVectors(t,this.center);let e=Mn.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Mn,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vi.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Mn.copy(t.center).add(vi)),this.expandByPoint(Mn.copy(t.center).sub(vi))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},we=new J,xi=new J,Bn=new J,Le=new J,yi=new J,zn=new J,Mi=new J,Fi=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,we)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=we.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(we.copy(this.origin).addScaledVector(this.direction,e),we.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){xi.copy(t).add(e).multiplyScalar(.5),Bn.copy(e).sub(t).normalize(),Le.copy(this.origin).sub(xi);let n=t.distanceTo(e)*.5,r=-this.direction.dot(Bn),a=Le.dot(this.direction),l=-Le.dot(Bn),f=Le.lengthSq(),_=Math.abs(1-r*r),c,o,u,p;if(_>0)if(c=r*l-a,o=r*a-l,p=n*_,c>=0)if(o>=-p)if(o<=p){let d=1/_;c*=d,o*=d,u=c*(c+r*o+2*a)+o*(r*c+o+2*l)+f}else o=n,c=Math.max(0,-(r*o+a)),u=-c*c+o*(o+2*l)+f;else o=-n,c=Math.max(0,-(r*o+a)),u=-c*c+o*(o+2*l)+f;else o<=-p?(c=Math.max(0,-(-r*n+a)),o=c>0?-n:Math.min(Math.max(-n,-l),n),u=-c*c+o*(o+2*l)+f):o<=p?(c=0,o=Math.min(Math.max(-n,-l),n),u=o*(o+2*l)+f):(c=Math.max(0,-(r*n+a)),o=c>0?n:Math.min(Math.max(-n,-l),n),u=-c*c+o*(o+2*l)+f);else o=r>0?-n:n,c=Math.max(0,-(r*o+a)),u=-c*c+o*(o+2*l)+f;return i&&i.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(xi).addScaledVector(Bn,o),u}intersectSphere(t,e){we.subVectors(t.center,this.origin);let i=we.dot(this.direction),s=we.dot(we)-i*i,n=t.radius*t.radius;if(s>n)return null;let r=Math.sqrt(n-s),a=i-r,l=i+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,n,r,a,l,f=1/this.direction.x,_=1/this.direction.y,c=1/this.direction.z,o=this.origin;return f>=0?(i=(t.min.x-o.x)*f,s=(t.max.x-o.x)*f):(i=(t.max.x-o.x)*f,s=(t.min.x-o.x)*f),_>=0?(n=(t.min.y-o.y)*_,r=(t.max.y-o.y)*_):(n=(t.max.y-o.y)*_,r=(t.min.y-o.y)*_),i>r||n>s||((n>i||isNaN(i))&&(i=n),(r<s||isNaN(s))&&(s=r),c>=0?(a=(t.min.z-o.z)*c,l=(t.max.z-o.z)*c):(a=(t.max.z-o.z)*c,l=(t.min.z-o.z)*c),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,we)!==null}intersectTriangle(t,e,i,s,n){yi.subVectors(e,t),zn.subVectors(i,t),Mi.crossVectors(yi,zn);let r=this.direction.dot(Mi),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Le.subVectors(this.origin,t);let l=a*this.direction.dot(zn.crossVectors(Le,zn));if(l<0)return null;let f=a*this.direction.dot(yi.cross(Le));if(f<0||l+f>r)return null;let _=-a*Le.dot(Mi);return _<0?null:this.at(_/r,n)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class E{constructor(t,e,i,s,n,r,a,l,f,_,c,o,u,p,d,m){E.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,n,r,a,l,f,_,c,o,u,p,d,m)}set(t,e,i,s,n,r,a,l,f,_,c,o,u,p,d,m){let h=this.elements;return h[0]=t,h[4]=e,h[8]=i,h[12]=s,h[1]=n,h[5]=r,h[9]=a,h[13]=l,h[2]=f,h[6]=_,h[10]=c,h[14]=o,h[3]=u,h[7]=p,h[11]=d,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new E().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/en.setFromMatrixColumn(t,0).length(),n=1/en.setFromMatrixColumn(t,1).length(),r=1/en.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*n,e[5]=i[5]*n,e[6]=i[6]*n,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,n=t.z,r=Math.cos(i),a=Math.sin(i),l=Math.cos(s),f=Math.sin(s),_=Math.cos(n),c=Math.sin(n);if(t.order==="XYZ"){let o=r*_,u=r*c,p=a*_,d=a*c;e[0]=l*_,e[4]=-l*c,e[8]=f,e[1]=u+p*f,e[5]=o-d*f,e[9]=-a*l,e[2]=d-o*f,e[6]=p+u*f,e[10]=r*l}else if(t.order==="YXZ"){let o=l*_,u=l*c,p=f*_,d=f*c;e[0]=o+d*a,e[4]=p*a-u,e[8]=r*f,e[1]=r*c,e[5]=r*_,e[9]=-a,e[2]=u*a-p,e[6]=d+o*a,e[10]=r*l}else if(t.order==="ZXY"){let o=l*_,u=l*c,p=f*_,d=f*c;e[0]=o-d*a,e[4]=-r*c,e[8]=p+u*a,e[1]=u+p*a,e[5]=r*_,e[9]=d-o*a,e[2]=-r*f,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){let o=r*_,u=r*c,p=a*_,d=a*c;e[0]=l*_,e[4]=p*f-u,e[8]=o*f+d,e[1]=l*c,e[5]=d*f+o,e[9]=u*f-p,e[2]=-f,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){let o=r*l,u=r*f,p=a*l,d=a*f;e[0]=l*_,e[4]=d-o*c,e[8]=p*c+u,e[1]=c,e[5]=r*_,e[9]=-a*_,e[2]=-f*_,e[6]=u*c+p,e[10]=o-d*c}else if(t.order==="XZY"){let o=r*l,u=r*f,p=a*l,d=a*f;e[0]=l*_,e[4]=-c,e[8]=f*_,e[1]=o*c+d,e[5]=r*_,e[9]=u*c-p,e[2]=p*c-u,e[6]=a*_,e[10]=d*c+o}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(br,t,wr)}lookAt(t,e,i){let s=this.elements;return oe.subVectors(t,e),oe.lengthSq()===0&&(oe.z=1),oe.normalize(),De.crossVectors(i,oe),De.lengthSq()===0&&(Math.abs(i.z)===1?oe.x+=1e-4:oe.z+=1e-4,oe.normalize(),De.crossVectors(i,oe)),De.normalize(),On.crossVectors(oe,De),s[0]=De.x,s[4]=On.x,s[8]=oe.x,s[1]=De.y,s[5]=On.y,s[9]=oe.y,s[2]=De.z,s[6]=On.z,s[10]=oe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,n=this.elements,r=i[0],a=i[4],l=i[8],f=i[12],_=i[1],c=i[5],o=i[9],u=i[13],p=i[2],d=i[6],m=i[10],h=i[14],g=i[3],v=i[7],x=i[11],y=i[15],M=s[0],w=s[4],b=s[8],S=s[12],T=s[1],R=s[5],A=s[9],C=s[13],P=s[2],k=s[6],I=s[10],D=s[14],N=s[3],H=s[7],Y=s[11],G=s[15];return n[0]=r*M+a*T+l*P+f*N,n[4]=r*w+a*R+l*k+f*H,n[8]=r*b+a*A+l*I+f*Y,n[12]=r*S+a*C+l*D+f*G,n[1]=_*M+c*T+o*P+u*N,n[5]=_*w+c*R+o*k+u*H,n[9]=_*b+c*A+o*I+u*Y,n[13]=_*S+c*C+o*D+u*G,n[2]=p*M+d*T+m*P+h*N,n[6]=p*w+d*R+m*k+h*H,n[10]=p*b+d*A+m*I+h*Y,n[14]=p*S+d*C+m*D+h*G,n[3]=g*M+v*T+x*P+y*N,n[7]=g*w+v*R+x*k+y*H,n[11]=g*b+v*A+x*I+y*Y,n[15]=g*S+v*C+x*D+y*G,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],n=t[12],r=t[1],a=t[5],l=t[9],f=t[13],_=t[2],c=t[6],o=t[10],u=t[14],p=t[3],d=t[7],m=t[11],h=t[15];return p*(+n*l*c-s*f*c-n*a*o+i*f*o+s*a*u-i*l*u)+d*(+e*l*u-e*f*o+n*r*o-s*r*u+s*f*_-n*l*_)+m*(+e*f*c-e*a*u-n*r*c+i*r*u+n*a*_-i*f*_)+h*(-s*a*_-e*l*c+e*a*o+s*r*c-i*r*o+i*l*_)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],n=t[3],r=t[4],a=t[5],l=t[6],f=t[7],_=t[8],c=t[9],o=t[10],u=t[11],p=t[12],d=t[13],m=t[14],h=t[15],g=c*m*f-d*o*f+d*l*u-a*m*u-c*l*h+a*o*h,v=p*o*f-_*m*f-p*l*u+r*m*u+_*l*h-r*o*h,x=_*d*f-p*c*f+p*a*u-r*d*u-_*a*h+r*c*h,y=p*c*l-_*d*l-p*a*o+r*d*o+_*a*m-r*c*m,M=e*g+i*v+s*x+n*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/M;return t[0]=g*w,t[1]=(d*o*n-c*m*n-d*s*u+i*m*u+c*s*h-i*o*h)*w,t[2]=(a*m*n-d*l*n+d*s*f-i*m*f-a*s*h+i*l*h)*w,t[3]=(c*l*n-a*o*n-c*s*f+i*o*f+a*s*u-i*l*u)*w,t[4]=v*w,t[5]=(_*m*n-p*o*n+p*s*u-e*m*u-_*s*h+e*o*h)*w,t[6]=(p*l*n-r*m*n-p*s*f+e*m*f+r*s*h-e*l*h)*w,t[7]=(r*o*n-_*l*n+_*s*f-e*o*f-r*s*u+e*l*u)*w,t[8]=x*w,t[9]=(p*c*n-_*d*n-p*i*u+e*d*u+_*i*h-e*c*h)*w,t[10]=(r*d*n-p*a*n+p*i*f-e*d*f-r*i*h+e*a*h)*w,t[11]=(_*a*n-r*c*n-_*i*f+e*c*f+r*i*u-e*a*u)*w,t[12]=y*w,t[13]=(_*d*s-p*c*s+p*i*o-e*d*o-_*i*m+e*c*m)*w,t[14]=(p*a*s-r*d*s-p*i*l+e*d*l+r*i*m-e*a*m)*w,t[15]=(r*c*s-_*a*s+_*i*l-e*c*l-r*i*o+e*a*o)*w,this}scale(t){let e=this.elements,i=t.x,s=t.y,n=t.z;return e[0]*=i,e[4]*=s,e[8]*=n,e[1]*=i,e[5]*=s,e[9]*=n,e[2]*=i,e[6]*=s,e[10]*=n,e[3]*=i,e[7]*=s,e[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),n=1-i,r=t.x,a=t.y,l=t.z,f=n*r,_=n*a;return this.set(f*r+i,f*a-s*l,f*l+s*a,0,f*a+s*l,_*a+i,_*l-s*r,0,f*l-s*a,_*l+s*r,n*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,n,r){return this.set(1,i,n,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,n=e._x,r=e._y,a=e._z,l=e._w,f=n+n,_=r+r,c=a+a,o=n*f,u=n*_,p=n*c,d=r*_,m=r*c,h=a*c,g=l*f,v=l*_,x=l*c,y=i.x,M=i.y,w=i.z;return s[0]=(1-(d+h))*y,s[1]=(u+x)*y,s[2]=(p-v)*y,s[3]=0,s[4]=(u-x)*M,s[5]=(1-(o+h))*M,s[6]=(m+g)*M,s[7]=0,s[8]=(p+v)*w,s[9]=(m-g)*w,s[10]=(1-(o+d))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,n=en.set(s[0],s[1],s[2]).length(),r=en.set(s[4],s[5],s[6]).length(),a=en.set(s[8],s[9],s[10]).length();this.determinant()<0&&(n=-n),t.x=s[12],t.y=s[13],t.z=s[14],pe.copy(this);let f=1/n,_=1/r,c=1/a;return pe.elements[0]*=f,pe.elements[1]*=f,pe.elements[2]*=f,pe.elements[4]*=_,pe.elements[5]*=_,pe.elements[6]*=_,pe.elements[8]*=c,pe.elements[9]*=c,pe.elements[10]*=c,e.setFromRotationMatrix(pe),i.x=n,i.y=r,i.z=a,this}makePerspective(t,e,i,s,n,r,a=Dn){let l=this.elements,f=2*n/(e-t),_=2*n/(i-s),c=(e+t)/(e-t),o=(i+s)/(i-s),u,p;if(a===Dn)u=-(r+n)/(r-n),p=-2*r*n/(r-n);else if(a===Ps)u=-r/(r-n),p=-r*n/(r-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=c,l[12]=0,l[1]=0,l[5]=_,l[9]=o,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,n,r,a=Dn){let l=this.elements,f=1/(e-t),_=1/(i-s),c=1/(r-n),o=(e+t)*f,u=(i+s)*_,p,d;if(a===Dn)p=(r+n)*c,d=-2*c;else if(a===Ps)p=n*c,d=-1*c;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*f,l[4]=0,l[8]=0,l[12]=-o,l[1]=0,l[5]=2*_,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=d,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},en=new J,pe=new ve,br=new J(0,0,0),wr=new J(1,1,1),De=new J,On=new J,oe=new J,Us=new ve,Ns=new Ne,pn=class E{constructor(t=0,e=0,i=0,s=E.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,n=s[0],r=s[4],a=s[8],l=s[1],f=s[5],_=s[9],c=s[2],o=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-_,u),this._z=Math.atan2(-r,n)):(this._x=Math.atan2(o,f),this._z=0);break;case"YXZ":this._x=Math.asin(-re(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,f)):(this._y=Math.atan2(-c,n),this._z=0);break;case"ZXY":this._x=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999?(this._y=Math.atan2(-c,u),this._z=Math.atan2(-r,f)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(o,u),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-r,f));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-_,f),this._y=Math.atan2(-c,n)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-re(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(o,f),this._y=Math.atan2(a,n)):(this._x=Math.atan2(-_,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Us.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Us,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ns.setFromEuler(this),this.setFromQuaternion(Ns,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pn.DEFAULT_ORDER="XYZ";var Bi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sr=0,Fs=new J,nn=new Ne,Se=new ve,Hn=new J,bn=new J,Tr=new J,Er=new Ne,Bs=new J(1,0,0),zs=new J(0,1,0),Os=new J(0,0,1),Hs={type:"added"},Ar={type:"removed"},sn={type:"childadded",child:null},bi={type:"childremoved",child:null},Fe=class E extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sr++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=E.DEFAULT_UP.clone();let t=new J,e=new pn,i=new Ne,s=new J(1,1,1);function n(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(n),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new Ht}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=E.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=E.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nn.setFromAxisAngle(t,e),this.quaternion.multiply(nn),this}rotateOnWorldAxis(t,e){return nn.setFromAxisAngle(t,e),this.quaternion.premultiply(nn),this}rotateX(t){return this.rotateOnAxis(Bs,t)}rotateY(t){return this.rotateOnAxis(zs,t)}rotateZ(t){return this.rotateOnAxis(Os,t)}translateOnAxis(t,e){return Fs.copy(t).applyQuaternion(this.quaternion),this.position.add(Fs.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bs,t)}translateY(t){return this.translateOnAxis(zs,t)}translateZ(t){return this.translateOnAxis(Os,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Se.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Hn.copy(t):Hn.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),bn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Se.lookAt(bn,Hn,this.up):Se.lookAt(Hn,bn,this.up),this.quaternion.setFromRotationMatrix(Se),s&&(Se.extractRotation(s.matrixWorld),nn.setFromRotationMatrix(Se),this.quaternion.premultiply(nn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hs),sn.child=t,this.dispatchEvent(sn),sn.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ar),bi.child=t,this.dispatchEvent(bi),bi.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Se.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Se.multiply(t.parent.matrixWorld)),t.applyMatrix4(Se),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hs),sn.child=t,this.dispatchEvent(sn),sn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let n=0,r=s.length;n<r;n++)s[n].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bn,t,Tr),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bn,Er,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let n=0,r=s.length;n<r;n++)s[n].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function n(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=n(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let f=0,_=l.length;f<_;f++){let c=l[f];n(t.shapes,c)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,f=this.material.length;l<f;l++)a.push(n(t.materials,this.material[l]));s.material=a}else s.material=n(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(n(t.animations,l))}}if(e){let a=r(t.geometries),l=r(t.materials),f=r(t.textures),_=r(t.images),c=r(t.shapes),o=r(t.skeletons),u=r(t.animations),p=r(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),f.length>0&&(i.textures=f),_.length>0&&(i.images=_),c.length>0&&(i.shapes=c),o.length>0&&(i.skeletons=o),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=s,i;function r(a){let l=[];for(let f in a){let _=a[f];delete _.metadata,l.push(_)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Fe.DEFAULT_UP=new J(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var me=new J,Te=new J,wi=new J,Ee=new J,rn=new J,an=new J,Vs=new J,Si=new J,Ti=new J,Ei=new J,Ai=new Tn,Ri=new Tn,Ci=new Tn,We=class E{constructor(t=new J,e=new J,i=new J){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),me.subVectors(t,e),s.cross(me);let n=s.lengthSq();return n>0?s.multiplyScalar(1/Math.sqrt(n)):s.set(0,0,0)}static getBarycoord(t,e,i,s,n){me.subVectors(s,e),Te.subVectors(i,e),wi.subVectors(t,e);let r=me.dot(me),a=me.dot(Te),l=me.dot(wi),f=Te.dot(Te),_=Te.dot(wi),c=r*f-a*a;if(c===0)return n.set(0,0,0),null;let o=1/c,u=(f*l-a*_)*o,p=(r*_-a*l)*o;return n.set(1-u-p,p,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ee)===null?!1:Ee.x>=0&&Ee.y>=0&&Ee.x+Ee.y<=1}static getInterpolation(t,e,i,s,n,r,a,l){return this.getBarycoord(t,e,i,s,Ee)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Ee.x),l.addScaledVector(r,Ee.y),l.addScaledVector(a,Ee.z),l)}static getInterpolatedAttribute(t,e,i,s,n,r){return Ai.setScalar(0),Ri.setScalar(0),Ci.setScalar(0),Ai.fromBufferAttribute(t,e),Ri.fromBufferAttribute(t,i),Ci.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Ai,n.x),r.addScaledVector(Ri,n.y),r.addScaledVector(Ci,n.z),r}static isFrontFacing(t,e,i,s){return me.subVectors(i,e),Te.subVectors(t,e),me.cross(Te).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return me.subVectors(this.c,this.b),Te.subVectors(this.a,this.b),me.cross(Te).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return E.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return E.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,n){return E.getInterpolation(t,this.a,this.b,this.c,e,i,s,n)}containsPoint(t){return E.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return E.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,n=this.c,r,a;rn.subVectors(s,i),an.subVectors(n,i),Si.subVectors(t,i);let l=rn.dot(Si),f=an.dot(Si);if(l<=0&&f<=0)return e.copy(i);Ti.subVectors(t,s);let _=rn.dot(Ti),c=an.dot(Ti);if(_>=0&&c<=_)return e.copy(s);let o=l*c-_*f;if(o<=0&&l>=0&&_<=0)return r=l/(l-_),e.copy(i).addScaledVector(rn,r);Ei.subVectors(t,n);let u=rn.dot(Ei),p=an.dot(Ei);if(p>=0&&u<=p)return e.copy(n);let d=u*f-l*p;if(d<=0&&f>=0&&p<=0)return a=f/(f-p),e.copy(i).addScaledVector(an,a);let m=_*p-u*c;if(m<=0&&c-_>=0&&u-p>=0)return Vs.subVectors(n,s),a=(c-_)/(c-_+(u-p)),e.copy(s).addScaledVector(Vs,a);let h=1/(m+d+o);return r=d*h,a=o*h,e.copy(i).addScaledVector(rn,r).addScaledVector(an,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qs={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ue={h:0,s:0,l:0},Vn={h:0,s:0,l:0};function Pi(E,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?E+(t-E)*6*e:e<1/2?t:e<2/3?E+(t-E)*6*(2/3-e):E}var Ft=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=fe.workingColorSpace){return this.r=t,this.g=e,this.b=i,fe.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=fe.workingColorSpace){if(t=gr(t,1),e=re(e,0,1),i=re(i,0,1),e===0)this.r=this.g=this.b=i;else{let n=i<=.5?i*(1+e):i+e-i*e,r=2*i-n;this.r=Pi(r,n,t+1/3),this.g=Pi(r,n,t),this.b=Pi(r,n,t-1/3)}return fe.toWorkingColorSpace(this,s),this}setStyle(t,e=_e){function i(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let n,r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,e);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,e);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let n=s[1],r=n.length;if(r===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(n,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){let i=Qs[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hn(t.r),this.g=hn(t.g),this.b=hn(t.b),this}copyLinearToSRGB(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return fe.fromWorkingColorSpace(ne.copy(this),t),Math.round(re(ne.r*255,0,255))*65536+Math.round(re(ne.g*255,0,255))*256+Math.round(re(ne.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(ne.copy(this),e);let i=ne.r,s=ne.g,n=ne.b,r=Math.max(i,s,n),a=Math.min(i,s,n),l,f,_=(a+r)/2;if(a===r)l=0,f=0;else{let c=r-a;switch(f=_<=.5?c/(r+a):c/(2-r-a),r){case i:l=(s-n)/c+(s<n?6:0);break;case s:l=(n-i)/c+2;break;case n:l=(i-s)/c+4;break}l/=6}return t.h=l,t.s=f,t.l=_,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(ne.copy(this),e),t.r=ne.r,t.g=ne.g,t.b=ne.b,t}getStyle(t=_e){fe.fromWorkingColorSpace(ne.copy(this),t);let e=ne.r,i=ne.g,s=ne.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ue),this.setHSL(Ue.h+t,Ue.s+e,Ue.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ue),t.getHSL(Vn);let i=fi(Ue.h,Vn.h,e),s=fi(Ue.s,Vn.s,e),n=fi(Ue.l,Vn.l,e);return this.setHSL(i,s,n),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,n=t.elements;return this.r=n[0]*e+n[3]*i+n[6]*s,this.g=n[1]*e+n[4]*i+n[7]*s,this.b=n[2]*e+n[5]*i+n[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ne=new Ft;Ft.NAMES=Qs;var Rr=0,ei=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rr++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=hs,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fs,this.blendDst=ds,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=Kn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rs,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Je,this.stencilZFail=Je,this.stencilZPass=Je,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==hs&&(i.blending=this.blending),this.side!==Sn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fs&&(i.blendSrc=this.blendSrc),this.blendDst!==ds&&(i.blendDst=this.blendDst),this.blendEquation!==us&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Kn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rs&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Je&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Je&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Je&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(n){let r=[];for(let a in n){let l=n[a];delete l.metadata,r.push(l)}return r}if(e){let n=s(t.textures),r=s(t.images);n.length>0&&(i.textures=n),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let n=0;n!==s;++n)i[n]=e[n].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},En=class extends ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.combine=fr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Kt=new J,Gn=new te,jt=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Cs,this.updateRanges=[],this.gpuType=dr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,n=this.itemSize;s<n;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Gn.fromBufferAttribute(this,e),Gn.applyMatrix3(t),this.setXY(e,Gn.x,Gn.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Kt.fromBufferAttribute(this,e),Kt.applyMatrix3(t),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Kt.fromBufferAttribute(this,e),Kt.applyMatrix4(t),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Kt.fromBufferAttribute(this,e),Kt.applyNormalMatrix(t),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Kt.fromBufferAttribute(this,e),Kt.transformDirection(t),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=vn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ie(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ie(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),i=ie(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),i=ie(i,this.array),s=ie(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,n){return t*=this.itemSize,this.normalized&&(e=ie(e,this.array),i=ie(i,this.array),s=ie(s,this.array),n=ie(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=n,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Cs&&(t.usage=this.usage),t}};var zi=class extends jt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Oi=class extends jt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ce=class extends jt{constructor(t,e,i){super(new Float32Array(t),e,i)}},Cr=0,he=new ve,ki=new Fe,on=new J,le=new Xe,wn=new Xe,Qt=new J,xe=class E extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cr++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_r(t)?Oi:zi)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let n=new Ht().getNormalMatrix(t);i.applyNormalMatrix(n),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return he.makeRotationFromQuaternion(t),this.applyMatrix4(he),this}rotateX(t){return he.makeRotationX(t),this.applyMatrix4(he),this}rotateY(t){return he.makeRotationY(t),this.applyMatrix4(he),this}rotateZ(t){return he.makeRotationZ(t),this.applyMatrix4(he),this}translate(t,e,i){return he.makeTranslation(t,e,i),this.applyMatrix4(he),this}scale(t,e,i){return he.makeScale(t,e,i),this.applyMatrix4(he),this}lookAt(t){return ki.lookAt(t),ki.updateMatrix(),this.applyMatrix4(ki.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(on).negate(),this.translate(on.x,on.y,on.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let n=t[i];e.push(n.x,n.y,n.z||0)}return this.setAttribute("position",new ce(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let n=e[i];le.setFromBufferAttribute(n),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,le.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,le.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(le.min),this.boundingBox.expandByPoint(le.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let i=this.boundingSphere.center;if(le.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let a=e[n];wn.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(le.min,wn.min),le.expandByPoint(Qt),Qt.addVectors(le.max,wn.max),le.expandByPoint(Qt)):(le.expandByPoint(wn.min),le.expandByPoint(wn.max))}le.getCenter(i);let s=0;for(let n=0,r=t.count;n<r;n++)Qt.fromBufferAttribute(t,n),s=Math.max(s,i.distanceToSquared(Qt));if(e)for(let n=0,r=e.length;n<r;n++){let a=e[n],l=this.morphTargetsRelative;for(let f=0,_=a.count;f<_;f++)Qt.fromBufferAttribute(a,f),l&&(on.fromBufferAttribute(t,f),Qt.add(on)),s=Math.max(s,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,n=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new jt(new Float32Array(4*i.count),4));let r=this.getAttribute("tangent"),a=[],l=[];for(let b=0;b<i.count;b++)a[b]=new J,l[b]=new J;let f=new J,_=new J,c=new J,o=new te,u=new te,p=new te,d=new J,m=new J;function h(b,S,T){f.fromBufferAttribute(i,b),_.fromBufferAttribute(i,S),c.fromBufferAttribute(i,T),o.fromBufferAttribute(n,b),u.fromBufferAttribute(n,S),p.fromBufferAttribute(n,T),_.sub(f),c.sub(f),u.sub(o),p.sub(o);let R=1/(u.x*p.y-p.x*u.y);isFinite(R)&&(d.copy(_).multiplyScalar(p.y).addScaledVector(c,-u.y).multiplyScalar(R),m.copy(c).multiplyScalar(u.x).addScaledVector(_,-p.x).multiplyScalar(R),a[b].add(d),a[S].add(d),a[T].add(d),l[b].add(m),l[S].add(m),l[T].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:t.count}]);for(let b=0,S=g.length;b<S;++b){let T=g[b],R=T.start,A=T.count;for(let C=R,P=R+A;C<P;C+=3)h(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let v=new J,x=new J,y=new J,M=new J;function w(b){y.fromBufferAttribute(s,b),M.copy(y);let S=a[b];v.copy(S),v.sub(y.multiplyScalar(y.dot(S))).normalize(),x.crossVectors(M,S);let R=x.dot(l[b])<0?-1:1;r.setXYZW(b,v.x,v.y,v.z,R)}for(let b=0,S=g.length;b<S;++b){let T=g[b],R=T.start,A=T.count;for(let C=R,P=R+A;C<P;C+=3)w(t.getX(C+0)),w(t.getX(C+1)),w(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new jt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let o=0,u=i.count;o<u;o++)i.setXYZ(o,0,0,0);let s=new J,n=new J,r=new J,a=new J,l=new J,f=new J,_=new J,c=new J;if(t)for(let o=0,u=t.count;o<u;o+=3){let p=t.getX(o+0),d=t.getX(o+1),m=t.getX(o+2);s.fromBufferAttribute(e,p),n.fromBufferAttribute(e,d),r.fromBufferAttribute(e,m),_.subVectors(r,n),c.subVectors(s,n),_.cross(c),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,d),f.fromBufferAttribute(i,m),a.add(_),l.add(_),f.add(_),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(d,l.x,l.y,l.z),i.setXYZ(m,f.x,f.y,f.z)}else for(let o=0,u=e.count;o<u;o+=3)s.fromBufferAttribute(e,o+0),n.fromBufferAttribute(e,o+1),r.fromBufferAttribute(e,o+2),_.subVectors(r,n),c.subVectors(s,n),_.cross(c),i.setXYZ(o+0,_.x,_.y,_.z),i.setXYZ(o+1,_.x,_.y,_.z),i.setXYZ(o+2,_.x,_.y,_.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qt.fromBufferAttribute(t,e),Qt.normalize(),t.setXYZ(e,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function t(a,l){let f=a.array,_=a.itemSize,c=a.normalized,o=new f.constructor(l.length*_),u=0,p=0;for(let d=0,m=l.length;d<m;d++){a.isInterleavedBufferAttribute?u=l[d]*a.data.stride+a.offset:u=l[d]*_;for(let h=0;h<_;h++)o[p++]=f[u++]}return new jt(o,_,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new E,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],f=t(l,i);e.setAttribute(a,f)}let n=this.morphAttributes;for(let a in n){let l=[],f=n[a];for(let _=0,c=f.length;_<c;_++){let o=f[_],u=t(o,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,l=r.length;a<l;a++){let f=r[a];e.addGroup(f.start,f.count,f.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let f in l)l[f]!==void 0&&(t[f]=l[f]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let f=i[l];t.data.attributes[l]=f.toJSON(t.data)}let s={},n=!1;for(let l in this.morphAttributes){let f=this.morphAttributes[l],_=[];for(let c=0,o=f.length;c<o;c++){let u=f[c];_.push(u.toJSON(t.data))}_.length>0&&(s[l]=_,n=!0)}n&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let f in s){let _=s[f];this.setAttribute(f,_.clone(e))}let n=t.morphAttributes;for(let f in n){let _=[],c=n[f];for(let o=0,u=c.length;o<u;o++)_.push(c[o].clone(e));this.morphAttributes[f]=_}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let f=0,_=r.length;f<_;f++){let c=r[f];this.addGroup(c.start,c.count,c.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gs=new ve,Ve=new Fi,Wn=new dn,Ws=new J,Xn=new J,qn=new J,Yn=new J,Ii=new J,Zn=new J,Xs=new J,$n=new J,Ae=class extends Fe{constructor(t=new xe,e=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,r=s.length;n<r;n++){let a=s[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=n}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,n=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(n&&a){Zn.set(0,0,0);for(let l=0,f=n.length;l<f;l++){let _=a[l],c=n[l];_!==0&&(Ii.fromBufferAttribute(c,t),r?Zn.addScaledVector(Ii,_):Zn.addScaledVector(Ii.sub(e),_))}e.add(Zn)}return e}raycast(t,e){let i=this.geometry,s=this.material,n=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wn.copy(i.boundingSphere),Wn.applyMatrix4(n),Ve.copy(t.ray).recast(t.near),!(Wn.containsPoint(Ve.origin)===!1&&(Ve.intersectSphere(Wn,Ws)===null||Ve.origin.distanceToSquared(Ws)>(t.far-t.near)**2))&&(Gs.copy(n).invert(),Ve.copy(t.ray).applyMatrix4(Gs),!(i.boundingBox!==null&&Ve.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ve)))}_computeIntersections(t,e,i){let s,n=this.geometry,r=this.material,a=n.index,l=n.attributes.position,f=n.attributes.uv,_=n.attributes.uv1,c=n.attributes.normal,o=n.groups,u=n.drawRange;if(a!==null)if(Array.isArray(r))for(let p=0,d=o.length;p<d;p++){let m=o[p],h=r[m.materialIndex],g=Math.max(m.start,u.start),v=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let x=g,y=v;x<y;x+=3){let M=a.getX(x),w=a.getX(x+1),b=a.getX(x+2);s=Jn(this,h,t,i,f,_,c,M,w,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),d=Math.min(a.count,u.start+u.count);for(let m=p,h=d;m<h;m+=3){let g=a.getX(m),v=a.getX(m+1),x=a.getX(m+2);s=Jn(this,r,t,i,f,_,c,g,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let p=0,d=o.length;p<d;p++){let m=o[p],h=r[m.materialIndex],g=Math.max(m.start,u.start),v=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let x=g,y=v;x<y;x+=3){let M=x,w=x+1,b=x+2;s=Jn(this,h,t,i,f,_,c,M,w,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),d=Math.min(l.count,u.start+u.count);for(let m=p,h=d;m<h;m+=3){let g=m,v=m+1,x=m+2;s=Jn(this,r,t,i,f,_,c,g,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Pr(E,t,e,i,s,n,r,a){let l;if(t.side===Zs?l=i.intersectTriangle(r,n,s,!0,a):l=i.intersectTriangle(s,n,r,t.side===Sn,a),l===null)return null;$n.copy(a),$n.applyMatrix4(E.matrixWorld);let f=e.ray.origin.distanceTo($n);return f<e.near||f>e.far?null:{distance:f,point:$n.clone(),object:E}}function Jn(E,t,e,i,s,n,r,a,l,f){E.getVertexPosition(a,Xn),E.getVertexPosition(l,qn),E.getVertexPosition(f,Yn);let _=Pr(E,t,e,i,Xn,qn,Yn,Xs);if(_){let c=new J;We.getBarycoord(Xs,Xn,qn,Yn,c),s&&(_.uv=We.getInterpolatedAttribute(s,a,l,f,c,new te)),n&&(_.uv1=We.getInterpolatedAttribute(n,a,l,f,c,new te)),r&&(_.normal=We.getInterpolatedAttribute(r,a,l,f,c,new J),_.normal.dot(i.direction)>0&&_.normal.multiplyScalar(-1));let o={a,b:l,c:f,normal:new J,materialIndex:0};We.getNormal(Xn,qn,Yn,o.normal),_.face=o,_.barycoord=c}return _}function kr(E){let t={};for(let e in E){t[e]={};for(let i in E[e]){let s=E[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function se(E){let t={};for(let e=0;e<E.length;e++){let i=kr(E[e]);for(let s in i)t[s]=i[s]}return t}var Ir=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lr=`#ifdef USE_ALPHAHASH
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
#endif`,Dr=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ur=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nr=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fr=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Br=`#ifdef USE_AOMAP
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
#endif`,zr=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Or=`#ifdef USE_BATCHING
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
#endif`,Hr=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vr=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gr=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wr=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xr=`#ifdef USE_IRIDESCENCE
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
#endif`,qr=`#ifdef USE_BUMPMAP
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
#endif`,Yr=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$r=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jr=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jr=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kr=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qr=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ta=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ea=`#define PI 3.141592653589793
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
} // validated`,na=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ia=`vec3 transformedNormal = objectNormal;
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
#endif`,sa=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ra=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,aa=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oa=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,la="gl_FragColor = linearToOutputTexel( gl_FragColor );",ca=`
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
}`,ha=`#ifdef USE_ENVMAP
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
#endif`,ua=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fa=`#ifdef USE_ENVMAP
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
#endif`,da=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pa=`#ifdef USE_ENVMAP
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
#endif`,ma=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ga=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_a=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,va=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xa=`#ifdef USE_GRADIENTMAP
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
}`,ya=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ma=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ba=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wa=`uniform bool receiveShadow;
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
#endif`,Sa=`#ifdef USE_ENVMAP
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
#endif`,Ta=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ea=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Aa=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ra=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ca=`PhysicalMaterial material;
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
#endif`,Pa=`struct PhysicalMaterial {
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
}`,ka=`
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
#endif`,Ia=`#if defined( RE_IndirectDiffuse )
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
#endif`,La=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Da=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ua=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Na=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fa=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ba=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,za=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Oa=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ha=`#if defined( USE_POINTS_UV )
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
#endif`,Va=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ga=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wa=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xa=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qa=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ya=`#ifdef USE_MORPHTARGETS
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
#endif`,Za=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$a=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ja=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ja=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ka=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qa=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,to=`#ifdef USE_NORMALMAP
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
#endif`,eo=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,no=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,io=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,so=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ro=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ao=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,oo=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lo=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,co=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ho=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uo=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fo=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,po=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mo=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,go=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_o=`float getShadowMask() {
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
}`,vo=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xo=`#ifdef USE_SKINNING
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
#endif`,yo=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mo=`#ifdef USE_SKINNING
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
#endif`,bo=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wo=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,So=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,To=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Eo=`#ifdef USE_TRANSMISSION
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
#endif`,Ao=`#ifdef USE_TRANSMISSION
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
#endif`,Ro=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Co=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Po=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ko=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Io=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lo=`uniform sampler2D t2D;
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
}`,Do=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uo=`#ifdef ENVMAP_TYPE_CUBE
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
}`,No=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fo=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bo=`#include <common>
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
}`,zo=`#if DEPTH_PACKING == 3200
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
}`,Oo=`#define DISTANCE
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
}`,Ho=`#define DISTANCE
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
}`,Vo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Go=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wo=`uniform float scale;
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
}`,Xo=`uniform vec3 diffuse;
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
}`,qo=`#include <common>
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
}`,Yo=`uniform vec3 diffuse;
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
}`,Zo=`#define LAMBERT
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
}`,$o=`#define LAMBERT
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
}`,Jo=`#define MATCAP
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
}`,jo=`#define MATCAP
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
}`,Ko=`#define NORMAL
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
}`,Qo=`#define NORMAL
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
}`,tl=`#define PHONG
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
}`,el=`#define PHONG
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
}`,nl=`#define STANDARD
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
}`,il=`#define STANDARD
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
}`,sl=`#define TOON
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
}`,rl=`#define TOON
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
}`,al=`uniform float size;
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
}`,ol=`uniform vec3 diffuse;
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
}`,ll=`#include <common>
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
}`,cl=`uniform vec3 color;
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
}`,hl=`uniform float rotation;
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
}`,ul=`uniform vec3 diffuse;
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
}`,It={alphahash_fragment:Ir,alphahash_pars_fragment:Lr,alphamap_fragment:Dr,alphamap_pars_fragment:Ur,alphatest_fragment:Nr,alphatest_pars_fragment:Fr,aomap_fragment:Br,aomap_pars_fragment:zr,batching_pars_vertex:Or,batching_vertex:Hr,begin_vertex:Vr,beginnormal_vertex:Gr,bsdfs:Wr,iridescence_fragment:Xr,bumpmap_pars_fragment:qr,clipping_planes_fragment:Yr,clipping_planes_pars_fragment:Zr,clipping_planes_pars_vertex:$r,clipping_planes_vertex:Jr,color_fragment:jr,color_pars_fragment:Kr,color_pars_vertex:Qr,color_vertex:ta,common:ea,cube_uv_reflection_fragment:na,defaultnormal_vertex:ia,displacementmap_pars_vertex:sa,displacementmap_vertex:ra,emissivemap_fragment:aa,emissivemap_pars_fragment:oa,colorspace_fragment:la,colorspace_pars_fragment:ca,envmap_fragment:ha,envmap_common_pars_fragment:ua,envmap_pars_fragment:fa,envmap_pars_vertex:da,envmap_physical_pars_fragment:Sa,envmap_vertex:pa,fog_vertex:ma,fog_pars_vertex:ga,fog_fragment:_a,fog_pars_fragment:va,gradientmap_pars_fragment:xa,lightmap_pars_fragment:ya,lights_lambert_fragment:Ma,lights_lambert_pars_fragment:ba,lights_pars_begin:wa,lights_toon_fragment:Ta,lights_toon_pars_fragment:Ea,lights_phong_fragment:Aa,lights_phong_pars_fragment:Ra,lights_physical_fragment:Ca,lights_physical_pars_fragment:Pa,lights_fragment_begin:ka,lights_fragment_maps:Ia,lights_fragment_end:La,logdepthbuf_fragment:Da,logdepthbuf_pars_fragment:Ua,logdepthbuf_pars_vertex:Na,logdepthbuf_vertex:Fa,map_fragment:Ba,map_pars_fragment:za,map_particle_fragment:Oa,map_particle_pars_fragment:Ha,metalnessmap_fragment:Va,metalnessmap_pars_fragment:Ga,morphinstance_vertex:Wa,morphcolor_vertex:Xa,morphnormal_vertex:qa,morphtarget_pars_vertex:Ya,morphtarget_vertex:Za,normal_fragment_begin:$a,normal_fragment_maps:Ja,normal_pars_fragment:ja,normal_pars_vertex:Ka,normal_vertex:Qa,normalmap_pars_fragment:to,clearcoat_normal_fragment_begin:eo,clearcoat_normal_fragment_maps:no,clearcoat_pars_fragment:io,iridescence_pars_fragment:so,opaque_fragment:ro,packing:ao,premultiplied_alpha_fragment:oo,project_vertex:lo,dithering_fragment:co,dithering_pars_fragment:ho,roughnessmap_fragment:uo,roughnessmap_pars_fragment:fo,shadowmap_pars_fragment:po,shadowmap_pars_vertex:mo,shadowmap_vertex:go,shadowmask_pars_fragment:_o,skinbase_vertex:vo,skinning_pars_vertex:xo,skinning_vertex:yo,skinnormal_vertex:Mo,specularmap_fragment:bo,specularmap_pars_fragment:wo,tonemapping_fragment:So,tonemapping_pars_fragment:To,transmission_fragment:Eo,transmission_pars_fragment:Ao,uv_pars_fragment:Ro,uv_pars_vertex:Co,uv_vertex:Po,worldpos_vertex:ko,background_vert:Io,background_frag:Lo,backgroundCube_vert:Do,backgroundCube_frag:Uo,cube_vert:No,cube_frag:Fo,depth_vert:Bo,depth_frag:zo,distanceRGBA_vert:Oo,distanceRGBA_frag:Ho,equirect_vert:Vo,equirect_frag:Go,linedashed_vert:Wo,linedashed_frag:Xo,meshbasic_vert:qo,meshbasic_frag:Yo,meshlambert_vert:Zo,meshlambert_frag:$o,meshmatcap_vert:Jo,meshmatcap_frag:jo,meshnormal_vert:Ko,meshnormal_frag:Qo,meshphong_vert:tl,meshphong_frag:el,meshphysical_vert:nl,meshphysical_frag:il,meshtoon_vert:sl,meshtoon_frag:rl,points_vert:al,points_frag:ol,shadow_vert:ll,shadow_frag:cl,sprite_vert:hl,sprite_frag:ul},ut={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},qs={basic:{uniforms:se([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:It.meshbasic_vert,fragmentShader:It.meshbasic_frag},lambert:{uniforms:se([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Ft(0)}}]),vertexShader:It.meshlambert_vert,fragmentShader:It.meshlambert_frag},phong:{uniforms:se([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:It.meshphong_vert,fragmentShader:It.meshphong_frag},standard:{uniforms:se([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag},toon:{uniforms:se([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Ft(0)}}]),vertexShader:It.meshtoon_vert,fragmentShader:It.meshtoon_frag},matcap:{uniforms:se([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:It.meshmatcap_vert,fragmentShader:It.meshmatcap_frag},points:{uniforms:se([ut.points,ut.fog]),vertexShader:It.points_vert,fragmentShader:It.points_frag},dashed:{uniforms:se([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:It.linedashed_vert,fragmentShader:It.linedashed_frag},depth:{uniforms:se([ut.common,ut.displacementmap]),vertexShader:It.depth_vert,fragmentShader:It.depth_frag},normal:{uniforms:se([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:It.meshnormal_vert,fragmentShader:It.meshnormal_frag},sprite:{uniforms:se([ut.sprite,ut.fog]),vertexShader:It.sprite_vert,fragmentShader:It.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:It.background_vert,fragmentShader:It.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:It.backgroundCube_vert,fragmentShader:It.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:It.cube_vert,fragmentShader:It.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:It.equirect_vert,fragmentShader:It.equirect_frag},distanceRGBA:{uniforms:se([ut.common,ut.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:It.distanceRGBA_vert,fragmentShader:It.distanceRGBA_frag},shadow:{uniforms:se([ut.lights,ut.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:It.shadow_vert,fragmentShader:It.shadow_frag}};qs.physical={uniforms:se([qs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:It.meshphysical_vert,fragmentShader:It.meshphysical_frag};var Ge=(1+Math.sqrt(5))/2,ln=1/Ge,Ul=[new J(-Ge,ln,0),new J(Ge,ln,0),new J(-ln,0,Ge),new J(ln,0,Ge),new J(0,Ge,-ln),new J(0,Ge,ln),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)];var Nl=new Float32Array(16),Fl=new Float32Array(9),Bl=new Float32Array(4);var zl={[ps]:ms,[gs]:xs,[_s]:ys,[Kn]:vs,[ms]:ps,[xs]:gs,[ys]:_s,[vs]:Kn};var An=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ni=class extends fn{constructor(t,e,i,s,n,r,a,l,f){super(t,e,i,s,n,r,a,l,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var mn=class extends ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ft(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pr,this.normalScale=new te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function jn(E,t,e){return!E||!e&&E.constructor===t?E:typeof t.BYTES_PER_ELEMENT=="number"?new t(E):Array.prototype.slice.call(E)}function fl(E){return ArrayBuffer.isView(E)&&!(E instanceof DataView)}var gn=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],n=e[i-1];t:{e:{let r;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<n)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(n=s,s=e[++i],t<s)break e}r=e.length;break n}if(!(t>=n)){let a=e[1];t<a&&(i=2,n=a);for(let l=i-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=n,n=e[--i-1],t>=n)break e}r=i,i=0;break n}break t}for(;i<r;){let a=i+r>>>1;t<e[a]?r=a:i=a+1}if(s=e[i],n=e[i-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,n,s)}return this.interpolate_(i,n,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,n=t*s;for(let r=0;r!==s;++r)e[r]=i[n+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hi=class extends gn{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bs,endingEnd:bs}}intervalChanged_(t,e,i){let s=this.parameterPositions,n=t-2,r=t+1,a=s[n],l=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case ws:n=t,a=2*e-i;break;case Ss:n=s.length-2,a=e+s[n]-s[n+1];break;default:n=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ws:r=t,l=2*i-e;break;case Ss:r=1,l=i+s[1]-s[0];break;default:r=t-1,l=e}let f=(i-e)*.5,_=this.valueSize;this._weightPrev=f/(e-a),this._weightNext=f/(l-i),this._offsetPrev=n*_,this._offsetNext=r*_}interpolate_(t,e,i,s){let n=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,f=l-a,_=this._offsetPrev,c=this._offsetNext,o=this._weightPrev,u=this._weightNext,p=(i-e)/(s-e),d=p*p,m=d*p,h=-o*m+2*o*d-o*p,g=(1+o)*m+(-1.5-2*o)*d+(-.5+o)*p+1,v=(-1-u)*m+(1.5+u)*d+.5*p,x=u*m-u*d;for(let y=0;y!==a;++y)n[y]=h*r[_+y]+g*r[f+y]+v*r[l+y]+x*r[c+y];return n}},Vi=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let n=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=t*a,f=l-a,_=(i-e)/(s-e),c=1-_;for(let o=0;o!==a;++o)n[o]=r[f+o]*c+r[l+o]*_;return n}},Gi=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ge=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jn(e,this.TimeBufferType),this.values=jn(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:jn(t.times,Array),values:jn(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Gi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Hi(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ti:e=this.InterpolantFactoryMethodDiscrete;break;case Li:e=this.InterpolantFactoryMethodLinear;break;case ui:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ti;case this.InterpolantFactoryMethodLinear:return Li;case this.InterpolantFactoryMethodSmooth:return ui}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,n=0,r=s-1;for(;n!==s&&i[n]<t;)++n;for(;r!==-1&&i[r]>e;)--r;if(++r,n!==0||r!==s){n>=r&&(r=Math.max(r,1),n=r-1);let a=this.getValueSize();this.times=i.slice(n,r),this.values=this.values.slice(n*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,n=i.length;n===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==n;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,r),t=!1;break}r=l}if(s!==void 0&&fl(s))for(let a=0,l=s.length;a!==l;++a){let f=s[a];if(isNaN(f)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,f),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ui,n=t.length-1,r=1;for(let a=1;a<n;++a){let l=!1,f=t[a],_=t[a+1];if(f!==_&&(a!==1||f!==t[0]))if(s)l=!0;else{let c=a*i,o=c-i,u=c+i;for(let p=0;p!==i;++p){let d=e[c+p];if(d!==e[o+p]||d!==e[u+p]){l=!0;break}}}if(l){if(a!==r){t[r]=t[a];let c=a*i,o=r*i;for(let u=0;u!==i;++u)e[o+u]=e[c+u]}++r}}if(n>0){t[r]=t[n];for(let a=n*i,l=r*i,f=0;f!==i;++f)e[l+f]=e[a+f];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ge.prototype.TimeBufferType=Float32Array;ge.prototype.ValueBufferType=Float32Array;ge.prototype.DefaultInterpolation=Li;var qe=class extends ge{constructor(t,e,i){super(t,e,i)}};qe.prototype.ValueTypeName="bool";qe.prototype.ValueBufferType=Array;qe.prototype.DefaultInterpolation=ti;qe.prototype.InterpolantFactoryMethodLinear=void 0;qe.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends ge{};Wi.prototype.ValueTypeName="color";var Xi=class extends ge{};Xi.prototype.ValueTypeName="number";var qi=class extends gn{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let n=this.resultBuffer,r=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),f=t*a;for(let _=f+a;f!==_;f+=4)Ne.slerpFlat(n,0,r,f-a,r,f,l);return n}},ii=class extends ge{InterpolantFactoryMethodLinear(t){return new qi(this.times,this.values,this.getValueSize(),t)}};ii.prototype.ValueTypeName="quaternion";ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Ye=class extends ge{constructor(t,e,i){super(t,e,i)}};Ye.prototype.ValueTypeName="string";Ye.prototype.ValueBufferType=Array;Ye.prototype.DefaultInterpolation=ti;Ye.prototype.InterpolantFactoryMethodLinear=void 0;Ye.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends ge{};Yi.prototype.ValueTypeName="vector";var Zi=class{constructor(t,e,i){let s=this,n=!1,r=0,a=0,l,f=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(_){a++,n===!1&&s.onStart!==void 0&&s.onStart(_,r,a),n=!0},this.itemEnd=function(_){r++,s.onProgress!==void 0&&s.onProgress(_,r,a),r===a&&(n=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(_){s.onError!==void 0&&s.onError(_)},this.resolveURL=function(_){return l?l(_):_},this.setURLModifier=function(_){return l=_,this},this.addHandler=function(_,c){return f.push(_,c),this},this.removeHandler=function(_){let c=f.indexOf(_);return c!==-1&&f.splice(c,2),this},this.getHandler=function(_){for(let c=0,o=f.length;c<o;c+=2){let u=f[c],p=f[c+1];if(u.global&&(u.lastIndex=0),u.test(_))return p}return null}}},dl=new Zi,$i=class{constructor(t){this.manager=t!==void 0?t:dl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,n){i.load(t,s,e,n)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};$i.DEFAULT_MATERIAL_NAME="__DEFAULT";var es="\\[\\]\\.:\\/",pl=new RegExp("["+es+"]","g"),ns="[^"+es+"]",ml="[^"+es.replace("\\.","")+"]",gl=/((?:WC+[\/:])*)/.source.replace("WC",ns),_l=/(WCOD+)?/.source.replace("WCOD",ml),vl=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ns),xl=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ns),yl=new RegExp("^"+gl+_l+vl+xl+"$"),Ml=["material","materials","bones","map"],Ji=class{constructor(t,e,i){let s=i||$t.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,n=i.length;s!==n;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},$t=class E{constructor(t,e,i){this.path=e,this.parsedPath=i||E.parseTrackName(e),this.node=E.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new E.Composite(t,e,i):new E(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pl,"")}static parseTrackName(t){let e=yl.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let n=i.nodeName.substring(s+1);Ml.indexOf(n)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=n)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(n){for(let r=0;r<n.length;r++){let a=n[r];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,n=i.length;s!==n;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,n=e.propertyIndex;if(t||(t=E.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let f=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let _=0;_<t.length;_++)if(t[_].name===f){f=_;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(f!==void 0){if(t[f]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[f]}}let r=t[s];if(r===void 0){let f=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=n}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=Ji;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ol=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ys}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ys);var Hl={2026:{mass:800,cgH:.28,frontW:.45,izz:1150,powerICE:4e5,powerERS:35e4,ersFadeFrom:290/3.6,ersFadeTo:345/3.6,rpmIdle:4200,rpmMax:12e3,rpmLimit:12400,rpmLaunch:8500,cyl:6,gearsKmh:[98,132,166,200,236,272,310,352],shiftTime:.035,claZ:4.3,cdaZ:1.26,claX:2.7,cdaX:.82,aeroFront:.4,mu:1.95,brakeTq:9e3,brakeFront:.56,engBrake:.14,turboLag:.06,mode:"active",steerLock:.36,lineGrip:.78},2010:{mass:620,cgH:.28,frontW:.46,izz:1050,powerICE:56e4,powerERS:0,ersFadeFrom:999,ersFadeTo:1e3,rpmIdle:5e3,rpmMax:18e3,rpmLimit:18300,rpmLaunch:11500,cyl:8,gearsKmh:[118,157,194,229,261,291,321],shiftTime:.03,claZ:4.1,cdaZ:1.22,claX:4.1,cdaX:1.22,aeroFront:.41,mu:1.95,brakeTq:9e3,brakeFront:.57,engBrake:.14,turboLag:.02,mode:"none",steerLock:.36,lineGrip:.78},2006:{mass:605,cgH:.29,frontW:.46,izz:1020,powerICE:565e3,powerERS:0,ersFadeFrom:999,ersFadeTo:1e3,rpmIdle:5e3,rpmMax:19e3,rpmLimit:19300,rpmLaunch:12e3,cyl:8,gearsKmh:[116,155,191,226,258,288,318],shiftTime:.035,claZ:3.8,cdaZ:1.2,claX:3.8,cdaX:1.2,aeroFront:.41,mu:1.8,brakeTq:8800,brakeFront:.58,engBrake:.14,turboLag:.02,mode:"none",steerLock:.37,lineGrip:.75}};var er=22;function bl(E){return function(){E|=0,E=E+1831565813|0;let t=Math.imul(E^E>>>15,1|E);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function F(E,t,e=0){let i=Math.imul(E|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,2147483647);return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967296}var wl=.5*(Math.sqrt(3)-1),Cn=(3-Math.sqrt(3))/6,is=new Int8Array([1,-1,1,-1,1,-1,0,0]),ss=new Int8Array([1,1,-1,-1,0,0,1,-1]),_n=class{constructor(t){let e=bl(t*9973+17),i=new Uint8Array(256);for(let s=0;s<256;s++)i[s]=s;for(let s=255;s>0;s--){let n=e()*(s+1)|0,r=i[s];i[s]=i[n],i[n]=r}this.perm=new Uint8Array(512);for(let s=0;s<512;s++)this.perm[s]=i[s&255]}n2(t,e){let i=this.perm,s=(t+e)*wl,n=Math.floor(t+s),r=Math.floor(e+s),a=(n+r)*Cn,l=t-(n-a),f=e-(r-a),_=l>f?1:0,c=l>f?0:1,o=l-_+Cn,u=f-c+Cn,p=l-1+2*Cn,d=f-1+2*Cn,m=n&255,h=r&255,g=0,v,x;return v=.5-l*l-f*f,v>0&&(x=i[m+i[h]]&7,v*=v,g+=v*v*(is[x]*l+ss[x]*f)),v=.5-o*o-u*u,v>0&&(x=i[m+_+i[h+c]]&7,v*=v,g+=v*v*(is[x]*o+ss[x]*u)),v=.5-p*p-d*d,v>0&&(x=i[m+1+i[h+1]]&7,v*=v,g+=v*v*(is[x]*p+ss[x]*d)),70*g}fbm(t,e,i=4,s=2,n=.5){let r=1,a=1,l=0,f=0;for(let _=0;_<i;_++)l+=r*this.n2(t*a,e*a),f+=r,r*=n,a*=s;return l/f}ridge(t,e,i=4){let s=1,n=1,r=0,a=0;for(let l=0;l<i;l++){let f=1-Math.abs(this.n2(t*n,e*n));r+=s*f*f,a+=s,s*=.5,n*=2}return r/a}},tt=(E,t,e)=>{let i=Math.min(1,Math.max(0,(e-E)/(t-E)));return i*i*(3-2*i)},at=(E,t,e)=>E+(t-E)*e,pt=(E,t,e)=>E<t?t:E>e?e:E;var Yt={uFogSun:{value:new J(0,1,0)},uFogSunCol:{value:new Ft(16777215)},uFogBase:{value:60},uCaus:{value:0},uCausT:{value:0},uCausTop:{value:0},uFogHazeCol:{value:new Ft(14215935)},uFogHazeAmt:{value:.36},uCaveCaus:{value:0},uCaveWaterY:{value:60},uRtxTime:{value:0},uRtxActive:{value:1},uRtxSunWarm:{value:new Ft(1.12,1.03,.91)},uRtxSkyBounce:{value:new Ft(.76,.91,1.18)},uRtxGroundBounce:{value:new Ft(.08,.07,.05)},uRtxEmissive:{value:1.28},uRtxSpecBoost:{value:.68},uRtxRoadSheen:{value:.34},uShadowCenter:{value:new J(0,0,0)},uShadowRadius:{value:168},uShadowFarAmt:{value:1},uValleyMist:{value:0},uValleyMistCol:{value:new Ft(13427967)}},Be=It;Be.fog_pars_vertex=`#ifdef USE_FOG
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
  uniform float uValleyMist; uniform vec3 uValleyMistCol;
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
  // Subtle sunlit valley mist cradling low river basins & alpine passes while peaks stay crystal clear
  if (uValleyMist > 0.001 && uCaus < 0.001) {
    float vLow = exp(-max(vFogW.y - (uFogBase - 4.0), 0.0) * 0.048);
    float vDist = smoothstep(52.0, 265.0, fd);
    float vAmt = clamp(vLow * vDist * uValleyMist, 0.0, 0.56);
    vec3 vCol = uValleyMistCol + uFogSunCol * (s4 * 0.24 + 0.04);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, vCol, vAmt);
  }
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
		#endif`));function El(E){E.uniforms.uFogSun=Yt.uFogSun,E.uniforms.uFogSunCol=Yt.uFogSunCol,E.uniforms.uFogBase=Yt.uFogBase,E.uniforms.uFogHazeCol=Yt.uFogHazeCol,E.uniforms.uFogHazeAmt=Yt.uFogHazeAmt,E.uniforms.uCaus=Yt.uCaus,E.uniforms.uCausT=Yt.uCausT,E.uniforms.uCausTop=Yt.uCausTop,E.uniforms.uCaveCaus=Yt.uCaveCaus,E.uniforms.uCaveWaterY=Yt.uCaveWaterY,E.uniforms.uRtxTime=Yt.uRtxTime,E.uniforms.uRtxActive=Yt.uRtxActive,E.uniforms.uRtxSunWarm=Yt.uRtxSunWarm,E.uniforms.uRtxSkyBounce=Yt.uRtxSkyBounce,E.uniforms.uRtxGroundBounce=Yt.uRtxGroundBounce,E.uniforms.uRtxEmissive=Yt.uRtxEmissive,E.uniforms.uRtxSpecBoost=Yt.uRtxSpecBoost,E.uniforms.uRtxRoadSheen=Yt.uRtxRoadSheen,E.uniforms.uShadowCenter=Yt.uShadowCenter,E.uniforms.uShadowRadius=Yt.uShadowRadius,E.uniforms.uShadowFarAmt=Yt.uShadowFarAmt,E.uniforms.uValleyMist=Yt.uValleyMist,E.uniforms.uValleyMistCol=Yt.uValleyMistCol}function ai(E,t){let e=E.onBeforeCompile,i=!!(E.isMeshStandardMaterial||E.isMeshPhysicalMaterial),s=i||!!E.isMeshLambertMaterial,n=i&&!!E.map;E.onBeforeCompile=(a,l)=>{if(t?t(a,l):e&&e.call(E,a,l),El(a),s&&a.fragmentShader.includes("#include <aomap_fragment>")){let f=a.fragmentShader.includes("vWN"),_=n&&!f;a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
        #define RTX_FAR_SHADOW 1
        uniform float uRtxTime, uRtxActive, uRtxEmissive, uRtxSpecBoost, uRtxRoadSheen;
        uniform vec3 uRtxSunWarm, uRtxSkyBounce, uRtxGroundBounce;
        uniform vec3 uShadowCenter;
        uniform float uShadowRadius, uShadowFarAmt;`);let u=i?`#include <aomap_fragment>
        if (uRtxActive > 0.5) {${f?`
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
          reflectedLight.indirectSpecular += uRtxSkyBounce * (0.052 * fres * gloss2 * uRtxSpecBoost);${_?`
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
        }`;a.fragmentShader=a.fragmentShader.replace("#include <aomap_fragment>",u)}};let r=E.customProgramCacheKey;return E.customProgramCacheKey=()=>(r?r.call(E):"")+(n?"|rtxfog4r":"|rtxfog4"),E}var oc=`varying vec3 vW;
varying vec2 vDepthUv;
${It.fog_pars_vertex}
void main() {
  vec3 transformed = position;
  vDepthUv = uv;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vec4 mvPosition = viewMatrix * w;
  gl_Position = projectionMatrix * mvPosition;
${It.fog_vertex}
}`,lc=`uniform float uTime, cover, uWaterCave, uWaterGlow, uWaterClarity, uWaterFoam, uWaterAurora, uWaterSunset;
uniform vec3 zen, hor, sunDir, sunCol, deep, uWaterMid, uWaterShallow;
varying vec3 vW;
varying vec2 vDepthUv;
${It.common}
${It.fog_pars_fragment}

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
  // Fine capillary surface detail (attenuates cleanly before sub-pixel aliasing; 6th harmonic only close-up)
  float a5 = p.x * 1.52 + p.y * 1.14 + t * 2.15;

  float w1 = 0.088 * swellFade * calm;
  float w2 = 0.068 * swellFade * calm;
  float w3 = 0.046 * midFade * calm;
  float w4 = 0.034 * midFade * calm;
  float w5 = 0.022 * fineFade * calm;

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
  if (dist < 65.0) {
    float a6 = p.x * -1.34 + p.y * 1.76 - t * 1.92;
    float w6 = 0.015 * fineFade * calm;
    float c6 = cos(a6);
    h += sin(a6) * w6;
    grad += vec2(c6 * -1.34 * w6, c6 * 1.76 * w6);
  }
}

vec3 skyReflect(vec3 R, vec3 sd) {
  float y = max(R.y, 0.0);
  vec3 c = mix(hor, zen, sqrt(clamp(y, 0.0, 1.0)));
  float horGlow = exp(-y * 7.5);
  float mu = max(dot(R, sd), 0.0);
  float m2 = mu * mu;
  float m4 = m2 * m2;
  c = mix(c, hor * 1.14 + sunCol * 0.16 * (1.0 - uWaterCave), horGlow * 0.62);
  c += sunCol * (m4 * mu * 0.28 + m4 * m4 * 0.36) * (1.0 - uWaterCave);
  if (cover > 0.01 && uWaterCave < 0.5 && y > 0.015) {
    vec2 cp = R.xz / (y + 0.12) * 0.78 + cameraPosition.xz * 0.00034 + vec2(uTime * 0.0052, uTime * 0.0018);
    float cl = wNoise(cp * 1.45) * 0.64 + wNoise(cp * 3.1 + vec2(5.7, 2.3)) * 0.36;
    float dens = smoothstep(0.90 - cover * 0.58, 1.12 - cover * 0.46, cl) * smoothstep(0.015, 0.20, y);
    if (dens > 0.005) {
      float clSun = wNoise((cp + sd.xz * 0.08) * 1.45);
      float clLit = clamp(0.56 + (cl - clSun) * 2.8, 0.0, 1.0);
      vec3 cShade = mix(zen * 0.65 + hor * 0.35, vec3(0.76, 0.84, 0.96), 0.45);
      vec3 cBright = mix(vec3(0.98, 0.99, 1.02), vec3(1.10, 1.02, 0.94) + sunCol * 0.18, m2);
      c = mix(c, mix(cShade, cBright, clLit) * 1.06, dens * 0.84);
    }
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
${It.fog_fragment}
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

  // Refracted dancing caustics visible in clear shallow & mid water (boosted near riverbanks & shallows)
  if (dist < 185.0) {
    float shoreBoost = 1.0 + shoreEdge * 0.65;
    float cFade = (1.0 - smoothstep(110.0, 185.0, dist)) * (1.0 - depth01 * 0.70) * (1.0 - fres * 0.62);
    if (cFade > 0.005) {
      float caust = causNet(vW.xz * 0.34 + n.xz * 1.05 + vec2(uTime * 0.075, -uTime * 0.055));
      waterBody += mix(uWaterShallow, vec3(0.76, 1.0, 1.0), 0.48) * caust * cFade * shoreBoost * (0.32 + 0.38 * uWaterClarity);
    }
  }

  // Distance-stabilized dual-lobe warm solar glint + subtle sunlit crest diamond sparkle
  float rds = max(dot(R, sd), 0.0);
  float r2 = rds * rds;
  float r4 = r2 * r2;
  float r16 = r4 * r4;
  float r32 = r16 * r16;
  float r128 = r32 * r32 * r32 * r32;
  float glintFade = 1.0 / (1.0 + dist * 0.0072);
  float tightGlint = r128 * r128 * (10.5 * glintFade + 2.0);
  float broadGlint = r32 * (0.46 + 0.24 * (1.0 - glintFade)) + r16 * 0.12;
  float diamondSpark = 0.0;
  if (r32 > 0.002 && dist < 180.0) {
    float sparkWave = smoothstep(0.74, 0.98, sin(vW.x * 2.1 + uTime * 2.4) * cos(vW.z * 2.3 - uTime * 1.9));
    diamondSpark = r32 * sparkWave * (1.0 / (1.0 + dist * 0.018)) * 1.35;
  }
  vec3 specCol = sunCol * (tightGlint + broadGlint + diamondSpark) * (1.0 - uWaterCave * 0.74);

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

${It.fog_fragment}
}`;var cc={zen:{value:new Ft},hor:{value:new Ft},sunDir:{value:new J(0,1,0)},sunCol:{value:new Ft},cover:{value:.4},time:{value:0},night:{value:0},camPos:{value:new J},uAurora:{value:0},uShaftBoost:{value:1},uSunset:{value:0},uAtmoScatter:{value:0},uAtmoTint:{value:new Ft(13427455)},uCorona:{value:0},uSkyWisps:{value:0},uCloudTint:{value:new Ft(16775922)},uCloudShadow:{value:new Ft(8955084)},uLavaGlow:{value:0},uOceanSurface:{value:0},uCaveGlow:{value:0}};var ri={low:{key:"low",sparks:.35,smoke:.35,skids:.4,weather:.22},medium:{key:"medium",sparks:.6,smoke:.6,skids:.65,weather:.4},high:{key:"high",sparks:.85,smoke:.85,skids:.85,weather:.56},ultra:{key:"ultra",sparks:1,smoke:1,skids:1,weather:.72}},hc=[ri.low,ri.medium,ri.high,ri.ultra];var Al=new Float32Array(64);for(let E=0;E<64;E++)Al[E]=Math.sin(E/64*Math.PI*2);var Ze=(E,t,e)=>t+64<<16|e+128<<8|E+128;var ir={coast:[[.08,-1,56,"waterfall_cliff",1.05,0,.32],[.24,-1,52,"waterfall_cliff",.96,1,.58],[.42,-1,60,"waterfall_cliff",1.1,0,.74],[.64,-1,54,"waterfall_cliff",.92,1,.41],[.84,-1,58,"waterfall_cliff",1.04,0,.65],[.2,-1,118,"reef",.95,0,.25],[.35,-1,148,"reef",1.02,1,.61],[.5,-1,152,"reef",.9,0,.83]],jeddah:[[.03,1,44,"sculk_abyss_pillar",1.08,0,.72],[.09,-1,38,"sculk_outcrop",1.04,1,.35],[.15,1,46,"sculk_abyss_pillar",1.12,1,.84],[.21,-1,42,"sculk_outcrop",.96,0,.48],[.28,1,46,"lush_waterfall",1.1,0,.66],[.34,-1,36,"lush_grotto",1.05,1,.42],[.4,1,48,"lush_waterfall",1.02,1,.78],[.46,-1,38,"lush_grotto",.95,0,.29],[.53,1,46,"sculk_abyss_pillar",1.14,0,.91],[.6,-1,38,"sculk_outcrop",1.06,1,.54],[.67,1,48,"sculk_abyss_pillar",1.02,1,.63],[.73,-1,44,"lush_waterfall",1.12,0,.81],[.79,1,36,"lush_grotto",1.04,1,.37],[.85,-1,46,"lush_waterfall",.98,1,.59],[.91,1,44,"sculk_abyss_pillar",1.1,0,.77],[.96,-1,36,"sculk_outcrop",1,1,.24]],badlands:[[.05,1,58,"mesa_butte",1.12,0,.68],[.12,-1,54,"hoodoo",1.02,1,.44],[.19,1,56,"mesa_arch",1.06,0,.71],[.26,-1,64,"mesa_butte",1.15,1,.85],[.33,1,48,"fossil",.96,0,.33],[.41,-1,56,"hoodoo",1.08,0,.59],[.48,1,62,"mesa_butte",1.04,1,.42],[.56,-1,58,"mesa_arch",1.1,1,.77],[.63,1,54,"hoodoo",.94,0,.28],[.7,-1,66,"mesa_butte",1.14,0,.89],[.77,1,46,"fossil",1.02,1,.52],[.84,-1,56,"hoodoo",1.05,1,.64],[.91,1,60,"mesa_butte",1.08,0,.36],[.97,-1,52,"hoodoo",.98,0,.73]],plains:[[.06,1,52,"ancient_oak",1.12,0,.62],[.15,-1,48,"boulder_cairn",.94,1,.34],[.24,1,60,"ancient_oak",1.04,1,.79],[.34,-1,66,"limestone_arch",1.02,0,.51],[.44,1,54,"ancient_oak",1.1,0,.45],[.54,-1,50,"boulder_cairn",.9,1,.67],[.64,1,58,"ancient_oak",1.06,1,.28],[.73,-1,64,"waterfall_cliff",1,0,.73],[.82,1,52,"ancient_oak",1.14,0,.88],[.9,-1,48,"boulder_cairn",.96,0,.41],[.96,1,56,"ancient_oak",.98,1,.55]],arctic:[[.05,1,52,"frozen_pine_outcrop",1.05,0,.42],[.12,-1,62,"alpine_massif",1.1,1,.74],[.19,1,58,"glacial_ridge",1.04,0,.58],[.26,-1,48,"boulder_cairn",.96,1,.31],[.34,1,54,"frozen_pine_outcrop",1.12,1,.66],[.42,-1,64,"alpine_massif",1.06,0,.83],[.49,1,56,"glacial_ridge",.98,1,.47],[.57,-1,50,"frozen_pine_outcrop",1.02,0,.71],[.64,1,60,"iceberg",1.08,0,.39],[.72,-1,64,"alpine_massif",1.12,1,.62],[.79,1,52,"boulder_cairn",.94,0,.53],[.86,-1,58,"glacial_ridge",1.06,1,.88],[.92,1,50,"frozen_pine_outcrop",1.08,0,.25],[.97,-1,56,"rock_spire",1,1,.69]],suzuka:[[.05,1,50,"ancient_cherry",1.1,0,.56],[.12,-1,46,"cherry_pond",1.02,1,.38],[.19,1,54,"ancient_cherry",1.04,1,.72],[.27,-1,62,"waterfall_cliff",1.08,0,.64],[.34,1,50,"ancient_cherry",1.12,0,.43],[.42,-1,48,"cherry_pond",.98,0,.81],[.5,1,56,"cherry_arch",1.05,1,.49],[.58,-1,52,"ancient_cherry",1.06,1,.67],[.66,1,62,"waterfall_cliff",1.1,1,.75],[.73,-1,50,"ancient_cherry",.96,0,.31],[.8,1,48,"cherry_pond",1.04,1,.59],[.87,-1,54,"ancient_cherry",1.12,0,.86],[.93,1,50,"ancient_cherry",1,1,.27],[.98,-1,52,"ancient_cherry",1.05,0,.61]],vegas:[[.04,1,56,"lava_arch",1.08,0,.65],[.1,-1,58,"lavaspire",1.12,1,.78],[.18,1,52,"nether_fungi_grove",1.1,0,.42],[.24,-1,56,"lavaspire",1.04,0,.59],[.31,1,54,"nether_fungi_grove",1.14,1,.73],[.37,-1,56,"lava_arch",1.05,1,.47],[.44,1,52,"nether_fungi_grove",1.08,0,.82],[.51,-1,58,"lavaspire",1.06,1,.35],[.58,1,54,"nether_fungi_grove",1.12,1,.61],[.65,-1,52,"basalt_cluster",1.06,0,.49],[.71,1,56,"lavaspire",1.1,0,.86],[.77,-1,54,"basalt_cluster",1.02,1,.33],[.83,1,52,"soul_fossil",1.08,0,.71],[.88,-1,54,"obsidian_spire",1.05,1,.54],[.93,1,58,"lava_arch",1.1,0,.68],[.98,-1,54,"nether_fungi_grove",1.04,1,.29]],spa:[[.05,1,56,"giant_sequoia",1.12,0,.74],[.12,-1,50,"giant_spruce",1.04,1,.45],[.19,1,60,"waterfall_cliff",1.08,0,.62],[.26,-1,58,"giant_sequoia",1.06,1,.81],[.33,1,48,"boulder_cairn",.96,0,.36],[.4,-1,52,"giant_spruce",1.1,0,.58],[.47,1,60,"giant_sequoia",1.14,1,.88],[.54,-1,58,"waterfall_cliff",1.02,1,.49],[.61,1,52,"giant_spruce",1,0,.67],[.68,-1,60,"giant_sequoia",1.08,0,.53],[.75,1,56,"rock_spire",1.05,1,.72],[.82,-1,50,"boulder_cairn",.94,1,.29],[.88,1,58,"giant_sequoia",1.1,0,.64],[.94,-1,52,"giant_spruce",1.06,1,.41],[.98,1,58,"waterfall_cliff",.98,0,.77]],desert:[[.05,1,62,"desert_butte",1.12,0,.69],[.12,-1,52,"desert_oasis",1.04,1,.41],[.2,1,56,"sandstone_arch",1.06,0,.73],[.27,-1,64,"desert_butte",1.08,1,.55],[.35,1,48,"fossil",.98,0,.34],[.42,-1,54,"desert_oasis",1.1,0,.82],[.5,1,66,"desert_butte",1.14,1,.61],[.58,-1,56,"sandstone_arch",1.02,1,.48],[.65,1,52,"desert_oasis",1.06,0,.76],[.73,-1,62,"desert_butte",1.04,0,.39],[.8,1,48,"fossil",1,1,.63],[.87,-1,54,"desert_oasis",1.08,1,.28],[.93,1,64,"desert_butte",1.1,0,.85],[.98,-1,58,"desert_butte",.96,1,.52]],monza:[[.05,1,52,"shroom_grove",1.12,0,.71],[.12,-1,54,"giant_darkoak",1.08,1,.46],[.19,1,50,"shroom_grove",1.04,1,.58],[.26,-1,56,"mossy_arch",1.02,0,.64],[.33,1,54,"giant_darkoak",1.1,0,.79],[.4,-1,52,"shroom_grove",1.14,1,.85],[.47,1,46,"fallen_giant",1,0,.33],[.54,-1,54,"giant_darkoak",1.06,1,.52],[.61,1,52,"shroom_grove",1.08,0,.68],[.68,-1,56,"mossy_arch",1.04,1,.41],[.75,1,54,"giant_darkoak",1.12,0,.74],[.82,-1,52,"shroom_grove",1.1,1,.62],[.88,1,46,"fallen_giant",.96,1,.27],[.93,-1,54,"giant_darkoak",1.05,0,.83],[.98,1,52,"shroom_grove",1.02,0,.49]],miami:[[.04,1,52,"reef",1.1,0,.64],[.1,-1,54,"coral_arch",1.08,1,.72],[.17,1,50,"reef",1.04,1,.38],[.23,-1,54,"coral_arch",1.12,0,.81],[.3,1,56,"sea_arch",1.06,0,.49],[.37,-1,52,"reef",1.02,1,.57],[.44,1,54,"coral_arch",1.05,1,.69],[.5,-1,56,"kelp_spire",1.08,0,.43],[.57,1,52,"reef",1.12,0,.76],[.63,-1,56,"kelp_spire",1.04,1,.61],[.7,1,54,"sea_arch",1.02,1,.35],[.76,-1,54,"sea_stack",1.06,0,.84],[.82,1,56,"kelp_spire",1,0,.52],[.88,-1,52,"reef",1.08,1,.67],[.93,1,54,"coral_arch",1.1,0,.44],[.98,-1,50,"reef",1.04,1,.79]],jungle:[[.05,1,54,"giant_kapok",1.1,0,.66],[.13,-1,56,"waterfall_cliff",1.06,1,.48],[.2,1,54,"karst_spire",1.04,0,.73],[.28,-1,52,"bamboo_grove",1.02,1,.39],[.35,1,56,"giant_kapok",1.12,1,.82],[.43,-1,54,"mossy_arch",1.05,0,.54],[.5,1,58,"waterfall_cliff",1.08,0,.69],[.58,-1,54,"karst_spire",1.06,1,.42],[.65,1,56,"giant_kapok",1.04,0,.77],[.72,-1,52,"bamboo_grove",1,0,.61],[.8,1,54,"mossy_arch",1.08,1,.35],[.86,-1,56,"waterfall_cliff",1.02,1,.84],[.92,1,54,"karst_spire",1.1,0,.51],[.98,-1,56,"giant_kapok",1.06,1,.28]],mexico:[[.05,1,64,"alpine_massif",1.12,0,.72],[.12,-1,52,"frozen_pine_outcrop",1.04,1,.45],[.19,1,60,"glacial_ridge",1.08,0,.63],[.27,-1,66,"alpine_massif",1.14,1,.84],[.34,1,58,"rock_spire",1.02,0,.51],[.42,-1,60,"waterfall_cliff",1.06,1,.68],[.49,1,64,"alpine_massif",1.08,1,.39],[.56,-1,50,"frozen_pine_outcrop",1.06,0,.76],[.64,1,60,"glacial_ridge",1.04,1,.54],[.71,-1,66,"alpine_massif",1.12,0,.88],[.78,1,58,"rock_spire",1.04,1,.33],[.85,-1,60,"waterfall_cliff",1.02,0,.61],[.92,1,64,"alpine_massif",1.1,0,.79],[.98,-1,52,"frozen_pine_outcrop",1,1,.47]],forest:[[.05,1,56,"giant_sequoia",1.12,0,.76],[.12,-1,52,"ancient_oak",1.06,1,.44],[.19,1,60,"waterfall_cliff",1.08,0,.63],[.26,-1,58,"giant_sequoia",1.14,1,.85],[.33,1,48,"boulder_cairn",.96,0,.38],[.4,-1,56,"giant_sequoia",1.04,0,.57],[.47,1,54,"ancient_oak",1.08,1,.71],[.54,-1,60,"waterfall_cliff",1.04,1,.49],[.61,1,58,"giant_sequoia",1.1,0,.82],[.68,-1,56,"limestone_arch",1.02,0,.61],[.75,1,58,"giant_sequoia",1.08,1,.34],[.82,-1,48,"boulder_cairn",.94,1,.53],[.88,1,54,"ancient_oak",1.04,0,.68],[.94,-1,58,"giant_sequoia",1.12,0,.91],[.98,1,60,"waterfall_cliff",1,1,.42]]},sr=new Set(["lavaspire","obsidian_spire","basalt_cluster","soul_fossil","lava_arch","nether_fungi_grove","glacial_ridge","iceberg","ice_cathedral","ice_arch","ice_spire_cluster","alpine_massif","frozen_pine_outcrop","hoodoo","mesa_arch","mesa_butte","sandstone_arch","sandstone_monolith","desert_butte","desert_oasis","waterfall_cliff","lush_waterfall","lush_grotto","dripstone_cluster","magma_fissure","amethyst_geode","sculk_outcrop","sculk_abyss_pillar","shroom_grove","mossy_arch","bamboo_grove","cherry_pond","coral_arch","reef","sea_arch","kelp_spire","rock_spire","sea_stack","coastal_arch","ancient_oak","limestone_arch","boulder_cairn","giant_darkoak","giant_spruce","giant_sequoia","ancient_cherry","cherry_arch","giant_kapok","karst_spire"]);function rr(E){return sr.has(E)}var Rl=new Set([...sr,"boulder","fallen_giant","fossil"]),ar=new Set(["desert_oasis","waterfall_cliff","lush_waterfall","sculk_abyss_pillar","ice_cathedral","iceberg","glacial_ridge","ice_arch","ice_spire_cluster","alpine_massif","mesa_arch","mesa_butte","hoodoo","sandstone_arch","sandstone_monolith","desert_butte","mossy_arch","coral_arch","reef","sea_arch","kelp_spire","coastal_arch","soul_fossil","lavaspire","obsidian_spire","lava_arch","nether_fungi_grove","shroom_grove","bamboo_grove","ancient_oak","limestone_arch","giant_darkoak","giant_spruce","giant_sequoia","ancient_cherry","cherry_arch","giant_kapok","karst_spire"]),Cl=new Set(["mesa_arch","coral_arch","sandstone_arch","ice_arch","mossy_arch","limestone_arch","cherry_arch","sea_arch","coastal_arch","lava_arch"]);function or(E){let t=F(E.x,E.z,501)<.5?-1:1,e=F(E.x,E.z,502)<.5?-1:1,i=ar.has(E.type)?1.15:1.08,s=typeof E.scale=="number"?E.scale:.82+F(E.x,E.z,503)*.32,n=Math.max(.76,Math.min(i,s)),r=Math.max(.78,Math.min(1.26,s*(.9+F(E.x,E.z,504)*.22))),a=.88+F(E.x,E.z,505)*.24,l=F(E.x,E.z,506)*Math.PI*2;return{fx:t,fz:e,scXZ:n,scY:r,sx:n*a,sz:n/Math.sqrt(a),phase:l}}function lr(E,t,e,i,s){let n=E.A,r=t.x-i,a=t.z-s,l=t.y,f=or(t),_=(c,o,u,p,d,m,h,g=.94)=>{let v=c*f.fx*f.sx,x=p*f.fx*f.sx,y=u*f.fz*f.sz,M=m*f.fz*f.sz,w=o<0?o:o*f.scY,b=d<0?d:d*f.scY,S=t.dir?y:v,T=t.dir?M:x,R=t.dir?v:y,A=t.dir?x:M;e.boxNoBottom(r+Math.min(S,T),l+Math.min(w,b),a+Math.min(R,A),r+Math.max(S,T),l+Math.max(w,b),a+Math.max(R,A),h,g,i,s)};switch(t.type){case"lavaspire":{let c=24+Math.floor(t.r*14);return _(-9.2,-4,-8,9.2,c*.3,8,n.blackstone??n.basalt),_(-6.8,c*.3,-5.8,6.8,c*.6,5.8,n.netherrack),_(-4.2,c*.6,-3.6,4.2,c*.86,3.6,n.netherrack),_(-2,c*.86,-1.8,2,c+1,1.8,n.glowstone),_(-1,0,4.5,1,c*.72,6.2,n.lava),!0}case"obsidian_spire":{let c=16+Math.floor(t.r*10);return _(-8.5,-4,-7.5,8.5,c*.34,7.5,n.basalt),_(-5.8,c*.34,-5.2,5.8,c*.68,5.2,n.obsidian),_(-3.2,c*.68,-2.8,3.2,c+.5,2.8,n.obsidian),!0}case"basalt_cluster":return _(-7.5,-2,-7,7.5,5.5,7,n.basalt),_(-5,5.5,-4.8,5,11,4.8,n.blackstone??n.basalt),_(-2.8,11,-2.6,2.8,15.5,2.6,n.basalt),!0;case"soul_fossil":return _(-10,0,-5,10,9.5,5,n.calcite??n.silver_sand),_(-9,0,-3.5,9,2.5,3.5,n.soul_soil??n.basalt),!0;case"hoodoo":{let c=16+Math.floor(t.r*6);return _(-9.5,-8,-8,9.5,c*.34,8,n.tc_orange),_(-6.8,c*.34,-5.8,6.8,c*.68,5.8,n.tc_red),_(-4.8,c*.68,-4.2,4.8,c+.5,4.2,n.tc_yellow),!0}case"mesa_arch":{let c=10+Math.floor(t.r*3),o=14+Math.floor(t.r*5);return _(-c-3.5,-8,-3.8,-c+3,o*.55,3.8,n.tc_orange),_(c-3,-8,-3.8,c+3.5,o*.55,3.8,n.tc_red),_(-c-2,o*.55,-2.8,-c+2.5,o,2.8,n.tc_red),_(c-2.5,o*.55,-2.8,c+2,o,2.8,n.tc_orange),_(-c-1,o-3.5,-2.6,c+1,o+1.2,2.6,n.tc_yellow),!0}case"coral_arch":{let c=9+Math.floor(t.r*3),o=13+Math.floor(t.r*4);return _(-c-3.2,-3,-3.2,-c+2.4,o*.62,3.2,n.coral_pink),_(c-2.4,-3,-3.2,c+3.2,o*.62,3.2,n.coral_blue),_(-c-1.5,o*.62,-2.4,c+1.5,o+1,2.4,n.coral_yellow),_(-3.5,o+1,-2,3.5,o+3.5,2,n.coral_purple),!0}case"reef":if(E.st==="shore"){let c=Math.max(.5,Math.floor(E.water)-l-3);return _(-8.5,-1,-8.5,8.5,Math.min(2.5,c),8.5,n.coral_blue),!0}return _(-10.5,-1,-10.5,10.5,3.5,10.5,n.coral_blue),_(-6.5,3.5,-6.5,4.5,7,5.5,n.coral_pink),_(2,3.5,-7,9,7.5,2,n.coral_yellow),_(-7.5,3.5,1.5,-1.5,7.2,7.5,n.coral_purple),!0;case"sandstone_arch":{let c=8+Math.floor(t.r*3),o=11+Math.floor(t.r*4);return _(-c-3,-3,-3.2,-c+2.5,o*.55,3.2,n.sandstone),_(c-2.5,-3,-3.2,c+3,o*.55,3.2,n.desert_sandstone),_(-c-1.5,o*.55,-2.4,-c+2.2,o,2.4,n.desert_sandstone),_(c-2.2,o*.55,-2.4,c+1.5,o,2.4,n.sandstone),_(-c,o-3.2,-2.2,c,o+1.2,2.2,n.desert_sandstone),!0}case"desert_oasis":return _(-8,-1,-8,8,1,8,n.grass),_(-4.5,0,-4.5,4.5,1.2,4.5,n.water),_(5,1,2.5,6.5,12,4,n.jungletree),_(2.5,11.5,0,9,14.5,6.5,n.leaves_o),_(-6.5,1,-4.5,-5,11,-3,n.jungletree),_(-9,10.5,-7,-2.5,13.5,-.5,n.jungleleaves_o),!0;case"desert_butte":{let c=19+Math.floor(t.r*7);return _(-12.5,-6,-10,12.5,c*.25,10,n.desert_sand),_(-9.8,c*.25,-7.8,9.8,c*.58,7.8,n.sandstone),_(-6.8,c*.58,-5.4,6.8,c*.86,5.4,n.desert_sandstone),_(-4,c*.86,-3.2,4,c+.5,3.2,n.desert_sand),!0}case"ice_arch":{let c=7+Math.floor(t.r*3),o=11+Math.floor(t.r*5);return _(-c-1.5,-3,-2,-c+2,o,2,n.packed_ice),_(c-2,-3,-2,c+1.5,o,2,n.blue_ice),_(-c,o-3,-2,c,o+1,2,n.packed_ice),_(-c+1,o+1,-1.5,c-1,o+2.5,1.5,n.snow),!0}case"mossy_arch":{let c=6+Math.floor(t.r*3),o=9+Math.floor(t.r*4);return _(-c-1.5,-3,-2,-c+2,o,2,n.mossycobble),_(c-2,-3,-2,c+1.5,o,2,n.stone),_(-c,o-2.5,-2,c,o+1,2,n.moss),!0}case"glacial_ridge":case"iceberg":case"ice_spire_cluster":{let c=10+Math.floor(t.r*5),o=E.st==="peaks"?n.stone:n.packed_ice;return _(-12.5,-6,-9.2,12.5,c*.34,9.2,o),_(-9.2,c*.34,-7,9.2,c*.68,7,n.packed_ice),_(-6,c*.68,-4.8,6,c+.5,4.8,n.snow),!0}case"alpine_massif":{let c=14+Math.floor(t.r*5);return _(-13.5,-8,-11.5,13.5,c*.34,11.5,n.stone),_(-10,c*.34,-8.4,10,c*.68,8.4,n.tuff??n.stone),_(-6.5,c*.68,-5.4,6.5,c+.6,5.4,n.snow),_(-11.5,1,-4,-7.5,8.5,0,n.pine_needles_o),!0}case"frozen_pine_outcrop":return _(-8,-6,-7,8,3,7,n.stone),_(-6.5,3,-5.5,6.5,5,5.5,n.snow),_(-5,5,-3.5,.5,11.5,2,n.pine_needles_o),_(1.5,4,-1,6,9.5,3.5,n.pine_needles_o),!0;case"ice_cathedral":{let c=16+Math.floor(t.r*5);return _(-12.5,-6,-9.5,12.5,c*.36,9.5,n.packed_ice),_(-9.2,c*.36,-7.2,9.2,c*.7,7.2,n.blue_ice),_(-5.8,c*.7,-4.6,5.8,c+.6,4.6,n.snow),!0}case"rock_spire":{if(E.st==="shore"){let u=11+Math.floor(t.r*13);return _(-4.2,-3,-4.2,4.2,u*.55,4.2,n.stone),_(-2.5,u*.55,-2.5,2.5,u,2.5,n.stone),!0}let c=E.st==="peaks"||E.st==="arctic",o=12+Math.floor(t.r*5);return _(-10.5,-6,-9,10.5,o*.36,9,n.stone),_(-7.2,o*.36,-6.2,7.2,o*.7,6.2,c?n.tuff??n.stone:n.mossycobble),_(-4.2,o*.7,-3.6,4.2,o+.6,3.6,c?n.snow:n.moss),!0}case"sea_stack":{let o=(E.st==="shore"?Math.max(0,Math.floor(E.water)-l):0)+11+Math.floor(t.r*10);return _(-4.5,-3,-4.5,4.5,o*.6,4.5,n.stone),_(-2.8,o*.6,-2.8,2.8,o,2.8,E.st==="shore"?n.grass:n.coral_blue),E.st==="shore"&&_(-2.5,o+2,-2.5,2.5,o+5.5,2.5,n.pine_needles_o),!0}case"waterfall_cliff":case"lush_waterfall":{let c=t.type==="lush_waterfall",o=c?23+Math.floor(t.r*9):15+Math.floor(t.r*8);return _(-8.5,-5,-6.5,8.5,o*.42,1,c?n.stone:E.st==="peaks"?n.packed_ice:n.stone),_(-6.8,o*.42,-5.5,6.8,o*.85,.8,c?n.moss:E.st==="peaks"?n.snow:n.stone),_(-6.2,o*.85,-4.5,6.2,o+1.5,2.8,c?n.azalea_leaves??n.moss:E.st==="peaks"?n.snow:n.stone),_(-2.2,-1,.5,2.2,o,2,n.water),E.st==="cherry"&&_(-6,o,-3,-1,o+5,2,n.cherry_leaves_o),!0}case"lush_grotto":{let c=16+Math.floor(t.r*6);return _(-8.5,-4,-7.5,8.5,4,7.5,n.moss),_(-7,4,-7,7,c*.78,.5,n.stone),_(-6.5,c*.78,-5.5,6.5,c+1,4,n.azalea_leaves??n.moss),_(-3.8,-.5,.5,3.8,.8,6,n.water),!0}case"dripstone_cluster":{let c=n.dripstone??n.tc_brown;return _(-8.5,-4,-8.5,8.5,7,8.5,c),_(-5.5,7,-5.5,5.5,16,5.5,c),_(-3,16,-3,3,23,3,c),!0}case"magma_fissure":{let c=n.dripstone??n.tc_brown,o=n.deepslate??n.basalt;return _(-8,-1,-3,8,2,3,o),_(-2,0,-4,2,19,-2.5,n.lava),_(-5,0,-4,-3,14,-2,c),_(3,0,-4,5,14,-2,c),!0}case"amethyst_geode":return _(-7.5,-1,-7.5,7.5,13,7.5,n.basalt),_(-5.5,1,-5.5,5.5,11,5.5,n.calcite??n.tc_white),_(-4,2,-4,4,10,4,n.amethyst??n.coral_purple),!0;case"shroom_grove":{let c=17+Math.floor(t.r*5);return _(-2,-1,-2,2,c,2,n.mush_stem),_(-7.5,c,-7.5,7.5,c+2.4,7.5,n.mush_red),_(-5.2,c+2.4,-5.2,5.2,c+4.4,5.2,n.mush_red),_(-2.8,c+4.4,-2.8,2.8,c+5.6,2.8,n.tc_white??n.calcite??n.mush_red),_(4.5,-1,2.5,7.2,c*.65,5.2,n.mush_stem),_(1.5,c*.65,-.5,10.2,c*.65+3.2,8.2,n.mush_red),_(-10,c*.56,-7.5,-2.5,c*.56+2.6,0,n.mush_brown),!0}case"bamboo_grove":return _(-5,-2,-5,5,3,5,n.mossycobble),_(-6,0,-5,-3.5,17,-2.5,n.cactus),_(3.5,0,2.5,6,18,5,n.cactus),_(-2,0,4,1,15,6.5,n.jungleleaves_o),!0;case"cherry_pond":return _(-6,-1,-6,6,1,6,n.moss),_(-3.6,0,-3.6,3.6,1.1,3.6,n.water),_(-4.5,1,-3.5,-2.5,7,-1.5,n.cherry_log),_(-6.5,6.5,-5.5,2.5,9.5,1.5,n.cherry_leaves_o),!0;case"boulder":return _(-3.5,-1,-3.5,3.5,3.5,3.5,E.st==="desert"?n.sandstone:n.mossycobble),!0;case"fallen_giant":return _(-8,0,-1.5,8,2.5,1.5,E.st==="darkforest"?n.darkoak:E.st==="taiga"?n.pine:n.tree),!0;case"fossil":return _(-6.5,-5,-4,6.5,0,4,E.st==="badlands"?n.tc_orange:n.sandstone),_(-6,0,-3.5,6,4.5,3.5,n.calcite??n.silver_sand),!0;case"ancient_oak":{let c=17+Math.floor(t.r*4),o=E.st==="meadow"?n.azalea_leaves??n.leaves_o:n.leaves_o;return _(-2.5,-2,-2.5,2.5,c*.58,2.5,n.tree),_(-9.5,c*.48,-8.5,9.5,c*.82,8.5,n.leaves_o),_(-6.5,c*.78,-6.5,6.5,c+1.5,6.5,o),!0}case"limestone_arch":{let c=7+Math.floor(t.r*3),o=10+Math.floor(t.r*5);return _(-c-2,-3,-2.2,-c+2,o,2.2,n.stone),_(c-2,-3,-2.2,c+2,o,2.2,n.mossycobble),_(-c,o-3,-2,c,o+1,2,n.stone),_(-c+1,o+1,-1.8,c-1,o+2.4,1.8,E.st==="meadow"?n.azalea_leaves??n.moss:n.moss),!0}case"boulder_cairn":{if(E.st==="plains")return _(-4.2,-2,-3.6,4.2,2,3.6,n.mossycobble),_(-2.6,2,-2.2,2.6,3.2,2.2,n.grass),!0;if(E.st==="arctic")return _(-6.8,-4,-5.8,6.8,3,5.8,n.stone),_(-5,3,-4.2,5,4.8,4.2,n.snow),!0;let c=E.st==="meadow"?n.azalea_leaves??n.moss:n.moss;return _(-5.8,-3,-5.2,5.8,3.2,5.2,n.mossycobble),_(-3.8,3.2,-3.4,3.8,5.8,3.4,n.stone),_(-2.8,5.8,-2.6,2.8,7,2.6,c),!0}case"giant_darkoak":{let c=19+Math.floor(t.r*5);return _(-3.2,-2,-3.2,3.2,c*.58,3.2,n.darkoak),_(-10.5,c*.5,-9.5,10.5,c*.84,9.5,n.darkoak_leaves_o),_(-7,c*.8,-7,7,c+1.5,7,n.darkoak_leaves_o),!0}case"giant_spruce":{let c=24+Math.floor(t.r*5);return _(-2.4,-2,-2.4,2.4,c*.32,2.4,n.pine),_(-7,5,-7,7,c*.48,7,n.pine_needles_o),_(-5,c*.48,-5,5,c*.76,5,n.pine_needles_o),_(-2.8,c*.76,-2.8,2.8,c+1.5,2.8,n.pine_needles_o),_(4.5,3,2,10,c*.68,7.5,n.pine_needles_o),!0}case"giant_sequoia":{let c=33+Math.floor(t.r*11);return _(-4.2,-3,-4.2,4.2,7,4.2,n.tc_red),_(-2.8,7,-2.8,2.8,c*.62,2.8,n.tc_brown),_(-8.2,c*.54,-8.2,8.2,c*.78,8.2,n.pine_needles_o),_(-6,c*.78,-6,6,c*.94,6,n.leaves_o),_(-3.6,c*.94,-3.6,3.6,c+2,3.6,n.pine_needles_o),_(4.5,-2,3.5,9.5,c*.56,8.5,n.tc_red),_(3,c*.48,2,11,c*.76,10,n.pine_needles_o),!0}case"ancient_cherry":{let c=15+Math.floor(t.r*4);return _(-2.4,-2,-2.4,2.4,c*.55,2.4,n.cherry_log),_(-10,c*.45,-8.5,10,c*.82,8.5,n.cherry_leaves_o),_(-6.5,c*.78,-6.5,6.5,c+1.5,6.5,n.cherry_leaves_o),!0}case"cherry_arch":{let c=7+Math.floor(t.r*3),o=10+Math.floor(t.r*5);return _(-c-2,-3,-2,-c+2,o,2,n.stone),_(c-2,-3,-2,c+2,o,2,n.mossycobble),_(-c,o-3,-2,c,o+1,2,n.moss),_(-c-1,o,-3.5,4,o+5.5,3.5,n.cherry_leaves_o),!0}case"giant_kapok":{let c=25+Math.floor(t.r*6);return _(-3.8,-2,-3.8,3.8,7,3.8,n.jungletree),_(-2.2,7,-2.2,2.2,c*.76,2.2,n.jungletree),_(-10.5,c*.72,-10.5,10.5,c*.94,10.5,n.jungleleaves_o),_(-7,c*.92,-7,7,c+2,7,n.jungleleaves_o),!0}case"karst_spire":{let c=21+Math.floor(t.r*7);return _(-5.5,-3,-5.5,5.5,c*.55,5.5,n.stone),_(-3.8,c*.55,-3.8,3.8,c,3.8,n.mossycobble),_(-4.2,c,-4.2,4.2,c+5,4.2,n.jungleleaves_o),!0}case"mesa_butte":{let c=18+Math.floor(t.r*6);return _(-13,-8,-10.5,13,c*.3,10.5,n.tc_brown),_(-10,c*.3,-8.2,10,c*.6,8.2,n.tc_orange),_(-7.2,c*.6,-5.8,7.2,c*.85,5.8,n.tc_red),_(-4.6,c*.85,-3.8,4.6,c+.8,3.8,n.tc_yellow),!0}case"sandstone_monolith":{let c=16+Math.floor(t.r*6);return _(-10.5,-4,-8.5,10.5,c*.32,8.5,n.sandstone),_(-7.5,c*.32,-6.2,7.5,c*.68,6.2,n.desert_sandstone),_(-4.6,c*.68,-3.8,4.6,c+.5,3.8,n.desert_stone),!0}case"sea_arch":{let c=8+Math.floor(t.r*3),o=11+Math.floor(t.r*4);return _(-c-2,-3,-2.5,-c+2,o,2.5,n.stone),_(c-2,-3,-2.5,c+2,o,2.5,n.sandstone),_(-c,o-3,-2.2,c,o+1.5,2.2,n.mossycobble),!0}case"kelp_spire":{let c=14+Math.floor(t.r*5);return _(-8.2,-3,-8.2,8.2,5,8.2,n.deepslate??n.stone),_(-5.6,5,-5.6,5.6,c*.68,5.6,n.mossycobble),_(-3.4,c*.68,-3.4,3.4,c,3.4,n.moss),!0}case"lava_arch":{let c=Math.max(0,Math.floor(E.lava)-l),o=8+Math.floor(t.r*3),u=c+12+Math.floor(t.r*5);return _(-o-2,-4,-2.5,-o+2.5,u,2.5,n.basalt),_(o-2.5,-4,-2.5,o+2,u,2.5,n.obsidian),_(-o,u-3.5,-2.2,o,u+1.5,2.2,n.blackstone??n.basalt),_(-1,0,-1,1,u-3,1,n.lava),!0}case"nether_fungi_grove":return _(-10,-3,-9.2,10,1.5,9.2,n.netherrack),_(-5.5,1.5,-5,5.5,3.2,5,n.crimson_nylium),_(-2.2,3.2,-2.2,1.5,19,1.5,n.crimson_stem),_(-7.5,18,-7.5,5.5,23.5,5.5,n.wart),_(1.5,13,-1,10.5,18.5,8,n.warped_wart),!0;case"sculk_outcrop":return _(-9,-6,-8.5,9,4,8.5,n.deepslate??n.basalt),_(-7,4,-6.8,7,8.5,6.8,n.sculk??n.deepslate),_(-4.8,8.5,-4.6,4.8,12.5,4.6,n.sculk??n.deepslate),_(-2.5,12.5,-2.5,2.5,14.5,2.5,n.sculk_catalyst??n.sculk),!0;case"sculk_abyss_pillar":{let c=31+Math.floor(t.r*13);return _(-6.8,-8,-6.8,6.8,8,6.8,n.deepslate??n.basalt),_(-4.2,8,-4.2,4.2,c-8,4.2,n.sculk??n.deepslate),_(-7.4,c-8,-7.4,7.4,c+1,7.4,n.sculk??n.deepslate),_(-4.8,c-12,-4.8,4.8,c-9.5,4.8,n.sculk_catalyst??n.blue_ice),!0}case"coastal_arch":{let c=Math.max(0,Math.floor(E.water)-l),o=8+Math.floor(t.r*3),u=c+11+Math.floor(t.r*5);return _(-o-2,-4,-2.5,-o+2.5,u,2.5,n.stone),_(o-2.5,-4,-2.5,o+2,u,2.5,n.sandstone),_(-o,u-3.2,-2.2,o,u+1.2,2.2,n.stone),!0}}return!1}var Pl={shore:"coast",deepdark:"jeddah",badlands:"badlands",plains:"plains",arctic:"arctic",cherry:"suzuka",nether:"vegas",taiga:"spa",desert:"desert",darkforest:"monza",ocean:"miami",jungle:"jungle",peaks:"mexico",meadow:"forest"};function kl(E){if(E._curatedMap)return E._curatedMap;let t=new Map;E._curatedMap=t;let e=E.track;if(!e||!e.N)return t;let i=E.A,s=E.structGrid,n=e.N,r=E.B&&ir[E.B.key]?E.B.key:Pl[E.st],a=ir[r];if(!a)return t;let l=e.cross,f=[0,8,-6,16,26,-12,36,48],_=[0,.006,-.006,.014,-.014,.024,-.024];for(let c=0;c<a.length;c++){let[o,u,p,d,m,h,g]=a[c],v=!1;for(let x=0;x<_.length&&!v;x++){let y=((o+_[x])%1+1)%1,M=Math.floor(y*n)%n,w=-e.TZ[M],b=e.TX[M];for(let S=0;S<f.length&&!v;S++){let T=p+f[S];if(T<26)continue;let R=Math.floor(e.X[M]+w*u*T),A=Math.floor(e.Z[M]+b*u*T),C=Math.floor(R/s),P=Math.floor(A/s),k=C+","+P;if(t.has(k))continue;let I=E.column(R,A),D=d;if(E.st==="deepdark"){let H=typeof E.caveSubZone=="function"?E.caveSubZone(I.s):"";if(((typeof E.caveZone=="function"?E.caveZone(I.s):"deepdark")==="lush"||typeof H=="string"&&H.includes("lush"))!==(D==="lush_waterfall"||D==="lush_grotto"))continue}let N=ar.has(D)?38:E.st==="deepdark"?26:28;if(!(I.d<N||I.smooth)&&!(l&&Math.abs(R-l.x)<82&&Math.abs(A-l.z)<82&&e._nearWin(R+.5,A+.5,l.iUp,e.qb).d<N+6)){if(E.st==="shore"){if(D==="reef"){if(I.fluid!==1||I.h>E.water-6)continue}else if(D==="coastal_arch"){if(R>-260&&R<440&&A>30&&A<600||I.fluid!==1||I.h>=E.water-4)continue}else if(I.fluid)continue}else if(E.st!=="ocean"){if(E.st==="nether"){let H=D==="lava_arch"||D==="lavaspire"||D==="obsidian_spire";if(I.fluid&&!H)continue}else if(E.st==="arctic"&&D==="iceberg"){if(I.fluid)continue}else if(I.fluid)continue}if(E.st!=="ocean"&&!(E.st==="shore"&&(D==="reef"||D==="coastal_arch"))&&!(E.st==="nether"&&I.fluid===2)){let H=I.h,Y=I.h,G=!1;for(let[it,Rt]of[[8,0],[-8,0],[0,8],[0,-8]]){let ht=E.column(R+it,A+Rt);if(ht.fluid&&E.st==="badlands"){G=!0;break}ht.h<H&&(H=ht.h),ht.h>Y&&(Y=ht.h)}if(G)continue;let rt=E.st==="badlands"?9.5:15;if(Y-H>rt)continue}if(Cl.has(D)){let H=!0;for(let Y of[-15,15]){let G=h?R:R+Y,rt=h?A+Y:A;if(e.near(G,rt,!1).d<24){H=!1;break}}if(!H)continue}t.set(k,{type:D,x:R,z:A,y:Math.floor(I.h),r:g,dir:h,scale:m,key:k}),v=!0}}}}return t}function cr(E,t,e){if(E._fixedStructs){let i=E._fixedStructs.get(t+","+e);if(i&&Rl.has(i.type))return i}return kl(E).get(t+","+e)??null}function hr(E,t){let e=E.A,i=new Map,s=or(t),n=(o,u,p,d)=>{let m=o*s.fx,h=p*s.fz;m<-127||m>127||h<-127||h>127||u<-63||u>190||i.set(Ze(m,u,h),d)},r=(o,u,p)=>i.delete(Ze(o*s.fx,u,p*s.fz)),a=(o,u,p,d,m,h,g)=>{let v=typeof g=="function";for(let x=u;x<=m;x++)for(let y=o;y<=d;y++)for(let M=p;M<=h;M++)n(y,x,M,v?g(y,x,M):g)},l=(o,u,p)=>F(t.x+o*7+p*3,t.z+u*13+p*5,31),f=(o,u)=>t.dir?[u,o]:[o,u],_=o=>Math.max(4,Math.round(o*s.scY)),c=(o,u,p,d,m,h,g)=>{let v=Math.round(o),x=Math.round(u),y=Math.round(p),M=Math.round(d),w=Math.round(m),b=Math.round(h);for(n(v,x,y,g);v!==M||x!==w||y!==b;){let S=M-v,T=w-x,R=b-y;Math.abs(T)>=Math.abs(S)&&Math.abs(T)>=Math.abs(R)?x+=Math.sign(T):Math.abs(S)>=Math.abs(R)?v+=Math.sign(S):y+=Math.sign(R),n(v,x,y,g)}};switch(t.type){case"boulder":{let o=2.4+t.r*2.8;for(let u=-2;u<=o;u++)for(let p=-5;p<=5;p++)for(let d=-5;d<=5;d++){if(p*p+d*d+(u*1.3)**2>o*o+l(p,d,u)*3)continue;let m=E.st,h=l(p,u,d),g=m==="desert"?h<.45?e.sandstone:h<.78?e.desert_stone:e.desert_sandstone:m==="badlands"?h<.5?e.tc_orange:e.tc_red:m==="arctic"||m==="peaks"?u>=o-1?e.snow:h<.5?e.stone:e.cobble:m==="ocean"||m==="shore"?h<.4?e.mossycobble:e.stone:h<.55?e.mossycobble:e.cobble;n(p,u,d,g)}break}case"rock_spire":{if(E.st==="shore"){let b=11+Math.floor(t.r*13),S=3.2+t.r*2.2;for(let T=-4;T<=b;T++){let R=Math.max(0,1-T/(b+1)),A=S*Math.pow(R,.72),C=Math.ceil(A+2);for(let P=-C;P<=C;P++)for(let k=-C;k<=C;k++){let I=l(P,k,T>>1)*1.4;if(P*P+k*k>(A+I)*(A+I))continue;let D=l(P,T,k),N=T%4===0?e.sandstone:D<.25?e.cobble:D<.45?e.mossycobble:e.stone;n(P,T,k,N)}}for(let T=b+1;T<=b+4;T++)n(0,T,0,e.pine);for(let T=-2;T<=2;T++)for(let R=-2;R<=2;R++)T*T+R*R>4||(n(T,b+4,R,e.pine_needles_o),T*T+R*R<=1&&n(T,b+5,R,e.pine_needles_o));break}let u=E.st==="peaks"||E.st==="arctic",p=E.st==="taiga",d=E.st==="meadow",m=_(12+Math.floor(t.r*5)),h=(10.2+t.r*1.4)*s.sx,g=(8.8+t.r*1.2)*s.sz,v=e.tuff??e.stone,x=e.deepslate??e.stone,y=[[0,0,h,g,m],[Math.round(5.2*s.sx),Math.round(-2.8*s.sz),h*.6,g*.58,Math.floor(m*.64)]],M=Math.min(14,Math.ceil(h+5.2*s.sx)),w=Math.min(13,Math.ceil(g+3.5*s.sz));for(let b=-M;b<=M;b++)for(let S=-w;S<=w;S++){let T=-99;for(let[P,k,I,D,N]of y){let H=b-P,Y=S-k,G=Math.atan2(Y,H),rt=1+.14*Math.cos(G*4+s.phase)+.08*Math.sin(G*3-s.phase*.7),it=Math.hypot(H/(I*rt),Y/(D*rt));if(it>1)continue;let Rt=Math.floor(N*Math.pow(1-it,.85));Rt>T&&(T=Rt)}if(T<-2)continue;let[R,A]=f(b,S),C=E.st==="arctic"?1:Math.floor(m*.36);for(let P=-8;P<=T;P++){let k=l(b,P,S),I=P===T,D;u?D=I&&P>=C||P>=m-2||P>=C&&k<.32?e.snow:k<.25?x:k<.56?v:e.stone:D=I?d&&k<.32?e.azalea_leaves??e.moss:e.moss:k<.3?e.mossycobble:k<.58?e.stone:v,n(R,P,A,D)}}break}case"alpine_massif":{let o=_(14+Math.floor(t.r*5)),u=e.tuff??e.stone,p=e.deepslate??e.stone,d=E.st==="arctic",m=[[0,0,12.6*s.sx,10.6*s.sz,o],[Math.round(6.6*s.sx),Math.round(-2.4*s.sz),7.6*s.sx,6.5*s.sz,Math.floor(o*.68)],[Math.round(-6.2*s.sx),Math.round(2.6*s.sz),7*s.sx,6*s.sz,Math.floor(o*.58)]];for(let h=-15;h<=15;h++)for(let g=-13;g<=13;g++){let v=-99;for(let[w,b,S,T,R]of m){let A=h-w,C=g-b,P=Math.atan2(C,A),k=1+.14*Math.cos(P*4+s.phase)+.08*Math.sin(P*3-s.phase*.6),I=Math.hypot(A/(S*k),C/(T*k));if(I>1)continue;let D=Math.floor(R*Math.pow(1-I,.84));D>v&&(v=D)}if(v<-2)continue;let[x,y]=f(h,g),M=d?1:Math.floor(o*.32);for(let w=-10;w<=v;w++){let b=l(h,w,g),S=w===v,T=w===v-1,R=S&&w>=M||T&&w>=M+2&&b<.62?e.snow:S&&w<M?b<.55?e.grass:e.moss:b<.24?p:b<.58?u:e.stone;n(x,w,y,R)}}break}case"frozen_pine_outcrop":{let o=e.tuff??e.stone;for(let[p,d,m,h,g]of[[-3.5,-2,3.6*s.sx,3*s.sz,3.2],[2.5,-3.2,2.8*s.sx,2.4*s.sz,2.4]]){let v=Math.ceil(m+1),x=Math.ceil(h+1);for(let y=-v;y<=v;y++)for(let M=-x;M<=x;M++){let w=Math.hypot(y/m,M/h);if(w>1)continue;let b=Math.floor(g*Math.pow(1-w,.72)),[S,T]=f(Math.round(p+y),Math.round(d+M));for(let R=-6;R<=b;R++){let A=l(y,R,M);n(S,R,T,R===b?e.snow:A<.5?e.stone:o)}}}let u=[[2,2,_(11)],[-4,3,_(9)],[5,-1,_(8)]];for(let[p,d,m]of u){let[h,g]=f(p,d);for(let v=-4;v<=m-1;v++)n(h,v,g,e.pine);for(let v=2;v<=m;v++){let x=(v-2)/Math.max(1,m-1),y=Math.max(0,Math.round((1-x)*3.1)+((m-v)%2===0?0:-1));for(let M=-y;M<=y;M++)for(let w=-y;w<=y;w++)Math.abs(M)+Math.abs(w)>y+(y>=2?1:0)||M===0&&w===0&&v<m||n(h+M,v,g+w,v===m||l(h+M,v,g+w)<.22?e.snow:e.pine_needles_o)}n(h,m+1,g,e.snow)}break}case"sea_stack":{let o=E.st==="shore",u=o?Math.max(0,Math.floor(E.water)-t.y):0,p=u+11+Math.floor(t.r*10),d=4+t.r*2.4,m=[e.coral_pink,e.coral_blue,e.coral_yellow,e.coral_purple,e.coral_red??e.coral_pink];for(let h=-6;h<=p;h++){let v=1-Math.max(0,h-u)/(p-u+3),x=d*(.48+.52*v),y=Math.ceil(x+2);for(let M=-y;M<=y;M++)for(let w=-y;w<=y;w++){if(M*M+w*w>(x+l(M,w,h)*1.2)**2)continue;let[b,S]=f(M,w);if(h>=u&&h<=u+3&&Math.abs(b)<=1&&Math.abs(S)<=Math.ceil(d))continue;let T=l(M,h,w);if(o)n(M,h,w,h===p?T<.38?e.moss:e.grass:h<=u+1?e.mossycobble:h%4===0?e.sandstone:T<.25?e.cobble:e.stone);else{let R=m[Math.floor(l(M,w,h+3)*5)];n(M,h,w,h===p&&T<.55?R:h<2&&T<.22?e.magma??e.stone:T<.28?e.mossycobble:T<.58?e.deepslate??e.stone:e.stone)}}}if(o){for(let h=p+1;h<=p+4;h++)n(0,h,0,e.pine);for(let h=-2;h<=2;h++)for(let g=-2;g<=2;g++)h*h+g*g>5||(n(h,p+4,g,e.pine_needles_o),h*h+g*g<=2&&n(h,p+5,g,e.pine_needles_o))}else{for(let h=0;h<6;h++){let g=h/6*Math.PI*2,v=Math.round(Math.cos(g)*2),x=Math.round(Math.sin(g)*2);n(v,p+1,x,m[h%5]),h%2===0&&e.sea_pickle!=null&&n(v,p+2,x,e.sea_pickle)}if(e.bubbles!=null)for(let h=p+1;h<=p+6;h++)n(0,h,0,e.bubbles)}break}case"mossy_arch":{let o=6+Math.floor(t.r*3),u=8+Math.floor(t.r*5),p=E.st==="jungle",d=E.st==="darkforest";for(let g=-o-1;g<=o+1;g++){let v=Math.min(1,Math.abs(g)/(o+1.5)),x=Math.round(u*Math.cos(v*(Math.PI*.48))+(l(g,1,2)-.5)*1.4),y=Math.abs(g)>=o-1,M=y?-4:Math.max(x-3,3),w=y?2:1;for(let b=M;b<=x;b++)for(let S=-w;S<=w;S++){if(Math.abs(S)===w&&!y&&l(g,b,S)<.35)continue;let[T,R]=f(g,S),A=l(g,b,S+5),C=b===x?A<.55?e.moss:e.grass:A<.52?e.mossycobble:A<.78?e.stone:e.cobble;n(T,b,R,C)}if(!y&&l(g,2,9)<(p?.62:.45)){let[b,S]=f(g,l(g,3,9)<.5?-1:1),T=2+Math.floor(l(g,4,9)*(p?5:3));for(let R=1;R<=T;R++)n(b,M-R,S,e.vine)}}let[m,h]=f(-o+1,0);for(let g=Math.floor(u*.65);g<=Math.floor(u*.65)+4;g++)n(m,g,h,d?e.darkoak:p?e.jungletree:e.tree);for(let g=-2;g<=2;g++)for(let v=-2;v<=2;v++)for(let x=0;x<=2;x++)g*g+v*v+x*x>5||n(m+g,Math.floor(u*.65)+4+x,h+v,d?e.darkoak_leaves_o:p?e.jungleleaves_o:e.leaves_o);break}case"fallen_giant":{let o=7+Math.floor(t.r*5),u=E.st==="darkforest",d=E.st==="taiga"?e.pine:u?e.darkoak:e.tree;for(let m=-o;m<=o;m++){let h=m<-o+3,g=h?2:1;for(let v=-g;v<=g;v++)for(let x=0;x<=(h?2:1);x++){if(!h&&Math.abs(v)===1&&x===1&&l(m,v,x)<.38||h&&Math.abs(v)===2&&x===2||!h&&v===0&&x===0&&Math.abs(m)<o-1)continue;let[y,M]=f(m,v);n(y,x,M,x>=1&&l(m,v,7)<.34?e.moss:d)}if(Math.abs(m)%3===1&&l(m,5,11)<(u?.72:.45)){let[v,x]=f(m,m&1?1:-1);n(v,2,x,l(m,6,11)<.5?e.mush_red:e.mush_brown)}}break}case"cherry_pond":{for(let g=-6;g<=6;g++)for(let v=-6;v<=6;v++){let x=Math.atan2(v,g),y=1+.12*Math.sin(x*3+t.r*6.28),M=Math.hypot(g,v)/y;if(M<=3.6)n(g,-2,v,e.stone),n(g,-1,v,e.clay),n(g,0,v,e.water),M<=2.4&&l(g,v,7)<.14&&e.waterlily!=null&&n(g,1,v,e.waterlily);else if(M<=5.8){let w=l(g,v,2);n(g,-1,v,e.stone),n(g,0,v,w<.48?e.moss:w<.74?e.grass:e.mossycobble),w<.18&&M>4.2&&n(g,1,v,w<.09?e.mossycobble:e.cherry_leaves_o)}}let u=f(-4,-3)[0],p=f(-4,-3)[1],d=-2;for(let g=-1;g<=7;g++){let v=g<3?0:g<5?1:2,[x,y]=f(-4+v,-3+Math.floor(v*.6));c(u,d,p,x,g,y,e.cherry_log),g>=0&&g<=2&&n(x-1,g,y,e.cherry_log),u=x,d=g,p=y}let[m,h]=f(-2,-2);for(let[g,v,x,y]of[[0,0,7,3.8],[3,1,6,2.8],[-2,2,7,2.6]]){let M=Math.ceil(y);for(let w=0;w<=2;w++)for(let b=-M;b<=M;b++)for(let S=-M;S<=M;S++){let T=w===0?y:w===1?y*.85:y*.55;b*b+S*S>T*T+.6||n(m+g+b,x+w,h+v+S,e.cherry_leaves_o)}}for(let[g,v]of[[3,1],[1,3],[-1,2],[2,-2],[4,0]]){let x=2+Math.floor(l(g,v,11)*3);for(let y=1;y<=x;y++)n(m+g,6-y,h+v,y===x?e.cherry_leaves:e.cherry_leaves_o)}break}case"shroom_grove":{let o=e.tc_white??e.calcite??e.mush_stem;for(let m=-9;m<=9;m++)for(let h=-9;h<=9;h++){let g=m*m+h*h;g>82||(n(m,-2,h,e.dirt),n(m,-1,h,e.mossycobble),g<=68&&n(m,0,h,l(m,h,2)<.74?e.moss:e.mossycobble))}let u=(m,h,g,v,x,y,M=0,w=0)=>{let b=m,S=h,T=-2;for(let P=-2;P<=g;P++){let k=Math.max(0,P)/Math.max(1,g),I=m+Math.round(M*Math.sin(k*Math.PI*.65)),D=h+Math.round(w*Math.sin(k*Math.PI*.65));c(b,T,S,I,P,D,e.mush_stem),b=I,T=P,S=D;let N=P<=1&&v>=6?2.1:v>=6?1.35:v>=4?1.05:.75,H=Math.ceil(N);for(let Y=-H;Y<=H;Y++)for(let G=-H;G<=H;G++)Y*Y+G*G>N*N+.15||n(I+Y,P,D+G,e.mush_stem)}let R=m+Math.round(M*Math.sin(Math.PI*.65)),A=h+Math.round(w*Math.sin(Math.PI*.65)),C=Math.max(2,Math.floor(v)-2);for(let P=-C;P<=C;P++)for(let k=-C;k<=C;k++){let I=P*P+k*k;if(I<1||I>C*C)continue;let D=Math.abs(P)===0||Math.abs(k)===0||Math.abs(Math.abs(P)-Math.abs(k))<=1;n(R+P,g,A+k,I<=9&&(Math.abs(P)+Math.abs(k))%3===0?e.shroomlight:D?e.mush_stem:e.calcite??e.mush_stem)}for(let P=0;P<=x;P++){let k=P/Math.max(1,x),I=v*Math.sqrt(Math.max(0,1-k*k*.92)),D=P===0?Math.max(0,I-1.55):Math.max(0,I-1.45),N=Math.ceil(I+.5);for(let H=-N;H<=N;H++)for(let Y=-N;Y<=N;Y++){let G=Math.hypot(H,Y);if(G>I+.25||P<x&&G<D)continue;let rt=y?e.mush_red:e.mush_brown;if(y){let it=Math.atan2(Y,H),Rt=P===1&&Math.abs(G-I+.5)<1.2&&(Math.round((it+Math.PI)/(Math.PI*2)*8)*1-(it+Math.PI)/(Math.PI*2)*8)**2<.035,ht=P===Math.min(x-1,2)&&Math.abs(G-I+.5)<1.2&&(Math.round((it+Math.PI+.4)/(Math.PI*2)*6)-(it+Math.PI+.4)/(Math.PI*2)*6)**2<.045,Lt=P===Math.max(2,x-1)&&G>=1.5&&G<=3.2&&(Math.abs(H)===2&&Y===0||H===0&&Math.abs(Y)===2),Ct=P===x&&H===0&&Y===0&&v>=5;(Rt||ht||Lt||Ct)&&(rt=o)}n(R+H,g+P,A+Y,rt)}}},p=_(17+Math.floor(t.r*5)),d=Math.max(.82,Math.min(1.12,s.scXZ));u(0,0,p,7.2*d,5,!0,t.dir?1:-1,0),u(Math.round(6*s.sx),Math.round(4*s.sz),Math.floor(p*.66),4.5*d,3,!0,1,1),u(Math.round(-5*s.sx),Math.round(6*s.sz),Math.floor(p*.52),3.6*d,3,!0,-1,1),u(Math.round(-6*s.sx),Math.round(-4*s.sz),Math.floor(p*.6),5.2*d,3,!1,-1,-1),u(Math.round(5*s.sx),Math.round(-6*s.sz),Math.floor(p*.42),3.7*d,2,!1,1,-1);break}case"hoodoo":{let o=_(16+Math.floor(t.r*6)),u=[e.tc_brown,e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_orange,e.tc_red,e.tc_brown],p=[[0,0,9.4*s.sx,7.8*s.sz,o],[Math.round(5.6*s.sx),Math.round(-2.2*s.sz),5.8*s.sx,5*s.sz,Math.floor(o*.72)],[Math.round(-5.4*s.sx),Math.round(2.4*s.sz),5.2*s.sx,4.5*s.sz,Math.floor(o*.62)]];for(let d=-13;d<=13;d++)for(let m=-11;m<=11;m++){let h=-99;for(let[x,y,M,w,b]of p){let S=d-x,T=m-y,R=Math.atan2(T,S),A=1+.12*Math.sin(R*3+s.phase)+.06*Math.cos(R*5-s.phase*.6),C=Math.hypot(S/(M*A),T/(w*A));if(C>1)continue;let P=C<.28?b:Math.floor(b*Math.pow(1-(C-.28)/.72,.82));P>h&&(h=P)}if(h<-2)continue;let[g,v]=f(d,m);for(let x=-10;x<=h;x++){let y=u[(Math.floor((x+12)/2)%u.length+u.length)%u.length],M=x===h&&h>=2&&l(d,m,5)<.32;n(g,x,v,M?e.red_sand:y)}}break}case"ice_arch":{let o=E.st==="peaks",u=7+Math.floor(t.r*3),p=11+Math.floor(t.r*5);for(let d=-u;d<=u;d++){let m=Math.round(p*Math.cos(d/(u+1)*(Math.PI*.5))+(l(d,1,4)-.5)*1.4),h=Math.abs(d)>=u-1,g=h?-4:Math.max(m-3,4);for(let v=g;v<=m+1;v++)for(let x=-1;x<=1;x++){if(Math.abs(x)===1&&!h&&l(d,v,x)<.32)continue;let[y,M]=f(d,x),w=l(d,v,x),b=v>m?e.snow:o&&h&&v<4&&w<.65?e.stone:w<.45?e.blue_ice:w<.85?e.packed_ice:e.ice;n(y,v,M,b)}if(!h&&Math.abs(d)%2===1){let[v,x]=f(d,0),y=1+Math.floor(l(d,5,1)*3);for(let M=1;M<=y;M++)n(v,g-M,x,M===y?e.ice:e.blue_ice)}}break}case"basalt_cluster":{let o=e.blackstone??e.basalt,u=e.magma??e.glowstone;for(let p=0;p<12;p++){let d=Math.round((l(p,1,7)-.5)*11),m=Math.round((l(p,2,7)-.5)*11),h=6+Math.floor(l(p,3,7)*15),g=l(p,4,7)<.55?1:0;for(let v=-4;v<=h;v++)for(let x=-g;x<=g;x++)for(let y=-g;y<=g;y++){if(Math.abs(x)+Math.abs(y)>g)continue;let M=l(d+x,v,m+y);n(d+x,v,m+y,v===h?e.basalt_top:v<=1&&M<.18?u:M<.25?o:e.basalt)}}for(let p=-1;p<=1;p++)for(let d=-1;d<=1;d++)n(p,0,d,p===0&&d===0?e.lava:u);break}case"fossil":{let o=e.calcite??e.silver_sand,u=E.st==="badlands",p=u?e.red_sand:e.desert_sand,d=u?e.tc_orange:e.sandstone,m=5+Math.floor(t.r*4);for(let h=-m-1;h<=m+1;h++)for(let g=-4;g<=4;g++){let v=Math.abs(h)===m+1||Math.abs(g)===4;for(let x=-6;x<=-1;x++){if(v&&x>=-1)continue;let[y,M]=f(h,g);n(y,x,M,x===-1?p:d)}}for(let h=-m;h<=m;h++){let[g,v]=f(h,0);n(g,0,v,o),h&1||n(g,1,v,o)}for(let h=-m+1;h<m;h+=2){let g=1-Math.abs(h)/(m+4),v=Math.max(2,Math.round(4*g));for(let x of[-1,1]){let[y,M]=f(h,0),w=0;for(let b=1;b<=v;b++){let S=b<=2?b:v+1-Math.floor((b-2)*.5),[T,R]=f(h,x*b);if(c(y,w,M,T,S,R,o),y=T,w=S,M=R,b===v){n(T,S+1,R,o);let[A,C]=f(h,x*(b-1));c(T,S+1,R,A,S+2,C,o)}}}}break}case"reef":{let o=[e.coral_blue,e.coral_pink,e.coral_purple,e.coral_yellow,e.coral_red??e.coral_pink],u=E.st==="shore"?Math.floor(E.water)-t.y-3:99,p=(h,g,v,x)=>{g<=u&&n(h,g,v,x)},d=[[0,0,4.2*s.scXZ,0],[Math.round(6*s.sx),Math.round(3*s.sz),3.4*s.scXZ,1],[Math.round(-6*s.sx),Math.round(2*s.sz),3.5*s.scXZ,2],[Math.round(2*s.sx),Math.round(-6*s.sz),3.2*s.scXZ,3],[Math.round(-5*s.sx),Math.round(-5*s.sz),3*s.scXZ,4]];for(let h=0;h<d.length;h++){let[g,v,x,y]=d[h],M=(y+Math.floor(t.r*5))%5,w=o[M],b=o[(M+1)%5],S=Math.ceil(x+1);for(let T=-2;T<=Math.ceil(x);T++)for(let R=-S;R<=S;R++)for(let A=-S;A<=S;A++)R*R+A*A+(T*1.45)**2>x*x+l(g+R,v+A,T)*1.8||p(g+R,T,v+A,l(R,T,A+h)<.24?b:w)}let m=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]];for(let h=0;h<11;h++){let g=h/11*Math.PI*2+s.phase,v=(h<3?2.5+h*1.2:5.5+l(h,1,19)*5)*s.scXZ,x=Math.round(Math.cos(g)*v),y=Math.round(Math.sin(g)*v),M=o[(h+Math.floor(t.r*5))%5],w=o[(h+2+Math.floor(t.r*5))%5],b=2+Math.floor(l(h,2,19)*3);for(let T=-1;T<=b;T++)p(x,T,y,M);let S=3+h%2;for(let T=0;T<S;T++){let[R,A]=m[(h*3+T*2)%m.length],C=3+Math.floor(l(h,T,23)*4),P=x,k=y,I=b;for(let D=1;D<=C;D++){let N=D===1||D===3?P+R:P,H=D===1||D===3?k+A:k,Y=I+(D===1?0:1),G=D===C&&l(h,T,27)<.35?w:M;N!==P&&p(N,I,k,G),H!==k&&p(N,I,H,G),p(N,Y,H,G),P=N,I=Y,k=H,D===2&&C>=5&&(p(P-A,I,k,M),p(P-A,I,k+R,M),p(P-A,I+1,k+R,M))}T===0&&e.sea_pickle!=null&&l(h,T,31)<.55&&p(P,I+1,k,e.sea_pickle)}}if(e.bubbles!=null&&E.st!=="shore")for(let[h,g]of[[0,0],[5,-3],[-4,4]])for(let v=3;v<=9;v++)n(h,v,g,e.bubbles);break}case"iceberg":{let o=_(9+Math.floor(t.r*4)),u=[[0,0,11.4*s.sx,9*s.sz,o],[Math.round(6*s.sx),Math.round(2*s.sz),6.8*s.sx,5.6*s.sz,Math.floor(o*.68)],[Math.round(-5.6*s.sx),Math.round(-2*s.sz),6.2*s.sx,5.2*s.sz,Math.floor(o*.58)]];for(let p=-14;p<=14;p++)for(let d=-11;d<=11;d++){let m=-99;for(let[v,x,y,M,w]of u){let b=p-v,S=d-x,T=Math.atan2(S,b),R=1+.13*Math.cos(T*4+s.phase),A=Math.hypot(b/(y*R),S/(M*R));if(A>1)continue;let C=A<.38?w:Math.floor(w*Math.pow(1-(A-.38)/.62,.85));C>m&&(m=C)}if(m<-2)continue;let[h,g]=f(p,d);for(let v=-8;v<=m;v++){let x=l(p,v,d),y=v>=m-1?e.snow:x<.34?e.blue_ice:x<.88?e.packed_ice:e.ice;n(h,v,g,y)}}break}case"soul_fossil":{let o=e.calcite??e.silver_sand,u=e.soul_soil??e.basalt,p=e.soul_fire,d=10;for(let m=-d;m<=d;m++){let[h,g]=f(m,0);if(n(h,-1,g,u),n(h,0,g,o),n(h,1,g,o),Math.abs(m)%2===0&&n(h,2,g,o),!(m&1)){let v=1-Math.abs(m)/(d+6),x=Math.max(3,Math.round(5*v));for(let y of[-1,1])for(let M=1;M<=x;M++){let[w,b]=f(m,y*M),S=M<=2?M+1:4+(M-2);if(n(w,S,b,o),M===x){for(let A=1;A<=3;A++)n(w,S+A,b,o);let[T,R]=f(m,y*(M-1));n(T,S+4,R,o)}}}}for(let m=0;m<10;m++){let h=Math.round((l(m,1,17)-.5)*(d*2+2)),g=(m&1?1:-1)*(3+Math.floor(l(m,2,17)*3)),[v,x]=f(h,g);n(v,-1,x,u),n(v,0,x,u),p!=null&&n(v,1,x,p)}break}case"lavaspire":{let o=e.blackstone??e.basalt,u=e.magma??e.glowstone,p=24+Math.floor(t.r*14),d=9,m=7.8;for(let v=-10;v<=10;v++)for(let x=-9;x<=9;x++){let y=Math.atan2(x,v),M=1+.14*Math.cos(y*4+t.r*6.28),w=Math.hypot(v/(d*M),x/(m*M));if(w>1)continue;let b=Math.floor(p*Math.pow(1-w,.86)),[S,T]=f(v,x);for(let R=-4;R<=b;R++){let A=l(v,R,x),C=R<5&&A<.62?o:A<.08?e.glowstone:A<.22?u:A<.42?e.basalt:e.netherrack;n(S,R,T,C)}}for(let v=-1;v<=1;v++)for(let x=-1;x<=1;x++)n(v,p,x,v===0&&x===0?e.lava:e.glowstone);let h=Math.floor(p*.72),g=5;for(let v of[1,-1]){for(let b=1;b<=g;b++){let[S,T]=f(0,v*b);n(S,h,T,o),n(S,h+1,T,e.lava)}let[x,y]=f(0,v*(g+1));for(let b=h+1;b>=-1;b--)if(n(x,b,y,e.lava),b<h-4){let[S,T]=f(1,v*(g+1));n(S,b,T,e.lava)}let[M,w]=f(0,v*(g+2));for(let b=-2;b<=2;b++)for(let S=-2;S<=2;S++){let T=Math.abs(b)===2||Math.abs(S)===2;n(M+b,-1,w+S,T?u:e.lava)}}break}case"obsidian_spire":{let o=e.magma??e.glowstone,u=22+Math.floor(t.r*18);for(let p=-3;p<=u;p++){let d=Math.max(0,Math.round((1-p/(u+2))*3.8));for(let m=-d;m<=d;m++)for(let h=-d;h<=d;h++){if(m*m+h*h>d*d+.7)continue;let g=l(m,p,h);n(m,p,h,g<.08?o:g<.14?e.glowstone:g<.34?e.basalt:e.obsidian)}}n(0,u+1,0,o);break}case"dripstone_cluster":{let o=e.dripstone??e.tc_brown,u=e.tuff??e.stone,p=e.deepslate??e.stone,d=e.pointed_dripstone_up??o;for(let h=-8;h<=8;h++)for(let g=-8;g<=8;g++){let v=h*h+g*g;v>64||(v<=22?(n(h,-1,g,p),n(h,0,g,v<=12?e.water:l(h,g,19)<.55?o:u)):l(h,g,20)<.72&&n(h,0,g,l(h,g,21)<.55?o:u))}let m=28+Math.floor(t.r*7);for(let h=-2;h<=m;h++){let g=Math.abs(h/m-.5)*2,v=g>.7?3:g>.4?2:g>.14?1:0;for(let x=-v;x<=v;x++)for(let y=-v;y<=v;y++){if(Math.abs(x)+Math.abs(y)>v+(g>.85?1:0))continue;let M=l(x,h,y);n(x,h,y,h<=1&&M<.35?u:M<.82?o:e.tc_brown)}}for(let h=0;h<14;h++){let g=h/14*Math.PI*2+t.r*2.5+(l(h,2,14)-.5)*.4,v=3.2+l(h,1,14)*5.2,x=Math.round(Math.cos(g)*v),y=Math.round(Math.sin(g)*v),M=7+Math.floor(Math.pow(l(h,3,14),1.1)*20);for(let w=-2;w<=M;w++){let b=w<M*.25?2:w<M*.62?1:0;for(let S=-b;S<=b;S++)for(let T=-b;T<=b;T++){if(Math.abs(S)+Math.abs(T)>b)continue;let R=l(x+S,w,y+T),A=w<=0&&R<.38?u:R<.82?o:e.tc_brown;n(x+S,w,y+T,A)}}n(x,M+1,y,d)}n(4,1,-3,e.shroomlight),n(-4,1,3,e.shroomlight);break}case"magma_fissure":{let o=e.dripstone??e.tc_brown,u=e.deepslate??e.basalt,p=e.tuff??e.stone,d=e.magma??e.glowstone,m=8;for(let h=-m;h<=m;h++)for(let g=-4;g<=4;g++){let[v,x]=f(h,g);if(Math.abs(g)<=1)n(v,-2,x,e.obsidian),n(v,-1,x,e.lava),n(v,0,x,e.lava);else{let y=1+Math.floor(l(h,g,31)*4);for(let M=-2;M<=y;M++){let w=l(h,M,g),b=w<.14?d:w<.48?o:w<.78?e.basalt:p;n(v,M,x,b)}}}for(let h of[-4,4]){let[g,v]=f(h,-3),x=12+Math.floor(l(h,3,33)*10);for(let y=0;y<=x;y++){let M=y<x*.35?2:y<x*.7?1:0;for(let w=-M;w<=M;w++)for(let b=-M;b<=M;b++)Math.abs(w)+Math.abs(b)>M||n(g+w,y,v+b,y<2?e.basalt:o)}}for(let h=-1;h<=1;h++){let[g,v]=f(h,-4),[x,y]=f(h,-3);for(let M=-1;M<=20;M++)n(g,M,v,M%5===0?e.obsidian:u),M<=18&&(h===0||M<14)&&n(x,M,y,e.lava)}break}case"amethyst_geode":{let o=e.amethyst??e.coral_purple,u=e.amethyst_cluster??o,p=e.calcite??e.tc_white,d=e.deepslate??e.basalt,m=8;for(let h=-2;h<=m*2-1;h++){let g=h-m+1;for(let v=-m;v<=m;v++)for(let x=-m;x<=m;x++){let y=Math.hypot(v,g,x);if(y>m+.45||y<m-2.8)continue;let[M,w]=f(v,x);M>1&&g>-3||(y>m-.95?n(M,h,w,l(v,h,x)<.62?e.basalt:e.obsidian):y>m-1.85?n(M,h,w,p):n(M,h,w,y<m-2.35&&l(v,h,x)<.3?u:o))}}for(let[h,g,v]of[[0,0,7],[-2,1,6],[1,-2,5],[-3,-2,6],[-1,3,5],[-4,0,8]]){let[x,y]=f(h,g);for(let M=1;M<=v;M++)n(x,M,y,M===v?u:o)}for(let h=1;h<=5;h++)for(let g=-3;g<=3;g++){let[v,x]=f(h,g);n(v,-1,x,d),Math.abs(g)<=2&&h<=4&&n(v,0,x,e.water)}n(0,1,0,e.shroomlight);break}case"lush_waterfall":{let o=e.deepslate??e.stone,u=e.tuff??e.stone,p=e.azalea_leaves??e.moss,d=e.glow_berries??e.vine,m=22+Math.floor(t.r*10),h=9;for(let b=-8;b<=m;b++){let S=Math.max(0,b)/m,T=Math.round(7-S*2.5),R=b>=m-3?Math.round(3.4*((b-(m-4))/4)):0,A=Math.round(h*(1-S*.16));for(let C=-A;C<=A;C++){let P=Math.round(C*C/(h*2.8)),k=Math.min(4,1-P+R);for(let I=-T;I<=k;I++){let[D,N]=f(C,I),H=l(C,b,I),Y=b===m||b>=m-1&&I>=k-1,G=b>2&&b%6===0&&I>=k-1,rt=Y?H<.52?p:e.moss:G?H<.42?p:e.moss:b<=3?H<.48?e.clay:H<.78?e.moss:o:H<.24?e.moss:H<.56?e.stone:H<.8?u:o;n(D,b,N,rt)}}}for(let[b,S,T]of[[-6,0,m+1],[6,0,m+1],[-7,1,7],[7,1,13],[-5,1,16]]){let[R,A]=f(b,S);if(T>m)for(let P=m;P<=m+3;P++)n(R,P,A,e.tree);let C=T>m?3:2;for(let P=-C;P<=C;P++)for(let k=-C;k<=C;k++)for(let I=0;I<=2;I++)P*P+k*k+I*I*1.4>(C===3?9:4)||n(R+P,(T>m?m+3:T)+I,A+k,l(P+b,I,k+S)<.72?p:e.moss)}for(let b=-h+1;b<=h-1;b++){if(Math.abs(b)<=1)continue;let S=Math.round(b*b/(h*2.8));for(let T=0;T<2;T++){if(l(b,T,17)>.78)continue;let[R,A]=f(b,Math.min(4,3-S+T)),C=6+Math.floor(l(b,T+3,19)*11);for(let P=1;P<=C&&!(m-2-P<=2);P++)n(R,m-2-P,A,d)}}for(let b=-1;b<=m;b++)for(let S=-1;S<=1;S++){let[T,R]=f(S,(b>=m-2,2));if(n(T,b,R,e.water),b===m){let[A,C]=f(S,1);n(A,b,C,e.water)}}for(let b=-8;b<=8;b++)for(let S=0;S<=8;S++){let T=b*b/48+(S-4)*(S-4)/18;if(T>1.15)continue;let[R,A]=f(b,S);n(R,-4,A,o),n(R,-3,A,e.stone),n(R,-2,A,T<=.62?e.clay:e.moss),n(R,-1,A,T<=.62?e.water:e.clay),n(R,0,A,T<=.68?e.water:l(b,S,4)<.58?e.moss:e.clay),T>.72&&T<1.06&&l(b,S,9)<.28&&n(R,1,A,p)}let[g,v]=f(0,3);n(g,-2,v,e.shroomlight);let[x,y]=f(-3,4);n(x,-2,y,e.shroomlight);let[M,w]=f(0,1);n(M,m-3,w,e.shroomlight);break}case"lush_grotto":{let o=e.deepslate??e.stone,u=e.tuff??e.stone,p=e.azalea_leaves??e.moss,d=e.glow_berries??e.vine,m=16+Math.floor(t.r*6);for(let w=-8;w<=8;w++)for(let b=-7;b<=7;b++){let S=w*w/64+b*b/49;if(S>1.05)continue;let[T,R]=f(w,b),A=(-b+6)/13,C=Math.max(0,1-S),P=Math.max(0,Math.round(A*7.5*Math.pow(C,.35))),k=b>=0&&b<=5&&Math.abs(w)<=4&&w*w/20+(b-2.6)*(b-2.6)/8<=1;if(k){n(T,-4,R,o),n(T,-3,R,e.stone),n(T,-2,R,l(w,b,3)<.72?e.clay:e.moss),n(T,-1,R,e.water),n(T,0,R,e.water);continue}for(let I=-6;I<=P;I++){let D=l(w,I,b),H=I===P?D<.62?e.moss:D<.84?e.clay:e.stone:I===P-1&&D<.34?e.clay:I<=-2?o:D<.56?e.stone:u;n(T,I,R,H)}!k&&P<=4&&S<.88&&l(w,b,11)<.22&&(n(T,P+1,R,p),l(w,b,12)<.52&&n(T,P+2,R,p))}for(let w=-7;w<=7;w++){let b=-6+Math.round(w*w/14),S=Math.round(m-w*w/18);for(let T=2;T<=S;T++){let R=T>=S-3;for(let A=b-1;A<=b+(R?5:1);A++){if(!R&&A>b+1)continue;let[C,P]=f(w,A),k=l(w,T,A),I=T===S?k<.52?p:e.moss:R&&A>=b+2?k<.65?e.moss:p:k<.22?e.moss:k<.58?e.stone:k<.82?u:o;n(C,T,P,I)}}for(let T=2;T<=5;T++){if(l(w,T,19)>.68)continue;let[R,A]=f(w,b+T),C=5+Math.floor(l(w,T,23)*8);for(let P=1;P<=C&&!(S-3-P<=2);P++)n(R,S-3-P,A,d)}}let[h,g]=f(0,-4);for(let w=0;w<=Math.min(12,m-4);w++)n(h,w,g,e.water);let[v,x]=f(0,2);n(v,-2,x,e.shroomlight);let[y,M]=f(-3,-3);n(y,5,M,e.shroomlight);break}case"glacial_ridge":{let o=E.st==="peaks",u=Math.min(15,Math.max(9,Math.round((12+Math.floor(t.r*2))*s.sx))),p=_(10+Math.floor(t.r*5)),d=Math.min(10.5,8.6*s.sz);for(let m=-u;m<=u;m++){let h=Math.pow(Math.max(0,1-Math.abs(m)/(u+1)),.78),g=Math.round(p*h*(.86+.14*Math.cos(m*.35+s.phase))),v=Math.max(3,Math.round(d*(.48+.52*h)));for(let x=-v;x<=v;x++){let y=Math.max(0,1-Math.abs(x)/(v+.8)),M=Math.floor(g*Math.pow(y,.86));if(M<-2)continue;let[w,b]=f(m,x);for(let S=-8;S<=M;S++){let T=l(m,S,x),A=S>=M-1||S>=M-2&&x>=0?e.snow:o&&S<4&&T<.76?T<.38?e.tuff??e.stone:e.stone:T<.38?e.blue_ice:T<.88?e.packed_ice:e.ice;n(w,S,b,A)}}}break}case"mesa_arch":{let o=10+Math.floor(t.r*3),u=14+Math.floor(t.r*5),p=[e.tc_brown,e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_orange,e.tc_red];for(let d=-o-4;d<=o+4;d++){let m=Math.abs(d),h=Math.min(1,m/(o+4.2)),g=Math.round(u*Math.pow(Math.cos(h*(Math.PI*.47)),.85)),v=o-2.5,x=m<v?Math.round((u-4.2)*Math.pow(Math.cos(m/v*(Math.PI*.5)),.78)):-10,y=m<v?Math.max(x,4):-10;for(let M=y;M<=g;M++){let w=Math.max(0,M)/Math.max(1,u),b=m>=v?Math.round(3.6-w*1.4):M>=g-2?2:1,S=p[(Math.floor((M+10)/2)%p.length+p.length)%p.length];for(let T=-b;T<=b;T++){if(Math.abs(T)===b&&b>=2&&(Math.abs(d)+M)%3===0&&m<v)continue;let[R,A]=f(d,T);n(R,M,A,M===g&&l(d,T,3)<.22?e.red_sand:S)}}}break}case"bamboo_grove":{for(let o=-6;o<=6;o++)for(let u=-6;u<=6;u++){let p=o*o+u*u;if(!(p>38))if(n(o,-2,u,e.stone),n(o,-1,u,e.mossycobble),p<=6)n(o,0,u,e.water);else{let d=l(o,u,4);n(o,0,u,d<.58?e.moss:d<.82?e.mossycobble:e.grass)}}for(let[o,u,p]of[[-3,-2,3],[4,-1,4],[-1,4,3]])for(let d=0;d<=p;d++)for(let m=-1;m<=1;m++)for(let h=-1;h<=1;h++)Math.abs(m)+Math.abs(h)>(d<p?2:1)||n(o+m,d,u+h,d===p?e.moss:l(o+m,d,u+h)<.6?e.mossycobble:e.stone);for(let o=0;o<24;o++){let u=o/24*Math.PI*2+t.r*3,p=2.6+l(o,1,15)*6.4,d=Math.round(Math.cos(u)*p),m=Math.round(Math.sin(u)*p),h=9+Math.floor(l(o,3,15)*13);for(let g=-1;g<=h;g++)n(d,g,m,g%3===0?e.moss:e.cactus);n(d+1,h-1,m,e.jungleleaves_o),n(d-1,h,m,e.jungleleaves_o),n(d,h,m+1,e.jungleleaves_o),n(d,h+1,m,e.jungleleaves_o)}break}case"desert_oasis":{for(let p=-8;p<=8;p++)for(let d=-8;d<=8;d++){let m=Math.atan2(d,p),h=1+.12*Math.sin(m*3+t.r*6.28),g=Math.hypot(p,d)/h;if(g<=4.3)n(p,-2,d,e.sandstone),n(p,-1,d,g<=2.4?e.clay:e.sand),n(p,0,d,e.water);else if(g<=7.4){n(p,-2,d,e.sandstone),n(p,-1,d,e.sand);let v=l(p,d,6);n(p,0,d,g<=5.8?v<.68?e.grass:e.moss:v<.55?e.grass:e.sand)}}let u=[[5,3,1,0,14],[-5,3,-1,0,12],[1,-6,0,-1,15],[-5,-4,-1,-1,11],[6,-3,1,-1,13]];for(let p=0;p<u.length;p++){let[d,m,h,g,v]=u[p],x=_(v+Math.floor(l(p,1,13)*2)),y=d,M=m,w=-1;n(y,-1,M,e.jungletree);for(let R=0;R<=x;R++){let A=y,C=M;(R===4||R===8||R===11)&&(A+=h,C+=g),c(y,w,M,A,R,C,e.jungletree),y=A,w=R,M=C}let b=e.leaves_o,S=e.jungleleaves_o;n(y,x+1,M,S),n(y,x+2,M,b);let T=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]];for(let R=0;R<T.length;R++){let[A,C]=T[R],P=A!==0&&C!==0,k=R&1?S:b;c(y,x+1,M,y+A,x+1,M+C,k),n(y+A,x+2,M+C,b),c(y+A,x+1,M+C,y+A*2,x+1,M+C*2,k),n(y+A*2,x,M+C*2,S),P?c(y+A*2,x,M+C*2,y+A*3,x-1,M+C*3,k):(n(y+A*3,x,M+C*3,k),n(y+A*3,x-1,M+C*3,S),n(y+A*4,x-1,M+C*4,b))}}for(let[p,d]of[[4,6],[-6,0],[3,-6]])for(let m=-1;m<=1;m++)for(let h=-1;h<=1;h++)Math.abs(m)+Math.abs(h)>1||n(p+m,1,d+h,m===0&&h===0?e.desert_sandstone:e.sandstone);break}case"desert_butte":{let o=_(19+Math.floor(t.r*7)),u=[[0,0,12.2*s.sx,9.6*s.sz,o],[Math.round(7*s.sx),Math.round(1.5*s.sz),6.8*s.sx,5.8*s.sz,Math.floor(o*.66)],[Math.round(-6.8*s.sx),Math.round(-1.8*s.sz),6.4*s.sx,5.4*s.sz,Math.floor(o*.58)]];for(let p=-15;p<=15;p++)for(let d=-12;d<=12;d++){let m=-99;for(let[v,x,y,M,w]of u){let b=p-v,S=d-x,T=Math.atan2(S,b),R=1+.14*Math.sin(T*4+s.phase)+.08*Math.cos(T*7-s.phase*.6),A=Math.hypot(b/(y*R),S/(M*R));if(A>1)continue;let C=Math.floor(w*Math.pow(1-A,.76));C>m&&(m=C)}if(m<-2)continue;let[h,g]=f(p,d);for(let v=-7;v<=m;v++){let x=l(p,v,d),y;if(v<=2)y=x<.52?e.desert_sand:x<.82?e.sand:e.sandstone;else if(v===m&&x<.58)y=x<.34?e.desert_sand:x<.65?e.sand:e.sandstone;else{let M=(Math.floor(v/3)%4+4)%4;y=M===0?e.sandstone:M===1?e.desert_sandstone:M===2?e.sandstone:e.desert_stone,x<.16&&(y=e.desert_sand)}n(h,v,g,y)}}break}case"sandstone_arch":{let o=8+Math.floor(t.r*3),u=11+Math.floor(t.r*4);for(let p=-o-3;p<=o+3;p++){let d=Math.abs(p),m=Math.min(1,d/(o+3.2)),h=Math.round(u*Math.pow(Math.cos(m*(Math.PI*.47)),.88)),g=o-2.2,v=d<g?Math.round((u-3.6)*Math.pow(Math.cos(d/g*(Math.PI*.5)),.8)):-7,x=d<g?Math.max(v,4):-7;for(let y=x;y<=h;y++){let M=Math.max(0,y)/Math.max(1,u),w=d>=g?Math.round(3.2-M*1.3):y>=h-1?2:1;for(let b=-w;b<=w;b++){if(Math.abs(b)===w&&w>=2&&d<g&&(Math.abs(p)+y)%3===0)continue;let[S,T]=f(p,b),R=y===h?e.desert_sandstone:y%4===0?e.desert_stone:y%2===0?e.desert_sandstone:e.sandstone;n(S,y,T,R)}}}break}case"waterfall_cliff":{let o=E.st==="peaks",u=E.st==="cherry",p=E.st==="jungle",d=E.st==="taiga",m=E.st==="meadow",h=E.st==="shore",g=(p?18:15)+Math.floor(t.r*9),v=p?6:5;for(let x=-4;x<=g;x++){let y=Math.max(2,Math.round(5.5-x/(g+2)*2.5));for(let M=-v;M<=v;M++)if(!(Math.abs(M)===v&&x>g*.65))for(let b=-y;b<=0;b++){let[S,T]=f(M,b),R=l(M,x,b),A=x%5===0&&b===0&&(p||d||m),C=x===g?o?e.snow:u||p||d||m?e.moss:e.grass:o&&x>g-3?e.snow:h&&x%4===0?e.sandstone:A?m?e.azalea_leaves??e.moss:e.moss:R<(d||p?.42:.25)?e.mossycobble:R<.55?e.cobble:e.stone;n(S,x,T,C)}}for(let x=0;x<=g;x++)for(let y=-1;y<=1;y++){if(Math.abs(y)===1&&x>g-2)continue;let[M,w]=f(y,1),b=o&&(Math.abs(y)===1||l(y,x,7)<.35);n(M,x,w,b?l(y,x,8)<.5?e.blue_ice:e.packed_ice:e.water)}for(let x=-5;x<=5;x++)for(let y=1;y<=6;y++){let M=x*x+(y-3)*(y-3);if(M>18)continue;let[w,b]=f(x,y);n(w,-1,b,e.clay),n(w,0,b,M<=9?o&&M>5?e.ice:e.water:o?e.snow:e.mossycobble)}if(u||p||d||m){if(u||p)for(let b of[-v+1,v-1]){let[S,T]=f(b,1),R=p?7:4;for(let A=1;A<=R;A++)n(S,g-A,T,u?e.cherry_leaves_o:e.vine)}let[x,y]=f(-v+2,-1),M=p?e.jungletree:u?e.cherry_log:d?e.pine:e.tree,w=p?e.jungleleaves_o:u?e.cherry_leaves_o:d?e.pine_needles_o:e.leaves_o;for(let b=g+1;b<=g+5;b++)n(x,b,y,M);for(let b=-2;b<=2;b++)for(let S=-2;S<=2;S++)for(let T=0;T<=2;T++)b*b+S*S+T*T>5||n(x+b,g+5+T,y+S,w)}break}case"coral_arch":{let o=9+Math.floor(t.r*3),u=13+Math.floor(t.r*4),p=[e.coral_blue,e.coral_pink,e.coral_purple,e.coral_yellow,e.coral_red??e.coral_pink];for(let d=-o-3;d<=o+3;d++){let m=Math.abs(d),h=Math.min(1,m/(o+3.2)),g=Math.round(u*Math.pow(Math.cos(h*(Math.PI*.47)),.86)),v=o-2.2,x=m<v?Math.round((u-3.6)*Math.pow(Math.cos(m/v*(Math.PI*.5)),.8)):-5,y=m<v?Math.max(x,4):-5;for(let M=y;M<=g;M++){let w=Math.max(0,M)/Math.max(1,u),b=m>=v?Math.round(3.4-w*1.4):M>=g-1?2:1;for(let S=-b;S<=b;S++){if(Math.abs(S)===b&&b>=2&&m<v&&l(d,M,S)<.35)continue;let[T,R]=f(d,S),A=p[(Math.floor((d+M+24)/3)%5+5)%5];n(T,M,R,A)}}if(Math.abs(d)%3===0&&m<=o+1){let[M,w]=f(d,0),b=p[(Math.abs(d)+2)%5],[S,T]=f(d>0?1:-1,d&1?1:-1);if(n(M,g+1,w,b),n(M,g+2,w,b),c(M,g+2,w,M+S,g+2,w+T,b),n(M+S,g+3,w+T,b),c(M,g+2,w,M-S,g+3,w,b),e.sea_pickle!=null&&Math.abs(d)<=3&&n(M,g+3,w,e.sea_pickle),d===0&&e.bubbles!=null)for(let R=g+4;R<=g+9;R++)n(M,R,w,e.bubbles)}}break}case"ice_spire_cluster":{let o=E.st==="peaks",u=[[0,0,8.2,7,17+Math.floor(t.r*6)],[5.5,-2.5,5.5,4.8,12+Math.floor(t.r*5)],[-5.2,3,5.2,4.5,11+Math.floor(t.r*4)]];for(let p=-11;p<=11;p++)for(let d=-10;d<=10;d++){let m=-99;for(let[v,x,y,M,w]of u){let b=p-v,S=d-x,T=Math.atan2(S,b),R=1+.14*Math.cos(T*4+t.r*6.28),A=Math.hypot(b/(y*R),S/(M*R));if(A>1)continue;let C=Math.floor(w*Math.pow(1-A,.86));C>m&&(m=C)}if(m<-2)continue;let[h,g]=f(p,d);for(let v=-4;v<=m;v++){let x=l(p,v,d),y=v>=m-1?e.snow:o&&v<3&&x<.65?e.stone:x<.36?e.blue_ice:x<.88?e.packed_ice:e.ice;n(h,v,g,y)}}break}case"ice_cathedral":{let o=22+Math.floor(t.r*5),u=[[0,0,11.5,9.2,o],[-7.2,1,6.2,5.6,Math.floor(o*.68)],[7.2,-1,6.2,5.6,Math.floor(o*.64)]];for(let p=-13;p<=13;p++)for(let d=-10;d<=10;d++){let m=-99;for(let[x,y,M,w,b]of u){let S=p-x,T=d-y,R=Math.atan2(T,S),A=1+.14*Math.cos(R*4+t.r*6.28),C=Math.hypot(S/(M*A),T/(w*A));if(C>1)continue;let P=Math.floor(b*Math.pow(1-C,.85));P>m&&(m=P)}if(m<-2)continue;let[h,g]=f(p,d),v=Math.abs(p)<=3?Math.round(7.5*Math.cos(p/3.8*(Math.PI*.5))):-99;for(let x=-5;x<=m;x++){if(x>=1&&x<=v&&Math.abs(d)<=5)continue;let y=l(p,x,d),w=x>=m-1||x>=m-2&&y<.45?e.snow:x<=v+2&&Math.abs(p)<=4||y<.36?e.blue_ice:y<.88?e.packed_ice:e.ice;n(h,x,g,w)}}break}case"ancient_oak":{let o=17+Math.floor(t.r*4),u=E.st==="meadow",p=e.azalea_leaves??e.leaves_o;for(let h=-6;h<=6;h++)for(let g=-6;g<=6;g++)h*h+g*g>34||(n(h,-2,g,e.dirt),n(h,-1,g,e.mossycobble),h*h+g*g<=26&&n(h,0,g,l(h,g,2)<.55?e.moss:e.grass));for(let h=0;h<6;h++){let g=h/6*Math.PI*2+t.r*2.1;for(let v=1;v<=5;v++){let x=Math.round(Math.cos(g)*v),y=Math.round(Math.sin(g)*v),M=Math.max(0,4-v);for(let w=-1;w<=M;w++)n(x,w,y,w===M&&v>=4&&l(x,y,5)<.45?e.moss:e.tree)}}for(let h=0;h<=Math.floor(o*.62);h++){let g=h<4?2.2:1.7,v=Math.ceil(g);for(let x=-v;x<=v;x++)for(let y=-v;y<=v;y++)x*x+y*y>g*g+.3||n(x,h,y,h<=2&&l(x,h,y)<.22?e.moss:e.tree)}let d=[[5,2,o-5,4.8],[-5,3,o-4,4.6],[2,-5,o-5,4.5],[-4,-4,o-6,4.2],[0,0,o-2,5.2]],m=Math.floor(o*.52);for(let h=0;h<d.length;h++){let[g,v,x,y]=d[h];c(0,m,0,g,x,v,e.tree),c(0,m-1,0,Math.round(g*.65),Math.round(m+(x-m)*.65)-1,Math.round(v*.65),e.tree);let M=Math.ceil(y);for(let w=-2;w<=3;w++)for(let b=-M;b<=M;b++)for(let S=-M;S<=M;S++){if(b*b+S*S+(w*1.45)**2>y*y+l(g+b,x+w,v+S)*3.5)continue;let R=l(g+b,x+w,v+S+h);n(g+b,x+w,v+S,u&&R<.24?p:e.leaves_o)}}for(let[h,g]of[[6,1],[-6,2],[1,-6],[-5,-3]]){let v=2+Math.floor(l(h,g,19)*3);for(let x=0;x<v;x++)n(h,o-8-x,g,e.vine)}break}case"limestone_arch":{let o=7+Math.floor(t.r*3),u=10+Math.floor(t.r*5),p=E.st==="meadow",d=e.calcite??e.stone,m=p?e.azalea_leaves??e.moss:e.moss;for(let v=-o-2;v<=o+2;v++){let x=Math.min(1,Math.abs(v)/(o+2.2)),y=Math.round(u*Math.cos(x*(Math.PI*.47))+(l(v,1,6)-.5)*1.6),M=Math.abs(v)>=o-1,w=M?-5:Math.max(y-3,4),b=M?2:1;for(let S=w;S<=y+1;S++)for(let T=-b;T<=b;T++){if(Math.abs(T)===b&&l(v,S,T)<.36)continue;let[R,A]=f(v,T),C=l(v,S,T+3),P=S>y?C<.48?m:e.grass:S%5===0&&C<.55?d:C<.38?e.mossycobble:C<.65?e.stone:e.cobble;n(R,S,A,P)}if(!M&&l(v,4,12)<.42){let[S,T]=f(v,l(v,5,12)<.5?-1:1),R=2+Math.floor(l(v,6,12)*3);for(let A=1;A<=R;A++)n(S,w-A,T,e.vine)}}let[h,g]=f(o-2,0);for(let v=0;v<=2;v++)for(let x=-1;x<=1;x++)for(let y=-1;y<=1;y++)Math.abs(x)+Math.abs(y)+v>3||n(h+x,Math.floor(u*.72)+v,g+y,p?m:e.leaves_o);break}case"boulder_cairn":{let o=E.st==="meadow",u=E.st==="plains",p=E.st==="arctic";if(u){let h=[[0,0,0,3.8*s.scXZ],[Math.round(3*s.sx),-1,0,2.5*s.scXZ],[Math.round(-3*s.sx),1,0,2.4*s.scXZ]];for(let[g,v,x,y]of h){let M=Math.ceil(y+1);for(let w=-3;w<=Math.ceil(y*.72);w++)for(let b=-M;b<=M;b++)for(let S=-M;S<=M;S++){if(b*b+S*S+(w*1.55)**2>y*y+l(g+b,v+S,x+w)*2.2)continue;let R=l(g+b,x+w,v+S),A=w>=Math.floor(y*.5);n(g+b,x+w,v+S,A?R<.55?e.grass:e.moss:R<.48?e.mossycobble:e.stone)}}for(let[g,v,x]of[[0,0,3],[3,-1,2],[-3,1,2]])n(g,x,v,e.azalea_leaves??e.moss);break}if(p){for(let h=-7;h<=7;h++)for(let g=-6;g<=6;g++){let v=Math.atan2(g,h),x=1+.14*Math.sin(v*3+s.phase),y=Math.hypot(h/(6.8*s.sx*x),g/(5.6*s.sz*x));if(y>1)continue;let M=Math.floor(4.8*s.scY*Math.pow(1-y,.78)),[w,b]=f(h,g);for(let S=-6;S<=M;S++)n(w,S,b,S===M?e.snow:l(h,S,g)<.55?e.stone:e.cobble)}break}let d=o?e.azalea_leaves??e.moss:e.moss,m=[[0,0,0,4.2*s.scXZ],[Math.round(-3*s.sx),1,1,3*s.scXZ],[Math.round(3*s.sx),Math.round(-2*s.sz),1,3.1*s.scXZ],[1,2,2,2.4*s.scXZ]];for(let[h,g,v,x]of m){let y=Math.ceil(x+1);for(let M=-4;M<=y;M++)for(let w=-y;w<=y;w++)for(let b=-y;b<=y;b++){if(w*w+b*b+(M*1.25)**2>x*x+l(h+w,g+b,v+M)*2.8)continue;let T=l(h+w,v+M,g+b),R=M>=Math.floor(x*.68);n(h+w,v+M,g+b,R&&T<.65?d:T<.44?e.mossycobble:T<.74?e.stone:e.cobble)}}if(o)for(let[h,g,v]of[[1,2,5],[-2,1,4],[3,-1,4]])n(h,v,g,e.azalea_leaves??e.moss);break}case"giant_darkoak":{let o=19+Math.floor(t.r*5);for(let d=-7;d<=7;d++)for(let m=-7;m<=7;m++)d*d+m*m>46||(n(d,-2,m,e.dirt),n(d,-1,m,e.mossycobble),d*d+m*m<=36&&n(d,0,m,l(d,m,3)<.68?e.moss:e.mossycobble));for(let d=0;d<6;d++){let m=d/6*Math.PI*2+t.r*1.9;for(let h=2;h<=6;h++){let g=Math.round(Math.cos(m)*h),v=Math.round(Math.sin(m)*h),x=Math.max(0,6-h);for(let y=-1;y<=x;y++)n(g,y,v,y===x&&h>=4&&l(g,v,4)<.5?e.moss:e.darkoak)}}let u=Math.floor(o*.62);for(let d=0;d<=u;d++){let m=d<4?2.8:d<10?2.2:1.8,h=Math.ceil(m);for(let g=-h;g<=h;g++)for(let v=-h;v<=h;v++){let x=g*g+v*v;if(x>m*m+.4)continue;let[y,M]=f(g,v);d>=1&&d<=4&&Math.abs(y)<=1&&M<=0&&x<2.2||n(y,d,M,d<=3&&l(g,d,v)<.25?e.moss:e.darkoak)}}n(0,2,0,e.shroomlight);for(let[d,m,h]of[[3,5,0],[-3,7,1],[0,6,3]])n(d,m,h,m&1?e.mush_red:e.mush_brown);let p=[[6,2,o-5,5.2],[-6,3,o-4,5],[2,-6,o-5,4.8],[-5,-4,o-6,4.6],[0,0,o-2,5.8]];for(let d=0;d<p.length;d++){let[m,h,g,v]=p[d];c(0,u-2,0,m,g,h,e.darkoak),c(0,u-3,0,Math.round(m*.7),Math.round(u-3+(g-u+2)*.7),Math.round(h*.7),e.darkoak);let x=Math.ceil(v);for(let y=-2;y<=3;y++)for(let M=-x;M<=x;M++)for(let w=-x;w<=x;w++)M*M+w*w+(y*1.55)**2>v*v+l(m+M,g+y,h+w)*3.2||n(m+M,g+y,h+w,e.darkoak_leaves_o)}for(let d=0;d<12;d++){let m=d/12*Math.PI*2+t.r*3,h=6+Math.floor(l(d,1,21)*4),g=Math.round(Math.cos(m)*h),v=Math.round(Math.sin(m)*h),x=4+Math.floor(l(d,2,21)*6);for(let y=0;y<x;y++)n(g,o-7-y,v,e.vine)}break}case"giant_spruce":{let o=24+Math.floor(t.r*5),u=(p,d,m,h)=>{for(let g=-3;g<=m-2;g++){let v=h?g<4?2:g<m*.55?1:0:g<3?1:0;for(let x=-v;x<=v;x++)for(let y=-v;y<=v;y++)v===2&&Math.abs(x)===2&&Math.abs(y)===2||v===1&&Math.abs(x)+Math.abs(y)>1&&g>=4||n(p+x,g,d+y,e.pine)}for(let g=5;g<=m+1;g++){let v=(g-5)/(m-4),x=.72+.28*((m-g)%3===0?1:(m-g)%3===1?.65:.35),y=(h?6.4:4.2)*Math.pow(Math.max(0,1-v),.82)*x,M=Math.ceil(y);for(let w=-M;w<=M;w++)for(let b=-M;b<=M;b++){let S=w*w+b*b;S>(y+l(p+w,g,d+b)*.7)**2||S===0&&g<m-1||n(p+w,g,d+b,e.pine_needles_o)}}n(p,m+2,d,e.pine_needles_o)};u(0,0,o,!0),u(6,4,Math.floor(o*.72),!1),u(-5,-5,Math.floor(o*.64),!1);for(let[p,d,m]of[[-4,3,3],[4,-4,4],[2,6,3]])for(let h=-2;h<=m;h++)for(let g=-2;g<=2;g++)for(let v=-2;v<=2;v++)g*g+v*v+h*h>m*m+1||n(p+g,h,d+v,h===m?e.moss:l(p+g,h,d+v)<.6?e.mossycobble:e.stone);break}case"giant_sequoia":{let o=E.st==="meadow",u=Math.min(48,_(33+Math.floor(t.r*10))),p=e.azalea_leaves??e.moss;for(let x=-10;x<=10;x++)for(let y=-10;y<=10;y++){let M=x*x+y*y;if(!(M>96)){if(n(x,-3,y,e.dirt),n(x,-2,y,e.stone),n(x,-1,y,e.mossycobble),o&&x>=-8&&x<=8&&Math.abs(y-(5+Math.round(Math.sin(x*.35)*1.4)))<=1&&M<=88)n(x,-1,y,e.clay),n(x,0,y,e.water);else if(M<=82){let w=l(x,y,5);n(x,0,y,w<.48?e.moss:w<.78?e.coniferous_litter??e.grass:e.grass),o&&M>=36&&w<.12&&n(x,1,y,p)}}}let d=(x,y,M,w,b)=>{let S=Math.floor(M*.54),T=(A,C,P,k)=>{let I=Math.sin(k*7+x*.4+y*.3),D=l(x+A,C>>2,y+P);return C<=2&&D<.2?e.moss:I>.25?D<.65?e.tc_red:e.tc_brown:I>-.35?D<.55?e.tc_brown:e.tc_red:D<.65?e.darkoak:e.pine};for(let A=-4;A<=M-2;A++){let C=Math.max(0,A)/M,P=A<9?Math.pow(1-Math.max(0,A)/9,1.55)*(b?2.1:1.1):0,k=w*(1-C*.58)+P,I=Math.ceil(k+1);for(let D=-I;D<=I;D++)for(let N=-I;N<=I;N++){let H=Math.atan2(N,D),Y=A<10?(.45+.55*Math.max(0,Math.cos(H*6+t.r*6.28)))*P*.55:0;Math.hypot(D,N)>k+Y||n(x+D,A,y+N,T(D,A,N,H))}}let R=b?8:5.2;for(let A=S;A<=M+2;A++){let C=(A-S)/Math.max(1,M+2-S),P=(M-A)%4,k=P===0?1:P===1?.84:P===2?.58:.34,I=Math.sin(Math.pow(C,.72)*Math.PI*.92+.18),D=R*I*k,N=Math.ceil(D+1);for(let H=-N;H<=N;H++)for(let Y=-N;Y<=N;Y++){let G=Math.hypot(H,Y);if(G<1.1&&A<M-1)continue;let rt=Math.atan2(Y,H),it=.82+.26*Math.cos(rt*5+(A>>2)*1.4+t.r*6);if(G>D*it)continue;let Rt=l(x+H,A,y+Y);P===1&&G<D*.55&&(Math.abs(H)<=1||Math.abs(Y)<=1)&&n(x+H,A-1,y+Y,e.tc_brown);let ht=G>D*it*.65&&Rt<.38?e.leaves_o:e.pine_needles_o;n(x+H,A,y+Y,ht)}}n(x,M+2,y,e.pine_needles_o),n(x,M+3,y,e.leaves_o)};d(0,0,u,2.55,!0);let[m,h]=f(7,-5);d(m,h,Math.floor(u*.74),1.65,!1);let[g,v]=f(-6,-4);for(let x=-2;x<=3;x++)for(let y=-2;y<=2;y++)for(let M=-2;M<=2;M++)y*y+M*M+x*x>7||n(g+y,x,v+M,x>=2?o?p:e.moss:l(g+y,x,v+M)<.6?e.mossycobble:e.stone);break}case"ancient_cherry":{let o=15+Math.floor(t.r*4);for(let h=-7;h<=7;h++)for(let g=-7;g<=7;g++)if(!(h*h+g*g>46)&&(n(h,-2,g,e.dirt),n(h,-1,g,e.stone),h*h+g*g<=36)){let v=l(h,g,3);n(h,0,g,v<.45?e.grass:v<.74?e.moss:e.cherry_leaves_o)}for(let h=0;h<5;h++){let g=h/5*Math.PI*2+t.r*2.4;for(let v=1;v<=5;v++){let x=Math.round(Math.cos(g)*v),y=Math.round(Math.sin(g)*v),M=Math.max(0,4-v);for(let w=-1;w<=M;w++)n(x,w,y,e.cherry_log)}}let u=t.dir?1:-1,p=Math.floor(o*.56),d=0;for(let h=-1;h<=p;h++){let g=h<=0?0:Math.round(Math.pow(h/Math.max(1,p),1.2)*3*u);c(d,Math.max(-1,h-1),0,g,h,0,e.cherry_log),d=g;let v=h<3?2:1;for(let x=-v;x<=v;x++)for(let y=-v;y<=v;y++)Math.abs(x)+Math.abs(y)>v||n(g+x,h,y,e.cherry_log)}let m=[[u*3+6,2,o-4,5.2],[u*3-5,3,o-3,4.8],[u*3+2,-5,o-5,4.6],[u*3-4,-4,o-4,4.4],[u*3+u,0,o-1,5.6]];for(let h=0;h<m.length;h++){let[g,v,x,y]=m[h];c(u*3,p-1,0,g,x,v,e.cherry_log);for(let M=0;M<=3;M++){let w=M===0?y*.96:M===1?y:M===2?y*.78:y*.45,b=Math.ceil(w);for(let S=-b;S<=b;S++)for(let T=-b;T<=b;T++)S*S+T*T>w*w+l(g+S,x+M,v+T)*1.4||n(g+S,x+M,v+T,e.cherry_leaves_o)}}for(let h=0;h<16;h++){let g=h/16*Math.PI*2+t.r*4,v=5+l(h,1,29)*5,x=Math.round(u*3+Math.cos(g)*v),y=Math.round(Math.sin(g)*v),M=3+Math.floor(l(h,2,29)*5);for(let w=0;w<M;w++)n(x,o-5-w,y,w>=M-2?e.cherry_leaves:e.cherry_leaves_o)}break}case"cherry_arch":{let o=7+Math.floor(t.r*3),u=10+Math.floor(t.r*5);for(let h=-o-1;h<=o+1;h++){let g=Math.min(1,Math.abs(h)/(o+1.6)),v=Math.round(u*Math.cos(g*(Math.PI*.47))+(l(h,1,7)-.5)*1.4),x=Math.abs(h)>=o-1,y=x?-4:Math.max(v-3,4),M=x?2:1;for(let w=y;w<=v+1;w++)for(let b=-M;b<=M;b++){if(Math.abs(b)===M&&!x&&l(h,w,b)<.35)continue;let[S,T]=f(h,b),R=l(h,w,b+2),A=w>v?R<.58?e.moss:e.cherry_leaves_o:R<.44?e.mossycobble:R<.74?e.stone:e.cobble;n(S,w,T,A)}if(!x&&l(h,3,14)<.56){let[w,b]=f(h,l(h,4,14)<.5?-1:1),S=2+Math.floor(l(h,5,14)*4);for(let T=1;T<=S;T++)n(w,y-T,b,T===S?e.cherry_leaves:e.cherry_leaves_o)}}let[p,d]=f(-o+2,0),m=Math.floor(u*.78);for(let h=m;h<=m+5;h++)n(p,h,d,e.cherry_log);for(let h=-4;h<=4;h++)for(let g=-4;g<=4;g++)for(let v=-1;v<=3;v++)h*h+g*g+(v*1.4)**2>15+l(h,v,g)*3||n(p+h,m+5+v,d+g,e.cherry_leaves_o);break}case"giant_kapok":{let o=25+Math.floor(t.r*6);for(let d=0;d<6;d++){let m=d/6*Math.PI*2+t.r*2.2;for(let h=2;h<=6;h++){let g=Math.round(Math.cos(m)*h),v=Math.round(Math.sin(m)*h),x=Math.max(0,8-h);for(let y=-3;y<=x;y++)n(g,y,v,y===x&&h>=4&&l(g,v,6)<.5?e.moss:e.jungletree)}}let u=Math.floor(o*.78);for(let d=-3;d<=u+2;d++){let m=d<6?2.4:d<u-4?1.8:1.5,h=Math.ceil(m);for(let g=-h;g<=h;g++)for(let v=-h;v<=h;v++)g*g+v*v>m*m+.3||n(g,d,v,l(g,d,v)<.12?e.moss:e.jungletree)}let p=[[6,3,u+2,5.4],[-6,2,u+3,5.2],[2,-6,u+2,5],[-5,-5,u+1,4.8],[0,0,o-1,6]];for(let d=0;d<p.length;d++){let[m,h,g,v]=p[d];c(0,u-3,0,m,g,h,e.jungletree);let x=Math.ceil(v);for(let y=-1;y<=2;y++)for(let M=-x;M<=x;M++)for(let w=-x;w<=x;w++)M*M+w*w+(y*2)**2>v*v+l(m+M,g+y,h+w)*3.5||n(m+M,g+y,h+w,e.jungleleaves_o)}for(let d=0;d<16;d++){let m=d/16*Math.PI*2+t.r*5,h=5.5+l(d,1,31)*5,g=Math.round(Math.cos(m)*h),v=Math.round(Math.sin(m)*h),x=7+Math.floor(l(d,2,31)*9);for(let y=0;y<x;y++)n(g,u-y,v,e.vine)}break}case"karst_spire":{let o=21+Math.floor(t.r*7),u=4.6+t.r*1.8,p=e.calcite??e.stone,d=e.tuff??e.stone;for(let m=-5;m<=o;m++){let h=Math.max(0,m)/o,g=m>=1&&m<=4?.84:1,v=u*g*(.36+.64*Math.pow(1-h,.58)),x=Math.ceil(v+2);for(let y=-x;y<=x;y++)for(let M=-x;M<=x;M++){let w=l(y,M,m>>1)*1.5;if(y*y+M*M>(v+w)*(v+w))continue;let b=l(y,m,M),S=m%6===0&&y*y+M*M>(v-.6)*(v-.6),T=m===o||S?e.moss:b<.14?p:b<.44?e.mossycobble:b<.72?e.stone:d;n(y,m,M,T)}}for(let m=0;m<10;m++){let h=m/10*Math.PI*2+t.r*3.1,g=u*.78,v=Math.round(Math.cos(h)*g),x=Math.round(Math.sin(h)*g),y=Math.floor(o*(.55+l(m,1,37)*.35)),M=5+Math.floor(l(m,2,37)*7);for(let w=0;w<M;w++)n(v,y-w,x,e.vine)}for(let m=o+1;m<=o+5;m++)n(0,m,0,e.jungletree);for(let m=-3;m<=3;m++)for(let h=-3;h<=3;h++)for(let g=0;g<=2;g++)m*m+h*h+g*g*1.5>10||n(m,o+5+g,h,e.jungleleaves_o);break}case"mesa_butte":{let o=_(18+Math.floor(t.r*6)),u=[e.tc_brown,e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_lgray,e.tc_orange,e.tc_red],p=[[0,0,12.6*s.sx,10.2*s.sz,o],[Math.round(6.8*s.sx),Math.round(-2.4*s.sz),7.2*s.sx,6*s.sz,Math.floor(o*.68)]];for(let d=-15;d<=15;d++)for(let m=-12;m<=12;m++){let h=-99;for(let[x,y,M,w,b]of p){let S=d-x,T=m-y,R=Math.atan2(T,S),A=1+.11*Math.sin(R*4+s.phase)+.06*Math.cos(R*6-s.phase*.5),C=Math.hypot(S/(M*A),T/(w*A));if(C>1)continue;let P=C<.34?b:Math.floor(b*Math.pow(1-(C-.34)/.66,.85));P>h&&(h=P)}if(h<-2)continue;let[g,v]=f(d,m);for(let x=-10;x<=h;x++){let y=u[(Math.floor((x+12)/2)%u.length+u.length)%u.length],M=x===h&&h>=o-2&&l(d,m,5)<.36;n(g,x,v,M?e.red_sand:y)}}break}case"sandstone_monolith":{let o=16+Math.floor(t.r*6);for(let u=-11;u<=11;u++)for(let p=-9;p<=9;p++){let d=Math.atan2(p,u),m=1+.12*Math.sin(d*4+t.r*6.28),h=Math.hypot(u/(10.5*m),p/(8.5*m));if(h>1)continue;let g=Math.floor(o*Math.pow(1-h,.78)),[v,x]=f(u,p);for(let y=-4;y<=g;y++){let M=y===g&&l(u,p,3)<.35?e.desert_sand:y%5===0?e.desert_stone:y%3===0?e.desert_sandstone:e.sandstone;n(v,y,x,M)}}break}case"sea_arch":{let o=8+Math.floor(t.r*3),u=11+Math.floor(t.r*4),p=[e.coral_blue,e.coral_pink,e.coral_yellow,e.coral_purple,e.coral_red??e.coral_pink];for(let d=-o-2;d<=o+2;d++){let m=Math.min(1,Math.abs(d)/(o+2.2)),h=Math.round(u*Math.cos(m*(Math.PI*.47))+(l(d,1,5)-.5)*1.5),g=Math.abs(d)>=o-1,v=g?-4:Math.max(h-3,4),x=g?2:1;for(let y=v;y<=h;y++)for(let M=-x;M<=x;M++){if(Math.abs(M)===x&&l(d,y,M)<.36)continue;let[w,b]=f(d,M),S=l(d,y,M+4),T=y===h&&S<.42?e.moss:y%4===0?e.sandstone:S<.38?e.mossycobble:S<.72?e.stone:e.deepslate??e.cobble;n(w,y,b,T)}if(Math.abs(d)%3===1&&l(d,3,19)<.72){let[y,M]=f(d,0),w=p[Math.abs(d)%5];n(y,h+1,M,w),l(d,4,19)<.55&&n(y,h+2,M,e.sea_pickle??w)}}if(e.bubbles!=null){let[d,m]=f(0,0);for(let h=0;h<=u-4;h++)n(d,h,m,e.bubbles)}break}case"kelp_spire":{let o=18+Math.floor(t.r*7),u=4.5+t.r*1.8,p=e.deepslate??e.stone,d=e.magma??e.glowstone;for(let m=-6;m<=6;m++)for(let h=-6;h<=6;h++){let g=m*m+h*h;g>34||(n(m,-2,h,p),n(m,-1,h,g<=10&&l(m,h,2)<.55?d:e.basalt),g<=14&&l(m,h,3)<.35&&n(m,0,h,d))}for(let m=0;m<=o;m++){let h=1-m/(o+2),g=u*(.28+.72*Math.pow(h,.74)),v=Math.ceil(g+2);for(let x=-v;x<=v;x++)for(let y=-v;y<=v;y++){if(x*x+y*y>(g+l(x,y,m>>1)*1.3)**2)continue;let M=l(x,m,y),w=m<=2&&M<.3?d:M<.28?e.mossycobble:M<.56?p:M<.8?e.basalt:e.stone;n(x,m,y,w)}}for(let m=0;m<10;m++){let h=m/10*Math.PI*2+t.r*3,g=3.2+l(m,1,23)*3,v=Math.round(Math.cos(h)*g),x=Math.round(Math.sin(h)*g),y=8+Math.floor(l(m,2,23)*(o-4));for(let M=0;M<=y;M++){let w=M%4===0?1:0,b=M%3===0?e.moss:M===y?e.jungleleaves_o:e.vine;n(v+w,M,x,b),w===1&&M>0&&n(v,M,x,e.vine)}}if(e.bubbles!=null)for(let[m,h,g]of[[0,0,o+1],[3,-1,1],[-3,2,1]])for(let v=0;v<8;v++)n(m,g+v,h,e.bubbles);e.sea_pickle!=null&&(n(2,o-2,0,e.sea_pickle),n(-2,o-3,1,e.sea_pickle));break}case"lava_arch":{let o=Math.max(0,Math.floor(E.lava)-t.y),u=e.blackstone??e.basalt,p=e.magma??e.glowstone,d=8+Math.floor(t.r*3),m=o+12+Math.floor(t.r*5);for(let h=-d-2;h<=d+2;h++){let g=Math.min(1,Math.abs(h)/(d+2.2)),v=Math.round(m*Math.cos(g*(Math.PI*.45))+(l(h,1,9)-.5)*1.8),x=Math.abs(h)>=d-1,y=x?-6:Math.max(v-4,o+5),M=x?2:1;for(let w=y;w<=v;w++)for(let b=-M;b<=M;b++){if(Math.abs(b)===M&&l(h,w,b)<.35)continue;let[S,T]=f(h,b),R=l(h,w,b+7),A=R<.1?p:R<.14?e.glowstone:R<.42?e.obsidian:R<.72?e.basalt:R<.88?u:e.netherrack;n(S,w,T,A)}}for(let h of[-3,2]){let g=Math.min(1,Math.abs(h)/(d+2.2)),v=Math.round(m*Math.cos(g*(Math.PI*.45)))-2,[x,y]=f(h,0);for(let M=Math.max(-2,o-1);M<=v;M++)n(x,M,y,e.lava)}break}case"nether_fungi_grove":{let o=e.weeping_vines;for(let p=-10;p<=10;p++)for(let d=-10;d<=10;d++){let m=Math.hypot(p/10,d/9.2);if(m>1)continue;let h=m<.48?3:m<.78?1:0,g=p-d>1;for(let v=-3;v<=h;v++)n(p,v,d,v===h?g?e.warped_nylium:e.crimson_nylium:e.netherrack)}let u=(p,d,m,h,g,v)=>{let x=v?e.warped_stem:e.crimson_stem,y=v?e.warped_wart:e.wart,M=h>=14;for(let b=m-1;b<=m+h;b++){let S=M?b<m+3?2:1:0;for(let T=-S;T<=S;T++)for(let R=-S;R<=S;R++)S===2&&Math.abs(T)===2&&Math.abs(R)===2||S===1&&Math.abs(T)===1&&Math.abs(R)===1||n(p+T,b,d+R,x)}let w=m+h;for(let b=-1;b<=4;b++){let S=b===-1||b===0?g:b===1?g*.94:b===2?g*.78:b===3?g*.52:Math.max(1,g*.25),T=Math.ceil(S);for(let R=-T;R<=T;R++)for(let A=-T;A<=T;A++){let C=R*R+A*A;if(C>S*S+1||b<=0&&C<(S-1.35)**2)continue;let P=l(p+R,w+b,d+A),k=b>=0&&b<=1&&P<.24;n(p+R,w+b,d+A,k?e.shroomlight:y)}}if(!v&&o!=null)for(let[b,S]of[[g,0],[-g,0],[0,g],[0,-g],[g-1,g-1],[-g+1,-g+1]]){let T=3+Math.floor(l(p+b,d+S,11)*6);for(let R=1;R<=T;R++)n(p+b,w-1-R,d+S,o)}else n(p+1,w-1,d,e.shroomlight),n(p-1,w-1,d,e.shroomlight)};u(-1,-1,3,17+Math.floor(t.r*4),5.5,!1),u(5,3,1,14+Math.floor(t.r*4),4.5,!0),u(-6,4,1,11+Math.floor(t.r*3),3.6,!1),u(6,-4,1,12+Math.floor(t.r*3),3.8,!0),u(-5,-6,0,9+Math.floor(t.r*3),3.2,!1);break}case"sculk_outcrop":{let o=e.sculk??e.deepslate,u=e.sculk_catalyst??o,p=e.deepslate??e.basalt,d=e.tuff??e.stone,m=e.blue_ice??u,h=_(12+Math.floor(t.r*5)),g=8.4*s.scXZ,v=[[0,0,g*(s.sx/s.scXZ),g*.85*(s.sz/s.scXZ),h],[Math.round(4.2*s.sx),Math.round(-2.4*s.sz),5.2*s.sx,4.5*s.sz,Math.max(6,h-4)],[Math.round(-4*s.sx),Math.round(2.2*s.sz),4.8*s.sx,4.2*s.sz,Math.max(5,h-5)]],x=new Map;for(let M=-9;M<=9;M++)for(let w=-9;w<=9;w++){let b=-99;for(let[A,C,P,k,I]of v){let D=M-A,N=w-C,H=Math.atan2(N,D),Y=1+.12*Math.sin(H*2+s.phase)+.08*Math.cos(H*3-s.phase*.6),G=Math.hypot(D/(P*Y),N/(k*Y));if(G>1)continue;let rt=I*Math.pow(1-G,.72),it=Math.floor(rt/2)*2;it>b&&(b=it)}if(b<0)continue;let[S,T]=f(M,w);x.set(M+","+w,b);let R=Math.sin(M*.32+t.r*5)+Math.cos(w*.32-t.r*3)>-.95;for(let A=-8;A<=b;A++){let C=A===b,P=A===b-1,k=l(M,A,w),I;C?I=R||k<.65?o:p:P&&R&&k<.78?I=o:I=A<=2||k<.58?p:k<.82?d:e.stone,n(S,A,T,I)}}let y=[[0,0],[-3,2],[3,2],[5,-2],[-5,-1],[1,-4],[-2,5],[4,4],[2,0],[-2,-2]];for(let M=0;M<y.length;M++){let[w,b]=y[M],S=x.get(w+","+b);if(S===void 0||S<1)continue;let[T,R]=f(w,b);n(T,S,R,u),M<4&&n(T,S+1,R,u)}for(let M=-3;M<=3;M++){let[w,b]=f(M,4);if(n(w,h-1,b,o),n(w,h,b,p),Math.abs(M)%2===1){let S=4+Math.floor(l(M,7,13)*4);for(let T=1;T<=S;T++)n(w,h-1-T,b,T===S?u:T===S-1?m:o)}}break}case"sculk_abyss_pillar":{let o=e.sculk??e.deepslate,u=e.sculk_catalyst??o,p=e.deepslate??e.basalt,d=e.tuff??e.stone,m=e.blue_ice??u,h=Math.min(48,_(31+Math.floor(t.r*12)));for(let v=-10;v<=h;v++){let x=Math.max(0,v)/h,y=v<11?Math.pow(1-Math.max(0,v)/11,1.45)*3.4:0,M=v>h-11?Math.pow((v-(h-11))/11,1.55)*4.2:0,w=2.6+y+M,b=Math.ceil(w+2);for(let S=-b;S<=b;S++)for(let T=-b;T<=b;T++){let R=Math.atan2(T,S),A=(.35+.65*Math.max(0,Math.cos(R*6+t.r*6.28)))*(.65+y*.42+M*.38),C=Math.hypot(S,T);if(C>w+A)continue;let[P,k]=f(S,T),I=l(S,v,T),D=C>w+A-1.15,N=v>4&&v<h-4&&v%7===0&&D,H=Math.sin(v*.22+R*2+t.r*5)>-.25,Y;N&&I<.48?Y=u:D&&(H||v>=h-8||v<=4)?Y=I<.14?u:o:Y=I<.62?p:I<.84?d:e.stone,n(P,v,k,Y)}}let g=10;for(let v=0;v<g;v++){let x=v/g*Math.PI*2+t.r*4.5,y=5.4+v%2*1.6,M=Math.round(Math.cos(x)*y),w=Math.round(Math.sin(x)*y),[b,S]=f(M,w),T=6+Math.floor(l(v,3,29)*11),R=h-3;for(let C=0;C<=T;C++){let P=R-C;if(P<=5)break;n(b,P,S,C>=T-1?u:C===T-2?m:o)}let A=Math.max(6,R-T);n(b,A-1,S,m),v%2===0&&n(b+(M>0?1:-1),A,S,u)}for(let v=0;v<6;v++){let x=v/6*Math.PI*2+t.r*6.28,y=Math.round(Math.cos(x)*6.2),M=Math.round(Math.sin(x)*6.2),[w,b]=f(y,M);n(w,1,b,o),n(w,2,b,u)}break}case"coastal_arch":{let o=Math.max(0,Math.floor(E.water)-t.y),u=8+Math.floor(t.r*3),p=o+_(11+Math.floor(t.r*4));for(let d=-u-2;d<=u+2;d++){let m=Math.min(1,Math.abs(d)/(u+2.2)),h=Math.round(p*Math.cos(m*(Math.PI*.44))+(l(d,1,8)-.5)*1.4),g=Math.abs(d)>=u-1,v=g?-6:Math.max(h-3,o+5),x=g?2:1;for(let y=v;y<=h;y++)for(let M=-x;M<=x;M++){if(Math.abs(M)===x&&l(d,y,M)<.36)continue;let[w,b]=f(d,M),S=l(d,y,M+6),T=y===h?S<.48?e.sandstone:e.stone:o>0&&y<=o+1?e.mossycobble:y%4===0?e.sandstone:S<.26?e.cobble:e.stone;n(w,y,b,T)}}break}}return i}var ye=6,ae=32,rs=class{constructor(t){let e=t.length,i=[];for(let m=0;m<e;m++){let h=t[(m-1+e)%e],g=t[m],v=t[(m+1)%e],x=t[(m+2)%e];for(let y=0;y<16;y++){let M=y/16,w=M*M,b=w*M,S=(T,R,A,C)=>.5*(2*R+(-T+A)*M+(2*T-5*R+4*A-C)*w+(-T+3*R-3*A+C)*b);i.push([S(h[0],g[0],v[0],x[0]),S(h[1],g[1],v[1],x[1])])}}i.push(i[0]);let s=[0];for(let m=1;m<i.length;m++)s.push(s[m-1]+Math.hypot(i[m][0]-i[m-1][0],i[m][1]-i[m-1][1]));let n=s[s.length-1],r=Math.floor(n);this.N=r;let a=this.X=new Float32Array(r),l=this.Z=new Float32Array(r),f=0;for(let m=0;m<r;m++){let h=m/r*n;for(;s[f+1]<h;)f++;let g=(h-s[f])/Math.max(1e-6,s[f+1]-s[f]);a[m]=at(i[f][0],i[f+1][0],g),l[m]=at(i[f][1],i[f+1][1],g)}let _=this.TX=new Float32Array(r),c=this.TZ=new Float32Array(r);for(let m=0;m<r;m++){let h=(m-2+r)%r,g=(m+2)%r,v=a[g]-a[h],x=l[g]-l[h],y=Math.hypot(v,x)||1;_[m]=v/y,c[m]=x/y}this.H=new Float32Array(r),this._computeCurvature();let o=1e9,u=-1e9,p=1e9,d=-1e9;for(let m=0;m<r;m++)o=Math.min(o,a[m]),u=Math.max(u,a[m]),p=Math.min(p,l[m]),d=Math.max(d,l[m]);this.bounds={minX:o,maxX:u,minZ:p,maxZ:d},this._buildGrid(),this.q={d:1e9,s:0,i:0,lat:0,h:0},this._q2={d:1e9,s:0,i:0,lat:0,h:0}}_computeCurvature(){let t=this.N,e=this.TX,i=this.TZ,s=new Float32Array(t),n=this.K=new Float32Array(t);for(let c=0;c<t;c++){let o=(c-4+t)%t,u=(c+4)%t;s[c]=(e[o]*i[u]-i[o]*e[u])*.125}for(let c=0;c<t;c++){let o=0;for(let u=-3;u<=3;u++)o+=s[(c+u+t)%t];n[c]=o/7}let r=this.kerbP=new Uint8Array(t),a=this.kerbM=new Uint8Array(t),l=.0048;for(let c=0;c<t;c++){let o=n[c];if(o>l){for(let u=-8;u<=10;u++)r[(c+u+t)%t]=1;for(let u=2;u<=24;u++)a[(c+u+t)%t]=1}else if(o<-l){for(let u=-8;u<=10;u++)a[(c+u+t)%t]=1;for(let u=2;u<=24;u++)r[(c+u+t)%t]=1}}let f=new Float32Array(t),_=this.raceLat=new Float32Array(t);for(let c=0;c<t;c++)f[c]=pt(n[c]*78,-.72,.72);for(let c=0;c<t;c++){let o=0;for(let u=-8;u<=8;u++)o+=f[(c+u+t)%t];_[c]=o/17}}setHeights(t,e,i=.085,s=1/0){let n=this.N,r=new Float32Array(n);for(let m=0;m<n;m++)r[m]=t(this.X[m],this.Z[m],m);let a=(m,h)=>{let g=Math.ceil(h*2.5),v=[],x=0;for(let M=-g;M<=g;M++){let w=Math.exp(-.5*(M/h)**2);v.push(w),x+=w}let y=new Float32Array(n);for(let M=0;M<n;M++){let w=0;for(let b=-g;b<=g;b++)w+=m[(M+b+n)%n]*v[b+g];y[M]=w/x}return y},l=a(r,28),f=8,_=Math.floor(n/f),c=.0011*f*f,o=i*f,u=new Float32Array(_),p=new Float32Array(_);for(let m=0;m<_;m++)p[m]=pt(l[Math.floor(m*n/_)],e,s),u[m]=p[m];for(let m=0;m<900;m++){if(m<600)for(let h=0;h<_;h++)u[h]+=(p[h]-u[h])*.02;for(let h=0;h<_;h++){let g=u[(h-1+_)%_],v=u[(h+1)%_],x=g-2*u[h]+v;x>c?u[h]+=(x-c)/2:x<-c&&(u[h]+=(x+c)/2)}for(let h=1;h<_*2;h++){let g=u[(h-1)%_],v=h%_;u[v]=pt(u[v],g-o,g+o)}for(let h=_*2;h>0;h--){let g=u[(h+1)%_],v=h%_;u[v]=pt(u[v],g-o,g+o)}for(let h=0;h<_;h++)u[h]=pt(u[h],e,s)}let d=new Float32Array(n);for(let m=0;m<n;m++){let h=m*_/n,g=Math.floor(h),v=h-g,x=u[(g-1+_)%_],y=u[g%_],M=u[(g+1)%_],w=u[(g+2)%_];d[m]=.5*(2*y+(-x+M)*v+(2*x-5*y+4*M-w)*v*v+(-x+3*y-3*M+w)*v*v*v)}if(d=a(d,6),s<1/0)for(let m=0;m<n;m++)d[m]=pt(d[m],e,s);this.H.set(d)}_buildGrid(){let n=this.bounds,r=this.N;this.gx0=Math.floor(n.minX-360),this.gz0=Math.floor(n.minZ-360),this.gw=Math.ceil((n.maxX-n.minX+2*360)/4),this.gh=Math.ceil((n.maxZ-n.minZ+2*360)/4);let a=this.gw*this.gh,l=this.gIdx=new Int32Array(a).fill(-1),f=this.gIdx2=new Int32Array(a).fill(-1),_=this.gDist=new Float32Array(a).fill(1e18),c=new Float32Array(a).fill(1e18),o=Math.ceil(340/4),u=(p,d)=>{let m=Math.abs(p-d);return Math.min(m,r-m)>36};for(let p=0;p<r;p+=2){let d=this.X[p],m=this.Z[p],h=Math.floor((d-this.gx0)/4),g=Math.floor((m-this.gz0)/4);for(let v=-o;v<=o;v++){let x=g+v;if(x<0||x>=this.gh)continue;let y=this.gz0+(x+.5)*4-m,M=y*y;if(!(M>340*340))for(let w=-o;w<=o;w++){let b=h+w;if(b<0||b>=this.gw)continue;let S=this.gx0+(b+.5)*4-d,T=S*S+M,R=x*this.gw+b;if(T<_[R]){let A=l[R];A>=0&&_[R]<2304&&u(p,A)&&_[R]<c[R]&&(c[R]=_[R],f[R]=A),_[R]=T,l[R]=p}else T<2304&&T<c[R]&&l[R]>=0&&u(p,l[R])&&(c[R]=T,f[R]=p)}}}this.G=4}setCrossing(t,e,i){this.cross={iLow:t,iUp:e,R:i,x:(this.X[t]+this.X[e])/2,z:(this.Z[t]+this.Z[e])/2},this.qa={d:1e9,s:0,i:0,lat:0,h:0},this.qb={d:1e9,s:0,i:0,lat:0,h:0},this.hint=null}_nearWin(t,e,i,s){let n=this.N,r=this.X,a=this.Z,l=1e18,f=i;for(let _=-200;_<=200;_++){let c=(i+_+n)%n,o=t-r[c],u=e-a[c],p=o*o+u*u;p<l&&(l=p,f=c)}return this._proj(t,e,f,s)}_nearAround(t,e,i,s){let n=this.N,r=this.X,a=this.Z,l=1e18,f=i;for(let _=-10;_<=10;_++){let c=(i+_+n)%n,o=t-r[c],u=e-a[c],p=o*o+u*u;p<l&&(l=p,f=c)}return this._proj(t,e,f,s)}near(t,e,i=!0){let s=this.cross;if(s){let n=t-s.x,r=e-s.z;if(n*n+r*r<85*85){let a=this._nearWin(t,e,s.iLow,this.qa),l=this._nearWin(t,e,s.iUp,this.qb),f;if(i&&this.hint!=null){let c=this.N,o=Math.min(Math.abs(a.s-this.hint),c-Math.abs(a.s-this.hint)),u=Math.min(Math.abs(l.s-this.hint),c-Math.abs(l.s-this.hint));f=o<=u?a:l}else f=a.d<s.R?a:l.d<a.d?l:a;let _=this.q;return _.d=f.d,_.s=f.s,_.i=f.i,_.lat=f.lat,_.h=f.h,_}}return this._near(t,e,i)}_near(t,e,i=!1){let s=this.q,n=Math.floor((t-this.gx0)/this.G),r=Math.floor((e-this.gz0)/this.G);if(n<0||r<0||n>=this.gw||r>=this.gh)return s.d=1e9,s.s=0,s.i=0,s.lat=0,s;let a=r*this.gw+n,l=this.gIdx[a];if(l<0)return s.d=1e9,s.s=0,s.i=0,s.lat=0,s;let f=this.N,_=this.X,c=this.Z;if(this.gDist[a]>60*60)return s.d=Math.hypot(t-_[l],e-c[l]),s.s=l,s.i=l,s.h=this.H[l],s.lat=0,s;this._nearAround(t,e,l,s);let o=this.gIdx2[a];if(o>=0){let u=this._nearAround(t,e,o,this._q2),p=u.d<s.d;if(i&&this.hint!=null&&s.d<14&&u.d<14){let d=Math.min(Math.abs(s.s-this.hint),f-Math.abs(s.s-this.hint));p=Math.min(Math.abs(u.s-this.hint),f-Math.abs(u.s-this.hint))<d}p&&(s.d=u.d,s.s=u.s,s.i=u.i,s.lat=u.lat,s.h=u.h)}return s}_proj(t,e,i,s){let n=this.N,r=this.X,a=this.Z,l=(i+1)%n,f=(i-1+n)%n,_,c,o,u=r[l]-r[i],p=a[l]-a[i],d=((t-r[i])*u+(e-a[i])*p)/(u*u+p*p||1);d<0?(u=r[i]-r[f],p=a[i]-a[f],d=pt(((t-r[f])*u+(e-a[f])*p)/(u*u+p*p||1),0,1),c=r[f]+u*d,o=a[f]+p*d,_=i-1+d):(d=Math.min(d,1),c=r[i]+u*d,o=a[i]+p*d,_=i+d),_<0&&(_+=n);let m=t-c,h=e-o;return s.d=Math.hypot(m,h),s.lat=u*h-p*m>0?s.d:-s.d,s.s=_,s.i=i,s.h=this.hAt(_),s}hAt(t){let e=this.N;t=(t%e+e)%e;let i=Math.floor(t),s=t-i;return at(this.H[i],this.H[(i+1)%e],s)}};var Il={uTime:{value:0},uBump:{value:.7},uDeepDark:{value:0}};var oi=class{constructor(t,e,i,s){this.B=t,this.A=i,this.mats=s,this.st=t.style||t.key,this.noise=new _n(t.seed),this.noise2=new _n(t.seed+1e3),this.noise3=new _n(t.seed+2e3),this.water=t.water,this.lava=t.lava??-999,this.hw=(t.width||er)/2,this.roadY=.048,this.flat=this.hw+5,t.sea&&this._coastSetup(t),this.track=new rs(e),this.under=!!t.underwater,this.isCave=!!t.cave||this.st==="deepdark",this._crossHint=t.bridge?this._findCrossing():null,this._ewGrid=this._buildElevWaveGrid();let n=this.under?-999:Math.max(this.water,this.lava)+(t.lava?7:2.5),r=this.under?this.water-10:1/0,a={shore:.1,jungle:.1,taiga:.115,meadow:.115,badlands:.105,cherry:.1,peaks:.098,nether:.088,desert:.085,arctic:.082,ocean:.082,plains:.075,darkforest:.072,deepdark:.072}[this.st]??.1;this.track.setHeights((d,m,h)=>this.terrainRaw(d,m,0,h),n,a,r),t.bridge&&this._bridgeSetup(n),this._arches=this._setupBiomeArches(),this.group=new An,this.group.matrixAutoUpdate=!1,this.group.updateMatrix(),this.tiles=new Map,this.col={h:0,top:0,smooth:0,d:0,s:0,kind:0,sideTop:0,sub:0,deep:0,fluid:0,raw:0,band:0},this.pathTiles=t.path.map(d=>i[d]),this.treeGrid={desert:7,jungle:4,taiga:5,nether:5,arctic:5,shore:6,plains:6,darkforest:4,cherry:6,peaks:6,ocean:4,badlands:7,meadow:6,deepdark:6}[this.st]??6;let l=this.track;this.start={x:l.X[0],z:l.Z[0],tx:l.TX[0],tz:l.TZ[0]},this.cliff={desert:i.desert_stone,jungle:i.stone,taiga:i.stone,nether:i.netherrack,arctic:i.stone,shore:i.stone,plains:i.stone,darkforest:i.stone,cherry:i.stone,peaks:i.stone,ocean:i.stone,badlands:i.tc_orange,meadow:i.stone,deepdark:i.deepslate??i.basalt}[this.st]??i.stone,this.treeCache=new Map,this.decorCache=new Map,this.structGrid={desert:155,jungle:145,taiga:150,nether:138,arctic:152,shore:155,plains:165,darkforest:142,cherry:145,peaks:155,ocean:118,badlands:148,meadow:155,deepdark:136}[this.st]??150,this.structCache=new Map,this._structVoxKeys=[],this._fixedStructs=null,this.inflight=new Set,this.voxTreeMaxS=2,this.floraDensity=1,this.aoStrength=1,this.structMaxS=8,this.want=null,this.pool=null,this._uploadQueue=[],this.uploadBudgetMs=1.6,this.maxUploadsPerFrame=4,this._preloadCb=null,this._prevCx=null,this._prevCz=null,this._fwdX=l.TX[0],this._fwdZ=l.TZ[0],this._lookPath=[],this._want=new Map,this._todo=[],this._lastUpdateX=1e9,this._lastUpdateZ=1e9,this._lastUpdateRange=-1,this._lastUpdateDetail=-1,this._lastPending=1,this._backdropX=1e9,this._backdropZ=1e9;let f=(t.sunElev??(this.isCave?50:34))*Math.PI/180,_=(t.sunAz??200)*Math.PI/180;this._sunX=Math.cos(f)*Math.sin(_),this._sunY=Math.sin(f),this._sunZ=Math.cos(f)*Math.cos(_);let c=Math.hypot(this._sunX,this._sunZ)||1;if(this._sunStepX=this._sunX/c,this._sunStepZ=this._sunZ/c,this._sunTan=this._sunY/Math.max(.14,c),this.isCave)this._faceShade=[.76,.68,.82,.72,.96,.44];else{let d=(m,h)=>pt(.855+.135*(m*this._sunX+h*this._sunZ),.71,.99);this._faceShade=[d(1,0),d(-1,0),d(0,1),d(0,-1),1,.72]}s&&s.solid&&(Il.uDeepDark.value=this.st==="deepdark"?1:0);let o=ae+2,u=ae+1;this._tileBufs={hg:new Float32Array(o*o),top:new Uint8Array(o*o),sideTop:new Uint8Array(o*o),sub:new Uint8Array(o*o),deep:new Uint8Array(o*o),fl:new Uint8Array(o*o),sm:new Uint8Array(o*o),band:new Uint8Array(o*o),dd:new Float32Array(o*o),ch:new Float32Array(u*u),fmask:new Uint8Array(ae*ae),tmask:new Uint8Array(ae*ae),hillSh:new Uint8Array(ae*ae)},this._voxMap=new Map;let p=this.st!=="nether";this._geoSolid=new ze(8192,p),this._geoCeil=new ze(2048,p),this._geoPlant=new ze(512,p),this._geoWater=new ze(256,!1),this._geoLava=new ze(256,!1),this._roadMeshes=[],this._roadDisposables=[],this.backdropMesh=null,s&&s.solid&&typeof document<"u"&&(this._buildRoadMeshes(),this._buildBackdropMesh())}_buildRoadMeshes(){let t=this.track,e=t.N,i=this.hw,s=this.st,n=512,r=document.createElement("canvas");r.width=n,r.height=n;let a=r.getContext("2d"),l=a.createImageData(n,n),f=l.data,_=document.createElement("canvas");_.width=n,_.height=n;let c=_.getContext("2d"),o=c.createImageData(n,n),u=o.data,p=document.createElement("canvas");p.width=n,p.height=n;let d=p.getContext("2d"),m=d.createImageData(n,n),h=m.data,g=(O,U,L,B)=>{let W=O/L,Z=U/L,nt=Math.floor(W),j=Math.floor(Z),K=W-nt,_t=Z-j,vt=K*K*(3-2*K),St=_t*_t*(3-2*_t),lt=Math.max(1,Math.round(n/L)),Mt=(nt%lt+lt)%lt,yt=(Mt+1)%lt,Ut=(j%lt+lt)%lt,At=(Ut+1)%lt,wt=F(Mt,Ut,B),xt=F(yt,Ut,B),ft=F(Mt,At,B),Tt=F(yt,At,B);return at(at(wt,xt,vt),at(ft,Tt,vt),St)-.5},v=36,x=38,y=43,M=68,w=66,b=58;s==="nether"?(v=30,x=26,y=30,M=56,w=34,b=32):s==="deepdark"?(v=26,x=31,y=38,M=40,w=52,b=60):s==="desert"?(v=44,x=42,y=39,M=138,w=118,b=82):s==="badlands"?(v=44,x=39,y=37,M=136,w=78,b=52):s==="ocean"||s==="shore"?(v=34,x=38,y=44,M=84,w=86,b=78):s==="arctic"||s==="peaks"?(v=38,x=42,y=49,M=112,w=122,b=134):s==="jungle"||s==="darkforest"?(v=33,x=36,y=39,M=58,w=64,b=50):s==="cherry"&&(v=37,x=38,y=43,M=82,w=74,b=76);for(let O=0;O<n;O++)for(let U=0;U<n;U++){let L=U/(n-1),B=Math.min(L,1-L),W=g(U,O,64,301)*10+g(U,O,24,303)*7,Z=g(U,O,6,305)*11,nt=U>>1,j=O>>1,K=F(nt,j,307)-.5,_t=F(U,O,311)-.5,vt=F(U,O,317),St=vt>.945?14:vt<.055?-9:0,lt=W+Z+K*16+_t*11+St,Mt=Math.exp(-Math.pow((L-.5)/.34,2)),yt=g(U*2,O*.25,32,319)*5*Mt,Ut=v+lt-Mt*3.5+yt,At=x+lt-Mt*3.5+yt,wt=y+lt-Mt*3+yt,xt=tt(.15,.04,B)*tt(0,.03,B);xt>0&&F(nt,j,323)>.86&&(Ut-=9*xt,At-=9*xt,wt-=9*xt);let ft=g(U,O,16,329)*.024,Tt=pt(1-(B+ft)/.068,0,1),dt=Tt*Tt*.44;dt>.001&&(Ut=at(Ut,M+K*18,dt),At=at(At,w+K*18,dt),wt=at(wt,b+K*18,dt));let mt=(O*n+U)*4;f[mt]=pt(Math.round(Ut),0,255),f[mt+1]=pt(Math.round(At),0,255),f[mt+2]=pt(Math.round(wt),0,255),f[mt+3]=255;let Wt=at(.93,.75,Mt)+dt*.14,kt=pt(Math.round((Wt-(St>0?.14:0)+K*.09+_t*.06)*255),115,252);u[mt]=u[mt+1]=u[mt+2]=kt,u[mt+3]=255;let Bt=pt(Math.round(128+Z*2.2+K*52+_t*36+St*1.6),0,255);h[mt]=h[mt+1]=h[mt+2]=Bt,h[mt+3]=255}a.putImageData(l,0,0),c.putImageData(o,0,0),d.putImageData(m,0,0);let S=(O,U)=>{let L=new ni(O);return L.wrapS=cn,L.wrapT=Qn,L.magFilter=si,L.minFilter=Ki,L.anisotropy=8,U&&(L.colorSpace=_e),this._roadDisposables.push(L),L},T=S(r,!0),R=S(_,!1),A=S(p,!1),C=new Float32Array(e),P=new Float32Array(e);for(let O=0;O<e;O++){let U=Math.abs(t.K[O])*i>.58,L=0,B=0,W=U?4:1;for(let nt=-W;nt<=W;nt++){let j=(O+nt+e)%e;L+=-t.TZ[j],B+=t.TX[j]}let Z=Math.hypot(L,B)||1;C[O]=L/Z,P[O]=B/Z}let k=[-1,-.84,-.6,-.3,0,.3,.6,.84,1],I=k.length,D=e+1,N=new Float32Array(D*I*3),H=new Float32Array(D*I*3),Y=new Float32Array(D*I*2),G=new Float32Array(D*I*3),rt=new Uint32Array(e*(I-1)*6),it=.048;for(let O=0;O<D;O++){let U=O%e,L=(U-1+e)%e,B=(U+1)%e,W=t.X[U],Z=t.Z[U],nt=t.H[U]+it,j=t.TX[U],K=t.TZ[U],_t=C[U],vt=P[U],St=(t.H[B]-t.H[L])*.5,lt=-j*St,Mt=1,yt=-K*St,Ut=Math.hypot(lt,Mt,yt)||1;lt/=Ut,Mt/=Ut,yt/=Ut;let At=t.raceLat[U],wt=pt(Math.abs(t.K[(U+18)%e])*42,0,.17),xt=O/14;for(let ft=0;ft<I;ft++){let Tt=k[ft],dt=Tt*i,mt=O*I+ft;N[mt*3]=W+_t*dt,N[mt*3+1]=nt,N[mt*3+2]=Z+vt*dt,H[mt*3]=lt,H[mt*3+1]=Mt,H[mt*3+2]=yt,Y[mt*2]=Tt*.5+.5,Y[mt*2+1]=xt;let Wt=Math.abs(Tt-At),kt=Math.exp(-Wt*Wt*7)*(.24+wt),Bt=Math.abs(Tt)>.94?.88:1,Et=(1-kt)*Bt;G[mt*3]=Et,G[mt*3+1]=Et,G[mt*3+2]=Et}}let Rt=0;for(let O=0;O<e;O++){let U=O*I,L=(O+1)*I;for(let B=0;B<I-1;B++){let W=U+B,Z=U+B+1,nt=L+B,j=L+B+1;rt[Rt++]=W,rt[Rt++]=Z,rt[Rt++]=j,rt[Rt++]=W,rt[Rt++]=j,rt[Rt++]=nt}}let ht=new xe;ht.setAttribute("position",new jt(N,3)),ht.setAttribute("normal",new jt(H,3)),ht.setAttribute("uv",new jt(Y,2)),ht.setAttribute("color",new jt(G,3)),ht.setIndex(new jt(rt,1)),ht.computeBoundingSphere();let Lt=ai(new mn({map:T,roughnessMap:R,bumpMap:A,bumpScale:.022,vertexColors:!0,roughness:.94,metalness:.06,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),Ct=new Ae(ht,Lt);Ct.receiveShadow=!0,Ct.castShadow=!1,Ct.matrixAutoUpdate=!1,Ct.updateMatrix(),this.group.add(Ct),this._roadMeshes.push(Ct),this._roadDisposables.push(ht,Lt);let Nt={ocean:[[.04,.78,.9],[.96,.97,.99]],badlands:[[.84,.24,.12],[.97,.93,.84]],nether:[[.98,.36,.08],[.9,.87,.84]],desert:[[.86,.14,.14],[.97,.93,.85]],deepdark:[[.06,.9,.96],[.16,.22,.29]],cherry:[[.95,.4,.62],[.98,.96,.97]]}[s]||[[.88,.13,.13],[.97,.97,.97]],Pt=256,gt=document.createElement("canvas");gt.width=Pt,gt.height=Pt;let Dt=gt.getContext("2d"),Gt=Dt.createImageData(Pt,Pt),Ot=Gt.data,qt=document.createElement("canvas");qt.width=Pt,qt.height=Pt;let Xt=qt.getContext("2d"),Jt=Xt.createImageData(Pt,Pt),Zt=Jt.data,$=Nt[0],V=Nt[1];for(let O=0;O<Pt;O++){let U=O/Pt,L=U<.5?$:V,B=U*16%1,W=B<.18?B/.18:B<.72?1:B<.88?1-(B-.72)/.16:0,Z=.84+.2*W,j=Math.min(Math.abs(U-.5),U,1-U)<.009?.62:1;for(let K=0;K<Pt;K++){let _t=K/(Pt-1),vt=tt(.1,.22,_t)*(1-tt(.76,.88,_t)),St=(F(K>>1,O>>1,341)-.5)*.065+(F(K,O,347)-.5)*.035,lt=at(.95,Z,vt)*j+St,Mt=L[0]*255*lt,yt=L[1]*255*lt,Ut=L[2]*255*lt,At=Math.exp(-Math.pow((_t-.36)/.2,2)),wt=F(Math.floor(K/5),Math.floor(O/14),353)*.6+F(K>>1,O>>2,359)*.4,xt=tt(.64,.94,wt)*At*(.28+.34*W);if(xt>.01&&(Mt=at(Mt,24,xt),yt=at(yt,25,xt),Ut=at(Ut,28,xt)),_t<.08){let mt=1-_t/.08;Mt*=1-mt*.26,yt*=1-mt*.26,Ut*=1-mt*.26}else if(_t>.86){let mt=(_t-.86)/.14;Mt=at(Mt,98,mt*.45),yt=at(yt,98,mt*.45),Ut=at(Ut,96,mt*.45)}let ft=(O*Pt+K)*4;Ot[ft]=pt(Math.round(Mt),0,255),Ot[ft+1]=pt(Math.round(yt),0,255),Ot[ft+2]=pt(Math.round(Ut),0,255),Ot[ft+3]=255;let Tt=at(.5,W,vt)*j+St*.8,dt=pt(Math.round(Tt*240),0,255);Zt[ft]=Zt[ft+1]=Zt[ft+2]=dt,Zt[ft+3]=255}}Dt.putImageData(Gt,0,0),Xt.putImageData(Jt,0,0);let z=S(gt,!0),Q=S(qt,!1),X=[],ct=[],ot=[],et=[],q=[],st=(O,U)=>{let L=[i-.16,i+.18,i+.92,i+1.16,i+1.24],B=[.048,.158,.116,.042,-.24],W=[0,.22,.76,.92,1],Z=[.74,1,.94,.82,.54],nt=[.84,.99,.9,.16],j=[-.54,.08,.44,.98];for(let K=0;K<e;K++){if(!O[K])continue;let _t=(K-1+e)%e,vt=(K+1)%e,St=!O[_t],lt=!O[vt],Mt=St?.15:1,yt=lt?.15:1,Ut=t.X[K],At=t.Z[K],wt=t.H[K],xt=C[K]*U,ft=P[K]*U,Tt=t.X[vt],dt=t.Z[vt],mt=t.H[vt],Wt=C[vt]*U,kt=P[vt]*U,Bt=K/4,Et=(K+1)/4,zt=1-pt(Math.abs(t.K[K])*10,0,.1);for(let bt=0;bt<4;bt++){let Vt=X.length/3,ue=L[bt],Me=L[bt+1],Pn=bt<3?at(.048,B[bt],Mt):B[bt],kn=bt<3?at(.048,B[bt+1],Mt):B[bt+1],In=bt<3?at(.048,B[bt],yt):B[bt],hi=bt<3?at(.048,B[bt+1],yt):B[bt+1],Ce=Z[bt]*(bt<=1?zt:1),Pe=Z[bt+1]*(bt<=1?zt:1),$e=nt[bt],Ln=j[bt],as=xt*Ln,os=ft*Ln,ls=Wt*Ln,cs=kt*Ln;X.push(Ut+xt*ue,wt+Pn,At+ft*ue,Ut+xt*Me,wt+kn,At+ft*Me,Tt+Wt*Me,mt+hi,dt+kt*Me,Tt+Wt*ue,mt+In,dt+kt*ue),ct.push(as,$e,os,as,$e,os,ls,$e,cs,ls,$e,cs),ot.push(W[bt],Bt,W[bt+1],Bt,W[bt+1],Et,W[bt],Et),et.push(Ce,Ce,Ce,Pe,Pe,Pe,Pe,Pe,Pe,Ce,Ce,Ce),U>0?q.push(Vt,Vt+1,Vt+2,Vt,Vt+2,Vt+3):q.push(Vt,Vt+2,Vt+1,Vt,Vt+3,Vt+2)}}};if(st(t.kerbP,1),st(t.kerbM,-1),X.length){let O=new xe;O.setAttribute("position",new ce(X,3)),O.setAttribute("normal",new ce(ct,3)),O.setAttribute("uv",new ce(ot,2)),O.setAttribute("color",new ce(et,3)),O.setIndex(q),O.computeBoundingSphere();let U=ai(new mn({map:z,bumpMap:Q,bumpScale:.06,vertexColors:!0,roughness:.56,metalness:.03})),L=new Ae(O,U);L.receiveShadow=!0,L.castShadow=!1,L.matrixAutoUpdate=!1,L.updateMatrix(),this.group.add(L),this._roadMeshes.push(L),this._roadDisposables.push(O,U)}if(t.cross){let O=[],U=[],L=[],B=[],Z=i+1.45,nt=(vt,St,lt,Mt,yt,Ut,At,wt,xt,ft)=>{let Tt=O.length/3;O.push(...vt,...St,...lt,...Mt),U.push(yt,Ut,At,yt,Ut,At,yt,Ut,At,yt,Ut,At),L.push(wt,xt,ft,wt,xt,ft,wt,xt,ft,wt,xt,ft),B.push(Tt,Tt+1,Tt+2,Tt,Tt+2,Tt+3)};for(let vt=-36;vt<36;vt++){let St=(t.cross.iUp+vt+e)%e,lt=(t.cross.iUp+vt+1+e)%e,Mt=Math.min(1,Math.abs(vt)/36),yt=Math.min(1,Math.abs(vt+1)/36),Ut=1.9+Mt*Mt*4.5,At=1.9+yt*yt*4.5,wt=t.X[St],xt=t.Z[St],ft=t.H[St]-.04,Tt=C[St],dt=P[St],mt=t.X[lt],Wt=t.Z[lt],kt=t.H[lt]-.04,Bt=C[lt],Et=P[lt],zt=[wt-Tt*Z,ft,xt-dt*Z],bt=[wt+Tt*Z,ft,xt+dt*Z],Vt=[mt-Bt*Z,kt,Wt-Et*Z],ue=[mt+Bt*Z,kt,Wt+Et*Z],Me=[wt-Tt*Z,ft-Ut,xt-dt*Z],Pn=[wt+Tt*Z,ft-Ut,xt+dt*Z],kn=[mt-Bt*Z,kt-At,Wt-Et*Z],In=[mt+Bt*Z,kt-At,Wt+Et*Z];nt(Me,Pn,In,kn,0,-1,0,.42,.44,.46),nt(Me,kn,Vt,zt,-Tt,0,-dt,.56,.58,.55),nt(bt,ue,In,Pn,Tt,0,dt,.52,.54,.51);let hi=[wt-Tt*(i-.1),ft+.02,xt-dt*(i-.1)],Ce=[mt-Bt*(i-.1),kt+.02,Wt-Et*(i-.1)],Pe=[wt+Tt*(i-.1),ft+.02,xt+dt*(i-.1)],$e=[mt+Bt*(i-.1),kt+.02,Wt+Et*(i-.1)];nt(zt,Vt,Ce,hi,0,1,0,.48,.52,.44),nt(Pe,$e,ue,bt,0,1,0,.48,.52,.44)}let j=new xe;j.setAttribute("position",new ce(O,3)),j.setAttribute("normal",new ce(U,3)),j.setAttribute("color",new ce(L,3)),j.setIndex(B),j.computeBoundingSphere();let K=ai(new mn({vertexColors:!0,roughness:.85,metalness:.02})),_t=new Ae(j,K);_t.castShadow=!0,_t.receiveShadow=!0,_t.matrixAutoUpdate=!1,_t.updateMatrix(),this.group.add(_t),this._roadMeshes.push(_t),this._roadDisposables.push(j,K)}}_buildBackdropMesh(){let t=this.B,e=this.st,i=(t.water>-500&&!this.under?Math.min(t.base,t.water):t.base)-54,s=t.fogColor??t.horizon??13163250,n=new Ft(s),r=new Ft(t.horizon??s),a=new Ft(t.sunColor??16773336),l=(t.sunAz??180)*Math.PI/180,f={deepdark:{low:132618,mid:265492,top:465444,amp:240,mode:"cavern"},nether:{low:3935496,mid:7347728,top:14175256,amp:290,mode:"volcanic"},peaks:{low:3889478,mid:6453394,top:16186111,amp:460,mode:"alpine"},badlands:{low:9386526,mid:13131054,top:15507034,amp:310,mode:"canyon"},desert:{low:12754536,mid:14465150,top:16048048,amp:215,mode:"golden_dune"},cherry:{low:5665890,mid:10782888,top:16570600,amp:310,mode:"fuji"},shore:{low:4616848,mid:7313574,top:12769508,amp:245,mode:"coast"},ocean:{low:542304,mid:1207948,top:2926792,amp:205,mode:"reef"},jungle:{low:2448692,mid:4161608,top:7907442,amp:280,mode:"karst"},taiga:{low:2903614,mid:5205356,top:15134712,amp:345,mode:"alpine"},arctic:{low:5799592,mid:9485540,top:16055039,amp:300,mode:"alpine"},darkforest:{low:2575408,mid:4484168,top:7641206,amp:175,mode:"hills"},meadow:{low:3960380,mid:6457972,top:15595263,amp:340,mode:"alpine"},plains:{low:5405772,mid:7772788,top:11454140,amp:145,mode:"headland"}},_=f[e]||f.plains,c=new Ft(_.low),o=new Ft(_.mid),u=new Ft(_.top),p=new Ft(_.mode==="volcanic"?3673096:_.mode==="canyon"?6170660:_.mode==="golden_dune"?9071941:3099512),d=[],m=[],h=[],g=[{R:1320,segs:216,hScale:.56,fogMix:.28,seedOff:1.3,terrace:3.5},{R:1680,segs:252,hScale:.86,fogMix:.48,seedOff:5.7,terrace:2.5},{R:2060,segs:288,hScale:1.15,fogMix:.7,seedOff:11.4,terrace:0}],v=new Ft;for(let w of g){let{R:b,segs:S,hScale:T,fogMix:R,seedOff:A,terrace:C}=w,P=d.length/3,k=new Float32Array(S);for(let N=0;N<S;N++){let H=N/S*Math.PI*2,Y=_.mode==="alpine"?1.22:1.55,G=Math.cos(H)*Y+A,rt=Math.sin(H)*Y-A,it=.5+.5*this.noise.fbm(G,rt,3),Rt=this.noise2.ridge(G*1.3,rt*1.3,3),ht=this.noise3.ridge(G*2.25+3.1,rt*2.25-2.3,2),Lt;if(_.mode==="alpine"){let Nt=tt(.14,.7,it);Lt=.18+(.28*it+.64*Math.pow(Rt,1.22)+.14*Math.pow(ht,1.5))*(.46+.54*Nt)}else if(_.mode==="canyon"){let Nt=.2+.42*it+.46*Math.pow(Rt,1.25)+.12*ht;Lt=Math.min(.96,Nt)}else if(_.mode==="golden_dune"){let Nt=tt(.45,.8,it)*(.48+.52*Math.pow(Rt,1.3));Lt=.14+.3*it+.38*Math.pow(Rt,1.35)+.34*Nt}else if(_.mode==="fuji"){let Nt=(H-1.1+Math.PI*3)%(Math.PI*2)-Math.PI,Pt=Math.exp(-Nt*Nt*5.8);Lt=.16+.34*it+.18*Math.pow(Rt,1.4)+.76*Pt}else if(_.mode==="headland"){let Nt=tt(.46,.82,it)*(.45+.55*Rt);Lt=.08+.26*it+.52*Nt}else _.mode==="volcanic"||_.mode==="cavern"?Lt=.36+.44*Math.pow(Rt,1.25)+.16*ht:_.mode==="karst"?Lt=.16+.62*Math.pow(Rt,1.55)+.16*it:_.mode==="reef"?Lt=.16+.36*it+.38*Math.pow(Rt,1.4):Lt=.14+.38*it+.36*Math.pow(Rt,1.45)+.1*ht;let Ct=Lt*_.amp*T;k[N]=Math.max(22,C>0?Math.round(Ct/C)*C*.35+Ct*.65:Ct)}let I=new Float32Array(S);for(let N=0;N<S;N++)I[N]=.2*k[(N-1+S)%S]+.6*k[N]+.2*k[(N+1)%S];let D=5;for(let N=0;N<=S;N++){let H=N%S,Y=I[(H-1+S)%S],G=I[(H+1)%S],rt=N/S*Math.PI*2,it=Math.cos(rt)*b,Rt=Math.sin(rt)*b,ht=Math.sin(rt-l),Lt=pt((G-Y)*.045*(ht>=0?1:-1),-.35,.35),Ct=.5+.5*Math.cos(rt-l),Nt=pt(.92+Lt*.55+(Ct-.5)*.14,.68,1.16),Pt=pt(-Lt*.85,0,.32),gt=I[H],Dt=i-38,Gt=i+gt*.28+42,Ot=i+gt*.58+46,qt=i+gt*.82+50,Xt=i+gt+54;d.push(it,Dt,Rt,it,Gt,Rt,it,Ot,Rt,it,qt,Rt,it,Xt,Rt);let Jt=(_.mode==="alpine"||_.mode==="fuji")&&gt>_.amp*T*.44,Zt=(_.mode==="alpine"||_.mode==="fuji")&&gt>_.amp*T*.6;v.copy(c).lerp(n,Math.min(.95,R*.84+.28)),m.push(v.r,v.g,v.b),v.copy(c).lerp(o,.28+Ct*.18).lerp(p,Pt*.65).multiplyScalar(Nt).lerp(n,R*.78),m.push(v.r,v.g,v.b),v.copy(o).lerp(_.mode==="canyon"?u:o,_.mode==="canyon"?.32:0).lerp(p,Pt).multiplyScalar(Nt).lerp(a,Ct*.1).lerp(n,R*.64),m.push(v.r,v.g,v.b),v.copy(Zt||_.mode==="canyon"||_.mode==="golden_dune"?u:o).lerp(Jt?u:o,Jt?.58:.25).lerp(p,Pt*.85).multiplyScalar(.94+.08*Nt).lerp(a,Ct*.14).lerp(n,R*.54),m.push(v.r,v.g,v.b),v.copy(Jt||_.mode==="cavern"||_.mode==="volcanic"||_.mode==="reef"||_.mode==="golden_dune"?u:o).lerp(p,Pt*.6).multiplyScalar(.96+.08*Nt).lerp(a,Ct*.2).lerp(r,R*.52),m.push(v.r,v.g,v.b)}for(let N=0;N<S;N++){let H=P+N*D,Y=P+(N+1)*D;for(let G=0;G<D-1;G++)h.push(H+G,H+G+1,Y+G+1,H+G,Y+G+1,Y+G)}}let x=new xe;x.setAttribute("position",new ce(d,3)),x.setAttribute("color",new ce(m,3)),x.setIndex(d.length/3<65535?new jt(new Uint16Array(h),1):h),x.computeBoundingSphere();let y=new En({vertexColors:!0,fog:!1,side:ji,depthWrite:!0}),M=new Ae(x,y);M.position.set(this.start.x,0,this.start.z),M.castShadow=!1,M.receiveShadow=!1,M.frustumCulled=!1,M.matrixAutoUpdate=!1,M.updateMatrix(),this.group.add(M),this.backdropMesh=M,this._roadDisposables.push(x,y)}setBackdropVisible(t){this.backdropMesh&&(this.backdropMesh.visible=!!t)}_coastSetup(t){let e=t.sea,i=8,s=-1700,n=-1900,r=450,a=560,l=(_,c)=>{let o=!1;for(let u=0,p=e.length-1;u<e.length;p=u++){let[d,m]=e[u],[h,g]=e[p];m>c!=g>c&&_<(h-d)*(c-m)/(g-m)+d&&(o=!o)}return o},f=new Float32Array(r*a);for(let _=0;_<a;_++)for(let c=0;c<r;c++){let o=s+c*i,u=n+_*i,p=1e9;for(let d=0,m=e.length-1;d<e.length;m=d++){let[h,g]=e[m],[v,x]=e[d],y=v-h,M=x-g,w=y*y+M*M,b=pt(((o-h)*y+(u-g)*M)/w,0,1);p=Math.min(p,Math.hypot(h+y*b-o,g+M*b-u))}f[_*r+c]=l(o,u)?-p:p}this.coastF={f,G:i,x0:s,z0:n,W:r,H:a}}inland(t,e){let i=this.coastF,s=pt((t-i.x0)/i.G,0,i.W-1.001),n=pt((e-i.z0)/i.G,0,i.H-1.001),r=Math.floor(s),a=Math.floor(n),l=s-r,f=n-a,_=i.f,c=i.W;return at(at(_[a*c+r],_[a*c+r+1],l),at(_[(a+1)*c+r],_[(a+1)*c+r+1],l),f)}inTunnel(t){let e=this.B.tunnel;return!!e&&t>=e[0]&&t<=e[1]}_findCrossing(){let t=this.track,e=t.N,i=1e18,s=0,n=0;for(let r=0;r<e;r+=4)for(let a=r+300;a<e;a+=4){if(e-(a-r)<300)continue;let l=(t.X[r]-t.X[a])**2+(t.Z[r]-t.Z[a])**2;l<i&&(i=l,s=r,n=a)}for(let r=-4;r<=4;r++)for(let a=-4;a<=4;a++){let l=(s+r+e)%e,f=(n+a+e)%e,_=(t.X[l]-t.X[f])**2+(t.Z[l]-t.Z[f])**2;_<i&&(i=_,s=l,n=f)}return{ia:s,ib:n,x:(t.X[s]+t.X[n])*.5,z:(t.Z[s]+t.Z[n])*.5}}_bridgeSetup(t){let e=this.track,i=e.N,{ia:s,ib:n}=this._crossHint||this._findCrossing();e.setCrossing(s,n,this.hw+7);let r=e.H[s]+10.5-e.H[n];if(r>0){let a=Math.min(r*.4,Math.max(0,e.H[s]-t-.5)),l=r-a,f=(_,c)=>{let o=Math.max(200,34*c);for(let u=-Math.ceil(o);u<=Math.ceil(o);u++){let p=(_+u+i)%i;e.H[p]+=c*.5*(1+Math.cos(Math.PI*u/o))}};f(n,l),a>0&&f(s,-a)}}buildBridge(t,e,i,s){let n=this.track,r=n.cross,a=this.A;if(!(t>r.x+65||t+i<r.x-65||e>r.z+65||e+i<r.z-65))for(let l=e-1;l<=e+i;l++)for(let f=t-1;f<=t+i;f++){if(Math.abs(f-r.x)>62||Math.abs(l-r.z)>62)continue;let _=n._nearWin(f+.5,l+.5,r.iLow,n.qa),c=_.d;if(c>r.R+4.5)continue;let o=n._nearWin(f+.5,l+.5,r.iUp,n.qb);if(o.d>this.hw+1.8)continue;let u=Math.floor(o.h-1.15),p=tt(r.R-6,r.R+4,c),d=F(f,l,74),m=c<this.hw+3.2?Math.ceil(_.h)+7:Math.floor(_.h)-2,h=o.d>this.hw+.5?d<.42?a.moss:d<.8?a.grass:a.cherry_leaves:d<.35?a.mossycobble:a.stone;s(f,u,l,h,h===a.cherry_leaves);let g=2+Math.round(p*6+d);for(let v=1;v<=g&&!(u-v<m);v++){let x=F(f,l+v,75),y=v===1&&o.d>this.hw+.4&&x<.38?a.moss:x<.34?a.mossycobble:x<.68?a.stone:a.cobble;s(f,u-v,l,y)}}}structAt(t,e,i=!0){let s=t+","+e,n=this.structCache.get(s);if(n===void 0&&(n=cr(this,t,e),n&&(n.vox=null,n.ground=null),this.structCache.set(s,n)),n&&i&&!n.vox&&(n.vox=hr(this,n),n.ground=new Map,this._structVoxKeys.push(s),this._structVoxKeys.length>96)){let r=this._structVoxKeys.shift();if(r!==s){let a=this.structCache.get(r);a&&(a.vox=null,a.ground=null)}}return n}structsNear(t,e,i,s,n=!0){let r=this.structGrid,a=[];for(let l=Math.floor((t-130)/r);l<=Math.floor((i+130)/r);l++)for(let f=Math.floor((e-130)/r);f<=Math.floor((s+130)/r);f++){let _=this.structAt(l,f,n);_&&a.push(_)}return a}netherZone(t){if(this.st!=="nether")return"crimson";let e=this.track?this.track.N:6826,i=(t%e+e)%e/e;return i>=.9||i<.16?"fortress":i<.38?"crimson":i<.62?"warped":i<.8?"basalt":"soul"}netherRegion(t,e){if(this.st!=="nether"||!this.track){let l=this.noise3.fbm(t/420+9,e/420-4,3);return l>.22?"crimson":l<-.25?"warped":"rack"}let i=this.track.near(t+.5,e+.5,!1),s=this.noise3.fbm(t/220+5,e/220-3,2)*140,n=this.track.N,a=((i.d<1e8?i.s+s:t*2+e*3)%n+n)%n/n;return a>=.9||a<.16?this.noise2.n2(t/70,e/70)>.28?"crimson":"fortress":a<.38?"crimson":a<.62?a<.54&&i.d<1e8&&i.lat<-14+22*this.noise2.n2(t/95,e/95)?"crimson":"warped":a<.8?"basalt":"soul"}oceanZone(t){if(this.st!=="ocean")return"coral_reef";let e=this.track?this.track.N:5933,i=(t%e+e)%e/e;return i>=.88||i<.24?"coral_reef":i<.48?"ruins":i<.72?"kelp_shipwreck":"monument_deep"}caveSubZone(t){if(this.st!=="deepdark")return"deepdark_sanctum";let e=this.track?this.track.N:6069,i=(t%e+e)%e/e;return i>=.88||i<.16?"deepdark_sanctum":i<.42?"lush_river":i<.66?"deepdark_chasm":"lush_waterfall"}caveZone(t){if(this.st!=="deepdark")return"deepdark";let e=this.caveSubZone(t);return e==="lush_river"||e==="lush_waterfall"?"lush":"deepdark"}caveProfile(t,e=0){let i=this.track,s=i?i.N:6069,n=(Math.round(t)%s+s)%s,r=n/s,a=this.caveSubZone(n),l=i?i.X[n]:n*.7,f=i?i.Z[n]:n*.5,_=(I,D,N=.028)=>I<D?tt(I-N,I+N,r)*(1-tt(D-N,D+N,r)):Math.max(tt(I-N,I+N,r),1-tt(D-N,D+N,r)),c=_(.91,.065),o=_(.24,.42),u=_(.42,.52),p=_(.58,.665),d=_(.665,.745),m=_(.745,.825),h=pt(c+o+p+m,0,1),g=pt(u+d,0,1),v=pt(h+.72*g,0,1),x=this.noise.fbm(l/180+3.1,f/180-5.4,2),y=this.noise2.fbm(l/95-7.3,f/95+4.1,2),M=at(18,80,h)+x*at(2.2,10,h)+y*at(1.2,4.5,h),w=Math.tanh(e/10),b=u>d?w:-w,S=at(18.5,76,tt(-.25,.55,b)),T=pt(at(M,S+x*6,g),16,94),R=at(15.5,55,h),A=44+x*5,C=pt(at(R,A,g)+x*at(1.4,6,v),14.5,64),P=pt(h+g*tt(-.15,.45,b),0,1),k=a==="lush_river"||a==="lush_waterfall"?at(4,14.5,P):at(2,29,P);return{sub:a,halfW:T,ceilH:C,openness:v,openSide:P,abyssDepth:k}}isAncientSector(t){return this.st==="deepdark"&&this.caveZone(t)==="deepdark"}_nearestTrackCoarse(t,e){let i=this.track,s=i.N,n=i.X,r=i.Z,a=1e18,l=0;for(let f=0;f<s;f+=24){let _=t-n[f],c=e-r[f],o=_*_+c*c;o<a&&(a=o,l=f)}return{d:Math.sqrt(a),s:l}}minimapSample(t,e){if(this.st==="nether"){let y=this.track.near(t+.5,e+.5,!1),M=y.d,w=y.s;if(M>1e8){let D=this._nearestTrackCoarse(t,e);M=D.d,w=D.s}let b=this.column(Math.floor(t),Math.floor(e)),S=M<this.hw?1:M<this.hw+3.5?2:0,T=tt(140,620,M);if(b.fluid===2){let D=.92+.1*this.noise3.n2(t/36,e/36),N=at(1,.72,T);return{r:pt(Math.round(244*D*N),10,255),g:pt(Math.round(112*D*N),10,255),b:pt(Math.round(22*D*N),8,255),h:this.lava,fluid:2,kind:S,zone:"lava"}}let R=this.netherRegion(t,e),A=this.noise2.n2(t/55,e/55),C,P,k;R==="crimson"?(C=at(132,186,.5+.5*A),P=at(24,38,.5+.5*A),k=at(32,46,.5+.5*A)):R==="warped"?(C=at(18,34,.5+.5*A),P=at(136,186,.5+.5*A),k=at(132,174,.5+.5*A)):R==="fortress"?(C=at(48,76,.5+.5*A),P=at(34,48,.5+.5*A),k=at(42,58,.5+.5*A),A>.62&&(C=212,P=88,k=34)):R==="soul"?(C=at(74,102,.5+.5*A),P=at(58,82,.5+.5*A),k=at(52,74,.5+.5*A),A>.55&&(C=46,P=196,k=216)):(C=at(58,86,.5+.5*A),P=at(54,78,.5+.5*A),k=at(66,92,.5+.5*A));let I=at(1.08,.54,T);return{r:pt(Math.round(C*I),8,255),g:pt(Math.round(P*I),8,255),b:pt(Math.round(k*I),8,255),h:b.h,fluid:0,kind:S,zone:R}}if(this.st==="ocean"){let y=this.track.near(t+.5,e+.5,!1),M=y.d,w=y.s;if(M>1e8){let Y=this._nearestTrackCoarse(t,e);M=Y.d,w=Y.s}let b=this.noise.fbm(t/180,e/180,2),S=this.noise2.fbm(t/85+3.7,e/85-2.9,2),T=this.noise3.n2(t/32,e/32),R=w+tt(30,180,M)*160*b,A=this.oceanZone(R),C=tt(130,560,M),P=M<this.hw?1:M<this.hw+3.5?2:0,k=this.B.base+5*b,I,D,N;if(A==="coral_reef")if(S>.14){let Y=Math.floor(F(Math.floor(t/18),Math.floor(e/18),67)*5);[I,D,N]=[[232,92,168],[52,134,244],[242,206,56],[174,82,224],[228,64,72]][Y]}else I=at(32,98,.5+.5*T),D=at(152,206,.5+.5*T),N=at(188,214,.5+.5*T);else if(A==="ruins")S>.22?(I=198,D=182,N=136):S<-.18?(I=216,D=96,N=166):(I=38,D=148,N=184);else if(A==="kelp_shipwreck"){let Y=tt(-.1,.35,S);I=at(24,38,Y),D=at(124,168,Y),N=at(168,112,Y)}else S>.26?(I=74,D=212,N=204):(I=at(14,26,.5+.5*T),D=at(66,108,.5+.5*T),N=at(126,168,.5+.5*T));let H=at(1.06,.58,C);return{r:pt(Math.round(I*H),8,255),g:pt(Math.round(D*H),8,255),b:pt(Math.round(N*H),8,255),h:k,fluid:0,kind:P,zone:A}}if(!this.isCave)return null;let i=this.track.near(t+.5,e+.5,!1),s=i.d,n=i.s;if(s>1e8){let y=this._nearestTrackCoarse(t,e);s=y.d,n=y.s}let r=this.noise.fbm(t/220,e/220,2),a=this.noise2.fbm(t/125+7.3,e/125-4.1,2),l=this.noise3.n2(t/52,e/52),f=n+tt(28,190,s)*185*r,_=this.caveSubZone(f),c=1-tt(20,130,s),o=tt(85,520,s),u=tt(22,110,s)*(24+12*r),p=this.B.base+4*r+Math.floor(u/6)*6,d,m,h,g=0,v=s<this.hw?1:s<this.hw+3.5?2:0;if(_==="lush_river"||_==="lush_waterfall")if(s>this.hw+7&&s<105&&a<-.1)d=18,m=166,h=176,g=1;else{let y=tt(-.26,.22,a+c*.22);d=at(42,62,y),m=at(48,152,y),h=at(46,48,y),l>.5&&y>.42&&(d=228,m=182,h=52)}else{let y=tt(-.14,.3,a+c*.2);d=at(14,8,y),m=at(18,128,y),h=at(26,152,y),l>.48&&y>.42&&(d=42,m=218,h=232)}let x=at(1.1,.48,o)*(.94+.08*r);return g===0?(d*=x,m*=x,h*=x):(d*=at(1,.65,o),m*=at(1,.65,o),h*=at(1,.65,o)),{r:pt(Math.round(d),8,255),g:pt(Math.round(m),8,255),b:pt(Math.round(h),8,255),h:p,fluid:g,kind:v,zone:_}}_buildElevWaveGrid(){let t=this.st,e=this.track;if(t==="shore"||t==="jungle"||!e)return null;let i={plains:{amp:14.5,bias:6.5,fadeR:155,w:[[2,.35,.52],[3,-.8,.34],[5,1.1,.14]],flats:[[0,.055],[.46,.055],[.8,.045]]},darkforest:{amp:16.5,bias:7,fadeR:150,w:[[2,-.45,.5],[3,1.05,.36],[4,2.2,.14]],flats:[[0,.07],[.36,.055],[.72,.055]]},peaks:{amp:20.5,bias:9.5,fadeR:165,w:[[2,.2,.48],[3,-1.15,.34],[4,.7,.18]],flats:[[0,.065],[.54,.055],[.84,.045]]},arctic:{amp:15,bias:6.5,fadeR:98,w:[[2,.85,.52],[3,-.6,.32],[5,1.85,.16]],flats:[[0,.06],[.48,.055],[.82,.045]]},ocean:{amp:14.5,bias:3.5,fadeR:145,w:[[2,-.3,.5],[3,.9,.34],[5,-1.4,.16]],flats:[[0,.055],[.44,.05],[.78,.045]]},deepdark:{amp:15.5,bias:6.5,fadeR:135,w:[[2,.55,.48],[3,-.95,.34],[5,.4,.18]],flats:[[0,.06],[.42,.05],[.76,.05]]},nether:{amp:16.5,bias:6,fadeR:155,w:[[2,-.65,.5],[3,.75,.34],[4,-1.8,.16]],flats:[[0,.06],[.52,.065],[.85,.045]]},desert:{amp:17.5,bias:6.5,fadeR:155,w:[[2,1.1,.48],[3,-.45,.36],[5,2.05,.16]],flats:[[0,.06],[.46,.055],[.78,.045]]},badlands:{amp:20.5,bias:9,fadeR:165,w:[[2,.1,.44],[3,-.7,.38],[5,1.35,.18]],flats:[[0,.055],[.56,.055],[.86,.04]]},cherry:{amp:15.5,bias:5.5,fadeR:145,w:[[2,-.85,.5],[3,.65,.34],[5,-.4,.16]],flats:[[0,.055],[.5,.05]]},taiga:{amp:14,bias:3,fadeR:160,w:[[2,.45,.5],[3,-1.1,.34],[4,1.6,.16]],flats:[[0,.05],[.34,.055],[.74,.045]]},meadow:{amp:16,bias:4.5,fadeR:160,w:[[2,-.25,.52],[3,1.15,.32],[4,-.9,.16]],flats:[[0,.055],[.42,.05],[.76,.045]]}}[t];if(!i)return null;let s=e.N,n=Math.PI*2,r=this._crossHint||e.cross,a=10,l=Math.ceil(s/a),f=new Float32Array(l),_=new Float32Array(l),c=new Float32Array(l),o=1e9,u=-1e9,p=1e9,d=-1e9;for(let A=0;A<l;A++){let C=A*a%s,P=e.X[C],k=e.Z[C];f[A]=P,_[A]=k,P<o&&(o=P),P>u&&(u=P),k<p&&(p=k),k>d&&(d=k);let I=C/s,D=0;for(let Y=0;Y<i.w.length;Y++){let[G,rt,it]=i.w[Y];D+=Math.sin(n*G*I+rt)*it}let N=1;for(let Y=0;Y<i.flats.length;Y++){let[G,rt]=i.flats[Y],it=Math.min(Math.abs(I-G),1-Math.abs(I-G));N*=tt(rt,rt+.055,it)}let H=1;r&&(H=tt(55,130,Math.hypot(P-r.x,k-r.z))),c[A]=(i.bias+i.amp*D)*N*H}let m=12,h=i.fadeR+36,g=Math.floor((o-h)/m)*m,v=Math.floor((p-h)/m)*m,x=Math.ceil((u+h-g)/m)+2,y=Math.ceil((d+h-v)/m)+2,M=new Float32Array(x*y),w=i.fadeR,b=w*w,S=w+64,T=S*S,R=1/(2*50*50);for(let A=0;A<y;A++){let C=v+A*m,P=A*x;for(let k=0;k<x;k++){let I=g+k*m,D=0,N=0,H=1e18;for(let rt=0;rt<l;rt++){let it=I-f[rt],Rt=C-_[rt],ht=it*it+Rt*Rt;if(ht<H&&(H=ht),ht>T)continue;let Lt=Math.exp(-ht*R);D+=c[rt]*Lt,N+=Lt}if(H>=b||N<=1e-12)continue;let Y=1-tt(26,w,Math.sqrt(H)),G=D/N*Y;r&&(G*=tt(55,130,Math.hypot(I-r.x,C-r.z))),M[P+k]=G}}return{x0:g,z0:v,G:m,W:x,H:y,data:M}}trackElevationWave(t,e,i,s=-1){let n=this._ewGrid;if(!n)return 0;let r=(t-n.x0)/n.G,a=(e-n.z0)/n.G,l=Math.floor(r),f=Math.floor(a);if(l<0||f<0||l>=n.W-1||f>=n.H-1)return 0;let _=r-l,c=a-f,o=f*n.W+l,u=o+n.W,p=n.data[o]+(n.data[o+1]-n.data[o])*_,d=n.data[u]+(n.data[u+1]-n.data[u])*_;return p+(d-p)*c}terrainRaw(t,e,i,s=-1){let n=this.noise,r=this.noise2,a=this.noise3,l=this.B,f=l.base,_=tt(28,210,i),c=tt(this.hw+11,this.hw+26,i),o=t+55*a.n2(t/340+7.1,e/340-3.3),u=e+55*a.n2(t/340-11.7,e/340+5.9),p=this.st==="shore"||this.st==="jungle"?0:this.trackElevationWave(t,e,i,s),d;switch(this.st){case"taiga":{let m=34*n.fbm(o/540,u/540,4)+12*n.fbm(o/195,u/195,3),h=tt(-.55,.18,r.fbm(t/1500+3,e/1500,3)),g=175*Math.pow(n.ridge(o/640,u/640,4),1.55)*h*(.14+.86*_);d=f+m+g+p;let v=Math.abs(r.n2(o/720,u/720)),x=(1-tt(.025,.085,v))*c,y=tt(.28,.44,r.fbm(o/240,u/240,2))*c*(1-tt(130,260,i)),M=Math.max(x,y);d=at(d,this.water-5,M*tt(this.water-6,this.water+34,d));break}case"jungle":{let m=30*n.fbm(o/380,u/380,4)+12*n.fbm(o/120,u/120,3)+4*n.fbm(o/40,u/40,2),h=tt(0,.45,r.fbm(t/800,e/800,2)),g=85*Math.pow(n.ridge(o/170,u/170,3),4)*h*(.2+.8*_);d=f+m+g;let v=Math.abs(r.n2(o/620,u/620)),x=(1-tt(.025,.085,v))*c,y=tt(.2,.36,r.fbm(o/220,u/220,2))*c,M=Math.max(x,y);d=at(d,this.water-5.5,M*.96);break}case"desert":{let m=16*Math.pow(n.ridge(o/185,u/360,2),1.35)+13*n.fbm(o/540,u/540,3),h=tt(-.14,-.44,n.fbm(o/240+2.1,u/240-3.4,2)),g=m*(1-.58*h),v=r.fbm(o/580+2.4,u/580-1.8,3),x=tt(.14,.36,v),y=34+54*Math.pow(n.ridge(o/330,u/330,3),1.4)+16*Math.pow(a.ridge(o/175,u/175,2),1.5),M=x*y*tt(55,215,i);d=f+g+M+p;let w=tt(.22,.4,r.fbm(o/205+3.1,u/205-2.4,2))*c*(1-x);d=at(d,this.water-3.8,w);break}case"arctic":{let m=16*n.fbm(o/320,u/320,3)+5*n.fbm(o/120,u/120,2),h=tt(-.12,.38,r.fbm(t/1300,e/1300,3)),g=155*Math.pow(n.ridge(o/620,u/620,4),1.55)*h*tt(220,580,i);d=f+5+m+g+p;let v=Math.abs(r.n2(o/450+2.1,u/450-1.7)),x=(1-tt(.028,.105,v))*c*(1-tt(160,310,i)),y=tt(115,220,i+42*r.n2(t/260,e/260))*tt(.18,.42,a.fbm(o/240,u/240,2));d=at(d,this.water-5.5,Math.max(x,y*.85));break}case"shore":{let m=this.inland(t,e)+14*a.n2(t/90,e/90);if(m<0){d=this.water-3-Math.min(9,-m*.06)-2.5*n.fbm(t/30,e/30,2);break}let h=2.5+64*tt(0,360,m)+10*n.fbm(o/160,u/160,3),g=120*Math.pow(tt(500,1900,m),1.3)*(.4+.6*n.ridge(o/380,u/380,4));d=this.water+h+g;let v=l.rock,x=Math.min(t-v[0],v[2]-t,e-v[1],v[3]-e)+18*r.n2(t/60,e/60);x>0&&(d=Math.max(d,this.water+4+52*tt(0,22,x)+3*n.fbm(t/40,e/40,2)));break}case"darkforest":{d=f+7*n.fbm(o/460,u/460,3)+3*n.fbm(o/120,u/120,2)+34*Math.pow(n.ridge(o/900,u/900,3),2.5)*tt(260,760,i)+p;let m=tt(.28,.44,r.fbm(o/185,u/185,2))*c,h=(1-tt(.02,.065,Math.abs(a.n2(o/680,u/680))))*c;d=at(d,this.water-4.2,Math.max(m,h));break}case"cherry":{let m=22*n.fbm(o/440,u/440,4)+7*n.fbm(o/145,u/145,3),h=tt(-.4,.2,r.fbm(t/1300,e/1300,3)),g=140*Math.pow(n.ridge(o/620,u/620,4),1.55)*h*(.1+.9*_);d=f+m+g+p;let v=this.track&&this.track.cross,x=v?tt(65,110,Math.hypot(t-v.x,e-v.z)):1,y=Math.abs(r.n2(o/580,u/580)),M=(1-tt(.028,.095,y))*c*x,w=tt(.24,.4,r.fbm(o/210,u/210,2))*c*x*(1-tt(125,245,i));d=at(d,this.water-4.5,Math.max(M,w));break}case"peaks":{let m=f+7.5*n.fbm(o/460,u/460,3)+2.2*n.fbm(o/165,u/165,2)+p,h=Math.pow(n.ridge(o/880,u/880,4),1.3),g=Math.pow(r.ridge(o/520+4.3,u/520-2.9,3),1.48),v=(245*h+72*g*(.4+.6*h))*tt(55,520,i),x=28*Math.pow(Math.max(0,.5+.5*r.fbm(o/320,u/320,3)),1.25)*tt(32,195,i);d=m+v+x;let y=tt(.22,.38,r.fbm(o/225+4.2,u/225-1.7,2))*c*(1-tt(115,230,i));d=at(d,this.water-5.5,y);break}case"ocean":{let m=1.1*Math.pow(n.ridge(t/14,e/34,2),2),h=11*Math.pow(Math.max(0,r.fbm(o/95,u/95,3)),1.4)*(.25+.75*c),g=Math.abs(a.n2(o/460,u/460)),v=(1-tt(.02,.08,g))*18*c,x=34*Math.pow(n.ridge(o/340,u/340,4),2.6)*tt(90,320,i);d=f+5.5*n.fbm(o/280,u/280,3)+2.6*n.fbm(o/72,u/72,2)+m+h-v+x+p;let y=i<32?this.water-10:this.water-5;d=Math.min(d,y);break}case"badlands":{let m=f+5*n.fbm(o/380,u/380,3)+p,h=88*Math.pow(n.ridge(o/470,u/470,4),1.38),g=42*Math.pow(r.ridge(o/250+3.2,u/250-4.7,3),1.55),v=20*tt(.02,.44,r.fbm(o/260,u/260,3))*tt(28,125,i),x=(h+g*(.35+.65*Math.min(1,h/50)))*tt(42,235,i)+v;d=m+x;let y=tt(this.hw+14,this.hw+42,i),M=Math.abs(r.n2(o/520+1.8,u/520-2.3)),w=(1-tt(.025,.24,M))*y*(1-tt(160,340,i)),b=tt(.02,.48,a.fbm(o/270-2.4,u/270+3.8,2))*y*(1-tt(115,245,i)),S=Math.max(w,b),T=(1-tt(f+4,f+28,d))*(1-tt(6,20,p));d=at(d,this.water-3.4,S*T);break}case"meadow":{let m=26*n.fbm(o/480,u/480,4)+9*n.fbm(o/170,u/170,3),h=tt(-.55,.18,r.fbm(t/1500+3,e/1500,3)),g=185*Math.pow(n.ridge(o/650,u/650,4),1.55)*h*(.12+.88*_);d=f+m+g+p;let v=Math.abs(r.n2(o/580,u/580)),x=(1-tt(.025,.09,v))*c,y=tt(.2,.36,r.fbm(o/220-2.3,u/220+5.1,2))*c*(1-tt(130,260,i));d=at(d,this.water-4.8,Math.max(x,y)*tt(this.water-6,this.water+34,d));break}case"plains":{let m=9*n.fbm(o/580,u/580,3)+3.2*n.fbm(o/190,u/190,2),h=64*Math.pow(n.ridge(o/780,u/780,4),1.55)*tt(260,720,i);d=f+m+h+p;let g=Math.abs(r.n2(o/640,u/640)),v=(1-tt(.024,.088,g))*c,x=tt(.18,.36,r.fbm(o/235+1.9,u/235-3.7,2))*c*(1-tt(170,340,i));d=at(d,this.water-4.4,Math.max(v,x));break}case"nether":{let m=20*n.fbm(o/380,u/380,4)+9*n.fbm(o/140,u/140,3),h=56*Math.pow(n.ridge(o/280,u/280,4),1.75)*tt(48,220,i),g=Math.floor(h/4)*4*.5+h*.5,v=this.netherRegion(t,e),x=r.fbm(o/230,u/230,3),y=v==="fortress"?.16:v==="warped"?.13:v==="crimson"?.06:.1,M=tt(.06-y,.32-y,x)*c,w=Math.abs(a.n2(o/440,u/440)),b=(1-tt(.028,.105,w))*c,S=Math.max(M,b),T=tt(80,168,i)*(34+18*n.ridge(o/170,u/170,3));d=f+m+g+T+p,d=at(d,this.lava-5.5,S*.96);break}case"deepdark":{let m=4.2*n.fbm(o/400,u/400,3)+1.4*n.fbm(o/145,u/145,2),h=0,g=0;if(i>this.hw+3.5){let v=this.track.near(t+.5,e+.5,!1),x=s>=0?s:v.s,y=this.caveProfile(x,v.lat),M=y.sub==="lush_river"||y.sub==="lush_waterfall",w=Math.max(this.hw+5.5,y.halfW-14),b=tt(w,y.halfW+16,i),S=(68+18*(.5+.5*n.fbm(o/160,u/160,2)))*Math.pow(b,1.25);h=Math.floor(S/2)*2*.55+S*.45;let T=tt(this.hw+5.5,this.hw+16.5,i),R=1-tt(Math.max(this.hw+16,y.halfW-14),y.halfW-2,i),A=T*R,C=r.fbm(t/85,e/85,2);if(M){let P=tt(-.22,.24,C+.25*y.openSide);g=y.abyssDepth*A*(.35+.65*P)}else{let P=.68+.32*tt(-.3,.3,C),k=y.abyssDepth*A*P;g=Math.floor(k/2)*2*.45+k*.55}}if(d=f+m+p+h-g,i>this.hw+4){let v=this.track.near(t+.5,e+.5,!1),x=s>=0?s:v.s;this.caveZone(x)==="lush"?d=Math.max(d,this.water-6):d=Math.max(d,24)}break}}return d+this.detail(t,e,i)}detail(t,e,i){if(i<12)return 0;let s=this.noise,n=this.noise3,r=tt(12,24,i),a=Math.max(0,this.noise2.fbm(t/47+5,e/47-2,2)-.18);switch(this.st){case"taiga":return r*(1.8*n.fbm(t/28,e/28,2)+.6*s.n2(t/10,e/10)+6.5*a);case"jungle":return r*(3.8*n.fbm(t/20,e/20,3)+1.4*s.n2(t/6.5,e/6.5)+20*a);case"desert":return r*(.95*Math.pow(s.ridge(t/34,e/68,2),1.4)+.45*n.fbm(t/36,e/36,2));case"arctic":return r*(1.2*n.fbm(t/26,e/34,2)+.4*s.n2(t/10,e/10)+3.5*a);case"nether":return r*(1.8*n.fbm(t/24,e/24,2)+.7*s.n2(t/9,e/9)+5*a);case"shore":return this.inland(t,e)<6?0:r*(1.6*n.fbm(t/20,e/20,2)+9*a);case"darkforest":return r*(1.1*n.fbm(t/26,e/26,2)+.4*s.n2(t/9,e/9)+3.5*a);case"cherry":return r*(1.2*n.fbm(t/28,e/28,2)+.45*s.n2(t/10,e/10)+3.8*a);case"peaks":return r*(1.3*n.fbm(t/28,e/28,2)+.45*s.n2(t/10,e/10)+3.5*a);case"ocean":return r*(.85*n.fbm(t/20,e/20,2)+3.2*a);case"badlands":return r*(.65*n.fbm(t/32,e/32,2)+1.4*a);case"meadow":return r*(1.3*n.fbm(t/28,e/28,2)+.45*s.n2(t/10,e/10)+4*a);case"plains":return r*(.85*n.fbm(t/30,e/30,2)+.3*s.n2(t/10,e/10)+2.2*a);case"deepdark":return r*(.85*n.fbm(t/34,e/34,2)+.28*s.n2(t/14,e/14))}return 0}runoff(t,e){return this.st==="shore"?this.hw+1.85:this.st==="deepdark"?this.hw+2.4:this.hw+2+3*(.5+.5*this.noise3.n2(t/41+3.7,e/41-8.1))}column(t,e){let i=this.col,s=this.A,n=this.B,r=this.track.near(t+.5,e+.5,!1);i.d=r.d,i.s=r.s,i.fluid=0,i.band=0;let a=r.d<60?this.runoff(t+.5,e+.5):this.hw+4;if(r.d<a){if(i.smooth=1,i.h=r.h,i.raw=r.h,r.d<this.hw)i.kind=1,i.top=this.pathTile(t,e,r),i.sideTop=i.top,i.sub=this.st==="nether"?s.basalt:s.stone,i.deep=i.sub;else{i.kind=2;let o=this.track.K[r.i];(o>.0048&&r.lat<0||o<-.0048&&r.lat>0)&&r.d<this.hw+3.6?(i.top=this.st==="desert"?s.sand:this.st==="badlands"?s.red_sand:this.st==="nether"?s.nether_sand:s.gravel,i.sideTop=i.top,i.sub=i.top,i.deep=s.stone):this.surfaceTiles(i,Math.floor(i.h),t,e,!1)}return i}i.smooth=0,i.kind=0;let l=r.h,f=r.d,_=this.terrainRaw(t,e,f,r.s),c;if(f>1e8)c=Math.round(_);else{let o=_-l,u=tt(a-.25,a+3.8+.55*Math.abs(o),f),p=at(l,_,u);c=f<a+1.5&&o<.8?Math.floor(p+.05):Math.round(p)}return i.raw=c,n.ice&&c<this.water&&f>155?(i.h=this.water,i.top=s.ice,i.sideTop=s.packed_ice,i.sub=s.packed_ice,i.deep=s.stone,i):(i.h=c,this.surfaceTiles(i,c,t,e,!1),this.st==="deepdark"?c<this.water&&this.caveZone(i.s)==="lush"&&(i.fluid=1):c<this.water&&!this.under?i.fluid=1:c<this.lava&&(i.fluid=2),i)}pathTile(t,e,i){let s=this.A,n=this.track,r=t+.5-this.start.x,a=e+.5-this.start.z,l=r*this.start.tx+a*this.start.tz,f=this.pathTiles,_=F(t,e,5),c=this.noise2.n2(t/9,e/9);return c>.4?f[1%f.length]:c<-.5?f[2%f.length]:f[Math.floor(_*_*f.length)]}surfaceTiles(t,e,i,s){let n=this.A,r=this.B,a=r.base;if(t.kind===0&&e>=this.water+1){let l=this.noise2.fbm(i/47+5,s/47-2,2),f=this.noise3.n2(i/13+40,s/13-7),_=F(i,s,61);if(l>.36+.05*f){let c=this.st;if(c==="taiga"||c==="jungle"){t.top=_<.45?n.mossycobble:_<.8?n.stone:n.cobble,t.sideTop=n.stone,t.sub=n.stone,t.deep=n.stone;return}if(c==="arctic"&&_<.55){t.top=n.stone,t.sideTop=n.stone,t.sub=n.stone,t.deep=n.stone;return}}if(this.st==="taiga"&&e<a+48){if(f>.42){t.top=n.coniferous_litter,t.sideTop=n.coniferous_litter_side,t.sub=n.dirt,t.deep=n.stone;return}if(f<-.62){t.top=_<.6?n.gravel:n.dirt,t.sideTop=n.dirt,t.sub=n.dirt,t.deep=n.stone;return}if(Math.abs(f)<.025){t.top=n.dirt,t.sideTop=n.dirt,t.sub=n.dirt,t.deep=n.stone;return}}if(this.st==="jungle"&&e<a+48){if(f<-.6){t.top=n.dirt,t.sideTop=n.dirt,t.sub=n.dirt,t.deep=n.stone;return}if(f>.6){t.top=n.mossycobble,t.sideTop=n.mossycobble,t.sub=n.dirt,t.deep=n.stone;return}}if(this.st==="arctic"&&f<-.62&&_<.6){t.top=n.gravel,t.sideTop=n.gravel,t.sub=n.permafrost,t.deep=n.stone;return}}switch(this.st){case"desert":{let l=this.noise2.fbm(i/40+4.1,s/40-2.7,2),f=this.noise3.n2(i/56,s/56),_=F(i,s,62);if(e>a+24){let c=f>.08||e>a+58;t.top=c?f>.36?n.sand:n.desert_sand:e%4===0?n.sandstone:n.desert_sandstone,t.sideTop=n.sandstone,t.sub=n.desert_sandstone,t.deep=n.desert_stone}else e<this.water+2.4&&t.kind!==2?(t.top=e<this.water+.6?n.sand:n.grass,t.sideTop=e<this.water+.6?n.sand:n.grass_side,t.sub=n.sand,t.deep=n.sandstone):t.kind===0&&e<=a+8&&l<-.2?(t.top=_<.55?n.sandstone:n.desert_sandstone,t.sideTop=n.sandstone,t.sub=n.desert_sandstone,t.deep=n.desert_stone):(t.top=t.kind===2||f>.1?n.sand:n.desert_sand,t.sideTop=t.top,t.sub=n.desert_sand,t.deep=n.sandstone);break}case"jungle":if(e<this.water+1){t.top=n.clay,t.sideTop=n.clay,t.sub=n.dirt,t.deep=n.stone;break}if(e>a+48){t.top=n.stone,t.sideTop=n.mossycobble,t.sub=n.stone,t.deep=n.stone;break}t.kind===2||this.noise2.n2(i/14,s/14)>.2?(t.top=n.grass,t.sideTop=n.grass_side):(t.top=n.litter,t.sideTop=n.litter_side),t.sub=n.dirt,t.deep=n.stone;break;case"taiga":{let l=5*this.noise2.n2(i/22,s/22),f=F(i,s,64);if(e<this.water+1.5){t.top=e<this.water?n.gravel:f<.52?n.sand:f<.8?n.gravel:n.mossycobble,t.sideTop=t.top,t.sub=n.gravel,t.deep=n.stone;break}if(e>a+95+l){t.top=n.snow,t.sideTop=n.snow_side,t.sub=n.stone,t.deep=n.stone;break}if(e>a+70+l){t.top=n.stone,t.sideTop=n.stone,t.sub=n.stone,t.deep=n.stone;break}if(e>a+48+l){t.top=n.coniferous_litter,t.sideTop=n.coniferous_litter_side,t.sub=n.dirt,t.deep=n.stone;break}t.top=n.grass,t.sideTop=n.grass_side,t.sub=n.dirt,t.deep=n.stone;break}case"nether":{let l=this.netherRegion(i,s),f=F(i,s,68),_=n.blackstone??n.basalt,c=n.magma??n.netherrack;if(t.sub=n.netherrack,t.deep=n.netherrack,t.sideTop=n.netherrack,e<=this.lava+2&&t.kind===0){t.top=f<.42?c:f<.78?_:n.basalt_top,t.sideTop=_,t.sub=n.basalt,t.deep=n.obsidian;break}l==="crimson"?(t.top=f<.82?n.crimson_nylium:n.netherrack,t.sideTop=n.netherrack):l==="warped"?(t.top=f<.84?n.warped_nylium:n.netherrack,t.sideTop=n.netherrack,t.sub=n.netherrack):l==="fortress"?(t.top=f<.36?_:f<.64?n.basalt_top:f<.8?n.netherrack:f<.9?c:n.crimson_nylium,t.sideTop=_,t.sub=n.basalt,t.deep=n.obsidian):l==="soul"?(t.top=f<.62?n.nether_sand:n.soul_soil,t.sideTop=n.soul_soil,t.sub=n.soul_soil,t.deep=n.basalt):l==="basalt"?(t.top=f<.48?n.basalt_top:f<.82?_:c,t.sideTop=n.basalt,t.sub=_,t.deep=n.obsidian):t.top=n.netherrack;break}case"shore":{let l=this.inland(i,s),f=F(i,s,63);if(e<this.water){if(this.noise2.n2(i/34,s/34)+.3*this.noise3.n2(i/9,s/9)>.25&&e>this.water-9){let c=[n.coral_pink,n.coral_yellow,n.coral_blue,n.coral_purple];t.top=c[Math.floor(F(Math.floor(i/3),Math.floor(s/3),64)*4)],t.sideTop=t.top,t.sub=n.sand,t.deep=n.stone;break}t.top=e<this.water-8?n.gravel:n.sand,t.sideTop=t.top,t.sub=n.sand,t.deep=n.stone;break}if(l<22&&e<this.water+5){t.top=f<.45?n.stone:f<.7?n.gravel:n.sand,t.sideTop=n.stone,t.sub=n.stone,t.deep=n.stone;break}if(e>this.water+150){t.top=e>this.water+260?n.snow:n.stone,t.sideTop=t.top===n.snow?n.snow_side:n.stone,t.sub=n.stone,t.deep=n.stone;break}if(this.noise2.n2(i/21,s/21)>.42){t.top=f<.7?n.stone:n.gravel,t.sideTop=n.stone,t.sub=n.stone,t.deep=n.stone;break}t.top=n.grass,t.sideTop=n.grass_side,t.sub=n.dirt,t.deep=n.stone;break}case"darkforest":{if(e<this.water+1){t.top=n.dirt,t.sideTop=n.dirt,t.sub=n.dirt,t.deep=n.stone;break}let l=this.noise3.n2(i/17+3,s/17-9);l>.35?(t.top=n.coniferous_litter,t.sideTop=n.coniferous_litter_side):l<-.55?(t.top=n.moss,t.sideTop=n.moss):(t.top=n.grass,t.sideTop=n.grass_side),t.sub=n.dirt,t.deep=n.stone;break}case"cherry":case"meadow":{let l=5*this.noise2.n2(i/22,s/22),f=F(i,s,64);if(e<this.water+1.5){t.top=e<this.water?n.clay:f<.55?n.sand:f<.8?n.gravel:n.mossycobble,t.sideTop=t.top,t.sub=n.sand,t.deep=n.stone;break}if(e>a+110+l){t.top=n.snow,t.sideTop=n.snow_side,t.sub=n.stone,t.deep=n.stone;break}if(e>a+80+l){t.top=n.stone,t.sideTop=n.stone,t.sub=n.stone,t.deep=n.stone;break}t.top=n.grass,t.sideTop=n.grass_side,t.sub=n.dirt,t.deep=n.stone;break}case"peaks":{let l=7*this.noise2.n2(i/28,s/28),f=F(i,s,65);if(e<this.water+1.5){t.top=f<.45?n.gravel:f<.78?n.sand:n.mossycobble,t.sideTop=n.gravel,t.sub=n.stone,t.deep=n.stone;break}if(e>a+158+l){t.top=f<.28?n.packed_ice:n.snow,t.sideTop=n.snow,t.sub=n.stone,t.deep=n.deepslate??n.stone;break}if(e>a+52+l){t.top=n.snow,t.sideTop=n.snow_side,t.sub=n.stone,t.deep=n.deepslate??n.stone;break}if(e>a+24+l){t.top=Math.floor(e/3)%3===0?n.deepslate??n.stone:f<.28?n.tuff??n.gravel:n.stone,t.sideTop=n.stone,t.sub=n.stone,t.deep=n.deepslate??n.stone;break}t.top=n.grass,t.sideTop=n.grass_side,t.sub=n.dirt,t.deep=n.stone;break}case"ocean":{let l=this.oceanZone(t.s),f=this.noise2.fbm(i/85,s/85,3),_=F(i,s,66),c=[n.coral_blue,n.coral_pink,n.coral_purple,n.coral_yellow,n.coral_red??n.coral_pink],o=n.magma??n.obsidian;if(l==="coral_reef"){if(f>.04&&this.noise3.n2(i/7,s/7)>-.25){t.top=c[Math.floor(F(Math.floor(i/3),Math.floor(s/3),67)*5)],t.sideTop=t.top,t.sub=n.sand,t.deep=n.sandstone;break}t.top=_<.14?n.silver_sand:n.sand,t.sideTop=n.sand,t.sub=n.sand,t.deep=n.sandstone;break}if(l==="ruins"){if(f>.18){t.top=_<.58?n.sandstone:_<.84?n.desert_sandstone:n.stone,t.sideTop=n.sandstone,t.sub=n.sandstone,t.deep=n.stone;break}if(f<-.14&&this.noise3.n2(i/7,s/7)>-.2){t.top=c[Math.floor(F(Math.floor(i/3),Math.floor(s/3),67)*5)],t.sideTop=t.top,t.sub=n.sand,t.deep=n.stone;break}t.top=_<.16?n.silver_sand:n.sand,t.sideTop=n.sand,t.sub=n.sand,t.deep=n.sandstone;break}if(l==="kelp_shipwreck"){let u=this.noise3.n2(i/20+5,s/20);t.top=u>.36?n.gravel:u<-.45?n.clay:n.sand,t.sideTop=t.top,t.sub=n.sand,t.deep=n.stone;break}if(e<a-4&&this.noise3.n2(i/8,s/8)>.48){t.top=_<.65?o:n.obsidian,t.sideTop=n.obsidian,t.sub=n.basalt,t.deep=n.obsidian;break}if(f>.18){t.top=_<.52?n.prismarine:_<.82?n.dark_prismarine:n.stone,t.sideTop=n.prismarine,t.sub=n.stone,t.deep=n.deepslate??n.stone;break}t.top=_<.52?n.gravel:_<.8?n.stone:n.sand,t.sideTop=n.stone,t.sub=n.stone,t.deep=n.deepslate??n.stone;break}case"badlands":{let l=this.noise2.n2(i/24+2.3,s/24-1.9),f=[n.tc_orange,n.tc_brown,n.tc_red,n.tc_yellow,n.tc_orange,n.desert_stone,n.tc_white,n.tc_red];if(e<this.water+.8)t.top=n.sand,t.sideTop=n.sand,t.sub=n.sand,t.deep=n.sandstone;else if(e<=this.water+5.5&&t.kind===0)l>.08?(t.top=n.dry_grass,t.sideTop=n.dry_grass_side,t.sub=n.dry_dirt,t.deep=n.tc_brown):(t.top=l<-.25?n.desert_sand:n.sand,t.sideTop=t.top,t.sub=n.sand,t.deep=n.tc_orange);else if(e>a+5){let _=f[(Math.floor(e/2)%8+8)%8];t.top=_,t.sideTop=_,t.sub=n.tc_orange,t.deep=n.tc_red,t.band=1}else t.top=l>.28?n.dry_grass:l<-.2?n.red_sand:n.desert_sand,t.sideTop=t.top===n.dry_grass?n.dry_grass_side:t.top,t.sub=n.red_sand,t.deep=n.tc_orange;break}case"plains":{let l=F(i,s,64);if(e<this.water+1.4){t.top=l<.62?n.sand:l<.86?n.gravel:n.clay,t.sideTop=t.top,t.sub=n.dirt,t.deep=n.stone;break}let f=this.noise3.n2(i/30+11,s/30-4);if(t.kind===0&&f>.62){t.top=n.dirt,t.sideTop=n.dirt,t.sub=n.dirt,t.deep=n.stone;break}t.top=n.grass,t.sideTop=n.grass_side,t.sub=n.dirt,t.deep=n.stone;break}case"arctic":{let l=F(i,s,64);if(e<this.water+1.4){t.top=l<.5?n.sand:l<.82?n.gravel:n.stone,t.sideTop=t.top,t.sub=n.gravel,t.deep=n.stone;break}if(e>a+46+4*this.noise2.n2(i/16,s/16)&&this.noise2.n2(i/9,s/9)>.16){t.top=n.stone,t.sideTop=n.stone,t.sub=n.stone,t.deep=n.stone;break}t.top=n.snow,t.sideTop=n.snow_side,t.sub=n.dirt,t.deep=n.stone;break}case"deepdark":{let l=this.caveZone(t.s)==="lush",f=this.noise2.fbm(i/32,s/32,2)+.22*this.noise3.fbm(i/14,s/14,2),_=this.noise3.n2(i/10+7,s/10-5),c=F(i,s,69),o=n.sculk??n.dark_prismarine,u=n.sculk_catalyst??n.prismarine,p=n.deepslate??n.basalt,d=n.tuff??n.stone;l?e<=this.water+1?(t.top=f>.14?n.moss:n.clay,t.sideTop=n.clay,t.sub=n.clay,t.deep=d):f>-.24?(t.top=f>.34&&c<.18?n.mossycobble:n.moss,t.sideTop=n.moss,t.sub=n.dirt,t.deep=d):(t.top=_>.15?d:n.stone,t.sideTop=d,t.sub=n.stone,t.deep=p):f>-.24?(t.top=_>.44&&c<.48?u:o,t.sideTop=o,t.sub=p,t.deep=n.obsidian):(t.top=_>.28?d:c<.72?p:n.basalt,t.sideTop=p,t.sub=p,t.deep=n.obsidian);break}}}treeAtCell(t,e){let i=t*100003+e,s=this.treeCache.get(i);if(s!==void 0)return s;let n=this._treeAtCell(t,e);return this.treeCache.size>32e3&&this.treeCache.clear(),this.treeCache.set(i,n),n}_treeAtCell(t,e){let i=this.treeGrid,s=this.B.seed,n=this.st,r=this.A,a=t*i+Math.floor(F(t,e,s+1)*i),l=e*i+Math.floor(F(t,e,s+2)*i),f=this.noise3.fbm(a/260,l/260,2),_;switch(n){case"taiga":_=.52+.44*tt(-.35,.2,f);break;case"jungle":_=.74+.24*tt(-.35,.25,f);break;case"desert":_=.34;break;case"arctic":_=.3+.5*tt(-.25,.3,f);break;case"nether":{let g=this.netherRegion(a,l);_=g==="crimson"||g==="warped"?.9:g==="fortress"?.34:.62;break}case"shore":_=this.inland(a,l)<10?0:.28+.38*tt(-.25,.3,f);break;case"plains":_=.16+.48*tt(.05,.45,f);break;case"darkforest":_=.8+.18*tt(-.45,.15,f);break;case"cherry":_=.36+.42*tt(-.22,.32,f);break;case"peaks":_=.3+.46*tt(-.25,.25,f);break;case"ocean":_=.72+.26*tt(-.22,.28,this.noise2.fbm(a/90,l/90,3));break;case"badlands":_=.34;break;case"meadow":_=.2+.42*tt(.06,.44,f);break;case"deepdark":_=.42;break}if(F(t,e,s)>_)return null;let c=this.column(a,l),o=n==="darkforest"||n==="cherry"||n==="jungle"?4.2:n==="deepdark"||n==="ocean"||n==="arctic"||n==="nether"?4.6:n==="plains"?7:5.5;if(c.d<this.hw+o+3.2*F(t,e,s+6)||c.fluid||c.smooth)return null;let u=!this.under&&this.water>-100&&c.d<62&&c.h<=this.water+5.5&&(n==="jungle"||n==="darkforest"||n==="taiga"||n==="cherry"||n==="meadow"||n==="plains"||n==="peaks"||n==="arctic");if(u&&F(t,e,s+19)>(n==="jungle"||n==="darkforest"?.16:.28)||this._arches&&this._arches.length&&c.d<this.hw+16&&this.archAt(a,l,{s:c.s}))return null;let p=this.track.cross;if(p&&Math.abs(a-p.x)<60&&Math.abs(l-p.z)<60&&this.track._nearWin(a+.5,l+.5,p.iUp,this.track.qb).d<this.hw+o+2.5)return null;let d=F(t,e,s+3),m=this.B.base,h=null;if(n==="taiga")c.top===r.snow||c.top===r.stone||c.top===r.sand?h=null:c.h<m+24&&f>.12&&d<.22&&c.d>this.hw+12?h="sequoia":c.h>m+36||c.top===r.coniferous_litter?h=d<.52?"tallspruce":d<.92?"spruce":"bush":h=d<.14?"oak":d<.24?"birch":d<.62?"tallspruce":d<.9?"spruce":"bush";else if(n==="jungle")c.top===r.stone||c.top===r.clay?h=null:u?h=d<.55?"palm":"bush":h=d<.34?"giant":d<.72?"jungle":d<.92?"bush":"oak";else if(n==="desert")c.h>m+28?h=null:c.h<this.water+5.5||c.top===r.grass||c.top===r.sandstone||c.top===r.desert_sandstone?h=d<.64?"oasis_palm":d<.9?"cactus":"deadbush":h=d<.72?"cactus":d<.86?"oasis_palm":"deadbush";else if(n==="arctic")h=c.top===r.snow?d<.48?"tallspruce":"spruce":null;else if(n==="nether"){let g=this.netherRegion(a,l);g==="crimson"?h=d<.94?"crimson":"glow":g==="warped"?h=d<.94?"warped":"glow":g==="fortress"?h=d<.44?"crimson":d<.76?"obsidian_spire":"pillar":g==="basalt"?h=d<.62?"pillar":d<.88?"obsidian_spire":"glow":g==="soul"?h=d<.44?"soul_vent":d<.78?"pillar":"spire":h=d<.46?"pillar":d<.86?"spire":"glow"}else if(n==="shore")h=c.top!==r.grass?null:d<.48?"palm":d<.76?"oak":d<.9?"birch":"bush";else if(n==="plains")h=c.top!==r.grass?null:d<.34?"oak":d<.64?"bigoak":d<.82?"birch":"bush";else if(n==="darkforest")h=c.top===r.dirt?null:d<.62?"darkoak":d<.8?"redmush":d<.92?"brownmush":d<.97?"oak":"bush";else if(n==="cherry")h=c.top!==r.grass?null:d<.5?"bigcherry":d<.88?"cherry":d<.96?"cbush":"oak";else if(n==="peaks")h=c.top===r.grass?d<.52?"tallspruce":d<.92?"spruce":"bush":c.top===r.stone&&c.h<m+44&&d<.34?"spruce":null;else if(n==="ocean"){let g=this.oceanZone(c.s);g==="coral_reef"?h=d<.72?"coral":d<.83?"wildlife_fish":d<.91?"wildlife_turtle":d<.96?"wildlife_dolphin":"magma_vent":g==="ruins"?h=d<.56?"coral":d<.74?"rock_stack_ocean":d<.85?"wildlife_turtle":d<.94?"wildlife_fish":"wildlife_dolphin":g==="kelp_shipwreck"?h=d<.56?"kelp_grove":d<.76?"coral":d<.88?"wildlife_dolphin":d<.95?"wildlife_fish":"magma_vent":h=d<.46?"rock_stack_ocean":d<.66?"kelp_grove":d<.82?"magma_vent":d<.92?"wildlife_dolphin":"coral"}else n==="badlands"?c.band?h=null:c.top===r.dry_grass||c.top===r.grass||c.h<=this.water+5.5?h=d<.42?"acacia":d<.88?"cactus":"deadbush":h=d<.74?"cactus":d<.9?"acacia":"deadbush":n==="meadow"?c.top!==r.grass?h=null:f>.14&&c.d>this.hw+11&&d<.46?h="sequoia":f>.04&&d<.32?h="tallspruce":h=d<.28?"oak":d<.54?"bigoak":d<.8?"birch":"bush":n==="deepdark"&&(this.caveZone(c.s)==="lush"?h=c.top===r.moss||c.top===r.mossycobble?d<.78?"azalea":"bush":d<.3?"azalea":null:h=(c.top===r.sculk||c.top===r.sculk_catalyst)&&d<.58?"glow_cluster":null);return h?{type:h,x:a,z:l,y:c.h,r:F(t,e,s+4),h2:F(t,e,s+5)}:null}buildTree(t,e,i=null){let s=this.A,{x:n,y:r,z:a}=t,l=t.r,f=(c,o,u,p,d,m,h)=>{let g=c,v=o,x=u;for(e(g,v,x,h);g!==p||v!==d||x!==m;)g!==p&&(g+=Math.sign(p-g),e(g,v,x,h)),x!==m&&(x+=Math.sign(m-x),e(g,v,x,h)),v!==d&&(v+=Math.sign(d-v),e(g,v,x,h))},_=(c,o,u,p,d,m,h=.8)=>{let g=Math.ceil(Math.max(p,d));for(let v=-g;v<=g;v++)for(let x=-g;x<=g;x++)for(let y=-g;y<=g;y++){let M=(x*x+y*y)/(p*p)+v*v/(d*d);M>1.05||M>.62&&F(c+x*7+v*3,u+y*13+v*31,9)>h||e(c+x,o+v,u+y,m,!0)}};switch(t.type){case"oak":{let c=5+Math.floor(l*3);for(let o=0;o<c;o++)e(n,r+o,a,s.tree);_(n,r+c-1,a,2.7,2.2,s.leaves,.7);break}case"bigoak":{let c=8+Math.floor(l*4);for(let u=0;u<c;u++)e(n,r+u,a,s.tree);let o=[[1,0],[-1,0],[0,1],[0,-1]];for(let u=0;u<4;u++){let[p,d]=o[u],m=r+c-4+(u&1);f(n,m,a,n+p*3,m+1,a+d*3,s.tree),_(n+p*3,m+2,a+d*3,2.6,1.8,s.leaves,.7)}_(n,r+c,a,3.4,2.6,s.leaves,.7);break}case"birch":{let c=6+Math.floor(l*4);for(let o=0;o<c;o++)e(n,r+o,a,s.aspen);_(n,r+c-1,a,2.2,2.6,s.aspen_leaves,.75);break}case"spruce":case"tallspruce":{let c=t.type==="tallspruce",o=(c?15:9)+Math.floor(l*(c?10:9)),u=this.st==="arctic"||r>this.B.base+55;for(let d=0;d<o;d++)e(n,r+d,a,s.pine);let p=c?5:3;for(let d=p;d<=o+1;d++){let m=(o+1-d)/(o-p+1),h=d%3===0?.65:d%3===1?-.35:.25,g=d===o+1?0:Math.max(0,Math.round(m*(c?4.2:3.4)+h));for(let v=-g;v<=g;v++)for(let x=-g;x<=g;x++)v*v+x*x>g*g+.6||(v===0&&x===0&&d<o||e(n+v,r+d,a+x,s.pine_needles,!0),u&&d&1&&v*v+x*x>(g-1)*(g-1)&&g>0&&e(n+v,r+d+1,a+x,s.snow,!1,!0))}u&&e(n,r+o+2,a,s.snow,!1,!0);break}case"giant":{let c=20+Math.floor(l*10);for(let o=0;o<c;o++)for(let u=0;u<2;u++)for(let p=0;p<2;p++)e(n+u,r+o,a+p,s.jungletree);_(n,r+c,a,5.5,2.4,s.jungleleaves,.7);for(let o=0;o<14;o++){let u=o*.45+t.h2*6,p=n+Math.round(Math.cos(u)*5),d=a+Math.round(Math.sin(u)*5),m=3+Math.floor(F(p,d,5)*9);for(let h=1;h<=m;h++)e(p,r+c-1-h,d,s.vine,!0)}for(let o=0;o<3;o++){let u=t.h2*6.28+o*2.1,p=r+Math.floor(c*(.5+.12*o)),d=Math.round(Math.cos(u)*4),m=Math.round(Math.sin(u)*4);f(n,p,a,n+d,p+2,a+m,s.jungletree),_(n+d,p+3,a+m,3,1.6,s.jungleleaves,.7)}break}case"jungle":{let c=9+Math.floor(l*8);for(let o=0;o<c;o++)e(n,r+o,a,s.jungletree);_(n,r+c,a,3.3,1.8,s.jungleleaves,.7);for(let o=0;o<6;o++){let u=o*1.05+t.h2*6,p=n+Math.round(Math.cos(u)*3),d=a+Math.round(Math.sin(u)*3),m=2+Math.floor(F(p,d,5)*6);for(let h=1;h<=m;h++)e(p,r+c-1-h,d,s.vine,!0)}break}case"bush":{let c=this.st==="jungle"?s.jungleleaves:s.leaves;e(n,r,a,this.st==="jungle"?s.jungletree:s.tree),_(n,r+1,a,2.2,1.4,c,.6);break}case"darkoak":{let c=6+Math.floor(l*4);for(let o=0;o<c;o++)for(let u=0;u<2;u++)for(let p=0;p<2;p++)e(n+u,r+o,a+p,s.darkoak);_(n,r+c,a,4.6+l,1.8,s.darkoak_leaves,.72),_(n,r+c+2,a,3.2,1.4,s.darkoak_leaves,.7);break}case"sequoia":{let c=26+Math.floor(l*12),o=(p,d,m)=>{let h=F(p*5+d,m*7-d,47);return Math.abs(this.noise3.n2(p*.45,m*.45+d*.08))<.18&&h<.55?s.darkoak:h<.52?s.tc_red:h<.74?s.tc_orange:h<.9?s.pine:s.darkoak};for(let p=0;p<c;p++){let d=p/c,m=d<.14?2.4:d<.32?1.85:d<.82?1.35:.95,h=Math.ceil(m);for(let g=-h;g<=h;g++)for(let v=-h;v<=h;v++){let x=g*g+v*v;x>m*m+.25||d<.24&&x>(m-.65)*(m-.65)&&Math.abs(g)===Math.abs(v)&&F(n+g,a+v+p,48)>.45||e(n+g,r+p,a+v,o(n+g,r+p,a+v))}}let u=Math.floor(c*.6);for(let p=u;p<=c+4;p++){let d=(c+4-p)/(c+4-u),m=p%3===0?1:p%3===1?-.4:.35,h=p>=c+3?1:Math.max(1,Math.round(d*5.2+m));for(let g=-h;g<=h;g++)for(let v=-h;v<=h;v++){let x=g*g+v*v;if(x>h*h+.8||x>(h-1)*(h-1)&&F(n+g*3+p,a+v*5,49)>.72||p<c&&x<=1.2)continue;let y=p%2===0||x<h*h*.45?s.pine_needles:s.leaves;e(n+g,r+p,a+v,y,!0)}}break}case"redmush":{let c=11+Math.floor(l*7),o=l>.42;for(let g=0;g<=c+1;g++)e(n,r+g,a,s.mush_stem),o&&g<=c&&(e(n+1,r+g,a,s.mush_stem),e(n,r+g,a+1,s.mush_stem),e(n+1,r+g,a+1,s.mush_stem));let u=o?n+.5:n,p=o?a+.5:a,d=4.2+l*2.1,m=Math.ceil(d),h=s.wool_white??s.calcite??s.mush_stem;for(let g=-1;g<=3;g++){let v=g===3?d*.36:g===2?d*.68:g===1?d*.9:d;for(let x=-m;x<=m+1;x++)for(let y=-m;y<=m+1;y++){let M=n+x,w=a+y,b=(M-u)*(M-u)+(w-p)*(w-p);if(b>v*v||g<1&&b<(v-1.35)*(v-1.35))continue;let S=g>=0&&Math.abs(x*3+y*5+g*2)%7===0&&F(M,w+g*11,57)<.52;e(M,r+c+g,w,S?h:s.mush_red)}}break}case"brownmush":{let c=10+Math.floor(l*7),o=l>.48;for(let h=0;h<=c+1;h++)e(n,r+h,a,s.mush_stem),o&&h<=c&&(e(n+1,r+h,a,s.mush_stem),e(n,r+h,a+1,s.mush_stem),e(n+1,r+h,a+1,s.mush_stem));let u=o?n+.5:n,p=o?a+.5:a,d=4.6+l*2,m=Math.ceil(d);for(let h=0;h<=2;h++){let g=h===2?d*.52:h===1?d*.84:d;for(let v=-m;v<=m+1;v++)for(let x=-m;x<=m+1;x++){let y=n+v,M=a+x,w=(y-u)*(y-u)+(M-p)*(M-p);w>g*g||h===0&&w<(g-1.6)*(g-1.6)||e(y,r+c+h,M,s.mush_brown)}}break}case"cherry":case"bigcherry":{let c=t.type==="bigcherry",o=(c?5:4)+Math.floor(l*2),u=Math.floor(t.h2*4)&3,p=[[1,0],[-1,0],[0,1],[0,-1]],[d,m]=p[u],h=r+2;for(let y=0;y<=2;y++)e(n,r+y,a,s.cherry_log);let g=n+d,v=a+m;f(n,h,a,g,r+o,v,s.cherry_log);let x=c?[p[u],p[u+1&3],p[u+3&3]]:[p[u],p[u+2&3]];for(let y=0;y<x.length;y++){let[M,w]=x[y],b=c&&y===0?3:2,S=g+M*b,T=v+w*b,R=r+o+(y===0?1:0);f(g,r+o,v,S,R,T,s.cherry_log);let A=(c?3.2:2.7)+(y===0?.5:0)+l*.4,C=Math.ceil(A);for(let P=0;P<=2;P++){let k=P===2?A*.62:P===1?A*.92:A,I=k*k;for(let D=-C;D<=C;D++)for(let N=-C;N<=C;N++){let H=D*D+N*N;H>I||P===0&&H>(k-.55)*(k-.55)&&F(S+D*5,T+N*7,11)>.76||(e(S+D,R+1+P,T+N,s.cherry_leaves,!0),P===0&&H>(k-1)*(k-1)&&F(S+D*3,T+N*9,12)<.24&&(e(S+D,R,T+N,s.cherry_leaves,!0),F(S+D,T+N,13)<.42&&e(S+D,R-1,T+N,s.cherry_leaves,!0)))}}}break}case"cbush":{e(n,r,a,s.cherry_log),_(n,r+1,a,2.2,1.4,s.cherry_leaves,.6);break}case"coral":{let c=[s.coral_blue,s.coral_pink,s.coral_purple,s.coral_yellow,s.coral_red??s.coral_pink],o=c[Math.floor(l*5)],u=c[Math.floor(t.h2*5)],p=c[Math.floor(F(n,a,15)*5)],d=Math.floor(F(n,a,16)*3);if(d===0){_(n,r,a,2.2+l*1.4,1.6,o,.88);let m=5+Math.floor(l*3);for(let h=0;h<m;h++){let g=h*(6.28/m)+t.h2*3,v=4+Math.floor(F(n+h,a,13)*6),x=n+Math.round(Math.cos(g)*1.5),y=a+Math.round(Math.sin(g)*1.5),M=h%3===0?o:h%3===1?u:p;f(n,r,a,x,r+1,y,M);let w=x,b=y,S=r+1,T=Math.round(Math.cos(g)),R=Math.round(Math.sin(g));for(let A=1;A<v;A++)if(S=r+1+A,A===Math.floor(v*.45)||A===v-2){let C=w+T,P=b+R;f(w,S-1,b,C,S,P,M),A===Math.floor(v*.45)&&f(C,S,P,C-R,S+1,P+T,M),w=C,b=P}else e(w,S,b,M);i&&F(w,b,18)<.68&&i(w,S+1,b,h&1?s.p_coral_a:s.p_coral_b,l,.5,.98)}}else if(d===1){let m=2.5+l*1.1,h=1.9+t.h2*1,g=Math.ceil(m);for(let v=0;v<=Math.ceil(h);v++)for(let x=-g;x<=g;x++)for(let y=-g;y<=g;y++)(x*x+y*y)/(m*m)+v*v/(h*h)<=1&&e(n+x,r+v,a+y,v>=Math.floor(h)&&x>=0?u:o);i&&(i(n,r+Math.ceil(h)+1,a,s.sea_pickle??s.p_coral_a,l,.46,.95),i(n+2,r+2,a+1,s.p_coral_b,t.h2,.48,.95),i(n-2,r+2,a-1,s.p_coral_a,l*.7,.48,.95))}else{let m=2+Math.floor(l*2);for(let h=0;h<m;h++){let g=2.8-h*.55+t.h2*.8,v=r+h*2,x=h===0?o:h===1?u:p;for(let y=-3;y<=3;y++)for(let M=-3;M<=3;M++)y*y+M*M<=g*g&&e(n+y,v,a+M,x);h>0&&(e(n,v-1,a,o),e(n+1,v-1,a,o))}i&&s.sea_pickle!=null&&i(n,r+m*2-1,a,s.sea_pickle,l,.46,.95)}break}case"rock_stack_ocean":{let c=s.deepslate??s.stone,o=10+Math.floor(l*14),u=t.h2<.35?1:t.h2>.65?-1:0;for(let p=0;p<o;p++){let d=p<o*.35?2:p<o*.72?1:0,m=p>o*.55?u:0;for(let h=-d;h<=d;h++)for(let g=-d;g<=d;g++){if(Math.abs(h)+Math.abs(g)>d+(p<3?1:0))continue;let v=F(n+h*3,a+g*5+p*7,43),x=v<.16?t.h2<.34?s.coral_purple:t.h2<.67?s.coral_pink:s.coral_blue:v<.32?s.mossycobble:v<.68?s.stone:c;e(n+h+m,r+p,a+g,x)}}i&&s.sea_pickle!=null&&i(n+u,r+o,a,s.sea_pickle,l,.44,.9);break}case"magma_vent":{let c=s.magma??s.lava,o=s.bubbles;for(let u=-1;u<=1;u++)for(let p=-1;p<=1;p++)e(n+u,r,a+p,u===0&&p===0?c:s.obsidian);if(e(n,r+1,a,c),i&&o!=null){let u=Math.min(20,Math.max(8,Math.floor(this.water-r-4)));for(let p=2;p<=u;p+=2)i(n,r+p,a,o,F(n,a+p,55),.46,1.8)}break}case"kelp_grove":{if(i){let c=5+Math.floor(l*4);for(let o=0;o<c;o++){let u=Math.round((F(n+o,a,61)-.5)*4),p=Math.round((F(n,a+o,62)-.5)*4),d=Math.max(0,Math.floor(this.water-3-r)),m=Math.min(d,Math.min(22,Math.max(8,Math.floor(8+F(n+o,a+o,63)*14))));m>=2&&i(n+u,r,a+p,s.p_kelp,F(n+u,a+p,64),.46,m,!0)}}break}case"wildlife_turtle":{let c=s.turtle_shell??s.moss,o=s.sand,u=Math.min(this.water-6,r+7+Math.floor(l*7)),p=t.h2<.5?1:0,d=(m,h)=>p?[h,m]:[m,h];for(let m=-1;m<=2;m++)for(let h=-1;h<=1;h++){let[g,v]=d(m,h);e(n+g,u,a+v,o,!1,!1,!0),e(n+g,u+1,a+v,c,!1,!1,!0)}for(let[m,h]of[[1,-2],[1,-3],[1,2],[1,3],[-2,-1],[-2,1]]){let[g,v]=d(m,h);e(n+g,u,a+v,c,!1,!1,!0)}{let[m,h]=d(3,0);e(n+m,u,a+h,c,!1,!1,!0)}break}case"wildlife_dolphin":{let c=s.dolphin_skin??s.silver_sand,o=Math.min(this.water-5,r+9+Math.floor(l*8)),u=t.h2<.5?1:0,p=(d,m)=>u?[m,d]:[d,m];for(let d=-3;d<=3;d++){let[m,h]=p(d,0);e(n+m,o,a+h,c,!1,!1,!0),d>=-1&&d<=2&&e(n+m,o+1,a+h,c,!1,!1,!0)}{let[d,m]=p(4,0);e(n+d,o,a+m,c,!1,!1,!0)}{let[d,m]=p(0,0);e(n+d,o+2,a+m,c,!1,!1,!0)}for(let[d,m]of[[1,-1],[1,1],[-4,-1],[-4,0],[-4,1]]){let[h,g]=p(d,m);e(n+h,o,a+g,c,!1,!1,!0)}break}case"wildlife_fish":{let c=s.clownfish??s.tc_orange,o=Math.min(this.water-5,r+4+Math.floor(l*5)),u=4+Math.floor(t.h2*3);for(let p=0;p<u;p++){let d=n+Math.round((F(n+p,a,71)-.5)*6),m=a+Math.round((F(n,a+p,72)-.5)*6),h=o+Math.floor(F(n+p,a+p,73)*4),g=p%3===0?c:p%3===1?s.coral_yellow:c;e(d,h,m,g,!1,!1,!0)}break}case"cactus":{let c=3+Math.floor(l*4);for(let o=0;o<c;o++)e(n,r+o,a,s.cactus);if(c>=5){let o=t.h2<.5?1:0,u=o?0:1,p=r+2;if(e(n+o,p,a+u,s.cactus),e(n+o*2,p,a+u*2,s.cactus),e(n+o*2,p+1,a+u*2,s.cactus),c>=6){let d=r+3;e(n-o,d,a-u,s.cactus),e(n-o*2,d,a-u*2,s.cactus),e(n-o*2,d+1,a-u*2,s.cactus)}}break}case"deadbush":e(n,r,a,s.acacia);break;case"palm":{let c=6+Math.floor(l*4),o=t.h2<.5?1:-1,u=Math.floor(c*.6);f(n,r,a,n,r+u,a,s.jungletree);let p=n+o;f(n,r+u,a,p,r+c-1,a,s.jungletree);let d=r+c;e(p,d,a,s.leaves,!0);for(let[m,h]of[[1,0],[-1,0],[0,1],[0,-1]])for(let g=1;g<=3;g++){let v=g===3?-1:0;v<0&&e(p+m*(g-1),d,a+h*(g-1),s.leaves,!0),e(p+m*g,d+v,a+h*g,s.leaves,!0),v<0&&e(p+m*g,d,a+h*g,s.leaves,!0)}for(let[m,h]of[[1,1],[-1,-1],[1,-1],[-1,1]])e(p+m,d,a+h,s.leaves,!0),e(p+m*2,d,a+h,s.leaves,!0),e(p+m*2,d-1,a+h*2,s.leaves,!0),e(p+m*2,d,a+h*2,s.leaves,!0);break}case"oasis_palm":{let c=10+Math.floor(l*6),o=t.h2<.35?1:t.h2>.65?-1:0,u=l<.35?1:l>.65?-1:0,p=Math.floor(c*.48),d=Math.floor(c*.78);f(n,r,a,n,r+p,a,s.jungletree),f(n,r+p,a,n+o,r+d,a,s.jungletree);let m=n+o,h=a+u;f(n+o,r+d,a,m,r+c-1,h,s.jungletree);let g=r+c;_(m,g,h,3,1.4,s.jungleleaves,.85);for(let[v,x]of[[1,0],[-1,0],[0,1],[0,-1]])for(let y=1;y<=4;y++){let M=y===4?2:y===3?1:0;M>0&&e(m+v*y,g-(M-1),h+x*y,s.leaves,!0),e(m+v*y,g-M,h+x*y,s.leaves,!0)}for(let[v,x]of[[1,1],[-1,-1],[1,-1],[-1,1]])e(m+v*2,g,h+x,s.leaves,!0),e(m+v*2,g,h+x*2,s.leaves,!0),e(m+v*2,g-1,h+x*2,s.leaves,!0),e(m+v*3,g-1,h+x*2,s.leaves,!0),e(m+v*3,g-1,h+x*3,s.leaves,!0),e(m+v*3,g-2,h+x*3,s.leaves,!0);break}case"acacia":{let c=5+Math.floor(l*2),o=t.h2<.5?1:-1;f(n,r,a,n,r+2,a,s.acacia),f(n,r+2,a,n+o,r+c-1,a,s.acacia);for(let u=-3;u<=3;u++)for(let p=-3;p<=3;p++)u*u+p*p<=10&&e(n+o+u,r+c,a+p,s.acacia_leaves,!0);for(let u=-1;u<=1;u++)for(let p=-1;p<=1;p++)e(n+o+u,r+c+1,a+p,s.acacia_leaves,!0);break}case"spike":{let c=9+Math.floor(l*l*26);for(let o=0;o<c;o++){let u=o<c*.35?1:0;for(let p=-u;p<=u;p++)for(let d=-u;d<=u;d++){if(Math.abs(p)+Math.abs(d)>u)continue;let m=p===0&&d===0&&o<c-2?s.blue_ice:o===c-1?s.snow:s.packed_ice;e(n+p,r+o,a+d,m)}}break}case"pillar":{let c=5+Math.floor(l*l*22),o=l>.55?2:1;for(let u=0;u<c;u++)for(let p=0;p<o;p++)for(let d=0;d<o;d++)e(n+p,r+u,a+d,u===c-1?s.basalt_top:u>1&&F(n+p,r+u,a+d)<.07?s.shroomlight:s.basalt);t.h2<.45&&_(n,r+c,a,1.6,1.2,s.glowstone,.8);break}case"spire":{let c=10+Math.floor(l*l*30);for(let o=0;o<c;o++){let u=Math.max(0,Math.round((1-o/c)*2.4));for(let p=-u;p<=u;p++)for(let d=-u;d<=u;d++)p*p+d*d<=u*u+.5&&e(n+p,r+o,a+d,s.netherrack)}break}case"glow":_(n,r+1,a,1.5,1.2,s.glowstone,.8);break;case"crimson":case"warped":{let c=t.type==="crimson",o=7+Math.floor(l*11),u=c?s.crimson_stem:s.warped_stem,p=c?s.wart:s.warped_wart,d=l>.62;for(let h=0;h<o;h++)e(n,r+h,a,u),d&&h<o-2&&(e(n+1,r+h,a,u),e(n,r+h,a+1,u));let m=2.8+l*1.9;for(let h=-3;h<=2;h++)for(let g=-5;g<=5;g++)for(let v=-5;v<=5;v++){let x=g*g+v*v,y=m*(h===2?.48:h===1?.76:h===-3?.96:1);if(x>y*y||h<0&&x<(y-1.35)*(y-1.35))continue;let M=F(n+g*3,a+v*5+h*7,3),w=(h===-1||h===-2)&&x<(y-.6)*(y-.6)&&M<.085;e(n+g,r+o+h,a+v,w||M<.022?s.shroomlight:p)}if(t.h2<.58&&e(n+1,r+o-1,a,s.shroomlight),l>.72&&e(n,r+o-2,a-1,s.shroomlight),c&&i){let h=s.weeping_vines??s.wart;for(let g=0;g<6;g++){let v=g*1.05+t.h2*6,x=n+Math.round(Math.cos(v)*(m-.7)),y=a+Math.round(Math.sin(v)*(m-.7)),M=2+Math.floor(F(x,y,8)*5);if(s.weeping_vines!=null)i(x,r+o-3-M,y,h,F(x,y,8),.42,M,!0);else for(let w=1;w<=M;w++)e(x,r+o-3-w,y,s.wart,!0)}}break}case"obsidian_spire":{let c=s.blackstone??s.basalt,o=s.magma??s.netherrack,u=8+Math.floor(l*l*20),p=t.h2<.33?1:t.h2>.66?-1:0,d=l<.33?1:l>.66?-1:0;for(let m=0;m<u;m++){let h=m<u*.25?2:m<u*.62?1:0,g=m>u*.45?p:0,v=m>u*.7?d:0;for(let x=-h;x<=h;x++)for(let y=-h;y<=h;y++){if(Math.abs(x)+Math.abs(y)>h)continue;let M=F(n+x*5,a+y*7+m*3,91),w=M<.12&&m<u-2?o:M<.48?s.obsidian:M<.78?c:s.basalt;e(n+x+g,r+m,a+y+v,w)}}break}case"soul_vent":{let c=s.blackstone??s.basalt,o=s.soul_soil??s.nether_sand,u=s.calcite??s.silver_sand;for(let p=-2;p<=2;p++)for(let d=-2;d<=2;d++){let m=p*p+d*d;if(m>4)continue;let h=F(n+p,a+d,92);e(n+p,r,a+d,m<=1?o:h<.55?s.basalt:c),m===1&&h<.5&&e(n+p,r+1,a+d,s.basalt)}if(e(n,r+1,a,o),i&&s.soul_fire!=null&&i(n,r+2,a,s.soul_fire,l,.56,1.75),t.h2<.55){let p=l<.5?1:-1;for(let d=1;d<=4;d++)e(n+p*2,r+d,a,u);e(n+p*1,r+4,a,u),e(n+p*1,r+5,a,u)}break}case"stalagmite":{let c=s.dripstone??s.tc_brown,o=s.tuff??s.stone,u=s.deepslate??s.stone,p=s.pointed_dripstone_up,d=8+Math.floor(l*l*19);for(let m=0;m<d;m++){let h=m<d*.24?2:m<d*.6?1:0;for(let g=-h;g<=h;g++)for(let v=-h;v<=h;v++){if(Math.abs(g)+Math.abs(v)>h)continue;let x=F(n+g*3,a+v*5+m*7,93),y=m===0&&x<.4?x<.2?o:u:x<.84?c:s.tc_brown;e(n+g,r+m,a+v,y)}}if(i&&p!=null){i(n,r+d,a,p,l,.5,2.2);for(let[m,h]of[[2,0],[-2,0],[0,2],[0,-2]]){let g=F(n+m,a+h,99);g<.65&&i(n+m,r+1,a+h,p,g,.44,1.4+g*1.4)}}break}case"dripstone_col":{let c=s.dripstone??s.tc_brown,o=s.tuff??s.stone,u=s.deepslate??s.stone,p=32+Math.floor(l*13);for(let d=0;d<p;d++){let m=Math.abs(d/p-.5)*2,h=m>.72?3:m>.44?2:m>.14?1:0;for(let g=-h;g<=h;g++)for(let v=-h;v<=h;v++){if(Math.abs(g)+Math.abs(v)>h+(m>.84?1:0))continue;let x=F(n+g*3,a+v*5+d*7,96);e(n+g,r+d,a+v,(d<3||d>p-4)&&x<.45?x<.22?o:u:x<.84?c:s.tc_brown)}}break}case"sculk_spire":{let c=s.deepslate??s.basalt,o=s.tuff??s.stone,u=s.sculk??s.dark_prismarine,p=s.sculk_catalyst??s.prismarine,d=7+Math.floor(l*l*15),m=t.h2<.35?1:t.h2>.65?-1:0,h=l<.35?1:l>.65?-1:0;for(let g=0;g<d;g++){let v=g<d*.28?2:g<d*.65?1:0,x=g>d*.4?m:0,y=g>d*.65?h:0;for(let M=-v;M<=v;M++)for(let w=-v;w<=v;w++){if(Math.abs(M)+Math.abs(w)>v+(g<2?1:0))continue;let b=F(n+M*5,a+w*7+g*3,94);if(g>2&&Math.abs(M)+Math.abs(w)===v&&b>.72)continue;let T=this.noise3.n2((n+M+g*.8)/5.5,(a+w-g*.7)/5.5)>.28||g<=1&&b<.48?b<.18?p:u:b<.68?c:b<.88?o:s.obsidian;e(n+M+x,r+g,a+w+y,T)}}break}case"azalea":{let c=s.azalea_leaves??s.leaves,o=s.glow_berries??s.vine,u=4+Math.floor(l*3),p=t.h2<.33?1:t.h2>.66?-1:0;f(n,r,a,n,r+u-2,a,s.tree);let d=n+p;if(f(n,r+u-2,a,d,r+u-1,a,s.tree),_(d,r+u,a,2.9,1.7,c,.8),_(d,r+u+1,a,2,1.1,l<.65?c:s.moss,.76),i)for(let m=0;m<3;m++){let h=m*2.1+t.h2*6,g=d+Math.round(Math.cos(h)*2),v=a+Math.round(Math.sin(h)*2),x=2+Math.floor(F(g,v,95)*3);i(g,r+u-x,v,o,F(g,v,95),.38,x,!0)}break}case"amethyst_spire":{let c=s.amethyst??s.coral_purple,o=s.amethyst_cluster,u=s.calcite??s.tc_white,p=s.deepslate??s.basalt;for(let m=-2;m<=2;m++)for(let h=-2;h<=2;h++){let g=m*m+h*h;g<=4&&e(n+m,r,a+h,g>=3?p:u)}let d=5+Math.floor(l*6);for(let m=1;m<=d;m++)e(n,r+m,a,c);i&&o!=null&&i(n,r+d+1,a,o,l,.5,1.4);for(let[m,h]of[[1,0],[-1,0],[0,1],[0,-1]]){let g=1+Math.floor(F(n+m,a+h,98)*(d-2));for(let v=1;v<=g;v++)e(n+m,r+v,a+h,c);i&&o!=null&&i(n+m,r+g+1,a+h,o,F(n+m,a+h,97),.42,1.1)}break}case"glow_cluster":{let c=s.sculk??s.dark_prismarine,o=s.sculk_catalyst??s.prismarine,u=s.deepslate??s.basalt;e(n,r,a,c),e(n+1,r,a,c),e(n-1,r,a,l<.5?c:u),e(n,r,a+1,c),e(n,r,a-1,l<.6?c:u),e(n,r+1,a,o),t.h2>.45&&e(n+1,r+1,a,c),l>.62&&e(n,r+1,a+1,o);break}}}treeProxy(t){let e=this.A,i=t.r;switch(t.type){case"oak":return{y0:3,y1:7+i*2,rad:2.5,tile:e.leaves_o,trunk:e.tree};case"bigoak":return{y0:5,y1:12+i*4,rad:4.5,tile:e.leaves_o,trunk:e.tree};case"birch":return{y0:4,y1:9+i*4,rad:2,tile:e.aspen_leaves_o,trunk:e.aspen};case"spruce":return{y0:2,y1:10+i*10,rad:2.2,tile:e.pine_needles_o,trunk:e.pine,cone:!0};case"tallspruce":return{y0:4,y1:16+i*10,rad:3,tile:e.pine_needles_o,trunk:e.pine,cone:!0};case"giant":return{y0:14,y1:24+i*10,rad:5.5,tile:e.jungleleaves_o,trunk:e.jungletree};case"jungle":return{y0:7,y1:11+i*8,rad:3,tile:e.jungleleaves_o,trunk:e.jungletree};case"bush":return{y0:0,y1:2.5,rad:2,tile:this.st==="jungle"?e.jungleleaves_o:e.leaves_o};case"acacia":return{y0:5,y1:7,rad:3.2,tile:e.acacia_leaves_o,trunk:e.acacia};case"cactus":return{y0:0,y1:3+i*4,rad:.6,tile:e.cactus};case"darkoak":return{y0:5,y1:10+i*4,rad:4.8,tile:e.darkoak_leaves_o,trunk:e.darkoak};case"sequoia":return{y0:16+i*7,y1:30+i*12,rad:5.2,tile:e.pine_needles_o,trunk:e.tc_red,cone:!0};case"redmush":return{y0:10+i*7,y1:14+i*7,rad:4.8+i*1.8,tile:e.mush_red,trunk:e.mush_stem};case"brownmush":return{y0:10+i*7,y1:13+i*7,rad:5+i*1.8,tile:e.mush_brown,trunk:e.mush_stem};case"cherry":return{y0:4,y1:8+i*2,rad:3.6,tile:e.cherry_leaves_o,trunk:e.cherry_log};case"bigcherry":return{y0:5,y1:10+i*2,rad:4.4,tile:e.cherry_leaves_o,trunk:e.cherry_log};case"cbush":return{y0:0,y1:2.5,rad:2,tile:e.cherry_leaves_o};case"coral":{let s=[e.coral_blue,e.coral_pink,e.coral_purple,e.coral_yellow,e.coral_red??e.coral_pink];return{y0:0,y1:4+i*5,rad:2.4,tile:s[Math.floor(i*5)]}}case"rock_stack_ocean":return{y0:0,y1:10+i*14,rad:2,tile:e.stone,cone:!0};case"magma_vent":return{y0:0,y1:2,rad:1.4,tile:e.magma??e.obsidian};case"kelp_grove":return{y0:0,y1:14,rad:1.6,tile:e.moss};case"wildlife_turtle":return null;case"wildlife_dolphin":return null;case"wildlife_fish":return null;case"palm":return{y0:5,y1:7+i*4,rad:2.5,tile:e.leaves_o,trunk:e.jungletree};case"oasis_palm":return{y0:9,y1:12+i*6,rad:3.6,tile:e.jungleleaves_o,trunk:e.jungletree};case"spike":return{y0:0,y1:8+i*i*26,rad:1,tile:e.packed_ice};case"pillar":return{y0:0,y1:4+i*i*22,rad:i>.55?1:.5,tile:e.basalt};case"obsidian_spire":return{y0:0,y1:8+i*i*20,rad:1.6,tile:e.obsidian,cone:!0};case"soul_vent":return{y0:0,y1:4,rad:1.8,tile:e.soul_soil??e.basalt};case"spire":return{y0:0,y1:10+i*i*30,rad:1.8,tile:e.netherrack,cone:!0};case"glow":return{y0:0,y1:2.5,rad:1.4,tile:e.glowstone};case"crimson":return{y0:5+i*10-2,y1:7+i*11+2,rad:3+i*1.9,tile:e.wart,trunk:e.crimson_stem};case"warped":return{y0:5+i*10-2,y1:7+i*11+2,rad:3+i*1.9,tile:e.warped_wart,trunk:e.warped_stem};case"stalagmite":return{y0:0,y1:8+i*i*19,rad:1.5,tile:e.dripstone??e.tc_brown,cone:!0};case"dripstone_col":return{y0:0,y1:32+i*13,rad:2,tile:e.dripstone??e.tc_brown};case"sculk_spire":return{y0:0,y1:7+i*i*15,rad:1.6,tile:e.deepslate??e.obsidian,cone:!0};case"azalea":return{y0:3,y1:7+i*3,rad:2.8,tile:e.azalea_leaves??e.moss,trunk:e.tree};case"amethyst_spire":return{y0:0,y1:6+i*6,rad:1.5,tile:e.amethyst??e.coral_purple};case"glow_cluster":return{y0:0,y1:2.2,rad:1.3,tile:e.sculk_catalyst??e.warped_wart}}return null}decorAtCell(t,e){let i=t*100003+e,s=this.decorCache.get(i);if(s!==void 0)return s;let n=this._decorAtCell(t,e);return this.decorCache.size>32e3&&this.decorCache.clear(),this.decorCache.set(i,n),n}_decorAtCell(t,e){let i=ye,s=this.B.seed+500,n=this.st,r=this.A,a=t*i+1+Math.floor(F(t,e,s+1)*(i-2)),l=e*i+1+Math.floor(F(t,e,s+2)*(i-2)),f={taiga:.26,jungle:.32,desert:.16,arctic:.2,nether:.22,shore:.24,plains:.18,darkforest:.28,cherry:.24,peaks:.22,ocean:.24,badlands:.18,meadow:.2,deepdark:.2}[n]??.16,_=this.track.near(a+.5,l+.5,!1),c=_.d<70?1.6:1;if(F(t,e,s)>f*c||_.d<this.runoff(a+.5,l+.5)+1.5+3*F(t,e,s+7)||this._arches&&this._arches.length&&_.d<this.hw+15&&this.archAt(a,l,_))return null;let o=this.track.cross;if(o&&Math.abs(a-o.x)<60&&Math.abs(l-o.z)<60&&this.track._nearWin(a+.5,l+.5,o.iUp,this.track.qb).d<this.hw+4.5)return null;let u=this.column(a,l);if(u.fluid||u.smooth||u.top===r.ice)return null;let p=F(t,e,s+3),d=F(t,e,s+4),m;n==="taiga"?m=p<.36?"rock":p<.56?"log":p<.78?"shrub":p<.9?"berry":"mush_cluster":n==="jungle"?m=p<.26?"rock":p<.48?"log":p<.84?"shrub":"mush_cluster":n==="desert"?m=p<.68?"rock":"bones":n==="arctic"?m=p<.48?"rock":"drift":n==="shore"?m=this.inland(a,l)<28&&p>.66?"driftwood":p<.56?"rock":"shrub":n==="darkforest"?m=p<.22?"rock":p<.44?"log":p<.72?"shrub":"mush_cluster":n==="cherry"?m=p<.26?"rock":p<.46?"log":p<.78?"shrub":"berry":n==="peaks"?m=u.top===r.snow?"drift":"rock":n==="ocean"?m=p<.5?"rock":"coral_cluster":n==="badlands"?m=p<.7?"rock":"bones":n==="meadow"?m=p<.32?"rock":p<.52?"log":p<.8?"shrub":"berry":n==="plains"?m=p<.28?"rock":p<.5?"log":p<.78?"shrub":"berry":n==="deepdark"?this.caveZone(_.s)==="lush"?m=p<.56?"shrub":p<.8?"berry":"rock":m=p<.64?"sculk_tendril":"rock":m=this.netherRegion(a,l)==="soul"?p<.42?"bones":p<.76?"rock":"magma":p<.46?"rock":p<.78?"magma":"lava_seep";let h=4+Math.floor(d*4),g=F(t,e,s+5)<.5?0:1,v=u.h;if(m==="log"||m==="driftwood")for(let M=1;M<h;M++){let w=this.column(a+(g?0:M),l+(g?M:0));if(w.h!==v||w.smooth||w.fluid){m=m==="driftwood"?"rock":"shrub";break}}let x=m==="rock"?1+Math.floor(d*2.6):1,y=m==="rock"?x+1:m==="log"||m==="driftwood"?1:m==="shrub"||m==="berry"||m==="mush_cluster"||m==="ice_drift"||m==="crystal_cluster"?2:1;return{type:m,x:a,z:l,y:v,r:d,rad:x,top:y,dir:g,len:h}}decorAt(t,e){let i=ye;for(let s=-1;s<=1;s++)for(let n=-1;n<=1;n++){let r=this.decorAtCell(Math.floor(t/i)+s,Math.floor(e/i)+n);if(!r||r.type==="shrub"||r.type==="berry"||r.type==="drift"||r.type==="coral_cluster"||r.type==="sculk_tendril")continue;if(r.type==="log"||r.type==="driftwood"){let f=r.dir?0:1,_=r.dir,c=f?t-r.x:e-r.z;if((f?e-r.z:t-r.x)===0&&c>=0&&c<r.len)return r;continue}let a=t-r.x,l=e-r.z;if(a*a+l*l<=r.rad*r.rad+.5)return r}return null}buildDecor(t,e,i=null){let s=this.A,{x:n,y:r,z:a,r:l}=t,f=this.st,_=f==="desert"?[s.desert_stone,s.desert_stone,s.desert_sandstone]:f==="nether"?[s.netherrack,s.basalt,s.blackstone??s.netherrack]:f==="deepdark"?[s.tuff??s.stone,s.deepslate??s.basalt,s.stone]:f==="ocean"?[s.stone,s.gravel,s.mossycobble]:f==="badlands"?[s.tc_orange,s.tc_red,s.tc_yellow]:f==="shore"||f==="peaks"?[s.stone,s.cobble,s.gravel]:f==="arctic"?[s.stone,s.cobble,s.stone]:f==="jungle"?[s.mossycobble,s.mossycobble,s.stone]:[s.stone,s.mossycobble,s.cobble];switch(t.type){case"rock":{let c=t.rad;for(let o=-1;o<=c;o++)for(let u=-c;u<=c;u++)for(let p=-c;p<=c;p++){let d=(u*u+p*p)/(c*c+.3)+o*o/(c*.8+.4)**2;if(d>1.05||d>.6&&F(n+u*7,a+p*5+o*13,21)>.6)continue;let m=_[Math.floor(F(n+u,a+p+o*9,22)*3)];e(n+u,r+o,a+p,f==="arctic"&&o>=c-1&&d<.7?s.snow:m)}break}case"log":{let c=t.dir?0:1,o=t.dir,u=f==="jungle"?s.jungletree:f==="darkforest"?s.darkoak:f==="cherry"?s.cherry_log:f==="taiga"?s.pine:l<.5?s.tree:s.aspen;for(let p=0;p<t.len;p++){e(n+c*p,r,a+o*p,u);let d=F(n+p,a,23);d<.28?e(n+c*p,r+1,a+o*p,f==="jungle"||f==="darkforest"?s.moss:s.leaves,f!=="jungle"&&f!=="darkforest"):i&&d>.82&&i(n+c*p,r+1,a+o*p,s.p_mushroom,d,.38,.7)}break}case"driftwood":{let c=t.dir?0:1,o=t.dir,u=l<.55?s.aspen:s.acacia;for(let p=0;p<t.len;p++)e(n+c*p,r,a+o*p,u),p===1&&l<.5&&e(n+c*p+o,r,a+o*p+c,s.gravel);break}case"shrub":case"berry":{let c=f==="deepdark"?s.azalea_leaves??s.moss:f==="jungle"?s.jungleleaves:f==="cherry"?s.cherry_leaves:f==="darkforest"?s.darkoak_leaves:f==="shore"?l<.52?s.azalea_leaves:s.leaves:l<.5?s.leaves:s.aspen_leaves;for(let o=-1;o<=1;o++)for(let u=-1;u<=1;u++)for(let p=0;p<=1;p++)p===1&&(o||u)&&F(n+o,a+u,24)<.6||p===0&&o&&u&&F(n+o,a+u,25)<.5||e(n+o,r+p,a+u,c,!0);if(i&&t.type==="berry"){let o=[s.p_rose,s.p_dandelion,s.p_tulip,s.p_viola],u=o[Math.floor(l*4)];i(n+2,r,a,u,l,.42,.85),i(n-1,r,a+2,o[Math.floor(l*4)+1&3],l*.7,.42,.85)}break}case"bones":{let c=s.calcite??s.silver_sand,o=t.dir?1:0,u=t.dir?0:1;for(let p=0;p<4;p++)e(n+o*p,r,a+u*p,c),p&1||(e(n+o*p+u,r+1,a+u*p+o,c),e(n+o*p-u,r+1,a+u*p-o,c));break}case"drift":for(let c=-1;c<=1;c++)for(let o=-2;o<=2;o++)Math.abs(c)+Math.abs(o)<3&&e(n+c,r,a+o,s.snow);break;case"ice_drift":{e(n,r,a,s.packed_ice),e(n,r+1,a,s.blue_ice),l>.42&&e(n,r+2,a,s.blue_ice),e(n+1,r,a,s.packed_ice),e(n-1,r,a,s.snow),e(n,r,a+1,l<.5?s.blue_ice:s.snow),e(n,r,a-1,s.snow);break}case"mush_cluster":{let c=l<.5?s.mush_red:s.mush_brown;e(n,r,a,s.moss),e(n,r+1,a,s.mush_stem),e(n,r+2,a,c),e(n+1,r+2,a,c),e(n-1,r+2,a,c),e(n,r+2,a+1,c),e(n,r+2,a-1,c),f==="darkforest"&&l>.58&&e(n,r+1,a,s.shroomlight),e(n+1,r,a+1,s.moss),i&&(i(n+1,r+1,a+1,s.p_mushroom,l,.42,.85),i(n-1,r,a-1,s.p_fern,l*.6,.44,.9));break}case"magma":e(n,r,a,s.magma??s.lava),e(n+1,r,a,s.basalt),e(n-1,r,a,s.obsidian),e(n,r,a+1,s.basalt_top);break;case"coral_cluster":{let c=[s.coral_pink,s.coral_yellow,s.coral_blue,s.coral_purple,s.coral_red??s.coral_pink],o=c[Math.floor(l*5)],u=c[(Math.floor(l*5)+2)%5];e(n,r,a,o),e(n+1,r,a,u),e(n,r,a+1,o),e(n,r+1,a,u),i&&s.sea_pickle!=null&&i(n,r+2,a,s.sea_pickle,l,.44,.9),i&&i(n+1,r+1,a,l<.5?s.p_coral_a:s.p_coral_b,l*.8,.44,.9);break}case"sculk_tendril":{let c=s.sculk??s.dark_prismarine,o=s.sculk_catalyst??s.prismarine,u=s.deepslate??s.basalt;e(n,r,a,c),e(n,r+1,a,l<.52?o:c),e(n+1,r,a,c),e(n-1,r,a,u),e(n,r,a+1,l<.38?o:c);break}case"crystal_cluster":{let c=s.amethyst??s.coral_purple,o=s.calcite??s.tc_white,u=s.deepslate??s.basalt;e(n,r,a,o),e(n+1,r,a,u),e(n,r,a+1,o),e(n,r+1,a,c),l>.45&&e(n,r+2,a,c),i&&s.amethyst_cluster!=null&&(i(n,r+(l>.45?3:2),a,s.amethyst_cluster,l,.48,1.15),i(n,r+1,a+1,s.amethyst_cluster,l*.7,.42,.95));break}case"lava_seep":e(n,r,a,s.lava),e(n+1,r,a,s.deepslate??s.basalt),e(n-1,r,a,s.obsidian),e(n,r,a+1,s.magma??s.dripstone??s.tc_brown);break}}buildCaveVault(t,e,i,s,n=s,r=null,a=1){let l=this.A,f=this.noise3,_=this.noise2,c=this.hw,o=this.track,u=l.sculk??l.dark_prismarine,p=l.sculk_catalyst??l.prismarine,d=l.deepslate??l.basalt,m=l.tuff??l.stone,h=n||s,g=a>=2?2:1,v=g>1?2:1,x=g>1?(y,M,w,b,S)=>{s(y,M,w,b,S),s(y+1,M,w,b,S),s(y,M,w+1,b,S),s(y+1,M,w+1,b,S)}:s;for(let y=e-v;y<=e+i;y+=g)for(let M=t-v;M<=t+i;M+=g){let w=o.near(M+.5,y+.5,!1);if(w.d>106)continue;let b=this.caveProfile(w.s,w.lat),S=b.halfW;if(w.d>S+8)continue;let T=b.sub,R=T==="lush_river"||T==="lush_waterfall",A=Math.round(w.h),C=pt(w.d/S,0,1),P=b.openness<.25?14:16,k=Math.round(b.ceilH-(b.ceilH-P)*Math.pow(C,1.85)+at(1,3.2,b.openness)*f.fbm(M/40,y/40,2)),I=A+Math.max(P,k),D=F(M,y,83),N=_.fbm(M/32,y/32,2)+.2*f.fbm(M/15,y/15,2),H=Math.max(c+5.5,S-12),Y;R?Y=N>.5&&C<.58&&D<.14?l.shroomlight:N>-.14?D<.82?l.moss:l.mossycobble:D<.52?m:d:Y=N>-.1?D<.08?p:u:D<.7?d:l.basalt;for(let G=0;G<g;G++)for(let rt=0;rt<g;rt++)h(M+rt,I,y+G,Y),h(M+rt,I+1,y+G,d);R?this._vaultLush(M,y,A,I,C,w,b,H,D,N,x,h,r,a):this._vaultDeepDark(M,y,A,I,C,w,b,H,D,N,x,h,r,a)}}_vaultDeepDark(t,e,i,s,n,r,a,l,f,_,c,o,u,p){let d=this.A,m=this.hw,h=this.noise2,g=d.sculk??d.dark_prismarine,v=d.sculk_catalyst??d.prismarine,x=d.deepslate??d.basalt,y=d.tuff??d.stone,M=d.blue_ice??v;if(p===1&&_>.24&&s>i+16&&o(t,s-1,e,f<.1?v:g),p<=2&&a.openness>.18&&r.d<=l+2){let b=Math.floor(t/8),S=Math.floor(e/8);if(F(b,S,211)<(r.d>m+5?.56:.3)){let T=b*8+1+Math.floor(F(b,S,212)*6),R=S*8+1+Math.floor(F(b,S,213)*6),A=p>=2?T&-2:T,C=p>=2?R&-2:R,P=t-A,k=e-C,I=F(b,S,214)>.62&&r.d>m+7,N=r.d<m+3.8?i+15:i-Math.round(a.abyssDepth*.45),H=s-2-N;if(H>=5){let Y=.25+.68*F(b,S,215),G=Math.min(34,Math.max(5,Math.round(H*Y))),rt=s-G;if(P===0&&k===0){for(let it=rt+1;it<s;it++)o(t,it,e,it===s-1||!(it&3)?g:x);o(t,rt,e,M),o(t,rt-1,e,v),p>=2&&I&&(o(t+1,rt,e,M),o(t,rt,e+1,M),o(t+1,rt,e+1,v),o(t+1,rt-1,e,v),o(t,rt-1,e+1,v),o(t+1,rt-1,e+1,v))}else p===1&&I&&P>=0&&P<=1&&k>=0&&k<=1&&(o(t,rt,e,P===1&&k===1?v:M),o(t,rt-1,e,v))}}}if(a.openSide>.4&&r.d>=m+13&&r.d<=l-4){let b=Math.floor(t/34),S=Math.floor(e/34);if(F(b,S,221)<.64){let T=b*34+6+Math.floor(F(b,S,222)*22),R=S*34+6+Math.floor(F(b,S,223)*22),A=Math.hypot(t-T,e-R);if(A<=4.4){let C=Math.max(24,i-Math.round(a.abyssDepth)-4),P=Math.max(18,s-C);for(let k=C;k<=s;k++){let I=Math.abs((k-C)/P-.5)*2,D=1.9+2.1*I*I;if(A>D)continue;let N=h.n2((t+k*.4)/7,(e-k*.4)/7),H=N>.04?N>.52?v:g:k%4===0?y:x;c(t,k,e,H)}}}}if(r.d>=l&&r.d<=l+14){let w=tt(l,l+8,r.d);if(w>.14){let b=Math.round(at(i+2,s,w));for(let S=i-18;S<b;S++){let T=h.fbm(t/26,(e+S*.42)/26,2),R;_>-.18&&S>=b-4?R=f<.12&&S===b-1?v:g:T>-.02?R=T>.48&&f<.2?v:g:R=S%4===0?y:x,c(t,S,e,R)}}}}_vaultLush(t,e,i,s,n,r,a,l,f,_,c,o,u,p){let d=this.A,m=this.hw,h=this.noise3,g=this.noise2,v=d.glow_berries??d.vine,x=d.azalea_leaves??d.moss,y=d.tuff??d.stone,M=d.deepslate??d.basalt,w=a.sub==="lush_waterfall",b=r.d<m+2.8,S=b?a.openness<.25?i+12.8:i+15:i-2;if(p===1&&_>.08&&s>S+3&&(o(t,s-1,e,f<.34?x:d.moss,f<.34),_>.32&&s>S+4&&o(t,s-2,e,f<.48?x:d.moss,f<.48)),u&&p<=2&&(p===1?(t&1)===0&&(e&1)===0:(t&3)===0&&(e&3)===0)){let R=h.fbm(t/15+1.2,e/15-4.8,2),A=tt(-.28,.36,R),P=(p===2?b?.1:w?.24:.18:b?w?.34:.26:w?.62:.5)*(.45+1.15*A);if(f<P&&s>S+2){let k=Math.max(2,s-S),I=Math.min(b?13:w?26:21,k),D=3+Math.floor(Math.pow(F(t,e,85),.95)*I),N=F(t,e,87)<.88?v:d.vine,H=F(t,e,85),Y=D,G=s;for(;Y>0;){let rt=Y>9?Math.min(9,Math.ceil(Y*.5)):Y;u(t,G-rt,e,N,H,.46,rt,!0),G-=rt,Y-=rt}}}if(r.d>=l&&r.d<=l+13)if(g.fbm(t/22+9.4,e/22-4.1,2)>(w?.34:.46)&&r.d<=l+3.2){for(let R=Math.min(this.water-2,i-8);R<=s-1;R++)c(t,R,e,d.water);r.d>=l+1.5&&(c(t,this.water-1,e,d.clay),c(t,this.water,e,d.moss))}else{let R=tt(l,l+8,r.d);if(R>.14){let A=Math.round(at(i+2,s,R));for(let C=i-8;C<A;C++){let P=C>=A-2,k;C<=this.water+1?k=_>.05?d.moss:d.clay:P?k=f<.68?d.moss:x:k=C%5===0&&_>-.1?d.moss:C%4===0?d.dirt:C%3===0?y:M,c(t,C,e,k,k===x)}}}}buildNetherRoof(t,e,i,s,n,r,a){let l=this.A,f=this.noise3,_=this.noise2,c=this.hw,o=l.blackstone??l.basalt,u=l.magma??l.netherrack,p=l.weeping_vines??l.wart,d=a>=2?2:1,m=86,h=a>=2?4:3;for(let g=e-1;g<=e+i;g+=d)for(let v=t-1;v<=t+i;v+=d){let x=this.track.near(v+.5,g+.5,!1);if(x.d>m)continue;let y=pt(x.d/m,0,1),M=Math.round(x.h),w=4.5*f.n2(v/32,g/32)+2.2*_.n2(v/11,g/11),b=M+Math.round(58+w-14*y*y),S=this.netherRegion(v,g),T=this.netherZone(x.s),R=F(v,g,83),A=_.n2(v/20,g/20),C=S==="fortress"||S==="basalt"?R<.55?o:R<.85?l.netherrack:l.basalt:A>.35&&S==="crimson"&&R<.35?l.wart:A>.38&&S==="warped"&&R<.25?l.warped_wart:R<.8?l.netherrack:o;for(let P=0;P<d;P++)for(let k=0;k<d;k++){n(v+k,b,g+P,C);for(let I=1;I<h;I++)n(v+k,b+I,g+P,I===1?C:o);R<.26&&n(v+k,b-1,g+P,C)}if(R<.0014&&y>.22&&y<.84){let P=3+Math.floor(F(v,g,88)*3);for(let k=1;k<=P;k++)n(v,b-k,g,l.glowstone),k<=2&&(n(v+1,b-k,g,l.glowstone),n(v-1,b-k,g,l.glowstone),n(v,b-k,g+1,l.glowstone),n(v,b-k,g-1,l.glowstone))}if(r&&a===1&&(S==="crimson"||S==="fortress")&&R>.962&&y<.86){let P=4+Math.floor(F(v,g,89)*10);r(v,b-P,g,p,F(v,g,89),.44,P,!0)}if(x.d>=c+13&&x.d<=76){let P=T==="crimson"||T==="warped"||T==="fortress"?38:54,k=Math.floor(x.s/P),I=F(k,13,91)*14,D=((x.s+I)%P+P)%P,N=k&1?-1:1,H=24+Math.floor(F(k,7,91)*34);if(D<2.6&&x.lat*N>0&&Math.abs(x.d-H)<1.65){let Y=Math.max(this.lava-1,M-18);for(let G=Y;G<=b-1;G++)n(v,G,g,l.lava)}}if((T==="crimson"||T==="warped")&&x.d<=c+19){let k=Math.floor(x.s/260),I=F(k,19,93)*34,D=((x.s+I)%260+260)%260,N=6.2+2.2*f.n2(v/7,g/7);if(D<N){let H=T==="crimson",Y=H?l.crimson_stem:l.warped_stem,G=H?l.wart:l.warped_wart,rt=M+16;if(x.d>=c+6.8&&x.d<=c+12.2&&D>1.2&&D<N-1.2)for(let it=this.lava-2;it<=rt+2;it++)s(v,it,g,it>rt-1?G:Y);else if(x.d<c+16){let it=Math.round(3.4*(1-pt(x.d/(c+12),0,1)**2)+1.4*_.n2(v/6,g/6)),Rt=Math.max(M+16,rt+it),ht=2+Math.round(Math.max(0,1-Math.abs(D-N*.5)/(N*.5))*2.5);for(let Lt=0;Lt<=ht;Lt++){let Ct=Lt===0&&R<.085&&x.d>2;n(v,Rt+Lt,g,Ct?l.shroomlight:Lt===1&&R<.25?Y:G)}if(r&&a===1&&R<.18&&Rt-3>=M+13){let Lt=2+Math.floor(F(v,g,181)*4);r(v,Rt-Lt,g,p,F(v,g,181),.44,Lt,!0)}}}}else if(x.d<=c+22){let k=Math.floor(x.s/280),I=F(k,23,94)*38,D=((x.s+I)%280+280)%280,N=7.4+2.6*f.n2(v/8,g/8);if(D<N){let H=M+16,Y=Math.max(0,1-Math.pow((D-N*.5)/(N*.52),2)),G=rt=>{let it=F(v*3+rt,g*5-rt,95);return _.n2((v+rt*.8)/7,(g-rt*.7)/7)>.58&&it<.48?u:T==="soul"&&rt>H+2&&it<.28?l.soul_soil??o:it<.34?o:it<.62?l.basalt:it<.84?l.netherrack:l.obsidian};if(x.d>=c+6.8&&x.d<=c+13.8){let rt=H+4+Math.round(Y*3+1.5*_.n2(v/5,g/5));for(let it=this.lava-2;it<=rt;it++)it>M+2&&it<H-1&&Y<.22&&F(v+it,g,96)<.4||s(v,it,g,G(it));if(x.d>=c+12.2&&D>N*.42&&D<N*.58&&F(k,31,97)<.55)for(let it=this.lava;it<=H+1;it++)n(v,it,g,l.lava)}else if(x.d<c+17){let rt=Math.round(3.6*(1-pt(x.d/(c+12),0,1)**2)+1.4*_.n2(v/7,g/7)),it=Math.max(M+16,H+rt),Rt=2+Math.round(Y*3.5);for(let ht=it;ht<=it+Rt;ht++)n(v,ht,g,G(ht));R<.05&&it-2>=M+14&&(n(v,it-1,g,l.basalt),R<.018&&n(v,it-2,g,u))}}}}}_setupBiomeArches(){let t=this.st,e=this.track,i=e.N,s=this.A;if(t==="shore"||t==="nether"||t==="deepdark")return[];let n={darkforest:[[.24,21,"darkoak_tunnel",12,.86,s.darkoak_leaves_o,.14,1.15],[.68,7,"mushroom_arch",14,.78,s.mush_red,-.18,1.25]],cherry:[[.42,18,"sakura_tunnel",12,.84,s.cherry_leaves_o,.16,1.1]],badlands:[[.46,13.5,"canyon_arch",15,.86,s.tc_red,-.22,1.35]],ocean:[[.34,11.5,"coral_arch",12,.72,s.coral_pink,.2,1.15]],jungle:[[.28,16,"jungle_canopy",12,.84,s.jungleleaves_o,.12,1.05],[.74,14,"jungle_canopy",13,.84,s.jungleleaves_o,-.15,1.2]]}[t];if(!n)return[];let r=e.cross,a=this.hw+6.4,l=this.hw+12.2,f=l+3,_=[];for(let c=0;c<n.length;c++){let[o,u,p,d,m,h,g=0,v=1]=n[c],x=Math.round(o*i)%i;if(x<u+42||x>i-u-62)continue;let y=!1,M=1e9,w=-1e9,b=1e9,S=-1e9,T=-1e9;for(let A=-Math.ceil(u);A<=Math.ceil(u);A+=2){let C=((x+A)%i+i)%i,P=e.X[C],k=e.Z[C],I=e.H[C];if(r&&Math.hypot(P-r.x,k-r.z)<88){y=!0;break}P-f<M&&(M=P-f),P+f>w&&(w=P+f),k-f<b&&(b=k-f),k+f>S&&(S=k+f),I>T&&(T=I)}if(y)continue;let R=d;if(this.under){if(T+14.5>this.water-2)continue;R=Math.min(d,Math.max(11,Math.floor(this.water-T-4.5)))}_.push({idx:c,sMid:x,halfLen:u,kind:p,clearH:R,shade:m,proxyTile:h,skew:g,liftScale:v,pillarIn:a,pillarOut:l,minX:M,maxX:w,minZ:b,maxZ:S,cx:e.X[x],cz:e.Z[x],cy:e.H[x],tx:e.TX[x],tz:e.TZ[x]})}return _}archAt(t,e,i){let s=this._arches;if(!s||!s.length)return null;let n=this.track.N;for(let r=0;r<s.length;r++){let a=s[r];if(t<a.minX||t>a.maxX||e<a.minZ||e>a.maxZ)continue;let l=i.s-a.sMid;if(l>n*.5?l-=n:l<-n*.5&&(l+=n),Math.abs(l)<=a.halfLen)return{a,ds:l}}return null}buildBiomeArches(t,e,i,s,n,r,a){let l=this._arches;if(!l||!l.length)return;let f=this.A,_=this.track,c=_.N,o=this.noise3,u=this.noise2,p=this.st,d=[f.tc_red,f.tc_orange,f.tc_yellow,f.tc_white,f.tc_orange,f.tc_brown,f.tc_red,f.tc_lgray],m=[f.coral_pink,f.coral_blue,f.coral_yellow,f.coral_purple,f.coral_red??f.coral_pink];for(let h=0;h<l.length;h++){let g=l[h];if(t+i<g.minX||t-1>g.maxX||e+i<g.minZ||e-1>g.maxZ)continue;let v=Math.max(t-1,Math.floor(g.minX)),x=Math.min(t+i,Math.ceil(g.maxX)),y=Math.max(e-1,Math.floor(g.minZ)),M=Math.min(e+i,Math.ceil(g.maxZ)),w=g.pillarIn,b=g.pillarOut,S=g.halfLen,T=g.clearH,R=g.kind,A=this.under?this.water-2:254;for(let C=y;C<=M;C++)for(let P=v;P<=x;P++){let k=_.near(P+.5,C+.5,!1);if(k.d>b+1.6)continue;let I=k.s-g.sMid;I>c*.5?I-=c:I<-c*.5&&(I+=c);let D=I-(g.skew||0)*k.lat,N=2.4*o.n2(P/6.5,C/6.5)+.9*u.n2(P/3.5,C/3.5),H=Math.max(2.5,S+N*.65),Y=Math.abs(D);if(Y>H)continue;let G=Math.round(k.h),rt=pt(k.d/w,0,1),it=pt(k.lat/w,-1,1)*(g.skew||0)*6.5,Rt=Math.round((3.8*(g.liftScale||1)+1.2*o.n2(P/9,C/9))*(1-rt*rt)+it),ht=F(P,C,113+h*7),Lt=a>=2&&S>9?n:s;if(R==="oak_canopy"||R==="darkoak_tunnel"||R==="sakura_tunnel"||R==="jungle_canopy"){let Ct=R==="oak_canopy",Nt=R==="sakura_tunnel",Pt=R==="jungle_canopy",gt=Ct?f.tree:Nt?f.cherry_log:Pt?f.jungletree:f.darkoak,Dt=Ct?f.leaves:Nt?f.cherry_leaves:Pt?f.jungleleaves:f.darkoak_leaves,Gt=G+T,Ot=k.lat>=0?0:4.7,qt=u.n2(P/8.5+Ot,C/8.5-Ot),Jt=((I+Ot+qt*2.6)%11.5+11.5)%11.5<2.1;if(k.d>=w&&k.d<=w+4.2){if(Jt&&k.d<=w+2.8)for(let V=G-4;V<=Gt+2;V++)s(P,V,C,V<=G+1&&Pt&&ht<.35?f.mossycobble:gt);let Zt=G+8+Math.round(o.n2(P/5.5,C/5.5)*1.8),$=Gt+4+Math.round(u.n2(P/7,C/7)*2);for(let V=Zt;V<=$;V++)F(P+V,C*3,131)<.78&&n(P,V,C,Dt,!0)}else if(k.d<w){let Zt=Math.round(1.6*o.n2(P/7,C/7)+.8*u.n2(P/3.8,C/3.8)),$=Math.max(G+11,Gt+Rt+Zt);Jt&&k.d>this.hw*.35&&ht<.72&&Lt(P,$+1,C,gt);let V=2+(Jt?1:0)+(o.n2(P/5,C/5)>.25?1:0);for(let z=0;z<V;z++){if(!Jt&&u.n2(P/5.2,C/5.2)>(Ct?.42:.52)&&z===0)continue;let X=Ct&&ht<.14?f.aspen_leaves:Dt;(z===0?Lt:n)(P,$+z,C,X,!0)}if(r&&a<=2&&$-2>=G+10.5&&ht<(Pt?.17:Nt?.13:Ct?.06:.1)){let Q=Nt?f.cherry_leaves:Pt&&ht<.045&&f.glow_berries!=null?f.glow_berries:f.vine,X=Math.min(3,Math.max(1,$-(G+10)));for(let ct=1;ct<=X;ct++)Nt?n(P,$-ct,C,f.cherry_leaves,!0):r(P,$-ct,C,Q,F(P,C+ct,137),.4,1)}}}else if(R==="mushroom_arch"){let Ct=h&1?f.mush_brown:f.mush_red,Nt=G+T,Pt=k.lat>=0?.8:-.8;if(k.d>=w&&k.d<=w+3.4&&Math.abs(I-Pt)<=2.4)for(let gt=G-4;gt<=Nt+1;gt++)s(P,gt,C,f.mush_stem);else if(k.d<=w+4.8){let gt=Math.max(G+11,Nt+Rt+Math.round(.8*o.n2(P/5,C/5))),Dt=Math.round(2.8*Math.max(0,1-(Y/H)**2));for(let Gt=gt;Gt<=gt+Dt+1;Gt++){let qt=Gt===gt&&Y<H-1.3&&k.d<w?ht<.12?f.shroomlight:f.mush_stem:Ct;Lt(P,Gt,C,qt)}}}else if(R==="fallen_spruce_arch"){let Ct=p==="meadow"?f.tree:f.pine,Nt=p==="meadow"?f.azalea_leaves:f.pine_needles,Pt=G+T,gt=pt(k.lat*.12,-2.5,2.5)+.7*o.n2(P/6,C/6),Dt=Math.abs(I-gt);if(k.d>=w&&k.d<=b+1.2){let Gt=Pt+3+Math.round(2.2*o.n2(P/5.5,C/5.5));for(let Ot=G-5;Ot<=Gt;Ot++){let qt=F(P*3+Ot,C*5-Ot,145),Xt;Ot>=Pt-1&&Dt<=2.6?Xt=Ot===Gt&&qt<.55?f.moss:Ct:Ot===Gt?Xt=qt<.55?f.moss:f.grass:Xt=qt<.34?f.mossycobble:qt<.62?f.stone:qt<.84?f.dirt:f.cobble,s(P,Ot,C,Xt)}if(k.lat>0&&k.d>=w+1.5&&Dt<3.4&&ht<.42)for(let Ot=1;Ot<=3;Ot++)s(P,Gt+Ot,C,Ot===3?f.moss:Ct)}else if(k.d<w&&Dt<=2.6){let Gt=Math.round(1.6*(1-rt*rt)),Ot=Pt+Gt+1,qt=2.35+.35*u.n2(P/5,C/5);for(let Xt=-2;Xt<=3;Xt++){if(Dt*Dt+Xt*Xt>qt*qt)continue;let Zt=Ot+Xt;if(Zt<G+11)continue;let V=Xt>=1&&Dt*Dt+(Xt+1)*(Xt+1)>qt*qt?ht<.62?f.moss:ht<.85?f.coniferous_litter:Ct:Ct;(Xt<0?Lt:n)(P,Zt,C,V)}ht<.22&&n(P,Ot+3,C,Nt,!0),r&&a<=2&&ht<.14&&Ot-3>=G+10.5&&r(P,Ot-3,C,f.vine,ht,.4,1.3)}}else if(R==="glacier_arch"||R==="rock_overhang"||R==="canyon_arch"||R==="rock_arch"||R==="sandstone_arch"||R==="karst_arch"||R==="sea_rock_arch"){let Ct=R==="glacier_arch",Nt=R==="canyon_arch",Pt=R==="sandstone_arch",gt=R==="karst_arch",Dt=R==="sea_rock_arch",Gt=R==="rock_arch",Ot=Math.min(A-3,G+T),qt=Math.max(0,1-Math.pow(Y/H,2)),Xt=Math.round(2*o.n2(P/7.5,C/7.5)+1*u.n2(P/4,C/4)),Jt=$=>{if(Nt)return d[(Math.floor($/2)%8+8)%8];if(Pt){let z=Math.sin($*.42+o.n2(P/10,C/10)*1.8),Q=F(P*3+$,C*5-$,142);return z>.35?f.desert_sandstone:z<-.45?f.desert_stone:Q<.72?f.sandstone:f.desert_sandstone}if(Ct)return p==="peaks"&&$<G+6?F(P,$+C,141)<.45?f.deepslate:f.stone:u.n2((P+$)/7,(C-$)/7)>.12?f.blue_ice:f.packed_ice;if(Dt){let z=F(P*3+$,C*5-$,144);return z<.14?m[Math.floor(F(P,C+$,145)*m.length)]:z<.45?f.stone:z<.72?f.deepslate:z<.88?f.mossycobble:f.sandstone}let V=F(P*3+$,C*5-$,143);return gt?V<.42?f.mossycobble:V<.62?f.moss:V<.82?f.stone:f.cobble:V<.34?f.mossycobble:V<.6?f.cobble:f.stone},Zt=$=>Ct?f.snow:Nt?f.red_sand:Pt?f.desert_sand:Dt?$<.35?f.sand:f.moss:gt?$<.55?f.moss:f.grass:Gt?p==="cherry"?$<.45?f.moss:f.grass:$<.42?f.moss:f.grass:$<.4?f.coniferous_litter:f.grass;if(k.d>=w&&k.d<=b+1.2){let $=Math.min(A,Ot+4+Math.round(qt*3.5)+Xt);for(let V=G-5;V<=$;V++)V>G+2&&V<Ot-1&&qt<.18&&F(P+V,C,146)<.35||s(P,V,C,V===$?Zt(ht):Jt(V));if(Dt&&r&&a<=2&&f.bubbles!=null&&Y<1.1&&Math.abs(k.d-(w+.7))<.75)for(let V=G+1;V<A-2;V+=3)r(P,V,C,f.bubbles,ht,.44,1.8)}else if(k.d<w){let $=Math.min(A-2,Math.max(G+11,Ot+Rt+Math.max(0,Math.round(o.n2(P/8.5,C/8.5))))),V=2+Math.round(qt*4+Math.max(0,u.n2(P/6,C/6))),z=Math.min(A,$+V);for(let Q=$;Q<=z;Q++){let X=Q===z?Zt(ht):Jt(Q);(Q===$?Lt:n)(P,Q,C,X)}if(Ct&&ht<.1&&$-1>=G+11)Lt(P,$-1,C,f.blue_ice);else if(gt){if(ht<.35&&n(P,z+1,C,f.jungleleaves,!0),r&&a<=2&&ht<.24&&$-2>=G+10.5){let Q=Math.min(3,Math.max(1,$-(G+10)));for(let X=1;X<=Q;X++)r(P,$-X,C,f.vine,F(P,C+X,148),.42,1)}}else Gt?(p==="cherry"&&ht<.44?n(P,z+1,C,f.cherry_leaves,!0):p!=="cherry"&&ht<.28&&n(P,z+1,C,ht<.14?f.azalea_leaves:f.leaves,!0),r&&a<=2&&ht<.12&&$-2>=G+10.5&&r(P,$-1,C,f.vine,ht,.4,1.2)):R==="rock_overhang"&&ht<.28?n(P,z+1,C,f.pine_needles,!0):Dt&&r&&a<=2&&z+1<=A&&ht<.16&&r(P,z+1,C,ht<.08&&f.sea_pickle!=null?f.sea_pickle:f.p_kelp,ht,.44,.95)}}else if(R==="coral_arch"){let Ct=Math.min(A-3,G+T),Nt=Math.max(0,1-Math.pow(Y/H,2)),Pt=gt=>{let Dt=Math.floor(F(Math.floor(P/3),Math.floor((C+gt)/3),161)*m.length);return F(P+gt,C,162)<.16?f.moss:m[Dt]};if(k.d>=w&&k.d<=b+1){let gt=Math.min(A,Ct+3+Math.round(Nt*2));for(let Dt=G-5;Dt<=gt;Dt++)s(P,Dt,C,Pt(Dt));if(r&&a<=2&&f.bubbles!=null&&Y<1.1&&Math.abs(k.d-(w+.8))<.75)for(let Dt=G+1;Dt<A-2;Dt+=3)r(P,Dt,C,f.bubbles,ht,.44,1.8)}else if(k.d<w){let gt=Math.min(A-2,Math.max(G+11,Ct+Math.round(2.6*(1-rt*rt)+.8*o.n2(P/6,C/6)))),Dt=Math.min(A,gt+2+Math.round(Nt*2));for(let Gt=gt;Gt<=Dt;Gt++)Lt(P,Gt,C,Pt(Gt));if(r&&a<=2&&Dt+1<=A&&ht<.22){let Gt=ht<.11&&f.sea_pickle!=null?f.sea_pickle:ht<.16?f.p_coral_a:f.p_coral_b;r(P,Dt+1,C,Gt,ht,.45,.95)}}}}}}emitArchProxies(t,e,i,s){let n=this._arches;if(!(!n||!n.length))for(let r=0;r<n.length;r++){let a=n[r];if(a.cx<t||a.cx>=t+i||a.cz<e||a.cz>=e+i)continue;let l=-a.tz,f=a.tx,_=a.cx-t,c=a.cz-e,o=a.cy-2,u=Math.min(this.under?this.water-2:254,a.cy+a.clearH+4),p=(a.pillarIn+a.pillarOut)*.5,d=Math.max(2.5,Math.min(5.5,a.halfLen*.6)),m=a.proxyTile,h=_-l*p,g=c-f*p,v=_+l*p,x=c+f*p;s.boxNoBottom(h-d,o,g-d,h+d,u,g+d,m,.88,t,e),s.boxNoBottom(v-d,o,x-d,v+d,u,x+d,m,.88,t,e);let y=Math.min(h,v)-d*.7,M=Math.max(h,v)+d*.7,w=Math.min(g,x)-d*.7,b=Math.max(g,x)+d*.7;s.boxNoBottom(y,Math.max(o+10,u-3.5),w,M,u,b,m,.92,t,e)}}buildStreet(t,e,i,s){let n=this.A,r=this.noise3,a=this.noise2,l=this.B.tunnel;for(let f=e-1;f<=e+i;f++)for(let _=t-1;_<=t+i;_++){let c=this.track.near(_+.5,f+.5,!1),o=this.runoff(_+.5,f+.5);if(c.d>o+6.5)continue;let u=this.inTunnel(c.s),p=c.h,d=F(_,f,71);if(u){let m=l?Math.min(c.s-l[0],l[1]-c.s):99,h=2.6*a.n2(_/6.5,f/6.5);if(m+h<0&&c.d<o+1)continue;let g=Math.round(2*r.n2(_/7,f/7)+.9*a.n2(_/3.8,f/3.8)),v=Math.round(p)+Math.max(10,11+g)+Math.round((c.d/(o+6.5))**2*-3),x=b=>{let S=F(_*3+b,f*5-b,72),T=F(_,f*7+b,73);return S<.2?n.cobble:T<.14?n.mossycobble:T<.26?n.gravel:n.stone},y=o+.6;if(c.d>=y)for(let b=Math.floor(p)-1;b<=v+2;b++)s(_,b,f,x(b));let M=a.fbm(_/19+4.3,f/19-2.7,2)+.25*r.n2(_/6.5,f/6.5);if(m>14&&c.d<this.hw*.68&&M>.34)d<.24&&s(_,v+1,f,n.mossycobble);else{s(_,v,f,x(v));let b=2+Math.floor(d*3);for(let S=v+1;S<=v+b;S++)s(_,S,f,x(S));d>.48&&c.d>1.8&&s(_,v+b+1,f,d>.82?n.leaves:n.grass,d>.82)}continue}}}trunkAt(t,e){let i=this.treeGrid,s=Math.floor(t/i),n=Math.floor(e/i),r=this.treeAtCell(s,n);if(!r||r.type==="bush"||r.type==="glow"||r.type==="kelp_grove"||r.type==="wildlife_turtle"||r.type==="wildlife_dolphin"||r.type==="wildlife_fish")return null;if(r.hs)return Math.abs(t-r.x)<=r.hs&&Math.abs(e-r.z)<=r.hs?r:null;let a=r.type==="giant"||r.type==="darkoak"||r.type==="dripstone_col"||r.type==="sequoia"||r.type==="pillar"&&r.r>.55||r.type==="spire"||r.type==="spike"||r.type==="coral"||r.type==="stalagmite"||r.type==="sculk_spire"||r.type==="obsidian_spire"||r.type==="rock_stack_ocean"?2:1,l=r.type==="spire"||r.type==="spike"||r.type==="coral"||r.type==="stalagmite"||r.type==="dripstone_col"||r.type==="sculk_spire"||r.type==="obsidian_spire"||r.type==="rock_stack_ocean"||r.type==="sequoia"?-1:0;return t>=r.x+l&&t<r.x+l+a+(l?1:0)&&e>=r.z+l&&e<r.z+l+a+(l?1:0)?r:null}surface(t,e,i){let s=this.track.near(t,e);i.d=s.d,i.s=s.s,i.lat=s.lat;let n=s.d>=this.hw-.14&&s.d<=this.hw+1.24&&(s.lat>=0?this.track.kerbP[s.i]:this.track.kerbM[s.i])===1;if(i.kerb=n?1:0,s.d<this.flat&&s.d<this.runoff(t,e))return i.path=s.d<=this.hw,i.y=s.h+(n?.12:i.path?this.roadY:0),i.fluid=0,i.smooth=!0,i.grip=i.path?1:n?.9:Math.max(.84,this.B.offGrip),i.drag=i.path?0:n?.04:this.B.offDrag*.3,i;let r=this.column(Math.floor(t),Math.floor(e));i.y=r.h,i.path=!1,i.fluid=r.fluid,i.smooth=!!r.smooth;let a=this.A,l=this.B.offGrip,f=this.B.offDrag;return r.top===a.ice?(l=.22,f=.05):r.top===a.stone||r.top===a.basalt_top?(l=.8,f=.15):r.top===a.nether_sand&&(l=.5,f=1.4),i.grip=l,i.drag=f,i}obstacle(t,e,i){let s=Math.floor(t),n=Math.floor(e),r=this.track.near(t,e);if(r.d<this.flat&&r.d<this.runoff(t,e))return null;if(this.st==="shore"&&this.inTunnel(r.s)&&r.d<this.runoff(t,e)+6)return r.h+2;let a=this.archAt(t,e,r);if(a&&r.d>=a.a.pillarIn&&r.d<=a.a.pillarOut&&i<r.h+a.a.clearH+4)return r.h+a.a.clearH+4;let l=this.column(s,n);if(l.h>i+1.1)return l.h;let f=this.decorAt(s,n);if(f&&i+.5>f.y&&i<f.y+f.top)return f.y+f.top;let _=this.structGrid,c=this.structAt(Math.floor(t/_),Math.floor(e/_));if(c){let u=s-c.x,p=n-c.z,d=Math.floor(i+.4)-c.y;if(c.vox.has(Ze(u,d,p))||c.vox.has(Ze(u,d+1,p)))return i+1}let o=this.trunkAt(s,n);if(o){let u=o.type==="cactus"?o.y+2+Math.floor(o.r*3):o.hs?o.y+o.tall+6+(o.base||0):o.y+40;if(i+.5>o.y&&i<u)return u}return null}ceiling(t,e){let i=this.track;if(this.isCave){let n=i.near(t,e,!1),r=this.caveProfile(n.s,n.lat),a=r.halfW;if(n.d<=a+8){let l=pt(n.d/a,0,1),f=Math.round(n.h),_=r.openness<.25?14:16,c=Math.round(r.ceilH-(r.ceilH-_)*Math.pow(l,1.85)+at(1,3.2,r.openness)*this.noise3.fbm(t/40,e/40,2));return f+Math.max(_,c)-.5}return null}if(this.st==="nether"){let n=i.near(t,e,!1);if(n.d<=86){let r=pt(n.d/86,0,1),a=Math.round(n.h),l=4.5*this.noise3.n2(t/32,e/32)+2.2*this.noise2.n2(t/11,e/11),f=a+Math.round(58+l-14*r*r),_=this.netherZone(n.s);if(n.d<=this.hw+16)if(_==="crimson"||_==="warped"){let o=Math.floor(n.s/260);((n.s+F(o,19,93)*34)%260+260)%260<8.5&&(f=Math.min(f,a+16))}else{let o=Math.floor(n.s/280);((n.s+F(o,23,94)*38)%280+280)%280<10&&(f=Math.min(f,a+16))}return f-.5}return null}if(this.st==="shore"&&this.B.tunnel){let n=i.near(t,e,!1),r=this.runoff(t,e);if(this.inTunnel(n.s)&&n.d<=r+6.5){let a=Math.round(2*this.noise3.n2(t/7,e/7)+.9*this.noise2.n2(t/3.8,e/3.8));return Math.round(n.h)+Math.max(10,11+a)+Math.round((n.d/(r+6.5))**2*-3)-.5}}if(this._arches&&this._arches.length){let n=i.near(t,e,!1),r=this.archAt(t,e,n);if(r&&n.d<=r.a.pillarOut)return Math.round(n.h)+r.a.clearH-.5}let s=i.cross;if(s&&Math.abs(t-s.x)<60&&Math.abs(e-s.z)<60){if(i.hint!=null){let r=i.N,a=Math.min(Math.abs(i.hint-s.iLow),r-Math.abs(i.hint-s.iLow));if(Math.min(Math.abs(i.hint-s.iUp),r-Math.abs(i.hint-s.iUp))<a)return null}if(i._nearWin(t,e,s.iLow,i.qa).d<=s.R+1.5){let r=i._nearWin(t,e,s.iUp,i.qb);if(r.d<=this.hw+1.6)return Math.floor(r.h-.35)-2}}return null}sunOcclusion(t,e,i,s){if(this.isCave)return 1;let n=0,r=this.track;if(this.st==="nether")return .62;if(this.st==="shore"&&this.B.tunnel){let l=r.near(t,i,!1),f=this.B.tunnel;if(l.d<=this.runoff(t,i)+6&&l.s>=f[0]-4&&l.s<=f[1]+4&&(n=tt(f[0]-4,f[0]+4,l.s)*(1-tt(f[1]-4,f[1]+4,l.s)),n>=.99))return 1}let a=r.cross;if(a&&Math.abs(t-a.x)<60&&Math.abs(i-a.z)<60&&r._nearWin(t,i,a.iLow,r.qa).d<=a.R+2){let f=r._nearWin(t,i,a.iUp,r.qb);f.d<=this.hw+2.5&&e<f.h-2&&(n=Math.max(n,.88))}if(this._arches&&this._arches.length){let l=r.near(t,i,!1),f=this.archAt(t,i,l);if(f&&l.d<=f.a.pillarOut&&e<l.h+f.a.clearH+1.5){let _=tt(0,Math.min(2.8,f.a.halfLen*.5),f.a.halfLen-Math.abs(f.ds));n=Math.max(n,f.a.shade*(.45+.55*_))}}if(s){let l=Array.isArray(s)?s[0]:s.x,f=Array.isArray(s)?s[1]:s.y,_=Array.isArray(s)?s[2]:s.z,c=Math.hypot(l,f,_);if(c>1e-5&&(l/=c,f/=c,_/=c),f<=.02)return 1;let o=this.treeGrid,u=[10,26,62,135];for(let p=0;p<4;p++){let d=u[p],m=t+l*d,h=e+f*d,g=i+_*d,v=this.column(Math.floor(m),Math.floor(g));if(v.h>h-1.5&&(n=Math.max(n,pt((v.h-h+1.5)*.35,0,1)),n>=.99))return 1;if(p<2&&n<.78){let x=this.treeAtCell(Math.floor(m/o),Math.floor(g/o));if(x){let y=this.treeProxy(x);if(y){let M=(y.rad+1.3)*(y.rad+1.3),w=m-x.x,b=g-x.z;w*w+b*b<=M&&h>=x.y+y.y0-1.2&&h<=x.y+y.y1+1.2&&(n=Math.max(n,.76))}}}}}return this.under&&(n=Math.max(n,.28)),pt(n,0,1)}update(t,e,i,s,n=1,r=null){this.backdropMesh&&Math.hypot(t-this._backdropX,e-this._backdropZ)>4&&(this._backdropX=t,this._backdropZ=e,this.backdropMesh.position.x=t,this.backdropMesh.position.z=e,this.backdropMesh.updateMatrix());let a=!1;if(this._prevCx!==null){let A=t-this._prevCx,C=e-this._prevCz,P=Math.hypot(A,C);if(P>.15&&P<60){let k=A/P,I=C/P;this._fwdX=this._fwdX*.68+k*.32,this._fwdZ=this._fwdZ*.68+I*.32;let D=Math.hypot(this._fwdX,this._fwdZ)||1;this._fwdX/=D,this._fwdZ/=D,a=!0}}this._prevCx=t,this._prevCz=e;let l=this._fwdX,f=this._fwdZ,_=Math.hypot(t-this._lastUpdateX,e-this._lastUpdateZ),c=this.want&&s===this._lastUpdateRange&&n===this._lastUpdateDetail,o=this._uploadQueue.length===0&&this.inflight.size===0&&this._lastPending===0;if(i<20&&c&&(_<2||o&&_<4)){if(this._uploadQueue.length>0&&(this._drainUploads(this.uploadBudgetMs,this.maxUploadsPerFrame),this._updateShadowCasters(t,e)),this._uploadQueue.length===0&&this.inflight.size===0&&this._lastPending===0)return 0;if(this.pool&&this.pool.ok){let A=this._uploadQueue.length+this.inflight.size;return this._lastPending=A,A}}this._lastUpdateX=t,this._lastUpdateZ=e,this._lastUpdateRange=s,this._lastUpdateDetail=n;let u=this._lookPath;if(u.length=0,u.push([t,e]),r&&r.length)for(let A=0;A<r.length;A++)u.push(r[A]);let p=this.track,d=p.near(t,e,!1);if(d.d<90){let A=p.N,C=d.i,P=l*p.TX[C]+f*p.TZ[C]>=-.15?1:-1,k=[55,130,220,320,420];for(let I=0;I<k.length;I++){let D=((C+P*k[I])%A+A)%A;u.push([p.X[D],p.Z[D]])}}else a&&(u.push([t+l*90,e+f*90]),u.push([t+l*210,e+f*210]),u.push([t+l*340,e+f*340]));let m=this._want;m.clear(),this.want=m;let h=512,g=Math.floor((t-s)/h),v=Math.floor((t+s)/h),x=Math.floor((e-s)/h),y=Math.floor((e+s)/h),M=(A,C,P)=>{let k=P*.5,I=A+k,D=C+k,N=Math.max(0,Math.abs(t-I)-k),H=Math.max(0,Math.abs(e-D)-k),Y=Math.hypot(N,H);if(Y>s)return;let G=Y;for(let Xt=0;Xt+1<u.length;Xt++){let Jt=u[Xt][0],Zt=u[Xt][1],$=u[Xt+1][0]-Jt,V=u[Xt+1][1]-Zt,z=$*$+V*V,Q=z>1?pt(((I-Jt)*$+(D-Zt)*V)/z,0,1):0,X=Math.max(0,Math.abs(Jt+$*Q-I)-k),ct=Math.max(0,Math.abs(Zt+V*Q-D)-k),ot=Math.hypot(X,ct);ot<G&&(G=ot)}let rt=Math.min(Y,G*1.25),it=P/ae,Rt=it>=16?1.48:it>=8?1.24:it>=4?1.08:.9,ht=p.near(I,D,!1),Lt=ht.d>1e8?1e9:Math.max(0,ht.d-P*.71),Ct=this.noCorridor||it>=16||Lt<(it>=8?P*3.8+180:it>=4?P*2.8+90:P*2.2+45);if(it>1&&rt<P*Rt*n&&Ct){M(A,C,k),M(A+k,C,k),M(A,C+k,k),M(A+k,C+k,k);return}let Nt=I-t,Pt=D-e,gt=Math.hypot(Nt,Pt)||1,Dt=(Nt*l+Pt*f)/gt,Gt=Dt>.35?.55:Dt>-.15?.95:1.55,Ot=Dt<-.25&&Y>64?190:0,qt=Math.min(Y*Gt,G*.55)+Ot+it*4.5;m.set(A+","+C+","+it,{ox:A,oz:C,S:it,dist:qt})};for(let A=g;A<=v;A++)for(let C=x;C<=y;C++)M(A*h,C*h,h);let w=i>=20?i*.65:this.uploadBudgetMs,b=i>=20?28:this.maxUploadsPerFrame;this._drainUploads(w,b);let S=this._todo;S.length=0;for(let[A,C]of m)this.tiles.has(A)||S.push([A,C]);S.sort((A,C)=>A[1].dist-C[1].dist);let T;if(this.pool&&this.pool.ok){if(typeof this.pool.syncQueue=="function")this.pool.syncQueue(this,S);else for(let[A,C]of S)if(!this.inflight.has(A)){if(!this.pool.request(this,A,C.ox,C.oz,C.S))break;this.inflight.add(A)}T=S.length+this._uploadQueue.length}else{let A=performance.now(),C=0;for(let[P,k]of S){if(C>0&&performance.now()-A>i)break;this.tiles.set(P,this.buildTile(k.ox,k.oz,k.S)),C++}T=S.length-C}let R=S.length;for(let[A,C]of this.tiles){if(m.has(A))continue;let P=C.ox,k=C.oz,I=C.S*ae,D=!0;for(let N=0;N<R;N++){let H=S[N][1];if(H.ox<P+I&&H.ox+H.S*ae>P&&H.oz<k+I&&H.oz+H.S*ae>k){D=!1;break}}D&&(this.disposeTile(C),this.tiles.delete(A))}return this._updateShadowCasters(t,e),this._lastPending=T,T}_updateShadowCasters(t,e){let i=Yt.uShadowCenter&&Yt.uShadowCenter.value,s=Yt.uShadowRadius&&Yt.uShadowRadius.value>20?Yt.uShadowRadius.value:185,n=i?i.x:t+this._fwdX*65,r=i?i.z:e+this._fwdZ*65;for(let a of this.tiles.values()){let l=a.S*ae*.5,f=a.ox+l,_=a.oz+l,c=l*1.45+14,o=s+c,u=f-n,p=_-r,d=a.S<=2&&u*u+p*p<=o*o,m=a.meshes;for(let h=0;h<m.length;h++){let g=m[h];g.userData&&g.userData.canCast&&(g.castShadow=d)}}}getStats(){let t={1:0,2:0,4:0,8:0,16:0},e=0,i=0;for(let s of this.tiles.values()){t[s.S]=(t[s.S]||0)+1;for(let n=0;n<s.meshes.length;n++)i++,s.meshes[n].castShadow&&e++}return{tiles:this.tiles.size,inflight:this.inflight.size,uploadQueue:this._uploadQueue.length,lods:t,shadowCasters:e,totalMeshes:i}}disposeTile(t){for(let e of t.meshes)this.group.remove(e),e.geometry.dispose()}_drainUploads(t=this.uploadBudgetMs,e=this.maxUploadsPerFrame){let i=this._uploadQueue;if(!i.length)return 0;let s=this.want,n=this.tiles,r=0;for(let _=0;_<i.length;_++){let c=i[_];!n.has(c.k)&&(!s||s.has(c.k))&&(i[r++]=c)}if(i.length=r,!r)return 0;r>1&&s&&i.sort((_,c)=>{let o=s.get(_.k),u=s.get(c.k);return(o?o.dist:1e9)-(u?u.dist:1e9)});let a=performance.now(),l=0,f=0;for(;f<i.length&&l<e&&!(l>0&&performance.now()-a>t);){let _=i[f++];n.has(_.k)||s&&!s.has(_.k)||(n.set(_.k,this.meshesFrom(_.parts,_.ox,_.oz,_.S)),l++)}return f>0&&i.splice(0,f),l}receive(t,e,i,s,n){this.inflight.delete(t),!(this.tiles.has(t)||this.want&&!this.want.has(t))&&(this._uploadQueue.push({k:t,ox:e,oz:i,S:s,parts:n}),this._preloadCb&&this._preloadCb())}preloadTrackTiles(t=null,e={},i,s){let n=performance.now(),r=typeof t=="function"?t:null,a=e&&typeof e=="object"?e:{},l=null,f=null;typeof t=="number"&&typeof e=="number"?(l=t,f=e,a={range:i,detail:s}):t&&typeof t=="object"&&(a=t);let _=this.track,c=_.N,o=a.range??720,u=a.detail??1,p=a.lookDist??680,d=a.timeoutMs??2e3,m=a.startS??c-30,h=(Math.round(m)%c+c)%c,g=l??_.X[h],v=f??_.Z[h],x=[];for(let b=32;b<=p;b+=44){let S=(h+b)%c;x.push([_.X[S],_.Z[S]])}this.update(g,v,22,o,u,x);let y=this.want?this.want.size:0,M=()=>{if(!this.want)return 0;let b=0;for(let S of this.want.keys())this.tiles.has(S)&&b++;return b},w=M();return r&&r(w,y),w>=y||y===0?Promise.resolve({done:w,total:y,ms:performance.now()-n}):new Promise(b=>{let S=!1,T=()=>{if(S)return;S=!0,this._preloadCb=null,this._drainUploads(32,96);let A=M();r&&r(A,y),b({done:A,total:y,ms:performance.now()-n})},R=()=>{if(S)return;this.update(g,v,22,o,u,x);let A=M();if(r&&r(A,y),A>=y||performance.now()-n>=d){T();return}typeof requestAnimationFrame=="function"?requestAnimationFrame(R):setTimeout(R,6)};this._preloadCb=()=>{if(S)return;if(this._drainUploads(10,16),this.pool&&this.pool.ok&&this.want){for(let[C,P]of this.want)if(!(this.tiles.has(C)||this.inflight.has(C))){if(!this.pool.request(this,C,P.ox,P.oz,P.S))break;this.inflight.add(C)}}let A=M();r&&r(A,y),A>=y&&T()},R()})}buildTile(t,e,i){return this.meshesFrom(this.buildTileData(t,e,i),t,e,i)}meshesFrom(t,e,i,s){let n=[],r=s<=2;for(let a of t){if(!a.a||!a.a.ix||!a.a.ix.length)continue;let l=new Ae(ze.toGeometry(a.a),this.mats[a.kind]);l.position.set(e,0,i);let f=r&&a.kind!=="plant"&&!!a.cast;l.userData.canCast=f,l.castShadow=f,l.receiveShadow=r&&a.kind!=="lava"&&a.kind!=="water"&&(a.kind!=="plant"||s===1),l.matrixAutoUpdate=!1,l.updateMatrix(),this.group.add(l),n.push(l)}return{meshes:n,S:s,ox:e,oz:i}}buildTileData(t,e,i){let s=this.A,n=ae,r=n+2,a=n+1,l=this._tileBufs,{hg:f,top:_,sideTop:c,sub:o,deep:u,fl:p,sm:d,band:m,dd:h,ch:g,fmask:v,tmask:x,hillSh:y}=l,M=!1,w=i>1?i>>1:0,b=i>=4?i>>2:0,S=this.hw+i*.85+1.4,T=this.B.base+12;for(let $=0;$<r;$++)for(let V=0;V<r;V++){let z=t+(V-1)*i+w,Q=e+($-1)*i+w,X=this.column(z,Q),ct=$*r+V,ot=X.h,et=X.top,q=X.sideTop,st=X.sub;if(i>=2&&!X.smooth&&X.d<S){let O=this.track.near(z+.5,Q+.5,!1);O.d<S&&ot>O.h-.18&&(ot=Math.min(ot,O.h-.18))}else if(i>=4&&!X.smooth&&!X.fluid&&X.d>S+10&&ot>T){let O=this.terrainRaw(z+b,Q+b,X.d,X.s),U=this.terrainRaw(z-b,Q+b,X.d,X.s),L=O>U?O>ot?O:ot:U>ot?U:ot;L>ot+1.2&&(ot=Math.round(ot*.55+L*.45),(this.st==="peaks"&&ot>this.B.base+54||this.st==="taiga"&&ot>this.B.base+95||(this.st==="cherry"||this.st==="meadow")&&ot>this.B.base+110)&&(et=s.snow,q=s.snow_side))}f[ct]=ot,_[ct]=et,c[ct]=q,o[ct]=st,u[ct]=X.deep,p[ct]=X.fluid,d[ct]=X.smooth,m[ct]=X.band,h[ct]=X.d,X.smooth&&(M=!0)}for(let $=1;$<=n;$++)for(let V=1;V<=n;V++){let z=$*r+V;if(d[z]||_[z]===s.ice||p[z])continue;let Q=f[z];Math.max(Math.abs(Q-f[z-1]),Math.abs(Q-f[z+1]),Math.abs(Q-f[z-r]),Math.abs(Q-f[z+r]))/i>=2.5&&(_[z]!==s.snow||this.st==="peaks"&&Q<this.B.base+112)&&(_[z]=this.cliff,c[z]=this.cliff,o[z]=this.cliff)}if(M)for(let $=0;$<a;$++)for(let V=0;V<a;V++){let z=this.track.near(t+V*i,e+$*i,!1);g[$*a+V]=z.d<1e8?z.h:0}let R=this.st!=="nether",A=this._geoSolid;A.reset(R);let C=this._geoCeil;C.reset(R);let P=this._geoPlant;P.reset(R);let k=this._geoWater;k.reset(!1);let I=this._geoLava;I.reset(!1);let D=this.aoStrength,N=[1,1-.16*D,1-.3*D,Math.max(.54,1-.44*D)],H=[1,1-.1*D,1-.2*D,Math.max(.66,1-.3*D)],Y=this._faceShade,G=[s.tc_orange,s.tc_white,s.tc_red,s.tc_yellow,s.tc_orange,s.tc_brown,s.tc_lgray,s.tc_red],rt=i>=8?Math.max(6,i*.75):4,it=!1,Rt=!1,ht=!1;v.fill(0),x.fill(0);let Lt=[1,.9,.8,.71];if(i>=4&&!this.isCave){let $=Math.round(this._sunStepX),V=Math.round(this._sunStepZ),z=Math.round(this._sunStepX*2.5),Q=Math.round(this._sunStepZ*2.5),X=Math.round(this._sunStepX*5),ct=Math.round(this._sunStepZ*5),ot=i*this._sunTan*.95,et=i*2.5*this._sunTan*.95,q=i*5*this._sunTan*.95;for(let st=1;st<=n;st++)for(let O=1;O<=n;O++){let U=st*r+O,L=f[U];if(d[U]||p[U]){y[(st-1)*n+(O-1)]=0;continue}let B=0,W=pt(O+$,0,r-1),Z=pt(st+V,0,r-1),nt=f[Z*r+W]-(L+ot);nt>0&&(B+=nt/(i*.75+2.5));let j=pt(O+z,0,r-1),K=pt(st+Q,0,r-1),_t=f[K*r+j]-(L+et);_t>0&&(B+=_t/(i*1.4+4)*.85);let vt=pt(O+X,0,r-1),St=pt(st+ct,0,r-1),lt=f[St*r+vt]-(L+q);lt>0&&(B+=lt/(i*2.4+6)*.7);let Mt=B>1.35?3:B>.65?2:B>.2?1:0;y[(st-1)*n+(O-1)]=Mt}}else y.fill(0);let Ct=Math.max(.55,.55*i);for(let $=1;$<=n;$++)for(let V=1;V<=n;V++){let z=$*r+V,Q=f[z],X=(V-1)*i,ct=($-1)*i,ot=X+i,et=ct+i,q=t+X,st=e+ct,O=0,U=0,L=0,B=0;if(d[z]){O=g[($-1)*a+V-1],U=g[($-1)*a+V],L=g[$*a+V],B=g[$*a+V-1],Math.abs(O-Q)>Ct&&(O=Q),Math.abs(U-Q)>Ct&&(U=Q),Math.abs(L-Q)>Ct&&(L=Q),Math.abs(B-Q)>Ct&&(B=Q);let W=h[z]<this.hw-.15?.08:h[z]<this.hw+1.15?.035:0;W>0&&(O-=W,U-=W,L-=W,B-=W),A.topH(X,ct,ot,et,O,U,L,B,_[z],q,st)}else if(i>=8)x[($-1)*n+(V-1)]=1,ht=!0;else{let W=Q+.5,Z=f[z-1]>W?1:0,nt=f[z+1]>W?1:0,j=f[z-r]>W?1:0,K=f[z+r]>W?1:0,_t=f[z-r-1]>W?1:0,vt=f[z-r+1]>W?1:0,St=f[z+r+1]>W?1:0,lt=f[z+r-1]>W?1:0;Z|nt|j|K|_t|vt|St|lt?A.top(X,ct,ot,et,Q,_[z],N[Z&&j?3:Z+j+_t],N[nt&&j?3:nt+j+vt],N[nt&&K?3:nt+K+St],N[Z&&K?3:Z+K+lt],q,st):(x[($-1)*n+(V-1)]=1,ht=!0)}for(let W=0;W<4;W++){let Z=W===0?1:W===1?-1:0,nt=W===2?1:W===3?-1:0,j=($+nt)*r+V+Z,K=f[j],_t=Q,vt=!1;if(d[z])if(d[j]){if(Q-K<=.45)continue;_t=Q,K=K-.6,vt=!0}else _t=Math.min(W===0?U:W===1?O:W===2?B:O,W===0?L:W===1?B:W===2?L:U);else d[j]&&(K-=.4);let St=V+Z===0||V+Z===r-1||$+nt===0||$+nt===r-1;if(St&&(K=Math.min(K,_t)-rt),K>=_t-(i>=8&&!St?.75:.001))continue;let lt=_t,Mt=Y[W];if(vt){A.side(W,X,ct,ot,et,K,lt,this.st==="nether"?s.basalt:s.stone,Mt*.86,q,st,Mt*.84,Mt,Mt,Mt*.84);continue}if(i>=8){let kt=lt-K,Bt=(.96+.06*F(q,st,53))*Lt[y[($-1)*n+(V-1)]],Et=Mt*.82*Bt,zt=Math.min(1,Mt*1.01*Bt);if(m[z]&&kt>=6){let bt=Math.floor((K+lt)*.5),Vt=G[(Math.floor(lt/3)%8+8)%8],ue=G[(Math.floor(bt/3)%8+8)%8];A.side(W,X,ct,ot,et,bt,lt,Vt,Et,q,st,Et,zt,zt,Et),A.side(W,X,ct,ot,et,K,bt,ue,Et*.94,q,st,Et*.94,Et,Et,Et*.94)}else if(kt>=4&&c[z]!==o[z]){let bt=Math.max(K,lt-2);A.side(W,X,ct,ot,et,bt,lt,c[z],zt*.95,q,st,zt*.95,zt,zt,zt*.95),A.side(W,X,ct,ot,et,K,bt,o[z],Et,q,st,Et,zt*.95,zt*.95,Et)}else A.side(W,X,ct,ot,et,K,lt,kt<=2?c[z]:m[z]?s.tc_orange:o[z],Et,q,st,Et,zt,zt,Et);continue}let yt=W<2?0:W===2?-1:1,Ut=W<2?W===0?1:-1:0,At=f[($+nt-Ut)*r+V+Z-yt],wt=f[($+nt+Ut)*r+V+Z+yt],xt=i>=4?Mt*Lt[y[($-1)*n+(V-1)]]:Mt,ft=At>lt-.5?1:0,Tt=wt>lt-.5?1:0,dt=xt*(ft?N[1]:1),mt=xt*(Tt?N[1]:1),Wt=(kt,Bt,Et)=>{if(Bt-kt<=.001)return;let zt=kt<=K+.01,bt=zt?xt*N[At>kt+.4?2:1]:xt*(At>kt+.4?N[1]:1),Vt=zt?xt*N[wt>kt+.4?2:1]:xt*(wt>kt+.4?N[1]:1),ue=Bt>=lt-.01?dt:xt*(At>Bt-.4?N[1]:1),Me=Bt>=lt-.01?mt:xt*(wt>Bt-.4?N[1]:1);A.side(W,X,ct,ot,et,kt,Bt,Et,bt,q,st,bt,ue,Me,Vt)};if(i>=4)if(m[z]&&lt-K>=4){Wt(Math.max(K,lt-1.5),lt,c[z]);let kt=Math.max(2,Math.floor((lt-K)/3));for(let Bt=Math.floor(lt-1.5);Bt>K;Bt-=kt){let Et=Math.max(K,Bt-kt);Wt(Et,Bt,G[(Math.floor(Bt/2)%8+8)%8])}}else lt-K>=3&&c[z]!==o[z]?(Wt(Math.max(K,lt-1.5),lt,c[z]),Wt(K,Math.max(K,lt-1.5),o[z])):Wt(K,lt,lt-K<=1.5?c[z]:m[z]?s.tc_orange:o[z]);else if(m[z]){Wt(Math.max(K,lt-1),lt,c[z]);for(let kt=Math.floor(lt)-1;kt>=Math.floor(K);kt-=1){let Bt=Math.max(K,kt),Et=Math.min(lt-1,kt+1);if(Et>Bt){let zt=this.st==="badlands"&&F(q,st+kt*11,79)<.03?s.coral_yellow:G[(Math.floor(kt/2)%8+8)%8];Wt(Bt,Et,zt)}}}else Wt(Math.max(K,lt-1),lt,c[z]),Wt(Math.max(K,lt-4),lt-1,o[z]),Wt(K,lt-4,u[z])}if(p[z]===1&&this.water>Q){let W=this.water-Q>=14&&this.water-f[z-1]>=14&&this.water-f[z+1]>=14&&this.water-f[z-r]>=14&&this.water-f[z+r]>=14;v[($-1)*n+(V-1)]=W?1:3,it=!0}else p[z]===2&&this.lava>Q&&(v[($-1)*n+(V-1)]=2,Rt=!0);if(i===1&&(!p[z]||p[z]===1&&this.st==="shore")&&!d[z]){let W=this.plantFor(q,st,_[z],Q);if(W>=0)if(W===s.pointed_dripstone_up){let Z=1.2+F(q,st,79)*1.9;P.crossScaled(X+.5,Q,ct+.5,W,F(q,st,77),.48,Z,.84,1)}else if(W===s.amethyst_cluster){let Z=.95+F(q,st,79)*.85;P.crossScaled(X+.5,Q,ct+.5,W,F(q,st,77),.46,Z,.9,1)}else P.cross(X+.5,Q,ct+.5,W,F(q,st,77));else if(W===-2){let Z=3+Math.floor(F(q,st,78)*5);P.crossScaled(X+.5,Q,ct+.5,s.p_papyrus,F(q,st,77),.45,Z,.82,1,!0)}else if(W===-3){let Z=6+Math.floor(F(q,st,78)*14);P.crossScaled(X+.5,Q,ct+.5,s.p_kelp,F(q,st,77),.45,Z,.82,1,!0)}}i===1&&p[z]===1&&(this.st==="jungle"||this.st==="taiga"||this.st==="deepdark"||this.st==="meadow")&&F(q,st,91)<.048*this.floraDensity&&P.top(X,ct,ot,et,this.water-.09,s.waterlily,1,1,1,1,q,st)}if(ht)for(let $=0;$<n;$++)for(let V=0;V<n;V++){if(!x[$*n+V])continue;let z=($+1)*r+(V+1),Q=f[z],X=_[z],ct=y[$*n+V],ot=1;for(;V+ot<n&&x[$*n+V+ot];){let B=($+1)*r+(V+ot+1);if(f[B]!==Q||_[B]!==X||y[$*n+V+ot]!==ct)break;ot++}let et=1;t:for(;$+et<n;){let B=($+et)*n+V,W=($+et+1)*r+(V+1);for(let Z=0;Z<ot;Z++)if(!x[B+Z]||f[W+Z]!==Q||_[W+Z]!==X||y[B+Z]!==ct)break t;et++}for(let B=0;B<et;B++){let W=($+B)*n+V;for(let Z=0;Z<ot;Z++)x[W+Z]=0}let q=V*i,st=$*i,O=(V+ot)*i,U=($+et)*i,L=i>=4?Lt[ct]*(.96+.055*F(t+q,e+st,51)):1;A.top(q,st,O,U,Q,X,L,L,L,L,t+q,e+st)}if(this.under)k.flat(0,0,n*i,n*i,this.water-.12,1,0);else if(it||Rt){let $=this.water-.12,V=(z,Q)=>{let X=.25*(f[(Q-1)*r+(z-1)]+f[(Q-1)*r+z]+f[Q*r+(z-1)]+f[Q*r+z]),ct=Math.max(0,this.water-X);return[pt(ct/14,0,1),pt(1-ct/2.2,0,1)]};for(let z=0;z<n;z++)for(let Q=0;Q<n;Q++){let X=v[z*n+Q];if(!X)continue;if(X===3){v[z*n+Q]=0;let U=Q*i,L=z*i,B=U+i,W=L+i,[Z,nt]=V(Q+1,z+1),[j,K]=V(Q+2,z+1),[_t,vt]=V(Q+2,z+2),[St,lt]=V(Q+1,z+2);k.waterQuad(U,L,B,W,$,Z,nt,j,K,_t,vt,St,lt);continue}let ct=1;for(;Q+ct<n&&v[z*n+Q+ct]===X;)ct++;let ot=1;t:for(;z+ot<n;){let U=(z+ot)*n+Q;for(let L=0;L<ct;L++)if(v[U+L]!==X)break t;ot++}for(let U=0;U<ot;U++){let L=(z+U)*n+Q;for(let B=0;B<ct;B++)v[L+B]=0}let et=Q*i,q=z*i,st=(Q+ct)*i,O=(z+ot)*i;X===1?k.flat(et,q,st,O,$,1,0):I.top(et,q,st,O,this.lava-.12,s.lava,1,1,1,1,t+et,e+q)}}let Nt=this.treeGrid,Pt=7,gt=n*i,Dt=Math.floor((t-Pt)/Nt),Gt=Math.floor((t+gt+Pt)/Nt),Ot=Math.floor((e-Pt)/Nt),qt=Math.floor((e+gt+Pt)/Nt);if(i<=this.voxTreeMaxS){let $=this._voxMap;$.clear();let V=(st,O,U,L,B=!1,W=!1,Z=!1)=>{let nt=st-t,j=U-e;if(nt<-1||j<-1||nt>gt||j>gt||O<0||O>255)return;let K=O<<16|j+1<<8|nt+1,_t=$.get(K);_t!==void 0&&!(_t&256)&&B||$.set(K,L|(B?256:0)|(W?512:0)|(Z?1024:0))},z=(st,O,U,L,B=!1)=>V(st,O,U,L,B,!1,!0),Q=(st,O,U,L,B=!1,W=!1,Z=!1)=>{let nt=st-t,j=U-e;if(nt<-1||j<-1||nt>gt||j>gt||O<0||O>255)return;let K=pt(Math.floor(nt/i)+1,0,r-1),vt=pt(Math.floor(j/i)+1,0,r-1)*r+K;h[vt]<this.hw+1.1&&O>=f[vt]-.5&&O<f[vt]+5||V(st,O,U,L,B,W,Z)},X=(st,O,U,L,B=.25,W=.45,Z=1,nt=!1)=>{let j=st-t,K=U-e;j<0||K<0||j>=gt||K>=gt||O<0||O>255||P.crossScaled(j+.5,O,K+.5,L,B,W,Z,.88,1,nt)};for(let st=Ot;st<=qt;st++)for(let O=Dt;O<=Gt;O++){let U=this.treeAtCell(O,st);if(U){let L=i===1||U.type==="kelp_grove"||U.type==="magma_vent"?X:null;this.buildTree(U,Q,L)}}for(let st=Math.floor((e-4)/ye);st<=Math.floor((e+gt+4)/ye);st++)for(let O=Math.floor((t-4)/ye);O<=Math.floor((t+gt+4)/ye);O++){let U=this.decorAtCell(O,st);U&&(i>=2&&(U.type==="shrub"||U.type==="berry"||U.type==="bones"||U.type==="drift"||U.type==="coral_cluster"||U.type==="sculk_tendril")||this.buildDecor(U,Q,X))}let ct=(st,O)=>{let U=pt(Math.floor(st/i)+1,0,r-1),L=pt(Math.floor(O/i)+1,0,r-1);return f[L*r+U]};this.st==="shore"&&this.buildStreet(t,e,gt,V),this.isCave&&this.buildCaveVault(t,e,gt,V,z,X,i),this.st==="nether"&&this.buildNetherRoof(t,e,gt,V,z,X,i),this._arches&&this._arches.length&&this.buildBiomeArches(t,e,gt,V,z,X,i),this.track.cross&&this.buildBridge(t,e,gt,V);let ot={[s.leaves]:s.leaves_o,[s.jungleleaves]:s.jungleleaves_o,[s.pine_needles]:s.pine_needles_o,[s.aspen_leaves]:s.aspen_leaves_o,[s.acacia_leaves]:s.acacia_leaves_o,[s.cherry_leaves]:s.cherry_leaves_o,[s.darkoak_leaves]:s.darkoak_leaves_o},et=(st,O,U)=>O<0||O<ct(st,U)-.01?1:st<-1||U<-1||st>gt||U>gt||O>255?0:$.get(O<<16|U+1<<8|st+1)!==void 0?1:0,q=(st,O,U,L)=>L[st&&O?3:st+O+U];for(let[st,O]of $){let U=(st&255)-1,L=(st>>8&255)-1,B=st>>16;if(U<0||L<0||U>=gt||L>=gt||B<ct(U,L)-.01)continue;let W=O&255,Z=!!(O&256),nt=O&1024?C:A;Z&&i>1&&(W=ot[W]??W);let j=Z?H:N;for(let K=0;K<6;K++){let _t=U+(K===0?1:K===1?-1:0),vt=B+(K===4?1:K===5?-1:0),St=L+(K===2?1:K===3?-1:0),lt=$.get(vt<<16|St+1<<8|_t+1);if(lt!==void 0&&(!(lt&256)||Z)||vt<ct(_t,St)-.01)continue;let Mt=W;K>=4&&!Z&&(W===s.tree?Mt=s.tree_top:W===s.jungletree?Mt=s.jungletree_top:W===s.pine?Mt=s.pine_top:W===s.aspen?Mt=s.aspen_top:W===s.cherry_log?Mt=s.cherry_log_top:W===s.darkoak?Mt=s.darkoak_top:W===s.mush_stem?Mt=s.mush_stem:W===s.crimson_stem||W===s.warped_stem?Mt=W:W===s.acacia?Mt=s.acacia_top:W===s.cactus?Mt=s.cactus_top:W===s.basalt&&(Mt=s.basalt_top));let yt=Z?(K===5?.78:K===4?1:.94)*(.94+.1*F(t+U+B*3,e+L-B*5,97)):Y[K];if(i>=2){nt.cubeAO(K,U,B,L,Mt,yt,yt,yt,yt,t,e);continue}let Ut,At,wt,xt;if(K===0){let ft=et(_t,B-1,L),Tt=et(_t,B+1,L),dt=et(_t,B,L-1),mt=et(_t,B,L+1);Ut=yt*q(ft,dt,et(_t,B-1,L-1),j),At=yt*q(Tt,dt,et(_t,B+1,L-1),j),wt=yt*q(Tt,mt,et(_t,B+1,L+1),j),xt=yt*q(ft,mt,et(_t,B-1,L+1),j)}else if(K===1){let ft=et(_t,B-1,L),Tt=et(_t,B+1,L),dt=et(_t,B,L-1),mt=et(_t,B,L+1);Ut=yt*q(ft,mt,et(_t,B-1,L+1),j),At=yt*q(Tt,mt,et(_t,B+1,L+1),j),wt=yt*q(Tt,dt,et(_t,B+1,L-1),j),xt=yt*q(ft,dt,et(_t,B-1,L-1),j)}else if(K===2){let ft=et(U-1,B,St),Tt=et(U+1,B,St),dt=et(U,B-1,St),mt=et(U,B+1,St);Ut=yt*q(Tt,dt,et(U+1,B-1,St),j),At=yt*q(Tt,mt,et(U+1,B+1,St),j),wt=yt*q(ft,mt,et(U-1,B+1,St),j),xt=yt*q(ft,dt,et(U-1,B-1,St),j)}else if(K===3){let ft=et(U-1,B,St),Tt=et(U+1,B,St),dt=et(U,B-1,St),mt=et(U,B+1,St);Ut=yt*q(ft,dt,et(U-1,B-1,St),j),At=yt*q(ft,mt,et(U-1,B+1,St),j),wt=yt*q(Tt,mt,et(U+1,B+1,St),j),xt=yt*q(Tt,dt,et(U+1,B-1,St),j)}else if(K===4){let ft=et(U-1,vt,L),Tt=et(U+1,vt,L),dt=et(U,vt,L-1),mt=et(U,vt,L+1);Ut=yt*q(ft,dt,et(U-1,vt,L-1),j),At=yt*q(ft,mt,et(U-1,vt,L+1),j),wt=yt*q(Tt,mt,et(U+1,vt,L+1),j),xt=yt*q(Tt,dt,et(U+1,vt,L-1),j)}else{let ft=et(U-1,vt,L),Tt=et(U+1,vt,L),dt=et(U,vt,L-1),mt=et(U,vt,L+1);Ut=yt*q(ft,dt,et(U-1,vt,L-1),j),At=yt*q(Tt,dt,et(U+1,vt,L-1),j),wt=yt*q(Tt,mt,et(U+1,vt,L+1),j),xt=yt*q(ft,mt,et(U-1,vt,L+1),j)}nt.cubeAO(K,U,B,L,Mt,Ut,At,wt,xt,t,e)}}}else{if(i===2)for(let z=Math.floor(e/ye);z<=Math.floor((e+gt)/ye);z++)for(let Q=Math.floor(t/ye);Q<=Math.floor((t+gt)/ye);Q++){let X=this.decorAtCell(Q,z);if(!X||X.type!=="rock")continue;let ct=X.x-t,ot=X.z-e;ct<0||ot<0||ct>=gt||ot>=gt||A.box(ct+.5-X.rad,X.y,ot+.5-X.rad,ct+.5+X.rad,X.y+X.rad+.6,ot+.5+X.rad,this.st==="arctic"?s.snow:this.st==="desert"?s.desert_stone:this.st==="nether"?s.netherrack:this.st==="deepdark"?s.tuff??s.basalt:this.st==="badlands"?s.tc_orange:this.st==="ocean"||this.st==="shore"||this.st==="peaks"?s.stone:s.mossycobble,.85,t,e)}if(this.st==="nether"&&i<=8){let z=s.blackstone??s.basalt,Q=(X,ct)=>{let ot=this.track.near(X,ct,!1),et=pt(ot.d/86,0,1);return ot.h+58-14*et*et};for(let X=1;X<=n;X++)for(let ct=1;ct<=n;ct++){let ot=X*r+ct;if(h[ot]>88)continue;let et=(ct-1)*i,q=(X-1)*i,st=et+i,O=q+i,U=t+et,L=e+q,B=Q(U,L),W=Q(U+i,L),Z=Q(U+i,L+i),nt=Q(U,L+i),j=F(U,L,87),K=j<.004&&h[ot]>24?s.glowstone:j<.78?s.netherrack:z;C.bottomH(et,q,st,O,B,W,Z,nt,K,.8,U,L)}}if(this.isCave&&i<=16){let z=s.deepslate??s.basalt,Q=s.tuff??s.stone,X=s.sculk??s.dark_prismarine,ct=(ot,et)=>{let q=this.track.near(ot,et,!1),st=this.caveProfile(q.s,q.lat),O=pt(q.d/st.halfW,0,1),U=st.openness<.25?14:16;return q.h+Math.max(U,st.ceilH-(st.ceilH-U)*Math.pow(O,1.85))};for(let ot=1;ot<=n;ot++)for(let et=1;et<=n;et++){let q=ot*r+et;if(h[q]>108)continue;let st=(et-1)*i,O=(ot-1)*i,U=st+i,L=O+i,B=t+st,W=e+O,Z=this.track.near(B+i*.5,W+i*.5,!1),nt=this.caveProfile(Z.s,Z.lat);if(h[q]>nt.halfW+10)continue;let j=ct(B,W),K=ct(B+i,W),_t=ct(B+i,W+i),vt=ct(B,W+i),St=nt.sub==="lush_river"||nt.sub==="lush_waterfall",lt=F(B,W,87),Mt=St?lt<.58?s.moss:lt<.84?Q:z:lt<.52?X:z;C.bottomH(st,O,U,L,j,K,_t,vt,Mt,.44,B,W)}}i>=4&&i<=8&&this._arches&&this._arches.length&&this.emitArchProxies(t,e,gt,A);let $=i>=16?.075:i>=8?.22:1,V=i>=16?2:1;for(let z=Ot;z<=qt;z+=V)for(let Q=Dt;Q<=Gt;Q+=V){if(i>=8&&F(Q,z,404)>$)continue;let X=this.treeAtCell(Q,z);if(!X||i>=8&&(X.type==="bush"||X.type==="cbush"||X.type==="cactus"||X.type==="glow"||X.type==="deadbush"))continue;let ct=i>=16?1.85:i>=8?1.38:1,ot=X.x-t,et=X.z-e;if(ot<0||et<0||ot>=gt||et>=gt)continue;let q=this.treeProxy(X);if(!q)continue;q.solid||(q.rad*=ct);let st=.86+.1*F(Q,z,409);if(i>=8)if(q.cone&&i===8){let O=q.y1-q.y0;A.boxNoBottom(ot+.5-q.rad,X.y+q.y0,et+.5-q.rad,ot+.5+q.rad,X.y+q.y0+O*.55,et+.5+q.rad,q.tile,st,t,e),A.boxNoBottom(ot+.5-q.rad*.52,X.y+q.y0+O*.55,et+.5-q.rad*.52,ot+.5+q.rad*.52,X.y+q.y1,et+.5+q.rad*.52,q.tile,st*1.04,t,e)}else A.boxNoBottom(ot+.5-q.rad,X.y+q.y0*.5,et+.5-q.rad,ot+.5+q.rad,X.y+q.y1,et+.5+q.rad,q.tile,st,t,e);else if(q.trunk&&q.y0>0&&A.boxNoBottom(ot+.5-.5,X.y,et,ot+1,X.y+q.y0,et+1,q.trunk,.9,t,e),q.cone){let U=q.y1-q.y0;for(let L=0;L<2;L++){let B=q.rad*(1-L/2)+.5;A.boxNoBottom(ot+.5-B,X.y+q.y0+U*L/2,et+.5-B,ot+.5+B,X.y+q.y0+U*(L+1)/2,et+.5+B,q.tile,st,t,e)}}else A.boxNoBottom(ot+.5-q.rad,X.y+q.y0,et+.5-q.rad,ot+.5+q.rad,X.y+q.y1,et+.5+q.rad,q.tile,st,t,e)}}let Xt=Math.max(this.structMaxS,16);if(i<=Xt){let $=i>=4,V=(Q,X,ct)=>N[Q&&X?3:Q+X+ct],z=i>=2;for(let Q of this.structsNear(t,e,t+gt,e+gt,!$)){if(Q.x<t||Q.x>=t+gt||Q.z<e||Q.z>=e+gt)continue;if($){if(i>=16&&!rr(Q.type))continue;lr(this,Q,A,t,e);continue}if(i>this.structMaxS)continue;let X=Q.vox;if(!X)continue;let ct=s.glow_berries??-1,ot=s.weeping_vines??-1,et=s.chain??-1,q=s.lantern??-1,st=s.sea_pickle??-1,O=s.bubbles??-1,U=B=>B===s.glass||B===s.vine||B===ct||B===s.water||B===ot||B===et||B===q||B===st||B===O,L=(B,W,Z)=>{let nt=X.get(Ze(B,W,Z));return nt!==void 0&&!U(nt)?1:0};for(let[B,W]of X){let Z=(B&255)-128,nt=(B>>16)-64,j=(B>>8&255)-128,K=Q.x+Z,_t=Q.z+j,vt=Q.y+nt,St=Z*1e3+j,lt=Q.ground.get(St);if(lt===void 0&&(lt=this.column(K,_t).h,Q.ground.set(St,lt)),vt<lt-1.01)continue;let Mt=K-t,yt=_t-e,Ut=W===s.vine||W===ct||W===ot||W===et||W===q||W===st||W===O;for(let At=0;At<6;At++){let wt=Z+(At===0?1:At===1?-1:0),xt=nt+(At===4?1:At===5?-1:0),ft=j+(At===2?1:At===3?-1:0),Tt=X.get(Ze(wt,xt,ft));if(Tt!==void 0&&!U(Tt)&&!Ut||Tt!==void 0&&Ut&&Tt===W)continue;let dt=Y[At];if(z){A.cubeAO(At,Mt,vt,yt,W,dt,dt,dt,dt,t,e);continue}let mt,Wt,kt,Bt;if(At===0){let Et=L(wt,nt-1,j),zt=L(wt,nt+1,j),bt=L(wt,nt,j-1),Vt=L(wt,nt,j+1);mt=dt*V(Et,bt,L(wt,nt-1,j-1)),Wt=dt*V(zt,bt,L(wt,nt+1,j-1)),kt=dt*V(zt,Vt,L(wt,nt+1,j+1)),Bt=dt*V(Et,Vt,L(wt,nt-1,j+1))}else if(At===1){let Et=L(wt,nt-1,j),zt=L(wt,nt+1,j),bt=L(wt,nt,j-1),Vt=L(wt,nt,j+1);mt=dt*V(Et,Vt,L(wt,nt-1,j+1)),Wt=dt*V(zt,Vt,L(wt,nt+1,j+1)),kt=dt*V(zt,bt,L(wt,nt+1,j-1)),Bt=dt*V(Et,bt,L(wt,nt-1,j-1))}else if(At===2){let Et=L(Z-1,nt,ft),zt=L(Z+1,nt,ft),bt=L(Z,nt-1,ft),Vt=L(Z,nt+1,ft);mt=dt*V(zt,bt,L(Z+1,nt-1,ft)),Wt=dt*V(zt,Vt,L(Z+1,nt+1,ft)),kt=dt*V(Et,Vt,L(Z-1,nt+1,ft)),Bt=dt*V(Et,bt,L(Z-1,nt-1,ft))}else if(At===3){let Et=L(Z-1,nt,ft),zt=L(Z+1,nt,ft),bt=L(Z,nt-1,ft),Vt=L(Z,nt+1,ft);mt=dt*V(Et,bt,L(Z-1,nt-1,ft)),Wt=dt*V(Et,Vt,L(Z-1,nt+1,ft)),kt=dt*V(zt,Vt,L(Z+1,nt+1,ft)),Bt=dt*V(zt,bt,L(Z+1,nt-1,ft))}else if(At===4){let Et=L(Z-1,xt,j),zt=L(Z+1,xt,j),bt=L(Z,xt,j-1),Vt=L(Z,xt,j+1);mt=dt*V(Et,bt,L(Z-1,xt,j-1)),Wt=dt*V(Et,Vt,L(Z-1,xt,j+1)),kt=dt*V(zt,Vt,L(Z+1,xt,j+1)),Bt=dt*V(zt,bt,L(Z+1,xt,j-1))}else{let Et=L(Z-1,xt,j),zt=L(Z+1,xt,j),bt=L(Z,xt,j-1),Vt=L(Z,xt,j+1);mt=dt*V(Et,bt,L(Z-1,xt,j-1)),Wt=dt*V(zt,bt,L(Z+1,xt,j-1)),kt=dt*V(zt,Vt,L(Z+1,xt,j+1)),Bt=dt*V(Et,Vt,L(Z-1,xt,j+1))}A.cubeAO(At,Mt,vt,yt,W,mt,Wt,kt,Bt,t,e)}}}}let Jt=[],Zt=($,V,z)=>{$.count&&Jt.push({kind:V,cast:z,a:$.arrays()})};return Zt(A,"solid",i<=2),Zt(C,"solid",!1),Zt(P,"plant",!1),Zt(k,"water",!1),Zt(I,"lava",!1),Jt}plantFor(t,e,i,s=0){let n=this.floraDensity;if(n<=0)return-1;let r=F(t,e,31);if(n<1&&F(t,e,37)>n)return-1;let a=this.A,l=this.st,f=this.noise3.n2(t/18,e/18);if(l==="taiga"&&(i===a.grass||i===a.coniferous_litter)){if(i===a.coniferous_litter&&r<.42)return r<.3?a.p_fern:a.p_mushroom;if(r<.38+.2*f)return r<.16?a.p_fern:r<.28?a.p_grass:a.p_grass2;if(f>.14&&r<.6)return[a.p_rose,a.p_dandelion,a.p_tulip,a.p_viola][Math.floor(r*1e3)&3]}else if(l==="jungle"&&(i===a.litter||i===a.grass)){if(f>.3&&r<.15)return-2;if(r<.36)return r<.19?a.p_junglegrass:a.p_fern;if(f<-.25&&r<.44)return[a.p_rose,a.p_tulip,a.p_viola,a.p_grass2][Math.floor(r*1e3)&3];if(r<.4)return a.p_grass2}else if(l==="desert"){if(i===a.grass&&r<.52)return r<.28?a.p_grass2:[a.p_dandelion,a.p_tulip][Math.floor(r*1e3)&1];if((i===a.sandstone||i===a.desert_sandstone)&&r<.12)return r<.07?a.p_dry_grass:a.p_dry_shrub;if(r<.028)return a.p_dry_shrub;if(r<.048)return a.p_dry_grass}else if(l==="nether"){if((i===a.crimson_nylium||i===a.warped_nylium)&&r<.18)return r<.12?a.p_mushroom:a.p_dry_shrub;if(r<.022)return a.p_mushroom}else if(l==="plains"&&i===a.grass){if(f>0&&r<.66)return r<.42?a.p_dandelion:a.p_grass2;if(r<.44)return r<.22?a.p_grass:a.p_grass2;if(f<-.18&&r<.64)return[a.p_dandelion,a.p_rose,a.p_tulip,a.p_viola][Math.floor(r*1e3)&3]}else if(l==="shore"){if(s<this.water-.5)return i===a.sand&&r<.18?a.p_seagrass:i!==a.sand&&i!==a.gravel&&r<.18?r<.09?a.p_coral_a:a.p_coral_b:i===a.gravel&&f>.18&&r<.07&&s<this.water-6?-3:-1;if(i===a.grass){if(r<.24)return r<.13?a.p_grass:r<.2?a.p_grass2:a.p_fern;if(f>.14&&r<.4)return[a.p_rose,a.p_dandelion,a.p_tulip,a.p_viola][Math.floor(r*1e3)&3]}}else if(l==="ocean"){if(i===a.sand||i===a.silver_sand){if(f>.02&&r<.24)return-3;if(a.sea_pickle!=null&&r<.08)return a.sea_pickle;if(r<.48)return a.p_seagrass}else if(i===a.gravel||i===a.stone){if(r<.18)return-3;if(r<.34)return a.p_seagrass}else if(i!==a.clay&&i!==a.magma&&i!==a.obsidian){if(a.sea_pickle!=null&&r<.12)return a.sea_pickle;if(r<.52)return r<.28?a.p_coral_a:a.p_coral_b}}else if(l==="darkforest"){if(i===a.grass&&r<.46)return r<.2?a.p_grass2:r<.36?a.p_fern:[a.p_viola,a.p_rose][Math.floor(r*1e3)&1];if(i===a.coniferous_litter&&r<.24)return r<.15?a.p_mushroom:a.p_fern;if(i===a.moss&&r<.34)return r<.24?a.p_fern:a.p_mushroom}else if(l==="cherry"&&i===a.grass){if(r<.72+.2*Math.max(0,f))return r<.54?a.p_petals:r<.64?a.p_grass2:a.p_grass;if(f<-.2&&r<.76)return r<.7?a.p_grass2:a.p_tulip}else if(l==="meadow"&&i===a.grass){if(r<.46)return r<.2?a.p_grass2:r<.35?a.p_fern:a.p_grass;if(r<.58+.32*(.5+.5*f))return[a.p_rose,a.p_dandelion,a.p_tulip,a.p_viola][Math.floor(r*1e3)&3]}else if(l==="peaks"){if(i===a.grass&&r<.42)return r<.16?[a.p_viola,a.p_dandelion,a.p_tulip][Math.floor(r*1e3)%3]:r<.28?a.p_fern:a.p_grass2;if(i===a.stone&&r<.022)return a.p_dry_shrub}else if(l==="badlands"){if((i===a.dry_grass||i===a.grass)&&r<.56)return r<.32?a.p_dry_grass:r<.44?a.p_grass:r<.5?a.p_dandelion:a.p_dry_shrub;if((i===a.sand||i===a.desert_sand)&&r<.18)return r<.1?a.p_dry_grass:r<.14?a.p_dry_shrub:a.p_dandelion;if(i===a.red_sand&&r<.032)return r<.018?a.p_dry_shrub:a.p_dry_grass}else if(l==="arctic"){if(i===a.snow&&r<.024)return a.p_dry_shrub;if((i===a.sand||i===a.gravel)&&r<.14)return a.p_dry_grass}else if(l==="deepdark"){if(i===a.moss&&r<.64)return r<.26?a.p_grass2:r<.42?a.p_fern:r<.52?a.p_grass:r<.59?a.p_petals:a.p_rose;if(i===a.mossycobble&&r<.32)return r<.2?a.p_fern:a.p_grass;if((i===a.sculk||i===a.dark_prismarine)&&r<.025)return a.p_mushroom}return-1}setQuality(t,e=!1){let i={low:{voxTreeMaxS:1,floraDensity:.45,aoStrength:.85,structMaxS:4,uploadBudgetMs:1,maxUploadsPerFrame:2},medium:{voxTreeMaxS:2,floraDensity:.75,aoStrength:1,structMaxS:8,uploadBudgetMs:1.2,maxUploadsPerFrame:3},high:{voxTreeMaxS:2,floraDensity:1,aoStrength:1,structMaxS:8,uploadBudgetMs:1.4,maxUploadsPerFrame:3},ultra:{voxTreeMaxS:2,floraDensity:1.2,aoStrength:1.08,structMaxS:8,uploadBudgetMs:1.8,maxUploadsPerFrame:4}},s=typeof t=="string"?i[t]||i.high:t||{};s.quality&&i[s.quality]&&Object.assign(s,i[s.quality]),s.voxTreeMaxS!=null&&(this.voxTreeMaxS=s.voxTreeMaxS),s.floraDensity!=null&&(this.floraDensity=s.floraDensity),s.aoStrength!=null&&(this.aoStrength=s.aoStrength),s.structMaxS!=null&&(this.structMaxS=s.structMaxS),s.uploadBudgetMs!=null&&(this.uploadBudgetMs=s.uploadBudgetMs),s.maxUploadsPerFrame!=null&&(this.maxUploadsPerFrame=s.maxUploadsPerFrame),this.pool&&this.pool.ok&&this.pool.setOptions({voxTreeMaxS:this.voxTreeMaxS,floraDensity:this.floraDensity,aoStrength:this.aoStrength,structMaxS:this.structMaxS}),e&&this.rebuildTiles()}rebuildTiles(){for(let t of this.tiles.values())this.disposeTile(t);this.tiles.clear(),this.inflight.clear(),this._uploadQueue.length=0,this._lastUpdateX=1e9,this._lastUpdateZ=1e9,this._lastPending=1}dispose(){this._preloadCb=null,this._uploadQueue.length=0;for(let t of this.tiles.values())this.disposeTile(t);if(this.tiles.clear(),this.backdropMesh&&(this.group.remove(this.backdropMesh),this.backdropMesh=null),this._roadMeshes){for(let t of this._roadMeshes)this.group.remove(t);this._roadMeshes.length=0}if(this._roadDisposables){for(let t of this._roadDisposables)t&&typeof t.dispose=="function"&&t.dispose();this._roadDisposables.length=0}}},ze=class E{constructor(t=2048,e=!0){this._cap=t,this.p=new Float32Array(t*3),this.nm=new Int8Array(t*3),this.uv=new Float32Array(t*2),this.tl=new Uint8Array(t),this.c=new Uint8Array(t*3),this.ix=new Uint32Array((t>>2)*6),this.vCount=0,this.iCount=0,this.count=0,this.mnx=1e9,this.mny=1e9,this.mnz=1e9,this.mxx=-1e9,this.mxy=-1e9,this.mxz=-1e9,this.coolAO=e}reset(t=this.coolAO){this.vCount=0,this.iCount=0,this.count=0,this.mnx=1e9,this.mny=1e9,this.mnz=1e9,this.mxx=-1e9,this.mxy=-1e9,this.mxz=-1e9,this.coolAO=t}_grow(t,e){if(t>this._cap){let i=this._cap;for(;i<t;)i<<=1;let s=new Float32Array(i*3);s.set(this.p),this.p=s;let n=new Int8Array(i*3);n.set(this.nm),this.nm=n;let r=new Float32Array(i*2);r.set(this.uv),this.uv=r;let a=new Uint8Array(i);a.set(this.tl),this.tl=a;let l=new Uint8Array(i*3);l.set(this.c),this.c=l,this._cap=i}if(e>this.ix.length){let i=this.ix.length||3072;for(;i<e;)i<<=1;let s=new Uint32Array(i);s.set(this.ix),this.ix=s}}_v(t,e,i,s,n,r,a,l,f,_){let c=this.vCount++,o=c*3,u=c*2;this.p[o]=t,this.p[o+1]=e,this.p[o+2]=i,this.nm[o]=Math.round(s*127),this.nm[o+1]=Math.round(n*127),this.nm[o+2]=Math.round(r*127),this.uv[u]=a,this.uv[u+1]=l,this.tl[c]=f;let p=_>1?1:_<0?0:_;if(this.coolAO&&p<.92){let d=(.92-p)*.11;this.c[o]=p*(1-d*.65)*255+.5|0,this.c[o+1]=p*(1-d*.22)*255+.5|0,this.c[o+2]=Math.min(1,p*(1+d*.55))*255+.5|0}else{let d=p*255+.5|0;this.c[o]=d,this.c[o+1]=d,this.c[o+2]=d}t<this.mnx&&(this.mnx=t),t>this.mxx&&(this.mxx=t),e<this.mny&&(this.mny=e),e>this.mxy&&(this.mxy=e),i<this.mnz&&(this.mnz=i),i>this.mxz&&(this.mxz=i)}_q(t){let e=this.count*4,i=this.iCount,s=this.ix;t?(s[i]=e+1,s[i+1]=e+2,s[i+2]=e+3,s[i+3]=e+1,s[i+4]=e+3,s[i+5]=e):(s[i]=e,s[i+1]=e+1,s[i+2]=e+2,s[i+3]=e,s[i+4]=e+2,s[i+5]=e+3),this.iCount=i+6,this.count++}top(t,e,i,s,n,r,a,l,f,_,c,o){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let u=i-t,p=s-e;this._v(t,n,e,0,1,0,c,o,r,a),this._v(t,n,s,0,1,0,c,o+p,r,_),this._v(i,n,s,0,1,0,c+u,o+p,r,f),this._v(i,n,e,0,1,0,c+u,o,r,l),this._q(a+f<_+l)}flat(t,e,i,s,n,r=1,a=0){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,n,e,0,1,0,r,a,0,1),this._v(t,n,s,0,1,0,r,a,0,1),this._v(i,n,s,0,1,0,r,a,0,1),this._v(i,n,e,0,1,0,r,a,0,1),this._q(!1)}waterQuad(t,e,i,s,n,r,a,l,f,_,c,o,u){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,n,e,0,1,0,r,a,0,1),this._v(t,n,s,0,1,0,o,u,0,1),this._v(i,n,s,0,1,0,_,c,0,1),this._v(i,n,e,0,1,0,l,f,0,1),this._q(!1)}topH(t,e,i,s,n,r,a,l,f,_,c){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let o=i-t,u=s-e,p=(n+l-(r+a))/(2*o),d=(n+r-(l+a))/(2*u),m=Math.hypot(p,1,d),h=p/m,g=1/m,v=d/m;this._v(t,n,e,h,g,v,_,c,f,1),this._v(t,l,s,h,g,v,_,c+u,f,1),this._v(i,a,s,h,g,v,_+o,c+u,f,1),this._v(i,r,e,h,g,v,_+o,c,f,1),this._q(!1)}side(t,e,i,s,n,r,a,l,f,_,c,o=f,u=1,p=1,d=f){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),t===0?(this._v(s,r,i,1,0,0,c,r,l,o),this._v(s,a,i,1,0,0,c,a,l,u),this._v(s,a,n,1,0,0,c+(n-i),a,l,p),this._v(s,r,n,1,0,0,c+(n-i),r,l,d)):t===1?(this._v(e,r,n,-1,0,0,c+(n-i),r,l,o),this._v(e,a,n,-1,0,0,c+(n-i),a,l,u),this._v(e,a,i,-1,0,0,c,a,l,p),this._v(e,r,i,-1,0,0,c,r,l,d)):t===2?(this._v(s,r,n,0,0,1,_+(s-e),r,l,o),this._v(s,a,n,0,0,1,_+(s-e),a,l,u),this._v(e,a,n,0,0,1,_,a,l,p),this._v(e,r,n,0,0,1,_,r,l,d)):(this._v(e,r,i,0,0,-1,_,r,l,o),this._v(e,a,i,0,0,-1,_,a,l,u),this._v(s,a,i,0,0,-1,_+(s-e),a,l,p),this._v(s,r,i,0,0,-1,_+(s-e),r,l,d)),this._q(o+p<u+d)}cube(t,e,i,s,n,r,a,l){let f=e,_=e+1,c=s,o=s+1,u=i,p=i+1,d=a+e,m=l+s;t<4?this.side(t,f,c,_,o,u,p,n,r,d,m,r,r,r,r):t===4?this.top(f,c,_,o,p,n,r,r,r,r,d,m):this.bottom(f,c,_,o,u,n,r*.8,d,m)}cubeAO(t,e,i,s,n,r,a,l,f,_,c){let o=e,u=e+1,p=s,d=s+1,m=i,h=i+1,g=_+e,v=c+s;t<4?this.side(t,o,p,u,d,m,h,n,r,g,v,r,a,l,f):t===4?this.top(o,p,u,d,h,n,r,f,l,a,g,v):this.bottom(o,p,u,d,m,n,r,g,v,r,a,l,f)}bottom(t,e,i,s,n,r,a,l,f,_=a,c=a,o=a,u=a){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,n,e,0,-1,0,l,f,r,_),this._v(i,n,e,0,-1,0,l+(i-t),f,r,c),this._v(i,n,s,0,-1,0,l+(i-t),f+(s-e),r,o),this._v(t,n,s,0,-1,0,l,f+(s-e),r,u),this._q(_+o<c+u)}bottomH(t,e,i,s,n,r,a,l,f,_,c,o){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let u=i-t,p=s-e;this._v(t,n,e,0,-1,0,c,o,f,_),this._v(i,r,e,0,-1,0,c+u,o,f,_),this._v(i,a,s,0,-1,0,c+u,o+p,f,_),this._v(t,l,s,0,-1,0,c,o+p,f,_),this._q(!1)}box(t,e,i,s,n,r,a,l,f,_){let c=f+t,o=_+i;this.top(t,i,s,r,n,a,l,l,l,l,c,o),this.bottom(t,i,s,r,e,a,l*.72,c,o);for(let u=0;u<4;u++){let p=u<2?l*.87:l*.92;this.side(u,t,i,s,r,e,n,a,p*.9,c,o,p*.9,p,p,p*.9)}}boxNoBottom(t,e,i,s,n,r,a,l,f,_){let c=f+t,o=_+i;this.top(t,i,s,r,n,a,l,l,l,l,c,o);for(let u=0;u<4;u++){let p=u<2?l*.87:l*.92;this.side(u,t,i,s,r,e,n,a,p*.9,c,o,p*.9,p,p,p*.9)}}cross(t,e,i,s,n){this.crossScaled(t,e,i,s,n,.45,1,.82,1)}crossScaled(t,e,i,s,n,r=.45,a=1,l=.84,f=1,_=!1){(this.vCount+8>this._cap||this.iCount+12>this.ix.length)&&this._grow(this.vCount+8,this.iCount+12);let c=n*Math.PI,o=Math.cos(c)*r,u=Math.sin(c)*r,p=_?Math.max(.999,a-.001):.999;this._v(t-o,e,i-u,0,1,0,0,0,s,l),this._v(t-o,e+a,i-u,0,1,0,0,p,s,f),this._v(t+o,e+a,i+u,0,1,0,.999,p,s,f),this._v(t+o,e,i+u,0,1,0,.999,0,s,l),this._q(!1),this._v(t+u,e,i-o,0,1,0,0,0,s,l),this._v(t+u,e+a,i-o,0,1,0,0,p,s,f),this._v(t-u,e+a,i+o,0,1,0,.999,p,s,f),this._v(t-u,e,i+o,0,1,0,.999,0,s,l),this._q(!1)}arrays(){let t=this.vCount,e=this.iCount,i=t>=65535?this.ix.slice(0,e):new Uint16Array(this.ix.subarray(0,e));return{p:this.p.slice(0,t*3),nm:this.nm.slice(0,t*3),uv:this.uv.slice(0,t*2),tl:this.tl.slice(0,t),c:this.c.slice(0,t*3),ix:i,bs:[(this.mnx+this.mxx)*.5,(this.mny+this.mxy)*.5,(this.mnz+this.mxz)*.5,.5*Math.hypot(this.mxx-this.mnx,this.mxy-this.mny,this.mxz-this.mnz)]}}static toGeometry(t){let e=new xe;return e.setAttribute("position",new jt(t.p,3)),e.setAttribute("normal",new jt(t.nm,3,!0)),e.setAttribute("uv",new jt(t.uv,2)),e.setAttribute("tl",new jt(t.tl,1,!1)),e.setAttribute("color",new jt(t.c,3,!0)),e.setIndex(new jt(t.ix,1)),e.boundingSphere=new dn(new J(t.bs[0],t.bs[1],t.bs[2]),t.bs[3]),e}build(){return E.toGeometry(this.arrays())}};var Re=null,li=0,ci=[];function ur(E,t){!E||!t||(typeof E.setQuality=="function"?(t.quality&&E.setQuality(t.quality),(t.floraDensity!=null||t.aoStrength!=null||t.structMaxS!=null||t.voxTreeMaxS!=null)&&E.setQuality(t)):t.voxTreeMaxS!=null&&(E.voxTreeMaxS=t.voxTreeMaxS))}self.onmessage=E=>{let t=E.data;try{if(t.type==="init"){li=t.gen,Re&&typeof Re.dispose=="function"&&Re.dispose(),Re=new oi(t.biome,t.track,t.A,{}),ur(Re,t.opts);return}if(t.type==="opts"){t.gen===li&&Re&&ur(Re,t.opts);return}if(t.type==="job"){if(t.gen!==li||!Re){self.postMessage({type:"tile",gen:t.gen,key:t.key,ox:t.ox,oz:t.oz,S:t.S,parts:[]});return}let e=Re.buildTileData(t.ox,t.oz,t.S);ci.length=0;for(let i=0;i<e.length;i++){let s=e[i].a;ci.push(s.p.buffer,s.nm.buffer,s.uv.buffer,s.tl.buffer,s.c.buffer,s.ix.buffer)}self.postMessage({type:"tile",gen:li,key:t.key,ox:t.ox,oz:t.oz,S:t.S,parts:e},ci),ci.length=0}}catch(e){self.postMessage({type:"error",msg:String(e&&e.stack||e)})}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
