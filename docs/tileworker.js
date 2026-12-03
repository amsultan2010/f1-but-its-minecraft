(()=>{var xs="169";var en=0,ys=1,bs=2;var ki=1;var Fi=100;var Oi=204,Bi=205;var zi=0,Hi=1,Vi=2,Pn=3,Gi=4,Wi=5,Xi=6,qi=7,Ms=0;var Ss=300;var In=1e3,He=1001,Yi=1002,ws=1003;var Bs=1006;var Ai=1008;var Es=1009;var zs=1015;var Ts=1023;var Ln=2300,ci=2301,Hn=2302,Zi=2400,$i=2401,Ji=2402;var As=0;var Ri="",Qt="srgb",Ci="srgb-linear",Hs="display-p3",Rs="display-p3-linear",hi="linear",Ki="srgb",ji="rec709",Qi="p3";var Ce=7680;var ts=519;var es=35044;var fn=2e3,ns=2001,Ge=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,t);t.target=null}}},Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tl=Math.PI/180,el=180/Math.PI;function ln(){let _=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nt[_&255]+Nt[_>>8&255]+Nt[_>>16&255]+Nt[_>>24&255]+"-"+Nt[t&255]+Nt[t>>8&255]+"-"+Nt[t>>16&15|64]+Nt[t>>24&255]+"-"+Nt[e&63|128]+Nt[e>>8&255]+"-"+Nt[e>>16&255]+Nt[e>>24&255]+Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function zt(_,t,e){return Math.max(t,Math.min(e,_))}function Vs(_,t){return(_%t+t)%t}function Vn(_,t,e){return(1-e)*_+e*t}function $e(_,t){switch(t.constructor){case Float32Array:return _;case Uint32Array:return _/4294967295;case Uint16Array:return _/65535;case Uint8Array:return _/255;case Int32Array:return Math.max(_/2147483647,-1);case Int16Array:return Math.max(_/32767,-1);case Int8Array:return Math.max(_/127,-1);default:throw new Error("Invalid component type.")}}function Ot(_,t){switch(t.constructor){case Float32Array:return _;case Uint32Array:return Math.round(_*4294967295);case Uint16Array:return Math.round(_*65535);case Uint8Array:return Math.round(_*255);case Int32Array:return Math.round(_*2147483647);case Int16Array:return Math.round(_*32767);case Int8Array:return Math.round(_*127);default:throw new Error("Invalid component type.")}}var Tt=class _{constructor(t=0,e=0){_.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*i+t.x,this.y=s*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ct=class _{constructor(t,e,n,i,s,o,h,f,l){_.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,h,f,l)}set(t,e,n,i,s,o,h,f,l){let a=this.elements;return a[0]=t,a[1]=i,a[2]=h,a[3]=e,a[4]=s,a[5]=f,a[6]=n,a[7]=o,a[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],h=n[3],f=n[6],l=n[1],a=n[4],r=n[7],u=n[2],c=n[5],d=n[8],p=i[0],m=i[3],g=i[6],v=i[1],x=i[4],y=i[7],S=i[2],P=i[5],R=i[8];return s[0]=o*p+h*v+f*S,s[3]=o*m+h*x+f*P,s[6]=o*g+h*y+f*R,s[1]=l*p+a*v+r*S,s[4]=l*m+a*x+r*P,s[7]=l*g+a*y+r*R,s[2]=u*p+c*v+d*S,s[5]=u*m+c*x+d*P,s[8]=u*g+c*y+d*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],h=t[5],f=t[6],l=t[7],a=t[8];return e*o*a-e*h*l-n*s*a+n*h*f+i*s*l-i*o*f}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],h=t[5],f=t[6],l=t[7],a=t[8],r=a*o-h*l,u=h*f-a*s,c=l*s-o*f,d=e*r+n*u+i*c;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/d;return t[0]=r*p,t[1]=(i*l-a*n)*p,t[2]=(h*n-i*o)*p,t[3]=u*p,t[4]=(a*e-i*f)*p,t[5]=(i*s-h*e)*p,t[6]=c*p,t[7]=(n*f-l*e)*p,t[8]=(o*e-n*s)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,o,h){let f=Math.cos(s),l=Math.sin(s);return this.set(n*f,n*l,-n*(f*o+l*h)+o+t,-i*l,i*f,-i*(-l*o+f*h)+h+e,0,0,1),this}scale(t,e){return this.premultiply(Gn.makeScale(t,e)),this}rotate(t){return this.premultiply(Gn.makeRotation(-t)),this}translate(t,e){return this.premultiply(Gn.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Gn=new ct;function Gs(_){for(let t=_.length-1;t>=0;--t)if(_[t]>=65535)return!0;return!1}function is(_){return document.createElementNS("http://www.w3.org/1999/xhtml",_)}var ss=new ct().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),rs=new ct().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Je={[Ci]:{transfer:hi,primaries:ji,luminanceCoefficients:[.2126,.7152,.0722],toReference:_=>_,fromReference:_=>_},[Qt]:{transfer:Ki,primaries:ji,luminanceCoefficients:[.2126,.7152,.0722],toReference:_=>_.convertSRGBToLinear(),fromReference:_=>_.convertLinearToSRGB()},[Rs]:{transfer:hi,primaries:Qi,luminanceCoefficients:[.2289,.6917,.0793],toReference:_=>_.applyMatrix3(rs),fromReference:_=>_.applyMatrix3(ss)},[Hs]:{transfer:Ki,primaries:Qi,luminanceCoefficients:[.2289,.6917,.0793],toReference:_=>_.convertSRGBToLinear().applyMatrix3(rs),fromReference:_=>_.applyMatrix3(ss).convertLinearToSRGB()}},Ws=new Set([Ci,Rs]),qt={enabled:!0,_workingColorSpace:Ci,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(_){if(!Ws.has(_))throw new Error(`Unsupported working color space, "${_}".`);this._workingColorSpace=_},convert:function(_,t,e){if(this.enabled===!1||t===e||!t||!e)return _;let n=Je[t].toReference,i=Je[e].fromReference;return i(n(_))},fromWorkingColorSpace:function(_,t){return this.convert(_,this._workingColorSpace,t)},toWorkingColorSpace:function(_,t){return this.convert(_,t,this._workingColorSpace)},getPrimaries:function(_){return Je[_].primaries},getTransfer:function(_){return _===Ri?hi:Je[_].transfer},getLuminanceCoefficients:function(_,t=this._workingColorSpace){return _.fromArray(Je[t].luminanceCoefficients)}};function Ve(_){return _<.04045?_*.0773993808:Math.pow(_*.9478672986+.0521327014,2.4)}function Wn(_){return _<.0031308?_*12.92:1.055*Math.pow(_,.41666)-.055}var Pe,ui=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Pe===void 0&&(Pe=is("canvas")),Pe.width=t.width,Pe.height=t.height;let n=Pe.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Pe}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=is("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=Ve(s[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ve(e[n]/255)*255):e[n]=Ve(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xs=0,fi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xs++}),this.uuid=ln(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,h=i.length;o<h;o++)i[o].isDataTexture?s.push(Xn(i[o].image)):s.push(Xn(i[o]))}else s=Xn(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Xn(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap?ui.getDataURL(_):_.data?{data:Array.from(_.data),width:_.width,height:_.height,type:_.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var qs=0,We=class _ extends Ge{constructor(t=_.DEFAULT_IMAGE,e=_.DEFAULT_MAPPING,n=He,i=He,s=Bs,o=Ai,h=Ts,f=Es,l=_.DEFAULT_ANISOTROPY,a=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qs++}),this.uuid=ln(),this.name="",this.source=new fi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=h,this.internalFormat=null,this.type=f,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=a,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ss)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case In:t.x=t.x-Math.floor(t.x);break;case He:t.x=t.x<0?0:1;break;case Yi:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case In:t.y=t.y-Math.floor(t.y);break;case He:t.y=t.y<0?0:1;break;case Yi:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=Ss;We.DEFAULT_ANISOTROPY=1;var nn=class _{constructor(t=0,e=0,n=0,i=1){_.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,f=t.elements,l=f[0],a=f[4],r=f[8],u=f[1],c=f[5],d=f[9],p=f[2],m=f[6],g=f[10];if(Math.abs(a-u)<.01&&Math.abs(r-p)<.01&&Math.abs(d-m)<.01){if(Math.abs(a+u)<.1&&Math.abs(r+p)<.1&&Math.abs(d+m)<.1&&Math.abs(l+c+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,y=(c+1)/2,S=(g+1)/2,P=(a+u)/4,R=(r+p)/4,L=(d+m)/4;return x>y&&x>S?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=P/n,s=R/n):y>S?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=P/i,s=L/i):S<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(S),n=R/s,i=L/s),this.set(n,i,s,e),this}let v=Math.sqrt((m-d)*(m-d)+(r-p)*(r-p)+(u-a)*(u-a));return Math.abs(v)<.001&&(v=1),this.x=(m-d)/v,this.y=(r-p)/v,this.z=(u-a)/v,this.w=Math.acos((l+c+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var pe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,o,h){let f=n[i+0],l=n[i+1],a=n[i+2],r=n[i+3],u=s[o+0],c=s[o+1],d=s[o+2],p=s[o+3];if(h===0){t[e+0]=f,t[e+1]=l,t[e+2]=a,t[e+3]=r;return}if(h===1){t[e+0]=u,t[e+1]=c,t[e+2]=d,t[e+3]=p;return}if(r!==p||f!==u||l!==c||a!==d){let m=1-h,g=f*u+l*c+a*d+r*p,v=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let S=Math.sqrt(x),P=Math.atan2(S,g*v);m=Math.sin(m*P)/S,h=Math.sin(h*P)/S}let y=h*v;if(f=f*m+u*y,l=l*m+c*y,a=a*m+d*y,r=r*m+p*y,m===1-h){let S=1/Math.sqrt(f*f+l*l+a*a+r*r);f*=S,l*=S,a*=S,r*=S}}t[e]=f,t[e+1]=l,t[e+2]=a,t[e+3]=r}static multiplyQuaternionsFlat(t,e,n,i,s,o){let h=n[i],f=n[i+1],l=n[i+2],a=n[i+3],r=s[o],u=s[o+1],c=s[o+2],d=s[o+3];return t[e]=h*d+a*r+f*c-l*u,t[e+1]=f*d+a*u+l*r-h*c,t[e+2]=l*d+a*c+h*u-f*r,t[e+3]=a*d-h*r-f*u-l*c,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,o=t._order,h=Math.cos,f=Math.sin,l=h(n/2),a=h(i/2),r=h(s/2),u=f(n/2),c=f(i/2),d=f(s/2);switch(o){case"XYZ":this._x=u*a*r+l*c*d,this._y=l*c*r-u*a*d,this._z=l*a*d+u*c*r,this._w=l*a*r-u*c*d;break;case"YXZ":this._x=u*a*r+l*c*d,this._y=l*c*r-u*a*d,this._z=l*a*d-u*c*r,this._w=l*a*r+u*c*d;break;case"ZXY":this._x=u*a*r-l*c*d,this._y=l*c*r+u*a*d,this._z=l*a*d+u*c*r,this._w=l*a*r-u*c*d;break;case"ZYX":this._x=u*a*r-l*c*d,this._y=l*c*r+u*a*d,this._z=l*a*d-u*c*r,this._w=l*a*r+u*c*d;break;case"YZX":this._x=u*a*r+l*c*d,this._y=l*c*r+u*a*d,this._z=l*a*d-u*c*r,this._w=l*a*r-u*c*d;break;case"XZY":this._x=u*a*r-l*c*d,this._y=l*c*r-u*a*d,this._z=l*a*d+u*c*r,this._w=l*a*r+u*c*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],o=e[1],h=e[5],f=e[9],l=e[2],a=e[6],r=e[10],u=n+h+r;if(u>0){let c=.5/Math.sqrt(u+1);this._w=.25/c,this._x=(a-f)*c,this._y=(s-l)*c,this._z=(o-i)*c}else if(n>h&&n>r){let c=2*Math.sqrt(1+n-h-r);this._w=(a-f)/c,this._x=.25*c,this._y=(i+o)/c,this._z=(s+l)/c}else if(h>r){let c=2*Math.sqrt(1+h-n-r);this._w=(s-l)/c,this._x=(i+o)/c,this._y=.25*c,this._z=(f+a)/c}else{let c=2*Math.sqrt(1+r-n-h);this._w=(o-i)/c,this._x=(s+l)/c,this._y=(f+a)/c,this._z=.25*c}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,o=t._w,h=e._x,f=e._y,l=e._z,a=e._w;return this._x=n*a+o*h+i*l-s*f,this._y=i*a+o*f+s*h-n*l,this._z=s*a+o*l+n*f-i*h,this._w=o*a-n*h-i*f-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,o=this._w,h=o*t._w+n*t._x+i*t._y+s*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;let f=1-h*h;if(f<=Number.EPSILON){let c=1-e;return this._w=c*o+e*this._w,this._x=c*n+e*this._x,this._y=c*i+e*this._y,this._z=c*s+e*this._z,this.normalize(),this}let l=Math.sqrt(f),a=Math.atan2(l,h),r=Math.sin((1-e)*a)/l,u=Math.sin(e*a)/l;return this._w=o*r+this._w*u,this._x=n*r+this._x*u,this._y=i*r+this._y*u,this._z=s*r+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class _{constructor(t=0,e=0,n=0){_.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(as.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(as.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,o=t.y,h=t.z,f=t.w,l=2*(o*i-h*n),a=2*(h*e-s*i),r=2*(s*n-o*e);return this.x=e+f*l+o*r-h*a,this.y=n+f*a+h*l-s*r,this.z=i+f*r+s*a-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,o=e.x,h=e.y,f=e.z;return this.x=i*f-s*h,this.y=s*o-n*f,this.z=n*h-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qn.copy(this).projectOnVector(t),this.sub(qn)}reflect(t){return this.sub(qn.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qn=new w,as=new pe,be=class{constructor(t=new w(1/0,1/0,1/0),e=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yt.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yt.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yt.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,h=s.count;o<h;o++)t.isMesh===!0?t.getVertexPosition(o,Yt):Yt.fromBufferAttribute(s,o),Yt.applyMatrix4(t.matrixWorld),this.expandByPoint(Yt);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dn.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dn.copy(n.boundingBox)),dn.applyMatrix4(t.matrixWorld),this.union(dn)}let i=t.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yt),Yt.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ke),pn.subVectors(this.max,Ke),Ie.subVectors(t.a,Ke),Le.subVectors(t.b,Ke),De.subVectors(t.c,Ke),ce.subVectors(Le,Ie),he.subVectors(De,Le),ge.subVectors(Ie,De);let e=[0,-ce.z,ce.y,0,-he.z,he.y,0,-ge.z,ge.y,ce.z,0,-ce.x,he.z,0,-he.x,ge.z,0,-ge.x,-ce.y,ce.x,0,-he.y,he.x,0,-ge.y,ge.x,0];return!Yn(e,Ie,Le,De,pn)||(e=[1,0,0,0,1,0,0,0,1],!Yn(e,Ie,Le,De,pn))?!1:(mn.crossVectors(ce,he),e=[mn.x,mn.y,mn.z],Yn(e,Ie,Le,De,pn))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yt).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yt).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ie[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ie[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ie[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ie[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ie[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ie[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ie[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ie[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ie),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ie=[new w,new w,new w,new w,new w,new w,new w,new w],Yt=new w,dn=new be,Ie=new w,Le=new w,De=new w,ce=new w,he=new w,ge=new w,Ke=new w,pn=new w,mn=new w,_e=new w;function Yn(_,t,e,n,i){for(let s=0,o=_.length-3;s<=o;s+=3){_e.fromArray(_,s);let h=i.x*Math.abs(_e.x)+i.y*Math.abs(_e.y)+i.z*Math.abs(_e.z),f=t.dot(_e),l=e.dot(_e),a=n.dot(_e);if(Math.max(-Math.max(f,l,a),Math.min(f,l,a))>h)return!1}return!0}var Ys=new be,je=new w,Zn=new w,Xe=class{constructor(t=new w,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ys.setFromPoints(t).getCenter(n);let i=0;for(let s=0,o=t.length;s<o;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;je.subVectors(t,this.center);let e=je.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(je,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zn.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(je.copy(t.center).add(Zn)),this.expandByPoint(je.copy(t.center).sub(Zn))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},se=new w,$n=new w,gn=new w,ue=new w,Jn=new w,_n=new w,Kn=new w,di=class{constructor(t=new w,e=new w(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,se)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=se.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(se.copy(this.origin).addScaledVector(this.direction,e),se.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){$n.copy(t).add(e).multiplyScalar(.5),gn.copy(e).sub(t).normalize(),ue.copy(this.origin).sub($n);let s=t.distanceTo(e)*.5,o=-this.direction.dot(gn),h=ue.dot(this.direction),f=-ue.dot(gn),l=ue.lengthSq(),a=Math.abs(1-o*o),r,u,c,d;if(a>0)if(r=o*f-h,u=o*h-f,d=s*a,r>=0)if(u>=-d)if(u<=d){let p=1/a;r*=p,u*=p,c=r*(r+o*u+2*h)+u*(o*r+u+2*f)+l}else u=s,r=Math.max(0,-(o*u+h)),c=-r*r+u*(u+2*f)+l;else u=-s,r=Math.max(0,-(o*u+h)),c=-r*r+u*(u+2*f)+l;else u<=-d?(r=Math.max(0,-(-o*s+h)),u=r>0?-s:Math.min(Math.max(-s,-f),s),c=-r*r+u*(u+2*f)+l):u<=d?(r=0,u=Math.min(Math.max(-s,-f),s),c=u*(u+2*f)+l):(r=Math.max(0,-(o*s+h)),u=r>0?s:Math.min(Math.max(-s,-f),s),c=-r*r+u*(u+2*f)+l);else u=o>0?-s:s,r=Math.max(0,-(o*u+h)),c=-r*r+u*(u+2*f)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,r),i&&i.copy($n).addScaledVector(gn,u),c}intersectSphere(t,e){se.subVectors(t.center,this.origin);let n=se.dot(this.direction),i=se.dot(se)-n*n,s=t.radius*t.radius;if(i>s)return null;let o=Math.sqrt(s-i),h=n-o,f=n+o;return f<0?null:h<0?this.at(f,e):this.at(h,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,o,h,f,l=1/this.direction.x,a=1/this.direction.y,r=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),a>=0?(s=(t.min.y-u.y)*a,o=(t.max.y-u.y)*a):(s=(t.max.y-u.y)*a,o=(t.min.y-u.y)*a),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),r>=0?(h=(t.min.z-u.z)*r,f=(t.max.z-u.z)*r):(h=(t.max.z-u.z)*r,f=(t.min.z-u.z)*r),n>f||h>i)||((h>n||n!==n)&&(n=h),(f<i||i!==i)&&(i=f),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,se)!==null}intersectTriangle(t,e,n,i,s){Jn.subVectors(e,t),_n.subVectors(n,t),Kn.crossVectors(Jn,_n);let o=this.direction.dot(Kn),h;if(o>0){if(i)return null;h=1}else if(o<0)h=-1,o=-o;else return null;ue.subVectors(this.origin,t);let f=h*this.direction.dot(_n.crossVectors(ue,_n));if(f<0)return null;let l=h*this.direction.dot(Jn.cross(ue));if(l<0||f+l>o)return null;let a=-h*ue.dot(Kn);return a<0?null:this.at(a/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},te=class _{constructor(t,e,n,i,s,o,h,f,l,a,r,u,c,d,p,m){_.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,o,h,f,l,a,r,u,c,d,p,m)}set(t,e,n,i,s,o,h,f,l,a,r,u,c,d,p,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=o,g[9]=h,g[13]=f,g[2]=l,g[6]=a,g[10]=r,g[14]=u,g[3]=c,g[7]=d,g[11]=p,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ue.setFromMatrixColumn(t,0).length(),s=1/Ue.setFromMatrixColumn(t,1).length(),o=1/Ue.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,o=Math.cos(n),h=Math.sin(n),f=Math.cos(i),l=Math.sin(i),a=Math.cos(s),r=Math.sin(s);if(t.order==="XYZ"){let u=o*a,c=o*r,d=h*a,p=h*r;e[0]=f*a,e[4]=-f*r,e[8]=l,e[1]=c+d*l,e[5]=u-p*l,e[9]=-h*f,e[2]=p-u*l,e[6]=d+c*l,e[10]=o*f}else if(t.order==="YXZ"){let u=f*a,c=f*r,d=l*a,p=l*r;e[0]=u+p*h,e[4]=d*h-c,e[8]=o*l,e[1]=o*r,e[5]=o*a,e[9]=-h,e[2]=c*h-d,e[6]=p+u*h,e[10]=o*f}else if(t.order==="ZXY"){let u=f*a,c=f*r,d=l*a,p=l*r;e[0]=u-p*h,e[4]=-o*r,e[8]=d+c*h,e[1]=c+d*h,e[5]=o*a,e[9]=p-u*h,e[2]=-o*l,e[6]=h,e[10]=o*f}else if(t.order==="ZYX"){let u=o*a,c=o*r,d=h*a,p=h*r;e[0]=f*a,e[4]=d*l-c,e[8]=u*l+p,e[1]=f*r,e[5]=p*l+u,e[9]=c*l-d,e[2]=-l,e[6]=h*f,e[10]=o*f}else if(t.order==="YZX"){let u=o*f,c=o*l,d=h*f,p=h*l;e[0]=f*a,e[4]=p-u*r,e[8]=d*r+c,e[1]=r,e[5]=o*a,e[9]=-h*a,e[2]=-l*a,e[6]=c*r+d,e[10]=u-p*r}else if(t.order==="XZY"){let u=o*f,c=o*l,d=h*f,p=h*l;e[0]=f*a,e[4]=-r,e[8]=l*a,e[1]=u*r+p,e[5]=o*a,e[9]=c*r-d,e[2]=d*r-c,e[6]=h*a,e[10]=p*r+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zs,t,$s)}lookAt(t,e,n){let i=this.elements;return Vt.subVectors(t,e),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),fe.crossVectors(n,Vt),fe.lengthSq()===0&&(Math.abs(n.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),fe.crossVectors(n,Vt)),fe.normalize(),vn.crossVectors(Vt,fe),i[0]=fe.x,i[4]=vn.x,i[8]=Vt.x,i[1]=fe.y,i[5]=vn.y,i[9]=Vt.y,i[2]=fe.z,i[6]=vn.z,i[10]=Vt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,o=n[0],h=n[4],f=n[8],l=n[12],a=n[1],r=n[5],u=n[9],c=n[13],d=n[2],p=n[6],m=n[10],g=n[14],v=n[3],x=n[7],y=n[11],S=n[15],P=i[0],R=i[4],L=i[8],D=i[12],$=i[1],V=i[5],G=i[9],it=i[13],st=i[2],xt=i[6],gt=i[10],Rt=i[14],bt=i[3],ht=i[7],_t=i[11],Ct=i[15];return s[0]=o*P+h*$+f*st+l*bt,s[4]=o*R+h*V+f*xt+l*ht,s[8]=o*L+h*G+f*gt+l*_t,s[12]=o*D+h*it+f*Rt+l*Ct,s[1]=a*P+r*$+u*st+c*bt,s[5]=a*R+r*V+u*xt+c*ht,s[9]=a*L+r*G+u*gt+c*_t,s[13]=a*D+r*it+u*Rt+c*Ct,s[2]=d*P+p*$+m*st+g*bt,s[6]=d*R+p*V+m*xt+g*ht,s[10]=d*L+p*G+m*gt+g*_t,s[14]=d*D+p*it+m*Rt+g*Ct,s[3]=v*P+x*$+y*st+S*bt,s[7]=v*R+x*V+y*xt+S*ht,s[11]=v*L+x*G+y*gt+S*_t,s[15]=v*D+x*it+y*Rt+S*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],o=t[1],h=t[5],f=t[9],l=t[13],a=t[2],r=t[6],u=t[10],c=t[14],d=t[3],p=t[7],m=t[11],g=t[15];return d*(+s*f*r-i*l*r-s*h*u+n*l*u+i*h*c-n*f*c)+p*(+e*f*c-e*l*u+s*o*u-i*o*c+i*l*a-s*f*a)+m*(+e*l*r-e*h*c-s*o*r+n*o*c+s*h*a-n*l*a)+g*(-i*h*a-e*f*r+e*h*u+i*o*r-n*o*u+n*f*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],o=t[4],h=t[5],f=t[6],l=t[7],a=t[8],r=t[9],u=t[10],c=t[11],d=t[12],p=t[13],m=t[14],g=t[15],v=r*m*l-p*u*l+p*f*c-h*m*c-r*f*g+h*u*g,x=d*u*l-a*m*l-d*f*c+o*m*c+a*f*g-o*u*g,y=a*p*l-d*r*l+d*h*c-o*p*c-a*h*g+o*r*g,S=d*r*f-a*p*f-d*h*u+o*p*u+a*h*m-o*r*m,P=e*v+n*x+i*y+s*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/P;return t[0]=v*R,t[1]=(p*u*s-r*m*s-p*i*c+n*m*c+r*i*g-n*u*g)*R,t[2]=(h*m*s-p*f*s+p*i*l-n*m*l-h*i*g+n*f*g)*R,t[3]=(r*f*s-h*u*s-r*i*l+n*u*l+h*i*c-n*f*c)*R,t[4]=x*R,t[5]=(a*m*s-d*u*s+d*i*c-e*m*c-a*i*g+e*u*g)*R,t[6]=(d*f*s-o*m*s-d*i*l+e*m*l+o*i*g-e*f*g)*R,t[7]=(o*u*s-a*f*s+a*i*l-e*u*l-o*i*c+e*f*c)*R,t[8]=y*R,t[9]=(d*r*s-a*p*s-d*n*c+e*p*c+a*n*g-e*r*g)*R,t[10]=(o*p*s-d*h*s+d*n*l-e*p*l-o*n*g+e*h*g)*R,t[11]=(a*h*s-o*r*s-a*n*l+e*r*l+o*n*c-e*h*c)*R,t[12]=S*R,t[13]=(a*p*i-d*r*i+d*n*u-e*p*u-a*n*m+e*r*m)*R,t[14]=(d*h*i-o*p*i-d*n*f+e*p*f+o*n*m-e*h*m)*R,t[15]=(o*r*i-a*h*i+a*n*f-e*r*f-o*n*u+e*h*u)*R,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,o=t.x,h=t.y,f=t.z,l=s*o,a=s*h;return this.set(l*o+n,l*h-i*f,l*f+i*h,0,l*h+i*f,a*h+n,a*f-i*o,0,l*f-i*h,a*f+i*o,s*f*f+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,o){return this.set(1,n,s,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,o=e._y,h=e._z,f=e._w,l=s+s,a=o+o,r=h+h,u=s*l,c=s*a,d=s*r,p=o*a,m=o*r,g=h*r,v=f*l,x=f*a,y=f*r,S=n.x,P=n.y,R=n.z;return i[0]=(1-(p+g))*S,i[1]=(c+y)*S,i[2]=(d-x)*S,i[3]=0,i[4]=(c-y)*P,i[5]=(1-(u+g))*P,i[6]=(m+v)*P,i[7]=0,i[8]=(d+x)*R,i[9]=(m-v)*R,i[10]=(1-(u+p))*R,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Ue.set(i[0],i[1],i[2]).length(),o=Ue.set(i[4],i[5],i[6]).length(),h=Ue.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Zt.copy(this);let l=1/s,a=1/o,r=1/h;return Zt.elements[0]*=l,Zt.elements[1]*=l,Zt.elements[2]*=l,Zt.elements[4]*=a,Zt.elements[5]*=a,Zt.elements[6]*=a,Zt.elements[8]*=r,Zt.elements[9]*=r,Zt.elements[10]*=r,e.setFromRotationMatrix(Zt),n.x=s,n.y=o,n.z=h,this}makePerspective(t,e,n,i,s,o,h=fn){let f=this.elements,l=2*s/(e-t),a=2*s/(n-i),r=(e+t)/(e-t),u=(n+i)/(n-i),c,d;if(h===fn)c=-(o+s)/(o-s),d=-2*o*s/(o-s);else if(h===ns)c=-o/(o-s),d=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return f[0]=l,f[4]=0,f[8]=r,f[12]=0,f[1]=0,f[5]=a,f[9]=u,f[13]=0,f[2]=0,f[6]=0,f[10]=c,f[14]=d,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,n,i,s,o,h=fn){let f=this.elements,l=1/(e-t),a=1/(n-i),r=1/(o-s),u=(e+t)*l,c=(n+i)*a,d,p;if(h===fn)d=(o+s)*r,p=-2*r;else if(h===ns)d=s*r,p=-1*r;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return f[0]=2*l,f[4]=0,f[8]=0,f[12]=-u,f[1]=0,f[5]=2*a,f[9]=0,f[13]=-c,f[2]=0,f[6]=0,f[10]=p,f[14]=-d,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ue=new w,Zt=new te,Zs=new w(0,0,0),$s=new w(1,1,1),fe=new w,vn=new w,Vt=new w,os=new te,ls=new pe,Me=class _{constructor(t=0,e=0,n=0,i=_.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],o=i[4],h=i[8],f=i[1],l=i[5],a=i[9],r=i[2],u=i[6],c=i[10];switch(e){case"XYZ":this._y=Math.asin(zt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-a,c),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(h,c),this._z=Math.atan2(f,l)):(this._y=Math.atan2(-r,s),this._z=0);break;case"ZXY":this._x=Math.asin(zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-r,c),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(f,s));break;case"ZYX":this._y=Math.asin(-zt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._z=Math.atan2(f,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-a,l),this._y=Math.atan2(-r,s)):(this._x=0,this._y=Math.atan2(h,c));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(h,s)):(this._x=Math.atan2(-a,c),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return os.makeRotationFromQuaternion(t),this.setFromRotationMatrix(os,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ls.setFromEuler(this),this.setFromQuaternion(ls,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Me.DEFAULT_ORDER="XYZ";var pi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Js=0,cs=new w,Ne=new pe,re=new te,xn=new w,Qe=new w,Ks=new w,js=new pe,hs=new w(1,0,0),us=new w(0,1,0),fs=new w(0,0,1),ds={type:"added"},Qs={type:"removed"},ke={type:"childadded",child:null},jn={type:"childremoved",child:null},me=class _ extends Ge{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Js++}),this.uuid=ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_.DEFAULT_UP.clone();let t=new w,e=new Me,n=new pe,i=new w(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new te},normalMatrix:{value:new ct}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=_.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ne.setFromAxisAngle(t,e),this.quaternion.multiply(Ne),this}rotateOnWorldAxis(t,e){return Ne.setFromAxisAngle(t,e),this.quaternion.premultiply(Ne),this}rotateX(t){return this.rotateOnAxis(hs,t)}rotateY(t){return this.rotateOnAxis(us,t)}rotateZ(t){return this.rotateOnAxis(fs,t)}translateOnAxis(t,e){return cs.copy(t).applyQuaternion(this.quaternion),this.position.add(cs.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hs,t)}translateY(t){return this.translateOnAxis(us,t)}translateZ(t){return this.translateOnAxis(fs,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(re.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xn.copy(t):xn.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Qe.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?re.lookAt(Qe,xn,this.up):re.lookAt(xn,Qe,this.up),this.quaternion.setFromRotationMatrix(re),i&&(re.extractRotation(i.matrixWorld),Ne.setFromRotationMatrix(re),this.quaternion.premultiply(Ne.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ds),ke.child=t,this.dispatchEvent(ke),ke.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qs),jn.child=t,this.dispatchEvent(jn),jn.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),re.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),re.multiply(t.parent.matrixWorld)),t.applyMatrix4(re),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ds),ke.child=t,this.dispatchEvent(ke),ke.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qe,t,Ks),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qe,js,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(h,f){return h[f.uuid]===void 0&&(h[f.uuid]=f.toJSON(t)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let f=h.shapes;if(Array.isArray(f))for(let l=0,a=f.length;l<a;l++){let r=f[l];s(t.shapes,r)}else s(t.shapes,f)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let f=0,l=this.material.length;f<l;f++)h.push(s(t.materials,this.material[f]));i.material=h}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let h=0;h<this.children.length;h++)i.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let h=0;h<this.animations.length;h++){let f=this.animations[h];i.animations.push(s(t.animations,f))}}if(e){let h=o(t.geometries),f=o(t.materials),l=o(t.textures),a=o(t.images),r=o(t.shapes),u=o(t.skeletons),c=o(t.animations),d=o(t.nodes);h.length>0&&(n.geometries=h),f.length>0&&(n.materials=f),l.length>0&&(n.textures=l),a.length>0&&(n.images=a),r.length>0&&(n.shapes=r),u.length>0&&(n.skeletons=u),c.length>0&&(n.animations=c),d.length>0&&(n.nodes=d)}return n.object=i,n;function o(h){let f=[];for(let l in h){let a=h[l];delete a.metadata,f.push(a)}return f}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};me.DEFAULT_UP=new w(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $t=new w,ae=new w,Qn=new w,oe=new w,Fe=new w,Oe=new w,ps=new w,ti=new w,ei=new w,ni=new w,ii=new nn,si=new nn,ri=new nn,ye=class _{constructor(t=new w,e=new w,n=new w){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),$t.subVectors(t,e),i.cross($t);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){$t.subVectors(i,e),ae.subVectors(n,e),Qn.subVectors(t,e);let o=$t.dot($t),h=$t.dot(ae),f=$t.dot(Qn),l=ae.dot(ae),a=ae.dot(Qn),r=o*l-h*h;if(r===0)return s.set(0,0,0),null;let u=1/r,c=(l*f-h*a)*u,d=(o*a-h*f)*u;return s.set(1-c-d,d,c)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,oe)===null?!1:oe.x>=0&&oe.y>=0&&oe.x+oe.y<=1}static getInterpolation(t,e,n,i,s,o,h,f){return this.getBarycoord(t,e,n,i,oe)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(s,oe.x),f.addScaledVector(o,oe.y),f.addScaledVector(h,oe.z),f)}static getInterpolatedAttribute(t,e,n,i,s,o){return ii.setScalar(0),si.setScalar(0),ri.setScalar(0),ii.fromBufferAttribute(t,e),si.fromBufferAttribute(t,n),ri.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ii,s.x),o.addScaledVector(si,s.y),o.addScaledVector(ri,s.z),o}static isFrontFacing(t,e,n,i){return $t.subVectors(n,e),ae.subVectors(t,e),$t.cross(ae).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $t.subVectors(this.c,this.b),ae.subVectors(this.a,this.b),$t.cross(ae).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return _.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return _.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,o,h;Fe.subVectors(i,n),Oe.subVectors(s,n),ti.subVectors(t,n);let f=Fe.dot(ti),l=Oe.dot(ti);if(f<=0&&l<=0)return e.copy(n);ei.subVectors(t,i);let a=Fe.dot(ei),r=Oe.dot(ei);if(a>=0&&r<=a)return e.copy(i);let u=f*r-a*l;if(u<=0&&f>=0&&a<=0)return o=f/(f-a),e.copy(n).addScaledVector(Fe,o);ni.subVectors(t,s);let c=Fe.dot(ni),d=Oe.dot(ni);if(d>=0&&c<=d)return e.copy(s);let p=c*l-f*d;if(p<=0&&l>=0&&d<=0)return h=l/(l-d),e.copy(n).addScaledVector(Oe,h);let m=a*d-c*r;if(m<=0&&r-a>=0&&c-d>=0)return ps.subVectors(s,i),h=(r-a)/(r-a+(c-d)),e.copy(i).addScaledVector(ps,h);let g=1/(m+p+u);return o=p*g,h=u*g,e.copy(n).addScaledVector(Fe,o).addScaledVector(Oe,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cs={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},de={h:0,s:0,l:0},yn={h:0,s:0,l:0};function ai(_,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?_+(t-_)*6*e:e<1/2?t:e<2/3?_+(t-_)*6*(2/3-e):_}var lt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=qt.workingColorSpace){if(t=Vs(t,1),e=zt(e,0,1),n=zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ai(o,s,t+1/3),this.g=ai(o,s,t),this.b=ai(o,s,t-1/3)}return qt.toWorkingColorSpace(this,i),this}setStyle(t,e=Qt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=i[1],h=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qt){let n=Cs[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ve(t.r),this.g=Ve(t.g),this.b=Ve(t.b),this}copyLinearToSRGB(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qt){return qt.fromWorkingColorSpace(kt.copy(this),t),Math.round(zt(kt.r*255,0,255))*65536+Math.round(zt(kt.g*255,0,255))*256+Math.round(zt(kt.b*255,0,255))}getHexString(t=Qt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.fromWorkingColorSpace(kt.copy(this),e);let n=kt.r,i=kt.g,s=kt.b,o=Math.max(n,i,s),h=Math.min(n,i,s),f,l,a=(h+o)/2;if(h===o)f=0,l=0;else{let r=o-h;switch(l=a<=.5?r/(o+h):r/(2-o-h),o){case n:f=(i-s)/r+(i<s?6:0);break;case i:f=(s-n)/r+2;break;case s:f=(n-i)/r+4;break}f/=6}return t.h=f,t.s=l,t.l=a,t}getRGB(t,e=qt.workingColorSpace){return qt.fromWorkingColorSpace(kt.copy(this),e),t.r=kt.r,t.g=kt.g,t.b=kt.b,t}getStyle(t=Qt){qt.fromWorkingColorSpace(kt.copy(this),t);let e=kt.r,n=kt.g,i=kt.b;return t!==Qt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(de),this.setHSL(de.h+t,de.s+e,de.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(de),t.getHSL(yn);let n=Vn(de.h,yn.h,e),i=Vn(de.s,yn.s,e),s=Vn(de.l,yn.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kt=new lt;lt.NAMES=Cs;var tr=0,sn=class extends Ge{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tr++}),this.uuid=ln(),this.name="",this.type="Material",this.blending=ki,this.side=en,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oi,this.blendDst=Bi,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=Pn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ts,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ce,this.stencilZFail=Ce,this.stencilZPass=Ce,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ki&&(n.blending=this.blending),this.side!==en&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oi&&(n.blendSrc=this.blendSrc),this.blendDst!==Bi&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Pn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ts&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ce&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ce&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ce&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let o=[];for(let h in s){let f=s[h];delete f.metadata,o.push(f)}return o}if(e){let s=i(t.textures),o=i(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},rn=class extends sn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Me,this.combine=Ms,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Pt=new w,bn=new Tt,At=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=es,this.updateRanges=[],this.gpuType=zs,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix3(t),this.setXY(e,bn.x,bn.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pt.fromBufferAttribute(this,e),Pt.applyMatrix3(t),this.setXYZ(e,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pt.fromBufferAttribute(this,e),Pt.applyMatrix4(t),this.setXYZ(e,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pt.fromBufferAttribute(this,e),Pt.applyNormalMatrix(t),this.setXYZ(e,Pt.x,Pt.y,Pt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pt.fromBufferAttribute(this,e),Pt.transformDirection(t),this.setXYZ(e,Pt.x,Pt.y,Pt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=$e(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ot(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$e(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ot(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$e(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ot(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$e(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ot(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$e(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ot(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ot(e,this.array),n=Ot(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ot(e,this.array),n=Ot(n,this.array),i=Ot(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=Ot(e,this.array),n=Ot(n,this.array),i=Ot(i,this.array),s=Ot(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==es&&(t.usage=this.usage),t}};var mi=class extends At{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var gi=class extends At{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends At{constructor(t,e,n){super(new Float32Array(t),e,n)}},er=0,Wt=new te,oi=new me,Be=new w,Gt=new be,tn=new be,Ut=new w,ee=class _ extends Ge{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=ln(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gs(t)?gi:mi)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new ct().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Wt.makeRotationFromQuaternion(t),this.applyMatrix4(Wt),this}rotateX(t){return Wt.makeRotationX(t),this.applyMatrix4(Wt),this}rotateY(t){return Wt.makeRotationY(t),this.applyMatrix4(Wt),this}rotateZ(t){return Wt.makeRotationZ(t),this.applyMatrix4(Wt),this}translate(t,e,n){return Wt.makeTranslation(t,e,n),this.applyMatrix4(Wt),this}scale(t,e,n){return Wt.makeScale(t,e,n),this.applyMatrix4(Wt),this}lookAt(t){return oi.lookAt(t),oi.updateMatrix(),this.applyMatrix4(oi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Be).negate(),this.translate(Be.x,Be.y,Be.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Xt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new be);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Gt.setFromBufferAttribute(s),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,Gt.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,Gt.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(Gt.min),this.boundingBox.expandByPoint(Gt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xe);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(t){let n=this.boundingSphere.center;if(Gt.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let h=e[s];tn.setFromBufferAttribute(h),this.morphTargetsRelative?(Ut.addVectors(Gt.min,tn.min),Gt.expandByPoint(Ut),Ut.addVectors(Gt.max,tn.max),Gt.expandByPoint(Ut)):(Gt.expandByPoint(tn.min),Gt.expandByPoint(tn.max))}Gt.getCenter(n);let i=0;for(let s=0,o=t.count;s<o;s++)Ut.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Ut));if(e)for(let s=0,o=e.length;s<o;s++){let h=e[s],f=this.morphTargetsRelative;for(let l=0,a=h.count;l<a;l++)Ut.fromBufferAttribute(h,l),f&&(Be.fromBufferAttribute(t,l),Ut.add(Be)),i=Math.max(i,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),h=[],f=[];for(let L=0;L<n.count;L++)h[L]=new w,f[L]=new w;let l=new w,a=new w,r=new w,u=new Tt,c=new Tt,d=new Tt,p=new w,m=new w;function g(L,D,$){l.fromBufferAttribute(n,L),a.fromBufferAttribute(n,D),r.fromBufferAttribute(n,$),u.fromBufferAttribute(s,L),c.fromBufferAttribute(s,D),d.fromBufferAttribute(s,$),a.sub(l),r.sub(l),c.sub(u),d.sub(u);let V=1/(c.x*d.y-d.x*c.y);isFinite(V)&&(p.copy(a).multiplyScalar(d.y).addScaledVector(r,-c.y).multiplyScalar(V),m.copy(r).multiplyScalar(c.x).addScaledVector(a,-d.x).multiplyScalar(V),h[L].add(p),h[D].add(p),h[$].add(p),f[L].add(m),f[D].add(m),f[$].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let L=0,D=v.length;L<D;++L){let $=v[L],V=$.start,G=$.count;for(let it=V,st=V+G;it<st;it+=3)g(t.getX(it+0),t.getX(it+1),t.getX(it+2))}let x=new w,y=new w,S=new w,P=new w;function R(L){S.fromBufferAttribute(i,L),P.copy(S);let D=h[L];x.copy(D),x.sub(S.multiplyScalar(S.dot(D))).normalize(),y.crossVectors(P,D);let V=y.dot(f[L])<0?-1:1;o.setXYZW(L,x.x,x.y,x.z,V)}for(let L=0,D=v.length;L<D;++L){let $=v[L],V=$.start,G=$.count;for(let it=V,st=V+G;it<st;it+=3)R(t.getX(it+0)),R(t.getX(it+1)),R(t.getX(it+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new At(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,c=n.count;u<c;u++)n.setXYZ(u,0,0,0);let i=new w,s=new w,o=new w,h=new w,f=new w,l=new w,a=new w,r=new w;if(t)for(let u=0,c=t.count;u<c;u+=3){let d=t.getX(u+0),p=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,d),s.fromBufferAttribute(e,p),o.fromBufferAttribute(e,m),a.subVectors(o,s),r.subVectors(i,s),a.cross(r),h.fromBufferAttribute(n,d),f.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),h.add(a),f.add(a),l.add(a),n.setXYZ(d,h.x,h.y,h.z),n.setXYZ(p,f.x,f.y,f.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,c=e.count;u<c;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),a.subVectors(o,s),r.subVectors(i,s),a.cross(r),n.setXYZ(u+0,a.x,a.y,a.z),n.setXYZ(u+1,a.x,a.y,a.z),n.setXYZ(u+2,a.x,a.y,a.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ut.fromBufferAttribute(t,e),Ut.normalize(),t.setXYZ(e,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function t(h,f){let l=h.array,a=h.itemSize,r=h.normalized,u=new l.constructor(f.length*a),c=0,d=0;for(let p=0,m=f.length;p<m;p++){h.isInterleavedBufferAttribute?c=f[p]*h.data.stride+h.offset:c=f[p]*a;for(let g=0;g<a;g++)u[d++]=l[c++]}return new At(u,a,r)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new _,n=this.index.array,i=this.attributes;for(let h in i){let f=i[h],l=t(f,n);e.setAttribute(h,l)}let s=this.morphAttributes;for(let h in s){let f=[],l=s[h];for(let a=0,r=l.length;a<r;a++){let u=l[a],c=t(u,n);f.push(c)}e.morphAttributes[h]=f}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let h=0,f=o.length;h<f;h++){let l=o[h];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let f=this.parameters;for(let l in f)f[l]!==void 0&&(t[l]=f[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let f in n){let l=n[f];t.data.attributes[f]=l.toJSON(t.data)}let i={},s=!1;for(let f in this.morphAttributes){let l=this.morphAttributes[f],a=[];for(let r=0,u=l.length;r<u;r++){let c=l[r];a.push(c.toJSON(t.data))}a.length>0&&(i[f]=a,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let h=this.boundingSphere;return h!==null&&(t.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let a=i[l];this.setAttribute(l,a.clone(e))}let s=t.morphAttributes;for(let l in s){let a=[],r=s[l];for(let u=0,c=r.length;u<c;u++)a.push(r[u].clone(e));this.morphAttributes[l]=a}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,a=o.length;l<a;l++){let r=o[l];this.addGroup(r.start,r.count,r.materialIndex)}let h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());let f=t.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ms=new te,ve=new di,Mn=new Xe,gs=new w,Sn=new w,wn=new w,En=new w,li=new w,Tn=new w,_s=new w,An=new w,le=class extends me{constructor(t=new ee,e=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let h=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let h=this.morphTargetInfluences;if(s&&h){Tn.set(0,0,0);for(let f=0,l=s.length;f<l;f++){let a=h[f],r=s[f];a!==0&&(li.fromBufferAttribute(r,t),o?Tn.addScaledVector(li,a):Tn.addScaledVector(li.sub(e),a))}e.add(Tn)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mn.copy(n.boundingSphere),Mn.applyMatrix4(s),ve.copy(t.ray).recast(t.near),!(Mn.containsPoint(ve.origin)===!1&&(ve.intersectSphere(Mn,gs)===null||ve.origin.distanceToSquared(gs)>(t.far-t.near)**2))&&(ms.copy(s).invert(),ve.copy(t.ray).applyMatrix4(ms),!(n.boundingBox!==null&&ve.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ve)))}_computeIntersections(t,e,n){let i,s=this.geometry,o=this.material,h=s.index,f=s.attributes.position,l=s.attributes.uv,a=s.attributes.uv1,r=s.attributes.normal,u=s.groups,c=s.drawRange;if(h!==null)if(Array.isArray(o))for(let d=0,p=u.length;d<p;d++){let m=u[d],g=o[m.materialIndex],v=Math.max(m.start,c.start),x=Math.min(h.count,Math.min(m.start+m.count,c.start+c.count));for(let y=v,S=x;y<S;y+=3){let P=h.getX(y),R=h.getX(y+1),L=h.getX(y+2);i=Rn(this,g,t,n,l,a,r,P,R,L),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let d=Math.max(0,c.start),p=Math.min(h.count,c.start+c.count);for(let m=d,g=p;m<g;m+=3){let v=h.getX(m),x=h.getX(m+1),y=h.getX(m+2);i=Rn(this,o,t,n,l,a,r,v,x,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(f!==void 0)if(Array.isArray(o))for(let d=0,p=u.length;d<p;d++){let m=u[d],g=o[m.materialIndex],v=Math.max(m.start,c.start),x=Math.min(f.count,Math.min(m.start+m.count,c.start+c.count));for(let y=v,S=x;y<S;y+=3){let P=y,R=y+1,L=y+2;i=Rn(this,g,t,n,l,a,r,P,R,L),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let d=Math.max(0,c.start),p=Math.min(f.count,c.start+c.count);for(let m=d,g=p;m<g;m+=3){let v=m,x=m+1,y=m+2;i=Rn(this,o,t,n,l,a,r,v,x,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function nr(_,t,e,n,i,s,o,h){let f;if(t.side===ys?f=n.intersectTriangle(o,s,i,!0,h):f=n.intersectTriangle(i,s,o,t.side===en,h),f===null)return null;An.copy(h),An.applyMatrix4(_.matrixWorld);let l=e.ray.origin.distanceTo(An);return l<e.near||l>e.far?null:{distance:l,point:An.clone(),object:_}}function Rn(_,t,e,n,i,s,o,h,f,l){_.getVertexPosition(h,Sn),_.getVertexPosition(f,wn),_.getVertexPosition(l,En);let a=nr(_,t,e,n,Sn,wn,En,_s);if(a){let r=new w;ye.getBarycoord(_s,Sn,wn,En,r),i&&(a.uv=ye.getInterpolatedAttribute(i,h,f,l,r,new Tt)),s&&(a.uv1=ye.getInterpolatedAttribute(s,h,f,l,r,new Tt)),o&&(a.normal=ye.getInterpolatedAttribute(o,h,f,l,r,new w),a.normal.dot(n.direction)>0&&a.normal.multiplyScalar(-1));let u={a:h,b:f,c:l,normal:new w,materialIndex:0};ye.getNormal(Sn,wn,En,u.normal),a.face=u,a.barycoord=r}return a}function ir(_){let t={};for(let e in _){t[e]={};for(let n in _[e]){let i=_[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Bt(_){let t={};for(let e=0;e<_.length;e++){let n=ir(_[e]);for(let i in n)t[i]=n[i]}return t}var sr=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rr=`#ifdef USE_ALPHAHASH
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
#endif`,ar=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,or=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lr=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cr=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hr=`#ifdef USE_AOMAP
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
#endif`,ur=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fr=`#ifdef USE_BATCHING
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
#endif`,dr=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pr=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mr=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gr=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_r=`#ifdef USE_IRIDESCENCE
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
#endif`,vr=`#ifdef USE_BUMPMAP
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
#endif`,xr=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,br=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mr=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sr=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wr=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Er=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Tr=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ar=`#define PI 3.141592653589793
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
} // validated`,Rr=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cr=`vec3 transformedNormal = objectNormal;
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
#endif`,Pr=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ir=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lr=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dr=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ur="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nr=`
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
}`,kr=`#ifdef USE_ENVMAP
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
#endif`,Fr=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Or=`#ifdef USE_ENVMAP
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
#endif`,Br=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zr=`#ifdef USE_ENVMAP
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
#endif`,Hr=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vr=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gr=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wr=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xr=`#ifdef USE_GRADIENTMAP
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
}`,qr=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yr=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$r=`uniform bool receiveShadow;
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
#endif`,Jr=`#ifdef USE_ENVMAP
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
#endif`,Kr=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qr=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ta=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ea=`PhysicalMaterial material;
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
#endif`,na=`struct PhysicalMaterial {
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
}`,ia=`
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
#endif`,sa=`#if defined( RE_IndirectDiffuse )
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
#endif`,ra=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,aa=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,oa=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,la=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ca=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ha=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ua=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fa=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,da=`#if defined( USE_POINTS_UV )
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
#endif`,pa=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ma=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ga=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_a=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,va=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xa=`#ifdef USE_MORPHTARGETS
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
#endif`,ya=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ba=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ma=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sa=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wa=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ea=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ta=`#ifdef USE_NORMALMAP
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
#endif`,Aa=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ra=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ca=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pa=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ia=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,La=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Da=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ua=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Na=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ka=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fa=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Oa=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ba=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,za=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ha=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Va=`float getShadowMask() {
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
}`,Ga=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wa=`#ifdef USE_SKINNING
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
#endif`,Xa=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qa=`#ifdef USE_SKINNING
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
#endif`,Ya=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Za=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$a=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ja=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ka=`#ifdef USE_TRANSMISSION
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
#endif`,ja=`#ifdef USE_TRANSMISSION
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
#endif`,Qa=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,to=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eo=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,no=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,io=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,so=`uniform sampler2D t2D;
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
}`,ro=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ao=`#ifdef ENVMAP_TYPE_CUBE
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
}`,oo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lo=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,co=`#include <common>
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
}`,ho=`#if DEPTH_PACKING == 3200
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
}`,uo=`#define DISTANCE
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
}`,fo=`#define DISTANCE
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
}`,po=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mo=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,go=`uniform float scale;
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
}`,_o=`uniform vec3 diffuse;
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
}`,vo=`#include <common>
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
}`,xo=`uniform vec3 diffuse;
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
}`,yo=`#define LAMBERT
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
}`,bo=`#define LAMBERT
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
}`,Mo=`#define MATCAP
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
}`,So=`#define MATCAP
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
}`,wo=`#define NORMAL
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
}`,Eo=`#define NORMAL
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
}`,To=`#define PHONG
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
}`,Ao=`#define PHONG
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
}`,Ro=`#define STANDARD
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
}`,Co=`#define STANDARD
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
}`,Po=`#define TOON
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
}`,Io=`#define TOON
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
}`,Lo=`uniform float size;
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
}`,Do=`uniform vec3 diffuse;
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
}`,Uo=`#include <common>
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
}`,No=`uniform vec3 color;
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
}`,ko=`uniform float rotation;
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
}`,Fo=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:sr,alphahash_pars_fragment:rr,alphamap_fragment:ar,alphamap_pars_fragment:or,alphatest_fragment:lr,alphatest_pars_fragment:cr,aomap_fragment:hr,aomap_pars_fragment:ur,batching_pars_vertex:fr,batching_vertex:dr,begin_vertex:pr,beginnormal_vertex:mr,bsdfs:gr,iridescence_fragment:_r,bumpmap_pars_fragment:vr,clipping_planes_fragment:xr,clipping_planes_pars_fragment:yr,clipping_planes_pars_vertex:br,clipping_planes_vertex:Mr,color_fragment:Sr,color_pars_fragment:wr,color_pars_vertex:Er,color_vertex:Tr,common:Ar,cube_uv_reflection_fragment:Rr,defaultnormal_vertex:Cr,displacementmap_pars_vertex:Pr,displacementmap_vertex:Ir,emissivemap_fragment:Lr,emissivemap_pars_fragment:Dr,colorspace_fragment:Ur,colorspace_pars_fragment:Nr,envmap_fragment:kr,envmap_common_pars_fragment:Fr,envmap_pars_fragment:Or,envmap_pars_vertex:Br,envmap_physical_pars_fragment:Jr,envmap_vertex:zr,fog_vertex:Hr,fog_pars_vertex:Vr,fog_fragment:Gr,fog_pars_fragment:Wr,gradientmap_pars_fragment:Xr,lightmap_pars_fragment:qr,lights_lambert_fragment:Yr,lights_lambert_pars_fragment:Zr,lights_pars_begin:$r,lights_toon_fragment:Kr,lights_toon_pars_fragment:jr,lights_phong_fragment:Qr,lights_phong_pars_fragment:ta,lights_physical_fragment:ea,lights_physical_pars_fragment:na,lights_fragment_begin:ia,lights_fragment_maps:sa,lights_fragment_end:ra,logdepthbuf_fragment:aa,logdepthbuf_pars_fragment:oa,logdepthbuf_pars_vertex:la,logdepthbuf_vertex:ca,map_fragment:ha,map_pars_fragment:ua,map_particle_fragment:fa,map_particle_pars_fragment:da,metalnessmap_fragment:pa,metalnessmap_pars_fragment:ma,morphinstance_vertex:ga,morphcolor_vertex:_a,morphnormal_vertex:va,morphtarget_pars_vertex:xa,morphtarget_vertex:ya,normal_fragment_begin:ba,normal_fragment_maps:Ma,normal_pars_fragment:Sa,normal_pars_vertex:wa,normal_vertex:Ea,normalmap_pars_fragment:Ta,clearcoat_normal_fragment_begin:Aa,clearcoat_normal_fragment_maps:Ra,clearcoat_pars_fragment:Ca,iridescence_pars_fragment:Pa,opaque_fragment:Ia,packing:La,premultiplied_alpha_fragment:Da,project_vertex:Ua,dithering_fragment:Na,dithering_pars_fragment:ka,roughnessmap_fragment:Fa,roughnessmap_pars_fragment:Oa,shadowmap_pars_fragment:Ba,shadowmap_pars_vertex:za,shadowmap_vertex:Ha,shadowmask_pars_fragment:Va,skinbase_vertex:Ga,skinning_pars_vertex:Wa,skinning_vertex:Xa,skinnormal_vertex:qa,specularmap_fragment:Ya,specularmap_pars_fragment:Za,tonemapping_fragment:$a,tonemapping_pars_fragment:Ja,transmission_fragment:Ka,transmission_pars_fragment:ja,uv_pars_fragment:Qa,uv_pars_vertex:to,uv_vertex:eo,worldpos_vertex:no,background_vert:io,background_frag:so,backgroundCube_vert:ro,backgroundCube_frag:ao,cube_vert:oo,cube_frag:lo,depth_vert:co,depth_frag:ho,distanceRGBA_vert:uo,distanceRGBA_frag:fo,equirect_vert:po,equirect_frag:mo,linedashed_vert:go,linedashed_frag:_o,meshbasic_vert:vo,meshbasic_frag:xo,meshlambert_vert:yo,meshlambert_frag:bo,meshmatcap_vert:Mo,meshmatcap_frag:So,meshnormal_vert:wo,meshnormal_frag:Eo,meshphong_vert:To,meshphong_frag:Ao,meshphysical_vert:Ro,meshphysical_frag:Co,meshtoon_vert:Po,meshtoon_frag:Io,points_vert:Lo,points_frag:Do,shadow_vert:Uo,shadow_frag:No,sprite_vert:ko,sprite_frag:Fo},O={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},vs={basic:{uniforms:Bt([O.common,O.specularmap,O.envmap,O.aomap,O.lightmap,O.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Bt([O.common,O.specularmap,O.envmap,O.aomap,O.lightmap,O.emissivemap,O.bumpmap,O.normalmap,O.displacementmap,O.fog,O.lights,{emissive:{value:new lt(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Bt([O.common,O.specularmap,O.envmap,O.aomap,O.lightmap,O.emissivemap,O.bumpmap,O.normalmap,O.displacementmap,O.fog,O.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Bt([O.common,O.envmap,O.aomap,O.lightmap,O.emissivemap,O.bumpmap,O.normalmap,O.displacementmap,O.roughnessmap,O.metalnessmap,O.fog,O.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Bt([O.common,O.aomap,O.lightmap,O.emissivemap,O.bumpmap,O.normalmap,O.displacementmap,O.gradientmap,O.fog,O.lights,{emissive:{value:new lt(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Bt([O.common,O.bumpmap,O.normalmap,O.displacementmap,O.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Bt([O.points,O.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Bt([O.common,O.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Bt([O.common,O.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Bt([O.common,O.bumpmap,O.normalmap,O.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Bt([O.sprite,O.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:Bt([O.common,O.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:Bt([O.lights,O.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};vs.physical={uniforms:Bt([vs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var xe=(1+Math.sqrt(5))/2,ze=1/xe,nl=[new w(-xe,ze,0),new w(xe,ze,0),new w(-ze,0,xe),new w(ze,0,xe),new w(0,xe,-ze),new w(0,xe,ze),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)];var il=new Float32Array(16),sl=new Float32Array(9),rl=new Float32Array(4);var al={[zi]:Hi,[Vi]:Xi,[Gi]:qi,[Pn]:Wi,[Hi]:zi,[Xi]:Vi,[qi]:Gi,[Wi]:Pn};var an=class extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Dn=class extends We{constructor(t,e,n,i,s,o,h,f,l){super(t,e,n,i,s,o,h,f,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var on=class extends sn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=As,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Me,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Un=class extends sn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=As,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Me,this.combine=Ms,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Cn(_,t,e){return!_||!e&&_.constructor===t?_:typeof t.BYTES_PER_ELEMENT=="number"?new t(_):Array.prototype.slice.call(_)}function Oo(_){return ArrayBuffer.isView(_)&&!(_ instanceof DataView)}var qe=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let o;n:{i:if(!(t<i)){for(let h=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===h)break;if(s=i,i=e[++n],t<i)break e}o=e.length;break n}if(!(t>=s)){let h=e[1];t<h&&(n=2,s=h);for(let f=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===f)break;if(i=s,s=e[--n-1],t>=s)break e}o=n,n=0;break n}break t}for(;n<o;){let h=n+o>>>1;t<e[h]?o=h:n=h+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let o=0;o!==i;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_i=class extends qe{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zi,endingEnd:Zi}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,o=t+1,h=i[s],f=i[o];if(h===void 0)switch(this.getSettings_().endingStart){case $i:s=t,h=2*e-n;break;case Ji:s=i.length-2,h=e+i[s]-i[s+1];break;default:s=t,h=n}if(f===void 0)switch(this.getSettings_().endingEnd){case $i:o=t,f=2*n-e;break;case Ji:o=1,f=n+i[1]-i[0];break;default:o=t-1,f=e}let l=(n-e)*.5,a=this.valueSize;this._weightPrev=l/(e-h),this._weightNext=l/(f-n),this._offsetPrev=s*a,this._offsetNext=o*a}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,h=this.valueSize,f=t*h,l=f-h,a=this._offsetPrev,r=this._offsetNext,u=this._weightPrev,c=this._weightNext,d=(n-e)/(i-e),p=d*d,m=p*d,g=-u*m+2*u*p-u*d,v=(1+u)*m+(-1.5-2*u)*p+(-.5+u)*d+1,x=(-1-c)*m+(1.5+c)*p+.5*d,y=c*m-c*p;for(let S=0;S!==h;++S)s[S]=g*o[a+S]+v*o[l+S]+x*o[f+S]+y*o[r+S];return s}},vi=class extends qe{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,h=this.valueSize,f=t*h,l=f-h,a=(n-e)/(i-e),r=1-a;for(let u=0;u!==h;++u)s[u]=o[l+u]*r+o[f+u]*a;return s}},xi=class extends qe{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Jt=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cn(e,this.TimeBufferType),this.values=Cn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Cn(t.times,Array),values:Cn(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new xi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new _i(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ln:e=this.InterpolantFactoryMethodDiscrete;break;case ci:e=this.InterpolantFactoryMethodLinear;break;case Hn:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ln;case this.InterpolantFactoryMethodLinear:return ci;case this.InterpolantFactoryMethodSmooth:return Hn}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,o=i-1;for(;s!==i&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let h=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*h,o*h)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let h=0;h!==s;h++){let f=n[h];if(typeof f=="number"&&isNaN(f)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,h,f),t=!1;break}if(o!==null&&o>f){console.error("THREE.KeyframeTrack: Out of order keys.",this,h,f,o),t=!1;break}o=f}if(i!==void 0&&Oo(i))for(let h=0,f=i.length;h!==f;++h){let l=i[h];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,h,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Hn,s=t.length-1,o=1;for(let h=1;h<s;++h){let f=!1,l=t[h],a=t[h+1];if(l!==a&&(h!==1||l!==t[0]))if(i)f=!0;else{let r=h*n,u=r-n,c=r+n;for(let d=0;d!==n;++d){let p=e[r+d];if(p!==e[u+d]||p!==e[c+d]){f=!0;break}}}if(f){if(h!==o){t[o]=t[h];let r=h*n,u=o*n;for(let c=0;c!==n;++c)e[u+c]=e[r+c]}++o}}if(s>0){t[o]=t[s];for(let h=s*n,f=o*n,l=0;l!==n;++l)e[f+l]=e[h+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Jt.prototype.TimeBufferType=Float32Array;Jt.prototype.ValueBufferType=Float32Array;Jt.prototype.DefaultInterpolation=ci;var Se=class extends Jt{constructor(t,e,n){super(t,e,n)}};Se.prototype.ValueTypeName="bool";Se.prototype.ValueBufferType=Array;Se.prototype.DefaultInterpolation=Ln;Se.prototype.InterpolantFactoryMethodLinear=void 0;Se.prototype.InterpolantFactoryMethodSmooth=void 0;var yi=class extends Jt{};yi.prototype.ValueTypeName="color";var bi=class extends Jt{};bi.prototype.ValueTypeName="number";var Mi=class extends qe{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,o=this.sampleValues,h=this.valueSize,f=(n-e)/(i-e),l=t*h;for(let a=l+h;l!==a;l+=4)pe.slerpFlat(s,0,o,l-h,o,l,f);return s}},Nn=class extends Jt{InterpolantFactoryMethodLinear(t){return new Mi(this.times,this.values,this.getValueSize(),t)}};Nn.prototype.ValueTypeName="quaternion";Nn.prototype.InterpolantFactoryMethodSmooth=void 0;var we=class extends Jt{constructor(t,e,n){super(t,e,n)}};we.prototype.ValueTypeName="string";we.prototype.ValueBufferType=Array;we.prototype.DefaultInterpolation=Ln;we.prototype.InterpolantFactoryMethodLinear=void 0;we.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends Jt{};Si.prototype.ValueTypeName="vector";var wi=class{constructor(t,e,n){let i=this,s=!1,o=0,h=0,f,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(a){h++,s===!1&&i.onStart!==void 0&&i.onStart(a,o,h),s=!0},this.itemEnd=function(a){o++,i.onProgress!==void 0&&i.onProgress(a,o,h),o===h&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(a){i.onError!==void 0&&i.onError(a)},this.resolveURL=function(a){return f?f(a):a},this.setURLModifier=function(a){return f=a,this},this.addHandler=function(a,r){return l.push(a,r),this},this.removeHandler=function(a){let r=l.indexOf(a);return r!==-1&&l.splice(r,2),this},this.getHandler=function(a){for(let r=0,u=l.length;r<u;r+=2){let c=l[r],d=l[r+1];if(c.global&&(c.lastIndex=0),c.test(a))return d}return null}}},Bo=new wi,Ei=class{constructor(t){this.manager=t!==void 0?t:Bo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ei.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pi="\\[\\]\\.:\\/",zo=new RegExp("["+Pi+"]","g"),Ii="[^"+Pi+"]",Ho="[^"+Pi.replace("\\.","")+"]",Vo=/((?:WC+[\/:])*)/.source.replace("WC",Ii),Go=/(WCOD+)?/.source.replace("WCOD",Ho),Wo=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ii),Xo=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ii),qo=new RegExp("^"+Vo+Go+Wo+Xo+"$"),Yo=["material","materials","bones","map"],Ti=class{constructor(t,e,n){let i=n||St.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},St=class _{constructor(t,e,n){this.path=e,this.parsedPath=n||_.parseTrackName(e),this.node=_.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new _.Composite(t,e,n):new _(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zo,"")}static parseTrackName(t){let e=qo.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Yo.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let h=s[o];if(h.name===e||h.uuid===e)return h;let f=n(h.children);if(f)return f}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=_.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let a=0;a<t.length;a++)if(t[a].name===l){l=a;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[i];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let h=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?h=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}f=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(f=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Ti;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ol=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xs}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xs);var ll={2026:{mass:800,cgH:.28,frontW:.45,izz:1150,powerICE:4e5,powerERS:35e4,ersFadeFrom:290/3.6,ersFadeTo:345/3.6,rpmIdle:4200,rpmMax:12e3,rpmLimit:12400,rpmLaunch:8500,cyl:6,gearsKmh:[98,132,166,200,236,272,310,352],shiftTime:.035,claZ:4.3,cdaZ:1.26,claX:2.7,cdaX:.82,aeroFront:.4,mu:1.95,brakeTq:9e3,brakeFront:.56,engBrake:.14,turboLag:.06,mode:"active",steerLock:.36,lineGrip:.78},2010:{mass:620,cgH:.28,frontW:.46,izz:1050,powerICE:56e4,powerERS:0,ersFadeFrom:999,ersFadeTo:1e3,rpmIdle:5e3,rpmMax:18e3,rpmLimit:18300,rpmLaunch:11500,cyl:8,gearsKmh:[118,157,194,229,261,291,321],shiftTime:.03,claZ:4.1,cdaZ:1.22,claX:4.1,cdaX:1.22,aeroFront:.41,mu:1.95,brakeTq:9e3,brakeFront:.57,engBrake:.14,turboLag:.02,mode:"none",steerLock:.36,lineGrip:.78},2006:{mass:605,cgH:.29,frontW:.46,izz:1020,powerICE:565e3,powerERS:0,ersFadeFrom:999,ersFadeTo:1e3,rpmIdle:5e3,rpmMax:19e3,rpmLimit:19300,rpmLaunch:12e3,cyl:8,gearsKmh:[116,155,191,226,258,288,318],shiftTime:.035,claZ:3.8,cdaZ:1.2,claX:3.8,cdaX:1.2,aeroFront:.41,mu:1.8,brakeTq:8800,brakeFront:.58,engBrake:.14,turboLag:.02,mode:"none",steerLock:.37,lineGrip:.75}};var Is=22;function Zo(_){return function(){_|=0,_=_+1831565813|0;let t=Math.imul(_^_>>>15,1|_);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function B(_,t,e=0){let n=Math.imul(_|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,2147483647);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}var $o=.5*(Math.sqrt(3)-1),cn=(3-Math.sqrt(3))/6,Li=new Int8Array([1,-1,1,-1,1,-1,0,0]),Di=new Int8Array([1,1,-1,-1,0,0,1,-1]),Ye=class{constructor(t){let e=Zo(t*9973+17),n=new Uint8Array(256);for(let i=0;i<256;i++)n[i]=i;for(let i=255;i>0;i--){let s=e()*(i+1)|0,o=n[i];n[i]=n[s],n[s]=o}this.perm=new Uint8Array(512);for(let i=0;i<512;i++)this.perm[i]=n[i&255]}n2(t,e){let n=this.perm,i=(t+e)*$o,s=Math.floor(t+i),o=Math.floor(e+i),h=(s+o)*cn,f=t-(s-h),l=e-(o-h),a=f>l?1:0,r=f>l?0:1,u=f-a+cn,c=l-r+cn,d=f-1+2*cn,p=l-1+2*cn,m=s&255,g=o&255,v=0,x,y;return x=.5-f*f-l*l,x>0&&(y=n[m+n[g]]&7,x*=x,v+=x*x*(Li[y]*f+Di[y]*l)),x=.5-u*u-c*c,x>0&&(y=n[m+a+n[g+r]]&7,x*=x,v+=x*x*(Li[y]*u+Di[y]*c)),x=.5-d*d-p*p,x>0&&(y=n[m+1+n[g+1]]&7,x*=x,v+=x*x*(Li[y]*d+Di[y]*p)),70*v}fbm(t,e,n=4,i=2,s=.5){let o=1,h=1,f=0,l=0;for(let a=0;a<n;a++)f+=o*this.n2(t*h,e*h),l+=o,o*=s,h*=i;return f/l}ridge(t,e,n=4){let i=1,s=1,o=0,h=0;for(let f=0;f<n;f++){let l=1-Math.abs(this.n2(t*s,e*s));o+=i*l*l,h+=i,i*=.5,s*=2}return o/h}},J=(_,t,e)=>{let n=Math.min(1,Math.max(0,(e-_)/(t-_)));return n*n*(3-2*n)},Ht=(_,t,e)=>_+(t-_)*e,It=(_,t,e)=>_<t?t:_>e?e:_;var Ee={uFogSun:{value:new w(0,1,0)},uFogSunCol:{value:new lt(16777215)},uFogBase:{value:60},uCaus:{value:0},uCausT:{value:0},uCausTop:{value:0}},Fn=ot;Fn.fog_pars_vertex=`#ifdef USE_FOG
varying float vFogDepth;
varying vec3 vFogW;
#endif`;Fn.fog_vertex=`#ifdef USE_FOG
vFogDepth = - mvPosition.z;
vFogW = (modelMatrix * vec4(transformed, 1.0)).xyz;
#endif`;Fn.fog_pars_fragment=`#ifdef USE_FOG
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
#endif`;Fn.fog_fragment=`#ifdef USE_FOG
  if (uCaus > 0.0) {
    float cd = clamp((uCausTop - vFogW.y) / 60.0, 0.0, 1.0);
    gl_FragColor.rgb *= 1.0 + uCaus * (1.0 - cd * 0.6) * (causNet(vFogW.xz * 0.22) * 2.2 + causNet(vFogW.xz * 0.5 + 3.1) * 0.8);
  }
  vec3 fv = vFogW - cameraPosition; float fd = length(fv); vec3 fdir = fv / max(fd, 1e-3);
  #ifdef FOG_EXP2
    float fogF = 1.0 - exp(-pow(max(fd * fogDensity, 0.0), 1.5));
  #else
    float fogF = smoothstep(fogNear, fogFar, fd);
  #endif
  float hgt = clamp((vFogW.y - uFogBase) / 120.0, 0.0, 1.0);
  fogF *= mix(1.0, 0.55, hgt);
  float sunAmt = pow(max(dot(fdir, normalize(uFogSun + vec3(0.0, 1e-4, 0.0))), 0.0), 5.0);
  vec3 fc = fogColor + uFogSunCol * sunAmt * 0.55;
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fc, clamp(fogF, 0.0, 1.0));
#endif`;function On(_,t){let e=_.onBeforeCompile;return _.onBeforeCompile=(n,i)=>{t?t(n,i):e&&e.call(_,n,i),n.uniforms.uFogSun=Ee.uFogSun,n.uniforms.uFogSunCol=Ee.uFogSunCol,n.uniforms.uFogBase=Ee.uFogBase,n.uniforms.uCaus=Ee.uCaus,n.uniforms.uCausT=Ee.uCausT,n.uniforms.uCausTop=Ee.uCausTop},_}var wl={zen:{value:new lt},hor:{value:new lt},sunDir:{value:new w(0,1,0)},sunCol:{value:new lt},cover:{value:.4},time:{value:0},night:{value:0},camPos:{value:new w}};var El={uniforms:{tDiffuse:{value:null},sunPos:{value:new Tt(.5,.5)},sunVis:{value:0},sunCol:{value:new lt(1,.96,.88)},sat:{value:1.12},sharp:{value:.3},rays:{value:.36},aspect:{value:1.7},flare:{value:.42},contrast:{value:1.18},shadowTint:{value:new lt(.92,.96,1.07)},hiTint:{value:new lt(1.06,1.01,.93)},px:{value:new Tt(.001,.001)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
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
        vec3 detail = clamp(col - nb * 0.25, -0.065, 0.065);
        float hiGuard = 1.0 - smoothstep(1.1, 2.6, luma(col)) * 0.65;
        col = max(col + detail * sharp * 1.65 * hiGuard, 0.0);
      }
      // Pure color-space atmospheric sun scatter & subtle optical flare (zero depth-buffer reads)
      if (sunVis > 0.001) {
        vec2 qd = (vUv - sunPos) * vec2(aspect, 1.0);
        float dist = length(qd);
        float veil = (exp(-dist * 2.1) * 0.13 + exp(-dist * 6.2) * 0.16) * rays * sunVis;
        // Sample local sky brightness around sunPos from tDiffuse to gate glare/flare behind hills/caves
        float inFrame = smoothstep(-0.18, 0.04, sunPos.x) * smoothstep(1.18, 0.96, sunPos.x)
                      * smoothstep(-0.18, 0.04, sunPos.y) * smoothstep(1.18, 0.96, sunPos.y);
        float occ = 0.35;
        if (inFrame > 0.001) {
          vec2 sp = clamp(sunPos, 0.015, 0.985);
          float s0 = luma(texture2D(tDiffuse, sp).rgb);
          float s1 = luma(texture2D(tDiffuse, clamp(sp + vec2(0.014, 0.008), 0.01, 0.99)).rgb);
          float s2 = luma(texture2D(tDiffuse, clamp(sp - vec2(0.014, 0.008), 0.01, 0.99)).rgb);
          float sunLum = max(s0, (s1 + s2) * 0.5);
          occ = mix(0.35, smoothstep(0.75, 2.0, sunLum), inFrame);
        }
        col += sunCol * veil * (0.35 + 0.65 * occ);
        if (flare > 0.001 && inFrame > 0.01 && occ > 0.02) {
          vec2 axis = vec2(0.5) - sunPos;
          float fl = 0.0;
          for (int k = 1; k <= 3; k++) {
            float fk = float(k);
            vec2 c = sunPos + axis * (0.48 * fk);
            float r = 0.022 + 0.018 * fk;
            float d = length((vUv - c) * vec2(aspect, 1.0));
            fl += (1.0 - smoothstep(r * 0.45, r, d)) * (0.085 / fk);
          }
          float ring = smoothstep(0.024, 0.0, abs(dist - 0.30)) * 0.035;
          col += sunCol * (fl + ring) * occ * inFrame * sunVis * flare;
        }
      }
      // BSL/Complementary split toning: cool sky-tinted shadows, warm sun highlights
      float l = luma(col);
      col *= mix(shadowTint, hiTint, smoothstep(0.06, 0.88, l));
      // Subtle bounded filmic S-curve contrast (preserves cave shadow floor & HDR headroom)
      float l2 = max(luma(col), 0.0);
      float t = clamp(l2, 0.0, 1.0);
      float sBoost = (t * t * (3.0 - 2.0 * t) - t) * (contrast - 1.0);
      col = max(col * (1.0 + sBoost / max(l2, 0.08)), 0.0);
      // Vibrance-protected saturation so muted terrain pops without neon-clipping vivid liveries
      float l3 = luma(col);
      float cMax = max(col.r, max(col.g, col.b));
      float cMin = min(col.r, min(col.g, col.b));
      float curSat = (cMax - cMin) / max(cMax, 0.001);
      float effSat = mix(sat, 1.0 + (sat - 1.0) * 0.45, smoothstep(0.45, 0.92, curSat));
      col = max(mix(vec3(l3), col, effSat), 0.0);
      // Gentle cinematic vignette
      vec2 v = (vUv - 0.5) * vec2(aspect * 0.72, 1.0);
      col *= mix(0.84, 1.0, smoothstep(1.05, 0.32, length(v)));
      gl_FragColor = vec4(col, 1.0);
    }`};var kn={low:{key:"low",sparks:.35,smoke:.35,skids:.4,weather:.25},medium:{key:"medium",sparks:.6,smoke:.6,skids:.65,weather:.5},high:{key:"high",sparks:.85,smoke:.85,skids:.85,weather:.78},ultra:{key:"ultra",sparks:1,smoke:1,skids:1,weather:1}},Tl=[kn.low,kn.medium,kn.high,kn.ultra];var Te=(_,t,e)=>t+64<<16|e+128<<8|_+128;var Ko={desert:.86,jungle:.88,taiga:.82,nether:.9,arctic:.88,shore:.88,plains:.78,darkforest:.86,cherry:.88,peaks:.86,ocean:.92,badlands:.88,meadow:.8,deepdark:.92},jo=new Set(["pyramid","temple","monument","lighthouse","windmill","lavaspire","obsidian_spire","nether_fortress_arch","ancient_portal","glacial_ridge","iceberg"]);function Ls(_){return jo.has(_)}function Ds(_,t,e){let n=_.B,i=_.A,s=_.structGrid,o=n.seed+77;if(B(t,e,o)>(Ko[_.st]??.72))return null;let h=Math.floor(t*s+s*.14+B(t,e,o+1)*s*.72),f=Math.floor(e*s+s*.14+B(t,e,o+2)*s*.72),l=_.column(h,f),a=_.st==="deepdark"?23:_.st==="shore"?22:25;if(l.d<a||l.smooth)return null;let r=B(t,e,o+3),u=B(t,e,o+4)<.5?0:1,c=null;switch(_.st){case"desert":l.band?c=r<.58?"sandstone_arch":"boulder":c=r<.28?"pyramid":r<.48?"desert_oasis":r<.68?"sandstone_arch":r<.82?"well":r<.92?"fossil":"boulder";break;case"jungle":c=l.fluid?null:r<.28?"temple":r<.52?"bamboo_grove":r<.74?"waterfall_cliff":r<.92?"mossy_arch":"boulder";break;case"taiga":c=l.fluid?null:l.top===i.snow||r<.3?"rock_spire":r<.54?"waterfall_cliff":r<.74?"stone_ruin":r<.9?"fallen_giant":"boulder";break;case"nether":l.fluid===2?c=r<.3?"bridge":r<.66?"lavaspire":"obsidian_spire":c=r<.28?"lavaspire":r<.54?"nether_fortress_arch":r<.76?"obsidian_spire":r<.92?"basalt_cluster":"bridge";break;case"shore":l.fluid===1?c=l.h<_.water-2?r<.36?"sailboat":r<.54?"buoy":r<.76?"sea_stack":r<.9?"reef":"shipwreck":r<.5?"sea_stack":"buoy":c=r<.32?"lighthouse":r<.56?"waterfall_cliff":r<.8?"rock_spire":"mossy_arch";break;case"ocean":c=r<.28?"coral_arch":r<.52?"reef":r<.72?"prismarine_arch":r<.84?"ruins":r<.92?"shipwreck":"monument";break;case"darkforest":c=l.fluid?null:r<.46?"shroom_grove":r<.72?"stone_ruin":r<.92?"mossy_arch":"fallen_giant";break;case"cherry":c=l.fluid?null:r<.36?"torii_shrine":r<.64?"cherry_pond":r<.84?"waterfall_cliff":"mossy_arch";break;case"meadow":c=l.fluid?null:r<.34?"windmill":r<.58?"waterfall_cliff":r<.8?"stone_ruin":"mossy_arch";break;case"plains":c=l.fluid?null:r<.4?"windmill":r<.68?"stone_ruin":r<.88?"fallen_giant":"boulder";break;case"peaks":c=l.fluid?null:r<.32?"glacial_ridge":r<.58?"ice_spire_cluster":r<.78?"waterfall_cliff":r<.92?"ice_arch":"rock_spire";break;case"badlands":c=l.fluid?null:r<.44?"hoodoo":r<.76?"mesa_arch":r<.9?"fossil":"boulder";break;case"arctic":c=l.top===i.ice?r<.42?"ice_spire_cluster":r<.72?"iceberg":"ice_arch":r<.34?"ice_spire_cluster":r<.58?"ice_arch":r<.8?"igloo":"iceberg";break;case"deepdark":{(typeof _.isAncientSector=="function"?_.isAncientSector(l.s):r<.5)?c=r<.44?"ancient_portal":r<.8?"sculk_shrine":"amethyst_geode":c=r<.42?"dripstone_cluster":r<.72?"magma_fissure":r<.92?"amethyst_geode":"sculk_shrine";break}}if(!c||(c==="pyramid"||c==="temple"||c==="monument"||c==="bridge"||c==="lighthouse"||c==="windmill"||c==="desert_oasis"||c==="waterfall_cliff")&&l.d<36)return null;if(c==="bridge")for(let p of[-42,42]){let m=u?h:h+p,g=u?f+p:f;if(_.track.near(m,g,!1).d<36)return null}let d=Math.floor(c==="sailboat"||c==="buoy"?_.water:l.h);return{type:c,x:h,z:f,y:d,r,dir:u,key:t+","+e}}function Us(_,t){let e=_.A,n=new Map,i=(l,a,r,u)=>{l<-127||l>127||r<-127||r>127||a<-63||a>190||n.set(Te(l,a,r),u)},s=(l,a,r)=>n.delete(Te(l,a,r)),o=(l,a,r,u,c,d,p)=>{let m=typeof p=="function";for(let g=a;g<=c;g++)for(let v=l;v<=u;v++)for(let x=r;x<=d;x++)i(v,g,x,m?p(v,g,x):p)},h=(l,a,r)=>B(t.x+l*7+r*3,t.z+a*13+r*5,31),f=(l,a)=>t.dir?[a,l]:[l,a];switch(t.type){case"pyramid":{o(-15,-6,-15,15,-1,15,e.sandstone);for(let a=0;a<=15;a++){let r=15-a,u=a===4||a===9||a===13?e.desert_stone_brick:a===15?e.tc_orange:e.sandstone_block;o(-r,a,-r,r,a,r,u)}for(let a=0;a<5;a++)for(let r=-1;r<=1;r++)for(let u=0;u<5;u++){let[c,d]=f(r,-15+u);s(c,a,d)}for(let[a,r]of[[-15,-15],[15,-15],[-15,15],[15,15]])o(a-1,0,r-1,a+1,8,r+1,(u,c)=>c===8?e.tc_orange:c===5?e.desert_stone_brick:e.desert_sandstone);break}case"well":o(-3,-3,-3,3,0,3,e.sandstone),o(-2,1,-2,2,1,2,e.sandstone_block),s(0,1,0),s(0,0,0),i(0,0,0,e.water);for(let[l,a]of[[-2,-2],[2,-2],[-2,2],[2,2]])o(l,2,a,l,4,a,e.sandstone);o(-2,5,-2,2,5,2,e.sandstone_block);break;case"temple":{let l=[[8,5],[6,4],[4,4]],a=0;o(-9,-6,-9,9,-1,9,e.mossycobble);for(let[r,u]of l)o(-r,a,-r,r,a+u-1,r,(c,d,p)=>h(c,p,d)<.5?e.mossycobble:e.cobble),a+=u;for(let r=0;r<3;r++)for(let u=-1;u<=1;u++){let[c,d]=f(u,-8);s(c,r,d);let[p,m]=f(u,-7);s(p,r,m)}for(let r=0;r<32;r++){let u=Math.floor(h(r,1,2)*4),c=Math.floor(h(r,2,3)*15)-7,d=2+Math.floor(h(r,3,4)*6),[p,m]=u===0?[c,-9]:u===1?[c,9]:u===2?[-9,c]:[9,c];for(let g=0;g<d;g++)i(p,5-g,m,e.vine)}o(-1,a,-1,1,a+1,1,e.mossycobble),i(0,a+2,0,e.shroomlight);break}case"shipwreck":{let l=9+Math.floor(t.r*5);for(let a=-l;a<=l;a++){let r=a>l-4?Math.max(0,2-(a-(l-4))):2;if(!(h(a,0,1)<.12))for(let u=-r;u<=r;u++){let[c,d]=f(a,u),p=Math.abs(u)===r;i(c,0,d,e.planks),(p||a===-l)&&(i(c,1,d,e.planks),a<l-6&&h(a,u,2)>.35&&i(c,2,d,e.pine_planks))}}for(let a=1;a<6;a++){let[r,u]=f(-2,0);i(r,a,u,e.tree)}{let[a,r]=f(-l+2,0);o(a-1,1,r-1,a+1,2,r+1,e.pine_planks)}break}case"ruins":{let l=3+Math.floor(t.r*2);for(let a=-l;a<=l;a++)for(let r=-l;r<=l;r++)if(i(a,0,r,h(a,r,3)<.5?e.prismarine:e.stone_brick),Math.abs(a)===l||Math.abs(r)===l){let u=1+Math.floor(h(a,r,4)*4);for(let c=1;c<=u;c++)i(a,c,r,h(a,c,r)<.35?e.mossycobble:e.stone_brick)}break}case"monument":{for(let a=0;a<=9;a++){let r=14-a;for(let u=-r;u<=r;u++)for(let c=-r;c<=r;c++)a>0&&Math.max(Math.abs(u),Math.abs(c))<r-1||i(u,a,c,a%3===2?e.dark_prismarine:e.prismarine)}for(let[a,r]of[[-13,-13],[13,-13],[-13,13],[13,13]])o(a-1,0,r-1,a+1,12,r+1,(u,c)=>c>10?e.glowstone:e.dark_prismarine);o(-3,9,-3,3,13,3,(a,r,u)=>Math.abs(a)===3||Math.abs(u)===3?e.prismarine:e.glowstone);break}case"boulder":{let l=2.2+t.r*2.8;for(let a=-2;a<=l;a++)for(let r=-5;r<=5;r++)for(let u=-5;u<=5;u++){if(r*r+u*u+(a*1.3)**2>l*l+h(r,u,a)*3)continue;let c=_.st,d=h(r,a,u),p=c==="desert"?d<.5?e.sandstone:e.desert_stone:c==="badlands"?d<.5?e.tc_orange:e.tc_red:c==="arctic"||c==="peaks"?a>=l-1?e.snow:d<.5?e.stone:e.cobble:c==="ocean"||c==="shore"?d<.4?e.mossycobble:e.stone:d<.55?e.mossycobble:e.cobble;i(r,a,u,p)}break}case"rock_spire":{let l=10+Math.floor(t.r*14),a=3.2+t.r*2.2,r=_.st==="peaks"||_.st==="arctic";for(let u=-3;u<=l;u++){let c=Math.max(0,1-u/(l+1)),d=a*Math.pow(c,.72),p=Math.ceil(d+2);for(let m=-p;m<=p;m++)for(let g=-p;g<=p;g++){let v=h(m,g,u>>1)*1.4;if(m*m+g*g>(d+v)*(d+v))continue;let x=h(m,u,g),y=r&&u>=l-2?e.snow:x<.25?e.cobble:x<.45&&_.st!=="peaks"?e.mossycobble:e.stone;i(m,u,g,y)}}break}case"sea_stack":{let l=9+Math.floor(t.r*11),a=3.5+t.r*2.5;for(let r=-6;r<=l;r++){let u=1-Math.max(0,r)/(l+3),c=a*(.45+.55*u),d=Math.ceil(c+2);for(let p=-d;p<=d;p++)for(let m=-d;m<=d;m++)p*p+m*m>(c+h(p,m,r)*1.2)**2||i(p,r,m,r===l?e.grass:r<1?e.mossycobble:h(p,r,m)<.25?e.cobble:e.stone)}break}case"mossy_arch":{let l=5+Math.floor(t.r*3),a=6+Math.floor(t.r*4),r=_.st==="cherry",u=_.st==="jungle";for(let c=-l;c<=l;c++){let d=Math.round(a*Math.cos(c/(l+1)*(Math.PI*.5))),p=Math.abs(c)>=l-1,m=p?-3:Math.max(d-2,2);for(let g=m;g<=d;g++)for(let v=-1;v<=1;v++){if(Math.abs(v)===1&&h(c,g,v)<.35)continue;let[x,y]=f(c,v),S=h(c,g,v+5),P=g===d&&S<.45?r?e.moss:e.grass:S<.5?e.mossycobble:e.stone;i(x,g,y,P)}if(!p&&(u||r)&&h(c,2,9)<.45){let[g,v]=f(c,h(c,3,9)<.5?-1:1),x=2+Math.floor(h(c,4,9)*4);for(let y=1;y<=x;y++)i(g,d-2-y,v,r?e.cherry_leaves:e.vine)}}break}case"fallen_giant":{let l=7+Math.floor(t.r*5),a=_.st==="taiga"?e.pine:_.st==="darkforest"?e.darkoak:e.tree;for(let r=-l;r<=l;r++)for(let u=-1;u<=1;u++)for(let c=0;c<=1;c++){if(Math.abs(u)===1&&c===1&&h(r,u,c)<.4)continue;let[d,p]=f(r,u);i(d,c,p,c===1&&h(r,u,7)<.3?e.moss:a)}break}case"cherry_pond":{for(let a=-5;a<=5;a++)for(let r=-5;r<=5;r++){let u=a*a+r*r;if(u<=10)i(a,-1,r,e.clay),i(a,0,r,e.water);else if(u<=22){let c=h(a,r,2);i(a,0,r,c<.45?e.mossycobble:c<.75?e.stone:e.moss),c<.28&&i(a,1,r,c<.14?e.mossycobble:e.cherry_leaves)}}i(3,1,0,e.cobble),i(3,2,0,e.shroomlight),i(3,3,0,e.cherry_leaves);break}case"shroom_grove":{let l=[[0,0,7,!0],[4,2,5,!1],[-3,-2,6,!0]];for(let a=0;a<l.length;a++){let[r,u,c,d]=l[a],p=c+Math.floor(h(a,1,3)*3);for(let g=-1;g<p;g++)i(r,g,u,e.mush_stem);let m=d?2:3;for(let g=-m;g<=m;g++)for(let v=-m;v<=m;v++)g*g+v*v>m*m+1||(i(r+g,p,u+v,d?e.mush_red:e.mush_brown),d&&(Math.abs(g)===m||Math.abs(v)===m)&&i(r+g,p-1,u+v,e.mush_red))}break}case"hoodoo":{let l=12+Math.floor(t.r*10),a=[e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_orange,e.tc_brown,e.tc_red];for(let r=-3;r<=l;r++){let u=r>l*.4&&r<l*.78?1.4:r>=l*.78?2.8:2.6*(1-r/(l*1.8)),c=Math.ceil(u+1),d=a[(Math.floor(r/2)%a.length+a.length)%a.length];for(let p=-c;p<=c;p++)for(let m=-c;m<=c;m++)p*p+m*m>(u+h(p,m,r>>1)*.7)**2||i(p,r,m,d)}break}case"ice_arch":{let l=5+Math.floor(t.r*3),a=8+Math.floor(t.r*5);for(let r=-l;r<=l;r++){let u=Math.round(a*Math.cos(r/(l+1)*(Math.PI*.5))),d=Math.abs(r)>=l-1?-3:Math.max(u-2,3);for(let p=d;p<=u+1;p++)for(let m=-1;m<=1;m++){if(Math.abs(m)===1&&h(r,p,m)<.4)continue;let[g,v]=f(r,m);i(g,p,v,p>u?e.snow:h(r,p,m)<.35?e.blue_ice:e.packed_ice)}}break}case"basalt_cluster":{for(let l=0;l<9;l++){let a=Math.round((h(l,1,7)-.5)*9),r=Math.round((h(l,2,7)-.5)*9),u=5+Math.floor(h(l,3,7)*14),c=h(l,4,7)<.45?1:0;for(let d=-3;d<=u;d++)for(let p=-c;p<=c;p++)for(let m=-c;m<=c;m++)Math.abs(p)+Math.abs(m)>c||i(a+p,d,r+m,d===u?e.basalt_top:h(a+p,d,r+m)<.08?e.shroomlight:e.basalt)}i(0,1,0,e.glowstone);break}case"fossil":{let l=4+Math.floor(t.r*4);for(let a=-l;a<=l;a++){let[r,u]=f(a,0);i(r,0,u,e.silver_sand)}for(let a=-l+1;a<l;a+=2)for(let r=-3;r<=3;r++){let u=3-Math.round(Math.abs(r)*.9),[c,d]=f(a,r);i(c,u,d,e.silver_sand)}break}case"reef":{let l=[e.coral_pink,e.coral_yellow,e.coral_blue,e.coral_purple];for(let a=0;a<6;a++){let r=Math.round((h(a,1,9)-.5)*16),u=Math.round((h(a,2,9)-.5)*16),c=2+h(a,3,9)*2.5,d=l[Math.floor(h(a,4,9)*4)];for(let p=-1;p<=c;p++)for(let m=-5;m<=5;m++)for(let g=-5;g<=5;g++)m*m+g*g+(p*1.4)**2>c*c+h(m+r,g+u,p)*2.5||i(r+m,p,u+g,h(m,p,g+a)<.2?l[a+1&3]:d);for(let p=0;p<3;p++){let m=r+Math.round((h(a,p,11)-.5)*4),g=u+Math.round((h(p,a,12)-.5)*4),v=2+Math.floor(h(a,p,13)*4);for(let x=0;x<v;x++)i(m,Math.floor(c)+x,g,d)}}break}case"igloo":{o(-5,-3,-5,5,-1,5,e.snow);for(let a=0;a<=5;a++)for(let r=-5;r<=5;r++)for(let u=-5;u<=5;u++)r*r+u*u+(a*1.05)**2<=4.5*4.5&&i(r,a,u,e.snow);for(let a=-7;a<=-4;a++)for(let r=-1;r<=1;r++)for(let u=0;u<=2;u++){let[c,d]=f(r,a);i(c,u,d,e.snow)}for(let a=-7;a<=-3;a++)for(let r=0;r<=1;r++){let[u,c]=f(0,a);s(u,r,c)}i(0,6,0,e.packed_ice);break}case"iceberg":{let l=5+t.r*5,a=7+t.r*12;for(let r=-4;r<=a;r++){let u=l*(1-Math.max(0,r)/(a+2))**.8;for(let c=-12;c<=12;c++)for(let d=-12;d<=12;d++){let p=h(c,d,0)*1.6;c*c+d*d>(u+p)*(u+p)||i(c,r,d,r>=a-1?e.snow:h(c,r,d)<.22?e.blue_ice:e.packed_ice)}}break}case"bridge":{let l=_.lava+7-t.y,a=40;for(let r=-a;r<=a;r++){for(let u=-2;u<=2;u++){let[c,d]=f(u,r);i(c,l,d,e.nether_brick)}if(r%2===0)for(let u of[-2,2]){let[c,d]=f(u,r);i(c,l+1,d,e.nether_brick)}if((r%12+12)%12===0){let[u,c]=f(0,r),d=Math.floor(_.column(t.x+u,t.z+c).h)-t.y;for(let p=Math.max(-40,d-2);p<l;p++)for(let m=-1;m<=1;m++){let[g,v]=f(m,r);i(g,p,v,e.nether_brick)}}}break}case"lavaspire":{let l=24+Math.floor(t.r*22);for(let m=-2;m<l;m++){let g=Math.max(0,Math.round((1-m/l)*4.2));for(let v=-g;v<=g;v++)for(let x=-g;x<=g;x++)v*v+x*x<=g*g+.5&&i(v,m,x,h(v,x,m)<.1?e.glowstone:e.netherrack)}for(let m=-1;m<=1;m++)for(let g=-1;g<=1;g++)i(m,l,g,e.glowstone);let a=Math.floor(l*.75),r=Math.round((1-a/l)*4.2)+1,[u,c]=f(0,r);for(let m=a;m>=-1;m--)i(u,m,c,e.lava);let[d,p]=f(0,r+1);for(let m=-2;m<=2;m++)for(let g=-2;g<=2;g++)i(d+m,-1,p+g,e.lava);break}case"ancient_portal":{o(-13,-5,-4,13,0,4,(r,u,c)=>{let d=h(r,c,u);return d<.28?e.warped_nylium:d<.5?e.dark_prismarine:d<.74?e.basalt:e.obsidian}),o(-10,1,-3,10,1,3,(r,u,c)=>Math.abs(c)===3?e.dark_prismarine:h(r,c,2)<.35?e.warped_nylium:e.stone_brick);for(let r=2;r<=18;r++)for(let u of[-10,10])for(let c=-1;c<=1;c++)for(let d=-2;d<=2;d++){let[p,m]=f(u+c,d),g=Math.abs(d)===2&&r%4===0;i(p,r,m,c===0&&d===0&&(r===6||r===12)?e.blue_ice:g?e.dark_prismarine:r%3===0?e.stone_brick:e.obsidian)}for(let r=-13;r<=13;r++){let u=18+(Math.abs(r)>8?4:Math.abs(r)<3?3:1);for(let c=17;c<=u;c++)for(let d=-2;d<=2;d++){if(Math.abs(d)===2&&c===u)continue;let[p,m]=f(r,d),g=Math.abs(r)===2&&c===19&&Math.abs(d)===2;i(p,c,m,g?e.blue_ice:c===u?e.basalt_top:h(r,c,d)<.24?e.dark_prismarine:e.obsidian)}}for(let r of[-8,-4,4,8])for(let u of[-3,3]){let[c,d]=f(r,u);i(c,2,d,e.basalt),i(c,3,d,e.basalt),i(c,4,d,e.blue_ice),i(c,5,d,e.dark_prismarine)}for(let r=0;r<40;r++){let u=Math.round((h(r,1,5)-.5)*26),c=Math.round((h(r,2,5)-.5)*10),[d,p]=f(u,c);i(d,2,p,h(r,3,5)<.55?e.warped_wart:e.prismarine)}break}case"sculk_shrine":{for(let a=-6;a<=6;a++)for(let r=-6;r<=6;r++){let u=a*a+r*r;if(u>6*6)continue;let c=h(a,r,2);i(a,0,r,c<.4?e.warped_nylium:c<.72?e.dark_prismarine:e.basalt),u<=12&&i(a,1,r,c<.45?e.dark_prismarine:e.obsidian)}i(0,2,0,e.dark_prismarine),i(0,3,0,e.prismarine),i(0,4,0,e.warped_wart),i(0,5,0,e.blue_ice),i(0,6,0,e.blue_ice);for(let[a,r]of[[4,0],[-4,0],[0,4],[0,-4]])i(a,1,r,e.obsidian),i(a,2,r,e.dark_prismarine),i(a,3,r,e.prismarine),i(a,4,r,e.blue_ice);break}case"dripstone_cluster":{for(let l=0;l<9;l++){let a=Math.round((h(l,1,14)-.5)*12),r=Math.round((h(l,2,14)-.5)*12),u=7+Math.floor(h(l,3,14)*14);for(let c=-2;c<=u;c++){let d=c<u*.35?2:c<u*.72?1:0;for(let p=-d;p<=d;p++)for(let m=-d;m<=d;m++){if(Math.abs(p)+Math.abs(m)>d)continue;let g=h(a+p,c,r+m),v=g<.055?e.coral_blue:g<.11?e.coral_yellow:g<.155?e.coral_pink:g<.21?e.moss:g<.56?e.tc_brown:e.desert_stone;i(a+p,c,r+m,v)}}}for(let l=-3;l<=3;l++)for(let a=-3;a<=3;a++){let r=l*l+a*a;r<=6?i(l,0,a,e.lava):r<=11&&h(l,a,19)<.45&&i(l,0,a,h(l,a,20)<.35?e.shroomlight:e.mossycobble)}break}case"magma_fissure":{for(let u=-7;u<=7;u++)for(let c=-3;c<=3;c++){let[d,p]=f(u,c);if(Math.abs(c)<=1)i(d,-1,p,e.obsidian),i(d,0,p,e.lava);else{let m=1+Math.floor(h(u,c,31)*4);for(let g=-1;g<=m;g++){let v=h(u,g,c),x=v<.06?e.coral_yellow:v<.11?e.coral_blue:v<.16?e.glowstone:v<.35?e.mossycobble:v<.65?e.basalt:e.stone;i(d,g,p,x)}}}let[a,r]=f(0,-3);for(let u=0;u<=14;u++){i(a,u,r,u%4===0?e.glowstone:e.basalt);let[c,d]=f(0,-2);u<=12&&i(c,u,d,e.lava)}break}case"amethyst_geode":{for(let a=-1;a<=6*2-1;a++){let r=a-6+1;for(let u=-6;u<=6;u++)for(let c=-6;c<=6;c++){let d=Math.hypot(u,r,c);if(d>6+.45||d<6-2.2)continue;let[p,m]=f(u,c);p>1&&r>-2||(d>6-.75?i(p,a,m,h(u,a,c)<.5?e.basalt:e.obsidian):d>6-1.45?i(p,a,m,e.tc_white):i(p,a,m,h(u,a,c)<.28?e.blue_ice:e.coral_purple))}}i(0,2,0,e.coral_purple),i(0,3,0,e.coral_purple),i(0,4,0,e.blue_ice),i(-1,2,1,e.coral_purple),i(-1,3,1,e.blue_ice),i(1,2,-1,e.coral_purple),i(-2,4,0,e.coral_purple);break}case"lighthouse":{o(-4,-5,-4,4,1,4,(a,r,u)=>h(a,u,r)<.35?e.cobble:e.stone_brick);for(let a=2;a<=20;a++){let r=a<10?3:2,u=Math.floor(a/3)&1?e.wool_white:e.wool_red;for(let c=-r;c<=r;c++)for(let d=-r;d<=r;d++)c*c+d*d>r*r+1||i(c,a,d,u)}o(-3,21,-3,3,21,3,e.stone_brick);for(let a=22;a<=24;a++)for(let r=-2;r<=2;r++)for(let u=-2;u<=2;u++){let c=Math.abs(r)===2||Math.abs(u)===2;i(r,a,u,c?e.glass:e.glowstone)}o(-2,25,-2,2,25,2,e.wool_red),o(-1,26,-1,1,26,1,e.wool_red),i(0,27,0,e.glowstone);break}case"sailboat":{for(let a=-7;a<=7;a++){let r=Math.abs(a)>5?0:Math.abs(a)>3?1:2;for(let u=-r;u<=r;u++){let[c,d]=f(a,u);i(c,0,d,e.planks),(Math.abs(u)===r||Math.abs(a)===7)&&i(c,1,d,e.pine_planks)}}for(let a=1;a<=11;a++){let[r,u]=f(0,0);i(r,a,u,e.tree)}for(let a=3;a<=10;a++){let r=a<5?3:a<8?4:2;for(let u=1;u<=r;u++){let[c,d]=f(u,u===r?1:0);i(c,a,d,a===6||a===7?e.wool_red:e.wool_white)}}break}case"buoy":{o(-1,0,-1,1,0,1,e.wool_red),i(0,1,0,e.wool_white),i(0,2,0,e.wool_red),i(0,3,0,e.glowstone);break}case"torii_shrine":{for(let l of[-4,4]){let[a,r]=f(l,0);o(a-1,-3,r-1,a+1,0,r+1,e.stone_brick);for(let u=1;u<=9;u++)i(a,u,r,e.crimson_stem)}for(let l=-6;l<=6;l++){let[a,r]=f(l,0);i(a,7,r,e.crimson_stem),i(a,9,r,e.crimson_stem),i(a,10,r,Math.abs(l)>=5?e.darkoak:e.obsidian),Math.abs(l)===6&&i(a,11,r,e.darkoak)}for(let l of[-6,6]){let[a,r]=f(l,3);i(a,0,r,e.mossycobble),i(a,1,r,e.cobble),i(a,2,r,e.shroomlight),i(a,3,r,e.stone_brick)}break}case"obsidian_spire":{let l=22+Math.floor(t.r*18);for(let a=-3;a<=l;a++){let r=Math.max(0,Math.round((1-a/(l+2))*3.6));for(let u=-r;u<=r;u++)for(let c=-r;c<=r;c++){if(u*u+c*c>r*r+.6)continue;let d=h(u,a,c);i(u,a,c,d<.08?e.shroomlight:d<.14?e.glowstone:d<.3?e.basalt:e.obsidian)}}i(0,l+1,0,e.glowstone);break}case"prismarine_arch":{let l=6+Math.floor(t.r*3),a=9+Math.floor(t.r*4);for(let r=-l;r<=l;r++){let u=Math.round(a*Math.cos(r/(l+1)*(Math.PI*.5))),d=Math.abs(r)>=l-1?-3:Math.max(u-2,3);for(let p=d;p<=u;p++)for(let m=-1;m<=1;m++){let[g,v]=f(r,m),x=m===0&&p===u&&Math.abs(r)%3===0;i(g,p,v,x?e.glowstone:r+p&1?e.prismarine:e.dark_prismarine)}}break}case"glacial_ridge":{let l=7+Math.floor(t.r*4);for(let a=-l;a<=l;a++){let r=Math.round((1-Math.abs(a)/(l+2))*(14+t.r*10)+h(a,1,8)*5);for(let u=-3;u<=r;u++){let c=u<r*.45?2:u<r*.8?1:0;for(let d=-c;d<=c;d++){let[p,m]=f(a,d),g=u>=r-1?e.snow:h(a,u,d)<.35?e.blue_ice:e.packed_ice;i(p,u,m,g)}}}break}case"mesa_arch":{let l=6+Math.floor(t.r*3),a=8+Math.floor(t.r*5),r=[e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_brown,e.tc_orange];for(let u=-l;u<=l;u++){let c=Math.round(a*Math.cos(u/(l+1)*(Math.PI*.5))),p=Math.abs(u)>=l-1?-3:Math.max(c-3,2);for(let m=p;m<=c;m++){let g=r[(Math.floor(m/2)%r.length+r.length)%r.length];for(let v=-1;v<=1;v++){let[x,y]=f(u,v);i(x,m,y,g)}}}break}case"bamboo_grove":{o(-2,-1,-2,2,0,2,e.mossycobble);for(let l=0;l<14;l++){let a=Math.round((h(l,1,15)-.5)*10),r=Math.round((h(l,2,15)-.5)*10),u=8+Math.floor(h(l,3,15)*10);for(let c=0;c<=u;c++)i(a,c,r,c%3===0?e.moss:e.cactus);i(a+1,u-1,r,e.jungleleaves),i(a-1,u,r,e.jungleleaves),i(a,u+1,r,e.jungleleaves)}break}case"desert_oasis":{for(let a=-6;a<=6;a++)for(let r=-6;r<=6;r++){let u=a*a+r*r;u<=14?(i(a,-1,r,e.sand),i(a,0,r,e.water)):u<=32&&i(a,0,r,h(a,r,6)<.7?e.grass:e.sandstone)}for(let[a,r,u]of[[4,2,1],[-4,1,-1],[0,-5,1]]){let c=a;for(let d=1;d<=8;d++)d===5&&(c+=u),i(c,d,r,e.jungletree);for(let[d,p]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1]])i(c+d,9,r+p,e.leaves),i(c+d*2,8,r+p*2,e.leaves);i(c,9,r,e.leaves)}break}case"sandstone_arch":{let l=6+Math.floor(t.r*3),a=9+Math.floor(t.r*4);for(let r=-l;r<=l;r++){let u=Math.round(a*Math.cos(r/(l+1)*(Math.PI*.5))),d=Math.abs(r)>=l-1?-3:Math.max(u-2,3);for(let p=d;p<=u;p++)for(let m=-1;m<=1;m++){let[g,v]=f(r,m);i(g,p,v,p===u?e.desert_sandstone:h(r,p,m)<.35?e.sandstone_block:e.sandstone)}}break}case"windmill":{o(-3,-4,-3,3,2,3,(c,d,p)=>h(c,p,d)<.4?e.cobble:e.stone_brick);for(let c=3;c<=14;c++){let d=c<9?2:1;for(let p=-d;p<=d;p++)for(let m=-d;m<=d;m++){let g=Math.abs(p)===d&&Math.abs(m)===d;i(p,c,m,g?e.tree:e.planks)}}o(-2,15,-2,2,15,2,e.pine_planks),i(0,16,0,e.pine_planks);let a=12,[r,u]=f(0,-3);i(r,a,u,e.tree);for(let c=1;c<=6;c++)for(let[d,p]of[[c,0],[-c,0],[0,c],[0,-c]]){let[m,g]=f(d,-3);if(i(m,a+p,g,e.tree),c>=2){let[v,x]=f(d+(p?1:0),-3);i(v,a+p+(d?1:0),x,e.wool_white)}}break}case"stone_ruin":{for(let a=-4;a<=4;a++)for(let r=-4;r<=4;r++)h(a,r,1)<.65&&i(a,0,r,h(a,r,2)<.45?e.mossycobble:e.stone_brick);for(let[a,r]of[[-4,-4],[4,-4],[-4,4],[4,4]]){let u=4+Math.floor(h(a,r,3)*5);for(let c=1;c<=u;c++)i(a,c,r,h(a,c,r)<.4?e.mossycobble:e.stone_brick)}for(let a=-4;a<=4;a++){let[r,u]=f(a,-4);i(r,5,u,e.stone_brick),h(a,5,9)<.4&&i(r,4,u,e.vine)}break}case"waterfall_cliff":{let l=14+Math.floor(t.r*9),a=5,r=_.st==="peaks",u=_.st==="cherry",c=_.st==="jungle";for(let d=-3;d<=l;d++){let p=Math.max(2,Math.round(5-d/(l+2)*2.5));for(let m=-a;m<=a;m++)if(!(Math.abs(m)===a&&d>l*.65))for(let v=-p;v<=0;v++){let[x,y]=f(m,v),S=h(m,d,v),P=d===l?r?e.snow:u?e.moss:e.grass:r&&d>l-3?e.snow:S<.25?e.mossycobble:S<.45?e.cobble:e.stone;i(x,d,y,P)}}for(let d=0;d<=l;d++)for(let p=-1;p<=1;p++){if(Math.abs(p)===1&&d>l-2)continue;let[m,g]=f(p,1);i(m,d,g,e.water)}for(let d=-4;d<=4;d++)for(let p=1;p<=5;p++){let m=d*d+(p-2.5)*(p-2.5);if(m>13)continue;let[g,v]=f(d,p);i(g,-1,v,e.clay),i(g,0,v,m<=6?e.water:h(d,p,4)<.32?e.snow:e.mossycobble)}if(u||c)for(let d of[-a+1,a-1]){let[p,m]=f(d,0);for(let g=1;g<=4;g++)i(p,l-g,m,u?e.cherry_leaves:e.vine)}break}case"nether_fortress_arch":{for(let r of[-7,7]){for(let d=-5;d<=17;d++)for(let p=-1;p<=1;p++)for(let m=-2;m<=2;m++){let[g,v]=f(r+p,m),x=d===17&&(Math.abs(p)===1||Math.abs(m)===2);i(g,d,v,x?e.basalt_top:h(r+p,d,m)<.14?e.obsidian:e.nether_brick)}let[u,c]=f(r,0);i(u,18,c,e.shroomlight),i(u,19,c,e.glowstone)}for(let r=-7;r<=7;r++)for(let u=-2;u<=2;u++){let[c,d]=f(r,u);i(c,13,d,e.nether_brick),i(c,14,d,e.nether_brick),Math.abs(u)===2&&!(r&1)&&i(c,15,d,e.nether_brick)}for(let r of[-5,5]){let[u,c]=f(r,0);for(let d=-2;d<=12;d++)i(u,d,c,e.lava)}break}case"coral_arch":{let l=7+Math.floor(t.r*3),a=10+Math.floor(t.r*4),r=[e.coral_pink,e.coral_yellow,e.coral_blue,e.coral_purple];for(let u=-l;u<=l;u++){let c=Math.round(a*Math.cos(u/(l+1)*(Math.PI*.5))),p=Math.abs(u)>=l-1?-3:Math.max(c-2,3);for(let m=p;m<=c+1;m++)for(let g=-1;g<=1;g++){let[v,x]=f(u,g),y=g===0&&m===c&&Math.abs(u)%3===0,S=r[Math.floor((u+m+20)/2)&3];i(v,m,x,y?e.glowstone:S)}}break}case"ice_spire_cluster":{for(let l=0;l<6;l++){let a=Math.round((h(l,1,27)-.5)*11),r=Math.round((h(l,2,27)-.5)*11),u=10+Math.floor(h(l,3,27)*16);for(let c=-2;c<=u;c++){let d=c<u*.3?2:c<u*.68?1:0;for(let p=-d;p<=d;p++)for(let m=-d;m<=d;m++){if(Math.abs(p)+Math.abs(m)>d)continue;let g=c>=u-1?e.snow:p===0&&m===0&&c<u-2?e.blue_ice:e.packed_ice;i(a+p,c,r+m,g)}}}i(0,1,0,e.packed_ice),i(0,2,0,e.glowstone),i(0,3,0,e.blue_ice);break}}return n}var ne=6,Kt=32,Ui=class{constructor(t){let e=t.length,n=[];for(let m=0;m<e;m++){let g=t[(m-1+e)%e],v=t[m],x=t[(m+1)%e],y=t[(m+2)%e];for(let S=0;S<16;S++){let P=S/16,R=P*P,L=R*P,D=($,V,G,it)=>.5*(2*V+(-$+G)*P+(2*$-5*V+4*G-it)*R+(-$+3*V-3*G+it)*L);n.push([D(g[0],v[0],x[0],y[0]),D(g[1],v[1],x[1],y[1])])}}n.push(n[0]);let i=[0];for(let m=1;m<n.length;m++)i.push(i[m-1]+Math.hypot(n[m][0]-n[m-1][0],n[m][1]-n[m-1][1]));let s=i[i.length-1],o=Math.floor(s);this.N=o;let h=this.X=new Float32Array(o),f=this.Z=new Float32Array(o),l=0;for(let m=0;m<o;m++){let g=m/o*s;for(;i[l+1]<g;)l++;let v=(g-i[l])/Math.max(1e-6,i[l+1]-i[l]);h[m]=Ht(n[l][0],n[l+1][0],v),f[m]=Ht(n[l][1],n[l+1][1],v)}let a=this.TX=new Float32Array(o),r=this.TZ=new Float32Array(o);for(let m=0;m<o;m++){let g=(m-2+o)%o,v=(m+2)%o,x=h[v]-h[g],y=f[v]-f[g],S=Math.hypot(x,y)||1;a[m]=x/S,r[m]=y/S}this.H=new Float32Array(o),this._computeCurvature();let u=1e9,c=-1e9,d=1e9,p=-1e9;for(let m=0;m<o;m++)u=Math.min(u,h[m]),c=Math.max(c,h[m]),d=Math.min(d,f[m]),p=Math.max(p,f[m]);this.bounds={minX:u,maxX:c,minZ:d,maxZ:p},this._buildGrid(),this.q={d:1e9,s:0,i:0,lat:0,h:0}}_computeCurvature(){let t=this.N,e=this.TX,n=this.TZ,i=new Float32Array(t),s=this.K=new Float32Array(t);for(let r=0;r<t;r++){let u=(r-4+t)%t,c=(r+4)%t;i[r]=(e[u]*n[c]-n[u]*e[c])*.125}for(let r=0;r<t;r++){let u=0;for(let c=-3;c<=3;c++)u+=i[(r+c+t)%t];s[r]=u/7}let o=this.kerbP=new Uint8Array(t),h=this.kerbM=new Uint8Array(t),f=.0048;for(let r=0;r<t;r++){let u=s[r];if(u>f){for(let c=-8;c<=10;c++)o[(r+c+t)%t]=1;for(let c=2;c<=24;c++)h[(r+c+t)%t]=1}else if(u<-f){for(let c=-8;c<=10;c++)h[(r+c+t)%t]=1;for(let c=2;c<=24;c++)o[(r+c+t)%t]=1}}let l=new Float32Array(t),a=this.raceLat=new Float32Array(t);for(let r=0;r<t;r++)l[r]=It(s[r]*78,-.72,.72);for(let r=0;r<t;r++){let u=0;for(let c=-8;c<=8;c++)u+=l[(r+c+t)%t];a[r]=u/17}}setHeights(t,e,n=.085){let i=this.N,s=new Float32Array(i);for(let p=0;p<i;p++)s[p]=t(this.X[p],this.Z[p]);let o=(p,m)=>{let g=Math.ceil(m*2.5),v=[],x=0;for(let S=-g;S<=g;S++){let P=Math.exp(-.5*(S/m)**2);v.push(P),x+=P}let y=new Float32Array(i);for(let S=0;S<i;S++){let P=0;for(let R=-g;R<=g;R++)P+=p[(S+R+i)%i]*v[R+g];y[S]=P/x}return y},h=o(s,28),f=8,l=Math.floor(i/f),a=.0011*f*f,r=n*f,u=new Float32Array(l),c=new Float32Array(l);for(let p=0;p<l;p++)c[p]=Math.max(e,h[Math.floor(p*i/l)]),u[p]=c[p];for(let p=0;p<900;p++){if(p<600)for(let m=0;m<l;m++)u[m]+=(c[m]-u[m])*.02;for(let m=0;m<l;m++){let g=u[(m-1+l)%l],v=u[(m+1)%l],x=g-2*u[m]+v;x>a?u[m]+=(x-a)/2:x<-a&&(u[m]+=(x+a)/2)}for(let m=1;m<l*2;m++){let g=u[(m-1)%l],v=m%l;u[v]=It(u[v],g-r,g+r)}for(let m=l*2;m>0;m--){let g=u[(m+1)%l],v=m%l;u[v]=It(u[v],g-r,g+r)}for(let m=0;m<l;m++)u[m]=Math.max(u[m],e)}let d=new Float32Array(i);for(let p=0;p<i;p++){let m=p*l/i,g=Math.floor(m),v=m-g,x=u[(g-1+l)%l],y=u[g%l],S=u[(g+1)%l],P=u[(g+2)%l];d[p]=.5*(2*y+(-x+S)*v+(2*x-5*y+4*S-P)*v*v+(-x+3*y-3*S+P)*v*v*v)}d=o(d,6),this.H.set(d)}_buildGrid(){let i=this.bounds;this.gx0=Math.floor(i.minX-360),this.gz0=Math.floor(i.minZ-360),this.gw=Math.ceil((i.maxX-i.minX+2*360)/4),this.gh=Math.ceil((i.maxZ-i.minZ+2*360)/4);let s=this.gIdx=new Int32Array(this.gw*this.gh).fill(-1),o=this.gDist=new Float32Array(this.gw*this.gh).fill(1e18),h=Math.ceil(340/4);for(let f=0;f<this.N;f+=4){let l=this.X[f],a=this.Z[f],r=Math.floor((l-this.gx0)/4),u=Math.floor((a-this.gz0)/4);for(let c=-h;c<=h;c++){let d=u+c;if(d<0||d>=this.gh)continue;let p=this.gz0+(d+.5)*4-a,m=p*p;if(!(m>340*340))for(let g=-h;g<=h;g++){let v=r+g;if(v<0||v>=this.gw)continue;let x=this.gx0+(v+.5)*4-l,y=x*x+m,S=d*this.gw+v;y<o[S]&&(o[S]=y,s[S]=f)}}}this.G=4}setCrossing(t,e,n){this.cross={iLow:t,iUp:e,R:n,x:(this.X[t]+this.X[e])/2,z:(this.Z[t]+this.Z[e])/2},this.qa={d:1e9,s:0,i:0,lat:0,h:0},this.qb={d:1e9,s:0,i:0,lat:0,h:0},this.hint=null}_nearWin(t,e,n,i){let s=this.N,o=this.X,h=this.Z,f=1e18,l=n;for(let a=-170;a<=170;a++){let r=(n+a+s)%s,u=t-o[r],c=e-h[r],d=u*u+c*c;d<f&&(f=d,l=r)}return this._proj(t,e,l,i)}near(t,e,n=!0){let i=this.cross;if(i&&Math.abs(t-i.x)<110&&Math.abs(e-i.z)<110){let s=this._nearWin(t,e,i.iLow,this.qa),o=this._nearWin(t,e,i.iUp,this.qb),h;if(n&&this.hint!=null){let l=this.N,a=Math.min(Math.abs(s.s-this.hint),l-Math.abs(s.s-this.hint)),r=Math.min(Math.abs(o.s-this.hint),l-Math.abs(o.s-this.hint));h=a<=r?s:o}else h=s.d<i.R?s:o.d<s.d?o:s;let f=this.q;return f.d=h.d,f.s=h.s,f.i=h.i,f.lat=h.lat,f.h=h.h,f}return this._near(t,e)}_near(t,e){let n=this.q,i=Math.floor((t-this.gx0)/this.G),s=Math.floor((e-this.gz0)/this.G);if(i<0||s<0||i>=this.gw||s>=this.gh)return n.d=1e9,n;let o=s*this.gw+i,h=this.gIdx[o];if(h<0)return n.d=1e9,n;let f=this.N,l=this.X,a=this.Z;if(this.gDist[o]>60*60)return n.d=Math.hypot(t-l[h],e-a[h]),n.s=h,n.i=h,n.h=this.H[h],n.lat=0,n;let r=1e18,u=h;for(let c=-10;c<=10;c++){let d=(h+c+f)%f,p=t-l[d],m=e-a[d],g=p*p+m*m;g<r&&(r=g,u=d)}return this._proj(t,e,u,n)}_proj(t,e,n,i){let s=this.N,o=this.X,h=this.Z,f=(n+1)%s,l=(n-1+s)%s,a,r,u,c=o[f]-o[n],d=h[f]-h[n],p=((t-o[n])*c+(e-h[n])*d)/(c*c+d*d||1);p<0?(c=o[n]-o[l],d=h[n]-h[l],p=It(((t-o[l])*c+(e-h[l])*d)/(c*c+d*d||1),0,1),r=o[l]+c*p,u=h[l]+d*p,a=n-1+p):(p=Math.min(p,1),r=o[n]+c*p,u=h[n]+d*p,a=n+p),a<0&&(a+=s);let m=t-r,g=e-u;return i.d=Math.hypot(m,g),i.lat=c*g-d*m>0?i.d:-i.d,i.s=a,i.i=n,i.h=this.hAt(a),i}hAt(t){let e=this.N;t=(t%e+e)%e;let n=Math.floor(t),i=t-n;return Ht(this.H[n],this.H[(n+1)%e],i)}};var Qo={uTime:{value:0},uBump:{value:.7},uDeepDark:{value:0}};var Bn=class{constructor(t,e,n,i){this.B=t,this.A=n,this.mats=i,this.st=t.style||t.key,this.noise=new Ye(t.seed),this.noise2=new Ye(t.seed+1e3),this.noise3=new Ye(t.seed+2e3),this.water=t.water,this.lava=t.lava??-999,this.hw=(t.width||Is)/2,this.flat=this.hw+5,t.sea&&this._coastSetup(t),this.track=new Ui(e),this.under=!!t.underwater,this.isCave=!!t.cave||this.st==="deepdark";let s=this.under?-999:Math.max(this.water,this.lava)+(t.lava?7:2.5);this.track.setHeights((a,r)=>this.terrainRaw(a,r,0),s,{taiga:.115,arctic:.06,plains:.03,shore:.1,darkforest:.03,cherry:.09,peaks:.05,ocean:.06,badlands:.1,meadow:.115,deepdark:.045}[this.st]??.1),t.bridge&&this._bridgeSetup(s),this.group=new an,this.tiles=new Map,this.col={h:0,top:0,smooth:0,d:0,s:0,kind:0,sideTop:0,sub:0,deep:0,fluid:0,raw:0,band:0},this.pathTiles=t.path.map(a=>n[a]),this.treeGrid={desert:7,jungle:4,taiga:5,nether:5,arctic:5,shore:6,plains:6,darkforest:4,cherry:4,peaks:6,ocean:4,badlands:7,meadow:6,deepdark:6}[this.st]??6;let o=this.track;this.start={x:o.X[0],z:o.Z[0],tx:o.TX[0],tz:o.TZ[0]},this.cliff={desert:n.desert_stone,jungle:n.stone,taiga:n.stone,nether:n.netherrack,arctic:n.stone,shore:n.stone,plains:n.stone,darkforest:n.stone,cherry:n.stone,peaks:n.stone,ocean:n.stone,badlands:n.tc_orange,meadow:n.stone,deepdark:n.basalt}[this.st]??n.stone,this.treeCache=new Map,this.decorCache=new Map,this.structGrid={desert:125,jungle:120,taiga:130,nether:112,arctic:118,shore:74,plains:140,darkforest:120,cherry:112,peaks:125,ocean:84,badlands:118,meadow:135,deepdark:108}[this.st]??130,this.structCache=new Map,this.inflight=new Set,this.voxTreeMaxS=2,this.floraDensity=1,this.aoStrength=1,this.structMaxS=8,this.want=null,this.pool=null,this._uploadQueue=[],this.uploadBudgetMs=2.5,this.maxUploadsPerFrame=4,this._preloadCb=null,i&&i.solid&&(Qo.uDeepDark.value=this.st==="deepdark"?1:0);let h=Kt+2,f=Kt+1;this._tileBufs={hg:new Float32Array(h*h),top:new Uint8Array(h*h),sideTop:new Uint8Array(h*h),sub:new Uint8Array(h*h),deep:new Uint8Array(h*h),fl:new Uint8Array(h*h),sm:new Uint8Array(h*h),band:new Uint8Array(h*h),dd:new Float32Array(h*h),ch:new Float32Array(f*f),fmask:new Uint8Array(Kt*Kt),tmask:new Uint8Array(Kt*Kt)},this._voxMap=new Map;let l=this.st!=="nether";this._geoSolid=new Ae(8192,l),this._geoPlant=new Ae(512,l),this._geoWater=new Ae(256,!1),this._geoLava=new Ae(256,!1),this._roadMeshes=[],this._roadDisposables=[],this.backdropMesh=null,i&&i.solid&&typeof document<"u"&&(this._buildRoadMeshes(),this._buildBackdropMesh())}_buildRoadMeshes(){let t=this.track,e=t.N,n=this.hw,i=this.st,s=document.createElement("canvas");s.width=256,s.height=256;let o=s.getContext("2d"),h=o.createImageData(256,256),f=h.data,l=46,a=48,r=54;i==="nether"?(l=38,a=32,r=36):i==="deepdark"?(l=30,a=37,r=45):i==="desert"||i==="badlands"?(l=56,a=52,r=47):i==="ocean"||i==="shore"?(l=42,a=47,r=54):i==="arctic"&&(l=48,a=52,r=60);for(let K=0;K<256;K++)for(let Z=0;Z<256;Z++){let rt=Z/255,yt=Z>>1,Mt=K>>1,pt=B(yt,Mt,301)-.5,A=B(Z,K,307)-.5,I=Z===84||Z===171?-7:0,T=l+pt*18+A*8+I,F=a+pt*18+A*8+I,b=r+pt*18+A*8+I,k=Math.min(rt,1-rt);if(k<.028){let C=1-k/.028;T+=C*10,F+=C*9,b+=C*7}if(rt>=.028&&rt<=.044||rt>=.956&&rt<=.972){let C=.92+.08*B(yt,Mt,313);T=242*C,F=242*C,b=244*C}let U=(K*256+Z)*4;f[U]=It(Math.round(T),0,255),f[U+1]=It(Math.round(F),0,255),f[U+2]=It(Math.round(b),0,255),f[U+3]=255}o.putImageData(h,0,0);let u=new Dn(s);u.wrapS=He,u.wrapT=In,u.magFilter=ws,u.minFilter=Ai,u.anisotropy=8,u.colorSpace=Qt,this._roadDisposables.push(u);let c=[-1,-.74,-.32,.32,.74,1],d=c.length,p=e+1,m=new Float32Array(p*d*3),g=new Float32Array(p*d*3),v=new Float32Array(p*d*2),x=new Float32Array(p*d*3),y=new Uint32Array(e*(d-1)*6),S=.022;for(let K=0;K<p;K++){let Z=K%e,rt=(Z-1+e)%e,yt=(Z+1)%e,Mt=t.X[Z],pt=t.Z[Z],A=t.H[Z]+S,I=t.TX[Z],T=t.TZ[Z],F=-T,b=I,k=(t.H[yt]-t.H[rt])*.5,U=-I*k,C=1,M=-T*k,E=Math.hypot(U,C,M)||1;U/=E,C/=E,M/=E;let z=t.raceLat[Z],W=It(Math.abs(t.K[(Z+18)%e])*38,0,.14),et=K/16;for(let H=0;H<d;H++){let N=c[H],tt=N*n,q=K*d+H;m[q*3]=Mt+F*tt,m[q*3+1]=A,m[q*3+2]=pt+b*tt,g[q*3]=U,g[q*3+1]=C,g[q*3+2]=M,v[q*2]=N*.5+.5,v[q*2+1]=et;let j=Math.abs(N-z),Q=Math.exp(-j*j*7.5)*(.2+W),nt=Math.abs(N)>.95?.9:1,X=(1-Q)*nt;x[q*3]=X,x[q*3+1]=X,x[q*3+2]=X}}let P=0;for(let K=0;K<e;K++){let Z=K*d,rt=(K+1)*d;for(let yt=0;yt<d-1;yt++){let Mt=Z+yt,pt=Z+yt+1,A=rt+yt,I=rt+yt+1;y[P++]=Mt,y[P++]=pt,y[P++]=I,y[P++]=Mt,y[P++]=I,y[P++]=A}}let R=new ee;R.setAttribute("position",new At(m,3)),R.setAttribute("normal",new At(g,3)),R.setAttribute("uv",new At(v,2)),R.setAttribute("color",new At(x,3)),R.setIndex(new At(y,1)),R.computeBoundingSphere();let L=On(new on({map:u,vertexColors:!0,roughness:.78,metalness:.04,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),D=new le(R,L);D.receiveShadow=!0,D.castShadow=!1,D.matrixAutoUpdate=!1,D.updateMatrix(),this.group.add(D),this._roadMeshes.push(D),this._roadDisposables.push(R,L);let $={ocean:[[0,.72,.84],[.95,.96,.98]],badlands:[[.78,.25,.14],[.96,.92,.84]],nether:[[.98,.34,.09],[.88,.84,.82]],desert:[[.82,.14,.14],[.96,.92,.84]],deepdark:[[.06,.88,.95],[.18,.23,.3]],cherry:[[.94,.45,.64],[.97,.95,.96]]}[i]||[[.85,.14,.14],[.95,.95,.95]],V=[],G=[],it=[],st=[],xt=(K,Z)=>{let rt=[n-.14,n+.32,n+1.18,n+1.24],yt=[.022,.145,.055,-.18],Mt=[.76,1,.92,.58];for(let pt=0;pt<e;pt++){if(!K[pt])continue;let A=(pt+1)%e,I=$[pt>>1&1],T=t.X[pt],F=t.Z[pt],b=t.H[pt],k=-t.TZ[pt]*Z,U=t.TX[pt]*Z,C=t.X[A],M=t.Z[A],E=t.H[A],z=-t.TZ[A]*Z,W=t.TX[A]*Z;for(let et=0;et<3;et++){let H=V.length/3,N=rt[et],tt=rt[et+1],q=yt[et],j=yt[et+1],Q=Mt[et],nt=Mt[et+1],X=et===2?.15:et===0?.92:.98,at=et===2?.98:et===0?-.38:.18,Y=k*at,wt=U*at,Et=z*at,mt=W*at;V.push(T+k*N,b+q,F+U*N,T+k*tt,b+j,F+U*tt,C+z*tt,E+j,M+W*tt,C+z*N,E+q,M+W*N),G.push(Y,X,wt,Y,X,wt,Et,X,mt,Et,X,mt),it.push(I[0]*Q,I[1]*Q,I[2]*Q,I[0]*nt,I[1]*nt,I[2]*nt,I[0]*nt,I[1]*nt,I[2]*nt,I[0]*Q,I[1]*Q,I[2]*Q),Z>0?st.push(H,H+1,H+2,H,H+2,H+3):st.push(H,H+2,H+1,H,H+3,H+2)}}};if(xt(t.kerbP,1),xt(t.kerbM,-1),V.length){let K=new ee;K.setAttribute("position",new Xt(V,3)),K.setAttribute("normal",new Xt(G,3)),K.setAttribute("color",new Xt(it,3)),K.setIndex(st),K.computeBoundingSphere();let Z=On(new on({vertexColors:!0,roughness:.62,metalness:.02})),rt=new le(K,Z);rt.receiveShadow=!0,rt.castShadow=!0,rt.matrixAutoUpdate=!1,rt.updateMatrix(),this.group.add(rt),this._roadMeshes.push(rt),this._roadDisposables.push(K,Z)}let gt=[],Rt=[],bt=[],ht=[],_t=(K,Z,rt,yt,Mt,pt,A,I=.032)=>{let T=(Math.round(K)%e+e)%e,F=(Math.round(Z)%e+e)%e,b=t.X[T],k=t.Z[T],U=t.H[T]+I,C=-t.TZ[T],M=t.TX[T],E=t.X[F],z=t.Z[F],W=t.H[F]+I,et=-t.TZ[F],H=t.TX[F],N=gt.length/3;gt.push(b+C*rt,U,k+M*rt,b+C*yt,U,k+M*yt,E+et*yt,W,z+H*yt,E+et*rt,W,z+H*rt),Rt.push(0,1,0,0,1,0,0,1,0,0,1,0),bt.push(Mt,pt,A,Mt,pt,A,Mt,pt,A,Mt,pt,A),ht.push(N,N+1,N+2,N,N+2,N+3)};_t(-1.4,-.8,-(n-.55),n-.55,.94,.94,.94,.03);let Ct=Math.min(2.6,n*.34),dt=.22;for(let K=0;K<10;K++){let Z=e-8-K*8,yt=(K&1?1:-1)*Math.min(n*.42,3.6),Mt=yt-Ct*.5,pt=yt+Ct*.5;_t(Z-.35,Z,Mt,pt,.93,.93,.94,.031),_t(Z-3.2,Z,Mt,Mt+dt,.93,.93,.94,.031),_t(Z-3.2,Z,pt-dt,pt,.93,.93,.94,.031),_t(Z-1.15,Z-.92,Mt+.35,pt-.35,.96,.8,.12,.031)}if(gt.length){let K=new ee;K.setAttribute("position",new Xt(gt,3)),K.setAttribute("normal",new Xt(Rt,3)),K.setAttribute("color",new Xt(bt,3)),K.setIndex(ht),K.computeBoundingSphere();let Z=On(new Un({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),rt=new le(K,Z);rt.receiveShadow=!0,rt.matrixAutoUpdate=!1,rt.updateMatrix(),this.group.add(rt),this._roadMeshes.push(rt),this._roadDisposables.push(K,Z)}}_buildBackdropMesh(){let t=this.B,e=this.st,n=(t.water>-500&&!this.under?Math.min(t.base,t.water):t.base)-52,i=t.fogColor??t.horizon??13163250,s=new lt(i),o=new lt(t.horizon??i),h=new lt(t.sunColor??16773336),f=(t.sunAz??180)*Math.PI/180,l={deepdark:{low:727590,mid:1388866,top:2131100,step:20,amp:340,mode:"cavern"},nether:{low:4329482,mid:7479314,top:13912856,step:18,amp:320,mode:"fortress"},peaks:{low:5137534,mid:7769254,top:16054527,step:16,amp:420,mode:"alpine"},badlands:{low:10767912,mid:13791288,top:15444068,step:22,amp:245,mode:"mesa"},desert:{low:13346930,mid:14859906,top:15915174,step:14,amp:180,mode:"dune"},cherry:{low:6322328,mid:10194864,top:16308454,step:16,amp:290,mode:"fuji"},shore:{low:5009546,mid:7508894,top:11979478,step:16,amp:230,mode:"coast"},ocean:{low:672346,mid:1204862,top:2527920,step:14,amp:205,mode:"reef"},jungle:{low:2776118,mid:4422217,top:7511150,step:16,amp:275,mode:"karst"},taiga:{low:3889230,mid:6059636,top:14477040,step:16,amp:325,mode:"alpine"},arctic:{low:6589110,mid:9617124,top:15792383,step:16,amp:280,mode:"alpine"},darkforest:{low:3166262,mid:5008206,top:7902840,step:14,amp:180,mode:"hills"},meadow:{low:5011530,mid:7377016,top:15003384,step:16,amp:300,mode:"alpine"},plains:{low:6324822,mid:8428668,top:11190452,step:12,amp:155,mode:"hills"}},a=l[e]||l.plains,r=new lt(a.low),u=new lt(a.mid),c=new lt(a.top),d=[],p=[],m=[],g=[{R:1280,segs:112,hScale:.54,fogMix:.34,seedOff:1.3},{R:1620,segs:128,hScale:.84,fogMix:.54,seedOff:5.7},{R:1960,segs:144,hScale:1.12,fogMix:.74,seedOff:11.4}],v=new lt;for(let P of g){let{R,segs:L,hScale:D,fogMix:$,seedOff:V}=P,G=d.length/3,it=new Float32Array(L);for(let st=0;st<L;st++){let xt=st/L*Math.PI*2,gt=Math.cos(xt)*2.5+V,Rt=Math.sin(xt)*2.5-V,bt=.5+.5*this.noise.fbm(gt,Rt,3),ht=this.noise2.ridge(gt*2,Rt*2,3),_t;if(a.mode==="mesa")_t=bt>.56?.92:bt>.42?.58:bt>.28?.34:.14;else if(a.mode==="fortress"||a.mode==="cavern")_t=.46+.54*Math.pow(ht,1.25)+(st%7===0?.26:0);else if(a.mode==="fuji"){let dt=Math.exp(-Math.pow((xt-1.1+Math.PI*3)%(Math.PI*2)-Math.PI,2)*5.2);_t=.22+.4*bt+.76*dt}else a.mode==="karst"?_t=.2+.8*Math.pow(ht,2):a.mode==="reef"?_t=.18+.44*bt+.52*Math.pow(ht,1.5):a.mode==="dune"?_t=.16+.48*bt+(st%17===0?.42:0):_t=.2+.44*bt+.58*Math.pow(ht,1.7);let Ct=_t*a.amp*D;it[st]=Math.max(26,Math.round(Ct/a.step)*a.step)}for(let st=0;st<=L;st++){let xt=st%L,gt=st/L*Math.PI*2,Rt=Math.cos(gt)*R,bt=Math.sin(gt)*R,ht=it[xt],_t=n-35,Ct=n+ht*.36+44,dt=n+ht*.76+48,K=n+ht+52;d.push(Rt,_t,bt,Rt,Ct,bt,Rt,dt,bt,Rt,K,bt);let Z=.5+.5*Math.cos(gt-f),rt=(a.mode==="alpine"||a.mode==="fuji")&&ht>a.amp*D*.58;v.copy(r).lerp(s,Math.min(.96,$*.85+.32)),p.push(v.r,v.g,v.b),v.copy(r).lerp(u,.35+Z*.2).lerp(s,$*.86),p.push(v.r,v.g,v.b),v.copy(a.mode==="mesa"?c:u).lerp(h,Z*.12).lerp(s,$*.68),p.push(v.r,v.g,v.b),v.copy(rt||a.mode==="cavern"||a.mode==="fortress"||a.mode==="reef"?c:u).lerp(h,Z*.16).lerp(o,$*.62),p.push(v.r,v.g,v.b)}for(let st=0;st<L;st++){let xt=G+st*4,gt=G+(st+1)*4;m.push(xt,xt+1,gt+1,xt,gt+1,gt),m.push(xt+1,xt+2,gt+2,xt+1,gt+2,gt+1),m.push(xt+2,xt+3,gt+3,xt+2,gt+3,gt+2)}}let x=new ee;x.setAttribute("position",new Xt(d,3)),x.setAttribute("color",new Xt(p,3)),x.setIndex(m),x.computeBoundingSphere();let y=new rn({vertexColors:!0,fog:!1,side:bs,depthWrite:!0}),S=new le(x,y);S.position.set(this.start.x,0,this.start.z),S.frustumCulled=!1,S.matrixAutoUpdate=!1,S.updateMatrix(),this.group.add(S),this.backdropMesh=S,this._roadDisposables.push(x,y)}setBackdropVisible(t){this.backdropMesh&&(this.backdropMesh.visible=!!t)}_coastSetup(t){let e=t.sea,n=8,i=-1700,s=-1900,o=450,h=560,f=(a,r)=>{let u=!1;for(let c=0,d=e.length-1;c<e.length;d=c++){let[p,m]=e[c],[g,v]=e[d];m>r!=v>r&&a<(g-p)*(r-m)/(v-m)+p&&(u=!u)}return u},l=new Float32Array(o*h);for(let a=0;a<h;a++)for(let r=0;r<o;r++){let u=i+r*n,c=s+a*n,d=1e9;for(let p=0,m=e.length-1;p<e.length;m=p++){let[g,v]=e[m],[x,y]=e[p],S=x-g,P=y-v,R=S*S+P*P,L=It(((u-g)*S+(c-v)*P)/R,0,1);d=Math.min(d,Math.hypot(g+S*L-u,v+P*L-c))}l[a*o+r]=f(u,c)?-d:d}this.coastF={f:l,G:n,x0:i,z0:s,W:o,H:h}}inland(t,e){let n=this.coastF,i=It((t-n.x0)/n.G,0,n.W-1.001),s=It((e-n.z0)/n.G,0,n.H-1.001),o=Math.floor(i),h=Math.floor(s),f=i-o,l=s-h,a=n.f,r=n.W;return Ht(Ht(a[h*r+o],a[h*r+o+1],f),Ht(a[(h+1)*r+o],a[(h+1)*r+o+1],f),l)}inTunnel(t){let e=this.B.tunnel;return!!e&&t>=e[0]&&t<=e[1]}_bridgeSetup(t){let e=this.track,n=e.N,i=1e18,s=0,o=0;for(let f=0;f<n;f+=4)for(let l=f+300;l<n;l+=4){if(n-(l-f)<300)continue;let a=(e.X[f]-e.X[l])**2+(e.Z[f]-e.Z[l])**2;a<i&&(i=a,s=f,o=l)}for(let f=-4;f<=4;f++)for(let l=-4;l<=4;l++){let a=(s+f+n)%n,r=(o+l+n)%n,u=(e.X[a]-e.X[r])**2+(e.Z[a]-e.Z[r])**2;u<i&&(i=u,s=a,o=r)}e.setCrossing(s,o,this.hw+7);let h=e.H[s]+10.5-e.H[o];if(h>0){let f=Math.min(h*.4,Math.max(0,e.H[s]-t-.5)),l=h-f,a=(r,u)=>{let c=Math.max(140,28*u);for(let d=-Math.ceil(c);d<=Math.ceil(c);d++){let p=(r+d+n)%n;e.H[p]+=u*.5*(1+Math.cos(Math.PI*d/c))}};a(o,l),f>0&&a(s,-f)}}buildBridge(t,e,n,i){let s=this.track,o=s.cross,h=this.A;if(!(t>o.x+60||t+n<o.x-60||e>o.z+60||e+n<o.z-60))for(let f=e-1;f<=e+n;f++)for(let l=t-1;l<=t+n;l++){if(Math.abs(l-o.x)>60||Math.abs(f-o.z)>60)continue;let a=s._nearWin(l+.5,f+.5,o.iLow,s.qa),r=a.d;if(r>o.R+1.5)continue;let u=s._nearWin(l+.5,f+.5,o.iUp,s.qb);if(u.d>this.hw+1.4)continue;let c=Math.round(u.h)-1,d=J(o.R-8,o.R+1.5,r),p=B(l,f,74);i(l,c,f,u.d>this.hw+.4?h.grass:h.stone);let m=2+Math.round(d*5+p);for(let g=1;g<=m;g++)i(l,c-g,f,B(l,f+g,75)<.25?h.mossycobble:h.stone)}}structAt(t,e){let n=t+","+e;if(this.structCache.has(n))return this.structCache.get(n);let i=Ds(this,t,e);return i&&(i.vox=Us(this,i),i.ground=new Map),this.structCache.set(n,i),i}structsNear(t,e,n,i){let s=this.structGrid,o=[];for(let h=Math.floor((t-130)/s);h<=Math.floor((n+130)/s);h++)for(let f=Math.floor((e-130)/s);f<=Math.floor((i+130)/s);f++){let l=this.structAt(h,f);l&&o.push(l)}return o}netherRegion(t,e){let n=this.noise3.fbm(t/420+9,e/420-4,3);if(n>.22)return"crimson";if(n<-.25)return"warped";let i=this.noise2.n2(t/34,e/34);return i>.45?"soul":i<-.5?"basalt":"rack"}isAncientSector(t){if(this.st!=="deepdark")return!1;let e=this.track?this.track.N:6e3,n=(t%e+e)%e;return n<360||n>e-260?!0:Math.sin(n/310*Math.PI)>=0}terrainRaw(t,e,n){let i=this.noise,s=this.noise2,o=this.noise3,h=this.B,f=h.base,l=J(28,210,n),a=t+55*o.n2(t/340+7.1,e/340-3.3),r=e+55*o.n2(t/340-11.7,e/340+5.9),u;switch(this.st){case"taiga":{let c=42*i.fbm(a/520,r/520,4)+16*i.fbm(a/170,r/170,3)+4*i.fbm(a/40,r/40,2),d=J(-.55,.15,s.fbm(t/1500+3,e/1500,3)),p=190*Math.pow(i.ridge(a/600,r/600,5),2.1)*d*(.15+.85*l);u=f+c+p;let m=Math.abs(s.n2(a/900,r/900)),g=(1-J(.02,.07,m))*(.3+.7*l);u=Ht(u,this.water-4,g*J(this.water-6,this.water+30,u));break}case"jungle":{let c=34*i.fbm(a/380,r/380,4)+14*i.fbm(a/120,r/120,3)+4*i.fbm(a/40,r/40,2),d=J(0,.45,s.fbm(t/800,e/800,2)),p=85*Math.pow(i.ridge(a/170,r/170,3),4)*d*(.2+.8*l);u=f+c+p;let m=Math.abs(s.n2(a/700,r/700)),g=1-J(.03,.09,m);u=Ht(u,this.water-5,g*.95);break}case"desert":{let c=18*Math.pow(i.ridge(a/80,r/200,3),1.5)+22*i.fbm(a/600,r/600,3)+6*i.fbm(a/160,r/160,2),d=s.fbm(t/650,e/650,4),p=J(.12,.2,d)*(34+22*i.fbm(t/170,e/170,2));p=Math.floor(p/6)*6+J(0,1,p%6/6)*0,u=f+c+p*(.1+.9*l);break}case"arctic":{let c=f+4+14*i.fbm(a/300,r/300,4)+4*i.fbm(a/60,r/60,2),d=f-9+3*i.fbm(a/90,r/90,3),p=1-J(70,210,n+60*s.n2(t/300,e/300)),m=J(-.1,.4,s.fbm(t/1300,e/1300,3)),g=170*Math.pow(i.ridge(a/520,r/520,5),2.5)*m*J(260,620,n);u=Ht(d,c,p)+g;break}case"shore":{let c=this.inland(t,e)+14*o.n2(t/90,e/90);if(c<0){u=this.water-3-Math.min(9,-c*.06)-2.5*i.fbm(t/30,e/30,2);break}let d=2.5+64*J(0,360,c)+10*i.fbm(a/160,r/160,3),p=120*Math.pow(J(500,1900,c),1.3)*(.4+.6*i.ridge(a/380,r/380,4));u=this.water+d+p;let m=h.rock,g=Math.min(t-m[0],m[2]-t,e-m[1],m[3]-e)+18*s.n2(t/60,e/60);g>0&&(u=Math.max(u,this.water+4+52*J(0,22,g)+3*i.fbm(t/40,e/40,2)));break}case"darkforest":{u=f+4*i.fbm(a/520,r/520,3)+2*i.fbm(a/120,r/120,2)+30*Math.pow(i.ridge(a/900,r/900,3),2.5)*J(300,800,n);let c=J(.42,.55,s.fbm(t/160,e/160,2))*J(40,90,n);u=Ht(u,this.water-3,c);break}case"cherry":{let c=24*i.fbm(a/420,r/420,4)+9*i.fbm(a/130,r/130,3),d=J(-.4,.2,s.fbm(t/1300,e/1300,3)),p=150*Math.pow(i.ridge(a/560,r/560,5),2.2)*d*(.1+.9*l);u=f+c+p;let m=Math.abs(s.n2(a/800,r/800));u=Ht(u,this.water-3,(1-J(.02,.06,m))*J(50,120,n));break}case"peaks":{let c=f+5*i.fbm(a/400,r/400,3)+3*i.fbm(a/110,r/110,2),d=300*Math.pow(i.ridge(a/420,r/420,5),1.9)*J(70,420,n),p=90*Math.pow(i.ridge(a/150,r/150,3),3)*J(60,240,n);u=c+d+p;break}case"ocean":{let c=1.2*Math.pow(i.ridge(t/14,e/34,2),2),d=14*Math.pow(Math.max(0,s.fbm(a/110,r/110,3)),1.5)*(.3+.7*l),p=Math.abs(o.n2(a/520,r/520)),m=(1-J(.02,.07,p))*26*J(40,120,n);u=f+6*i.fbm(a/300,r/300,3)+3*i.fbm(a/70,r/70,2)+c+d-m+60*Math.pow(i.ridge(a/700,r/700,4),3)*J(250,700,n);break}case"badlands":{let c=f+3*i.fbm(a/300,r/300,3),d=s.fbm(t/520,e/520,4),p=J(.05,.13,d)*(34+26*i.fbm(t/190,e/190,2));p=Math.floor(p/5)*5;let m=J(-.05,-.25,d)*J(30,90,n),g=Math.max(0,o.n2(t/11,e/11)-.5)/.5,v=m*Math.floor(Math.pow(g,.55)*42/3)*3;u=c+p*(.15+.85*l)+v;break}case"meadow":{let c=30*i.fbm(a/460,r/460,4)+12*i.fbm(a/150,r/150,3),d=J(-.55,.15,s.fbm(t/1500+3,e/1500,3)),p=200*Math.pow(i.ridge(a/600,r/600,5),2.1)*d*(.12+.88*l);u=f+c+p;break}case"plains":{let c=7*i.fbm(a/650,r/650,3)+3*i.fbm(a/180,r/180,2),d=60*Math.pow(i.ridge(a/900,r/900,4),2.4)*J(380,900,n);u=f+c+d;let p=Math.abs(s.n2(a/1100,r/1100));u=Ht(u,this.water-3,(1-J(.015,.05,p))*J(60,140,n));break}case"nether":{let c=40*i.fbm(a/420,r/420,4)+16*i.fbm(a/130,r/130,3)+6*i.fbm(a/45,r/45,2),d=95*Math.pow(i.ridge(a/260,r/260,4),3)*(.2+.8*l),p=J(-.1,.3,s.fbm(t/520,e/520,3))*l;u=f+c+d-p*48;break}case"deepdark":{let c=6*i.fbm(a/380,r/380,3)+2.5*i.fbm(a/110,r/110,2),d=J(22,62,n),p=(26+22*i.ridge(a/140,r/140,4))*d,g=J(.18,.48,s.fbm(t/190,e/190,3))*J(24,52,n)*38;u=f+c+p-g;break}}return u+this.detail(t,e,n)}detail(t,e,n){if(n<12)return 0;let i=this.noise,s=this.noise3,o=J(12,24,n),h=Math.max(0,this.noise2.fbm(t/47+5,e/47-2,2)-.18);switch(this.st){case"taiga":return o*(3.2*s.fbm(t/24,e/24,3)+1.2*i.n2(t/7.5,e/7.5)+16*h);case"jungle":return o*(3.8*s.fbm(t/20,e/20,3)+1.4*i.n2(t/6.5,e/6.5)+20*h);case"desert":return o*(3.5*Math.pow(i.ridge(t/16,e/34,2),2)+1.2*s.fbm(t/22,e/22,2)+9*h);case"arctic":return o*(2.6*s.fbm(t/18,e/30,3)+.8*i.n2(t/6,e/6)+12*h);case"nether":return o*(4.2*s.fbm(t/16,e/16,3)+1.8*i.n2(t/5.5,e/5.5)+18*h);case"shore":return this.inland(t,e)<6?0:o*(1.6*s.fbm(t/20,e/20,2)+9*h);case"darkforest":return o*(1.4*s.fbm(t/22,e/22,2)+.6*i.n2(t/7,e/7)+6*h);case"cherry":return o*(2.2*s.fbm(t/22,e/22,3)+.8*i.n2(t/7,e/7)+11*h);case"peaks":return o*(3*s.fbm(t/18,e/18,3)+1.2*i.n2(t/6,e/6)+14*h);case"ocean":return o*(1*s.fbm(t/16,e/16,2)+5*h);case"badlands":return o*(.8*s.fbm(t/24,e/24,2)+3*h);case"meadow":return o*(2.6*s.fbm(t/24,e/24,3)+.9*i.n2(t/7.5,e/7.5)+13*h);case"plains":return o*(1*s.fbm(t/26,e/26,2)+.4*i.n2(t/8,e/8)+3*h);case"deepdark":return o*(3.4*s.fbm(t/16,e/16,3)+1.6*i.n2(t/5.5,e/5.5)+14*h)}return 0}runoff(t,e){return this.st==="shore"?this.hw+1.2:this.st==="deepdark"?this.hw+2.4:this.hw+1.6+3.4*(.5+.5*this.noise3.n2(t/41+3.7,e/41-8.1))}column(t,e){let n=this.col,i=this.A,s=this.B,o=this.track.near(t+.5,e+.5,!1);n.d=o.d,n.s=o.s,n.fluid=0,n.band=0;let h=o.d<60?this.runoff(t+.5,e+.5):this.hw+4;if(o.d<h){if(n.smooth=1,n.h=o.h,n.raw=o.h,o.d<this.hw)n.kind=1,n.top=this.pathTile(t,e,o),n.sideTop=n.top,n.sub=this.st==="nether"?i.nether_brick:i.stone_brick,n.deep=n.sub;else{n.kind=2;let u=this.track.K[o.i];(u>.0048&&o.lat<0||u<-.0048&&o.lat>0)&&o.d<this.hw+3.6?(n.top=this.st==="desert"?i.sand:this.st==="badlands"?i.red_sand:this.st==="nether"?i.nether_sand:i.gravel,n.sideTop=n.top,n.sub=n.top,n.deep=i.stone):this.surfaceTiles(n,Math.floor(n.h),t,e,!1)}return n}n.smooth=0,n.kind=0;let f=o.h,l=o.d,a=this.terrainRaw(t,e,l),r;if(l>1e8)r=Math.round(a);else{let u=a-f,c=J(h-.5,h+3.5+.5*Math.abs(u),l);r=Math.round(Ht(f,a,c))}return n.raw=r,s.ice&&r<this.water?(n.h=this.water,n.top=i.ice,n.sideTop=i.packed_ice,n.sub=i.packed_ice,n.deep=i.stone,n):(n.h=r,this.surfaceTiles(n,r,t,e,!1),r<this.water&&!this.under?n.fluid=1:r<this.lava&&(n.fluid=2),n)}pathTile(t,e,n){let i=this.A,s=this.track,o=t+.5-this.start.x,h=e+.5-this.start.z,f=o*this.start.tx+h*this.start.tz,l=this.pathTiles,a=B(t,e,5),r=this.noise2.n2(t/9,e/9);return r>.4?l[1%l.length]:r<-.5?l[2%l.length]:l[Math.floor(a*a*l.length)]}surfaceTiles(t,e,n,i){let s=this.A,o=this.B,h=o.base;if(t.kind===0&&e>=this.water+1){let f=this.noise2.fbm(n/47+5,i/47-2,2),l=this.noise3.n2(n/13+40,i/13-7),a=B(n,i,61);if(f>.36+.05*l){let r=this.st;if(r==="taiga"||r==="jungle"){t.top=a<.45?s.mossycobble:a<.8?s.stone:s.cobble,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;return}if(r==="desert"&&e<=h+20){t.top=a<.7?s.desert_stone:s.desert_sandstone,t.sideTop=s.desert_stone,t.sub=s.desert_stone,t.deep=s.desert_stone;return}if(r==="arctic"&&a<.55){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;return}}if(this.st==="taiga"&&e<h+48){if(l>.42){t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side,t.sub=s.dirt,t.deep=s.stone;return}if(l<-.62){t.top=a<.6?s.gravel:s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}if(Math.abs(l)<.025){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}}if(this.st==="jungle"&&e<h+48){if(l<-.6){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}if(l>.6){t.top=s.mossycobble,t.sideTop=s.mossycobble,t.sub=s.dirt,t.deep=s.stone;return}}if(this.st==="desert"&&e<=h+20){if(l>.55){t.top=s.desert_sandstone,t.sideTop=s.desert_sandstone,t.sub=s.desert_sandstone,t.deep=s.desert_stone;return}if(l<-.6){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.sandstone;return}}if(this.st==="arctic"&&l<-.62&&a<.6){t.top=s.gravel,t.sideTop=s.gravel,t.sub=s.permafrost,t.deep=s.stone;return}}switch(this.st){case"desert":e>h+20?(t.top=s.red_sand,t.sideTop=s.tc_orange,t.sub=s.tc_orange,t.deep=s.tc_red,t.band=1):e<this.water+2&&t.kind!==2?(t.top=e<this.water+1?s.sand:s.grass,t.sideTop=e<this.water+1?s.sand:s.grass_side,t.sub=s.sand,t.deep=s.sandstone):(t.top=t.kind===2?s.sand:s.desert_sand,t.sideTop=t.top,t.sub=t.top,t.deep=s.desert_sandstone);break;case"jungle":if(e<this.water+1){t.top=s.clay,t.sideTop=s.clay,t.sub=s.dirt,t.deep=s.stone;break}if(e>h+48){t.top=s.stone,t.sideTop=s.mossycobble,t.sub=s.stone,t.deep=s.stone;break}t.kind===2||this.noise2.n2(n/14,i/14)>.2?(t.top=s.grass,t.sideTop=s.grass_side):(t.top=s.litter,t.sideTop=s.litter_side),t.sub=s.dirt,t.deep=s.stone;break;case"taiga":{let f=5*this.noise2.n2(n/22,i/22);if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.stone;break}if(e>h+95+f){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>h+70+f){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}if(e>h+48+f){t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side,t.sub=s.dirt,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"nether":{let f=this.netherRegion(n,i);t.sub=s.netherrack,t.deep=s.netherrack,t.sideTop=s.netherrack,f==="crimson"?t.top=s.crimson_nylium:f==="warped"?t.top=s.warped_nylium:f==="soul"?(t.top=s.nether_sand,t.sideTop=s.soul_soil,t.sub=s.soul_soil):f==="basalt"?(t.top=s.basalt_top,t.sideTop=s.basalt,t.sub=s.basalt):t.top=s.netherrack;break}case"shore":{let f=this.inland(n,i),l=B(n,i,63);if(e<this.water){if(this.noise2.n2(n/34,i/34)+.3*this.noise3.n2(n/9,i/9)>.25&&e>this.water-9){let r=[s.coral_pink,s.coral_yellow,s.coral_blue,s.coral_purple];t.top=r[Math.floor(B(Math.floor(n/3),Math.floor(i/3),64)*4)],t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}t.top=e<this.water-8?s.gravel:s.sand,t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}if(f<22&&e<this.water+5){t.top=l<.45?s.stone:l<.7?s.gravel:s.sand,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}if(e>this.water+150){t.top=e>this.water+260?s.snow:s.stone,t.sideTop=t.top===s.snow?s.snow_side:s.stone,t.sub=s.stone,t.deep=s.stone;break}if(this.noise2.n2(n/21,i/21)>.42){t.top=l<.7?s.stone:s.gravel,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"darkforest":{if(e<this.water+1){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;break}let f=this.noise3.n2(n/17+3,i/17-9);f>.35?(t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side):f<-.55?(t.top=s.moss,t.sideTop=s.moss):(t.top=s.grass,t.sideTop=s.grass_side),t.sub=s.dirt,t.deep=s.stone;break}case"cherry":case"meadow":{let f=5*this.noise2.n2(n/22,i/22);if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.stone;break}if(e>h+110+f){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>h+80+f){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"peaks":{let f=6*this.noise2.n2(n/18,i/18),l=B(n,i,65);if(e<this.water+1){t.top=s.gravel,t.sideTop=s.gravel,t.sub=s.stone,t.deep=s.stone;break}if(e>h+170+f){t.top=l<.6?s.packed_ice:s.snow,t.sideTop=s.packed_ice,t.sub=s.packed_ice,t.deep=s.stone;break}if(e>h+55+f){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>h+22+f){t.top=l<.2?s.gravel:s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"ocean":{let f=this.noise2.fbm(n/110,i/110,3),l=B(n,i,66);if(f>.12&&this.noise3.n2(n/7,i/7)>-.3){let r=[s.coral_pink,s.coral_yellow,s.coral_blue,s.coral_purple];t.top=r[Math.floor(B(Math.floor(n/4),Math.floor(i/4),67)*4)],t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}let a=this.noise3.n2(n/23+5,i/23);t.top=a>.45?s.gravel:a<-.6?s.clay:l<.04?s.silver_sand:s.sand,t.sideTop=t.top===s.clay?s.clay:s.sand,t.sub=s.sand,t.deep=s.stone;break}case"badlands":{if(e<this.water+1){t.top=s.red_sand,t.sideTop=s.red_sand,t.sub=s.red_sand,t.deep=s.tc_orange;break}if(e>h+6){let f=e>h+26&&this.noise3.n2(n/60,i/60)>.1;t.top=f?B(n,i,68)<.6?s.dry_dirt:s.grass:s.red_sand,t.sideTop=s.tc_orange,t.sub=s.tc_orange,t.deep=s.tc_red,t.band=1;break}t.top=s.red_sand,t.sideTop=s.red_sand,t.sub=s.red_sand,t.deep=s.tc_orange;break}case"plains":{if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.dirt,t.deep=s.stone;break}let f=this.noise3.n2(n/30+11,i/30-4);if(t.kind===0&&f>.62){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"arctic":if(e>h+45+4*this.noise2.n2(n/14,i/14)&&this.noise2.n2(n/7,i/7)>.1){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.permafrost,t.deep=s.stone;break;case"deepdark":{let f=this.isAncientSector(t.s),l=this.noise2.fbm(n/20,i/20,2),a=B(n,i,69);if(f){let r=t.d<this.hw+6&&l>.26;r||l>.32?(t.top=l>.48||r&&a<.24?s.warped_nylium:a<.32?s.prismarine:s.dark_prismarine,t.sideTop=s.dark_prismarine,t.sub=s.basalt,t.deep=s.obsidian):(t.top=a<.22?s.obsidian:a<.48?s.dark_prismarine:a<.74?s.basalt_top:s.stone_brick,t.sideTop=s.basalt,t.sub=s.basalt,t.deep=s.obsidian)}else l>.16?(t.top=a<.68?s.moss:s.mossycobble,t.sideTop=s.mossycobble,t.sub=s.stone,t.deep=s.basalt):l<-.18?(t.top=a<.55?s.tc_brown:s.desert_stone,t.sideTop=s.tc_brown,t.sub=s.stone,t.deep=s.basalt):(t.top=a<.03?s.coral_blue:a<.06?s.coral_yellow:a<.085?s.coral_pink:a<.105?s.coral_purple:a<.38?s.cobble:s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.basalt);break}}}treeAtCell(t,e){let n=t*100003+e,i=this.treeCache.get(n);if(i!==void 0)return i;let s=this._treeAtCell(t,e);return this.treeCache.size>6e4&&this.treeCache.clear(),this.treeCache.set(n,s),s}_treeAtCell(t,e){let n=this.treeGrid,i=this.B.seed,s=this.st,o=this.A,h=t*n+Math.floor(B(t,e,i+1)*n),f=e*n+Math.floor(B(t,e,i+2)*n),l=this.noise3.fbm(h/260,f/260,2),a;switch(s){case"taiga":a=.52+.44*J(-.35,.2,l);break;case"jungle":a=.74+.24*J(-.35,.25,l);break;case"desert":a=.28;break;case"arctic":a=.3+.5*J(-.25,.3,l);break;case"nether":{let m=this.netherRegion(h,f);a=m==="crimson"||m==="warped"?.88:.56;break}case"shore":a=this.inland(h,f)<10?0:.28+.38*J(-.25,.3,l);break;case"plains":a=.16+.48*J(.05,.45,l);break;case"darkforest":a=.8+.18*J(-.45,.15,l);break;case"cherry":a=.58+.38*J(-.35,.25,l);break;case"peaks":a=.3+.46*J(-.25,.25,l);break;case"ocean":a=.46+.42*J(-.1,.35,this.noise2.fbm(h/110,f/110,3));break;case"badlands":a=.3;break;case"meadow":a=.16+.36*J(.1,.48,l);break;case"deepdark":a=.62;break}if(B(t,e,i)>a)return null;let r=this.column(h,f),u=s==="darkforest"||s==="cherry"||s==="jungle"?4.2:s==="deepdark"||s==="ocean"||s==="arctic"||s==="nether"?4.6:s==="plains"?7:5.5;if(r.d<this.hw+u+3.2*B(t,e,i+6)||r.fluid||r.smooth)return null;let c=B(t,e,i+3),d=this.B.base,p=null;if(s==="taiga")r.top===o.snow||r.top===o.stone||r.top===o.sand?p=null:r.h>d+36||r.top===o.coniferous_litter?p=c<.48?"tallspruce":c<.88?"spruce":"bush":p=c<.18?"oak":c<.32?"birch":c<.66?"tallspruce":c<.88?"spruce":c<.94?"bigoak":"bush";else if(s==="jungle")r.top===o.stone||r.top===o.clay?p=null:p=c<.34?"giant":c<.72?"jungle":c<.92?"bush":"oak";else if(s==="desert")p=r.band?null:r.h<this.water+5?c<.85?"palm":null:c<.8?"cactus":c<.92?"acacia":"deadbush";else if(s==="arctic")p=r.top===o.ice?c<.16?"spike":null:r.top===o.stone?null:c<.38?"tallspruce":c<.72?"spruce":"spike";else if(s==="nether"){let m=this.netherRegion(h,f);m==="crimson"?p=c<.8?"crimson":"glow":m==="warped"?p=c<.8?"warped":"glow":m==="basalt"?p=c<.76?"pillar":"glow":m==="soul"?p=c<.42?"spire":"glow":p=c<.42?"pillar":c<.78?"spire":"glow"}else s==="shore"?p=r.top!==o.grass?null:c<.48?"palm":c<.76?"oak":c<.9?"birch":"bush":s==="plains"?p=r.top!==o.grass?null:c<.34?"oak":c<.64?"bigoak":c<.82?"birch":"bush":s==="darkforest"?p=r.top===o.dirt?null:c<.74?"darkoak":c<.83?"redmush":c<.9?"brownmush":c<.96?"oak":"bush":s==="cherry"?p=r.top!==o.grass?null:c<.5?"bigcherry":c<.88?"cherry":c<.96?"cbush":"oak":s==="peaks"?p=r.top===o.snow||r.top===o.packed_ice?c<.24?"spike":null:r.top===o.grass?c<.48?"tallspruce":c<.92?"spruce":"bush":c<.35?"spruce":null:s==="ocean"?p=c<.74?"coral":"pillar_p":s==="badlands"?p=r.top===o.grass||r.top===o.dry_dirt?c<.72?"oak":"deadbush":r.band?null:c<.68?"cactus":"deadbush":s==="meadow"?p=r.top!==o.grass?null:c<.3?"oak":c<.6?"bigoak":c<.84?"birch":"bush":s==="deepdark"&&(p=this.isAncientSector(r.s)?c<.58?"sculk_pillar":c<.85?"glow_cluster":"stalagmite":c<.68?"stalagmite":c<.9?"glow_cluster":"sculk_pillar");return p?{type:p,x:h,z:f,y:r.h,r:B(t,e,i+4),h2:B(t,e,i+5)}:null}buildTree(t,e){let n=this.A,{x:i,y:s,z:o}=t,h=t.r,f=(l,a,r,u,c,d,p=.8)=>{let m=Math.ceil(Math.max(u,c));for(let g=-m;g<=m;g++)for(let v=-m;v<=m;v++)for(let x=-m;x<=m;x++){let y=(v*v+x*x)/(u*u)+g*g/(c*c);y>1.05||y>.62&&B(l+v*7+g*3,r+x*13+g*31,9)>p||e(l+v,a+g,r+x,d,!0)}};switch(t.type){case"oak":{let l=5+Math.floor(h*3);for(let a=0;a<l;a++)e(i,s+a,o,n.tree);f(i,s+l-1,o,2.7,2.2,n.leaves,.7);break}case"bigoak":{let l=8+Math.floor(h*4);for(let r=0;r<l;r++)e(i,s+r,o,n.tree);let a=[[1,0],[-1,0],[0,1],[0,-1]];for(let r=0;r<4;r++){let[u,c]=a[r],d=s+l-4+(r&1);for(let p=1;p<=3;p++)e(i+u*p,d+(p>>1),o+c*p,n.tree);f(i+u*3,d+2,o+c*3,2.6,1.8,n.leaves,.7)}f(i,s+l,o,3.4,2.6,n.leaves,.7);break}case"birch":{let l=6+Math.floor(h*4);for(let a=0;a<l;a++)e(i,s+a,o,n.aspen);f(i,s+l-1,o,2.2,2.6,n.aspen_leaves,.75);break}case"spruce":case"tallspruce":{let l=t.type==="tallspruce",a=(l?15:9)+Math.floor(h*(l?10:9)),r=this.st==="arctic"||s>this.B.base+55;for(let c=0;c<a;c++)e(i,s+c,o,n.pine);let u=l?5:3;for(let c=u;c<=a+1;c++){let d=(a+1-c)/(a-u+1),p=c%3===0?.65:c%3===1?-.35:.25,m=c===a+1?0:Math.max(0,Math.round(d*(l?4.2:3.4)+p));for(let g=-m;g<=m;g++)for(let v=-m;v<=m;v++)g*g+v*v>m*m+.6||(g===0&&v===0&&c<a||e(i+g,s+c,o+v,n.pine_needles,!0),r&&c&1&&g*g+v*v>(m-1)*(m-1)&&m>0&&e(i+g,s+c+1,o+v,n.snow,!1,!0))}r&&e(i,s+a+2,o,n.snow,!1,!0);break}case"giant":{let l=20+Math.floor(h*10);for(let a=0;a<l;a++)for(let r=0;r<2;r++)for(let u=0;u<2;u++)e(i+r,s+a,o+u,n.jungletree);f(i,s+l,o,5.5,2.4,n.jungleleaves,.7);for(let a=0;a<14;a++){let r=a*.45+t.h2*6,u=i+Math.round(Math.cos(r)*5),c=o+Math.round(Math.sin(r)*5),d=3+Math.floor(B(u,c,5)*9);for(let p=1;p<=d;p++)e(u,s+l-1-p,c,n.vine,!0)}for(let a=0;a<3;a++){let r=t.h2*6.28+a*2.1,u=s+Math.floor(l*(.5+.12*a)),c=Math.round(Math.cos(r)*4),d=Math.round(Math.sin(r)*4);for(let p=1;p<=4;p++)e(i+Math.round(c*p/4),u+(p>>1),o+Math.round(d*p/4),n.jungletree);f(i+c,u+3,o+d,3,1.6,n.jungleleaves,.7)}break}case"jungle":{let l=9+Math.floor(h*8);for(let a=0;a<l;a++)e(i,s+a,o,n.jungletree);f(i,s+l,o,3.3,1.8,n.jungleleaves,.7);for(let a=0;a<6;a++){let r=a*1.05+t.h2*6,u=i+Math.round(Math.cos(r)*3),c=o+Math.round(Math.sin(r)*3),d=2+Math.floor(B(u,c,5)*6);for(let p=1;p<=d;p++)e(u,s+l-1-p,c,n.vine,!0)}break}case"bush":{let l=this.st==="jungle"?n.jungleleaves:n.leaves;e(i,s,o,this.st==="jungle"?n.jungletree:n.tree),f(i,s+1,o,2.2,1.4,l,.6);break}case"darkoak":{let l=6+Math.floor(h*4);for(let a=0;a<l;a++)for(let r=0;r<2;r++)for(let u=0;u<2;u++)e(i+r,s+a,o+u,n.darkoak);f(i,s+l,o,4.6+h,1.8,n.darkoak_leaves,.72),f(i,s+l+2,o,3.2,1.4,n.darkoak_leaves,.7);break}case"redmush":{let l=5+Math.floor(h*4);for(let a=0;a<l;a++)e(i,s+a,o,n.mush_stem);for(let a=-2;a<=1;a++)for(let r=-3;r<=3;r++)for(let u=-3;u<=3;u++){let c=a===1?2:3,d=Math.max(Math.abs(r),Math.abs(u));d>c||a<1&&d<c||a===1&&d===c&&Math.abs(r)===Math.abs(u)||Math.abs(r)===3&&Math.abs(u)===3||e(i+r,s+l+a,o+u,n.mush_red)}break}case"brownmush":{let l=5+Math.floor(h*4);for(let a=0;a<l;a++)e(i,s+a,o,n.mush_stem);for(let a=-4;a<=4;a++)for(let r=-4;r<=4;r++)!(Math.abs(a)===4&&Math.abs(r)>=3)&&!(Math.abs(r)===4&&Math.abs(a)>=3)&&e(i+a,s+l,o+r,n.mush_brown);break}case"cherry":case"bigcherry":{let l=t.type==="bigcherry",a=(l?6:4)+Math.floor(h*2);for(let c=0;c<a;c++)e(i,s+c,o,n.cherry_log);let r=t.h2*6.28,u=l?[0,2.1,4.2]:[0,Math.PI];for(let c=0;c<u.length;c++){let d=r+u[c],p=Math.round(Math.cos(d)),m=Math.round(Math.sin(d)),g=i,v=o,x=s+a-1,y=l?4:3;for(let P=1;P<=y;P++)g+=p,v+=m,x+=1,e(g,x,v,n.cherry_log);let S=c===0?2.5:2.1;f(g,x+2,v,(l?4.2:3.6)+h*.8,S,n.cherry_leaves,.78);for(let P=0;P<(l?9:7);P++){let R=P*.8+t.h2*5,L=g+Math.round(Math.cos(R)*3),D=v+Math.round(Math.sin(R)*3),$=1+Math.floor(B(L,D,12)*3);for(let V=0;V<$;V++)e(L,x-V,D,n.cherry_leaves,!0)}}break}case"cbush":{e(i,s,o,n.cherry_log),f(i,s+1,o,2.2,1.4,n.cherry_leaves,.6);break}case"coral":{let l=[n.coral_pink,n.coral_yellow,n.coral_blue,n.coral_purple],a=l[Math.floor(h*4)],r=l[Math.floor(t.h2*4)];f(i,s,o,1.6+h*1.4,1.3,a,.8);for(let u=0;u<4;u++){let c=u*1.57+t.h2*3,d=2+Math.floor(B(i+u,o,13)*4),p=i+Math.round(Math.cos(c)*1.5),m=o+Math.round(Math.sin(c)*1.5);for(let g=0;g<d;g++)e(p,s+1+g,m,u&1?r:a),g===d-2&&(p+=Math.round(Math.cos(c)),m+=Math.round(Math.sin(c)))}break}case"pillar_p":{let l=4+Math.floor(h*h*15);for(let a=0;a<l;a++)for(let r=0;r<2;r++)for(let u=0;u<2;u++)e(i+r,s+a,o+u,B(i+r,s+a,o+u)<.45?n.prismarine:n.dark_prismarine);e(i,s+l,o,n.glowstone),e(i+1,s+l,o+1,n.glowstone);break}case"cactus":{let l=3+Math.floor(h*4);for(let a=0;a<l;a++)e(i,s+a,o,n.cactus);if(l>=5){let a=t.h2<.5?1:0,r=a?0:1,u=s+2;if(e(i+a,u,o+r,n.cactus),e(i+a*2,u,o+r*2,n.cactus),e(i+a*2,u+1,o+r*2,n.cactus),l>=6){let c=s+3;e(i-a,c,o-r,n.cactus),e(i-a*2,c,o-r*2,n.cactus),e(i-a*2,c+1,o-r*2,n.cactus)}}break}case"deadbush":e(i,s,o,n.acacia);break;case"palm":{let l=6+Math.floor(h*4),a=t.h2<.5?1:-1,r=i;for(let c=0;c<l;c++)c===Math.floor(l*.6)&&(r+=a),e(r,s+c,o,n.jungletree);let u=s+l;e(r,u,o,n.leaves,!0);for(let[c,d]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){let p=c&&d?2:3;for(let m=1;m<=p;m++)e(r+c*m,u-(m===p?1:0),o+d*m,n.leaves,!0)}break}case"acacia":{let l=5+Math.floor(h*2),a=t.h2<.5?1:-1;for(let r=0;r<l;r++)e(i+(r>2?a:0),s+r,o,n.acacia);for(let r=-3;r<=3;r++)for(let u=-3;u<=3;u++)r*r+u*u<=10&&e(i+a+r,s+l,o+u,n.acacia_leaves,!0);for(let r=-1;r<=1;r++)for(let u=-1;u<=1;u++)e(i+a+r,s+l+1,o+u,n.acacia_leaves,!0);break}case"spike":{let l=9+Math.floor(h*h*26);for(let a=0;a<l;a++){let r=a<l*.35?1:0;for(let u=-r;u<=r;u++)for(let c=-r;c<=r;c++){if(Math.abs(u)+Math.abs(c)>r)continue;let d=u===0&&c===0&&a<l-2?n.blue_ice:a===l-1?n.snow:n.packed_ice;e(i+u,s+a,o+c,d)}}break}case"pillar":{let l=5+Math.floor(h*h*22),a=h>.55?2:1;for(let r=0;r<l;r++)for(let u=0;u<a;u++)for(let c=0;c<a;c++)e(i+u,s+r,o+c,r===l-1?n.basalt_top:r>1&&B(i+u,s+r,o+c)<.07?n.shroomlight:n.basalt);t.h2<.45&&f(i,s+l,o,1.6,1.2,n.glowstone,.8);break}case"spire":{let l=10+Math.floor(h*h*30);for(let a=0;a<l;a++){let r=Math.max(0,Math.round((1-a/l)*2.4));for(let u=-r;u<=r;u++)for(let c=-r;c<=r;c++)u*u+c*c<=r*r+.5&&e(i+u,s+a,o+c,n.netherrack)}break}case"glow":f(i,s+1,o,1.5,1.2,n.glowstone,.8);break;case"crimson":case"warped":{let l=t.type==="crimson",a=5+Math.floor(h*9),r=l?n.crimson_stem:n.warped_stem,u=l?n.wart:n.warped_wart;for(let d=0;d<a;d++)e(i,s+d,o,r);let c=2.4+h*1.6;for(let d=-2;d<=1;d++)for(let p=-4;p<=4;p++)for(let m=-4;m<=4;m++){let g=p*p+m*m,v=c*(d===1?.6:1);g>v*v||d<0&&g<(v-1.2)*(v-1.2)||e(i+p,s+a+d,o+m,B(i+p*3,o+m*5+d,3)<.12?n.shroomlight:u)}if(l)for(let d=0;d<6;d++){let p=d*1.05+t.h2*6,m=i+Math.round(Math.cos(p)*(c-.8)),g=o+Math.round(Math.sin(p)*(c-.8)),v=2+Math.floor(B(m,g,8)*5);for(let x=1;x<=v;x++)e(m,s+a-2-x,g,n.wart,!0)}break}case"stalagmite":{let l=6+Math.floor(h*h*14);for(let a=0;a<l;a++){let r=a<l*.32?1:0;for(let u=-r;u<=r;u++)for(let c=-r;c<=r;c++){if(Math.abs(u)+Math.abs(c)>r)continue;let d=B(i+u*3,o+c*5+a*7,93),p=d<.05?n.blue_ice:d<.09?n.coral_yellow:d<.13?n.coral_pink:d<.55?n.tc_brown:n.desert_stone;e(i+u,s+a,o+c,p)}}break}case"sculk_pillar":{let l=8+Math.floor(h*10);for(let a=0;a<l;a++){let r=a<2;for(let u=0;u<=(r?1:0);u++)for(let c=0;c<=(r?1:0);c++){let d=a===0&&B(i+u,o+c,94)<.45?n.warped_nylium:a%4===0?n.dark_prismarine:a%2===0?n.stone_brick:n.obsidian;e(i+u,s+a,o+c,d)}}e(i,s+l,o,n.blue_ice),e(i,s+l+1,o,n.obsidian);break}case"glow_cluster":{let l=[n.blue_ice,n.warped_wart,n.coral_purple,n.coral_yellow,n.shroomlight],a=l[Math.floor(t.h2*l.length)];f(i,s+1,o,1.5+h*.8,1.4,a,.8);break}}}treeProxy(t){let e=this.A,n=t.r;switch(t.type){case"oak":return{y0:3,y1:7+n*2,rad:2.5,tile:e.leaves_o,trunk:e.tree};case"bigoak":return{y0:5,y1:12+n*4,rad:4.5,tile:e.leaves_o,trunk:e.tree};case"birch":return{y0:4,y1:9+n*4,rad:2,tile:e.aspen_leaves_o,trunk:e.aspen};case"spruce":return{y0:2,y1:10+n*10,rad:2.2,tile:e.pine_needles_o,trunk:e.pine,cone:!0};case"tallspruce":return{y0:4,y1:16+n*10,rad:3,tile:e.pine_needles_o,trunk:e.pine,cone:!0};case"giant":return{y0:14,y1:24+n*10,rad:5.5,tile:e.jungleleaves_o,trunk:e.jungletree};case"jungle":return{y0:7,y1:11+n*8,rad:3,tile:e.jungleleaves_o,trunk:e.jungletree};case"bush":return{y0:0,y1:2.5,rad:2,tile:this.st==="jungle"?e.jungleleaves_o:e.leaves_o};case"acacia":return{y0:5,y1:7,rad:3.2,tile:e.acacia_leaves_o,trunk:e.acacia};case"cactus":return{y0:0,y1:3+n*4,rad:.6,tile:e.cactus};case"darkoak":return{y0:5,y1:10+n*4,rad:4.8,tile:e.darkoak_leaves_o,trunk:e.darkoak};case"redmush":return{y0:5+n*4-2,y1:5+n*4+2,rad:3,tile:e.mush_red,trunk:e.mush_stem};case"brownmush":return{y0:5+n*4,y1:6+n*4,rad:4,tile:e.mush_brown,trunk:e.mush_stem};case"cherry":return{y0:4,y1:10+n*2,rad:4.4,tile:e.cherry_leaves_o,trunk:e.cherry_log};case"bigcherry":return{y0:5,y1:13+n*2,rad:5.4,tile:e.cherry_leaves_o,trunk:e.cherry_log};case"cbush":return{y0:0,y1:2.5,rad:2,tile:e.cherry_leaves_o};case"coral":return{y0:0,y1:3+n*3,rad:2,tile:e.coral_pink};case"pillar_p":return{y0:0,y1:3+n*n*14,rad:1,tile:e.stone};case"palm":return{y0:5,y1:7+n*4,rad:2.5,tile:e.leaves_o,trunk:e.jungletree};case"spike":return{y0:0,y1:8+n*n*26,rad:1,tile:e.packed_ice};case"pillar":return{y0:0,y1:4+n*n*22,rad:n>.55?1:.5,tile:e.basalt};case"spire":return{y0:0,y1:10+n*n*30,rad:1.8,tile:e.netherrack,cone:!0};case"glow":return{y0:0,y1:2.5,rad:1.4,tile:e.glowstone};case"crimson":return{y0:5+n*9-2,y1:5+n*9+1.5,rad:2.6+n*1.6,tile:e.wart,trunk:e.crimson_stem};case"warped":return{y0:5+n*9-2,y1:5+n*9+1.5,rad:2.6+n*1.6,tile:e.warped_wart,trunk:e.warped_stem};case"stalagmite":return{y0:0,y1:6+n*n*14,rad:1.1,tile:e.tc_brown,cone:!0};case"sculk_pillar":return{y0:0,y1:8+n*10,rad:1,tile:e.obsidian};case"glow_cluster":return{y0:0,y1:2.4,rad:1.4,tile:e.warped_wart}}return null}decorAtCell(t,e){let n=t*100003+e,i=this.decorCache.get(n);if(i!==void 0)return i;let s=this._decorAtCell(t,e);return this.decorCache.size>6e4&&this.decorCache.clear(),this.decorCache.set(n,s),s}_decorAtCell(t,e){let n=ne,i=this.B.seed+500,s=this.st,o=this.A,h=t*n+1+Math.floor(B(t,e,i+1)*(n-2)),f=e*n+1+Math.floor(B(t,e,i+2)*(n-2)),l={taiga:.24,jungle:.3,desert:.12,arctic:.16,nether:.2,shore:.18,plains:.14,darkforest:.26,cherry:.2,peaks:.2,ocean:.2,badlands:.14,meadow:.16,deepdark:.26}[s]??.14,a=this.track.near(h+.5,f+.5,!1),r=a.d<70?1.6:1;if(B(t,e,i)>l*r||a.d<this.runoff(h+.5,f+.5)+1.5+3*B(t,e,i+7))return null;let u=this.column(h,f);if(u.fluid||u.smooth||u.top===o.ice)return null;let c=B(t,e,i+3),d=B(t,e,i+4),p;s==="taiga"?p=c<.42?"rock":c<.62?"log":c<.9?"shrub":"berry":s==="jungle"?p=c<.3?"rock":c<.48?"log":"shrub":s==="desert"?p=c<.75?"rock":"bones":s==="arctic"?p=c<.55?"rock":c<.82?"drift":"frost_lantern":s==="shore"?p=c<.65?"rock":"shrub":s==="darkforest"?p=c<.3?"rock":c<.55?"log":"shrub":s==="cherry"?p=c<.3?"rock":c<.48?"log":c<.76?"shrub":"stone_lantern":s==="peaks"?p=u.top===o.snow?"drift":"rock":s==="ocean"?p=c<.72?"rock":"sea_lantern":s==="badlands"?p=c<.8?"rock":"bones":s==="meadow"?p=c<.45?"rock":c<.6?"log":"shrub":s==="plains"?p=c<.3?"rock":c<.8?"shrub":"log":s==="deepdark"?p=this.isAncientSector(a.s)?c<.62?"sculk_sensor":"rock":c<.48?"rock":"lava_seep":p=c<.52?"rock":"magma";let m=4+Math.floor(d*4),g=B(t,e,i+5)<.5?0:1,v=u.h;if(p==="log")for(let S=1;S<m;S++){let P=this.column(h+(g?0:S),f+(g?S:0));if(P.h!==v||P.smooth||P.fluid){p="shrub";break}}let x=p==="rock"?1+Math.floor(d*2.6):1,y=p==="rock"?x+1:p==="log"?1:p==="shrub"||p==="berry"?2:1;return{type:p,x:h,z:f,y:v,r:d,rad:x,top:y,dir:g,len:m}}decorAt(t,e){let n=ne;for(let i=-1;i<=1;i++)for(let s=-1;s<=1;s++){let o=this.decorAtCell(Math.floor(t/n)+i,Math.floor(e/n)+s);if(!o||o.type==="shrub"||o.type==="berry"||o.type==="drift")continue;if(o.type==="hay"){if(t>=o.x&&t<=o.x+1&&e>=o.z&&e<=o.z+1)return o;continue}if(o.type==="log"){let l=o.dir?0:1,a=o.dir,r=l?t-o.x:e-o.z;if((l?e-o.z:t-o.x)===0&&r>=0&&r<o.len)return o;continue}let h=t-o.x,f=e-o.z;if(h*h+f*f<=o.rad*o.rad+.5)return o}return null}buildDecor(t,e){let n=this.A,{x:i,y:s,z:o,r:h}=t,f=this.st,l=f==="desert"?[n.desert_stone,n.desert_stone,n.desert_sandstone]:f==="nether"?[n.netherrack,n.basalt,n.netherrack]:f==="deepdark"?[n.basalt,n.obsidian,n.dark_prismarine]:f==="ocean"?[n.stone,n.gravel,n.mossycobble]:f==="badlands"?[n.tc_orange,n.tc_red,n.tc_yellow]:f==="shore"||f==="peaks"?[n.stone,n.cobble,n.gravel]:f==="arctic"?[n.stone,n.cobble,n.stone]:f==="jungle"?[n.mossycobble,n.mossycobble,n.stone]:[n.stone,n.mossycobble,n.cobble];switch(t.type){case"rock":{let a=t.rad;for(let r=-1;r<=a;r++)for(let u=-a;u<=a;u++)for(let c=-a;c<=a;c++){let d=(u*u+c*c)/(a*a+.3)+r*r/(a*.8+.4)**2;if(d>1.05||d>.6&&B(i+u*7,o+c*5+r*13,21)>.6)continue;let p=l[Math.floor(B(i+u,o+c+r*9,22)*3)];e(i+u,s+r,o+c,f==="arctic"&&r>=a-1&&d<.7?n.snow:p)}break}case"log":{let a=t.dir?0:1,r=t.dir,u=f==="jungle"?n.jungletree:f==="darkforest"?n.darkoak:f==="cherry"?n.cherry_log:h<.5?n.tree:n.aspen;for(let c=0;c<t.len;c++)e(i+a*c,s,o+r*c,u),f!=="jungle"&&B(i+c,o,23)<.25&&e(i+a*c,s+1,o+r*c,n.leaves,!0);break}case"shrub":case"berry":{let a=f==="jungle"?n.jungleleaves:f==="cherry"?n.cherry_leaves:f==="darkforest"?n.darkoak_leaves:h<.5?n.leaves:n.aspen_leaves;for(let r=-1;r<=1;r++)for(let u=-1;u<=1;u++)for(let c=0;c<=1;c++)c===1&&(r||u)&&B(i+r,o+u,24)<.6||c===0&&r&&u&&B(i+r,o+u,25)<.5||e(i+r,s+c,o+u,a,!0);break}case"hay":for(let a=0;a<2;a++)for(let r=0;r<2;r++)e(i+a,s+(a&&r?1:0),o+r,n.dry_grass);break;case"bones":for(let a=0;a<3;a++)e(i+(t.dir?a:0),s,o+(t.dir?0:a),n.silver_sand);break;case"drift":for(let a=-1;a<=1;a++)for(let r=-2;r<=2;r++)Math.abs(a)+Math.abs(r)<3&&e(i+a,s,o+r,n.snow);break;case"magma":e(i,s,o,n.glowstone),e(i+1,s,o,n.basalt),e(i,s,o+1,n.basalt_top);break;case"stone_lantern":e(i,s,o,n.mossycobble),e(i,s+1,o,n.cobble),e(i,s+2,o,n.shroomlight),e(i,s+3,o,n.stone_brick);break;case"frost_lantern":e(i,s,o,n.packed_ice),e(i,s+1,o,n.blue_ice),e(i,s+2,o,n.glowstone),e(i,s+3,o,n.snow);break;case"sea_lantern":e(i,s,o,n.prismarine),e(i,s+1,o,n.glowstone),e(i+1,s,o,n.coral_pink),e(i,s,o+1,n.coral_yellow);break;case"sculk_sensor":e(i,s,o,n.dark_prismarine),e(i,s+1,o,n.prismarine),h<.6&&e(i,s+2,o,n.warped_wart),e(i+1,s,o,n.warped_nylium),e(i,s,o+1,n.dark_prismarine);break;case"lava_seep":e(i,s,o,n.lava),e(i+1,s,o,n.basalt),e(i-1,s,o,n.obsidian),e(i,s,o+1,n.tc_brown);break}}buildCaveVault(t,e,n,i){let s=this.A,o=this.noise3,h=this.noise2,f=this.hw,l=f+24,a=f+10,r=this.track;for(let u=e-1;u<=e+n;u++)for(let c=t-1;c<=t+n;c++){let d=r.near(c+.5,u+.5,!1);if(d.d>l+4)continue;let p=Math.round(d.h),m=this.isAncientSector(d.s),g=It(d.d/l,0,1),v=Math.round(26-11*g*g+2.8*o.n2(c/13,u/13)+1.3*h.n2(c/5.5,u/5.5)),x=p+Math.max(15,v),y=B(c,u,83),S=h.n2(c/18,u/18),P;if(m?P=S>.44?y<.36?s.warped_wart:s.dark_prismarine:S>.3?y<.35?s.prismarine:s.dark_prismarine:y<.36?s.stone_brick:y<.68?s.basalt:s.obsidian:o.n2(c/5.5+11,u/5.5-7)>.66?P=y<.28?s.coral_blue:y<.56?s.coral_yellow:y<.78?s.coral_pink:s.coral_purple:S>.28?P=y<.06?s.glowstone:y<.72?s.moss:s.mossycobble:P=y<.015?s.shroomlight:y<.24?s.tc_brown:y<.54?s.cobble:s.stone,i(c,x,u,P),i(c,x+1,u,m?s.obsidian:s.basalt),m){let R=(d.s%44+44)%44;if(R<2.6){let L=p+Math.max(15,Math.round(21-6*g*g));for(let D=L;D<x;D++){let $=D===L||D===L+1;i(c,D,u,$?s.dark_prismarine:c+D+u&1?s.stone_brick:s.obsidian)}(Math.abs(d.d-(f+2.2))<.8||d.d<1)&&R<1.2&&(i(c,L-1,u,s.basalt),i(c,L-2,u,s.blue_ice))}}else if(y<.062&&d.d>2){let R=Math.min(8,Math.max(2,x-(p+13))),L=2+Math.floor(B(c,u,84)*R);for(let D=1;D<=L;D++)i(c,x-D,u,D===L?s.desert_stone:D===1?s.stone:s.tc_brown)}else if(S>.22&&y>.83&&d.d>f-2){let R=2+Math.floor(B(c,u,85)*5),L=Math.min(R,Math.max(1,x-(p+13)));for(let D=1;D<=L;D++)i(c,x-D,u,D===L?s.shroomlight:s.vine,!0)}if(d.d>=f+2.4&&d.d<=f+3.8&&(d.s%22+22)%22<1.1&&(m?(i(c,p,u,s.obsidian),i(c,p+1,u,s.dark_prismarine),i(c,p+2,u,s.basalt),i(c,p+3,u,s.blue_ice),i(c,p+4,u,s.obsidian)):(i(c,p,u,s.mossycobble),i(c,p+1,u,s.tc_brown),i(c,p+2,u,s.shroomlight),i(c,p+3,u,s.moss))),d.d>=a&&d.d<=a+7){let R=(d.s%72+72)%72;if(!m&&R>=28&&R<=30.8&&d.d<=a+2.2)for(let D=p-1;D<=x-1;D++)i(c,D,u,s.lava);else if(m&&(d.s%22+22)%22<2.6&&d.d<=a+2.8)for(let D=p-1;D<=x;D++){let V=(D===p+4||D===p+10)&&d.d<a+1.2?s.blue_ice:D<=p+1?s.warped_nylium:D%4===0?s.dark_prismarine:D%2===0?s.stone_brick:s.obsidian;i(c,D,u,V)}else if(y<.46&&d.d>=a+2){let D=x-1,$=!m&&S<-.16;for(let V=p;V<=D;V++){let G=B(c*3+V,u*5-V,86),it=o.n2((c+V*1.4)/6.5,(u-V*1.1)/6.5),st;m?st=it>.64?s.warped_wart:it>.5?s.prismarine:G<.24?s.dark_prismarine:G<.58?s.stone_brick:s.basalt:$&&V>=p+1&&V<=p+3&&G<.34?st=G<.22?s.lava:s.glowstone:it>.62?st=G<.28?s.coral_blue:G<.56?s.coral_yellow:G<.78?s.coral_pink:s.coral_purple:S>.2&&V<=p+6&&G<.55?st=G<.1?s.shroomlight:G<.65?s.moss:s.mossycobble:st=G<.24?s.tc_brown:G<.52?s.cobble:s.stone,i(c,V,u,st)}}}}}buildStreet(t,e,n,i){let s=this.A,o=this.noise3;for(let h=e-1;h<=e+n;h++)for(let f=t-1;f<=t+n;f++){let l=this.track.near(f+.5,h+.5,!1),a=this.runoff(f,h);if(l.d>a+6)continue;let r=this.inTunnel(l.s),u=l.s,c=l.h,d=B(f,h,71);if(r){let p=Math.round(c)+8+Math.round(1.6*o.n2(f/7,h/7)+(l.d/(a+6))**2*-3),m=g=>B(f*3+g,h*5-g,72)<.18?s.cobble:B(f,h*7+g,73)<.12?s.gravel:s.stone;if(l.d>=a)for(let g=Math.floor(c)-1;g<=p+2;g++)i(f,g,h,m(g));i(f,p,h,m(p));for(let g=p+1;g<=p+3+Math.floor(d*2);g++)i(f,g,h,m(g));d>.6&&l.d>2&&i(f,p+4,h,s.grass);continue}}}trunkAt(t,e){let n=this.treeGrid,i=Math.floor(t/n),s=Math.floor(e/n),o=this.treeAtCell(i,s);if(!o||o.type==="bush"||o.type==="glow")return null;if(o.hs)return Math.abs(t-o.x)<=o.hs&&Math.abs(e-o.z)<=o.hs?o:null;let h=o.type==="giant"||o.type==="darkoak"||o.type==="pillar_p"||o.type==="pillar"&&o.r>.55||o.type==="spire"||o.type==="spike"||o.type==="coral"?2:1,f=o.type==="spire"||o.type==="spike"||o.type==="coral"?-1:0;return t>=o.x+f&&t<o.x+f+h+(f?1:0)&&e>=o.z+f&&e<o.z+f+h+(f?1:0)?o:null}surface(t,e,n){let i=this.track.near(t,e);n.d=i.d,n.s=i.s,n.lat=i.lat;let s=i.d>=this.hw-.14&&i.d<=this.hw+1.24&&(i.lat>=0?this.track.kerbP[i.i]:this.track.kerbM[i.i])===1;if(n.kerb=s?1:0,i.d<this.flat&&i.d<this.runoff(t,e))return n.y=i.h+(s?.08:0),n.path=i.d<this.hw,n.fluid=0,n.smooth=!0,n.grip=n.path?1:s?.9:Math.max(.84,this.B.offGrip),n.drag=n.path?0:s?.04:this.B.offDrag*.3,n;let o=this.column(Math.floor(t),Math.floor(e));n.y=o.h,n.path=!1,n.fluid=o.fluid,n.smooth=!!o.smooth;let h=this.A,f=this.B.offGrip,l=this.B.offDrag;return o.top===h.ice?(f=.22,l=.05):o.top===h.stone||o.top===h.basalt_top?(f=.8,l=.15):o.top===h.nether_sand&&(f=.5,l=1.4),n.grip=f,n.drag=l,n}obstacle(t,e,n){let i=Math.floor(t),s=Math.floor(e),o=this.track.near(t,e);if(o.d<this.flat&&o.d<this.runoff(t,e))return null;if(this.st==="shore"&&this.inTunnel(o.s)&&o.d<this.runoff(t,e)+6)return o.h+2;let h=this.column(i,s);if(h.h>n+1.1)return h.h;let f=this.decorAt(i,s);if(f&&n+.5>f.y&&n<f.y+f.top)return f.y+f.top;let l=this.structGrid,a=this.structAt(Math.floor(t/l),Math.floor(e/l));if(a){let u=i-a.x,c=s-a.z,d=Math.floor(n+.4)-a.y;if(a.vox.has(Te(u,d,c))||a.vox.has(Te(u,d+1,c)))return n+1}let r=this.trunkAt(i,s);if(r){let u=r.type==="cactus"?r.y+2+Math.floor(r.r*3):r.hs?r.y+r.tall+6+(r.base||0):r.y+40;if(n+.5>r.y&&n<u)return u}return null}ceiling(t,e){let n=this.track;if(this.isCave){let s=n.near(t,e,!1),o=this.hw+24;if(s.d<=o+4){let h=It(s.d/o,0,1),f=Math.round(s.h),l=Math.round(26-11*h*h+2.8*this.noise3.n2(t/13,e/13)+1.3*this.noise2.n2(t/5.5,e/5.5)),a=f+Math.max(15,l);return this.isAncientSector(s.s)&&(s.s%44+44)%44<3.5&&(a=Math.min(a,f+Math.max(15,Math.round(21-6*h*h)))),a-.5}return null}if(this.st==="shore"&&this.B.tunnel){let s=n.near(t,e,!1),o=this.runoff(t,e);if(this.inTunnel(s.s)&&s.d<=o+6)return Math.round(s.h)+8+Math.round(1.6*this.noise3.n2(t/7,e/7)+(s.d/(o+6))**2*-3)-.5}let i=n.cross;if(i&&Math.abs(t-i.x)<60&&Math.abs(e-i.z)<60&&n._nearWin(t,e,i.iLow,n.qa).d<=i.R+1.5){let o=n._nearWin(t,e,i.iUp,n.qb);if(o.d<=this.hw+1.4)return Math.round(o.h)-3}return null}sunOcclusion(t,e,n,i){if(this.isCave)return 1;let s=0,o=this.track;if(this.st==="shore"&&this.B.tunnel){let f=o.near(t,n,!1),l=this.B.tunnel;if(f.d<=this.runoff(t,n)+6&&f.s>=l[0]-4&&f.s<=l[1]+4&&(s=J(l[0]-4,l[0]+4,f.s)*(1-J(l[1]-4,l[1]+4,f.s)),s>=.99))return 1}let h=o.cross;if(h&&Math.abs(t-h.x)<60&&Math.abs(n-h.z)<60&&o._nearWin(t,n,h.iLow,o.qa).d<=h.R+2){let l=o._nearWin(t,n,h.iUp,o.qb);l.d<=this.hw+2.5&&e<l.h-2&&(s=Math.max(s,.88))}if(i){let f=Array.isArray(i)?i[0]:i.x,l=Array.isArray(i)?i[1]:i.y,a=Array.isArray(i)?i[2]:i.z,r=Math.hypot(f,l,a);if(r>1e-5&&(f/=r,l/=r,a/=r),l<=.02)return 1;let u=this.treeGrid,c=[10,26,62,135];for(let d=0;d<4;d++){let p=c[d],m=t+f*p,g=e+l*p,v=n+a*p,x=this.column(Math.floor(m),Math.floor(v));if(x.h>g-1.5&&(s=Math.max(s,It((x.h-g+1.5)*.35,0,1)),s>=.99))return 1;if(d<2&&s<.78){let y=this.treeAtCell(Math.floor(m/u),Math.floor(v/u));if(y){let S=this.treeProxy(y);if(S){let P=(S.rad+1.3)*(S.rad+1.3),R=m-y.x,L=v-y.z;R*R+L*L<=P&&g>=y.y+S.y0-1.2&&g<=y.y+S.y1+1.2&&(s=Math.max(s,.76))}}}}}return this.under&&(s=Math.max(s,.28)),It(s,0,1)}update(t,e,n,i,s=1,o=null){this.backdropMesh&&(this.backdropMesh.position.x=t,this.backdropMesh.position.z=e,this.backdropMesh.updateMatrix());let h=new Map,f=[[t,e],...o||[]];this.want=h;let l=512,a=Math.floor((t-i)/l),r=Math.floor((t+i)/l),u=Math.floor((e-i)/l),c=Math.floor((e+i)/l),d=(x,y,S)=>{let P=x+S/2,R=y+S/2,L=Math.max(0,Math.abs(t-P)-S/2),D=Math.max(0,Math.abs(e-R)-S/2),$=Math.hypot(L,D);if($>i)return;let V=$;for(let ht=0;ht+1<f.length;ht++){let _t=f[ht][0],Ct=f[ht][1],dt=f[ht+1][0]-_t,K=f[ht+1][1]-Ct,Z=dt*dt+K*K,rt=Z>1?It(((P-_t)*dt+(R-Ct)*K)/Z,0,1):0,yt=Math.max(0,Math.abs(_t+dt*rt-P)-S/2),Mt=Math.max(0,Math.abs(Ct+K*rt-R)-S/2);V=Math.min(V,Math.hypot(yt,Mt))}let G=Math.min($,V*1.35),it=S/Kt,st=it>=16?1.25:it>=8?1.05:it>=4?.92:.85,xt=this.track.near(P,R,!1),gt=xt.d>1e8?1e9:Math.max(0,xt.d-S*.71),Rt=this.noCorridor||it>=16||gt<(it>=8?S*2.8+120:S*2.2+40);if(it>1&&G<S*st*s&&Rt){let ht=S/2;d(x,y,ht),d(x+ht,y,ht),d(x,y+ht,ht),d(x+ht,y+ht,ht);return}let bt=Math.min($,V*.65)+it*5;h.set(x+","+y+","+it,{ox:x,oz:y,S:it,dist:bt})};for(let x=a;x<=r;x++)for(let y=u;y<=c;y++)d(x*l,y*l,l);let p=n>=20?n*.65:this.uploadBudgetMs,m=n>=20?24:this.maxUploadsPerFrame;this._drainUploads(p,m);let g=[];for(let[x,y]of h)this.tiles.has(x)||g.push([x,y]);g.sort((x,y)=>x[1].dist-y[1].dist);let v;if(this.pool&&this.pool.ok){for(let[x,y]of g)if(!this.inflight.has(x)){if(!this.pool.request(this,x,y.ox,y.oz,y.S))break;this.inflight.add(x)}v=g.length+this._uploadQueue.length}else{let x=performance.now(),y=0;for(let[S,P]of g){if(y>0&&performance.now()-x>n)break;this.tiles.set(S,this.buildTile(P.ox,P.oz,P.S)),y++}v=g.length-y}for(let[x,y]of this.tiles){if(h.has(x))continue;let S=y.ox,P=y.oz,R=y.S*Kt,L=!0;for(let[D,$]of h)if(!this.tiles.has(D)&&$.ox<S+R&&$.ox+$.S*Kt>S&&$.oz<P+R&&$.oz+$.S*Kt>P){L=!1;break}L&&(this.disposeTile(y),this.tiles.delete(x))}return v}getStats(){let t={1:0,2:0,4:0,8:0,16:0};for(let e of this.tiles.values())t[e.S]=(t[e.S]||0)+1;return{tiles:this.tiles.size,inflight:this.inflight.size,uploadQueue:this._uploadQueue.length,lods:t}}disposeTile(t){for(let e of t.meshes)this.group.remove(e),e.geometry.dispose()}_drainUploads(t=this.uploadBudgetMs,e=this.maxUploadsPerFrame){let n=this._uploadQueue;if(!n.length)return 0;n.length>1&&this.want&&n.sort((o,h)=>{let f=this.want.get(o.k),l=this.want.get(h.k);return(f?f.dist:1e9)-(l?l.dist:1e9)});let i=performance.now(),s=0;for(;n.length&&s<e&&!(s>0&&performance.now()-i>t);){let o=n.shift();this.tiles.has(o.k)||this.want&&!this.want.has(o.k)||(this.tiles.set(o.k,this.meshesFrom(o.parts,o.ox,o.oz,o.S)),s++)}return s}receive(t,e,n,i,s){this.inflight.delete(t),!(this.tiles.has(t)||this.want&&!this.want.has(t))&&(this._uploadQueue.push({k:t,ox:e,oz:n,S:i,parts:s}),this._preloadCb&&this._preloadCb())}preloadTrackTiles(t=null,e={},n,i){let s=performance.now(),o=typeof t=="function"?t:null,h=e&&typeof e=="object"?e:{},f=null,l=null;typeof t=="number"&&typeof e=="number"?(f=t,l=e,h={range:n,detail:i}):t&&typeof t=="object"&&(h=t);let a=this.track,r=a.N,u=h.range??720,c=h.detail??1,d=h.lookDist??680,p=h.timeoutMs??2e3,m=h.startS??r-30,g=(Math.round(m)%r+r)%r,v=f??a.X[g],x=l??a.Z[g],y=[];for(let L=32;L<=d;L+=44){let D=(g+L)%r;y.push([a.X[D],a.Z[D]])}this.update(v,x,22,u,c,y);let S=this.want?this.want.size:0,P=()=>{if(!this.want)return 0;let L=0;for(let D of this.want.keys())this.tiles.has(D)&&L++;return L},R=P();return o&&o(R,S),R>=S||S===0?Promise.resolve({done:R,total:S,ms:performance.now()-s}):new Promise(L=>{let D=!1,$=()=>{if(D)return;D=!0,this._preloadCb=null,this._drainUploads(32,96);let G=P();o&&o(G,S),L({done:G,total:S,ms:performance.now()-s})},V=()=>{if(D)return;this.update(v,x,22,u,c,y);let G=P();if(o&&o(G,S),G>=S||performance.now()-s>=p){$();return}typeof requestAnimationFrame=="function"?requestAnimationFrame(V):setTimeout(V,6)};this._preloadCb=()=>{if(D)return;if(this._drainUploads(10,16),this.pool&&this.pool.ok&&this.want){for(let[it,st]of this.want)if(!(this.tiles.has(it)||this.inflight.has(it))){if(!this.pool.request(this,it,st.ox,st.oz,st.S))break;this.inflight.add(it)}}let G=P();o&&o(G,S),G>=S&&$()},V()})}buildTile(t,e,n){return this.meshesFrom(this.buildTileData(t,e,n),t,e,n)}meshesFrom(t,e,n,i){let s=[];for(let o of t){let h=new le(Ae.toGeometry(o.a),this.mats[o.kind]);h.position.set(e,0,n),h.castShadow=o.cast,h.receiveShadow=!0,h.matrixAutoUpdate=!1,h.updateMatrix(),this.group.add(h),s.push(h)}return{meshes:s,S:i,ox:e,oz:n}}buildTileData(t,e,n){let i=this.A,s=Kt,o=s+2,h=s+1,f=this._tileBufs,{hg:l,top:a,sideTop:r,sub:u,deep:c,fl:d,sm:p,band:m,dd:g,ch:v,fmask:x,tmask:y}=f,S=!1;for(let A=0;A<o;A++)for(let I=0;I<o;I++){let T=this.column(t+(I-1)*n,e+(A-1)*n),F=A*o+I;l[F]=T.h,a[F]=T.top,r[F]=T.sideTop,u[F]=T.sub,c[F]=T.deep,d[F]=T.fluid,p[F]=T.smooth,m[F]=T.band,g[F]=T.d,T.smooth&&(S=!0)}for(let A=1;A<=s;A++)for(let I=1;I<=s;I++){let T=A*o+I;if(p[T]||a[T]===i.ice||d[T])continue;let F=l[T];Math.max(Math.abs(F-l[T-1]),Math.abs(F-l[T+1]),Math.abs(F-l[T-o]),Math.abs(F-l[T+o]))/n>=2.5&&a[T]!==i.snow&&(a[T]=this.cliff,r[T]=this.cliff,u[T]=this.cliff)}if(S)for(let A=0;A<h;A++)for(let I=0;I<h;I++){let T=this.track.near(t+I*n,e+A*n,!1);v[A*h+I]=T.d<1e8?T.h:0}let P=this.st!=="nether",R=this._geoSolid;R.reset(P);let L=this._geoPlant;L.reset(P);let D=this._geoWater;D.reset(!1);let $=this._geoLava;$.reset(!1);let V=this.aoStrength,G=[1,1-.16*V,1-.3*V,Math.max(.54,1-.44*V)],it=[1,1-.1*V,1-.2*V,Math.max(.66,1-.3*V)],st=[.88,.86,.93,.91,1,.72],xt=[i.tc_orange,i.tc_white,i.tc_red,i.tc_yellow,i.tc_orange,i.tc_brown,i.tc_lgray,i.tc_red],gt=n>=8?Math.max(6,n*.75):4,Rt=!1,bt=!1,ht=!1;x.fill(0),y.fill(0);for(let A=1;A<=s;A++)for(let I=1;I<=s;I++){let T=A*o+I,F=l[T],b=(I-1)*n,k=(A-1)*n,U=b+n,C=k+n,M=t+b,E=e+k,z=S?v[(A-1)*h+I-1]:0,W=S?v[(A-1)*h+I]:0,et=S?v[A*h+I]:0,H=S?v[A*h+I-1]:0;if(p[T])R.topH(b,k,U,C,z,W,et,H,a[T],M,E);else if(n>=8)y[(A-1)*s+(I-1)]=1,ht=!0;else{let N=F+.5,tt=l[T-1]>N?1:0,q=l[T+1]>N?1:0,j=l[T-o]>N?1:0,Q=l[T+o]>N?1:0,nt=l[T-o-1]>N?1:0,X=l[T-o+1]>N?1:0,at=l[T+o+1]>N?1:0,Y=l[T+o-1]>N?1:0;tt|q|j|Q|nt|X|at|Y?R.top(b,k,U,C,F,a[T],G[tt&&j?3:tt+j+nt],G[q&&j?3:q+j+X],G[q&&Q?3:q+Q+at],G[tt&&Q?3:tt+Q+Y],M,E):(y[(A-1)*s+(I-1)]=1,ht=!0)}for(let N=0;N<4;N++){let tt=N===0?1:N===1?-1:0,q=N===2?1:N===3?-1:0,j=(A+q)*o+I+tt,Q=l[j],nt=F;if(p[T]){if(p[j])continue;nt=Math.min(N===0?W:N===1?z:N===2?H:z,N===0?et:N===1?H:N===2?et:W)}else p[j]&&(Q-=.4);let X=I+tt===0||I+tt===o-1||A+q===0||A+q===o-1;if(X&&(Q=Math.min(Q,nt)-gt),Q>=nt-(n>=8&&!X?.75:.001))continue;let at=nt,Y=st[N];if(n>=8){R.side(N,b,k,U,C,Q,at,at-Q<=2?r[T]:m[T]?i.tc_orange:u[T],Y*.92,M,E,Y*.92,Y,Y,Y*.92);continue}let wt=N<2?0:N===2?-1:1,Et=N<2?N===0?1:-1:0,mt=l[(A+q-Et)*o+I+tt-wt],vt=l[(A+q+Et)*o+I+tt+wt],ut=mt>at-.5?1:0,ft=vt>at-.5?1:0,Lt=Y*(ut?G[1]:1),Dt=Y*(ft?G[1]:1),Re=(Ft,jt,hn)=>{if(jt-Ft<=.001)return;let un=Ft<=Q+.01,Ni=un?Y*G[mt>Ft+.4?2:1]:Y*(mt>Ft+.4?G[1]:1),ks=un?Y*G[vt>Ft+.4?2:1]:Y*(vt>Ft+.4?G[1]:1),Fs=jt>=at-.01?Lt:Y*(mt>jt-.4?G[1]:1),Os=jt>=at-.01?Dt:Y*(vt>jt-.4?G[1]:1);R.side(N,b,k,U,C,Ft,jt,hn,Ni,M,E,Ni,Fs,Os,ks)};if(n>=4)Re(Q,at,at-Q<=1.5?r[T]:m[T]?i.tc_orange:u[T]);else if(m[T]){Re(Math.max(Q,at-1),at,r[T]);for(let Ft=Math.floor(at)-1;Ft>=Math.floor(Q);Ft-=1){let jt=Math.max(Q,Ft),hn=Math.min(at-1,Ft+1);if(hn>jt){let un=this.st==="badlands"&&B(M,E+Ft*11,79)<.03?i.coral_yellow:xt[(Math.floor(Ft/2)%8+8)%8];Re(jt,hn,un)}}}else Re(Math.max(Q,at-1),at,r[T]),Re(Math.max(Q,at-4),at-1,u[T]),Re(Q,at-4,c[T])}if(d[T]===1&&this.water>F?(x[(A-1)*s+(I-1)]=1,Rt=!0):d[T]===2&&this.lava>F&&(x[(A-1)*s+(I-1)]=2,bt=!0),n===1&&(!d[T]||d[T]===1&&this.st==="shore")&&!p[T]){let N=this.plantFor(M,E,a[T],F);if(N>=0)L.cross(b+.5,F,k+.5,N,B(M,E,77));else if(N===-2){let tt=3+Math.floor(B(M,E,78)*5);for(let q=0;q<tt;q++)L.cross(b+.5,F+q,k+.5,i.p_papyrus,B(M,E,77))}else if(N===-3){let tt=6+Math.floor(B(M,E,78)*14);for(let q=0;q<tt;q++)L.cross(b+.5,F+q,k+.5,i.p_kelp,B(M,E,77))}}n===1&&d[T]===1&&(this.st==="jungle"||this.st==="taiga")&&B(M,E,91)<.045*this.floraDensity&&L.top(b,k,U,C,this.water-.09,i.waterlily,1,1,1,1,M,E)}if(ht)for(let A=0;A<s;A++)for(let I=0;I<s;I++){if(!y[A*s+I])continue;let T=(A+1)*o+(I+1),F=l[T],b=a[T],k=1;for(;I+k<s&&y[A*s+I+k];){let W=(A+1)*o+(I+k+1);if(l[W]!==F||a[W]!==b)break;k++}let U=1;t:for(;A+U<s;){let W=(A+U)*s+I,et=(A+U+1)*o+(I+1);for(let H=0;H<k;H++)if(!y[W+H]||l[et+H]!==F||a[et+H]!==b)break t;U++}for(let W=0;W<U;W++){let et=(A+W)*s+I;for(let H=0;H<k;H++)y[et+H]=0}let C=I*n,M=A*n,E=(I+k)*n,z=(A+U)*n;R.top(C,M,E,z,F,b,1,1,1,1,t+C,e+M)}if(Rt||bt)for(let A=0;A<s;A++)for(let I=0;I<s;I++){let T=x[A*s+I];if(!T)continue;let F=1;for(;I+F<s&&x[A*s+I+F]===T;)F++;let b=1;t:for(;A+b<s;){let E=(A+b)*s+I;for(let z=0;z<F;z++)if(x[E+z]!==T)break t;b++}for(let E=0;E<b;E++){let z=(A+E)*s+I;for(let W=0;W<F;W++)x[z+W]=0}let k=I*n,U=A*n,C=(I+F)*n,M=(A+b)*n;T===1?D.flat(k,U,C,M,this.water-.12):$.top(k,U,C,M,this.lava-.12,i.lava,1,1,1,1,t+k,e+U)}let _t=this.treeGrid,Ct=7,dt=s*n,K=Math.floor((t-Ct)/_t),Z=Math.floor((t+dt+Ct)/_t),rt=Math.floor((e-Ct)/_t),yt=Math.floor((e+dt+Ct)/_t);if(n<=this.voxTreeMaxS){let A=this._voxMap;A.clear();let I=(U,C,M,E,z=!1,W=!1)=>{let et=U-t,H=M-e;if(et<-1||H<-1||et>dt||H>dt||C<0||C>255)return;let N=C<<16|H+1<<8|et+1,tt=A.get(N);tt!==void 0&&!(tt&256)&&z||A.set(N,E|(z?256:0)|(W?512:0))};for(let U=rt;U<=yt;U++)for(let C=K;C<=Z;C++){let M=this.treeAtCell(C,U);M&&this.buildTree(M,I)}for(let U=Math.floor((e-4)/ne);U<=Math.floor((e+dt+4)/ne);U++)for(let C=Math.floor((t-4)/ne);C<=Math.floor((t+dt+4)/ne);C++){let M=this.decorAtCell(C,U);M&&this.buildDecor(M,I)}let T=(U,C)=>{let M=It(Math.floor(U/n)+1,0,o-1),E=It(Math.floor(C/n)+1,0,o-1);return l[E*o+M]};this.st==="shore"&&this.buildStreet(t,e,dt,I),this.isCave&&this.buildCaveVault(t,e,dt,I),this.track.cross&&this.buildBridge(t,e,dt,I);let F={[i.leaves]:i.leaves_o,[i.jungleleaves]:i.jungleleaves_o,[i.pine_needles]:i.pine_needles_o,[i.aspen_leaves]:i.aspen_leaves_o,[i.acacia_leaves]:i.acacia_leaves_o,[i.cherry_leaves]:i.cherry_leaves_o,[i.darkoak_leaves]:i.darkoak_leaves_o},b=(U,C,M)=>C<0||C<T(U,M)-.01?1:U<-1||M<-1||U>dt||M>dt||C>255?0:A.get(C<<16|M+1<<8|U+1)!==void 0?1:0,k=(U,C,M,E)=>E[U&&C?3:U+C+M];for(let[U,C]of A){let M=(U&255)-1,E=(U>>8&255)-1,z=U>>16;if(M<0||E<0||M>=dt||E>=dt||z<T(M,E)-.01)continue;let W=C&255,et=!!(C&256);et&&n>1&&(W=F[W]??W);let H=et?it:G;for(let N=0;N<6;N++){let tt=M+(N===0?1:N===1?-1:0),q=z+(N===4?1:N===5?-1:0),j=E+(N===2?1:N===3?-1:0),Q=A.get(q<<16|j+1<<8|tt+1);if(Q!==void 0&&(!(Q&256)||et)||q<T(tt,j)-.01)continue;let nt=W;N>=4&&!et&&(W===i.tree?nt=i.tree_top:W===i.jungletree?nt=i.jungletree_top:W===i.pine?nt=i.pine_top:W===i.aspen?nt=i.aspen_top:W===i.cherry_log?nt=i.cherry_log_top:W===i.darkoak?nt=i.darkoak_top:W===i.mush_stem?nt=i.mush_stem:W===i.crimson_stem||W===i.warped_stem?nt=W:W===i.acacia?nt=i.acacia_top:W===i.cactus?nt=i.cactus_top:W===i.basalt&&(nt=i.basalt_top));let X=et?(N===5?.78:N===4?1:.94)*(.94+.1*B(t+M+z*3,e+E-z*5,97)):st[N],at,Y,wt,Et;if(N===0){let mt=b(tt,z-1,E),vt=b(tt,z+1,E),ut=b(tt,z,E-1),ft=b(tt,z,E+1);at=X*k(mt,ut,b(tt,z-1,E-1),H),Y=X*k(vt,ut,b(tt,z+1,E-1),H),wt=X*k(vt,ft,b(tt,z+1,E+1),H),Et=X*k(mt,ft,b(tt,z-1,E+1),H)}else if(N===1){let mt=b(tt,z-1,E),vt=b(tt,z+1,E),ut=b(tt,z,E-1),ft=b(tt,z,E+1);at=X*k(mt,ft,b(tt,z-1,E+1),H),Y=X*k(vt,ft,b(tt,z+1,E+1),H),wt=X*k(vt,ut,b(tt,z+1,E-1),H),Et=X*k(mt,ut,b(tt,z-1,E-1),H)}else if(N===2){let mt=b(M-1,z,j),vt=b(M+1,z,j),ut=b(M,z-1,j),ft=b(M,z+1,j);at=X*k(vt,ut,b(M+1,z-1,j),H),Y=X*k(vt,ft,b(M+1,z+1,j),H),wt=X*k(mt,ft,b(M-1,z+1,j),H),Et=X*k(mt,ut,b(M-1,z-1,j),H)}else if(N===3){let mt=b(M-1,z,j),vt=b(M+1,z,j),ut=b(M,z-1,j),ft=b(M,z+1,j);at=X*k(mt,ut,b(M-1,z-1,j),H),Y=X*k(mt,ft,b(M-1,z+1,j),H),wt=X*k(vt,ft,b(M+1,z+1,j),H),Et=X*k(vt,ut,b(M+1,z-1,j),H)}else if(N===4){let mt=b(M-1,q,E),vt=b(M+1,q,E),ut=b(M,q,E-1),ft=b(M,q,E+1);at=X*k(mt,ut,b(M-1,q,E-1),H),Y=X*k(mt,ft,b(M-1,q,E+1),H),wt=X*k(vt,ft,b(M+1,q,E+1),H),Et=X*k(vt,ut,b(M+1,q,E-1),H)}else{let mt=b(M-1,q,E),vt=b(M+1,q,E),ut=b(M,q,E-1),ft=b(M,q,E+1);at=X*k(mt,ut,b(M-1,q,E-1),H),Y=X*k(vt,ut,b(M+1,q,E-1),H),wt=X*k(vt,ft,b(M+1,q,E+1),H),Et=X*k(mt,ft,b(M-1,q,E+1),H)}R.cubeAO(N,M,z,E,nt,at,Y,wt,Et,t,e)}}}else{if(n===2)for(let T=Math.floor(e/ne);T<=Math.floor((e+dt)/ne);T++)for(let F=Math.floor(t/ne);F<=Math.floor((t+dt)/ne);F++){let b=this.decorAtCell(F,T);if(!b||b.type!=="rock")continue;let k=b.x-t,U=b.z-e;k<0||U<0||k>=dt||U>=dt||R.box(k+.5-b.rad,b.y,U+.5-b.rad,k+.5+b.rad,b.y+b.rad+.6,U+.5+b.rad,this.st==="arctic"?i.snow:this.st==="desert"?i.desert_stone:this.st==="nether"?i.netherrack:this.st==="deepdark"?i.basalt:this.st==="plains"?i.dry_grass:this.st==="badlands"?i.tc_orange:this.st==="ocean"||this.st==="shore"||this.st==="peaks"?i.stone:i.mossycobble,.85,t,e)}if(this.isCave&&n<=8){let T=this.hw+24;for(let F=1;F<=s;F++)for(let b=1;b<=s;b++){let k=F*o+b;if(g[k]>T)continue;let U=(b-1)*n,C=(F-1)*n,M=U+n,E=C+n,z=t+U,W=e+C,et=It(g[k]/T,0,1),H=l[k]+26-11*et*et,N=B(z,W,87),tt=N<.025?i.warped_wart:N<.04?i.glowstone:N<.48?i.basalt:i.stone;R.bottom(U,C,M,E,H,tt,.72,z,W)}}let A=n>=16?.055:n>=8?.16:1,I=n>=16?2:1;for(let T=rt;T<=yt;T+=I)for(let F=K;F<=Z;F+=I){if(n>=8&&B(F,T,404)>A)continue;let b=this.treeAtCell(F,T);if(!b||n>=8&&(b.type==="bush"||b.type==="cbush"||b.type==="cactus"||b.type==="glow"||b.type==="deadbush"))continue;let k=n>=16?2.1:n>=8?1.55:1,U=b.x-t,C=b.z-e;if(U<0||C<0||U>=dt||C>=dt)continue;let M=this.treeProxy(b);if(M)if(M.solid||(M.rad*=k),n>=8)R.boxNoBottom(U+.5-M.rad,b.y+M.y0*.5,C+.5-M.rad,U+.5+M.rad,b.y+M.y1,C+.5+M.rad,M.tile,.88,t,e);else if(M.trunk&&M.y0>0&&R.boxNoBottom(U+.5-.5,b.y,C,U+1,b.y+M.y0,C+1,M.trunk,.9,t,e),M.cone){let z=M.y1-M.y0;for(let W=0;W<2;W++){let et=M.rad*(1-W/2)+.5;R.boxNoBottom(U+.5-et,b.y+M.y0+z*W/2,C+.5-et,U+.5+et,b.y+M.y0+z*(W+1)/2,C+.5+et,M.tile,.88,t,e)}}else R.boxNoBottom(U+.5-M.rad,b.y+M.y0,C+.5-M.rad,U+.5+M.rad,b.y+M.y1,C+.5+M.rad,M.tile,.88,t,e)}}if(n<=this.structMaxS){let A=(T,F,b)=>G[T&&F?3:T+F+b],I=n>=4;for(let T of this.structsNear(t,e,t+dt,e+dt)){if(T.x<t||T.x>=t+dt||T.z<e||T.z>=e+dt||n>=8&&!Ls(T.type))continue;let F=T.vox,b=(k,U,C)=>{let M=F.get(Te(k,U,C));return M!==void 0&&M!==i.glass&&M!==i.vine&&M!==i.water?1:0};for(let[k,U]of F){let C=(k&255)-128,M=(k>>16)-64,E=(k>>8&255)-128,z=T.x+C,W=T.z+E,et=T.y+M,H=C*1e3+E,N=T.ground.get(H);if(N===void 0&&(N=this.column(z,W).h,T.ground.set(H,N)),et<N-1.01)continue;let tt=z-t,q=W-e;for(let j=0;j<6;j++){let Q=C+(j===0?1:j===1?-1:0),nt=M+(j===4?1:j===5?-1:0),X=E+(j===2?1:j===3?-1:0),at=F.get(Te(Q,nt,X));if(at!==void 0&&at!==i.glass&&at!==i.vine&&at!==i.water&&U!==i.vine||at!==void 0&&U===i.vine&&at===i.vine)continue;let Y=st[j];if(I){R.cubeAO(j,tt,et,q,U,Y,Y,Y,Y,t,e);continue}let wt,Et,mt,vt;if(j===0){let ut=b(Q,M-1,E),ft=b(Q,M+1,E),Lt=b(Q,M,E-1),Dt=b(Q,M,E+1);wt=Y*A(ut,Lt,b(Q,M-1,E-1)),Et=Y*A(ft,Lt,b(Q,M+1,E-1)),mt=Y*A(ft,Dt,b(Q,M+1,E+1)),vt=Y*A(ut,Dt,b(Q,M-1,E+1))}else if(j===1){let ut=b(Q,M-1,E),ft=b(Q,M+1,E),Lt=b(Q,M,E-1),Dt=b(Q,M,E+1);wt=Y*A(ut,Dt,b(Q,M-1,E+1)),Et=Y*A(ft,Dt,b(Q,M+1,E+1)),mt=Y*A(ft,Lt,b(Q,M+1,E-1)),vt=Y*A(ut,Lt,b(Q,M-1,E-1))}else if(j===2){let ut=b(C-1,M,X),ft=b(C+1,M,X),Lt=b(C,M-1,X),Dt=b(C,M+1,X);wt=Y*A(ft,Lt,b(C+1,M-1,X)),Et=Y*A(ft,Dt,b(C+1,M+1,X)),mt=Y*A(ut,Dt,b(C-1,M+1,X)),vt=Y*A(ut,Lt,b(C-1,M-1,X))}else if(j===3){let ut=b(C-1,M,X),ft=b(C+1,M,X),Lt=b(C,M-1,X),Dt=b(C,M+1,X);wt=Y*A(ut,Lt,b(C-1,M-1,X)),Et=Y*A(ut,Dt,b(C-1,M+1,X)),mt=Y*A(ft,Dt,b(C+1,M+1,X)),vt=Y*A(ft,Lt,b(C+1,M-1,X))}else if(j===4){let ut=b(C-1,nt,E),ft=b(C+1,nt,E),Lt=b(C,nt,E-1),Dt=b(C,nt,E+1);wt=Y*A(ut,Lt,b(C-1,nt,E-1)),Et=Y*A(ut,Dt,b(C-1,nt,E+1)),mt=Y*A(ft,Dt,b(C+1,nt,E+1)),vt=Y*A(ft,Lt,b(C+1,nt,E-1))}else{let ut=b(C-1,nt,E),ft=b(C+1,nt,E),Lt=b(C,nt,E-1),Dt=b(C,nt,E+1);wt=Y*A(ut,Lt,b(C-1,nt,E-1)),Et=Y*A(ft,Lt,b(C+1,nt,E-1)),mt=Y*A(ft,Dt,b(C+1,nt,E+1)),vt=Y*A(ut,Dt,b(C-1,nt,E+1))}R.cubeAO(j,tt,et,q,U,wt,Et,mt,vt,t,e)}}}}let Mt=[],pt=(A,I,T)=>{A.count&&Mt.push({kind:I,cast:T,a:A.arrays()})};return pt(R,"solid",n<=2),pt(L,"plant",!1),pt(D,"water",!1),pt($,"lava",!1),Mt}plantFor(t,e,n,i=0){let s=this.floraDensity;if(s<=0)return-1;let o=B(t,e,31);if(s<1&&B(t,e,37)>s)return-1;let h=this.A,f=this.st,l=this.noise3.n2(t/18,e/18);if(f==="taiga"&&n===h.grass){if(o<.2+.15*l)return o<.12?h.p_grass:h.p_grass2;if(l>.3&&o<.45)return[h.p_rose,h.p_dandelion,h.p_tulip,h.p_viola][Math.floor(o*1e3)&3]}else if(f==="jungle"&&(n===h.litter||n===h.grass)){if(l>.35&&o<.12)return-2;if(o<.3)return o<.16?h.p_junglegrass:h.p_fern;if(o<.34)return h.p_grass2}else if(f==="desert"){if(o<.012)return h.p_dry_shrub;if(o<.02)return h.p_dry_grass}else if(f==="nether"){if((n===h.crimson_nylium||n===h.warped_nylium)&&o<.08||o<.012)return h.p_mushroom}else if(f==="plains"&&n===h.grass){if(l>.25&&o<.3)return o<.22?h.p_dandelion:h.p_grass2;if(o<.22)return o<.14?h.p_grass:h.p_grass2;if(l<-.4&&o<.38)return[h.p_rose,h.p_tulip,h.p_viola,h.p_dandelion][Math.floor(o*1e3)&3]}else if(f==="shore"){if(i<this.water-.5)return n===h.sand&&o<.14?h.p_seagrass:n!==h.sand&&n!==h.gravel&&o<.12?o<.06?h.p_coral_a:h.p_coral_b:n===h.gravel&&l>.2&&o<.05&&i<this.water-6?-3:-1;if(n===h.grass){if(o<.16)return h.p_grass;if(l>.35&&o<.22)return[h.p_rose,h.p_dandelion][Math.floor(o*1e3)&1]}}else if(f==="ocean"){if(n===h.sand||n===h.silver_sand){if(l>.12&&o<.16)return-3;if(o<.26)return h.p_seagrass}else if(n===h.gravel){if(o<.1)return-3}else if(n!==h.clay&&o<.24)return o<.12?h.p_coral_a:h.p_coral_b}else if(f==="darkforest"){if(n===h.grass&&o<.28)return o<.14?h.p_grass:h.p_fern;if(n===h.coniferous_litter&&o<.1)return h.p_mushroom;if(n===h.moss&&o<.16)return h.p_fern}else if(f==="cherry"&&n===h.grass){if(o<.46+.24*Math.max(0,l))return o<.36?h.p_petals:h.p_grass;if(l<-.3&&o<.5)return h.p_grass2}else if(f==="meadow"&&n===h.grass){if(o<.22)return o<.12?h.p_grass2:h.p_grass;if(o<.3+.32*(.5+.5*l))return[h.p_rose,h.p_dandelion,h.p_tulip,h.p_viola][Math.floor(o*1e3)&3]}else if(f==="peaks"){if(n===h.grass&&o<.2)return o<.03?h.p_viola:h.p_grass;if(n===h.stone&&o<.01)return h.p_dry_shrub}else if(f==="badlands"){if(n===h.red_sand&&o<.012)return h.p_dry_shrub;if((n===h.grass||n===h.dry_dirt)&&o<.25)return h.p_dry_grass}else if(f==="arctic"&&n===h.snow){if(o<.008)return h.p_dry_shrub}else if(f==="deepdark"){if(n===h.moss&&o<.24)return o<.14?h.p_fern:h.p_grass;if((n===h.dark_prismarine||n===h.warped_nylium)&&o<.08)return h.p_mushroom}return-1}setQuality(t,e=!1){let n={low:{voxTreeMaxS:1,floraDensity:.45,aoStrength:.85,structMaxS:4},medium:{voxTreeMaxS:2,floraDensity:.75,aoStrength:1,structMaxS:8},high:{voxTreeMaxS:2,floraDensity:1,aoStrength:1,structMaxS:8},ultra:{voxTreeMaxS:2,floraDensity:1.2,aoStrength:1.08,structMaxS:8}},i=typeof t=="string"?n[t]||n.high:t||{};i.quality&&n[i.quality]&&Object.assign(i,n[i.quality]),i.voxTreeMaxS!=null&&(this.voxTreeMaxS=i.voxTreeMaxS),i.floraDensity!=null&&(this.floraDensity=i.floraDensity),i.aoStrength!=null&&(this.aoStrength=i.aoStrength),i.structMaxS!=null&&(this.structMaxS=i.structMaxS),this.pool&&this.pool.ok&&this.pool.setOptions({voxTreeMaxS:this.voxTreeMaxS,floraDensity:this.floraDensity,aoStrength:this.aoStrength,structMaxS:this.structMaxS}),e&&this.rebuildTiles()}rebuildTiles(){for(let t of this.tiles.values())this.disposeTile(t);this.tiles.clear(),this.inflight.clear(),this._uploadQueue.length=0}dispose(){this._preloadCb=null,this._uploadQueue.length=0;for(let t of this.tiles.values())this.disposeTile(t);if(this.tiles.clear(),this.backdropMesh&&(this.group.remove(this.backdropMesh),this.backdropMesh=null),this._roadMeshes){for(let t of this._roadMeshes)this.group.remove(t);this._roadMeshes.length=0}if(this._roadDisposables){for(let t of this._roadDisposables)t&&typeof t.dispose=="function"&&t.dispose();this._roadDisposables.length=0}}},Ae=class _{constructor(t=2048,e=!0){this._cap=t,this.p=new Float32Array(t*3),this.nm=new Int8Array(t*3),this.uv=new Float32Array(t*2),this.tl=new Uint8Array(t),this.c=new Uint8Array(t*3),this.ix=new Uint32Array((t>>2)*6),this.vCount=0,this.iCount=0,this.count=0,this.mnx=1e9,this.mny=1e9,this.mnz=1e9,this.mxx=-1e9,this.mxy=-1e9,this.mxz=-1e9,this.coolAO=e}reset(t=this.coolAO){this.vCount=0,this.iCount=0,this.count=0,this.mnx=1e9,this.mny=1e9,this.mnz=1e9,this.mxx=-1e9,this.mxy=-1e9,this.mxz=-1e9,this.coolAO=t}_grow(t,e){if(t>this._cap){let n=this._cap;for(;n<t;)n<<=1;let i=new Float32Array(n*3);i.set(this.p),this.p=i;let s=new Int8Array(n*3);s.set(this.nm),this.nm=s;let o=new Float32Array(n*2);o.set(this.uv),this.uv=o;let h=new Uint8Array(n);h.set(this.tl),this.tl=h;let f=new Uint8Array(n*3);f.set(this.c),this.c=f,this._cap=n}if(e>this.ix.length){let n=this.ix.length||3072;for(;n<e;)n<<=1;let i=new Uint32Array(n);i.set(this.ix),this.ix=i}}_v(t,e,n,i,s,o,h,f,l,a){let r=this.vCount++,u=r*3,c=r*2;this.p[u]=t,this.p[u+1]=e,this.p[u+2]=n,this.nm[u]=Math.round(i*127),this.nm[u+1]=Math.round(s*127),this.nm[u+2]=Math.round(o*127),this.uv[c]=h,this.uv[c+1]=f,this.tl[r]=l;let d=a>1?1:a<0?0:a;if(this.coolAO&&d<.92){let p=(.92-d)*.11;this.c[u]=d*(1-p*.65)*255+.5|0,this.c[u+1]=d*(1-p*.22)*255+.5|0,this.c[u+2]=Math.min(1,d*(1+p*.55))*255+.5|0}else{let p=d*255+.5|0;this.c[u]=p,this.c[u+1]=p,this.c[u+2]=p}t<this.mnx&&(this.mnx=t),t>this.mxx&&(this.mxx=t),e<this.mny&&(this.mny=e),e>this.mxy&&(this.mxy=e),n<this.mnz&&(this.mnz=n),n>this.mxz&&(this.mxz=n)}_q(t){let e=this.count*4,n=this.iCount,i=this.ix;t?(i[n]=e+1,i[n+1]=e+2,i[n+2]=e+3,i[n+3]=e+1,i[n+4]=e+3,i[n+5]=e):(i[n]=e,i[n+1]=e+1,i[n+2]=e+2,i[n+3]=e,i[n+4]=e+2,i[n+5]=e+3),this.iCount=n+6,this.count++}top(t,e,n,i,s,o,h,f,l,a,r,u){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let c=n-t,d=i-e;this._v(t,s,e,0,1,0,r,u,o,h),this._v(t,s,i,0,1,0,r,u+d,o,a),this._v(n,s,i,0,1,0,r+c,u+d,o,l),this._v(n,s,e,0,1,0,r+c,u,o,f),this._q(h+l<a+f)}flat(t,e,n,i,s){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,s,e,0,1,0,0,0,0,1),this._v(t,s,i,0,1,0,0,0,0,1),this._v(n,s,i,0,1,0,0,0,0,1),this._v(n,s,e,0,1,0,0,0,0,1),this._q(!1)}topH(t,e,n,i,s,o,h,f,l,a,r){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let u=n-t,c=i-e,d=(s+f-(o+h))/(2*u),p=(s+o-(f+h))/(2*c),m=Math.hypot(d,1,p),g=d/m,v=1/m,x=p/m;this._v(t,s,e,g,v,x,a,r,l,1),this._v(t,f,i,g,v,x,a,r+c,l,1),this._v(n,h,i,g,v,x,a+u,r+c,l,1),this._v(n,o,e,g,v,x,a+u,r,l,1),this._q(!1)}side(t,e,n,i,s,o,h,f,l,a,r,u=l,c=1,d=1,p=l){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),t===0?(this._v(i,o,n,1,0,0,r,o,f,u),this._v(i,h,n,1,0,0,r,h,f,c),this._v(i,h,s,1,0,0,r+(s-n),h,f,d),this._v(i,o,s,1,0,0,r+(s-n),o,f,p)):t===1?(this._v(e,o,s,-1,0,0,r+(s-n),o,f,u),this._v(e,h,s,-1,0,0,r+(s-n),h,f,c),this._v(e,h,n,-1,0,0,r,h,f,d),this._v(e,o,n,-1,0,0,r,o,f,p)):t===2?(this._v(i,o,s,0,0,1,a+(i-e),o,f,u),this._v(i,h,s,0,0,1,a+(i-e),h,f,c),this._v(e,h,s,0,0,1,a,h,f,d),this._v(e,o,s,0,0,1,a,o,f,p)):(this._v(e,o,n,0,0,-1,a,o,f,u),this._v(e,h,n,0,0,-1,a,h,f,c),this._v(i,h,n,0,0,-1,a+(i-e),h,f,d),this._v(i,o,n,0,0,-1,a+(i-e),o,f,p)),this._q(u+d<c+p)}cube(t,e,n,i,s,o,h,f){let l=e,a=e+1,r=i,u=i+1,c=n,d=n+1,p=h+e,m=f+i;t<4?this.side(t,l,r,a,u,c,d,s,o,p,m,o,o,o,o):t===4?this.top(l,r,a,u,d,s,o,o,o,o,p,m):this.bottom(l,r,a,u,c,s,o*.8,p,m)}cubeAO(t,e,n,i,s,o,h,f,l,a,r){let u=e,c=e+1,d=i,p=i+1,m=n,g=n+1,v=a+e,x=r+i;t<4?this.side(t,u,d,c,p,m,g,s,o,v,x,o,h,f,l):t===4?this.top(u,d,c,p,g,s,o,l,f,h,v,x):this.bottom(u,d,c,p,m,s,o,v,x,o,h,f,l)}bottom(t,e,n,i,s,o,h,f,l,a=h,r=h,u=h,c=h){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,s,e,0,-1,0,f,l,o,a),this._v(n,s,e,0,-1,0,f+(n-t),l,o,r),this._v(n,s,i,0,-1,0,f+(n-t),l+(i-e),o,u),this._v(t,s,i,0,-1,0,f,l+(i-e),o,c),this._q(a+u<r+c)}box(t,e,n,i,s,o,h,f,l,a){let r=l+t,u=a+n;this.top(t,n,i,o,s,h,f,f,f,f,r,u),this.bottom(t,n,i,o,e,h,f*.72,r,u);for(let c=0;c<4;c++){let d=c<2?f*.87:f*.92;this.side(c,t,n,i,o,e,s,h,d*.9,r,u,d*.9,d,d,d*.9)}}boxNoBottom(t,e,n,i,s,o,h,f,l,a){let r=l+t,u=a+n;this.top(t,n,i,o,s,h,f,f,f,f,r,u);for(let c=0;c<4;c++){let d=c<2?f*.87:f*.92;this.side(c,t,n,i,o,e,s,h,d*.9,r,u,d*.9,d,d,d*.9)}}cross(t,e,n,i,s){(this.vCount+8>this._cap||this.iCount+12>this.ix.length)&&this._grow(this.vCount+8,this.iCount+12);let o=.45,h=1,f=s*Math.PI,l=Math.cos(f)*o,a=Math.sin(f)*o;this._v(t-l,e,n-a,0,1,0,0,0,i,.82),this._v(t-l,e+h,n-a,0,1,0,0,.999,i,1),this._v(t+l,e+h,n+a,0,1,0,.999,.999,i,1),this._v(t+l,e,n+a,0,1,0,.999,0,i,.82),this._q(!1),this._v(t+a,e,n-l,0,1,0,0,0,i,.82),this._v(t+a,e+h,n-l,0,1,0,0,.999,i,1),this._v(t-a,e+h,n+l,0,1,0,.999,.999,i,1),this._v(t-a,e,n+l,0,1,0,.999,0,i,.82),this._q(!1)}arrays(){let t=this.vCount,e=this.iCount,n=t>65535?this.ix.slice(0,e):new Uint16Array(this.ix.subarray(0,e));return{p:this.p.slice(0,t*3),nm:this.nm.slice(0,t*3),uv:this.uv.slice(0,t*2),tl:this.tl.slice(0,t),c:this.c.slice(0,t*3),ix:n,bs:[(this.mnx+this.mxx)*.5,(this.mny+this.mxy)*.5,(this.mnz+this.mxz)*.5,.5*Math.hypot(this.mxx-this.mnx,this.mxy-this.mny,this.mxz-this.mnz)]}}static toGeometry(t){let e=new ee;return e.setAttribute("position",new At(t.p,3)),e.setAttribute("normal",new At(t.nm,3,!0)),e.setAttribute("uv",new At(t.uv,2)),e.setAttribute("tl",new At(t.tl,1,!1)),e.setAttribute("color",new At(t.c,3,!0)),e.setIndex(new At(t.ix,1)),e.boundingSphere=new Xe(new w(t.bs[0],t.bs[1],t.bs[2]),t.bs[3]),e}build(){return _.toGeometry(this.arrays())}};var Ze=null,zn=0;function Ns(_,t){!_||!t||(typeof _.setQuality=="function"?(t.quality&&_.setQuality(t.quality),(t.floraDensity!=null||t.aoStrength!=null||t.structMaxS!=null||t.voxTreeMaxS!=null)&&_.setQuality(t)):t.voxTreeMaxS!=null&&(_.voxTreeMaxS=t.voxTreeMaxS))}self.onmessage=_=>{let t=_.data;try{if(t.type==="init"){zn=t.gen,Ze=new Bn(t.biome,t.track,t.A,{}),Ns(Ze,t.opts);return}if(t.type==="opts"){t.gen===zn&&Ze&&Ns(Ze,t.opts);return}if(t.type==="job"){if(t.gen!==zn||!Ze){self.postMessage({type:"tile",gen:t.gen,key:t.key,parts:[]});return}let e=Ze.buildTileData(t.ox,t.oz,t.S),n=[];for(let i=0;i<e.length;i++){let s=e[i].a;n.push(s.p.buffer,s.nm.buffer,s.uv.buffer,s.tl.buffer,s.c.buffer,s.ix.buffer)}self.postMessage({type:"tile",gen:zn,key:t.key,ox:t.ox,oz:t.oz,S:t.S,parts:e},n)}}catch(e){self.postMessage({type:"error",msg:String(e&&e.stack||e)})}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
