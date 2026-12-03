(()=>{var ps="169";var bn=0,ms=1;var Ii=1;var Li=100;var Di=204,Ui=205;var Ni=0,Fi=1,ki=2,Sn=3,Oi=4,Bi=5,zi=6,Hi=7,gs=0;var _s=300;var wn=1e3,Fe=1001,Vi=1002,vs=1003;var Ds=1006;var Mi=1008;var xs=1009;var Us=1015;var ys=1023;var En=2300,ni=2301,Un=2302,Gi=2400,Wi=2401,Xi=2402;var Ms=0;var bi="",Xt="srgb",Si="srgb-linear",Ns="display-p3",bs="display-p3-linear",ii="linear",qi="srgb",Yi="rec709",Zi="p3";var we=7680;var $i=519;var Ji=35044;var sn=2e3,Ki=2001,Oe=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}},Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var qo=Math.PI/180,Yo=180/Math.PI;function tn(){let _=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tt[_&255]+Tt[_>>8&255]+Tt[_>>16&255]+Tt[_>>24&255]+"-"+Tt[t&255]+Tt[t>>8&255]+"-"+Tt[t>>16&15|64]+Tt[t>>24&255]+"-"+Tt[e&63|128]+Tt[e>>8&255]+"-"+Tt[e>>16&255]+Tt[e>>24&255]+Tt[n&255]+Tt[n>>8&255]+Tt[n>>16&255]+Tt[n>>24&255]).toLowerCase()}function Dt(_,t,e){return Math.max(t,Math.min(e,_))}function Fs(_,t){return(_%t+t)%t}function Nn(_,t,e){return(1-e)*_+e*t}function We(_,t){switch(t.constructor){case Float32Array:return _;case Uint32Array:return _/4294967295;case Uint16Array:return _/65535;case Uint8Array:return _/255;case Int32Array:return Math.max(_/2147483647,-1);case Int16Array:return Math.max(_/32767,-1);case Int8Array:return Math.max(_/127,-1);default:throw new Error("Invalid component type.")}}function It(_,t){switch(t.constructor){case Float32Array:return _;case Uint32Array:return Math.round(_*4294967295);case Uint16Array:return Math.round(_*65535);case Uint8Array:return Math.round(_*255);case Int32Array:return Math.round(_*2147483647);case Int16Array:return Math.round(_*32767);case Int8Array:return Math.round(_*127);default:throw new Error("Invalid component type.")}}var vt=class _{constructor(t=0,e=0){_.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Dt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},st=class _{constructor(t,e,n,i,s,r,l,u,c){_.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,l,u,c)}set(t,e,n,i,s,r,l,u,c){let a=this.elements;return a[0]=t,a[1]=i,a[2]=l,a[3]=e,a[4]=s,a[5]=u,a[6]=n,a[7]=r,a[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],l=n[3],u=n[6],c=n[1],a=n[4],o=n[7],h=n[2],f=n[5],d=n[8],p=i[0],m=i[3],g=i[6],v=i[1],x=i[4],E=i[7],A=i[2],D=i[5],k=i[8];return s[0]=r*p+l*v+u*A,s[3]=r*m+l*x+u*D,s[6]=r*g+l*E+u*k,s[1]=c*p+a*v+o*A,s[4]=c*m+a*x+o*D,s[7]=c*g+a*E+o*k,s[2]=h*p+f*v+d*A,s[5]=h*m+f*x+d*D,s[8]=h*g+f*E+d*k,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],l=t[5],u=t[6],c=t[7],a=t[8];return e*r*a-e*l*c-n*s*a+n*l*u+i*s*c-i*r*u}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],l=t[5],u=t[6],c=t[7],a=t[8],o=a*r-l*c,h=l*u-a*s,f=c*s-r*u,d=e*o+n*h+i*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/d;return t[0]=o*p,t[1]=(i*c-a*n)*p,t[2]=(l*n-i*r)*p,t[3]=h*p,t[4]=(a*e-i*u)*p,t[5]=(i*s-l*e)*p,t[6]=f*p,t[7]=(n*u-c*e)*p,t[8]=(r*e-n*s)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,l){let u=Math.cos(s),c=Math.sin(s);return this.set(n*u,n*c,-n*(u*r+c*l)+r+t,-i*c,i*u,-i*(-c*r+u*l)+l+e,0,0,1),this}scale(t,e){return this.premultiply(Fn.makeScale(t,e)),this}rotate(t){return this.premultiply(Fn.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fn.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fn=new st;function ks(_){for(let t=_.length-1;t>=0;--t)if(_[t]>=65535)return!0;return!1}function ji(_){return document.createElementNS("http://www.w3.org/1999/xhtml",_)}var Qi=new st().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ts=new st().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Xe={[Si]:{transfer:ii,primaries:Yi,luminanceCoefficients:[.2126,.7152,.0722],toReference:_=>_,fromReference:_=>_},[Xt]:{transfer:qi,primaries:Yi,luminanceCoefficients:[.2126,.7152,.0722],toReference:_=>_.convertSRGBToLinear(),fromReference:_=>_.convertLinearToSRGB()},[bs]:{transfer:ii,primaries:Zi,luminanceCoefficients:[.2289,.6917,.0793],toReference:_=>_.applyMatrix3(ts),fromReference:_=>_.applyMatrix3(Qi)},[Ns]:{transfer:qi,primaries:Zi,luminanceCoefficients:[.2289,.6917,.0793],toReference:_=>_.convertSRGBToLinear().applyMatrix3(ts),fromReference:_=>_.applyMatrix3(Qi).convertLinearToSRGB()}},Os=new Set([Si,bs]),Bt={enabled:!0,_workingColorSpace:Si,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(_){if(!Os.has(_))throw new Error(`Unsupported working color space, "${_}".`);this._workingColorSpace=_},convert:function(_,t,e){if(this.enabled===!1||t===e||!t||!e)return _;let n=Xe[t].toReference,i=Xe[e].fromReference;return i(n(_))},fromWorkingColorSpace:function(_,t){return this.convert(_,this._workingColorSpace,t)},toWorkingColorSpace:function(_,t){return this.convert(_,t,this._workingColorSpace)},getPrimaries:function(_){return Xe[_].primaries},getTransfer:function(_){return _===bi?ii:Xe[_].transfer},getLuminanceCoefficients:function(_,t=this._workingColorSpace){return _.fromArray(Xe[t].luminanceCoefficients)}};function ke(_){return _<.04045?_*.0773993808:Math.pow(_*.9478672986+.0521327014,2.4)}function kn(_){return _<.0031308?_*12.92:1.055*Math.pow(_,.41666)-.055}var Ee,si=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ee===void 0&&(Ee=ji("canvas")),Ee.width=t.width,Ee.height=t.height;let n=Ee.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ee}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ji("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ke(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ke(e[n]/255)*255):e[n]=ke(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Bs=0,ri=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bs++}),this.uuid=tn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,l=i.length;r<l;r++)i[r].isDataTexture?s.push(On(i[r].image)):s.push(On(i[r]))}else s=On(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function On(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap?si.getDataURL(_):_.data?{data:Array.from(_.data),width:_.width,height:_.height,type:_.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zs=0,Be=class _ extends Oe{constructor(t=_.DEFAULT_IMAGE,e=_.DEFAULT_MAPPING,n=Fe,i=Fe,s=Ds,r=Mi,l=ys,u=xs,c=_.DEFAULT_ANISOTROPY,a=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zs++}),this.uuid=tn(),this.name="",this.source=new ri(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=u,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=a,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_s)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case wn:t.x=t.x-Math.floor(t.x);break;case Fe:t.x=t.x<0?0:1;break;case Vi:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case wn:t.y=t.y-Math.floor(t.y);break;case Fe:t.y=t.y<0?0:1;break;case Vi:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=_s;Be.DEFAULT_ANISOTROPY=1;var Je=class _{constructor(t=0,e=0,n=0,i=1){_.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,u=t.elements,c=u[0],a=u[4],o=u[8],h=u[1],f=u[5],d=u[9],p=u[2],m=u[6],g=u[10];if(Math.abs(a-h)<.01&&Math.abs(o-p)<.01&&Math.abs(d-m)<.01){if(Math.abs(a+h)<.1&&Math.abs(o+p)<.1&&Math.abs(d+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,E=(f+1)/2,A=(g+1)/2,D=(a+h)/4,k=(o+p)/4,H=(d+m)/4;return x>E&&x>A?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=D/n,s=k/n):E>A?E<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(E),n=D/i,s=H/i):A<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(A),n=k/s,i=H/s),this.set(n,i,s,e),this}let v=Math.sqrt((m-d)*(m-d)+(o-p)*(o-p)+(h-a)*(h-a));return Math.abs(v)<.001&&(v=1),this.x=(m-d)/v,this.y=(o-p)/v,this.z=(h-a)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var oe=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,l){let u=n[i+0],c=n[i+1],a=n[i+2],o=n[i+3],h=s[r+0],f=s[r+1],d=s[r+2],p=s[r+3];if(l===0){t[e+0]=u,t[e+1]=c,t[e+2]=a,t[e+3]=o;return}if(l===1){t[e+0]=h,t[e+1]=f,t[e+2]=d,t[e+3]=p;return}if(o!==p||u!==h||c!==f||a!==d){let m=1-l,g=u*h+c*f+a*d+o*p,v=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){let A=Math.sqrt(x),D=Math.atan2(A,g*v);m=Math.sin(m*D)/A,l=Math.sin(l*D)/A}let E=l*v;if(u=u*m+h*E,c=c*m+f*E,a=a*m+d*E,o=o*m+p*E,m===1-l){let A=1/Math.sqrt(u*u+c*c+a*a+o*o);u*=A,c*=A,a*=A,o*=A}}t[e]=u,t[e+1]=c,t[e+2]=a,t[e+3]=o}static multiplyQuaternionsFlat(t,e,n,i,s,r){let l=n[i],u=n[i+1],c=n[i+2],a=n[i+3],o=s[r],h=s[r+1],f=s[r+2],d=s[r+3];return t[e]=l*d+a*o+u*f-c*h,t[e+1]=u*d+a*h+c*o-l*f,t[e+2]=c*d+a*f+l*h-u*o,t[e+3]=a*d-l*o-u*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,r=t._order,l=Math.cos,u=Math.sin,c=l(n/2),a=l(i/2),o=l(s/2),h=u(n/2),f=u(i/2),d=u(s/2);switch(r){case"XYZ":this._x=h*a*o+c*f*d,this._y=c*f*o-h*a*d,this._z=c*a*d+h*f*o,this._w=c*a*o-h*f*d;break;case"YXZ":this._x=h*a*o+c*f*d,this._y=c*f*o-h*a*d,this._z=c*a*d-h*f*o,this._w=c*a*o+h*f*d;break;case"ZXY":this._x=h*a*o-c*f*d,this._y=c*f*o+h*a*d,this._z=c*a*d+h*f*o,this._w=c*a*o-h*f*d;break;case"ZYX":this._x=h*a*o-c*f*d,this._y=c*f*o+h*a*d,this._z=c*a*d-h*f*o,this._w=c*a*o+h*f*d;break;case"YZX":this._x=h*a*o+c*f*d,this._y=c*f*o+h*a*d,this._z=c*a*d-h*f*o,this._w=c*a*o-h*f*d;break;case"XZY":this._x=h*a*o-c*f*d,this._y=c*f*o-h*a*d,this._z=c*a*d+h*f*o,this._w=c*a*o+h*f*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],l=e[5],u=e[9],c=e[2],a=e[6],o=e[10],h=n+l+o;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(a-u)*f,this._y=(s-c)*f,this._z=(r-i)*f}else if(n>l&&n>o){let f=2*Math.sqrt(1+n-l-o);this._w=(a-u)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(s+c)/f}else if(l>o){let f=2*Math.sqrt(1+l-n-o);this._w=(s-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(u+a)/f}else{let f=2*Math.sqrt(1+o-n-l);this._w=(r-i)/f,this._x=(s+c)/f,this._y=(u+a)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Dt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,r=t._w,l=e._x,u=e._y,c=e._z,a=e._w;return this._x=n*a+r*l+i*c-s*u,this._y=i*a+r*u+s*l-n*c,this._z=s*a+r*c+n*u-i*l,this._w=r*a-n*l-i*u-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,r=this._w,l=r*t._w+n*t._x+i*t._y+s*t._z;if(l<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,l=-l):this.copy(t),l>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let u=1-l*l;if(u<=Number.EPSILON){let f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}let c=Math.sqrt(u),a=Math.atan2(c,l),o=Math.sin((1-e)*a)/c,h=Math.sin(e*a)/c;return this._w=r*o+this._w*h,this._x=n*o+this._x*h,this._y=i*o+this._y*h,this._z=s*o+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},S=class _{constructor(t=0,e=0,n=0){_.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(es.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(es.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,r=t.y,l=t.z,u=t.w,c=2*(r*i-l*n),a=2*(l*e-s*i),o=2*(s*n-r*e);return this.x=e+u*c+r*o-l*a,this.y=n+u*a+l*c-s*o,this.z=i+u*o+s*a-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,r=e.x,l=e.y,u=e.z;return this.x=i*u-s*l,this.y=s*r-n*u,this.z=n*l-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bn.copy(this).projectOnVector(t),this.sub(Bn)}reflect(t){return this.sub(Bn.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Dt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bn=new S,es=new oe,ge=class{constructor(t=new S(1/0,1/0,1/0),e=new S(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(zt.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(zt.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=zt.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,l=s.count;r<l;r++)t.isMesh===!0?t.getVertexPosition(r,zt):zt.fromBufferAttribute(s,r),zt.applyMatrix4(t.matrixWorld),this.expandByPoint(zt);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rn.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rn.copy(n.boundingBox)),rn.applyMatrix4(t.matrixWorld),this.union(rn)}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,zt),zt.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qe),an.subVectors(this.max,qe),Te.subVectors(t.a,qe),Ae.subVectors(t.b,qe),Re.subVectors(t.c,qe),ne.subVectors(Ae,Te),ie.subVectors(Re,Ae),ue.subVectors(Te,Re);let e=[0,-ne.z,ne.y,0,-ie.z,ie.y,0,-ue.z,ue.y,ne.z,0,-ne.x,ie.z,0,-ie.x,ue.z,0,-ue.x,-ne.y,ne.x,0,-ie.y,ie.x,0,-ue.y,ue.x,0];return!zn(e,Te,Ae,Re,an)||(e=[1,0,0,0,1,0,0,0,1],!zn(e,Te,Ae,Re,an))?!1:(on.crossVectors(ne,ie),e=[on.x,on.y,on.z],zn(e,Te,Ae,Re,an))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zt).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zt).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($t[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$t[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$t[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$t[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$t[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$t[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$t[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$t[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($t),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},$t=[new S,new S,new S,new S,new S,new S,new S,new S],zt=new S,rn=new ge,Te=new S,Ae=new S,Re=new S,ne=new S,ie=new S,ue=new S,qe=new S,an=new S,on=new S,fe=new S;function zn(_,t,e,n,i){for(let s=0,r=_.length-3;s<=r;s+=3){fe.fromArray(_,s);let l=i.x*Math.abs(fe.x)+i.y*Math.abs(fe.y)+i.z*Math.abs(fe.z),u=t.dot(fe),c=e.dot(fe),a=n.dot(fe);if(Math.max(-Math.max(u,c,a),Math.min(u,c,a))>l)return!1}return!0}var Hs=new ge,Ye=new S,Hn=new S,ze=class{constructor(t=new S,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hs.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ye.subVectors(t,this.center);let e=Ye.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ye,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Hn.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ye.copy(t.center).add(Hn)),this.expandByPoint(Ye.copy(t.center).sub(Hn))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Jt=new S,Vn=new S,ln=new S,se=new S,Gn=new S,cn=new S,Wn=new S,ai=class{constructor(t=new S,e=new S(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jt)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jt.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jt.copy(this.origin).addScaledVector(this.direction,e),Jt.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Vn.copy(t).add(e).multiplyScalar(.5),ln.copy(e).sub(t).normalize(),se.copy(this.origin).sub(Vn);let s=t.distanceTo(e)*.5,r=-this.direction.dot(ln),l=se.dot(this.direction),u=-se.dot(ln),c=se.lengthSq(),a=Math.abs(1-r*r),o,h,f,d;if(a>0)if(o=r*u-l,h=r*l-u,d=s*a,o>=0)if(h>=-d)if(h<=d){let p=1/a;o*=p,h*=p,f=o*(o+r*h+2*l)+h*(r*o+h+2*u)+c}else h=s,o=Math.max(0,-(r*h+l)),f=-o*o+h*(h+2*u)+c;else h=-s,o=Math.max(0,-(r*h+l)),f=-o*o+h*(h+2*u)+c;else h<=-d?(o=Math.max(0,-(-r*s+l)),h=o>0?-s:Math.min(Math.max(-s,-u),s),f=-o*o+h*(h+2*u)+c):h<=d?(o=0,h=Math.min(Math.max(-s,-u),s),f=h*(h+2*u)+c):(o=Math.max(0,-(r*s+l)),h=o>0?s:Math.min(Math.max(-s,-u),s),f=-o*o+h*(h+2*u)+c);else h=r>0?-s:s,o=Math.max(0,-(r*h+l)),f=-o*o+h*(h+2*u)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,o),i&&i.copy(Vn).addScaledVector(ln,h),f}intersectSphere(t,e){Jt.subVectors(t.center,this.origin);let n=Jt.dot(this.direction),i=Jt.dot(Jt)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),l=n-r,u=n+r;return u<0?null:l<0?this.at(u,e):this.at(l,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,r,l,u,c=1/this.direction.x,a=1/this.direction.y,o=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,i=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,i=(t.min.x-h.x)*c),a>=0?(s=(t.min.y-h.y)*a,r=(t.max.y-h.y)*a):(s=(t.max.y-h.y)*a,r=(t.min.y-h.y)*a),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),o>=0?(l=(t.min.z-h.z)*o,u=(t.max.z-h.z)*o):(l=(t.max.z-h.z)*o,u=(t.min.z-h.z)*o),n>u||l>i)||((l>n||n!==n)&&(n=l),(u<i||i!==i)&&(i=u),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Jt)!==null}intersectTriangle(t,e,n,i,s){Gn.subVectors(e,t),cn.subVectors(n,t),Wn.crossVectors(Gn,cn);let r=this.direction.dot(Wn),l;if(r>0){if(i)return null;l=1}else if(r<0)l=-1,r=-r;else return null;se.subVectors(this.origin,t);let u=l*this.direction.dot(cn.crossVectors(se,cn));if(u<0)return null;let c=l*this.direction.dot(Gn.cross(se));if(c<0||u+c>r)return null;let a=-l*se.dot(Wn);return a<0?null:this.at(a/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class _{constructor(t,e,n,i,s,r,l,u,c,a,o,h,f,d,p,m){_.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,r,l,u,c,a,o,h,f,d,p,m)}set(t,e,n,i,s,r,l,u,c,a,o,h,f,d,p,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=s,g[5]=r,g[9]=l,g[13]=u,g[2]=c,g[6]=a,g[10]=o,g[14]=h,g[3]=f,g[7]=d,g[11]=p,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ce.setFromMatrixColumn(t,0).length(),s=1/Ce.setFromMatrixColumn(t,1).length(),r=1/Ce.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,r=Math.cos(n),l=Math.sin(n),u=Math.cos(i),c=Math.sin(i),a=Math.cos(s),o=Math.sin(s);if(t.order==="XYZ"){let h=r*a,f=r*o,d=l*a,p=l*o;e[0]=u*a,e[4]=-u*o,e[8]=c,e[1]=f+d*c,e[5]=h-p*c,e[9]=-l*u,e[2]=p-h*c,e[6]=d+f*c,e[10]=r*u}else if(t.order==="YXZ"){let h=u*a,f=u*o,d=c*a,p=c*o;e[0]=h+p*l,e[4]=d*l-f,e[8]=r*c,e[1]=r*o,e[5]=r*a,e[9]=-l,e[2]=f*l-d,e[6]=p+h*l,e[10]=r*u}else if(t.order==="ZXY"){let h=u*a,f=u*o,d=c*a,p=c*o;e[0]=h-p*l,e[4]=-r*o,e[8]=d+f*l,e[1]=f+d*l,e[5]=r*a,e[9]=p-h*l,e[2]=-r*c,e[6]=l,e[10]=r*u}else if(t.order==="ZYX"){let h=r*a,f=r*o,d=l*a,p=l*o;e[0]=u*a,e[4]=d*c-f,e[8]=h*c+p,e[1]=u*o,e[5]=p*c+h,e[9]=f*c-d,e[2]=-c,e[6]=l*u,e[10]=r*u}else if(t.order==="YZX"){let h=r*u,f=r*c,d=l*u,p=l*c;e[0]=u*a,e[4]=p-h*o,e[8]=d*o+f,e[1]=o,e[5]=r*a,e[9]=-l*a,e[2]=-c*a,e[6]=f*o+d,e[10]=h-p*o}else if(t.order==="XZY"){let h=r*u,f=r*c,d=l*u,p=l*c;e[0]=u*a,e[4]=-o,e[8]=c*a,e[1]=h*o+p,e[5]=r*a,e[9]=f*o-d,e[2]=d*o-f,e[6]=l*a,e[10]=p*o+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vs,t,Gs)}lookAt(t,e,n){let i=this.elements;return Ft.subVectors(t,e),Ft.lengthSq()===0&&(Ft.z=1),Ft.normalize(),re.crossVectors(n,Ft),re.lengthSq()===0&&(Math.abs(n.z)===1?Ft.x+=1e-4:Ft.z+=1e-4,Ft.normalize(),re.crossVectors(n,Ft)),re.normalize(),hn.crossVectors(Ft,re),i[0]=re.x,i[4]=hn.x,i[8]=Ft.x,i[1]=re.y,i[5]=hn.y,i[9]=Ft.y,i[2]=re.z,i[6]=hn.z,i[10]=Ft.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],l=n[4],u=n[8],c=n[12],a=n[1],o=n[5],h=n[9],f=n[13],d=n[2],p=n[6],m=n[10],g=n[14],v=n[3],x=n[7],E=n[11],A=n[15],D=i[0],k=i[4],H=i[8],Q=i[12],tt=i[1],rt=i[5],gt=i[9],ft=i[13],St=i[2],dt=i[6],Mt=i[10],wt=i[14],at=i[3],Rt=i[7],Et=i[11],Nt=i[15];return s[0]=r*D+l*tt+u*St+c*at,s[4]=r*k+l*rt+u*dt+c*Rt,s[8]=r*H+l*gt+u*Mt+c*Et,s[12]=r*Q+l*ft+u*wt+c*Nt,s[1]=a*D+o*tt+h*St+f*at,s[5]=a*k+o*rt+h*dt+f*Rt,s[9]=a*H+o*gt+h*Mt+f*Et,s[13]=a*Q+o*ft+h*wt+f*Nt,s[2]=d*D+p*tt+m*St+g*at,s[6]=d*k+p*rt+m*dt+g*Rt,s[10]=d*H+p*gt+m*Mt+g*Et,s[14]=d*Q+p*ft+m*wt+g*Nt,s[3]=v*D+x*tt+E*St+A*at,s[7]=v*k+x*rt+E*dt+A*Rt,s[11]=v*H+x*gt+E*Mt+A*Et,s[15]=v*Q+x*ft+E*wt+A*Nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],l=t[5],u=t[9],c=t[13],a=t[2],o=t[6],h=t[10],f=t[14],d=t[3],p=t[7],m=t[11],g=t[15];return d*(+s*u*o-i*c*o-s*l*h+n*c*h+i*l*f-n*u*f)+p*(+e*u*f-e*c*h+s*r*h-i*r*f+i*c*a-s*u*a)+m*(+e*c*o-e*l*f-s*r*o+n*r*f+s*l*a-n*c*a)+g*(-i*l*a-e*u*o+e*l*h+i*r*o-n*r*h+n*u*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],l=t[5],u=t[6],c=t[7],a=t[8],o=t[9],h=t[10],f=t[11],d=t[12],p=t[13],m=t[14],g=t[15],v=o*m*c-p*h*c+p*u*f-l*m*f-o*u*g+l*h*g,x=d*h*c-a*m*c-d*u*f+r*m*f+a*u*g-r*h*g,E=a*p*c-d*o*c+d*l*f-r*p*f-a*l*g+r*o*g,A=d*o*u-a*p*u-d*l*h+r*p*h+a*l*m-r*o*m,D=e*v+n*x+i*E+s*A;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/D;return t[0]=v*k,t[1]=(p*h*s-o*m*s-p*i*f+n*m*f+o*i*g-n*h*g)*k,t[2]=(l*m*s-p*u*s+p*i*c-n*m*c-l*i*g+n*u*g)*k,t[3]=(o*u*s-l*h*s-o*i*c+n*h*c+l*i*f-n*u*f)*k,t[4]=x*k,t[5]=(a*m*s-d*h*s+d*i*f-e*m*f-a*i*g+e*h*g)*k,t[6]=(d*u*s-r*m*s-d*i*c+e*m*c+r*i*g-e*u*g)*k,t[7]=(r*h*s-a*u*s+a*i*c-e*h*c-r*i*f+e*u*f)*k,t[8]=E*k,t[9]=(d*o*s-a*p*s-d*n*f+e*p*f+a*n*g-e*o*g)*k,t[10]=(r*p*s-d*l*s+d*n*c-e*p*c-r*n*g+e*l*g)*k,t[11]=(a*l*s-r*o*s-a*n*c+e*o*c+r*n*f-e*l*f)*k,t[12]=A*k,t[13]=(a*p*i-d*o*i+d*n*h-e*p*h-a*n*m+e*o*m)*k,t[14]=(d*l*i-r*p*i-d*n*u+e*p*u+r*n*m-e*l*m)*k,t[15]=(r*o*i-a*l*i+a*n*u-e*o*u-r*n*h+e*l*h)*k,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,r=t.x,l=t.y,u=t.z,c=s*r,a=s*l;return this.set(c*r+n,c*l-i*u,c*u+i*l,0,c*l+i*u,a*l+n,a*u-i*r,0,c*u-i*l,a*u+i*r,s*u*u+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,r=e._y,l=e._z,u=e._w,c=s+s,a=r+r,o=l+l,h=s*c,f=s*a,d=s*o,p=r*a,m=r*o,g=l*o,v=u*c,x=u*a,E=u*o,A=n.x,D=n.y,k=n.z;return i[0]=(1-(p+g))*A,i[1]=(f+E)*A,i[2]=(d-x)*A,i[3]=0,i[4]=(f-E)*D,i[5]=(1-(h+g))*D,i[6]=(m+v)*D,i[7]=0,i[8]=(d+x)*k,i[9]=(m-v)*k,i[10]=(1-(h+p))*k,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Ce.set(i[0],i[1],i[2]).length(),r=Ce.set(i[4],i[5],i[6]).length(),l=Ce.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],Ht.copy(this);let c=1/s,a=1/r,o=1/l;return Ht.elements[0]*=c,Ht.elements[1]*=c,Ht.elements[2]*=c,Ht.elements[4]*=a,Ht.elements[5]*=a,Ht.elements[6]*=a,Ht.elements[8]*=o,Ht.elements[9]*=o,Ht.elements[10]*=o,e.setFromRotationMatrix(Ht),n.x=s,n.y=r,n.z=l,this}makePerspective(t,e,n,i,s,r,l=sn){let u=this.elements,c=2*s/(e-t),a=2*s/(n-i),o=(e+t)/(e-t),h=(n+i)/(n-i),f,d;if(l===sn)f=-(r+s)/(r-s),d=-2*r*s/(r-s);else if(l===Ki)f=-r/(r-s),d=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=c,u[4]=0,u[8]=o,u[12]=0,u[1]=0,u[5]=a,u[9]=h,u[13]=0,u[2]=0,u[6]=0,u[10]=f,u[14]=d,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,i,s,r,l=sn){let u=this.elements,c=1/(e-t),a=1/(n-i),o=1/(r-s),h=(e+t)*c,f=(n+i)*a,d,p;if(l===sn)d=(r+s)*o,p=-2*o;else if(l===Ki)d=s*o,p=-1*o;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=2*c,u[4]=0,u[8]=0,u[12]=-h,u[1]=0,u[5]=2*a,u[9]=0,u[13]=-f,u[2]=0,u[6]=0,u[10]=p,u[14]=-d,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ce=new S,Ht=new qt,Vs=new S(0,0,0),Gs=new S(1,1,1),re=new S,hn=new S,Ft=new S,ns=new qt,is=new oe,_e=class _{constructor(t=0,e=0,n=0,i=_.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],l=i[8],u=i[1],c=i[5],a=i[9],o=i[2],h=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-a,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Dt(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(l,f),this._z=Math.atan2(u,c)):(this._y=Math.atan2(-o,s),this._z=0);break;case"ZXY":this._x=Math.asin(Dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-o,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(u,s));break;case"ZYX":this._y=Math.asin(-Dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(u,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-a,c),this._y=Math.atan2(-o,s)):(this._x=0,this._y=Math.atan2(l,f));break;case"XZY":this._z=Math.asin(-Dt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-a,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ns.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ns,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return is.setFromEuler(this),this.setFromQuaternion(is,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_e.DEFAULT_ORDER="XYZ";var oi=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ws=0,ss=new S,Pe=new oe,Kt=new qt,un=new S,Ze=new S,Xs=new S,qs=new oe,rs=new S(1,0,0),as=new S(0,1,0),os=new S(0,0,1),ls={type:"added"},Ys={type:"removed"},Ie={type:"childadded",child:null},Xn={type:"childremoved",child:null},le=class _ extends Oe{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ws++}),this.uuid=tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_.DEFAULT_UP.clone();let t=new S,e=new _e,n=new oe,i=new S(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new qt},normalMatrix:{value:new st}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=_.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Pe.setFromAxisAngle(t,e),this.quaternion.multiply(Pe),this}rotateOnWorldAxis(t,e){return Pe.setFromAxisAngle(t,e),this.quaternion.premultiply(Pe),this}rotateX(t){return this.rotateOnAxis(rs,t)}rotateY(t){return this.rotateOnAxis(as,t)}rotateZ(t){return this.rotateOnAxis(os,t)}translateOnAxis(t,e){return ss.copy(t).applyQuaternion(this.quaternion),this.position.add(ss.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rs,t)}translateY(t){return this.translateOnAxis(as,t)}translateZ(t){return this.translateOnAxis(os,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kt.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?un.copy(t):un.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ze.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kt.lookAt(Ze,un,this.up):Kt.lookAt(un,Ze,this.up),this.quaternion.setFromRotationMatrix(Kt),i&&(Kt.extractRotation(i.matrixWorld),Pe.setFromRotationMatrix(Kt),this.quaternion.premultiply(Pe.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ls),Ie.child=t,this.dispatchEvent(Ie),Ie.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ys),Xn.child=t,this.dispatchEvent(Xn),Xn.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kt.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kt.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kt),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ls),Ie.child=t,this.dispatchEvent(Ie),Ie.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ze,t,Xs),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ze,qs,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(l,u){return l[u.uuid]===void 0&&(l[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let u=l.shapes;if(Array.isArray(u))for(let c=0,a=u.length;c<a;c++){let o=u[c];s(t.shapes,o)}else s(t.shapes,u)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let u=0,c=this.material.length;u<c;u++)l.push(s(t.materials,this.material[u]));i.material=l}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let l=0;l<this.children.length;l++)i.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let l=0;l<this.animations.length;l++){let u=this.animations[l];i.animations.push(s(t.animations,u))}}if(e){let l=r(t.geometries),u=r(t.materials),c=r(t.textures),a=r(t.images),o=r(t.shapes),h=r(t.skeletons),f=r(t.animations),d=r(t.nodes);l.length>0&&(n.geometries=l),u.length>0&&(n.materials=u),c.length>0&&(n.textures=c),a.length>0&&(n.images=a),o.length>0&&(n.shapes=o),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=i,n;function r(l){let u=[];for(let c in l){let a=l[c];delete a.metadata,u.push(a)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};le.DEFAULT_UP=new S(0,1,0);le.DEFAULT_MATRIX_AUTO_UPDATE=!0;le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Vt=new S,jt=new S,qn=new S,Qt=new S,Le=new S,De=new S,cs=new S,Yn=new S,Zn=new S,$n=new S,Jn=new Je,Kn=new Je,jn=new Je,me=class _{constructor(t=new S,e=new S,n=new S){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Vt.subVectors(t,e),i.cross(Vt);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){Vt.subVectors(i,e),jt.subVectors(n,e),qn.subVectors(t,e);let r=Vt.dot(Vt),l=Vt.dot(jt),u=Vt.dot(qn),c=jt.dot(jt),a=jt.dot(qn),o=r*c-l*l;if(o===0)return s.set(0,0,0),null;let h=1/o,f=(c*u-l*a)*h,d=(r*a-l*u)*h;return s.set(1-f-d,d,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Qt)===null?!1:Qt.x>=0&&Qt.y>=0&&Qt.x+Qt.y<=1}static getInterpolation(t,e,n,i,s,r,l,u){return this.getBarycoord(t,e,n,i,Qt)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(s,Qt.x),u.addScaledVector(r,Qt.y),u.addScaledVector(l,Qt.z),u)}static getInterpolatedAttribute(t,e,n,i,s,r){return Jn.setScalar(0),Kn.setScalar(0),jn.setScalar(0),Jn.fromBufferAttribute(t,e),Kn.fromBufferAttribute(t,n),jn.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Jn,s.x),r.addScaledVector(Kn,s.y),r.addScaledVector(jn,s.z),r}static isFrontFacing(t,e,n,i){return Vt.subVectors(n,e),jt.subVectors(t,e),Vt.cross(jt).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vt.subVectors(this.c,this.b),jt.subVectors(this.a,this.b),Vt.cross(jt).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return _.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return _.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,l;Le.subVectors(i,n),De.subVectors(s,n),Yn.subVectors(t,n);let u=Le.dot(Yn),c=De.dot(Yn);if(u<=0&&c<=0)return e.copy(n);Zn.subVectors(t,i);let a=Le.dot(Zn),o=De.dot(Zn);if(a>=0&&o<=a)return e.copy(i);let h=u*o-a*c;if(h<=0&&u>=0&&a<=0)return r=u/(u-a),e.copy(n).addScaledVector(Le,r);$n.subVectors(t,s);let f=Le.dot($n),d=De.dot($n);if(d>=0&&f<=d)return e.copy(s);let p=f*c-u*d;if(p<=0&&c>=0&&d<=0)return l=c/(c-d),e.copy(n).addScaledVector(De,l);let m=a*d-f*o;if(m<=0&&o-a>=0&&f-d>=0)return cs.subVectors(s,i),l=(o-a)/(o-a+(f-d)),e.copy(i).addScaledVector(cs,l);let g=1/(m+p+h);return r=p*g,l=h*g,e.copy(n).addScaledVector(Le,r).addScaledVector(De,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ss={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ae={h:0,s:0,l:0},fn={h:0,s:0,l:0};function Qn(_,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?_+(t-_)*6*e:e<1/2?t:e<2/3?_+(t-_)*6*(2/3-e):_}var ct=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Bt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Bt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Bt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Bt.workingColorSpace){if(t=Fs(t,1),e=Dt(e,0,1),n=Dt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Qn(r,s,t+1/3),this.g=Qn(r,s,t),this.b=Qn(r,s,t-1/3)}return Bt.toWorkingColorSpace(this,i),this}setStyle(t,e=Xt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],l=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xt){let n=Ss[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ke(t.r),this.g=ke(t.g),this.b=ke(t.b),this}copyLinearToSRGB(t){return this.r=kn(t.r),this.g=kn(t.g),this.b=kn(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xt){return Bt.fromWorkingColorSpace(At.copy(this),t),Math.round(Dt(At.r*255,0,255))*65536+Math.round(Dt(At.g*255,0,255))*256+Math.round(Dt(At.b*255,0,255))}getHexString(t=Xt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Bt.workingColorSpace){Bt.fromWorkingColorSpace(At.copy(this),e);let n=At.r,i=At.g,s=At.b,r=Math.max(n,i,s),l=Math.min(n,i,s),u,c,a=(l+r)/2;if(l===r)u=0,c=0;else{let o=r-l;switch(c=a<=.5?o/(r+l):o/(2-r-l),r){case n:u=(i-s)/o+(i<s?6:0);break;case i:u=(s-n)/o+2;break;case s:u=(n-i)/o+4;break}u/=6}return t.h=u,t.s=c,t.l=a,t}getRGB(t,e=Bt.workingColorSpace){return Bt.fromWorkingColorSpace(At.copy(this),e),t.r=At.r,t.g=At.g,t.b=At.b,t}getStyle(t=Xt){Bt.fromWorkingColorSpace(At.copy(this),t);let e=At.r,n=At.g,i=At.b;return t!==Xt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ae),this.setHSL(ae.h+t,ae.s+e,ae.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ae),t.getHSL(fn);let n=Nn(ae.h,fn.h,e),i=Nn(ae.s,fn.s,e),s=Nn(ae.l,fn.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},At=new ct;ct.NAMES=Ss;var Zs=0,Ke=class extends Oe{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zs++}),this.uuid=tn(),this.name="",this.type="Material",this.blending=Ii,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Di,this.blendDst=Ui,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=Sn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$i,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=we,this.stencilZFail=we,this.stencilZPass=we,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ii&&(n.blending=this.blending),this.side!==bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Di&&(n.blendSrc=this.blendSrc),this.blendDst!==Ui&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Sn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$i&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==we&&(n.stencilFail=this.stencilFail),this.stencilZFail!==we&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==we&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let l in s){let u=s[l];delete u.metadata,r.push(u)}return r}if(e){let s=i(t.textures),r=i(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},li=class extends Ke{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _e,this.combine=gs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var yt=new S,dn=new vt,xt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ji,this.updateRanges=[],this.gpuType=Us,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix3(t),this.setXY(e,dn.x,dn.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)yt.fromBufferAttribute(this,e),yt.applyMatrix3(t),this.setXYZ(e,yt.x,yt.y,yt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)yt.fromBufferAttribute(this,e),yt.applyMatrix4(t),this.setXYZ(e,yt.x,yt.y,yt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)yt.fromBufferAttribute(this,e),yt.applyNormalMatrix(t),this.setXYZ(e,yt.x,yt.y,yt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)yt.fromBufferAttribute(this,e),yt.transformDirection(t),this.setXYZ(e,yt.x,yt.y,yt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=We(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=It(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=We(e,this.array)),e}setX(t,e){return this.normalized&&(e=It(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=We(e,this.array)),e}setY(t,e){return this.normalized&&(e=It(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=We(e,this.array)),e}setZ(t,e){return this.normalized&&(e=It(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=We(e,this.array)),e}setW(t,e){return this.normalized&&(e=It(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=It(e,this.array),n=It(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=It(e,this.array),n=It(n,this.array),i=It(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=It(e,this.array),n=It(n,this.array),i=It(i,this.array),s=It(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ji&&(t.usage=this.usage),t}};var ci=class extends xt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var hi=class extends xt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Yt=class extends xt{constructor(t,e,n){super(new Float32Array(t),e,n)}},$s=0,Ot=new qt,ti=new le,Ue=new S,kt=new ge,$e=new ge,bt=new S,te=class _ extends Oe{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$s++}),this.uuid=tn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ks(t)?hi:ci)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new st().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ot.makeRotationFromQuaternion(t),this.applyMatrix4(Ot),this}rotateX(t){return Ot.makeRotationX(t),this.applyMatrix4(Ot),this}rotateY(t){return Ot.makeRotationY(t),this.applyMatrix4(Ot),this}rotateZ(t){return Ot.makeRotationZ(t),this.applyMatrix4(Ot),this}translate(t,e,n){return Ot.makeTranslation(t,e,n),this.applyMatrix4(Ot),this}scale(t,e,n){return Ot.makeScale(t,e,n),this.applyMatrix4(Ot),this}lookAt(t){return ti.lookAt(t),ti.updateMatrix(),this.applyMatrix4(ti.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ue).negate(),this.translate(Ue.x,Ue.y,Ue.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Yt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ge);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new S(-1/0,-1/0,-1/0),new S(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];kt.setFromBufferAttribute(s),this.morphTargetsRelative?(bt.addVectors(this.boundingBox.min,kt.min),this.boundingBox.expandByPoint(bt),bt.addVectors(this.boundingBox.max,kt.max),this.boundingBox.expandByPoint(bt)):(this.boundingBox.expandByPoint(kt.min),this.boundingBox.expandByPoint(kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ze);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new S,1/0);return}if(t){let n=this.boundingSphere.center;if(kt.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let l=e[s];$e.setFromBufferAttribute(l),this.morphTargetsRelative?(bt.addVectors(kt.min,$e.min),kt.expandByPoint(bt),bt.addVectors(kt.max,$e.max),kt.expandByPoint(bt)):(kt.expandByPoint($e.min),kt.expandByPoint($e.max))}kt.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)bt.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(bt));if(e)for(let s=0,r=e.length;s<r;s++){let l=e[s],u=this.morphTargetsRelative;for(let c=0,a=l.count;c<a;c++)bt.fromBufferAttribute(l,c),u&&(Ue.fromBufferAttribute(t,c),bt.add(Ue)),i=Math.max(i,n.distanceToSquared(bt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xt(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),l=[],u=[];for(let H=0;H<n.count;H++)l[H]=new S,u[H]=new S;let c=new S,a=new S,o=new S,h=new vt,f=new vt,d=new vt,p=new S,m=new S;function g(H,Q,tt){c.fromBufferAttribute(n,H),a.fromBufferAttribute(n,Q),o.fromBufferAttribute(n,tt),h.fromBufferAttribute(s,H),f.fromBufferAttribute(s,Q),d.fromBufferAttribute(s,tt),a.sub(c),o.sub(c),f.sub(h),d.sub(h);let rt=1/(f.x*d.y-d.x*f.y);isFinite(rt)&&(p.copy(a).multiplyScalar(d.y).addScaledVector(o,-f.y).multiplyScalar(rt),m.copy(o).multiplyScalar(f.x).addScaledVector(a,-d.x).multiplyScalar(rt),l[H].add(p),l[Q].add(p),l[tt].add(p),u[H].add(m),u[Q].add(m),u[tt].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let H=0,Q=v.length;H<Q;++H){let tt=v[H],rt=tt.start,gt=tt.count;for(let ft=rt,St=rt+gt;ft<St;ft+=3)g(t.getX(ft+0),t.getX(ft+1),t.getX(ft+2))}let x=new S,E=new S,A=new S,D=new S;function k(H){A.fromBufferAttribute(i,H),D.copy(A);let Q=l[H];x.copy(Q),x.sub(A.multiplyScalar(A.dot(Q))).normalize(),E.crossVectors(D,Q);let rt=E.dot(u[H])<0?-1:1;r.setXYZW(H,x.x,x.y,x.z,rt)}for(let H=0,Q=v.length;H<Q;++H){let tt=v[H],rt=tt.start,gt=tt.count;for(let ft=rt,St=rt+gt;ft<St;ft+=3)k(t.getX(ft+0)),k(t.getX(ft+1)),k(t.getX(ft+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let i=new S,s=new S,r=new S,l=new S,u=new S,c=new S,a=new S,o=new S;if(t)for(let h=0,f=t.count;h<f;h+=3){let d=t.getX(h+0),p=t.getX(h+1),m=t.getX(h+2);i.fromBufferAttribute(e,d),s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),a.subVectors(r,s),o.subVectors(i,s),a.cross(o),l.fromBufferAttribute(n,d),u.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),l.add(a),u.add(a),c.add(a),n.setXYZ(d,l.x,l.y,l.z),n.setXYZ(p,u.x,u.y,u.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)i.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),a.subVectors(r,s),o.subVectors(i,s),a.cross(o),n.setXYZ(h+0,a.x,a.y,a.z),n.setXYZ(h+1,a.x,a.y,a.z),n.setXYZ(h+2,a.x,a.y,a.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bt.fromBufferAttribute(t,e),bt.normalize(),t.setXYZ(e,bt.x,bt.y,bt.z)}toNonIndexed(){function t(l,u){let c=l.array,a=l.itemSize,o=l.normalized,h=new c.constructor(u.length*a),f=0,d=0;for(let p=0,m=u.length;p<m;p++){l.isInterleavedBufferAttribute?f=u[p]*l.data.stride+l.offset:f=u[p]*a;for(let g=0;g<a;g++)h[d++]=c[f++]}return new xt(h,a,o)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new _,n=this.index.array,i=this.attributes;for(let l in i){let u=i[l],c=t(u,n);e.setAttribute(l,c)}let s=this.morphAttributes;for(let l in s){let u=[],c=s[l];for(let a=0,o=c.length;a<o;a++){let h=c[a],f=t(h,n);u.push(f)}e.morphAttributes[l]=u}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let l=0,u=r.length;l<u;l++){let c=r[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let u=this.parameters;for(let c in u)u[c]!==void 0&&(t[c]=u[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let u in n){let c=n[u];t.data.attributes[u]=c.toJSON(t.data)}let i={},s=!1;for(let u in this.morphAttributes){let c=this.morphAttributes[u],a=[];for(let o=0,h=c.length;o<h;o++){let f=c[o];a.push(f.toJSON(t.data))}a.length>0&&(i[u]=a,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let c in i){let a=i[c];this.setAttribute(c,a.clone(e))}let s=t.morphAttributes;for(let c in s){let a=[],o=s[c];for(let h=0,f=o.length;h<f;h++)a.push(o[h].clone(e));this.morphAttributes[c]=a}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let c=0,a=r.length;c<a;c++){let o=r[c];this.addGroup(o.start,o.count,o.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},hs=new qt,de=new ai,pn=new ze,us=new S,mn=new S,gn=new S,_n=new S,ei=new S,vn=new S,fs=new S,xn=new S,ce=class extends le{constructor(t=new te,e=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let l=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let l=this.morphTargetInfluences;if(s&&l){vn.set(0,0,0);for(let u=0,c=s.length;u<c;u++){let a=l[u],o=s[u];a!==0&&(ei.fromBufferAttribute(o,t),r?vn.addScaledVector(ei,a):vn.addScaledVector(ei.sub(e),a))}e.add(vn)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pn.copy(n.boundingSphere),pn.applyMatrix4(s),de.copy(t.ray).recast(t.near),!(pn.containsPoint(de.origin)===!1&&(de.intersectSphere(pn,us)===null||de.origin.distanceToSquared(us)>(t.far-t.near)**2))&&(hs.copy(s).invert(),de.copy(t.ray).applyMatrix4(hs),!(n.boundingBox!==null&&de.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,de)))}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,l=s.index,u=s.attributes.position,c=s.attributes.uv,a=s.attributes.uv1,o=s.attributes.normal,h=s.groups,f=s.drawRange;if(l!==null)if(Array.isArray(r))for(let d=0,p=h.length;d<p;d++){let m=h[d],g=r[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let E=v,A=x;E<A;E+=3){let D=l.getX(E),k=l.getX(E+1),H=l.getX(E+2);i=yn(this,g,t,n,c,a,o,D,k,H),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let d=Math.max(0,f.start),p=Math.min(l.count,f.start+f.count);for(let m=d,g=p;m<g;m+=3){let v=l.getX(m),x=l.getX(m+1),E=l.getX(m+2);i=yn(this,r,t,n,c,a,o,v,x,E),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(u!==void 0)if(Array.isArray(r))for(let d=0,p=h.length;d<p;d++){let m=h[d],g=r[m.materialIndex],v=Math.max(m.start,f.start),x=Math.min(u.count,Math.min(m.start+m.count,f.start+f.count));for(let E=v,A=x;E<A;E+=3){let D=E,k=E+1,H=E+2;i=yn(this,g,t,n,c,a,o,D,k,H),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let d=Math.max(0,f.start),p=Math.min(u.count,f.start+f.count);for(let m=d,g=p;m<g;m+=3){let v=m,x=m+1,E=m+2;i=yn(this,r,t,n,c,a,o,v,x,E),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Js(_,t,e,n,i,s,r,l){let u;if(t.side===ms?u=n.intersectTriangle(r,s,i,!0,l):u=n.intersectTriangle(i,s,r,t.side===bn,l),u===null)return null;xn.copy(l),xn.applyMatrix4(_.matrixWorld);let c=e.ray.origin.distanceTo(xn);return c<e.near||c>e.far?null:{distance:c,point:xn.clone(),object:_}}function yn(_,t,e,n,i,s,r,l,u,c){_.getVertexPosition(l,mn),_.getVertexPosition(u,gn),_.getVertexPosition(c,_n);let a=Js(_,t,e,n,mn,gn,_n,fs);if(a){let o=new S;me.getBarycoord(fs,mn,gn,_n,o),i&&(a.uv=me.getInterpolatedAttribute(i,l,u,c,o,new vt)),s&&(a.uv1=me.getInterpolatedAttribute(s,l,u,c,o,new vt)),r&&(a.normal=me.getInterpolatedAttribute(r,l,u,c,o,new S),a.normal.dot(n.direction)>0&&a.normal.multiplyScalar(-1));let h={a:l,b:u,c,normal:new S,materialIndex:0};me.getNormal(mn,gn,_n,h.normal),a.face=h,a.barycoord=o}return a}function Ks(_){let t={};for(let e in _){t[e]={};for(let n in _[e]){let i=_[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Lt(_){let t={};for(let e=0;e<_.length;e++){let n=Ks(_[e]);for(let i in n)t[i]=n[i]}return t}var js=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qs=`#ifdef USE_ALPHAHASH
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
#endif`,tr=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,er=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nr=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ir=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sr=`#ifdef USE_AOMAP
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
#endif`,rr=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ar=`#ifdef USE_BATCHING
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
#endif`,or=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lr=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cr=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hr=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ur=`#ifdef USE_IRIDESCENCE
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
#endif`,dr=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gr=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_r=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vr=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xr=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yr=`#if defined( USE_COLOR_ALPHA )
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
} // validated`,br=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sr=`vec3 transformedNormal = objectNormal;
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
#endif`,wr=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Er=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tr=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ar=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rr="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cr=`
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
}`,Pr=`#ifdef USE_ENVMAP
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
#endif`,Ir=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lr=`#ifdef USE_ENVMAP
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
#endif`,Dr=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ur=`#ifdef USE_ENVMAP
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
#endif`,Nr=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fr=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kr=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Or=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Br=`#ifdef USE_GRADIENTMAP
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
}`,zr=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hr=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gr=`uniform bool receiveShadow;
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
#endif`,Wr=`#ifdef USE_ENVMAP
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
#endif`,Xr=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yr=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zr=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$r=`PhysicalMaterial material;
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
#endif`,Jr=`struct PhysicalMaterial {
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
}`,Kr=`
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
#endif`,jr=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qr=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ta=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ea=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,na=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ia=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sa=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ra=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,aa=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,oa=`#if defined( USE_POINTS_UV )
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
#endif`,la=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ca=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ha=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ua=`#if defined( USE_MORPHCOLORS )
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
#endif`,da=`#ifdef USE_MORPHTARGETS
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
#endif`,pa=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ma=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ga=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_a=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,va=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xa=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ya=`#ifdef USE_NORMALMAP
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
#endif`,ba=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sa=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wa=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ea=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ta=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Aa=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ra=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ca=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pa=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ia=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,La=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Da=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ua=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Na=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
}`,ka=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Oa=`#ifdef USE_SKINNING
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
#endif`,Ba=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,za=`#ifdef USE_SKINNING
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
#endif`,Ha=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Va=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ga=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wa=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xa=`#ifdef USE_TRANSMISSION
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
#endif`,qa=`#ifdef USE_TRANSMISSION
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
#endif`,Ya=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Za=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$a=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ja=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ka=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ja=`uniform sampler2D t2D;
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
}`,Qa=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,to=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,no=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,io=`#include <common>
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
}`,so=`#if DEPTH_PACKING == 3200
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
}`,ro=`#define DISTANCE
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
}`,ao=`#define DISTANCE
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
}`,oo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lo=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,co=`uniform float scale;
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
}`,ho=`uniform vec3 diffuse;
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
}`,uo=`#include <common>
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
}`,fo=`uniform vec3 diffuse;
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
}`,po=`#define LAMBERT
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
}`,mo=`#define LAMBERT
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
}`,go=`#define MATCAP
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
}`,_o=`#define MATCAP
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
}`,vo=`#define NORMAL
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
}`,xo=`#define NORMAL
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
}`,yo=`#define PHONG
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
}`,bo=`#define STANDARD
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
}`,So=`#define STANDARD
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
}`,wo=`#define TOON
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
}`,Eo=`#define TOON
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
}`,To=`uniform float size;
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
}`,Ao=`uniform vec3 diffuse;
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
}`,Ro=`#include <common>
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
}`,Co=`uniform vec3 color;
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
}`,Po=`uniform float rotation;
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
}`,Io=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:js,alphahash_pars_fragment:Qs,alphamap_fragment:tr,alphamap_pars_fragment:er,alphatest_fragment:nr,alphatest_pars_fragment:ir,aomap_fragment:sr,aomap_pars_fragment:rr,batching_pars_vertex:ar,batching_vertex:or,begin_vertex:lr,beginnormal_vertex:cr,bsdfs:hr,iridescence_fragment:ur,bumpmap_pars_fragment:fr,clipping_planes_fragment:dr,clipping_planes_pars_fragment:pr,clipping_planes_pars_vertex:mr,clipping_planes_vertex:gr,color_fragment:_r,color_pars_fragment:vr,color_pars_vertex:xr,color_vertex:yr,common:Mr,cube_uv_reflection_fragment:br,defaultnormal_vertex:Sr,displacementmap_pars_vertex:wr,displacementmap_vertex:Er,emissivemap_fragment:Tr,emissivemap_pars_fragment:Ar,colorspace_fragment:Rr,colorspace_pars_fragment:Cr,envmap_fragment:Pr,envmap_common_pars_fragment:Ir,envmap_pars_fragment:Lr,envmap_pars_vertex:Dr,envmap_physical_pars_fragment:Wr,envmap_vertex:Ur,fog_vertex:Nr,fog_pars_vertex:Fr,fog_fragment:kr,fog_pars_fragment:Or,gradientmap_pars_fragment:Br,lightmap_pars_fragment:zr,lights_lambert_fragment:Hr,lights_lambert_pars_fragment:Vr,lights_pars_begin:Gr,lights_toon_fragment:Xr,lights_toon_pars_fragment:qr,lights_phong_fragment:Yr,lights_phong_pars_fragment:Zr,lights_physical_fragment:$r,lights_physical_pars_fragment:Jr,lights_fragment_begin:Kr,lights_fragment_maps:jr,lights_fragment_end:Qr,logdepthbuf_fragment:ta,logdepthbuf_pars_fragment:ea,logdepthbuf_pars_vertex:na,logdepthbuf_vertex:ia,map_fragment:sa,map_pars_fragment:ra,map_particle_fragment:aa,map_particle_pars_fragment:oa,metalnessmap_fragment:la,metalnessmap_pars_fragment:ca,morphinstance_vertex:ha,morphcolor_vertex:ua,morphnormal_vertex:fa,morphtarget_pars_vertex:da,morphtarget_vertex:pa,normal_fragment_begin:ma,normal_fragment_maps:ga,normal_pars_fragment:_a,normal_pars_vertex:va,normal_vertex:xa,normalmap_pars_fragment:ya,clearcoat_normal_fragment_begin:Ma,clearcoat_normal_fragment_maps:ba,clearcoat_pars_fragment:Sa,iridescence_pars_fragment:wa,opaque_fragment:Ea,packing:Ta,premultiplied_alpha_fragment:Aa,project_vertex:Ra,dithering_fragment:Ca,dithering_pars_fragment:Pa,roughnessmap_fragment:Ia,roughnessmap_pars_fragment:La,shadowmap_pars_fragment:Da,shadowmap_pars_vertex:Ua,shadowmap_vertex:Na,shadowmask_pars_fragment:Fa,skinbase_vertex:ka,skinning_pars_vertex:Oa,skinning_vertex:Ba,skinnormal_vertex:za,specularmap_fragment:Ha,specularmap_pars_fragment:Va,tonemapping_fragment:Ga,tonemapping_pars_fragment:Wa,transmission_fragment:Xa,transmission_pars_fragment:qa,uv_pars_fragment:Ya,uv_pars_vertex:Za,uv_vertex:$a,worldpos_vertex:Ja,background_vert:Ka,background_frag:ja,backgroundCube_vert:Qa,backgroundCube_frag:to,cube_vert:eo,cube_frag:no,depth_vert:io,depth_frag:so,distanceRGBA_vert:ro,distanceRGBA_frag:ao,equirect_vert:oo,equirect_frag:lo,linedashed_vert:co,linedashed_frag:ho,meshbasic_vert:uo,meshbasic_frag:fo,meshlambert_vert:po,meshlambert_frag:mo,meshmatcap_vert:go,meshmatcap_frag:_o,meshnormal_vert:vo,meshnormal_frag:xo,meshphong_vert:yo,meshphong_frag:Mo,meshphysical_vert:bo,meshphysical_frag:So,meshtoon_vert:wo,meshtoon_frag:Eo,points_vert:To,points_frag:Ao,shadow_vert:Ro,shadow_frag:Co,sprite_vert:Po,sprite_frag:Io},N={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ds={basic:{uniforms:Lt([N.common,N.specularmap,N.envmap,N.aomap,N.lightmap,N.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Lt([N.common,N.specularmap,N.envmap,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.fog,N.lights,{emissive:{value:new ct(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Lt([N.common,N.specularmap,N.envmap,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.fog,N.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Lt([N.common,N.envmap,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.roughnessmap,N.metalnessmap,N.fog,N.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Lt([N.common,N.aomap,N.lightmap,N.emissivemap,N.bumpmap,N.normalmap,N.displacementmap,N.gradientmap,N.fog,N.lights,{emissive:{value:new ct(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Lt([N.common,N.bumpmap,N.normalmap,N.displacementmap,N.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Lt([N.points,N.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Lt([N.common,N.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Lt([N.common,N.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Lt([N.common,N.bumpmap,N.normalmap,N.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Lt([N.sprite,N.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:Lt([N.common,N.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:Lt([N.lights,N.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};ds.physical={uniforms:Lt([ds.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var pe=(1+Math.sqrt(5))/2,Ne=1/pe,Zo=[new S(-pe,Ne,0),new S(pe,Ne,0),new S(-Ne,0,pe),new S(Ne,0,pe),new S(0,pe,-Ne),new S(0,pe,Ne),new S(-1,1,-1),new S(1,1,-1),new S(-1,1,1),new S(1,1,1)];var $o=new Float32Array(16),Jo=new Float32Array(9),Ko=new Float32Array(4);var jo={[Ni]:Fi,[ki]:zi,[Oi]:Hi,[Sn]:Bi,[Fi]:Ni,[zi]:ki,[Hi]:Oi,[Bi]:Sn};var je=class extends le{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Tn=class extends Be{constructor(t,e,n,i,s,r,l,u,c){super(t,e,n,i,s,r,l,u,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qe=class extends Ke{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ms,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _e,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var An=class extends Ke{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ms,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _e,this.combine=gs,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Mn(_,t,e){return!_||!e&&_.constructor===t?_:typeof t.BYTES_PER_ELEMENT=="number"?new t(_):Array.prototype.slice.call(_)}function Lo(_){return ArrayBuffer.isView(_)&&!(_ instanceof DataView)}var He=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];t:{e:{let r;n:{i:if(!(t<i)){for(let l=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(s=i,i=e[++n],t<i)break e}r=e.length;break n}if(!(t>=s)){let l=e[1];t<l&&(n=2,s=l);for(let u=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(i=s,s=e[--n-1],t>=s)break e}r=n,n=0;break n}break t}for(;n<r;){let l=n+r>>>1;t<e[l]?r=l:n=l+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ui=class extends He{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gi,endingEnd:Gi}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,l=i[s],u=i[r];if(l===void 0)switch(this.getSettings_().endingStart){case Wi:s=t,l=2*e-n;break;case Xi:s=i.length-2,l=e+i[s]-i[s+1];break;default:s=t,l=n}if(u===void 0)switch(this.getSettings_().endingEnd){case Wi:r=t,u=2*n-e;break;case Xi:r=1,u=n+i[1]-i[0];break;default:r=t-1,u=e}let c=(n-e)*.5,a=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(u-n),this._offsetPrev=s*a,this._offsetNext=r*a}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,l=this.valueSize,u=t*l,c=u-l,a=this._offsetPrev,o=this._offsetNext,h=this._weightPrev,f=this._weightNext,d=(n-e)/(i-e),p=d*d,m=p*d,g=-h*m+2*h*p-h*d,v=(1+h)*m+(-1.5-2*h)*p+(-.5+h)*d+1,x=(-1-f)*m+(1.5+f)*p+.5*d,E=f*m-f*p;for(let A=0;A!==l;++A)s[A]=g*r[a+A]+v*r[c+A]+x*r[u+A]+E*r[o+A];return s}},fi=class extends He{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,l=this.valueSize,u=t*l,c=u-l,a=(n-e)/(i-e),o=1-a;for(let h=0;h!==l;++h)s[h]=r[c+h]*o+r[u+h]*a;return s}},di=class extends He{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Gt=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mn(e,this.TimeBufferType),this.values=Mn(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Mn(t.times,Array),values:Mn(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new di(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fi(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ui(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case En:e=this.InterpolantFactoryMethodDiscrete;break;case ni:e=this.InterpolantFactoryMethodLinear;break;case Un:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return En;case this.InterpolantFactoryMethodLinear:return ni;case this.InterpolantFactoryMethodSmooth:return Un}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<t;)++s;for(;r!==-1&&n[r]>e;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let l=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*l,r*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let l=0;l!==s;l++){let u=n[l];if(typeof u=="number"&&isNaN(u)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,u),t=!1;break}if(r!==null&&r>u){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,u,r),t=!1;break}r=u}if(i!==void 0&&Lo(i))for(let l=0,u=i.length;l!==u;++l){let c=i[l];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Un,s=t.length-1,r=1;for(let l=1;l<s;++l){let u=!1,c=t[l],a=t[l+1];if(c!==a&&(l!==1||c!==t[0]))if(i)u=!0;else{let o=l*n,h=o-n,f=o+n;for(let d=0;d!==n;++d){let p=e[o+d];if(p!==e[h+d]||p!==e[f+d]){u=!0;break}}}if(u){if(l!==r){t[r]=t[l];let o=l*n,h=r*n;for(let f=0;f!==n;++f)e[h+f]=e[o+f]}++r}}if(s>0){t[r]=t[s];for(let l=s*n,u=r*n,c=0;c!==n;++c)e[u+c]=e[l+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};Gt.prototype.TimeBufferType=Float32Array;Gt.prototype.ValueBufferType=Float32Array;Gt.prototype.DefaultInterpolation=ni;var ve=class extends Gt{constructor(t,e,n){super(t,e,n)}};ve.prototype.ValueTypeName="bool";ve.prototype.ValueBufferType=Array;ve.prototype.DefaultInterpolation=En;ve.prototype.InterpolantFactoryMethodLinear=void 0;ve.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends Gt{};pi.prototype.ValueTypeName="color";var mi=class extends Gt{};mi.prototype.ValueTypeName="number";var gi=class extends He{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,l=this.valueSize,u=(n-e)/(i-e),c=t*l;for(let a=c+l;c!==a;c+=4)oe.slerpFlat(s,0,r,c-l,r,c,u);return s}},Rn=class extends Gt{InterpolantFactoryMethodLinear(t){return new gi(this.times,this.values,this.getValueSize(),t)}};Rn.prototype.ValueTypeName="quaternion";Rn.prototype.InterpolantFactoryMethodSmooth=void 0;var xe=class extends Gt{constructor(t,e,n){super(t,e,n)}};xe.prototype.ValueTypeName="string";xe.prototype.ValueBufferType=Array;xe.prototype.DefaultInterpolation=En;xe.prototype.InterpolantFactoryMethodLinear=void 0;xe.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends Gt{};_i.prototype.ValueTypeName="vector";var vi=class{constructor(t,e,n){let i=this,s=!1,r=0,l=0,u,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(a){l++,s===!1&&i.onStart!==void 0&&i.onStart(a,r,l),s=!0},this.itemEnd=function(a){r++,i.onProgress!==void 0&&i.onProgress(a,r,l),r===l&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(a){i.onError!==void 0&&i.onError(a)},this.resolveURL=function(a){return u?u(a):a},this.setURLModifier=function(a){return u=a,this},this.addHandler=function(a,o){return c.push(a,o),this},this.removeHandler=function(a){let o=c.indexOf(a);return o!==-1&&c.splice(o,2),this},this.getHandler=function(a){for(let o=0,h=c.length;o<h;o+=2){let f=c[o],d=c[o+1];if(f.global&&(f.lastIndex=0),f.test(a))return d}return null}}},Do=new vi,xi=class{constructor(t){this.manager=t!==void 0?t:Do,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};xi.DEFAULT_MATERIAL_NAME="__DEFAULT";var wi="\\[\\]\\.:\\/",Uo=new RegExp("["+wi+"]","g"),Ei="[^"+wi+"]",No="[^"+wi.replace("\\.","")+"]",Fo=/((?:WC+[\/:])*)/.source.replace("WC",Ei),ko=/(WCOD+)?/.source.replace("WCOD",No),Oo=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ei),Bo=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ei),zo=new RegExp("^"+Fo+ko+Oo+Bo+"$"),Ho=["material","materials","bones","map"],yi=class{constructor(t,e,n){let i=n||mt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},mt=class _{constructor(t,e,n){this.path=e,this.parsedPath=n||_.parseTrackName(e),this.node=_.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new _.Composite(t,e,n):new _(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Uo,"")}static parseTrackName(t){let e=zo.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);Ho.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let l=s[r];if(l.name===e||l.uuid===e)return l;let u=n(l.children);if(u)return u}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=_.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let a=0;a<t.length;a++)if(t[a].name===c){c=a;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let r=t[i];if(r===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?l=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}u=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(u=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=yi;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qo=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ps}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ps);var tl={2026:{mass:800,cgH:.28,frontW:.45,izz:1150,powerICE:4e5,powerERS:35e4,ersFadeFrom:290/3.6,ersFadeTo:345/3.6,rpmIdle:4200,rpmMax:12e3,rpmLimit:12400,rpmLaunch:8500,cyl:6,gearsKmh:[98,132,166,200,236,272,310,352],shiftTime:.035,claZ:4.3,cdaZ:1.26,claX:2.7,cdaX:.82,aeroFront:.4,mu:1.95,brakeTq:9e3,brakeFront:.56,engBrake:.14,turboLag:.06,mode:"active",steerLock:.36,lineGrip:.78},2010:{mass:620,cgH:.28,frontW:.46,izz:1050,powerICE:56e4,powerERS:0,ersFadeFrom:999,ersFadeTo:1e3,rpmIdle:5e3,rpmMax:18e3,rpmLimit:18300,rpmLaunch:11500,cyl:8,gearsKmh:[118,157,194,229,261,291,321],shiftTime:.03,claZ:4.1,cdaZ:1.22,claX:4.1,cdaX:1.22,aeroFront:.41,mu:1.95,brakeTq:9e3,brakeFront:.57,engBrake:.14,turboLag:.02,mode:"none",steerLock:.36,lineGrip:.78},2006:{mass:605,cgH:.29,frontW:.46,izz:1020,powerICE:565e3,powerERS:0,ersFadeFrom:999,ersFadeTo:1e3,rpmIdle:5e3,rpmMax:19e3,rpmLimit:19300,rpmLaunch:12e3,cyl:8,gearsKmh:[116,155,191,226,258,288,318],shiftTime:.035,claZ:3.8,cdaZ:1.2,claX:3.8,cdaX:1.2,aeroFront:.41,mu:1.8,brakeTq:8800,brakeFront:.58,engBrake:.14,turboLag:.02,mode:"none",steerLock:.37,lineGrip:.75}};var Es=22;function Vo(_){return function(){_|=0,_=_+1831565813|0;let t=Math.imul(_^_>>>15,1|_);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function z(_,t,e=0){let n=Math.imul(_|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,2147483647);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}var Go=.5*(Math.sqrt(3)-1),en=(3-Math.sqrt(3))/6,Ti=new Int8Array([1,-1,1,-1,1,-1,0,0]),Ai=new Int8Array([1,1,-1,-1,0,0,1,-1]),Ve=class{constructor(t){let e=Vo(t*9973+17),n=new Uint8Array(256);for(let i=0;i<256;i++)n[i]=i;for(let i=255;i>0;i--){let s=e()*(i+1)|0,r=n[i];n[i]=n[s],n[s]=r}this.perm=new Uint8Array(512);for(let i=0;i<512;i++)this.perm[i]=n[i&255]}n2(t,e){let n=this.perm,i=(t+e)*Go,s=Math.floor(t+i),r=Math.floor(e+i),l=(s+r)*en,u=t-(s-l),c=e-(r-l),a=u>c?1:0,o=u>c?0:1,h=u-a+en,f=c-o+en,d=u-1+2*en,p=c-1+2*en,m=s&255,g=r&255,v=0,x,E;return x=.5-u*u-c*c,x>0&&(E=n[m+n[g]]&7,x*=x,v+=x*x*(Ti[E]*u+Ai[E]*c)),x=.5-h*h-f*f,x>0&&(E=n[m+a+n[g+o]]&7,x*=x,v+=x*x*(Ti[E]*h+Ai[E]*f)),x=.5-d*d-p*p,x>0&&(E=n[m+1+n[g+1]]&7,x*=x,v+=x*x*(Ti[E]*d+Ai[E]*p)),70*v}fbm(t,e,n=4,i=2,s=.5){let r=1,l=1,u=0,c=0;for(let a=0;a<n;a++)u+=r*this.n2(t*l,e*l),c+=r,r*=s,l*=i;return u/c}ridge(t,e,n=4){let i=1,s=1,r=0,l=0;for(let u=0;u<n;u++){let c=1-Math.abs(this.n2(t*s,e*s));r+=i*c*c,l+=i,i*=.5,s*=2}return r/l}},$=(_,t,e)=>{let n=Math.min(1,Math.max(0,(e-_)/(t-_)));return n*n*(3-2*n)},Ut=(_,t,e)=>_+(t-_)*e,Ct=(_,t,e)=>_<t?t:_>e?e:_;var ye={uFogSun:{value:new S(0,1,0)},uFogSunCol:{value:new ct(16777215)},uFogBase:{value:60},uCaus:{value:0},uCausT:{value:0},uCausTop:{value:0}},Pn=it;Pn.fog_pars_vertex=`#ifdef USE_FOG
varying float vFogDepth;
varying vec3 vFogW;
#endif`;Pn.fog_vertex=`#ifdef USE_FOG
vFogDepth = - mvPosition.z;
vFogW = (modelMatrix * vec4(transformed, 1.0)).xyz;
#endif`;Pn.fog_pars_fragment=`#ifdef USE_FOG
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
#endif`;Pn.fog_fragment=`#ifdef USE_FOG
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
#endif`;function In(_,t){let e=_.onBeforeCompile;return _.onBeforeCompile=(n,i)=>{t?t(n,i):e&&e.call(_,n,i),n.uniforms.uFogSun=ye.uFogSun,n.uniforms.uFogSunCol=ye.uFogSunCol,n.uniforms.uFogBase=ye.uFogBase,n.uniforms.uCaus=ye.uCaus,n.uniforms.uCausT=ye.uCausT,n.uniforms.uCausTop=ye.uCausTop},_}var _l={zen:{value:new ct},hor:{value:new ct},sunDir:{value:new S(0,1,0)},sunCol:{value:new ct},cover:{value:.4},time:{value:0},night:{value:0},camPos:{value:new S}};var vl={uniforms:{tDiffuse:{value:null},tDepth:{value:null},sunPos:{value:new vt(.5,.5)},sunVis:{value:0},sunCol:{value:new ct},sat:{value:1.1},sharp:{value:.35},aoAmt:{value:.75},rays:{value:.38},aspect:{value:1.7},cNear:{value:.1},cFar:{value:3e3},flare:{value:.55},shadowTint:{value:new ct(.93,.97,1.06)},hiTint:{value:new ct(1.05,1,.94)},aoOn:{value:0},tanHalf:{value:new vt(1,1)},px:{value:new vt(.001,.001)},aoTint:{value:new ct(.2,.24,.34)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`#include <packing>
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
      // split toning: cool shadows, warm highlights, then saturation
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col *= mix(shadowTint, hiTint, smoothstep(0.05, 0.9, l));
      l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = max(mix(vec3(l), col, sat), 0.0);
      vec2 v = (vUv - 0.5) * vec2(aspect * 0.75, 1.0);
      col *= mix(0.7, 1.0, smoothstep(0.95, 0.25, length(v)));
      gl_FragColor = vec4(col, 1.0);
    }`};var Cn={low:{key:"low",sparks:.35,smoke:.35,skids:.4,weather:.25},medium:{key:"medium",sparks:.6,smoke:.6,skids:.65,weather:.5},high:{key:"high",sparks:.85,smoke:.85,skids:.85,weather:.78},ultra:{key:"ultra",sparks:1,smoke:1,skids:1,weather:1}},xl=[Cn.low,Cn.medium,Cn.high,Cn.ultra];var Me=(_,t,e)=>t+64<<16|e+128<<8|_+128;var Xo={desert:.62,jungle:.65,taiga:.58,nether:.72,arctic:.68,shore:.68,plains:.45,darkforest:.58,cherry:.58,peaks:.62,ocean:.72,badlands:.58,meadow:.48};function Ts(_,t,e){let n=_.B,i=_.A,s=_.structGrid,r=n.seed+77;if(z(t,e,r)>(Xo[_.st]??.5))return null;let l=Math.floor(t*s+s*.15+z(t,e,r+1)*s*.7),u=Math.floor(e*s+s*.15+z(t,e,r+2)*s*.7),c=_.column(l,u);if(c.d<38||c.smooth)return null;let a=z(t,e,r+3),o=z(t,e,r+4)<.5?0:1,h=null;switch(_.st){case"desert":c.band?h=a<.5?"boulder":null:h=a<.24?"pyramid":a<.44?"well":a<.72?"fossil":"boulder";break;case"jungle":h=c.fluid?null:a<.28?"temple":a<.62?"mossy_arch":"boulder";break;case"taiga":h=c.fluid?null:c.top===i.snow||a<.36?"rock_spire":a<.68?"fallen_giant":"boulder";break;case"nether":c.fluid===2?h=a<.35?"bridge":"lavaspire":h=a<.45?"lavaspire":a<.85?"basalt_cluster":"bridge";break;case"shore":c.fluid===1?h=c.h<_.water-3?a<.5?"reef":a<.75?"sea_stack":a<.9?"shipwreck":"ruins":"sea_stack":h=a<.55?"rock_spire":"boulder";break;case"ocean":h=a<.48?"reef":a<.68?"ruins":a<.82?"shipwreck":a<.92?"monument":"boulder";break;case"darkforest":h=c.fluid?null:a<.45?"shroom_grove":a<.75?"mossy_arch":"boulder";break;case"cherry":h=c.fluid?null:a<.42?"cherry_pond":a<.72?"mossy_arch":"boulder";break;case"meadow":case"plains":h=c.fluid?null:a<.35?"mossy_arch":a<.65?"fallen_giant":"boulder";break;case"peaks":h=c.fluid?null:a<.48?"rock_spire":a<.78?"ice_arch":"boulder";break;case"badlands":h=c.fluid?null:a<.52?"hoodoo":a<.76?"fossil":"boulder";break;case"arctic":h=c.top===i.ice?a<.58?"iceberg":a<.88?"ice_arch":null:a<.35?"ice_arch":a<.6?"iceberg":a<.8?"igloo":"boulder";break}if(!h||(h==="pyramid"||h==="temple"||h==="monument"||h==="bridge")&&c.d<48)return null;if(h==="bridge")for(let f of[-42,42]){let d=o?l:l+f,p=o?u+f:u;if(_.track.near(d,p,!1).d<40)return null}return{type:h,x:l,z:u,y:Math.floor(c.h),r:a,dir:o,key:t+","+e}}function As(_,t){let e=_.A,n=new Map,i=(c,a,o,h)=>{c<-127||c>127||o<-127||o>127||a<-63||a>190||n.set(Me(c,a,o),h)},s=(c,a,o)=>n.delete(Me(c,a,o)),r=(c,a,o,h,f,d,p)=>{let m=typeof p=="function";for(let g=a;g<=f;g++)for(let v=c;v<=h;v++)for(let x=o;x<=d;x++)i(v,g,x,m?p(v,g,x):p)},l=(c,a,o)=>z(t.x+c*7+o*3,t.z+a*13+o*5,31),u=(c,a)=>t.dir?[a,c]:[c,a];switch(t.type){case"pyramid":{r(-12,-6,-12,12,-1,12,e.sandstone);for(let a=0;a<=12;a++){let o=12-a,h=a===4||a===8?e.desert_stone_brick:a===12?e.tc_orange:e.sandstone_block;r(-o,a,-o,o,a,o,h)}for(let a=0;a<4;a++)for(let o=-1;o<=1;o++)for(let h=0;h<4;h++){let[f,d]=u(o,-12+h);s(f,a,d)}for(let[a,o]of[[-12,-12],[12,-12],[-12,12],[12,12]])r(a-1,0,o-1,a+1,6,o+1,(h,f)=>f===6?e.tc_orange:f===4?e.desert_stone_brick:e.desert_sandstone);break}case"well":r(-3,-3,-3,3,0,3,e.sandstone),r(-2,1,-2,2,1,2,e.sandstone_block),s(0,1,0),s(0,0,0),i(0,0,0,e.water);for(let[c,a]of[[-2,-2],[2,-2],[-2,2],[2,2]])r(c,2,a,c,4,a,e.sandstone);r(-2,5,-2,2,5,2,e.sandstone_block);break;case"temple":{let c=[[8,5],[6,4],[4,4]],a=0;r(-9,-6,-9,9,-1,9,e.mossycobble);for(let[o,h]of c)r(-o,a,-o,o,a+h-1,o,(f,d,p)=>l(f,p,d)<.5?e.mossycobble:e.cobble),a+=h;for(let o=0;o<3;o++)for(let h=-1;h<=1;h++){let[f,d]=u(h,-8);s(f,o,d);let[p,m]=u(h,-7);s(p,o,m)}for(let o=0;o<32;o++){let h=Math.floor(l(o,1,2)*4),f=Math.floor(l(o,2,3)*15)-7,d=2+Math.floor(l(o,3,4)*6),[p,m]=h===0?[f,-9]:h===1?[f,9]:h===2?[-9,f]:[9,f];for(let g=0;g<d;g++)i(p,5-g,m,e.vine)}r(-1,a,-1,1,a+1,1,e.mossycobble),i(0,a+2,0,e.shroomlight);break}case"shipwreck":{let c=9+Math.floor(t.r*5);for(let a=-c;a<=c;a++){let o=a>c-4?Math.max(0,2-(a-(c-4))):2;if(!(l(a,0,1)<.12))for(let h=-o;h<=o;h++){let[f,d]=u(a,h),p=Math.abs(h)===o;i(f,0,d,e.planks),(p||a===-c)&&(i(f,1,d,e.planks),a<c-6&&l(a,h,2)>.35&&i(f,2,d,e.pine_planks))}}for(let a=1;a<6;a++){let[o,h]=u(-2,0);i(o,a,h,e.tree)}{let[a,o]=u(-c+2,0);r(a-1,1,o-1,a+1,2,o+1,e.pine_planks)}break}case"ruins":{let c=3+Math.floor(t.r*2);for(let a=-c;a<=c;a++)for(let o=-c;o<=c;o++)if(i(a,0,o,l(a,o,3)<.5?e.prismarine:e.stone_brick),Math.abs(a)===c||Math.abs(o)===c){let h=1+Math.floor(l(a,o,4)*4);for(let f=1;f<=h;f++)i(a,f,o,l(a,f,o)<.35?e.mossycobble:e.stone_brick)}break}case"monument":{for(let a=0;a<=9;a++){let o=14-a;for(let h=-o;h<=o;h++)for(let f=-o;f<=o;f++)a>0&&Math.max(Math.abs(h),Math.abs(f))<o-1||i(h,a,f,a%3===2?e.dark_prismarine:e.prismarine)}for(let[a,o]of[[-13,-13],[13,-13],[-13,13],[13,13]])r(a-1,0,o-1,a+1,12,o+1,(h,f)=>f>10?e.glowstone:e.dark_prismarine);r(-3,9,-3,3,13,3,(a,o,h)=>Math.abs(a)===3||Math.abs(h)===3?e.prismarine:e.glowstone);break}case"boulder":{let c=2.2+t.r*2.8;for(let a=-2;a<=c;a++)for(let o=-5;o<=5;o++)for(let h=-5;h<=5;h++){if(o*o+h*h+(a*1.3)**2>c*c+l(o,h,a)*3)continue;let f=_.st,d=l(o,a,h),p=f==="desert"?d<.5?e.sandstone:e.desert_stone:f==="badlands"?d<.5?e.tc_orange:e.tc_red:f==="arctic"||f==="peaks"?a>=c-1?e.snow:d<.5?e.stone:e.cobble:f==="ocean"||f==="shore"?d<.4?e.mossycobble:e.stone:d<.55?e.mossycobble:e.cobble;i(o,a,h,p)}break}case"rock_spire":{let c=10+Math.floor(t.r*14),a=3.2+t.r*2.2,o=_.st==="peaks"||_.st==="arctic";for(let h=-3;h<=c;h++){let f=Math.max(0,1-h/(c+1)),d=a*Math.pow(f,.72),p=Math.ceil(d+2);for(let m=-p;m<=p;m++)for(let g=-p;g<=p;g++){let v=l(m,g,h>>1)*1.4;if(m*m+g*g>(d+v)*(d+v))continue;let x=l(m,h,g),E=o&&h>=c-2?e.snow:x<.25?e.cobble:x<.45&&_.st!=="peaks"?e.mossycobble:e.stone;i(m,h,g,E)}}break}case"sea_stack":{let c=9+Math.floor(t.r*11),a=3.5+t.r*2.5;for(let o=-6;o<=c;o++){let h=1-Math.max(0,o)/(c+3),f=a*(.45+.55*h),d=Math.ceil(f+2);for(let p=-d;p<=d;p++)for(let m=-d;m<=d;m++)p*p+m*m>(f+l(p,m,o)*1.2)**2||i(p,o,m,o===c?e.grass:o<1?e.mossycobble:l(p,o,m)<.25?e.cobble:e.stone)}break}case"mossy_arch":{let c=5+Math.floor(t.r*3),a=6+Math.floor(t.r*4),o=_.st==="cherry",h=_.st==="jungle";for(let f=-c;f<=c;f++){let d=Math.round(a*Math.cos(f/(c+1)*(Math.PI*.5))),p=Math.abs(f)>=c-1,m=p?-3:Math.max(d-2,2);for(let g=m;g<=d;g++)for(let v=-1;v<=1;v++){if(Math.abs(v)===1&&l(f,g,v)<.35)continue;let[x,E]=u(f,v),A=l(f,g,v+5),D=g===d&&A<.45?o?e.moss:e.grass:A<.5?e.mossycobble:e.stone;i(x,g,E,D)}if(!p&&(h||o)&&l(f,2,9)<.45){let[g,v]=u(f,l(f,3,9)<.5?-1:1),x=2+Math.floor(l(f,4,9)*4);for(let E=1;E<=x;E++)i(g,d-2-E,v,o?e.cherry_leaves:e.vine)}}break}case"fallen_giant":{let c=7+Math.floor(t.r*5),a=_.st==="taiga"?e.pine:_.st==="darkforest"?e.darkoak:e.tree;for(let o=-c;o<=c;o++)for(let h=-1;h<=1;h++)for(let f=0;f<=1;f++){if(Math.abs(h)===1&&f===1&&l(o,h,f)<.4)continue;let[d,p]=u(o,h);i(d,f,p,f===1&&l(o,h,7)<.3?e.moss:a)}break}case"cherry_pond":{for(let a=-5;a<=5;a++)for(let o=-5;o<=5;o++){let h=a*a+o*o;if(h<=10)i(a,-1,o,e.clay),i(a,0,o,e.water);else if(h<=22){let f=l(a,o,2);i(a,0,o,f<.45?e.mossycobble:f<.75?e.stone:e.moss),f<.28&&i(a,1,o,f<.14?e.mossycobble:e.cherry_leaves)}}i(3,1,0,e.cobble),i(3,2,0,e.shroomlight),i(3,3,0,e.cherry_leaves);break}case"shroom_grove":{let c=[[0,0,7,!0],[4,2,5,!1],[-3,-2,6,!0]];for(let a=0;a<c.length;a++){let[o,h,f,d]=c[a],p=f+Math.floor(l(a,1,3)*3);for(let g=-1;g<p;g++)i(o,g,h,e.mush_stem);let m=d?2:3;for(let g=-m;g<=m;g++)for(let v=-m;v<=m;v++)g*g+v*v>m*m+1||(i(o+g,p,h+v,d?e.mush_red:e.mush_brown),d&&(Math.abs(g)===m||Math.abs(v)===m)&&i(o+g,p-1,h+v,e.mush_red))}break}case"hoodoo":{let c=12+Math.floor(t.r*10),a=[e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_orange,e.tc_brown,e.tc_red];for(let o=-3;o<=c;o++){let h=o>c*.4&&o<c*.78?1.4:o>=c*.78?2.8:2.6*(1-o/(c*1.8)),f=Math.ceil(h+1),d=a[(Math.floor(o/2)%a.length+a.length)%a.length];for(let p=-f;p<=f;p++)for(let m=-f;m<=f;m++)p*p+m*m>(h+l(p,m,o>>1)*.7)**2||i(p,o,m,d)}break}case"ice_arch":{let c=5+Math.floor(t.r*3),a=8+Math.floor(t.r*5);for(let o=-c;o<=c;o++){let h=Math.round(a*Math.cos(o/(c+1)*(Math.PI*.5))),d=Math.abs(o)>=c-1?-3:Math.max(h-2,3);for(let p=d;p<=h+1;p++)for(let m=-1;m<=1;m++){if(Math.abs(m)===1&&l(o,p,m)<.4)continue;let[g,v]=u(o,m);i(g,p,v,p>h?e.snow:l(o,p,m)<.35?e.blue_ice:e.packed_ice)}}break}case"basalt_cluster":{for(let c=0;c<9;c++){let a=Math.round((l(c,1,7)-.5)*9),o=Math.round((l(c,2,7)-.5)*9),h=5+Math.floor(l(c,3,7)*14),f=l(c,4,7)<.45?1:0;for(let d=-3;d<=h;d++)for(let p=-f;p<=f;p++)for(let m=-f;m<=f;m++)Math.abs(p)+Math.abs(m)>f||i(a+p,d,o+m,d===h?e.basalt_top:l(a+p,d,o+m)<.08?e.shroomlight:e.basalt)}i(0,1,0,e.glowstone);break}case"fossil":{let c=4+Math.floor(t.r*4);for(let a=-c;a<=c;a++){let[o,h]=u(a,0);i(o,0,h,e.silver_sand)}for(let a=-c+1;a<c;a+=2)for(let o=-3;o<=3;o++){let h=3-Math.round(Math.abs(o)*.9),[f,d]=u(a,o);i(f,h,d,e.silver_sand)}break}case"reef":{let c=[e.coral_pink,e.coral_yellow,e.coral_blue,e.coral_purple];for(let a=0;a<6;a++){let o=Math.round((l(a,1,9)-.5)*16),h=Math.round((l(a,2,9)-.5)*16),f=2+l(a,3,9)*2.5,d=c[Math.floor(l(a,4,9)*4)];for(let p=-1;p<=f;p++)for(let m=-5;m<=5;m++)for(let g=-5;g<=5;g++)m*m+g*g+(p*1.4)**2>f*f+l(m+o,g+h,p)*2.5||i(o+m,p,h+g,l(m,p,g+a)<.2?c[a+1&3]:d);for(let p=0;p<3;p++){let m=o+Math.round((l(a,p,11)-.5)*4),g=h+Math.round((l(p,a,12)-.5)*4),v=2+Math.floor(l(a,p,13)*4);for(let x=0;x<v;x++)i(m,Math.floor(f)+x,g,d)}}break}case"igloo":{r(-5,-3,-5,5,-1,5,e.snow);for(let a=0;a<=5;a++)for(let o=-5;o<=5;o++)for(let h=-5;h<=5;h++)o*o+h*h+(a*1.05)**2<=4.5*4.5&&i(o,a,h,e.snow);for(let a=-7;a<=-4;a++)for(let o=-1;o<=1;o++)for(let h=0;h<=2;h++){let[f,d]=u(o,a);i(f,h,d,e.snow)}for(let a=-7;a<=-3;a++)for(let o=0;o<=1;o++){let[h,f]=u(0,a);s(h,o,f)}i(0,6,0,e.packed_ice);break}case"iceberg":{let c=5+t.r*5,a=7+t.r*12;for(let o=-4;o<=a;o++){let h=c*(1-Math.max(0,o)/(a+2))**.8;for(let f=-12;f<=12;f++)for(let d=-12;d<=12;d++){let p=l(f,d,0)*1.6;f*f+d*d>(h+p)*(h+p)||i(f,o,d,o>=a-1?e.snow:l(f,o,d)<.22?e.blue_ice:e.packed_ice)}}break}case"bridge":{let c=_.lava+7-t.y,a=40;for(let o=-a;o<=a;o++){for(let h=-2;h<=2;h++){let[f,d]=u(h,o);i(f,c,d,e.nether_brick)}if(o%2===0)for(let h of[-2,2]){let[f,d]=u(h,o);i(f,c+1,d,e.nether_brick)}if((o%12+12)%12===0){let[h,f]=u(0,o),d=Math.floor(_.column(t.x+h,t.z+f).h)-t.y;for(let p=Math.max(-40,d-2);p<c;p++)for(let m=-1;m<=1;m++){let[g,v]=u(m,o);i(g,p,v,e.nether_brick)}}}break}case"lavaspire":{let c=24+Math.floor(t.r*22);for(let m=-2;m<c;m++){let g=Math.max(0,Math.round((1-m/c)*4.2));for(let v=-g;v<=g;v++)for(let x=-g;x<=g;x++)v*v+x*x<=g*g+.5&&i(v,m,x,l(v,x,m)<.1?e.glowstone:e.netherrack)}for(let m=-1;m<=1;m++)for(let g=-1;g<=1;g++)i(m,c,g,e.glowstone);let a=Math.floor(c*.75),o=Math.round((1-a/c)*4.2)+1,[h,f]=u(0,o);for(let m=a;m>=-1;m--)i(h,m,f,e.lava);let[d,p]=u(0,o+1);for(let m=-2;m<=2;m++)for(let g=-2;g<=2;g++)i(d+m,-1,p+g,e.lava);break}}return n}var Zt=6,ee=32,Ri=class{constructor(t){let e=t.length,n=[];for(let m=0;m<e;m++){let g=t[(m-1+e)%e],v=t[m],x=t[(m+1)%e],E=t[(m+2)%e];for(let A=0;A<16;A++){let D=A/16,k=D*D,H=k*D,Q=(tt,rt,gt,ft)=>.5*(2*rt+(-tt+gt)*D+(2*tt-5*rt+4*gt-ft)*k+(-tt+3*rt-3*gt+ft)*H);n.push([Q(g[0],v[0],x[0],E[0]),Q(g[1],v[1],x[1],E[1])])}}n.push(n[0]);let i=[0];for(let m=1;m<n.length;m++)i.push(i[m-1]+Math.hypot(n[m][0]-n[m-1][0],n[m][1]-n[m-1][1]));let s=i[i.length-1],r=Math.floor(s);this.N=r;let l=this.X=new Float32Array(r),u=this.Z=new Float32Array(r),c=0;for(let m=0;m<r;m++){let g=m/r*s;for(;i[c+1]<g;)c++;let v=(g-i[c])/Math.max(1e-6,i[c+1]-i[c]);l[m]=Ut(n[c][0],n[c+1][0],v),u[m]=Ut(n[c][1],n[c+1][1],v)}let a=this.TX=new Float32Array(r),o=this.TZ=new Float32Array(r);for(let m=0;m<r;m++){let g=(m-2+r)%r,v=(m+2)%r,x=l[v]-l[g],E=u[v]-u[g],A=Math.hypot(x,E)||1;a[m]=x/A,o[m]=E/A}this.H=new Float32Array(r),this._computeCurvature();let h=1e9,f=-1e9,d=1e9,p=-1e9;for(let m=0;m<r;m++)h=Math.min(h,l[m]),f=Math.max(f,l[m]),d=Math.min(d,u[m]),p=Math.max(p,u[m]);this.bounds={minX:h,maxX:f,minZ:d,maxZ:p},this._buildGrid(),this.q={d:1e9,s:0,i:0,lat:0,h:0}}_computeCurvature(){let t=this.N,e=this.TX,n=this.TZ,i=new Float32Array(t),s=this.K=new Float32Array(t);for(let o=0;o<t;o++){let h=(o-4+t)%t,f=(o+4)%t;i[o]=(e[h]*n[f]-n[h]*e[f])*.125}for(let o=0;o<t;o++){let h=0;for(let f=-3;f<=3;f++)h+=i[(o+f+t)%t];s[o]=h/7}let r=this.kerbP=new Uint8Array(t),l=this.kerbM=new Uint8Array(t),u=.0048;for(let o=0;o<t;o++){let h=s[o];if(h>u){for(let f=-8;f<=10;f++)r[(o+f+t)%t]=1;for(let f=2;f<=24;f++)l[(o+f+t)%t]=1}else if(h<-u){for(let f=-8;f<=10;f++)l[(o+f+t)%t]=1;for(let f=2;f<=24;f++)r[(o+f+t)%t]=1}}let c=new Float32Array(t),a=this.raceLat=new Float32Array(t);for(let o=0;o<t;o++)c[o]=Ct(s[o]*78,-.72,.72);for(let o=0;o<t;o++){let h=0;for(let f=-8;f<=8;f++)h+=c[(o+f+t)%t];a[o]=h/17}}setHeights(t,e,n=.085){let i=this.N,s=new Float32Array(i);for(let p=0;p<i;p++)s[p]=t(this.X[p],this.Z[p]);let r=(p,m)=>{let g=Math.ceil(m*2.5),v=[],x=0;for(let A=-g;A<=g;A++){let D=Math.exp(-.5*(A/m)**2);v.push(D),x+=D}let E=new Float32Array(i);for(let A=0;A<i;A++){let D=0;for(let k=-g;k<=g;k++)D+=p[(A+k+i)%i]*v[k+g];E[A]=D/x}return E},l=r(s,28),u=8,c=Math.floor(i/u),a=.0011*u*u,o=n*u,h=new Float32Array(c),f=new Float32Array(c);for(let p=0;p<c;p++)f[p]=Math.max(e,l[Math.floor(p*i/c)]),h[p]=f[p];for(let p=0;p<900;p++){if(p<600)for(let m=0;m<c;m++)h[m]+=(f[m]-h[m])*.02;for(let m=0;m<c;m++){let g=h[(m-1+c)%c],v=h[(m+1)%c],x=g-2*h[m]+v;x>a?h[m]+=(x-a)/2:x<-a&&(h[m]+=(x+a)/2)}for(let m=1;m<c*2;m++){let g=h[(m-1)%c],v=m%c;h[v]=Ct(h[v],g-o,g+o)}for(let m=c*2;m>0;m--){let g=h[(m+1)%c],v=m%c;h[v]=Ct(h[v],g-o,g+o)}for(let m=0;m<c;m++)h[m]=Math.max(h[m],e)}let d=new Float32Array(i);for(let p=0;p<i;p++){let m=p*c/i,g=Math.floor(m),v=m-g,x=h[(g-1+c)%c],E=h[g%c],A=h[(g+1)%c],D=h[(g+2)%c];d[p]=.5*(2*E+(-x+A)*v+(2*x-5*E+4*A-D)*v*v+(-x+3*E-3*A+D)*v*v*v)}d=r(d,6),this.H.set(d)}_buildGrid(){let i=this.bounds;this.gx0=Math.floor(i.minX-360),this.gz0=Math.floor(i.minZ-360),this.gw=Math.ceil((i.maxX-i.minX+2*360)/4),this.gh=Math.ceil((i.maxZ-i.minZ+2*360)/4);let s=this.gIdx=new Int32Array(this.gw*this.gh).fill(-1),r=this.gDist=new Float32Array(this.gw*this.gh).fill(1e18),l=Math.ceil(340/4);for(let u=0;u<this.N;u+=4){let c=this.X[u],a=this.Z[u],o=Math.floor((c-this.gx0)/4),h=Math.floor((a-this.gz0)/4);for(let f=-l;f<=l;f++){let d=h+f;if(d<0||d>=this.gh)continue;let p=this.gz0+(d+.5)*4-a,m=p*p;if(!(m>340*340))for(let g=-l;g<=l;g++){let v=o+g;if(v<0||v>=this.gw)continue;let x=this.gx0+(v+.5)*4-c,E=x*x+m,A=d*this.gw+v;E<r[A]&&(r[A]=E,s[A]=u)}}}this.G=4}setCrossing(t,e,n){this.cross={iLow:t,iUp:e,R:n,x:(this.X[t]+this.X[e])/2,z:(this.Z[t]+this.Z[e])/2},this.qa={d:1e9,s:0,i:0,lat:0,h:0},this.qb={d:1e9,s:0,i:0,lat:0,h:0},this.hint=null}_nearWin(t,e,n,i){let s=this.N,r=this.X,l=this.Z,u=1e18,c=n;for(let a=-170;a<=170;a++){let o=(n+a+s)%s,h=t-r[o],f=e-l[o],d=h*h+f*f;d<u&&(u=d,c=o)}return this._proj(t,e,c,i)}near(t,e,n=!0){let i=this.cross;if(i&&Math.abs(t-i.x)<110&&Math.abs(e-i.z)<110){let s=this._nearWin(t,e,i.iLow,this.qa),r=this._nearWin(t,e,i.iUp,this.qb),l;if(n&&this.hint!=null){let c=this.N,a=Math.min(Math.abs(s.s-this.hint),c-Math.abs(s.s-this.hint)),o=Math.min(Math.abs(r.s-this.hint),c-Math.abs(r.s-this.hint));l=a<=o?s:r}else l=s.d<i.R?s:r.d<s.d?r:s;let u=this.q;return u.d=l.d,u.s=l.s,u.i=l.i,u.lat=l.lat,u.h=l.h,u}return this._near(t,e)}_near(t,e){let n=this.q,i=Math.floor((t-this.gx0)/this.G),s=Math.floor((e-this.gz0)/this.G);if(i<0||s<0||i>=this.gw||s>=this.gh)return n.d=1e9,n;let r=s*this.gw+i,l=this.gIdx[r];if(l<0)return n.d=1e9,n;let u=this.N,c=this.X,a=this.Z;if(this.gDist[r]>60*60)return n.d=Math.hypot(t-c[l],e-a[l]),n.s=l,n.i=l,n.h=this.H[l],n.lat=0,n;let o=1e18,h=l;for(let f=-10;f<=10;f++){let d=(l+f+u)%u,p=t-c[d],m=e-a[d],g=p*p+m*m;g<o&&(o=g,h=d)}return this._proj(t,e,h,n)}_proj(t,e,n,i){let s=this.N,r=this.X,l=this.Z,u=(n+1)%s,c=(n-1+s)%s,a,o,h,f=r[u]-r[n],d=l[u]-l[n],p=((t-r[n])*f+(e-l[n])*d)/(f*f+d*d||1);p<0?(f=r[n]-r[c],d=l[n]-l[c],p=Ct(((t-r[c])*f+(e-l[c])*d)/(f*f+d*d||1),0,1),o=r[c]+f*p,h=l[c]+d*p,a=n-1+p):(p=Math.min(p,1),o=r[n]+f*p,h=l[n]+d*p,a=n+p),a<0&&(a+=s);let m=t-o,g=e-h;return i.d=Math.hypot(m,g),i.lat=f*g-d*m>0?i.d:-i.d,i.s=a,i.i=n,i.h=this.hAt(a),i}hAt(t){let e=this.N;t=(t%e+e)%e;let n=Math.floor(t),i=t-n;return Ut(this.H[n],this.H[(n+1)%e],i)}};var Ln=class{constructor(t,e,n,i){this.B=t,this.A=n,this.mats=i,this.st=t.style||t.key,this.noise=new Ve(t.seed),this.noise2=new Ve(t.seed+1e3),this.noise3=new Ve(t.seed+2e3),this.water=t.water,this.lava=t.lava??-999,this.hw=(t.width||Es)/2,this.flat=this.hw+5,t.sea&&this._coastSetup(t),this.track=new Ri(e),this.under=!!t.underwater;let s=this.under?-999:Math.max(this.water,this.lava)+(t.lava?7:2.5);this.track.setHeights((c,a)=>this.terrainRaw(c,a,0),s,{taiga:.115,arctic:.06,plains:.03,shore:.1,darkforest:.03,cherry:.09,peaks:.05,ocean:.06,badlands:.1,meadow:.115}[this.st]??.1),t.bridge&&this._bridgeSetup(s),this.group=new je,this.tiles=new Map,this.col={h:0,top:0,smooth:0,d:0,s:0,kind:0,sideTop:0,sub:0,deep:0,fluid:0,raw:0,band:0},this.pathTiles=t.path.map(c=>n[c]),this.treeGrid={desert:8,jungle:4,taiga:5,nether:7,arctic:6,shore:7,plains:7,darkforest:5,cherry:6,peaks:6,ocean:5,badlands:9,meadow:8}[this.st];let r=this.track;this.start={x:r.X[0],z:r.Z[0],tx:r.TX[0],tz:r.TZ[0]},this.cliff={desert:n.desert_stone,jungle:n.stone,taiga:n.stone,nether:n.netherrack,arctic:n.stone,shore:n.stone,plains:n.stone,darkforest:n.stone,cherry:n.stone,peaks:n.stone,ocean:n.stone,badlands:n.tc_orange,meadow:n.stone}[this.st],this.treeCache=new Map,this.decorCache=new Map,this.structGrid={desert:200,jungle:185,taiga:210,nether:170,arctic:180,shore:95,plains:220,darkforest:185,cherry:190,peaks:200,ocean:115,badlands:185,meadow:220}[this.st],this.structCache=new Map,this.inflight=new Set,this.voxTreeMaxS=2,this.floraDensity=1,this.aoStrength=1,this.structMaxS=8,this.want=null,this.pool=null;let l=ee+2,u=ee+1;this._tileBufs={hg:new Float32Array(l*l),top:new Uint8Array(l*l),sideTop:new Uint8Array(l*l),sub:new Uint8Array(l*l),deep:new Uint8Array(l*l),fl:new Uint8Array(l*l),sm:new Uint8Array(l*l),band:new Uint8Array(l*l),dd:new Float32Array(l*l),ch:new Float32Array(u*u),fmask:new Uint8Array(ee*ee)},this._voxMap=new Map,this._roadMeshes=[],this._roadDisposables=[],i&&i.solid&&typeof document<"u"&&this._buildRoadMeshes()}_buildRoadMeshes(){let t=this.track,e=t.N,n=this.hw,i=this.st,s=document.createElement("canvas");s.width=256,s.height=256;let r=s.getContext("2d"),l=r.createImageData(256,256),u=l.data,c=46,a=48,o=54;i==="nether"?(c=38,a=32,o=36):i==="desert"||i==="badlands"?(c=56,a=52,o=47):i==="ocean"||i==="shore"?(c=42,a=47,o=54):i==="arctic"&&(c=48,a=52,o=60);for(let J=0;J<256;J++)for(let W=0;W<256;W++){let w=W/255,C=W>>1,y=J>>1,M=z(C,y,301)-.5,R=z(W,J,307)-.5,L=W===84||W===171?-7:0,T=c+M*18+R*8+L,P=a+M*18+R*8+L,b=o+M*18+R*8+L,I=Math.min(w,1-w);if(I<.028){let q=1-I/.028;T+=q*10,P+=q*9,b+=q*7}if(w>=.028&&w<=.044||w>=.956&&w<=.972){let q=.92+.08*z(C,y,313);T=242*q,P=242*q,b=244*q}let U=(J*256+W)*4;u[U]=Ct(Math.round(T),0,255),u[U+1]=Ct(Math.round(P),0,255),u[U+2]=Ct(Math.round(b),0,255),u[U+3]=255}r.putImageData(l,0,0);let h=new Tn(s);h.wrapS=Fe,h.wrapT=wn,h.magFilter=vs,h.minFilter=Mi,h.anisotropy=8,h.colorSpace=Xt,this._roadDisposables.push(h);let f=[-1,-.74,-.32,.32,.74,1],d=f.length,p=e+1,m=new Float32Array(p*d*3),g=new Float32Array(p*d*3),v=new Float32Array(p*d*2),x=new Float32Array(p*d*3),E=new Uint32Array(e*(d-1)*6),A=.022;for(let J=0;J<p;J++){let W=J%e,w=(W-1+e)%e,C=(W+1)%e,y=t.X[W],M=t.Z[W],R=t.H[W]+A,L=t.TX[W],T=t.TZ[W],P=-T,b=L,I=(t.H[C]-t.H[w])*.5,U=-L*I,q=1,pt=-T*I,Y=Math.hypot(U,q,pt)||1;U/=Y,q/=Y,pt/=Y;let B=t.raceLat[W],Z=Ct(Math.abs(t.K[(W+18)%e])*38,0,.14),F=J/16;for(let O=0;O<d;O++){let V=f[O],K=V*n,X=J*d+O;m[X*3]=y+P*K,m[X*3+1]=R,m[X*3+2]=M+b*K,g[X*3]=U,g[X*3+1]=q,g[X*3+2]=pt,v[X*2]=V*.5+.5,v[X*2+1]=F;let G=Math.abs(V-B),ot=Math.exp(-G*G*7.5)*(.2+Z),ht=Math.abs(V)>.95?.9:1,ut=(1-ot)*ht;x[X*3]=ut,x[X*3+1]=ut,x[X*3+2]=ut}}let D=0;for(let J=0;J<e;J++){let W=J*d,w=(J+1)*d;for(let C=0;C<d-1;C++){let y=W+C,M=W+C+1,R=w+C,L=w+C+1;E[D++]=y,E[D++]=M,E[D++]=L,E[D++]=y,E[D++]=L,E[D++]=R}}let k=new te;k.setAttribute("position",new xt(m,3)),k.setAttribute("normal",new xt(g,3)),k.setAttribute("uv",new xt(v,2)),k.setAttribute("color",new xt(x,3)),k.setIndex(new xt(E,1)),k.computeBoundingSphere();let H=In(new Qe({map:h,vertexColors:!0,roughness:.78,metalness:.04,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),Q=new ce(k,H);Q.receiveShadow=!0,Q.castShadow=!1,Q.matrixAutoUpdate=!1,Q.updateMatrix(),this.group.add(Q),this._roadMeshes.push(Q),this._roadDisposables.push(k,H);let tt={ocean:[[0,.72,.84],[.95,.96,.98]],badlands:[[.78,.25,.14],[.96,.92,.84]],nether:[[.98,.34,.09],[.88,.84,.82]],desert:[[.82,.14,.14],[.96,.92,.84]]}[i]||[[.85,.14,.14],[.95,.95,.95]],rt=[],gt=[],ft=[],St=[],dt=(J,W)=>{let w=[n-.14,n+.32,n+1.18,n+1.24],C=[.022,.145,.055,-.18],y=[.76,1,.92,.58];for(let M=0;M<e;M++){if(!J[M])continue;let R=(M+1)%e,L=tt[M>>1&1],T=t.X[M],P=t.Z[M],b=t.H[M],I=-t.TZ[M]*W,U=t.TX[M]*W,q=t.X[R],pt=t.Z[R],Y=t.H[R],B=-t.TZ[R]*W,Z=t.TX[R]*W;for(let F=0;F<3;F++){let O=rt.length/3,V=w[F],K=w[F+1],X=C[F],G=C[F+1],ot=y[F],ht=y[F+1],ut=F===2?.15:F===0?.92:.98,lt=F===2?.98:F===0?-.38:.18,j=I*lt,et=U*lt,nt=B*lt,_t=Z*lt;rt.push(T+I*V,b+X,P+U*V,T+I*K,b+G,P+U*K,q+B*K,Y+G,pt+Z*K,q+B*V,Y+X,pt+Z*V),gt.push(j,ut,et,j,ut,et,nt,ut,_t,nt,ut,_t),ft.push(L[0]*ot,L[1]*ot,L[2]*ot,L[0]*ht,L[1]*ht,L[2]*ht,L[0]*ht,L[1]*ht,L[2]*ht,L[0]*ot,L[1]*ot,L[2]*ot),W>0?St.push(O,O+1,O+2,O,O+2,O+3):St.push(O,O+2,O+1,O,O+3,O+2)}}};if(dt(t.kerbP,1),dt(t.kerbM,-1),rt.length){let J=new te;J.setAttribute("position",new Yt(rt,3)),J.setAttribute("normal",new Yt(gt,3)),J.setAttribute("color",new Yt(ft,3)),J.setIndex(St),J.computeBoundingSphere();let W=In(new Qe({vertexColors:!0,roughness:.62,metalness:.02})),w=new ce(J,W);w.receiveShadow=!0,w.castShadow=!0,w.matrixAutoUpdate=!1,w.updateMatrix(),this.group.add(w),this._roadMeshes.push(w),this._roadDisposables.push(J,W)}let Mt=[],wt=[],at=[],Rt=[],Et=(J,W,w,C,y,M,R,L=.032)=>{let T=(Math.round(J)%e+e)%e,P=(Math.round(W)%e+e)%e,b=t.X[T],I=t.Z[T],U=t.H[T]+L,q=-t.TZ[T],pt=t.TX[T],Y=t.X[P],B=t.Z[P],Z=t.H[P]+L,F=-t.TZ[P],O=t.TX[P],V=Mt.length/3;Mt.push(b+q*w,U,I+pt*w,b+q*C,U,I+pt*C,Y+F*C,Z,B+O*C,Y+F*w,Z,B+O*w),wt.push(0,1,0,0,1,0,0,1,0,0,1,0),at.push(y,M,R,y,M,R,y,M,R,y,M,R),Rt.push(V,V+1,V+2,V,V+2,V+3)};Et(-1.4,-.8,-(n-.55),n-.55,.94,.94,.94,.03);let Nt=Math.min(2.6,n*.34),he=.22;for(let J=0;J<10;J++){let W=e-8-J*8,C=(J&1?1:-1)*Math.min(n*.42,3.6),y=C-Nt*.5,M=C+Nt*.5;Et(W-.35,W,y,M,.93,.93,.94,.031),Et(W-3.2,W,y,y+he,.93,.93,.94,.031),Et(W-3.2,W,M-he,M,.93,.93,.94,.031),Et(W-1.15,W-.92,y+.35,M-.35,.96,.8,.12,.031)}if(Mt.length){let J=new te;J.setAttribute("position",new Yt(Mt,3)),J.setAttribute("normal",new Yt(wt,3)),J.setAttribute("color",new Yt(at,3)),J.setIndex(Rt),J.computeBoundingSphere();let W=In(new An({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),w=new ce(J,W);w.receiveShadow=!0,w.matrixAutoUpdate=!1,w.updateMatrix(),this.group.add(w),this._roadMeshes.push(w),this._roadDisposables.push(J,W)}}_coastSetup(t){let e=t.sea,n=8,i=-1700,s=-1900,r=450,l=560,u=(a,o)=>{let h=!1;for(let f=0,d=e.length-1;f<e.length;d=f++){let[p,m]=e[f],[g,v]=e[d];m>o!=v>o&&a<(g-p)*(o-m)/(v-m)+p&&(h=!h)}return h},c=new Float32Array(r*l);for(let a=0;a<l;a++)for(let o=0;o<r;o++){let h=i+o*n,f=s+a*n,d=1e9;for(let p=0,m=e.length-1;p<e.length;m=p++){let[g,v]=e[m],[x,E]=e[p],A=x-g,D=E-v,k=A*A+D*D,H=Ct(((h-g)*A+(f-v)*D)/k,0,1);d=Math.min(d,Math.hypot(g+A*H-h,v+D*H-f))}c[a*r+o]=u(h,f)?-d:d}this.coastF={f:c,G:n,x0:i,z0:s,W:r,H:l}}inland(t,e){let n=this.coastF,i=Ct((t-n.x0)/n.G,0,n.W-1.001),s=Ct((e-n.z0)/n.G,0,n.H-1.001),r=Math.floor(i),l=Math.floor(s),u=i-r,c=s-l,a=n.f,o=n.W;return Ut(Ut(a[l*o+r],a[l*o+r+1],u),Ut(a[(l+1)*o+r],a[(l+1)*o+r+1],u),c)}inTunnel(t){let e=this.B.tunnel;return!!e&&t>=e[0]&&t<=e[1]}_bridgeSetup(t){let e=this.track,n=e.N,i=1e18,s=0,r=0;for(let u=0;u<n;u+=4)for(let c=u+300;c<n;c+=4){if(n-(c-u)<300)continue;let a=(e.X[u]-e.X[c])**2+(e.Z[u]-e.Z[c])**2;a<i&&(i=a,s=u,r=c)}for(let u=-4;u<=4;u++)for(let c=-4;c<=4;c++){let a=(s+u+n)%n,o=(r+c+n)%n,h=(e.X[a]-e.X[o])**2+(e.Z[a]-e.Z[o])**2;h<i&&(i=h,s=a,r=o)}e.setCrossing(s,r,this.hw+7);let l=e.H[s]+10.5-e.H[r];if(l>0){let u=Math.min(l*.4,Math.max(0,e.H[s]-t-.5)),c=l-u,a=(o,h)=>{let f=Math.max(140,28*h);for(let d=-Math.ceil(f);d<=Math.ceil(f);d++){let p=(o+d+n)%n;e.H[p]+=h*.5*(1+Math.cos(Math.PI*d/f))}};a(r,c),u>0&&a(s,-u)}}buildBridge(t,e,n,i){let s=this.track,r=s.cross,l=this.A;if(!(t>r.x+60||t+n<r.x-60||e>r.z+60||e+n<r.z-60))for(let u=e-1;u<=e+n;u++)for(let c=t-1;c<=t+n;c++){if(Math.abs(c-r.x)>60||Math.abs(u-r.z)>60)continue;let a=s._nearWin(c+.5,u+.5,r.iLow,s.qa),o=a.d;if(o>r.R+1.5)continue;let h=s._nearWin(c+.5,u+.5,r.iUp,s.qb);if(h.d>this.hw+1.4)continue;let f=Math.round(h.h)-1,d=$(r.R-8,r.R+1.5,o),p=z(c,u,74);i(c,f,u,h.d>this.hw+.4?l.grass:l.stone);let m=2+Math.round(d*5+p);for(let g=1;g<=m;g++)i(c,f-g,u,z(c,u+g,75)<.25?l.mossycobble:l.stone)}}structAt(t,e){let n=t+","+e;if(this.structCache.has(n))return this.structCache.get(n);let i=Ts(this,t,e);return i&&(i.vox=As(this,i),i.ground=new Map),this.structCache.set(n,i),i}structsNear(t,e,n,i){let s=this.structGrid,r=[];for(let l=Math.floor((t-130)/s);l<=Math.floor((n+130)/s);l++)for(let u=Math.floor((e-130)/s);u<=Math.floor((i+130)/s);u++){let c=this.structAt(l,u);c&&r.push(c)}return r}netherRegion(t,e){let n=this.noise3.fbm(t/420+9,e/420-4,3);if(n>.22)return"crimson";if(n<-.25)return"warped";let i=this.noise2.n2(t/34,e/34);return i>.45?"soul":i<-.5?"basalt":"rack"}terrainRaw(t,e,n){let i=this.noise,s=this.noise2,r=this.noise3,l=this.B,u=l.base,c=$(28,210,n),a=t+55*r.n2(t/340+7.1,e/340-3.3),o=e+55*r.n2(t/340-11.7,e/340+5.9),h;switch(this.st){case"taiga":{let f=42*i.fbm(a/520,o/520,4)+16*i.fbm(a/170,o/170,3)+4*i.fbm(a/40,o/40,2),d=$(-.55,.15,s.fbm(t/1500+3,e/1500,3)),p=190*Math.pow(i.ridge(a/600,o/600,5),2.1)*d*(.15+.85*c);h=u+f+p;let m=Math.abs(s.n2(a/900,o/900)),g=(1-$(.02,.07,m))*(.3+.7*c);h=Ut(h,this.water-4,g*$(this.water-6,this.water+30,h));break}case"jungle":{let f=34*i.fbm(a/380,o/380,4)+14*i.fbm(a/120,o/120,3)+4*i.fbm(a/40,o/40,2),d=$(0,.45,s.fbm(t/800,e/800,2)),p=85*Math.pow(i.ridge(a/170,o/170,3),4)*d*(.2+.8*c);h=u+f+p;let m=Math.abs(s.n2(a/700,o/700)),g=1-$(.03,.09,m);h=Ut(h,this.water-5,g*.95);break}case"desert":{let f=18*Math.pow(i.ridge(a/80,o/200,3),1.5)+22*i.fbm(a/600,o/600,3)+6*i.fbm(a/160,o/160,2),d=s.fbm(t/650,e/650,4),p=$(.12,.2,d)*(34+22*i.fbm(t/170,e/170,2));p=Math.floor(p/6)*6+$(0,1,p%6/6)*0,h=u+f+p*(.1+.9*c);break}case"arctic":{let f=u+4+14*i.fbm(a/300,o/300,4)+4*i.fbm(a/60,o/60,2),d=u-9+3*i.fbm(a/90,o/90,3),p=1-$(70,210,n+60*s.n2(t/300,e/300)),m=$(-.1,.4,s.fbm(t/1300,e/1300,3)),g=170*Math.pow(i.ridge(a/520,o/520,5),2.5)*m*$(260,620,n);h=Ut(d,f,p)+g;break}case"shore":{let f=this.inland(t,e)+14*r.n2(t/90,e/90);if(f<0){h=this.water-3-Math.min(9,-f*.06)-2.5*i.fbm(t/30,e/30,2);break}let d=2.5+64*$(0,360,f)+10*i.fbm(a/160,o/160,3),p=120*Math.pow($(500,1900,f),1.3)*(.4+.6*i.ridge(a/380,o/380,4));h=this.water+d+p;let m=l.rock,g=Math.min(t-m[0],m[2]-t,e-m[1],m[3]-e)+18*s.n2(t/60,e/60);g>0&&(h=Math.max(h,this.water+4+52*$(0,22,g)+3*i.fbm(t/40,e/40,2)));break}case"darkforest":{h=u+4*i.fbm(a/520,o/520,3)+2*i.fbm(a/120,o/120,2)+30*Math.pow(i.ridge(a/900,o/900,3),2.5)*$(300,800,n);let f=$(.42,.55,s.fbm(t/160,e/160,2))*$(40,90,n);h=Ut(h,this.water-3,f);break}case"cherry":{let f=24*i.fbm(a/420,o/420,4)+9*i.fbm(a/130,o/130,3),d=$(-.4,.2,s.fbm(t/1300,e/1300,3)),p=150*Math.pow(i.ridge(a/560,o/560,5),2.2)*d*(.1+.9*c);h=u+f+p;let m=Math.abs(s.n2(a/800,o/800));h=Ut(h,this.water-3,(1-$(.02,.06,m))*$(50,120,n));break}case"peaks":{let f=u+5*i.fbm(a/400,o/400,3)+3*i.fbm(a/110,o/110,2),d=300*Math.pow(i.ridge(a/420,o/420,5),1.9)*$(70,420,n),p=90*Math.pow(i.ridge(a/150,o/150,3),3)*$(60,240,n);h=f+d+p;break}case"ocean":{let f=1.2*Math.pow(i.ridge(t/14,e/34,2),2),d=14*Math.pow(Math.max(0,s.fbm(a/110,o/110,3)),1.5)*(.3+.7*c),p=Math.abs(r.n2(a/520,o/520)),m=(1-$(.02,.07,p))*26*$(40,120,n);h=u+6*i.fbm(a/300,o/300,3)+3*i.fbm(a/70,o/70,2)+f+d-m+60*Math.pow(i.ridge(a/700,o/700,4),3)*$(250,700,n);break}case"badlands":{let f=u+3*i.fbm(a/300,o/300,3),d=s.fbm(t/520,e/520,4),p=$(.05,.13,d)*(34+26*i.fbm(t/190,e/190,2));p=Math.floor(p/5)*5;let m=$(-.05,-.25,d)*$(30,90,n),g=Math.max(0,r.n2(t/11,e/11)-.5)/.5,v=m*Math.floor(Math.pow(g,.55)*42/3)*3;h=f+p*(.15+.85*c)+v;break}case"meadow":{let f=30*i.fbm(a/460,o/460,4)+12*i.fbm(a/150,o/150,3),d=$(-.55,.15,s.fbm(t/1500+3,e/1500,3)),p=200*Math.pow(i.ridge(a/600,o/600,5),2.1)*d*(.12+.88*c);h=u+f+p;break}case"plains":{let f=7*i.fbm(a/650,o/650,3)+3*i.fbm(a/180,o/180,2),d=60*Math.pow(i.ridge(a/900,o/900,4),2.4)*$(380,900,n);h=u+f+d;let p=Math.abs(s.n2(a/1100,o/1100));h=Ut(h,this.water-3,(1-$(.015,.05,p))*$(60,140,n));break}case"nether":{let f=40*i.fbm(a/420,o/420,4)+16*i.fbm(a/130,o/130,3)+6*i.fbm(a/45,o/45,2),d=95*Math.pow(i.ridge(a/260,o/260,4),3)*(.2+.8*c),p=$(-.1,.3,s.fbm(t/520,e/520,3))*c;h=u+f+d-p*48;break}}return h+this.detail(t,e,n)}detail(t,e,n){if(n<12)return 0;let i=this.noise,s=this.noise3,r=$(12,24,n),l=Math.max(0,this.noise2.fbm(t/47+5,e/47-2,2)-.18);switch(this.st){case"taiga":return r*(3.2*s.fbm(t/24,e/24,3)+1.2*i.n2(t/7.5,e/7.5)+16*l);case"jungle":return r*(3.8*s.fbm(t/20,e/20,3)+1.4*i.n2(t/6.5,e/6.5)+20*l);case"desert":return r*(3.5*Math.pow(i.ridge(t/16,e/34,2),2)+1.2*s.fbm(t/22,e/22,2)+9*l);case"arctic":return r*(2.6*s.fbm(t/18,e/30,3)+.8*i.n2(t/6,e/6)+12*l);case"nether":return r*(4.2*s.fbm(t/16,e/16,3)+1.8*i.n2(t/5.5,e/5.5)+18*l);case"shore":return this.inland(t,e)<6?0:r*(1.6*s.fbm(t/20,e/20,2)+9*l);case"darkforest":return r*(1.4*s.fbm(t/22,e/22,2)+.6*i.n2(t/7,e/7)+6*l);case"cherry":return r*(2.2*s.fbm(t/22,e/22,3)+.8*i.n2(t/7,e/7)+11*l);case"peaks":return r*(3*s.fbm(t/18,e/18,3)+1.2*i.n2(t/6,e/6)+14*l);case"ocean":return r*(1*s.fbm(t/16,e/16,2)+5*l);case"badlands":return r*(.8*s.fbm(t/24,e/24,2)+3*l);case"meadow":return r*(2.6*s.fbm(t/24,e/24,3)+.9*i.n2(t/7.5,e/7.5)+13*l);case"plains":return r*(1*s.fbm(t/26,e/26,2)+.4*i.n2(t/8,e/8)+3*l)}return 0}runoff(t,e){return this.st==="shore"?this.hw+1.2:this.hw+1.6+3.4*(.5+.5*this.noise3.n2(t/41+3.7,e/41-8.1))}column(t,e){let n=this.col,i=this.A,s=this.B,r=this.track.near(t+.5,e+.5,!1);n.d=r.d,n.s=r.s,n.fluid=0,n.band=0;let l=r.d<60?this.runoff(t+.5,e+.5):this.hw+4;if(r.d<l){if(n.smooth=1,n.h=r.h,n.raw=r.h,r.d<this.hw)n.kind=1,n.top=this.pathTile(t,e,r),n.sideTop=n.top,n.sub=this.st==="nether"?i.nether_brick:i.stone_brick,n.deep=n.sub;else{n.kind=2;let h=this.track.K[r.i];(h>.0048&&r.lat<0||h<-.0048&&r.lat>0)&&r.d<this.hw+3.6?(n.top=this.st==="desert"?i.sand:this.st==="badlands"?i.red_sand:this.st==="nether"?i.nether_sand:i.gravel,n.sideTop=n.top,n.sub=n.top,n.deep=i.stone):this.surfaceTiles(n,Math.floor(n.h),t,e,!1)}return n}n.smooth=0,n.kind=0;let u=r.h,c=r.d,a=this.terrainRaw(t,e,c),o;if(c>1e8)o=Math.round(a);else{let h=a-u,f=$(l-.5,l+3.5+.5*Math.abs(h),c);o=Math.round(Ut(u,a,f))}return n.raw=o,s.ice&&o<this.water?(n.h=this.water,n.top=i.ice,n.sideTop=i.packed_ice,n.sub=i.packed_ice,n.deep=i.stone,n):(n.h=o,this.surfaceTiles(n,o,t,e,!1),o<this.water&&!this.under?n.fluid=1:o<this.lava&&(n.fluid=2),n)}pathTile(t,e,n){let i=this.A,s=this.track,r=t+.5-this.start.x,l=e+.5-this.start.z,u=r*this.start.tx+l*this.start.tz,c=this.pathTiles,a=z(t,e,5),o=this.noise2.n2(t/9,e/9);return o>.4?c[1%c.length]:o<-.5?c[2%c.length]:c[Math.floor(a*a*c.length)]}surfaceTiles(t,e,n,i){let s=this.A,r=this.B,l=r.base;if(t.kind===0&&e>=this.water+1){let u=this.noise2.fbm(n/47+5,i/47-2,2),c=this.noise3.n2(n/13+40,i/13-7),a=z(n,i,61);if(u>.36+.05*c){let o=this.st;if(o==="taiga"||o==="jungle"){t.top=a<.45?s.mossycobble:a<.8?s.stone:s.cobble,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;return}if(o==="desert"&&e<=l+20){t.top=a<.7?s.desert_stone:s.desert_sandstone,t.sideTop=s.desert_stone,t.sub=s.desert_stone,t.deep=s.desert_stone;return}if(o==="arctic"&&a<.55){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;return}}if(this.st==="taiga"&&e<l+48){if(c>.42){t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side,t.sub=s.dirt,t.deep=s.stone;return}if(c<-.62){t.top=a<.6?s.gravel:s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}if(Math.abs(c)<.025){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}}if(this.st==="jungle"&&e<l+48){if(c<-.6){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}if(c>.6){t.top=s.mossycobble,t.sideTop=s.mossycobble,t.sub=s.dirt,t.deep=s.stone;return}}if(this.st==="desert"&&e<=l+20){if(c>.55){t.top=s.desert_sandstone,t.sideTop=s.desert_sandstone,t.sub=s.desert_sandstone,t.deep=s.desert_stone;return}if(c<-.6){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.sandstone;return}}if(this.st==="arctic"&&c<-.62&&a<.6){t.top=s.gravel,t.sideTop=s.gravel,t.sub=s.permafrost,t.deep=s.stone;return}}switch(this.st){case"desert":e>l+20?(t.top=s.red_sand,t.sideTop=s.tc_orange,t.sub=s.tc_orange,t.deep=s.tc_red,t.band=1):e<this.water+2&&t.kind!==2?(t.top=e<this.water+1?s.sand:s.grass,t.sideTop=e<this.water+1?s.sand:s.grass_side,t.sub=s.sand,t.deep=s.sandstone):(t.top=t.kind===2?s.sand:s.desert_sand,t.sideTop=t.top,t.sub=t.top,t.deep=s.desert_sandstone);break;case"jungle":if(e<this.water+1){t.top=s.clay,t.sideTop=s.clay,t.sub=s.dirt,t.deep=s.stone;break}if(e>l+48){t.top=s.stone,t.sideTop=s.mossycobble,t.sub=s.stone,t.deep=s.stone;break}t.kind===2||this.noise2.n2(n/14,i/14)>.2?(t.top=s.grass,t.sideTop=s.grass_side):(t.top=s.litter,t.sideTop=s.litter_side),t.sub=s.dirt,t.deep=s.stone;break;case"taiga":{let u=5*this.noise2.n2(n/22,i/22);if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.stone;break}if(e>l+95+u){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>l+70+u){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}if(e>l+48+u){t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side,t.sub=s.dirt,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"nether":{let u=this.netherRegion(n,i);t.sub=s.netherrack,t.deep=s.netherrack,t.sideTop=s.netherrack,u==="crimson"?t.top=s.crimson_nylium:u==="warped"?t.top=s.warped_nylium:u==="soul"?(t.top=s.nether_sand,t.sideTop=s.soul_soil,t.sub=s.soul_soil):u==="basalt"?(t.top=s.basalt_top,t.sideTop=s.basalt,t.sub=s.basalt):t.top=s.netherrack;break}case"shore":{let u=this.inland(n,i),c=z(n,i,63);if(e<this.water){if(this.noise2.n2(n/34,i/34)+.3*this.noise3.n2(n/9,i/9)>.25&&e>this.water-9){let o=[s.coral_pink,s.coral_yellow,s.coral_blue,s.coral_purple];t.top=o[Math.floor(z(Math.floor(n/3),Math.floor(i/3),64)*4)],t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}t.top=e<this.water-8?s.gravel:s.sand,t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}if(u<22&&e<this.water+5){t.top=c<.45?s.stone:c<.7?s.gravel:s.sand,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}if(e>this.water+150){t.top=e>this.water+260?s.snow:s.stone,t.sideTop=t.top===s.snow?s.snow_side:s.stone,t.sub=s.stone,t.deep=s.stone;break}if(this.noise2.n2(n/21,i/21)>.42){t.top=c<.7?s.stone:s.gravel,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"darkforest":{if(e<this.water+1){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;break}let u=this.noise3.n2(n/17+3,i/17-9);u>.35?(t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side):u<-.55?(t.top=s.moss,t.sideTop=s.moss):(t.top=s.grass,t.sideTop=s.grass_side),t.sub=s.dirt,t.deep=s.stone;break}case"cherry":case"meadow":{let u=5*this.noise2.n2(n/22,i/22);if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.stone;break}if(e>l+110+u){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>l+80+u){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"peaks":{let u=6*this.noise2.n2(n/18,i/18),c=z(n,i,65);if(e<this.water+1){t.top=s.gravel,t.sideTop=s.gravel,t.sub=s.stone,t.deep=s.stone;break}if(e>l+170+u){t.top=c<.6?s.packed_ice:s.snow,t.sideTop=s.packed_ice,t.sub=s.packed_ice,t.deep=s.stone;break}if(e>l+55+u){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>l+22+u){t.top=c<.2?s.gravel:s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"ocean":{let u=this.noise2.fbm(n/110,i/110,3),c=z(n,i,66);if(u>.12&&this.noise3.n2(n/7,i/7)>-.3){let o=[s.coral_pink,s.coral_yellow,s.coral_blue,s.coral_purple];t.top=o[Math.floor(z(Math.floor(n/4),Math.floor(i/4),67)*4)],t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}let a=this.noise3.n2(n/23+5,i/23);t.top=a>.45?s.gravel:a<-.6?s.clay:c<.04?s.silver_sand:s.sand,t.sideTop=t.top===s.clay?s.clay:s.sand,t.sub=s.sand,t.deep=s.stone;break}case"badlands":{if(e<this.water+1){t.top=s.red_sand,t.sideTop=s.red_sand,t.sub=s.red_sand,t.deep=s.tc_orange;break}if(e>l+6){let u=e>l+26&&this.noise3.n2(n/60,i/60)>.1;t.top=u?z(n,i,68)<.6?s.dry_dirt:s.grass:s.red_sand,t.sideTop=s.tc_orange,t.sub=s.tc_orange,t.deep=s.tc_red,t.band=1;break}t.top=s.red_sand,t.sideTop=s.red_sand,t.sub=s.red_sand,t.deep=s.tc_orange;break}case"plains":{if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.dirt,t.deep=s.stone;break}let u=this.noise3.n2(n/30+11,i/30-4);if(t.kind===0&&u>.62){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"arctic":if(e>l+45+4*this.noise2.n2(n/14,i/14)&&this.noise2.n2(n/7,i/7)>.1){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.permafrost,t.deep=s.stone;break}}treeAtCell(t,e){let n=t*100003+e,i=this.treeCache.get(n);if(i!==void 0)return i;let s=this._treeAtCell(t,e);return this.treeCache.size>6e4&&this.treeCache.clear(),this.treeCache.set(n,s),s}_treeAtCell(t,e){let n=this.treeGrid,i=this.B.seed,s=this.st,r=this.A,l=t*n+Math.floor(z(t,e,i+1)*n),u=e*n+Math.floor(z(t,e,i+2)*n),c=this.noise3.fbm(l/260,u/260,2),a;switch(s){case"taiga":a=.3+.6*$(-.3,.25,c);break;case"jungle":a=.55+.4*$(-.3,.3,c);break;case"desert":a=.16;break;case"arctic":a=.1+.5*$(-.2,.35,c);break;case"nether":{let p=this.netherRegion(l,u);a=p==="crimson"||p==="warped"?.7:.28;break}case"shore":a=this.inland(l,u)<12?0:.12+.3*$(-.2,.35,c);break;case"plains":a=.05+.4*$(.15,.5,c);break;case"darkforest":a=.62+.36*$(-.4,.2,c);break;case"cherry":a=.3+.45*$(-.3,.3,c);break;case"peaks":a=.12+.4*$(-.2,.3,c);break;case"ocean":a=.2+.4*$(0,.4,this.noise2.fbm(l/110,u/110,3));break;case"badlands":a=.14;break;case"meadow":a=.04+.22*$(.2,.55,c);break}if(z(t,e,i)>a)return null;let o=this.column(l,u);if(o.d<this.hw+(s==="darkforest"?5:s==="plains"?9:7)+4*z(t,e,i+6)||o.fluid||o.smooth)return null;let h=z(t,e,i+3),f=this.B.base,d=null;if(s==="taiga")o.top===r.snow||o.top===r.stone||o.top===r.sand?d=null:o.h>f+40||o.top===r.coniferous_litter?d=h<.35?"tallspruce":h<.85?"spruce":"bush":d=h<.25?"oak":h<.45?"birch":h<.65?"tallspruce":h<.85?"spruce":h<.93?"bigoak":"bush";else if(s==="jungle")o.top===r.stone||o.top===r.clay?d=null:d=h<.24?"giant":h<.58?"jungle":h<.9?"bush":"oak";else if(s==="desert")d=o.band?null:o.h<this.water+4?h<.8?"palm":null:h<.82?"cactus":h<.92?"acacia":"deadbush";else if(s==="arctic")d=o.top===r.ice?h<.08?"spike":null:o.top===r.stone?null:h<.4?"tallspruce":h<.84?"spruce":"spike";else if(s==="nether"){let p=this.netherRegion(l,u);p==="crimson"?d=h<.82?"crimson":"glow":p==="warped"?d=h<.82?"warped":"glow":p==="basalt"?d=h<.72?"pillar":null:p==="soul"?d=h<.32?"spire":null:d=h<.38?"pillar":h<.72?"spire":"glow"}else s==="shore"?d=o.top!==r.grass?null:h<.42?"palm":h<.72?"oak":h<.88?"birch":"bush":s==="plains"?d=o.top!==r.grass?null:h<.38?"oak":h<.58?"bigoak":h<.78?"birch":"bush":s==="darkforest"?d=o.top===r.dirt?null:h<.7?"darkoak":h<.8?"redmush":h<.88?"brownmush":h<.95?"oak":"bush":s==="cherry"?d=o.top!==r.grass?null:h<.35?"bigcherry":h<.84?"cherry":h<.94?"cbush":"oak":s==="peaks"?d=o.top===r.snow||o.top===r.packed_ice?h<.16?"spike":null:o.top===r.grass?h<.4?"tallspruce":h<.9?"spruce":"bush":h<.3?"spruce":null:s==="ocean"?d=h<.78?"coral":"pillar_p":s==="badlands"?d=o.top===r.grass||o.top===r.dry_dirt?h<.7?"oak":"deadbush":o.band?null:h<.62?"cactus":"deadbush":s==="meadow"&&(d=o.top!==r.grass?null:h<.35?"oak":h<.55?"bigoak":h<.8?"birch":"bush");return d?{type:d,x:l,z:u,y:o.h,r:z(t,e,i+4),h2:z(t,e,i+5)}:null}buildTree(t,e){let n=this.A,{x:i,y:s,z:r}=t,l=t.r,u=(c,a,o,h,f,d,p=.8)=>{let m=Math.ceil(Math.max(h,f));for(let g=-m;g<=m;g++)for(let v=-m;v<=m;v++)for(let x=-m;x<=m;x++){let E=(v*v+x*x)/(h*h)+g*g/(f*f);E>1.05||E>.62&&z(c+v*7+g*3,o+x*13+g*31,9)>p||e(c+v,a+g,o+x,d,!0)}};switch(t.type){case"oak":{let c=5+Math.floor(l*3);for(let a=0;a<c;a++)e(i,s+a,r,n.tree);u(i,s+c-1,r,2.7,2.2,n.leaves,.7);break}case"bigoak":{let c=8+Math.floor(l*4);for(let o=0;o<c;o++)e(i,s+o,r,n.tree);let a=[[1,0],[-1,0],[0,1],[0,-1]];for(let o=0;o<4;o++){let[h,f]=a[o],d=s+c-4+(o&1);for(let p=1;p<=3;p++)e(i+h*p,d+(p>>1),r+f*p,n.tree);u(i+h*3,d+2,r+f*3,2.6,1.8,n.leaves,.7)}u(i,s+c,r,3.4,2.6,n.leaves,.7);break}case"birch":{let c=6+Math.floor(l*4);for(let a=0;a<c;a++)e(i,s+a,r,n.aspen);u(i,s+c-1,r,2.2,2.6,n.aspen_leaves,.75);break}case"spruce":case"tallspruce":{let c=t.type==="tallspruce",a=(c?15:9)+Math.floor(l*(c?10:9)),o=this.st==="arctic"||s>this.B.base+55;for(let f=0;f<a;f++)e(i,s+f,r,n.pine);let h=c?5:3;for(let f=h;f<=a+1;f++){let d=(a+1-f)/(a-h+1),p=f%3===0?.65:f%3===1?-.35:.25,m=f===a+1?0:Math.max(0,Math.round(d*(c?4.2:3.4)+p));for(let g=-m;g<=m;g++)for(let v=-m;v<=m;v++)g*g+v*v>m*m+.6||(g===0&&v===0&&f<a||e(i+g,s+f,r+v,n.pine_needles,!0),o&&f&1&&g*g+v*v>(m-1)*(m-1)&&m>0&&e(i+g,s+f+1,r+v,n.snow,!1,!0))}o&&e(i,s+a+2,r,n.snow,!1,!0);break}case"giant":{let c=20+Math.floor(l*10);for(let a=0;a<c;a++)for(let o=0;o<2;o++)for(let h=0;h<2;h++)e(i+o,s+a,r+h,n.jungletree);u(i,s+c,r,5.5,2.4,n.jungleleaves,.7);for(let a=0;a<14;a++){let o=a*.45+t.h2*6,h=i+Math.round(Math.cos(o)*5),f=r+Math.round(Math.sin(o)*5),d=3+Math.floor(z(h,f,5)*9);for(let p=1;p<=d;p++)e(h,s+c-1-p,f,n.vine,!0)}for(let a=0;a<3;a++){let o=t.h2*6.28+a*2.1,h=s+Math.floor(c*(.5+.12*a)),f=Math.round(Math.cos(o)*4),d=Math.round(Math.sin(o)*4);for(let p=1;p<=4;p++)e(i+Math.round(f*p/4),h+(p>>1),r+Math.round(d*p/4),n.jungletree);u(i+f,h+3,r+d,3,1.6,n.jungleleaves,.7)}break}case"jungle":{let c=9+Math.floor(l*8);for(let a=0;a<c;a++)e(i,s+a,r,n.jungletree);u(i,s+c,r,3.3,1.8,n.jungleleaves,.7);for(let a=0;a<6;a++){let o=a*1.05+t.h2*6,h=i+Math.round(Math.cos(o)*3),f=r+Math.round(Math.sin(o)*3),d=2+Math.floor(z(h,f,5)*6);for(let p=1;p<=d;p++)e(h,s+c-1-p,f,n.vine,!0)}break}case"bush":{let c=this.st==="jungle"?n.jungleleaves:n.leaves;e(i,s,r,this.st==="jungle"?n.jungletree:n.tree),u(i,s+1,r,2.2,1.4,c,.6);break}case"darkoak":{let c=6+Math.floor(l*4);for(let a=0;a<c;a++)for(let o=0;o<2;o++)for(let h=0;h<2;h++)e(i+o,s+a,r+h,n.darkoak);u(i,s+c,r,4.6+l,1.8,n.darkoak_leaves,.72),u(i,s+c+2,r,3.2,1.4,n.darkoak_leaves,.7);break}case"redmush":{let c=5+Math.floor(l*4);for(let a=0;a<c;a++)e(i,s+a,r,n.mush_stem);for(let a=-2;a<=1;a++)for(let o=-3;o<=3;o++)for(let h=-3;h<=3;h++){let f=a===1?2:3,d=Math.max(Math.abs(o),Math.abs(h));d>f||a<1&&d<f||a===1&&d===f&&Math.abs(o)===Math.abs(h)||Math.abs(o)===3&&Math.abs(h)===3||e(i+o,s+c+a,r+h,n.mush_red)}break}case"brownmush":{let c=5+Math.floor(l*4);for(let a=0;a<c;a++)e(i,s+a,r,n.mush_stem);for(let a=-4;a<=4;a++)for(let o=-4;o<=4;o++)!(Math.abs(a)===4&&Math.abs(o)>=3)&&!(Math.abs(o)===4&&Math.abs(a)>=3)&&e(i+a,s+c,r+o,n.mush_brown);break}case"cherry":case"bigcherry":{let c=t.type==="bigcherry",a=(c?6:4)+Math.floor(l*2);for(let f=0;f<a;f++)e(i,s+f,r,n.cherry_log);let o=t.h2*6.28,h=c?[0,2.1,4.2]:[0,Math.PI];for(let f=0;f<h.length;f++){let d=o+h[f],p=Math.round(Math.cos(d)),m=Math.round(Math.sin(d)),g=i,v=r,x=s+a-1,E=c?4:3;for(let D=1;D<=E;D++)g+=p,v+=m,x+=1,e(g,x,v,n.cherry_log);let A=f===0?2.5:2.1;u(g,x+2,v,(c?4.2:3.6)+l*.8,A,n.cherry_leaves,.78);for(let D=0;D<(c?9:7);D++){let k=D*.8+t.h2*5,H=g+Math.round(Math.cos(k)*3),Q=v+Math.round(Math.sin(k)*3),tt=1+Math.floor(z(H,Q,12)*3);for(let rt=0;rt<tt;rt++)e(H,x-rt,Q,n.cherry_leaves,!0)}}break}case"cbush":{e(i,s,r,n.cherry_log),u(i,s+1,r,2.2,1.4,n.cherry_leaves,.6);break}case"coral":{let c=[n.coral_pink,n.coral_yellow,n.coral_blue,n.coral_purple],a=c[Math.floor(l*4)],o=c[Math.floor(t.h2*4)];u(i,s,r,1.6+l*1.4,1.3,a,.8);for(let h=0;h<4;h++){let f=h*1.57+t.h2*3,d=2+Math.floor(z(i+h,r,13)*4),p=i+Math.round(Math.cos(f)*1.5),m=r+Math.round(Math.sin(f)*1.5);for(let g=0;g<d;g++)e(p,s+1+g,m,h&1?o:a),g===d-2&&(p+=Math.round(Math.cos(f)),m+=Math.round(Math.sin(f)))}break}case"pillar_p":{let c=3+Math.floor(l*l*14);for(let a=0;a<c;a++)for(let o=0;o<2;o++)for(let h=0;h<2;h++)e(i+o,s+a,r+h,z(i+o,s+a,r+h)<.35?n.mossycobble:n.stone);break}case"cactus":{let c=3+Math.floor(l*4);for(let a=0;a<c;a++)e(i,s+a,r,n.cactus);if(c>=5){let a=t.h2<.5?1:0,o=a?0:1,h=s+2;if(e(i+a,h,r+o,n.cactus),e(i+a*2,h,r+o*2,n.cactus),e(i+a*2,h+1,r+o*2,n.cactus),c>=6){let f=s+3;e(i-a,f,r-o,n.cactus),e(i-a*2,f,r-o*2,n.cactus),e(i-a*2,f+1,r-o*2,n.cactus)}}break}case"deadbush":e(i,s,r,n.acacia);break;case"palm":{let c=6+Math.floor(l*4),a=t.h2<.5?1:-1,o=i;for(let f=0;f<c;f++)f===Math.floor(c*.6)&&(o+=a),e(o,s+f,r,n.jungletree);let h=s+c;e(o,h,r,n.leaves,!0);for(let[f,d]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){let p=f&&d?2:3;for(let m=1;m<=p;m++)e(o+f*m,h-(m===p?1:0),r+d*m,n.leaves,!0)}break}case"acacia":{let c=5+Math.floor(l*2),a=t.h2<.5?1:-1;for(let o=0;o<c;o++)e(i+(o>2?a:0),s+o,r,n.acacia);for(let o=-3;o<=3;o++)for(let h=-3;h<=3;h++)o*o+h*h<=10&&e(i+a+o,s+c,r+h,n.acacia_leaves,!0);for(let o=-1;o<=1;o++)for(let h=-1;h<=1;h++)e(i+a+o,s+c+1,r+h,n.acacia_leaves,!0);break}case"spike":{let c=9+Math.floor(l*l*26);for(let a=0;a<c;a++){let o=a<c*.35?1:0;for(let h=-o;h<=o;h++)for(let f=-o;f<=o;f++){if(Math.abs(h)+Math.abs(f)>o)continue;let d=h===0&&f===0&&a<c-2?n.blue_ice:a===c-1?n.snow:n.packed_ice;e(i+h,s+a,r+f,d)}}break}case"pillar":{let c=5+Math.floor(l*l*22),a=l>.55?2:1;for(let o=0;o<c;o++)for(let h=0;h<a;h++)for(let f=0;f<a;f++)e(i+h,s+o,r+f,o===c-1?n.basalt_top:o>1&&z(i+h,s+o,r+f)<.07?n.shroomlight:n.basalt);t.h2<.45&&u(i,s+c,r,1.6,1.2,n.glowstone,.8);break}case"spire":{let c=10+Math.floor(l*l*30);for(let a=0;a<c;a++){let o=Math.max(0,Math.round((1-a/c)*2.4));for(let h=-o;h<=o;h++)for(let f=-o;f<=o;f++)h*h+f*f<=o*o+.5&&e(i+h,s+a,r+f,n.netherrack)}break}case"glow":u(i,s+1,r,1.5,1.2,n.glowstone,.8);break;case"crimson":case"warped":{let c=t.type==="crimson",a=5+Math.floor(l*9),o=c?n.crimson_stem:n.warped_stem,h=c?n.wart:n.warped_wart;for(let d=0;d<a;d++)e(i,s+d,r,o);let f=2.4+l*1.6;for(let d=-2;d<=1;d++)for(let p=-4;p<=4;p++)for(let m=-4;m<=4;m++){let g=p*p+m*m,v=f*(d===1?.6:1);g>v*v||d<0&&g<(v-1.2)*(v-1.2)||e(i+p,s+a+d,r+m,z(i+p*3,r+m*5+d,3)<.12?n.shroomlight:h)}if(c)for(let d=0;d<6;d++){let p=d*1.05+t.h2*6,m=i+Math.round(Math.cos(p)*(f-.8)),g=r+Math.round(Math.sin(p)*(f-.8)),v=2+Math.floor(z(m,g,8)*5);for(let x=1;x<=v;x++)e(m,s+a-2-x,g,n.wart,!0)}break}}}treeProxy(t){let e=this.A,n=t.r;switch(t.type){case"oak":return{y0:3,y1:7+n*2,rad:2.5,tile:e.leaves_o,trunk:e.tree};case"bigoak":return{y0:5,y1:12+n*4,rad:4.5,tile:e.leaves_o,trunk:e.tree};case"birch":return{y0:4,y1:9+n*4,rad:2,tile:e.aspen_leaves_o,trunk:e.aspen};case"spruce":return{y0:2,y1:10+n*10,rad:2.2,tile:e.pine_needles_o,trunk:e.pine,cone:!0};case"tallspruce":return{y0:4,y1:16+n*10,rad:3,tile:e.pine_needles_o,trunk:e.pine,cone:!0};case"giant":return{y0:14,y1:24+n*10,rad:5.5,tile:e.jungleleaves_o,trunk:e.jungletree};case"jungle":return{y0:7,y1:11+n*8,rad:3,tile:e.jungleleaves_o,trunk:e.jungletree};case"bush":return{y0:0,y1:2.5,rad:2,tile:this.st==="jungle"?e.jungleleaves_o:e.leaves_o};case"acacia":return{y0:5,y1:7,rad:3.2,tile:e.acacia_leaves_o,trunk:e.acacia};case"cactus":return{y0:0,y1:3+n*4,rad:.6,tile:e.cactus};case"darkoak":return{y0:5,y1:10+n*4,rad:4.8,tile:e.darkoak_leaves_o,trunk:e.darkoak};case"redmush":return{y0:5+n*4-2,y1:5+n*4+2,rad:3,tile:e.mush_red,trunk:e.mush_stem};case"brownmush":return{y0:5+n*4,y1:6+n*4,rad:4,tile:e.mush_brown,trunk:e.mush_stem};case"cherry":return{y0:4,y1:10+n*2,rad:4.4,tile:e.cherry_leaves_o,trunk:e.cherry_log};case"bigcherry":return{y0:5,y1:13+n*2,rad:5.4,tile:e.cherry_leaves_o,trunk:e.cherry_log};case"cbush":return{y0:0,y1:2.5,rad:2,tile:e.cherry_leaves_o};case"coral":return{y0:0,y1:3+n*3,rad:2,tile:e.coral_pink};case"pillar_p":return{y0:0,y1:3+n*n*14,rad:1,tile:e.stone};case"palm":return{y0:5,y1:7+n*4,rad:2.5,tile:e.leaves_o,trunk:e.jungletree};case"spike":return{y0:0,y1:8+n*n*26,rad:1,tile:e.packed_ice};case"pillar":return{y0:0,y1:4+n*n*22,rad:n>.55?1:.5,tile:e.basalt};case"spire":return{y0:0,y1:10+n*n*30,rad:1.8,tile:e.netherrack,cone:!0};case"glow":return{y0:0,y1:2.5,rad:1.4,tile:e.glowstone};case"crimson":return{y0:5+n*9-2,y1:5+n*9+1.5,rad:2.6+n*1.6,tile:e.wart,trunk:e.crimson_stem};case"warped":return{y0:5+n*9-2,y1:5+n*9+1.5,rad:2.6+n*1.6,tile:e.warped_wart,trunk:e.warped_stem}}return null}decorAtCell(t,e){let n=t*100003+e,i=this.decorCache.get(n);if(i!==void 0)return i;let s=this._decorAtCell(t,e);return this.decorCache.size>6e4&&this.decorCache.clear(),this.decorCache.set(n,s),s}_decorAtCell(t,e){let n=Zt,i=this.B.seed+500,s=this.st,r=this.A,l=t*n+1+Math.floor(z(t,e,i+1)*(n-2)),u=e*n+1+Math.floor(z(t,e,i+2)*(n-2)),c={taiga:.2,jungle:.26,desert:.09,arctic:.12,nether:.14,shore:.14,plains:.1,darkforest:.22,cherry:.14,peaks:.16,ocean:.16,badlands:.1,meadow:.12}[s],a=this.track.near(l+.5,u+.5,!1),o=a.d<70?1.6:1;if(z(t,e,i)>c*o||a.d<this.runoff(l+.5,u+.5)+1.5+3*z(t,e,i+7))return null;let h=this.column(l,u);if(h.fluid||h.smooth||h.top===r.ice)return null;let f=z(t,e,i+3),d=z(t,e,i+4),p;s==="taiga"?p=f<.42?"rock":f<.62?"log":f<.9?"shrub":"berry":s==="jungle"?p=f<.3?"rock":f<.48?"log":"shrub":s==="desert"?p=f<.75?"rock":"bones":s==="arctic"?p=f<.7?"rock":"drift":s==="shore"?p=f<.65?"rock":"shrub":s==="darkforest"?p=f<.3?"rock":f<.55?"log":"shrub":s==="cherry"?p=f<.35?"rock":f<.55?"log":"shrub":s==="peaks"?p=h.top===r.snow?"drift":"rock":s==="ocean"?p="rock":s==="badlands"?p=f<.8?"rock":"bones":s==="meadow"?p=f<.45?"rock":f<.6?"log":"shrub":s==="plains"?p=f<.3?"rock":f<.8?"shrub":"log":p=f<.6?"rock":"magma";let m=4+Math.floor(d*4),g=z(t,e,i+5)<.5?0:1,v=h.h;if(p==="log")for(let A=1;A<m;A++){let D=this.column(l+(g?0:A),u+(g?A:0));if(D.h!==v||D.smooth||D.fluid){p="shrub";break}}let x=p==="rock"?1+Math.floor(d*2.6):1,E=p==="rock"?x+1:p==="log"?1:p==="shrub"||p==="berry"?2:1;return{type:p,x:l,z:u,y:v,r:d,rad:x,top:E,dir:g,len:m}}decorAt(t,e){let n=Zt;for(let i=-1;i<=1;i++)for(let s=-1;s<=1;s++){let r=this.decorAtCell(Math.floor(t/n)+i,Math.floor(e/n)+s);if(!r||r.type==="shrub"||r.type==="berry"||r.type==="drift")continue;if(r.type==="hay"){if(t>=r.x&&t<=r.x+1&&e>=r.z&&e<=r.z+1)return r;continue}if(r.type==="log"){let c=r.dir?0:1,a=r.dir,o=c?t-r.x:e-r.z;if((c?e-r.z:t-r.x)===0&&o>=0&&o<r.len)return r;continue}let l=t-r.x,u=e-r.z;if(l*l+u*u<=r.rad*r.rad+.5)return r}return null}buildDecor(t,e){let n=this.A,{x:i,y:s,z:r,r:l}=t,u=this.st,c=u==="desert"?[n.desert_stone,n.desert_stone,n.desert_sandstone]:u==="nether"?[n.netherrack,n.basalt,n.netherrack]:u==="ocean"?[n.stone,n.gravel,n.mossycobble]:u==="badlands"?[n.tc_orange,n.tc_red,n.tc_yellow]:u==="shore"||u==="peaks"?[n.stone,n.cobble,n.gravel]:u==="arctic"?[n.stone,n.cobble,n.stone]:u==="jungle"?[n.mossycobble,n.mossycobble,n.stone]:[n.stone,n.mossycobble,n.cobble];switch(t.type){case"rock":{let a=t.rad;for(let o=-1;o<=a;o++)for(let h=-a;h<=a;h++)for(let f=-a;f<=a;f++){let d=(h*h+f*f)/(a*a+.3)+o*o/(a*.8+.4)**2;if(d>1.05||d>.6&&z(i+h*7,r+f*5+o*13,21)>.6)continue;let p=c[Math.floor(z(i+h,r+f+o*9,22)*3)];e(i+h,s+o,r+f,u==="arctic"&&o>=a-1&&d<.7?n.snow:p)}break}case"log":{let a=t.dir?0:1,o=t.dir,h=u==="jungle"?n.jungletree:u==="darkforest"?n.darkoak:u==="cherry"?n.cherry_log:l<.5?n.tree:n.aspen;for(let f=0;f<t.len;f++)e(i+a*f,s,r+o*f,h),u!=="jungle"&&z(i+f,r,23)<.25&&e(i+a*f,s+1,r+o*f,n.leaves,!0);break}case"shrub":case"berry":{let a=u==="jungle"?n.jungleleaves:u==="cherry"?n.cherry_leaves:u==="darkforest"?n.darkoak_leaves:l<.5?n.leaves:n.aspen_leaves;for(let o=-1;o<=1;o++)for(let h=-1;h<=1;h++)for(let f=0;f<=1;f++)f===1&&(o||h)&&z(i+o,r+h,24)<.6||f===0&&o&&h&&z(i+o,r+h,25)<.5||e(i+o,s+f,r+h,a,!0);break}case"hay":for(let a=0;a<2;a++)for(let o=0;o<2;o++)e(i+a,s+(a&&o?1:0),r+o,n.dry_grass);break;case"bones":for(let a=0;a<3;a++)e(i+(t.dir?a:0),s,r+(t.dir?0:a),n.silver_sand);break;case"drift":for(let a=-1;a<=1;a++)for(let o=-2;o<=2;o++)Math.abs(a)+Math.abs(o)<3&&e(i+a,s,r+o,n.snow);break;case"magma":e(i,s,r,n.glowstone),e(i+1,s,r,n.basalt),e(i,s,r+1,n.basalt_top);break}}buildStreet(t,e,n,i){let s=this.A,r=this.noise3;for(let l=e-1;l<=e+n;l++)for(let u=t-1;u<=t+n;u++){let c=this.track.near(u+.5,l+.5,!1),a=this.runoff(u,l);if(c.d>a+6)continue;let o=this.inTunnel(c.s),h=c.s,f=c.h,d=z(u,l,71);if(o){let p=Math.round(f)+8+Math.round(1.6*r.n2(u/7,l/7)+(c.d/(a+6))**2*-3),m=g=>z(u*3+g,l*5-g,72)<.18?s.cobble:z(u,l*7+g,73)<.12?s.gravel:s.stone;if(c.d>=a)for(let g=Math.floor(f)-1;g<=p+2;g++)i(u,g,l,m(g));i(u,p,l,m(p));for(let g=p+1;g<=p+3+Math.floor(d*2);g++)i(u,g,l,m(g));d>.6&&c.d>2&&i(u,p+4,l,s.grass);continue}}}trunkAt(t,e){let n=this.treeGrid,i=Math.floor(t/n),s=Math.floor(e/n),r=this.treeAtCell(i,s);if(!r||r.type==="bush"||r.type==="glow")return null;if(r.hs)return Math.abs(t-r.x)<=r.hs&&Math.abs(e-r.z)<=r.hs?r:null;let l=r.type==="giant"||r.type==="darkoak"||r.type==="pillar_p"||r.type==="pillar"&&r.r>.55||r.type==="spire"||r.type==="spike"||r.type==="coral"?2:1,u=r.type==="spire"||r.type==="spike"||r.type==="coral"?-1:0;return t>=r.x+u&&t<r.x+u+l+(u?1:0)&&e>=r.z+u&&e<r.z+u+l+(u?1:0)?r:null}surface(t,e,n){let i=this.track.near(t,e);n.d=i.d,n.s=i.s,n.lat=i.lat;let s=i.d>=this.hw-.14&&i.d<=this.hw+1.24&&(i.lat>=0?this.track.kerbP[i.i]:this.track.kerbM[i.i])===1;if(n.kerb=s?1:0,i.d<this.flat&&i.d<this.runoff(t,e))return n.y=i.h+(s?.08:0),n.path=i.d<this.hw,n.fluid=0,n.smooth=!0,n.grip=n.path?1:s?.9:Math.max(.84,this.B.offGrip),n.drag=n.path?0:s?.04:this.B.offDrag*.3,n;let r=this.column(Math.floor(t),Math.floor(e));n.y=r.h,n.path=!1,n.fluid=r.fluid,n.smooth=!!r.smooth;let l=this.A,u=this.B.offGrip,c=this.B.offDrag;return r.top===l.ice?(u=.22,c=.05):r.top===l.stone||r.top===l.basalt_top?(u=.8,c=.15):r.top===l.nether_sand&&(u=.5,c=1.4),n.grip=u,n.drag=c,n}obstacle(t,e,n){let i=Math.floor(t),s=Math.floor(e),r=this.track.near(t,e);if(r.d<this.flat&&r.d<this.runoff(t,e))return null;if(this.st==="shore"&&this.inTunnel(r.s)&&r.d<this.runoff(t,e)+6)return r.h+2;let l=this.column(i,s);if(l.h>n+1.1)return l.h;let u=this.decorAt(i,s);if(u&&n+.5>u.y&&n<u.y+u.top)return u.y+u.top;let c=this.structGrid,a=this.structAt(Math.floor(t/c),Math.floor(e/c));if(a){let h=i-a.x,f=s-a.z,d=Math.floor(n+.4)-a.y;if(a.vox.has(Me(h,d,f))||a.vox.has(Me(h,d+1,f)))return n+1}let o=this.trunkAt(i,s);if(o){let h=o.type==="cactus"?o.y+2+Math.floor(o.r*3):o.hs?o.y+o.tall+6+(o.base||0):o.y+40;if(n+.5>o.y&&n<h)return h}return null}update(t,e,n,i,s=1,r=null){let l=new Map,u=[[t,e],...r||[]];this.want=l;let c=512,a=Math.floor((t-i)/c),o=Math.floor((t+i)/c),h=Math.floor((e-i)/c),f=Math.floor((e+i)/c),d=(g,v,x)=>{let E=g+x/2,A=v+x/2,D=Math.max(0,Math.abs(t-E)-x/2),k=Math.max(0,Math.abs(e-A)-x/2),H=Math.hypot(D,k);if(H>i)return;let Q=H;for(let dt=0;dt+1<u.length;dt++){let Mt=u[dt][0],wt=u[dt][1],at=u[dt+1][0]-Mt,Rt=u[dt+1][1]-wt,Et=at*at+Rt*Rt,Nt=Et>1?Ct(((E-Mt)*at+(A-wt)*Rt)/Et,0,1):0,he=Math.max(0,Math.abs(Mt+at*Nt-E)-x/2),J=Math.max(0,Math.abs(wt+Rt*Nt-A)-x/2);Q=Math.min(Q,Math.hypot(he,J))}let tt=Math.min(H,Q*1.5),rt=x/ee,gt=this.track.near(E,A,!1),ft=gt.d>1e8?1e9:Math.max(0,gt.d-x*.71),St=this.noCorridor||ft<x*2.2+40;if(rt>1&&tt<x*.9*s&&St){let dt=x/2;d(g,v,dt),d(g+dt,v,dt),d(g,v+dt,dt),d(g+dt,v+dt,dt);return}l.set(g+","+v+","+rt,{ox:g,oz:v,S:rt,dist:Math.min(H,Q)+rt*6})};for(let g=a;g<=o;g++)for(let v=h;v<=f;v++)d(g*c,v*c,c);let p=[];for(let[g,v]of l)this.tiles.has(g)||p.push([g,v]);p.sort((g,v)=>g[1].dist-v[1].dist);let m;if(this.pool&&this.pool.ok){for(let[g,v]of p)if(!this.inflight.has(g)){if(!this.pool.request(this,g,v.ox,v.oz,v.S))break;this.inflight.add(g)}m=p.length}else{let g=performance.now(),v=0;for(let[x,E]of p){if(v>0&&performance.now()-g>n)break;this.tiles.set(x,this.buildTile(E.ox,E.oz,E.S)),v++}m=p.length-v}for(let[g,v]of this.tiles){if(l.has(g))continue;let x=v.ox,E=v.oz,A=v.S*ee,D=!0;for(let[k,H]of l)if(!this.tiles.has(k)&&H.ox<x+A&&H.ox+H.S*ee>x&&H.oz<E+A&&H.oz+H.S*ee>E){D=!1;break}D&&(this.disposeTile(v),this.tiles.delete(g))}return m}disposeTile(t){for(let e of t.meshes)this.group.remove(e),e.geometry.dispose()}receive(t,e,n,i,s){this.inflight.delete(t),!(this.tiles.has(t)||!this.want||!this.want.has(t))&&this.tiles.set(t,this.meshesFrom(s,e,n,i))}buildTile(t,e,n){return this.meshesFrom(this.buildTileData(t,e,n),t,e,n)}meshesFrom(t,e,n,i){let s=[];for(let r of t){let l=new ce(be.toGeometry(r.a),this.mats[r.kind]);l.position.set(e,0,n),l.castShadow=r.cast,l.receiveShadow=!0,l.matrixAutoUpdate=!1,l.updateMatrix(),this.group.add(l),s.push(l)}return{meshes:s,S:i,ox:e,oz:n}}buildTileData(t,e,n){let i=this.A,s=ee,r=s+2,l=s+1,u=this._tileBufs,{hg:c,top:a,sideTop:o,sub:h,deep:f,fl:d,sm:p,band:m,dd:g,ch:v,fmask:x}=u;for(let w=0;w<r;w++)for(let C=0;C<r;C++){let y=this.column(t+(C-1)*n,e+(w-1)*n),M=w*r+C;c[M]=y.h,a[M]=y.top,o[M]=y.sideTop,h[M]=y.sub,f[M]=y.deep,d[M]=y.fluid,p[M]=y.smooth,m[M]=y.band,g[M]=y.d}for(let w=1;w<=s;w++)for(let C=1;C<=s;C++){let y=w*r+C;if(p[y]||a[y]===i.ice||d[y])continue;let M=c[y];Math.max(Math.abs(M-c[y-1]),Math.abs(M-c[y+1]),Math.abs(M-c[y-r]),Math.abs(M-c[y+r]))/n>=2.5&&a[y]!==i.snow&&(a[y]=this.cliff,o[y]=this.cliff,h[y]=this.cliff)}for(let w=0;w<l;w++)for(let C=0;C<l;C++){let y=this.track.near(t+C*n,e+w*n,!1);v[w*l+C]=y.d<1e8?y.h:0}let E=this.st!=="nether",A=new be(n===1?8192:4096,E),D=new be(512,E),k=new be(256,!1),H=new be(256,!1),Q=this.aoStrength,tt=[1,1-.24*Q,1-.42*Q,1-.58*Q],rt=[1,1-.14*Q,1-.28*Q,1-.42*Q],gt=[.8,.8,.88,.88,1,.62],ft=[i.tc_orange,i.tc_white,i.tc_red,i.tc_yellow,i.tc_orange,i.tc_brown,i.tc_lgray,i.tc_red],St=!1,dt=!1;x.fill(0);for(let w=1;w<=s;w++)for(let C=1;C<=s;C++){let y=w*r+C,M=c[y],R=(C-1)*n,L=(w-1)*n,T=R+n,P=L+n,b=t+R,I=e+L,U=v[(w-1)*l+C-1],q=v[(w-1)*l+C],pt=v[w*l+C],Y=v[w*l+C-1];if(p[y])A.topH(R,L,T,P,U,q,pt,Y,a[y],b,I);else{let B=M+.5,Z=c[y-1]>B?1:0,F=c[y+1]>B?1:0,O=c[y-r]>B?1:0,V=c[y+r]>B?1:0,K=c[y-r-1]>B?1:0,X=c[y-r+1]>B?1:0,G=c[y+r+1]>B?1:0,ot=c[y+r-1]>B?1:0;A.top(R,L,T,P,M,a[y],tt[Z&&O?3:Z+O+K],tt[F&&O?3:F+O+X],tt[F&&V?3:F+V+G],tt[Z&&V?3:Z+V+ot],b,I)}for(let B=0;B<4;B++){let Z=B===0?1:B===1?-1:0,F=B===2?1:B===3?-1:0,O=(w+F)*r+C+Z,V=c[O],K=M;if(p[y]){if(p[O])continue;K=Math.min(B===0?q:B===1?U:B===2?Y:U,B===0?pt:B===1?Y:B===2?pt:q)}else p[O]&&(V-=.4);if((C+Z===0||C+Z===r-1||w+F===0||w+F===r-1)&&(V=Math.min(V,K)-4),V>=K-.001)continue;let G=K,ot=gt[B],ht=B<2?0:B===2?-1:1,ut=B<2?B===0?1:-1:0,lt=c[(w+F-ut)*r+C+Z-ht],j=c[(w+F+ut)*r+C+Z+ht],et=lt>G-.5?1:0,nt=j>G-.5?1:0,_t=ot*(et?tt[1]:1),Cs=ot*(nt?tt[1]:1),Se=(Pt,Wt,nn)=>{if(Wt-Pt<=.001)return;let Ci=Pt<=V+.01,Pi=Ci?ot*tt[lt>Pt+.4?2:1]:ot*(lt>Pt+.4?tt[1]:1),Ps=Ci?ot*tt[j>Pt+.4?2:1]:ot*(j>Pt+.4?tt[1]:1),Is=Wt>=G-.01?_t:ot*(lt>Wt-.4?tt[1]:1),Ls=Wt>=G-.01?Cs:ot*(j>Wt-.4?tt[1]:1);A.side(B,R,L,T,P,Pt,Wt,nn,Pi,b,I,Pi,Is,Ls,Ps)};if(n>=4)Se(V,G,G-V<=1.5?o[y]:m[y]?i.tc_orange:h[y]);else if(m[y]){Se(Math.max(V,G-1),G,o[y]);for(let Pt=Math.floor(G)-1;Pt>=Math.floor(V);Pt-=1){let Wt=Math.max(V,Pt),nn=Math.min(G-1,Pt+1);nn>Wt&&Se(Wt,nn,ft[(Math.floor(Pt/2)%8+8)%8])}}else Se(Math.max(V,G-1),G,o[y]),Se(Math.max(V,G-4),G-1,h[y]),Se(V,G-4,f[y])}if(d[y]===1&&this.water>M?(x[(w-1)*s+(C-1)]=1,St=!0):d[y]===2&&this.lava>M&&(x[(w-1)*s+(C-1)]=2,dt=!0),n===1&&(!d[y]||d[y]===1&&this.st==="shore")&&!p[y]){let B=this.plantFor(b,I,a[y],M);if(B>=0)D.cross(R+.5,M,L+.5,B,z(b,I,77));else if(B===-2){let Z=3+Math.floor(z(b,I,78)*5);for(let F=0;F<Z;F++)D.cross(R+.5,M+F,L+.5,i.p_papyrus,z(b,I,77))}else if(B===-3){let Z=4+Math.floor(z(b,I,78)*12);for(let F=0;F<Z;F++)D.cross(R+.5,M+F,L+.5,i.p_kelp,z(b,I,77))}}n===1&&d[y]===1&&(this.st==="jungle"||this.st==="taiga")&&z(b,I,91)<.045*this.floraDensity&&D.top(R,L,T,P,this.water-.09,i.waterlily,1,1,1,1,b,I)}if(St||dt)for(let w=0;w<s;w++)for(let C=0;C<s;C++){let y=x[w*s+C];if(!y)continue;let M=1;for(;C+M<s&&x[w*s+C+M]===y;)M++;let R=1;t:for(;w+R<s;){let I=(w+R)*s+C;for(let U=0;U<M;U++)if(x[I+U]!==y)break t;R++}for(let I=0;I<R;I++){let U=(w+I)*s+C;for(let q=0;q<M;q++)x[U+q]=0}let L=C*n,T=w*n,P=(C+M)*n,b=(w+R)*n;y===1?k.flat(L,T,P,b,this.water-.12):H.top(L,T,P,b,this.lava-.12,i.lava,1,1,1,1,t+L,e+T)}let Mt=this.treeGrid,wt=7,at=s*n,Rt=Math.floor((t-wt)/Mt),Et=Math.floor((t+at+wt)/Mt),Nt=Math.floor((e-wt)/Mt),he=Math.floor((e+at+wt)/Mt);if(n<=this.voxTreeMaxS){let w=this._voxMap;w.clear();let C=(T,P,b,I,U=!1,q=!1)=>{let pt=T-t,Y=b-e;if(pt<-1||Y<-1||pt>at||Y>at||P<0||P>255)return;let B=P<<16|Y+1<<8|pt+1,Z=w.get(B);Z!==void 0&&!(Z&256)&&U||w.set(B,I|(U?256:0)|(q?512:0))};for(let T=Nt;T<=he;T++)for(let P=Rt;P<=Et;P++){let b=this.treeAtCell(P,T);b&&this.buildTree(b,C)}for(let T=Math.floor((e-4)/Zt);T<=Math.floor((e+at+4)/Zt);T++)for(let P=Math.floor((t-4)/Zt);P<=Math.floor((t+at+4)/Zt);P++){let b=this.decorAtCell(P,T);b&&this.buildDecor(b,C)}let y=(T,P)=>{let b=Ct(Math.floor(T/n)+1,0,r-1),I=Ct(Math.floor(P/n)+1,0,r-1);return c[I*r+b]};this.st==="shore"&&this.buildStreet(t,e,at,C),this.track.cross&&this.buildBridge(t,e,at,C);let M={[i.leaves]:i.leaves_o,[i.jungleleaves]:i.jungleleaves_o,[i.pine_needles]:i.pine_needles_o,[i.aspen_leaves]:i.aspen_leaves_o,[i.acacia_leaves]:i.acacia_leaves_o,[i.cherry_leaves]:i.cherry_leaves_o,[i.darkoak_leaves]:i.darkoak_leaves_o},R=(T,P,b)=>P<0||P<y(T,b)-.01?1:T<-1||b<-1||T>at||b>at||P>255?0:w.get(P<<16|b+1<<8|T+1)!==void 0?1:0,L=(T,P,b,I)=>I[T&&P?3:T+P+b];for(let[T,P]of w){let b=(T&255)-1,I=(T>>8&255)-1,U=T>>16;if(b<0||I<0||b>=at||I>=at||U<y(b,I)-.01)continue;let q=P&255,pt=!!(P&256);pt&&n>1&&(q=M[q]??q);let Y=pt?rt:tt;for(let B=0;B<6;B++){let Z=b+(B===0?1:B===1?-1:0),F=U+(B===4?1:B===5?-1:0),O=I+(B===2?1:B===3?-1:0),V=w.get(F<<16|O+1<<8|Z+1);if(V!==void 0&&(!(V&256)||pt)||F<y(Z,O)-.01)continue;let K=q;B>=4&&!pt&&(q===i.tree?K=i.tree_top:q===i.jungletree?K=i.jungletree_top:q===i.pine?K=i.pine_top:q===i.aspen?K=i.aspen_top:q===i.cherry_log?K=i.cherry_log_top:q===i.darkoak?K=i.darkoak_top:q===i.mush_stem?K=i.mush_stem:q===i.crimson_stem||q===i.warped_stem?K=q:q===i.acacia?K=i.acacia_top:q===i.cactus?K=i.cactus_top:q===i.basalt&&(K=i.basalt_top));let X=pt?B===5?.65:B===4?1:.9:gt[B],G,ot,ht,ut;if(B===0){let lt=R(Z,U-1,I),j=R(Z,U+1,I),et=R(Z,U,I-1),nt=R(Z,U,I+1);G=X*L(lt,et,R(Z,U-1,I-1),Y),ot=X*L(j,et,R(Z,U+1,I-1),Y),ht=X*L(j,nt,R(Z,U+1,I+1),Y),ut=X*L(lt,nt,R(Z,U-1,I+1),Y)}else if(B===1){let lt=R(Z,U-1,I),j=R(Z,U+1,I),et=R(Z,U,I-1),nt=R(Z,U,I+1);G=X*L(lt,nt,R(Z,U-1,I+1),Y),ot=X*L(j,nt,R(Z,U+1,I+1),Y),ht=X*L(j,et,R(Z,U+1,I-1),Y),ut=X*L(lt,et,R(Z,U-1,I-1),Y)}else if(B===2){let lt=R(b-1,U,O),j=R(b+1,U,O),et=R(b,U-1,O),nt=R(b,U+1,O);G=X*L(j,et,R(b+1,U-1,O),Y),ot=X*L(j,nt,R(b+1,U+1,O),Y),ht=X*L(lt,nt,R(b-1,U+1,O),Y),ut=X*L(lt,et,R(b-1,U-1,O),Y)}else if(B===3){let lt=R(b-1,U,O),j=R(b+1,U,O),et=R(b,U-1,O),nt=R(b,U+1,O);G=X*L(lt,et,R(b-1,U-1,O),Y),ot=X*L(lt,nt,R(b-1,U+1,O),Y),ht=X*L(j,nt,R(b+1,U+1,O),Y),ut=X*L(j,et,R(b+1,U-1,O),Y)}else if(B===4){let lt=R(b-1,F,I),j=R(b+1,F,I),et=R(b,F,I-1),nt=R(b,F,I+1);G=X*L(lt,et,R(b-1,F,I-1),Y),ot=X*L(lt,nt,R(b-1,F,I+1),Y),ht=X*L(j,nt,R(b+1,F,I+1),Y),ut=X*L(j,et,R(b+1,F,I-1),Y)}else{let lt=R(b-1,F,I),j=R(b+1,F,I),et=R(b,F,I-1),nt=R(b,F,I+1);G=X*L(lt,et,R(b-1,F,I-1),Y),ot=X*L(j,et,R(b+1,F,I-1),Y),ht=X*L(j,nt,R(b+1,F,I+1),Y),ut=X*L(lt,nt,R(b-1,F,I+1),Y)}A.cubeAO(B,b,U,I,K,G,ot,ht,ut,t,e)}}}else{if(n===2)for(let w=Math.floor(e/Zt);w<=Math.floor((e+at)/Zt);w++)for(let C=Math.floor(t/Zt);C<=Math.floor((t+at)/Zt);C++){let y=this.decorAtCell(C,w);if(!y||y.type!=="rock")continue;let M=y.x-t,R=y.z-e;M<0||R<0||M>=at||R>=at||A.box(M+.5-y.rad,y.y,R+.5-y.rad,M+.5+y.rad,y.y+y.rad+.6,R+.5+y.rad,this.st==="arctic"?i.snow:this.st==="desert"?i.desert_stone:this.st==="nether"?i.netherrack:this.st==="plains"?i.dry_grass:this.st==="badlands"?i.tc_orange:this.st==="ocean"||this.st==="shore"||this.st==="peaks"?i.stone:i.mossycobble,.85,t,e)}for(let w=Nt;w<=he;w++)for(let C=Rt;C<=Et;C++){let y=this.treeAtCell(C,w);if(!y||n>=8&&(y.type==="bush"||y.type==="cactus"||y.type==="glow"||y.type==="deadbush")||n>=8&&z(C,w,404)>(n>=16?.1:.3))continue;let M=n>=16?1.8:n>=8?1.45:1,R=y.x-t,L=y.z-e;if(R<0||L<0||R>=at||L>=at)continue;let T=this.treeProxy(y);if(T)if(T.trunk&&T.y0>0&&A.box(R+.5-.5,y.y,L,R+1,y.y+T.y0,L+1,T.trunk,.9,t,e),T.solid||(T.rad*=M),T.cone){let b=T.y1-T.y0;for(let I=0;I<3;I++){let U=T.rad*(1-I/3)+.5;A.box(R+.5-U,y.y+T.y0+b*I/3,L+.5-U,R+.5+U,y.y+T.y0+b*(I+1)/3,L+.5+U,T.tile,.85,t,e)}}else A.box(R+.5-T.rad,y.y+T.y0,L+.5-T.rad,R+.5+T.rad,y.y+T.y1,L+.5+T.rad,T.tile,.85,t,e)}}if(n<=this.structMaxS){let w=(C,y,M)=>tt[C&&y?3:C+y+M];for(let C of this.structsNear(t,e,t+at,e+at)){if(C.x<t||C.x>=t+at||C.z<e||C.z>=e+at)continue;let y=C.vox,M=(R,L,T)=>{let P=y.get(Me(R,L,T));return P!==void 0&&P!==i.glass&&P!==i.vine&&P!==i.water?1:0};for(let[R,L]of y){let T=(R&255)-128,P=(R>>16)-64,b=(R>>8&255)-128,I=C.x+T,U=C.z+b,q=C.y+P,pt=T*1e3+b,Y=C.ground.get(pt);if(Y===void 0&&(Y=this.column(I,U).h,C.ground.set(pt,Y)),q<Y-1.01)continue;let B=I-t,Z=U-e;for(let F=0;F<6;F++){let O=T+(F===0?1:F===1?-1:0),V=P+(F===4?1:F===5?-1:0),K=b+(F===2?1:F===3?-1:0),X=y.get(Me(O,V,K));if(X!==void 0&&X!==i.glass&&X!==i.vine&&X!==i.water&&L!==i.vine||X!==void 0&&L===i.vine&&X===i.vine)continue;let G=gt[F],ot,ht,ut,lt;if(F===0){let j=M(O,P-1,b),et=M(O,P+1,b),nt=M(O,P,b-1),_t=M(O,P,b+1);ot=G*w(j,nt,M(O,P-1,b-1)),ht=G*w(et,nt,M(O,P+1,b-1)),ut=G*w(et,_t,M(O,P+1,b+1)),lt=G*w(j,_t,M(O,P-1,b+1))}else if(F===1){let j=M(O,P-1,b),et=M(O,P+1,b),nt=M(O,P,b-1),_t=M(O,P,b+1);ot=G*w(j,_t,M(O,P-1,b+1)),ht=G*w(et,_t,M(O,P+1,b+1)),ut=G*w(et,nt,M(O,P+1,b-1)),lt=G*w(j,nt,M(O,P-1,b-1))}else if(F===2){let j=M(T-1,P,K),et=M(T+1,P,K),nt=M(T,P-1,K),_t=M(T,P+1,K);ot=G*w(et,nt,M(T+1,P-1,K)),ht=G*w(et,_t,M(T+1,P+1,K)),ut=G*w(j,_t,M(T-1,P+1,K)),lt=G*w(j,nt,M(T-1,P-1,K))}else if(F===3){let j=M(T-1,P,K),et=M(T+1,P,K),nt=M(T,P-1,K),_t=M(T,P+1,K);ot=G*w(j,nt,M(T-1,P-1,K)),ht=G*w(j,_t,M(T-1,P+1,K)),ut=G*w(et,_t,M(T+1,P+1,K)),lt=G*w(et,nt,M(T+1,P-1,K))}else if(F===4){let j=M(T-1,V,b),et=M(T+1,V,b),nt=M(T,V,b-1),_t=M(T,V,b+1);ot=G*w(j,nt,M(T-1,V,b-1)),ht=G*w(j,_t,M(T-1,V,b+1)),ut=G*w(et,_t,M(T+1,V,b+1)),lt=G*w(et,nt,M(T+1,V,b-1))}else{let j=M(T-1,V,b),et=M(T+1,V,b),nt=M(T,V,b-1),_t=M(T,V,b+1);ot=G*w(j,nt,M(T-1,V,b-1)),ht=G*w(et,nt,M(T+1,V,b-1)),ut=G*w(et,_t,M(T+1,V,b+1)),lt=G*w(j,_t,M(T-1,V,b+1))}A.cubeAO(F,B,q,Z,L,ot,ht,ut,lt,t,e)}}}}let J=[],W=(w,C,y)=>{w.count&&J.push({kind:C,cast:y,a:w.arrays()})};return W(A,"solid",n<=2),W(D,"plant",!1),W(k,"water",!1),W(H,"lava",!1),J}plantFor(t,e,n,i=0){let s=this.floraDensity;if(s<=0)return-1;let r=z(t,e,31);if(s<1&&z(t,e,37)>s)return-1;let l=this.A,u=this.st,c=this.noise3.n2(t/18,e/18);if(u==="taiga"&&n===l.grass){if(r<.2+.15*c)return r<.12?l.p_grass:l.p_grass2;if(c>.3&&r<.45)return[l.p_rose,l.p_dandelion,l.p_tulip,l.p_viola][Math.floor(r*1e3)&3]}else if(u==="jungle"&&(n===l.litter||n===l.grass)){if(c>.35&&r<.12)return-2;if(r<.3)return r<.16?l.p_junglegrass:l.p_fern;if(r<.34)return l.p_grass2}else if(u==="desert"){if(r<.012)return l.p_dry_shrub;if(r<.02)return l.p_dry_grass}else if(u==="nether"){if((n===l.crimson_nylium||n===l.warped_nylium)&&r<.08||r<.012)return l.p_mushroom}else if(u==="plains"&&n===l.grass){if(c>.25&&r<.3)return r<.22?l.p_dandelion:l.p_grass2;if(r<.22)return r<.14?l.p_grass:l.p_grass2;if(c<-.4&&r<.38)return[l.p_rose,l.p_tulip,l.p_viola,l.p_dandelion][Math.floor(r*1e3)&3]}else if(u==="shore"){if(i<this.water-.5)return n===l.sand&&r<.14?l.p_seagrass:n!==l.sand&&n!==l.gravel&&r<.12?r<.06?l.p_coral_a:l.p_coral_b:n===l.gravel&&c>.2&&r<.05&&i<this.water-6?-3:-1;if(n===l.grass){if(r<.16)return l.p_grass;if(c>.35&&r<.22)return[l.p_rose,l.p_dandelion][Math.floor(r*1e3)&1]}}else if(u==="ocean"){if(n===l.sand||n===l.silver_sand){if(c>.3&&r<.09)return-3;if(r<.18)return l.p_seagrass}else if(n===l.gravel){if(r<.06)return-3}else if(n!==l.clay&&r<.18)return r<.09?l.p_coral_a:l.p_coral_b}else if(u==="darkforest"){if(n===l.grass&&r<.24)return r<.14?l.p_grass:l.p_fern;if(n===l.coniferous_litter&&r<.06)return l.p_mushroom;if(n===l.moss&&r<.1)return l.p_fern}else if(u==="cherry"&&n===l.grass){if(r<.2+.2*Math.max(0,c))return r<.13?l.p_petals:l.p_grass;if(c<-.4&&r<.3)return l.p_grass2}else if(u==="meadow"&&n===l.grass){if(r<.16)return r<.1?l.p_grass2:l.p_grass;if(r<.16+.2*(.5+.5*c))return[l.p_rose,l.p_dandelion,l.p_tulip,l.p_viola][Math.floor(r*1e3)&3]}else if(u==="peaks"){if(n===l.grass&&r<.2)return r<.03?l.p_viola:l.p_grass;if(n===l.stone&&r<.01)return l.p_dry_shrub}else if(u==="badlands"){if(n===l.red_sand&&r<.012)return l.p_dry_shrub;if((n===l.grass||n===l.dry_dirt)&&r<.25)return l.p_dry_grass}else if(u==="arctic"&&n===l.snow&&r<.008)return l.p_dry_shrub;return-1}setQuality(t,e=!1){let n={low:{voxTreeMaxS:1,floraDensity:.45,aoStrength:.85,structMaxS:4},medium:{voxTreeMaxS:2,floraDensity:.75,aoStrength:1,structMaxS:8},high:{voxTreeMaxS:2,floraDensity:1,aoStrength:1,structMaxS:8},ultra:{voxTreeMaxS:2,floraDensity:1.2,aoStrength:1.08,structMaxS:8}},i=typeof t=="string"?n[t]||n.high:t||{};i.quality&&n[i.quality]&&Object.assign(i,n[i.quality]),i.voxTreeMaxS!=null&&(this.voxTreeMaxS=i.voxTreeMaxS),i.floraDensity!=null&&(this.floraDensity=i.floraDensity),i.aoStrength!=null&&(this.aoStrength=i.aoStrength),i.structMaxS!=null&&(this.structMaxS=i.structMaxS),this.pool&&this.pool.ok&&this.pool.setOptions({voxTreeMaxS:this.voxTreeMaxS,floraDensity:this.floraDensity,aoStrength:this.aoStrength,structMaxS:this.structMaxS}),e&&this.rebuildTiles()}rebuildTiles(){for(let t of this.tiles.values())this.disposeTile(t);this.tiles.clear(),this.inflight.clear()}dispose(){for(let t of this.tiles.values())this.disposeTile(t);if(this.tiles.clear(),this._roadMeshes){for(let t of this._roadMeshes)this.group.remove(t);this._roadMeshes.length=0}if(this._roadDisposables){for(let t of this._roadDisposables)t&&typeof t.dispose=="function"&&t.dispose();this._roadDisposables.length=0}}},be=class _{constructor(t=2048,e=!0){this._cap=t,this.p=new Float32Array(t*3),this.nm=new Int8Array(t*3),this.uv=new Float32Array(t*2),this.tl=new Uint8Array(t),this.c=new Uint8Array(t*3),this.ix=new Uint32Array((t>>2)*6),this.vCount=0,this.iCount=0,this.count=0,this.mnx=1e9,this.mny=1e9,this.mnz=1e9,this.mxx=-1e9,this.mxy=-1e9,this.mxz=-1e9,this.coolAO=e}_grow(t,e){if(t>this._cap){let n=this._cap;for(;n<t;)n<<=1;let i=new Float32Array(n*3);i.set(this.p),this.p=i;let s=new Int8Array(n*3);s.set(this.nm),this.nm=s;let r=new Float32Array(n*2);r.set(this.uv),this.uv=r;let l=new Uint8Array(n);l.set(this.tl),this.tl=l;let u=new Uint8Array(n*3);u.set(this.c),this.c=u,this._cap=n}if(e>this.ix.length){let n=this.ix.length||3072;for(;n<e;)n<<=1;let i=new Uint32Array(n);i.set(this.ix),this.ix=i}}_v(t,e,n,i,s,r,l,u,c,a){let o=this.vCount++,h=o*3,f=o*2;this.p[h]=t,this.p[h+1]=e,this.p[h+2]=n,this.nm[h]=Math.round(i*127),this.nm[h+1]=Math.round(s*127),this.nm[h+2]=Math.round(r*127),this.uv[f]=l,this.uv[f+1]=u,this.tl[o]=c;let d=a>1?1:a<0?0:a;if(this.coolAO&&d<.88){let p=(.88-d)*.14;this.c[h]=d*(1-p)*255+.5|0,this.c[h+1]=d*(1-p*.4)*255+.5|0,this.c[h+2]=Math.min(1,d*(1+p*.5))*255+.5|0}else{let p=d*255+.5|0;this.c[h]=p,this.c[h+1]=p,this.c[h+2]=p}t<this.mnx&&(this.mnx=t),t>this.mxx&&(this.mxx=t),e<this.mny&&(this.mny=e),e>this.mxy&&(this.mxy=e),n<this.mnz&&(this.mnz=n),n>this.mxz&&(this.mxz=n)}_q(t){let e=this.count*4,n=this.iCount,i=this.ix;t?(i[n]=e+1,i[n+1]=e+2,i[n+2]=e+3,i[n+3]=e+1,i[n+4]=e+3,i[n+5]=e):(i[n]=e,i[n+1]=e+1,i[n+2]=e+2,i[n+3]=e,i[n+4]=e+2,i[n+5]=e+3),this.iCount=n+6,this.count++}top(t,e,n,i,s,r,l,u,c,a,o,h){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let f=n-t,d=i-e;this._v(t,s,e,0,1,0,o,h,r,l),this._v(t,s,i,0,1,0,o,h+d,r,a),this._v(n,s,i,0,1,0,o+f,h+d,r,c),this._v(n,s,e,0,1,0,o+f,h,r,u),this._q(l+c<a+u)}flat(t,e,n,i,s){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,s,e,0,1,0,0,0,0,1),this._v(t,s,i,0,1,0,0,0,0,1),this._v(n,s,i,0,1,0,0,0,0,1),this._v(n,s,e,0,1,0,0,0,0,1),this._q(!1)}topH(t,e,n,i,s,r,l,u,c,a,o){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let h=n-t,f=i-e,d=(s+u-(r+l))/(2*h),p=(s+r-(u+l))/(2*f),m=Math.hypot(d,1,p),g=d/m,v=1/m,x=p/m;this._v(t,s,e,g,v,x,a,o,c,1),this._v(t,u,i,g,v,x,a,o+f,c,1),this._v(n,l,i,g,v,x,a+h,o+f,c,1),this._v(n,r,e,g,v,x,a+h,o,c,1),this._q(!1)}side(t,e,n,i,s,r,l,u,c,a,o,h=c,f=1,d=1,p=c){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),t===0?(this._v(i,r,n,1,0,0,o,r,u,h),this._v(i,l,n,1,0,0,o,l,u,f),this._v(i,l,s,1,0,0,o+(s-n),l,u,d),this._v(i,r,s,1,0,0,o+(s-n),r,u,p)):t===1?(this._v(e,r,s,-1,0,0,o+(s-n),r,u,h),this._v(e,l,s,-1,0,0,o+(s-n),l,u,f),this._v(e,l,n,-1,0,0,o,l,u,d),this._v(e,r,n,-1,0,0,o,r,u,p)):t===2?(this._v(i,r,s,0,0,1,a+(i-e),r,u,h),this._v(i,l,s,0,0,1,a+(i-e),l,u,f),this._v(e,l,s,0,0,1,a,l,u,d),this._v(e,r,s,0,0,1,a,r,u,p)):(this._v(e,r,n,0,0,-1,a,r,u,h),this._v(e,l,n,0,0,-1,a,l,u,f),this._v(i,l,n,0,0,-1,a+(i-e),l,u,d),this._v(i,r,n,0,0,-1,a+(i-e),r,u,p)),this._q(h+d<f+p)}cube(t,e,n,i,s,r,l,u){let c=e,a=e+1,o=i,h=i+1,f=n,d=n+1,p=l+e,m=u+i;t<4?this.side(t,c,o,a,h,f,d,s,r,p,m,r,r,r,r):t===4?this.top(c,o,a,h,d,s,r,r,r,r,p,m):this.bottom(c,o,a,h,f,s,r*.8,p,m)}cubeAO(t,e,n,i,s,r,l,u,c,a,o){let h=e,f=e+1,d=i,p=i+1,m=n,g=n+1,v=a+e,x=o+i;t<4?this.side(t,h,d,f,p,m,g,s,r,v,x,r,l,u,c):t===4?this.top(h,d,f,p,g,s,r,c,u,l,v,x):this.bottom(h,d,f,p,m,s,r,v,x,r,l,u,c)}bottom(t,e,n,i,s,r,l,u,c,a=l,o=l,h=l,f=l){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,s,e,0,-1,0,u,c,r,a),this._v(n,s,e,0,-1,0,u+(n-t),c,r,o),this._v(n,s,i,0,-1,0,u+(n-t),c+(i-e),r,h),this._v(t,s,i,0,-1,0,u,c+(i-e),r,f),this._q(a+h<o+f)}box(t,e,n,i,s,r,l,u,c,a){let o=c+t,h=a+n;this.top(t,n,i,r,s,l,u,u,u,u,o,h),this.bottom(t,n,i,r,e,l,u*.65,o,h);for(let f=0;f<4;f++){let d=f<2?u*.8:u*.88;this.side(f,t,n,i,r,e,s,l,d*.88,o,h,d*.88,d,d,d*.88)}}cross(t,e,n,i,s){(this.vCount+8>this._cap||this.iCount+12>this.ix.length)&&this._grow(this.vCount+8,this.iCount+12);let r=.45,l=1,u=s*Math.PI,c=Math.cos(u)*r,a=Math.sin(u)*r;this._v(t-c,e,n-a,0,1,0,0,0,i,.82),this._v(t-c,e+l,n-a,0,1,0,0,.999,i,1),this._v(t+c,e+l,n+a,0,1,0,.999,.999,i,1),this._v(t+c,e,n+a,0,1,0,.999,0,i,.82),this._q(!1),this._v(t+a,e,n-c,0,1,0,0,0,i,.82),this._v(t+a,e+l,n-c,0,1,0,0,.999,i,1),this._v(t-a,e+l,n+c,0,1,0,.999,.999,i,1),this._v(t-a,e,n+c,0,1,0,.999,0,i,.82),this._q(!1)}arrays(){let t=this.vCount,e=this.iCount,n=t>65535?this.ix.slice(0,e):new Uint16Array(this.ix.subarray(0,e));return{p:this.p.slice(0,t*3),nm:this.nm.slice(0,t*3),uv:this.uv.slice(0,t*2),tl:this.tl.slice(0,t),c:this.c.slice(0,t*3),ix:n,bs:[(this.mnx+this.mxx)*.5,(this.mny+this.mxy)*.5,(this.mnz+this.mxz)*.5,.5*Math.hypot(this.mxx-this.mnx,this.mxy-this.mny,this.mxz-this.mnz)]}}static toGeometry(t){let e=new te;return e.setAttribute("position",new xt(t.p,3)),e.setAttribute("normal",new xt(t.nm,3,!0)),e.setAttribute("uv",new xt(t.uv,2)),e.setAttribute("tl",new xt(t.tl,1,!1)),e.setAttribute("color",new xt(t.c,3,!0)),e.setIndex(new xt(t.ix,1)),e.boundingSphere=new ze(new S(t.bs[0],t.bs[1],t.bs[2]),t.bs[3]),e}build(){return _.toGeometry(this.arrays())}};var Ge=null,Dn=0;function Rs(_,t){!_||!t||(typeof _.setQuality=="function"&&(t.quality&&_.setQuality(t.quality),(t.floraDensity!=null||t.aoStrength!=null||t.structMaxS!=null)&&_.setQuality(t)),t.voxTreeMaxS!=null&&(_.voxTreeMaxS=t.voxTreeMaxS))}self.onmessage=_=>{let t=_.data;try{if(t.type==="init"){Dn=t.gen,Ge=new Ln(t.biome,t.track,t.A,{}),Rs(Ge,t.opts);return}if(t.type==="opts"){t.gen===Dn&&Ge&&Rs(Ge,t.opts);return}if(t.type==="job"){if(t.gen!==Dn||!Ge){self.postMessage({type:"tile",gen:t.gen,key:t.key,parts:[]});return}let e=Ge.buildTileData(t.ox,t.oz,t.S),n=[];for(let i=0;i<e.length;i++){let s=e[i].a;n.push(s.p.buffer,s.nm.buffer,s.uv.buffer,s.tl.buffer,s.c.buffer,s.ix.buffer)}self.postMessage({type:"tile",gen:Dn,key:t.key,ox:t.ox,oz:t.oz,S:t.S,parts:e},n)}}catch(e){self.postMessage({type:"error",msg:String(e&&e.stack||e)})}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
