(()=>{var ps="169";var Sn=0,ms=1,gs=2;var Ii=1;var Li=100;var Di=204,Ui=205;var Ni=0,ki=1,Fi=2,wn=3,Oi=4,Bi=5,zi=6,Hi=7,_s=0;var vs=300;var En=1e3,ke=1001,Vi=1002,xs=1003;var Us=1006;var bi=1008;var ys=1009;var Ns=1015;var bs=1023;var Tn=2300,ii=2301,Nn=2302,Gi=2400,Wi=2401,Xi=2402;var Ms=0;var Mi="",Yt="srgb",Si="srgb-linear",ks="display-p3",Ss="display-p3-linear",si="linear",qi="srgb",Yi="rec709",Zi="p3";var we=7680;var $i=519;var Ji=35044;var rn=2e3,Ki=2001,Oe=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zo=Math.PI/180,$o=180/Math.PI;function en(){let _=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rt[_&255]+Rt[_>>8&255]+Rt[_>>16&255]+Rt[_>>24&255]+"-"+Rt[t&255]+Rt[t>>8&255]+"-"+Rt[t>>16&15|64]+Rt[t>>24&255]+"-"+Rt[e&63|128]+Rt[e>>8&255]+"-"+Rt[e>>16&255]+Rt[e>>24&255]+Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function Ut(_,t,e){return Math.max(t,Math.min(e,_))}function Fs(_,t){return(_%t+t)%t}function kn(_,t,e){return(1-e)*_+e*t}function We(_,t){switch(t.constructor){case Float32Array:return _;case Uint32Array:return _/4294967295;case Uint16Array:return _/65535;case Uint8Array:return _/255;case Int32Array:return Math.max(_/2147483647,-1);case Int16Array:return Math.max(_/32767,-1);case Int8Array:return Math.max(_/127,-1);default:throw new Error("Invalid component type.")}}function Lt(_,t){switch(t.constructor){case Float32Array:return _;case Uint32Array:return Math.round(_*4294967295);case Uint16Array:return Math.round(_*65535);case Uint8Array:return Math.round(_*255);case Int32Array:return Math.round(_*2147483647);case Int16Array:return Math.round(_*32767);case Int8Array:return Math.round(_*127);default:throw new Error("Invalid component type.")}}var bt=class _{constructor(t=0,e=0){_.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ut(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ot=class _{constructor(t,e,n,i,s,o,c,d,l){_.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,c,d,l)}set(t,e,n,i,s,o,c,d,l){let a=this.elements;return a[0]=t,a[1]=i,a[2]=c,a[3]=e,a[4]=s,a[5]=d,a[6]=n,a[7]=o,a[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],c=n[3],d=n[6],l=n[1],a=n[4],r=n[7],h=n[2],u=n[5],f=n[8],p=i[0],m=i[3],g=i[6],v=i[1],x=i[4],y=i[7],b=i[2],C=i[5],U=i[8];return s[0]=o*p+c*v+d*b,s[3]=o*m+c*x+d*C,s[6]=o*g+c*y+d*U,s[1]=l*p+a*v+r*b,s[4]=l*m+a*x+r*C,s[7]=l*g+a*y+r*U,s[2]=h*p+u*v+f*b,s[5]=h*m+u*x+f*C,s[8]=h*g+u*y+f*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],c=t[5],d=t[6],l=t[7],a=t[8];return e*o*a-e*c*l-n*s*a+n*c*d+i*s*l-i*o*d}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],c=t[5],d=t[6],l=t[7],a=t[8],r=a*o-c*l,h=c*d-a*s,u=l*s-o*d,f=e*r+n*h+i*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/f;return t[0]=r*p,t[1]=(i*l-a*n)*p,t[2]=(c*n-i*o)*p,t[3]=h*p,t[4]=(a*e-i*d)*p,t[5]=(i*s-c*e)*p,t[6]=u*p,t[7]=(n*d-l*e)*p,t[8]=(o*e-n*s)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,c){let d=Math.cos(s),l=Math.sin(s);return this.set(n*d,n*l,-n*(d*o+l*c)+o+t,-i*l,i*d,-i*(-l*o+d*c)+c+e,0,0,1),this}scale(t,e){return this.premultiply(Fn.makeScale(t,e)),this}rotate(t){return this.premultiply(Fn.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fn.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fn=new ot;function Os(_){for(let t=_.length-1;t>=0;--t)if(_[t]>=65535)return!0;return!1}function ji(_){return document.createElementNS("http://www.w3.org/1999/xhtml",_)}var Qi=new ot().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ts=new ot().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Xe={[Si]:{transfer:si,primaries:Yi,luminanceCoefficients:[.2126,.7152,.0722],toReference:_=>_,fromReference:_=>_},[Yt]:{transfer:qi,primaries:Yi,luminanceCoefficients:[.2126,.7152,.0722],toReference:_=>_.convertSRGBToLinear(),fromReference:_=>_.convertLinearToSRGB()},[Ss]:{transfer:si,primaries:Zi,luminanceCoefficients:[.2289,.6917,.0793],toReference:_=>_.applyMatrix3(ts),fromReference:_=>_.applyMatrix3(Qi)},[ks]:{transfer:qi,primaries:Zi,luminanceCoefficients:[.2289,.6917,.0793],toReference:_=>_.convertSRGBToLinear().applyMatrix3(ts),fromReference:_=>_.applyMatrix3(Qi).convertLinearToSRGB()}},Bs=new Set([Si,Ss]),zt={enabled:!0,_workingColorSpace:Si,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(_){if(!Bs.has(_))throw new Error(`Unsupported working color space, "${_}".`);this._workingColorSpace=_},convert:function(_,t,e){if(this.enabled===!1||t===e||!t||!e)return _;let n=Xe[t].toReference,i=Xe[e].fromReference;return i(n(_))},fromWorkingColorSpace:function(_,t){return this.convert(_,this._workingColorSpace,t)},toWorkingColorSpace:function(_,t){return this.convert(_,t,this._workingColorSpace)},getPrimaries:function(_){return Xe[_].primaries},getTransfer:function(_){return _===Mi?si:Xe[_].transfer},getLuminanceCoefficients:function(_,t=this._workingColorSpace){return _.fromArray(Xe[t].luminanceCoefficients)}};function Fe(_){return _<.04045?_*.0773993808:Math.pow(_*.9478672986+.0521327014,2.4)}function On(_){return _<.0031308?_*12.92:1.055*Math.pow(_,.41666)-.055}var Ee,ri=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ee===void 0&&(Ee=ji("canvas")),Ee.width=t.width,Ee.height=t.height;let n=Ee.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ee}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ji("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Fe(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fe(e[n]/255)*255):e[n]=Fe(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},zs=0,ai=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zs++}),this.uuid=en(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,c=i.length;o<c;o++)i[o].isDataTexture?s.push(Bn(i[o].image)):s.push(Bn(i[o]))}else s=Bn(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Bn(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap?ri.getDataURL(_):_.data?{data:Array.from(_.data),width:_.width,height:_.height,type:_.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hs=0,Be=class _ extends Oe{constructor(t=_.DEFAULT_IMAGE,e=_.DEFAULT_MAPPING,n=ke,i=ke,s=Us,o=bi,c=bs,d=ys,l=_.DEFAULT_ANISOTROPY,a=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hs++}),this.uuid=en(),this.name="",this.source=new ai(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=d,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=a,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vs)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case En:t.x=t.x-Math.floor(t.x);break;case ke:t.x=t.x<0?0:1;break;case Vi:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case En:t.y=t.y-Math.floor(t.y);break;case ke:t.y=t.y<0?0:1;break;case Vi:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=vs;Be.DEFAULT_ANISOTROPY=1;var Je=class _{constructor(t=0,e=0,n=0,i=1){_.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,d=t.elements,l=d[0],a=d[4],r=d[8],h=d[1],u=d[5],f=d[9],p=d[2],m=d[6],g=d[10];if(Math.abs(a-h)<.01&&Math.abs(r-p)<.01&&Math.abs(f-m)<.01){if(Math.abs(a+h)<.1&&Math.abs(r+p)<.1&&Math.abs(f+m)<.1&&Math.abs(l+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,y=(u+1)/2,b=(g+1)/2,C=(a+h)/4,U=(r+p)/4,H=(f+m)/4;return x>y&&x>b?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=C/n,s=U/n):y>b?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=C/i,s=H/i):b<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(b),n=U/s,i=H/s),this.set(n,i,s,e),this}let v=Math.sqrt((m-f)*(m-f)+(r-p)*(r-p)+(h-a)*(h-a));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(r-p)/v,this.z=(h-a)/v,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var ce=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,c){let d=n[i+0],l=n[i+1],a=n[i+2],r=n[i+3],h=s[o+0],u=s[o+1],f=s[o+2],p=s[o+3];if(c===0){t[e+0]=d,t[e+1]=l,t[e+2]=a,t[e+3]=r;return}if(c===1){t[e+0]=h,t[e+1]=u,t[e+2]=f,t[e+3]=p;return}if(r!==p||d!==h||l!==u||a!==f){let m=1-c,g=d*h+l*u+a*f+r*p,v=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let b=Math.sqrt(x),C=Math.atan2(b,g*v);m=Math.sin(m*C)/b,c=Math.sin(c*C)/b}let y=c*v;if(d=d*m+h*y,l=l*m+u*y,a=a*m+f*y,r=r*m+p*y,m===1-c){let b=1/Math.sqrt(d*d+l*l+a*a+r*r);d*=b,l*=b,a*=b,r*=b}}t[e]=d,t[e+1]=l,t[e+2]=a,t[e+3]=r}static multiplyQuaternionsFlat(t,e,n,i,s,o){let c=n[i],d=n[i+1],l=n[i+2],a=n[i+3],r=s[o],h=s[o+1],u=s[o+2],f=s[o+3];return t[e]=c*f+a*r+d*u-l*h,t[e+1]=d*f+a*h+l*r-c*u,t[e+2]=l*f+a*u+c*h-d*r,t[e+3]=a*f-c*r-d*h-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,c=Math.cos,d=Math.sin,l=c(n/2),a=c(i/2),r=c(s/2),h=d(n/2),u=d(i/2),f=d(s/2);switch(o){case"XYZ":this._x=h*a*r+l*u*f,this._y=l*u*r-h*a*f,this._z=l*a*f+h*u*r,this._w=l*a*r-h*u*f;break;case"YXZ":this._x=h*a*r+l*u*f,this._y=l*u*r-h*a*f,this._z=l*a*f-h*u*r,this._w=l*a*r+h*u*f;break;case"ZXY":this._x=h*a*r-l*u*f,this._y=l*u*r+h*a*f,this._z=l*a*f+h*u*r,this._w=l*a*r-h*u*f;break;case"ZYX":this._x=h*a*r-l*u*f,this._y=l*u*r+h*a*f,this._z=l*a*f-h*u*r,this._w=l*a*r+h*u*f;break;case"YZX":this._x=h*a*r+l*u*f,this._y=l*u*r+h*a*f,this._z=l*a*f-h*u*r,this._w=l*a*r-h*u*f;break;case"XZY":this._x=h*a*r-l*u*f,this._y=l*u*r-h*a*f,this._z=l*a*f+h*u*r,this._w=l*a*r+h*u*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],c=e[5],d=e[9],l=e[2],a=e[6],r=e[10],h=n+c+r;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(a-d)*u,this._y=(s-l)*u,this._z=(o-i)*u}else if(n>c&&n>r){let u=2*Math.sqrt(1+n-c-r);this._w=(a-d)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(s+l)/u}else if(c>r){let u=2*Math.sqrt(1+c-n-r);this._w=(s-l)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(d+a)/u}else{let u=2*Math.sqrt(1+r-n-c);this._w=(o-i)/u,this._x=(s+l)/u,this._y=(d+a)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ut(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,c=e._x,d=e._y,l=e._z,a=e._w;return this._x=n*a+o*c+i*l-s*d,this._y=i*a+o*d+s*c-n*l,this._z=s*a+o*l+n*d-i*c,this._w=o*a-n*c-i*d-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,c=o*t._w+n*t._x+i*t._y+s*t._z;if(c<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,c=-c):this.copy(t),c>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let d=1-c*c;if(d<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}let l=Math.sqrt(d),a=Math.atan2(l,c),r=Math.sin((1-e)*a)/l,h=Math.sin(e*a)/l;return this._w=o*r+this._w*h,this._x=n*r+this._x*h,this._y=i*r+this._y*h,this._z=s*r+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class _{constructor(t=0,e=0,n=0){_.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(es.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(es.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,c=t.z,d=t.w,l=2*(o*i-c*n),a=2*(c*e-s*i),r=2*(s*n-o*e);return this.x=e+d*l+o*r-c*a,this.y=n+d*a+c*l-s*r,this.z=i+d*r+s*a-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,c=e.y,d=e.z;return this.x=i*d-s*c,this.y=s*o-n*d,this.z=n*c-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zn.copy(this).projectOnVector(t),this.sub(zn)}reflect(t){return this.sub(zn.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ut(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zn=new T,es=new ce,ge=class{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ht.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ht.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ht.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,c=s.count;o<c;o++)t.isMesh===!0?t.getVertexPosition(o,Ht):Ht.fromBufferAttribute(s,o),Ht.applyMatrix4(t.matrixWorld),this.expandByPoint(Ht);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),an.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),an.copy(n.boundingBox)),an.applyMatrix4(t.matrixWorld),this.union(an)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ht),Ht.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qe),on.subVectors(this.max,qe),Te.subVectors(t.a,qe),Ae.subVectors(t.b,qe),Re.subVectors(t.c,qe),se.subVectors(Ae,Te),re.subVectors(Re,Ae),ue.subVectors(Te,Re);let e=[0,-se.z,se.y,0,-re.z,re.y,0,-ue.z,ue.y,se.z,0,-se.x,re.z,0,-re.x,ue.z,0,-ue.x,-se.y,se.x,0,-re.y,re.x,0,-ue.y,ue.x,0];return!Hn(e,Te,Ae,Re,on)||(e=[1,0,0,0,1,0,0,0,1],!Hn(e,Te,Ae,Re,on))?!1:(ln.crossVectors(se,re),e=[ln.x,ln.y,ln.z],Hn(e,Te,Ae,Re,on))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ht).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ht).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Kt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Kt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Kt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Kt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Kt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Kt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Kt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Kt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Kt),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Kt=[new T,new T,new T,new T,new T,new T,new T,new T],Ht=new T,an=new ge,Te=new T,Ae=new T,Re=new T,se=new T,re=new T,ue=new T,qe=new T,on=new T,ln=new T,de=new T;function Hn(_,t,e,n,i){for(let s=0,o=_.length-3;s<=o;s+=3){de.fromArray(_,s);let c=i.x*Math.abs(de.x)+i.y*Math.abs(de.y)+i.z*Math.abs(de.z),d=t.dot(de),l=e.dot(de),a=n.dot(de);if(Math.max(-Math.max(d,l,a),Math.min(d,l,a))>c)return!1}return!0}var Vs=new ge,Ye=new T,Vn=new T,ze=class{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Vs.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ye.subVectors(t,this.center);let e=Ye.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ye,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Vn.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ye.copy(t.center).add(Vn)),this.expandByPoint(Ye.copy(t.center).sub(Vn))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},jt=new T,Gn=new T,cn=new T,ae=new T,Wn=new T,hn=new T,Xn=new T,oi=class{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,jt)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=jt.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(jt.copy(this.origin).addScaledVector(this.direction,e),jt.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Gn.copy(t).add(e).multiplyScalar(.5),cn.copy(e).sub(t).normalize(),ae.copy(this.origin).sub(Gn);let s=t.distanceTo(e)*.5,o=-this.direction.dot(cn),c=ae.dot(this.direction),d=-ae.dot(cn),l=ae.lengthSq(),a=Math.abs(1-o*o),r,h,u,f;if(a>0)if(r=o*d-c,h=o*c-d,f=s*a,r>=0)if(h>=-f)if(h<=f){let p=1/a;r*=p,h*=p,u=r*(r+o*h+2*c)+h*(o*r+h+2*d)+l}else h=s,r=Math.max(0,-(o*h+c)),u=-r*r+h*(h+2*d)+l;else h=-s,r=Math.max(0,-(o*h+c)),u=-r*r+h*(h+2*d)+l;else h<=-f?(r=Math.max(0,-(-o*s+c)),h=r>0?-s:Math.min(Math.max(-s,-d),s),u=-r*r+h*(h+2*d)+l):h<=f?(r=0,h=Math.min(Math.max(-s,-d),s),u=h*(h+2*d)+l):(r=Math.max(0,-(o*s+c)),h=r>0?s:Math.min(Math.max(-s,-d),s),u=-r*r+h*(h+2*d)+l);else h=o>0?-s:s,r=Math.max(0,-(o*h+c)),u=-r*r+h*(h+2*d)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,r),i&&i.copy(Gn).addScaledVector(cn,h),u}intersectSphere(t,e){jt.subVectors(t.center,this.origin);let n=jt.dot(this.direction),i=jt.dot(jt)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),c=n-o,d=n+o;return d<0?null:c<0?this.at(d,e):this.at(c,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,c,d,l=1/this.direction.x,a=1/this.direction.y,r=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,i=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,i=(t.min.x-h.x)*l),a>=0?(s=(t.min.y-h.y)*a,o=(t.max.y-h.y)*a):(s=(t.max.y-h.y)*a,o=(t.min.y-h.y)*a),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),r>=0?(c=(t.min.z-h.z)*r,d=(t.max.z-h.z)*r):(c=(t.max.z-h.z)*r,d=(t.min.z-h.z)*r),n>d||c>i)||((c>n||n!==n)&&(n=c),(d<i||i!==i)&&(i=d),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,jt)!==null}intersectTriangle(t,e,n,i,s){Wn.subVectors(e,t),hn.subVectors(n,t),Xn.crossVectors(Wn,hn);let o=this.direction.dot(Xn),c;if(o>0){if(i)return null;c=1}else if(o<0)c=-1,o=-o;else return null;ae.subVectors(this.origin,t);let d=c*this.direction.dot(hn.crossVectors(ae,hn));if(d<0)return null;let l=c*this.direction.dot(Wn.cross(ae));if(l<0||d+l>o)return null;let a=-c*ae.dot(Xn);return a<0?null:this.at(a/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zt=class _{constructor(t,e,n,i,s,o,c,d,l,a,r,h,u,f,p,m){_.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,c,d,l,a,r,h,u,f,p,m)}set(t,e,n,i,s,o,c,d,l,a,r,h,u,f,p,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=o,g[9]=c,g[13]=d,g[2]=l,g[6]=a,g[10]=r,g[14]=h,g[3]=u,g[7]=f,g[11]=p,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ce.setFromMatrixColumn(t,0).length(),s=1/Ce.setFromMatrixColumn(t,1).length(),o=1/Ce.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),c=Math.sin(n),d=Math.cos(i),l=Math.sin(i),a=Math.cos(s),r=Math.sin(s);if(t.order==="XYZ"){let h=o*a,u=o*r,f=c*a,p=c*r;e[0]=d*a,e[4]=-d*r,e[8]=l,e[1]=u+f*l,e[5]=h-p*l,e[9]=-c*d,e[2]=p-h*l,e[6]=f+u*l,e[10]=o*d}else if(t.order==="YXZ"){let h=d*a,u=d*r,f=l*a,p=l*r;e[0]=h+p*c,e[4]=f*c-u,e[8]=o*l,e[1]=o*r,e[5]=o*a,e[9]=-c,e[2]=u*c-f,e[6]=p+h*c,e[10]=o*d}else if(t.order==="ZXY"){let h=d*a,u=d*r,f=l*a,p=l*r;e[0]=h-p*c,e[4]=-o*r,e[8]=f+u*c,e[1]=u+f*c,e[5]=o*a,e[9]=p-h*c,e[2]=-o*l,e[6]=c,e[10]=o*d}else if(t.order==="ZYX"){let h=o*a,u=o*r,f=c*a,p=c*r;e[0]=d*a,e[4]=f*l-u,e[8]=h*l+p,e[1]=d*r,e[5]=p*l+h,e[9]=u*l-f,e[2]=-l,e[6]=c*d,e[10]=o*d}else if(t.order==="YZX"){let h=o*d,u=o*l,f=c*d,p=c*l;e[0]=d*a,e[4]=p-h*r,e[8]=f*r+u,e[1]=r,e[5]=o*a,e[9]=-c*a,e[2]=-l*a,e[6]=u*r+f,e[10]=h-p*r}else if(t.order==="XZY"){let h=o*d,u=o*l,f=c*d,p=c*l;e[0]=d*a,e[4]=-r,e[8]=l*a,e[1]=h*r+p,e[5]=o*a,e[9]=u*r-f,e[2]=f*r-u,e[6]=c*a,e[10]=p*r+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gs,t,Ws)}lookAt(t,e,n){let i=this.elements;return kt.subVectors(t,e),kt.lengthSq()===0&&(kt.z=1),kt.normalize(),oe.crossVectors(n,kt),oe.lengthSq()===0&&(Math.abs(n.z)===1?kt.x+=1e-4:kt.z+=1e-4,kt.normalize(),oe.crossVectors(n,kt)),oe.normalize(),un.crossVectors(kt,oe),i[0]=oe.x,i[4]=un.x,i[8]=kt.x,i[1]=oe.y,i[5]=un.y,i[9]=kt.y,i[2]=oe.z,i[6]=un.z,i[10]=kt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],c=n[4],d=n[8],l=n[12],a=n[1],r=n[5],h=n[9],u=n[13],f=n[2],p=n[6],m=n[10],g=n[14],v=n[3],x=n[7],y=n[11],b=n[15],C=i[0],U=i[4],H=i[8],B=i[12],F=i[1],W=i[5],ct=i[9],it=i[13],mt=i[2],xt=i[6],gt=i[10],_t=i[14],Z=i[3],Et=i[7],wt=i[11],Pt=i[15];return s[0]=o*C+c*F+d*mt+l*Z,s[4]=o*U+c*W+d*xt+l*Et,s[8]=o*H+c*ct+d*gt+l*wt,s[12]=o*B+c*it+d*_t+l*Pt,s[1]=a*C+r*F+h*mt+u*Z,s[5]=a*U+r*W+h*xt+u*Et,s[9]=a*H+r*ct+h*gt+u*wt,s[13]=a*B+r*it+h*_t+u*Pt,s[2]=f*C+p*F+m*mt+g*Z,s[6]=f*U+p*W+m*xt+g*Et,s[10]=f*H+p*ct+m*gt+g*wt,s[14]=f*B+p*it+m*_t+g*Pt,s[3]=v*C+x*F+y*mt+b*Z,s[7]=v*U+x*W+y*xt+b*Et,s[11]=v*H+x*ct+y*gt+b*wt,s[15]=v*B+x*it+y*_t+b*Pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],c=t[5],d=t[9],l=t[13],a=t[2],r=t[6],h=t[10],u=t[14],f=t[3],p=t[7],m=t[11],g=t[15];return f*(+s*d*r-i*l*r-s*c*h+n*l*h+i*c*u-n*d*u)+p*(+e*d*u-e*l*h+s*o*h-i*o*u+i*l*a-s*d*a)+m*(+e*l*r-e*c*u-s*o*r+n*o*u+s*c*a-n*l*a)+g*(-i*c*a-e*d*r+e*c*h+i*o*r-n*o*h+n*d*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],c=t[5],d=t[6],l=t[7],a=t[8],r=t[9],h=t[10],u=t[11],f=t[12],p=t[13],m=t[14],g=t[15],v=r*m*l-p*h*l+p*d*u-c*m*u-r*d*g+c*h*g,x=f*h*l-a*m*l-f*d*u+o*m*u+a*d*g-o*h*g,y=a*p*l-f*r*l+f*c*u-o*p*u-a*c*g+o*r*g,b=f*r*d-a*p*d-f*c*h+o*p*h+a*c*m-o*r*m,C=e*v+n*x+i*y+s*b;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/C;return t[0]=v*U,t[1]=(p*h*s-r*m*s-p*i*u+n*m*u+r*i*g-n*h*g)*U,t[2]=(c*m*s-p*d*s+p*i*l-n*m*l-c*i*g+n*d*g)*U,t[3]=(r*d*s-c*h*s-r*i*l+n*h*l+c*i*u-n*d*u)*U,t[4]=x*U,t[5]=(a*m*s-f*h*s+f*i*u-e*m*u-a*i*g+e*h*g)*U,t[6]=(f*d*s-o*m*s-f*i*l+e*m*l+o*i*g-e*d*g)*U,t[7]=(o*h*s-a*d*s+a*i*l-e*h*l-o*i*u+e*d*u)*U,t[8]=y*U,t[9]=(f*r*s-a*p*s-f*n*u+e*p*u+a*n*g-e*r*g)*U,t[10]=(o*p*s-f*c*s+f*n*l-e*p*l-o*n*g+e*c*g)*U,t[11]=(a*c*s-o*r*s-a*n*l+e*r*l+o*n*u-e*c*u)*U,t[12]=b*U,t[13]=(a*p*i-f*r*i+f*n*h-e*p*h-a*n*m+e*r*m)*U,t[14]=(f*c*i-o*p*i-f*n*d+e*p*d+o*n*m-e*c*m)*U,t[15]=(o*r*i-a*c*i+a*n*d-e*r*d-o*n*h+e*c*h)*U,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,c=t.y,d=t.z,l=s*o,a=s*c;return this.set(l*o+n,l*c-i*d,l*d+i*c,0,l*c+i*d,a*c+n,a*d-i*o,0,l*d-i*c,a*d+i*o,s*d*d+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,c=e._z,d=e._w,l=s+s,a=o+o,r=c+c,h=s*l,u=s*a,f=s*r,p=o*a,m=o*r,g=c*r,v=d*l,x=d*a,y=d*r,b=n.x,C=n.y,U=n.z;return i[0]=(1-(p+g))*b,i[1]=(u+y)*b,i[2]=(f-x)*b,i[3]=0,i[4]=(u-y)*C,i[5]=(1-(h+g))*C,i[6]=(m+v)*C,i[7]=0,i[8]=(f+x)*U,i[9]=(m-v)*U,i[10]=(1-(h+p))*U,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Ce.set(i[0],i[1],i[2]).length(),o=Ce.set(i[4],i[5],i[6]).length(),c=Ce.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Vt.copy(this);let l=1/s,a=1/o,r=1/c;return Vt.elements[0]*=l,Vt.elements[1]*=l,Vt.elements[2]*=l,Vt.elements[4]*=a,Vt.elements[5]*=a,Vt.elements[6]*=a,Vt.elements[8]*=r,Vt.elements[9]*=r,Vt.elements[10]*=r,e.setFromRotationMatrix(Vt),n.x=s,n.y=o,n.z=c,this}makePerspective(t,e,n,i,s,o,c=rn){let d=this.elements,l=2*s/(e-t),a=2*s/(n-i),r=(e+t)/(e-t),h=(n+i)/(n-i),u,f;if(c===rn)u=-(o+s)/(o-s),f=-2*o*s/(o-s);else if(c===Ki)u=-o/(o-s),f=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return d[0]=l,d[4]=0,d[8]=r,d[12]=0,d[1]=0,d[5]=a,d[9]=h,d[13]=0,d[2]=0,d[6]=0,d[10]=u,d[14]=f,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,e,n,i,s,o,c=rn){let d=this.elements,l=1/(e-t),a=1/(n-i),r=1/(o-s),h=(e+t)*l,u=(n+i)*a,f,p;if(c===rn)f=(o+s)*r,p=-2*r;else if(c===Ki)f=s*r,p=-1*r;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return d[0]=2*l,d[4]=0,d[8]=0,d[12]=-h,d[1]=0,d[5]=2*a,d[9]=0,d[13]=-u,d[2]=0,d[6]=0,d[10]=p,d[14]=-f,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ce=new T,Vt=new Zt,Gs=new T(0,0,0),Ws=new T(1,1,1),oe=new T,un=new T,kt=new T,ns=new Zt,is=new ce,_e=class _{constructor(t=0,e=0,n=0,i=_.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],c=i[8],d=i[1],l=i[5],a=i[9],r=i[2],h=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-a,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(c,u),this._z=Math.atan2(d,l)):(this._y=Math.atan2(-r,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-r,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(d,s));break;case"ZYX":this._y=Math.asin(-Ut(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(d,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-a,l),this._y=Math.atan2(-r,s)):(this._x=0,this._y=Math.atan2(c,u));break;case"XZY":this._z=Math.asin(-Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-a,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ns.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ns,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return is.setFromEuler(this),this.setFromQuaternion(is,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_e.DEFAULT_ORDER="XYZ";var li=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xs=0,ss=new T,Pe=new ce,Qt=new Zt,dn=new T,Ze=new T,qs=new T,Ys=new ce,rs=new T(1,0,0),as=new T(0,1,0),os=new T(0,0,1),ls={type:"added"},Zs={type:"removed"},Ie={type:"childadded",child:null},qn={type:"childremoved",child:null},he=class _ extends Oe{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xs++}),this.uuid=en(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_.DEFAULT_UP.clone();let t=new T,e=new _e,n=new ce,i=new T(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Zt},normalMatrix:{value:new ot}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=_.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new li,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pe.setFromAxisAngle(t,e),this.quaternion.multiply(Pe),this}rotateOnWorldAxis(t,e){return Pe.setFromAxisAngle(t,e),this.quaternion.premultiply(Pe),this}rotateX(t){return this.rotateOnAxis(rs,t)}rotateY(t){return this.rotateOnAxis(as,t)}rotateZ(t){return this.rotateOnAxis(os,t)}translateOnAxis(t,e){return ss.copy(t).applyQuaternion(this.quaternion),this.position.add(ss.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rs,t)}translateY(t){return this.translateOnAxis(as,t)}translateZ(t){return this.translateOnAxis(os,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qt.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dn.copy(t):dn.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ze.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qt.lookAt(Ze,dn,this.up):Qt.lookAt(dn,Ze,this.up),this.quaternion.setFromRotationMatrix(Qt),i&&(Qt.extractRotation(i.matrixWorld),Pe.setFromRotationMatrix(Qt),this.quaternion.premultiply(Pe.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ls),Ie.child=t,this.dispatchEvent(Ie),Ie.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zs),qn.child=t,this.dispatchEvent(qn),qn.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qt.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ls),Ie.child=t,this.dispatchEvent(Ie),Ie.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ze,t,qs),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ze,Ys,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(c=>({boxInitialized:c.boxInitialized,boxMin:c.box.min.toArray(),boxMax:c.box.max.toArray(),sphereInitialized:c.sphereInitialized,sphereRadius:c.sphere.radius,sphereCenter:c.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(c,d){return c[d.uuid]===void 0&&(c[d.uuid]=d.toJSON(t)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let d=c.shapes;if(Array.isArray(d))for(let l=0,a=d.length;l<a;l++){let r=d[l];s(t.shapes,r)}else s(t.shapes,d)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let d=0,l=this.material.length;d<l;d++)c.push(s(t.materials,this.material[d]));i.material=c}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let c=0;c<this.children.length;c++)i.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let c=0;c<this.animations.length;c++){let d=this.animations[c];i.animations.push(s(t.animations,d))}}if(e){let c=o(t.geometries),d=o(t.materials),l=o(t.textures),a=o(t.images),r=o(t.shapes),h=o(t.skeletons),u=o(t.animations),f=o(t.nodes);c.length>0&&(n.geometries=c),d.length>0&&(n.materials=d),l.length>0&&(n.textures=l),a.length>0&&(n.images=a),r.length>0&&(n.shapes=r),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),f.length>0&&(n.nodes=f)}return n.object=i,n;function o(c){let d=[];for(let l in c){let a=c[l];delete a.metadata,d.push(a)}return d}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};he.DEFAULT_UP=new T(0,1,0);he.DEFAULT_MATRIX_AUTO_UPDATE=!0;he.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gt=new T,te=new T,Yn=new T,ee=new T,Le=new T,De=new T,cs=new T,Zn=new T,$n=new T,Jn=new T,Kn=new Je,jn=new Je,Qn=new Je,me=class _{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Gt.subVectors(t,e),i.cross(Gt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Gt.subVectors(i,e),te.subVectors(n,e),Yn.subVectors(t,e);let o=Gt.dot(Gt),c=Gt.dot(te),d=Gt.dot(Yn),l=te.dot(te),a=te.dot(Yn),r=o*l-c*c;if(r===0)return s.set(0,0,0),null;let h=1/r,u=(l*d-c*a)*h,f=(o*a-c*d)*h;return s.set(1-u-f,f,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,ee)===null?!1:ee.x>=0&&ee.y>=0&&ee.x+ee.y<=1}static getInterpolation(t,e,n,i,s,o,c,d){return this.getBarycoord(t,e,n,i,ee)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(s,ee.x),d.addScaledVector(o,ee.y),d.addScaledVector(c,ee.z),d)}static getInterpolatedAttribute(t,e,n,i,s,o){return Kn.setScalar(0),jn.setScalar(0),Qn.setScalar(0),Kn.fromBufferAttribute(t,e),jn.fromBufferAttribute(t,n),Qn.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Kn,s.x),o.addScaledVector(jn,s.y),o.addScaledVector(Qn,s.z),o}static isFrontFacing(t,e,n,i){return Gt.subVectors(n,e),te.subVectors(t,e),Gt.cross(te).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gt.subVectors(this.c,this.b),te.subVectors(this.a,this.b),Gt.cross(te).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return _.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return _.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,c;Le.subVectors(i,n),De.subVectors(s,n),Zn.subVectors(t,n);let d=Le.dot(Zn),l=De.dot(Zn);if(d<=0&&l<=0)return e.copy(n);$n.subVectors(t,i);let a=Le.dot($n),r=De.dot($n);if(a>=0&&r<=a)return e.copy(i);let h=d*r-a*l;if(h<=0&&d>=0&&a<=0)return o=d/(d-a),e.copy(n).addScaledVector(Le,o);Jn.subVectors(t,s);let u=Le.dot(Jn),f=De.dot(Jn);if(f>=0&&u<=f)return e.copy(s);let p=u*l-d*f;if(p<=0&&l>=0&&f<=0)return c=l/(l-f),e.copy(n).addScaledVector(De,c);let m=a*f-u*r;if(m<=0&&r-a>=0&&u-f>=0)return cs.subVectors(s,i),c=(r-a)/(r-a+(u-f)),e.copy(i).addScaledVector(cs,c);let g=1/(m+p+h);return o=p*g,c=h*g,e.copy(n).addScaledVector(Le,o).addScaledVector(De,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ws={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},le={h:0,s:0,l:0},fn={h:0,s:0,l:0};function ti(_,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?_+(t-_)*6*e:e<1/2?t:e<2/3?_+(t-_)*6*(2/3-e):_}var lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Yt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,zt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=zt.workingColorSpace){if(t=Fs(t,1),e=Ut(e,0,1),n=Ut(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ti(o,s,t+1/3),this.g=ti(o,s,t),this.b=ti(o,s,t-1/3)}return zt.toWorkingColorSpace(this,i),this}setStyle(t,e=Yt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],c=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Yt){let n=ws[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fe(t.r),this.g=Fe(t.g),this.b=Fe(t.b),this}copyLinearToSRGB(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Yt){return zt.fromWorkingColorSpace(Ct.copy(this),t),Math.round(Ut(Ct.r*255,0,255))*65536+Math.round(Ut(Ct.g*255,0,255))*256+Math.round(Ut(Ct.b*255,0,255))}getHexString(t=Yt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=zt.workingColorSpace){zt.fromWorkingColorSpace(Ct.copy(this),e);let n=Ct.r,i=Ct.g,s=Ct.b,o=Math.max(n,i,s),c=Math.min(n,i,s),d,l,a=(c+o)/2;if(c===o)d=0,l=0;else{let r=o-c;switch(l=a<=.5?r/(o+c):r/(2-o-c),o){case n:d=(i-s)/r+(i<s?6:0);break;case i:d=(s-n)/r+2;break;case s:d=(n-i)/r+4;break}d/=6}return t.h=d,t.s=l,t.l=a,t}getRGB(t,e=zt.workingColorSpace){return zt.fromWorkingColorSpace(Ct.copy(this),e),t.r=Ct.r,t.g=Ct.g,t.b=Ct.b,t}getStyle(t=Yt){zt.fromWorkingColorSpace(Ct.copy(this),t);let e=Ct.r,n=Ct.g,i=Ct.b;return t!==Yt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(le),this.setHSL(le.h+t,le.s+e,le.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(le),t.getHSL(fn);let n=kn(le.h,fn.h,e),i=kn(le.s,fn.s,e),s=kn(le.l,fn.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ct=new lt;lt.NAMES=ws;var $s=0,Ke=class extends Oe{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$s++}),this.uuid=en(),this.name="",this.type="Material",this.blending=Ii,this.side=Sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Di,this.blendDst=Ui,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=wn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$i,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=we,this.stencilZFail=we,this.stencilZPass=we,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ii&&(n.blending=this.blending),this.side!==Sn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Di&&(n.blendSrc=this.blendSrc),this.blendDst!==Ui&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$i&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==we&&(n.stencilFail=this.stencilFail),this.stencilZFail!==we&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==we&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let c in s){let d=s[c];delete d.metadata,o.push(d)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},je=class extends Ke{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _e,this.combine=_s,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var St=new T,pn=new bt,Mt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ji,this.updateRanges=[],this.gpuType=Ns,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXY(e,pn.x,pn.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)St.fromBufferAttribute(this,e),St.applyMatrix3(t),this.setXYZ(e,St.x,St.y,St.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)St.fromBufferAttribute(this,e),St.applyMatrix4(t),this.setXYZ(e,St.x,St.y,St.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)St.fromBufferAttribute(this,e),St.applyNormalMatrix(t),this.setXYZ(e,St.x,St.y,St.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)St.fromBufferAttribute(this,e),St.transformDirection(t),this.setXYZ(e,St.x,St.y,St.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=We(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Lt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=We(e,this.array)),e}setX(t,e){return this.normalized&&(e=Lt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=We(e,this.array)),e}setY(t,e){return this.normalized&&(e=Lt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=We(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Lt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=We(e,this.array)),e}setW(t,e){return this.normalized&&(e=Lt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Lt(e,this.array),n=Lt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Lt(e,this.array),n=Lt(n,this.array),i=Lt(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Lt(e,this.array),n=Lt(n,this.array),i=Lt(i,this.array),s=Lt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ji&&(t.usage=this.usage),t}};var ci=class extends Mt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var hi=class extends Mt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Bt=class extends Mt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Js=0,Ot=new Zt,ei=new he,Ue=new T,Ft=new ge,$e=new ge,Tt=new T,$t=class _ extends Oe{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Js++}),this.uuid=en(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Os(t)?hi:ci)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ot().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ot.makeRotationFromQuaternion(t),this.applyMatrix4(Ot),this}rotateX(t){return Ot.makeRotationX(t),this.applyMatrix4(Ot),this}rotateY(t){return Ot.makeRotationY(t),this.applyMatrix4(Ot),this}rotateZ(t){return Ot.makeRotationZ(t),this.applyMatrix4(Ot),this}translate(t,e,n){return Ot.makeTranslation(t,e,n),this.applyMatrix4(Ot),this}scale(t,e,n){return Ot.makeScale(t,e,n),this.applyMatrix4(Ot),this}lookAt(t){return ei.lookAt(t),ei.updateMatrix(),this.applyMatrix4(ei.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ue).negate(),this.translate(Ue.x,Ue.y,Ue.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Bt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ge);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Ft.setFromBufferAttribute(s),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,Ft.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,Ft.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(Ft.min),this.boundingBox.expandByPoint(Ft.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ze);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){let n=this.boundingSphere.center;if(Ft.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let c=e[s];$e.setFromBufferAttribute(c),this.morphTargetsRelative?(Tt.addVectors(Ft.min,$e.min),Ft.expandByPoint(Tt),Tt.addVectors(Ft.max,$e.max),Ft.expandByPoint(Tt)):(Ft.expandByPoint($e.min),Ft.expandByPoint($e.max))}Ft.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Tt.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Tt));if(e)for(let s=0,o=e.length;s<o;s++){let c=e[s],d=this.morphTargetsRelative;for(let l=0,a=c.count;l<a;l++)Tt.fromBufferAttribute(c,l),d&&(Ue.fromBufferAttribute(t,l),Tt.add(Ue)),i=Math.max(i,n.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),c=[],d=[];for(let H=0;H<n.count;H++)c[H]=new T,d[H]=new T;let l=new T,a=new T,r=new T,h=new bt,u=new bt,f=new bt,p=new T,m=new T;function g(H,B,F){l.fromBufferAttribute(n,H),a.fromBufferAttribute(n,B),r.fromBufferAttribute(n,F),h.fromBufferAttribute(s,H),u.fromBufferAttribute(s,B),f.fromBufferAttribute(s,F),a.sub(l),r.sub(l),u.sub(h),f.sub(h);let W=1/(u.x*f.y-f.x*u.y);isFinite(W)&&(p.copy(a).multiplyScalar(f.y).addScaledVector(r,-u.y).multiplyScalar(W),m.copy(r).multiplyScalar(u.x).addScaledVector(a,-f.x).multiplyScalar(W),c[H].add(p),c[B].add(p),c[F].add(p),d[H].add(m),d[B].add(m),d[F].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let H=0,B=v.length;H<B;++H){let F=v[H],W=F.start,ct=F.count;for(let it=W,mt=W+ct;it<mt;it+=3)g(t.getX(it+0),t.getX(it+1),t.getX(it+2))}let x=new T,y=new T,b=new T,C=new T;function U(H){b.fromBufferAttribute(i,H),C.copy(b);let B=c[H];x.copy(B),x.sub(b.multiplyScalar(b.dot(B))).normalize(),y.crossVectors(C,B);let W=y.dot(d[H])<0?-1:1;o.setXYZW(H,x.x,x.y,x.z,W)}for(let H=0,B=v.length;H<B;++H){let F=v[H],W=F.start,ct=F.count;for(let it=W,mt=W+ct;it<mt;it+=3)U(t.getX(it+0)),U(t.getX(it+1)),U(t.getX(it+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Mt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let i=new T,s=new T,o=new T,c=new T,d=new T,l=new T,a=new T,r=new T;if(t)for(let h=0,u=t.count;h<u;h+=3){let f=t.getX(h+0),p=t.getX(h+1),m=t.getX(h+2);i.fromBufferAttribute(e,f),s.fromBufferAttribute(e,p),o.fromBufferAttribute(e,m),a.subVectors(o,s),r.subVectors(i,s),a.cross(r),c.fromBufferAttribute(n,f),d.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.add(a),d.add(a),l.add(a),n.setXYZ(f,c.x,c.y,c.z),n.setXYZ(p,d.x,d.y,d.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,u=e.count;h<u;h+=3)i.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),a.subVectors(o,s),r.subVectors(i,s),a.cross(r),n.setXYZ(h+0,a.x,a.y,a.z),n.setXYZ(h+1,a.x,a.y,a.z),n.setXYZ(h+2,a.x,a.y,a.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Tt.fromBufferAttribute(t,e),Tt.normalize(),t.setXYZ(e,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function t(c,d){let l=c.array,a=c.itemSize,r=c.normalized,h=new l.constructor(d.length*a),u=0,f=0;for(let p=0,m=d.length;p<m;p++){c.isInterleavedBufferAttribute?u=d[p]*c.data.stride+c.offset:u=d[p]*a;for(let g=0;g<a;g++)h[f++]=l[u++]}return new Mt(h,a,r)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new _,n=this.index.array,i=this.attributes;for(let c in i){let d=i[c],l=t(d,n);e.setAttribute(c,l)}let s=this.morphAttributes;for(let c in s){let d=[],l=s[c];for(let a=0,r=l.length;a<r;a++){let h=l[a],u=t(h,n);d.push(u)}e.morphAttributes[c]=d}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,d=o.length;c<d;c++){let l=o[c];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let d=this.parameters;for(let l in d)d[l]!==void 0&&(t[l]=d[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let d in n){let l=n[d];t.data.attributes[d]=l.toJSON(t.data)}let i={},s=!1;for(let d in this.morphAttributes){let l=this.morphAttributes[d],a=[];for(let r=0,h=l.length;r<h;r++){let u=l[r];a.push(u.toJSON(t.data))}a.length>0&&(i[d]=a,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere={center:c.center.toArray(),radius:c.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let a=i[l];this.setAttribute(l,a.clone(e))}let s=t.morphAttributes;for(let l in s){let a=[],r=s[l];for(let h=0,u=r.length;h<u;h++)a.push(r[h].clone(e));this.morphAttributes[l]=a}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,a=o.length;l<a;l++){let r=o[l];this.addGroup(r.start,r.count,r.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let d=t.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hs=new Zt,fe=new oi,mn=new ze,us=new T,gn=new T,_n=new T,vn=new T,ni=new T,xn=new T,ds=new T,yn=new T,ne=class extends he{constructor(t=new $t,e=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let c=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let c=this.morphTargetInfluences;if(s&&c){xn.set(0,0,0);for(let d=0,l=s.length;d<l;d++){let a=c[d],r=s[d];a!==0&&(ni.fromBufferAttribute(r,t),o?xn.addScaledVector(ni,a):xn.addScaledVector(ni.sub(e),a))}e.add(xn)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mn.copy(n.boundingSphere),mn.applyMatrix4(s),fe.copy(t.ray).recast(t.near),!(mn.containsPoint(fe.origin)===!1&&(fe.intersectSphere(mn,us)===null||fe.origin.distanceToSquared(us)>(t.far-t.near)**2))&&(hs.copy(s).invert(),fe.copy(t.ray).applyMatrix4(hs),!(n.boundingBox!==null&&fe.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fe)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,c=s.index,d=s.attributes.position,l=s.attributes.uv,a=s.attributes.uv1,r=s.attributes.normal,h=s.groups,u=s.drawRange;if(c!==null)if(Array.isArray(o))for(let f=0,p=h.length;f<p;f++){let m=h[f],g=o[m.materialIndex],v=Math.max(m.start,u.start),x=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let y=v,b=x;y<b;y+=3){let C=c.getX(y),U=c.getX(y+1),H=c.getX(y+2);i=bn(this,g,t,n,l,a,r,C,U,H),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let f=Math.max(0,u.start),p=Math.min(c.count,u.start+u.count);for(let m=f,g=p;m<g;m+=3){let v=c.getX(m),x=c.getX(m+1),y=c.getX(m+2);i=bn(this,o,t,n,l,a,r,v,x,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(d!==void 0)if(Array.isArray(o))for(let f=0,p=h.length;f<p;f++){let m=h[f],g=o[m.materialIndex],v=Math.max(m.start,u.start),x=Math.min(d.count,Math.min(m.start+m.count,u.start+u.count));for(let y=v,b=x;y<b;y+=3){let C=y,U=y+1,H=y+2;i=bn(this,g,t,n,l,a,r,C,U,H),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let f=Math.max(0,u.start),p=Math.min(d.count,u.start+u.count);for(let m=f,g=p;m<g;m+=3){let v=m,x=m+1,y=m+2;i=bn(this,o,t,n,l,a,r,v,x,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Ks(_,t,e,n,i,s,o,c){let d;if(t.side===ms?d=n.intersectTriangle(o,s,i,!0,c):d=n.intersectTriangle(i,s,o,t.side===Sn,c),d===null)return null;yn.copy(c),yn.applyMatrix4(_.matrixWorld);let l=e.ray.origin.distanceTo(yn);return l<e.near||l>e.far?null:{distance:l,point:yn.clone(),object:_}}function bn(_,t,e,n,i,s,o,c,d,l){_.getVertexPosition(c,gn),_.getVertexPosition(d,_n),_.getVertexPosition(l,vn);let a=Ks(_,t,e,n,gn,_n,vn,ds);if(a){let r=new T;me.getBarycoord(ds,gn,_n,vn,r),i&&(a.uv=me.getInterpolatedAttribute(i,c,d,l,r,new bt)),s&&(a.uv1=me.getInterpolatedAttribute(s,c,d,l,r,new bt)),o&&(a.normal=me.getInterpolatedAttribute(o,c,d,l,r,new T),a.normal.dot(n.direction)>0&&a.normal.multiplyScalar(-1));let h={a:c,b:d,c:l,normal:new T,materialIndex:0};me.getNormal(gn,_n,vn,h.normal),a.face=h,a.barycoord=r}return a}function js(_){let t={};for(let e in _){t[e]={};for(let n in _[e]){let i=_[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Dt(_){let t={};for(let e=0;e<_.length;e++){let n=js(_[e]);for(let i in n)t[i]=n[i]}return t}var Qs=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,tr=`#ifdef USE_ALPHAHASH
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
#endif`,er=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nr=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ir=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sr=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rr=`#ifdef USE_AOMAP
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
#endif`,ar=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,or=`#ifdef USE_BATCHING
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
#endif`,lr=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cr=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hr=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ur=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dr=`#ifdef USE_IRIDESCENCE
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
#endif`,fr=`#ifdef USE_BUMPMAP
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
#endif`,pr=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_r=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vr=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xr=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yr=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,br=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mr=`#define PI 3.141592653589793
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
} // validated`,Sr=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wr=`vec3 transformedNormal = objectNormal;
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
#endif`,Er=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tr=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ar=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rr=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cr="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pr=`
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
}`,Ir=`#ifdef USE_ENVMAP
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
#endif`,Lr=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dr=`#ifdef USE_ENVMAP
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
#endif`,Ur=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nr=`#ifdef USE_ENVMAP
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
#endif`,kr=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fr=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Or=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Br=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zr=`#ifdef USE_GRADIENTMAP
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
}`,Hr=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vr=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wr=`uniform bool receiveShadow;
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
#endif`,Xr=`#ifdef USE_ENVMAP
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
#endif`,qr=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zr=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$r=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jr=`PhysicalMaterial material;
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
#endif`,Kr=`struct PhysicalMaterial {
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
}`,jr=`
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
#endif`,Qr=`#if defined( RE_IndirectDiffuse )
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
#endif`,ta=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ea=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,na=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ia=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sa=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ra=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,aa=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,oa=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,la=`#if defined( USE_POINTS_UV )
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
#endif`,ca=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ha=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ua=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,da=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fa=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pa=`#ifdef USE_MORPHTARGETS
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
#endif`,ma=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ga=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_a=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,va=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xa=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ya=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ba=`#ifdef USE_NORMALMAP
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
#endif`,Ma=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sa=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wa=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ea=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ta=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Aa=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ra=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ca=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pa=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ia=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,La=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Da=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ua=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Na=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ka=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fa=`float getShadowMask() {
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
}`,Oa=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ba=`#ifdef USE_SKINNING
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
#endif`,za=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ha=`#ifdef USE_SKINNING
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
#endif`,Va=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ga=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wa=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xa=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qa=`#ifdef USE_TRANSMISSION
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
#endif`,Ya=`#ifdef USE_TRANSMISSION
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
#endif`,Za=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$a=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ja=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ka=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ja=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qa=`uniform sampler2D t2D;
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
}`,to=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eo=`#ifdef ENVMAP_TYPE_CUBE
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
}`,no=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,io=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,so=`#include <common>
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
}`,ro=`#if DEPTH_PACKING == 3200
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
}`,ao=`#define DISTANCE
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
}`,oo=`#define DISTANCE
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
}`,lo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,co=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ho=`uniform float scale;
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
}`,uo=`uniform vec3 diffuse;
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
}`,fo=`#include <common>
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
}`,po=`uniform vec3 diffuse;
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
}`,mo=`#define LAMBERT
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
}`,go=`#define LAMBERT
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
}`,_o=`#define MATCAP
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
}`,vo=`#define MATCAP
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
}`,xo=`#define NORMAL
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
}`,yo=`#define NORMAL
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
}`,bo=`#define PHONG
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
}`,Mo=`#define PHONG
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
}`,So=`#define STANDARD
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
}`,wo=`#define STANDARD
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
}`,Eo=`#define TOON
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
}`,To=`#define TOON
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
}`,Ao=`uniform float size;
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
}`,Ro=`uniform vec3 diffuse;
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
}`,Co=`#include <common>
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
}`,Po=`uniform vec3 color;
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
}`,Io=`uniform float rotation;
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
}`,Lo=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:Qs,alphahash_pars_fragment:tr,alphamap_fragment:er,alphamap_pars_fragment:nr,alphatest_fragment:ir,alphatest_pars_fragment:sr,aomap_fragment:rr,aomap_pars_fragment:ar,batching_pars_vertex:or,batching_vertex:lr,begin_vertex:cr,beginnormal_vertex:hr,bsdfs:ur,iridescence_fragment:dr,bumpmap_pars_fragment:fr,clipping_planes_fragment:pr,clipping_planes_pars_fragment:mr,clipping_planes_pars_vertex:gr,clipping_planes_vertex:_r,color_fragment:vr,color_pars_fragment:xr,color_pars_vertex:yr,color_vertex:br,common:Mr,cube_uv_reflection_fragment:Sr,defaultnormal_vertex:wr,displacementmap_pars_vertex:Er,displacementmap_vertex:Tr,emissivemap_fragment:Ar,emissivemap_pars_fragment:Rr,colorspace_fragment:Cr,colorspace_pars_fragment:Pr,envmap_fragment:Ir,envmap_common_pars_fragment:Lr,envmap_pars_fragment:Dr,envmap_pars_vertex:Ur,envmap_physical_pars_fragment:Xr,envmap_vertex:Nr,fog_vertex:kr,fog_pars_vertex:Fr,fog_fragment:Or,fog_pars_fragment:Br,gradientmap_pars_fragment:zr,lightmap_pars_fragment:Hr,lights_lambert_fragment:Vr,lights_lambert_pars_fragment:Gr,lights_pars_begin:Wr,lights_toon_fragment:qr,lights_toon_pars_fragment:Yr,lights_phong_fragment:Zr,lights_phong_pars_fragment:$r,lights_physical_fragment:Jr,lights_physical_pars_fragment:Kr,lights_fragment_begin:jr,lights_fragment_maps:Qr,lights_fragment_end:ta,logdepthbuf_fragment:ea,logdepthbuf_pars_fragment:na,logdepthbuf_pars_vertex:ia,logdepthbuf_vertex:sa,map_fragment:ra,map_pars_fragment:aa,map_particle_fragment:oa,map_particle_pars_fragment:la,metalnessmap_fragment:ca,metalnessmap_pars_fragment:ha,morphinstance_vertex:ua,morphcolor_vertex:da,morphnormal_vertex:fa,morphtarget_pars_vertex:pa,morphtarget_vertex:ma,normal_fragment_begin:ga,normal_fragment_maps:_a,normal_pars_fragment:va,normal_pars_vertex:xa,normal_vertex:ya,normalmap_pars_fragment:ba,clearcoat_normal_fragment_begin:Ma,clearcoat_normal_fragment_maps:Sa,clearcoat_pars_fragment:wa,iridescence_pars_fragment:Ea,opaque_fragment:Ta,packing:Aa,premultiplied_alpha_fragment:Ra,project_vertex:Ca,dithering_fragment:Pa,dithering_pars_fragment:Ia,roughnessmap_fragment:La,roughnessmap_pars_fragment:Da,shadowmap_pars_fragment:Ua,shadowmap_pars_vertex:Na,shadowmap_vertex:ka,shadowmask_pars_fragment:Fa,skinbase_vertex:Oa,skinning_pars_vertex:Ba,skinning_vertex:za,skinnormal_vertex:Ha,specularmap_fragment:Va,specularmap_pars_fragment:Ga,tonemapping_fragment:Wa,tonemapping_pars_fragment:Xa,transmission_fragment:qa,transmission_pars_fragment:Ya,uv_pars_fragment:Za,uv_pars_vertex:$a,uv_vertex:Ja,worldpos_vertex:Ka,background_vert:ja,background_frag:Qa,backgroundCube_vert:to,backgroundCube_frag:eo,cube_vert:no,cube_frag:io,depth_vert:so,depth_frag:ro,distanceRGBA_vert:ao,distanceRGBA_frag:oo,equirect_vert:lo,equirect_frag:co,linedashed_vert:ho,linedashed_frag:uo,meshbasic_vert:fo,meshbasic_frag:po,meshlambert_vert:mo,meshlambert_frag:go,meshmatcap_vert:_o,meshmatcap_frag:vo,meshnormal_vert:xo,meshnormal_frag:yo,meshphong_vert:bo,meshphong_frag:Mo,meshphysical_vert:So,meshphysical_frag:wo,meshtoon_vert:Eo,meshtoon_frag:To,points_vert:Ao,points_frag:Ro,shadow_vert:Co,shadow_frag:Po,sprite_vert:Io,sprite_frag:Lo},k={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},fs={basic:{uniforms:Dt([k.common,k.specularmap,k.envmap,k.aomap,k.lightmap,k.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:Dt([k.common,k.specularmap,k.envmap,k.aomap,k.lightmap,k.emissivemap,k.bumpmap,k.normalmap,k.displacementmap,k.fog,k.lights,{emissive:{value:new lt(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:Dt([k.common,k.specularmap,k.envmap,k.aomap,k.lightmap,k.emissivemap,k.bumpmap,k.normalmap,k.displacementmap,k.fog,k.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:Dt([k.common,k.envmap,k.aomap,k.lightmap,k.emissivemap,k.bumpmap,k.normalmap,k.displacementmap,k.roughnessmap,k.metalnessmap,k.fog,k.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:Dt([k.common,k.aomap,k.lightmap,k.emissivemap,k.bumpmap,k.normalmap,k.displacementmap,k.gradientmap,k.fog,k.lights,{emissive:{value:new lt(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:Dt([k.common,k.bumpmap,k.normalmap,k.displacementmap,k.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:Dt([k.points,k.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:Dt([k.common,k.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:Dt([k.common,k.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:Dt([k.common,k.bumpmap,k.normalmap,k.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:Dt([k.sprite,k.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:Dt([k.common,k.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:Dt([k.lights,k.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};fs.physical={uniforms:Dt([fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var pe=(1+Math.sqrt(5))/2,Ne=1/pe,Jo=[new T(-pe,Ne,0),new T(pe,Ne,0),new T(-Ne,0,pe),new T(Ne,0,pe),new T(0,pe,-Ne),new T(0,pe,Ne),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)];var Ko=new Float32Array(16),jo=new Float32Array(9),Qo=new Float32Array(4);var tl={[Ni]:ki,[Fi]:zi,[Oi]:Hi,[wn]:Bi,[ki]:Ni,[zi]:Fi,[Hi]:Oi,[Bi]:wn};var Qe=class extends he{constructor(){super(),this.isGroup=!0,this.type="Group"}};var An=class extends Be{constructor(t,e,n,i,s,o,c,d,l){super(t,e,n,i,s,o,c,d,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var tn=class extends Ke{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ms,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _e,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Rn=class extends Ke{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ms,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _e,this.combine=_s,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Mn(_,t,e){return!_||!e&&_.constructor===t?_:typeof t.BYTES_PER_ELEMENT=="number"?new t(_):Array.prototype.slice.call(_)}function Do(_){return ArrayBuffer.isView(_)&&!(_ instanceof DataView)}var He=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let c=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=s)){let c=e[1];t<c&&(n=2,s=c);for(let d=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===d)break;if(i=s,s=e[--n-1],t>=s)break e}o=n,n=0;break n}break t}for(;n<o;){let c=n+o>>>1;t<e[c]?o=c:n=c+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ui=class extends He{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gi,endingEnd:Gi}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,c=i[s],d=i[o];if(c===void 0)switch(this.getSettings_().endingStart){case Wi:s=t,c=2*e-n;break;case Xi:s=i.length-2,c=e+i[s]-i[s+1];break;default:s=t,c=n}if(d===void 0)switch(this.getSettings_().endingEnd){case Wi:o=t,d=2*n-e;break;case Xi:o=1,d=n+i[1]-i[0];break;default:o=t-1,d=e}let l=(n-e)*.5,a=this.valueSize;this._weightPrev=l/(e-c),this._weightNext=l/(d-n),this._offsetPrev=s*a,this._offsetNext=o*a}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,d=t*c,l=d-c,a=this._offsetPrev,r=this._offsetNext,h=this._weightPrev,u=this._weightNext,f=(n-e)/(i-e),p=f*f,m=p*f,g=-h*m+2*h*p-h*f,v=(1+h)*m+(-1.5-2*h)*p+(-.5+h)*f+1,x=(-1-u)*m+(1.5+u)*p+.5*f,y=u*m-u*p;for(let b=0;b!==c;++b)s[b]=g*o[a+b]+v*o[l+b]+x*o[d+b]+y*o[r+b];return s}},di=class extends He{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,d=t*c,l=d-c,a=(n-e)/(i-e),r=1-a;for(let h=0;h!==c;++h)s[h]=o[l+h]*r+o[d+h]*a;return s}},fi=class extends He{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Wt=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mn(e,this.TimeBufferType),this.values=Mn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Mn(t.times,Array),values:Mn(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new di(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ui(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Tn:e=this.InterpolantFactoryMethodDiscrete;break;case ii:e=this.InterpolantFactoryMethodLinear;break;case Nn:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tn;case this.InterpolantFactoryMethodLinear:return ii;case this.InterpolantFactoryMethodSmooth:return Nn}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let c=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*c,o*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let c=0;c!==s;c++){let d=n[c];if(typeof d=="number"&&isNaN(d)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,c,d),t=!1;break}if(o!==null&&o>d){console.error("THREE.KeyframeTrack: Out of order keys.",this,c,d,o),t=!1;break}o=d}if(i!==void 0&&Do(i))for(let c=0,d=i.length;c!==d;++c){let l=i[c];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,c,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Nn,s=t.length-1,o=1;for(let c=1;c<s;++c){let d=!1,l=t[c],a=t[c+1];if(l!==a&&(c!==1||l!==t[0]))if(i)d=!0;else{let r=c*n,h=r-n,u=r+n;for(let f=0;f!==n;++f){let p=e[r+f];if(p!==e[h+f]||p!==e[u+f]){d=!0;break}}}if(d){if(c!==o){t[o]=t[c];let r=c*n,h=o*n;for(let u=0;u!==n;++u)e[h+u]=e[r+u]}++o}}if(s>0){t[o]=t[s];for(let c=s*n,d=o*n,l=0;l!==n;++l)e[d+l]=e[c+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Wt.prototype.TimeBufferType=Float32Array;Wt.prototype.ValueBufferType=Float32Array;Wt.prototype.DefaultInterpolation=ii;var ve=class extends Wt{constructor(t,e,n){super(t,e,n)}};ve.prototype.ValueTypeName="bool";ve.prototype.ValueBufferType=Array;ve.prototype.DefaultInterpolation=Tn;ve.prototype.InterpolantFactoryMethodLinear=void 0;ve.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends Wt{};pi.prototype.ValueTypeName="color";var mi=class extends Wt{};mi.prototype.ValueTypeName="number";var gi=class extends He{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,d=(n-e)/(i-e),l=t*c;for(let a=l+c;l!==a;l+=4)ce.slerpFlat(s,0,o,l-c,o,l,d);return s}},Cn=class extends Wt{InterpolantFactoryMethodLinear(t){return new gi(this.times,this.values,this.getValueSize(),t)}};Cn.prototype.ValueTypeName="quaternion";Cn.prototype.InterpolantFactoryMethodSmooth=void 0;var xe=class extends Wt{constructor(t,e,n){super(t,e,n)}};xe.prototype.ValueTypeName="string";xe.prototype.ValueBufferType=Array;xe.prototype.DefaultInterpolation=Tn;xe.prototype.InterpolantFactoryMethodLinear=void 0;xe.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends Wt{};_i.prototype.ValueTypeName="vector";var vi=class{constructor(t,e,n){let i=this,s=!1,o=0,c=0,d,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(a){c++,s===!1&&i.onStart!==void 0&&i.onStart(a,o,c),s=!0},this.itemEnd=function(a){o++,i.onProgress!==void 0&&i.onProgress(a,o,c),o===c&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(a){i.onError!==void 0&&i.onError(a)},this.resolveURL=function(a){return d?d(a):a},this.setURLModifier=function(a){return d=a,this},this.addHandler=function(a,r){return l.push(a,r),this},this.removeHandler=function(a){let r=l.indexOf(a);return r!==-1&&l.splice(r,2),this},this.getHandler=function(a){for(let r=0,h=l.length;r<h;r+=2){let u=l[r],f=l[r+1];if(u.global&&(u.lastIndex=0),u.test(a))return f}return null}}},Uo=new vi,xi=class{constructor(t){this.manager=t!==void 0?t:Uo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var wi="\\[\\]\\.:\\/",No=new RegExp("["+wi+"]","g"),Ei="[^"+wi+"]",ko="[^"+wi.replace("\\.","")+"]",Fo=/((?:WC+[\/:])*)/.source.replace("WC",Ei),Oo=/(WCOD+)?/.source.replace("WCOD",ko),Bo=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ei),zo=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ei),Ho=new RegExp("^"+Fo+Oo+Bo+zo+"$"),Vo=["material","materials","bones","map"],yi=class{constructor(t,e,n){let i=n||vt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},vt=class _{constructor(t,e,n){this.path=e,this.parsedPath=n||_.parseTrackName(e),this.node=_.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new _.Composite(t,e,n):new _(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(No,"")}static parseTrackName(t){let e=Ho.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Vo.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let c=s[o];if(c.name===e||c.uuid===e)return c;let d=n(c.children);if(d)return d}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=_.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let a=0;a<t.length;a++)if(t[a].name===l){l=a;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?c=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}d=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(d=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=yi;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var el=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ps}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ps);var nl={2026:{mass:800,cgH:.28,frontW:.45,izz:1150,powerICE:4e5,powerERS:35e4,ersFadeFrom:290/3.6,ersFadeTo:345/3.6,rpmIdle:4200,rpmMax:12e3,rpmLimit:12400,rpmLaunch:8500,cyl:6,gearsKmh:[98,132,166,200,236,272,310,352],shiftTime:.035,claZ:4.3,cdaZ:1.26,claX:2.7,cdaX:.82,aeroFront:.4,mu:1.95,brakeTq:9e3,brakeFront:.56,engBrake:.14,turboLag:.06,mode:"active",steerLock:.36,lineGrip:.78},2010:{mass:620,cgH:.28,frontW:.46,izz:1050,powerICE:56e4,powerERS:0,ersFadeFrom:999,ersFadeTo:1e3,rpmIdle:5e3,rpmMax:18e3,rpmLimit:18300,rpmLaunch:11500,cyl:8,gearsKmh:[118,157,194,229,261,291,321],shiftTime:.03,claZ:4.1,cdaZ:1.22,claX:4.1,cdaX:1.22,aeroFront:.41,mu:1.95,brakeTq:9e3,brakeFront:.57,engBrake:.14,turboLag:.02,mode:"none",steerLock:.36,lineGrip:.78},2006:{mass:605,cgH:.29,frontW:.46,izz:1020,powerICE:565e3,powerERS:0,ersFadeFrom:999,ersFadeTo:1e3,rpmIdle:5e3,rpmMax:19e3,rpmLimit:19300,rpmLaunch:12e3,cyl:8,gearsKmh:[116,155,191,226,258,288,318],shiftTime:.035,claZ:3.8,cdaZ:1.2,claX:3.8,cdaX:1.2,aeroFront:.41,mu:1.8,brakeTq:8800,brakeFront:.58,engBrake:.14,turboLag:.02,mode:"none",steerLock:.37,lineGrip:.75}};var Ts=22;function Go(_){return function(){_|=0,_=_+1831565813|0;let t=Math.imul(_^_>>>15,1|_);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function z(_,t,e=0){let n=Math.imul(_|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,2147483647);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}var Wo=.5*(Math.sqrt(3)-1),nn=(3-Math.sqrt(3))/6,Ti=new Int8Array([1,-1,1,-1,1,-1,0,0]),Ai=new Int8Array([1,1,-1,-1,0,0,1,-1]),Ve=class{constructor(t){let e=Go(t*9973+17),n=new Uint8Array(256);for(let i=0;i<256;i++)n[i]=i;for(let i=255;i>0;i--){let s=e()*(i+1)|0,o=n[i];n[i]=n[s],n[s]=o}this.perm=new Uint8Array(512);for(let i=0;i<512;i++)this.perm[i]=n[i&255]}n2(t,e){let n=this.perm,i=(t+e)*Wo,s=Math.floor(t+i),o=Math.floor(e+i),c=(s+o)*nn,d=t-(s-c),l=e-(o-c),a=d>l?1:0,r=d>l?0:1,h=d-a+nn,u=l-r+nn,f=d-1+2*nn,p=l-1+2*nn,m=s&255,g=o&255,v=0,x,y;return x=.5-d*d-l*l,x>0&&(y=n[m+n[g]]&7,x*=x,v+=x*x*(Ti[y]*d+Ai[y]*l)),x=.5-h*h-u*u,x>0&&(y=n[m+a+n[g+r]]&7,x*=x,v+=x*x*(Ti[y]*h+Ai[y]*u)),x=.5-f*f-p*p,x>0&&(y=n[m+1+n[g+1]]&7,x*=x,v+=x*x*(Ti[y]*f+Ai[y]*p)),70*v}fbm(t,e,n=4,i=2,s=.5){let o=1,c=1,d=0,l=0;for(let a=0;a<n;a++)d+=o*this.n2(t*c,e*c),l+=o,o*=s,c*=i;return d/l}ridge(t,e,n=4){let i=1,s=1,o=0,c=0;for(let d=0;d<n;d++){let l=1-Math.abs(this.n2(t*s,e*s));o+=i*l*l,c+=i,i*=.5,s*=2}return o/c}},J=(_,t,e)=>{let n=Math.min(1,Math.max(0,(e-_)/(t-_)));return n*n*(3-2*n)},Nt=(_,t,e)=>_+(t-_)*e,At=(_,t,e)=>_<t?t:_>e?e:_;var ye={uFogSun:{value:new T(0,1,0)},uFogSunCol:{value:new lt(16777215)},uFogBase:{value:60},uCaus:{value:0},uCausT:{value:0},uCausTop:{value:0}},In=at;In.fog_pars_vertex=`#ifdef USE_FOG
varying float vFogDepth;
varying vec3 vFogW;
#endif`;In.fog_vertex=`#ifdef USE_FOG
vFogDepth = - mvPosition.z;
vFogW = (modelMatrix * vec4(transformed, 1.0)).xyz;
#endif`;In.fog_pars_fragment=`#ifdef USE_FOG
  uniform vec3 fogColor; varying float vFogDepth; varying vec3 vFogW;
  #ifdef FOG_EXP2
    uniform float fogDensity;
  #else
    uniform float fogNear; uniform float fogFar;
  #endif
  uniform vec3 uFogSun; uniform vec3 uFogSunCol; uniform float uFogBase;
  uniform float uCaus, uCausT, uCausTop;
  // underwater caustics: bright wandering light net on everything below the surface
  float causNet(vec2 p) {
    vec2 q = p; float v = 0.0;
    for (int i = 0; i < 3; i++) { q = vec2(q.x + sin(q.y * 1.3 + uCausT * 0.9), q.y + cos(q.x * 1.1 - uCausT * 0.7)); v += abs(sin(q.x) * sin(q.y)); }
    return pow(clamp(1.0 - v / 3.0, 0.0, 1.0), 5.0);
  }
