(()=>{var Ds="169";var bn=0,Us=1,Vi=2;var Ki=1;var ji=100;var Qi=204,ts=205;var es=0,ns=1,is=2,Xn=3,ss=4,rs=5,os=6,as=7,Ns=0;var Fs=300;var qn=1e3,rn=1001,ls=1002,Bs=1003;var Os=1006;var Gi=1008;var zs=1009;var tr=1015;var Hs=1023;var Yn=2300,Si=2301,ni=2302,cs=2400,hs=2401,us=2402;var Vs=0;var Wi="",_e="srgb",Xi="srgb-linear",er="display-p3",Gs="display-p3-linear",Ti="linear",fs="srgb",ds="rec709",ps="p3";var qe=7680;var ms=519;var gs=35044;var An=2e3,_s=2001,an=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,c=n.length;s<c;s++)n[s].call(this,t);t.target=null}}},ee=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vl=Math.PI/180,bl=180/Math.PI;function Sn(){let M=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ee[M&255]+ee[M>>8&255]+ee[M>>16&255]+ee[M>>24&255]+"-"+ee[t&255]+ee[t>>8&255]+"-"+ee[t>>16&15|64]+ee[t>>24&255]+"-"+ee[e&63|128]+ee[e>>8&255]+"-"+ee[e>>16&255]+ee[e>>24&255]+ee[i&255]+ee[i>>8&255]+ee[i>>16&255]+ee[i>>24&255]).toLowerCase()}function oe(M,t,e){return Math.max(t,Math.min(e,M))}function nr(M,t){return(M%t+t)%t}function ii(M,t,e){return(1-e)*M+e*t}function dn(M,t){switch(t.constructor){case Float32Array:return M;case Uint32Array:return M/4294967295;case Uint16Array:return M/65535;case Uint8Array:return M/255;case Int32Array:return Math.max(M/2147483647,-1);case Int16Array:return Math.max(M/32767,-1);case Int8Array:return Math.max(M/127,-1);default:throw new Error("Invalid component type.")}}function se(M,t){switch(t.constructor){case Float32Array:return M;case Uint32Array:return Math.round(M*4294967295);case Uint16Array:return Math.round(M*65535);case Uint8Array:return Math.round(M*255);case Int32Array:return Math.round(M*2147483647);case Int16Array:return Math.round(M*32767);case Int8Array:return Math.round(M*127);default:throw new Error("Invalid component type.")}}var jt=class M{constructor(t=0,e=0){M.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,c=this.y-t.y;return this.x=s*i-c*n+t.x,this.y=s*n+c*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rt=class M{constructor(t,e,i,n,s,c,u,p,l){M.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,c,u,p,l)}set(t,e,i,n,s,c,u,p,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=u,h[3]=e,h[4]=s,h[5]=p,h[6]=i,h[7]=c,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,c=i[0],u=i[3],p=i[6],l=i[1],h=i[4],o=i[7],r=i[2],a=i[5],f=i[8],d=n[0],m=n[3],g=n[6],_=n[1],v=n[4],b=n[7],x=n[2],y=n[5],w=n[8];return s[0]=c*d+u*_+p*x,s[3]=c*m+u*v+p*y,s[6]=c*g+u*b+p*w,s[1]=l*d+h*_+o*x,s[4]=l*m+h*v+o*y,s[7]=l*g+h*b+o*w,s[2]=r*d+a*_+f*x,s[5]=r*m+a*v+f*y,s[8]=r*g+a*b+f*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],c=t[4],u=t[5],p=t[6],l=t[7],h=t[8];return e*c*h-e*u*l-i*s*h+i*u*p+n*s*l-n*c*p}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],c=t[4],u=t[5],p=t[6],l=t[7],h=t[8],o=h*c-u*l,r=u*p-h*s,a=l*s-c*p,f=e*o+i*r+n*a;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let d=1/f;return t[0]=o*d,t[1]=(n*l-h*i)*d,t[2]=(u*i-n*c)*d,t[3]=r*d,t[4]=(h*e-n*p)*d,t[5]=(n*s-u*e)*d,t[6]=a*d,t[7]=(i*p-l*e)*d,t[8]=(c*e-i*s)*d,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,c,u){let p=Math.cos(s),l=Math.sin(s);return this.set(i*p,i*l,-i*(p*c+l*u)+c+t,-n*l,n*p,-n*(-l*c+p*u)+u+e,0,0,1),this}scale(t,e){return this.premultiply(si.makeScale(t,e)),this}rotate(t){return this.premultiply(si.makeRotation(-t)),this}translate(t,e){return this.premultiply(si.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},si=new Rt;function ir(M){for(let t=M.length-1;t>=0;--t)if(M[t]>=65535)return!0;return!1}function vs(M){return document.createElementNS("http://www.w3.org/1999/xhtml",M)}var bs=new Rt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),xs=new Rt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),pn={[Xi]:{transfer:Ti,primaries:ds,luminanceCoefficients:[.2126,.7152,.0722],toReference:M=>M,fromReference:M=>M},[_e]:{transfer:fs,primaries:ds,luminanceCoefficients:[.2126,.7152,.0722],toReference:M=>M.convertSRGBToLinear(),fromReference:M=>M.convertLinearToSRGB()},[Gs]:{transfer:Ti,primaries:ps,luminanceCoefficients:[.2289,.6917,.0793],toReference:M=>M.applyMatrix3(xs),fromReference:M=>M.applyMatrix3(bs)},[er]:{transfer:fs,primaries:ps,luminanceCoefficients:[.2289,.6917,.0793],toReference:M=>M.convertSRGBToLinear().applyMatrix3(xs),fromReference:M=>M.applyMatrix3(bs).convertLinearToSRGB()}},sr=new Set([Xi,Gs]),ue={enabled:!0,_workingColorSpace:Xi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(M){if(!sr.has(M))throw new Error(`Unsupported working color space, "${M}".`);this._workingColorSpace=M},convert:function(M,t,e){if(this.enabled===!1||t===e||!t||!e)return M;let i=pn[t].toReference,n=pn[e].fromReference;return n(i(M))},fromWorkingColorSpace:function(M,t){return this.convert(M,this._workingColorSpace,t)},toWorkingColorSpace:function(M,t){return this.convert(M,t,this._workingColorSpace)},getPrimaries:function(M){return pn[M].primaries},getTransfer:function(M){return M===Wi?Ti:pn[M].transfer},getLuminanceCoefficients:function(M,t=this._workingColorSpace){return M.fromArray(pn[t].luminanceCoefficients)}};function on(M){return M<.04045?M*.0773993808:Math.pow(M*.9478672986+.0521327014,2.4)}function ri(M){return M<.0031308?M*12.92:1.055*Math.pow(M,.41666)-.055}var Ye,Ei=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ye===void 0&&(Ye=vs("canvas")),Ye.width=t.width,Ye.height=t.height;let i=Ye.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ye}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let c=0;c<s.length;c++)s[c]=on(s[c]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(on(e[i]/255)*255):e[i]=on(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rr=0,Ai=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=Sn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let c=0,u=n.length;c<u;c++)n[c].isDataTexture?s.push(oi(n[c].image)):s.push(oi(n[c]))}else s=oi(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function oi(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap?Ei.getDataURL(M):M.data?{data:Array.from(M.data),width:M.width,height:M.height,type:M.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var or=0,ln=class M extends an{constructor(t=M.DEFAULT_IMAGE,e=M.DEFAULT_MAPPING,i=rn,n=rn,s=Os,c=Gi,u=Hs,p=zs,l=M.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:or++}),this.uuid=Sn(),this.name="",this.source=new Ai(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=c,this.anisotropy=l,this.format=u,this.internalFormat=null,this.type=p,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fs)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qn:t.x=t.x-Math.floor(t.x);break;case rn:t.x=t.x<0?0:1;break;case ls:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qn:t.y=t.y-Math.floor(t.y);break;case rn:t.y=t.y<0?0:1;break;case ls:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Fs;ln.DEFAULT_ANISOTROPY=1;var xn=class M{constructor(t=0,e=0,i=0,n=1){M.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,c=t.elements;return this.x=c[0]*e+c[4]*i+c[8]*n+c[12]*s,this.y=c[1]*e+c[5]*i+c[9]*n+c[13]*s,this.z=c[2]*e+c[6]*i+c[10]*n+c[14]*s,this.w=c[3]*e+c[7]*i+c[11]*n+c[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,p=t.elements,l=p[0],h=p[4],o=p[8],r=p[1],a=p[5],f=p[9],d=p[2],m=p[6],g=p[10];if(Math.abs(h-r)<.01&&Math.abs(o-d)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+r)<.1&&Math.abs(o+d)<.1&&Math.abs(f+m)<.1&&Math.abs(l+a+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,b=(a+1)/2,x=(g+1)/2,y=(h+r)/4,w=(o+d)/4,T=(f+m)/4;return v>b&&v>x?v<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(v),n=y/i,s=w/i):b>x?b<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(b),i=y/n,s=T/n):x<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(x),i=w/s,n=T/s),this.set(i,n,s,e),this}let _=Math.sqrt((m-f)*(m-f)+(o-d)*(o-d)+(r-h)*(r-h));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(o-d)/_,this.z=(r-h)/_,this.w=Math.acos((l+a+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var Ie=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,c,u){let p=i[n+0],l=i[n+1],h=i[n+2],o=i[n+3],r=s[c+0],a=s[c+1],f=s[c+2],d=s[c+3];if(u===0){t[e+0]=p,t[e+1]=l,t[e+2]=h,t[e+3]=o;return}if(u===1){t[e+0]=r,t[e+1]=a,t[e+2]=f,t[e+3]=d;return}if(o!==d||p!==r||l!==a||h!==f){let m=1-u,g=p*r+l*a+h*f+o*d,_=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let x=Math.sqrt(v),y=Math.atan2(x,g*_);m=Math.sin(m*y)/x,u=Math.sin(u*y)/x}let b=u*_;if(p=p*m+r*b,l=l*m+a*b,h=h*m+f*b,o=o*m+d*b,m===1-u){let x=1/Math.sqrt(p*p+l*l+h*h+o*o);p*=x,l*=x,h*=x,o*=x}}t[e]=p,t[e+1]=l,t[e+2]=h,t[e+3]=o}static multiplyQuaternionsFlat(t,e,i,n,s,c){let u=i[n],p=i[n+1],l=i[n+2],h=i[n+3],o=s[c],r=s[c+1],a=s[c+2],f=s[c+3];return t[e]=u*f+h*o+p*a-l*r,t[e+1]=p*f+h*r+l*o-u*a,t[e+2]=l*f+h*a+u*r-p*o,t[e+3]=h*f-u*o-p*r-l*a,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,c=t._order,u=Math.cos,p=Math.sin,l=u(i/2),h=u(n/2),o=u(s/2),r=p(i/2),a=p(n/2),f=p(s/2);switch(c){case"XYZ":this._x=r*h*o+l*a*f,this._y=l*a*o-r*h*f,this._z=l*h*f+r*a*o,this._w=l*h*o-r*a*f;break;case"YXZ":this._x=r*h*o+l*a*f,this._y=l*a*o-r*h*f,this._z=l*h*f-r*a*o,this._w=l*h*o+r*a*f;break;case"ZXY":this._x=r*h*o-l*a*f,this._y=l*a*o+r*h*f,this._z=l*h*f+r*a*o,this._w=l*h*o-r*a*f;break;case"ZYX":this._x=r*h*o-l*a*f,this._y=l*a*o+r*h*f,this._z=l*h*f-r*a*o,this._w=l*h*o+r*a*f;break;case"YZX":this._x=r*h*o+l*a*f,this._y=l*a*o+r*h*f,this._z=l*h*f-r*a*o,this._w=l*h*o-r*a*f;break;case"XZY":this._x=r*h*o-l*a*f,this._y=l*a*o-r*h*f,this._z=l*h*f+r*a*o,this._w=l*h*o+r*a*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],c=e[1],u=e[5],p=e[9],l=e[2],h=e[6],o=e[10],r=i+u+o;if(r>0){let a=.5/Math.sqrt(r+1);this._w=.25/a,this._x=(h-p)*a,this._y=(s-l)*a,this._z=(c-n)*a}else if(i>u&&i>o){let a=2*Math.sqrt(1+i-u-o);this._w=(h-p)/a,this._x=.25*a,this._y=(n+c)/a,this._z=(s+l)/a}else if(u>o){let a=2*Math.sqrt(1+u-i-o);this._w=(s-l)/a,this._x=(n+c)/a,this._y=.25*a,this._z=(p+h)/a}else{let a=2*Math.sqrt(1+o-i-u);this._w=(c-n)/a,this._x=(s+l)/a,this._y=(p+h)/a,this._z=.25*a}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,c=t._w,u=e._x,p=e._y,l=e._z,h=e._w;return this._x=i*h+c*u+n*l-s*p,this._y=n*h+c*p+s*u-i*l,this._z=s*h+c*l+i*p-n*u,this._w=c*h-i*u-n*p-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,s=this._z,c=this._w,u=c*t._w+i*t._x+n*t._y+s*t._z;if(u<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,u=-u):this.copy(t),u>=1)return this._w=c,this._x=i,this._y=n,this._z=s,this;let p=1-u*u;if(p<=Number.EPSILON){let a=1-e;return this._w=a*c+e*this._w,this._x=a*i+e*this._x,this._y=a*n+e*this._y,this._z=a*s+e*this._z,this.normalize(),this}let l=Math.sqrt(p),h=Math.atan2(l,u),o=Math.sin((1-e)*h)/l,r=Math.sin(e*h)/l;return this._w=c*o+this._w*r,this._x=i*o+this._x*r,this._y=n*o+this._y*r,this._z=s*o+this._z*r,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class M{constructor(t=0,e=0,i=0){M.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ys.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ys.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,c=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*c,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*c,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*c,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,c=t.y,u=t.z,p=t.w,l=2*(c*n-u*i),h=2*(u*e-s*n),o=2*(s*i-c*e);return this.x=e+p*l+c*o-u*h,this.y=i+p*h+u*l-s*o,this.z=n+p*o+s*h-c*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,c=e.x,u=e.y,p=e.z;return this.x=n*p-s*u,this.y=s*c-i*p,this.z=i*u-n*c,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ai.copy(this).projectOnVector(t),this.sub(ai)}reflect(t){return this.sub(ai.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ai=new G,ys=new Ie,He=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let c=0,u=s.count;c<u;c++)t.isMesh===!0?t.getVertexPosition(c,fe):fe.fromBufferAttribute(s,c),fe.applyMatrix4(t.matrixWorld),this.expandByPoint(fe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rn.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rn.copy(i.boundingBox)),Rn.applyMatrix4(t.matrixWorld),this.union(Rn)}let n=t.children;for(let s=0,c=n.length;s<c;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fe),fe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mn),Cn.subVectors(this.max,mn),Ze.subVectors(t.a,mn),$e.subVectors(t.b,mn),Je.subVectors(t.c,mn),Ae.subVectors($e,Ze),Re.subVectors(Je,$e),Ne.subVectors(Ze,Je);let e=[0,-Ae.z,Ae.y,0,-Re.z,Re.y,0,-Ne.z,Ne.y,Ae.z,0,-Ae.x,Re.z,0,-Re.x,Ne.z,0,-Ne.x,-Ae.y,Ae.x,0,-Re.y,Re.x,0,-Ne.y,Ne.x,0];return!li(e,Ze,$e,Je,Cn)||(e=[1,0,0,0,1,0,0,0,1],!li(e,Ze,$e,Je,Cn))?!1:(kn.crossVectors(Ae,Re),e=[kn.x,kn.y,kn.z],li(e,Ze,$e,Je,Cn))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ye[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ye[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ye[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ye[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ye[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ye[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ye[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ye[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ye),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ye=[new G,new G,new G,new G,new G,new G,new G,new G],fe=new G,Rn=new He,Ze=new G,$e=new G,Je=new G,Ae=new G,Re=new G,Ne=new G,mn=new G,Cn=new G,kn=new G,Fe=new G;function li(M,t,e,i,n){for(let s=0,c=M.length-3;s<=c;s+=3){Fe.fromArray(M,s);let u=n.x*Math.abs(Fe.x)+n.y*Math.abs(Fe.y)+n.z*Math.abs(Fe.z),p=t.dot(Fe),l=e.dot(Fe),h=i.dot(Fe);if(Math.max(-Math.max(p,l,h),Math.min(p,l,h))>u)return!1}return!0}var ar=new He,gn=new G,ci=new G,cn=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ar.setFromPoints(t).getCenter(i);let n=0;for(let s=0,c=t.length;s<c;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gn.subVectors(t,this.center);let e=gn.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(gn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ci.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gn.copy(t.center).add(ci)),this.expandByPoint(gn.copy(t.center).sub(ci))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Me=new G,hi=new G,Pn=new G,Ce=new G,ui=new G,In=new G,fi=new G,Ri=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Me)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Me.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Me.copy(this.origin).addScaledVector(this.direction,e),Me.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){hi.copy(t).add(e).multiplyScalar(.5),Pn.copy(e).sub(t).normalize(),Ce.copy(this.origin).sub(hi);let s=t.distanceTo(e)*.5,c=-this.direction.dot(Pn),u=Ce.dot(this.direction),p=-Ce.dot(Pn),l=Ce.lengthSq(),h=Math.abs(1-c*c),o,r,a,f;if(h>0)if(o=c*p-u,r=c*u-p,f=s*h,o>=0)if(r>=-f)if(r<=f){let d=1/h;o*=d,r*=d,a=o*(o+c*r+2*u)+r*(c*o+r+2*p)+l}else r=s,o=Math.max(0,-(c*r+u)),a=-o*o+r*(r+2*p)+l;else r=-s,o=Math.max(0,-(c*r+u)),a=-o*o+r*(r+2*p)+l;else r<=-f?(o=Math.max(0,-(-c*s+u)),r=o>0?-s:Math.min(Math.max(-s,-p),s),a=-o*o+r*(r+2*p)+l):r<=f?(o=0,r=Math.min(Math.max(-s,-p),s),a=r*(r+2*p)+l):(o=Math.max(0,-(c*s+u)),r=o>0?s:Math.min(Math.max(-s,-p),s),a=-o*o+r*(r+2*p)+l);else r=c>0?-s:s,o=Math.max(0,-(c*r+u)),a=-o*o+r*(r+2*p)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,o),n&&n.copy(hi).addScaledVector(Pn,r),a}intersectSphere(t,e){Me.subVectors(t.center,this.origin);let i=Me.dot(this.direction),n=Me.dot(Me)-i*i,s=t.radius*t.radius;if(n>s)return null;let c=Math.sqrt(s-n),u=i-c,p=i+c;return p<0?null:u<0?this.at(p,e):this.at(u,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,c,u,p,l=1/this.direction.x,h=1/this.direction.y,o=1/this.direction.z,r=this.origin;return l>=0?(i=(t.min.x-r.x)*l,n=(t.max.x-r.x)*l):(i=(t.max.x-r.x)*l,n=(t.min.x-r.x)*l),h>=0?(s=(t.min.y-r.y)*h,c=(t.max.y-r.y)*h):(s=(t.max.y-r.y)*h,c=(t.min.y-r.y)*h),i>c||s>n||((s>i||isNaN(i))&&(i=s),(c<n||isNaN(n))&&(n=c),o>=0?(u=(t.min.z-r.z)*o,p=(t.max.z-r.z)*o):(u=(t.max.z-r.z)*o,p=(t.min.z-r.z)*o),i>p||u>n)||((u>i||i!==i)&&(i=u),(p<n||n!==n)&&(n=p),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Me)!==null}intersectTriangle(t,e,i,n,s){ui.subVectors(e,t),In.subVectors(i,t),fi.crossVectors(ui,In);let c=this.direction.dot(fi),u;if(c>0){if(n)return null;u=1}else if(c<0)u=-1,c=-c;else return null;Ce.subVectors(this.origin,t);let p=u*this.direction.dot(In.crossVectors(Ce,In));if(p<0)return null;let l=u*this.direction.dot(ui.cross(Ce));if(l<0||p+l>c)return null;let h=-u*Ce.dot(fi);return h<0?null:this.at(h/c,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class M{constructor(t,e,i,n,s,c,u,p,l,h,o,r,a,f,d,m){M.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,c,u,p,l,h,o,r,a,f,d,m)}set(t,e,i,n,s,c,u,p,l,h,o,r,a,f,d,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=s,g[5]=c,g[9]=u,g[13]=p,g[2]=l,g[6]=h,g[10]=o,g[14]=r,g[3]=a,g[7]=f,g[11]=d,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new M().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Ke.setFromMatrixColumn(t,0).length(),s=1/Ke.setFromMatrixColumn(t,1).length(),c=1/Ke.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*c,e[9]=i[9]*c,e[10]=i[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,c=Math.cos(i),u=Math.sin(i),p=Math.cos(n),l=Math.sin(n),h=Math.cos(s),o=Math.sin(s);if(t.order==="XYZ"){let r=c*h,a=c*o,f=u*h,d=u*o;e[0]=p*h,e[4]=-p*o,e[8]=l,e[1]=a+f*l,e[5]=r-d*l,e[9]=-u*p,e[2]=d-r*l,e[6]=f+a*l,e[10]=c*p}else if(t.order==="YXZ"){let r=p*h,a=p*o,f=l*h,d=l*o;e[0]=r+d*u,e[4]=f*u-a,e[8]=c*l,e[1]=c*o,e[5]=c*h,e[9]=-u,e[2]=a*u-f,e[6]=d+r*u,e[10]=c*p}else if(t.order==="ZXY"){let r=p*h,a=p*o,f=l*h,d=l*o;e[0]=r-d*u,e[4]=-c*o,e[8]=f+a*u,e[1]=a+f*u,e[5]=c*h,e[9]=d-r*u,e[2]=-c*l,e[6]=u,e[10]=c*p}else if(t.order==="ZYX"){let r=c*h,a=c*o,f=u*h,d=u*o;e[0]=p*h,e[4]=f*l-a,e[8]=r*l+d,e[1]=p*o,e[5]=d*l+r,e[9]=a*l-f,e[2]=-l,e[6]=u*p,e[10]=c*p}else if(t.order==="YZX"){let r=c*p,a=c*l,f=u*p,d=u*l;e[0]=p*h,e[4]=d-r*o,e[8]=f*o+a,e[1]=o,e[5]=c*h,e[9]=-u*h,e[2]=-l*h,e[6]=a*o+f,e[10]=r-d*o}else if(t.order==="XZY"){let r=c*p,a=c*l,f=u*p,d=u*l;e[0]=p*h,e[4]=-o,e[8]=l*h,e[1]=r*o+d,e[5]=c*h,e[9]=a*o-f,e[2]=f*o-a,e[6]=u*h,e[10]=d*o+r}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lr,t,cr)}lookAt(t,e,i){let n=this.elements;return le.subVectors(t,e),le.lengthSq()===0&&(le.z=1),le.normalize(),ke.crossVectors(i,le),ke.lengthSq()===0&&(Math.abs(i.z)===1?le.x+=1e-4:le.z+=1e-4,le.normalize(),ke.crossVectors(i,le)),ke.normalize(),Ln.crossVectors(le,ke),n[0]=ke.x,n[4]=Ln.x,n[8]=le.x,n[1]=ke.y,n[5]=Ln.y,n[9]=le.y,n[2]=ke.z,n[6]=Ln.z,n[10]=le.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,c=i[0],u=i[4],p=i[8],l=i[12],h=i[1],o=i[5],r=i[9],a=i[13],f=i[2],d=i[6],m=i[10],g=i[14],_=i[3],v=i[7],b=i[11],x=i[15],y=n[0],w=n[4],T=n[8],C=n[12],I=n[1],R=n[5],A=n[9],S=n[13],E=n[2],P=n[6],Y=n[10],H=n[14],D=n[3],ht=n[7],ft=n[11],ut=n[15];return s[0]=c*y+u*I+p*E+l*D,s[4]=c*w+u*R+p*P+l*ht,s[8]=c*T+u*A+p*Y+l*ft,s[12]=c*C+u*S+p*H+l*ut,s[1]=h*y+o*I+r*E+a*D,s[5]=h*w+o*R+r*P+a*ht,s[9]=h*T+o*A+r*Y+a*ft,s[13]=h*C+o*S+r*H+a*ut,s[2]=f*y+d*I+m*E+g*D,s[6]=f*w+d*R+m*P+g*ht,s[10]=f*T+d*A+m*Y+g*ft,s[14]=f*C+d*S+m*H+g*ut,s[3]=_*y+v*I+b*E+x*D,s[7]=_*w+v*R+b*P+x*ht,s[11]=_*T+v*A+b*Y+x*ft,s[15]=_*C+v*S+b*H+x*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],c=t[1],u=t[5],p=t[9],l=t[13],h=t[2],o=t[6],r=t[10],a=t[14],f=t[3],d=t[7],m=t[11],g=t[15];return f*(+s*p*o-n*l*o-s*u*r+i*l*r+n*u*a-i*p*a)+d*(+e*p*a-e*l*r+s*c*r-n*c*a+n*l*h-s*p*h)+m*(+e*l*o-e*u*a-s*c*o+i*c*a+s*u*h-i*l*h)+g*(-n*u*h-e*p*o+e*u*r+n*c*o-i*c*r+i*p*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],c=t[4],u=t[5],p=t[6],l=t[7],h=t[8],o=t[9],r=t[10],a=t[11],f=t[12],d=t[13],m=t[14],g=t[15],_=o*m*l-d*r*l+d*p*a-u*m*a-o*p*g+u*r*g,v=f*r*l-h*m*l-f*p*a+c*m*a+h*p*g-c*r*g,b=h*d*l-f*o*l+f*u*a-c*d*a-h*u*g+c*o*g,x=f*o*p-h*d*p-f*u*r+c*d*r+h*u*m-c*o*m,y=e*_+i*v+n*b+s*x;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/y;return t[0]=_*w,t[1]=(d*r*s-o*m*s-d*n*a+i*m*a+o*n*g-i*r*g)*w,t[2]=(u*m*s-d*p*s+d*n*l-i*m*l-u*n*g+i*p*g)*w,t[3]=(o*p*s-u*r*s-o*n*l+i*r*l+u*n*a-i*p*a)*w,t[4]=v*w,t[5]=(h*m*s-f*r*s+f*n*a-e*m*a-h*n*g+e*r*g)*w,t[6]=(f*p*s-c*m*s-f*n*l+e*m*l+c*n*g-e*p*g)*w,t[7]=(c*r*s-h*p*s+h*n*l-e*r*l-c*n*a+e*p*a)*w,t[8]=b*w,t[9]=(f*o*s-h*d*s-f*i*a+e*d*a+h*i*g-e*o*g)*w,t[10]=(c*d*s-f*u*s+f*i*l-e*d*l-c*i*g+e*u*g)*w,t[11]=(h*u*s-c*o*s-h*i*l+e*o*l+c*i*a-e*u*a)*w,t[12]=x*w,t[13]=(h*d*n-f*o*n+f*i*r-e*d*r-h*i*m+e*o*m)*w,t[14]=(f*u*n-c*d*n-f*i*p+e*d*p+c*i*m-e*u*m)*w,t[15]=(c*o*n-h*u*n+h*i*p-e*o*p-c*i*r+e*u*r)*w,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,c=t.x,u=t.y,p=t.z,l=s*c,h=s*u;return this.set(l*c+i,l*u-n*p,l*p+n*u,0,l*u+n*p,h*u+i,h*p-n*c,0,l*p-n*u,h*p+n*c,s*p*p+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,c){return this.set(1,i,s,0,t,1,c,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,c=e._y,u=e._z,p=e._w,l=s+s,h=c+c,o=u+u,r=s*l,a=s*h,f=s*o,d=c*h,m=c*o,g=u*o,_=p*l,v=p*h,b=p*o,x=i.x,y=i.y,w=i.z;return n[0]=(1-(d+g))*x,n[1]=(a+b)*x,n[2]=(f-v)*x,n[3]=0,n[4]=(a-b)*y,n[5]=(1-(r+g))*y,n[6]=(m+_)*y,n[7]=0,n[8]=(f+v)*w,n[9]=(m-_)*w,n[10]=(1-(r+d))*w,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,s=Ke.set(n[0],n[1],n[2]).length(),c=Ke.set(n[4],n[5],n[6]).length(),u=Ke.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],de.copy(this);let l=1/s,h=1/c,o=1/u;return de.elements[0]*=l,de.elements[1]*=l,de.elements[2]*=l,de.elements[4]*=h,de.elements[5]*=h,de.elements[6]*=h,de.elements[8]*=o,de.elements[9]*=o,de.elements[10]*=o,e.setFromRotationMatrix(de),i.x=s,i.y=c,i.z=u,this}makePerspective(t,e,i,n,s,c,u=An){let p=this.elements,l=2*s/(e-t),h=2*s/(i-n),o=(e+t)/(e-t),r=(i+n)/(i-n),a,f;if(u===An)a=-(c+s)/(c-s),f=-2*c*s/(c-s);else if(u===_s)a=-c/(c-s),f=-c*s/(c-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return p[0]=l,p[4]=0,p[8]=o,p[12]=0,p[1]=0,p[5]=h,p[9]=r,p[13]=0,p[2]=0,p[6]=0,p[10]=a,p[14]=f,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,e,i,n,s,c,u=An){let p=this.elements,l=1/(e-t),h=1/(i-n),o=1/(c-s),r=(e+t)*l,a=(i+n)*h,f,d;if(u===An)f=(c+s)*o,d=-2*o;else if(u===_s)f=s*o,d=-1*o;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return p[0]=2*l,p[4]=0,p[8]=0,p[12]=-r,p[1]=0,p[5]=2*h,p[9]=0,p[13]=-a,p[2]=0,p[6]=0,p[10]=d,p[14]=-f,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ke=new G,de=new ve,lr=new G(0,0,0),cr=new G(1,1,1),ke=new G,Ln=new G,le=new G,Ms=new ve,ws=new Ie,Ve=class M{constructor(t=0,e=0,i=0,n=M.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],c=n[4],u=n[8],p=n[1],l=n[5],h=n[9],o=n[2],r=n[6],a=n[10];switch(e){case"XYZ":this._y=Math.asin(oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-h,a),this._z=Math.atan2(-c,s)):(this._x=Math.atan2(r,l),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(u,a),this._z=Math.atan2(p,l)):(this._y=Math.atan2(-o,s),this._z=0);break;case"ZXY":this._x=Math.asin(oe(r,-1,1)),Math.abs(r)<.9999999?(this._y=Math.atan2(-o,a),this._z=Math.atan2(-c,l)):(this._y=0,this._z=Math.atan2(p,s));break;case"ZYX":this._y=Math.asin(-oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(r,a),this._z=Math.atan2(p,s)):(this._x=0,this._z=Math.atan2(-c,l));break;case"YZX":this._z=Math.asin(oe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-o,s)):(this._x=0,this._y=Math.atan2(u,a));break;case"XZY":this._z=Math.asin(-oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(r,l),this._y=Math.atan2(u,s)):(this._x=Math.atan2(-h,a),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ms.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ms,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ws.setFromEuler(this),this.setFromQuaternion(ws,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ve.DEFAULT_ORDER="XYZ";var Ci=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hr=0,Ss=new G,je=new Ie,we=new ve,Dn=new G,_n=new G,ur=new G,fr=new Ie,Ts=new G(1,0,0),Es=new G(0,1,0),As=new G(0,0,1),Rs={type:"added"},dr={type:"removed"},Qe={type:"childadded",child:null},di={type:"childremoved",child:null},Le=class M extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hr++}),this.uuid=Sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=M.DEFAULT_UP.clone();let t=new G,e=new Ve,i=new Ie,n=new G(1,1,1);function s(){i.setFromEuler(e,!1)}function c(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ve},normalMatrix:{value:new Rt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=M.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=M.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ci,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return je.setFromAxisAngle(t,e),this.quaternion.multiply(je),this}rotateOnWorldAxis(t,e){return je.setFromAxisAngle(t,e),this.quaternion.premultiply(je),this}rotateX(t){return this.rotateOnAxis(Ts,t)}rotateY(t){return this.rotateOnAxis(Es,t)}rotateZ(t){return this.rotateOnAxis(As,t)}translateOnAxis(t,e){return Ss.copy(t).applyQuaternion(this.quaternion),this.position.add(Ss.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ts,t)}translateY(t){return this.translateOnAxis(Es,t)}translateZ(t){return this.translateOnAxis(As,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(we.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Dn.copy(t):Dn.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),_n.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?we.lookAt(_n,Dn,this.up):we.lookAt(Dn,_n,this.up),this.quaternion.setFromRotationMatrix(we),n&&(we.extractRotation(n.matrixWorld),je.setFromRotationMatrix(we),this.quaternion.premultiply(je.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rs),Qe.child=t,this.dispatchEvent(Qe),Qe.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dr),di.child=t,this.dispatchEvent(di),di.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),we.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),we.multiply(t.parent.matrixWorld)),t.applyMatrix4(we),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rs),Qe.child=t,this.dispatchEvent(Qe),Qe.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let c=this.children[i].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,c=n.length;s<c;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,t,ur),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,fr,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,c=n.length;s<c;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(u=>({boxInitialized:u.boxInitialized,boxMin:u.box.min.toArray(),boxMax:u.box.max.toArray(),sphereInitialized:u.sphereInitialized,sphereRadius:u.sphere.radius,sphereCenter:u.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(u,p){return u[p.uuid]===void 0&&(u[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){let p=u.shapes;if(Array.isArray(p))for(let l=0,h=p.length;l<h;l++){let o=p[l];s(t.shapes,o)}else s(t.shapes,p)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let u=[];for(let p=0,l=this.material.length;p<l;p++)u.push(s(t.materials,this.material[p]));n.material=u}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let u=0;u<this.children.length;u++)n.children.push(this.children[u].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let u=0;u<this.animations.length;u++){let p=this.animations[u];n.animations.push(s(t.animations,p))}}if(e){let u=c(t.geometries),p=c(t.materials),l=c(t.textures),h=c(t.images),o=c(t.shapes),r=c(t.skeletons),a=c(t.animations),f=c(t.nodes);u.length>0&&(i.geometries=u),p.length>0&&(i.materials=p),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),o.length>0&&(i.shapes=o),r.length>0&&(i.skeletons=r),a.length>0&&(i.animations=a),f.length>0&&(i.nodes=f)}return i.object=n,i;function c(u){let p=[];for(let l in u){let h=u[l];delete h.metadata,p.push(h)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Le.DEFAULT_UP=new G(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pe=new G,Se=new G,pi=new G,Te=new G,tn=new G,en=new G,Cs=new G,mi=new G,gi=new G,_i=new G,vi=new xn,bi=new xn,xi=new xn,ze=class M{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),pe.subVectors(t,e),n.cross(pe);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){pe.subVectors(n,e),Se.subVectors(i,e),pi.subVectors(t,e);let c=pe.dot(pe),u=pe.dot(Se),p=pe.dot(pi),l=Se.dot(Se),h=Se.dot(pi),o=c*l-u*u;if(o===0)return s.set(0,0,0),null;let r=1/o,a=(l*p-u*h)*r,f=(c*h-u*p)*r;return s.set(1-a-f,f,a)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Te)===null?!1:Te.x>=0&&Te.y>=0&&Te.x+Te.y<=1}static getInterpolation(t,e,i,n,s,c,u,p){return this.getBarycoord(t,e,i,n,Te)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(s,Te.x),p.addScaledVector(c,Te.y),p.addScaledVector(u,Te.z),p)}static getInterpolatedAttribute(t,e,i,n,s,c){return vi.setScalar(0),bi.setScalar(0),xi.setScalar(0),vi.fromBufferAttribute(t,e),bi.fromBufferAttribute(t,i),xi.fromBufferAttribute(t,n),c.setScalar(0),c.addScaledVector(vi,s.x),c.addScaledVector(bi,s.y),c.addScaledVector(xi,s.z),c}static isFrontFacing(t,e,i,n){return pe.subVectors(i,e),Se.subVectors(t,e),pe.cross(Se).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pe.subVectors(this.c,this.b),Se.subVectors(this.a,this.b),pe.cross(Se).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return M.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return M.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return M.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return M.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return M.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,c,u;tn.subVectors(n,i),en.subVectors(s,i),mi.subVectors(t,i);let p=tn.dot(mi),l=en.dot(mi);if(p<=0&&l<=0)return e.copy(i);gi.subVectors(t,n);let h=tn.dot(gi),o=en.dot(gi);if(h>=0&&o<=h)return e.copy(n);let r=p*o-h*l;if(r<=0&&p>=0&&h<=0)return c=p/(p-h),e.copy(i).addScaledVector(tn,c);_i.subVectors(t,s);let a=tn.dot(_i),f=en.dot(_i);if(f>=0&&a<=f)return e.copy(s);let d=a*l-p*f;if(d<=0&&l>=0&&f<=0)return u=l/(l-f),e.copy(i).addScaledVector(en,u);let m=h*f-a*o;if(m<=0&&o-h>=0&&a-f>=0)return Cs.subVectors(s,n),u=(o-h)/(o-h+(a-f)),e.copy(n).addScaledVector(Cs,u);let g=1/(m+d+r);return c=d*g,u=r*g,e.copy(i).addScaledVector(tn,c).addScaledVector(en,u)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ws={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pe={h:0,s:0,l:0},Un={h:0,s:0,l:0};function yi(M,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?M+(t-M)*6*e:e<1/2?t:e<2/3?M+(t-M)*6*(2/3-e):M}var Et=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=ue.workingColorSpace){if(t=nr(t,1),e=oe(e,0,1),i=oe(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,c=2*i-s;this.r=yi(c,s,t+1/3),this.g=yi(c,s,t),this.b=yi(c,s,t-1/3)}return ue.toWorkingColorSpace(this,n),this}setStyle(t,e=_e){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,c=n[1],u=n[2];switch(c){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],c=s.length;if(c===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){let i=Ws[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=on(t.r),this.g=on(t.g),this.b=on(t.b),this}copyLinearToSRGB(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return ue.fromWorkingColorSpace(ne.copy(this),t),Math.round(oe(ne.r*255,0,255))*65536+Math.round(oe(ne.g*255,0,255))*256+Math.round(oe(ne.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(ne.copy(this),e);let i=ne.r,n=ne.g,s=ne.b,c=Math.max(i,n,s),u=Math.min(i,n,s),p,l,h=(u+c)/2;if(u===c)p=0,l=0;else{let o=c-u;switch(l=h<=.5?o/(c+u):o/(2-c-u),c){case i:p=(n-s)/o+(n<s?6:0);break;case n:p=(s-i)/o+2;break;case s:p=(i-n)/o+4;break}p/=6}return t.h=p,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(ne.copy(this),e),t.r=ne.r,t.g=ne.g,t.b=ne.b,t}getStyle(t=_e){ue.fromWorkingColorSpace(ne.copy(this),t);let e=ne.r,i=ne.g,n=ne.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Pe),this.setHSL(Pe.h+t,Pe.s+e,Pe.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Pe),t.getHSL(Un);let i=ii(Pe.h,Un.h,e),n=ii(Pe.s,Un.s,e),s=ii(Pe.l,Un.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ne=new Et;Et.NAMES=Ws;var pr=0,yn=class extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pr++}),this.uuid=Sn(),this.name="",this.type="Material",this.blending=Ki,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qi,this.blendDst=ts,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Xn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ms,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qe,this.stencilZFail=qe,this.stencilZPass=qe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(i.blending=this.blending),this.side!==bn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Qi&&(i.blendSrc=this.blendSrc),this.blendDst!==ts&&(i.blendDst=this.blendDst),this.blendEquation!==ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ms&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qe&&(i.stencilFail=this.stencilFail),this.stencilZFail!==qe&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==qe&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let c=[];for(let u in s){let p=s[u];delete p.metadata,c.push(p)}return c}if(e){let s=n(t.textures),c=n(t.images);s.length>0&&(i.textures=s),c.length>0&&(i.images=c)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Mn=class extends yn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Ns,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Kt=new G,Nn=new jt,Jt=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=gs,this.updateRanges=[],this.gpuType=tr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix3(t),this.setXY(e,Nn.x,Nn.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Kt.fromBufferAttribute(this,e),Kt.applyMatrix3(t),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Kt.fromBufferAttribute(this,e),Kt.applyMatrix4(t),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Kt.fromBufferAttribute(this,e),Kt.applyNormalMatrix(t),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Kt.fromBufferAttribute(this,e),Kt.transformDirection(t),this.setXYZ(e,Kt.x,Kt.y,Kt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=dn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=se(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),i=se(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),i=se(i,this.array),n=se(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),i=se(i,this.array),n=se(n,this.array),s=se(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gs&&(t.usage=this.usage),t}};var ki=class extends Jt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Pi=class extends Jt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ie=class extends Jt{constructor(t,e,i){super(new Float32Array(t),e,i)}},mr=0,he=new ve,Mi=new Le,nn=new G,ce=new He,vn=new He,te=new G,me=class M extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mr++}),this.uuid=Sn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ir(t)?Pi:ki)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Rt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return he.makeRotationFromQuaternion(t),this.applyMatrix4(he),this}rotateX(t){return he.makeRotationX(t),this.applyMatrix4(he),this}rotateY(t){return he.makeRotationY(t),this.applyMatrix4(he),this}rotateZ(t){return he.makeRotationZ(t),this.applyMatrix4(he),this}translate(t,e,i){return he.makeTranslation(t,e,i),this.applyMatrix4(he),this}scale(t,e,i){return he.makeScale(t,e,i),this.applyMatrix4(he),this}lookAt(t){return Mi.lookAt(t),Mi.updateMatrix(),this.applyMatrix4(Mi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nn).negate(),this.translate(nn.x,nn.y,nn.z),this}setFromPoints(t){let e=[];for(let i=0,n=t.length;i<n;i++){let s=t[i];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ie(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new He);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];ce.setFromBufferAttribute(s),this.morphTargetsRelative?(te.addVectors(this.boundingBox.min,ce.min),this.boundingBox.expandByPoint(te),te.addVectors(this.boundingBox.max,ce.max),this.boundingBox.expandByPoint(te)):(this.boundingBox.expandByPoint(ce.min),this.boundingBox.expandByPoint(ce.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(ce.setFromBufferAttribute(t),e)for(let s=0,c=e.length;s<c;s++){let u=e[s];vn.setFromBufferAttribute(u),this.morphTargetsRelative?(te.addVectors(ce.min,vn.min),ce.expandByPoint(te),te.addVectors(ce.max,vn.max),ce.expandByPoint(te)):(ce.expandByPoint(vn.min),ce.expandByPoint(vn.max))}ce.getCenter(i);let n=0;for(let s=0,c=t.count;s<c;s++)te.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(te));if(e)for(let s=0,c=e.length;s<c;s++){let u=e[s],p=this.morphTargetsRelative;for(let l=0,h=u.count;l<h;l++)te.fromBufferAttribute(u,l),p&&(nn.fromBufferAttribute(t,l),te.add(nn)),n=Math.max(n,i.distanceToSquared(te))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*i.count),4));let c=this.getAttribute("tangent"),u=[],p=[];for(let T=0;T<i.count;T++)u[T]=new G,p[T]=new G;let l=new G,h=new G,o=new G,r=new jt,a=new jt,f=new jt,d=new G,m=new G;function g(T,C,I){l.fromBufferAttribute(i,T),h.fromBufferAttribute(i,C),o.fromBufferAttribute(i,I),r.fromBufferAttribute(s,T),a.fromBufferAttribute(s,C),f.fromBufferAttribute(s,I),h.sub(l),o.sub(l),a.sub(r),f.sub(r);let R=1/(a.x*f.y-f.x*a.y);isFinite(R)&&(d.copy(h).multiplyScalar(f.y).addScaledVector(o,-a.y).multiplyScalar(R),m.copy(o).multiplyScalar(a.x).addScaledVector(h,-f.x).multiplyScalar(R),u[T].add(d),u[C].add(d),u[I].add(d),p[T].add(m),p[C].add(m),p[I].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let T=0,C=_.length;T<C;++T){let I=_[T],R=I.start,A=I.count;for(let S=R,E=R+A;S<E;S+=3)g(t.getX(S+0),t.getX(S+1),t.getX(S+2))}let v=new G,b=new G,x=new G,y=new G;function w(T){x.fromBufferAttribute(n,T),y.copy(x);let C=u[T];v.copy(C),v.sub(x.multiplyScalar(x.dot(C))).normalize(),b.crossVectors(y,C);let R=b.dot(p[T])<0?-1:1;c.setXYZW(T,v.x,v.y,v.z,R)}for(let T=0,C=_.length;T<C;++T){let I=_[T],R=I.start,A=I.count;for(let S=R,E=R+A;S<E;S+=3)w(t.getX(S+0)),w(t.getX(S+1)),w(t.getX(S+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let r=0,a=i.count;r<a;r++)i.setXYZ(r,0,0,0);let n=new G,s=new G,c=new G,u=new G,p=new G,l=new G,h=new G,o=new G;if(t)for(let r=0,a=t.count;r<a;r+=3){let f=t.getX(r+0),d=t.getX(r+1),m=t.getX(r+2);n.fromBufferAttribute(e,f),s.fromBufferAttribute(e,d),c.fromBufferAttribute(e,m),h.subVectors(c,s),o.subVectors(n,s),h.cross(o),u.fromBufferAttribute(i,f),p.fromBufferAttribute(i,d),l.fromBufferAttribute(i,m),u.add(h),p.add(h),l.add(h),i.setXYZ(f,u.x,u.y,u.z),i.setXYZ(d,p.x,p.y,p.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let r=0,a=e.count;r<a;r+=3)n.fromBufferAttribute(e,r+0),s.fromBufferAttribute(e,r+1),c.fromBufferAttribute(e,r+2),h.subVectors(c,s),o.subVectors(n,s),h.cross(o),i.setXYZ(r+0,h.x,h.y,h.z),i.setXYZ(r+1,h.x,h.y,h.z),i.setXYZ(r+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)te.fromBufferAttribute(t,e),te.normalize(),t.setXYZ(e,te.x,te.y,te.z)}toNonIndexed(){function t(u,p){let l=u.array,h=u.itemSize,o=u.normalized,r=new l.constructor(p.length*h),a=0,f=0;for(let d=0,m=p.length;d<m;d++){u.isInterleavedBufferAttribute?a=p[d]*u.data.stride+u.offset:a=p[d]*h;for(let g=0;g<h;g++)r[f++]=l[a++]}return new Jt(r,h,o)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new M,i=this.index.array,n=this.attributes;for(let u in n){let p=n[u],l=t(p,i);e.setAttribute(u,l)}let s=this.morphAttributes;for(let u in s){let p=[],l=s[u];for(let h=0,o=l.length;h<o;h++){let r=l[h],a=t(r,i);p.push(a)}e.morphAttributes[u]=p}e.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let u=0,p=c.length;u<p;u++){let l=c[u];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let p=this.parameters;for(let l in p)p[l]!==void 0&&(t[l]=p[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let p in i){let l=i[p];t.data.attributes[p]=l.toJSON(t.data)}let n={},s=!1;for(let p in this.morphAttributes){let l=this.morphAttributes[p],h=[];for(let o=0,r=l.length;o<r;o++){let a=l[o];h.push(a.toJSON(t.data))}h.length>0&&(n[p]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));let u=this.boundingSphere;return u!==null&&(t.data.boundingSphere={center:u.center.toArray(),radius:u.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],o=s[l];for(let r=0,a=o.length;r<a;r++)h.push(o[r].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let c=t.groups;for(let l=0,h=c.length;l<h;l++){let o=c[l];this.addGroup(o.start,o.count,o.materialIndex)}let u=t.boundingBox;u!==null&&(this.boundingBox=u.clone());let p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ks=new ve,Be=new Ri,Fn=new cn,Ps=new G,Bn=new G,On=new G,zn=new G,wi=new G,Hn=new G,Is=new G,Vn=new G,be=class extends Le{constructor(t=new me,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,c=n.length;s<c;s++){let u=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,c=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let u=this.morphTargetInfluences;if(s&&u){Hn.set(0,0,0);for(let p=0,l=s.length;p<l;p++){let h=u[p],o=s[p];h!==0&&(wi.fromBufferAttribute(o,t),c?Hn.addScaledVector(wi,h):Hn.addScaledVector(wi.sub(e),h))}e.add(Hn)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fn.copy(i.boundingSphere),Fn.applyMatrix4(s),Be.copy(t.ray).recast(t.near),!(Fn.containsPoint(Be.origin)===!1&&(Be.intersectSphere(Fn,Ps)===null||Be.origin.distanceToSquared(Ps)>(t.far-t.near)**2))&&(ks.copy(s).invert(),Be.copy(t.ray).applyMatrix4(ks),!(i.boundingBox!==null&&Be.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Be)))}_computeIntersections(t,e,i){let n,s=this.geometry,c=this.material,u=s.index,p=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,o=s.attributes.normal,r=s.groups,a=s.drawRange;if(u!==null)if(Array.isArray(c))for(let f=0,d=r.length;f<d;f++){let m=r[f],g=c[m.materialIndex],_=Math.max(m.start,a.start),v=Math.min(u.count,Math.min(m.start+m.count,a.start+a.count));for(let b=_,x=v;b<x;b+=3){let y=u.getX(b),w=u.getX(b+1),T=u.getX(b+2);n=Gn(this,g,t,i,l,h,o,y,w,T),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,g=d;m<g;m+=3){let _=u.getX(m),v=u.getX(m+1),b=u.getX(m+2);n=Gn(this,c,t,i,l,h,o,_,v,b),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(p!==void 0)if(Array.isArray(c))for(let f=0,d=r.length;f<d;f++){let m=r[f],g=c[m.materialIndex],_=Math.max(m.start,a.start),v=Math.min(p.count,Math.min(m.start+m.count,a.start+a.count));for(let b=_,x=v;b<x;b+=3){let y=b,w=b+1,T=b+2;n=Gn(this,g,t,i,l,h,o,y,w,T),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let f=Math.max(0,a.start),d=Math.min(p.count,a.start+a.count);for(let m=f,g=d;m<g;m+=3){let _=m,v=m+1,b=m+2;n=Gn(this,c,t,i,l,h,o,_,v,b),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function gr(M,t,e,i,n,s,c,u){let p;if(t.side===Us?p=i.intersectTriangle(c,s,n,!0,u):p=i.intersectTriangle(n,s,c,t.side===bn,u),p===null)return null;Vn.copy(u),Vn.applyMatrix4(M.matrixWorld);let l=e.ray.origin.distanceTo(Vn);return l<e.near||l>e.far?null:{distance:l,point:Vn.clone(),object:M}}function Gn(M,t,e,i,n,s,c,u,p,l){M.getVertexPosition(u,Bn),M.getVertexPosition(p,On),M.getVertexPosition(l,zn);let h=gr(M,t,e,i,Bn,On,zn,Is);if(h){let o=new G;ze.getBarycoord(Is,Bn,On,zn,o),n&&(h.uv=ze.getInterpolatedAttribute(n,u,p,l,o,new jt)),s&&(h.uv1=ze.getInterpolatedAttribute(s,u,p,l,o,new jt)),c&&(h.normal=ze.getInterpolatedAttribute(c,u,p,l,o,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let r={a:u,b:p,c:l,normal:new G,materialIndex:0};ze.getNormal(Bn,On,zn,r.normal),h.face=r,h.barycoord=o}return h}function _r(M){let t={};for(let e in M){t[e]={};for(let i in M[e]){let n=M[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function re(M){let t={};for(let e=0;e<M.length;e++){let i=_r(M[e]);for(let n in i)t[n]=i[n]}return t}var vr=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,br=`#ifdef USE_ALPHAHASH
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
#endif`,xr=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yr=`#ifdef USE_ALPHAMAP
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
#endif`,Tr=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Er=`#ifdef USE_BATCHING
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
#endif`,kr=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pr=`#ifdef USE_IRIDESCENCE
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
#endif`,Ir=`#ifdef USE_BUMPMAP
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
#endif`,Lr=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dr=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ur=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,to=`#ifdef USE_ENVMAP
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
#endif`,eo=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,no=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,io=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,so=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ro=`#ifdef USE_GRADIENTMAP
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
}`,oo=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ao=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lo=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,co=`uniform bool receiveShadow;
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
#endif`,ho=`#ifdef USE_ENVMAP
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
#endif`,uo=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fo=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,po=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mo=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,go=`PhysicalMaterial material;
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
#endif`,_o=`struct PhysicalMaterial {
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
}`,vo=`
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
#endif`,bo=`#if defined( RE_IndirectDiffuse )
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
#endif`,xo=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yo=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mo=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wo=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,So=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,To=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eo=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ao=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ro=`#if defined( USE_POINTS_UV )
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
#endif`,Co=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ko=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Po=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Io=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Lo=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Do=`#ifdef USE_MORPHTARGETS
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
#endif`,Uo=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,No=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fo=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bo=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oo=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zo=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ho=`#ifdef USE_NORMALMAP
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
#endif`,Vo=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Go=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wo=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xo=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qo=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yo=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zo=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$o=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jo=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ko=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jo=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qo=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ta=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ea=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,na=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ia=`float getShadowMask() {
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
}`,sa=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ra=`#ifdef USE_SKINNING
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
#endif`,oa=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,aa=`#ifdef USE_SKINNING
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
#endif`,la=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ca=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ha=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ua=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fa=`#ifdef USE_TRANSMISSION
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
#endif`,da=`#ifdef USE_TRANSMISSION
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
#endif`,pa=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ma=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ga=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_a=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,va=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ba=`uniform sampler2D t2D;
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
}`,xa=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ya=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ma=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wa=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sa=`#include <common>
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
}`,Ta=`#if DEPTH_PACKING == 3200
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
}`,Ea=`#define DISTANCE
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
}`,Aa=`#define DISTANCE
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
}`,Ra=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ca=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ka=`uniform float scale;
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
}`,Pa=`uniform vec3 diffuse;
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
}`,Ia=`#include <common>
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
}`,La=`uniform vec3 diffuse;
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
}`,Da=`#define LAMBERT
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
}`,Ua=`#define LAMBERT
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
}`,Na=`#define MATCAP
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
}`,Fa=`#define MATCAP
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
}`,Ba=`#define NORMAL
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
}`,Oa=`#define NORMAL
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
}`,za=`#define PHONG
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
}`,Ha=`#define PHONG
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
}`,Va=`#define STANDARD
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
}`,Ga=`#define STANDARD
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
}`,Wa=`#define TOON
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
}`,Xa=`#define TOON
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
}`,qa=`uniform float size;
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
}`,Ya=`uniform vec3 diffuse;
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
}`,Za=`#include <common>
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
}`,$a=`uniform vec3 color;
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
}`,Ja=`uniform float rotation;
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
}`,Ka=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:vr,alphahash_pars_fragment:br,alphamap_fragment:xr,alphamap_pars_fragment:yr,alphatest_fragment:Mr,alphatest_pars_fragment:wr,aomap_fragment:Sr,aomap_pars_fragment:Tr,batching_pars_vertex:Er,batching_vertex:Ar,begin_vertex:Rr,beginnormal_vertex:Cr,bsdfs:kr,iridescence_fragment:Pr,bumpmap_pars_fragment:Ir,clipping_planes_fragment:Lr,clipping_planes_pars_fragment:Dr,clipping_planes_pars_vertex:Ur,clipping_planes_vertex:Nr,color_fragment:Fr,color_pars_fragment:Br,color_pars_vertex:Or,color_vertex:zr,common:Hr,cube_uv_reflection_fragment:Vr,defaultnormal_vertex:Gr,displacementmap_pars_vertex:Wr,displacementmap_vertex:Xr,emissivemap_fragment:qr,emissivemap_pars_fragment:Yr,colorspace_fragment:Zr,colorspace_pars_fragment:$r,envmap_fragment:Jr,envmap_common_pars_fragment:Kr,envmap_pars_fragment:jr,envmap_pars_vertex:Qr,envmap_physical_pars_fragment:ho,envmap_vertex:to,fog_vertex:eo,fog_pars_vertex:no,fog_fragment:io,fog_pars_fragment:so,gradientmap_pars_fragment:ro,lightmap_pars_fragment:oo,lights_lambert_fragment:ao,lights_lambert_pars_fragment:lo,lights_pars_begin:co,lights_toon_fragment:uo,lights_toon_pars_fragment:fo,lights_phong_fragment:po,lights_phong_pars_fragment:mo,lights_physical_fragment:go,lights_physical_pars_fragment:_o,lights_fragment_begin:vo,lights_fragment_maps:bo,lights_fragment_end:xo,logdepthbuf_fragment:yo,logdepthbuf_pars_fragment:Mo,logdepthbuf_pars_vertex:wo,logdepthbuf_vertex:So,map_fragment:To,map_pars_fragment:Eo,map_particle_fragment:Ao,map_particle_pars_fragment:Ro,metalnessmap_fragment:Co,metalnessmap_pars_fragment:ko,morphinstance_vertex:Po,morphcolor_vertex:Io,morphnormal_vertex:Lo,morphtarget_pars_vertex:Do,morphtarget_vertex:Uo,normal_fragment_begin:No,normal_fragment_maps:Fo,normal_pars_fragment:Bo,normal_pars_vertex:Oo,normal_vertex:zo,normalmap_pars_fragment:Ho,clearcoat_normal_fragment_begin:Vo,clearcoat_normal_fragment_maps:Go,clearcoat_pars_fragment:Wo,iridescence_pars_fragment:Xo,opaque_fragment:qo,packing:Yo,premultiplied_alpha_fragment:Zo,project_vertex:$o,dithering_fragment:Jo,dithering_pars_fragment:Ko,roughnessmap_fragment:jo,roughnessmap_pars_fragment:Qo,shadowmap_pars_fragment:ta,shadowmap_pars_vertex:ea,shadowmap_vertex:na,shadowmask_pars_fragment:ia,skinbase_vertex:sa,skinning_pars_vertex:ra,skinning_vertex:oa,skinnormal_vertex:aa,specularmap_fragment:la,specularmap_pars_fragment:ca,tonemapping_fragment:ha,tonemapping_pars_fragment:ua,transmission_fragment:fa,transmission_pars_fragment:da,uv_pars_fragment:pa,uv_pars_vertex:ma,uv_vertex:ga,worldpos_vertex:_a,background_vert:va,background_frag:ba,backgroundCube_vert:xa,backgroundCube_frag:ya,cube_vert:Ma,cube_frag:wa,depth_vert:Sa,depth_frag:Ta,distanceRGBA_vert:Ea,distanceRGBA_frag:Aa,equirect_vert:Ra,equirect_frag:Ca,linedashed_vert:ka,linedashed_frag:Pa,meshbasic_vert:Ia,meshbasic_frag:La,meshlambert_vert:Da,meshlambert_frag:Ua,meshmatcap_vert:Na,meshmatcap_frag:Fa,meshnormal_vert:Ba,meshnormal_frag:Oa,meshphong_vert:za,meshphong_frag:Ha,meshphysical_vert:Va,meshphysical_frag:Ga,meshtoon_vert:Wa,meshtoon_frag:Xa,points_vert:qa,points_frag:Ya,shadow_vert:Za,shadow_frag:$a,sprite_vert:Ja,sprite_frag:Ka},pt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},Ls={basic:{uniforms:re([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:re([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Et(0)}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:re([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:re([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:re([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Et(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:re([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:re([pt.points,pt.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:re([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:re([pt.common,pt.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:re([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:re([pt.sprite,pt.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distanceRGBA:{uniforms:re([pt.common,pt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distanceRGBA_vert,fragmentShader:yt.distanceRGBA_frag},shadow:{uniforms:re([pt.lights,pt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};Ls.physical={uniforms:re([Ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var Oe=(1+Math.sqrt(5))/2,sn=1/Oe,xl=[new G(-Oe,sn,0),new G(Oe,sn,0),new G(-sn,0,Oe),new G(sn,0,Oe),new G(0,Oe,-sn),new G(0,Oe,sn),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)];var yl=new Float32Array(16),Ml=new Float32Array(9),wl=new Float32Array(4);var Sl={[es]:ns,[is]:os,[ss]:as,[Xn]:rs,[ns]:es,[os]:is,[as]:ss,[rs]:Xn};var wn=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Zn=class extends ln{constructor(t,e,i,n,s,c,u,p,l){super(t,e,i,n,s,c,u,p,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hn=class extends yn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vs,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $n=class extends yn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vs,this.normalScale=new jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Ns,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Wn(M,t,e){return!M||!e&&M.constructor===t?M:typeof t.BYTES_PER_ELEMENT=="number"?new t(M):Array.prototype.slice.call(M)}function ja(M){return ArrayBuffer.isView(M)&&!(M instanceof DataView)}var un=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];t:{e:{let c;n:{i:if(!(t<n)){for(let u=i+2;;){if(n===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===u)break;if(s=n,n=e[++i],t<n)break e}c=e.length;break n}if(!(t>=s)){let u=e[1];t<u&&(i=2,s=u);for(let p=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===p)break;if(n=s,s=e[--i-1],t>=s)break e}c=i,i=0;break n}break t}for(;i<c;){let u=i+c>>>1;t<e[u]?c=u:i=u+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let c=0;c!==n;++c)e[c]=i[s+c];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ii=class extends un{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cs,endingEnd:cs}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,c=t+1,u=n[s],p=n[c];if(u===void 0)switch(this.getSettings_().endingStart){case hs:s=t,u=2*e-i;break;case us:s=n.length-2,u=e+n[s]-n[s+1];break;default:s=t,u=i}if(p===void 0)switch(this.getSettings_().endingEnd){case hs:c=t,p=2*i-e;break;case us:c=1,p=i+n[1]-n[0];break;default:c=t-1,p=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-u),this._weightNext=l/(p-i),this._offsetPrev=s*h,this._offsetNext=c*h}interpolate_(t,e,i,n){let s=this.resultBuffer,c=this.sampleValues,u=this.valueSize,p=t*u,l=p-u,h=this._offsetPrev,o=this._offsetNext,r=this._weightPrev,a=this._weightNext,f=(i-e)/(n-e),d=f*f,m=d*f,g=-r*m+2*r*d-r*f,_=(1+r)*m+(-1.5-2*r)*d+(-.5+r)*f+1,v=(-1-a)*m+(1.5+a)*d+.5*f,b=a*m-a*d;for(let x=0;x!==u;++x)s[x]=g*c[h+x]+_*c[l+x]+v*c[p+x]+b*c[o+x];return s}},Li=class extends un{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,c=this.sampleValues,u=this.valueSize,p=t*u,l=p-u,h=(i-e)/(n-e),o=1-h;for(let r=0;r!==u;++r)s[r]=c[l+r]*o+c[p+r]*h;return s}},Di=class extends un{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ge=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wn(e,this.TimeBufferType),this.values=Wn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Wn(t.times,Array),values:Wn(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Di(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Li(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ii(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Yn:e=this.InterpolantFactoryMethodDiscrete;break;case Si:e=this.InterpolantFactoryMethodLinear;break;case ni:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yn;case this.InterpolantFactoryMethodLinear:return Si;case this.InterpolantFactoryMethodSmooth:return ni}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,c=n-1;for(;s!==n&&i[s]<t;)++s;for(;c!==-1&&i[c]>e;)--c;if(++c,s!==0||c!==n){s>=c&&(c=Math.max(c,1),s=c-1);let u=this.getValueSize();this.times=i.slice(s,c),this.values=this.values.slice(s*u,c*u)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let c=null;for(let u=0;u!==s;u++){let p=i[u];if(typeof p=="number"&&isNaN(p)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,u,p),t=!1;break}if(c!==null&&c>p){console.error("THREE.KeyframeTrack: Out of order keys.",this,u,p,c),t=!1;break}c=p}if(n!==void 0&&ja(n))for(let u=0,p=n.length;u!==p;++u){let l=n[u];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,u,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ni,s=t.length-1,c=1;for(let u=1;u<s;++u){let p=!1,l=t[u],h=t[u+1];if(l!==h&&(u!==1||l!==t[0]))if(n)p=!0;else{let o=u*i,r=o-i,a=o+i;for(let f=0;f!==i;++f){let d=e[o+f];if(d!==e[r+f]||d!==e[a+f]){p=!0;break}}}if(p){if(u!==c){t[c]=t[u];let o=u*i,r=c*i;for(let a=0;a!==i;++a)e[r+a]=e[o+a]}++c}}if(s>0){t[c]=t[s];for(let u=s*i,p=c*i,l=0;l!==i;++l)e[p+l]=e[u+l];++c}return c!==t.length?(this.times=t.slice(0,c),this.values=e.slice(0,c*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};ge.prototype.TimeBufferType=Float32Array;ge.prototype.ValueBufferType=Float32Array;ge.prototype.DefaultInterpolation=Si;var Ge=class extends ge{constructor(t,e,i){super(t,e,i)}};Ge.prototype.ValueTypeName="bool";Ge.prototype.ValueBufferType=Array;Ge.prototype.DefaultInterpolation=Yn;Ge.prototype.InterpolantFactoryMethodLinear=void 0;Ge.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends ge{};Ui.prototype.ValueTypeName="color";var Ni=class extends ge{};Ni.prototype.ValueTypeName="number";var Fi=class extends un{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,c=this.sampleValues,u=this.valueSize,p=(i-e)/(n-e),l=t*u;for(let h=l+u;l!==h;l+=4)Ie.slerpFlat(s,0,c,l-u,c,l,p);return s}},Jn=class extends ge{InterpolantFactoryMethodLinear(t){return new Fi(this.times,this.values,this.getValueSize(),t)}};Jn.prototype.ValueTypeName="quaternion";Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var We=class extends ge{constructor(t,e,i){super(t,e,i)}};We.prototype.ValueTypeName="string";We.prototype.ValueBufferType=Array;We.prototype.DefaultInterpolation=Yn;We.prototype.InterpolantFactoryMethodLinear=void 0;We.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends ge{};Bi.prototype.ValueTypeName="vector";var Oi=class{constructor(t,e,i){let n=this,s=!1,c=0,u=0,p,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){u++,s===!1&&n.onStart!==void 0&&n.onStart(h,c,u),s=!0},this.itemEnd=function(h){c++,n.onProgress!==void 0&&n.onProgress(h,c,u),c===u&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return p?p(h):h},this.setURLModifier=function(h){return p=h,this},this.addHandler=function(h,o){return l.push(h,o),this},this.removeHandler=function(h){let o=l.indexOf(h);return o!==-1&&l.splice(o,2),this},this.getHandler=function(h){for(let o=0,r=l.length;o<r;o+=2){let a=l[o],f=l[o+1];if(a.global&&(a.lastIndex=0),a.test(h))return f}return null}}},Qa=new Oi,zi=class{constructor(t){this.manager=t!==void 0?t:Qa,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var qi="\\[\\]\\.:\\/",tl=new RegExp("["+qi+"]","g"),Yi="[^"+qi+"]",el="[^"+qi.replace("\\.","")+"]",nl=/((?:WC+[\/:])*)/.source.replace("WC",Yi),il=/(WCOD+)?/.source.replace("WCOD",el),sl=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yi),rl=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yi),ol=new RegExp("^"+nl+il+sl+rl+"$"),al=["material","materials","bones","map"],Hi=class{constructor(t,e,i){let n=i||Yt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Yt=class M{constructor(t,e,i){this.path=e,this.parsedPath=i||M.parseTrackName(e),this.node=M.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new M.Composite(t,e,i):new M(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tl,"")}static parseTrackName(t){let e=ol.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);al.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let c=0;c<s.length;c++){let u=s[c];if(u.name===e||u.uuid===e)return u;let p=i(u.children);if(p)return p}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=M.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let c=t[n];if(c===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let u=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?u=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(u=this.Versioning.MatrixWorldNeedsUpdate);let p=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}p=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=s}else c.fromArray!==void 0&&c.toArray!==void 0?(p=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(p=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=n;this.getValue=this.GetterByBindingType[p],this.setValue=this.SetterByBindingTypeAndVersioning[p][u]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=Hi;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tl=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ds}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ds);var El={2026:{mass:800,cgH:.28,frontW:.45,izz:1150,powerICE:4e5,powerERS:35e4,ersFadeFrom:290/3.6,ersFadeTo:345/3.6,rpmIdle:4200,rpmMax:12e3,rpmLimit:12400,rpmLaunch:8500,cyl:6,gearsKmh:[98,132,166,200,236,272,310,352],shiftTime:.035,claZ:4.3,cdaZ:1.26,claX:2.7,cdaX:.82,aeroFront:.4,mu:1.95,brakeTq:9e3,brakeFront:.56,engBrake:.14,turboLag:.06,mode:"active",steerLock:.36,lineGrip:.78},2010:{mass:620,cgH:.28,frontW:.46,izz:1050,powerICE:56e4,powerERS:0,ersFadeFrom:999,ersFadeTo:1e3,rpmIdle:5e3,rpmMax:18e3,rpmLimit:18300,rpmLaunch:11500,cyl:8,gearsKmh:[118,157,194,229,261,291,321],shiftTime:.03,claZ:4.1,cdaZ:1.22,claX:4.1,cdaX:1.22,aeroFront:.41,mu:1.95,brakeTq:9e3,brakeFront:.57,engBrake:.14,turboLag:.02,mode:"none",steerLock:.36,lineGrip:.78},2006:{mass:605,cgH:.29,frontW:.46,izz:1020,powerICE:565e3,powerERS:0,ersFadeFrom:999,ersFadeTo:1e3,rpmIdle:5e3,rpmMax:19e3,rpmLimit:19300,rpmLaunch:12e3,cyl:8,gearsKmh:[116,155,191,226,258,288,318],shiftTime:.035,claZ:3.8,cdaZ:1.2,claX:3.8,cdaX:1.2,aeroFront:.41,mu:1.8,brakeTq:8800,brakeFront:.58,engBrake:.14,turboLag:.02,mode:"none",steerLock:.37,lineGrip:.75}};var qs=22;function ll(M){return function(){M|=0,M=M+1831565813|0;let t=Math.imul(M^M>>>15,1|M);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function N(M,t,e=0){let i=Math.imul(M|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,2147483647);return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967296}var cl=.5*(Math.sqrt(3)-1),Tn=(3-Math.sqrt(3))/6,Zi=new Int8Array([1,-1,1,-1,1,-1,0,0]),$i=new Int8Array([1,1,-1,-1,0,0,1,-1]),fn=class{constructor(t){let e=ll(t*9973+17),i=new Uint8Array(256);for(let n=0;n<256;n++)i[n]=n;for(let n=255;n>0;n--){let s=e()*(n+1)|0,c=i[n];i[n]=i[s],i[s]=c}this.perm=new Uint8Array(512);for(let n=0;n<512;n++)this.perm[n]=i[n&255]}n2(t,e){let i=this.perm,n=(t+e)*cl,s=Math.floor(t+n),c=Math.floor(e+n),u=(s+c)*Tn,p=t-(s-u),l=e-(c-u),h=p>l?1:0,o=p>l?0:1,r=p-h+Tn,a=l-o+Tn,f=p-1+2*Tn,d=l-1+2*Tn,m=s&255,g=c&255,_=0,v,b;return v=.5-p*p-l*l,v>0&&(b=i[m+i[g]]&7,v*=v,_+=v*v*(Zi[b]*p+$i[b]*l)),v=.5-r*r-a*a,v>0&&(b=i[m+h+i[g+o]]&7,v*=v,_+=v*v*(Zi[b]*r+$i[b]*a)),v=.5-f*f-d*d,v>0&&(b=i[m+1+i[g+1]]&7,v*=v,_+=v*v*(Zi[b]*f+$i[b]*d)),70*_}fbm(t,e,i=4,n=2,s=.5){let c=1,u=1,p=0,l=0;for(let h=0;h<i;h++)p+=c*this.n2(t*u,e*u),l+=c,c*=s,u*=n;return p/l}ridge(t,e,i=4){let n=1,s=1,c=0,u=0;for(let p=0;p<i;p++){let l=1-Math.abs(this.n2(t*s,e*s));c+=n*l*l,u+=n,n*=.5,s*=2}return c/u}},st=(M,t,e)=>{let i=Math.min(1,Math.max(0,(e-M)/(t-M)));return i*i*(3-2*i)},mt=(M,t,e)=>M+(t-M)*e,vt=(M,t,e)=>M<t?t:M>e?e:M;var Xt={uFogSun:{value:new G(0,1,0)},uFogSunCol:{value:new Et(16777215)},uFogBase:{value:60},uCaus:{value:0},uCausT:{value:0},uCausTop:{value:0},uFogHazeCol:{value:new Et(14215935)},uFogHazeAmt:{value:.36},uCaveCaus:{value:0},uCaveWaterY:{value:60},uRtxTime:{value:0},uRtxActive:{value:1},uRtxSunWarm:{value:new Et(1.12,1.03,.91)},uRtxSkyBounce:{value:new Et(.76,.91,1.18)},uRtxGroundBounce:{value:new Et(.08,.07,.05)},uRtxEmissive:{value:1.28},uRtxSpecBoost:{value:.68},uRtxRoadSheen:{value:.34},uShadowCenter:{value:new G(0,0,0)},uShadowRadius:{value:168},uShadowFarAmt:{value:1}},De=yt;De.fog_pars_vertex=`#ifdef USE_FOG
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
		#endif`));function fl(M){M.uniforms.uFogSun=Xt.uFogSun,M.uniforms.uFogSunCol=Xt.uFogSunCol,M.uniforms.uFogBase=Xt.uFogBase,M.uniforms.uFogHazeCol=Xt.uFogHazeCol,M.uniforms.uFogHazeAmt=Xt.uFogHazeAmt,M.uniforms.uCaus=Xt.uCaus,M.uniforms.uCausT=Xt.uCausT,M.uniforms.uCausTop=Xt.uCausTop,M.uniforms.uCaveCaus=Xt.uCaveCaus,M.uniforms.uCaveWaterY=Xt.uCaveWaterY,M.uniforms.uRtxTime=Xt.uRtxTime,M.uniforms.uRtxActive=Xt.uRtxActive,M.uniforms.uRtxSunWarm=Xt.uRtxSunWarm,M.uniforms.uRtxSkyBounce=Xt.uRtxSkyBounce,M.uniforms.uRtxGroundBounce=Xt.uRtxGroundBounce,M.uniforms.uRtxEmissive=Xt.uRtxEmissive,M.uniforms.uRtxSpecBoost=Xt.uRtxSpecBoost,M.uniforms.uRtxRoadSheen=Xt.uRtxRoadSheen,M.uniforms.uShadowCenter=Xt.uShadowCenter,M.uniforms.uShadowRadius=Xt.uShadowRadius,M.uniforms.uShadowFarAmt=Xt.uShadowFarAmt}function En(M,t){let e=M.onBeforeCompile,i=!!(M.isMeshStandardMaterial||M.isMeshPhysicalMaterial),n=i||!!M.isMeshLambertMaterial,s=i&&!!M.map;M.onBeforeCompile=(u,p)=>{if(t?t(u,p):e&&e.call(M,u,p),fl(u),n&&u.fragmentShader.includes("#include <aomap_fragment>")){let l=u.fragmentShader.includes("vWN"),h=s&&!l;u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
        #define RTX_FAR_SHADOW 1
        uniform float uRtxTime, uRtxActive, uRtxEmissive, uRtxSpecBoost, uRtxRoadSheen;
        uniform vec3 uRtxSunWarm, uRtxSkyBounce, uRtxGroundBounce;
        uniform vec3 uShadowCenter;
        uniform float uShadowRadius, uShadowFarAmt;`);let a=i?`#include <aomap_fragment>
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
          reflectedLight.indirectSpecular += uRtxSkyBounce * (0.052 * fres * gloss2 * uRtxSpecBoost);${h?`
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
        }`;u.fragmentShader=u.fragmentShader.replace("#include <aomap_fragment>",a)}};let c=M.customProgramCacheKey;return M.customProgramCacheKey=()=>(c?c.call(M):"")+(s?"|rtxfog4r":"|rtxfog4"),M}var ql=`varying vec3 vW;
varying vec2 vDepthUv;
${yt.fog_pars_vertex}
void main() {
  vec3 transformed = position;
  vDepthUv = uv;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vec4 mvPosition = viewMatrix * w;
  gl_Position = projectionMatrix * mvPosition;
${yt.fog_vertex}
}`,Yl=`uniform float uTime, cover, uWaterCave, uWaterGlow, uWaterClarity, uWaterFoam, uWaterAurora;
uniform vec3 zen, hor, sunDir, sunCol, deep, uWaterMid, uWaterShallow;
varying vec3 vW;
varying vec2 vDepthUv;
${yt.common}
${yt.fog_pars_fragment}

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
${yt.fog_fragment}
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

${yt.fog_fragment}
}`;var Zl={zen:{value:new Et},hor:{value:new Et},sunDir:{value:new G(0,1,0)},sunCol:{value:new Et},cover:{value:.4},time:{value:0},night:{value:0},camPos:{value:new G},uAurora:{value:0},uShaftBoost:{value:1}};var Kn={low:{key:"low",sparks:.35,smoke:.35,skids:.4,weather:.25},medium:{key:"medium",sparks:.6,smoke:.6,skids:.65,weather:.48},high:{key:"high",sparks:.85,smoke:.85,skids:.85,weather:.72},ultra:{key:"ultra",sparks:1,smoke:1,skids:1,weather:.95}},$l=[Kn.low,Kn.medium,Kn.high,Kn.ultra];var dl=new Float32Array(64);for(let M=0;M<64;M++)dl[M]=Math.sin(M/64*Math.PI*2);var Xe=(M,t,e)=>t+64<<16|e+128<<8|M+128;var pl={desert:.88,jungle:.9,taiga:.88,nether:.92,arctic:.9,shore:.88,plains:.86,darkforest:.88,cherry:.9,peaks:.88,ocean:.92,badlands:.9,meadow:.88,deepdark:.92},ml=new Set(["pyramid","temple","monument","lighthouse","windmill","lavaspire","obsidian_spire","nether_fortress_arch","bastion_bridge","soul_fossil","ancient_portal","ancient_viaduct","glacial_ridge","iceberg","hoodoo","mesa_arch","torii_shrine","waterfall_cliff","lush_waterfall","dripstone_cluster","magma_fissure","amethyst_geode","shroom_grove","coral_arch","prismarine_arch","sandstone_arch","ice_arch","ice_spire_cluster","rock_spire","sea_stack","sailboat","bridge","plains_cottage","woodland_tower","taiga_cabin","cherry_pagoda","mineshaft_portal","ruined_portal","coastal_villa","stone_aqueduct","stone_watchtower","woodland_manor","taiga_watchtower","alpine_castle","cherry_pavilion","alpine_observatory","ice_cathedral","frozen_beacon","mineshaft_trestle","desert_obelisk","jungle_ziggurat","bamboo_grove","bastion_keep","shipwreck"]);function Zs(M){return ml.has(M)}var gl=new Set(["pyramid","temple","monument","bridge","bastion_bridge","lighthouse","windmill","desert_oasis","waterfall_cliff","lush_waterfall","ancient_viaduct","plains_cottage","coastal_villa","taiga_cabin","woodland_tower","cherry_pagoda","mineshaft_portal","ruined_portal","stone_aqueduct","stone_watchtower","woodland_manor","taiga_watchtower","alpine_castle","cherry_pavilion","alpine_observatory","ice_cathedral","frozen_beacon","mineshaft_trestle","mesa_arch","hoodoo","desert_obelisk","jungle_ziggurat","bastion_keep","shipwreck","coral_arch","iceberg","soul_fossil","glacial_ridge"]);function $s(M,t,e,i,n){let s=M.A,c=t.x-i,u=t.z-n,p=t.y,l=(h,o,r,a,f,d,m,g=.94)=>{let _=t.dir?r:h,v=t.dir?d:a,b=t.dir?h:r,x=t.dir?a:d;e.boxNoBottom(c+Math.min(_,v),p+o,u+Math.min(b,x),c+Math.max(_,v),p+f,u+Math.max(b,x),m,g,i,n)};switch(t.type){case"pyramid":return l(-17,-3,-17,17,6,17,s.sandstone_block),l(-11,6,-11,11,12,11,s.desert_stone_brick),l(-5.5,12,-5.5,5.5,17,5.5,s.sandstone_block),l(-2,17,-2,2,20,2,s.glowstone),!0;case"temple":return l(-9,-2,-9,9,5,9,s.mossycobble),l(-6,5,-6,6,9,6,s.cobble),l(-4,9,-4,4,13,4,s.mossycobble),l(-1,13,-1,1,16,1,s.shroomlight),!0;case"monument":return l(-17,-2,-17,17,6,17,s.prismarine),l(-11,6,-11,11,12,11,s.dark_prismarine),l(-4.5,12,-4.5,4.5,18,4.5,s.sea_lantern??s.glowstone),!0;case"lighthouse":return l(-4,-3,-4,4,3,4,s.stone_brick),l(-3,3,-3,3,11,3,s.wool_red),l(-2.5,11,-2.5,2.5,20,2.5,s.wool_white),l(-2.5,20,-2.5,2.5,25,2.5,s.glowstone),l(-2,25,-2,2,27,2,s.wool_red),!0;case"windmill":return l(-4,-3,-4,4,4,4,s.stone_brick),l(-2.4,4,-2.4,2.4,16,2.4,s.planks),l(-8,11.5,-4,8,14.5,-2.5,s.wool_white),l(-1.5,5,-4,1.5,21,-2.5,s.wool_white),!0;case"lavaspire":{let h=24+Math.floor(t.r*20);return l(-4.5,-2,-4.5,4.5,h*.45,4.5,s.netherrack),l(-2.5,h*.45,-2.5,2.5,h,2.5,s.netherrack),l(-1.5,h,-1.5,1.5,h+2,1.5,s.glowstone),l(-.8,0,2.5,.8,h*.78,4.2,s.lava),!0}case"obsidian_spire":{let h=22+Math.floor(t.r*18);return l(-3.5,-2,-3.5,3.5,h*.5,3.5,s.obsidian),l(-2,h*.5,-2,2,h,2,s.obsidian),l(-1,h,-1,1,h+2,1,s.glowstone),!0}case"nether_fortress_arch":return l(-8.5,-3,-2.5,-5.5,17,2.5,s.blackstone??s.nether_brick),l(5.5,-3,-2.5,8.5,17,2.5,s.blackstone??s.nether_brick),l(-7,13,-2.5,7,16,2.5,s.nether_brick),l(-7.5,17,-1,-6.5,19,1,s.glowstone),l(6.5,17,-1,7.5,19,1,s.glowstone),!0;case"bastion_bridge":return l(-3.5,6,-30,3.5,9,30,s.blackstone??s.nether_brick),l(-3.5,-4,-27,3.5,16,-23,s.nether_brick),l(-3.5,-4,23,3.5,16,27,s.nether_brick),!0;case"soul_fossil":return l(-10,0,-5,10,9.5,5,s.calcite??s.silver_sand),l(-11,0,-4,-9,4,4,s.soul_lantern??s.blue_ice),!0;case"ancient_portal":{let h=s.deepslate_bricks??s.obsidian,o=s.soul_lantern??s.blue_ice;return l(-12,-2,-2.5,-8.5,21,2.5,h),l(8.5,-2,-2.5,12,21,2.5,h),l(-13,18,-2.5,13,24,2.5,h),l(-3.5,20,-2.8,3.5,22,2.8,o),!0}case"ancient_viaduct":{let h=s.deepslate_bricks??s.obsidian,o=s.soul_lantern??s.blue_ice;return l(-11.5,-4,-2,-8.5,21,2,h),l(-1.5,-4,-2,1.5,13,2,h),l(8.5,-4,-2,11.5,13,2,h),l(-13,11,-2.2,13,14,2.2,h),l(-11,14,-1,-9,16,1,o),!0}case"torii_shrine":return l(-6.5,-3,-1.5,-4.5,12,1.5,s.crimson_stem),l(4.5,-3,-1.5,6.5,12,1.5,s.crimson_stem),l(-8.5,11,-1.8,8.5,14,1.8,s.crimson_stem),l(-9.5,13.5,-2,9.5,15,2,s.darkoak),!0;case"hoodoo":{let h=18+Math.floor(t.r*8);return l(-6,-3,-6,6,3,6,s.tc_orange),l(-2.4,3,-2.4,2.4,h*.72,2.4,s.tc_red),l(-4.2,h*.72,-4.2,4.2,h+1,4.2,s.tc_yellow),l(3.5,3,-2,7.5,h*.62,2,s.tc_orange),!0}case"mesa_arch":{let h=9+Math.floor(t.r*3),o=14+Math.floor(t.r*6);return l(-h-2,-4,-2.5,-h+2.5,o,2.5,s.tc_orange),l(h-2.5,-4,-2.5,h+2,o,2.5,s.tc_red),l(-h-1,o-3.5,-2.2,h+1,o+1.5,2.2,s.tc_yellow),!0}case"coral_arch":{let h=8+Math.floor(t.r*3),o=14+Math.floor(t.r*4);return l(-h-1.5,-3,-2,-h+2,o,2,s.coral_pink),l(h-2,-3,-2,h+1.5,o,2,s.coral_blue),l(-h,o-3,-2,h,o+1.5,2,s.coral_yellow),l(-2,o+1.5,-1.5,2,o+4,1.5,s.sea_lantern??s.glowstone),!0}case"sandstone_arch":case"ice_arch":case"prismarine_arch":{let h=6+Math.floor(t.r*3),o=8+Math.floor(t.r*5),r=t.type==="sandstone_arch"?s.sandstone_block:t.type==="ice_arch"?s.packed_ice:s.prismarine;return l(-h-1,-2,-1.5,-h+1.5,o,1.5,r),l(h-1.5,-2,-1.5,h+1,o,1.5,r),l(-h,o-2.5,-1.5,h,o+1,1.5,r),!0}case"glacial_ridge":case"iceberg":case"ice_spire_cluster":{let h=12+Math.floor(t.r*14);return l(-6,-2,-4,6,h*.55,4,s.packed_ice),l(-3.5,h*.55,-2.5,3.5,h,2.5,s.blue_ice),l(-2,h,-1.5,2,h+2,1.5,s.snow),!0}case"rock_spire":case"sea_stack":{let h=10+Math.floor(t.r*12);return l(-4,-3,-4,4,h*.55,4,s.stone),l(-2.4,h*.55,-2.4,2.4,h,2.4,t.type==="sea_stack"?s.grass:M.st==="peaks"?s.snow:s.stone),!0}case"waterfall_cliff":case"lush_waterfall":{let h=14+Math.floor(t.r*8);return l(-5.5,-2,-4,5.5,h,.5,t.type==="lush_waterfall"?s.moss:s.stone),l(-1.5,0,.4,1.5,h,1.6,s.water),!0}case"dripstone_cluster":{let h=s.dripstone??s.tc_brown;return l(-6,-2,-6,6,7,6,h),l(-3,7,-3,3,20,3,h),l(-1.5,20,-1.5,1.5,30,1.5,h),!0}case"magma_fissure":{let h=s.dripstone??s.tc_brown,o=s.deepslate??s.basalt;return l(-8,-1,-3,8,2,3,o),l(-2,0,-4,2,19,-2.5,s.lava),l(-5,0,-4,-3,14,-2,h),l(3,0,-4,5,14,-2,h),!0}case"amethyst_geode":return l(-7.5,-1,-7.5,7.5,13,7.5,s.basalt),l(-5.5,1,-5.5,5.5,11,5.5,s.calcite??s.tc_white),l(-4,2,-4,4,10,4,s.amethyst??s.coral_purple),!0;case"shroom_grove":return l(-1.5,-1,-1.5,1.5,11,1.5,s.mush_stem),l(-5.5,11,-5.5,5.5,14.5,5.5,s.mush_red),l(-1.5,10,-1.5,1.5,11,1.5,s.shroomlight),l(4,6,1,9,8.5,6,s.mush_brown),!0;case"sailboat":return l(-6,0,-2,6,2,2,s.planks),l(0,2,-.5,4.5,11,.8,s.wool_white),!0;case"bridge":return l(-2.5,4,-36,2.5,7,36,s.nether_brick),!0;case"plains_cottage":case"taiga_cabin":case"coastal_villa":{let h=t.type==="coastal_villa"?s.wool_white:t.type==="taiga_cabin"?s.pine:s.planks,o=t.type==="coastal_villa"?s.brick:t.type==="taiga_cabin"?s.pine_planks:s.darkoak;return l(-5,-2,-4,5,5,4,h),l(-5.5,5,-4.5,5.5,8,4.5,o),!0}case"woodland_tower":return l(-4.5,-2,-4.5,4.5,11,4.5,s.darkoak),l(-5.5,11,-5.5,5.5,14,5.5,s.cobble),!0;case"cherry_pagoda":return l(-5.5,-3,-5.5,5.5,5,5.5,s.crimson_stem),l(-7.5,5,-7.5,7.5,7,7.5,s.darkoak),l(-4.2,7,-4.2,4.2,13,4.2,s.wool_white),l(-6,13,-6,6,15,6,s.cherry_leaves_o),l(-2.5,15,-2.5,2.5,21,2.5,s.crimson_stem),!0;case"mineshaft_portal":return l(-5,-2,-3,5,6,3,s.tc_orange),l(-3,0,2.5,3,5,4,s.darkoak),!0;case"ruined_portal":return l(-5,-1,-1.5,5,13,1.5,s.obsidian),l(-2.5,2,-1,2.5,10,1,s.amethyst??s.coral_purple),!0;case"stone_aqueduct":return l(-16,11,-2.5,16,14.5,2.5,s.stone_brick),l(-15,-4,-2.2,-12,11,2.2,s.stone_brick),l(-2,-4,-2.2,2,11,2.2,s.mossycobble),l(12,-4,-2.2,15,11,2.2,s.stone_brick),l(-15.5,14,-1,15.5,15,1,s.water),!0;case"stone_watchtower":return l(-4.5,-4,-4.5,4.5,14,4.5,s.stone_brick),l(-5.5,14,-5.5,5.5,17,5.5,s.cobble),l(-3,17,-3,3,21,3,s.pine_planks),l(-1.2,17.5,-1.2,1.2,19.5,1.2,s.lantern??s.glowstone),!0;case"woodland_manor":return l(-9,-4,-6,9,10,6,s.darkoak),l(-9.5,10,-6.5,9.5,15,6.5,s.cobble),l(-3,10,-7,3,17,7,s.darkoak),l(-1.5,3,-6.3,1.5,7,-5.8,s.glowstone),!0;case"taiga_watchtower":return l(-4,-4,-4,4,4,4,s.mossycobble),l(-3,4,-3,3,16,3,s.pine),l(-5,15,-5,5,17,5,s.pine_planks),l(-4,17,-4,4,21,4,s.darkoak),!0;case"alpine_castle":return l(-7,-4,-6,7,10,6,s.stone_brick),l(-6.5,10,-5.5,-1.5,20,-.5,s.stone_brick),l(-7,20,-6,-1,23,0,s.wool_red),l(-4.8,16.5,-3.8,-3.2,19,-2.2,s.glowstone),!0;case"cherry_pavilion":return l(-7,-3,-7,7,1,7,s.stone_brick),l(-4.5,1,-4.5,4.5,7,4.5,s.crimson_stem),l(-6.5,7,-6.5,6.5,9.5,6.5,s.darkoak),l(-3.5,9.5,-3.5,3.5,12,3.5,s.cherry_leaves_o),!0;case"alpine_observatory":return l(-6,-4,-6,6,8,6,s.stone_brick),l(-4.5,8,-4.5,4.5,17,4.5,s.packed_ice),l(-3.5,17,-3.5,3.5,21.5,3.5,s.sea_lantern??s.glowstone),l(-2,21.5,-2,2,24,2,s.snow),!0;case"ice_cathedral":return l(-8,-4,-6,8,12,6,s.packed_ice),l(-7.5,12,-4,-4,23,4,s.blue_ice),l(4,12,-4,7.5,23,4,s.blue_ice),l(-3,12,-3,3,27,3,s.blue_ice),l(-1.5,15,-3.3,1.5,22,3.3,s.sea_lantern??s.glowstone),!0;case"frozen_beacon":return l(-4.5,-4,-4.5,4.5,5,4.5,s.stone_brick),l(-3.2,5,-3.2,3.2,16,3.2,s.packed_ice),l(-2.8,16,-2.8,2.8,21,2.8,s.sea_lantern??s.glowstone),l(-2.2,21,-2.2,2.2,23.5,2.2,s.snow),!0;case"mineshaft_trestle":return l(-14,7,-2.2,14,9.5,2.2,s.darkoak),l(-12,-4,-2,-9,7,2,s.darkoak),l(9,-4,-2,12,7,2,s.darkoak),l(-3.5,9.5,-3.5,3.5,17,3.5,s.planks),l(-4,17,-4,4,19.5,4,s.tc_brown),!0;case"desert_obelisk":return l(-9,-4,-2.5,-5,20,2.5,s.sandstone_block),l(5,-4,-2.5,9,20,2.5,s.sandstone_block),l(-8,20,-1.5,-6,22.5,1.5,s.glowstone),l(6,20,-1.5,8,22.5,1.5,s.glowstone),!0;case"jungle_ziggurat":return l(-12,-4,-12,12,5,12,s.mossycobble),l(-8.5,5,-8.5,8.5,10,8.5,s.stone_brick),l(-5,10,-5,5,15,5,s.mossycobble),l(-2.5,15,-2.5,2.5,19,2.5,s.shroomlight),!0;case"bamboo_grove":return l(-4,-2,-4,4,6,4,s.jungle_planks),l(-5,6,-5,5,8,5,s.jungleleaves_o),l(-6,0,-5,-4,15,-3,s.cactus),l(4,0,3,6,16,5,s.cactus),!0;case"bastion_keep":return l(-9,-4,-9,9,17,9,s.blackstone??s.nether_brick),l(-9.5,17,-9.5,-5,23,-5,s.gilded_blackstone??s.nether_brick),l(5,17,5,9.5,23,9.5,s.gilded_blackstone??s.nether_brick),l(-1.5,0,-9.5,1.5,16,-8.5,s.lava),l(-1.5,0,8.5,1.5,16,9.5,s.lava),!0;case"shipwreck":return l(-13,-1,-3.5,13,5,3.5,s.pine_planks),l(-13,4,-3.5,-7,9,3.5,s.sea_lantern??s.glowstone),l(-2,5,-.8,0,18,.8,s.tree),l(-2,9,-4.5,0,16,4.5,s.wool_white),!0}return!1}function Js(M,t,e){if(M._fixedStructs){let m=M._fixedStructs.get(t+","+e);if(m)return m}let i=M.B,n=M.A,s=M.structGrid,c=i.seed+77;if(N(t,e,c)>(pl[M.st]??.72))return null;let u=Math.floor(t*s+s*.14+N(t,e,c+1)*s*.72),p=Math.floor(e*s+s*.14+N(t,e,c+2)*s*.72),l=M.column(u,p),h=M.st==="deepdark"?23:M.st==="shore"?22:25;if(l.d<h||l.smooth)return null;let o=M.track.cross;if(o&&Math.abs(u-o.x)<75&&Math.abs(p-o.z)<75&&M.track._nearWin(u+.5,p+.5,o.iUp,M.track.qb).d<h+4)return null;let r=N(t,e,c+3),a=N(t,e,c+4)<.5?0:1,f=null;switch(M.st){case"desert":l.band?f=r<.38?"desert_obelisk":r<.8?"sandstone_arch":"boulder":f=r<.26?"pyramid":r<.48?"desert_obelisk":r<.68?"desert_oasis":r<.84?"sandstone_arch":r<.94?"well":"fossil";break;case"jungle":f=l.fluid?null:r<.28?"jungle_ziggurat":r<.5?"waterfall_cliff":r<.7?"temple":r<.88?"bamboo_grove":"mossy_arch";break;case"taiga":f=l.fluid?null:l.top===n.snow?"rock_spire":r<.28?"taiga_watchtower":r<.52?"taiga_cabin":r<.74?"waterfall_cliff":r<.9?"rock_spire":"stone_ruin";break;case"nether":{let m=typeof M.netherZone=="function"?M.netherZone(l.s):"crimson";l.fluid===2?f=m==="fortress"?r<.62?"bastion_bridge":r<.85?"bridge":"lavaspire":r<.36?"bastion_bridge":r<.58?"bridge":r<.82?"lavaspire":"obsidian_spire":m==="fortress"?f=r<.38?"bastion_keep":r<.66?"nether_fortress_arch":r<.86?"bastion_bridge":"ruined_portal":m==="soul"?f=r<.58?"soul_fossil":r<.82?"basalt_cluster":"ruined_portal":m==="basalt"?f=r<.44?"basalt_cluster":r<.74?"lavaspire":"obsidian_spire":f=r<.28?"bastion_keep":r<.52?"nether_fortress_arch":r<.74?"lavaspire":r<.9?"ruined_portal":"obsidian_spire";break}case"shore":l.fluid===1?u>-260&&u<440&&p>30&&p<600?f=l.h<M.water-4&&r<.22?"reef":null:f=l.h<M.water-3?r<.35?"sea_stack":r<.6?"reef":r<.78?"buoy":null:null:f=r<.48?"coastal_villa":r<.76?"waterfall_cliff":"rock_spire";break;case"ocean":{let m=typeof M.oceanZone=="function"?M.oceanZone(l.s):"coral_reef";m==="coral_reef"?f=r<.36?"coral_arch":r<.72?"reef":r<.88?"ruins":"prismarine_arch":m==="ruins"?f=r<.48?"ruins":r<.74?"coral_arch":r<.9?"reef":"prismarine_arch":m==="kelp_shipwreck"?f=r<.46?"shipwreck":r<.74?"reef":r<.9?"ruins":"coral_arch":f=r<.42?"monument":r<.76?"prismarine_arch":"ruins";break}case"darkforest":f=l.fluid?null:r<.28?"woodland_manor":r<.56?"shroom_grove":r<.8?"woodland_tower":r<.93?"mossy_arch":"fallen_giant";break;case"cherry":f=l.fluid?null:r<.3?"cherry_pagoda":r<.56?"torii_shrine":r<.8?"cherry_pavilion":r<.92?"waterfall_cliff":"cherry_pond";break;case"meadow":f=l.fluid?null:r<.28?"alpine_castle":r<.52?"windmill":r<.74?"plains_cottage":r<.9?"waterfall_cliff":"stone_ruin";break;case"plains":f=l.fluid?null:r<.26?"stone_aqueduct":r<.52?"windmill":r<.72?"stone_watchtower":r<.9?"plains_cottage":"stone_ruin";break;case"peaks":f=l.fluid?null:r<.26?"alpine_observatory":r<.52?"glacial_ridge":r<.72?"ice_spire_cluster":r<.88?"ice_arch":"taiga_cabin";break;case"badlands":f=l.fluid?null:r<.26?"mesa_arch":r<.52?"hoodoo":r<.76?"mineshaft_trestle":r<.92?"mineshaft_portal":"fossil";break;case"arctic":f=l.top===n.ice?r<.28?"ice_cathedral":r<.56?"iceberg":r<.78?"frozen_beacon":"ice_arch":r<.26?"ice_cathedral":r<.48?"frozen_beacon":r<.66?"ice_spire_cluster":r<.84?"igloo":"ice_arch";break;case"deepdark":{let m=typeof M.caveSubZone=="function"?M.caveSubZone(l.s):typeof M.caveZone=="function"?M.caveZone(l.s):"ancient_city";m==="ancient_city"?f=r<.44?"ancient_portal":r<.78?"ancient_viaduct":"sculk_shrine":m==="ancient_viaducts"?f=r<.56?"ancient_viaduct":r<.84?"ancient_portal":"sculk_shrine":m==="dripstone_cathedral"?f=r<.78?"dripstone_cluster":"magma_fissure":m==="lava_dripstone"?f=r<.54?"magma_fissure":"dripstone_cluster":m==="amethyst_geode"?f=r<.78?"amethyst_geode":"dripstone_cluster":f=r<.72?"lush_waterfall":"dripstone_cluster";break}}if(!f||gl.has(f)&&l.d<36||f==="ancient_portal"&&l.d<29)return null;if(f==="bridge"||f==="bastion_bridge")for(let m of[-42,42]){let g=a?u:u+m,_=a?p+m:p;if(M.track.near(g,_,!1).d<34)return null}else if(f==="stone_aqueduct"||f==="mineshaft_trestle")for(let m of[-18,18]){let g=a?u:u+m,_=a?p+m:p;if(M.track.near(g,_,!1).d<26)return null}let d=Math.floor(f==="sailboat"||f==="buoy"?M.water:l.h);return{type:f,x:u,z:p,y:d,r,dir:a,key:t+","+e}}function Ks(M,t){let e=M.A,i=new Map,n=(l,h,o,r)=>{l<-127||l>127||o<-127||o>127||h<-63||h>190||i.set(Xe(l,h,o),r)},s=(l,h,o)=>i.delete(Xe(l,h,o)),c=(l,h,o,r,a,f,d)=>{let m=typeof d=="function";for(let g=h;g<=a;g++)for(let _=l;_<=r;_++)for(let v=o;v<=f;v++)n(_,g,v,m?d(_,g,v):d)},u=(l,h,o)=>N(t.x+l*7+o*3,t.z+h*13+o*5,31),p=(l,h)=>t.dir?[h,l]:[l,h];switch(t.type){case"pyramid":{let h=e.lantern??e.glowstone;c(-18,-6,-18,18,-1,18,e.sandstone);for(let o=0;o<=18;o++){let r=18-o,a=o===4||o===9||o===14?e.desert_stone_brick:o===11||o===16?e.tc_orange:o===18?e.gilded_blackstone??e.tc_yellow:e.sandstone_block;c(-r,o,-r,r,o,r,a)}c(-1,19,-1,1,19,1,e.tc_orange),n(0,20,0,e.glowstone),n(0,21,0,e.shroomlight);for(let o=0;o<6;o++)for(let r=-2;r<=2;r++)for(let a=0;a<6;a++){if(Math.abs(r)===2&&o===5)continue;let[f,d]=p(r,-18+a);s(f,o,d)}for(let o of[-3,3]){let[r,a]=p(o,-19);for(let f=-2;f<=6;f++)n(r,f,a,f===6?e.tc_orange:f%3===0?e.desert_stone_brick:e.sandstone_block);n(r,7,a,e.glowstone),n(r,8,a,h)}for(let[o,r]of[[-18,-18],[18,-18],[-18,18],[18,18]])c(o-1,-3,r-1,o+1,9,r+1,(a,f)=>f===9?e.tc_orange:f===5?e.desert_stone_brick:e.desert_sandstone),n(o,10,r,e.glowstone),n(o,11,r,h);break}case"well":c(-3,-3,-3,3,0,3,e.sandstone),c(-2,1,-2,2,1,2,e.sandstone_block),s(0,1,0),s(0,0,0),n(0,0,0,e.water);for(let[l,h]of[[-2,-2],[2,-2],[-2,2],[2,2]])c(l,2,h,l,4,h,e.sandstone);c(-2,5,-2,2,5,2,e.sandstone_block);break;case"temple":{let l=[[8,5],[6,4],[4,4]],h=0;c(-9,-6,-9,9,-1,9,e.mossycobble);for(let[o,r]of l)c(-o,h,-o,o,h+r-1,o,(a,f,d)=>u(a,d,f)<.5?e.mossycobble:e.cobble),h+=r;for(let o=0;o<3;o++)for(let r=-1;r<=1;r++){let[a,f]=p(r,-8);s(a,o,f);let[d,m]=p(r,-7);s(d,o,m)}for(let o=0;o<32;o++){let r=Math.floor(u(o,1,2)*4),a=Math.floor(u(o,2,3)*15)-7,f=2+Math.floor(u(o,3,4)*6),[d,m]=r===0?[a,-9]:r===1?[a,9]:r===2?[-9,a]:[9,a];for(let g=0;g<f;g++)n(d,5-g,m,e.vine)}c(-1,h,-1,1,h+1,1,e.mossycobble),n(0,h+2,0,e.shroomlight);break}case"shipwreck":{let l=12+Math.floor(t.r*4),h=e.chest_front??e.planks,o=e.sea_lantern??e.glowstone,r=e.lantern??o,a=[e.coral_pink,e.coral_blue,e.coral_yellow,e.coral_purple,e.coral_red??e.coral_pink];for(let _=-l;_<=l;_++){let v=_>l-5?Math.max(0,4-(_-(l-5))):4;if(u(_,0,1)<.06)continue;let b=Math.round((_+l)*.12);for(let x=-v;x<=v;x++){let[y,w]=p(_,x),T=Math.abs(x)===v;n(y,b-1,w,e.darkoak),n(y,b,w,e.planks),(T||_===-l)&&(n(y,b+1,w,e.planks),n(y,b+2,w,u(_,x,2)>.3?e.pine_planks:e.darkoak),_<-l+7&&n(y,b+3,w,e.pine_planks))}}for(let _=-l;_<=-l+6;_++)for(let v=-3;v<=3;v++){let b=Math.abs(v)===3||_===-l||_===-l+6,[x,y]=p(_,v);for(let w=3;w<=7;w++){if(!b&&w<7)continue;let T=_===-l&&(w===4||w===5)&&Math.abs(v)<=2,C=Math.abs(v)===3&&w===5&&_===-l+3;n(x,w,y,T||C?o:w===7?e.darkoak:e.pine_planks)}}for(let _ of[-3,0,3]){let[v,b]=p(-l,_);n(v,8,b,_===0?o:r)}let[f,d]=p(-l+8,-1);n(f,2,d,h);let[m,g]=p(-l+8,1);n(m,2,g,h),n(m,3,g,o);for(let[_,v,b]of[[-1,17,4],[6,13,3]]){let[x,y]=p(_,0);for(let w=2;w<=v;w++)n(x,w,y,e.tree);for(let w=Math.floor(v*.45);w<=v-2;w++)for(let T=-b;T<=b;T++){if(u(T,w,_+5)<.24)continue;let[C,I]=p(_,T);n(C,w,I,w===Math.floor(v*.65)||Math.abs(T)===b?e.wool_red:e.wool_white)}}for(let _=0;_<8;_++){let v=-l+2+Math.floor(u(_,1,22)*(l*2-4)),b=_&1?4:-4,[x,y]=p(v,b),w=a[_%a.length];n(x,1,y,w),n(x,2,y,w),e.sea_pickle!=null&&n(x,3,y,e.sea_pickle)}break}case"ruins":{let l=5+Math.floor(t.r*2),h=e.sea_lantern??e.glowstone,o=e.chest_front??e.planks,r=[e.coral_pink,e.coral_blue,e.coral_yellow,e.coral_purple,e.coral_red??e.coral_pink];for(let a=-l;a<=l;a++)for(let f=-l;f<=l;f++){let d=Math.abs(a)===l||Math.abs(f)===l,m=f===l&&Math.abs(a)<=1;if(n(a,0,f,u(a,f,3)<.55?e.sandstone_block:e.stone_brick),d&&!m){let _=(Math.abs(a)===l&&Math.abs(f)===l?6:3)+Math.floor(u(a,f,4)*3);for(let v=1;v<=_;v++){let b=v===1&&u(a,v,f)<.25?e.mossycobble:v===_&&u(a,f,8)<.35?r[Math.floor(u(a,v,f)*5)]:u(a,v,f)<.52?e.sandstone_block:e.stone_brick;n(a,v,f,b)}}}for(let a=-l+1;a<=l-1;a++)n(a,5,-l,e.sandstone),n(a,4,l,Math.abs(a)<=1?e.sandstone_block:e.stone_brick);n(-2,1,0,o),n(2,1,-1,o),n(0,1,-2,e.planks),n(0,1,0,h);for(let[a,f]of[[-l-1,l-1],[l+1,-l+1],[l+1,l-1]]){let d=r[Math.floor(u(a,f,9)*5)];n(a,0,f,d),n(a,1,f,d),n(a,2,f,d)}break}case"monument":{let l=e.prismarine_bricks??e.prismarine,h=e.sea_lantern??e.glowstone,o=13;for(let r=0;r<=o;r++){let a=17-r;for(let f=-a;f<=a;f++)for(let d=-a;d<=a;d++){if(r>0&&Math.max(Math.abs(f),Math.abs(d))<a-1||r<=5&&Math.abs(f)<=3&&Math.abs(d)===a&&(!(f&1)||r<=3))continue;let m=(r===3||r===7||r===11)&&(Math.abs(f)===a||Math.abs(d)===a)&&(Math.abs(f)+Math.abs(d))%4===0;n(f,r,d,m?h:r%3===2?e.dark_prismarine:r&1?l:e.prismarine)}}for(let[r,a]of[[-16,-16],[16,-16],[-16,16],[16,16]])c(r-1,-3,a-1,r+1,16,a+1,(f,d)=>d>13?h:d%3===0?e.dark_prismarine:l),n(r,17,a,e.dark_prismarine);c(-5,o,-5,5,o+6,5,(r,a,f)=>{let d=Math.abs(r)===5||Math.abs(f)===5,m=Math.abs(r)===5&&Math.abs(f)===5;return d&&!m&&a>=o+1&&a<=o+4&&(Math.abs(r)<=2||Math.abs(f)<=2)?h:d?a&1?l:e.dark_prismarine:h}),c(-3,o+7,-3,3,o+7,3,e.dark_prismarine),n(0,o+8,0,h);for(let r of[-5,5])for(let a of[-18,18])n(r,0,a,e.coral_blue),n(r,1,a,e.coral_pink),e.sea_pickle!=null&&n(r,2,a,e.sea_pickle);break}case"boulder":{let l=2.2+t.r*2.8;for(let h=-2;h<=l;h++)for(let o=-5;o<=5;o++)for(let r=-5;r<=5;r++){if(o*o+r*r+(h*1.3)**2>l*l+u(o,r,h)*3)continue;let a=M.st,f=u(o,h,r),d=a==="desert"?f<.5?e.sandstone:e.desert_stone:a==="badlands"?f<.5?e.tc_orange:e.tc_red:a==="arctic"||a==="peaks"?h>=l-1?e.snow:f<.5?e.stone:e.cobble:a==="ocean"||a==="shore"?f<.4?e.mossycobble:e.stone:f<.55?e.mossycobble:e.cobble;n(o,h,r,d)}break}case"rock_spire":{let l=10+Math.floor(t.r*14),h=3.2+t.r*2.2,o=M.st==="peaks"||M.st==="arctic",r=M.st==="taiga";for(let a=-4;a<=l;a++){let f=Math.max(0,1-a/(l+1)),d=h*Math.pow(f,.72),m=Math.ceil(d+2);for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++){let v=u(g,_,a>>1)*1.4;if(g*g+_*_>(d+v)*(d+v))continue;let b=u(g,a,_),x=o&&a>=l-2?e.snow:r&&a===l?e.moss:b<.25?e.cobble:b<(r?.62:.45)&&M.st!=="peaks"?e.mossycobble:e.stone;n(g,a,_,x)}}if(r){for(let[d,m,g]of[[-4,2,4],[4,-2,3],[3,3,5]])for(let _=-2;_<=g;_++)for(let v=-1;v<=1;v++)for(let b=-1;b<=1;b++)Math.abs(v)+Math.abs(b)>(_<g?2:1)||n(d+v,_,m+b,_===g?e.moss:u(d+v,_,m+b)<.6?e.mossycobble:e.cobble);let[a,f]=p(0,Math.ceil(h)+2);n(a,0,f,e.mossycobble),n(a,1,f,e.pine),n(a,2,f,e.pine),n(a,3,f,e.lantern??e.shroomlight)}break}case"sea_stack":{let l=11+Math.floor(t.r*11),h=4+t.r*2.5;for(let o=-6;o<=l;o++){let r=1-Math.max(0,o)/(l+3),a=h*(.48+.52*r),f=Math.ceil(a+2);for(let d=-f;d<=f;d++)for(let m=-f;m<=f;m++){if(d*d+m*m>(a+u(d,m,o)*1.2)**2)continue;let[g,_]=p(d,m);if(o>=0&&o<=3&&Math.abs(g)<=1&&Math.abs(_)<=Math.ceil(h))continue;let v=u(d,o,m);n(d,o,m,o===l?v<.35?e.moss:e.grass:o<1?e.mossycobble:o%4===0?e.sandstone:v<.25?e.cobble:e.stone)}}for(let o=l+1;o<=l+4;o++)n(0,o,0,e.pine);for(let o=-2;o<=2;o++)for(let r=-2;r<=2;r++)o*o+r*r>5||(n(o,l+4,r,e.pine_needles_o),o*o+r*r<=2&&n(o,l+5,r,e.pine_needles_o));break}case"mossy_arch":{let l=5+Math.floor(t.r*3),h=6+Math.floor(t.r*4),o=M.st==="cherry",r=M.st==="jungle";for(let a=-l;a<=l;a++){let f=Math.round(h*Math.cos(a/(l+1)*(Math.PI*.5))),d=Math.abs(a)>=l-1,m=d?-3:Math.max(f-2,2);for(let g=m;g<=f;g++)for(let _=-1;_<=1;_++){if(Math.abs(_)===1&&u(a,g,_)<.35)continue;let[v,b]=p(a,_),x=u(a,g,_+5),y=g===f&&x<.45?o?e.moss:e.grass:x<.5?e.mossycobble:e.stone;n(v,g,b,y)}if(!d&&(r||o)&&u(a,2,9)<.45){let[g,_]=p(a,u(a,3,9)<.5?-1:1),v=2+Math.floor(u(a,4,9)*4);for(let b=1;b<=v;b++)n(g,f-2-b,_,o?e.cherry_leaves:e.vine)}}break}case"fallen_giant":{let l=7+Math.floor(t.r*5),h=M.st==="taiga"?e.pine:M.st==="darkforest"?e.darkoak:e.tree;for(let o=-l;o<=l;o++)for(let r=-1;r<=1;r++)for(let a=0;a<=1;a++){if(Math.abs(r)===1&&a===1&&u(o,r,a)<.4)continue;let[f,d]=p(o,r);n(f,a,d,a===1&&u(o,r,7)<.3?e.moss:h)}break}case"cherry_pond":{for(let h=-5;h<=5;h++)for(let o=-5;o<=5;o++){let r=h*h+o*o;if(r<=10)n(h,-1,o,e.clay),n(h,0,o,e.water);else if(r<=22){let a=u(h,o,2);n(h,0,o,a<.45?e.mossycobble:a<.75?e.stone:e.moss),a<.28&&n(h,1,o,a<.14?e.mossycobble:e.cherry_leaves)}}n(3,1,0,e.cobble),n(3,2,0,e.shroomlight),n(3,3,0,e.cherry_leaves);break}case"shroom_grove":{let l=e.lantern??e.shroomlight;for(let r=-7;r<=7;r++)for(let a=-7;a<=7;a++){let f=r*r+a*a;f>49||(n(r,-2,a,e.cobble),n(r,-1,a,e.mossycobble),f<=36&&n(r,0,a,u(r,a,2)<.65?e.moss:e.mossycobble))}let h=11+Math.floor(t.r*3);for(let r=-1;r<=h;r++){let a=r<=1?2:1;for(let f=-a;f<=a;f++)for(let d=-a;d<=a;d++)a===2&&Math.abs(f)===2&&Math.abs(d)===2||n(f,r,d,e.mush_stem)}for(let r=-4;r<=4;r++)for(let a=-4;a<=4;a++){let f=r*r+a*a;f>=4&&f<=16&&n(r,h,a,(Math.abs(r)+Math.abs(a))%3===0?e.shroomlight:e.mush_stem)}for(let r=0;r<=3;r++){let a=r===0||r===1?5:r===2?4:2;for(let f=-a;f<=a;f++)for(let d=-a;d<=a;d++){let m=f*f+d*d;if(m>a*a+2||r===0&&m<(a-1)*(a-1))continue;let g=u(f,r,d)<.14&&r>=1;n(f,h+r,d,g?e.wool_white:e.mush_red)}}for(let[r,a]of[[4,0],[-4,0],[0,4],[0,-4]])n(r,h-1,a,e.chain??e.vine),n(r,h-2,a,l);for(let[r,a]of[[3,3],[-3,3],[3,-3],[-3,-3]])for(let f=1;f<=3;f++)n(r,h-f,a,e.vine);let o=[[6,3,7,!1],[-6,-2,8,!0],[2,-6,6,!1]];for(let r=0;r<o.length;r++){let[a,f,d,m]=o[r],g=d+Math.floor(u(r,1,3)*2);for(let v=-1;v<g;v++)n(a,v,f,e.mush_stem);let _=m?2:3;for(let v=-_;v<=_;v++)for(let b=-_;b<=_;b++)v*v+b*b>_*_+1||(n(a+v,g,f+b,m?u(v,r,b)<.15?e.wool_white:e.mush_red:e.mush_brown),m&&(Math.abs(v)===_||Math.abs(b)===_)&&n(a+v,g-1,f+b,e.mush_red));n(a,g-1,f+(m?1:-1),e.shroomlight)}break}case"hoodoo":{let l=18+Math.floor(t.r*8),h=[e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_orange,e.tc_brown,e.tc_red];for(let r=-5;r<=2;r++){let a=7-Math.max(0,r),f=h[(r+7)%h.length];for(let d=-a;d<=a;d++)for(let m=-a;m<=a;m++)d*d+m*m>(a+u(d,m,r)*1.1)**2||n(d,r,m,r===2&&u(d,m,5)<.3?e.red_sand:f)}let o=(r,a,f,d)=>{for(let m=0;m<=f;m++){let g=m/f,_=g>.36&&g<.74?1.5*d:g>=.74?3.5*d*(1-(g-.74)*.9):3.2*d*(1-g*.55),v=Math.ceil(_+1),b=h[(Math.floor(m/2)%h.length+h.length)%h.length];for(let x=-v;x<=v;x++)for(let y=-v;y<=v;y++)x*x+y*y>(_+u(r+x,a+y,m>>1)*.75)**2||n(r+x,m,a+y,b)}};o(0,0,l,1.1),o(5,-2,Math.floor(l*.68),.75),o(-5,3,Math.floor(l*.58),.72),o(2,5,Math.floor(l*.46),.62);break}case"ice_arch":{let l=e.sea_lantern??e.glowstone,h=6+Math.floor(t.r*4),o=10+Math.floor(t.r*6);for(let r=-h;r<=h;r++){let a=Math.round(o*Math.cos(r/(h+1)*(Math.PI*.5))),f=Math.abs(r)>=h-1,d=f?-4:Math.max(a-3,4);for(let m=d;m<=a+1;m++)for(let g=-1;g<=1;g++){if(Math.abs(g)===1&&!f&&u(r,m,g)<.35)continue;let[_,v]=p(r,g),b=r===0&&g===0&&m===a-1;n(_,m,v,b?l:m>a?e.snow:u(r,m,g)<.42?e.blue_ice:e.packed_ice)}if(!f&&Math.abs(r)%2===1){let[m,g]=p(r,0),_=1+Math.floor(u(r,5,1)*3);for(let v=1;v<=_;v++)n(m,d-v,g,v===_?e.ice:e.blue_ice)}}break}case"basalt_cluster":{for(let l=0;l<9;l++){let h=Math.round((u(l,1,7)-.5)*9),o=Math.round((u(l,2,7)-.5)*9),r=5+Math.floor(u(l,3,7)*14),a=u(l,4,7)<.45?1:0;for(let f=-3;f<=r;f++)for(let d=-a;d<=a;d++)for(let m=-a;m<=a;m++)Math.abs(d)+Math.abs(m)>a||n(h+d,f,o+m,f===r?e.basalt_top:u(h+d,f,o+m)<.08?e.shroomlight:e.basalt)}n(0,1,0,e.glowstone);break}case"fossil":{let l=4+Math.floor(t.r*4);for(let h=-l;h<=l;h++){let[o,r]=p(h,0);n(o,0,r,e.silver_sand)}for(let h=-l+1;h<l;h+=2)for(let o=-3;o<=3;o++){let r=3-Math.round(Math.abs(o)*.9),[a,f]=p(h,o);n(a,r,f,e.silver_sand)}break}case"reef":{let l=[e.coral_blue,e.coral_pink,e.coral_purple,e.coral_yellow,e.coral_red??e.coral_pink];for(let h=0;h<8;h++){let o=Math.round((u(h,1,9)-.5)*20),r=Math.round((u(h,2,9)-.5)*20),a=2.2+u(h,3,9)*2.8,f=l[Math.floor(u(h,4,9)*5)],d=l[(Math.floor(u(h,4,9)*5)+2)%5];for(let m=-1;m<=a;m++)for(let g=-5;g<=5;g++)for(let _=-5;_<=5;_++)g*g+_*_+(m*1.4)**2>a*a+u(g+o,_+r,m)*2.5||n(o+g,m,r+_,u(g,m,_+h)<.24?d:f);for(let m=0;m<4;m++){let g=o+Math.round((u(h,m,11)-.5)*5),_=r+Math.round((u(m,h,12)-.5)*5),v=3+Math.floor(u(h,m,13)*6);for(let b=0;b<v;b++){let x=b>=v-2?m&1?1:-1:0;n(g+x,Math.floor(a)+b,_,m&1?d:f)}}}n(0,1,0,e.sea_lantern??e.glowstone);break}case"igloo":{let l=e.lantern??e.glowstone,h=5;c(-6,-4,-6,6,-1,6,e.snow);for(let a=0;a<=6;a++)for(let f=-5;f<=5;f++)for(let d=-5;d<=5;d++){let m=f*f+d*d+(a*1.05)**2;m<=h*h&&m>=(h-1.35)**2&&n(f,a,d,a===0&&u(f,d,2)<.3?e.packed_ice:e.snow)}for(let a=-8;a<=-4;a++)for(let f=-2;f<=2;f++)for(let d=0;d<=3;d++){if(Math.abs(f)===2&&d===3)continue;let[m,g]=p(f,a);n(m,d,g,a===-8&&d===3?e.packed_ice:e.snow)}for(let a=-8;a<=-3;a++)for(let f=-1;f<=1;f++)for(let d=0;d<=2;d++){if(Math.abs(f)===1&&d===2)continue;let[m,g]=p(f,a);s(m,d,g)}n(0,1,0,e.glowstone),n(0,2,0,e.glowstone);for(let a of[-4,4]){let[f,d]=p(a,0);n(f,2,d,e.glass),n(f,1,d,e.glass)}n(0,6,0,e.packed_ice),n(0,7,0,e.blue_ice);let[o,r]=p(3,-8);n(o,0,r,e.packed_ice),n(o,1,r,e.pine),n(o,2,r,e.pine),n(o,3,r,l);break}case"iceberg":{let l=6+t.r*5,h=13+t.r*13,o=e.sea_lantern??e.blue_ice;for(let r=-5;r<=h;r++){let a=Math.max(0,1-Math.max(0,r)/(h+2)),f=l*Math.pow(a,.78),d=Math.ceil(f+3);for(let m=-d;m<=d;m++)for(let g=-d;g<=d;g++){let _=u(m,g,r>>2)*2.1;if(m*m+g*g>(f+_)*(f+_))continue;let v=Math.abs(m-g)<=1&&r>2&&r<h-2&&u(m,r,g)<.35;n(m,r,g,r>=h-2?e.snow:v||u(m,r,g)<.25?e.blue_ice:e.packed_ice)}}for(let[r,a,f]of[[4,3,Math.floor(h*.62)],[-4,-3,Math.floor(h*.55)]])for(let d=-3;d<=f;d++){let m=d<f*.4?2:d<f*.75?1:0;for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++)Math.abs(g)+Math.abs(_)>m||n(r+g,d,a+_,d===f?e.snow:g===0&&_===0?e.blue_ice:e.packed_ice)}n(0,Math.floor(h*.45),0,o);break}case"bridge":{let l=e.blackstone??e.basalt,h=e.gilded_blackstone??l,o=e.chain,r=e.lantern??e.shroomlight,a=Math.max(4,M.lava+8-t.y),f=34;for(let d=-f;d<=f;d++){for(let m=-2;m<=2;m++){let[g,_]=p(m,d);n(g,a,_,Math.abs(m)===2?l:e.nether_brick)}if(d%2===0)for(let m of[-2,2]){let[g,_]=p(m,d);n(g,a+1,_,d%6===0?h:l),d%4===0&&n(g,a+2,_,e.nether_brick)}if((d%12+12)%12===0){let[m,g]=p(0,d),_=Math.floor(M.column(t.x+m,t.z+g).h)-t.y;for(let v=Math.max(-40,_-2);v<a;v++)for(let b=-1;b<=1;b++){let[x,y]=p(b,d);n(x,v,y,v%4===0?l:e.nether_brick)}if(o!=null){let[v,b]=p(3,d);n(v,a,b,l),n(v,a-1,b,o),n(v,a-2,b,r)}}}break}case"bastion_bridge":{let l=e.blackstone??e.basalt,h=e.gilded_blackstone??l,o=e.chain,r=e.lantern??e.shroomlight,a=Math.max(5,M.lava+9-t.y),f=30;for(let d=-f;d<=f;d++){for(let m=-3;m<=3;m++){let[g,_]=p(m,d),v=Math.abs(m)===3,b=v?u(d,m,1)<.22?h:l:Math.abs(m)===2?e.nether_brick:u(d,m,2)<.25?e.wart:e.nether_brick;n(g,a,_,b),v&&(n(g,a-1,_,l),n(g,a+1,_,l),d&1||n(g,a+2,_,d%6===0?h:l))}if(o!=null&&(d===-10||d===10))for(let m of[-4,4]){let[g,_]=p(m,d);for(let v=0;v<=4;v++)n(g,a-v,_,v===4?r:o)}}for(let d of[-f+4,f-4]){for(let _=-18;_<=a+9;_++)for(let v=-3;v<=3;v++)for(let b=-2;b<=2;b++){let x=Math.abs(v)===3||Math.abs(b)===2;if(_>a&&_<a+6&&Math.abs(v)<=1||_<a&&!x&&Math.abs(v)<2)continue;let[y,w]=p(v,d+b),T=(_===a+9||_===a+6)&&x;n(y,_,w,T?u(v,_,b)<.35?h:l:u(v,_,b)<.58?l:e.nether_brick)}for(let _ of[-3,3]){let[v,b]=p(_,d);n(v,a+10,b,e.shroomlight)}let[m,g]=p(4,d);for(let _=-14;_<=a+4;_++)n(m,_,g,e.lava)}break}case"soul_fossil":{let l=e.calcite??e.silver_sand,h=e.blackstone??e.basalt,o=e.soul_fire,r=e.soul_lantern??e.blue_ice,a=10;for(let f=-a;f<=a;f++){let[d,m]=p(f,0);if(n(d,-1,m,e.soul_soil??h),n(d,0,m,l),n(d,1,m,l),Math.abs(f)%2===0&&n(d,2,m,l),!(f&1)){let g=1-Math.abs(f)/(a+6),_=Math.max(3,Math.round(5*g));for(let v of[-1,1])for(let b=1;b<=_;b++){let[x,y]=p(f,v*b),w=b<=2?b+1:4+(b-2);if(n(x,w,y,l),b===_){for(let I=1;I<=3;I++)n(x,w+I,y,l);let[T,C]=p(f,v*(b-1));n(T,w+4,C,l)}}}}for(let[f,d]of[[-a-2,-4],[-a-2,4],[0,-6],[0,6],[a+2,-4],[a+2,4]]){let[m,g]=p(f,d);n(m,-1,g,h),n(m,0,g,h),n(m,1,g,h),n(m,2,g,e.soul_soil??h),n(m,3,g,o??r),f===0&&n(m,4,g,r)}break}case"lavaspire":{let l=e.blackstone??e.basalt,h=e.magma??e.glowstone,o=26+Math.floor(t.r*22);for(let f=-3;f<o;f++){let d=Math.max(0,Math.round((1-f/o)*4.6));for(let m=-d;m<=d;m++)for(let g=-d;g<=d;g++){if(m*m+g*g>d*d+.6)continue;let _=u(m,g,f),v=f<4&&_<.55?l:_<.08?e.glowstone:_<.18?h:e.netherrack;n(m,f,g,v)}}for(let f=-1;f<=1;f++)for(let d=-1;d<=1;d++)n(f,o,d,f===0&&d===0?e.lava:e.glowstone);let r=Math.floor(o*.78),a=Math.round((1-r/o)*4.6)+1;for(let f of[1,-1]){let[d,m]=p(0,f*a);for(let v=r;v>=-1;v--)n(d,v,m,e.lava);let[g,_]=p(0,f*(a+1));for(let v=-2;v<=2;v++)for(let b=-2;b<=2;b++){let x=Math.abs(v)===2||Math.abs(b)===2;n(g+v,-1,_+b,x?h:e.lava)}}break}case"ancient_portal":{let l=e.sculk??e.dark_prismarine,h=e.sculk_catalyst??e.prismarine,o=e.deepslate??e.basalt,r=e.deepslate_bricks??e.stone_brick,a=e.soul_lantern??e.blue_ice,f=e.calcite??e.tc_white,d=10,m=20;c(-d-4,-5,-5,d+4,0,5,(v,b,x)=>{let y=u(v,x,b);return y<.34?l:y<.44?h:y<.76?r:o}),c(-d-2,1,-4,d+2,1,4,(v,b,x)=>Math.abs(x)===4?l:u(v,x,2)<.22?h:r);for(let v=0;v<3;v++)for(let b=-5;b<=5;b++){let[x,y]=p(b,5+v),[w,T]=p(b,-5-v);n(x,1-v,y,r),n(w,1-v,T,r)}for(let v=2;v<=m;v++)for(let b of[-d,d])for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++){if(Math.abs(x)===2&&Math.abs(y)===2&&v>6)continue;let[w,T]=p(b+x,y),C=Math.abs(y)===2&&v%4===0;n(w,v,T,x===0&&y===0&&(v===6||v===12||v===17)?a:C?l:v%3===0?r:o)}for(let v=-d-4;v<=d+4;v++){let b=m+(Math.abs(v)>d-2?5:Math.abs(v)<3?3:1);for(let x=m-2;x<=b;x++)for(let y=-2;y<=2;y++){if(Math.abs(y)===2&&x===b)continue;let[w,T]=p(v,y),C=Math.abs(v)===3&&x===m+1&&Math.abs(y)===2,I=x===m-2&&Math.abs(v)<d-2&&(v&1)===0&&Math.abs(y)<=1;n(w,x,T,C?a:I?f:x===b?r:u(v,x,y)<.28?l:o)}}let g=e.soul_fire,_=e.chain;for(let v of[-d+2,-4,4,d-2])for(let b of[-4,4]){let[x,y]=p(v,b);n(x,2,y,r),n(x,3,y,e.soul_soil??l),n(x,4,y,g??a),Math.abs(v)===4&&n(x,5,y,a)}if(_!=null)for(let v of[-5,0,5]){let[b,x]=p(v,0);n(b,m-3,x,_),n(b,m-4,x,_),n(b,m-5,x,a)}for(let v=0;v<48;v++){let b=Math.round((u(v,1,5)-.5)*(d*2+8)),x=Math.round((u(v,2,5)-.5)*12),[y,w]=p(b,x);n(y,2,w,u(v,3,5)<.24?h:l)}break}case"ancient_viaduct":{let l=e.sculk??e.dark_prismarine,h=e.sculk_catalyst??e.prismarine,o=e.deepslate??e.basalt,r=e.deepslate_bricks??e.stone_brick,a=e.soul_lantern??e.blue_ice,f=12,d=14;for(let _ of[-10,0,10])for(let v=-8;v<=f;v++){let b=v<1||v>=f-2;for(let x=-1;x<=1;x++)for(let y=-2;y<=2;y++){if(!b&&Math.abs(y)===2&&Math.abs(x)===1)continue;let[w,T]=p(_+x,y),I=x===0&&Math.abs(y)===2&&(v===4||v===9)?a:v<=0&&u(_+x,v,y)<.42?u(_,y,3)<.2?h:l:v%3===0?r:o;n(w,v,T,I)}}for(let _=-d;_<=d;_++){let v=Math.min(Math.abs(_+10),Math.abs(_),Math.abs(_-10)),b=f-Math.max(1,Math.round(4-v*.65));if(!(_>6&&_<9&&u(_,1,7)<.75))for(let x=b;x<=f+2;x++)for(let y=-2;y<=2;y++){if(x>f&&Math.abs(y)<2||x===f+2&&((_&1)===1||u(_,y,9)<.35))continue;let[w,T]=p(_,y);n(w,x,T,x===f?r:u(_,x,y)<.22?l:o)}}for(let _=f+1;_<=f+9;_++)for(let v=-2;v<=2;v++)for(let b=-2;b<=2;b++){if(!(Math.abs(v)===2||Math.abs(b)===2)||_>f+6&&u(v,_,b)<.42)continue;let[y,w]=p(-10+v,b);n(y,_,w,_%2===0?r:o)}let[m,g]=p(-10,0);n(m,f+1,g,l),n(m,f+2,g,r),n(m,f+3,g,a);for(let _=1;_<=10;_++)for(let v=-1;v<=1;v++){let[b,x]=p(v,2+_),y=f-_;n(b,y,x,r),y>-2&&n(b,y-1,x,o)}break}case"sculk_shrine":{let l=e.sculk??e.dark_prismarine,h=e.sculk_catalyst??e.prismarine,o=e.deepslate??e.basalt,r=e.deepslate_bricks??e.stone_brick,a=e.soul_lantern??e.blue_ice,f=6;for(let d=-f;d<=f;d++)for(let m=-f;m<=f;m++){let g=d*d+m*m;if(g>f*f)continue;let _=u(d,m,2);n(d,0,m,_<.45?l:_<.65?h:r),g<=12&&n(d,1,m,_<.4?l:o)}n(0,2,0,r),n(0,3,0,l),n(0,4,0,h),n(0,5,0,a),n(0,6,0,r);for(let[d,m]of[[4,0],[-4,0],[0,4],[0,-4]])n(d,1,m,r),n(d,2,m,l),n(d,3,m,h),n(d,4,m,a);break}case"dripstone_cluster":{let l=e.dripstone??e.tc_brown,h=e.tuff??e.stone,o=e.deepslate??e.stone,r=e.pointed_dripstone_up??l;for(let f=-8;f<=8;f++)for(let d=-8;d<=8;d++){let m=f*f+d*d;m>64||(m<=22?(n(f,-1,d,o),n(f,0,d,m<=12?e.water:u(f,d,19)<.55?l:h)):u(f,d,20)<.72&&n(f,0,d,u(f,d,21)<.55?l:h))}let a=30+Math.floor(t.r*6);for(let f=-2;f<=a;f++){let d=Math.abs(f/a-.5)*2,m=d>.7?3:d>.4?2:d>.14?1:0;for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++){if(Math.abs(g)+Math.abs(_)>m+(d>.85?1:0))continue;let v=u(g,f,_);n(g,f,_,f<=1&&v<.35?h:v<.82?l:e.tc_brown)}}for(let f=0;f<14;f++){let d=f/14*Math.PI*2+t.r*2.5,m=3.4+u(f,1,14)*5.2,g=Math.round(Math.cos(d)*m),_=Math.round(Math.sin(d)*m),v=7+Math.floor(Math.pow(u(f,3,14),1.1)*20);for(let b=-2;b<=v;b++){let x=b<v*.25?2:b<v*.62?1:0;for(let y=-x;y<=x;y++)for(let w=-x;w<=x;w++){if(Math.abs(y)+Math.abs(w)>x)continue;let T=u(g+y,b,_+w),C=b<=0&&T<.38?h:T<.82?l:e.tc_brown;n(g+y,b,_+w,C)}}n(g,v+1,_,r)}n(4,1,-3,e.shroomlight),n(-4,1,3,e.shroomlight),n(0,2,4,e.lantern??e.shroomlight);break}case"magma_fissure":{let l=e.dripstone??e.tc_brown,h=e.deepslate??e.basalt,o=e.tuff??e.stone,r=9;for(let a=-r;a<=r;a++)for(let f=-4;f<=4;f++){let[d,m]=p(a,f);if(Math.abs(f)<=1)n(d,-2,m,e.obsidian),n(d,-1,m,e.lava),n(d,0,m,e.lava);else{let g=1+Math.floor(u(a,f,31)*4);for(let _=-2;_<=g;_++){let v=u(a,_,f),b=v<.08?e.shroomlight:v<.48?l:v<.78?e.basalt:o;n(d,_,m,b)}}}for(let a of[-4,4]){let[f,d]=p(a,-3),m=12+Math.floor(u(a,3,33)*10);for(let g=0;g<=m;g++){let _=g<m*.35?2:g<m*.7?1:0;for(let v=-_;v<=_;v++)for(let b=-_;b<=_;b++)Math.abs(v)+Math.abs(b)>_||n(f+v,g,d+b,g<2?e.basalt:l)}}for(let a=-1;a<=1;a++){let[f,d]=p(a,-4),[m,g]=p(a,-3);for(let _=-1;_<=20;_++)n(f,_,d,_%5===0?e.obsidian:h),_<=18&&(a===0||_<14)&&n(m,_,g,e.lava)}break}case"amethyst_geode":{let l=e.amethyst??e.coral_purple,h=e.amethyst_cluster??l,o=e.calcite??e.tc_white,r=e.deepslate??e.basalt,a=e.soul_lantern??e.shroomlight,f=9;for(let g=-2;g<=f*2-1;g++){let _=g-f+1;for(let v=-f;v<=f;v++)for(let b=-f;b<=f;b++){let x=Math.hypot(v,_,b);if(x>f+.45||x<f-2.8)continue;let[y,w]=p(v,b);y>1&&_>-3||(x>f-.95?n(y,g,w,u(v,g,b)<.62?e.basalt:e.obsidian):x>f-1.85?n(y,g,w,o):n(y,g,w,x<f-2.35&&u(v,g,b)<.28?h:l))}}for(let[g,_,v]of[[0,0,7],[-2,1,6],[1,-2,5],[-3,-2,6],[-1,3,5],[-4,0,8]]){let[b,x]=p(g,_);for(let y=1;y<=v;y++)n(b,y,x,y===v?h:l)}for(let g=1;g<=5;g++)for(let _=-3;_<=3;_++){let[v,b]=p(g,_);n(v,-1,b,r),Math.abs(_)<=2&&g<=4&&n(v,0,b,e.water)}n(0,1,0,e.shroomlight);let[d,m]=p(-2,0);n(d,2,m,a);break}case"lush_waterfall":{let l=e.deepslate??e.stone,h=e.tuff??e.stone,o=e.azalea_leaves??e.moss,r=e.glow_berries??e.vine,a=19+Math.floor(t.r*8),f=7;for(let g=-2;g<=a;g++){let _=Math.max(2,Math.round(5.5-g/(a+2)*2.4));for(let v=-f;v<=f;v++)if(!(Math.abs(v)===f&&g>a*.65))for(let b=-_;b<=0;b++){let[x,y]=p(v,b),w=u(v,g,b),T=g%5===0&&b===0,C=g>=a-1?w<.45?o:e.moss:T?e.moss:g<=2?w<.55?e.clay:e.moss:w<.3?e.moss:w<.55?h:w<.8?e.stone:l;n(x,g,y,C)}}for(let[g,_,v]of[[-4,-1,4],[4,-1,3]]){let[b,x]=p(g,_);for(let y=a;y<=a+v;y++)n(b,y,x,e.tree);for(let y=-2;y<=2;y++)for(let w=-2;w<=2;w++)for(let T=0;T<=2;T++)y*y+w*w+T*T>6||n(b+y,a+v+T,x+w,u(y,T,w)<.72?o:e.moss)}for(let g of[-6,-4,-3,3,4,6]){let[_,v]=p(g,1),b=4+Math.floor(u(g,3,17)*6);for(let x=1;x<=b;x++)n(_,a-x,v,r)}for(let g=0;g<=a;g++)for(let _=-2;_<=2;_++){if(Math.abs(_)===2&&g>a*.55)continue;let[v,b]=p(_,1);n(v,g,b,e.water)}for(let g=-6;g<=6;g++)for(let _=1;_<=7;_++){let v=g*g*.75+(_-3.5)*(_-3.5);if(v>22)continue;let[b,x]=p(g,_);n(b,-1,x,v<=5?e.prismarine:e.clay),n(b,0,x,v<=12?e.water:u(g,_,4)<.52?e.moss:e.clay)}let[d,m]=p(0,0);n(d,3,m,e.glowstone),n(d,a-2,m,e.shroomlight);break}case"lighthouse":{let l=e.lantern??e.glowstone,h=22;c(-5,-6,-5,5,2,5,(o,r,a)=>r===2&&(Math.abs(o)===5||Math.abs(a)===5)?e.stone_block:u(o,a,r)<.3?e.cobble:e.stone_brick);for(let o=3;o<=h;o++){let r=o<11?3:2,a=Math.floor(o/3)&1?e.wool_white:e.wool_red;for(let f=-r;f<=r;f++)for(let d=-r;d<=r;d++){if(f*f+d*d>r*r+1)continue;let m=(o===7||o===14||o===19)&&f===0&&Math.abs(d)===r;n(f,o,d,m?e.glass:a)}}n(0,7,0,e.glowstone),n(0,14,0,e.glowstone),c(-4,h+1,-4,4,h+1,4,e.stone_brick);for(let[o,r]of[[-4,-4],[4,-4],[-4,4],[4,4]])n(o,h+2,r,l);for(let o=h+2;o<=h+5;o++)for(let r=-2;r<=2;r++)for(let a=-2;a<=2;a++){let f=Math.abs(r)===2||Math.abs(a)===2,d=Math.abs(r)===2&&Math.abs(a)===2;n(r,o,a,d?e.wool_black:f?e.glass:e.glowstone)}c(-3,h+6,-3,3,h+6,3,e.wool_red),c(-2,h+7,-2,2,h+7,2,e.wool_red),c(-1,h+8,-1,1,h+8,1,e.wool_red),n(0,h+9,0,e.glowstone);break}case"sailboat":{for(let h=-7;h<=7;h++){let o=Math.abs(h)>5?0:Math.abs(h)>3?1:2;for(let r=-o;r<=o;r++){let[a,f]=p(h,r);n(a,0,f,e.planks),(Math.abs(r)===o||Math.abs(h)===7)&&n(a,1,f,e.pine_planks)}}for(let h=1;h<=11;h++){let[o,r]=p(0,0);n(o,h,r,e.tree)}for(let h=3;h<=10;h++){let o=h<5?3:h<8?4:2;for(let r=1;r<=o;r++){let[a,f]=p(r,r===o?1:0);n(a,h,f,h===6||h===7?e.wool_red:e.wool_white)}}break}case"buoy":{c(-1,0,-1,1,0,1,e.wool_red),n(0,1,0,e.wool_white),n(0,2,0,e.wool_red),n(0,3,0,e.glowstone);break}case"torii_shrine":{let l=e.lantern??e.shroomlight;for(let r=-7;r<=7;r++)for(let a=-3;a<=3;a++){let[f,d]=p(r,a);n(f,-3,d,e.cobble),n(f,-2,d,e.stone_brick),n(f,-1,d,e.stone_brick),Math.abs(a)<=2&&n(f,0,d,Math.abs(r)<=3?e.stone_block:e.mossycobble)}for(let r of[-5,5]){let[a,f]=p(r,0);c(a-1,-3,f-1,a+1,1,f+1,e.obsidian);for(let d=2;d<=12;d++)for(let m of[0,r<0?1:-1]){let[g,_]=p(r+m,0);n(g,d,_,e.crimson_stem)}for(let d of[-2,2]){let[m,g]=p(r,d);for(let _=0;_<=4;_++)n(m,_,g,_===0?e.stone_brick:e.crimson_stem)}}for(let r=-8;r<=8;r++){let[a,f]=p(r,0);Math.abs(r)<=7&&n(a,9,f,e.crimson_stem),n(a,12,f,e.crimson_stem);let d=Math.abs(r)>=7?2:Math.abs(r)>=5?1:0;for(let m=-1;m<=1;m++){let[g,_]=p(r,m);n(g,13+d,_,Math.abs(r)>=6?e.darkoak:e.obsidian)}}for(let r=10;r<=11;r++){let[a,f]=p(0,0);n(a,r,f,r===10?e.gilded_blackstone??e.tc_yellow:e.darkoak)}for(let r of[-7,7])for(let a of[-3,3]){let[f,d]=p(r,a);n(f,0,d,e.mossycobble),n(f,1,d,e.stone_brick),n(f,2,d,e.shroomlight),n(f,3,d,e.stone_block),n(f,4,d,l)}let[h,o]=p(-8,-2);for(let r=0;r<=7;r++)n(h,r,o,e.cherry_log);for(let r=-2;r<=2;r++)for(let a=-2;a<=2;a++)for(let f=0;f<=2;f++)r*r+a*a+f*f>6||n(h+r,7+f,o+a,e.cherry_leaves_o);break}case"obsidian_spire":{let l=22+Math.floor(t.r*18);for(let h=-3;h<=l;h++){let o=Math.max(0,Math.round((1-h/(l+2))*3.6));for(let r=-o;r<=o;r++)for(let a=-o;a<=o;a++){if(r*r+a*a>o*o+.6)continue;let f=u(r,h,a);n(r,h,a,f<.08?e.shroomlight:f<.14?e.glowstone:f<.3?e.basalt:e.obsidian)}}n(0,l+1,0,e.glowstone);break}case"prismarine_arch":{let l=e.prismarine_bricks??e.prismarine,h=e.sea_lantern??e.glowstone,o=6+Math.floor(t.r*3),r=10+Math.floor(t.r*4);for(let a=-o;a<=o;a++){let f=Math.round(r*Math.cos(a/(o+1)*(Math.PI*.5))),m=Math.abs(a)>=o-1?-3:Math.max(f-2,3);for(let g=m;g<=f;g++)for(let _=-1;_<=1;_++){let[v,b]=p(a,_),x=_===0&&g===f&&Math.abs(a)%3===0;n(v,g,b,x?h:a+g&1?l:e.dark_prismarine)}}break}case"glacial_ridge":{let l=e.sea_lantern??e.blue_ice,h=9+Math.floor(t.r*5);for(let o=-h;o<=h;o++){let r=1-Math.abs(o)/(h+2),a=Math.round(r*(19+t.r*11)+u(o,1,8)*6),f=Math.round(o*.16);for(let d=-4;d<=a;d++){let m=d<a*.42?3:d<a*.76?2:d<a-2?1:0;for(let g=-m;g<=m;g++){let[_,v]=p(o,g+Math.round(d/Math.max(1,a)*f)),x=Math.abs(o)<=1&&g===0&&(d===Math.floor(a*.5)||d===Math.floor(a*.72))?l:d>=a-2?e.snow:u(o,d,g)<.44?e.blue_ice:e.packed_ice;n(_,d,v,x)}}}break}case"mesa_arch":{let l=9+Math.floor(t.r*3),h=14+Math.floor(t.r*6),o=[e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_brown,e.tc_orange,e.tc_red];for(let r=-l-2;r<=l+2;r++){let a=Math.min(1,Math.abs(r)/(l+2.5)),f=Math.round(h*Math.cos(a*(Math.PI*.46))),d=Math.abs(r)>=l-2,m=d?-6:Math.max(f-4,4),g=d?2:1;for(let _=m;_<=f;_++){let v=o[(Math.floor(_/2)%o.length+o.length)%o.length];for(let b=-g;b<=g;b++){if(Math.abs(b)===2&&_>h*.55&&u(r,_,b)<.5)continue;let[x,y]=p(r,b);n(x,_,y,_===f&&u(r,b,3)<.25?e.red_sand:v)}}}break}case"bamboo_grove":{let l=e.lantern??e.shroomlight;c(-4,-4,-4,4,0,4,(h,o,r)=>u(h,r,o)<.5?e.mossycobble:e.stone_brick);for(let h of[-3,3])for(let o of[-3,3])for(let r=1;r<=5;r++)n(h,r,o,e.jungletree);c(-3,1,-3,3,1,3,(h,o,r)=>Math.abs(h)===3||Math.abs(r)===3?e.jungle_planks:e.mossycobble),n(0,2,0,e.mossycobble),n(0,3,0,e.shroomlight),n(0,4,0,l);for(let h=0;h<=2;h++){let o=4-h;for(let r=-o;r<=o;r++)for(let a=-o;a<=o;a++)h>0&&Math.abs(r)<o&&Math.abs(a)<o||n(r,6+h,a,h===2?e.moss:Math.abs(r)===o&&Math.abs(a)===o?e.jungleleaves_o:e.jungle_planks)}for(let[h,o]of[[-4,-4],[4,-4],[-4,4],[4,4]])n(h,5,o,l);for(let h=0;h<18;h++){let o=h/18*Math.PI*2+t.r*3,r=4.6+u(h,1,15)*4.5,a=Math.round(Math.cos(o)*r),f=Math.round(Math.sin(o)*r),d=9+Math.floor(u(h,3,15)*11);for(let m=-1;m<=d;m++)n(a,m,f,m%3===0?e.moss:e.cactus);n(a+1,d-1,f,e.jungleleaves_o),n(a-1,d,f,e.jungleleaves_o),n(a,d+1,f,e.jungleleaves_o)}break}case"desert_oasis":{let l=e.lantern??e.glowstone,h=7;for(let o=-h;o<=h;o++)for(let r=-h;r<=h;r++){let a=o*o+r*r;a<=18?(n(o,-2,r,e.sandstone),n(o,-1,r,e.sand),n(o,0,r,e.water)):a<=44&&(n(o,-1,r,e.sandstone),n(o,0,r,u(o,r,6)<.55?e.grass:u(o,r,7)<.78?e.moss:e.sandstone_block))}for(let[o,r,a,f,d]of[[5,3,1,0,10],[-5,2,-1,0,9],[1,-6,0,-1,11],[-4,-4,-1,-1,8]]){let m=o,g=r;for(let _=1;_<=d;_++)(_===4||_===7)&&(m+=a,g+=f),n(m,_,g,e.jungletree);for(let[_,v]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]])n(m+_,d+1,g+v,e.leaves_o),n(m+_*2,d,g+v*2,e.leaves_o),(_===0||v===0)&&n(m+_*3,d-1,g+v*3,e.leaves_o);n(m,d+1,g,e.leaves_o)}n(5,1,-2,e.sandstone_block),n(5,2,-2,e.desert_stone_brick),n(5,3,-2,l);break}case"sandstone_arch":{let l=6+Math.floor(t.r*3),h=9+Math.floor(t.r*4);for(let o=-l;o<=l;o++){let r=Math.round(h*Math.cos(o/(l+1)*(Math.PI*.5))),f=Math.abs(o)>=l-1?-3:Math.max(r-2,3);for(let d=f;d<=r;d++)for(let m=-1;m<=1;m++){let[g,_]=p(o,m);n(g,d,_,d===r?e.desert_sandstone:u(o,d,m)<.35?e.sandstone_block:e.sandstone)}}break}case"windmill":{let h=e.lantern??e.glowstone,o=M.st==="meadow";c(-4,-5,-4,4,2,4,(v,b,x)=>u(v,x,b)<.35?e.cobble:e.stone_brick);for(let v=3;v<=16;v++){let b=v<10?3:2;for(let x=-b;x<=b;x++)for(let y=-b;y<=b;y++){if(!(Math.abs(x)===b||Math.abs(y)===b))continue;let T=Math.abs(x)===b&&Math.abs(y)===b,C=(v===6||v===12)&&(x===0&&Math.abs(y)===b||y===0&&Math.abs(x)===b);n(x,v,y,T?e.tree:C?e.glass:v===10?e.tree:e.planks)}}n(0,6,0,e.glowstone),n(0,12,0,e.glowstone);for(let v=0;v<=3;v++){let b=3-v;c(-b,17+v,-b,b,17+v,b,v===0?e.darkoak:e.pine_planks)}let[r,a]=p(0,-4);n(r,3,a,e.tree),n(r,2,a,e.chain??e.tree),n(r,1,a,h);let f=14,[d,m]=p(0,-3);n(d,f,m,e.darkoak);let[g,_]=p(0,-4);n(g,f,_,e.tree);for(let v=1;v<=8;v++){let b=[[v,0,0,1],[-v,0,0,-1],[0,v,-1,0],[0,-v,1,0]];for(let[x,y,w,T]of b){let[C,I]=p(x,-4);if(n(C,f+y,I,e.darkoak),v>=2){let[R,A]=p(x+w,-4);if(n(R,f+y+T,A,e.wool_white),v>=3&&v<=7){let[S,E]=p(x+w*2,-4);n(S,f+y+T*2,E,v===5?e.planks:e.wool_white)}}}}for(let v of[-5,5])for(let b=-2;b<=2;b++){let[x,y]=p(v,b);n(x,0,y,o?e.moss:e.dry_grass),Math.abs(b)<=1&&n(x,1,y,o?e.azalea_leaves??e.moss:e.dry_grass)}break}case"stone_ruin":{for(let h=-4;h<=4;h++)for(let o=-4;o<=4;o++)u(h,o,1)<.65&&n(h,0,o,u(h,o,2)<.45?e.mossycobble:e.stone_brick);for(let[h,o]of[[-4,-4],[4,-4],[-4,4],[4,4]]){let r=4+Math.floor(u(h,o,3)*5);for(let a=1;a<=r;a++)n(h,a,o,u(h,a,o)<.4?e.mossycobble:e.stone_brick)}for(let h=-4;h<=4;h++){let[o,r]=p(h,-4);n(o,5,r,e.stone_brick),u(h,5,9)<.4&&n(o,4,r,e.vine)}break}case"waterfall_cliff":{let l=M.st==="peaks",h=M.st==="cherry",o=M.st==="jungle",r=M.st==="taiga",a=(o?18:15)+Math.floor(t.r*9),f=o?6:5;for(let g=-4;g<=a;g++){let _=Math.max(2,Math.round(5.5-g/(a+2)*2.5));for(let v=-f;v<=f;v++)if(!(Math.abs(v)===f&&g>a*.65))for(let x=-_;x<=0;x++){let[y,w]=p(v,x),T=u(v,g,x),C=g%5===0&&x===0&&(o||r),I=g===a?l?e.snow:h||o||r?e.moss:e.grass:l&&g>a-3?e.snow:C?e.moss:T<(r||o?.42:.25)?e.mossycobble:T<.55?e.cobble:e.stone;n(y,g,w,I)}}for(let g=0;g<=a;g++)for(let _=-1;_<=1;_++){if(Math.abs(_)===1&&g>a-2)continue;let[v,b]=p(_,1);n(v,g,b,e.water)}let[d,m]=p(0,0);n(d,3,m,e.shroomlight);for(let g=-5;g<=5;g++)for(let _=1;_<=6;_++){let v=g*g+(_-3)*(_-3);if(v>18)continue;let[b,x]=p(g,_);n(b,-1,x,e.clay),n(b,0,x,v<=9?e.water:u(g,_,4)<.32?e.snow:e.mossycobble)}if(h||o||r){for(let g of[-f+1,f-1]){let[_,v]=p(g,1),b=o?7:4;for(let x=1;x<=b;x++)n(_,a-x,v,h?e.cherry_leaves_o:e.vine)}if(o||r){let[g,_]=p(-f+2,-1);for(let v=a+1;v<=a+5;v++)n(g,v,_,o?e.jungletree:e.pine);for(let v=-2;v<=2;v++)for(let b=-2;b<=2;b++)for(let x=0;x<=2;x++)v*v+b*b+x*x>5||n(g+v,a+5+x,_+b,o?e.jungleleaves_o:e.pine_needles_o)}}break}case"nether_fortress_arch":{let l=e.blackstone??e.basalt,h=e.gilded_blackstone??l,o=e.chain,r=e.lantern??e.shroomlight,a=7,f=16;for(let d of[-a,a]){for(let _=-5;_<=f+2;_++)for(let v=-1;v<=1;v++)for(let b=-2;b<=2;b++){let[x,y]=p(d+v,b),w=_===f+2&&(Math.abs(v)===1||Math.abs(b)===2);n(x,_,y,w?u(d+v,_,b)<.35?h:l:u(d+v,_,b)<.32?l:e.nether_brick)}let[m,g]=p(d,0);n(m,f+3,g,e.shroomlight),n(m,f+4,g,e.glowstone)}for(let d=-a;d<=a;d++){for(let m=-2;m<=2;m++){let[g,_]=p(d,m);n(g,f-2,_,Math.abs(m)===2?l:e.nether_brick),n(g,f-1,_,Math.abs(m)===2?u(d,m,5)<.2?h:l:e.nether_brick),Math.abs(m)===2&&!(d&1)&&n(g,f,_,l)}if(o!=null&&(d===-3||d===0||d===3)){let[m,g]=p(d,0);n(m,f-3,g,o),n(m,f-4,g,o),n(m,f-5,g,r)}}for(let d of[-a+2,a-2]){let[m,g]=p(d,0);for(let _=-2;_<=f-3;_++)n(m,_,g,e.lava)}break}case"coral_arch":{let l=e.sea_lantern??e.glowstone,h=8+Math.floor(t.r*3),o=14+Math.floor(t.r*4),r=[e.coral_blue,e.coral_pink,e.coral_purple,e.coral_yellow,e.coral_red??e.coral_pink];for(let a=-h-1;a<=h+1;a++){let f=Math.min(1,Math.abs(a)/(h+1.5)),d=Math.round(o*Math.cos(f*(Math.PI*.48))),m=Math.abs(a)>=h-1,g=m?-4:Math.max(d-3,4),_=m?2:1;for(let v=g;v<=d+1;v++)for(let b=-_;b<=_;b++){if(Math.abs(b)===2&&u(a,v,b)<.45)continue;let[x,y]=p(a,b),w=b===0&&(v===d||m&&v===5)&&Math.abs(a)%3===0,T=r[(Math.floor((a+v+24)/2)%5+5)%5];n(x,v,y,w?l:T)}if(Math.abs(a)%3===0){let[v,b]=p(a,0),x=r[(Math.abs(a)+2)%5],y=2+Math.floor(u(a,7,11)*4);for(let w=1;w<=y;w++)n(v,d+1+w,b,w===y&&e.sea_pickle!=null?e.sea_pickle:x)}}break}case"ice_spire_cluster":{for(let l=0;l<6;l++){let h=Math.round((u(l,1,27)-.5)*11),o=Math.round((u(l,2,27)-.5)*11),r=10+Math.floor(u(l,3,27)*16);for(let a=-2;a<=r;a++){let f=a<r*.3?2:a<r*.68?1:0;for(let d=-f;d<=f;d++)for(let m=-f;m<=f;m++){if(Math.abs(d)+Math.abs(m)>f)continue;let g=a>=r-1?e.snow:d===0&&m===0&&a<r-2?e.blue_ice:e.packed_ice;n(h+d,a,o+m,g)}}}n(0,1,0,e.packed_ice),n(0,2,0,e.glowstone),n(0,3,0,e.blue_ice);break}case"plains_cottage":{let l=M.st==="meadow",h=e.lantern??e.glowstone,o=l?e.wool_white:e.planks,r=l?e.darkoak:e.tree,a=l?e.darkoak:e.pine_planks;c(-5,-5,-4,5,0,4,(v,b,x)=>u(v,x,b)<.45?e.cobble:e.stone_brick);let f=l?5:4;for(let v=1;v<=f;v++)for(let b=-4;b<=4;b++)for(let x=-3;x<=3;x++){if(!(Math.abs(b)===4||Math.abs(x)===3))continue;let w=Math.abs(b)===4&&Math.abs(x)===3,T=(v===2||v===3)&&(Math.abs(b)===2&&Math.abs(x)===3||Math.abs(x)===1&&Math.abs(b)===4),[C,I]=p(b,x);n(C,v,I,w?r:T?e.glass:v===1&&l?e.stone_brick:o)}n(0,2,0,e.glowstone),n(0,3,0,e.glowstone);for(let v=0;v<=4;v++)for(let b=-5;b<=5;b++)for(let x=-4+v;x<=4-v;x++){if(v>0&&Math.abs(b)<5&&Math.abs(x)<4-v)continue;let[y,w]=p(b,x);n(y,f+1+v,w,Math.abs(b)===5?r:a)}let[d,m]=p(3,2);for(let v=1;v<=f+6;v++)n(d,v,m,v%3===0?e.cobble:e.stone_brick);let[g,_]=p(0,-4);if(n(g,f,_,r),n(g,f-1,_,h),l)for(let v of[-2,2])for(let b of[-4,4]){let[x,y]=p(v,b);n(x,1,y,e.azalea_leaves??e.moss)}else for(let v=5;v<=7;v++)for(let b=-2;b<=0;b++){let[x,y]=p(v,b);n(x,1,y,e.dry_grass),v===6&&b===-1&&n(x,2,y,e.dry_grass)}break}case"coastal_villa":{let l=e.lantern??e.glowstone;c(-7,-7,-5,7,0,5,(h,o,r)=>u(h,r,o)<.35?e.cobble:e.stone_brick);for(let h=-7;h<=7;h++){let[o,r]=p(h,-5);n(o,1,r,h%3===0?e.sandstone_block:e.azalea_leaves??e.moss),(h===-6||h===6)&&n(o,2,r,l)}for(let h=1;h<=6;h++)for(let o=-6;o<=6;o++)for(let r=-3;r<=3;r++){if(Math.abs(o)!==6&&Math.abs(r)!==3)continue;let a=Math.abs(o)===6&&Math.abs(r)===3,f=(h===2||h===3||h===5)&&(Math.abs(o)===3||o===0||Math.abs(r)===1),[d,m]=p(o,r);n(d,h,m,a?e.sandstone_block:f?e.glass:e.wool_white)}for(let h=7;h<=11;h++)for(let o=-4;o<=4;o++)for(let r=-1;r<=4;r++){if(Math.abs(o)!==4&&r!==-1&&r!==4)continue;let a=Math.abs(o)===4&&(r===-1||r===4),f=(h===8||h===9)&&(Math.abs(o)===2||r===1||r===2),[d,m]=p(o,r);n(d,h,m,a?e.sandstone_block:f?e.glass:e.wool_white)}n(0,2,0,e.glowstone),n(0,5,0,e.glowstone),n(0,8,1,e.glowstone);for(let h=0;h<=2;h++)for(let o=-7+h;o<=7-h;o++)for(let r=-4+h;r<=4-h;r++){if(r>=-1&&Math.abs(o)<=4)continue;let[a,f]=p(o,r);n(a,7+h,f,o+h&1?e.tc_orange:e.brick)}for(let h=0;h<=3;h++)for(let o=-5+h;o<=5-h;o++)for(let r=-2+h;r<=5-h;r++){let[a,f]=p(o,r);n(a,12+h,f,o+r&1?e.tc_orange:e.brick)}for(let h of[-4,4]){let[o,r]=p(h,-2);n(o,7,r,e.sandstone_block),n(o,8,r,l)}break}case"taiga_cabin":{let l=e.lantern??e.shroomlight;c(-6,-5,-5,6,0,5,(r,a,f)=>u(r,f,a)<.5?e.mossycobble:e.cobble);for(let r=1;r<=5;r++)for(let a=-5;a<=5;a++)for(let f=-4;f<=4;f++){if(Math.abs(a)!==5&&Math.abs(f)!==4)continue;let d=Math.abs(a)===5&&Math.abs(f)===4,m=(r===2||r===3)&&(Math.abs(a)===2&&Math.abs(f)===4||Math.abs(f)===1&&Math.abs(a)===5),[g,_]=p(a,f);n(g,r,_,d?e.darkoak:m?e.glass:r===1?e.mossycobble:e.pine)}n(0,2,0,e.glowstone),n(0,3,0,e.glowstone);for(let r=0;r<=5;r++)for(let a=-6;a<=6;a++)for(let f=-5+r;f<=5-r;f++){if(r>0&&Math.abs(a)<6&&Math.abs(f)<5-r)continue;let[d,m]=p(a,f);n(d,6+r,m,M.st==="peaks"&&r>=2?e.snow:Math.abs(a)===6?e.darkoak:e.pine_planks)}let[h,o]=p(4,2);for(let r=1;r<=13;r++)if(n(h,r,o,r%3===0?e.mossycobble:e.cobble),r<=6){let[a,f]=p(4,3);n(a,r,f,e.stone_brick)}for(let r of[-2,2]){let[a,f]=p(r,-5);for(let g=1;g<=4;g++)n(a,g,f,e.pine);n(a,4,f,e.darkoak);let[d,m]=p(r,-6);n(d,3,m,l)}for(let r=-2;r<=2;r++){let[a,f]=p(r,-5);n(a,5,f,e.pine_planks)}for(let r=1;r<=2;r++)for(let a=-1;a<=1;a++){let[f,d]=p(-6,a);n(f,r,d,e.pine)}break}case"woodland_tower":{let l=e.lantern??e.glowstone;c(-5,-5,-5,5,1,5,(h,o,r)=>u(h,r,o)<.45?e.mossycobble:e.cobble);for(let h=2;h<=13;h++)for(let o=-4;o<=4;o++)for(let r=-4;r<=4;r++){if(Math.abs(o)!==4&&Math.abs(r)!==4)continue;let a=Math.abs(o)===4&&Math.abs(r)===4,f=(h===4||h===5||h===9||h===10)&&(Math.abs(o)<=1||Math.abs(r)<=1),d=u(o,h,r)<.28;n(o,h,r,a?e.darkoak:f?e.glass:h===7?e.darkoak:d?e.mossycobble:e.stone_brick)}n(0,4,0,e.glowstone),n(0,9,0,e.glowstone);for(let h=0;h<=4;h++)for(let o=-5+h;o<=5-h;o++)for(let r=-5+h;r<=5-h;r++)n(o,14+h,r,h===0?e.mossycobble:e.darkoak);for(let[h,o]of[[-5,-5],[5,-5],[-5,5],[5,5]])n(h,13,o,e.chain??e.darkoak),n(h,12,o,l);for(let[h,o]of[[5,1],[-5,-1],[2,5],[-2,-5]])for(let r=5;r<=12;r++)u(h,r,o)<.72&&n(h,r,o,e.vine);break}case"cherry_pagoda":{let l=e.lantern??e.shroomlight,h=e.chain;c(-6,-5,-6,6,0,6,(r,a,f)=>u(r,f,a)<.25?e.mossycobble:e.stone_brick);let o=[[5,1,4],[4,6,4],[3,11,4],[2,16,3]];for(let[r,a,f]of o){for(let m=a;m<a+f;m++)for(let g=-r;g<=r;g++)for(let _=-r;_<=r;_++){if(Math.abs(g)!==r&&Math.abs(_)!==r)continue;let v=Math.abs(g)===r&&Math.abs(_)===r,b=(m===a+1||m===a+2)&&(Math.abs(g)<=1||Math.abs(_)<=1);n(g,m,_,v?e.crimson_stem:b?e.glass:e.wool_white)}n(0,a+1,0,e.glowstone),n(0,a+2,0,e.shroomlight);let d=r+2;for(let m=-d;m<=d;m++)for(let g=-d;g<=d;g++){if(Math.max(Math.abs(m),Math.abs(g))<r)continue;let _=Math.abs(m)===d&&Math.abs(g)===d,v=Math.abs(m)===d||Math.abs(g)===d;n(m,a+f+(_?1:0),g,_||v&&!(m+g&1)?e.cherry_leaves_o:e.darkoak)}if(r>=3)for(let m of[-d,d])for(let g of[-d,d])h!=null&&n(m,a+f,g,h),n(m,a+f-1,g,l)}c(-1,20,-1,1,20,1,e.darkoak),n(0,21,0,e.shroomlight),n(0,22,0,e.crimson_stem),n(0,23,0,e.gilded_blackstone??e.tc_yellow);break}case"mineshaft_portal":{let l=e.lantern??e.glowstone,h=[e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_brown];for(let a=-4;a<=9;a++){let f=h[(Math.floor(a/2)%h.length+h.length)%h.length];for(let d=-6;d<=6;d++)for(let m=-5;m<=1;m++){if(Math.abs(d)<=2&&a>=0&&a<=4&&m>=-3||a>7&&(Math.abs(d)===6||m===1))continue;let[g,_]=p(d,m);n(g,a,_,u(d,a,m)<.09?e.gilded_blackstone??e.tc_yellow:f)}}for(let a of[-1,2]){for(let f of[-3,3])for(let d=0;d<=5;d++){let[m,g]=p(f,a);n(m,d,g,e.darkoak)}for(let f=-3;f<=3;f++){let[d,m]=p(f,a);n(d,5,m,e.darkoak)}}for(let a=-2;a<=6;a++)for(let f=-1;f<=1;f++){let[d,m]=p(f,a);n(d,0,m,a&1?e.stone:e.planks)}let[o,r]=p(0,2);n(o,4,r,e.chain??e.darkoak),n(o,3,r,l);break}case"ruined_portal":{let l=e.amethyst??e.coral_purple,h=e.gilded_blackstone??e.tc_yellow,o=e.magma??e.glowstone,r=e.lantern??e.shroomlight,a=e.chain,f=e.weeping_vines;c(-7,-4,-5,7,0,5,(d,m,g)=>{let _=u(d,g,m);return _<.24?e.netherrack:_<.48?e.obsidian:_<.64?o:_<.78?e.blackstone??e.nether_brick:e.nether_brick});for(let d=-5;d<=5;d++)for(let m=-2;m<=2;m++){let[g,_]=p(d,m);n(g,1,_,Math.abs(m)===2?e.blackstone??e.nether_brick:Math.abs(d)===5?h:e.nether_brick)}for(let d=1;d<=16;d++)for(let m of[-5,5])for(let g of[0,m<0?1:-1]){let[_,v]=p(m+g,0);d>12&&m>0&&u(m+g,d,1)<.52||n(_,d,v,d===16||d===8?h:e.obsidian)}for(let d=-5;d<=5;d++){let[m,g]=p(d,0);if(d<=3&&n(m,16,g,Math.abs(d)<=1?h:e.obsidian),d<=2&&f!=null&&Math.abs(d)===2)for(let _=1;_<=3;_++)n(m,16-_,g,f)}for(let d=2;d<=14;d++)for(let m=-3;m<=3;m++){if(d>11&&m>1)continue;let[g,_]=p(m,0);n(g,d,_,m===0&&(d===5||d===10)?e.shroomlight:l)}for(let d of[-6,6]){let[m,g]=p(d,0);n(m,11,g,e.blackstone??e.obsidian),a!=null&&n(m,10,g,a),n(m,9,g,r)}break}case"stone_aqueduct":{let l=e.lantern??e.glowstone,h=e.chain,o=12,r=16;for(let a of[-13,0,13])for(let f=-7;f<=o;f++){let d=f<1||f>=o-1;for(let m=-2;m<=2;m++)for(let g=-2;g<=2;g++){if(!d&&Math.abs(m)===2&&Math.abs(g)===2)continue;let[_,v]=p(a+m,g),b=u(a+m,f,g),x=f<=1&&b<.45?e.mossycobble:f%4===0?e.stone_block:b<.25?e.cobble:e.stone_brick;n(_,f,v,x)}}for(let a=-r;a<=r;a++){let f=Math.abs(a+6.5),d=Math.abs(a-6.5),m=Math.min(f,d),_=Math.abs(a)<13?Math.min(o,Math.round(6+Math.sqrt(Math.max(0,24-m*m)))):o-2;for(let v=_;v<=o+2;v++)for(let b=-2;b<=2;b++){let[x,y]=p(a,b);if(v===o+2){Math.abs(b)===2&&!(a&1)&&n(x,v,y,e.stone_block);continue}if(v===o+1){n(x,v,y,Math.abs(b)<=1?e.water:e.stone_brick);continue}let w=u(a,v,b);n(x,v,y,v===_?e.stone_block:w<.22?e.mossycobble:e.stone_brick)}if(Math.abs(a)%5===2){let[v,b]=p(a,3);for(let x=o-3;x<=o;x++)n(v,x,b,e.vine)}}for(let a of[-6,7]){let[f,d]=p(a,0);h!=null&&n(f,o-2,d,h),n(f,o-3,d,l)}for(let a of[-13,0,13])for(let f of[-2,2]){let[d,m]=p(a,f);n(d,o+3,m,l)}break}case"stone_watchtower":{let l=e.lantern??e.glowstone;c(-5,-6,-5,5,1,5,(h,o,r)=>u(h,r,o)<.35?e.cobble:e.stone_brick);for(let h=2;h<=14;h++)for(let o=-4;o<=4;o++)for(let r=-4;r<=4;r++){if(Math.abs(o)!==4&&Math.abs(r)!==4)continue;let a=Math.abs(o)===4&&Math.abs(r)===4,f=(h===6||h===7||h===11||h===12)&&(o===0||r===0),[d,m]=p(o,r);n(d,h,m,a?e.stone_block:f?e.glass:u(o,h,r)<.22?e.mossycobble:e.stone_brick)}n(0,6,0,e.glowstone),n(0,11,0,e.glowstone),c(-5,14,-5,5,15,5,(h,o,r)=>Math.abs(h)===5||Math.abs(r)===5?e.stone_brick:e.planks);for(let h=-5;h<=5;h++)for(let o=-5;o<=5;o++)(Math.abs(h)===5||Math.abs(o)===5)&&!(h+o&1)&&n(h,16,o,e.stone_block);for(let[h,o]of[[-3,-3],[3,-3],[-3,3],[3,3]])for(let r=16;r<=19;r++)n(h,r,o,e.tree);n(0,17,0,e.glowstone),n(0,18,0,l);for(let h=0;h<=3;h++){let o=4-h;c(-o,19+h,-o,o,19+h,o,h===0?e.darkoak:e.pine_planks)}for(let h=8;h<=13;h++){let[o,r]=p(0,-5);n(o,h,r,h===8?e.tc_yellow:e.wool_red)}break}case"woodland_manor":{let l=e.lantern??e.glowstone,h=e.chain;c(-9,-6,-6,9,1,6,(a,f,d)=>u(a,d,f)<.4?e.mossycobble:e.cobble);for(let a=2;a<=10;a++)for(let f=-8;f<=8;f++)for(let d=-5;d<=5;d++){if(Math.abs(f)!==8&&Math.abs(d)!==5)continue;let m=Math.abs(f)===8||Math.abs(f)===4||Math.abs(f)===0&&Math.abs(d)===5,g=(a>=3&&a<=5||a>=7&&a<=9)&&!m&&(Math.abs(f)===2||Math.abs(f)===6||Math.abs(d)<=2&&Math.abs(f)===8),[_,v]=p(f,d),b=a===6||m?e.darkoak:g?e.glass:a<=3&&u(f,a,d)<.35?e.cobble:e.planks;n(_,a,v,b)}for(let a of[-6,-2,2,6]){let[f,d]=p(a,0);n(f,4,d,e.glowstone),n(f,8,d,e.glowstone)}for(let a=0;a<=5;a++)for(let f=-9;f<=9;f++)for(let d=-6+a;d<=6-a;d++){if(a>0&&Math.abs(f)<9&&Math.abs(d)<6-a)continue;let[m,g]=p(f,d);n(m,11+a,g,Math.abs(f)===9||a===0?e.cobble:e.darkoak)}for(let a=2;a<=14;a++)for(let f=-3;f<=3;f++){let[d,m]=p(f,-6),g=14-Math.abs(f);if(a>g||Math.abs(f)<=1&&a<=5)continue;let v=Math.abs(f)<=1&&a>=8&&a<=10;n(d,a,m,a===g?e.cobble:v?e.glass:e.darkoak)}let[o,r]=p(0,-5);n(o,9,r,e.glowstone);for(let a of[-3,3]){let[f,d]=p(a,-7);n(f,6,d,e.darkoak),h!=null&&n(f,5,d,h),n(f,4,d,l)}break}case"taiga_watchtower":{let l=e.lantern??e.shroomlight,h=e.chain;c(-4,-6,-4,4,3,4,(o,r,a)=>u(o,a,r)<.55?e.mossycobble:e.cobble);for(let o=4;o<=16;o++){for(let r of[-3,3])for(let a of[-3,3])n(r,o,a,e.pine);if(o===8||o===12||o===15)for(let r=-3;r<=3;r++)n(r,o,-3,e.pine_planks),n(r,o,3,e.pine_planks),n(-3,o,r,e.pine_planks),n(3,o,r,e.pine_planks);n(0,o,0,e.darkoak),o%2===0?n(1,o,0,e.pine_planks):n(-1,o,0,e.pine_planks)}c(-5,16,-5,5,16,5,e.pine_planks);for(let o=-5;o<=5;o++)for(let r of[-5,5])n(o,17,r,Math.abs(o)%2===1?e.darkoak:e.pine_planks),n(r,17,o,Math.abs(o)%2===1?e.darkoak:e.pine_planks);for(let[o,r]of[[-5,-5],[5,-5],[-5,5],[5,5]])n(o,18,r,e.pine),n(o,19,r,e.pine),n(o,20,r,e.darkoak),h!=null&&n(o,15,r,h),n(o,14,r,l);for(let o=17;o<=19;o++)for(let r=-2;r<=2;r++)for(let a=-2;a<=2;a++){if(Math.abs(r)!==2&&Math.abs(a)!==2)continue;let f=Math.abs(r)===2&&Math.abs(a)===2;n(r,o,a,f?e.pine:e.glass)}n(0,18,0,e.glowstone),n(0,19,0,e.shroomlight);for(let o=0;o<=4;o++){let r=5-o;c(-r,20+o,-r,r,20+o,r,o===0?e.darkoak:e.pine_planks)}break}case"alpine_castle":{let l=e.lantern??e.glowstone;c(-7,-6,-6,7,1,6,(r,a,f)=>u(r,f,a)<.35?e.mossycobble:e.cobble);for(let r=2;r<=10;r++)for(let a=-6;a<=6;a++)for(let f=-5;f<=5;f++){if(Math.abs(a)!==6&&Math.abs(f)!==5)continue;let d=Math.abs(a)===6&&Math.abs(f)===5,m=(r===5||r===6)&&(Math.abs(a)===2&&Math.abs(f)===5||Math.abs(f)===0&&Math.abs(a)===6),[g,_]=p(a,f);n(g,r,_,d?e.stone_block:m?e.glass:u(a,r,f)<.22?e.mossycobble:e.stone_brick)}n(0,5,0,e.glowstone),c(-6,10,-5,6,10,5,e.stone_brick);for(let r=-6;r<=6;r++)for(let a=-5;a<=5;a++)if((Math.abs(r)===6||Math.abs(a)===5)&&!(r+a&1)){let[f,d]=p(r,a);n(f,11,d,e.stone_block)}for(let r=2;r<=19;r++)for(let a=-6;a<=-1;a++)for(let f=-5;f<=0;f++){if(a!==-6&&a!==-1&&f!==-5&&f!==0)continue;let d=(a===-6||a===-1)&&(f===-5||f===0);if(r>=15&&r<=18&&!d&&(a===-4||a===-3||f===-3||f===-2))continue;let[g,_]=p(a,f);n(g,r,_,d?e.stone_block:u(a,r,f)<.2?e.mossycobble:e.stone_brick)}let[h,o]=p(-3,-2);n(h,18,o,e.chain??e.darkoak),n(h,17,o,e.glowstone),n(h,16,o,l);for(let r=0;r<=4;r++)for(let a=-7+r;a<=0-r;a++)for(let f=-6+r;f<=1-r;f++){let[d,m]=p(a,f);n(d,20+r,m,r===0?e.darkoak:r%2===1?e.wool_red:e.brick)}for(let[r,a]of[[6,3],[6,-3],[2,5],[-2,5]]){let[f,d]=p(r,a+1);for(let m=3;m<=9;m++)u(r,m,a)<.65&&n(f,m,d,e.vine);n(f,1,d,e.azalea_leaves??e.moss)}break}case"cherry_pavilion":{let l=e.lantern??e.shroomlight,h=e.chain;for(let a=-7;a<=7;a++)for(let f=-7;f<=7;f++){let d=a*a+f*f;if(d>52)continue;n(a,-4,f,e.stone),n(a,-3,f,e.cobble),n(a,-2,f,e.clay),Math.abs(a)<=4&&Math.abs(f)<=4?(n(a,-1,f,e.stone_brick),n(a,0,f,Math.abs(a)===4||Math.abs(f)===4?e.stone_block:e.planks)):d<=40?(n(a,-1,f,e.clay),n(a,0,f,e.water)):(n(a,-1,f,e.mossycobble),n(a,0,f,u(a,f,3)<.55?e.moss:e.mossycobble))}for(let a=4;a<=7;a++)for(let f=-1;f<=1;f++){let[d,m]=p(f,a);n(d,0,m,Math.abs(f)===1?e.crimson_stem:e.stone_brick)}for(let a of[-4,4])for(let f of[-4,4]){for(let d=1;d<=6;d++)n(a,d,f,e.crimson_stem);n(a,1,f,e.stone_brick)}n(0,1,0,e.stone_block),n(0,2,0,e.shroomlight),n(0,3,0,l);for(let a=0;a<=4;a++){let f=6-a;for(let d=-f;d<=f;d++)for(let m=-f;m<=f;m++){if(a>0&&Math.abs(d)<f&&Math.abs(m)<f)continue;let g=Math.abs(d)===f&&Math.abs(m)===f,_=a===0&&g?1:0,v=g||a>=3?e.cherry_leaves_o:e.darkoak;n(d,7+a+_,m,v)}}for(let a of[-6,6])for(let f of[-6,6])h!=null&&n(a,7,f,h),n(a,6,f,l);n(0,12,0,e.shroomlight),n(0,13,0,e.crimson_stem);let[o,r]=p(-6,-5);for(let a=0;a<=6;a++)n(o,a,r,e.cherry_log);for(let a=-2;a<=2;a++)for(let f=-2;f<=2;f++)for(let d=0;d<=2;d++)a*a+f*f+d*d>6||n(o+a,6+d,r+f,e.cherry_leaves_o);break}case"alpine_observatory":{let l=e.sea_lantern??e.glowstone;c(-6,-6,-6,6,3,6,(h,o,r)=>o===3?e.snow:u(h,r,o)<.35?e.packed_ice:e.stone_brick);for(let h=4;h<=15;h++){let o=h<10?5:4;for(let r=-o;r<=o;r++)for(let a=-o;a<=o;a++){if(Math.abs(r)!==o&&Math.abs(a)!==o)continue;let f=Math.abs(r)===o&&Math.abs(a)===o,d=(h===7||h===8||h===12||h===13)&&(Math.abs(r)<=1||Math.abs(a)<=1);n(r,h,a,f?e.blue_ice:d?e.glass:h%4===0?e.stone_block:e.packed_ice)}}n(0,7,0,l),n(0,12,0,l),c(-5,16,-5,5,16,5,e.stone_brick);for(let[h,o]of[[-5,-5],[5,-5],[-5,5],[5,5]])for(let r=17;r<=21;r++)n(h,r,o,r===21?e.snow:e.blue_ice);for(let h=17;h<=23;h++){let o=h-17,r=o<=2?4:o===3?3:o===4?2:1;for(let a=-r;a<=r;a++)for(let f=-r;f<=r;f++){let d=a*a+f*f;if(d>r*r+1)continue;let m=d>=(r-1)*(r-1);n(a,h,f,m?a===0||f===0?e.blue_ice:e.glass:l)}}n(0,24,0,e.snow),n(0,25,0,l);break}case"ice_cathedral":{let l=e.sea_lantern??e.glowstone;c(-9,-6,-6,9,1,6,(h,o,r)=>o===1?e.snow:u(h,r,o)<.32?e.blue_ice:e.packed_ice);for(let h=2;h<=14;h++)for(let o=-5;o<=5;o++)for(let r=-4;r<=4;r++){if(Math.abs(o)!==5&&Math.abs(r)!==4||Math.abs(o)<=2&&h<=10-Math.abs(o))continue;let[f,d]=p(o,r),m=(Math.abs(o)===3||Math.abs(r)===0)&&h%3===0;n(f,h,d,m?l:u(o,h,r)<.45?e.blue_ice:e.packed_ice)}for(let h=14;h<=28;h++){let o=1-(h-14)/15,r=Math.max(0,Math.round(o*3.2));for(let a=-r;a<=r;a++)for(let f=-r;f<=r;f++){if(Math.abs(a)+Math.abs(f)>r+(r>=2?1:0))continue;let d=a===0&&f===0&&h%2===0;n(a,h,f,d?l:h>=26?e.snow:Math.abs(a)===r||Math.abs(f)===r?e.blue_ice:e.packed_ice)}}for(let h of[-7,7])for(let o=2;o<=23;o++){let r=o<12?2:o<19?1:0;for(let a=-r;a<=r;a++)for(let f=-r;f<=r;f++){if(r===2&&Math.abs(a)===2&&Math.abs(f)===2)continue;let[d,m]=p(h+a,f);n(d,o,m,a===0&&f===0&&(o===8||o===14||o===20)?l:o>=22?e.snow:u(h+a,o,f)<.48?e.blue_ice:e.packed_ice)}}n(0,2,0,e.blue_ice),n(0,3,0,l),n(0,4,0,e.glass);break}case"frozen_beacon":{let l=e.sea_lantern??e.glowstone;c(-5,-6,-5,5,2,5,(h,o,r)=>o===2?e.snow:u(h,r,o)<.35?e.packed_ice:e.stone_brick);for(let h=3;h<=16;h++){let o=h<9?3:2,r=(Math.floor(h/3)&1)===0;for(let a=-o;a<=o;a++)for(let f=-o;f<=o;f++){if(a*a+f*f>o*o+1)continue;let d=u(a,h,f)<.28;n(a,h,f,d?e.blue_ice:r?e.packed_ice:e.stone_brick)}}c(-4,16,-4,4,16,4,e.stone_brick);for(let[h,o]of[[-4,-2],[4,2],[-2,4],[2,-4],[-4,3],[4,-3]])n(h,15,o,e.blue_ice),n(h,14,o,e.ice);for(let h=17;h<=20;h++)for(let o=-2;o<=2;o++)for(let r=-2;r<=2;r++){let a=Math.abs(o)===2||Math.abs(r)===2,f=Math.abs(o)===2&&Math.abs(r)===2;n(o,h,r,f?e.blue_ice:a?e.glass:h===18||h===19?e.glowstone:l)}c(-3,21,-3,3,21,3,e.packed_ice),c(-2,22,-2,2,22,2,e.snow),c(-1,23,-1,1,23,1,e.blue_ice),n(0,24,0,l);break}case"mineshaft_trestle":{let l=e.lantern??e.glowstone,h=e.chain,o=8,r=14;for(let g of[-r,r])for(let _=-6;_<=o;_++){let v=_<2?3:2;for(let b=-v;b<=v;b++)for(let x=-v;x<=v;x++){let[y,w]=p(g+b,x),T=_%3===0?e.tc_red:_%3===1?e.tc_orange:e.tc_yellow;n(y,_,w,u(g+b,_,x)<.08?e.gilded_blackstone??e.tc_yellow:T)}}for(let g of[-10,-4,4,10])for(let _=-6;_<=o;_++){for(let v of[-2,2]){let[b,x]=p(g,v);n(b,_,x,e.darkoak)}if(_===0||_===4||_===o-1)for(let v=-2;v<=2;v++){let[b,x]=p(g,v);n(b,_,x,e.planks)}}for(let g=-r;g<=r;g++){for(let _=-2;_<=2;_++){let[v,b]=p(g,_);n(v,o,b,Math.abs(_)===2?e.darkoak:g&1?e.pine_planks:e.planks),Math.abs(_)===2&&g%3===0&&n(v,o+1,b,e.darkoak)}if(g===-7||g===7)for(let _ of[-2,2]){let[v,b]=p(g,_);h!=null&&n(v,o-1,b,h),n(v,o-2,b,l)}}for(let g=o+1;g<=o+8;g++){let _=g===o+2||g===o+6;for(let v=-3;v<=3;v++)for(let b=-3;b<=3;b++){let x=v*v+b*b;x>11||x<5||n(v,g,b,_?e.basalt:e.planks)}}for(let g=0;g<=3;g++){let _=4-g;for(let v=-_;v<=_;v++)for(let b=-_;b<=_;b++)v*v+b*b>_*_+1||n(v,o+9+g,b,g===0?e.darkoak:e.tc_brown)}let[a,f]=p(0,-4);n(a,o+3,f,e.darkoak),n(a,o+2,f,e.water),n(a,o+1,f,e.water);let[d,m]=p(0,4);n(d,o+2,m,e.darkoak),n(d,o+1,m,l);break}case"desert_obelisk":{let l=e.lantern??e.glowstone,h=e.gilded_blackstone??e.tc_yellow;for(let o=-11;o<=11;o++)for(let r=-4;r<=4;r++){let[a,f]=p(o,r);n(a,-4,f,e.sandstone),n(a,-3,f,e.sandstone),n(a,-2,f,e.sandstone),n(a,-1,f,e.sandstone),n(a,0,f,Math.abs(r)===4?e.desert_stone_brick:Math.abs(o)<=3?e.sandstone_block:e.desert_sandstone)}for(let o of[-7,7]){let[r,a]=p(o,0);c(r-2,0,a-2,r+2,2,a+2,(f,d)=>d===2?e.tc_orange:e.desert_stone_brick);for(let f=3;f<=19;f++){let d=f<12?2:1,m=f===6||f===11||f===15?e.tc_orange:f===7||f===16?h:f%4===0?e.desert_stone_brick:e.sandstone_block;for(let g=-d;g<=d;g++)for(let _=-d;_<=d;_++)d===2&&Math.abs(g)===2&&Math.abs(_)===2||n(r+g,f,a+_,m)}c(r-1,20,a-1,r+1,20,a+1,h),n(r,21,a,e.glowstone),n(r,22,a,e.shroomlight);for(let f of[-3,3]){let[d,m]=p(o,f);n(d,1,m,e.desert_stone_brick),n(d,2,m,e.tc_orange),n(d,3,m,l)}}break}case"jungle_ziggurat":{let l=e.lantern??e.shroomlight;c(-13,-7,-13,13,-1,13,(o,r,a)=>u(o,a,r)<.55?e.mossycobble:e.cobble);let h=[[12,0,4],[9,4,4],[6,8,4],[4,12,3]];for(let[o,r,a]of h){for(let f=r;f<r+a;f++)for(let d=-o;d<=o;d++)for(let m=-o;m<=o;m++){if(f>r&&Math.abs(d)<o-1&&Math.abs(m)<o-1)continue;let g=Math.abs(d)===o&&Math.abs(m)===o,_=f===r+a-1,v=u(d,f,m),b=g?e.stone_block:_&&v<.45?e.moss:v<.48?e.mossycobble:v<.8?e.stone_brick:e.cobble;n(d,f,m,b)}for(let f of[-o,o])for(let d of[-o,o])n(f,r+a,d,e.mossycobble),n(f,r+a+1,d,o>=9?e.shroomlight:l)}for(let o=0;o<=14;o++){let r=13-Math.floor(o*.68);for(let a=-2;a<=2;a++){let d=Math.abs(a)===2?e.mossycobble:e.stone_brick;n(a,o,-r,d),n(a,o,r,d),n(-r,o,a,d),n(r,o,a,d)}}for(let o=15;o<=18;o++)for(let r of[-2,2])for(let a of[-2,2])n(r,o,a,e.stone_brick);c(-3,19,-3,3,19,3,(o,r,a)=>u(o,a,2)<.4?e.moss:e.mossycobble),c(-1,15,-1,1,17,1,e.shroomlight),n(0,20,0,e.mossycobble),n(0,21,0,e.shroomlight);for(let o=0;o<36;o++){let r=o&3,a=o%3,f=a===0?12:a===1?9:6,d=a===0?4:a===1?8:12,m=Math.round((u(o,1,19)-.5)*(f*1.6));if(Math.abs(m)<=2)continue;let[g,_]=r===0?[m,-f-1]:r===1?[m,f+1]:r===2?[-f-1,m]:[f+1,m],v=2+Math.floor(u(o,2,19)*4);for(let b=0;b<v;b++)n(g,d-b,_,e.vine)}break}case"bastion_keep":{let l=e.blackstone??e.basalt,h=e.gilded_blackstone??l,o=e.magma??e.glowstone,r=e.chain,a=e.lantern??e.shroomlight,f=e.weeping_vines;c(-10,-7,-10,10,1,10,(d,m,g)=>u(d,g,m)<.16?o:u(d,g,m+1)<.65?l:e.nether_brick);for(let d=2;d<=17;d++)for(let m=-9;m<=9;m++)for(let g=-9;g<=9;g++){if(Math.abs(m)!==9&&Math.abs(g)!==9)continue;let _=Math.abs(m)>=7&&Math.abs(g)>=7;if(Math.abs(m)<=1&&Math.abs(g)===9&&d<=15||Math.abs(g)<=2&&Math.abs(m)===9&&d<=7)continue;let[x,y]=p(m,g),w=(d===6||d===12||d===16)&&(_||(m+g&1)===0);n(x,d,y,w?h:u(m,d,g)<.68?l:e.nether_brick)}for(let d of[-9,9]){for(let m=0;m<=15;m++)for(let g=-1;g<=1;g++){let[_,v]=p(g,d),[b,x]=p(g,d>0?d-1:d+1);n(b,m,x,m%4===0?h:l),(g===0||m<13)&&n(_,m,v,e.lava)}for(let m=-2;m<=2;m++){let[g,_]=p(m,d>0?d+1:d-1);n(g,0,_,Math.abs(m)<=1?e.lava:o)}}for(let d of[-8,8])for(let m of[-8,8]){for(let v=17;v<=23;v++)for(let b=-2;b<=2;b++)for(let x=-2;x<=2;x++){if(!(Math.abs(b)===2||Math.abs(x)===2)&&v>18||v===23&&(b+x&1)===1)continue;let[w,T]=p(d+b,m+x);n(w,v,T,(v===21||v===23)&&u(b,v,x)<.45?h:l)}let[g,_]=p(d,m);n(g,19,_,e.nether_brick),n(g,20,_,e.shroomlight),n(g,21,_,e.glowstone)}for(let d of[-10,10]){for(let m of[-3,3]){let[g,_]=p(d,m);n(g,12,_,l),r!=null&&(n(g,11,_,r),n(g,10,_,r)),n(g,9,_,a)}if(f!=null){let[m,g]=p(d,0);for(let _=0;_<4;_++)n(m,15-_,g,f)}}break}}return i}var xe=6,ae=32,Ji=class{constructor(t){let e=t.length,i=[];for(let m=0;m<e;m++){let g=t[(m-1+e)%e],_=t[m],v=t[(m+1)%e],b=t[(m+2)%e];for(let x=0;x<16;x++){let y=x/16,w=y*y,T=w*y,C=(I,R,A,S)=>.5*(2*R+(-I+A)*y+(2*I-5*R+4*A-S)*w+(-I+3*R-3*A+S)*T);i.push([C(g[0],_[0],v[0],b[0]),C(g[1],_[1],v[1],b[1])])}}i.push(i[0]);let n=[0];for(let m=1;m<i.length;m++)n.push(n[m-1]+Math.hypot(i[m][0]-i[m-1][0],i[m][1]-i[m-1][1]));let s=n[n.length-1],c=Math.floor(s);this.N=c;let u=this.X=new Float32Array(c),p=this.Z=new Float32Array(c),l=0;for(let m=0;m<c;m++){let g=m/c*s;for(;n[l+1]<g;)l++;let _=(g-n[l])/Math.max(1e-6,n[l+1]-n[l]);u[m]=mt(i[l][0],i[l+1][0],_),p[m]=mt(i[l][1],i[l+1][1],_)}let h=this.TX=new Float32Array(c),o=this.TZ=new Float32Array(c);for(let m=0;m<c;m++){let g=(m-2+c)%c,_=(m+2)%c,v=u[_]-u[g],b=p[_]-p[g],x=Math.hypot(v,b)||1;h[m]=v/x,o[m]=b/x}this.H=new Float32Array(c),this._computeCurvature();let r=1e9,a=-1e9,f=1e9,d=-1e9;for(let m=0;m<c;m++)r=Math.min(r,u[m]),a=Math.max(a,u[m]),f=Math.min(f,p[m]),d=Math.max(d,p[m]);this.bounds={minX:r,maxX:a,minZ:f,maxZ:d},this._buildGrid(),this.q={d:1e9,s:0,i:0,lat:0,h:0},this._q2={d:1e9,s:0,i:0,lat:0,h:0}}_computeCurvature(){let t=this.N,e=this.TX,i=this.TZ,n=new Float32Array(t),s=this.K=new Float32Array(t);for(let o=0;o<t;o++){let r=(o-4+t)%t,a=(o+4)%t;n[o]=(e[r]*i[a]-i[r]*e[a])*.125}for(let o=0;o<t;o++){let r=0;for(let a=-3;a<=3;a++)r+=n[(o+a+t)%t];s[o]=r/7}let c=this.kerbP=new Uint8Array(t),u=this.kerbM=new Uint8Array(t),p=.0048;for(let o=0;o<t;o++){let r=s[o];if(r>p){for(let a=-8;a<=10;a++)c[(o+a+t)%t]=1;for(let a=2;a<=24;a++)u[(o+a+t)%t]=1}else if(r<-p){for(let a=-8;a<=10;a++)u[(o+a+t)%t]=1;for(let a=2;a<=24;a++)c[(o+a+t)%t]=1}}let l=new Float32Array(t),h=this.raceLat=new Float32Array(t);for(let o=0;o<t;o++)l[o]=vt(s[o]*78,-.72,.72);for(let o=0;o<t;o++){let r=0;for(let a=-8;a<=8;a++)r+=l[(o+a+t)%t];h[o]=r/17}}setHeights(t,e,i=.085,n=1/0){let s=this.N,c=new Float32Array(s);for(let m=0;m<s;m++)c[m]=t(this.X[m],this.Z[m],m);let u=(m,g)=>{let _=Math.ceil(g*2.5),v=[],b=0;for(let y=-_;y<=_;y++){let w=Math.exp(-.5*(y/g)**2);v.push(w),b+=w}let x=new Float32Array(s);for(let y=0;y<s;y++){let w=0;for(let T=-_;T<=_;T++)w+=m[(y+T+s)%s]*v[T+_];x[y]=w/b}return x},p=u(c,28),l=8,h=Math.floor(s/l),o=.0011*l*l,r=i*l,a=new Float32Array(h),f=new Float32Array(h);for(let m=0;m<h;m++)f[m]=vt(p[Math.floor(m*s/h)],e,n),a[m]=f[m];for(let m=0;m<900;m++){if(m<600)for(let g=0;g<h;g++)a[g]+=(f[g]-a[g])*.02;for(let g=0;g<h;g++){let _=a[(g-1+h)%h],v=a[(g+1)%h],b=_-2*a[g]+v;b>o?a[g]+=(b-o)/2:b<-o&&(a[g]+=(b+o)/2)}for(let g=1;g<h*2;g++){let _=a[(g-1)%h],v=g%h;a[v]=vt(a[v],_-r,_+r)}for(let g=h*2;g>0;g--){let _=a[(g+1)%h],v=g%h;a[v]=vt(a[v],_-r,_+r)}for(let g=0;g<h;g++)a[g]=vt(a[g],e,n)}let d=new Float32Array(s);for(let m=0;m<s;m++){let g=m*h/s,_=Math.floor(g),v=g-_,b=a[(_-1+h)%h],x=a[_%h],y=a[(_+1)%h],w=a[(_+2)%h];d[m]=.5*(2*x+(-b+y)*v+(2*b-5*x+4*y-w)*v*v+(-b+3*x-3*y+w)*v*v*v)}if(d=u(d,6),n<1/0)for(let m=0;m<s;m++)d[m]=vt(d[m],e,n);this.H.set(d)}_buildGrid(){let s=this.bounds,c=this.N;this.gx0=Math.floor(s.minX-360),this.gz0=Math.floor(s.minZ-360),this.gw=Math.ceil((s.maxX-s.minX+2*360)/4),this.gh=Math.ceil((s.maxZ-s.minZ+2*360)/4);let u=this.gw*this.gh,p=this.gIdx=new Int32Array(u).fill(-1),l=this.gIdx2=new Int32Array(u).fill(-1),h=this.gDist=new Float32Array(u).fill(1e18),o=new Float32Array(u).fill(1e18),r=Math.ceil(340/4),a=(f,d)=>{let m=Math.abs(f-d);return Math.min(m,c-m)>36};for(let f=0;f<c;f+=2){let d=this.X[f],m=this.Z[f],g=Math.floor((d-this.gx0)/4),_=Math.floor((m-this.gz0)/4);for(let v=-r;v<=r;v++){let b=_+v;if(b<0||b>=this.gh)continue;let x=this.gz0+(b+.5)*4-m,y=x*x;if(!(y>340*340))for(let w=-r;w<=r;w++){let T=g+w;if(T<0||T>=this.gw)continue;let C=this.gx0+(T+.5)*4-d,I=C*C+y,R=b*this.gw+T;if(I<h[R]){let A=p[R];A>=0&&h[R]<2304&&a(f,A)&&h[R]<o[R]&&(o[R]=h[R],l[R]=A),h[R]=I,p[R]=f}else I<2304&&I<o[R]&&p[R]>=0&&a(f,p[R])&&(o[R]=I,l[R]=f)}}}this.G=4}setCrossing(t,e,i){this.cross={iLow:t,iUp:e,R:i,x:(this.X[t]+this.X[e])/2,z:(this.Z[t]+this.Z[e])/2},this.qa={d:1e9,s:0,i:0,lat:0,h:0},this.qb={d:1e9,s:0,i:0,lat:0,h:0},this.hint=null}_nearWin(t,e,i,n){let s=this.N,c=this.X,u=this.Z,p=1e18,l=i;for(let h=-200;h<=200;h++){let o=(i+h+s)%s,r=t-c[o],a=e-u[o],f=r*r+a*a;f<p&&(p=f,l=o)}return this._proj(t,e,l,n)}_nearAround(t,e,i,n){let s=this.N,c=this.X,u=this.Z,p=1e18,l=i;for(let h=-10;h<=10;h++){let o=(i+h+s)%s,r=t-c[o],a=e-u[o],f=r*r+a*a;f<p&&(p=f,l=o)}return this._proj(t,e,l,n)}near(t,e,i=!0){let n=this.cross;if(n){let s=t-n.x,c=e-n.z;if(s*s+c*c<85*85){let u=this._nearWin(t,e,n.iLow,this.qa),p=this._nearWin(t,e,n.iUp,this.qb),l;if(i&&this.hint!=null){let o=this.N,r=Math.min(Math.abs(u.s-this.hint),o-Math.abs(u.s-this.hint)),a=Math.min(Math.abs(p.s-this.hint),o-Math.abs(p.s-this.hint));l=r<=a?u:p}else l=u.d<n.R?u:p.d<u.d?p:u;let h=this.q;return h.d=l.d,h.s=l.s,h.i=l.i,h.lat=l.lat,h.h=l.h,h}}return this._near(t,e,i)}_near(t,e,i=!1){let n=this.q,s=Math.floor((t-this.gx0)/this.G),c=Math.floor((e-this.gz0)/this.G);if(s<0||c<0||s>=this.gw||c>=this.gh)return n.d=1e9,n.s=0,n.i=0,n.lat=0,n;let u=c*this.gw+s,p=this.gIdx[u];if(p<0)return n.d=1e9,n.s=0,n.i=0,n.lat=0,n;let l=this.N,h=this.X,o=this.Z;if(this.gDist[u]>60*60)return n.d=Math.hypot(t-h[p],e-o[p]),n.s=p,n.i=p,n.h=this.H[p],n.lat=0,n;this._nearAround(t,e,p,n);let r=this.gIdx2[u];if(r>=0){let a=this._nearAround(t,e,r,this._q2),f=a.d<n.d;if(i&&this.hint!=null&&n.d<14&&a.d<14){let d=Math.min(Math.abs(n.s-this.hint),l-Math.abs(n.s-this.hint));f=Math.min(Math.abs(a.s-this.hint),l-Math.abs(a.s-this.hint))<d}f&&(n.d=a.d,n.s=a.s,n.i=a.i,n.lat=a.lat,n.h=a.h)}return n}_proj(t,e,i,n){let s=this.N,c=this.X,u=this.Z,p=(i+1)%s,l=(i-1+s)%s,h,o,r,a=c[p]-c[i],f=u[p]-u[i],d=((t-c[i])*a+(e-u[i])*f)/(a*a+f*f||1);d<0?(a=c[i]-c[l],f=u[i]-u[l],d=vt(((t-c[l])*a+(e-u[l])*f)/(a*a+f*f||1),0,1),o=c[l]+a*d,r=u[l]+f*d,h=i-1+d):(d=Math.min(d,1),o=c[i]+a*d,r=u[i]+f*d,h=i+d),h<0&&(h+=s);let m=t-o,g=e-r;return n.d=Math.hypot(m,g),n.lat=a*g-f*m>0?n.d:-n.d,n.s=h,n.i=i,n.h=this.hAt(h),n}hAt(t){let e=this.N;t=(t%e+e)%e;let i=Math.floor(t),n=t-i;return mt(this.H[i],this.H[(i+1)%e],n)}};var _l={uTime:{value:0},uBump:{value:.7},uDeepDark:{value:0}};var jn=class{constructor(t,e,i,n){this.B=t,this.A=i,this.mats=n,this.st=t.style||t.key,this.noise=new fn(t.seed),this.noise2=new fn(t.seed+1e3),this.noise3=new fn(t.seed+2e3),this.water=t.water,this.lava=t.lava??-999,this.hw=(t.width||qs)/2,this.roadY=.048,this.flat=this.hw+5,t.sea&&this._coastSetup(t),this.track=new Ji(e),this.under=!!t.underwater,this.isCave=!!t.cave||this.st==="deepdark",this._crossHint=t.bridge?this._findCrossing():null;let s=this.under?-999:Math.max(this.water,this.lava)+(t.lava?7:2.5),c=this.under?this.water-10:1/0,u={shore:.1,jungle:.1,taiga:.115,meadow:.115,badlands:.105,cherry:.1,peaks:.098,nether:.088,desert:.085,arctic:.082,ocean:.082,plains:.075,darkforest:.072,deepdark:.072}[this.st]??.1;this.track.setHeights((d,m,g)=>this.terrainRaw(d,m,0,g),s,u,c),t.bridge&&this._bridgeSetup(s),this._arches=this._setupBiomeArches(),this.group=new wn,this.tiles=new Map,this.col={h:0,top:0,smooth:0,d:0,s:0,kind:0,sideTop:0,sub:0,deep:0,fluid:0,raw:0,band:0},this.pathTiles=t.path.map(d=>i[d]),this.treeGrid={desert:7,jungle:4,taiga:5,nether:5,arctic:5,shore:6,plains:6,darkforest:4,cherry:4,peaks:6,ocean:4,badlands:7,meadow:6,deepdark:6}[this.st]??6;let p=this.track;this.start={x:p.X[0],z:p.Z[0],tx:p.TX[0],tz:p.TZ[0]},this.cliff={desert:i.desert_stone,jungle:i.stone,taiga:i.stone,nether:i.netherrack,arctic:i.stone,shore:i.stone,plains:i.stone,darkforest:i.stone,cherry:i.stone,peaks:i.stone,ocean:i.stone,badlands:i.tc_orange,meadow:i.stone,deepdark:i.deepslate??i.basalt}[this.st]??i.stone,this.treeCache=new Map,this.decorCache=new Map,this.structGrid={desert:125,jungle:120,taiga:130,nether:112,arctic:118,shore:74,plains:140,darkforest:120,cherry:112,peaks:125,ocean:84,badlands:118,meadow:135,deepdark:108}[this.st]??130,this.structCache=new Map,this._structVoxKeys=[],this._fixedStructs=null,this.st==="shore"&&this._setupCoastLandmarks(),this.inflight=new Set,this.voxTreeMaxS=2,this.floraDensity=1,this.aoStrength=1,this.structMaxS=8,this.want=null,this.pool=null,this._uploadQueue=[],this.uploadBudgetMs=1.4,this.maxUploadsPerFrame=3,this._preloadCb=null,this._prevCx=null,this._prevCz=null,this._fwdX=p.TX[0],this._fwdZ=p.TZ[0],this._lookPath=[],this._want=new Map,this._todo=[],this._lastUpdateX=1e9,this._lastUpdateZ=1e9,this._lastUpdateRange=-1,this._lastUpdateDetail=-1,this._lastPending=1,this._backdropX=1e9,this._backdropZ=1e9;let l=(t.sunElev??(this.isCave?50:34))*Math.PI/180,h=(t.sunAz??200)*Math.PI/180;this._sunX=Math.cos(l)*Math.sin(h),this._sunY=Math.sin(l),this._sunZ=Math.cos(l)*Math.cos(h);let o=Math.hypot(this._sunX,this._sunZ)||1;if(this._sunStepX=this._sunX/o,this._sunStepZ=this._sunZ/o,this._sunTan=this._sunY/Math.max(.14,o),this.isCave)this._faceShade=[.88,.84,.93,.89,1,.74];else{let d=(m,g)=>vt(.855+.135*(m*this._sunX+g*this._sunZ),.71,.99);this._faceShade=[d(1,0),d(-1,0),d(0,1),d(0,-1),1,.72]}n&&n.solid&&(_l.uDeepDark.value=this.st==="deepdark"?1:0);let r=ae+2,a=ae+1;this._tileBufs={hg:new Float32Array(r*r),top:new Uint8Array(r*r),sideTop:new Uint8Array(r*r),sub:new Uint8Array(r*r),deep:new Uint8Array(r*r),fl:new Uint8Array(r*r),sm:new Uint8Array(r*r),band:new Uint8Array(r*r),dd:new Float32Array(r*r),ch:new Float32Array(a*a),fmask:new Uint8Array(ae*ae),tmask:new Uint8Array(ae*ae),hillSh:new Uint8Array(ae*ae)},this._voxMap=new Map;let f=this.st!=="nether";this._geoSolid=new Ue(8192,f),this._geoCeil=new Ue(2048,f),this._geoPlant=new Ue(512,f),this._geoWater=new Ue(256,!1),this._geoLava=new Ue(256,!1),this._roadMeshes=[],this._roadDisposables=[],this.backdropMesh=null,n&&n.solid&&typeof document<"u"&&(this._buildRoadMeshes(),this._buildBackdropMesh())}_buildRoadMeshes(){let t=this.track,e=t.N,i=this.hw,n=this.st,s=document.createElement("canvas");s.width=256,s.height=256;let c=s.getContext("2d"),u=c.createImageData(256,256),p=u.data,l=46,h=48,o=54;n==="nether"?(l=38,h=32,o=36):n==="deepdark"?(l=30,h=37,o=45):n==="desert"||n==="badlands"?(l=56,h=52,o=47):n==="ocean"||n==="shore"?(l=42,h=47,o=54):n==="arctic"&&(l=48,h=52,o=60);for(let et=0;et<256;et++)for(let rt=0;rt<256;rt++){let ct=rt/255,dt=rt>>1,nt=et>>1,L=N(dt,nt,301)-.5,at=N(rt,et,307)-.5,ot=rt===84||rt===171?-7:0,Dt=l+L*18+at*8+ot,St=h+L*18+at*8+ot,zt=o+L*18+at*8+ot,Pt=Math.min(ct,1-ct);if(Pt<.028){let Q=1-Pt/.028;Dt+=Q*10,St+=Q*9,zt+=Q*7}if(ct>=.028&&ct<=.044||ct>=.956&&ct<=.972){let Q=.92+.08*N(dt,nt,313);Dt=242*Q,St=242*Q,zt=244*Q}let Ut=(et*256+rt)*4;p[Ut]=vt(Math.round(Dt),0,255),p[Ut+1]=vt(Math.round(St),0,255),p[Ut+2]=vt(Math.round(zt),0,255),p[Ut+3]=255}c.putImageData(u,0,0);let r=new Zn(s);r.wrapS=rn,r.wrapT=qn,r.magFilter=Bs,r.minFilter=Gi,r.anisotropy=8,r.colorSpace=_e,this._roadDisposables.push(r);let a=new Float32Array(e),f=new Float32Array(e);for(let et=0;et<e;et++){let rt=Math.abs(t.K[et])*i>.58,ct=0,dt=0,nt=rt?4:1;for(let at=-nt;at<=nt;at++){let ot=(et+at+e)%e;ct+=-t.TZ[ot],dt+=t.TX[ot]}let L=Math.hypot(ct,dt)||1;a[et]=ct/L,f[et]=dt/L}let d=[-1,-.74,-.32,.32,.74,1],m=d.length,g=e+1,_=new Float32Array(g*m*3),v=new Float32Array(g*m*3),b=new Float32Array(g*m*2),x=new Float32Array(g*m*3),y=new Uint32Array(e*(m-1)*6),w=.048;for(let et=0;et<g;et++){let rt=et%e,ct=(rt-1+e)%e,dt=(rt+1)%e,nt=t.X[rt],L=t.Z[rt],at=t.H[rt]+w,ot=t.TX[rt],Dt=t.TZ[rt],St=a[rt],zt=f[rt],Pt=(t.H[dt]-t.H[ct])*.5,Ut=-ot*Pt,Q=1,X=-Dt*Pt,U=Math.hypot(Ut,Q,X)||1;Ut/=U,Q/=U,X/=U;let W=t.raceLat[rt],O=vt(Math.abs(t.K[(rt+18)%e])*38,0,.14),J=et/16;for(let Z=0;Z<m;Z++){let F=d[Z],B=F*i,q=et*m+Z;_[q*3]=nt+St*B,_[q*3+1]=at,_[q*3+2]=L+zt*B,v[q*3]=Ut,v[q*3+1]=Q,v[q*3+2]=X,b[q*2]=F*.5+.5,b[q*2+1]=J;let tt=Math.abs(F-W),z=Math.exp(-tt*tt*7.5)*(.2+O),k=Math.abs(F)>.95?.9:1,V=(1-z)*k;x[q*3]=V,x[q*3+1]=V,x[q*3+2]=V}}let T=0;for(let et=0;et<e;et++){let rt=et*m,ct=(et+1)*m;for(let dt=0;dt<m-1;dt++){let nt=rt+dt,L=rt+dt+1,at=ct+dt,ot=ct+dt+1;y[T++]=nt,y[T++]=L,y[T++]=ot,y[T++]=nt,y[T++]=ot,y[T++]=at}}let C=new me;C.setAttribute("position",new Jt(_,3)),C.setAttribute("normal",new Jt(v,3)),C.setAttribute("uv",new Jt(b,2)),C.setAttribute("color",new Jt(x,3)),C.setIndex(new Jt(y,1)),C.computeBoundingSphere();let I=En(new hn({map:r,vertexColors:!0,roughness:.78,metalness:.04,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),R=new be(C,I);R.receiveShadow=!0,R.castShadow=!1,R.matrixAutoUpdate=!1,R.updateMatrix(),this.group.add(R),this._roadMeshes.push(R),this._roadDisposables.push(C,I);let A={ocean:[[0,.72,.84],[.95,.96,.98]],badlands:[[.78,.25,.14],[.96,.92,.84]],nether:[[.98,.34,.09],[.88,.84,.82]],desert:[[.82,.14,.14],[.96,.92,.84]],deepdark:[[.06,.88,.95],[.18,.23,.3]],cherry:[[.94,.45,.64],[.97,.95,.96]]}[n]||[[.85,.14,.14],[.95,.95,.95]],S=[],E=[],P=[],Y=[],H=(et,rt)=>{let ct=[i-.14,i+.32,i+1.18,i+1.24],dt=[.048,.165,.075,-.22],nt=[.76,1,.92,.58];for(let L=0;L<e;L++){if(!et[L])continue;let at=(L+1)%e,ot=A[L>>1&1],Dt=t.X[L],St=t.Z[L],zt=t.H[L],Pt=a[L]*rt,Ut=f[L]*rt,Q=t.X[at],X=t.Z[at],U=t.H[at],W=a[at]*rt,O=f[at]*rt;for(let J=0;J<3;J++){let Z=S.length/3,F=ct[J],B=ct[J+1],q=dt[J],tt=dt[J+1],z=nt[J],k=nt[J+1],V=J===2?.15:J===0?.92:.98,$=J===2?.98:J===0?-.38:.18,K=Pt*$,it=Ut*$,j=W*$,lt=O*$;S.push(Dt+Pt*F,zt+q,St+Ut*F,Dt+Pt*B,zt+tt,St+Ut*B,Q+W*B,U+tt,X+O*B,Q+W*F,U+q,X+O*F),E.push(K,V,it,K,V,it,j,V,lt,j,V,lt),P.push(ot[0]*z,ot[1]*z,ot[2]*z,ot[0]*k,ot[1]*k,ot[2]*k,ot[0]*k,ot[1]*k,ot[2]*k,ot[0]*z,ot[1]*z,ot[2]*z),rt>0?Y.push(Z,Z+1,Z+2,Z,Z+2,Z+3):Y.push(Z,Z+2,Z+1,Z,Z+3,Z+2)}}};if(H(t.kerbP,1),H(t.kerbM,-1),S.length){let et=new me;et.setAttribute("position",new ie(S,3)),et.setAttribute("normal",new ie(E,3)),et.setAttribute("color",new ie(P,3)),et.setIndex(Y),et.computeBoundingSphere();let rt=En(new hn({vertexColors:!0,roughness:.62,metalness:.02})),ct=new be(et,rt);ct.receiveShadow=!0,ct.castShadow=!1,ct.matrixAutoUpdate=!1,ct.updateMatrix(),this.group.add(ct),this._roadMeshes.push(ct),this._roadDisposables.push(et,rt)}let D=[],ht=[],ft=[],ut=[],_t=(et,rt,ct,dt,nt,L,at,ot=.058)=>{let Dt=(Math.round(et)%e+e)%e,St=(Math.round(rt)%e+e)%e,zt=t.X[Dt],Pt=t.Z[Dt],Ut=t.H[Dt]+ot,Q=a[Dt],X=f[Dt],U=t.X[St],W=t.Z[St],O=t.H[St]+ot,J=a[St],Z=f[St],F=D.length/3;D.push(zt+Q*ct,Ut,Pt+X*ct,zt+Q*dt,Ut,Pt+X*dt,U+J*dt,O,W+Z*dt,U+J*ct,O,W+Z*ct),ht.push(0,1,0,0,1,0,0,1,0,0,1,0),ft.push(nt,L,at,nt,L,at,nt,L,at,nt,L,at),ut.push(F,F+1,F+2,F,F+2,F+3)};_t(-1.4,-.8,-(i-.55),i-.55,.94,.94,.94,.056);let Ct=Math.min(2.6,i*.34),gt=.22;for(let et=0;et<10;et++){let rt=e-8-et*8,dt=(et&1?1:-1)*Math.min(i*.42,3.6),nt=dt-Ct*.5,L=dt+Ct*.5;_t(rt-.35,rt,nt,L,.93,.93,.94,.057),_t(rt-3.2,rt,nt,nt+gt,.93,.93,.94,.057),_t(rt-3.2,rt,L-gt,L,.93,.93,.94,.057),_t(rt-1.15,rt-.92,nt+.35,L-.35,.96,.8,.12,.057)}if(D.length){let et=new me;et.setAttribute("position",new ie(D,3)),et.setAttribute("normal",new ie(ht,3)),et.setAttribute("color",new ie(ft,3)),et.setIndex(ut),et.computeBoundingSphere();let rt=En(new $n({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),ct=new be(et,rt);ct.receiveShadow=!0,ct.castShadow=!1,ct.matrixAutoUpdate=!1,ct.updateMatrix(),this.group.add(ct),this._roadMeshes.push(ct),this._roadDisposables.push(et,rt)}if(t.cross){let et=[],rt=[],ct=[],dt=[],L=i+1.45,at=(zt,Pt,Ut,Q,X,U,W,O,J,Z)=>{let F=et.length/3;et.push(...zt,...Pt,...Ut,...Q),rt.push(X,U,W,X,U,W,X,U,W,X,U,W),ct.push(O,J,Z,O,J,Z,O,J,Z,O,J,Z),dt.push(F,F+1,F+2,F,F+2,F+3)};for(let zt=-36;zt<36;zt++){let Pt=(t.cross.iUp+zt+e)%e,Ut=(t.cross.iUp+zt+1+e)%e,Q=Math.min(1,Math.abs(zt)/36),X=Math.min(1,Math.abs(zt+1)/36),U=1.9+Q*Q*4.5,W=1.9+X*X*4.5,O=t.X[Pt],J=t.Z[Pt],Z=t.H[Pt]-.04,F=a[Pt],B=f[Pt],q=t.X[Ut],tt=t.Z[Ut],z=t.H[Ut]-.04,k=a[Ut],V=f[Ut],$=[O-F*L,Z,J-B*L],K=[O+F*L,Z,J+B*L],it=[q-k*L,z,tt-V*L],j=[q+k*L,z,tt+V*L],lt=[O-F*L,Z-U,J-B*L],Mt=[O+F*L,Z-U,J+B*L],Tt=[q-k*L,z-W,tt-V*L],It=[q+k*L,z-W,tt+V*L];at(lt,Mt,It,Tt,0,-1,0,.42,.44,.46),at(lt,Tt,it,$,-F,0,-B,.56,.58,.55),at(K,j,It,Mt,F,0,B,.52,.54,.51);let bt=[O-F*(i-.1),Z+.02,J-B*(i-.1)],Lt=[q-k*(i-.1),z+.02,tt-V*(i-.1)],wt=[O+F*(i-.1),Z+.02,J+B*(i-.1)],Zt=[q+k*(i-.1),z+.02,tt+V*(i-.1)];at($,it,Lt,bt,0,1,0,.48,.52,.44),at(wt,Zt,j,K,0,1,0,.48,.52,.44)}let ot=new me;ot.setAttribute("position",new ie(et,3)),ot.setAttribute("normal",new ie(rt,3)),ot.setAttribute("color",new ie(ct,3)),ot.setIndex(dt),ot.computeBoundingSphere();let Dt=En(new hn({vertexColors:!0,roughness:.85,metalness:.02})),St=new be(ot,Dt);St.castShadow=!0,St.receiveShadow=!0,St.matrixAutoUpdate=!1,St.updateMatrix(),this.group.add(St),this._roadMeshes.push(St),this._roadDisposables.push(ot,Dt)}}_buildBackdropMesh(){let t=this.B,e=this.st,i=(t.water>-500&&!this.under?Math.min(t.base,t.water):t.base)-52,n=t.fogColor??t.horizon??13163250,s=new Et(n),c=new Et(t.horizon??n),u=new Et(t.sunColor??16773336),p=(t.sunAz??180)*Math.PI/180,l={deepdark:{low:596262,mid:1456205,top:2530232,step:20,amp:360,mode:"cavern"},nether:{low:4591626,mid:8135186,top:15094298,step:18,amp:345,mode:"fortress"},peaks:{low:4743808,mid:7639216,top:16251903,step:16,amp:450,mode:"alpine"},badlands:{low:11028002,mid:14445874,top:15904872,step:22,amp:275,mode:"mesa"},desert:{low:13674600,mid:15254142,top:16178856,step:14,amp:205,mode:"dune"},cherry:{low:6059674,mid:10784694,top:16571627,step:16,amp:320,mode:"fuji"},shore:{low:4616848,mid:7313574,top:12769508,step:16,amp:250,mode:"coast"},ocean:{low:542304,mid:1207948,top:2926792,step:14,amp:225,mode:"reef"},jungle:{low:2448692,mid:4161608,top:7907442,step:16,amp:295,mode:"karst"},taiga:{low:3562062,mid:5929592,top:14871798,step:16,amp:355,mode:"alpine"},arctic:{low:6064316,mid:9224428,top:16055039,step:16,amp:315,mode:"alpine"},darkforest:{low:2706482,mid:4615498,top:7772790,step:14,amp:205,mode:"hills"},meadow:{low:4750406,mid:7181946,top:15398140,step:16,amp:330,mode:"alpine"},plains:{low:6063698,mid:8365176,top:11717304,step:12,amp:185,mode:"hills"}},h=l[e]||l.plains,o=new Et(h.low),r=new Et(h.mid),a=new Et(h.top),f=[],d=[],m=[],g=[{R:1260,segs:180,hScale:.56,fogMix:.3,seedOff:1.3},{R:1600,segs:210,hScale:.86,fogMix:.5,seedOff:5.7},{R:1950,segs:240,hScale:1.14,fogMix:.72,seedOff:11.4}],_=new Et;for(let y of g){let{R:w,segs:T,hScale:C,fogMix:I,seedOff:R}=y,A=f.length/3,S=new Float32Array(T);for(let E=0;E<T;E++){let P=E/T*Math.PI*2,Y=Math.cos(P)*2.9+R,H=Math.sin(P)*2.9-R,D=.5+.5*this.noise.fbm(Y,H,4),ht=this.noise2.ridge(Y*2.2,H*2.2,4),ft=.5+.5*this.noise3.n2(Y*5.2,H*5.2),ut;if(h.mode==="mesa")ut=D>.54?.94:D>.4?.6:D>.27?.36:.14;else if(h.mode==="fortress"||h.mode==="cavern")ut=.44+.46*Math.pow(ht,1.2)+.16*ft+(E%9===0?.24:0);else if(h.mode==="fuji"){let gt=Math.exp(-Math.pow((P-1.1+Math.PI*3)%(Math.PI*2)-Math.PI,2)*5.2);ut=.2+.36*D+.12*ft+.78*gt}else h.mode==="karst"?ut=.18+.72*Math.pow(ht,1.85)+.14*ft:h.mode==="reef"?ut=.18+.4*D+.48*Math.pow(ht,1.45)+.1*ft:h.mode==="dune"?ut=.16+.44*D+.08*ft+(E%23===0?.44:0):ut=.18+.4*D+.56*Math.pow(ht,1.65)+.12*ft;let _t=ut*h.amp*C,Ct=Math.max(8,h.step*.65);S[E]=Math.max(26,Math.round(_t/Ct)*Ct)}for(let E=0;E<=T;E++){let P=E%T,Y=S[(P-1+T)%T],H=S[(P+1)%T],D=vt(.92+(H-Y)*.0038,.76,1.12),ht=E/T*Math.PI*2,ft=Math.cos(ht)*w,ut=Math.sin(ht)*w,_t=S[P],Ct=i-35,gt=i+_t*.36+44,et=i+_t*.76+48,rt=i+_t+52;f.push(ft,Ct,ut,ft,gt,ut,ft,et,ut,ft,rt,ut);let ct=.5+.5*Math.cos(ht-p),dt=(h.mode==="alpine"||h.mode==="fuji")&&_t>h.amp*C*.54;_.copy(o).lerp(s,Math.min(.94,I*.82+.28)),d.push(_.r,_.g,_.b),_.copy(o).lerp(r,.35+ct*.22).multiplyScalar(D).lerp(s,I*.8),d.push(_.r,_.g,_.b),_.copy(h.mode==="mesa"?a:r).multiplyScalar(D).lerp(u,ct*.14).lerp(s,I*.62),d.push(_.r,_.g,_.b),_.copy(dt||h.mode==="cavern"||h.mode==="fortress"||h.mode==="reef"?a:r).multiplyScalar(.94+.08*D).lerp(u,ct*.18).lerp(c,I*.56),d.push(_.r,_.g,_.b)}for(let E=0;E<T;E++){let P=A+E*4,Y=A+(E+1)*4;m.push(P,P+1,Y+1,P,Y+1,Y),m.push(P+1,P+2,Y+2,P+1,Y+2,Y+1),m.push(P+2,P+3,Y+3,P+2,Y+3,Y+2)}}let v=new me;v.setAttribute("position",new ie(f,3)),v.setAttribute("color",new ie(d,3)),v.setIndex(m),v.computeBoundingSphere();let b=new Mn({vertexColors:!0,fog:!1,side:Vi,depthWrite:!0}),x=new be(v,b);x.position.set(this.start.x,0,this.start.z),x.castShadow=!1,x.receiveShadow=!1,x.frustumCulled=!1,x.matrixAutoUpdate=!1,x.updateMatrix(),this.group.add(x),this.backdropMesh=x,this._roadDisposables.push(v,b)}setBackdropVisible(t){this.backdropMesh&&(this.backdropMesh.visible=!!t)}_coastSetup(t){let e=t.sea,i=8,n=-1700,s=-1900,c=450,u=560,p=(h,o)=>{let r=!1;for(let a=0,f=e.length-1;a<e.length;f=a++){let[d,m]=e[a],[g,_]=e[f];m>o!=_>o&&h<(g-d)*(o-m)/(_-m)+d&&(r=!r)}return r},l=new Float32Array(c*u);for(let h=0;h<u;h++)for(let o=0;o<c;o++){let r=n+o*i,a=s+h*i,f=1e9;for(let d=0,m=e.length-1;d<e.length;m=d++){let[g,_]=e[m],[v,b]=e[d],x=v-g,y=b-_,w=x*x+y*y,T=vt(((r-g)*x+(a-_)*y)/w,0,1);f=Math.min(f,Math.hypot(g+x*T-r,_+y*T-a))}l[h*c+o]=p(r,a)?-f:f}this.coastF={f:l,G:i,x0:n,z0:s,W:c,H:u}}_setupCoastLandmarks(){let t=this.structGrid,e=this._fixedStructs=new Map,i=(n,s,c,u,p)=>{let l=Math.floor(s/t),h=Math.floor(c/t),o=this.column(s,c),r=Math.floor(n==="sailboat"?this.water:o.h);e.set(l+","+h,{type:n,x:s,z:c,y:r,r:p,dir:u,key:l+","+h,fixed:!0})};i("lighthouse",110,615,0,.5),i("sailboat",-142,165,1,.2),i("sailboat",-132,355,0,.5),i("sailboat",24,198,0,.7),i("sailboat",68,398,1,.3),i("sailboat",222,265,0,.8),i("sailboat",368,128,1,.4)}inland(t,e){let i=this.coastF,n=vt((t-i.x0)/i.G,0,i.W-1.001),s=vt((e-i.z0)/i.G,0,i.H-1.001),c=Math.floor(n),u=Math.floor(s),p=n-c,l=s-u,h=i.f,o=i.W;return mt(mt(h[u*o+c],h[u*o+c+1],p),mt(h[(u+1)*o+c],h[(u+1)*o+c+1],p),l)}inTunnel(t){let e=this.B.tunnel;return!!e&&t>=e[0]&&t<=e[1]}_findCrossing(){let t=this.track,e=t.N,i=1e18,n=0,s=0;for(let c=0;c<e;c+=4)for(let u=c+300;u<e;u+=4){if(e-(u-c)<300)continue;let p=(t.X[c]-t.X[u])**2+(t.Z[c]-t.Z[u])**2;p<i&&(i=p,n=c,s=u)}for(let c=-4;c<=4;c++)for(let u=-4;u<=4;u++){let p=(n+c+e)%e,l=(s+u+e)%e,h=(t.X[p]-t.X[l])**2+(t.Z[p]-t.Z[l])**2;h<i&&(i=h,n=p,s=l)}return{ia:n,ib:s,x:(t.X[n]+t.X[s])*.5,z:(t.Z[n]+t.Z[s])*.5}}_bridgeSetup(t){let e=this.track,i=e.N,{ia:n,ib:s}=this._crossHint||this._findCrossing();e.setCrossing(n,s,this.hw+7);let c=e.H[n]+10.5-e.H[s];if(c>0){let u=Math.min(c*.4,Math.max(0,e.H[n]-t-.5)),p=c-u,l=(h,o)=>{let r=Math.max(200,34*o);for(let a=-Math.ceil(r);a<=Math.ceil(r);a++){let f=(h+a+i)%i;e.H[f]+=o*.5*(1+Math.cos(Math.PI*a/r))}};l(s,p),u>0&&l(n,-u)}}buildBridge(t,e,i,n){let s=this.track,c=s.cross,u=this.A;if(!(t>c.x+65||t+i<c.x-65||e>c.z+65||e+i<c.z-65))for(let p=e-1;p<=e+i;p++)for(let l=t-1;l<=t+i;l++){if(Math.abs(l-c.x)>62||Math.abs(p-c.z)>62)continue;let h=s._nearWin(l+.5,p+.5,c.iLow,s.qa),o=h.d;if(o>c.R+4.5)continue;let r=s._nearWin(l+.5,p+.5,c.iUp,s.qb);if(r.d>this.hw+1.6)continue;let a=Math.floor(r.h-1.15),f=st(c.R-6,c.R+4,o),d=N(l,p,74),m=o<this.hw+3.2?Math.ceil(h.h)+7:Math.floor(h.h)-2;n(l,a,p,r.d>this.hw+.6?u.grass:u.stone_brick);let g=2+Math.round(f*6+d);for(let _=1;_<=g&&!(a-_<m);_++)n(l,a-_,p,N(l,p+_,75)<.25?u.mossycobble:u.stone_brick)}}structAt(t,e,i=!0){let n=t+","+e,s=this.structCache.get(n);if(s===void 0&&(s=Js(this,t,e),s&&(s.vox=null,s.ground=null),this.structCache.set(n,s)),s&&i&&!s.vox&&(s.vox=Ks(this,s),s.ground=new Map,this._structVoxKeys.push(n),this._structVoxKeys.length>96)){let c=this._structVoxKeys.shift();if(c!==n){let u=this.structCache.get(c);u&&(u.vox=null,u.ground=null)}}return s}structsNear(t,e,i,n,s=!0){let c=this.structGrid,u=[];for(let p=Math.floor((t-130)/c);p<=Math.floor((i+130)/c);p++)for(let l=Math.floor((e-130)/c);l<=Math.floor((n+130)/c);l++){let h=this.structAt(p,l,s);h&&u.push(h)}return u}netherZone(t){if(this.st!=="nether")return"crimson";let e=this.track?this.track.N:6826,i=(t%e+e)%e/e;return i>=.9||i<.16?"fortress":i<.38?"crimson":i<.62?"warped":i<.8?"basalt":"soul"}netherRegion(t,e){if(this.st!=="nether"||!this.track){let p=this.noise3.fbm(t/420+9,e/420-4,3);return p>.22?"crimson":p<-.25?"warped":"rack"}let i=this.track.near(t+.5,e+.5,!1),n=this.noise3.fbm(t/220+5,e/220-3,2)*140,s=this.track.N,u=((i.d<1e8?i.s+n:t*2+e*3)%s+s)%s/s;return u>=.9||u<.16?this.noise2.n2(t/70,e/70)>.28?"crimson":"fortress":u<.38?"crimson":u<.62?u<.54&&i.d<1e8&&i.lat<-14+22*this.noise2.n2(t/95,e/95)?"crimson":"warped":u<.8?"basalt":"soul"}oceanZone(t){if(this.st!=="ocean")return"coral_reef";let e=this.track?this.track.N:5933,i=(t%e+e)%e/e;return i>=.88||i<.24?"coral_reef":i<.48?"ruins":i<.72?"kelp_shipwreck":"monument_deep"}caveSubZone(t){if(this.st!=="deepdark")return"ancient_city";let e=this.track?this.track.N:6069,i=(t%e+e)%e/e;return i>=.9||i<.08?"ancient_city":i<.28?"dripstone_cathedral":i<.42?"lush_river":i<.56?"amethyst_geode":i<.72?"lava_dripstone":i<.81?"lush_waterfall":"ancient_viaducts"}caveZone(t){if(this.st!=="deepdark")return"deepdark";let e=this.caveSubZone(t);return e==="dripstone_cathedral"||e==="lava_dripstone"?"dripstone":e==="lush_river"||e==="lush_waterfall"?"lush":e==="amethyst_geode"?"amethyst":"deepdark"}caveProfile(t){let e=this.track?this.track.N:6069,i=(t%e+e)%e,n=this.caveSubZone(i),s=Math.sin(i*.017)*5+Math.cos(i*.0073+1.2)*4,c,u;switch(n){case"dripstone_cathedral":c=43+s*.9,u=44+s*.55;break;case"lava_dripstone":c=41+s*.9,u=42+s*.55;break;case"ancient_city":c=40+s*.7,u=38+s*.45;break;case"ancient_viaducts":c=42+s*.8,u=40+s*.45;break;case"lush_river":c=38+s*.8,u=36+s*.45;break;case"lush_waterfall":c=33+s*.7,u=37+s*.45;break;case"amethyst_geode":c=34+s*.7,u=36+s*.45;break;default:c=38+s*.7,u=38+s*.45}return{sub:n,halfW:vt(c,25,48),ceilH:vt(u,32,48)}}isAncientSector(t){return this.st==="deepdark"&&this.caveZone(t)==="deepdark"}_nearestTrackCoarse(t,e){let i=this.track,n=i.N,s=i.X,c=i.Z,u=1e18,p=0;for(let l=0;l<n;l+=24){let h=t-s[l],o=e-c[l],r=h*h+o*o;r<u&&(u=r,p=l)}return{d:Math.sqrt(u),s:p}}minimapSample(t,e){if(this.st==="nether"){let x=this.track.near(t+.5,e+.5,!1),y=x.d,w=x.s;if(y>1e8){let H=this._nearestTrackCoarse(t,e);y=H.d,w=H.s}let T=this.column(Math.floor(t),Math.floor(e)),C=y<this.hw?1:y<this.hw+3.5?2:0,I=st(140,620,y);if(T.fluid===2){let H=.92+.1*this.noise3.n2(t/36,e/36),D=mt(1,.72,I);return{r:vt(Math.round(244*H*D),10,255),g:vt(Math.round(112*H*D),10,255),b:vt(Math.round(22*H*D),8,255),h:this.lava,fluid:2,kind:C,zone:"lava"}}let R=this.netherRegion(t,e),A=this.noise2.n2(t/55,e/55),S,E,P;R==="crimson"?(S=mt(132,186,.5+.5*A),E=mt(24,38,.5+.5*A),P=mt(32,46,.5+.5*A)):R==="warped"?(S=mt(18,34,.5+.5*A),E=mt(136,186,.5+.5*A),P=mt(132,174,.5+.5*A)):R==="fortress"?(S=mt(46,72,.5+.5*A),E=mt(34,48,.5+.5*A),P=mt(48,66,.5+.5*A),A>.62&&(S=198,E=148,P=46)):R==="soul"?(S=mt(74,102,.5+.5*A),E=mt(58,82,.5+.5*A),P=mt(52,74,.5+.5*A),A>.55&&(S=46,E=196,P=216)):(S=mt(58,86,.5+.5*A),E=mt(54,78,.5+.5*A),P=mt(66,92,.5+.5*A));let Y=mt(1.08,.54,I);return{r:vt(Math.round(S*Y),8,255),g:vt(Math.round(E*Y),8,255),b:vt(Math.round(P*Y),8,255),h:T.h,fluid:0,kind:C,zone:R}}if(this.st==="ocean"){let x=this.track.near(t+.5,e+.5,!1),y=x.d,w=x.s;if(y>1e8){let ft=this._nearestTrackCoarse(t,e);y=ft.d,w=ft.s}let T=this.noise.fbm(t/180,e/180,2),C=this.noise2.fbm(t/85+3.7,e/85-2.9,2),I=this.noise3.n2(t/32,e/32),R=w+st(30,180,y)*160*T,A=this.oceanZone(R),S=st(130,560,y),E=y<this.hw?1:y<this.hw+3.5?2:0,P=this.B.base+5*T,Y,H,D;if(A==="coral_reef")if(C>.14){let ft=Math.floor(N(Math.floor(t/18),Math.floor(e/18),67)*5);[Y,H,D]=[[232,92,168],[52,134,244],[242,206,56],[174,82,224],[228,64,72]][ft]}else Y=mt(32,98,.5+.5*I),H=mt(152,206,.5+.5*I),D=mt(188,214,.5+.5*I);else if(A==="ruins")C>.22?(Y=198,H=182,D=136):C<-.18?(Y=216,H=96,D=166):(Y=38,H=148,D=184);else if(A==="kelp_shipwreck"){let ft=st(-.1,.35,C);Y=mt(24,38,ft),H=mt(124,168,ft),D=mt(168,112,ft)}else C>.26?(Y=74,H=212,D=204):(Y=mt(14,26,.5+.5*I),H=mt(66,108,.5+.5*I),D=mt(126,168,.5+.5*I));let ht=mt(1.06,.58,S);return{r:vt(Math.round(Y*ht),8,255),g:vt(Math.round(H*ht),8,255),b:vt(Math.round(D*ht),8,255),h:P,fluid:0,kind:E,zone:A}}if(!this.isCave)return null;let i=this.track.near(t+.5,e+.5,!1),n=i.d,s=i.s;if(n>1e8){let x=this._nearestTrackCoarse(t,e);n=x.d,s=x.s}let c=this.noise.fbm(t/220,e/220,2),u=this.noise2.fbm(t/125+7.3,e/125-4.1,2),p=this.noise3.n2(t/52,e/52),l=s+st(28,190,n)*185*c,h=this.caveSubZone(l),o=1-st(20,130,n),r=st(85,520,n),a=st(22,110,n)*(24+12*c),f=this.B.base+4*c+Math.floor(a/6)*6,d,m,g,_=0,v=n<this.hw?1:n<this.hw+3.5?2:0;if(h==="ancient_city"||h==="ancient_viaducts"){let x=st(.06,.38,u+o*.16);d=mt(26,12,x),m=mt(35,118,x),g=mt(48,136,x),p>.54&&x>.48&&(d=34,m=186,g=198)}else if(h==="dripstone_cathedral")if(n>this.hw+8&&n<96&&u<-.24)d=26,m=144,g=166,_=1;else{let x=st(-.26,.24,u+.12*p);d=mt(74,158,x),m=mt(72,116,x),g=mt(68,82,x)}else if(h==="lava_dripstone")if(n>this.hw+9&&n<115&&u<-.16)d=236,m=104,g=22,_=2;else{let x=st(-.22,.28,u+.12*p);d=mt(52,138,x),m=mt(44,86,x),g=mt(46,62,x)}else if(h==="lush_river"||h==="lush_waterfall")if(n>this.hw+7&&n<105&&u<-.14)d=22,m=172,g=182,_=1;else{let x=st(-.32,.2,u+o*.18);d=mt(58,72,x),m=mt(66,146,x),g=mt(60,48,x),p>.56&&x>.45&&(d=166,m=172,g=64)}else n>this.hw+9&&n<90&&u<-.32?(d=30,m=136,g=160,_=1):u>.24?(d=152,m=74,g=218):u>.12?(d=178,m=182,g=192):(d=44,m=44,g=62);let b=mt(1.1,.48,r)*(.94+.08*c);return _===0?(d*=b,m*=b,g*=b):(d*=mt(1,.65,r),m*=mt(1,.65,r),g*=mt(1,.65,r)),{r:vt(Math.round(d),8,255),g:vt(Math.round(m),8,255),b:vt(Math.round(g),8,255),h:f,fluid:_,kind:v,zone:h}}trackElevationWave(t,e,i,n=-1){let s=this.st;if(s==="shore"||s==="jungle"||!this.track||i>175)return 0;let c={plains:{amp:13.5,bias:6.5,fadeR:155,w:[[2,.35,.52],[3,-.8,.34],[5,1.1,.14]],flats:[[0,.055],[.46,.055],[.8,.045]]},darkforest:{amp:15.5,bias:7,fadeR:150,w:[[2,-.45,.5],[3,1.05,.36],[4,2.2,.14]],flats:[[0,.07],[.36,.055],[.72,.055]]},peaks:{amp:19.5,bias:9.5,fadeR:165,w:[[2,.2,.48],[3,-1.15,.34],[4,.7,.18]],flats:[[0,.065],[.54,.055],[.84,.045]]},arctic:{amp:14,bias:6.5,fadeR:92,w:[[2,.85,.52],[3,-.6,.32],[5,1.85,.16]],flats:[[0,.06],[.48,.055],[.82,.045]]},ocean:{amp:13.5,bias:3.5,fadeR:145,w:[[2,-.3,.5],[3,.9,.34],[5,-1.4,.16]],flats:[[0,.055],[.44,.05],[.78,.045]]},deepdark:{amp:14.5,bias:6.5,fadeR:130,w:[[2,.55,.48],[3,-.95,.34],[5,.4,.18]],flats:[[0,.06],[.42,.05],[.76,.05]]},nether:{amp:15.5,bias:6,fadeR:155,w:[[2,-.65,.5],[3,.75,.34],[4,-1.8,.16]],flats:[[0,.06],[.52,.065],[.85,.045]]},desert:{amp:16.5,bias:6.5,fadeR:155,w:[[2,1.1,.48],[3,-.45,.36],[5,2.05,.16]],flats:[[0,.06],[.46,.055],[.78,.045]]},badlands:{amp:19,bias:9,fadeR:165,w:[[2,.1,.44],[3,-.7,.38],[5,1.35,.18]],flats:[[0,.055],[.56,.055],[.86,.04]]},cherry:{amp:14.5,bias:5.5,fadeR:145,w:[[2,-.85,.5],[3,.65,.34],[5,-.4,.16]],flats:[[0,.055],[.5,.05]]},taiga:{amp:13,bias:3,fadeR:160,w:[[2,.45,.5],[3,-1.1,.34],[4,1.6,.16]],flats:[[0,.05],[.34,.055],[.74,.045]]},meadow:{amp:15,bias:4.5,fadeR:160,w:[[2,-.25,.52],[3,1.15,.32],[4,-.9,.16]],flats:[[0,.055],[.42,.05],[.76,.045]]}}[s];if(!c)return 0;let u=1-st(26,c.fadeR,i);if(u<=1e-4)return 0;let p=n;if(p<0){let m=this.track.near(t+.5,e+.5,!1);if(m.d>1e8)return 0;p=m.s}let l=this.track.N,h=(p%l+l)%l/l,o=Math.PI*2,r=0;for(let m=0;m<c.w.length;m++){let[g,_,v]=c.w[m];r+=Math.sin(o*g*h+_)*v}let a=1;for(let m=0;m<c.flats.length;m++){let[g,_]=c.flats[m],v=Math.min(Math.abs(h-g),1-Math.abs(h-g));a*=st(_,_+.055,v)}let f=1,d=this._crossHint||this.track.cross;return d&&(f=st(55,130,Math.hypot(t-d.x,e-d.z))),(c.bias+c.amp*r)*a*f*u}terrainRaw(t,e,i,n=-1){let s=this.noise,c=this.noise2,u=this.noise3,p=this.B,l=p.base,h=st(28,210,i),o=st(this.hw+11,this.hw+26,i),r=t+55*u.n2(t/340+7.1,e/340-3.3),a=e+55*u.n2(t/340-11.7,e/340+5.9),f=this.st==="shore"||this.st==="jungle"?0:this.trackElevationWave(t,e,i,n),d;switch(this.st){case"taiga":{let m=42*s.fbm(r/520,a/520,4)+16*s.fbm(r/170,a/170,3)+4*s.fbm(r/40,a/40,2),g=st(-.55,.15,c.fbm(t/1500+3,e/1500,3)),_=190*Math.pow(s.ridge(r/600,a/600,5),2.1)*g*(.15+.85*h);d=l+m+_+f;let v=Math.abs(c.n2(r/720,a/720)),b=(1-st(.025,.08,v))*o,x=st(.28,.44,c.fbm(r/240,a/240,2))*o*(1-st(130,260,i)),y=Math.max(b,x);d=mt(d,this.water-5,y*st(this.water-6,this.water+34,d));break}case"jungle":{let m=30*s.fbm(r/380,a/380,4)+12*s.fbm(r/120,a/120,3)+4*s.fbm(r/40,a/40,2),g=st(0,.45,c.fbm(t/800,e/800,2)),_=85*Math.pow(s.ridge(r/170,a/170,3),4)*g*(.2+.8*h);d=l+m+_;let v=Math.abs(c.n2(r/620,a/620)),b=(1-st(.025,.085,v))*o,x=st(.2,.36,c.fbm(r/220,a/220,2))*o,y=Math.max(b,x);d=mt(d,this.water-5.5,y*.96);break}case"desert":{let m=18*Math.pow(s.ridge(r/80,a/200,3),1.5)+22*s.fbm(r/600,a/600,3)+6*s.fbm(r/160,a/160,2),g=c.fbm(t/650,e/650,4),_=st(.12,.2,g)*(34+22*s.fbm(t/170,e/170,2));_=Math.floor(_/6)*6+st(0,1,_%6/6)*0,d=l+m+_*(.1+.9*h)+f;let v=st(.28,.44,c.fbm(r/200+3.1,a/200-2.4,2))*o*(1-st(.06,.15,g));d=mt(d,this.water-4.2,v);break}case"arctic":{let m=l+4+14*s.fbm(r/300,a/300,4)+4*s.fbm(r/60,a/60,2)+f,g=l-9+3*s.fbm(r/90,a/90,3),_=1-st(42,130,i+48*c.n2(t/260,e/260)),v=st(-.1,.4,c.fbm(t/1300,e/1300,3)),b=170*Math.pow(s.ridge(r/520,a/520,5),2.5)*v*st(260,620,i);d=mt(g,m,_)+b;break}case"shore":{let m=this.inland(t,e)+14*u.n2(t/90,e/90);if(m<0){d=this.water-3-Math.min(9,-m*.06)-2.5*s.fbm(t/30,e/30,2);break}let g=2.5+64*st(0,360,m)+10*s.fbm(r/160,a/160,3),_=120*Math.pow(st(500,1900,m),1.3)*(.4+.6*s.ridge(r/380,a/380,4));d=this.water+g+_;let v=p.rock,b=Math.min(t-v[0],v[2]-t,e-v[1],v[3]-e)+18*c.n2(t/60,e/60);b>0&&(d=Math.max(d,this.water+4+52*st(0,22,b)+3*s.fbm(t/40,e/40,2)));break}case"darkforest":{d=l+7*s.fbm(r/460,a/460,3)+3*s.fbm(r/120,a/120,2)+34*Math.pow(s.ridge(r/900,a/900,3),2.5)*st(260,760,i)+f;let m=st(.28,.44,c.fbm(r/185,a/185,2))*o,g=(1-st(.02,.065,Math.abs(u.n2(r/680,a/680))))*o;d=mt(d,this.water-4.2,Math.max(m,g));break}case"cherry":{let m=24*s.fbm(r/420,a/420,4)+9*s.fbm(r/130,a/130,3),g=st(-.4,.2,c.fbm(t/1300,e/1300,3)),_=150*Math.pow(s.ridge(r/560,a/560,5),2.2)*g*(.1+.9*h);d=l+m+_+f;let v=this.track&&this.track.cross,b=v?st(65,110,Math.hypot(t-v.x,e-v.z)):1,x=Math.abs(c.n2(r/720,a/720)),y=(1-st(.025,.075,x))*o*b,w=st(.28,.44,c.fbm(r/210,a/210,2))*o*b*(1-st(120,240,i));d=mt(d,this.water-4.5,Math.max(y,w));break}case"peaks":{let m=l+9*s.fbm(r/360,a/360,3)+4*s.fbm(r/110,a/110,2)+f,g=300*Math.pow(s.ridge(r/420,a/420,5),1.9)*st(70,420,i),_=90*Math.pow(s.ridge(r/150,a/150,3),3)*st(60,240,i);d=m+g+_;let v=st(.26,.42,c.fbm(r/210+4.2,a/210-1.7,2))*o*(1-st(115,220,i));d=mt(d,this.water-5.5,v);break}case"ocean":{let m=1.1*Math.pow(s.ridge(t/14,e/34,2),2),g=11*Math.pow(Math.max(0,c.fbm(r/95,a/95,3)),1.4)*(.25+.75*o),_=Math.abs(u.n2(r/460,a/460)),v=(1-st(.02,.08,_))*18*o,b=34*Math.pow(s.ridge(r/340,a/340,4),2.6)*st(90,320,i);d=l+5.5*s.fbm(r/280,a/280,3)+2.6*s.fbm(r/72,a/72,2)+m+g-v+b+f;let x=i<32?this.water-10:this.water-5;d=Math.min(d,x);break}case"badlands":{let m=l+6*s.fbm(r/280,a/280,3)+f,g=c.fbm(t/520,e/520,4),_=st(.05,.13,g)*(34+26*s.fbm(t/190,e/190,2));_=Math.floor(_/5)*5;let v=st(-.05,-.25,g)*st(30,90,i),b=Math.max(0,u.n2(t/11,e/11)-.5)/.5,x=v*Math.floor(Math.pow(b,.55)*42/3)*3;d=m+_*(.15+.85*h)+x;break}case"meadow":{let m=30*s.fbm(r/460,a/460,4)+12*s.fbm(r/150,a/150,3),g=st(-.55,.15,c.fbm(t/1500+3,e/1500,3)),_=200*Math.pow(s.ridge(r/600,a/600,5),2.1)*g*(.12+.88*h);d=l+m+_+f;let v=Math.abs(c.n2(r/700,a/700)),b=(1-st(.025,.085,v))*o,x=st(.22,.38,c.fbm(r/220-2.3,a/220+5.1,2))*o*(1-st(130,260,i));d=mt(d,this.water-5,Math.max(b,x)*st(this.water-6,this.water+34,d));break}case"plains":{let m=10*s.fbm(r/560,a/560,3)+4*s.fbm(r/170,a/170,2),g=68*Math.pow(s.ridge(r/860,a/860,4),2.3)*st(320,860,i);d=l+m+g+f;let _=Math.abs(c.n2(r/760,a/760)),v=(1-st(.02,.07,_))*o,b=st(.28,.44,c.fbm(r/215+1.9,a/215-3.7,2))*o;d=mt(d,this.water-4.2,Math.max(v,b));break}case"nether":{let m=24*s.fbm(r/360,a/360,4)+12*s.fbm(r/120,a/120,3)+4*s.fbm(r/42,a/42,2),g=62*Math.pow(s.ridge(r/220,a/220,4),2.5)*st(55,220,i),_=this.netherRegion(t,e),v=c.fbm(r/240,a/240,3),b=_==="fortress"?.14:_==="warped"?.1:_==="basalt"?.08:-.04,x=st(.08-b,.34-b,v)*o,y=Math.abs(u.n2(r/460,a/460)),w=(1-st(.025,.1,y))*o,T=Math.max(x,w),C=st(78,165,i)*(36+22*s.ridge(r/140,a/140,3));d=l+m+g+C+f,d=mt(d,this.lava-5.5,T*.96);break}case"deepdark":{let m=6.5*s.fbm(r/360,a/360,3)+2.6*s.fbm(r/110,a/110,2),g=n>=0?n:this.track.near(t+.5,e+.5,!1).s,_=this.caveProfile(g),v=_.sub,b=Math.max(22,_.halfW-14),x=st(b,_.halfW+18,i),y=(32+24*s.ridge(r/145,a/145,4))*x,w=Math.floor(y/3)*3+y%3*.35,T=c.fbm(t/115,e/115,3),C=st(this.hw+7,this.hw+16,i)*(1-st(_.halfW-4,_.halfW+10,i)),I=0;v==="lush_river"||v==="lush_waterfall"?I=st(-.08,.24,T)*C*14:v==="lava_dripstone"?I=st(-.06,.26,T)*C*25:v==="dripstone_cathedral"?I=st(.06,.34,T)*C*13:v==="ancient_viaducts"||v==="ancient_city"?I=st(.04,.36,T)*C*20:I=st(.14,.42,T)*C*12,d=l+m+f+w-I;break}}return d+this.detail(t,e,i)}detail(t,e,i){if(i<12)return 0;let n=this.noise,s=this.noise3,c=st(12,24,i),u=Math.max(0,this.noise2.fbm(t/47+5,e/47-2,2)-.18);switch(this.st){case"taiga":return c*(3.2*s.fbm(t/24,e/24,3)+1.2*n.n2(t/7.5,e/7.5)+16*u);case"jungle":return c*(3.8*s.fbm(t/20,e/20,3)+1.4*n.n2(t/6.5,e/6.5)+20*u);case"desert":return c*(3.5*Math.pow(n.ridge(t/16,e/34,2),2)+1.2*s.fbm(t/22,e/22,2)+9*u);case"arctic":return c*(2.6*s.fbm(t/18,e/30,3)+.8*n.n2(t/6,e/6)+12*u);case"nether":return c*(4.2*s.fbm(t/16,e/16,3)+1.8*n.n2(t/5.5,e/5.5)+18*u);case"shore":return this.inland(t,e)<6?0:c*(1.6*s.fbm(t/20,e/20,2)+9*u);case"darkforest":return c*(1.4*s.fbm(t/22,e/22,2)+.6*n.n2(t/7,e/7)+6*u);case"cherry":return c*(2.2*s.fbm(t/22,e/22,3)+.8*n.n2(t/7,e/7)+11*u);case"peaks":return c*(3*s.fbm(t/18,e/18,3)+1.2*n.n2(t/6,e/6)+14*u);case"ocean":return c*(1*s.fbm(t/16,e/16,2)+5*u);case"badlands":return c*(.8*s.fbm(t/24,e/24,2)+3*u);case"meadow":return c*(2.6*s.fbm(t/24,e/24,3)+.9*n.n2(t/7.5,e/7.5)+13*u);case"plains":return c*(1*s.fbm(t/26,e/26,2)+.4*n.n2(t/8,e/8)+3*u);case"deepdark":return c*(3.4*s.fbm(t/16,e/16,3)+1.6*n.n2(t/5.5,e/5.5)+14*u)}return 0}runoff(t,e){return this.st==="shore"?this.hw+1.85:this.st==="deepdark"?this.hw+2.4:this.hw+2+3*(.5+.5*this.noise3.n2(t/41+3.7,e/41-8.1))}column(t,e){let i=this.col,n=this.A,s=this.B,c=this.track.near(t+.5,e+.5,!1);i.d=c.d,i.s=c.s,i.fluid=0,i.band=0;let u=c.d<60?this.runoff(t+.5,e+.5):this.hw+4;if(c.d<u){if(i.smooth=1,i.h=c.h,i.raw=c.h,c.d<this.hw)i.kind=1,i.top=this.pathTile(t,e,c),i.sideTop=i.top,i.sub=this.st==="nether"?n.nether_brick:n.stone_brick,i.deep=i.sub;else{i.kind=2;let r=this.track.K[c.i];(r>.0048&&c.lat<0||r<-.0048&&c.lat>0)&&c.d<this.hw+3.6?(i.top=this.st==="desert"?n.sand:this.st==="badlands"?n.red_sand:this.st==="nether"?n.nether_sand:n.gravel,i.sideTop=i.top,i.sub=i.top,i.deep=n.stone):this.surfaceTiles(i,Math.floor(i.h),t,e,!1)}return i}i.smooth=0,i.kind=0;let p=c.h,l=c.d,h=this.terrainRaw(t,e,l,c.s),o;if(l>1e8)o=Math.round(h);else{let r=h-p,a=st(u-.25,u+3.8+.55*Math.abs(r),l),f=mt(p,h,a);o=l<u+1.5&&r<.8?Math.floor(f+.05):Math.round(f)}return i.raw=o,s.ice&&o<this.water?(i.h=this.water,i.top=n.ice,i.sideTop=n.packed_ice,i.sub=n.packed_ice,i.deep=n.stone,i):(i.h=o,this.surfaceTiles(i,o,t,e,!1),o<this.water&&!this.under?i.fluid=1:o<this.lava&&(i.fluid=2),i)}pathTile(t,e,i){let n=this.A,s=this.track,c=t+.5-this.start.x,u=e+.5-this.start.z,p=c*this.start.tx+u*this.start.tz,l=this.pathTiles,h=N(t,e,5),o=this.noise2.n2(t/9,e/9);return o>.4?l[1%l.length]:o<-.5?l[2%l.length]:l[Math.floor(h*h*l.length)]}surfaceTiles(t,e,i,n){let s=this.A,c=this.B,u=c.base;if(t.kind===0&&e>=this.water+1){let p=this.noise2.fbm(i/47+5,n/47-2,2),l=this.noise3.n2(i/13+40,n/13-7),h=N(i,n,61);if(p>.36+.05*l){let o=this.st;if(o==="taiga"||o==="jungle"){t.top=h<.45?s.mossycobble:h<.8?s.stone:s.cobble,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;return}if(o==="desert"&&e<=u+20){t.top=h<.7?s.desert_stone:s.desert_sandstone,t.sideTop=s.desert_stone,t.sub=s.desert_stone,t.deep=s.desert_stone;return}if(o==="arctic"&&h<.55){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;return}}if(this.st==="taiga"&&e<u+48){if(l>.42){t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side,t.sub=s.dirt,t.deep=s.stone;return}if(l<-.62){t.top=h<.6?s.gravel:s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}if(Math.abs(l)<.025){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}}if(this.st==="jungle"&&e<u+48){if(l<-.6){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}if(l>.6){t.top=s.mossycobble,t.sideTop=s.mossycobble,t.sub=s.dirt,t.deep=s.stone;return}}if(this.st==="desert"&&e<=u+20){if(l>.55){t.top=s.desert_sandstone,t.sideTop=s.desert_sandstone,t.sub=s.desert_sandstone,t.deep=s.desert_stone;return}if(l<-.6){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.sandstone;return}}if(this.st==="arctic"&&l<-.62&&h<.6){t.top=s.gravel,t.sideTop=s.gravel,t.sub=s.permafrost,t.deep=s.stone;return}}switch(this.st){case"desert":e>u+20?(t.top=s.red_sand,t.sideTop=s.tc_orange,t.sub=s.tc_orange,t.deep=s.tc_red,t.band=1):e<this.water+2&&t.kind!==2?(t.top=e<this.water+1?s.sand:s.grass,t.sideTop=e<this.water+1?s.sand:s.grass_side,t.sub=s.sand,t.deep=s.sandstone):(t.top=t.kind===2?s.sand:s.desert_sand,t.sideTop=t.top,t.sub=t.top,t.deep=s.desert_sandstone);break;case"jungle":if(e<this.water+1){t.top=s.clay,t.sideTop=s.clay,t.sub=s.dirt,t.deep=s.stone;break}if(e>u+48){t.top=s.stone,t.sideTop=s.mossycobble,t.sub=s.stone,t.deep=s.stone;break}t.kind===2||this.noise2.n2(i/14,n/14)>.2?(t.top=s.grass,t.sideTop=s.grass_side):(t.top=s.litter,t.sideTop=s.litter_side),t.sub=s.dirt,t.deep=s.stone;break;case"taiga":{let p=5*this.noise2.n2(i/22,n/22);if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.stone;break}if(e>u+95+p){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>u+70+p){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}if(e>u+48+p){t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side,t.sub=s.dirt,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"nether":{let p=this.netherRegion(i,n),l=N(i,n,68),h=s.blackstone??s.basalt,o=s.gilded_blackstone??h,r=s.magma??s.netherrack;if(t.sub=s.netherrack,t.deep=s.netherrack,t.sideTop=s.netherrack,e<=this.lava+2&&t.kind===0){t.top=l<.42?r:l<.78?h:s.basalt_top,t.sideTop=h,t.sub=s.basalt,t.deep=s.obsidian;break}p==="crimson"?(t.top=l<.82?s.crimson_nylium:s.netherrack,t.sideTop=s.netherrack):p==="warped"?(t.top=l<.84?s.warped_nylium:s.netherrack,t.sideTop=s.netherrack,t.sub=s.netherrack):p==="fortress"?(t.top=l<.46?h:l<.78?s.nether_brick:l<.88?o:s.crimson_nylium,t.sideTop=h,t.sub=h,t.deep=s.obsidian):p==="soul"?(t.top=l<.62?s.nether_sand:s.soul_soil,t.sideTop=s.soul_soil,t.sub=s.soul_soil,t.deep=s.basalt):p==="basalt"?(t.top=l<.48?s.basalt_top:l<.82?h:r,t.sideTop=s.basalt,t.sub=h,t.deep=s.obsidian):t.top=s.netherrack;break}case"shore":{let p=this.inland(i,n),l=N(i,n,63);if(e<this.water){if(this.noise2.n2(i/34,n/34)+.3*this.noise3.n2(i/9,n/9)>.25&&e>this.water-9){let o=[s.coral_pink,s.coral_yellow,s.coral_blue,s.coral_purple];t.top=o[Math.floor(N(Math.floor(i/3),Math.floor(n/3),64)*4)],t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}t.top=e<this.water-8?s.gravel:s.sand,t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}if(p<22&&e<this.water+5){t.top=l<.45?s.stone:l<.7?s.gravel:s.sand,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}if(e>this.water+150){t.top=e>this.water+260?s.snow:s.stone,t.sideTop=t.top===s.snow?s.snow_side:s.stone,t.sub=s.stone,t.deep=s.stone;break}if(this.noise2.n2(i/21,n/21)>.42){t.top=l<.7?s.stone:s.gravel,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"darkforest":{if(e<this.water+1){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;break}let p=this.noise3.n2(i/17+3,n/17-9);p>.35?(t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side):p<-.55?(t.top=s.moss,t.sideTop=s.moss):(t.top=s.grass,t.sideTop=s.grass_side),t.sub=s.dirt,t.deep=s.stone;break}case"cherry":case"meadow":{let p=5*this.noise2.n2(i/22,n/22);if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.stone;break}if(e>u+110+p){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>u+80+p){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"peaks":{let p=6*this.noise2.n2(i/18,n/18),l=N(i,n,65);if(e<this.water+1){t.top=s.gravel,t.sideTop=s.gravel,t.sub=s.stone,t.deep=s.stone;break}if(e>u+170+p){t.top=l<.6?s.packed_ice:s.snow,t.sideTop=s.packed_ice,t.sub=s.packed_ice,t.deep=s.stone;break}if(e>u+55+p){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>u+22+p){t.top=l<.2?s.gravel:s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"ocean":{let p=this.oceanZone(t.s),l=this.noise2.fbm(i/85,n/85,3),h=N(i,n,66),o=[s.coral_blue,s.coral_pink,s.coral_purple,s.coral_yellow,s.coral_red??s.coral_pink],r=s.prismarine_bricks??s.prismarine,a=s.magma??s.obsidian;if(p==="coral_reef"){if(l>.04&&this.noise3.n2(i/7,n/7)>-.25){t.top=o[Math.floor(N(Math.floor(i/3),Math.floor(n/3),67)*5)],t.sideTop=t.top,t.sub=s.sand,t.deep=s.sandstone;break}t.top=h<.14?s.silver_sand:s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.sandstone;break}if(p==="ruins"){if(l>.18){t.top=h<.55?s.sandstone:h<.85?s.stone_brick:s.sandstone_block,t.sideTop=s.sandstone,t.sub=s.sandstone,t.deep=s.stone;break}if(l<-.14&&this.noise3.n2(i/7,n/7)>-.2){t.top=o[Math.floor(N(Math.floor(i/3),Math.floor(n/3),67)*5)],t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}t.top=h<.16?s.silver_sand:s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.sandstone;break}if(p==="kelp_shipwreck"){let f=this.noise3.n2(i/20+5,n/20);t.top=f>.36?s.gravel:f<-.45?s.clay:s.sand,t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}if(e<u-4&&this.noise3.n2(i/8,n/8)>.48){t.top=h<.65?a:s.obsidian,t.sideTop=s.obsidian,t.sub=s.basalt,t.deep=s.obsidian;break}if(l>.16){t.top=h<.55?r:h<.82?s.prismarine:s.dark_prismarine,t.sideTop=s.prismarine,t.sub=s.stone,t.deep=s.deepslate??s.stone;break}t.top=h<.52?s.gravel:h<.8?s.stone:s.sand,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.deepslate??s.stone;break}case"badlands":{if(e<this.water+1){t.top=s.red_sand,t.sideTop=s.red_sand,t.sub=s.red_sand,t.deep=s.tc_orange;break}if(e>u+6){let p=e>u+26&&this.noise3.n2(i/60,n/60)>.1;t.top=p?N(i,n,68)<.6?s.dry_dirt:s.grass:s.red_sand,t.sideTop=s.tc_orange,t.sub=s.tc_orange,t.deep=s.tc_red,t.band=1;break}t.top=s.red_sand,t.sideTop=s.red_sand,t.sub=s.red_sand,t.deep=s.tc_orange;break}case"plains":{if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.dirt,t.deep=s.stone;break}let p=this.noise3.n2(i/30+11,n/30-4);if(t.kind===0&&p>.62){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"arctic":if(e>u+45+4*this.noise2.n2(i/14,n/14)&&this.noise2.n2(i/7,n/7)>.1){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.permafrost,t.deep=s.stone;break;case"deepdark":{let p=this.caveSubZone(t.s),l=this.noise2.fbm(i/22,n/22,2),h=this.noise3.n2(i/10+7,n/10-5),o=N(i,n,69),r=s.sculk??s.dark_prismarine,a=s.sculk_catalyst??s.prismarine,f=s.deepslate??s.basalt,d=s.deepslate_bricks??s.stone_brick,m=s.tuff??s.stone,g=s.dripstone??s.tc_brown,_=s.amethyst??s.coral_purple,v=s.calcite??s.tc_white;p==="ancient_city"||p==="ancient_viaducts"?t.d<this.hw+7&&l>.04||l>.1?(t.top=h>.56||o<.09&&l>.28?a:r,t.sideTop=r,t.sub=f,t.deep=s.obsidian):(t.top=o<.48?d:o<.8?f:m,t.sideTop=f,t.sub=f,t.deep=s.obsidian):p==="dripstone_cathedral"?e<=this.water+1?(t.top=o<.55?g:m,t.sideTop=f,t.sub=f,t.deep=f):l>-.14?(t.top=o<.78?g:o<.92?s.tc_brown:m,t.sideTop=g,t.sub=m,t.deep=f):(t.top=o<.52?m:o<.84?f:s.stone,t.sideTop=m,t.sub=f,t.deep=s.obsidian):p==="lava_dripstone"?e<=this.lava+2?(t.top=o<.55?s.basalt_top:s.obsidian,t.sideTop=s.basalt,t.sub=s.obsidian,t.deep=s.obsidian):l>-.08?(t.top=o<.74?g:o<.9?s.tc_brown:s.basalt_top,t.sideTop=g,t.sub=f,t.deep=s.basalt):(t.top=o<.45?s.basalt_top:o<.8?f:m,t.sideTop=s.basalt,t.sub=f,t.deep=s.obsidian):p==="amethyst_geode"?e<=this.water+1?(t.top=o<.55?m:f,t.sideTop=f,t.sub=f,t.deep=s.obsidian):l>.34&&h>.18?(t.top=h>.44?_:v,t.sideTop=v,t.sub=f,t.deep=s.obsidian):l>.2?(t.top=v,t.sideTop=m,t.sub=f,t.deep=s.obsidian):(t.top=o<.48?f:o<.82?m:s.basalt_top,t.sideTop=f,t.sub=f,t.deep=s.obsidian):e<=this.water+1?(t.top=o<.62?s.clay:s.moss,t.sideTop=s.clay,t.sub=s.clay,t.deep=m):l>-.18?(t.top=o<.78?s.moss:o<.92?s.mossycobble:s.clay,t.sideTop=s.moss,t.sub=s.dirt,t.deep=m):(t.top=o<.45?m:o<.78?s.stone:s.mossycobble,t.sideTop=m,t.sub=f,t.deep=f);break}}}treeAtCell(t,e){let i=t*100003+e,n=this.treeCache.get(i);if(n!==void 0)return n;let s=this._treeAtCell(t,e);return this.treeCache.size>32e3&&this.treeCache.clear(),this.treeCache.set(i,s),s}_treeAtCell(t,e){let i=this.treeGrid,n=this.B.seed,s=this.st,c=this.A,u=t*i+Math.floor(N(t,e,n+1)*i),p=e*i+Math.floor(N(t,e,n+2)*i),l=this.noise3.fbm(u/260,p/260,2),h;switch(s){case"taiga":h=.52+.44*st(-.35,.2,l);break;case"jungle":h=.74+.24*st(-.35,.25,l);break;case"desert":h=.28;break;case"arctic":h=.3+.5*st(-.25,.3,l);break;case"nether":{let _=this.netherRegion(u,p);h=_==="crimson"||_==="warped"?.9:_==="fortress"?.34:.62;break}case"shore":h=this.inland(u,p)<10?0:.28+.38*st(-.25,.3,l);break;case"plains":h=.16+.48*st(.05,.45,l);break;case"darkforest":h=.8+.18*st(-.45,.15,l);break;case"cherry":h=.58+.38*st(-.35,.25,l);break;case"peaks":h=.3+.46*st(-.25,.25,l);break;case"ocean":h=.62+.34*st(-.2,.3,this.noise2.fbm(u/95,p/95,3));break;case"badlands":h=.3;break;case"meadow":h=.16+.36*st(.1,.48,l);break;case"deepdark":h=.62;break}if(N(t,e,n)>h)return null;let o=this.column(u,p),r=s==="darkforest"||s==="cherry"||s==="jungle"?4.2:s==="deepdark"||s==="ocean"||s==="arctic"||s==="nether"?4.6:s==="plains"?7:5.5;if(o.d<this.hw+r+3.2*N(t,e,n+6)||o.fluid||o.smooth)return null;let a=!this.under&&this.water>-100&&o.d<62&&o.h<=this.water+5.5&&(s==="jungle"||s==="darkforest"||s==="taiga"||s==="cherry"||s==="meadow"||s==="plains"||s==="peaks"||s==="arctic");if(a&&N(t,e,n+19)>(s==="jungle"||s==="darkforest"?.16:.28)||this._arches&&this._arches.length&&o.d<this.hw+16&&this.archAt(u,p,{s:o.s}))return null;let f=this.track.cross;if(f&&Math.abs(u-f.x)<60&&Math.abs(p-f.z)<60&&this.track._nearWin(u+.5,p+.5,f.iUp,this.track.qb).d<this.hw+r+2.5)return null;let d=N(t,e,n+3),m=this.B.base,g=null;if(s==="taiga")o.top===c.snow||o.top===c.stone||o.top===c.sand?g=null:o.h>m+36||o.top===c.coniferous_litter?g=d<.48?"tallspruce":d<.88?"spruce":"bush":g=d<.18?"oak":d<.32?"birch":d<.66?"tallspruce":d<.88?"spruce":d<.94?"bigoak":"bush";else if(s==="jungle")o.top===c.stone||o.top===c.clay?g=null:a?g=d<.55?"palm":"bush":g=d<.34?"giant":d<.72?"jungle":d<.92?"bush":"oak";else if(s==="desert")g=o.band?null:o.h<this.water+5?d<.85?"palm":null:d<.8?"cactus":d<.92?"acacia":"deadbush";else if(s==="arctic")g=o.top===c.ice?d<.16?"spike":null:o.top===c.stone?null:d<.38?"tallspruce":d<.72?"spruce":"spike";else if(s==="nether"){let _=this.netherRegion(u,p);_==="crimson"?g=d<.95?"crimson":"glow":_==="warped"?g=d<.95?"warped":"glow":_==="fortress"?g=d<.45?"crimson":d<.78?"soul_brazier":"pillar":_==="basalt"?g=d<.88?"pillar":"glow":_==="soul"?g=d<.48?"soul_brazier":d<.82?"pillar":"spire":g=d<.46?"pillar":d<.88?"spire":"glow"}else if(s==="shore")g=o.top!==c.grass?null:d<.48?"palm":d<.76?"oak":d<.9?"birch":"bush";else if(s==="plains")g=o.top!==c.grass?null:d<.34?"oak":d<.64?"bigoak":d<.82?"birch":"bush";else if(s==="darkforest")g=o.top===c.dirt?null:d<.74?"darkoak":d<.83?"redmush":d<.9?"brownmush":d<.96?"oak":"bush";else if(s==="cherry")g=o.top!==c.grass?null:d<.5?"bigcherry":d<.88?"cherry":d<.96?"cbush":"oak";else if(s==="peaks")g=o.top===c.snow||o.top===c.packed_ice?d<.24?"spike":null:o.top===c.grass?d<.48?"tallspruce":d<.92?"spruce":"bush":d<.35?"spruce":null;else if(s==="ocean"){let _=this.oceanZone(o.s);_==="coral_reef"?g=d<.72?"coral":d<.83?"wildlife_fish":d<.91?"wildlife_turtle":d<.96?"wildlife_dolphin":"magma_vent":_==="ruins"?g=d<.54?"coral":d<.72?"pillar_p":d<.84?"wildlife_turtle":d<.94?"wildlife_fish":"wildlife_dolphin":_==="kelp_shipwreck"?g=d<.56?"kelp_grove":d<.76?"coral":d<.88?"wildlife_dolphin":d<.95?"wildlife_fish":"magma_vent":g=d<.46?"rock_stack_ocean":d<.66?"pillar_p":d<.82?"magma_vent":d<.92?"wildlife_dolphin":"coral"}else if(s==="badlands")g=o.top===c.grass||o.top===c.dry_dirt?d<.72?"oak":"deadbush":o.band?null:d<.68?"cactus":"deadbush";else if(s==="meadow")g=o.top!==c.grass?null:d<.3?"oak":d<.6?"bigoak":d<.84?"birch":"bush";else if(s==="deepdark"){let _=this.caveSubZone(o.s);_==="ancient_city"||_==="ancient_viaducts"?g=d<.44?"sculk_pillar":d<.72?"ruined_arch_pier":d<.9?"glow_cluster":"stalagmite":_==="dripstone_cathedral"?g=d<.36?"dripstone_col":d<.92?"stalagmite":"glow_cluster":_==="lava_dripstone"?g=d<.34?"dripstone_col":d<.88?"stalagmite":"pillar":_==="amethyst_geode"?g=d<.62?"amethyst_spire":d<.84?"stalagmite":"glow_cluster":g=d<.68?"azalea":d<.88?"stalagmite":"glow_cluster"}return g?{type:g,x:u,z:p,y:o.h,r:N(t,e,n+4),h2:N(t,e,n+5)}:null}buildTree(t,e,i=null){let n=this.A,{x:s,y:c,z:u}=t,p=t.r,l=(h,o,r,a,f,d,m=.8)=>{let g=Math.ceil(Math.max(a,f));for(let _=-g;_<=g;_++)for(let v=-g;v<=g;v++)for(let b=-g;b<=g;b++){let x=(v*v+b*b)/(a*a)+_*_/(f*f);x>1.05||x>.62&&N(h+v*7+_*3,r+b*13+_*31,9)>m||e(h+v,o+_,r+b,d,!0)}};switch(t.type){case"oak":{let h=5+Math.floor(p*3);for(let o=0;o<h;o++)e(s,c+o,u,n.tree);l(s,c+h-1,u,2.7,2.2,n.leaves,.7);break}case"bigoak":{let h=8+Math.floor(p*4);for(let r=0;r<h;r++)e(s,c+r,u,n.tree);let o=[[1,0],[-1,0],[0,1],[0,-1]];for(let r=0;r<4;r++){let[a,f]=o[r],d=c+h-4+(r&1);for(let m=1;m<=3;m++)e(s+a*m,d+(m>>1),u+f*m,n.tree);l(s+a*3,d+2,u+f*3,2.6,1.8,n.leaves,.7)}l(s,c+h,u,3.4,2.6,n.leaves,.7);break}case"birch":{let h=6+Math.floor(p*4);for(let o=0;o<h;o++)e(s,c+o,u,n.aspen);l(s,c+h-1,u,2.2,2.6,n.aspen_leaves,.75);break}case"spruce":case"tallspruce":{let h=t.type==="tallspruce",o=(h?15:9)+Math.floor(p*(h?10:9)),r=this.st==="arctic"||c>this.B.base+55;for(let f=0;f<o;f++)e(s,c+f,u,n.pine);let a=h?5:3;for(let f=a;f<=o+1;f++){let d=(o+1-f)/(o-a+1),m=f%3===0?.65:f%3===1?-.35:.25,g=f===o+1?0:Math.max(0,Math.round(d*(h?4.2:3.4)+m));for(let _=-g;_<=g;_++)for(let v=-g;v<=g;v++)_*_+v*v>g*g+.6||(_===0&&v===0&&f<o||e(s+_,c+f,u+v,n.pine_needles,!0),r&&f&1&&_*_+v*v>(g-1)*(g-1)&&g>0&&e(s+_,c+f+1,u+v,n.snow,!1,!0))}r&&e(s,c+o+2,u,n.snow,!1,!0);break}case"giant":{let h=20+Math.floor(p*10);for(let o=0;o<h;o++)for(let r=0;r<2;r++)for(let a=0;a<2;a++)e(s+r,c+o,u+a,n.jungletree);l(s,c+h,u,5.5,2.4,n.jungleleaves,.7);for(let o=0;o<14;o++){let r=o*.45+t.h2*6,a=s+Math.round(Math.cos(r)*5),f=u+Math.round(Math.sin(r)*5),d=3+Math.floor(N(a,f,5)*9);for(let m=1;m<=d;m++)e(a,c+h-1-m,f,n.vine,!0)}for(let o=0;o<3;o++){let r=t.h2*6.28+o*2.1,a=c+Math.floor(h*(.5+.12*o)),f=Math.round(Math.cos(r)*4),d=Math.round(Math.sin(r)*4);for(let m=1;m<=4;m++)e(s+Math.round(f*m/4),a+(m>>1),u+Math.round(d*m/4),n.jungletree);l(s+f,a+3,u+d,3,1.6,n.jungleleaves,.7)}break}case"jungle":{let h=9+Math.floor(p*8);for(let o=0;o<h;o++)e(s,c+o,u,n.jungletree);l(s,c+h,u,3.3,1.8,n.jungleleaves,.7);for(let o=0;o<6;o++){let r=o*1.05+t.h2*6,a=s+Math.round(Math.cos(r)*3),f=u+Math.round(Math.sin(r)*3),d=2+Math.floor(N(a,f,5)*6);for(let m=1;m<=d;m++)e(a,c+h-1-m,f,n.vine,!0)}break}case"bush":{let h=this.st==="jungle"?n.jungleleaves:n.leaves;e(s,c,u,this.st==="jungle"?n.jungletree:n.tree),l(s,c+1,u,2.2,1.4,h,.6);break}case"darkoak":{let h=6+Math.floor(p*4);for(let o=0;o<h;o++)for(let r=0;r<2;r++)for(let a=0;a<2;a++)e(s+r,c+o,u+a,n.darkoak);l(s,c+h,u,4.6+p,1.8,n.darkoak_leaves,.72),l(s,c+h+2,u,3.2,1.4,n.darkoak_leaves,.7);break}case"redmush":{let h=5+Math.floor(p*4);for(let o=0;o<h;o++)e(s,c+o,u,n.mush_stem);for(let o=-2;o<=1;o++)for(let r=-3;r<=3;r++)for(let a=-3;a<=3;a++){let f=o===1?2:3,d=Math.max(Math.abs(r),Math.abs(a));d>f||o<1&&d<f||o===1&&d===f&&Math.abs(r)===Math.abs(a)||Math.abs(r)===3&&Math.abs(a)===3||e(s+r,c+h+o,u+a,n.mush_red)}break}case"brownmush":{let h=5+Math.floor(p*4);for(let o=0;o<h;o++)e(s,c+o,u,n.mush_stem);for(let o=-4;o<=4;o++)for(let r=-4;r<=4;r++)!(Math.abs(o)===4&&Math.abs(r)>=3)&&!(Math.abs(r)===4&&Math.abs(o)>=3)&&e(s+o,c+h,u+r,n.mush_brown);break}case"cherry":case"bigcherry":{let h=t.type==="bigcherry",o=(h?6:4)+Math.floor(p*2);for(let f=0;f<o;f++)e(s,c+f,u,n.cherry_log);let r=t.h2*6.28,a=h?[0,2.1,4.2]:[0,Math.PI];for(let f=0;f<a.length;f++){let d=r+a[f],m=Math.round(Math.cos(d)),g=Math.round(Math.sin(d)),_=s,v=u,b=c+o-1,x=h?4:3;for(let w=1;w<=x;w++)_+=m,v+=g,b+=1,e(_,b,v,n.cherry_log);let y=f===0?2.5:2.1;l(_,b+2,v,(h?4.2:3.6)+p*.8,y,n.cherry_leaves,.78);for(let w=0;w<(h?9:7);w++){let T=w*.8+t.h2*5,C=_+Math.round(Math.cos(T)*3),I=v+Math.round(Math.sin(T)*3),R=1+Math.floor(N(C,I,12)*3);for(let A=0;A<R;A++)e(C,b-A,I,n.cherry_leaves,!0)}}break}case"cbush":{e(s,c,u,n.cherry_log),l(s,c+1,u,2.2,1.4,n.cherry_leaves,.6);break}case"coral":{let h=[n.coral_blue,n.coral_pink,n.coral_purple,n.coral_yellow,n.coral_red??n.coral_pink],o=h[Math.floor(p*5)],r=h[Math.floor(t.h2*5)],a=h[Math.floor(N(s,u,15)*5)],f=Math.floor(N(s,u,16)*3);if(f===0){l(s,c,u,1.8+p*1.4,1.3,o,.82);let d=4+Math.floor(p*3);for(let m=0;m<d;m++){let g=m*(6.28/d)+t.h2*3,_=3+Math.floor(N(s+m,u,13)*6),v=s+Math.round(Math.cos(g)*1.6),b=u+Math.round(Math.sin(g)*1.6),x=m%3===0?o:m%3===1?r:a;for(let y=0;y<_;y++)e(v,c+1+y,b,x),(y===Math.floor(_*.5)||y===_-2)&&(v+=Math.round(Math.cos(g)),b+=Math.round(Math.sin(g)),e(v,c+1+y,b,x));i&&N(v,b,18)<.55&&i(v,c+1+_,b,m&1?n.p_coral_a:n.p_coral_b,p,.48,.95)}}else if(f===1){let d=2+Math.floor(p*2);for(let m=0;m<d;m++){let g=2.6-m*.6+t.h2*.8,_=c+m*2,v=m===0?o:r;for(let b=-3;b<=3;b++)for(let x=-3;x<=3;x++)b*b+x*x<=g*g&&e(s+b,_,u+x,v);m>0&&e(s,_-1,u,o)}i&&n.sea_pickle!=null&&i(s,c+d*2-1,u,n.sea_pickle,p,.44,.9)}else{let d=4+Math.floor(p*5);l(s,c,u,2.2,1.5,o,.85);for(let m=1;m<=d;m++){let g=Math.round(Math.sin(m*.6+t.h2*6)*1.4);e(s+g,c+m,u,m>d*.5?r:o),m<d-1&&e(s+g+1,c+m,u+(m&1),o)}i&&n.sea_pickle!=null&&t.h2<.6&&i(s+1,c+2,u,n.sea_pickle,t.h2,.42,.85)}break}case"pillar_p":{let h=n.prismarine_bricks??n.prismarine,o=n.sea_lantern??n.glowstone,r=5+Math.floor(p*p*14);for(let a=0;a<r;a++)for(let f=0;f<2;f++)for(let d=0;d<2;d++)e(s+f,c+a,u+d,a%4===0?n.dark_prismarine:N(s+f,c+a,u+d)<.55?h:n.prismarine);e(s,c+r,u,o),e(s+1,c+r,u+1,o);break}case"rock_stack_ocean":{let h=n.prismarine_bricks??n.prismarine,o=n.sea_lantern??n.glowstone,r=n.deepslate??n.stone,a=10+Math.floor(p*14);for(let f=0;f<a;f++){let d=f<a*.35?2:f<a*.72?1:0;for(let m=-d;m<=d;m++)for(let g=-d;g<=d;g++){if(Math.abs(m)+Math.abs(g)>d+(f<3?1:0))continue;let _=N(s+m*3,u+g*5+f*7,43),v=f===Math.floor(a*.6)&&m===0&&g===0?o:_<.14?t.h2<.5?n.coral_purple:n.coral_pink:_<.45?n.stone:_<.72?h:r;e(s+m,c+f,u+g,v)}}break}case"magma_vent":{let h=n.magma??n.lava,o=n.bubbles;for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++)e(s+r,c,u+a,r===0&&a===0?h:n.obsidian);if(e(s,c+1,u,h),i&&o!=null){let r=Math.min(20,Math.max(8,Math.floor(this.water-c-4)));for(let a=2;a<=r;a+=2)i(s,c+a,u,o,N(s,u+a,55),.46,1.8)}break}case"kelp_grove":{if(i){let h=5+Math.floor(p*4);for(let o=0;o<h;o++){let r=Math.round((N(s+o,u,61)-.5)*4),a=Math.round((N(s,u+o,62)-.5)*4),f=Math.min(22,Math.max(8,Math.floor(8+N(s+o,u+o,63)*14)));for(let d=0;d<f&&!(c+d>=this.water-3);d++)i(s+r,c+d,u+a,n.p_kelp,N(s+r,u+a,64),.46,1)}}break}case"wildlife_turtle":{let h=n.turtle_shell??n.moss,o=n.sand,r=Math.min(this.water-6,c+7+Math.floor(p*7)),a=t.h2<.5?1:0,f=(d,m)=>a?[m,d]:[d,m];for(let d=-1;d<=2;d++)for(let m=-1;m<=1;m++){let[g,_]=f(d,m);e(s+g,r,u+_,o,!1,!1,!0),e(s+g,r+1,u+_,h,!1,!1,!0)}for(let[d,m]of[[1,-2],[1,-3],[1,2],[1,3],[-2,-1],[-2,1]]){let[g,_]=f(d,m);e(s+g,r,u+_,h,!1,!1,!0)}{let[d,m]=f(3,0);e(s+d,r,u+m,h,!1,!1,!0)}break}case"wildlife_dolphin":{let h=n.dolphin_skin??n.silver_sand,o=Math.min(this.water-5,c+9+Math.floor(p*8)),r=t.h2<.5?1:0,a=(f,d)=>r?[d,f]:[f,d];for(let f=-3;f<=3;f++){let[d,m]=a(f,0);e(s+d,o,u+m,h,!1,!1,!0),f>=-1&&f<=2&&e(s+d,o+1,u+m,h,!1,!1,!0)}{let[f,d]=a(4,0);e(s+f,o,u+d,h,!1,!1,!0)}{let[f,d]=a(0,0);e(s+f,o+2,u+d,h,!1,!1,!0)}for(let[f,d]of[[1,-1],[1,1],[-4,-1],[-4,0],[-4,1]]){let[m,g]=a(f,d);e(s+m,o,u+g,h,!1,!1,!0)}break}case"wildlife_fish":{let h=n.clownfish??n.tc_orange,o=Math.min(this.water-5,c+4+Math.floor(p*5)),r=4+Math.floor(t.h2*3);for(let a=0;a<r;a++){let f=s+Math.round((N(s+a,u,71)-.5)*6),d=u+Math.round((N(s,u+a,72)-.5)*6),m=o+Math.floor(N(s+a,u+a,73)*4),g=a%3===0?h:a%3===1?n.coral_yellow:h;e(f,m,d,g,!1,!1,!0)}break}case"cactus":{let h=3+Math.floor(p*4);for(let o=0;o<h;o++)e(s,c+o,u,n.cactus);if(h>=5){let o=t.h2<.5?1:0,r=o?0:1,a=c+2;if(e(s+o,a,u+r,n.cactus),e(s+o*2,a,u+r*2,n.cactus),e(s+o*2,a+1,u+r*2,n.cactus),h>=6){let f=c+3;e(s-o,f,u-r,n.cactus),e(s-o*2,f,u-r*2,n.cactus),e(s-o*2,f+1,u-r*2,n.cactus)}}break}case"deadbush":e(s,c,u,n.acacia);break;case"palm":{let h=6+Math.floor(p*4),o=t.h2<.5?1:-1,r=s;for(let f=0;f<h;f++)f===Math.floor(h*.6)&&(r+=o),e(r,c+f,u,n.jungletree);let a=c+h;e(r,a,u,n.leaves,!0);for(let[f,d]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){let m=f&&d?2:3;for(let g=1;g<=m;g++)e(r+f*g,a-(g===m?1:0),u+d*g,n.leaves,!0)}break}case"acacia":{let h=5+Math.floor(p*2),o=t.h2<.5?1:-1;for(let r=0;r<h;r++)e(s+(r>2?o:0),c+r,u,n.acacia);for(let r=-3;r<=3;r++)for(let a=-3;a<=3;a++)r*r+a*a<=10&&e(s+o+r,c+h,u+a,n.acacia_leaves,!0);for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++)e(s+o+r,c+h+1,u+a,n.acacia_leaves,!0);break}case"spike":{let h=9+Math.floor(p*p*26);for(let o=0;o<h;o++){let r=o<h*.35?1:0;for(let a=-r;a<=r;a++)for(let f=-r;f<=r;f++){if(Math.abs(a)+Math.abs(f)>r)continue;let d=a===0&&f===0&&o<h-2?n.blue_ice:o===h-1?n.snow:n.packed_ice;e(s+a,c+o,u+f,d)}}break}case"pillar":{let h=5+Math.floor(p*p*22),o=p>.55?2:1;for(let r=0;r<h;r++)for(let a=0;a<o;a++)for(let f=0;f<o;f++)e(s+a,c+r,u+f,r===h-1?n.basalt_top:r>1&&N(s+a,c+r,u+f)<.07?n.shroomlight:n.basalt);t.h2<.45&&l(s,c+h,u,1.6,1.2,n.glowstone,.8);break}case"spire":{let h=10+Math.floor(p*p*30);for(let o=0;o<h;o++){let r=Math.max(0,Math.round((1-o/h)*2.4));for(let a=-r;a<=r;a++)for(let f=-r;f<=r;f++)a*a+f*f<=r*r+.5&&e(s+a,c+o,u+f,n.netherrack)}break}case"glow":l(s,c+1,u,1.5,1.2,n.glowstone,.8);break;case"crimson":case"warped":{let h=t.type==="crimson",o=7+Math.floor(p*11),r=h?n.crimson_stem:n.warped_stem,a=h?n.wart:n.warped_wart,f=p>.62;for(let m=0;m<o;m++)e(s,c+m,u,r),f&&m<o-2&&(e(s+1,c+m,u,r),e(s,c+m,u+1,r));let d=2.8+p*1.9;for(let m=-3;m<=2;m++)for(let g=-5;g<=5;g++)for(let _=-5;_<=5;_++){let v=g*g+_*_,b=d*(m===2?.48:m===1?.76:m===-3?.96:1);if(v>b*b||m<0&&v<(b-1.35)*(b-1.35))continue;let x=N(s+g*3,u+_*5+m*7,3),y=(m===-1||m===-2)&&v<(b-.6)*(b-.6)&&x<.085;e(s+g,c+o+m,u+_,y||x<.022?n.shroomlight:a)}if(t.h2<.58&&e(s+1,c+o-1,u,n.shroomlight),p>.72&&e(s,c+o-2,u-1,n.shroomlight),h){let m=n.weeping_vines??n.wart;for(let g=0;g<6;g++){let _=g*1.05+t.h2*6,v=s+Math.round(Math.cos(_)*(d-.7)),b=u+Math.round(Math.sin(_)*(d-.7)),x=2+Math.floor(N(v,b,8)*5);for(let y=1;y<=x;y++)i&&n.weeping_vines!=null?i(v,c+o-3-y,b,m,N(v,b+y,8),.42,1):e(v,c+o-3-y,b,n.wart,!0)}}break}case"soul_brazier":{let h=n.blackstone??n.basalt,o=n.gilded_blackstone??h,r=this.netherRegion(s,u)==="soul",a=4+Math.floor(p*5);for(let f=0;f<a;f++)e(s,c+f,u,f===0||f===a-1?o:h);for(let[f,d]of[[1,0],[-1,0],[0,1],[0,-1]])e(s+f,c,u+d,h);r?(e(s,c+a,u,n.soul_soil??h),i&&n.soul_fire!=null?i(s,c+a+1,u,n.soul_fire,p,.56,1.8):e(s,c+a+1,u,n.soul_lantern??n.glowstone)):(e(s,c+a,u,n.netherrack),i&&n.lantern!=null?i(s,c+a+1,u,n.lantern,p,.48,1.2):e(s,c+a+1,u,n.shroomlight));break}case"stalagmite":{let h=n.dripstone??n.tc_brown,o=n.tuff??n.stone,r=n.deepslate??n.stone,a=n.pointed_dripstone_up,f=8+Math.floor(p*p*19);for(let d=0;d<f;d++){let m=d<f*.24?2:d<f*.6?1:0;for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++){if(Math.abs(g)+Math.abs(_)>m)continue;let v=N(s+g*3,u+_*5+d*7,93),b=d===0&&v<.4?v<.2?o:r:v<.84?h:n.tc_brown;e(s+g,c+d,u+_,b)}}if(i&&a!=null){i(s,c+f,u,a,p,.5,2.2);for(let[d,m]of[[2,0],[-2,0],[0,2],[0,-2]]){let g=N(s+d,u+m,99);g<.65&&i(s+d,c+1,u+m,a,g,.44,1.4+g*1.4)}}break}case"dripstone_col":{let h=n.dripstone??n.tc_brown,o=n.tuff??n.stone,r=n.deepslate??n.stone,a=32+Math.floor(p*13);for(let f=0;f<a;f++){let d=Math.abs(f/a-.5)*2,m=d>.72?3:d>.44?2:d>.14?1:0;for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++){if(Math.abs(g)+Math.abs(_)>m+(d>.84?1:0))continue;let v=N(s+g*3,u+_*5+f*7,96);e(s+g,c+f,u+_,(f<3||f>a-4)&&v<.45?v<.22?o:r:v<.84?h:n.tc_brown)}}break}case"sculk_pillar":{let h=n.deepslate_bricks??n.stone_brick,o=n.deepslate??n.basalt,r=n.sculk??n.dark_prismarine,a=n.sculk_catalyst??n.prismarine,f=n.soul_lantern??n.blue_ice,d=n.soul_fire,m=10+Math.floor(p*12);for(let g=0;g<m;g++){let _=g<3;for(let v=0;v<=(_?1:0);v++)for(let b=0;b<=(_?1:0);b++){let x=N(s+v,u+b+g*3,94),y=g===0&&x<.58?x<.18?a:r:g===1&&x<.34?r:g%3===0?h:o;e(s+v,c+g,u+b,y)}}e(s,c+m,u,f),e(s,c+m+1,u,n.soul_soil??h),i&&d!=null&&i(s,c+m+2,u,d,p,.52,1.5);break}case"ruined_arch_pier":{let h=n.deepslate_bricks??n.stone_brick,o=n.deepslate??n.basalt,r=n.sculk??n.dark_prismarine,a=n.sculk_catalyst??n.prismarine,f=n.soul_fire,d=14+Math.floor(p*12),m=t.h2<.5?1:0,g=m?0:1;for(let _=0;_<d;_++){let v=_<3||_>=d-3;for(let b=-1;b<=1;b++)for(let x=-1;x<=1;x++){if(!v&&Math.abs(b)+Math.abs(x)>1||_>=d-2&&N(s+b*5,u+x*7+_,91)<.35)continue;let y=N(s+b,u+x+_*3,92),w=_<=1&&y<.42?y<.12?a:r:_%2===0?h:o;e(s+b,c+_,u+x,w)}}for(let _=2;_<=4;_++)e(s+m*_,c+d-3,u+g*_,h),_<=3&&e(s+m*_,c+d-2,u+g*_,o);e(s,c+d,u,n.soul_soil??o),i&&f!=null&&i(s,c+d+1,u,f,t.h2,.56,1.8);break}case"azalea":{let h=n.azalea_leaves??n.leaves,o=n.glow_berries??n.vine,r=4+Math.floor(p*3),a=t.h2<.33?1:t.h2<.66?-1:0;for(let d=0;d<r;d++)e(s+(d>=r-1?a:0),c+d,u,n.tree);let f=s+a;if(l(f,c+r,u,2.9,1.7,h,.78),l(f,c+r+1,u,2,1.1,p<.65?h:n.moss,.72),i)for(let d=0;d<3;d++){let m=d*2.1+t.h2*6,g=f+Math.round(Math.cos(m)*2),_=u+Math.round(Math.sin(m)*2),v=2+Math.floor(N(g,_,95)*3);for(let b=1;b<=v;b++)i(g,c+r-b,_,o,N(g,_+b,95),.38,1)}break}case"amethyst_spire":{let h=n.amethyst??n.coral_purple,o=n.amethyst_cluster,r=n.calcite??n.tc_white,a=n.deepslate??n.basalt;for(let d=-2;d<=2;d++)for(let m=-2;m<=2;m++){let g=d*d+m*m;g<=4&&e(s+d,c,u+m,g>=3?a:r)}let f=5+Math.floor(p*6);for(let d=1;d<=f;d++)e(s,c+d,u,h);i&&o!=null&&i(s,c+f+1,u,o,p,.5,1.4);for(let[d,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let g=1+Math.floor(N(s+d,u+m,98)*(f-2));for(let _=1;_<=g;_++)e(s+d,c+_,u+m,h);i&&o!=null&&i(s+d,c+g+1,u+m,o,N(s+d,u+m,97),.42,1.1)}break}case"glow_cluster":{let h=n.sculk??n.dark_prismarine,o=n.sculk_catalyst??n.warped_wart,r=t.h2<.55?o:n.shroomlight;e(s,c,u,h),l(s,c+1,u,1.2+p*.5,1,r,.72);break}}}treeProxy(t){let e=this.A,i=t.r;switch(t.type){case"oak":return{y0:3,y1:7+i*2,rad:2.5,tile:e.leaves_o,trunk:e.tree};case"bigoak":return{y0:5,y1:12+i*4,rad:4.5,tile:e.leaves_o,trunk:e.tree};case"birch":return{y0:4,y1:9+i*4,rad:2,tile:e.aspen_leaves_o,trunk:e.aspen};case"spruce":return{y0:2,y1:10+i*10,rad:2.2,tile:e.pine_needles_o,trunk:e.pine,cone:!0};case"tallspruce":return{y0:4,y1:16+i*10,rad:3,tile:e.pine_needles_o,trunk:e.pine,cone:!0};case"giant":return{y0:14,y1:24+i*10,rad:5.5,tile:e.jungleleaves_o,trunk:e.jungletree};case"jungle":return{y0:7,y1:11+i*8,rad:3,tile:e.jungleleaves_o,trunk:e.jungletree};case"bush":return{y0:0,y1:2.5,rad:2,tile:this.st==="jungle"?e.jungleleaves_o:e.leaves_o};case"acacia":return{y0:5,y1:7,rad:3.2,tile:e.acacia_leaves_o,trunk:e.acacia};case"cactus":return{y0:0,y1:3+i*4,rad:.6,tile:e.cactus};case"darkoak":return{y0:5,y1:10+i*4,rad:4.8,tile:e.darkoak_leaves_o,trunk:e.darkoak};case"redmush":return{y0:5+i*4-2,y1:5+i*4+2,rad:3,tile:e.mush_red,trunk:e.mush_stem};case"brownmush":return{y0:5+i*4,y1:6+i*4,rad:4,tile:e.mush_brown,trunk:e.mush_stem};case"cherry":return{y0:4,y1:10+i*2,rad:4.4,tile:e.cherry_leaves_o,trunk:e.cherry_log};case"bigcherry":return{y0:5,y1:13+i*2,rad:5.4,tile:e.cherry_leaves_o,trunk:e.cherry_log};case"cbush":return{y0:0,y1:2.5,rad:2,tile:e.cherry_leaves_o};case"coral":{let n=[e.coral_blue,e.coral_pink,e.coral_purple,e.coral_yellow,e.coral_red??e.coral_pink];return{y0:0,y1:4+i*5,rad:2.4,tile:n[Math.floor(i*5)]}}case"pillar_p":return{y0:0,y1:5+i*i*14,rad:1.2,tile:e.prismarine_bricks??e.prismarine};case"rock_stack_ocean":return{y0:0,y1:10+i*14,rad:2,tile:e.stone,cone:!0};case"magma_vent":return{y0:0,y1:2,rad:1.4,tile:e.magma??e.obsidian};case"kelp_grove":return{y0:0,y1:14,rad:1.6,tile:e.moss};case"wildlife_turtle":return null;case"wildlife_dolphin":return null;case"wildlife_fish":return null;case"palm":return{y0:5,y1:7+i*4,rad:2.5,tile:e.leaves_o,trunk:e.jungletree};case"spike":return{y0:0,y1:8+i*i*26,rad:1,tile:e.packed_ice};case"pillar":return{y0:0,y1:4+i*i*22,rad:i>.55?1:.5,tile:e.basalt};case"spire":return{y0:0,y1:10+i*i*30,rad:1.8,tile:e.netherrack,cone:!0};case"glow":return{y0:0,y1:2.5,rad:1.4,tile:e.glowstone};case"crimson":return{y0:5+i*10-2,y1:7+i*11+2,rad:3+i*1.9,tile:e.wart,trunk:e.crimson_stem};case"warped":return{y0:5+i*10-2,y1:7+i*11+2,rad:3+i*1.9,tile:e.warped_wart,trunk:e.warped_stem};case"soul_brazier":return{y0:0,y1:5+i*5,rad:1,tile:e.blackstone??e.basalt};case"stalagmite":return{y0:0,y1:8+i*i*19,rad:1.5,tile:e.dripstone??e.tc_brown,cone:!0};case"dripstone_col":return{y0:0,y1:32+i*13,rad:2,tile:e.dripstone??e.tc_brown};case"sculk_pillar":return{y0:0,y1:10+i*12,rad:1.1,tile:e.deepslate_bricks??e.obsidian};case"ruined_arch_pier":return{y0:0,y1:14+i*12,rad:1.8,tile:e.deepslate_bricks??e.deepslate};case"azalea":return{y0:3,y1:7+i*3,rad:2.8,tile:e.azalea_leaves??e.moss,trunk:e.tree};case"amethyst_spire":return{y0:0,y1:6+i*6,rad:1.5,tile:e.amethyst??e.coral_purple};case"glow_cluster":return{y0:0,y1:2.2,rad:1.3,tile:e.sculk_catalyst??e.warped_wart}}return null}decorAtCell(t,e){let i=t*100003+e,n=this.decorCache.get(i);if(n!==void 0)return n;let s=this._decorAtCell(t,e);return this.decorCache.size>32e3&&this.decorCache.clear(),this.decorCache.set(i,s),s}_decorAtCell(t,e){let i=xe,n=this.B.seed+500,s=this.st,c=this.A,u=t*i+1+Math.floor(N(t,e,n+1)*(i-2)),p=e*i+1+Math.floor(N(t,e,n+2)*(i-2)),l={taiga:.26,jungle:.32,desert:.16,arctic:.2,nether:.22,shore:.24,plains:.18,darkforest:.28,cherry:.24,peaks:.22,ocean:.24,badlands:.18,meadow:.2,deepdark:.28}[s]??.16,h=this.track.near(u+.5,p+.5,!1),o=h.d<70?1.6:1;if(N(t,e,n)>l*o||h.d<this.runoff(u+.5,p+.5)+1.5+3*N(t,e,n+7)||this._arches&&this._arches.length&&h.d<this.hw+15&&this.archAt(u,p,h))return null;let r=this.track.cross;if(r&&Math.abs(u-r.x)<60&&Math.abs(p-r.z)<60&&this.track._nearWin(u+.5,p+.5,r.iUp,this.track.qb).d<this.hw+4.5)return null;let a=this.column(u,p);if(a.fluid||a.smooth||a.top===c.ice)return null;let f=N(t,e,n+3),d=N(t,e,n+4),m;if(s==="taiga")m=f<.38?"rock":f<.56?"log":f<.8?"shrub":f<.9?"berry":"stone_lantern";else if(s==="jungle")m=f<.26?"rock":f<.44?"log":f<.84?"shrub":"jungle_totem";else if(s==="desert")m=f<.64?"rock":f<.82?"bones":"canyon_brazier";else if(s==="arctic")m=f<.48?"rock":f<.74?"drift":"frost_lantern";else if(s==="shore")m=this.inland(u,p)<28&&f>.72?"harbor_lantern":f<.52?"rock":"shrub";else if(s==="darkforest")m=f<.26?"rock":f<.48?"log":f<.8?"shrub":"forest_lantern";else if(s==="cherry")m=f<.26?"rock":f<.42?"log":f<.72?"shrub":"stone_lantern";else if(s==="peaks")m=a.top===c.snow?f<.72?"drift":"frost_lantern":f<.82?"rock":"frost_lantern";else if(s==="ocean")m=f<.64?"rock":"sea_lantern";else if(s==="badlands")m=f<.66?"rock":f<.82?"bones":"canyon_brazier";else if(s==="meadow")m=f<.28?"rock":f<.48?"hay":f<.64?"log":f<.86?"shrub":"stone_lantern";else if(s==="plains")m=f<.22?"rock":f<.48?"hay":f<.78?"shrub":f<.9?"log":"stone_lantern";else if(s==="deepdark"){let y=this.caveSubZone(h.s);y==="ancient_city"||y==="ancient_viaducts"?m=f<.42?"sculk_sensor":f<.78?"soul_brazier":"rock":y==="dripstone_cathedral"?m=f<.78?"rock":"lava_seep":y==="lava_dripstone"?m=f<.46?"lava_seep":"rock":y==="amethyst_geode"?m=f<.65?"rock":"sculk_sensor":m=f<.52?"shrub":"rock"}else m=f<.52?"rock":"magma";let g=4+Math.floor(d*4),_=N(t,e,n+5)<.5?0:1,v=a.h;if(m==="log")for(let y=1;y<g;y++){let w=this.column(u+(_?0:y),p+(_?y:0));if(w.h!==v||w.smooth||w.fluid){m="shrub";break}}let b=m==="rock"?1+Math.floor(d*2.6):1,x=m==="rock"?b+1:m==="log"?1:m==="shrub"||m==="berry"?2:1;return{type:m,x:u,z:p,y:v,r:d,rad:b,top:x,dir:_,len:g}}decorAt(t,e){let i=xe;for(let n=-1;n<=1;n++)for(let s=-1;s<=1;s++){let c=this.decorAtCell(Math.floor(t/i)+n,Math.floor(e/i)+s);if(!c||c.type==="shrub"||c.type==="berry"||c.type==="drift")continue;if(c.type==="hay"){if(t>=c.x&&t<=c.x+1&&e>=c.z&&e<=c.z+1)return c;continue}if(c.type==="log"){let l=c.dir?0:1,h=c.dir,o=l?t-c.x:e-c.z;if((l?e-c.z:t-c.x)===0&&o>=0&&o<c.len)return c;continue}let u=t-c.x,p=e-c.z;if(u*u+p*p<=c.rad*c.rad+.5)return c}return null}buildDecor(t,e,i=null){let n=this.A,{x:s,y:c,z:u,r:p}=t,l=this.st,h=l==="desert"?[n.desert_stone,n.desert_stone,n.desert_sandstone]:l==="nether"?[n.netherrack,n.basalt,n.netherrack]:l==="deepdark"?[n.tuff??n.stone,n.deepslate??n.basalt,n.dripstone??n.tc_brown]:l==="ocean"?[n.stone,n.gravel,n.mossycobble]:l==="badlands"?[n.tc_orange,n.tc_red,n.tc_yellow]:l==="shore"||l==="peaks"?[n.stone,n.cobble,n.gravel]:l==="arctic"?[n.stone,n.cobble,n.stone]:l==="jungle"?[n.mossycobble,n.mossycobble,n.stone]:[n.stone,n.mossycobble,n.cobble];switch(t.type){case"rock":{let o=t.rad;for(let r=-1;r<=o;r++)for(let a=-o;a<=o;a++)for(let f=-o;f<=o;f++){let d=(a*a+f*f)/(o*o+.3)+r*r/(o*.8+.4)**2;if(d>1.05||d>.6&&N(s+a*7,u+f*5+r*13,21)>.6)continue;let m=h[Math.floor(N(s+a,u+f+r*9,22)*3)];e(s+a,c+r,u+f,l==="arctic"&&r>=o-1&&d<.7?n.snow:m)}break}case"log":{let o=t.dir?0:1,r=t.dir,a=l==="jungle"?n.jungletree:l==="darkforest"?n.darkoak:l==="cherry"?n.cherry_log:p<.5?n.tree:n.aspen;for(let f=0;f<t.len;f++)e(s+o*f,c,u+r*f,a),l!=="jungle"&&N(s+f,u,23)<.25&&e(s+o*f,c+1,u+r*f,n.leaves,!0);break}case"shrub":case"berry":{let o=l==="deepdark"?n.azalea_leaves??n.moss:l==="jungle"?n.jungleleaves:l==="cherry"?n.cherry_leaves:l==="darkforest"?n.darkoak_leaves:l==="shore"?p<.52?n.azalea_leaves:n.leaves:p<.5?n.leaves:n.aspen_leaves;for(let r=-1;r<=1;r++)for(let a=-1;a<=1;a++)for(let f=0;f<=1;f++)f===1&&(r||a)&&N(s+r,u+a,24)<.6||f===0&&r&&a&&N(s+r,u+a,25)<.5||e(s+r,c+f,u+a,o,!0);break}case"hay":for(let o=0;o<2;o++)for(let r=0;r<2;r++)e(s+o,c+(o&&r?1:0),u+r,n.dry_grass);break;case"bones":for(let o=0;o<3;o++)e(s+(t.dir?o:0),c,u+(t.dir?0:o),n.silver_sand);break;case"drift":for(let o=-1;o<=1;o++)for(let r=-2;r<=2;r++)Math.abs(o)+Math.abs(r)<3&&e(s+o,c,u+r,n.snow);break;case"magma":e(s,c,u,n.glowstone),e(s+1,c,u,n.basalt),e(s,c,u+1,n.basalt_top);break;case"stone_lantern":e(s,c,u,n.mossycobble),e(s,c+1,u,n.cobble),e(s,c+2,u,n.shroomlight),e(s,c+3,u,n.stone_brick);break;case"harbor_lantern":e(s,c,u,n.stone_brick),e(s,c+1,u,n.stone_block),e(s,c+2,u,n.planks),i&&n.lantern!=null?i(s,c+3,u,n.lantern,p,.48,1.1):e(s,c+3,u,n.glowstone);break;case"forest_lantern":e(s,c,u,n.mossycobble),e(s,c+1,u,n.darkoak),e(s,c+2,u,n.darkoak),e(s,c+3,u,n.shroomlight),e(s,c+4,u,n.darkoak_leaves,!0);break;case"canyon_brazier":{let o=l==="badlands"?n.tc_red:n.sandstone_block,r=l==="badlands"?n.tc_orange:n.desert_stone_brick;e(s,c,u,o),e(s,c+1,u,r),i&&n.lantern!=null?i(s,c+2,u,n.lantern,p,.5,1.1):e(s,c+2,u,n.glowstone);break}case"jungle_totem":e(s,c,u,n.mossycobble),e(s,c+1,u,n.stone_brick),e(s,c+2,u,n.shroomlight),e(s,c+3,u,n.mossycobble),i&&i(s+1,c+1,u,n.vine,p,.42,1.2);break;case"frost_lantern":e(s,c,u,n.packed_ice),e(s,c+1,u,n.blue_ice),e(s,c+2,u,n.sea_lantern??n.glowstone),e(s,c+3,u,n.snow);break;case"sea_lantern":e(s,c,u,n.prismarine),e(s,c+1,u,n.sea_lantern??n.glowstone),e(s+1,c,u,n.coral_pink),e(s,c,u+1,n.coral_yellow);break;case"sculk_sensor":{let o=n.sculk??n.dark_prismarine,r=n.sculk_catalyst??n.prismarine,a=n.soul_lantern??n.warped_wart;e(s,c,u,o),e(s,c+1,u,p<.45?r:o),p<.45&&e(s,c+2,u,a),e(s+1,c,u,o),e(s,c,u+1,r);break}case"soul_brazier":{let o=n.deepslate_bricks??n.stone_brick,r=n.deepslate??n.basalt,a=n.sculk??n.dark_prismarine,f=n.soul_fire;e(s,c,u,o),e(s,c+1,u,n.soul_soil??r),e(s+1,c,u,r),e(s-1,c,u,r),e(s,c,u+1,a),e(s,c,u-1,r),i&&f!=null?i(s,c+2,u,f,p,.52,1.45):e(s,c+2,u,n.soul_lantern??n.blue_ice);break}case"lava_seep":e(s,c,u,n.lava),e(s+1,c,u,n.deepslate??n.basalt),e(s-1,c,u,n.obsidian),e(s,c,u+1,n.dripstone??n.tc_brown);break}}buildCaveVault(t,e,i,n,s=n,c=null,u=1){let p=this.A,l=this.noise3,h=this.noise2,o=this.hw,r=this.track,a=r.N,f=p.sculk??p.dark_prismarine,d=p.sculk_catalyst??p.prismarine,m=p.deepslate??p.basalt,g=p.deepslate_bricks??p.stone_brick,_=p.tuff??p.stone,v=p.dripstone??p.tc_brown,b=p.calcite??p.tc_white,x=p.soul_lantern??p.blue_ice,y=p.soul_fire,w=s||n;for(let T=e-1;T<=e+i;T++)for(let C=t-1;C<=t+i;C++){let I=r.near(C+.5,T+.5,!1);if(I.d>54)continue;let R=this.caveProfile(I.s),A=R.halfW;if(I.d>A+4)continue;let S=R.sub,E=Math.round(I.h),P=vt(I.d/A,0,1),Y=Math.round(R.ceilH-(R.ceilH-18)*P*P+3.8*l.n2(C/18,T/18)+1.6*h.n2(C/7,T/7)),H=E+Math.max(18,Y),D=N(C,T,83),ht=h.n2(C/18,T/18),ft=Math.max(o+12,A-11),ut;S==="ancient_city"||S==="ancient_viaducts"?ut=ht>.36?D<.12?d:f:D<.36?g:D<.78?m:p.obsidian:S==="dripstone_cathedral"||S==="lava_dripstone"?ut=ht>-.05?D<.72?v:p.tc_brown:D<.45?_:D<.82?m:p.stone:S==="amethyst_geode"?ut=ht>.48&&D<.55?b:D<.45?m:D<.8?_:p.basalt:ut=ht>.52&&P<.45&&D<.32?p.glowstone:ht>.05?D<.68?p.moss:p.mossycobble:D<.46?_:D<.78?p.stone:p.clay,w(C,H,T,ut),w(C,H+1,T,m),S==="ancient_city"||S==="ancient_viaducts"?this._vaultDeepDark(C,T,E,H,P,I,S,ft,D,a,n,w,c,u):S==="dripstone_cathedral"||S==="lava_dripstone"?this._vaultDripstone(C,T,E,H,P,I,S,ft,D,ht,n,w,c,u):S==="amethyst_geode"?this._vaultAmethyst(C,T,E,H,P,I,ft,D,ht,n,w,c,u):this._vaultLush(C,T,E,H,P,I,S,ft,D,ht,n,w,c,u),I.d>=o+2.7&&I.d<=o+4&&(I.s%28+28)%28<1.15&&(S==="ancient_city"||S==="ancient_viaducts"?(n(C,E,T,g),n(C,E+1,T,f),n(C,E+2,T,p.soul_soil??g),c&&y!=null?c(C,E+3,T,y,D,.5,1.45):n(C,E+3,T,x)):S==="dripstone_cathedral"||S==="lava_dripstone"?(n(C,E,T,v),n(C,E+1,T,_),n(C,E+2,T,p.shroomlight),n(C,E+3,T,v)):S==="amethyst_geode"?(n(C,E,T,m),n(C,E+1,T,b),n(C,E+2,T,p.amethyst??p.coral_purple),c&&p.amethyst_cluster!=null&&c(C,E+3,T,p.amethyst_cluster,D,.45,1.1)):(n(C,E,T,p.moss),n(C,E+1,T,p.mossycobble),n(C,E+2,T,p.glowstone),n(C,E+3,T,p.moss)))}}_vaultDeepDark(t,e,i,n,s,c,u,p,l,h,o,r,a,f){let d=this.A,m=this.hw,g=this.noise3,_=d.sculk??d.dark_prismarine,v=d.sculk_catalyst??d.prismarine,b=d.deepslate??d.basalt,x=d.deepslate_bricks??d.stone_brick,y=d.soul_lantern??d.blue_ice,w=d.soul_fire,T=(c.s%h+h)%h,C=T>=38&&T<=49,I=T>=h-116&&T<=h-105;if(u==="ancient_city"&&(C||I)){let S=C?T-43.5:T-(h-110.5),E=Math.abs(S)<=3.2,P=Math.abs(S)>=2.2;if(E){if(c.d>=m+2.8&&c.d<=m+8.5){let Y=i+27;for(let H=i-2;H<=Math.min(n,Y);H++){let D=H%4===0||c.d<m+3.9&&H>=i+3&&H<=i+21,ft=P&&c.d>=m+4.4&&c.d<=m+5.6&&(H===i+6||H===i+13||H===i+20)?y:H<=i+1&&N(t,e+H,88)<.45?N(t,e,89)<.2?v:_:D?x:b;o(t,H,e,ft)}a&&w!=null&&c.d>=m+6.6&&c.d<=m+7.8&&Math.abs(S)<1.2&&(o(t,i+9,e,d.soul_soil??b),a(t,i+10,e,w,l,.58,2))}if(c.d<=m+10.5){let Y=c.d>=m+2&&c.d<=m+7.5?6:c.d<3?3:0,H=i+16+(c.d<m-2?1:0),D=Math.min(n,i+24+Y);for(let ht=H;ht<=D;ht++){let ft=P&&Math.abs(c.d-4.8)<=1.2&&ht>=i+20&&ht<=i+21,ut=ht===H&&(Math.round(c.d)&1)===0&&c.d<m+1,_t=ft?y:ut?d.calcite??d.tc_white:ht===H||ht===D?_:t+ht+e&1?x:b;r(t,ht,e,_t)}a&&w!=null&&Math.abs(S)<1&&Math.abs(c.d-(m+4.5))<.85&&D+1<n&&(r(t,D+1,e,d.soul_soil??b),a(t,D+2,e,w,l,.62,2.2))}}}let R=u==="ancient_viaducts"?42:58,A=(c.s%R+R)%R;if(A<3.2&&!(C||I)){let S=i+Math.max(17,Math.round(27-10*s*s));if(!(u==="ancient_viaducts"&&g.n2(t/8,e/8)>.34&&s<.35)){for(let P=S;P<n;P++){let Y=P===S||P===S+1;r(t,P,e,Y?_:t+P+e&1?x:b)}(Math.abs(c.d-(m+2.5))<.85||c.d<1)&&A<1.2?(r(t,S-1,e,b),r(t,S-2,e,y)):a&&f<=2&&d.chain!=null&&Math.abs(Math.abs(c.lat)-(m-2.2))<.85&&A<1.2&&(a(t,S-1,e,d.chain,.25,.42,1),a(t,S-2,e,d.chain,.25,.42,1),r(t,S-3,e,y))}if(c.d>=m+9.5&&c.d<=m+13.5)for(let P=i-10;P<=S;P++){let H=(P===i+4||P===i+11)&&c.d<m+10.8?y:P<=i+1?N(t,e+P,88)<.35?_:x:P%3===0?x:b;o(t,P,e,H)}}else if(l<.036&&c.d>m*.6){let S=2+Math.floor(N(t,e,84)*5);for(let E=1;E<=S;E++)r(t,n-E,e,E===S?_:b)}if(c.d>=p&&c.d<=p+10){if((c.s%22+22)%22<3&&c.d<=p+3.2)for(let S=i-4;S<=n;S++){let P=(S===i+4||S===i+12)&&c.d<p+1.4?y:S<=i+2?N(t,e+S,88)<.28?v:_:S%3===0?x:b;o(t,S,e,P)}else if(l<.44&&c.d>=p+2.5)for(let S=i-2;S<n;S++){let E=N(t*3+S,e*5-S,86),P=g.n2((t+S*1.4)/8,(e-S*1.1)/8);o(t,S,e,P>.4?E<.14?v:_:E<.48?x:b)}}}_vaultDripstone(t,e,i,n,s,c,u,p,l,h,o,r,a,f){let d=this.A,m=this.hw,g=this.noise3,_=d.dripstone??d.tc_brown,v=d.tuff??d.stone,b=d.deepslate??d.basalt,x=d.pointed_dripstone_down,y=u==="lava_dripstone",w=c.d<m+3?i+15:i+11,T=(c.s%64+64)%64;if(T<3.4&&c.d<=p+2){let C=i+Math.max(17,Math.round(28-10*s*s));for(let I=C;I<n;I++){let A=I===C&&c.d<1.4&&T<1.3?y?d.magma:d.shroomlight:I%4===0?v:_;r(t,I,e,A)}a&&x!=null&&f<=2&&T<1.3&&l<.35&&C>w+2&&a(t,C-2,e,x,l,.5,2)}if(l<.068&&c.d>1.2){let C=Math.max(2,n-w-2),I=Math.min(16,C),R=3+Math.floor(Math.pow(N(t,e,84),1.2)*I);for(let A=1;A<=R;A++)r(t,n-A,e,A===1?y?b:v:A%4===0?d.tc_brown:_);if(R>=6&&c.d>m*.45){let A=Math.min(4,Math.floor(R*.38));for(let S=1;S<=A;S++)r(t+1,n-S,e,_),r(t-1,n-S,e,_),S<=A-1&&(r(t,n-S,e+1,_),r(t,n-S,e-1,_))}if(a&&x!=null){let A=R>=8?2.4:1.7;a(t,n-R-A,e,x,l,R>=8?.56:.46,A)}}else if(a&&x!=null&&f<=2&&l<.21&&n>w+3){let C=1.3+N(t,e,85)*1.9;a(t,n-C,e,x,l,.44,C)}if(c.d>=p&&c.d<=p+11){let C=(c.s%34+34)%34,I=y?38:82,R=(c.s%I+I)%I;if(R>=16&&R<=(y?19.8:18.6)&&c.d<=p+2.4){for(let A=i-6;A<=n-2;A++)o(t,A,e,d.lava);c.d>=p+1.5&&o(t,i-1,e,d.obsidian)}else if(!y&&(c.s%74+74)%74>=52&&(c.s%74+74)%74<=54.4&&c.d<=p+2.2)for(let A=i-3;A<=n-2;A++)o(t,A,e,d.water);else if(C<3.6&&c.d<=p+3.6){let A=Math.max(12,n-(i-4));for(let S=i-4;S<=n;S++){if(Math.abs((S-(i-4))/A-.5)*2<.35&&(C<.7||C>2.9||c.d<p+.8))continue;let P=N(t*3+S,e*5-S,87),Y=(S<=i+1||S>=n-2)&&P<.4?v:P<.82?_:d.tc_brown;o(t,S,e,Y)}}else if(l<.44&&c.d>=p+2.4)for(let A=i-3;A<n;A++){let S=N(t*3+A,e*5-A,86),E=Math.sin(A*.28+g.n2(t/12,e/12)*2.4),P;y?P=E>.52?S<.78?_:d.tc_brown:E<-.58?S<.55?d.basalt:d.obsidian:S<.48?b:v:P=E>.42?S<.14?d.tc_orange:S<.82?_:d.tc_brown:E<-.45?S<.65?v:b:S<.54?_:S<.82?v:d.stone,o(t,A,e,P)}}}_vaultLush(t,e,i,n,s,c,u,p,l,h,o,r,a,f){let d=this.A,m=this.hw,g=this.noise3,_=d.glow_berries??d.vine,v=d.azalea_leaves??d.moss,b=d.tuff??d.stone,x=d.deepslate??d.basalt,y=d.dripstone??d.tc_brown,w=u==="lush_waterfall",T=c.d<m+3?i+15:i+11;if((c.s%56+56)%56<4&&c.d<=p+2){let R=i+Math.max(16,Math.round(24-9*s*s));for(let A=R;A<=Math.min(n-1,R+3);A++){let S=A===R&&l<.08&&c.d>2;r(t,A,e,S?d.shroomlight:A===R&&l<.45?v:d.moss,!S)}if(a&&f<=2&&l<.24&&R>T+1){let A=Math.min(4,Math.max(2,R-T));for(let S=1;S<=A;S++)a(t,R-S,e,_,N(t,e+S,171),.42,1)}}let I=(c.s%52+52)%52;if(I>=20&&I<=27&&s<.36){let R=Math.hypot((I-23.5)*.9,c.d*.32);R<3.2&&(r(t,n+1,e,d.glowstone),r(t,n,e,R<1.8?d.shroomlight:d.moss))}else h>.24&&l<.14&&(r(t,n-1,e,l<.05?v:d.moss),l<.04&&n>T+3&&r(t,n-2,e,d.moss));if(a&&f<=2){let R=c.d>m+1?w?.068:.052:w?.036:.026;if((h>-.15||c.d>m+3)&&l<R&&n>T+2){let A=Math.min(w?12:10,Math.max(2,n-T)),S=2+Math.floor(Math.pow(N(t,e,85),1.35)*A);for(let E=1;E<=S;E++)a(t,n-E,e,_,N(t,e+E,85),.38,1)}}if(c.d>=p&&c.d<=p+10){let R=w?34:62,A=(c.s%R+R)%R;if(A>=10&&A<=(w?15.2:13.8)&&c.d<=p+2.4){for(let S=i-5;S<=n-1;S++)o(t,S,e,d.water);c.d>=p+1.4&&(o(t,i-1,e,d.prismarine),o(t,i,e,d.clay))}else if(l<.44&&c.d>=p+2.4)for(let S=i-3;S<n;S++){let E=N(t*3+S,e*5-S,86),P=Math.sin(S*.34+g.n2(t/11,e/11)*2),Y;S<=i+2&&E<.62?Y=E<.34?d.clay:d.moss:P>.48?Y=E<.62?d.moss:E<.82?v:d.mossycobble:P<-.52?Y=E<.45?d.clay:y:Y=E<.42?b:E<.74?d.stone:x,o(t,S,e,Y)}}}_vaultAmethyst(t,e,i,n,s,c,u,p,l,h,o,r,a){let f=this.A,d=this.noise3,m=f.amethyst??f.coral_purple,g=f.amethyst_cluster,_=f.calcite??f.tc_white,v=f.tuff??f.stone,b=f.deepslate??f.basalt,x=(c.s%48+48)%48;if(x<3.2){let y=i+Math.max(16,Math.round(25-9*s*s)),w=x>=.8&&x<=2.4;for(let T=y;T<n;T++){let C=T<=y+1;o(t,T,e,C&&w?m:T<=y+2?_:b)}if(r&&g!=null&&a<=2&&w&&p<.28&&y>i+15&&r(t,y-1.4,e,g,p,.5,1.4),c.d>=this.hw+9.2&&c.d<=this.hw+12.6)for(let T=i-4;T<=y;T++)h(t,T,e,w&&T>i+1?m:T%3===0?_:b)}else l>.46&&p<.045&&r&&g!=null&&a<=2&&(o(t,n-1,e,_),r(t,n-2.3,e,g,p,.46,1.3));if(c.d>=u&&c.d<=u+10){let y=(c.s%50+50)%50;if(y>=16&&y<=30&&c.d<=u+5.2){let w=i+10,T=y-23,C=c.d-(u+1.2);for(let I=i+1;I<=i+19;I++){let R=I-w,A=Math.hypot(T,R,C*.72);A>7.4||(A>6.1?h(t,I,e,N(t,I+e,88)<.65?f.basalt:f.obsidian):A>4.9?h(t,I,e,_):c.d>=u+2.2||A>3.7?h(t,I,e,m):r&&g!=null&&a<=2&&A>=2.8&&N(t+I,e,89)<.24&&r(t,I,e,g,p,.48,1.25))}}else if(p<.42&&c.d>=u+2.5)for(let w=i-3;w<n;w++){let T=N(t*3+w,e*5-w,86),I=d.n2((t+w*1.3)/9,(e-w*1.1)/9)>.64?T<.75?_:m:T<.42?b:T<.78?v:f.basalt;h(t,w,e,I)}}}buildNetherRoof(t,e,i,n,s,c,u){let p=this.A,l=this.noise3,h=this.noise2,o=this.hw,r=p.blackstone??p.basalt,a=p.gilded_blackstone??r,f=p.weeping_vines??p.wart,d=p.chain,m=p.lantern,g=u>=2?2:1,_=86,v=u>=2?4:3;for(let b=e-1;b<=e+i;b+=g)for(let x=t-1;x<=t+i;x+=g){let y=this.track.near(x+.5,b+.5,!1);if(y.d>_)continue;let w=vt(y.d/_,0,1),T=Math.round(y.h),C=4.5*l.n2(x/32,b/32)+2.2*h.n2(x/11,b/11),I=T+Math.round(58+C-14*w*w),R=this.netherRegion(x,b),A=this.netherZone(y.s),S=N(x,b,83),E=h.n2(x/20,b/20),P=R==="fortress"||R==="basalt"?S<.55?r:S<.85?p.netherrack:p.basalt:E>.35&&R==="crimson"&&S<.35?p.wart:E>.38&&R==="warped"&&S<.25?p.warped_wart:S<.8?p.netherrack:r;for(let Y=0;Y<g;Y++)for(let H=0;H<g;H++){s(x+H,I,b+Y,P);for(let D=1;D<v;D++)s(x+H,I+D,b+Y,D===1?P:r);S<.26&&s(x+H,I-1,b+Y,P)}if(S<.0014&&w>.22&&w<.84){let Y=3+Math.floor(N(x,b,88)*3);for(let H=1;H<=Y;H++)s(x,I-H,b,p.glowstone),H<=2&&(s(x+1,I-H,b,p.glowstone),s(x-1,I-H,b,p.glowstone),s(x,I-H,b+1,p.glowstone),s(x,I-H,b-1,p.glowstone))}if(c&&u<=2&&(R==="crimson"||R==="fortress")&&S>.962&&w<.86){let Y=4+Math.floor(N(x,b,89)*10);for(let H=1;H<=Y;H++)c(x,I-H,b,f,N(x,b+H,89),.44,1)}if(y.d>=o+14&&y.d<=74){let Y=A==="crimson"||A==="fortress"?44:62,H=(y.s%Y+Y)%Y,D=Math.floor(y.s/Y)&1?-1:1,ht=26+Math.floor(N(Math.floor(y.s/Y),7,91)*34);if(H<2.2&&y.lat*D>0&&Math.abs(y.d-ht)<1.35){let ft=Math.max(this.lava-1,T-18);for(let ut=ft;ut<=I-1;ut++)s(x,ut,b,p.lava)}}if(A==="fortress"&&y.d<=o+22){let H=(y.s%104+104)%104;if(H<6.2){let D=H<1.1||H>5.1,ht=T+16;if(y.d>=o+6&&y.d<=o+13){for(let ft=this.lava-2;ft<=ht+3;ft++){let _t=ft===ht+3||ft%5===0&&D?N(x,ft,b)<.34?a:r:N(x,ft,b)<.48?r:p.nether_brick;n(x,ft,b,_t)}H>=2.2&&H<=3.8&&Math.abs(y.d-(o+9.5))<1.1&&n(x,ht+4,b,p.shroomlight)}else if(y.d<o+18){let ft=Math.round(2.5*(1-vt(y.d/(o+12),0,1)**2)),ut=ht+ft;s(x,ut,b,D?r:p.nether_brick),s(x,ut+1,b,D?N(x,b,94)<.28?a:r:p.nether_brick),D&&(s(x,ut+2,b,r),Math.floor(y.lat)&1||s(x,ut+3,b,r),c&&u<=2&&d!=null&&m!=null&&(Math.abs(Math.abs(y.lat)-(o-1.5))<.8||y.d<.9)&&H<1.1&&(c(x,ut-1,b,d,.25,.42,1),c(x,ut-2,b,d,.25,.42,1),c(x,ut-3,b,m,.25,.5,1.1)))}}}else if((A==="crimson"||A==="warped")&&y.d<=o+18){let Y=(y.s%88+88)%88;if(Y<5){let H=A==="crimson",D=H?p.crimson_stem:p.warped_stem,ht=H?p.wart:p.warped_wart,ft=T+16;if(y.d>=o+6.5&&y.d<=o+11.5)for(let ut=this.lava-2;ut<=ft+2;ut++)n(x,ut,b,ut>ft-1?ht:D);else if(y.d<o+14){let ut=Math.round(2.8*(1-vt(y.d/(o+11),0,1)**2)),_t=ft+ut;if(s(x,_t,b,S<.08&&y.d>2?p.shroomlight:ht),s(x,_t+1,b,Y>1.3&&Y<3.7?D:ht),s(x,_t+2,b,ht),c&&u<=2&&S<.16&&_t-3>=T+13){let Ct=2+Math.floor(N(x,b,181)*3);for(let gt=1;gt<=Ct;gt++)c(x,_t-gt,b,f,N(x,b+gt,181),.44,1)}}}}else if((A==="basalt"||A==="soul")&&y.d<=o+18){let Y=(y.s%96+96)%96;if(Y<4.8){let H=Y<1.1||Y>3.7,D=T+16;if(y.d>=o+6.5&&y.d<=o+11.5){for(let ht=this.lava-2;ht<=D+3;ht++)n(x,ht,b,ht%4===0&&S<.35?a:ht&1?r:p.basalt);Y>=1.6&&Y<=3.2&&Math.abs(y.d-(o+9))<1.1&&(n(x,D+4,b,p.soul_soil??r),c&&p.soul_fire!=null&&c(x,D+5,b,p.soul_fire,S,.56,1.8))}else if(y.d<o+14){let ht=Math.round(2.4*(1-vt(y.d/(o+11),0,1)**2)),ft=D+ht;s(x,ft,b,H?r:p.basalt),s(x,ft+1,b,H&&S<.25?a:r),c&&u<=2&&H&&d!=null&&Math.abs(Math.abs(y.lat)-(o-1.8))<.85&&Y<1.1&&(c(x,ft-1,b,d,.25,.42,1),c(x,ft-2,b,d,.25,.42,1),s(x,ft-3,b,A==="soul"?p.soul_lantern??p.shroomlight:m??p.shroomlight))}}}}}_setupBiomeArches(){let t=this.st,e=this.track,i=e.N,n=this.A;if(t==="shore"||t==="nether"||t==="deepdark")return[];let s={plains:[[.14,6,"aqueduct",13,.78,n.stone_brick],[.29,4.5,"timber_portal",13,.68,n.planks],[.47,7.5,"aqueduct",14,.8,n.stone_brick],[.64,4.5,"timber_portal",13,.68,n.planks],[.82,6.5,"aqueduct",13,.78,n.stone_brick]],darkforest:[[.12,18,"darkoak_tunnel",12,.86,n.darkoak_leaves_o],[.27,5,"mushroom_arch",13,.78,n.mush_red],[.43,21,"darkoak_tunnel",12,.86,n.darkoak_leaves_o],[.59,5,"mushroom_arch",13,.78,n.mush_brown],[.74,19,"darkoak_tunnel",12,.86,n.darkoak_leaves_o],[.88,5,"mushroom_arch",13,.78,n.mush_red]],taiga:[[.13,6.5,"alpine_viaduct",14,.8,n.stone_brick],[.28,11,"rock_overhang",13,.86,n.stone],[.46,7,"alpine_viaduct",14,.8,n.stone_brick],[.63,10.5,"rock_overhang",13,.86,n.stone],[.81,6.5,"alpine_viaduct",14,.8,n.stone_brick]],cherry:[[.09,2.2,"torii_gate",12,.56,n.wool_red],[.115,2.2,"torii_gate",12,.56,n.wool_red],[.14,2.2,"torii_gate",12,.56,n.wool_red],[.27,15,"sakura_tunnel",12,.82,n.cherry_leaves_o],[.52,2.2,"torii_gate",12,.56,n.wool_red],[.545,2.2,"torii_gate",12,.56,n.wool_red],[.57,2.2,"torii_gate",12,.56,n.wool_red],[.73,16,"sakura_tunnel",12,.82,n.cherry_leaves_o],[.88,2.2,"torii_gate",12,.56,n.wool_red]],peaks:[[.14,7.5,"glacier_arch",13,.8,n.packed_ice],[.31,11.5,"glacier_arch",13,.84,n.blue_ice],[.5,7,"glacier_arch",14,.78,n.packed_ice],[.68,12,"glacier_arch",13,.84,n.blue_ice],[.85,7,"glacier_arch",13,.8,n.packed_ice]],badlands:[[.12,10.5,"canyon_arch",14,.85,n.tc_red],[.27,4.5,"trestle_gantry",13,.64,n.planks],[.44,12,"canyon_arch",14,.86,n.tc_orange],[.6,4.5,"trestle_gantry",13,.64,n.planks],[.75,11,"canyon_arch",14,.85,n.tc_red],[.88,4.5,"trestle_gantry",13,.64,n.planks]],desert:[[.13,5,"temple_pylon",14,.82,n.sandstone_block],[.28,7,"desert_aqueduct",14,.78,n.desert_sandstone_block],[.45,5.5,"temple_pylon",14,.82,n.sandstone_block],[.62,7,"desert_aqueduct",14,.78,n.desert_sandstone_block],[.78,5,"temple_pylon",14,.82,n.sandstone_block],[.9,6.5,"desert_aqueduct",14,.78,n.desert_sandstone_block]],arctic:[[.14,7.5,"glacier_arch",13,.78,n.blue_ice],[.32,11,"glacier_arch",13,.82,n.packed_ice],[.51,7.5,"glacier_arch",14,.78,n.blue_ice],[.7,11.5,"glacier_arch",13,.82,n.packed_ice],[.86,7,"glacier_arch",13,.78,n.blue_ice]],meadow:[[.15,6.5,"aqueduct",14,.8,n.stone_brick],[.32,4.5,"timber_portal",13,.68,n.planks],[.5,7.5,"aqueduct",14,.8,n.stone_brick],[.68,4.5,"timber_portal",13,.68,n.planks],[.85,6.5,"aqueduct",14,.8,n.stone_brick]],ocean:[[.12,8.5,"coral_arch",12,.72,n.coral_pink],[.27,5.5,"prismarine_span",12,.74,n.prismarine_bricks],[.44,9,"coral_arch",12,.72,n.coral_blue],[.6,5.5,"prismarine_span",12,.74,n.prismarine_bricks],[.76,8.5,"coral_arch",12,.72,n.coral_purple],[.89,5.5,"prismarine_span",12,.74,n.prismarine_bricks]],jungle:[[.13,14,"jungle_canopy",12,.84,n.jungleleaves_o],[.29,5.5,"temple_arch",13,.82,n.mossycobble],[.47,15,"jungle_canopy",12,.84,n.jungleleaves_o],[.65,5.5,"temple_arch",13,.82,n.mossycobble],[.82,13.5,"jungle_canopy",12,.84,n.jungleleaves_o]]}[t];if(!s)return[];let c=e.cross,u=this.hw+6.4,p=this.hw+12.2,l=p+3,h=[];for(let o=0;o<s.length;o++){let[r,a,f,d,m,g]=s[o],_=Math.round(r*i)%i;if(_<a+42||_>i-a-62)continue;let v=!1,b=1e9,x=-1e9,y=1e9,w=-1e9,T=-1e9;for(let I=-Math.ceil(a);I<=Math.ceil(a);I+=2){let R=((_+I)%i+i)%i,A=e.X[R],S=e.Z[R],E=e.H[R];if(c&&Math.hypot(A-c.x,S-c.z)<88){v=!0;break}A-l<b&&(b=A-l),A+l>x&&(x=A+l),S-l<y&&(y=S-l),S+l>w&&(w=S+l),E>T&&(T=E)}if(v)continue;let C=d;if(this.under){if(T+14.5>this.water-2)continue;C=Math.min(d,Math.max(11,Math.floor(this.water-T-4.5)))}h.push({idx:o,sMid:_,halfLen:a,kind:f,clearH:C,shade:m,proxyTile:g,pillarIn:u,pillarOut:p,minX:b,maxX:x,minZ:y,maxZ:w,cx:e.X[_],cz:e.Z[_],cy:e.H[_],tx:e.TX[_],tz:e.TZ[_]})}return h}archAt(t,e,i){let n=this._arches;if(!n||!n.length)return null;let s=this.track.N;for(let c=0;c<n.length;c++){let u=n[c];if(t<u.minX||t>u.maxX||e<u.minZ||e>u.maxZ)continue;let p=i.s-u.sMid;if(p>s*.5?p-=s:p<-s*.5&&(p+=s),Math.abs(p)<=u.halfLen)return{a:u,ds:p}}return null}buildBiomeArches(t,e,i,n,s,c,u){let p=this._arches;if(!p||!p.length)return;let l=this.A,h=this.track,o=h.N,r=this.noise3,a=this.noise2,f=this.st,d=[l.tc_red,l.tc_orange,l.tc_yellow,l.tc_white,l.tc_orange,l.tc_brown,l.tc_red,l.tc_lgray],m=[l.coral_pink,l.coral_blue,l.coral_yellow,l.coral_purple,l.coral_red??l.coral_pink];for(let g=0;g<p.length;g++){let _=p[g];if(t+i<_.minX||t-1>_.maxX||e+i<_.minZ||e-1>_.maxZ)continue;let v=Math.max(t-1,Math.floor(_.minX)),b=Math.min(t+i,Math.ceil(_.maxX)),x=Math.max(e-1,Math.floor(_.minZ)),y=Math.min(e+i,Math.ceil(_.maxZ)),w=_.pillarIn,T=_.pillarOut,C=_.halfLen,I=_.clearH,R=_.kind,A=this.under?this.water-2:254;for(let S=x;S<=y;S++)for(let E=v;E<=b;E++){let P=h.near(E+.5,S+.5,!1);if(P.d>T+1.4)continue;let Y=P.s-_.sMid;Y>o*.5?Y-=o:Y<-o*.5&&(Y+=o);let H=Math.abs(Y);if(H>C)continue;let D=Math.round(P.h),ht=vt(P.d/w,0,1),ft=Math.round(3.2*(1-ht*ht)),ut=H>C-1.3,_t=N(E,S,113+g*7),Ct=u>=2&&C>9?s:n;if(R==="aqueduct"||R==="desert_aqueduct"||R==="alpine_viaduct"){let gt=R==="desert_aqueduct",et=R==="alpine_viaduct",rt=gt?l.sandstone_block:l.stone_brick,ct=gt?l.desert_stone_brick:et?l.mossycobble:l.stone_block,dt=gt?l.sandstone:l.mossycobble,nt=D+I;if(P.d>=w&&P.d<=T){let L=P.d<=w+1.4||P.d>=T-1.4;for(let at=D-5;at<=nt+4;at++){if(at>D+2&&!L&&H<C-2.2&&at<nt-1)continue;let ot=at===nt+4||at%4===0?ct:N(E,at*3+S,121)<.24?dt:rt;n(E,at,S,ot)}ut&&Math.abs(P.d-(w+1))<.85&&n(E,nt+5,S,gt?l.glowstone:l.lantern)}else if(P.d<w){let L=nt+ft,at=Math.min(A,nt+5);for(let ot=L;ot<=at;ot++)if(ot===at&&!ut)Ct(E,ot,S,et?l.pine_planks:l.water);else if(ot===at&&ut)Ct(E,ot,S,et?l.pine:ct);else{let Dt=ot===L||ut?ct:N(E,ot+S*5,123)<.22?dt:rt;Ct(E,ot,S,Dt)}et&&ut&&!(Math.floor(P.lat)&1)&&Ct(E,at+1,S,D>this.B.base+55?l.snow:l.pine_needles,!0),c&&u<=2&&ut&&l.chain!=null&&l.lantern!=null&&Math.abs(Math.abs(P.lat)-(this.hw-2))<.8&&(c(E,L-1,S,l.chain,.25,.4,1),c(E,L-2,S,l.lantern,.25,.48,1.05))}}else if(R==="timber_portal"||R==="trestle_gantry"){let gt=R==="trestle_gantry",et=gt?l.darkoak:f==="meadow"?l.aspen:l.tree,rt=l.planks,ct=gt?l.tc_brown:l.mossycobble,dt=D+I;if(P.d>=w&&P.d<=w+3.4){let nt=H>C-1.6||H<1.1,L=P.d<=w+1.4||P.d>=w+2.2;for(let at=D-4;at<=dt+4;at++){if(at<=D+1){n(E,at,S,ct);continue}let ot=at===D+5||at===D+10||at===dt+1;(nt&&L||ot)&&n(E,at,S,at===dt+1?rt:et)}}else if(P.d<w){let nt=dt+Math.round(1.6*(1-ht*ht));ut||Math.abs(H-.6)<.9?(Ct(E,nt,S,et),Ct(E,nt+1,S,rt),Ct(E,nt+2,S,et)):Ct(E,nt+1,S,rt),!gt&&_t<.55&&(Ct(E,nt+3,S,f==="meadow"&&_t<.28?l.azalea_leaves:l.leaves,!0),c&&u<=2&&ut&&_t<.24&&c(E,nt-1,S,l.vine,_t,.44,1.2)),c&&u<=2&&ut&&l.chain!=null&&l.lantern!=null&&(Math.abs(Math.abs(P.lat)-(this.hw-2.2))<.8||P.d<.9)&&(c(E,nt-1,S,l.chain,.25,.4,1),c(E,nt-2,S,l.lantern,.25,.48,1.05))}}else if(R==="darkoak_tunnel"||R==="sakura_tunnel"||R==="jungle_canopy"){let gt=R==="sakura_tunnel",et=R==="jungle_canopy",rt=gt?l.cherry_log:et?l.jungletree:l.darkoak,ct=gt?l.cherry_leaves:et?l.jungleleaves:l.darkoak_leaves,dt=D+I,L=(Y%10+10)%10<1.8||ut;if(P.d>=w&&P.d<=w+3.8){if(L&&P.d<=w+2.6)for(let ot=D-4;ot<=dt+1;ot++)n(E,ot,S,rt);let at=D+8+Math.round(r.n2(E/6,S/6)*1.5);for(let ot=at;ot<=dt+4;ot++)N(E+ot,S*3,131)<.78&&s(E,ot,S,ct,!0)}else if(P.d<w){let at=Math.round(1.4*r.n2(E/7,S/7)),ot=dt+ft+at;L&&P.d>this.hw*.45&&Ct(E,ot+1,S,rt),et&&Math.abs(P.lat)<2.4&&!(Math.floor(Y)&1)&&Ct(E,ot+1,S,l.jungle_planks);let Dt=L?3:2;for(let St=0;St<Dt;St++){if(!L&&!ut&&a.n2(E/5.5,S/5.5)>.56&&St===0)continue;let Pt=St===0&&_t<(gt?.032:.024)&&P.d>2.5;(St===0?Ct:s)(E,ot+St,S,Pt?l.shroomlight:ct,!Pt)}if(c&&u<=2&&ot-2>=D+10){if(ut&&l.chain!=null&&l.lantern!=null&&Math.abs(Math.abs(P.lat)-(this.hw-2))<.85)c(E,ot-1,S,l.chain,.25,.4,1),c(E,ot-2,S,l.lantern,.25,.48,1.05);else if(_t<(et?.14:gt?.1:.085)){let St=gt?l.cherry_leaves:_t<.038&&l.glow_berries!=null?l.glow_berries:l.vine,zt=Math.min(3,Math.max(1,ot-(D+10)));for(let Pt=1;Pt<=zt;Pt++)gt?s(E,ot-Pt,S,l.cherry_leaves,!0):c(E,ot-Pt,S,St,N(E,S+Pt,137),.4,1)}}}}else if(R==="mushroom_arch"){let gt=g&1?l.mush_brown:l.mush_red,et=D+I;if(P.d>=w&&P.d<=w+3.2&&H<=2.4)for(let rt=D-4;rt<=et+1;rt++)n(E,rt,S,l.mush_stem);else if(P.d<=w+4.5){let rt=et+ft,ct=Math.round(2.5*Math.max(0,1-(H/C)**2));for(let dt=rt;dt<=rt+ct+1;dt++){let L=dt===rt&&H<C-1.2&&P.d<w?_t<.14?l.shroomlight:l.mush_stem:gt;Ct(E,dt,S,L)}}}else if(R==="torii_gate"){let gt=l.wool_red,et=l.blackstone??l.darkoak,rt=l.stone_brick,ct=D+I,dt=D+I+3;if(P.d>=w&&P.d<=w+2.4&&H<=1.2)for(let nt=D-4;nt<=dt;nt++)n(E,nt,S,nt<=D+1?rt:gt);if(P.d<=w+5.2&&H<=1.1){let nt=P.d>w+2.2?Math.round((P.d-w-2.2)*.65):0;P.d<=w+3.6&&H<=.85&&Ct(E,ct,S,gt),P.d<=1.2&&H<=.85&&(Ct(E,ct+1,S,et),Ct(E,ct+2,S,l.shroomlight)),Ct(E,dt+nt,S,gt),Ct(E,dt+1+nt,S,et),c&&u<=2&&P.d<.9&&H<.6&&l.lantern!=null&&c(E,ct-1,S,l.lantern,.25,.52,1.1)}}else if(R==="glacier_arch"||R==="rock_overhang"||R==="canyon_arch"){let gt=R==="glacier_arch",et=R==="canyon_arch",rt=D+I,ct=1-Math.pow(H/C,2.2),dt=Math.round(1.8*r.n2(E/8,S/8)+.9*a.n2(E/4,S/4)),nt=L=>{if(et)return d[(Math.floor(L/2)%8+8)%8];if(gt){if(f==="peaks"&&L<D+6)return N(E,L+S,141)<.45?l.deepslate:l.stone;let ot=a.n2((E+L)/7,(S-L)/7);return ot>.64&&l.sea_lantern!=null?l.sea_lantern:ot>.15?l.blue_ice:l.packed_ice}let at=N(E*3+L,S*5-L,143);return at<.26?l.mossycobble:at<.55?l.cobble:l.stone};if(P.d>=w&&P.d<=T+1){let L=rt+4+Math.round(ct*3)+dt;for(let at=D-5;at<=L;at++){let ot=at===L?gt?l.snow:et?l.red_sand:l.grass:nt(at);n(E,at,S,ot)}!et&&ut&&Math.abs(P.d-(w+.8))<.85&&n(E,D+5,S,gt?l.sea_lantern:l.lantern)}else if(P.d<w){let L=rt+ft+Math.max(0,Math.round(r.n2(E/9,S/9))),at=3+Math.round(ct*3.5),ot=Math.min(A,L+at);for(let Dt=L;Dt<=ot;Dt++){let St=Dt===ot?gt?l.snow:et?l.red_sand:_t<.4?l.coniferous_litter:l.grass:nt(Dt);(Dt===L?Ct:s)(E,Dt,S,St)}gt&&_t<.08&&L-1>=D+11&&Ct(E,L-1,S,l.blue_ice),!gt&&!et&&_t<.25&&s(E,ot+1,S,l.pine_needles,!0)}}else if(R==="temple_pylon"||R==="temple_arch"){let gt=R==="temple_pylon",et=gt?l.sandstone_block:l.stone_brick,rt=gt?l.desert_sandstone:l.mossycobble,ct=gt?l.tc_orange:l.cobble,dt=D+I;if(P.d>=w&&P.d<=T){let nt=dt+(gt?8:5);for(let L=D-5;L<=nt;L++){let at=vt((L-D)/(nt-D),0,1);if(H>C*(1-at*.34))continue;let Dt=L===dt+2||L===nt-1?ct:N(E,L*3+S,151)<.28?rt:et;n(E,L,S,Dt)}H<1.3&&Math.abs(P.d-(w+2.8))<1.2&&n(E,nt+1,S,gt?l.glowstone:l.shroomlight)}else if(P.d<w&&H<=C-1.2){let nt=dt+Math.round(2*(1-ht*ht));for(let L=nt;L<=nt+3;L++){let at=L===nt||L===nt+3?ct:N(E+L,S,153)<.28?rt:et;Ct(E,L,S,at)}!gt&&c&&u<=2&&ut&&_t<.3&&c(E,nt-1,S,l.vine,_t,.44,1.5),c&&u<=2&&ut&&l.chain!=null&&l.lantern!=null&&(Math.abs(Math.abs(P.lat)-(this.hw-2.2))<.85||P.d<.9)&&(c(E,nt-1,S,l.chain,.25,.4,1),c(E,nt-2,S,l.lantern,.25,.48,1.05))}}else if(R==="coral_arch"||R==="prismarine_span"){let gt=R==="coral_arch",et=Math.min(A-3,D+I),rt=l.prismarine_bricks??l.prismarine,ct=l.sea_lantern??l.glowstone;if(P.d>=w&&P.d<=T){let dt=Math.min(A,et+(gt?3:4));for(let nt=D-5;nt<=dt;nt++)if(gt){let L=Math.floor(N(Math.floor(E/3),Math.floor((S+nt)/3),161)*m.length),at=nt%5===0&&_t<.16?ct:m[L];n(E,nt,S,at)}else{let L=(nt===et+2||nt===D+4)&&ut?ct:nt%3===0?l.dark_prismarine:rt;n(E,nt,S,L)}if(!gt&&c&&u<=2&&l.bubbles!=null&&H<.9&&Math.abs(P.d-(w+.6))<.7)for(let nt=D+1;nt<A-2;nt+=3)c(E,nt,S,l.bubbles,_t,.44,1.8)}else if(P.d<w){let dt=Math.min(A-2,et+Math.round(2.4*(1-ht*ht))),nt=Math.min(A,dt+(gt?3:2));for(let L=dt;L<=nt;L++){let at;if(gt){let ot=Math.floor(N(Math.floor(E/3),Math.floor((S+L)/3),163)*m.length);at=L===dt&&_t<.12?ct:_t<.2?l.prismarine:m[ot]}else at=L===dt&&(ut||P.d<1.2)?ct:ut?l.dark_prismarine:rt;Ct(E,L,S,at)}gt&&c&&u<=2&&l.sea_pickle!=null&&nt+1<=A&&_t<.14&&c(E,nt+1,S,l.sea_pickle,_t,.45,.95)}}}}}emitArchProxies(t,e,i,n){let s=this._arches;if(!(!s||!s.length))for(let c=0;c<s.length;c++){let u=s[c];if(u.cx<t||u.cx>=t+i||u.cz<e||u.cz>=e+i)continue;let p=-u.tz,l=u.tx,h=u.cx-t,o=u.cz-e,r=u.cy-2,a=Math.min(this.under?this.water-2:254,u.cy+u.clearH+4),f=(u.pillarIn+u.pillarOut)*.5,d=Math.max(2.5,Math.min(5.5,u.halfLen*.6)),m=u.proxyTile,g=h-p*f,_=o-l*f,v=h+p*f,b=o+l*f;n.boxNoBottom(g-d,r,_-d,g+d,a,_+d,m,.88,t,e),n.boxNoBottom(v-d,r,b-d,v+d,a,b+d,m,.88,t,e);let x=Math.min(g,v)-d*.7,y=Math.max(g,v)+d*.7,w=Math.min(_,b)-d*.7,T=Math.max(_,b)+d*.7;n.boxNoBottom(x,Math.max(r+10,a-3.5),w,y,a,T,m,.92,t,e)}}buildStreet(t,e,i,n){let s=this.A,c=this.noise3,u=this.B.tunnel;for(let p=e-1;p<=e+i;p++)for(let l=t-1;l<=t+i;l++){let h=this.track.near(l+.5,p+.5,!1),o=this.runoff(l+.5,p+.5);if(h.d>o+6.5)continue;let r=this.inTunnel(h.s),a=h.h,f=N(l,p,71);if(r){let d=Math.round(a)+10+Math.round(1.6*c.n2(l/7,p/7)+(h.d/(o+6.5))**2*-3.2),m=!!u&&(Math.abs(h.s-u[0])<3.2||Math.abs(h.s-u[1])<3.2),g=y=>m?y%3===0?s.stone_block:s.stone_brick:N(l*3+y,p*5-y,72)<.18?s.cobble:N(l,p*7+y,73)<.12?s.gravel:s.stone,_=o+.6,b=(h.s%16+16)%16<1.3;if(h.d>=_){let y=h.d<_+1.2&&b;for(let w=Math.floor(a)-1;w<=d+2;w++){let T=y&&(w===Math.round(a)+4||w===Math.round(a)+5)?w===Math.round(a)+4?s.lantern??s.glowstone:s.glowstone:g(w);n(l,w,p,T)}}let x=b&&h.d<1.2;n(l,d,p,x?s.shroomlight:g(d));for(let y=d+1;y<=d+3+Math.floor(f*2);y++)n(l,y,p,g(y));f>.52&&h.d>2&&n(l,d+4,p,f>.84?s.leaves:s.grass,f>.84);continue}}}trunkAt(t,e){let i=this.treeGrid,n=Math.floor(t/i),s=Math.floor(e/i),c=this.treeAtCell(n,s);if(!c||c.type==="bush"||c.type==="glow"||c.type==="kelp_grove"||c.type==="wildlife_turtle"||c.type==="wildlife_dolphin"||c.type==="wildlife_fish")return null;if(c.hs)return Math.abs(t-c.x)<=c.hs&&Math.abs(e-c.z)<=c.hs?c:null;let u=c.type==="giant"||c.type==="darkoak"||c.type==="pillar_p"||c.type==="dripstone_col"||c.type==="ruined_arch_pier"||c.type==="pillar"&&c.r>.55||c.type==="spire"||c.type==="spike"||c.type==="coral"||c.type==="stalagmite"?2:1,p=c.type==="spire"||c.type==="spike"||c.type==="coral"||c.type==="stalagmite"||c.type==="dripstone_col"||c.type==="ruined_arch_pier"?-1:0;return t>=c.x+p&&t<c.x+p+u+(p?1:0)&&e>=c.z+p&&e<c.z+p+u+(p?1:0)?c:null}surface(t,e,i){let n=this.track.near(t,e);i.d=n.d,i.s=n.s,i.lat=n.lat;let s=n.d>=this.hw-.14&&n.d<=this.hw+1.24&&(n.lat>=0?this.track.kerbP[n.i]:this.track.kerbM[n.i])===1;if(i.kerb=s?1:0,n.d<this.flat&&n.d<this.runoff(t,e))return i.path=n.d<=this.hw,i.y=n.h+(s?.12:i.path?this.roadY:0),i.fluid=0,i.smooth=!0,i.grip=i.path?1:s?.9:Math.max(.84,this.B.offGrip),i.drag=i.path?0:s?.04:this.B.offDrag*.3,i;let c=this.column(Math.floor(t),Math.floor(e));i.y=c.h,i.path=!1,i.fluid=c.fluid,i.smooth=!!c.smooth;let u=this.A,p=this.B.offGrip,l=this.B.offDrag;return c.top===u.ice?(p=.22,l=.05):c.top===u.stone||c.top===u.basalt_top?(p=.8,l=.15):c.top===u.nether_sand&&(p=.5,l=1.4),i.grip=p,i.drag=l,i}obstacle(t,e,i){let n=Math.floor(t),s=Math.floor(e),c=this.track.near(t,e);if(c.d<this.flat&&c.d<this.runoff(t,e))return null;if(this.st==="shore"&&this.inTunnel(c.s)&&c.d<this.runoff(t,e)+6)return c.h+2;let u=this.archAt(t,e,c);if(u&&c.d>=u.a.pillarIn&&c.d<=u.a.pillarOut&&i<c.h+u.a.clearH+4)return c.h+u.a.clearH+4;let p=this.column(n,s);if(p.h>i+1.1)return p.h;let l=this.decorAt(n,s);if(l&&i+.5>l.y&&i<l.y+l.top)return l.y+l.top;let h=this.structGrid,o=this.structAt(Math.floor(t/h),Math.floor(e/h));if(o){let a=n-o.x,f=s-o.z,d=Math.floor(i+.4)-o.y;if(o.vox.has(Xe(a,d,f))||o.vox.has(Xe(a,d+1,f)))return i+1}let r=this.trunkAt(n,s);if(r){let a=r.type==="cactus"?r.y+2+Math.floor(r.r*3):r.hs?r.y+r.tall+6+(r.base||0):r.y+40;if(i+.5>r.y&&i<a)return a}return null}ceiling(t,e){let i=this.track;if(this.isCave){let s=i.near(t,e,!1),c=this.caveProfile(s.s),u=c.halfW;if(s.d<=u+4){let p=vt(s.d/u,0,1),l=Math.round(s.h),h=Math.round(c.ceilH-(c.ceilH-18)*p*p+3.8*this.noise3.n2(t/18,e/18)+1.6*this.noise2.n2(t/7,e/7)),o=l+Math.max(18,h),r=c.sub;if(r==="ancient_city"||r==="ancient_viaducts"){let a=i.N,f=(s.s%a+a)%a;if(r==="ancient_city"&&(f>=38&&f<=49||f>=a-116&&f<=a-105))o=Math.min(o,l+16);else{let d=r==="ancient_viaducts"?42:58;(s.s%d+d)%d<3.5&&(o=Math.min(o,l+Math.max(15,Math.round(27-10*p*p))))}}else r==="amethyst_geode"?(s.s%48+48)%48<3.4&&(o=Math.min(o,l+Math.max(16,Math.round(25-9*p*p)))):r==="lush_river"||r==="lush_waterfall"?(s.s%56+56)%56<4.2&&(o=Math.min(o,l+Math.max(15,Math.round(24-9*p*p)))):(r==="dripstone_cathedral"||r==="lava_dripstone")&&(s.s%64+64)%64<3.6&&(o=Math.min(o,l+Math.max(17,Math.round(28-10*p*p))));return o-.5}return null}if(this.st==="nether"){let s=i.near(t,e,!1);if(s.d<=86){let c=vt(s.d/86,0,1),u=Math.round(s.h),p=4.5*this.noise3.n2(t/32,e/32)+2.2*this.noise2.n2(t/11,e/11),l=u+Math.round(58+p-14*c*c),h=this.netherZone(s.s);return s.d<=this.hw+14&&(h==="fortress"?(s.s%104+104)%104<6.2&&(l=Math.min(l,u+16)):h==="crimson"||h==="warped"?(s.s%88+88)%88<5.2&&(l=Math.min(l,u+16)):(s.s%96+96)%96<5&&(l=Math.min(l,u+16))),l-.5}return null}if(this.st==="shore"&&this.B.tunnel){let s=i.near(t,e,!1),c=this.runoff(t,e);if(this.inTunnel(s.s)&&s.d<=c+6.5)return Math.round(s.h)+10+Math.round(1.6*this.noise3.n2(t/7,e/7)+(s.d/(c+6.5))**2*-3.2)-.5}if(this._arches&&this._arches.length){let s=i.near(t,e,!1),c=this.archAt(t,e,s);if(c&&s.d<=c.a.pillarOut)return Math.round(s.h)+c.a.clearH-.5}let n=i.cross;if(n&&Math.abs(t-n.x)<60&&Math.abs(e-n.z)<60){if(i.hint!=null){let c=i.N,u=Math.min(Math.abs(i.hint-n.iLow),c-Math.abs(i.hint-n.iLow));if(Math.min(Math.abs(i.hint-n.iUp),c-Math.abs(i.hint-n.iUp))<u)return null}if(i._nearWin(t,e,n.iLow,i.qa).d<=n.R+1.5){let c=i._nearWin(t,e,n.iUp,i.qb);if(c.d<=this.hw+1.6)return Math.floor(c.h-.35)-2}}return null}sunOcclusion(t,e,i,n){if(this.isCave)return 1;let s=0,c=this.track;if(this.st==="nether")return .62;if(this.st==="shore"&&this.B.tunnel){let p=c.near(t,i,!1),l=this.B.tunnel;if(p.d<=this.runoff(t,i)+6&&p.s>=l[0]-4&&p.s<=l[1]+4&&(s=st(l[0]-4,l[0]+4,p.s)*(1-st(l[1]-4,l[1]+4,p.s)),s>=.99))return 1}let u=c.cross;if(u&&Math.abs(t-u.x)<60&&Math.abs(i-u.z)<60&&c._nearWin(t,i,u.iLow,c.qa).d<=u.R+2){let l=c._nearWin(t,i,u.iUp,c.qb);l.d<=this.hw+2.5&&e<l.h-2&&(s=Math.max(s,.88))}if(this._arches&&this._arches.length){let p=c.near(t,i,!1),l=this.archAt(t,i,p);if(l&&p.d<=l.a.pillarOut&&e<p.h+l.a.clearH+1.5){let h=st(0,Math.min(2.8,l.a.halfLen*.5),l.a.halfLen-Math.abs(l.ds));s=Math.max(s,l.a.shade*(.45+.55*h))}}if(n){let p=Array.isArray(n)?n[0]:n.x,l=Array.isArray(n)?n[1]:n.y,h=Array.isArray(n)?n[2]:n.z,o=Math.hypot(p,l,h);if(o>1e-5&&(p/=o,l/=o,h/=o),l<=.02)return 1;let r=this.treeGrid,a=[10,26,62,135];for(let f=0;f<4;f++){let d=a[f],m=t+p*d,g=e+l*d,_=i+h*d,v=this.column(Math.floor(m),Math.floor(_));if(v.h>g-1.5&&(s=Math.max(s,vt((v.h-g+1.5)*.35,0,1)),s>=.99))return 1;if(f<2&&s<.78){let b=this.treeAtCell(Math.floor(m/r),Math.floor(_/r));if(b){let x=this.treeProxy(b);if(x){let y=(x.rad+1.3)*(x.rad+1.3),w=m-b.x,T=_-b.z;w*w+T*T<=y&&g>=b.y+x.y0-1.2&&g<=b.y+x.y1+1.2&&(s=Math.max(s,.76))}}}}}return this.under&&(s=Math.max(s,.28)),vt(s,0,1)}update(t,e,i,n,s=1,c=null){this.backdropMesh&&Math.hypot(t-this._backdropX,e-this._backdropZ)>4&&(this._backdropX=t,this._backdropZ=e,this.backdropMesh.position.x=t,this.backdropMesh.position.z=e,this.backdropMesh.updateMatrix());let u=!1;if(this._prevCx!==null){let R=t-this._prevCx,A=e-this._prevCz,S=Math.hypot(R,A);if(S>.15&&S<60){let E=R/S,P=A/S;this._fwdX=this._fwdX*.68+E*.32,this._fwdZ=this._fwdZ*.68+P*.32;let Y=Math.hypot(this._fwdX,this._fwdZ)||1;this._fwdX/=Y,this._fwdZ/=Y,u=!0}}this._prevCx=t,this._prevCz=e;let p=this._fwdX,l=this._fwdZ,h=Math.hypot(t-this._lastUpdateX,e-this._lastUpdateZ),o=this.want&&n===this._lastUpdateRange&&s===this._lastUpdateDetail;if(i<20&&o&&h<2){if(this._uploadQueue.length>0&&(this._drainUploads(this.uploadBudgetMs,this.maxUploadsPerFrame),this._updateShadowCasters(t,e)),this._uploadQueue.length===0&&this.inflight.size===0&&this._lastPending===0)return 0;if(this.pool&&this.pool.ok){let R=this._uploadQueue.length+this.inflight.size;return this._lastPending=R,R}}this._lastUpdateX=t,this._lastUpdateZ=e,this._lastUpdateRange=n,this._lastUpdateDetail=s;let r=this._lookPath;if(r.length=0,r.push([t,e]),c&&c.length)for(let R=0;R<c.length;R++)r.push(c[R]);let a=this.track,f=a.near(t,e,!1);if(f.d<90){let R=a.N,A=f.i,S=p*a.TX[A]+l*a.TZ[A]>=-.15?1:-1,E=[55,130,220,320,420];for(let P=0;P<E.length;P++){let Y=((A+S*E[P])%R+R)%R;r.push([a.X[Y],a.Z[Y]])}}else u&&(r.push([t+p*90,e+l*90]),r.push([t+p*210,e+l*210]),r.push([t+p*340,e+l*340]));let d=this._want;d.clear(),this.want=d;let m=512,g=Math.floor((t-n)/m),_=Math.floor((t+n)/m),v=Math.floor((e-n)/m),b=Math.floor((e+n)/m),x=(R,A,S)=>{let E=S*.5,P=R+E,Y=A+E,H=Math.max(0,Math.abs(t-P)-E),D=Math.max(0,Math.abs(e-Y)-E),ht=Math.hypot(H,D);if(ht>n)return;let ft=ht;for(let St=0;St+1<r.length;St++){let zt=r[St][0],Pt=r[St][1],Ut=r[St+1][0]-zt,Q=r[St+1][1]-Pt,X=Ut*Ut+Q*Q,U=X>1?vt(((P-zt)*Ut+(Y-Pt)*Q)/X,0,1):0,W=Math.max(0,Math.abs(zt+Ut*U-P)-E),O=Math.max(0,Math.abs(Pt+Q*U-Y)-E),J=Math.hypot(W,O);J<ft&&(ft=J)}let ut=Math.min(ht,ft*1.25),_t=S/ae,Ct=_t>=16?1.48:_t>=8?1.24:_t>=4?1.08:.9,gt=a.near(P,Y,!1),et=gt.d>1e8?1e9:Math.max(0,gt.d-S*.71),rt=this.noCorridor||_t>=16||et<(_t>=8?S*3.8+180:_t>=4?S*2.8+90:S*2.2+45);if(_t>1&&ut<S*Ct*s&&rt){x(R,A,E),x(R+E,A,E),x(R,A+E,E),x(R+E,A+E,E);return}let ct=P-t,dt=Y-e,nt=Math.hypot(ct,dt)||1,L=(ct*p+dt*l)/nt,at=L>.35?.55:L>-.15?.95:1.55,ot=L<-.25&&ht>64?190:0,Dt=Math.min(ht*at,ft*.55)+ot+_t*4.5;d.set(R+","+A+","+_t,{ox:R,oz:A,S:_t,dist:Dt})};for(let R=g;R<=_;R++)for(let A=v;A<=b;A++)x(R*m,A*m,m);let y=i>=20?i*.65:this.uploadBudgetMs,w=i>=20?28:this.maxUploadsPerFrame;this._drainUploads(y,w);let T=this._todo;T.length=0;for(let[R,A]of d)this.tiles.has(R)||T.push([R,A]);T.sort((R,A)=>R[1].dist-A[1].dist);let C;if(this.pool&&this.pool.ok){if(typeof this.pool.syncQueue=="function")this.pool.syncQueue(this,T);else for(let[R,A]of T)if(!this.inflight.has(R)){if(!this.pool.request(this,R,A.ox,A.oz,A.S))break;this.inflight.add(R)}C=T.length+this._uploadQueue.length}else{let R=performance.now(),A=0;for(let[S,E]of T){if(A>0&&performance.now()-R>i)break;this.tiles.set(S,this.buildTile(E.ox,E.oz,E.S)),A++}C=T.length-A}let I=T.length;for(let[R,A]of this.tiles){if(d.has(R))continue;let S=A.ox,E=A.oz,P=A.S*ae,Y=!0;for(let H=0;H<I;H++){let D=T[H][1];if(D.ox<S+P&&D.ox+D.S*ae>S&&D.oz<E+P&&D.oz+D.S*ae>E){Y=!1;break}}Y&&(this.disposeTile(A),this.tiles.delete(R))}return this._updateShadowCasters(t,e),this._lastPending=C,C}_updateShadowCasters(t,e){let i=Xt.uShadowCenter&&Xt.uShadowCenter.value,n=Xt.uShadowRadius&&Xt.uShadowRadius.value>20?Xt.uShadowRadius.value:185,s=i?i.x:t+this._fwdX*65,c=i?i.z:e+this._fwdZ*65;for(let u of this.tiles.values()){let p=u.S*ae*.5,l=u.ox+p,h=u.oz+p,o=p*1.45+14,r=n+o,a=l-s,f=h-c,d=u.S<=2&&a*a+f*f<=r*r,m=u.meshes;for(let g=0;g<m.length;g++){let _=m[g];_.userData&&_.userData.canCast&&(_.castShadow=d)}}}getStats(){let t={1:0,2:0,4:0,8:0,16:0},e=0,i=0;for(let n of this.tiles.values()){t[n.S]=(t[n.S]||0)+1;for(let s=0;s<n.meshes.length;s++)i++,n.meshes[s].castShadow&&e++}return{tiles:this.tiles.size,inflight:this.inflight.size,uploadQueue:this._uploadQueue.length,lods:t,shadowCasters:e,totalMeshes:i}}disposeTile(t){for(let e of t.meshes)this.group.remove(e),e.geometry.dispose()}_drainUploads(t=this.uploadBudgetMs,e=this.maxUploadsPerFrame){let i=this._uploadQueue;if(!i.length)return 0;let n=this.want,s=this.tiles,c=0;for(let h=0;h<i.length;h++){let o=i[h];!s.has(o.k)&&(!n||n.has(o.k))&&(i[c++]=o)}if(i.length=c,!c)return 0;c>1&&n&&i.sort((h,o)=>{let r=n.get(h.k),a=n.get(o.k);return(r?r.dist:1e9)-(a?a.dist:1e9)});let u=performance.now(),p=0,l=0;for(;l<i.length&&p<e&&!(p>0&&performance.now()-u>t);){let h=i[l++];s.has(h.k)||n&&!n.has(h.k)||(s.set(h.k,this.meshesFrom(h.parts,h.ox,h.oz,h.S)),p++)}return l>0&&i.splice(0,l),p}receive(t,e,i,n,s){this.inflight.delete(t),!(this.tiles.has(t)||this.want&&!this.want.has(t))&&(this._uploadQueue.push({k:t,ox:e,oz:i,S:n,parts:s}),this._preloadCb&&this._preloadCb())}preloadTrackTiles(t=null,e={},i,n){let s=performance.now(),c=typeof t=="function"?t:null,u=e&&typeof e=="object"?e:{},p=null,l=null;typeof t=="number"&&typeof e=="number"?(p=t,l=e,u={range:i,detail:n}):t&&typeof t=="object"&&(u=t);let h=this.track,o=h.N,r=u.range??720,a=u.detail??1,f=u.lookDist??680,d=u.timeoutMs??2e3,m=u.startS??o-30,g=(Math.round(m)%o+o)%o,_=p??h.X[g],v=l??h.Z[g],b=[];for(let T=32;T<=f;T+=44){let C=(g+T)%o;b.push([h.X[C],h.Z[C]])}this.update(_,v,22,r,a,b);let x=this.want?this.want.size:0,y=()=>{if(!this.want)return 0;let T=0;for(let C of this.want.keys())this.tiles.has(C)&&T++;return T},w=y();return c&&c(w,x),w>=x||x===0?Promise.resolve({done:w,total:x,ms:performance.now()-s}):new Promise(T=>{let C=!1,I=()=>{if(C)return;C=!0,this._preloadCb=null,this._drainUploads(32,96);let A=y();c&&c(A,x),T({done:A,total:x,ms:performance.now()-s})},R=()=>{if(C)return;this.update(_,v,22,r,a,b);let A=y();if(c&&c(A,x),A>=x||performance.now()-s>=d){I();return}typeof requestAnimationFrame=="function"?requestAnimationFrame(R):setTimeout(R,6)};this._preloadCb=()=>{if(C)return;if(this._drainUploads(10,16),this.pool&&this.pool.ok&&this.want){for(let[S,E]of this.want)if(!(this.tiles.has(S)||this.inflight.has(S))){if(!this.pool.request(this,S,E.ox,E.oz,E.S))break;this.inflight.add(S)}}let A=y();c&&c(A,x),A>=x&&I()},R()})}buildTile(t,e,i){return this.meshesFrom(this.buildTileData(t,e,i),t,e,i)}meshesFrom(t,e,i,n){let s=[];for(let c of t){let u=new be(Ue.toGeometry(c.a),this.mats[c.kind]);u.position.set(e,0,i),u.userData.canCast=!!c.cast,u.castShadow=!!c.cast,u.receiveShadow=c.kind!=="lava",u.matrixAutoUpdate=!1,u.updateMatrix(),this.group.add(u),s.push(u)}return{meshes:s,S:n,ox:e,oz:i}}buildTileData(t,e,i){let n=this.A,s=ae,c=s+2,u=s+1,p=this._tileBufs,{hg:l,top:h,sideTop:o,sub:r,deep:a,fl:f,sm:d,band:m,dd:g,ch:_,fmask:v,tmask:b,hillSh:x}=p,y=!1,w=i>1?i>>1:0,T=i>=4?i>>2:0,C=this.hw+i*.85+1.4,I=this.B.base+12;for(let Q=0;Q<c;Q++)for(let X=0;X<c;X++){let U=t+(X-1)*i+w,W=e+(Q-1)*i+w,O=this.column(U,W),J=Q*c+X,Z=O.h,F=O.top,B=O.sideTop,q=O.sub;if(i>=2&&!O.smooth&&O.d<C){let tt=this.track.near(U+.5,W+.5,!1);tt.d<C&&Z>tt.h-.18&&(Z=Math.min(Z,tt.h-.18))}else if(i>=4&&!O.smooth&&!O.fluid&&O.d>C+10&&Z>I){let tt=this.terrainRaw(U+T,W+T,O.d,O.s),z=this.terrainRaw(U-T,W+T,O.d,O.s),k=tt>z?tt>Z?tt:Z:z>Z?z:Z;k>Z+1.2&&(Z=Math.round(Z*.35+k*.65),(this.st==="peaks"&&Z>this.B.base+55||this.st==="taiga"&&Z>this.B.base+95||(this.st==="cherry"||this.st==="meadow")&&Z>this.B.base+110)&&(F=n.snow,B=n.snow_side))}l[J]=Z,h[J]=F,o[J]=B,r[J]=q,a[J]=O.deep,f[J]=O.fluid,d[J]=O.smooth,m[J]=O.band,g[J]=O.d,O.smooth&&(y=!0)}for(let Q=1;Q<=s;Q++)for(let X=1;X<=s;X++){let U=Q*c+X;if(d[U]||h[U]===n.ice||f[U])continue;let W=l[U];Math.max(Math.abs(W-l[U-1]),Math.abs(W-l[U+1]),Math.abs(W-l[U-c]),Math.abs(W-l[U+c]))/i>=2.5&&h[U]!==n.snow&&(h[U]=this.cliff,o[U]=this.cliff,r[U]=this.cliff)}if(y)for(let Q=0;Q<u;Q++)for(let X=0;X<u;X++){let U=this.track.near(t+X*i,e+Q*i,!1);_[Q*u+X]=U.d<1e8?U.h:0}let R=this.st!=="nether",A=this._geoSolid;A.reset(R);let S=this._geoCeil;S.reset(R);let E=this._geoPlant;E.reset(R);let P=this._geoWater;P.reset(!1);let Y=this._geoLava;Y.reset(!1);let H=this.aoStrength,D=[1,1-.16*H,1-.3*H,Math.max(.54,1-.44*H)],ht=[1,1-.1*H,1-.2*H,Math.max(.66,1-.3*H)],ft=this._faceShade,ut=[n.tc_orange,n.tc_white,n.tc_red,n.tc_yellow,n.tc_orange,n.tc_brown,n.tc_lgray,n.tc_red],_t=i>=8?Math.max(6,i*.75):4,Ct=!1,gt=!1,et=!1;v.fill(0),b.fill(0);let rt=[1,.9,.8,.71];if(i>=4&&!this.isCave){let Q=Math.round(this._sunStepX),X=Math.round(this._sunStepZ),U=Math.round(this._sunStepX*2.5),W=Math.round(this._sunStepZ*2.5),O=Math.round(this._sunStepX*5),J=Math.round(this._sunStepZ*5),Z=i*this._sunTan*.95,F=i*2.5*this._sunTan*.95,B=i*5*this._sunTan*.95;for(let q=1;q<=s;q++)for(let tt=1;tt<=s;tt++){let z=q*c+tt,k=l[z];if(d[z]||f[z]){x[(q-1)*s+(tt-1)]=0;continue}let V=0,$=vt(tt+Q,0,c-1),K=vt(q+X,0,c-1),it=l[K*c+$]-(k+Z);it>0&&(V+=it/(i*.75+2.5));let j=vt(tt+U,0,c-1),lt=vt(q+W,0,c-1),Mt=l[lt*c+j]-(k+F);Mt>0&&(V+=Mt/(i*1.4+4)*.85);let Tt=vt(tt+O,0,c-1),It=vt(q+J,0,c-1),bt=l[It*c+Tt]-(k+B);bt>0&&(V+=bt/(i*2.4+6)*.7);let Lt=V>1.35?3:V>.65?2:V>.2?1:0;x[(q-1)*s+(tt-1)]=Lt}}else x.fill(0);let ct=Math.max(.55,.55*i);for(let Q=1;Q<=s;Q++)for(let X=1;X<=s;X++){let U=Q*c+X,W=l[U],O=(X-1)*i,J=(Q-1)*i,Z=O+i,F=J+i,B=t+O,q=e+J,tt=0,z=0,k=0,V=0;if(d[U]){tt=_[(Q-1)*u+X-1],z=_[(Q-1)*u+X],k=_[Q*u+X],V=_[Q*u+X-1],Math.abs(tt-W)>ct&&(tt=W),Math.abs(z-W)>ct&&(z=W),Math.abs(k-W)>ct&&(k=W),Math.abs(V-W)>ct&&(V=W);let $=g[U]<this.hw-.15?.08:g[U]<this.hw+1.15?.035:0;$>0&&(tt-=$,z-=$,k-=$,V-=$),A.topH(O,J,Z,F,tt,z,k,V,h[U],B,q)}else if(i>=8)b[(Q-1)*s+(X-1)]=1,et=!0;else{let $=W+.5,K=l[U-1]>$?1:0,it=l[U+1]>$?1:0,j=l[U-c]>$?1:0,lt=l[U+c]>$?1:0,Mt=l[U-c-1]>$?1:0,Tt=l[U-c+1]>$?1:0,It=l[U+c+1]>$?1:0,bt=l[U+c-1]>$?1:0;K|it|j|lt|Mt|Tt|It|bt?A.top(O,J,Z,F,W,h[U],D[K&&j?3:K+j+Mt],D[it&&j?3:it+j+Tt],D[it&&lt?3:it+lt+It],D[K&&lt?3:K+lt+bt],B,q):(b[(Q-1)*s+(X-1)]=1,et=!0)}for(let $=0;$<4;$++){let K=$===0?1:$===1?-1:0,it=$===2?1:$===3?-1:0,j=(Q+it)*c+X+K,lt=l[j],Mt=W,Tt=!1;if(d[U])if(d[j]){if(W-lt<=.45)continue;Mt=W,lt=lt-.6,Tt=!0}else Mt=Math.min($===0?z:$===1?tt:$===2?V:tt,$===0?k:$===1?V:$===2?k:z);else d[j]&&(lt-=.4);let It=X+K===0||X+K===c-1||Q+it===0||Q+it===c-1;if(It&&(lt=Math.min(lt,Mt)-_t),lt>=Mt-(i>=8&&!It?.75:.001))continue;let bt=Mt,Lt=ft[$];if(Tt){A.side($,O,J,Z,F,lt,bt,this.st==="nether"?n.nether_brick:n.stone_brick,Lt*.86,B,q,Lt*.84,Lt,Lt,Lt*.84);continue}if(i>=8){let Ot=bt-lt,Gt=(.96+.06*N(B,q,53))*rt[x[(Q-1)*s+(X-1)]],At=Lt*.82*Gt,Ft=Math.min(1,Lt*1.01*Gt);if(m[U]&&Ot>=6){let Wt=Math.floor((lt+bt)*.5),$t=ut[(Math.floor(bt/3)%8+8)%8],ei=ut[(Math.floor(Wt/3)%8+8)%8];A.side($,O,J,Z,F,Wt,bt,$t,At,B,q,At,Ft,Ft,At),A.side($,O,J,Z,F,lt,Wt,ei,At*.94,B,q,At*.94,At,At,At*.94)}else if(Ot>=4&&o[U]!==r[U]){let Wt=Math.max(lt,bt-2);A.side($,O,J,Z,F,Wt,bt,o[U],Ft*.95,B,q,Ft*.95,Ft,Ft,Ft*.95),A.side($,O,J,Z,F,lt,Wt,r[U],At,B,q,At,Ft*.95,Ft*.95,At)}else A.side($,O,J,Z,F,lt,bt,Ot<=2?o[U]:m[U]?n.tc_orange:r[U],At,B,q,At,Ft,Ft,At);continue}let wt=$<2?0:$===2?-1:1,Zt=$<2?$===0?1:-1:0,Ht=l[(Q+it-Zt)*c+X+K-wt],Bt=l[(Q+it+Zt)*c+X+K+wt],Nt=i>=4?Lt*rt[x[(Q-1)*s+(X-1)]]:Lt,kt=Ht>bt-.5?1:0,qt=Bt>bt-.5?1:0,xt=Nt*(kt?D[1]:1),Vt=Nt*(qt?D[1]:1),Qt=(Ot,Gt,At)=>{if(Gt-Ot<=.001)return;let Ft=Ot<=lt+.01,Wt=Ft?Nt*D[Ht>Ot+.4?2:1]:Nt*(Ht>Ot+.4?D[1]:1),$t=Ft?Nt*D[Bt>Ot+.4?2:1]:Nt*(Bt>Ot+.4?D[1]:1),ei=Gt>=bt-.01?xt:Nt*(Ht>Gt-.4?D[1]:1),Qs=Gt>=bt-.01?Vt:Nt*(Bt>Gt-.4?D[1]:1);A.side($,O,J,Z,F,Ot,Gt,At,Wt,B,q,Wt,ei,Qs,$t)};if(i>=4)if(m[U]&&bt-lt>=4){Qt(Math.max(lt,bt-1.5),bt,o[U]);let Ot=Math.max(2,Math.floor((bt-lt)/3));for(let Gt=Math.floor(bt-1.5);Gt>lt;Gt-=Ot){let At=Math.max(lt,Gt-Ot);Qt(At,Gt,ut[(Math.floor(Gt/2)%8+8)%8])}}else bt-lt>=3&&o[U]!==r[U]?(Qt(Math.max(lt,bt-1.5),bt,o[U]),Qt(lt,Math.max(lt,bt-1.5),r[U])):Qt(lt,bt,bt-lt<=1.5?o[U]:m[U]?n.tc_orange:r[U]);else if(m[U]){Qt(Math.max(lt,bt-1),bt,o[U]);for(let Ot=Math.floor(bt)-1;Ot>=Math.floor(lt);Ot-=1){let Gt=Math.max(lt,Ot),At=Math.min(bt-1,Ot+1);if(At>Gt){let Ft=this.st==="badlands"&&N(B,q+Ot*11,79)<.03?n.coral_yellow:ut[(Math.floor(Ot/2)%8+8)%8];Qt(Gt,At,Ft)}}}else Qt(Math.max(lt,bt-1),bt,o[U]),Qt(Math.max(lt,bt-4),bt-1,r[U]),Qt(lt,bt-4,a[U])}if(f[U]===1&&this.water>W){let $=this.water-W>=14&&this.water-l[U-1]>=14&&this.water-l[U+1]>=14&&this.water-l[U-c]>=14&&this.water-l[U+c]>=14;v[(Q-1)*s+(X-1)]=$?1:3,Ct=!0}else f[U]===2&&this.lava>W&&(v[(Q-1)*s+(X-1)]=2,gt=!0);if(i===1&&(!f[U]||f[U]===1&&this.st==="shore")&&!d[U]){let $=this.plantFor(B,q,h[U],W);if($>=0)if($===n.pointed_dripstone_up){let K=1.2+N(B,q,79)*1.9;E.crossScaled(O+.5,W,J+.5,$,N(B,q,77),.48,K,.84,1)}else if($===n.amethyst_cluster){let K=.95+N(B,q,79)*.85;E.crossScaled(O+.5,W,J+.5,$,N(B,q,77),.46,K,.9,1)}else E.cross(O+.5,W,J+.5,$,N(B,q,77));else if($===-2){let K=3+Math.floor(N(B,q,78)*5);for(let it=0;it<K;it++)E.cross(O+.5,W+it,J+.5,n.p_papyrus,N(B,q,77))}else if($===-3){let K=6+Math.floor(N(B,q,78)*14);for(let it=0;it<K;it++)E.cross(O+.5,W+it,J+.5,n.p_kelp,N(B,q,77))}}i===1&&f[U]===1&&(this.st==="jungle"||this.st==="taiga")&&N(B,q,91)<.045*this.floraDensity&&E.top(O,J,Z,F,this.water-.09,n.waterlily,1,1,1,1,B,q)}if(et)for(let Q=0;Q<s;Q++)for(let X=0;X<s;X++){if(!b[Q*s+X])continue;let U=(Q+1)*c+(X+1),W=l[U],O=h[U],J=x[Q*s+X],Z=1;for(;X+Z<s&&b[Q*s+X+Z];){let V=(Q+1)*c+(X+Z+1);if(l[V]!==W||h[V]!==O||x[Q*s+X+Z]!==J)break;Z++}let F=1;t:for(;Q+F<s;){let V=(Q+F)*s+X,$=(Q+F+1)*c+(X+1);for(let K=0;K<Z;K++)if(!b[V+K]||l[$+K]!==W||h[$+K]!==O||x[V+K]!==J)break t;F++}for(let V=0;V<F;V++){let $=(Q+V)*s+X;for(let K=0;K<Z;K++)b[$+K]=0}let B=X*i,q=Q*i,tt=(X+Z)*i,z=(Q+F)*i,k=i>=4?rt[J]*(.96+.055*N(t+B,e+q,51)):1;A.top(B,q,tt,z,W,O,k,k,k,k,t+B,e+q)}if(this.under)P.flat(0,0,s*i,s*i,this.water-.12,1,0);else if(Ct||gt){let Q=this.water-.12,X=(U,W)=>{let O=.25*(l[(W-1)*c+(U-1)]+l[(W-1)*c+U]+l[W*c+(U-1)]+l[W*c+U]),J=Math.max(0,this.water-O);return[vt(J/14,0,1),vt(1-J/2.2,0,1)]};for(let U=0;U<s;U++)for(let W=0;W<s;W++){let O=v[U*s+W];if(!O)continue;if(O===3){v[U*s+W]=0;let z=W*i,k=U*i,V=z+i,$=k+i,[K,it]=X(W+1,U+1),[j,lt]=X(W+2,U+1),[Mt,Tt]=X(W+2,U+2),[It,bt]=X(W+1,U+2);P.waterQuad(z,k,V,$,Q,K,it,j,lt,Mt,Tt,It,bt);continue}let J=1;for(;W+J<s&&v[U*s+W+J]===O;)J++;let Z=1;t:for(;U+Z<s;){let z=(U+Z)*s+W;for(let k=0;k<J;k++)if(v[z+k]!==O)break t;Z++}for(let z=0;z<Z;z++){let k=(U+z)*s+W;for(let V=0;V<J;V++)v[k+V]=0}let F=W*i,B=U*i,q=(W+J)*i,tt=(U+Z)*i;O===1?P.flat(F,B,q,tt,Q,1,0):Y.top(F,B,q,tt,this.lava-.12,n.lava,1,1,1,1,t+F,e+B)}}let dt=this.treeGrid,nt=7,L=s*i,at=Math.floor((t-nt)/dt),ot=Math.floor((t+L+nt)/dt),Dt=Math.floor((e-nt)/dt),St=Math.floor((e+L+nt)/dt);if(i<=this.voxTreeMaxS){let Q=this._voxMap;Q.clear();let X=(q,tt,z,k,V=!1,$=!1,K=!1)=>{let it=q-t,j=z-e;if(it<-1||j<-1||it>L||j>L||tt<0||tt>255)return;let lt=tt<<16|j+1<<8|it+1,Mt=Q.get(lt);Mt!==void 0&&!(Mt&256)&&V||Q.set(lt,k|(V?256:0)|($?512:0)|(K?1024:0))},U=(q,tt,z,k,V=!1)=>X(q,tt,z,k,V,!1,!0),W=(q,tt,z,k,V=!1,$=!1,K=!1)=>{let it=q-t,j=z-e;if(it<-1||j<-1||it>L||j>L||tt<0||tt>255)return;let lt=vt(Math.floor(it/i)+1,0,c-1),Tt=vt(Math.floor(j/i)+1,0,c-1)*c+lt;g[Tt]<this.hw+1.1&&tt>=l[Tt]-.5&&tt<l[Tt]+5||X(q,tt,z,k,V,$,K)},O=(q,tt,z,k,V=.25,$=.45,K=1)=>{let it=q-t,j=z-e;it<0||j<0||it>=L||j>=L||tt<0||tt>255||E.crossScaled(it+.5,tt,j+.5,k,V,$,K,.88,1)};for(let q=Dt;q<=St;q++)for(let tt=at;tt<=ot;tt++){let z=this.treeAtCell(tt,q);z&&this.buildTree(z,W,O)}for(let q=Math.floor((e-4)/xe);q<=Math.floor((e+L+4)/xe);q++)for(let tt=Math.floor((t-4)/xe);tt<=Math.floor((t+L+4)/xe);tt++){let z=this.decorAtCell(tt,q);z&&(i>=2&&(z.type==="shrub"||z.type==="berry"||z.type==="bones"||z.type==="drift"||z.type==="hay")||this.buildDecor(z,W,O))}let J=(q,tt)=>{let z=vt(Math.floor(q/i)+1,0,c-1),k=vt(Math.floor(tt/i)+1,0,c-1);return l[k*c+z]};this.st==="shore"&&this.buildStreet(t,e,L,X),this.isCave&&this.buildCaveVault(t,e,L,X,U,O,i),this.st==="nether"&&this.buildNetherRoof(t,e,L,X,U,O,i),this._arches&&this._arches.length&&this.buildBiomeArches(t,e,L,X,U,O,i),this.track.cross&&this.buildBridge(t,e,L,X);let Z={[n.leaves]:n.leaves_o,[n.jungleleaves]:n.jungleleaves_o,[n.pine_needles]:n.pine_needles_o,[n.aspen_leaves]:n.aspen_leaves_o,[n.acacia_leaves]:n.acacia_leaves_o,[n.cherry_leaves]:n.cherry_leaves_o,[n.darkoak_leaves]:n.darkoak_leaves_o},F=(q,tt,z)=>tt<0||tt<J(q,z)-.01?1:q<-1||z<-1||q>L||z>L||tt>255?0:Q.get(tt<<16|z+1<<8|q+1)!==void 0?1:0,B=(q,tt,z,k)=>k[q&&tt?3:q+tt+z];for(let[q,tt]of Q){let z=(q&255)-1,k=(q>>8&255)-1,V=q>>16;if(z<0||k<0||z>=L||k>=L||V<J(z,k)-.01)continue;let $=tt&255,K=!!(tt&256),it=tt&1024?S:A;K&&i>1&&($=Z[$]??$);let j=K?ht:D;for(let lt=0;lt<6;lt++){let Mt=z+(lt===0?1:lt===1?-1:0),Tt=V+(lt===4?1:lt===5?-1:0),It=k+(lt===2?1:lt===3?-1:0),bt=Q.get(Tt<<16|It+1<<8|Mt+1);if(bt!==void 0&&(!(bt&256)||K)||Tt<J(Mt,It)-.01)continue;let Lt=$;lt>=4&&!K&&($===n.tree?Lt=n.tree_top:$===n.jungletree?Lt=n.jungletree_top:$===n.pine?Lt=n.pine_top:$===n.aspen?Lt=n.aspen_top:$===n.cherry_log?Lt=n.cherry_log_top:$===n.darkoak?Lt=n.darkoak_top:$===n.mush_stem?Lt=n.mush_stem:$===n.crimson_stem||$===n.warped_stem?Lt=$:$===n.acacia?Lt=n.acacia_top:$===n.cactus?Lt=n.cactus_top:$===n.basalt&&(Lt=n.basalt_top));let wt=K?(lt===5?.78:lt===4?1:.94)*(.94+.1*N(t+z+V*3,e+k-V*5,97)):ft[lt];if(i>=2){it.cubeAO(lt,z,V,k,Lt,wt,wt,wt,wt,t,e);continue}let Zt,Ht,Bt,Nt;if(lt===0){let kt=F(Mt,V-1,k),qt=F(Mt,V+1,k),xt=F(Mt,V,k-1),Vt=F(Mt,V,k+1);Zt=wt*B(kt,xt,F(Mt,V-1,k-1),j),Ht=wt*B(qt,xt,F(Mt,V+1,k-1),j),Bt=wt*B(qt,Vt,F(Mt,V+1,k+1),j),Nt=wt*B(kt,Vt,F(Mt,V-1,k+1),j)}else if(lt===1){let kt=F(Mt,V-1,k),qt=F(Mt,V+1,k),xt=F(Mt,V,k-1),Vt=F(Mt,V,k+1);Zt=wt*B(kt,Vt,F(Mt,V-1,k+1),j),Ht=wt*B(qt,Vt,F(Mt,V+1,k+1),j),Bt=wt*B(qt,xt,F(Mt,V+1,k-1),j),Nt=wt*B(kt,xt,F(Mt,V-1,k-1),j)}else if(lt===2){let kt=F(z-1,V,It),qt=F(z+1,V,It),xt=F(z,V-1,It),Vt=F(z,V+1,It);Zt=wt*B(qt,xt,F(z+1,V-1,It),j),Ht=wt*B(qt,Vt,F(z+1,V+1,It),j),Bt=wt*B(kt,Vt,F(z-1,V+1,It),j),Nt=wt*B(kt,xt,F(z-1,V-1,It),j)}else if(lt===3){let kt=F(z-1,V,It),qt=F(z+1,V,It),xt=F(z,V-1,It),Vt=F(z,V+1,It);Zt=wt*B(kt,xt,F(z-1,V-1,It),j),Ht=wt*B(kt,Vt,F(z-1,V+1,It),j),Bt=wt*B(qt,Vt,F(z+1,V+1,It),j),Nt=wt*B(qt,xt,F(z+1,V-1,It),j)}else if(lt===4){let kt=F(z-1,Tt,k),qt=F(z+1,Tt,k),xt=F(z,Tt,k-1),Vt=F(z,Tt,k+1);Zt=wt*B(kt,xt,F(z-1,Tt,k-1),j),Ht=wt*B(kt,Vt,F(z-1,Tt,k+1),j),Bt=wt*B(qt,Vt,F(z+1,Tt,k+1),j),Nt=wt*B(qt,xt,F(z+1,Tt,k-1),j)}else{let kt=F(z-1,Tt,k),qt=F(z+1,Tt,k),xt=F(z,Tt,k-1),Vt=F(z,Tt,k+1);Zt=wt*B(kt,xt,F(z-1,Tt,k-1),j),Ht=wt*B(qt,xt,F(z+1,Tt,k-1),j),Bt=wt*B(qt,Vt,F(z+1,Tt,k+1),j),Nt=wt*B(kt,Vt,F(z-1,Tt,k+1),j)}it.cubeAO(lt,z,V,k,Lt,Zt,Ht,Bt,Nt,t,e)}}}else{if(i===2)for(let U=Math.floor(e/xe);U<=Math.floor((e+L)/xe);U++)for(let W=Math.floor(t/xe);W<=Math.floor((t+L)/xe);W++){let O=this.decorAtCell(W,U);if(!O||O.type!=="rock")continue;let J=O.x-t,Z=O.z-e;J<0||Z<0||J>=L||Z>=L||A.box(J+.5-O.rad,O.y,Z+.5-O.rad,J+.5+O.rad,O.y+O.rad+.6,Z+.5+O.rad,this.st==="arctic"?n.snow:this.st==="desert"?n.desert_stone:this.st==="nether"?n.netherrack:this.st==="deepdark"?n.tuff??n.basalt:this.st==="plains"?n.dry_grass:this.st==="badlands"?n.tc_orange:this.st==="ocean"||this.st==="shore"||this.st==="peaks"?n.stone:n.mossycobble,.85,t,e)}if(this.st==="nether"&&i<=8){let U=n.blackstone??n.basalt,W=(O,J)=>{let Z=this.track.near(O,J,!1),F=vt(Z.d/86,0,1);return Z.h+58-14*F*F};for(let O=1;O<=s;O++)for(let J=1;J<=s;J++){let Z=O*c+J;if(g[Z]>88)continue;let F=(J-1)*i,B=(O-1)*i,q=F+i,tt=B+i,z=t+F,k=e+B,V=W(z,k),$=W(z+i,k),K=W(z+i,k+i),it=W(z,k+i),j=N(z,k,87),lt=j<.004&&g[Z]>24?n.glowstone:j<.78?n.netherrack:U;S.bottomH(F,B,q,tt,V,$,K,it,lt,.8,z,k)}}if(this.isCave&&i<=8){let U=n.deepslate??n.basalt,W=n.tuff??n.stone,O=n.dripstone??n.tc_brown,J=n.sculk??n.dark_prismarine,Z=n.calcite??n.tc_white,F=(B,q)=>{let tt=this.track.near(B,q,!1),z=this.caveProfile(tt.s),k=vt(tt.d/z.halfW,0,1);return tt.h+z.ceilH-16*k*k};for(let B=1;B<=s;B++)for(let q=1;q<=s;q++){let tt=B*c+q;if(g[tt]>52)continue;let z=(q-1)*i,k=(B-1)*i,V=z+i,$=k+i,K=t+z,it=e+k,j=this.track.near(K+i*.5,it+i*.5,!1),lt=this.caveProfile(j.s);if(g[tt]>lt.halfW+4)continue;let Mt=F(K,it),Tt=F(K+i,it),It=F(K+i,it+i),bt=F(K,it+i),Lt=lt.sub,wt=N(K,it,87),Zt;Lt==="ancient_city"||Lt==="ancient_viaducts"?Zt=wt<.22?J:U:Lt==="dripstone_cathedral"||Lt==="lava_dripstone"?Zt=wt<.56?O:wt<.8?W:U:Lt==="amethyst_geode"?Zt=wt<.16?Z:wt<.55?U:W:Zt=wt<.42?n.moss:wt<.72?W:U,S.bottomH(z,k,V,$,Mt,Tt,It,bt,Zt,.78,K,it)}}i>=4&&i<=8&&this._arches&&this._arches.length&&this.emitArchProxies(t,e,L,A);let Q=i>=16?.075:i>=8?.22:1,X=i>=16?2:1;for(let U=Dt;U<=St;U+=X)for(let W=at;W<=ot;W+=X){if(i>=8&&N(W,U,404)>Q)continue;let O=this.treeAtCell(W,U);if(!O||i>=8&&(O.type==="bush"||O.type==="cbush"||O.type==="cactus"||O.type==="glow"||O.type==="deadbush"))continue;let J=i>=16?1.85:i>=8?1.38:1,Z=O.x-t,F=O.z-e;if(Z<0||F<0||Z>=L||F>=L)continue;let B=this.treeProxy(O);if(!B)continue;B.solid||(B.rad*=J);let q=.86+.1*N(W,U,409);if(i>=8)if(B.cone&&i===8){let tt=B.y1-B.y0;A.boxNoBottom(Z+.5-B.rad,O.y+B.y0,F+.5-B.rad,Z+.5+B.rad,O.y+B.y0+tt*.55,F+.5+B.rad,B.tile,q,t,e),A.boxNoBottom(Z+.5-B.rad*.52,O.y+B.y0+tt*.55,F+.5-B.rad*.52,Z+.5+B.rad*.52,O.y+B.y1,F+.5+B.rad*.52,B.tile,q*1.04,t,e)}else A.boxNoBottom(Z+.5-B.rad,O.y+B.y0*.5,F+.5-B.rad,Z+.5+B.rad,O.y+B.y1,F+.5+B.rad,B.tile,q,t,e);else if(B.trunk&&B.y0>0&&A.boxNoBottom(Z+.5-.5,O.y,F,Z+1,O.y+B.y0,F+1,B.trunk,.9,t,e),B.cone){let z=B.y1-B.y0;for(let k=0;k<2;k++){let V=B.rad*(1-k/2)+.5;A.boxNoBottom(Z+.5-V,O.y+B.y0+z*k/2,F+.5-V,Z+.5+V,O.y+B.y0+z*(k+1)/2,F+.5+V,B.tile,q,t,e)}}else A.boxNoBottom(Z+.5-B.rad,O.y+B.y0,F+.5-B.rad,Z+.5+B.rad,O.y+B.y1,F+.5+B.rad,B.tile,q,t,e)}}let zt=Math.max(this.structMaxS,16);if(i<=zt){let Q=i>=4,X=(W,O,J)=>D[W&&O?3:W+O+J],U=i>=2;for(let W of this.structsNear(t,e,t+L,e+L,!Q)){if(W.x<t||W.x>=t+L||W.z<e||W.z>=e+L)continue;if(Q){if(i>=16&&!Zs(W.type))continue;$s(this,W,A,t,e);continue}if(i>this.structMaxS)continue;let O=W.vox;if(!O)continue;let J=n.glow_berries??-1,Z=n.weeping_vines??-1,F=n.chain??-1,B=n.lantern??-1,q=n.sea_pickle??-1,tt=n.bubbles??-1,z=V=>V===n.glass||V===n.vine||V===J||V===n.water||V===Z||V===F||V===B||V===q||V===tt,k=(V,$,K)=>{let it=O.get(Xe(V,$,K));return it!==void 0&&!z(it)?1:0};for(let[V,$]of O){let K=(V&255)-128,it=(V>>16)-64,j=(V>>8&255)-128,lt=W.x+K,Mt=W.z+j,Tt=W.y+it,It=K*1e3+j,bt=W.ground.get(It);if(bt===void 0&&(bt=this.column(lt,Mt).h,W.ground.set(It,bt)),Tt<bt-1.01)continue;let Lt=lt-t,wt=Mt-e,Zt=$===n.vine||$===J||$===Z||$===F||$===B||$===q||$===tt;for(let Ht=0;Ht<6;Ht++){let Bt=K+(Ht===0?1:Ht===1?-1:0),Nt=it+(Ht===4?1:Ht===5?-1:0),kt=j+(Ht===2?1:Ht===3?-1:0),qt=O.get(Xe(Bt,Nt,kt));if(qt!==void 0&&!z(qt)&&!Zt||qt!==void 0&&Zt&&qt===$)continue;let xt=ft[Ht];if(U){A.cubeAO(Ht,Lt,Tt,wt,$,xt,xt,xt,xt,t,e);continue}let Vt,Qt,Ot,Gt;if(Ht===0){let At=k(Bt,it-1,j),Ft=k(Bt,it+1,j),Wt=k(Bt,it,j-1),$t=k(Bt,it,j+1);Vt=xt*X(At,Wt,k(Bt,it-1,j-1)),Qt=xt*X(Ft,Wt,k(Bt,it+1,j-1)),Ot=xt*X(Ft,$t,k(Bt,it+1,j+1)),Gt=xt*X(At,$t,k(Bt,it-1,j+1))}else if(Ht===1){let At=k(Bt,it-1,j),Ft=k(Bt,it+1,j),Wt=k(Bt,it,j-1),$t=k(Bt,it,j+1);Vt=xt*X(At,$t,k(Bt,it-1,j+1)),Qt=xt*X(Ft,$t,k(Bt,it+1,j+1)),Ot=xt*X(Ft,Wt,k(Bt,it+1,j-1)),Gt=xt*X(At,Wt,k(Bt,it-1,j-1))}else if(Ht===2){let At=k(K-1,it,kt),Ft=k(K+1,it,kt),Wt=k(K,it-1,kt),$t=k(K,it+1,kt);Vt=xt*X(Ft,Wt,k(K+1,it-1,kt)),Qt=xt*X(Ft,$t,k(K+1,it+1,kt)),Ot=xt*X(At,$t,k(K-1,it+1,kt)),Gt=xt*X(At,Wt,k(K-1,it-1,kt))}else if(Ht===3){let At=k(K-1,it,kt),Ft=k(K+1,it,kt),Wt=k(K,it-1,kt),$t=k(K,it+1,kt);Vt=xt*X(At,Wt,k(K-1,it-1,kt)),Qt=xt*X(At,$t,k(K-1,it+1,kt)),Ot=xt*X(Ft,$t,k(K+1,it+1,kt)),Gt=xt*X(Ft,Wt,k(K+1,it-1,kt))}else if(Ht===4){let At=k(K-1,Nt,j),Ft=k(K+1,Nt,j),Wt=k(K,Nt,j-1),$t=k(K,Nt,j+1);Vt=xt*X(At,Wt,k(K-1,Nt,j-1)),Qt=xt*X(At,$t,k(K-1,Nt,j+1)),Ot=xt*X(Ft,$t,k(K+1,Nt,j+1)),Gt=xt*X(Ft,Wt,k(K+1,Nt,j-1))}else{let At=k(K-1,Nt,j),Ft=k(K+1,Nt,j),Wt=k(K,Nt,j-1),$t=k(K,Nt,j+1);Vt=xt*X(At,Wt,k(K-1,Nt,j-1)),Qt=xt*X(Ft,Wt,k(K+1,Nt,j-1)),Ot=xt*X(Ft,$t,k(K+1,Nt,j+1)),Gt=xt*X(At,$t,k(K-1,Nt,j+1))}A.cubeAO(Ht,Lt,Tt,wt,$,Vt,Qt,Ot,Gt,t,e)}}}}let Pt=[],Ut=(Q,X,U)=>{Q.count&&Pt.push({kind:X,cast:U,a:Q.arrays()})};return Ut(A,"solid",i<=2),Ut(S,"solid",!1),Ut(E,"plant",!1),Ut(P,"water",!1),Ut(Y,"lava",!1),Pt}plantFor(t,e,i,n=0){let s=this.floraDensity;if(s<=0)return-1;let c=N(t,e,31);if(s<1&&N(t,e,37)>s)return-1;let u=this.A,p=this.st,l=this.noise3.n2(t/18,e/18);if(p==="taiga"&&(i===u.grass||i===u.coniferous_litter)){if(i===u.coniferous_litter&&c<.3)return c<.22?u.p_fern:u.p_mushroom;if(c<.28+.18*l)return c<.12?u.p_fern:c<.22?u.p_grass:u.p_grass2;if(l>.2&&c<.5)return[u.p_rose,u.p_dandelion,u.p_tulip,u.p_viola][Math.floor(c*1e3)&3]}else if(p==="jungle"&&(i===u.litter||i===u.grass)){if(l>.3&&c<.15)return-2;if(c<.36)return c<.19?u.p_junglegrass:u.p_fern;if(l<-.25&&c<.44)return[u.p_rose,u.p_tulip,u.p_viola,u.p_grass2][Math.floor(c*1e3)&3];if(c<.4)return u.p_grass2}else if(p==="desert"){if(i===u.grass&&c<.34)return c<.22?u.p_grass2:[u.p_dandelion,u.p_tulip][Math.floor(c*1e3)&1];if(c<.022)return u.p_dry_shrub;if(c<.036)return u.p_dry_grass}else if(p==="nether"){if((i===u.crimson_nylium||i===u.warped_nylium)&&c<.11||c<.016)return u.p_mushroom}else if(p==="plains"&&i===u.grass){if(l>.12&&c<.46)return c<.3?u.p_dandelion:u.p_grass2;if(c<.3)return c<.17?u.p_grass:u.p_grass2;if(l<-.22&&c<.52)return[u.p_rose,u.p_tulip,u.p_viola,u.p_dandelion][Math.floor(c*1e3)&3]}else if(p==="shore"){if(n<this.water-.5)return i===u.sand&&c<.18?u.p_seagrass:i!==u.sand&&i!==u.gravel&&c<.18?c<.09?u.p_coral_a:u.p_coral_b:i===u.gravel&&l>.18&&c<.07&&n<this.water-6?-3:-1;if(i===u.grass){if(c<.24)return c<.13?u.p_grass:c<.2?u.p_grass2:u.p_fern;if(l>.14&&c<.4)return[u.p_rose,u.p_dandelion,u.p_tulip,u.p_viola][Math.floor(c*1e3)&3]}}else if(p==="ocean"){if(i===u.sand||i===u.silver_sand){if(l>.04&&c<.2)return-3;if(u.sea_pickle!=null&&c<.065)return u.sea_pickle;if(c<.38)return u.p_seagrass}else if(i===u.gravel||i===u.stone){if(c<.16)return-3;if(c<.28)return u.p_seagrass}else if(i!==u.clay&&i!==u.magma&&i!==u.obsidian){if(u.sea_pickle!=null&&c<.1)return u.sea_pickle;if(c<.4)return c<.22?u.p_coral_a:u.p_coral_b}}else if(p==="darkforest"){if(i===u.grass&&c<.36)return c<.16?u.p_grass:c<.3?u.p_fern:[u.p_viola,u.p_rose][Math.floor(c*1e3)&1];if(i===u.coniferous_litter&&c<.16)return c<.11?u.p_mushroom:u.p_fern;if(i===u.moss&&c<.24)return c<.18?u.p_fern:u.p_mushroom}else if(p==="cherry"&&i===u.grass){if(c<.54+.24*Math.max(0,l))return c<.42?u.p_petals:u.p_grass;if(l<-.26&&c<.56)return c<.53?u.p_grass2:u.p_tulip}else if(p==="meadow"&&i===u.grass){if(c<.24)return c<.13?u.p_grass2:u.p_grass;if(c<.36+.34*(.5+.5*l))return[u.p_rose,u.p_dandelion,u.p_tulip,u.p_viola][Math.floor(c*1e3)&3]}else if(p==="peaks"){if(i===u.grass&&c<.28)return c<.1?[u.p_viola,u.p_dandelion][Math.floor(c*1e3)&1]:u.p_grass;if(i===u.stone&&c<.018)return u.p_dry_shrub}else if(p==="badlands"){if(i===u.red_sand&&c<.022)return c<.014?u.p_dry_shrub:u.p_dry_grass;if((i===u.grass||i===u.dry_dirt)&&c<.32)return c<.26?u.p_dry_grass:u.p_dry_shrub}else if(p==="arctic"&&i===u.snow){if(c<.014)return u.p_dry_shrub}else if(p==="deepdark"){if(i===u.dripstone&&u.pointed_dripstone_up!=null&&c<.26||i===u.tuff&&u.pointed_dripstone_up!=null&&l>.05&&c<.16)return u.pointed_dripstone_up;if((i===u.amethyst||i===u.calcite)&&u.amethyst_cluster!=null&&c<.32)return u.amethyst_cluster;if(i===u.moss&&c<.34)return c<.15?u.p_fern:c<.26?u.p_grass:u.p_petals;if((i===u.sculk||i===u.dark_prismarine)&&c<.05)return u.p_mushroom}return-1}setQuality(t,e=!1){let i={low:{voxTreeMaxS:1,floraDensity:.45,aoStrength:.85,structMaxS:4,uploadBudgetMs:1,maxUploadsPerFrame:2},medium:{voxTreeMaxS:2,floraDensity:.75,aoStrength:1,structMaxS:8,uploadBudgetMs:1.2,maxUploadsPerFrame:3},high:{voxTreeMaxS:2,floraDensity:1,aoStrength:1,structMaxS:8,uploadBudgetMs:1.4,maxUploadsPerFrame:3},ultra:{voxTreeMaxS:2,floraDensity:1.2,aoStrength:1.08,structMaxS:8,uploadBudgetMs:1.8,maxUploadsPerFrame:4}},n=typeof t=="string"?i[t]||i.high:t||{};n.quality&&i[n.quality]&&Object.assign(n,i[n.quality]),n.voxTreeMaxS!=null&&(this.voxTreeMaxS=n.voxTreeMaxS),n.floraDensity!=null&&(this.floraDensity=n.floraDensity),n.aoStrength!=null&&(this.aoStrength=n.aoStrength),n.structMaxS!=null&&(this.structMaxS=n.structMaxS),n.uploadBudgetMs!=null&&(this.uploadBudgetMs=n.uploadBudgetMs),n.maxUploadsPerFrame!=null&&(this.maxUploadsPerFrame=n.maxUploadsPerFrame),this.pool&&this.pool.ok&&this.pool.setOptions({voxTreeMaxS:this.voxTreeMaxS,floraDensity:this.floraDensity,aoStrength:this.aoStrength,structMaxS:this.structMaxS}),e&&this.rebuildTiles()}rebuildTiles(){for(let t of this.tiles.values())this.disposeTile(t);this.tiles.clear(),this.inflight.clear(),this._uploadQueue.length=0,this._lastUpdateX=1e9,this._lastUpdateZ=1e9,this._lastPending=1}dispose(){this._preloadCb=null,this._uploadQueue.length=0;for(let t of this.tiles.values())this.disposeTile(t);if(this.tiles.clear(),this.backdropMesh&&(this.group.remove(this.backdropMesh),this.backdropMesh=null),this._roadMeshes){for(let t of this._roadMeshes)this.group.remove(t);this._roadMeshes.length=0}if(this._roadDisposables){for(let t of this._roadDisposables)t&&typeof t.dispose=="function"&&t.dispose();this._roadDisposables.length=0}}},Ue=class M{constructor(t=2048,e=!0){this._cap=t,this.p=new Float32Array(t*3),this.nm=new Int8Array(t*3),this.uv=new Float32Array(t*2),this.tl=new Uint8Array(t),this.c=new Uint8Array(t*3),this.ix=new Uint32Array((t>>2)*6),this.vCount=0,this.iCount=0,this.count=0,this.mnx=1e9,this.mny=1e9,this.mnz=1e9,this.mxx=-1e9,this.mxy=-1e9,this.mxz=-1e9,this.coolAO=e}reset(t=this.coolAO){this.vCount=0,this.iCount=0,this.count=0,this.mnx=1e9,this.mny=1e9,this.mnz=1e9,this.mxx=-1e9,this.mxy=-1e9,this.mxz=-1e9,this.coolAO=t}_grow(t,e){if(t>this._cap){let i=this._cap;for(;i<t;)i<<=1;let n=new Float32Array(i*3);n.set(this.p),this.p=n;let s=new Int8Array(i*3);s.set(this.nm),this.nm=s;let c=new Float32Array(i*2);c.set(this.uv),this.uv=c;let u=new Uint8Array(i);u.set(this.tl),this.tl=u;let p=new Uint8Array(i*3);p.set(this.c),this.c=p,this._cap=i}if(e>this.ix.length){let i=this.ix.length||3072;for(;i<e;)i<<=1;let n=new Uint32Array(i);n.set(this.ix),this.ix=n}}_v(t,e,i,n,s,c,u,p,l,h){let o=this.vCount++,r=o*3,a=o*2;this.p[r]=t,this.p[r+1]=e,this.p[r+2]=i,this.nm[r]=Math.round(n*127),this.nm[r+1]=Math.round(s*127),this.nm[r+2]=Math.round(c*127),this.uv[a]=u,this.uv[a+1]=p,this.tl[o]=l;let f=h>1?1:h<0?0:h;if(this.coolAO&&f<.92){let d=(.92-f)*.11;this.c[r]=f*(1-d*.65)*255+.5|0,this.c[r+1]=f*(1-d*.22)*255+.5|0,this.c[r+2]=Math.min(1,f*(1+d*.55))*255+.5|0}else{let d=f*255+.5|0;this.c[r]=d,this.c[r+1]=d,this.c[r+2]=d}t<this.mnx&&(this.mnx=t),t>this.mxx&&(this.mxx=t),e<this.mny&&(this.mny=e),e>this.mxy&&(this.mxy=e),i<this.mnz&&(this.mnz=i),i>this.mxz&&(this.mxz=i)}_q(t){let e=this.count*4,i=this.iCount,n=this.ix;t?(n[i]=e+1,n[i+1]=e+2,n[i+2]=e+3,n[i+3]=e+1,n[i+4]=e+3,n[i+5]=e):(n[i]=e,n[i+1]=e+1,n[i+2]=e+2,n[i+3]=e,n[i+4]=e+2,n[i+5]=e+3),this.iCount=i+6,this.count++}top(t,e,i,n,s,c,u,p,l,h,o,r){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let a=i-t,f=n-e;this._v(t,s,e,0,1,0,o,r,c,u),this._v(t,s,n,0,1,0,o,r+f,c,h),this._v(i,s,n,0,1,0,o+a,r+f,c,l),this._v(i,s,e,0,1,0,o+a,r,c,p),this._q(u+l<h+p)}flat(t,e,i,n,s,c=1,u=0){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,s,e,0,1,0,c,u,0,1),this._v(t,s,n,0,1,0,c,u,0,1),this._v(i,s,n,0,1,0,c,u,0,1),this._v(i,s,e,0,1,0,c,u,0,1),this._q(!1)}waterQuad(t,e,i,n,s,c,u,p,l,h,o,r,a){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,s,e,0,1,0,c,u,0,1),this._v(t,s,n,0,1,0,r,a,0,1),this._v(i,s,n,0,1,0,h,o,0,1),this._v(i,s,e,0,1,0,p,l,0,1),this._q(!1)}topH(t,e,i,n,s,c,u,p,l,h,o){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let r=i-t,a=n-e,f=(s+p-(c+u))/(2*r),d=(s+c-(p+u))/(2*a),m=Math.hypot(f,1,d),g=f/m,_=1/m,v=d/m;this._v(t,s,e,g,_,v,h,o,l,1),this._v(t,p,n,g,_,v,h,o+a,l,1),this._v(i,u,n,g,_,v,h+r,o+a,l,1),this._v(i,c,e,g,_,v,h+r,o,l,1),this._q(!1)}side(t,e,i,n,s,c,u,p,l,h,o,r=l,a=1,f=1,d=l){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),t===0?(this._v(n,c,i,1,0,0,o,c,p,r),this._v(n,u,i,1,0,0,o,u,p,a),this._v(n,u,s,1,0,0,o+(s-i),u,p,f),this._v(n,c,s,1,0,0,o+(s-i),c,p,d)):t===1?(this._v(e,c,s,-1,0,0,o+(s-i),c,p,r),this._v(e,u,s,-1,0,0,o+(s-i),u,p,a),this._v(e,u,i,-1,0,0,o,u,p,f),this._v(e,c,i,-1,0,0,o,c,p,d)):t===2?(this._v(n,c,s,0,0,1,h+(n-e),c,p,r),this._v(n,u,s,0,0,1,h+(n-e),u,p,a),this._v(e,u,s,0,0,1,h,u,p,f),this._v(e,c,s,0,0,1,h,c,p,d)):(this._v(e,c,i,0,0,-1,h,c,p,r),this._v(e,u,i,0,0,-1,h,u,p,a),this._v(n,u,i,0,0,-1,h+(n-e),u,p,f),this._v(n,c,i,0,0,-1,h+(n-e),c,p,d)),this._q(r+f<a+d)}cube(t,e,i,n,s,c,u,p){let l=e,h=e+1,o=n,r=n+1,a=i,f=i+1,d=u+e,m=p+n;t<4?this.side(t,l,o,h,r,a,f,s,c,d,m,c,c,c,c):t===4?this.top(l,o,h,r,f,s,c,c,c,c,d,m):this.bottom(l,o,h,r,a,s,c*.8,d,m)}cubeAO(t,e,i,n,s,c,u,p,l,h,o){let r=e,a=e+1,f=n,d=n+1,m=i,g=i+1,_=h+e,v=o+n;t<4?this.side(t,r,f,a,d,m,g,s,c,_,v,c,u,p,l):t===4?this.top(r,f,a,d,g,s,c,l,p,u,_,v):this.bottom(r,f,a,d,m,s,c,_,v,c,u,p,l)}bottom(t,e,i,n,s,c,u,p,l,h=u,o=u,r=u,a=u){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,s,e,0,-1,0,p,l,c,h),this._v(i,s,e,0,-1,0,p+(i-t),l,c,o),this._v(i,s,n,0,-1,0,p+(i-t),l+(n-e),c,r),this._v(t,s,n,0,-1,0,p,l+(n-e),c,a),this._q(h+r<o+a)}bottomH(t,e,i,n,s,c,u,p,l,h,o,r){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let a=i-t,f=n-e;this._v(t,s,e,0,-1,0,o,r,l,h),this._v(i,c,e,0,-1,0,o+a,r,l,h),this._v(i,u,n,0,-1,0,o+a,r+f,l,h),this._v(t,p,n,0,-1,0,o,r+f,l,h),this._q(!1)}box(t,e,i,n,s,c,u,p,l,h){let o=l+t,r=h+i;this.top(t,i,n,c,s,u,p,p,p,p,o,r),this.bottom(t,i,n,c,e,u,p*.72,o,r);for(let a=0;a<4;a++){let f=a<2?p*.87:p*.92;this.side(a,t,i,n,c,e,s,u,f*.9,o,r,f*.9,f,f,f*.9)}}boxNoBottom(t,e,i,n,s,c,u,p,l,h){let o=l+t,r=h+i;this.top(t,i,n,c,s,u,p,p,p,p,o,r);for(let a=0;a<4;a++){let f=a<2?p*.87:p*.92;this.side(a,t,i,n,c,e,s,u,f*.9,o,r,f*.9,f,f,f*.9)}}cross(t,e,i,n,s){this.crossScaled(t,e,i,n,s,.45,1,.82,1)}crossScaled(t,e,i,n,s,c=.45,u=1,p=.84,l=1){(this.vCount+8>this._cap||this.iCount+12>this.ix.length)&&this._grow(this.vCount+8,this.iCount+12);let h=s*Math.PI,o=Math.cos(h)*c,r=Math.sin(h)*c;this._v(t-o,e,i-r,0,1,0,0,0,n,p),this._v(t-o,e+u,i-r,0,1,0,0,.999,n,l),this._v(t+o,e+u,i+r,0,1,0,.999,.999,n,l),this._v(t+o,e,i+r,0,1,0,.999,0,n,p),this._q(!1),this._v(t+r,e,i-o,0,1,0,0,0,n,p),this._v(t+r,e+u,i-o,0,1,0,0,.999,n,l),this._v(t-r,e+u,i+o,0,1,0,.999,.999,n,l),this._v(t-r,e,i+o,0,1,0,.999,0,n,p),this._q(!1)}arrays(){let t=this.vCount,e=this.iCount,i=t>65535?this.ix.slice(0,e):new Uint16Array(this.ix.subarray(0,e));return{p:this.p.slice(0,t*3),nm:this.nm.slice(0,t*3),uv:this.uv.slice(0,t*2),tl:this.tl.slice(0,t),c:this.c.slice(0,t*3),ix:i,bs:[(this.mnx+this.mxx)*.5,(this.mny+this.mxy)*.5,(this.mnz+this.mxz)*.5,.5*Math.hypot(this.mxx-this.mnx,this.mxy-this.mny,this.mxz-this.mnz)]}}static toGeometry(t){let e=new me;return e.setAttribute("position",new Jt(t.p,3)),e.setAttribute("normal",new Jt(t.nm,3,!0)),e.setAttribute("uv",new Jt(t.uv,2)),e.setAttribute("tl",new Jt(t.tl,1,!1)),e.setAttribute("color",new Jt(t.c,3,!0)),e.setIndex(new Jt(t.ix,1)),e.boundingSphere=new cn(new G(t.bs[0],t.bs[1],t.bs[2]),t.bs[3]),e}build(){return M.toGeometry(this.arrays())}};var Ee=null,Qn=0,ti=[];function js(M,t){!M||!t||(typeof M.setQuality=="function"?(t.quality&&M.setQuality(t.quality),(t.floraDensity!=null||t.aoStrength!=null||t.structMaxS!=null||t.voxTreeMaxS!=null)&&M.setQuality(t)):t.voxTreeMaxS!=null&&(M.voxTreeMaxS=t.voxTreeMaxS))}self.onmessage=M=>{let t=M.data;try{if(t.type==="init"){Qn=t.gen,Ee&&typeof Ee.dispose=="function"&&Ee.dispose(),Ee=new jn(t.biome,t.track,t.A,{}),js(Ee,t.opts);return}if(t.type==="opts"){t.gen===Qn&&Ee&&js(Ee,t.opts);return}if(t.type==="job"){if(t.gen!==Qn||!Ee){self.postMessage({type:"tile",gen:t.gen,key:t.key,ox:t.ox,oz:t.oz,S:t.S,parts:[]});return}let e=Ee.buildTileData(t.ox,t.oz,t.S);ti.length=0;for(let i=0;i<e.length;i++){let n=e[i].a;ti.push(n.p.buffer,n.nm.buffer,n.uv.buffer,n.tl.buffer,n.c.buffer,n.ix.buffer)}self.postMessage({type:"tile",gen:Qn,key:t.key,ox:t.ox,oz:t.oz,S:t.S,parts:e},ti),ti.length=0}}catch(e){self.postMessage({type:"error",msg:String(e&&e.stack||e)})}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