#endif`;In.fog_fragment=`#ifdef USE_FOG
  if (uCaus > 0.0) {
    float cd = clamp((uCausTop - vFogW.y) / 60.0, 0.0, 1.0);
    gl_FragColor.rgb *= 1.0 + uCaus * (1.0 - cd * 0.6) * (causNet(vFogW.xz * 0.22) * 2.2 + causNet(vFogW.xz * 0.5 + 3.1) * 0.8);
  }
  vec3 fv = vFogW - cameraPosition; float fd = length(fv); vec3 fdir = fv / max(fd, 1e-3);
  #ifdef FOG_EXP2
    float fogF = 1.0 - exp(-pow(fd * fogDensity, 1.5));
  #else
    float fogF = smoothstep(fogNear, fogFar, fd);
  #endif
  float hgt = clamp((vFogW.y - uFogBase) / 120.0, 0.0, 1.0);
  fogF *= mix(1.0, 0.55, hgt);
  float sunAmt = pow(max(dot(fdir, normalize(uFogSun + vec3(0.0, 1e-4, 0.0))), 0.0), 5.0);
  vec3 fc = fogColor + uFogSunCol * sunAmt * 0.55;
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fc, clamp(fogF, 0.0, 1.0));
#endif`;function Ln(_,t){let e=_.onBeforeCompile;return _.onBeforeCompile=(n,i)=>{t?t(n,i):e&&e.call(_,n,i),n.uniforms.uFogSun=ye.uFogSun,n.uniforms.uFogSunCol=ye.uFogSunCol,n.uniforms.uFogBase=ye.uFogBase,n.uniforms.uCaus=ye.uCaus,n.uniforms.uCausT=ye.uCausT,n.uniforms.uCausTop=ye.uCausTop},_}var yl={zen:{value:new lt},hor:{value:new lt},sunDir:{value:new T(0,1,0)},sunCol:{value:new lt},cover:{value:.4},time:{value:0},night:{value:0},camPos:{value:new T}};var bl={uniforms:{tDiffuse:{value:null},tDepth:{value:null},sunPos:{value:new bt(.5,.5)},sunVis:{value:0},sunCol:{value:new lt},sat:{value:1.1},sharp:{value:.35},aoAmt:{value:.75},rays:{value:.38},aspect:{value:1.7},cNear:{value:.1},cFar:{value:3e3},flare:{value:.55},shadowTint:{value:new lt(.93,.97,1.06)},hiTint:{value:new lt(1.05,1,.94)},aoOn:{value:0},tanHalf:{value:new bt(1,1)},px:{value:new bt(.001,.001)},aoTint:{value:new lt(.2,.24,.34)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`#include <packing>
    uniform sampler2D tDiffuse, tDepth; uniform vec2 sunPos; uniform float sunVis, sat, sharp, aoAmt, rays, aspect, cNear, cFar, flare, aoOn;
    uniform vec3 sunCol, shadowTint, hiTint, aoTint; uniform vec2 tanHalf, px; varying vec2 vUv;
    vec3 viewPos(vec2 uv) {
      float vz = perspectiveDepthToViewZ(texture2D(tDepth, uv).x, cNear, cFar);
      return vec3((uv * 2.0 - 1.0) * tanHalf * -vz, vz);
    }
    // screen-space ambient occlusion from the depth buffer (block corners, under trees, around the car)
    float ssao(vec2 uv) {
      vec3 P = viewPos(uv);
      float dist = -P.z;
      if (dist > 160.0) return 1.0;
      vec3 Pr = viewPos(uv + vec2(px.x, 0.0)), Pl = viewPos(uv - vec2(px.x, 0.0));
      vec3 Pu = viewPos(uv + vec2(0.0, px.y)), Pd = viewPos(uv - vec2(0.0, px.y));
      vec3 dx = abs(Pr.z - P.z) < abs(P.z - Pl.z) ? Pr - P : P - Pl;
      vec3 dy = abs(Pu.z - P.z) < abs(P.z - Pd.z) ? Pu - P : P - Pd;
      vec3 N = normalize(cross(dx, dy));
      if (dot(N, P) > 0.0) N = -N;
      vec3 T = normalize(abs(N.y) < 0.9 ? cross(N, vec3(0.0, 1.0, 0.0)) : cross(N, vec3(1.0, 0.0, 0.0)));
      vec3 B = cross(N, T);
      float rad = mix(0.55, 1.6, smoothstep(4.0, 60.0, dist));
      float jit = fract(sin(dot(uv * 1000.0, vec2(12.9898, 78.233))) * 43758.5453) * 6.2831;
      float occ = 0.0;
      const int K = 8;
      for (int i = 0; i < K; i++) {
        float fi = float(i);
        float a = fi * 2.39996 + jit;
        float r = sqrt((fi + 0.5) / float(K));
        float h = sqrt(1.0 - r * r);
        vec3 dir = T * (cos(a) * r) + B * (sin(a) * r) + N * h;
        float s = mix(0.25, 1.0, fract(fi * 0.618 + jit));
        vec3 S = P + dir * rad * s + N * 0.03;
        vec2 suv = (S.xy / (-S.z * tanHalf)) * 0.5 + 0.5;
        if (suv.x < 0.0 || suv.y < 0.0 || suv.x > 1.0 || suv.y > 1.0) continue;
        float sz = viewPos(suv).z;
        float range = smoothstep(0.0, 1.0, rad / max(abs(P.z - sz), 1e-3));
        occ += (sz >= S.z + 0.02 * dist * 0.02 + 0.015 ? 1.0 : 0.0) * range;
      }
      float ao = 1.0 - occ / float(K);
      return mix(1.0, ao, 1.0 - smoothstep(70.0, 160.0, dist));
    }
    float skyMask(vec2 uv) {
      float d = texture2D(tDepth, uv).x;
      float vz = -perspectiveDepthToViewZ(d, cNear, cFar);
      return smoothstep(1200.0, 2400.0, vz);
    }
    float h12(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec3 col = texture2D(tDiffuse, vUv).rgb;
      // light sharpening (unsharp mask), stronger on low-contrast detail, so block edges and
      // texture detail read crisply without halos
      {
        vec3 nb = texture2D(tDiffuse, vUv + vec2(px.x, 0.0)).rgb + texture2D(tDiffuse, vUv - vec2(px.x, 0.0)).rgb
                + texture2D(tDiffuse, vUv + vec2(0.0, px.y)).rgb + texture2D(tDiffuse, vUv - vec2(0.0, px.y)).rgb;
        vec3 d = col - nb * 0.25;
        col = max(col + clamp(d, -0.08, 0.08) * sharp * 2.0, 0.0);
      }
      if (aoOn > 0.5) {
        float ao = ssao(vUv);
        ao = mix(1.0, pow(clamp(ao, 0.0, 1.0), 1.3), aoAmt);
        col *= mix(aoTint, vec3(1.0), ao) * 0.15 + ao * 0.85;
      }
      if (sunVis > 0.001) {
        // god rays: march toward the sun through the depth buffer, only sky lets light through
        const int N = 20;
        vec2 dv = (sunPos - vUv) / float(N);
        float jit = h12(vUv * 913.7);
        vec2 uv = vUv + dv * jit;
        float acc = 0.0, w = 1.0;
        for (int i = 0; i < N; i++) {
          vec2 suv = clamp(uv, 0.001, 0.999);
          float sky = skyMask(suv);
          vec2 q = (uv - sunPos) * vec2(aspect, 1.0);
          acc += sky * w * exp(-length(q) * 3.2);
          w *= 0.96;
          uv += dv;
        }
        float shafts = acc / float(N);
        vec2 qd = (vUv - sunPos) * vec2(aspect, 1.0);
        float near = exp(-length(qd) * 1.6);
        col += sunCol * shafts * rays * sunVis * (0.35 + 0.9 * near);
        // lens flare ghosts along the line through the screen centre, gated by sun visibility
        float vis = skyMask(clamp(sunPos, 0.001, 0.999));
        vec2 axis = vec2(0.5) - sunPos;
        float fl = 0.0;
        for (int k = 1; k <= 4; k++) {
          vec2 c = sunPos + axis * (0.45 * float(k));
          float r = 0.025 + 0.02 * float(k);
          float d = length((vUv - c) * vec2(aspect, 1.0));
          fl += (1.0 - smoothstep(r * 0.6, r, d)) * (0.12 / float(k));
        }
        float halo = smoothstep(0.03, 0.0, abs(length((vUv - sunPos) * vec2(aspect, 1.0)) - 0.32)) * 0.05;
        col += sunCol * (fl + halo) * vis * sunVis * flare;
      }
      // split toning: cool shadows, warm highlights, then saturation & subtle filmic contrast
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col *= mix(shadowTint, hiTint, smoothstep(0.05, 0.9, l));
      l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = max(mix(vec3(l), col, sat), 0.0);
      vec2 v = (vUv - 0.5) * vec2(aspect * 0.75, 1.0);
      col *= mix(0.72, 1.0, smoothstep(0.96, 0.28, length(v)));
      gl_FragColor = vec4(col, 1.0);
    }`};var Pn={low:{key:"low",sparks:.35,smoke:.35,skids:.4,weather:.25},medium:{key:"medium",sparks:.6,smoke:.6,skids:.65,weather:.5},high:{key:"high",sparks:.85,smoke:.85,skids:.85,weather:.78},ultra:{key:"ultra",sparks:1,smoke:1,skids:1,weather:1}},Ml=[Pn.low,Pn.medium,Pn.high,Pn.ultra];var be=(_,t,e)=>t+64<<16|e+128<<8|_+128;var qo={desert:.72,jungle:.75,taiga:.68,nether:.8,arctic:.76,shore:.78,plains:.58,darkforest:.68,cherry:.72,peaks:.72,ocean:.82,badlands:.72,meadow:.62,deepdark:.82};function As(_,t,e){let n=_.B,i=_.A,s=_.structGrid,o=n.seed+77;if(z(t,e,o)>(qo[_.st]??.55))return null;let c=Math.floor(t*s+s*.15+z(t,e,o+1)*s*.7),d=Math.floor(e*s+s*.15+z(t,e,o+2)*s*.7),l=_.column(c,d),a=_.st==="deepdark"?30:36;if(l.d<a||l.smooth)return null;let r=z(t,e,o+3),h=z(t,e,o+4)<.5?0:1,u=null;switch(_.st){case"desert":l.band?u=r<.5?"sandstone_arch":"boulder":u=r<.24?"pyramid":r<.44?"desert_oasis":r<.62?"sandstone_arch":r<.76?"well":r<.9?"fossil":"boulder";break;case"jungle":u=l.fluid?null:r<.28?"temple":r<.58?"bamboo_grove":r<.84?"mossy_arch":"boulder";break;case"taiga":u=l.fluid?null:l.top===i.snow||r<.34?"rock_spire":r<.6?"stone_ruin":r<.82?"fallen_giant":"boulder";break;case"nether":l.fluid===2?u=r<.34?"bridge":r<.72?"lavaspire":"obsidian_spire":u=r<.36?"lavaspire":r<.64?"obsidian_spire":r<.88?"basalt_cluster":"bridge";break;case"shore":l.fluid===1?u=l.h<_.water-2?r<.34?"sailboat":r<.54?"buoy":r<.76?"sea_stack":r<.9?"reef":"shipwreck":r<.5?"sea_stack":"buoy":u=r<.34?"lighthouse":r<.72?"rock_spire":"boulder";break;case"ocean":u=r<.34?"reef":r<.58?"prismarine_arch":r<.74?"ruins":r<.88?"shipwreck":"monument";break;case"darkforest":u=l.fluid?null:r<.42?"shroom_grove":r<.68?"stone_ruin":r<.88?"mossy_arch":"boulder";break;case"cherry":u=l.fluid?null:r<.38?"torii_shrine":r<.72?"cherry_pond":r<.9?"mossy_arch":"boulder";break;case"meadow":u=l.fluid?null:r<.32?"windmill":r<.6?"stone_ruin":r<.82?"mossy_arch":"boulder";break;case"plains":u=l.fluid?null:r<.38?"windmill":r<.66?"stone_ruin":r<.86?"fallen_giant":"boulder";break;case"peaks":u=l.fluid?null:r<.42?"glacial_ridge":r<.72?"rock_spire":r<.92?"ice_arch":"boulder";break;case"badlands":u=l.fluid?null:r<.42?"hoodoo":r<.72?"mesa_arch":r<.88?"fossil":"boulder";break;case"arctic":u=l.top===i.ice?r<.52?"iceberg":r<.88?"ice_arch":null:r<.34?"ice_arch":r<.58?"iceberg":r<.84?"igloo":"boulder";break;case"deepdark":{(typeof _.isAncientSector=="function"?_.isAncientSector(l.s):r<.5)?u=r<.44?"ancient_portal":r<.82?"sculk_shrine":"amethyst_geode":u=r<.56?"dripstone_cluster":r<.84?"amethyst_geode":"sculk_shrine";break}}if(!u||(u==="pyramid"||u==="temple"||u==="monument"||u==="bridge"||u==="lighthouse"||u==="windmill"||u==="desert_oasis")&&l.d<46)return null;if(u==="bridge")for(let p of[-42,42]){let m=h?c:c+p,g=h?d+p:d;if(_.track.near(m,g,!1).d<40)return null}let f=Math.floor(u==="sailboat"||u==="buoy"?_.water:l.h);return{type:u,x:c,z:d,y:f,r,dir:h,key:t+","+e}}function Rs(_,t){let e=_.A,n=new Map,i=(l,a,r,h)=>{l<-127||l>127||r<-127||r>127||a<-63||a>190||n.set(be(l,a,r),h)},s=(l,a,r)=>n.delete(be(l,a,r)),o=(l,a,r,h,u,f,p)=>{let m=typeof p=="function";for(let g=a;g<=u;g++)for(let v=l;v<=h;v++)for(let x=r;x<=f;x++)i(v,g,x,m?p(v,g,x):p)},c=(l,a,r)=>z(t.x+l*7+r*3,t.z+a*13+r*5,31),d=(l,a)=>t.dir?[a,l]:[l,a];switch(t.type){case"pyramid":{o(-12,-6,-12,12,-1,12,e.sandstone);for(let a=0;a<=12;a++){let r=12-a,h=a===4||a===8?e.desert_stone_brick:a===12?e.tc_orange:e.sandstone_block;o(-r,a,-r,r,a,r,h)}for(let a=0;a<4;a++)for(let r=-1;r<=1;r++)for(let h=0;h<4;h++){let[u,f]=d(r,-12+h);s(u,a,f)}for(let[a,r]of[[-12,-12],[12,-12],[-12,12],[12,12]])o(a-1,0,r-1,a+1,6,r+1,(h,u)=>u===6?e.tc_orange:u===4?e.desert_stone_brick:e.desert_sandstone);break}case"well":o(-3,-3,-3,3,0,3,e.sandstone),o(-2,1,-2,2,1,2,e.sandstone_block),s(0,1,0),s(0,0,0),i(0,0,0,e.water);for(let[l,a]of[[-2,-2],[2,-2],[-2,2],[2,2]])o(l,2,a,l,4,a,e.sandstone);o(-2,5,-2,2,5,2,e.sandstone_block);break;case"temple":{let l=[[8,5],[6,4],[4,4]],a=0;o(-9,-6,-9,9,-1,9,e.mossycobble);for(let[r,h]of l)o(-r,a,-r,r,a+h-1,r,(u,f,p)=>c(u,p,f)<.5?e.mossycobble:e.cobble),a+=h;for(let r=0;r<3;r++)for(let h=-1;h<=1;h++){let[u,f]=d(h,-8);s(u,r,f);let[p,m]=d(h,-7);s(p,r,m)}for(let r=0;r<32;r++){let h=Math.floor(c(r,1,2)*4),u=Math.floor(c(r,2,3)*15)-7,f=2+Math.floor(c(r,3,4)*6),[p,m]=h===0?[u,-9]:h===1?[u,9]:h===2?[-9,u]:[9,u];for(let g=0;g<f;g++)i(p,5-g,m,e.vine)}o(-1,a,-1,1,a+1,1,e.mossycobble),i(0,a+2,0,e.shroomlight);break}case"shipwreck":{let l=9+Math.floor(t.r*5);for(let a=-l;a<=l;a++){let r=a>l-4?Math.max(0,2-(a-(l-4))):2;if(!(c(a,0,1)<.12))for(let h=-r;h<=r;h++){let[u,f]=d(a,h),p=Math.abs(h)===r;i(u,0,f,e.planks),(p||a===-l)&&(i(u,1,f,e.planks),a<l-6&&c(a,h,2)>.35&&i(u,2,f,e.pine_planks))}}for(let a=1;a<6;a++){let[r,h]=d(-2,0);i(r,a,h,e.tree)}{let[a,r]=d(-l+2,0);o(a-1,1,r-1,a+1,2,r+1,e.pine_planks)}break}case"ruins":{let l=3+Math.floor(t.r*2);for(let a=-l;a<=l;a++)for(let r=-l;r<=l;r++)if(i(a,0,r,c(a,r,3)<.5?e.prismarine:e.stone_brick),Math.abs(a)===l||Math.abs(r)===l){let h=1+Math.floor(c(a,r,4)*4);for(let u=1;u<=h;u++)i(a,u,r,c(a,u,r)<.35?e.mossycobble:e.stone_brick)}break}case"monument":{for(let a=0;a<=9;a++){let r=14-a;for(let h=-r;h<=r;h++)for(let u=-r;u<=r;u++)a>0&&Math.max(Math.abs(h),Math.abs(u))<r-1||i(h,a,u,a%3===2?e.dark_prismarine:e.prismarine)}for(let[a,r]of[[-13,-13],[13,-13],[-13,13],[13,13]])o(a-1,0,r-1,a+1,12,r+1,(h,u)=>u>10?e.glowstone:e.dark_prismarine);o(-3,9,-3,3,13,3,(a,r,h)=>Math.abs(a)===3||Math.abs(h)===3?e.prismarine:e.glowstone);break}case"boulder":{let l=2.2+t.r*2.8;for(let a=-2;a<=l;a++)for(let r=-5;r<=5;r++)for(let h=-5;h<=5;h++){if(r*r+h*h+(a*1.3)**2>l*l+c(r,h,a)*3)continue;let u=_.st,f=c(r,a,h),p=u==="desert"?f<.5?e.sandstone:e.desert_stone:u==="badlands"?f<.5?e.tc_orange:e.tc_red:u==="arctic"||u==="peaks"?a>=l-1?e.snow:f<.5?e.stone:e.cobble:u==="ocean"||u==="shore"?f<.4?e.mossycobble:e.stone:f<.55?e.mossycobble:e.cobble;i(r,a,h,p)}break}case"rock_spire":{let l=10+Math.floor(t.r*14),a=3.2+t.r*2.2,r=_.st==="peaks"||_.st==="arctic";for(let h=-3;h<=l;h++){let u=Math.max(0,1-h/(l+1)),f=a*Math.pow(u,.72),p=Math.ceil(f+2);for(let m=-p;m<=p;m++)for(let g=-p;g<=p;g++){let v=c(m,g,h>>1)*1.4;if(m*m+g*g>(f+v)*(f+v))continue;let x=c(m,h,g),y=r&&h>=l-2?e.snow:x<.25?e.cobble:x<.45&&_.st!=="peaks"?e.mossycobble:e.stone;i(m,h,g,y)}}break}case"sea_stack":{let l=9+Math.floor(t.r*11),a=3.5+t.r*2.5;for(let r=-6;r<=l;r++){let h=1-Math.max(0,r)/(l+3),u=a*(.45+.55*h),f=Math.ceil(u+2);for(let p=-f;p<=f;p++)for(let m=-f;m<=f;m++)p*p+m*m>(u+c(p,m,r)*1.2)**2||i(p,r,m,r===l?e.grass:r<1?e.mossycobble:c(p,r,m)<.25?e.cobble:e.stone)}break}case"mossy_arch":{let l=5+Math.floor(t.r*3),a=6+Math.floor(t.r*4),r=_.st==="cherry",h=_.st==="jungle";for(let u=-l;u<=l;u++){let f=Math.round(a*Math.cos(u/(l+1)*(Math.PI*.5))),p=Math.abs(u)>=l-1,m=p?-3:Math.max(f-2,2);for(let g=m;g<=f;g++)for(let v=-1;v<=1;v++){if(Math.abs(v)===1&&c(u,g,v)<.35)continue;let[x,y]=d(u,v),b=c(u,g,v+5),C=g===f&&b<.45?r?e.moss:e.grass:b<.5?e.mossycobble:e.stone;i(x,g,y,C)}if(!p&&(h||r)&&c(u,2,9)<.45){let[g,v]=d(u,c(u,3,9)<.5?-1:1),x=2+Math.floor(c(u,4,9)*4);for(let y=1;y<=x;y++)i(g,f-2-y,v,r?e.cherry_leaves:e.vine)}}break}case"fallen_giant":{let l=7+Math.floor(t.r*5),a=_.st==="taiga"?e.pine:_.st==="darkforest"?e.darkoak:e.tree;for(let r=-l;r<=l;r++)for(let h=-1;h<=1;h++)for(let u=0;u<=1;u++){if(Math.abs(h)===1&&u===1&&c(r,h,u)<.4)continue;let[f,p]=d(r,h);i(f,u,p,u===1&&c(r,h,7)<.3?e.moss:a)}break}case"cherry_pond":{for(let a=-5;a<=5;a++)for(let r=-5;r<=5;r++){let h=a*a+r*r;if(h<=10)i(a,-1,r,e.clay),i(a,0,r,e.water);else if(h<=22){let u=c(a,r,2);i(a,0,r,u<.45?e.mossycobble:u<.75?e.stone:e.moss),u<.28&&i(a,1,r,u<.14?e.mossycobble:e.cherry_leaves)}}i(3,1,0,e.cobble),i(3,2,0,e.shroomlight),i(3,3,0,e.cherry_leaves);break}case"shroom_grove":{let l=[[0,0,7,!0],[4,2,5,!1],[-3,-2,6,!0]];for(let a=0;a<l.length;a++){let[r,h,u,f]=l[a],p=u+Math.floor(c(a,1,3)*3);for(let g=-1;g<p;g++)i(r,g,h,e.mush_stem);let m=f?2:3;for(let g=-m;g<=m;g++)for(let v=-m;v<=m;v++)g*g+v*v>m*m+1||(i(r+g,p,h+v,f?e.mush_red:e.mush_brown),f&&(Math.abs(g)===m||Math.abs(v)===m)&&i(r+g,p-1,h+v,e.mush_red))}break}case"hoodoo":{let l=12+Math.floor(t.r*10),a=[e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_orange,e.tc_brown,e.tc_red];for(let r=-3;r<=l;r++){let h=r>l*.4&&r<l*.78?1.4:r>=l*.78?2.8:2.6*(1-r/(l*1.8)),u=Math.ceil(h+1),f=a[(Math.floor(r/2)%a.length+a.length)%a.length];for(let p=-u;p<=u;p++)for(let m=-u;m<=u;m++)p*p+m*m>(h+c(p,m,r>>1)*.7)**2||i(p,r,m,f)}break}case"ice_arch":{let l=5+Math.floor(t.r*3),a=8+Math.floor(t.r*5);for(let r=-l;r<=l;r++){let h=Math.round(a*Math.cos(r/(l+1)*(Math.PI*.5))),f=Math.abs(r)>=l-1?-3:Math.max(h-2,3);for(let p=f;p<=h+1;p++)for(let m=-1;m<=1;m++){if(Math.abs(m)===1&&c(r,p,m)<.4)continue;let[g,v]=d(r,m);i(g,p,v,p>h?e.snow:c(r,p,m)<.35?e.blue_ice:e.packed_ice)}}break}case"basalt_cluster":{for(let l=0;l<9;l++){let a=Math.round((c(l,1,7)-.5)*9),r=Math.round((c(l,2,7)-.5)*9),h=5+Math.floor(c(l,3,7)*14),u=c(l,4,7)<.45?1:0;for(let f=-3;f<=h;f++)for(let p=-u;p<=u;p++)for(let m=-u;m<=u;m++)Math.abs(p)+Math.abs(m)>u||i(a+p,f,r+m,f===h?e.basalt_top:c(a+p,f,r+m)<.08?e.shroomlight:e.basalt)}i(0,1,0,e.glowstone);break}case"fossil":{let l=4+Math.floor(t.r*4);for(let a=-l;a<=l;a++){let[r,h]=d(a,0);i(r,0,h,e.silver_sand)}for(let a=-l+1;a<l;a+=2)for(let r=-3;r<=3;r++){let h=3-Math.round(Math.abs(r)*.9),[u,f]=d(a,r);i(u,h,f,e.silver_sand)}break}case"reef":{let l=[e.coral_pink,e.coral_yellow,e.coral_blue,e.coral_purple];for(let a=0;a<6;a++){let r=Math.round((c(a,1,9)-.5)*16),h=Math.round((c(a,2,9)-.5)*16),u=2+c(a,3,9)*2.5,f=l[Math.floor(c(a,4,9)*4)];for(let p=-1;p<=u;p++)for(let m=-5;m<=5;m++)for(let g=-5;g<=5;g++)m*m+g*g+(p*1.4)**2>u*u+c(m+r,g+h,p)*2.5||i(r+m,p,h+g,c(m,p,g+a)<.2?l[a+1&3]:f);for(let p=0;p<3;p++){let m=r+Math.round((c(a,p,11)-.5)*4),g=h+Math.round((c(p,a,12)-.5)*4),v=2+Math.floor(c(a,p,13)*4);for(let x=0;x<v;x++)i(m,Math.floor(u)+x,g,f)}}break}case"igloo":{o(-5,-3,-5,5,-1,5,e.snow);for(let a=0;a<=5;a++)for(let r=-5;r<=5;r++)for(let h=-5;h<=5;h++)r*r+h*h+(a*1.05)**2<=4.5*4.5&&i(r,a,h,e.snow);for(let a=-7;a<=-4;a++)for(let r=-1;r<=1;r++)for(let h=0;h<=2;h++){let[u,f]=d(r,a);i(u,h,f,e.snow)}for(let a=-7;a<=-3;a++)for(let r=0;r<=1;r++){let[h,u]=d(0,a);s(h,r,u)}i(0,6,0,e.packed_ice);break}case"iceberg":{let l=5+t.r*5,a=7+t.r*12;for(let r=-4;r<=a;r++){let h=l*(1-Math.max(0,r)/(a+2))**.8;for(let u=-12;u<=12;u++)for(let f=-12;f<=12;f++){let p=c(u,f,0)*1.6;u*u+f*f>(h+p)*(h+p)||i(u,r,f,r>=a-1?e.snow:c(u,r,f)<.22?e.blue_ice:e.packed_ice)}}break}case"bridge":{let l=_.lava+7-t.y,a=40;for(let r=-a;r<=a;r++){for(let h=-2;h<=2;h++){let[u,f]=d(h,r);i(u,l,f,e.nether_brick)}if(r%2===0)for(let h of[-2,2]){let[u,f]=d(h,r);i(u,l+1,f,e.nether_brick)}if((r%12+12)%12===0){let[h,u]=d(0,r),f=Math.floor(_.column(t.x+h,t.z+u).h)-t.y;for(let p=Math.max(-40,f-2);p<l;p++)for(let m=-1;m<=1;m++){let[g,v]=d(m,r);i(g,p,v,e.nether_brick)}}}break}case"lavaspire":{let l=24+Math.floor(t.r*22);for(let m=-2;m<l;m++){let g=Math.max(0,Math.round((1-m/l)*4.2));for(let v=-g;v<=g;v++)for(let x=-g;x<=g;x++)v*v+x*x<=g*g+.5&&i(v,m,x,c(v,x,m)<.1?e.glowstone:e.netherrack)}for(let m=-1;m<=1;m++)for(let g=-1;g<=1;g++)i(m,l,g,e.glowstone);let a=Math.floor(l*.75),r=Math.round((1-a/l)*4.2)+1,[h,u]=d(0,r);for(let m=a;m>=-1;m--)i(h,m,u,e.lava);let[f,p]=d(0,r+1);for(let m=-2;m<=2;m++)for(let g=-2;g<=2;g++)i(f+m,-1,p+g,e.lava);break}case"ancient_portal":{o(-10,-4,-3,10,0,3,(r,h,u)=>{let f=c(r,u,h);return f<.22?e.warped_nylium:f<.45?e.dark_prismarine:f<.72?e.basalt:e.obsidian});for(let r=1;r<=16;r++)for(let h of[-8,8])for(let u=-1;u<=1;u++)for(let f=-2;f<=2;f++){let[p,m]=d(h+u,f),g=Math.abs(f)===2&&r%4===0;i(p,r,m,g?e.dark_prismarine:r%3===0?e.stone_brick:e.obsidian)}for(let r=-10;r<=10;r++){let h=16+(Math.abs(r)>6?3:Math.abs(r)<3?2:0);for(let u=15;u<=h;u++)for(let f=-2;f<=2;f++){if(Math.abs(f)===2&&u===h)continue;let[p,m]=d(r,f);i(p,u,m,u===h?e.basalt_top:c(r,u,f)<.2?e.dark_prismarine:e.obsidian)}}for(let r of[-6,6]){let[h,u]=d(r,-2);i(h,1,u,e.basalt),i(h,2,u,e.basalt),i(h,3,u,e.blue_ice),i(h,4,u,e.obsidian);let[f,p]=d(r,2);i(f,1,p,e.basalt),i(f,2,p,e.basalt),i(f,3,p,e.blue_ice),i(f,4,p,e.obsidian)}for(let r=0;r<28;r++){let h=Math.round((c(r,1,5)-.5)*20),u=Math.round((c(r,2,5)-.5)*8),[f,p]=d(h,u);i(f,1,p,c(r,3,5)<.55?e.warped_wart:e.prismarine)}break}case"sculk_shrine":{for(let a=-5;a<=5;a++)for(let r=-5;r<=5;r++){let h=a*a+r*r;if(h>5*5)continue;let u=c(a,r,2);i(a,0,r,u<.35?e.warped_nylium:u<.7?e.dark_prismarine:e.basalt),h<=9&&i(a,1,r,u<.4?e.dark_prismarine:e.obsidian)}i(0,2,0,e.prismarine),i(0,3,0,e.warped_wart),i(0,4,0,e.blue_ice);for(let[a,r]of[[3,0],[-3,0],[0,3],[0,-3]])i(a,1,r,e.dark_prismarine),i(a,2,r,e.prismarine),i(a,3,r,e.warped_wart);break}case"dripstone_cluster":{for(let l=0;l<7;l++){let a=Math.round((c(l,1,14)-.5)*10),r=Math.round((c(l,2,14)-.5)*10),h=6+Math.floor(c(l,3,14)*12);for(let u=-2;u<=h;u++){let f=u<h*.35?2:u<h*.7?1:0;for(let p=-f;p<=f;p++)for(let m=-f;m<=f;m++){if(Math.abs(p)+Math.abs(m)>f)continue;let g=c(a+p,u,r+m),v=g<.05?e.blue_ice:g<.09?e.coral_yellow:g<.13?e.coral_pink:g<.45?e.tc_brown:e.desert_stone;i(a+p,u,r+m,v)}}}for(let l=-2;l<=2;l++)for(let a=-2;a<=2;a++)l*l+a*a<=5&&i(l,0,a,e.lava);break}case"amethyst_geode":{for(let a=-1;a<=5*2-1;a++){let r=a-5+1;for(let h=-5;h<=5;h++)for(let u=-5;u<=5;u++){let f=Math.hypot(h,r,u);if(f>5+.4||f<5-1.6)continue;let[p,m]=d(h,u);p>1&&r>-2||(f>5-.7?i(p,a,m,c(h,a,u)<.5?e.basalt:e.obsidian):i(p,a,m,c(h,a,u)<.25?e.blue_ice:e.coral_purple))}}i(0,2,0,e.coral_purple),i(0,3,0,e.blue_ice),i(-1,2,1,e.coral_purple);break}case"lighthouse":{o(-4,-5,-4,4,1,4,(a,r,h)=>c(a,h,r)<.35?e.cobble:e.stone_brick);for(let a=2;a<=20;a++){let r=a<10?3:2,h=Math.floor(a/3)&1?e.wool_white:e.wool_red;for(let u=-r;u<=r;u++)for(let f=-r;f<=r;f++)u*u+f*f>r*r+1||i(u,a,f,h)}o(-3,21,-3,3,21,3,e.stone_brick);for(let a=22;a<=24;a++)for(let r=-2;r<=2;r++)for(let h=-2;h<=2;h++){let u=Math.abs(r)===2||Math.abs(h)===2;i(r,a,h,u?e.glass:e.glowstone)}o(-2,25,-2,2,25,2,e.wool_red),o(-1,26,-1,1,26,1,e.wool_red),i(0,27,0,e.glowstone);break}case"sailboat":{for(let a=-7;a<=7;a++){let r=Math.abs(a)>5?0:Math.abs(a)>3?1:2;for(let h=-r;h<=r;h++){let[u,f]=d(a,h);i(u,0,f,e.planks),(Math.abs(h)===r||Math.abs(a)===7)&&i(u,1,f,e.pine_planks)}}for(let a=1;a<=11;a++){let[r,h]=d(0,0);i(r,a,h,e.tree)}for(let a=3;a<=10;a++){let r=a<5?3:a<8?4:2;for(let h=1;h<=r;h++){let[u,f]=d(h,h===r?1:0);i(u,a,f,a===6||a===7?e.wool_red:e.wool_white)}}break}case"buoy":{o(-1,0,-1,1,0,1,e.wool_red),i(0,1,0,e.wool_white),i(0,2,0,e.wool_red),i(0,3,0,e.glowstone);break}case"torii_shrine":{for(let l of[-4,4]){let[a,r]=d(l,0);o(a-1,-3,r-1,a+1,0,r+1,e.stone_brick);for(let h=1;h<=9;h++)i(a,h,r,e.crimson_stem)}for(let l=-6;l<=6;l++){let[a,r]=d(l,0);i(a,7,r,e.crimson_stem),i(a,9,r,e.crimson_stem),i(a,10,r,Math.abs(l)>=5?e.darkoak:e.obsidian),Math.abs(l)===6&&i(a,11,r,e.darkoak)}for(let l of[-6,6]){let[a,r]=d(l,3);i(a,0,r,e.mossycobble),i(a,1,r,e.cobble),i(a,2,r,e.shroomlight),i(a,3,r,e.stone_brick)}break}case"obsidian_spire":{let l=22+Math.floor(t.r*18);for(let a=-3;a<=l;a++){let r=Math.max(0,Math.round((1-a/(l+2))*3.6));for(let h=-r;h<=r;h++)for(let u=-r;u<=r;u++){if(h*h+u*u>r*r+.6)continue;let f=c(h,a,u);i(h,a,u,f<.08?e.shroomlight:f<.14?e.glowstone:f<.3?e.basalt:e.obsidian)}}i(0,l+1,0,e.glowstone);break}case"prismarine_arch":{let l=6+Math.floor(t.r*3),a=9+Math.floor(t.r*4);for(let r=-l;r<=l;r++){let h=Math.round(a*Math.cos(r/(l+1)*(Math.PI*.5))),f=Math.abs(r)>=l-1?-3:Math.max(h-2,3);for(let p=f;p<=h;p++)for(let m=-1;m<=1;m++){let[g,v]=d(r,m),x=m===0&&p===h&&Math.abs(r)%3===0;i(g,p,v,x?e.glowstone:r+p&1?e.prismarine:e.dark_prismarine)}}break}case"glacial_ridge":{let l=7+Math.floor(t.r*4);for(let a=-l;a<=l;a++){let r=Math.round((1-Math.abs(a)/(l+2))*(14+t.r*10)+c(a,1,8)*5);for(let h=-3;h<=r;h++){let u=h<r*.45?2:h<r*.8?1:0;for(let f=-u;f<=u;f++){let[p,m]=d(a,f),g=h>=r-1?e.snow:c(a,h,f)<.35?e.blue_ice:e.packed_ice;i(p,h,m,g)}}}break}case"mesa_arch":{let l=6+Math.floor(t.r*3),a=8+Math.floor(t.r*5),r=[e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_brown,e.tc_orange];for(let h=-l;h<=l;h++){let u=Math.round(a*Math.cos(h/(l+1)*(Math.PI*.5))),p=Math.abs(h)>=l-1?-3:Math.max(u-3,2);for(let m=p;m<=u;m++){let g=r[(Math.floor(m/2)%r.length+r.length)%r.length];for(let v=-1;v<=1;v++){let[x,y]=d(h,v);i(x,m,y,g)}}}break}case"bamboo_grove":{o(-2,-1,-2,2,0,2,e.mossycobble);for(let l=0;l<14;l++){let a=Math.round((c(l,1,15)-.5)*10),r=Math.round((c(l,2,15)-.5)*10),h=8+Math.floor(c(l,3,15)*10);for(let u=0;u<=h;u++)i(a,u,r,u%3===0?e.moss:e.cactus);i(a+1,h-1,r,e.jungleleaves),i(a-1,h,r,e.jungleleaves),i(a,h+1,r,e.jungleleaves)}break}case"desert_oasis":{for(let a=-6;a<=6;a++)for(let r=-6;r<=6;r++){let h=a*a+r*r;h<=14?(i(a,-1,r,e.sand),i(a,0,r,e.water)):h<=32&&i(a,0,r,c(a,r,6)<.7?e.grass:e.sandstone)}for(let[a,r,h]of[[4,2,1],[-4,1,-1],[0,-5,1]]){let u=a;for(let f=1;f<=8;f++)f===5&&(u+=h),i(u,f,r,e.jungletree);for(let[f,p]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1]])i(u+f,9,r+p,e.leaves),i(u+f*2,8,r+p*2,e.leaves);i(u,9,r,e.leaves)}break}case"sandstone_arch":{let l=6+Math.floor(t.r*3),a=9+Math.floor(t.r*4);for(let r=-l;r<=l;r++){let h=Math.round(a*Math.cos(r/(l+1)*(Math.PI*.5))),f=Math.abs(r)>=l-1?-3:Math.max(h-2,3);for(let p=f;p<=h;p++)for(let m=-1;m<=1;m++){let[g,v]=d(r,m);i(g,p,v,p===h?e.desert_sandstone:c(r,p,m)<.35?e.sandstone_block:e.sandstone)}}break}case"windmill":{o(-3,-4,-3,3,2,3,(u,f,p)=>c(u,p,f)<.4?e.cobble:e.stone_brick);for(let u=3;u<=14;u++){let f=u<9?2:1;for(let p=-f;p<=f;p++)for(let m=-f;m<=f;m++){let g=Math.abs(p)===f&&Math.abs(m)===f;i(p,u,m,g?e.tree:e.planks)}}o(-2,15,-2,2,15,2,e.pine_planks),i(0,16,0,e.pine_planks);let a=12,[r,h]=d(0,-3);i(r,a,h,e.tree);for(let u=1;u<=6;u++)for(let[f,p]of[[u,0],[-u,0],[0,u],[0,-u]]){let[m,g]=d(f,-3);if(i(m,a+p,g,e.tree),u>=2){let[v,x]=d(f+(p?1:0),-3);i(v,a+p+(f?1:0),x,e.wool_white)}}break}case"stone_ruin":{for(let a=-4;a<=4;a++)for(let r=-4;r<=4;r++)c(a,r,1)<.65&&i(a,0,r,c(a,r,2)<.45?e.mossycobble:e.stone_brick);for(let[a,r]of[[-4,-4],[4,-4],[-4,4],[4,4]]){let h=4+Math.floor(c(a,r,3)*5);for(let u=1;u<=h;u++)i(a,u,r,c(a,u,r)<.4?e.mossycobble:e.stone_brick)}for(let a=-4;a<=4;a++){let[r,h]=d(a,-4);i(r,5,h,e.stone_brick),c(a,5,9)<.4&&i(r,4,h,e.vine)}break}}return n}var Jt=6,ie=32,Ri=class{constructor(t){let e=t.length,n=[];for(let m=0;m<e;m++){let g=t[(m-1+e)%e],v=t[m],x=t[(m+1)%e],y=t[(m+2)%e];for(let b=0;b<16;b++){let C=b/16,U=C*C,H=U*C,B=(F,W,ct,it)=>.5*(2*W+(-F+ct)*C+(2*F-5*W+4*ct-it)*U+(-F+3*W-3*ct+it)*H);n.push([B(g[0],v[0],x[0],y[0]),B(g[1],v[1],x[1],y[1])])}}n.push(n[0]);let i=[0];for(let m=1;m<n.length;m++)i.push(i[m-1]+Math.hypot(n[m][0]-n[m-1][0],n[m][1]-n[m-1][1]));let s=i[i.length-1],o=Math.floor(s);this.N=o;let c=this.X=new Float32Array(o),d=this.Z=new Float32Array(o),l=0;for(let m=0;m<o;m++){let g=m/o*s;for(;i[l+1]<g;)l++;let v=(g-i[l])/Math.max(1e-6,i[l+1]-i[l]);c[m]=Nt(n[l][0],n[l+1][0],v),d[m]=Nt(n[l][1],n[l+1][1],v)}let a=this.TX=new Float32Array(o),r=this.TZ=new Float32Array(o);for(let m=0;m<o;m++){let g=(m-2+o)%o,v=(m+2)%o,x=c[v]-c[g],y=d[v]-d[g],b=Math.hypot(x,y)||1;a[m]=x/b,r[m]=y/b}this.H=new Float32Array(o),this._computeCurvature();let h=1e9,u=-1e9,f=1e9,p=-1e9;for(let m=0;m<o;m++)h=Math.min(h,c[m]),u=Math.max(u,c[m]),f=Math.min(f,d[m]),p=Math.max(p,d[m]);this.bounds={minX:h,maxX:u,minZ:f,maxZ:p},this._buildGrid(),this.q={d:1e9,s:0,i:0,lat:0,h:0}}_computeCurvature(){let t=this.N,e=this.TX,n=this.TZ,i=new Float32Array(t),s=this.K=new Float32Array(t);for(let r=0;r<t;r++){let h=(r-4+t)%t,u=(r+4)%t;i[r]=(e[h]*n[u]-n[h]*e[u])*.125}for(let r=0;r<t;r++){let h=0;for(let u=-3;u<=3;u++)h+=i[(r+u+t)%t];s[r]=h/7}let o=this.kerbP=new Uint8Array(t),c=this.kerbM=new Uint8Array(t),d=.0048;for(let r=0;r<t;r++){let h=s[r];if(h>d){for(let u=-8;u<=10;u++)o[(r+u+t)%t]=1;for(let u=2;u<=24;u++)c[(r+u+t)%t]=1}else if(h<-d){for(let u=-8;u<=10;u++)c[(r+u+t)%t]=1;for(let u=2;u<=24;u++)o[(r+u+t)%t]=1}}let l=new Float32Array(t),a=this.raceLat=new Float32Array(t);for(let r=0;r<t;r++)l[r]=At(s[r]*78,-.72,.72);for(let r=0;r<t;r++){let h=0;for(let u=-8;u<=8;u++)h+=l[(r+u+t)%t];a[r]=h/17}}setHeights(t,e,n=.085){let i=this.N,s=new Float32Array(i);for(let p=0;p<i;p++)s[p]=t(this.X[p],this.Z[p]);let o=(p,m)=>{let g=Math.ceil(m*2.5),v=[],x=0;for(let b=-g;b<=g;b++){let C=Math.exp(-.5*(b/m)**2);v.push(C),x+=C}let y=new Float32Array(i);for(let b=0;b<i;b++){let C=0;for(let U=-g;U<=g;U++)C+=p[(b+U+i)%i]*v[U+g];y[b]=C/x}return y},c=o(s,28),d=8,l=Math.floor(i/d),a=.0011*d*d,r=n*d,h=new Float32Array(l),u=new Float32Array(l);for(let p=0;p<l;p++)u[p]=Math.max(e,c[Math.floor(p*i/l)]),h[p]=u[p];for(let p=0;p<900;p++){if(p<600)for(let m=0;m<l;m++)h[m]+=(u[m]-h[m])*.02;for(let m=0;m<l;m++){let g=h[(m-1+l)%l],v=h[(m+1)%l],x=g-2*h[m]+v;x>a?h[m]+=(x-a)/2:x<-a&&(h[m]+=(x+a)/2)}for(let m=1;m<l*2;m++){let g=h[(m-1)%l],v=m%l;h[v]=At(h[v],g-r,g+r)}for(let m=l*2;m>0;m--){let g=h[(m+1)%l],v=m%l;h[v]=At(h[v],g-r,g+r)}for(let m=0;m<l;m++)h[m]=Math.max(h[m],e)}let f=new Float32Array(i);for(let p=0;p<i;p++){let m=p*l/i,g=Math.floor(m),v=m-g,x=h[(g-1+l)%l],y=h[g%l],b=h[(g+1)%l],C=h[(g+2)%l];f[p]=.5*(2*y+(-x+b)*v+(2*x-5*y+4*b-C)*v*v+(-x+3*y-3*b+C)*v*v*v)}f=o(f,6),this.H.set(f)}_buildGrid(){let i=this.bounds;this.gx0=Math.floor(i.minX-360),this.gz0=Math.floor(i.minZ-360),this.gw=Math.ceil((i.maxX-i.minX+2*360)/4),this.gh=Math.ceil((i.maxZ-i.minZ+2*360)/4);let s=this.gIdx=new Int32Array(this.gw*this.gh).fill(-1),o=this.gDist=new Float32Array(this.gw*this.gh).fill(1e18),c=Math.ceil(340/4);for(let d=0;d<this.N;d+=4){let l=this.X[d],a=this.Z[d],r=Math.floor((l-this.gx0)/4),h=Math.floor((a-this.gz0)/4);for(let u=-c;u<=c;u++){let f=h+u;if(f<0||f>=this.gh)continue;let p=this.gz0+(f+.5)*4-a,m=p*p;if(!(m>340*340))for(let g=-c;g<=c;g++){let v=r+g;if(v<0||v>=this.gw)continue;let x=this.gx0+(v+.5)*4-l,y=x*x+m,b=f*this.gw+v;y<o[b]&&(o[b]=y,s[b]=d)}}}this.G=4}setCrossing(t,e,n){this.cross={iLow:t,iUp:e,R:n,x:(this.X[t]+this.X[e])/2,z:(this.Z[t]+this.Z[e])/2},this.qa={d:1e9,s:0,i:0,lat:0,h:0},this.qb={d:1e9,s:0,i:0,lat:0,h:0},this.hint=null}_nearWin(t,e,n,i){let s=this.N,o=this.X,c=this.Z,d=1e18,l=n;for(let a=-170;a<=170;a++){let r=(n+a+s)%s,h=t-o[r],u=e-c[r],f=h*h+u*u;f<d&&(d=f,l=r)}return this._proj(t,e,l,i)}near(t,e,n=!0){let i=this.cross;if(i&&Math.abs(t-i.x)<110&&Math.abs(e-i.z)<110){let s=this._nearWin(t,e,i.iLow,this.qa),o=this._nearWin(t,e,i.iUp,this.qb),c;if(n&&this.hint!=null){let l=this.N,a=Math.min(Math.abs(s.s-this.hint),l-Math.abs(s.s-this.hint)),r=Math.min(Math.abs(o.s-this.hint),l-Math.abs(o.s-this.hint));c=a<=r?s:o}else c=s.d<i.R?s:o.d<s.d?o:s;let d=this.q;return d.d=c.d,d.s=c.s,d.i=c.i,d.lat=c.lat,d.h=c.h,d}return this._near(t,e)}_near(t,e){let n=this.q,i=Math.floor((t-this.gx0)/this.G),s=Math.floor((e-this.gz0)/this.G);if(i<0||s<0||i>=this.gw||s>=this.gh)return n.d=1e9,n;let o=s*this.gw+i,c=this.gIdx[o];if(c<0)return n.d=1e9,n;let d=this.N,l=this.X,a=this.Z;if(this.gDist[o]>60*60)return n.d=Math.hypot(t-l[c],e-a[c]),n.s=c,n.i=c,n.h=this.H[c],n.lat=0,n;let r=1e18,h=c;for(let u=-10;u<=10;u++){let f=(c+u+d)%d,p=t-l[f],m=e-a[f],g=p*p+m*m;g<r&&(r=g,h=f)}return this._proj(t,e,h,n)}_proj(t,e,n,i){let s=this.N,o=this.X,c=this.Z,d=(n+1)%s,l=(n-1+s)%s,a,r,h,u=o[d]-o[n],f=c[d]-c[n],p=((t-o[n])*u+(e-c[n])*f)/(u*u+f*f||1);p<0?(u=o[n]-o[l],f=c[n]-c[l],p=At(((t-o[l])*u+(e-c[l])*f)/(u*u+f*f||1),0,1),r=o[l]+u*p,h=c[l]+f*p,a=n-1+p):(p=Math.min(p,1),r=o[n]+u*p,h=c[n]+f*p,a=n+p),a<0&&(a+=s);let m=t-r,g=e-h;return i.d=Math.hypot(m,g),i.lat=u*g-f*m>0?i.d:-i.d,i.s=a,i.i=n,i.h=this.hAt(a),i}hAt(t){let e=this.N;t=(t%e+e)%e;let n=Math.floor(t),i=t-n;return Nt(this.H[n],this.H[(n+1)%e],i)}};var Yo={uTime:{value:0},uBump:{value:.7},uDeepDark:{value:0}};var Dn=class{constructor(t,e,n,i){this.B=t,this.A=n,this.mats=i,this.st=t.style||t.key,this.noise=new Ve(t.seed),this.noise2=new Ve(t.seed+1e3),this.noise3=new Ve(t.seed+2e3),this.water=t.water,this.lava=t.lava??-999,this.hw=(t.width||Ts)/2,this.flat=this.hw+5,t.sea&&this._coastSetup(t),this.track=new Ri(e),this.under=!!t.underwater,this.isCave=!!t.cave||this.st==="deepdark";let s=this.under?-999:Math.max(this.water,this.lava)+(t.lava?7:2.5);this.track.setHeights((a,r)=>this.terrainRaw(a,r,0),s,{taiga:.115,arctic:.06,plains:.03,shore:.1,darkforest:.03,cherry:.09,peaks:.05,ocean:.06,badlands:.1,meadow:.115,deepdark:.045}[this.st]??.1),t.bridge&&this._bridgeSetup(s),this.group=new Qe,this.tiles=new Map,this.col={h:0,top:0,smooth:0,d:0,s:0,kind:0,sideTop:0,sub:0,deep:0,fluid:0,raw:0,band:0},this.pathTiles=t.path.map(a=>n[a]),this.treeGrid={desert:7,jungle:4,taiga:5,nether:6,arctic:6,shore:6,plains:7,darkforest:4,cherry:5,peaks:6,ocean:5,badlands:8,meadow:7,deepdark:7}[this.st]??7;let o=this.track;this.start={x:o.X[0],z:o.Z[0],tx:o.TX[0],tz:o.TZ[0]},this.cliff={desert:n.desert_stone,jungle:n.stone,taiga:n.stone,nether:n.netherrack,arctic:n.stone,shore:n.stone,plains:n.stone,darkforest:n.stone,cherry:n.stone,peaks:n.stone,ocean:n.stone,badlands:n.tc_orange,meadow:n.stone,deepdark:n.basalt}[this.st]??n.stone,this.treeCache=new Map,this.decorCache=new Map,this.structGrid={desert:170,jungle:165,taiga:180,nether:150,arctic:165,shore:88,plains:185,darkforest:165,cherry:160,peaks:175,ocean:105,badlands:165,meadow:185,deepdark:145}[this.st]??180,this.structCache=new Map,this.inflight=new Set,this.voxTreeMaxS=2,this.floraDensity=1,this.aoStrength=1,this.structMaxS=8,this.want=null,this.pool=null,this._uploadQueue=[],this.uploadBudgetMs=2.5,this.maxUploadsPerFrame=4,this._preloadCb=null,i&&i.solid&&(Yo.uDeepDark.value=this.st==="deepdark"?1:0);let c=ie+2,d=ie+1;this._tileBufs={hg:new Float32Array(c*c),top:new Uint8Array(c*c),sideTop:new Uint8Array(c*c),sub:new Uint8Array(c*c),deep:new Uint8Array(c*c),fl:new Uint8Array(c*c),sm:new Uint8Array(c*c),band:new Uint8Array(c*c),dd:new Float32Array(c*c),ch:new Float32Array(d*d),fmask:new Uint8Array(ie*ie)},this._voxMap=new Map;let l=this.st!=="nether";this._geoSolid=new Me(8192,l),this._geoPlant=new Me(512,l),this._geoWater=new Me(256,!1),this._geoLava=new Me(256,!1),this._roadMeshes=[],this._roadDisposables=[],this.backdropMesh=null,i&&i.solid&&typeof document<"u"&&(this._buildRoadMeshes(),this._buildBackdropMesh())}_buildRoadMeshes(){let t=this.track,e=t.N,n=this.hw,i=this.st,s=document.createElement("canvas");s.width=256,s.height=256;let o=s.getContext("2d"),c=o.createImageData(256,256),d=c.data,l=46,a=48,r=54;i==="nether"?(l=38,a=32,r=36):i==="deepdark"?(l=30,a=37,r=45):i==="desert"||i==="badlands"?(l=56,a=52,r=47):i==="ocean"||i==="shore"?(l=42,a=47,r=54):i==="arctic"&&(l=48,a=52,r=60);for(let j=0;j<256;j++)for(let Y=0;Y<256;Y++){let w=Y/255,P=Y>>1,M=j>>1,S=z(P,M,301)-.5,R=z(Y,j,307)-.5,D=Y===84||Y===171?-7:0,A=l+S*18+R*8+D,I=a+S*18+R*8+D,E=r+S*18+R*8+D,L=Math.min(w,1-w);if(L<.028){let $=1-L/.028;A+=$*10,I+=$*9,E+=$*7}if(w>=.028&&w<=.044||w>=.956&&w<=.972){let $=.92+.08*z(P,M,313);A=242*$,I=242*$,E=244*$}let N=(j*256+Y)*4;d[N]=At(Math.round(A),0,255),d[N+1]=At(Math.round(I),0,255),d[N+2]=At(Math.round(E),0,255),d[N+3]=255}o.putImageData(c,0,0);let h=new An(s);h.wrapS=ke,h.wrapT=En,h.magFilter=xs,h.minFilter=bi,h.anisotropy=8,h.colorSpace=Yt,this._roadDisposables.push(h);let u=[-1,-.74,-.32,.32,.74,1],f=u.length,p=e+1,m=new Float32Array(p*f*3),g=new Float32Array(p*f*3),v=new Float32Array(p*f*2),x=new Float32Array(p*f*3),y=new Uint32Array(e*(f-1)*6),b=.022;for(let j=0;j<p;j++){let Y=j%e,w=(Y-1+e)%e,P=(Y+1)%e,M=t.X[Y],S=t.Z[Y],R=t.H[Y]+b,D=t.TX[Y],A=t.TZ[Y],I=-A,E=D,L=(t.H[P]-t.H[w])*.5,N=-D*L,$=1,pt=-A*L,Q=Math.hypot(N,$,pt)||1;N/=Q,$/=Q,pt/=Q;let G=t.raceLat[Y],tt=At(Math.abs(t.K[(Y+18)%e])*38,0,.14),O=j/16;for(let V=0;V<f;V++){let X=u[V],et=X*n,K=j*f+V;m[K*3]=M+I*et,m[K*3+1]=R,m[K*3+2]=S+E*et,g[K*3]=N,g[K*3+1]=$,g[K*3+2]=pt,v[K*2]=X*.5+.5,v[K*2+1]=O;let q=Math.abs(X-G),ht=Math.exp(-q*q*7.5)*(.2+tt),dt=Math.abs(X)>.95?.9:1,ft=(1-ht)*dt;x[K*3]=ft,x[K*3+1]=ft,x[K*3+2]=ft}}let C=0;for(let j=0;j<e;j++){let Y=j*f,w=(j+1)*f;for(let P=0;P<f-1;P++){let M=Y+P,S=Y+P+1,R=w+P,D=w+P+1;y[C++]=M,y[C++]=S,y[C++]=D,y[C++]=M,y[C++]=D,y[C++]=R}}let U=new $t;U.setAttribute("position",new Mt(m,3)),U.setAttribute("normal",new Mt(g,3)),U.setAttribute("uv",new Mt(v,2)),U.setAttribute("color",new Mt(x,3)),U.setIndex(new Mt(y,1)),U.computeBoundingSphere();let H=Ln(new tn({map:h,vertexColors:!0,roughness:.78,metalness:.04,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),B=new ne(U,H);B.receiveShadow=!0,B.castShadow=!1,B.matrixAutoUpdate=!1,B.updateMatrix(),this.group.add(B),this._roadMeshes.push(B),this._roadDisposables.push(U,H);let F={ocean:[[0,.72,.84],[.95,.96,.98]],badlands:[[.78,.25,.14],[.96,.92,.84]],nether:[[.98,.34,.09],[.88,.84,.82]],desert:[[.82,.14,.14],[.96,.92,.84]],deepdark:[[.06,.88,.95],[.18,.23,.3]],cherry:[[.94,.45,.64],[.97,.95,.96]]}[i]||[[.85,.14,.14],[.95,.95,.95]],W=[],ct=[],it=[],mt=[],xt=(j,Y)=>{let w=[n-.14,n+.32,n+1.18,n+1.24],P=[.022,.145,.055,-.18],M=[.76,1,.92,.58];for(let S=0;S<e;S++){if(!j[S])continue;let R=(S+1)%e,D=F[S>>1&1],A=t.X[S],I=t.Z[S],E=t.H[S],L=-t.TZ[S]*Y,N=t.TX[S]*Y,$=t.X[R],pt=t.Z[R],Q=t.H[R],G=-t.TZ[R]*Y,tt=t.TX[R]*Y;for(let O=0;O<3;O++){let V=W.length/3,X=w[O],et=w[O+1],K=P[O],q=P[O+1],ht=M[O],dt=M[O+1],ft=O===2?.15:O===0?.92:.98,ut=O===2?.98:O===0?-.38:.18,nt=L*ut,st=N*ut,rt=G*ut,yt=tt*ut;W.push(A+L*X,E+K,I+N*X,A+L*et,E+q,I+N*et,$+G*et,Q+q,pt+tt*et,$+G*X,Q+K,pt+tt*X),ct.push(nt,ft,st,nt,ft,st,rt,ft,yt,rt,ft,yt),it.push(D[0]*ht,D[1]*ht,D[2]*ht,D[0]*dt,D[1]*dt,D[2]*dt,D[0]*dt,D[1]*dt,D[2]*dt,D[0]*ht,D[1]*ht,D[2]*ht),Y>0?mt.push(V,V+1,V+2,V,V+2,V+3):mt.push(V,V+2,V+1,V,V+3,V+2)}}};if(xt(t.kerbP,1),xt(t.kerbM,-1),W.length){let j=new $t;j.setAttribute("position",new Bt(W,3)),j.setAttribute("normal",new Bt(ct,3)),j.setAttribute("color",new Bt(it,3)),j.setIndex(mt),j.computeBoundingSphere();let Y=Ln(new tn({vertexColors:!0,roughness:.62,metalness:.02})),w=new ne(j,Y);w.receiveShadow=!0,w.castShadow=!0,w.matrixAutoUpdate=!1,w.updateMatrix(),this.group.add(w),this._roadMeshes.push(w),this._roadDisposables.push(j,Y)}let gt=[],_t=[],Z=[],Et=[],wt=(j,Y,w,P,M,S,R,D=.032)=>{let A=(Math.round(j)%e+e)%e,I=(Math.round(Y)%e+e)%e,E=t.X[A],L=t.Z[A],N=t.H[A]+D,$=-t.TZ[A],pt=t.TX[A],Q=t.X[I],G=t.Z[I],tt=t.H[I]+D,O=-t.TZ[I],V=t.TX[I],X=gt.length/3;gt.push(E+$*w,N,L+pt*w,E+$*P,N,L+pt*P,Q+O*P,tt,G+V*P,Q+O*w,tt,G+V*w),_t.push(0,1,0,0,1,0,0,1,0,0,1,0),Z.push(M,S,R,M,S,R,M,S,R,M,S,R),Et.push(X,X+1,X+2,X,X+2,X+3)};wt(-1.4,-.8,-(n-.55),n-.55,.94,.94,.94,.03);let Pt=Math.min(2.6,n*.34),Xt=.22;for(let j=0;j<10;j++){let Y=e-8-j*8,P=(j&1?1:-1)*Math.min(n*.42,3.6),M=P-Pt*.5,S=P+Pt*.5;wt(Y-.35,Y,M,S,.93,.93,.94,.031),wt(Y-3.2,Y,M,M+Xt,.93,.93,.94,.031),wt(Y-3.2,Y,S-Xt,S,.93,.93,.94,.031),wt(Y-1.15,Y-.92,M+.35,S-.35,.96,.8,.12,.031)}if(gt.length){let j=new $t;j.setAttribute("position",new Bt(gt,3)),j.setAttribute("normal",new Bt(_t,3)),j.setAttribute("color",new Bt(Z,3)),j.setIndex(Et),j.computeBoundingSphere();let Y=Ln(new Rn({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),w=new ne(j,Y);w.receiveShadow=!0,w.matrixAutoUpdate=!1,w.updateMatrix(),this.group.add(w),this._roadMeshes.push(w),this._roadDisposables.push(j,Y)}}_buildBackdropMesh(){let t=this.B,e=this.st,n=(t.water>-500&&!this.under?Math.min(t.base,t.water):t.base)-45,i=t.fogColor??t.horizon??13163250,s=new lt(i),o={deepdark:{low:726560,mid:1189428,top:1596526,step:22,amp:320,mode:"cavern"},nether:{low:3870216,mid:6429198,top:12073492,step:20,amp:290,mode:"fortress"},peaks:{low:4938866,mid:7109778,top:15660284,step:18,amp:380,mode:"alpine"},badlands:{low:10243112,mid:13134646,top:14851422,step:24,amp:210,mode:"mesa"},desert:{low:13149294,mid:14465148,top:15388828,step:14,amp:155,mode:"dune"},cherry:{low:6058642,mid:9603240,top:16044768,step:16,amp:260,mode:"fuji"},shore:{low:5205378,mid:7375764,top:11189446,step:16,amp:200,mode:"coast"},ocean:{low:671316,mid:1071218,top:1999002,step:14,amp:180,mode:"reef"},jungle:{low:2774580,mid:4157508,top:6852710,step:18,amp:240,mode:"karst"},taiga:{low:3691080,mid:5598314,top:13688038,step:18,amp:290,mode:"alpine"},arctic:{low:6457008,mid:9353436,top:15398143,step:18,amp:250,mode:"alpine"},darkforest:{low:3033650,mid:4612680,top:7243886,step:14,amp:155,mode:"hills"},meadow:{low:4878408,mid:6981232,top:14411506,step:18,amp:270,mode:"alpine"},plains:{low:6060626,mid:8032884,top:10400424,step:12,amp:130,mode:"hills"}},c=o[e]||o.plains,d=new lt(c.low),l=new lt(c.mid),a=new lt(c.top),r=[],h=[],u=[],f=[{R:1260,segs:96,hScale:.68,fogMix:.42,seedOff:1.3},{R:1640,segs:128,hScale:1,fogMix:.64,seedOff:5.7}],p=new lt;for(let x of f){let{R:y,segs:b,hScale:C,fogMix:U,seedOff:H}=x,B=r.length/3,F=new Float32Array(b);for(let W=0;W<b;W++){let ct=W/b*Math.PI*2,it=Math.cos(ct)*2.4+H,mt=Math.sin(ct)*2.4-H,xt=.5+.5*this.noise.fbm(it,mt,3),gt=this.noise2.ridge(it*1.9,mt*1.9,3),_t;if(c.mode==="mesa")_t=xt>.52?.85:xt>.34?.46:.14;else if(c.mode==="fortress"||c.mode==="cavern")_t=.45+.55*Math.pow(gt,1.3)+(W%7===0?.24:0);else if(c.mode==="fuji"){let Et=Math.exp(-Math.pow((ct-1.1+Math.PI*3)%(Math.PI*2)-Math.PI,2)*5);_t=.22+.42*xt+.72*Et}else c.mode==="karst"?_t=.18+.82*Math.pow(gt,2.2):c.mode==="dune"?_t=.15+.48*xt+(W%19===0?.38:0):_t=.2+.45*xt+.55*Math.pow(gt,1.8);let Z=_t*c.amp*C;F[W]=Math.max(24,Math.round(Z/c.step)*c.step)}for(let W=0;W<=b;W++){let ct=W%b,it=W/b*Math.PI*2,mt=Math.cos(it)*y,xt=Math.sin(it)*y,gt=F[ct],_t=n,Z=n+gt*.55+45,Et=n+gt+45;r.push(mt,_t,xt,mt,Z,xt,mt,Et,xt),p.copy(d).lerp(s,U*.92),h.push(p.r,p.g,p.b),p.copy(l).lerp(s,U*.75),h.push(p.r,p.g,p.b);let wt=(c.mode==="alpine"||c.mode==="fuji")&&gt>c.amp*C*.62;p.copy(wt||c.mode==="cavern"||c.mode==="fortress"?a:l).lerp(s,U*.55),h.push(p.r,p.g,p.b)}for(let W=0;W<b;W++){let ct=B+W*3,it=B+(W+1)*3;u.push(ct,ct+1,it+1,ct,it+1,it),u.push(ct+1,ct+2,it+2,ct+1,it+2,it+1)}}let m=new $t;m.setAttribute("position",new Bt(r,3)),m.setAttribute("color",new Bt(h,3)),m.setIndex(u),m.computeBoundingSphere();let g=new je({vertexColors:!0,fog:!1,side:gs,depthWrite:!0}),v=new ne(m,g);v.position.set(this.start.x,0,this.start.z),v.frustumCulled=!1,v.matrixAutoUpdate=!1,v.updateMatrix(),this.group.add(v),this.backdropMesh=v,this._roadDisposables.push(m,g)}setBackdropVisible(t){this.backdropMesh&&(this.backdropMesh.visible=!!t)}_coastSetup(t){let e=t.sea,n=8,i=-1700,s=-1900,o=450,c=560,d=(a,r)=>{let h=!1;for(let u=0,f=e.length-1;u<e.length;f=u++){let[p,m]=e[u],[g,v]=e[f];m>r!=v>r&&a<(g-p)*(r-m)/(v-m)+p&&(h=!h)}return h},l=new Float32Array(o*c);for(let a=0;a<c;a++)for(let r=0;r<o;r++){let h=i+r*n,u=s+a*n,f=1e9;for(let p=0,m=e.length-1;p<e.length;m=p++){let[g,v]=e[m],[x,y]=e[p],b=x-g,C=y-v,U=b*b+C*C,H=At(((h-g)*b+(u-v)*C)/U,0,1);f=Math.min(f,Math.hypot(g+b*H-h,v+C*H-u))}l[a*o+r]=d(h,u)?-f:f}this.coastF={f:l,G:n,x0:i,z0:s,W:o,H:c}}inland(t,e){let n=this.coastF,i=At((t-n.x0)/n.G,0,n.W-1.001),s=At((e-n.z0)/n.G,0,n.H-1.001),o=Math.floor(i),c=Math.floor(s),d=i-o,l=s-c,a=n.f,r=n.W;return Nt(Nt(a[c*r+o],a[c*r+o+1],d),Nt(a[(c+1)*r+o],a[(c+1)*r+o+1],d),l)}inTunnel(t){let e=this.B.tunnel;return!!e&&t>=e[0]&&t<=e[1]}_bridgeSetup(t){let e=this.track,n=e.N,i=1e18,s=0,o=0;for(let d=0;d<n;d+=4)for(let l=d+300;l<n;l+=4){if(n-(l-d)<300)continue;let a=(e.X[d]-e.X[l])**2+(e.Z[d]-e.Z[l])**2;a<i&&(i=a,s=d,o=l)}for(let d=-4;d<=4;d++)for(let l=-4;l<=4;l++){let a=(s+d+n)%n,r=(o+l+n)%n,h=(e.X[a]-e.X[r])**2+(e.Z[a]-e.Z[r])**2;h<i&&(i=h,s=a,o=r)}e.setCrossing(s,o,this.hw+7);let c=e.H[s]+10.5-e.H[o];if(c>0){let d=Math.min(c*.4,Math.max(0,e.H[s]-t-.5)),l=c-d,a=(r,h)=>{let u=Math.max(140,28*h);for(let f=-Math.ceil(u);f<=Math.ceil(u);f++){let p=(r+f+n)%n;e.H[p]+=h*.5*(1+Math.cos(Math.PI*f/u))}};a(o,l),d>0&&a(s,-d)}}buildBridge(t,e,n,i){let s=this.track,o=s.cross,c=this.A;if(!(t>o.x+60||t+n<o.x-60||e>o.z+60||e+n<o.z-60))for(let d=e-1;d<=e+n;d++)for(let l=t-1;l<=t+n;l++){if(Math.abs(l-o.x)>60||Math.abs(d-o.z)>60)continue;let a=s._nearWin(l+.5,d+.5,o.iLow,s.qa),r=a.d;if(r>o.R+1.5)continue;let h=s._nearWin(l+.5,d+.5,o.iUp,s.qb);if(h.d>this.hw+1.4)continue;let u=Math.round(h.h)-1,f=J(o.R-8,o.R+1.5,r),p=z(l,d,74);i(l,u,d,h.d>this.hw+.4?c.grass:c.stone);let m=2+Math.round(f*5+p);for(let g=1;g<=m;g++)i(l,u-g,d,z(l,d+g,75)<.25?c.mossycobble:c.stone)}}structAt(t,e){let n=t+","+e;if(this.structCache.has(n))return this.structCache.get(n);let i=As(this,t,e);return i&&(i.vox=Rs(this,i),i.ground=new Map),this.structCache.set(n,i),i}structsNear(t,e,n,i){let s=this.structGrid,o=[];for(let c=Math.floor((t-130)/s);c<=Math.floor((n+130)/s);c++)for(let d=Math.floor((e-130)/s);d<=Math.floor((i+130)/s);d++){let l=this.structAt(c,d);l&&o.push(l)}return o}netherRegion(t,e){let n=this.noise3.fbm(t/420+9,e/420-4,3);if(n>.22)return"crimson";if(n<-.25)return"warped";let i=this.noise2.n2(t/34,e/34);return i>.45?"soul":i<-.5?"basalt":"rack"}isAncientSector(t){if(this.st!=="deepdark")return!1;let e=this.track?this.track.N:6e3,n=(t%e+e)%e;return n<360||n>e-260?!0:Math.sin(n/310*Math.PI)>=0}terrainRaw(t,e,n){let i=this.noise,s=this.noise2,o=this.noise3,c=this.B,d=c.base,l=J(28,210,n),a=t+55*o.n2(t/340+7.1,e/340-3.3),r=e+55*o.n2(t/340-11.7,e/340+5.9),h;switch(this.st){case"taiga":{let u=42*i.fbm(a/520,r/520,4)+16*i.fbm(a/170,r/170,3)+4*i.fbm(a/40,r/40,2),f=J(-.55,.15,s.fbm(t/1500+3,e/1500,3)),p=190*Math.pow(i.ridge(a/600,r/600,5),2.1)*f*(.15+.85*l);h=d+u+p;let m=Math.abs(s.n2(a/900,r/900)),g=(1-J(.02,.07,m))*(.3+.7*l);h=Nt(h,this.water-4,g*J(this.water-6,this.water+30,h));break}case"jungle":{let u=34*i.fbm(a/380,r/380,4)+14*i.fbm(a/120,r/120,3)+4*i.fbm(a/40,r/40,2),f=J(0,.45,s.fbm(t/800,e/800,2)),p=85*Math.pow(i.ridge(a/170,r/170,3),4)*f*(.2+.8*l);h=d+u+p;let m=Math.abs(s.n2(a/700,r/700)),g=1-J(.03,.09,m);h=Nt(h,this.water-5,g*.95);break}case"desert":{let u=18*Math.pow(i.ridge(a/80,r/200,3),1.5)+22*i.fbm(a/600,r/600,3)+6*i.fbm(a/160,r/160,2),f=s.fbm(t/650,e/650,4),p=J(.12,.2,f)*(34+22*i.fbm(t/170,e/170,2));p=Math.floor(p/6)*6+J(0,1,p%6/6)*0,h=d+u+p*(.1+.9*l);break}case"arctic":{let u=d+4+14*i.fbm(a/300,r/300,4)+4*i.fbm(a/60,r/60,2),f=d-9+3*i.fbm(a/90,r/90,3),p=1-J(70,210,n+60*s.n2(t/300,e/300)),m=J(-.1,.4,s.fbm(t/1300,e/1300,3)),g=170*Math.pow(i.ridge(a/520,r/520,5),2.5)*m*J(260,620,n);h=Nt(f,u,p)+g;break}case"shore":{let u=this.inland(t,e)+14*o.n2(t/90,e/90);if(u<0){h=this.water-3-Math.min(9,-u*.06)-2.5*i.fbm(t/30,e/30,2);break}let f=2.5+64*J(0,360,u)+10*i.fbm(a/160,r/160,3),p=120*Math.pow(J(500,1900,u),1.3)*(.4+.6*i.ridge(a/380,r/380,4));h=this.water+f+p;let m=c.rock,g=Math.min(t-m[0],m[2]-t,e-m[1],m[3]-e)+18*s.n2(t/60,e/60);g>0&&(h=Math.max(h,this.water+4+52*J(0,22,g)+3*i.fbm(t/40,e/40,2)));break}case"darkforest":{h=d+4*i.fbm(a/520,r/520,3)+2*i.fbm(a/120,r/120,2)+30*Math.pow(i.ridge(a/900,r/900,3),2.5)*J(300,800,n);let u=J(.42,.55,s.fbm(t/160,e/160,2))*J(40,90,n);h=Nt(h,this.water-3,u);break}case"cherry":{let u=24*i.fbm(a/420,r/420,4)+9*i.fbm(a/130,r/130,3),f=J(-.4,.2,s.fbm(t/1300,e/1300,3)),p=150*Math.pow(i.ridge(a/560,r/560,5),2.2)*f*(.1+.9*l);h=d+u+p;let m=Math.abs(s.n2(a/800,r/800));h=Nt(h,this.water-3,(1-J(.02,.06,m))*J(50,120,n));break}case"peaks":{let u=d+5*i.fbm(a/400,r/400,3)+3*i.fbm(a/110,r/110,2),f=300*Math.pow(i.ridge(a/420,r/420,5),1.9)*J(70,420,n),p=90*Math.pow(i.ridge(a/150,r/150,3),3)*J(60,240,n);h=u+f+p;break}case"ocean":{let u=1.2*Math.pow(i.ridge(t/14,e/34,2),2),f=14*Math.pow(Math.max(0,s.fbm(a/110,r/110,3)),1.5)*(.3+.7*l),p=Math.abs(o.n2(a/520,r/520)),m=(1-J(.02,.07,p))*26*J(40,120,n);h=d+6*i.fbm(a/300,r/300,3)+3*i.fbm(a/70,r/70,2)+u+f-m+60*Math.pow(i.ridge(a/700,r/700,4),3)*J(250,700,n);break}case"badlands":{let u=d+3*i.fbm(a/300,r/300,3),f=s.fbm(t/520,e/520,4),p=J(.05,.13,f)*(34+26*i.fbm(t/190,e/190,2));p=Math.floor(p/5)*5;let m=J(-.05,-.25,f)*J(30,90,n),g=Math.max(0,o.n2(t/11,e/11)-.5)/.5,v=m*Math.floor(Math.pow(g,.55)*42/3)*3;h=u+p*(.15+.85*l)+v;break}case"meadow":{let u=30*i.fbm(a/460,r/460,4)+12*i.fbm(a/150,r/150,3),f=J(-.55,.15,s.fbm(t/1500+3,e/1500,3)),p=200*Math.pow(i.ridge(a/600,r/600,5),2.1)*f*(.12+.88*l);h=d+u+p;break}case"plains":{let u=7*i.fbm(a/650,r/650,3)+3*i.fbm(a/180,r/180,2),f=60*Math.pow(i.ridge(a/900,r/900,4),2.4)*J(380,900,n);h=d+u+f;let p=Math.abs(s.n2(a/1100,r/1100));h=Nt(h,this.water-3,(1-J(.015,.05,p))*J(60,140,n));break}case"nether":{let u=40*i.fbm(a/420,r/420,4)+16*i.fbm(a/130,r/130,3)+6*i.fbm(a/45,r/45,2),f=95*Math.pow(i.ridge(a/260,r/260,4),3)*(.2+.8*l),p=J(-.1,.3,s.fbm(t/520,e/520,3))*l;h=d+u+f-p*48;break}case"deepdark":{let u=6*i.fbm(a/380,r/380,3)+2.5*i.fbm(a/110,r/110,2),f=J(22,62,n),p=(26+22*i.ridge(a/140,r/140,4))*f,g=J(.18,.48,s.fbm(t/190,e/190,3))*J(24,52,n)*38;h=d+u+p-g;break}}return h+this.detail(t,e,n)}detail(t,e,n){if(n<12)return 0;let i=this.noise,s=this.noise3,o=J(12,24,n),c=Math.max(0,this.noise2.fbm(t/47+5,e/47-2,2)-.18);switch(this.st){case"taiga":return o*(3.2*s.fbm(t/24,e/24,3)+1.2*i.n2(t/7.5,e/7.5)+16*c);case"jungle":return o*(3.8*s.fbm(t/20,e/20,3)+1.4*i.n2(t/6.5,e/6.5)+20*c);case"desert":return o*(3.5*Math.pow(i.ridge(t/16,e/34,2),2)+1.2*s.fbm(t/22,e/22,2)+9*c);case"arctic":return o*(2.6*s.fbm(t/18,e/30,3)+.8*i.n2(t/6,e/6)+12*c);case"nether":return o*(4.2*s.fbm(t/16,e/16,3)+1.8*i.n2(t/5.5,e/5.5)+18*c);case"shore":return this.inland(t,e)<6?0:o*(1.6*s.fbm(t/20,e/20,2)+9*c);case"darkforest":return o*(1.4*s.fbm(t/22,e/22,2)+.6*i.n2(t/7,e/7)+6*c);case"cherry":return o*(2.2*s.fbm(t/22,e/22,3)+.8*i.n2(t/7,e/7)+11*c);case"peaks":return o*(3*s.fbm(t/18,e/18,3)+1.2*i.n2(t/6,e/6)+14*c);case"ocean":return o*(1*s.fbm(t/16,e/16,2)+5*c);case"badlands":return o*(.8*s.fbm(t/24,e/24,2)+3*c);case"meadow":return o*(2.6*s.fbm(t/24,e/24,3)+.9*i.n2(t/7.5,e/7.5)+13*c);case"plains":return o*(1*s.fbm(t/26,e/26,2)+.4*i.n2(t/8,e/8)+3*c);case"deepdark":return o*(3.4*s.fbm(t/16,e/16,3)+1.6*i.n2(t/5.5,e/5.5)+14*c)}return 0}runoff(t,e){return this.st==="shore"?this.hw+1.2:this.st==="deepdark"?this.hw+2.4:this.hw+1.6+3.4*(.5+.5*this.noise3.n2(t/41+3.7,e/41-8.1))}column(t,e){let n=this.col,i=this.A,s=this.B,o=this.track.near(t+.5,e+.5,!1);n.d=o.d,n.s=o.s,n.fluid=0,n.band=0;let c=o.d<60?this.runoff(t+.5,e+.5):this.hw+4;if(o.d<c){if(n.smooth=1,n.h=o.h,n.raw=o.h,o.d<this.hw)n.kind=1,n.top=this.pathTile(t,e,o),n.sideTop=n.top,n.sub=this.st==="nether"?i.nether_brick:i.stone_brick,n.deep=n.sub;else{n.kind=2;let h=this.track.K[o.i];(h>.0048&&o.lat<0||h<-.0048&&o.lat>0)&&o.d<this.hw+3.6?(n.top=this.st==="desert"?i.sand:this.st==="badlands"?i.red_sand:this.st==="nether"?i.nether_sand:i.gravel,n.sideTop=n.top,n.sub=n.top,n.deep=i.stone):this.surfaceTiles(n,Math.floor(n.h),t,e,!1)}return n}n.smooth=0,n.kind=0;let d=o.h,l=o.d,a=this.terrainRaw(t,e,l),r;if(l>1e8)r=Math.round(a);else{let h=a-d,u=J(c-.5,c+3.5+.5*Math.abs(h),l);r=Math.round(Nt(d,a,u))}return n.raw=r,s.ice&&r<this.water?(n.h=this.water,n.top=i.ice,n.sideTop=i.packed_ice,n.sub=i.packed_ice,n.deep=i.stone,n):(n.h=r,this.surfaceTiles(n,r,t,e,!1),r<this.water&&!this.under?n.fluid=1:r<this.lava&&(n.fluid=2),n)}pathTile(t,e,n){let i=this.A,s=this.track,o=t+.5-this.start.x,c=e+.5-this.start.z,d=o*this.start.tx+c*this.start.tz,l=this.pathTiles,a=z(t,e,5),r=this.noise2.n2(t/9,e/9);return r>.4?l[1%l.length]:r<-.5?l[2%l.length]:l[Math.floor(a*a*l.length)]}surfaceTiles(t,e,n,i){let s=this.A,o=this.B,c=o.base;if(t.kind===0&&e>=this.water+1){let d=this.noise2.fbm(n/47+5,i/47-2,2),l=this.noise3.n2(n/13+40,i/13-7),a=z(n,i,61);if(d>.36+.05*l){let r=this.st;if(r==="taiga"||r==="jungle"){t.top=a<.45?s.mossycobble:a<.8?s.stone:s.cobble,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;return}if(r==="desert"&&e<=c+20){t.top=a<.7?s.desert_stone:s.desert_sandstone,t.sideTop=s.desert_stone,t.sub=s.desert_stone,t.deep=s.desert_stone;return}if(r==="arctic"&&a<.55){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;return}}if(this.st==="taiga"&&e<c+48){if(l>.42){t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side,t.sub=s.dirt,t.deep=s.stone;return}if(l<-.62){t.top=a<.6?s.gravel:s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}if(Math.abs(l)<.025){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}}if(this.st==="jungle"&&e<c+48){if(l<-.6){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}if(l>.6){t.top=s.mossycobble,t.sideTop=s.mossycobble,t.sub=s.dirt,t.deep=s.stone;return}}if(this.st==="desert"&&e<=c+20){if(l>.55){t.top=s.desert_sandstone,t.sideTop=s.desert_sandstone,t.sub=s.desert_sandstone,t.deep=s.desert_stone;return}if(l<-.6){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.sandstone;return}}if(this.st==="arctic"&&l<-.62&&a<.6){t.top=s.gravel,t.sideTop=s.gravel,t.sub=s.permafrost,t.deep=s.stone;return}}switch(this.st){case"desert":e>c+20?(t.top=s.red_sand,t.sideTop=s.tc_orange,t.sub=s.tc_orange,t.deep=s.tc_red,t.band=1):e<this.water+2&&t.kind!==2?(t.top=e<this.water+1?s.sand:s.grass,t.sideTop=e<this.water+1?s.sand:s.grass_side,t.sub=s.sand,t.deep=s.sandstone):(t.top=t.kind===2?s.sand:s.desert_sand,t.sideTop=t.top,t.sub=t.top,t.deep=s.desert_sandstone);break;case"jungle":if(e<this.water+1){t.top=s.clay,t.sideTop=s.clay,t.sub=s.dirt,t.deep=s.stone;break}if(e>c+48){t.top=s.stone,t.sideTop=s.mossycobble,t.sub=s.stone,t.deep=s.stone;break}t.kind===2||this.noise2.n2(n/14,i/14)>.2?(t.top=s.grass,t.sideTop=s.grass_side):(t.top=s.litter,t.sideTop=s.litter_side),t.sub=s.dirt,t.deep=s.stone;break;case"taiga":{let d=5*this.noise2.n2(n/22,i/22);if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.stone;break}if(e>c+95+d){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>c+70+d){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}if(e>c+48+d){t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side,t.sub=s.dirt,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"nether":{let d=this.netherRegion(n,i);t.sub=s.netherrack,t.deep=s.netherrack,t.sideTop=s.netherrack,d==="crimson"?t.top=s.crimson_nylium:d==="warped"?t.top=s.warped_nylium:d==="soul"?(t.top=s.nether_sand,t.sideTop=s.soul_soil,t.sub=s.soul_soil):d==="basalt"?(t.top=s.basalt_top,t.sideTop=s.basalt,t.sub=s.basalt):t.top=s.netherrack;break}case"shore":{let d=this.inland(n,i),l=z(n,i,63);if(e<this.water){if(this.noise2.n2(n/34,i/34)+.3*this.noise3.n2(n/9,i/9)>.25&&e>this.water-9){let r=[s.coral_pink,s.coral_yellow,s.coral_blue,s.coral_purple];t.top=r[Math.floor(z(Math.floor(n/3),Math.floor(i/3),64)*4)],t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}t.top=e<this.water-8?s.gravel:s.sand,t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}if(d<22&&e<this.water+5){t.top=l<.45?s.stone:l<.7?s.gravel:s.sand,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}if(e>this.water+150){t.top=e>this.water+260?s.snow:s.stone,t.sideTop=t.top===s.snow?s.snow_side:s.stone,t.sub=s.stone,t.deep=s.stone;break}if(this.noise2.n2(n/21,i/21)>.42){t.top=l<.7?s.stone:s.gravel,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"darkforest":{if(e<this.water+1){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;break}let d=this.noise3.n2(n/17+3,i/17-9);d>.35?(t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side):d<-.55?(t.top=s.moss,t.sideTop=s.moss):(t.top=s.grass,t.sideTop=s.grass_side),t.sub=s.dirt,t.deep=s.stone;break}case"cherry":case"meadow":{let d=5*this.noise2.n2(n/22,i/22);if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.stone;break}if(e>c+110+d){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>c+80+d){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"peaks":{let d=6*this.noise2.n2(n/18,i/18),l=z(n,i,65);if(e<this.water+1){t.top=s.gravel,t.sideTop=s.gravel,t.sub=s.stone,t.deep=s.stone;break}if(e>c+170+d){t.top=l<.6?s.packed_ice:s.snow,t.sideTop=s.packed_ice,t.sub=s.packed_ice,t.deep=s.stone;break}if(e>c+55+d){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>c+22+d){t.top=l<.2?s.gravel:s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"ocean":{let d=this.noise2.fbm(n/110,i/110,3),l=z(n,i,66);if(d>.12&&this.noise3.n2(n/7,i/7)>-.3){let r=[s.coral_pink,s.coral_yellow,s.coral_blue,s.coral_purple];t.top=r[Math.floor(z(Math.floor(n/4),Math.floor(i/4),67)*4)],t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}let a=this.noise3.n2(n/23+5,i/23);t.top=a>.45?s.gravel:a<-.6?s.clay:l<.04?s.silver_sand:s.sand,t.sideTop=t.top===s.clay?s.clay:s.sand,t.sub=s.sand,t.deep=s.stone;break}case"badlands":{if(e<this.water+1){t.top=s.red_sand,t.sideTop=s.red_sand,t.sub=s.red_sand,t.deep=s.tc_orange;break}if(e>c+6){let d=e>c+26&&this.noise3.n2(n/60,i/60)>.1;t.top=d?z(n,i,68)<.6?s.dry_dirt:s.grass:s.red_sand,t.sideTop=s.tc_orange,t.sub=s.tc_orange,t.deep=s.tc_red,t.band=1;break}t.top=s.red_sand,t.sideTop=s.red_sand,t.sub=s.red_sand,t.deep=s.tc_orange;break}case"plains":{if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.dirt,t.deep=s.stone;break}let d=this.noise3.n2(n/30+11,i/30-4);if(t.kind===0&&d>.62){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"arctic":if(e>c+45+4*this.noise2.n2(n/14,i/14)&&this.noise2.n2(n/7,i/7)>.1){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.permafrost,t.deep=s.stone;break;case"deepdark":{let d=this.isAncientSector(t.s),l=this.noise2.fbm(n/24,i/24,2),a=z(n,i,69);d?l>.16?(t.top=l>.4?s.warped_nylium:a<.35?s.prismarine:s.dark_prismarine,t.sideTop=s.dark_prismarine,t.sub=s.basalt,t.deep=s.obsidian):(t.top=a<.25?s.obsidian:a<.55?s.basalt_top:s.stone_brick,t.sideTop=s.basalt,t.sub=s.basalt,t.deep=s.obsidian):l>.26?(t.top=a<.72?s.moss:s.mossycobble,t.sideTop=s.mossycobble,t.sub=s.stone,t.deep=s.basalt):l<-.22?(t.top=a<.6?s.tc_brown:s.desert_stone,t.sideTop=s.tc_brown,t.sub=s.stone,t.deep=s.basalt):(t.top=a<.04?s.blue_ice:a<.08?s.coral_yellow:a<.35?s.cobble:s.stone,t.sideTop=s.stone,t.sub=s.basalt,t.deep=s.obsidian);break}}}treeAtCell(t,e){let n=t*100003+e,i=this.treeCache.get(n);if(i!==void 0)return i;let s=this._treeAtCell(t,e);return this.treeCache.size>6e4&&this.treeCache.clear(),this.treeCache.set(n,s),s}_treeAtCell(t,e){let n=this.treeGrid,i=this.B.seed,s=this.st,o=this.A,c=t*n+Math.floor(z(t,e,i+1)*n),d=e*n+Math.floor(z(t,e,i+2)*n),l=this.noise3.fbm(c/260,d/260,2),a;switch(s){case"taiga":a=.42+.52*J(-.35,.2,l);break;case"jungle":a=.65+.32*J(-.35,.25,l);break;case"desert":a=.22;break;case"arctic":a=.18+.52*J(-.25,.3,l);break;case"nether":{let p=this.netherRegion(c,d);a=p==="crimson"||p==="warped"?.82:.42;break}case"shore":a=this.inland(c,d)<10?0:.2+.36*J(-.25,.3,l);break;case"plains":a=.1+.45*J(.1,.48,l);break;case"darkforest":a=.72+.26*J(-.45,.15,l);break;case"cherry":a=.44+.46*J(-.35,.25,l);break;case"peaks":a=.22+.46*J(-.25,.25,l);break;case"ocean":a=.32+.45*J(-.05,.35,this.noise2.fbm(c/110,d/110,3));break;case"badlands":a=.24;break;case"meadow":a=.08+.3*J(.15,.5,l);break;case"deepdark":a=.52;break}if(z(t,e,i)>a)return null;let r=this.column(c,d);if(r.d<this.hw+(s==="darkforest"?5:s==="plains"?9:s==="deepdark"?5.5:7)+4*z(t,e,i+6)||r.fluid||r.smooth)return null;let h=z(t,e,i+3),u=this.B.base,f=null;if(s==="taiga")r.top===o.snow||r.top===o.stone||r.top===o.sand?f=null:r.h>u+36||r.top===o.coniferous_litter?f=h<.48?"tallspruce":h<.88?"spruce":"bush":f=h<.18?"oak":h<.32?"birch":h<.66?"tallspruce":h<.88?"spruce":h<.94?"bigoak":"bush";else if(s==="jungle")r.top===o.stone||r.top===o.clay?f=null:f=h<.34?"giant":h<.72?"jungle":h<.92?"bush":"oak";else if(s==="desert")f=r.band?null:r.h<this.water+5?h<.85?"palm":null:h<.8?"cactus":h<.92?"acacia":"deadbush";else if(s==="arctic")f=r.top===o.ice?h<.16?"spike":null:r.top===o.stone?null:h<.38?"tallspruce":h<.72?"spruce":"spike";else if(s==="nether"){let p=this.netherRegion(c,d);p==="crimson"?f=h<.8?"crimson":"glow":p==="warped"?f=h<.8?"warped":"glow":p==="basalt"?f=h<.76?"pillar":"glow":p==="soul"?f=h<.42?"spire":"glow":f=h<.42?"pillar":h<.78?"spire":"glow"}else s==="shore"?f=r.top!==o.grass?null:h<.48?"palm":h<.76?"oak":h<.9?"birch":"bush":s==="plains"?f=r.top!==o.grass?null:h<.34?"oak":h<.64?"bigoak":h<.82?"birch":"bush":s==="darkforest"?f=r.top===o.dirt?null:h<.74?"darkoak":h<.83?"redmush":h<.9?"brownmush":h<.96?"oak":"bush":s==="cherry"?f=r.top!==o.grass?null:h<.5?"bigcherry":h<.88?"cherry":h<.96?"cbush":"oak":s==="peaks"?f=r.top===o.snow||r.top===o.packed_ice?h<.24?"spike":null:r.top===o.grass?h<.48?"tallspruce":h<.92?"spruce":"bush":h<.35?"spruce":null:s==="ocean"?f=h<.74?"coral":"pillar_p":s==="badlands"?f=r.top===o.grass||r.top===o.dry_dirt?h<.72?"oak":"deadbush":r.band?null:h<.68?"cactus":"deadbush":s==="meadow"?f=r.top!==o.grass?null:h<.3?"oak":h<.6?"bigoak":h<.84?"birch":"bush":s==="deepdark"&&(f=this.isAncientSector(r.s)?h<.58?"sculk_pillar":h<.85?"glow_cluster":"stalagmite":h<.68?"stalagmite":h<.9?"glow_cluster":"sculk_pillar");return f?{type:f,x:c,z:d,y:r.h,r:z(t,e,i+4),h2:z(t,e,i+5)}:null}buildTree(t,e){let n=this.A,{x:i,y:s,z:o}=t,c=t.r,d=(l,a,r,h,u,f,p=.8)=>{let m=Math.ceil(Math.max(h,u));for(let g=-m;g<=m;g++)for(let v=-m;v<=m;v++)for(let x=-m;x<=m;x++){let y=(v*v+x*x)/(h*h)+g*g/(u*u);y>1.05||y>.62&&z(l+v*7+g*3,r+x*13+g*31,9)>p||e(l+v,a+g,r+x,f,!0)}};switch(t.type){case"oak":{let l=5+Math.floor(c*3);for(let a=0;a<l;a++)e(i,s+a,o,n.tree);d(i,s+l-1,o,2.7,2.2,n.leaves,.7);break}case"bigoak":{let l=8+Math.floor(c*4);for(let r=0;r<l;r++)e(i,s+r,o,n.tree);let a=[[1,0],[-1,0],[0,1],[0,-1]];for(let r=0;r<4;r++){let[h,u]=a[r],f=s+l-4+(r&1);for(let p=1;p<=3;p++)e(i+h*p,f+(p>>1),o+u*p,n.tree);d(i+h*3,f+2,o+u*3,2.6,1.8,n.leaves,.7)}d(i,s+l,o,3.4,2.6,n.leaves,.7);break}case"birch":{let l=6+Math.floor(c*4);for(let a=0;a<l;a++)e(i,s+a,o,n.aspen);d(i,s+l-1,o,2.2,2.6,n.aspen_leaves,.75);break}case"spruce":case"tallspruce":{let l=t.type==="tallspruce",a=(l?15:9)+Math.floor(c*(l?10:9)),r=this.st==="arctic"||s>this.B.base+55;for(let u=0;u<a;u++)e(i,s+u,o,n.pine);let h=l?5:3;for(let u=h;u<=a+1;u++){let f=(a+1-u)/(a-h+1),p=u%3===0?.65:u%3===1?-.35:.25,m=u===a+1?0:Math.max(0,Math.round(f*(l?4.2:3.4)+p));for(let g=-m;g<=m;g++)for(let v=-m;v<=m;v++)g*g+v*v>m*m+.6||(g===0&&v===0&&u<a||e(i+g,s+u,o+v,n.pine_needles,!0),r&&u&1&&g*g+v*v>(m-1)*(m-1)&&m>0&&e(i+g,s+u+1,o+v,n.snow,!1,!0))}r&&e(i,s+a+2,o,n.snow,!1,!0);break}case"giant":{let l=20+Math.floor(c*10);for(let a=0;a<l;a++)for(let r=0;r<2;r++)for(let h=0;h<2;h++)e(i+r,s+a,o+h,n.jungletree);d(i,s+l,o,5.5,2.4,n.jungleleaves,.7);for(let a=0;a<14;a++){let r=a*.45+t.h2*6,h=i+Math.round(Math.cos(r)*5),u=o+Math.round(Math.sin(r)*5),f=3+Math.floor(z(h,u,5)*9);for(let p=1;p<=f;p++)e(h,s+l-1-p,u,n.vine,!0)}for(let a=0;a<3;a++){let r=t.h2*6.28+a*2.1,h=s+Math.floor(l*(.5+.12*a)),u=Math.round(Math.cos(r)*4),f=Math.round(Math.sin(r)*4);for(let p=1;p<=4;p++)e(i+Math.round(u*p/4),h+(p>>1),o+Math.round(f*p/4),n.jungletree);d(i+u,h+3,o+f,3,1.6,n.jungleleaves,.7)}break}case"jungle":{let l=9+Math.floor(c*8);for(let a=0;a<l;a++)e(i,s+a,o,n.jungletree);d(i,s+l,o,3.3,1.8,n.jungleleaves,.7);for(let a=0;a<6;a++){let r=a*1.05+t.h2*6,h=i+Math.round(Math.cos(r)*3),u=o+Math.round(Math.sin(r)*3),f=2+Math.floor(z(h,u,5)*6);for(let p=1;p<=f;p++)e(h,s+l-1-p,u,n.vine,!0)}break}case"bush":{let l=this.st==="jungle"?n.jungleleaves:n.leaves;e(i,s,o,this.st==="jungle"?n.jungletree:n.tree),d(i,s+1,o,2.2,1.4,l,.6);break}case"darkoak":{let l=6+Math.floor(c*4);for(let a=0;a<l;a++)for(let r=0;r<2;r++)for(let h=0;h<2;h++)e(i+r,s+a,o+h,n.darkoak);d(i,s+l,o,4.6+c,1.8,n.darkoak_leaves,.72),d(i,s+l+2,o,3.2,1.4,n.darkoak_leaves,.7);break}case"redmush":{let l=5+Math.floor(c*4);for(let a=0;a<l;a++)e(i,s+a,o,n.mush_stem);for(let a=-2;a<=1;a++)for(let r=-3;r<=3;r++)for(let h=-3;h<=3;h++){let u=a===1?2:3,f=Math.max(Math.abs(r),Math.abs(h));f>u||a<1&&f<u||a===1&&f===u&&Math.abs(r)===Math.abs(h)||Math.abs(r)===3&&Math.abs(h)===3||e(i+r,s+l+a,o+h,n.mush_red)}break}case"brownmush":{let l=5+Math.floor(c*4);for(let a=0;a<l;a++)e(i,s+a,o,n.mush_stem);for(let a=-4;a<=4;a++)for(let r=-4;r<=4;r++)!(Math.abs(a)===4&&Math.abs(r)>=3)&&!(Math.abs(r)===4&&Math.abs(a)>=3)&&e(i+a,s+l,o+r,n.mush_brown);break}case"cherry":case"bigcherry":{let l=t.type==="bigcherry",a=(l?6:4)+Math.floor(c*2);for(let u=0;u<a;u++)e(i,s+u,o,n.cherry_log);let r=t.h2*6.28,h=l?[0,2.1,4.2]:[0,Math.PI];for(let u=0;u<h.length;u++){let f=r+h[u],p=Math.round(Math.cos(f)),m=Math.round(Math.sin(f)),g=i,v=o,x=s+a-1,y=l?4:3;for(let C=1;C<=y;C++)g+=p,v+=m,x+=1,e(g,x,v,n.cherry_log);let b=u===0?2.5:2.1;d(g,x+2,v,(l?4.2:3.6)+c*.8,b,n.cherry_leaves,.78);for(let C=0;C<(l?9:7);C++){let U=C*.8+t.h2*5,H=g+Math.round(Math.cos(U)*3),B=v+Math.round(Math.sin(U)*3),F=1+Math.floor(z(H,B,12)*3);for(let W=0;W<F;W++)e(H,x-W,B,n.cherry_leaves,!0)}}break}case"cbush":{e(i,s,o,n.cherry_log),d(i,s+1,o,2.2,1.4,n.cherry_leaves,.6);break}case"coral":{let l=[n.coral_pink,n.coral_yellow,n.coral_blue,n.coral_purple],a=l[Math.floor(c*4)],r=l[Math.floor(t.h2*4)];d(i,s,o,1.6+c*1.4,1.3,a,.8);for(let h=0;h<4;h++){let u=h*1.57+t.h2*3,f=2+Math.floor(z(i+h,o,13)*4),p=i+Math.round(Math.cos(u)*1.5),m=o+Math.round(Math.sin(u)*1.5);for(let g=0;g<f;g++)e(p,s+1+g,m,h&1?r:a),g===f-2&&(p+=Math.round(Math.cos(u)),m+=Math.round(Math.sin(u)))}break}case"pillar_p":{let l=4+Math.floor(c*c*15);for(let a=0;a<l;a++)for(let r=0;r<2;r++)for(let h=0;h<2;h++)e(i+r,s+a,o+h,z(i+r,s+a,o+h)<.45?n.prismarine:n.dark_prismarine);e(i,s+l,o,n.glowstone),e(i+1,s+l,o+1,n.glowstone);break}case"cactus":{let l=3+Math.floor(c*4);for(let a=0;a<l;a++)e(i,s+a,o,n.cactus);if(l>=5){let a=t.h2<.5?1:0,r=a?0:1,h=s+2;if(e(i+a,h,o+r,n.cactus),e(i+a*2,h,o+r*2,n.cactus),e(i+a*2,h+1,o+r*2,n.cactus),l>=6){let u=s+3;e(i-a,u,o-r,n.cactus),e(i-a*2,u,o-r*2,n.cactus),e(i-a*2,u+1,o-r*2,n.cactus)}}break}case"deadbush":e(i,s,o,n.acacia);break;case"palm":{let l=6+Math.floor(c*4),a=t.h2<.5?1:-1,r=i;for(let u=0;u<l;u++)u===Math.floor(l*.6)&&(r+=a),e(r,s+u,o,n.jungletree);let h=s+l;e(r,h,o,n.leaves,!0);for(let[u,f]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){let p=u&&f?2:3;for(let m=1;m<=p;m++)e(r+u*m,h-(m===p?1:0),o+f*m,n.leaves,!0)}break}case"acacia":{let l=5+Math.floor(c*2),a=t.h2<.5?1:-1;for(let r=0;r<l;r++)e(i+(r>2?a:0),s+r,o,n.acacia);for(let r=-3;r<=3;r++)for(let h=-3;h<=3;h++)r*r+h*h<=10&&e(i+a+r,s+l,o+h,n.acacia_leaves,!0);for(let r=-1;r<=1;r++)for(let h=-1;h<=1;h++)e(i+a+r,s+l+1,o+h,n.acacia_leaves,!0);break}case"spike":{let l=9+Math.floor(c*c*26);for(let a=0;a<l;a++){let r=a<l*.35?1:0;for(let h=-r;h<=r;h++)for(let u=-r;u<=r;u++){if(Math.abs(h)+Math.abs(u)>r)continue;let f=h===0&&u===0&&a<l-2?n.blue_ice:a===l-1?n.snow:n.packed_ice;e(i+h,s+a,o+u,f)}}break}case"pillar":{let l=5+Math.floor(c*c*22),a=c>.55?2:1;for(let r=0;r<l;r++)for(let h=0;h<a;h++)for(let u=0;u<a;u++)e(i+h,s+r,o+u,r===l-1?n.basalt_top:r>1&&z(i+h,s+r,o+u)<.07?n.shroomlight:n.basalt);t.h2<.45&&d(i,s+l,o,1.6,1.2,n.glowstone,.8);break}case"spire":{let l=10+Math.floor(c*c*30);for(let a=0;a<l;a++){let r=Math.max(0,Math.round((1-a/l)*2.4));for(let h=-r;h<=r;h++)for(let u=-r;u<=r;u++)h*h+u*u<=r*r+.5&&e(i+h,s+a,o+u,n.netherrack)}break}case"glow":d(i,s+1,o,1.5,1.2,n.glowstone,.8);break;case"crimson":case"warped":{let l=t.type==="crimson",a=5+Math.floor(c*9),r=l?n.crimson_stem:n.warped_stem,h=l?n.wart:n.warped_wart;for(let f=0;f<a;f++)e(i,s+f,o,r);let u=2.4+c*1.6;for(let f=-2;f<=1;f++)for(let p=-4;p<=4;p++)for(let m=-4;m<=4;m++){let g=p*p+m*m,v=u*(f===1?.6:1);g>v*v||f<0&&g<(v-1.2)*(v-1.2)||e(i+p,s+a+f,o+m,z(i+p*3,o+m*5+f,3)<.12?n.shroomlight:h)}if(l)for(let f=0;f<6;f++){let p=f*1.05+t.h2*6,m=i+Math.round(Math.cos(p)*(u-.8)),g=o+Math.round(Math.sin(p)*(u-.8)),v=2+Math.floor(z(m,g,8)*5);for(let x=1;x<=v;x++)e(m,s+a-2-x,g,n.wart,!0)}break}case"stalagmite":{let l=6+Math.floor(c*c*14);for(let a=0;a<l;a++){let r=a<l*.32?1:0;for(let h=-r;h<=r;h++)for(let u=-r;u<=r;u++){if(Math.abs(h)+Math.abs(u)>r)continue;let f=z(i+h*3,o+u*5+a*7,93),p=f<.05?n.blue_ice:f<.09?n.coral_yellow:f<.13?n.coral_pink:f<.55?n.tc_brown:n.desert_stone;e(i+h,s+a,o+u,p)}}break}case"sculk_pillar":{let l=8+Math.floor(c*10);for(let a=0;a<l;a++){let r=a<2;for(let h=0;h<=(r?1:0);h++)for(let u=0;u<=(r?1:0);u++){let f=a===0&&z(i+h,o+u,94)<.45?n.warped_nylium:a%4===0?n.dark_prismarine:a%2===0?n.stone_brick:n.obsidian;e(i+h,s+a,o+u,f)}}e(i,s+l,o,n.blue_ice),e(i,s+l+1,o,n.obsidian);break}case"glow_cluster":{let l=[n.blue_ice,n.warped_wart,n.coral_purple,n.coral_yellow,n.shroomlight],a=l[Math.floor(t.h2*l.length)];d(i,s+1,o,1.5+c*.8,1.4,a,.8);break}}}treeProxy(t){let e=this.A,n=t.r;switch(t.type){case"oak":return{y0:3,y1:7+n*2,rad:2.5,tile:e.leaves_o,trunk:e.tree};case"bigoak":return{y0:5,y1:12+n*4,rad:4.5,tile:e.leaves_o,trunk:e.tree};case"birch":return{y0:4,y1:9+n*4,rad:2,tile:e.aspen_leaves_o,trunk:e.aspen};case"spruce":return{y0:2,y1:10+n*10,rad:2.2,tile:e.pine_needles_o,trunk:e.pine,cone:!0};case"tallspruce":return{y0:4,y1:16+n*10,rad:3,tile:e.pine_needles_o,trunk:e.pine,cone:!0};case"giant":return{y0:14,y1:24+n*10,rad:5.5,tile:e.jungleleaves_o,trunk:e.jungletree};case"jungle":return{y0:7,y1:11+n*8,rad:3,tile:e.jungleleaves_o,trunk:e.jungletree};case"bush":return{y0:0,y1:2.5,rad:2,tile:this.st==="jungle"?e.jungleleaves_o:e.leaves_o};case"acacia":return{y0:5,y1:7,rad:3.2,tile:e.acacia_leaves_o,trunk:e.acacia};case"cactus":return{y0:0,y1:3+n*4,rad:.6,tile:e.cactus};case"darkoak":return{y0:5,y1:10+n*4,rad:4.8,tile:e.darkoak_leaves_o,trunk:e.darkoak};case"redmush":return{y0:5+n*4-2,y1:5+n*4+2,rad:3,tile:e.mush_red,trunk:e.mush_stem};case"brownmush":return{y0:5+n*4,y1:6+n*4,rad:4,tile:e.mush_brown,trunk:e.mush_stem};case"cherry":return{y0:4,y1:10+n*2,rad:4.4,tile:e.cherry_leaves_o,trunk:e.cherry_log};case"bigcherry":return{y0:5,y1:13+n*2,rad:5.4,tile:e.cherry_leaves_o,trunk:e.cherry_log};case"cbush":return{y0:0,y1:2.5,rad:2,tile:e.cherry_leaves_o};case"coral":return{y0:0,y1:3+n*3,rad:2,tile:e.coral_pink};case"pillar_p":return{y0:0,y1:3+n*n*14,rad:1,tile:e.stone};case"palm":return{y0:5,y1:7+n*4,rad:2.5,tile:e.leaves_o,trunk:e.jungletree};case"spike":return{y0:0,y1:8+n*n*26,rad:1,tile:e.packed_ice};case"pillar":return{y0:0,y1:4+n*n*22,rad:n>.55?1:.5,tile:e.basalt};case"spire":return{y0:0,y1:10+n*n*30,rad:1.8,tile:e.netherrack,cone:!0};case"glow":return{y0:0,y1:2.5,rad:1.4,tile:e.glowstone};case"crimson":return{y0:5+n*9-2,y1:5+n*9+1.5,rad:2.6+n*1.6,tile:e.wart,trunk:e.crimson_stem};case"warped":return{y0:5+n*9-2,y1:5+n*9+1.5,rad:2.6+n*1.6,tile:e.warped_wart,trunk:e.warped_stem};case"stalagmite":return{y0:0,y1:6+n*n*14,rad:1.1,tile:e.tc_brown,cone:!0};case"sculk_pillar":return{y0:0,y1:8+n*10,rad:1,tile:e.obsidian};case"glow_cluster":return{y0:0,y1:2.4,rad:1.4,tile:e.warped_wart}}return null}decorAtCell(t,e){let n=t*100003+e,i=this.decorCache.get(n);if(i!==void 0)return i;let s=this._decorAtCell(t,e);return this.decorCache.size>6e4&&this.decorCache.clear(),this.decorCache.set(n,s),s}_decorAtCell(t,e){let n=Jt,i=this.B.seed+500,s=this.st,o=this.A,c=t*n+1+Math.floor(z(t,e,i+1)*(n-2)),d=e*n+1+Math.floor(z(t,e,i+2)*(n-2)),l={taiga:.24,jungle:.3,desert:.12,arctic:.16,nether:.2,shore:.18,plains:.14,darkforest:.26,cherry:.2,peaks:.2,ocean:.2,badlands:.14,meadow:.16,deepdark:.26}[s]??.14,a=this.track.near(c+.5,d+.5,!1),r=a.d<70?1.6:1;if(z(t,e,i)>l*r||a.d<this.runoff(c+.5,d+.5)+1.5+3*z(t,e,i+7))return null;let h=this.column(c,d);if(h.fluid||h.smooth||h.top===o.ice)return null;let u=z(t,e,i+3),f=z(t,e,i+4),p;s==="taiga"?p=u<.42?"rock":u<.62?"log":u<.9?"shrub":"berry":s==="jungle"?p=u<.3?"rock":u<.48?"log":"shrub":s==="desert"?p=u<.75?"rock":"bones":s==="arctic"?p=u<.7?"rock":"drift":s==="shore"?p=u<.65?"rock":"shrub":s==="darkforest"?p=u<.3?"rock":u<.55?"log":"shrub":s==="cherry"?p=u<.35?"rock":u<.55?"log":"shrub":s==="peaks"?p=h.top===o.snow?"drift":"rock":s==="ocean"?p="rock":s==="badlands"?p=u<.8?"rock":"bones":s==="meadow"?p=u<.45?"rock":u<.6?"log":"shrub":s==="plains"?p=u<.3?"rock":u<.8?"shrub":"log":s==="deepdark"?p=this.isAncientSector(a.s)?u<.55?"sculk_sensor":"rock":u<.55?"rock":"lava_seep":p=u<.6?"rock":"magma";let m=4+Math.floor(f*4),g=z(t,e,i+5)<.5?0:1,v=h.h;if(p==="log")for(let b=1;b<m;b++){let C=this.column(c+(g?0:b),d+(g?b:0));if(C.h!==v||C.smooth||C.fluid){p="shrub";break}}let x=p==="rock"?1+Math.floor(f*2.6):1,y=p==="rock"?x+1:p==="log"?1:p==="shrub"||p==="berry"?2:1;return{type:p,x:c,z:d,y:v,r:f,rad:x,top:y,dir:g,len:m}}decorAt(t,e){let n=Jt;for(let i=-1;i<=1;i++)for(let s=-1;s<=1;s++){let o=this.decorAtCell(Math.floor(t/n)+i,Math.floor(e/n)+s);if(!o||o.type==="shrub"||o.type==="berry"||o.type==="drift")continue;if(o.type==="hay"){if(t>=o.x&&t<=o.x+1&&e>=o.z&&e<=o.z+1)return o;continue}if(o.type==="log"){let l=o.dir?0:1,a=o.dir,r=l?t-o.x:e-o.z;if((l?e-o.z:t-o.x)===0&&r>=0&&r<o.len)return o;continue}let c=t-o.x,d=e-o.z;if(c*c+d*d<=o.rad*o.rad+.5)return o}return null}buildDecor(t,e){let n=this.A,{x:i,y:s,z:o,r:c}=t,d=this.st,l=d==="desert"?[n.desert_stone,n.desert_stone,n.desert_sandstone]:d==="nether"?[n.netherrack,n.basalt,n.netherrack]:d==="deepdark"?[n.basalt,n.obsidian,n.dark_prismarine]:d==="ocean"?[n.stone,n.gravel,n.mossycobble]:d==="badlands"?[n.tc_orange,n.tc_red,n.tc_yellow]:d==="shore"||d==="peaks"?[n.stone,n.cobble,n.gravel]:d==="arctic"?[n.stone,n.cobble,n.stone]:d==="jungle"?[n.mossycobble,n.mossycobble,n.stone]:[n.stone,n.mossycobble,n.cobble];switch(t.type){case"rock":{let a=t.rad;for(let r=-1;r<=a;r++)for(let h=-a;h<=a;h++)for(let u=-a;u<=a;u++){let f=(h*h+u*u)/(a*a+.3)+r*r/(a*.8+.4)**2;if(f>1.05||f>.6&&z(i+h*7,o+u*5+r*13,21)>.6)continue;let p=l[Math.floor(z(i+h,o+u+r*9,22)*3)];e(i+h,s+r,o+u,d==="arctic"&&r>=a-1&&f<.7?n.snow:p)}break}case"log":{let a=t.dir?0:1,r=t.dir,h=d==="jungle"?n.jungletree:d==="darkforest"?n.darkoak:d==="cherry"?n.cherry_log:c<.5?n.tree:n.aspen;for(let u=0;u<t.len;u++)e(i+a*u,s,o+r*u,h),d!=="jungle"&&z(i+u,o,23)<.25&&e(i+a*u,s+1,o+r*u,n.leaves,!0);break}case"shrub":case"berry":{let a=d==="jungle"?n.jungleleaves:d==="cherry"?n.cherry_leaves:d==="darkforest"?n.darkoak_leaves:c<.5?n.leaves:n.aspen_leaves;for(let r=-1;r<=1;r++)for(let h=-1;h<=1;h++)for(let u=0;u<=1;u++)u===1&&(r||h)&&z(i+r,o+h,24)<.6||u===0&&r&&h&&z(i+r,o+h,25)<.5||e(i+r,s+u,o+h,a,!0);break}case"hay":for(let a=0;a<2;a++)for(let r=0;r<2;r++)e(i+a,s+(a&&r?1:0),o+r,n.dry_grass);break;case"bones":for(let a=0;a<3;a++)e(i+(t.dir?a:0),s,o+(t.dir?0:a),n.silver_sand);break;case"drift":for(let a=-1;a<=1;a++)for(let r=-2;r<=2;r++)Math.abs(a)+Math.abs(r)<3&&e(i+a,s,o+r,n.snow);break;case"magma":e(i,s,o,n.glowstone),e(i+1,s,o,n.basalt),e(i,s,o+1,n.basalt_top);break;case"sculk_sensor":e(i,s,o,n.dark_prismarine),e(i,s+1,o,n.prismarine),c<.5&&e(i,s+2,o,n.warped_wart),e(i+1,s,o,n.warped_nylium),e(i,s,o+1,n.dark_prismarine);break;case"lava_seep":e(i,s,o,n.lava),e(i+1,s,o,n.basalt),e(i-1,s,o,n.obsidian),e(i,s,o+1,n.tc_brown);break}}buildCaveVault(t,e,n,i){let s=this.A,o=this.noise3,c=this.noise2,d=this.hw,l=d+22,a=d+11,r=this.track,h=r.N;for(let u=e-1;u<=e+n;u++)for(let f=t-1;f<=t+n;f++){let p=r.near(f+.5,u+.5,!1);if(p.d>l+4)continue;let m=Math.round(p.h),g=this.isAncientSector(p.s),v=At(p.d/l,0,1),x=Math.round(25-10*v*v+2.6*o.n2(f/13,u/13)+1.2*c.n2(f/5.5,u/5.5)),y=m+Math.max(15,x),b=z(f,u,83),C=c.n2(f/19,u/19),U;if(g?U=C>.34?b<.35?s.warped_wart:s.dark_prismarine:C>.16?s.prismarine:b<.25?s.obsidian:s.basalt:U=b<.018?s.blue_ice:b<.036?s.coral_yellow:b<.052?s.coral_pink:b<.068?s.coral_blue:b<.095?s.glowstone:C>.32?s.moss:b<.3?s.cobble:s.stone,i(f,y,u,U),i(f,y+1,u,g?s.obsidian:s.basalt),g){let H=(p.s%56+56)%56;if(H<2.2){let B=m+Math.max(16,Math.round(21-5.5*v*v));for(let F=B;F<y;F++)i(f,F,u,F===B?s.dark_prismarine:f+F+u&1?s.obsidian:s.stone_brick);Math.abs(p.d-(d+2.5))<.7&&H<1.1&&(i(f,B-1,u,s.basalt),i(f,B-2,u,s.blue_ice))}}else if(b<.042&&p.d>3.5){let H=Math.min(7,Math.max(2,y-(m+14))),B=2+Math.floor(z(f,u,84)*H);for(let F=1;F<=B;F++)i(f,y-F,u,F===B?s.desert_stone:s.tc_brown)}else if(C>.36&&b>.88&&p.d>d-1){let H=2+Math.floor(z(f,u,85)*4);for(let B=1;B<=H;B++)i(f,y-B,u,B===H?s.shroomlight:s.vine,!0)}if(p.d>=d+2.8&&p.d<=d+4.1&&(p.s%26+26)%26<1.05&&(g?(i(f,m,u,s.obsidian),i(f,m+1,u,s.basalt),i(f,m+2,u,s.basalt),i(f,m+3,u,s.blue_ice),i(f,m+4,u,s.dark_prismarine)):(i(f,m,u,s.cobble),i(f,m+1,u,s.tc_brown),i(f,m+2,u,s.shroomlight),i(f,m+3,u,s.moss))),p.d>=a&&p.d<=a+6){if(!g&&Math.floor(p.s/95)*95+40<=p.s&&p.s<=Math.floor(p.s/95)*95+42.2&&p.d<=a+1.8)for(let B=m-1;B<=y-1;B++)i(f,B,u,s.lava);else if(g&&(p.s%28+28)%28<2.2&&p.d<=a+2.5)for(let B=m-1;B<=y;B++)i(f,B,u,B%5===0?s.dark_prismarine:B%2===0?s.stone_brick:s.obsidian);else if(b<.35&&p.d>=a+2.5){let B=y-1;for(let F=m;F<=B;F++){let W=z(f*3+F,u*5-F,86),ct=g?W<.08?s.warped_wart:W<.22?s.dark_prismarine:W<.5?s.basalt:s.obsidian:W<.025?s.blue_ice:W<.05?s.coral_yellow:W<.075?s.coral_pink:W<.1?s.coral_blue:W<.3?s.cobble:s.stone;i(f,F,u,ct)}}}}}buildStreet(t,e,n,i){let s=this.A,o=this.noise3;for(let c=e-1;c<=e+n;c++)for(let d=t-1;d<=t+n;d++){let l=this.track.near(d+.5,c+.5,!1),a=this.runoff(d,c);if(l.d>a+6)continue;let r=this.inTunnel(l.s),h=l.s,u=l.h,f=z(d,c,71);if(r){let p=Math.round(u)+8+Math.round(1.6*o.n2(d/7,c/7)+(l.d/(a+6))**2*-3),m=g=>z(d*3+g,c*5-g,72)<.18?s.cobble:z(d,c*7+g,73)<.12?s.gravel:s.stone;if(l.d>=a)for(let g=Math.floor(u)-1;g<=p+2;g++)i(d,g,c,m(g));i(d,p,c,m(p));for(let g=p+1;g<=p+3+Math.floor(f*2);g++)i(d,g,c,m(g));f>.6&&l.d>2&&i(d,p+4,c,s.grass);continue}}}trunkAt(t,e){let n=this.treeGrid,i=Math.floor(t/n),s=Math.floor(e/n),o=this.treeAtCell(i,s);if(!o||o.type==="bush"||o.type==="glow")return null;if(o.hs)return Math.abs(t-o.x)<=o.hs&&Math.abs(e-o.z)<=o.hs?o:null;let c=o.type==="giant"||o.type==="darkoak"||o.type==="pillar_p"||o.type==="pillar"&&o.r>.55||o.type==="spire"||o.type==="spike"||o.type==="coral"?2:1,d=o.type==="spire"||o.type==="spike"||o.type==="coral"?-1:0;return t>=o.x+d&&t<o.x+d+c+(d?1:0)&&e>=o.z+d&&e<o.z+d+c+(d?1:0)?o:null}surface(t,e,n){let i=this.track.near(t,e);n.d=i.d,n.s=i.s,n.lat=i.lat;let s=i.d>=this.hw-.14&&i.d<=this.hw+1.24&&(i.lat>=0?this.track.kerbP[i.i]:this.track.kerbM[i.i])===1;if(n.kerb=s?1:0,i.d<this.flat&&i.d<this.runoff(t,e))return n.y=i.h+(s?.08:0),n.path=i.d<this.hw,n.fluid=0,n.smooth=!0,n.grip=n.path?1:s?.9:Math.max(.84,this.B.offGrip),n.drag=n.path?0:s?.04:this.B.offDrag*.3,n;let o=this.column(Math.floor(t),Math.floor(e));n.y=o.h,n.path=!1,n.fluid=o.fluid,n.smooth=!!o.smooth;let c=this.A,d=this.B.offGrip,l=this.B.offDrag;return o.top===c.ice?(d=.22,l=.05):o.top===c.stone||o.top===c.basalt_top?(d=.8,l=.15):o.top===c.nether_sand&&(d=.5,l=1.4),n.grip=d,n.drag=l,n}obstacle(t,e,n){let i=Math.floor(t),s=Math.floor(e),o=this.track.near(t,e);if(o.d<this.flat&&o.d<this.runoff(t,e))return null;if(this.st==="shore"&&this.inTunnel(o.s)&&o.d<this.runoff(t,e)+6)return o.h+2;let c=this.column(i,s);if(c.h>n+1.1)return c.h;let d=this.decorAt(i,s);if(d&&n+.5>d.y&&n<d.y+d.top)return d.y+d.top;let l=this.structGrid,a=this.structAt(Math.floor(t/l),Math.floor(e/l));if(a){let h=i-a.x,u=s-a.z,f=Math.floor(n+.4)-a.y;if(a.vox.has(be(h,f,u))||a.vox.has(be(h,f+1,u)))return n+1}let r=this.trunkAt(i,s);if(r){let h=r.type==="cactus"?r.y+2+Math.floor(r.r*3):r.hs?r.y+r.tall+6+(r.base||0):r.y+40;if(n+.5>r.y&&n<h)return h}return null}update(t,e,n,i,s=1,o=null){this.backdropMesh&&(this.backdropMesh.position.x=t,this.backdropMesh.position.z=e,this.backdropMesh.updateMatrix());let c=new Map,d=[[t,e],...o||[]];this.want=c;let l=512,a=Math.floor((t-i)/l),r=Math.floor((t+i)/l),h=Math.floor((e-i)/l),u=Math.floor((e+i)/l),f=(x,y,b)=>{let C=x+b/2,U=y+b/2,H=Math.max(0,Math.abs(t-C)-b/2),B=Math.max(0,Math.abs(e-U)-b/2),F=Math.hypot(H,B);if(F>i)return;let W=F;for(let Z=0;Z+1<d.length;Z++){let Et=d[Z][0],wt=d[Z][1],Pt=d[Z+1][0]-Et,Xt=d[Z+1][1]-wt,j=Pt*Pt+Xt*Xt,Y=j>1?At(((C-Et)*Pt+(U-wt)*Xt)/j,0,1):0,w=Math.max(0,Math.abs(Et+Pt*Y-C)-b/2),P=Math.max(0,Math.abs(wt+Xt*Y-U)-b/2);W=Math.min(W,Math.hypot(w,P))}let ct=Math.min(F,W*1.35),it=b/ie,mt=this.track.near(C,U,!1),xt=mt.d>1e8?1e9:Math.max(0,mt.d-b*.71),gt=this.noCorridor||xt<b*2.2+40;if(it>1&&ct<b*.9*s&&gt){let Z=b/2;f(x,y,Z),f(x+Z,y,Z),f(x,y+Z,Z),f(x+Z,y+Z,Z);return}let _t=Math.min(F,W*.65)+it*5;c.set(x+","+y+","+it,{ox:x,oz:y,S:it,dist:_t})};for(let x=a;x<=r;x++)for(let y=h;y<=u;y++)f(x*l,y*l,l);let p=n>=20?n*.6:this.uploadBudgetMs,m=n>=20?18:this.maxUploadsPerFrame;this._drainUploads(p,m);let g=[];for(let[x,y]of c)this.tiles.has(x)||g.push([x,y]);g.sort((x,y)=>x[1].dist-y[1].dist);let v;if(this.pool&&this.pool.ok){for(let[x,y]of g)if(!this.inflight.has(x)){if(!this.pool.request(this,x,y.ox,y.oz,y.S))break;this.inflight.add(x)}v=g.length+this._uploadQueue.length}else{let x=performance.now(),y=0;for(let[b,C]of g){if(y>0&&performance.now()-x>n)break;this.tiles.set(b,this.buildTile(C.ox,C.oz,C.S)),y++}v=g.length-y}for(let[x,y]of this.tiles){if(c.has(x))continue;let b=y.ox,C=y.oz,U=y.S*ie,H=!0;for(let[B,F]of c)if(!this.tiles.has(B)&&F.ox<b+U&&F.ox+F.S*ie>b&&F.oz<C+U&&F.oz+F.S*ie>C){H=!1;break}H&&(this.disposeTile(y),this.tiles.delete(x))}return v}disposeTile(t){for(let e of t.meshes)this.group.remove(e),e.geometry.dispose()}_drainUploads(t=this.uploadBudgetMs,e=this.maxUploadsPerFrame){let n=this._uploadQueue;if(!n.length)return 0;n.length>1&&this.want&&n.sort((o,c)=>{let d=this.want.get(o.k),l=this.want.get(c.k);return(d?d.dist:1e9)-(l?l.dist:1e9)});let i=performance.now(),s=0;for(;n.length&&s<e&&!(s>0&&performance.now()-i>t);){let o=n.shift();this.tiles.has(o.k)||this.want&&!this.want.has(o.k)||(this.tiles.set(o.k,this.meshesFrom(o.parts,o.ox,o.oz,o.S)),s++)}return s}receive(t,e,n,i,s){this.inflight.delete(t),!(this.tiles.has(t)||this.want&&!this.want.has(t))&&(this._uploadQueue.push({k:t,ox:e,oz:n,S:i,parts:s}),this._preloadCb&&this._preloadCb())}preloadTrackTiles(t=null,e={}){let n=performance.now(),i=this.track,s=i.N,o=e.range??420,c=e.detail??1,d=e.lookDist??540,l=e.timeoutMs??2400,a=e.startS??s-30,r=(Math.round(a)%s+s)%s,h=i.X[r],u=i.Z[r],f=[];for(let v=32;v<=d;v+=36){let x=(r+v)%s;f.push([i.X[x],i.Z[x]])}this.update(h,u,12,o,c,f);let p=this.want?this.want.size:0,m=()=>{if(!this.want)return 0;let v=0;for(let x of this.want.keys())this.tiles.has(x)&&v++;return v},g=m();return t&&t(g,p),g>=p||p===0?Promise.resolve({done:g,total:p,ms:performance.now()-n}):new Promise(v=>{let x=!1,y=()=>{if(x)return;x=!0,this._preloadCb=null,this._drainUploads(24,64);let C=m();t&&t(C,p),v({done:C,total:p,ms:performance.now()-n})},b=()=>{if(x)return;this.update(h,u,14,o,c,f);let C=m();if(t&&t(C,p),C>=p||performance.now()-n>=l){y();return}typeof requestAnimationFrame=="function"?requestAnimationFrame(b):setTimeout(b,8)};this._preloadCb=()=>{if(x)return;this._drainUploads(6,8);let C=m();t&&t(C,p),C>=p&&y()},b()})}buildTile(t,e,n){return this.meshesFrom(this.buildTileData(t,e,n),t,e,n)}meshesFrom(t,e,n,i){let s=[];for(let o of t){let c=new ne(Me.toGeometry(o.a),this.mats[o.kind]);c.position.set(e,0,n),c.castShadow=o.cast,c.receiveShadow=!0,c.matrixAutoUpdate=!1,c.updateMatrix(),this.group.add(c),s.push(c)}return{meshes:s,S:i,ox:e,oz:n}}buildTileData(t,e,n){let i=this.A,s=ie,o=s+2,c=s+1,d=this._tileBufs,{hg:l,top:a,sideTop:r,sub:h,deep:u,fl:f,sm:p,band:m,dd:g,ch:v,fmask:x}=d;for(let w=0;w<o;w++)for(let P=0;P<o;P++){let M=this.column(t+(P-1)*n,e+(w-1)*n),S=w*o+P;l[S]=M.h,a[S]=M.top,r[S]=M.sideTop,h[S]=M.sub,u[S]=M.deep,f[S]=M.fluid,p[S]=M.smooth,m[S]=M.band,g[S]=M.d}for(let w=1;w<=s;w++)for(let P=1;P<=s;P++){let M=w*o+P;if(p[M]||a[M]===i.ice||f[M])continue;let S=l[M];Math.max(Math.abs(S-l[M-1]),Math.abs(S-l[M+1]),Math.abs(S-l[M-o]),Math.abs(S-l[M+o]))/n>=2.5&&a[M]!==i.snow&&(a[M]=this.cliff,r[M]=this.cliff,h[M]=this.cliff)}for(let w=0;w<c;w++)for(let P=0;P<c;P++){let M=this.track.near(t+P*n,e+w*n,!1);v[w*c+P]=M.d<1e8?M.h:0}let y=this.st!=="nether",b=this._geoSolid;b.reset(y);let C=this._geoPlant;C.reset(y);let U=this._geoWater;U.reset(!1);let H=this._geoLava;H.reset(!1);let B=this.aoStrength,F=[1,1-.24*B,1-.42*B,1-.58*B],W=[1,1-.14*B,1-.28*B,1-.42*B],ct=[.8,.8,.88,.88,1,.62],it=[i.tc_orange,i.tc_white,i.tc_red,i.tc_yellow,i.tc_orange,i.tc_brown,i.tc_lgray,i.tc_red],mt=!1,xt=!1;x.fill(0);for(let w=1;w<=s;w++)for(let P=1;P<=s;P++){let M=w*o+P,S=l[M],R=(P-1)*n,D=(w-1)*n,A=R+n,I=D+n,E=t+R,L=e+D,N=v[(w-1)*c+P-1],$=v[(w-1)*c+P],pt=v[w*c+P],Q=v[w*c+P-1];if(p[M])b.topH(R,D,A,I,N,$,pt,Q,a[M],E,L);else{let G=S+.5,tt=l[M-1]>G?1:0,O=l[M+1]>G?1:0,V=l[M-o]>G?1:0,X=l[M+o]>G?1:0,et=l[M-o-1]>G?1:0,K=l[M-o+1]>G?1:0,q=l[M+o+1]>G?1:0,ht=l[M+o-1]>G?1:0;b.top(R,D,A,I,S,a[M],F[tt&&V?3:tt+V+et],F[O&&V?3:O+V+K],F[O&&X?3:O+X+q],F[tt&&X?3:tt+X+ht],E,L)}for(let G=0;G<4;G++){let tt=G===0?1:G===1?-1:0,O=G===2?1:G===3?-1:0,V=(w+O)*o+P+tt,X=l[V],et=S;if(p[M]){if(p[V])continue;et=Math.min(G===0?$:G===1?N:G===2?Q:N,G===0?pt:G===1?Q:G===2?pt:$)}else p[V]&&(X-=.4);if((P+tt===0||P+tt===o-1||w+O===0||w+O===o-1)&&(X=Math.min(X,et)-4),X>=et-.001)continue;let q=et,ht=ct[G],dt=G<2?0:G===2?-1:1,ft=G<2?G===0?1:-1:0,ut=l[(w+O-ft)*o+P+tt-dt],nt=l[(w+O+ft)*o+P+tt+dt],st=ut>q-.5?1:0,rt=nt>q-.5?1:0,yt=ht*(st?F[1]:1),Ps=ht*(rt?F[1]:1),Se=(It,qt,sn)=>{if(qt-It<=.001)return;let Ci=It<=X+.01,Pi=Ci?ht*F[ut>It+.4?2:1]:ht*(ut>It+.4?F[1]:1),Is=Ci?ht*F[nt>It+.4?2:1]:ht*(nt>It+.4?F[1]:1),Ls=qt>=q-.01?yt:ht*(ut>qt-.4?F[1]:1),Ds=qt>=q-.01?Ps:ht*(nt>qt-.4?F[1]:1);b.side(G,R,D,A,I,It,qt,sn,Pi,E,L,Pi,Ls,Ds,Is)};if(n>=4)Se(X,q,q-X<=1.5?r[M]:m[M]?i.tc_orange:h[M]);else if(m[M]){Se(Math.max(X,q-1),q,r[M]);for(let It=Math.floor(q)-1;It>=Math.floor(X);It-=1){let qt=Math.max(X,It),sn=Math.min(q-1,It+1);sn>qt&&Se(qt,sn,it[(Math.floor(It/2)%8+8)%8])}}else Se(Math.max(X,q-1),q,r[M]),Se(Math.max(X,q-4),q-1,h[M]),Se(X,q-4,u[M])}if(f[M]===1&&this.water>S?(x[(w-1)*s+(P-1)]=1,mt=!0):f[M]===2&&this.lava>S&&(x[(w-1)*s+(P-1)]=2,xt=!0),n===1&&(!f[M]||f[M]===1&&this.st==="shore")&&!p[M]){let G=this.plantFor(E,L,a[M],S);if(G>=0)C.cross(R+.5,S,D+.5,G,z(E,L,77));else if(G===-2){let tt=3+Math.floor(z(E,L,78)*5);for(let O=0;O<tt;O++)C.cross(R+.5,S+O,D+.5,i.p_papyrus,z(E,L,77))}else if(G===-3){let tt=6+Math.floor(z(E,L,78)*14);for(let O=0;O<tt;O++)C.cross(R+.5,S+O,D+.5,i.p_kelp,z(E,L,77))}}n===1&&f[M]===1&&(this.st==="jungle"||this.st==="taiga")&&z(E,L,91)<.045*this.floraDensity&&C.top(R,D,A,I,this.water-.09,i.waterlily,1,1,1,1,E,L)}if(mt||xt)for(let w=0;w<s;w++)for(let P=0;P<s;P++){let M=x[w*s+P];if(!M)continue;let S=1;for(;P+S<s&&x[w*s+P+S]===M;)S++;let R=1;t:for(;w+R<s;){let L=(w+R)*s+P;for(let N=0;N<S;N++)if(x[L+N]!==M)break t;R++}for(let L=0;L<R;L++){let N=(w+L)*s+P;for(let $=0;$<S;$++)x[N+$]=0}let D=P*n,A=w*n,I=(P+S)*n,E=(w+R)*n;M===1?U.flat(D,A,I,E,this.water-.12):H.top(D,A,I,E,this.lava-.12,i.lava,1,1,1,1,t+D,e+A)}let gt=this.treeGrid,_t=7,Z=s*n,Et=Math.floor((t-_t)/gt),wt=Math.floor((t+Z+_t)/gt),Pt=Math.floor((e-_t)/gt),Xt=Math.floor((e+Z+_t)/gt);if(n<=this.voxTreeMaxS){let w=this._voxMap;w.clear();let P=(A,I,E,L,N=!1,$=!1)=>{let pt=A-t,Q=E-e;if(pt<-1||Q<-1||pt>Z||Q>Z||I<0||I>255)return;let G=I<<16|Q+1<<8|pt+1,tt=w.get(G);tt!==void 0&&!(tt&256)&&N||w.set(G,L|(N?256:0)|($?512:0))};for(let A=Pt;A<=Xt;A++)for(let I=Et;I<=wt;I++){let E=this.treeAtCell(I,A);E&&this.buildTree(E,P)}for(let A=Math.floor((e-4)/Jt);A<=Math.floor((e+Z+4)/Jt);A++)for(let I=Math.floor((t-4)/Jt);I<=Math.floor((t+Z+4)/Jt);I++){let E=this.decorAtCell(I,A);E&&this.buildDecor(E,P)}let M=(A,I)=>{let E=At(Math.floor(A/n)+1,0,o-1),L=At(Math.floor(I/n)+1,0,o-1);return l[L*o+E]};this.st==="shore"&&this.buildStreet(t,e,Z,P),this.isCave&&this.buildCaveVault(t,e,Z,P),this.track.cross&&this.buildBridge(t,e,Z,P);let S={[i.leaves]:i.leaves_o,[i.jungleleaves]:i.jungleleaves_o,[i.pine_needles]:i.pine_needles_o,[i.aspen_leaves]:i.aspen_leaves_o,[i.acacia_leaves]:i.acacia_leaves_o,[i.cherry_leaves]:i.cherry_leaves_o,[i.darkoak_leaves]:i.darkoak_leaves_o},R=(A,I,E)=>I<0||I<M(A,E)-.01?1:A<-1||E<-1||A>Z||E>Z||I>255?0:w.get(I<<16|E+1<<8|A+1)!==void 0?1:0,D=(A,I,E,L)=>L[A&&I?3:A+I+E];for(let[A,I]of w){let E=(A&255)-1,L=(A>>8&255)-1,N=A>>16;if(E<0||L<0||E>=Z||L>=Z||N<M(E,L)-.01)continue;let $=I&255,pt=!!(I&256);pt&&n>1&&($=S[$]??$);let Q=pt?W:F;for(let G=0;G<6;G++){let tt=E+(G===0?1:G===1?-1:0),O=N+(G===4?1:G===5?-1:0),V=L+(G===2?1:G===3?-1:0),X=w.get(O<<16|V+1<<8|tt+1);if(X!==void 0&&(!(X&256)||pt)||O<M(tt,V)-.01)continue;let et=$;G>=4&&!pt&&($===i.tree?et=i.tree_top:$===i.jungletree?et=i.jungletree_top:$===i.pine?et=i.pine_top:$===i.aspen?et=i.aspen_top:$===i.cherry_log?et=i.cherry_log_top:$===i.darkoak?et=i.darkoak_top:$===i.mush_stem?et=i.mush_stem:$===i.crimson_stem||$===i.warped_stem?et=$:$===i.acacia?et=i.acacia_top:$===i.cactus?et=i.cactus_top:$===i.basalt&&(et=i.basalt_top));let K=pt?G===5?.65:G===4?1:.9:ct[G],q,ht,dt,ft;if(G===0){let ut=R(tt,N-1,L),nt=R(tt,N+1,L),st=R(tt,N,L-1),rt=R(tt,N,L+1);q=K*D(ut,st,R(tt,N-1,L-1),Q),ht=K*D(nt,st,R(tt,N+1,L-1),Q),dt=K*D(nt,rt,R(tt,N+1,L+1),Q),ft=K*D(ut,rt,R(tt,N-1,L+1),Q)}else if(G===1){let ut=R(tt,N-1,L),nt=R(tt,N+1,L),st=R(tt,N,L-1),rt=R(tt,N,L+1);q=K*D(ut,rt,R(tt,N-1,L+1),Q),ht=K*D(nt,rt,R(tt,N+1,L+1),Q),dt=K*D(nt,st,R(tt,N+1,L-1),Q),ft=K*D(ut,st,R(tt,N-1,L-1),Q)}else if(G===2){let ut=R(E-1,N,V),nt=R(E+1,N,V),st=R(E,N-1,V),rt=R(E,N+1,V);q=K*D(nt,st,R(E+1,N-1,V),Q),ht=K*D(nt,rt,R(E+1,N+1,V),Q),dt=K*D(ut,rt,R(E-1,N+1,V),Q),ft=K*D(ut,st,R(E-1,N-1,V),Q)}else if(G===3){let ut=R(E-1,N,V),nt=R(E+1,N,V),st=R(E,N-1,V),rt=R(E,N+1,V);q=K*D(ut,st,R(E-1,N-1,V),Q),ht=K*D(ut,rt,R(E-1,N+1,V),Q),dt=K*D(nt,rt,R(E+1,N+1,V),Q),ft=K*D(nt,st,R(E+1,N-1,V),Q)}else if(G===4){let ut=R(E-1,O,L),nt=R(E+1,O,L),st=R(E,O,L-1),rt=R(E,O,L+1);q=K*D(ut,st,R(E-1,O,L-1),Q),ht=K*D(ut,rt,R(E-1,O,L+1),Q),dt=K*D(nt,rt,R(E+1,O,L+1),Q),ft=K*D(nt,st,R(E+1,O,L-1),Q)}else{let ut=R(E-1,O,L),nt=R(E+1,O,L),st=R(E,O,L-1),rt=R(E,O,L+1);q=K*D(ut,st,R(E-1,O,L-1),Q),ht=K*D(nt,st,R(E+1,O,L-1),Q),dt=K*D(nt,rt,R(E+1,O,L+1),Q),ft=K*D(ut,rt,R(E-1,O,L+1),Q)}b.cubeAO(G,E,N,L,et,q,ht,dt,ft,t,e)}}}else{if(n===2)for(let w=Math.floor(e/Jt);w<=Math.floor((e+Z)/Jt);w++)for(let P=Math.floor(t/Jt);P<=Math.floor((t+Z)/Jt);P++){let M=this.decorAtCell(P,w);if(!M||M.type!=="rock")continue;let S=M.x-t,R=M.z-e;S<0||R<0||S>=Z||R>=Z||b.box(S+.5-M.rad,M.y,R+.5-M.rad,S+.5+M.rad,M.y+M.rad+.6,R+.5+M.rad,this.st==="arctic"?i.snow:this.st==="desert"?i.desert_stone:this.st==="nether"?i.netherrack:this.st==="deepdark"?i.basalt:this.st==="plains"?i.dry_grass:this.st==="badlands"?i.tc_orange:this.st==="ocean"||this.st==="shore"||this.st==="peaks"?i.stone:i.mossycobble,.85,t,e)}if(this.isCave&&n<=8){let w=this.hw+22;for(let P=1;P<=s;P++)for(let M=1;M<=s;M++){let S=P*o+M;if(g[S]>w)continue;let R=(M-1)*n,D=(P-1)*n,A=R+n,I=D+n,E=t+R,L=e+D,N=At(g[S]/w,0,1),$=l[S]+25-10*N*N;b.bottom(R,D,A,I,$,i.obsidian,.52,E,L)}}for(let w=Pt;w<=Xt;w++)for(let P=Et;P<=wt;P++){let M=this.treeAtCell(P,w);if(!M||n>=8&&(M.type==="bush"||M.type==="cactus"||M.type==="glow"||M.type==="deadbush")||n>=8&&z(P,w,404)>(n>=16?.1:.3))continue;let S=n>=16?1.8:n>=8?1.45:1,R=M.x-t,D=M.z-e;if(R<0||D<0||R>=Z||D>=Z)continue;let A=this.treeProxy(M);if(A)if(A.trunk&&A.y0>0&&b.box(R+.5-.5,M.y,D,R+1,M.y+A.y0,D+1,A.trunk,.9,t,e),A.solid||(A.rad*=S),A.cone){let E=A.y1-A.y0;for(let L=0;L<3;L++){let N=A.rad*(1-L/3)+.5;b.box(R+.5-N,M.y+A.y0+E*L/3,D+.5-N,R+.5+N,M.y+A.y0+E*(L+1)/3,D+.5+N,A.tile,.85,t,e)}}else b.box(R+.5-A.rad,M.y+A.y0,D+.5-A.rad,R+.5+A.rad,M.y+A.y1,D+.5+A.rad,A.tile,.85,t,e)}}if(n<=this.structMaxS){let w=(P,M,S)=>F[P&&M?3:P+M+S];for(let P of this.structsNear(t,e,t+Z,e+Z)){if(P.x<t||P.x>=t+Z||P.z<e||P.z>=e+Z)continue;let M=P.vox,S=(R,D,A)=>{let I=M.get(be(R,D,A));return I!==void 0&&I!==i.glass&&I!==i.vine&&I!==i.water?1:0};for(let[R,D]of M){let A=(R&255)-128,I=(R>>16)-64,E=(R>>8&255)-128,L=P.x+A,N=P.z+E,$=P.y+I,pt=A*1e3+E,Q=P.ground.get(pt);if(Q===void 0&&(Q=this.column(L,N).h,P.ground.set(pt,Q)),$<Q-1.01)continue;let G=L-t,tt=N-e;for(let O=0;O<6;O++){let V=A+(O===0?1:O===1?-1:0),X=I+(O===4?1:O===5?-1:0),et=E+(O===2?1:O===3?-1:0),K=M.get(be(V,X,et));if(K!==void 0&&K!==i.glass&&K!==i.vine&&K!==i.water&&D!==i.vine||K!==void 0&&D===i.vine&&K===i.vine)continue;let q=ct[O],ht,dt,ft,ut;if(O===0){let nt=S(V,I-1,E),st=S(V,I+1,E),rt=S(V,I,E-1),yt=S(V,I,E+1);ht=q*w(nt,rt,S(V,I-1,E-1)),dt=q*w(st,rt,S(V,I+1,E-1)),ft=q*w(st,yt,S(V,I+1,E+1)),ut=q*w(nt,yt,S(V,I-1,E+1))}else if(O===1){let nt=S(V,I-1,E),st=S(V,I+1,E),rt=S(V,I,E-1),yt=S(V,I,E+1);ht=q*w(nt,yt,S(V,I-1,E+1)),dt=q*w(st,yt,S(V,I+1,E+1)),ft=q*w(st,rt,S(V,I+1,E-1)),ut=q*w(nt,rt,S(V,I-1,E-1))}else if(O===2){let nt=S(A-1,I,et),st=S(A+1,I,et),rt=S(A,I-1,et),yt=S(A,I+1,et);ht=q*w(st,rt,S(A+1,I-1,et)),dt=q*w(st,yt,S(A+1,I+1,et)),ft=q*w(nt,yt,S(A-1,I+1,et)),ut=q*w(nt,rt,S(A-1,I-1,et))}else if(O===3){let nt=S(A-1,I,et),st=S(A+1,I,et),rt=S(A,I-1,et),yt=S(A,I+1,et);ht=q*w(nt,rt,S(A-1,I-1,et)),dt=q*w(nt,yt,S(A-1,I+1,et)),ft=q*w(st,yt,S(A+1,I+1,et)),ut=q*w(st,rt,S(A+1,I-1,et))}else if(O===4){let nt=S(A-1,X,E),st=S(A+1,X,E),rt=S(A,X,E-1),yt=S(A,X,E+1);ht=q*w(nt,rt,S(A-1,X,E-1)),dt=q*w(nt,yt,S(A-1,X,E+1)),ft=q*w(st,yt,S(A+1,X,E+1)),ut=q*w(st,rt,S(A+1,X,E-1))}else{let nt=S(A-1,X,E),st=S(A+1,X,E),rt=S(A,X,E-1),yt=S(A,X,E+1);ht=q*w(nt,rt,S(A-1,X,E-1)),dt=q*w(st,rt,S(A+1,X,E-1)),ft=q*w(st,yt,S(A+1,X,E+1)),ut=q*w(nt,yt,S(A-1,X,E+1))}b.cubeAO(O,G,$,tt,D,ht,dt,ft,ut,t,e)}}}}let j=[],Y=(w,P,M)=>{w.count&&j.push({kind:P,cast:M,a:w.arrays()})};return Y(b,"solid",n<=2),Y(C,"plant",!1),Y(U,"water",!1),Y(H,"lava",!1),j}plantFor(t,e,n,i=0){let s=this.floraDensity;if(s<=0)return-1;let o=z(t,e,31);if(s<1&&z(t,e,37)>s)return-1;let c=this.A,d=this.st,l=this.noise3.n2(t/18,e/18);if(d==="taiga"&&n===c.grass){if(o<.2+.15*l)return o<.12?c.p_grass:c.p_grass2;if(l>.3&&o<.45)return[c.p_rose,c.p_dandelion,c.p_tulip,c.p_viola][Math.floor(o*1e3)&3]}else if(d==="jungle"&&(n===c.litter||n===c.grass)){if(l>.35&&o<.12)return-2;if(o<.3)return o<.16?c.p_junglegrass:c.p_fern;if(o<.34)return c.p_grass2}else if(d==="desert"){if(o<.012)return c.p_dry_shrub;if(o<.02)return c.p_dry_grass}else if(d==="nether"){if((n===c.crimson_nylium||n===c.warped_nylium)&&o<.08||o<.012)return c.p_mushroom}else if(d==="plains"&&n===c.grass){if(l>.25&&o<.3)return o<.22?c.p_dandelion:c.p_grass2;if(o<.22)return o<.14?c.p_grass:c.p_grass2;if(l<-.4&&o<.38)return[c.p_rose,c.p_tulip,c.p_viola,c.p_dandelion][Math.floor(o*1e3)&3]}else if(d==="shore"){if(i<this.water-.5)return n===c.sand&&o<.14?c.p_seagrass:n!==c.sand&&n!==c.gravel&&o<.12?o<.06?c.p_coral_a:c.p_coral_b:n===c.gravel&&l>.2&&o<.05&&i<this.water-6?-3:-1;if(n===c.grass){if(o<.16)return c.p_grass;if(l>.35&&o<.22)return[c.p_rose,c.p_dandelion][Math.floor(o*1e3)&1]}}else if(d==="ocean"){if(n===c.sand||n===c.silver_sand){if(l>.3&&o<.09)return-3;if(o<.18)return c.p_seagrass}else if(n===c.gravel){if(o<.06)return-3}else if(n!==c.clay&&o<.18)return o<.09?c.p_coral_a:c.p_coral_b}else if(d==="darkforest"){if(n===c.grass&&o<.24)return o<.14?c.p_grass:c.p_fern;if(n===c.coniferous_litter&&o<.06)return c.p_mushroom;if(n===c.moss&&o<.1)return c.p_fern}else if(d==="cherry"&&n===c.grass){if(o<.34+.22*Math.max(0,l))return o<.24?c.p_petals:c.p_grass;if(l<-.35&&o<.4)return c.p_grass2}else if(d==="meadow"&&n===c.grass){if(o<.18)return o<.11?c.p_grass2:c.p_grass;if(o<.22+.28*(.5+.5*l))return[c.p_rose,c.p_dandelion,c.p_tulip,c.p_viola][Math.floor(o*1e3)&3]}else if(d==="peaks"){if(n===c.grass&&o<.2)return o<.03?c.p_viola:c.p_grass;if(n===c.stone&&o<.01)return c.p_dry_shrub}else if(d==="badlands"){if(n===c.red_sand&&o<.012)return c.p_dry_shrub;if((n===c.grass||n===c.dry_dirt)&&o<.25)return c.p_dry_grass}else if(d==="arctic"&&n===c.snow){if(o<.008)return c.p_dry_shrub}else if(d==="deepdark"){if(n===c.moss&&o<.24)return o<.14?c.p_fern:c.p_grass;if((n===c.dark_prismarine||n===c.warped_nylium)&&o<.08)return c.p_mushroom}return-1}setQuality(t,e=!1){let n={low:{voxTreeMaxS:1,floraDensity:.45,aoStrength:.85,structMaxS:4},medium:{voxTreeMaxS:2,floraDensity:.75,aoStrength:1,structMaxS:8},high:{voxTreeMaxS:2,floraDensity:1,aoStrength:1,structMaxS:8},ultra:{voxTreeMaxS:2,floraDensity:1.2,aoStrength:1.08,structMaxS:8}},i=typeof t=="string"?n[t]||n.high:t||{};i.quality&&n[i.quality]&&Object.assign(i,n[i.quality]),i.voxTreeMaxS!=null&&(this.voxTreeMaxS=i.voxTreeMaxS),i.floraDensity!=null&&(this.floraDensity=i.floraDensity),i.aoStrength!=null&&(this.aoStrength=i.aoStrength),i.structMaxS!=null&&(this.structMaxS=i.structMaxS),this.pool&&this.pool.ok&&this.pool.setOptions({voxTreeMaxS:this.voxTreeMaxS,floraDensity:this.floraDensity,aoStrength:this.aoStrength,structMaxS:this.structMaxS}),e&&this.rebuildTiles()}rebuildTiles(){for(let t of this.tiles.values())this.disposeTile(t);this.tiles.clear(),this.inflight.clear(),this._uploadQueue.length=0}dispose(){this._preloadCb=null,this._uploadQueue.length=0;for(let t of this.tiles.values())this.disposeTile(t);if(this.tiles.clear(),this.backdropMesh&&(this.group.remove(this.backdropMesh),this.backdropMesh=null),this._roadMeshes){for(let t of this._roadMeshes)this.group.remove(t);this._roadMeshes.length=0}if(this._roadDisposables){for(let t of this._roadDisposables)t&&typeof t.dispose=="function"&&t.dispose();this._roadDisposables.length=0}}},Me=class _{constructor(t=2048,e=!0){this._cap=t,this.p=new Float32Array(t*3),this.nm=new Int8Array(t*3),this.uv=new Float32Array(t*2),this.tl=new Uint8Array(t),this.c=new Uint8Array(t*3),this.ix=new Uint32Array((t>>2)*6),this.vCount=0,this.iCount=0,this.count=0,this.mnx=1e9,this.mny=1e9,this.mnz=1e9,this.mxx=-1e9,this.mxy=-1e9,this.mxz=-1e9,this.coolAO=e}reset(t=this.coolAO){this.vCount=0,this.iCount=0,this.count=0,this.mnx=1e9,this.mny=1e9,this.mnz=1e9,this.mxx=-1e9,this.mxy=-1e9,this.mxz=-1e9,this.coolAO=t}_grow(t,e){if(t>this._cap){let n=this._cap;for(;n<t;)n<<=1;let i=new Float32Array(n*3);i.set(this.p),this.p=i;let s=new Int8Array(n*3);s.set(this.nm),this.nm=s;let o=new Float32Array(n*2);o.set(this.uv),this.uv=o;let c=new Uint8Array(n);c.set(this.tl),this.tl=c;let d=new Uint8Array(n*3);d.set(this.c),this.c=d,this._cap=n}if(e>this.ix.length){let n=this.ix.length||3072;for(;n<e;)n<<=1;let i=new Uint32Array(n);i.set(this.ix),this.ix=i}}_v(t,e,n,i,s,o,c,d,l,a){let r=this.vCount++,h=r*3,u=r*2;this.p[h]=t,this.p[h+1]=e,this.p[h+2]=n,this.nm[h]=Math.round(i*127),this.nm[h+1]=Math.round(s*127),this.nm[h+2]=Math.round(o*127),this.uv[u]=c,this.uv[u+1]=d,this.tl[r]=l;let f=a>1?1:a<0?0:a;if(this.coolAO&&f<.88){let p=(.88-f)*.14;this.c[h]=f*(1-p)*255+.5|0,this.c[h+1]=f*(1-p*.4)*255+.5|0,this.c[h+2]=Math.min(1,f*(1+p*.5))*255+.5|0}else{let p=f*255+.5|0;this.c[h]=p,this.c[h+1]=p,this.c[h+2]=p}t<this.mnx&&(this.mnx=t),t>this.mxx&&(this.mxx=t),e<this.mny&&(this.mny=e),e>this.mxy&&(this.mxy=e),n<this.mnz&&(this.mnz=n),n>this.mxz&&(this.mxz=n)}_q(t){let e=this.count*4,n=this.iCount,i=this.ix;t?(i[n]=e+1,i[n+1]=e+2,i[n+2]=e+3,i[n+3]=e+1,i[n+4]=e+3,i[n+5]=e):(i[n]=e,i[n+1]=e+1,i[n+2]=e+2,i[n+3]=e,i[n+4]=e+2,i[n+5]=e+3),this.iCount=n+6,this.count++}top(t,e,n,i,s,o,c,d,l,a,r,h){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let u=n-t,f=i-e;this._v(t,s,e,0,1,0,r,h,o,c),this._v(t,s,i,0,1,0,r,h+f,o,a),this._v(n,s,i,0,1,0,r+u,h+f,o,l),this._v(n,s,e,0,1,0,r+u,h,o,d),this._q(c+l<a+d)}flat(t,e,n,i,s){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,s,e,0,1,0,0,0,0,1),this._v(t,s,i,0,1,0,0,0,0,1),this._v(n,s,i,0,1,0,0,0,0,1),this._v(n,s,e,0,1,0,0,0,0,1),this._q(!1)}topH(t,e,n,i,s,o,c,d,l,a,r){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let h=n-t,u=i-e,f=(s+d-(o+c))/(2*h),p=(s+o-(d+c))/(2*u),m=Math.hypot(f,1,p),g=f/m,v=1/m,x=p/m;this._v(t,s,e,g,v,x,a,r,l,1),this._v(t,d,i,g,v,x,a,r+u,l,1),this._v(n,c,i,g,v,x,a+h,r+u,l,1),this._v(n,o,e,g,v,x,a+h,r,l,1),this._q(!1)}side(t,e,n,i,s,o,c,d,l,a,r,h=l,u=1,f=1,p=l){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),t===0?(this._v(i,o,n,1,0,0,r,o,d,h),this._v(i,c,n,1,0,0,r,c,d,u),this._v(i,c,s,1,0,0,r+(s-n),c,d,f),this._v(i,o,s,1,0,0,r+(s-n),o,d,p)):t===1?(this._v(e,o,s,-1,0,0,r+(s-n),o,d,h),this._v(e,c,s,-1,0,0,r+(s-n),c,d,u),this._v(e,c,n,-1,0,0,r,c,d,f),this._v(e,o,n,-1,0,0,r,o,d,p)):t===2?(this._v(i,o,s,0,0,1,a+(i-e),o,d,h),this._v(i,c,s,0,0,1,a+(i-e),c,d,u),this._v(e,c,s,0,0,1,a,c,d,f),this._v(e,o,s,0,0,1,a,o,d,p)):(this._v(e,o,n,0,0,-1,a,o,d,h),this._v(e,c,n,0,0,-1,a,c,d,u),this._v(i,c,n,0,0,-1,a+(i-e),c,d,f),this._v(i,o,n,0,0,-1,a+(i-e),o,d,p)),this._q(h+f<u+p)}cube(t,e,n,i,s,o,c,d){let l=e,a=e+1,r=i,h=i+1,u=n,f=n+1,p=c+e,m=d+i;t<4?this.side(t,l,r,a,h,u,f,s,o,p,m,o,o,o,o):t===4?this.top(l,r,a,h,f,s,o,o,o,o,p,m):this.bottom(l,r,a,h,u,s,o*.8,p,m)}cubeAO(t,e,n,i,s,o,c,d,l,a,r){let h=e,u=e+1,f=i,p=i+1,m=n,g=n+1,v=a+e,x=r+i;t<4?this.side(t,h,f,u,p,m,g,s,o,v,x,o,c,d,l):t===4?this.top(h,f,u,p,g,s,o,l,d,c,v,x):this.bottom(h,f,u,p,m,s,o,v,x,o,c,d,l)}bottom(t,e,n,i,s,o,c,d,l,a=c,r=c,h=c,u=c){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,s,e,0,-1,0,d,l,o,a),this._v(n,s,e,0,-1,0,d+(n-t),l,o,r),this._v(n,s,i,0,-1,0,d+(n-t),l+(i-e),o,h),this._v(t,s,i,0,-1,0,d,l+(i-e),o,u),this._q(a+h<r+u)}box(t,e,n,i,s,o,c,d,l,a){let r=l+t,h=a+n;this.top(t,n,i,o,s,c,d,d,d,d,r,h),this.bottom(t,n,i,o,e,c,d*.65,r,h);for(let u=0;u<4;u++){let f=u<2?d*.8:d*.88;this.side(u,t,n,i,o,e,s,c,f*.88,r,h,f*.88,f,f,f*.88)}}cross(t,e,n,i,s){(this.vCount+8>this._cap||this.iCount+12>this.ix.length)&&this._grow(this.vCount+8,this.iCount+12);let o=.45,c=1,d=s*Math.PI,l=Math.cos(d)*o,a=Math.sin(d)*o;this._v(t-l,e,n-a,0,1,0,0,0,i,.82),this._v(t-l,e+c,n-a,0,1,0,0,.999,i,1),this._v(t+l,e+c,n+a,0,1,0,.999,.999,i,1),this._v(t+l,e,n+a,0,1,0,.999,0,i,.82),this._q(!1),this._v(t+a,e,n-l,0,1,0,0,0,i,.82),this._v(t+a,e+c,n-l,0,1,0,0,.999,i,1),this._v(t-a,e+c,n+l,0,1,0,.999,.999,i,1),this._v(t-a,e,n+l,0,1,0,.999,0,i,.82),this._q(!1)}arrays(){let t=this.vCount,e=this.iCount,n=t>65535?this.ix.slice(0,e):new Uint16Array(this.ix.subarray(0,e));return{p:this.p.slice(0,t*3),nm:this.nm.slice(0,t*3),uv:this.uv.slice(0,t*2),tl:this.tl.slice(0,t),c:this.c.slice(0,t*3),ix:n,bs:[(this.mnx+this.mxx)*.5,(this.mny+this.mxy)*.5,(this.mnz+this.mxz)*.5,.5*Math.hypot(this.mxx-this.mnx,this.mxy-this.mny,this.mxz-this.mnz)]}}static toGeometry(t){let e=new $t;return e.setAttribute("position",new Mt(t.p,3)),e.setAttribute("normal",new Mt(t.nm,3,!0)),e.setAttribute("uv",new Mt(t.uv,2)),e.setAttribute("tl",new Mt(t.tl,1,!1)),e.setAttribute("color",new Mt(t.c,3,!0)),e.setIndex(new Mt(t.ix,1)),e.boundingSphere=new ze(new T(t.bs[0],t.bs[1],t.bs[2]),t.bs[3]),e}build(){return _.toGeometry(this.arrays())}};var Ge=null,Un=0;function Cs(_,t){!_||!t||(typeof _.setQuality=="function"&&(t.quality&&_.setQuality(t.quality),(t.floraDensity!=null||t.aoStrength!=null||t.structMaxS!=null)&&_.setQuality(t)),t.voxTreeMaxS!=null&&(_.voxTreeMaxS=t.voxTreeMaxS))}self.onmessage=_=>{let t=_.data;try{if(t.type==="init"){Un=t.gen,Ge=new Dn(t.biome,t.track,t.A,{}),Cs(Ge,t.opts);return}if(t.type==="opts"){t.gen===Un&&Ge&&Cs(Ge,t.opts);return}if(t.type==="job"){if(t.gen!==Un||!Ge){self.postMessage({type:"tile",gen:t.gen,key:t.key,parts:[]});return}let e=Ge.buildTileData(t.ox,t.oz,t.S),n=[];for(let i=0;i<e.length;i++){let s=e[i].a;n.push(s.p.buffer,s.nm.buffer,s.uv.buffer,s.tl.buffer,s.c.buffer,s.ix.buffer)}self.postMessage({type:"tile",gen:Un,key:t.key,ox:t.ox,oz:t.oz,S:t.S,parts:e},n)}}catch(e){self.postMessage({type:"error",msg:String(e&&e.stack||e)})}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
