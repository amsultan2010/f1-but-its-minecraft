(()=>{var Ds="169";var xn=0,Us=1,Vi=2;var Ki=1;var ji=100;var Qi=204,ts=205;var es=0,ns=1,is=2,Xn=3,ss=4,rs=5,as=6,os=7,Ns=0;var Fs=300;var qn=1e3,rn=1001,ls=1002,Bs=1003;var Os=1006;var Gi=1008;var zs=1009;var tr=1015;var Hs=1023;var Yn=2300,Si=2301,ni=2302,cs=2400,hs=2401,us=2402;var Vs=0;var Wi="",_e="srgb",Xi="srgb-linear",er="display-p3",Gs="display-p3-linear",Ti="linear",fs="srgb",ds="rec709",ps="p3";var qe=7680;var ms=519;var gs=35044;var An=2e3,_s=2001,on=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _l=Math.PI/180,vl=180/Math.PI;function Sn(){let y=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jt[y&255]+jt[y>>8&255]+jt[y>>16&255]+jt[y>>24&255]+"-"+jt[t&255]+jt[t>>8&255]+"-"+jt[t>>16&15|64]+jt[t>>24&255]+"-"+jt[e&63|128]+jt[e>>8&255]+"-"+jt[e>>16&255]+jt[e>>24&255]+jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]).toLowerCase()}function se(y,t,e){return Math.max(t,Math.min(e,y))}function nr(y,t){return(y%t+t)%t}function ii(y,t,e){return(1-e)*y+e*t}function dn(y,t){switch(t.constructor){case Float32Array:return y;case Uint32Array:return y/4294967295;case Uint16Array:return y/65535;case Uint8Array:return y/255;case Int32Array:return Math.max(y/2147483647,-1);case Int16Array:return Math.max(y/32767,-1);case Int8Array:return Math.max(y/127,-1);default:throw new Error("Invalid component type.")}}function ne(y,t){switch(t.constructor){case Float32Array:return y;case Uint32Array:return Math.round(y*4294967295);case Uint16Array:return Math.round(y*65535);case Uint8Array:return Math.round(y*255);case Int32Array:return Math.round(y*2147483647);case Int16Array:return Math.round(y*32767);case Int8Array:return Math.round(y*127);default:throw new Error("Invalid component type.")}}var $t=class y{constructor(t=0,e=0){y.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wt=class y{constructor(t,e,i,n,s,o,l,d,h){y.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,l,d,h)}set(t,e,i,n,s,o,l,d,h){let a=this.elements;return a[0]=t,a[1]=n,a[2]=l,a[3]=e,a[4]=s,a[5]=d,a[6]=i,a[7]=o,a[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],l=i[3],d=i[6],h=i[1],a=i[4],r=i[7],c=i[2],u=i[5],f=i[8],p=n[0],m=n[3],g=n[6],_=n[1],v=n[4],x=n[7],b=n[2],M=n[5],A=n[8];return s[0]=o*p+l*_+d*b,s[3]=o*m+l*v+d*M,s[6]=o*g+l*x+d*A,s[1]=h*p+a*_+r*b,s[4]=h*m+a*v+r*M,s[7]=h*g+a*x+r*A,s[2]=c*p+u*_+f*b,s[5]=c*m+u*v+f*M,s[8]=c*g+u*x+f*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],l=t[5],d=t[6],h=t[7],a=t[8];return e*o*a-e*l*h-i*s*a+i*l*d+n*s*h-n*o*d}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],l=t[5],d=t[6],h=t[7],a=t[8],r=a*o-l*h,c=l*d-a*s,u=h*s-o*d,f=e*r+i*c+n*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/f;return t[0]=r*p,t[1]=(n*h-a*i)*p,t[2]=(l*i-n*o)*p,t[3]=c*p,t[4]=(a*e-n*d)*p,t[5]=(n*s-l*e)*p,t[6]=u*p,t[7]=(i*d-h*e)*p,t[8]=(o*e-i*s)*p,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,l){let d=Math.cos(s),h=Math.sin(s);return this.set(i*d,i*h,-i*(d*o+h*l)+o+t,-n*h,n*d,-n*(-h*o+d*l)+l+e,0,0,1),this}scale(t,e){return this.premultiply(si.makeScale(t,e)),this}rotate(t){return this.premultiply(si.makeRotation(-t)),this}translate(t,e){return this.premultiply(si.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},si=new wt;function ir(y){for(let t=y.length-1;t>=0;--t)if(y[t]>=65535)return!0;return!1}function vs(y){return document.createElementNS("http://www.w3.org/1999/xhtml",y)}var xs=new wt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ys=new wt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),pn={[Xi]:{transfer:Ti,primaries:ds,luminanceCoefficients:[.2126,.7152,.0722],toReference:y=>y,fromReference:y=>y},[_e]:{transfer:fs,primaries:ds,luminanceCoefficients:[.2126,.7152,.0722],toReference:y=>y.convertSRGBToLinear(),fromReference:y=>y.convertLinearToSRGB()},[Gs]:{transfer:Ti,primaries:ps,luminanceCoefficients:[.2289,.6917,.0793],toReference:y=>y.applyMatrix3(ys),fromReference:y=>y.applyMatrix3(xs)},[er]:{transfer:fs,primaries:ps,luminanceCoefficients:[.2289,.6917,.0793],toReference:y=>y.convertSRGBToLinear().applyMatrix3(ys),fromReference:y=>y.applyMatrix3(xs).convertLinearToSRGB()}},sr=new Set([Xi,Gs]),ue={enabled:!0,_workingColorSpace:Xi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(y){if(!sr.has(y))throw new Error(`Unsupported working color space, "${y}".`);this._workingColorSpace=y},convert:function(y,t,e){if(this.enabled===!1||t===e||!t||!e)return y;let i=pn[t].toReference,n=pn[e].fromReference;return n(i(y))},fromWorkingColorSpace:function(y,t){return this.convert(y,this._workingColorSpace,t)},toWorkingColorSpace:function(y,t){return this.convert(y,t,this._workingColorSpace)},getPrimaries:function(y){return pn[y].primaries},getTransfer:function(y){return y===Wi?Ti:pn[y].transfer},getLuminanceCoefficients:function(y,t=this._workingColorSpace){return y.fromArray(pn[t].luminanceCoefficients)}};function an(y){return y<.04045?y*.0773993808:Math.pow(y*.9478672986+.0521327014,2.4)}function ri(y){return y<.0031308?y*12.92:1.055*Math.pow(y,.41666)-.055}var Ye,Ei=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ye===void 0&&(Ye=vs("canvas")),Ye.width=t.width,Ye.height=t.height;let i=Ye.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ye}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=an(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(an(e[i]/255)*255):e[i]=an(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rr=0,Ai=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=Sn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,l=n.length;o<l;o++)n[o].isDataTexture?s.push(ai(n[o].image)):s.push(ai(n[o]))}else s=ai(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function ai(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap?Ei.getDataURL(y):y.data?{data:Array.from(y.data),width:y.width,height:y.height,type:y.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ar=0,ln=class y extends on{constructor(t=y.DEFAULT_IMAGE,e=y.DEFAULT_MAPPING,i=rn,n=rn,s=Os,o=Gi,l=Hs,d=zs,h=y.DEFAULT_ANISOTROPY,a=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ar++}),this.uuid=Sn(),this.name="",this.source=new Ai(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=d,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=a,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fs)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qn:t.x=t.x-Math.floor(t.x);break;case rn:t.x=t.x<0?0:1;break;case ls:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qn:t.y=t.y-Math.floor(t.y);break;case rn:t.y=t.y<0?0:1;break;case ls:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Fs;ln.DEFAULT_ANISOTROPY=1;var yn=class y{constructor(t=0,e=0,i=0,n=1){y.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,d=t.elements,h=d[0],a=d[4],r=d[8],c=d[1],u=d[5],f=d[9],p=d[2],m=d[6],g=d[10];if(Math.abs(a-c)<.01&&Math.abs(r-p)<.01&&Math.abs(f-m)<.01){if(Math.abs(a+c)<.1&&Math.abs(r+p)<.1&&Math.abs(f+m)<.1&&Math.abs(h+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(h+1)/2,x=(u+1)/2,b=(g+1)/2,M=(a+c)/4,A=(r+p)/4,w=(f+m)/4;return v>x&&v>b?v<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(v),n=M/i,s=A/i):x>b?x<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(x),i=M/n,s=w/n):b<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(b),i=A/s,n=w/s),this.set(i,n,s,e),this}let _=Math.sqrt((m-f)*(m-f)+(r-p)*(r-p)+(c-a)*(c-a));return Math.abs(_)<.001&&(_=1),this.x=(m-f)/_,this.y=(r-p)/_,this.z=(c-a)/_,this.w=Math.acos((h+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};var ke=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,l){let d=i[n+0],h=i[n+1],a=i[n+2],r=i[n+3],c=s[o+0],u=s[o+1],f=s[o+2],p=s[o+3];if(l===0){t[e+0]=d,t[e+1]=h,t[e+2]=a,t[e+3]=r;return}if(l===1){t[e+0]=c,t[e+1]=u,t[e+2]=f,t[e+3]=p;return}if(r!==p||d!==c||h!==u||a!==f){let m=1-l,g=d*c+h*u+a*f+r*p,_=g>=0?1:-1,v=1-g*g;if(v>Number.EPSILON){let b=Math.sqrt(v),M=Math.atan2(b,g*_);m=Math.sin(m*M)/b,l=Math.sin(l*M)/b}let x=l*_;if(d=d*m+c*x,h=h*m+u*x,a=a*m+f*x,r=r*m+p*x,m===1-l){let b=1/Math.sqrt(d*d+h*h+a*a+r*r);d*=b,h*=b,a*=b,r*=b}}t[e]=d,t[e+1]=h,t[e+2]=a,t[e+3]=r}static multiplyQuaternionsFlat(t,e,i,n,s,o){let l=i[n],d=i[n+1],h=i[n+2],a=i[n+3],r=s[o],c=s[o+1],u=s[o+2],f=s[o+3];return t[e]=l*f+a*r+d*u-h*c,t[e+1]=d*f+a*c+h*r-l*u,t[e+2]=h*f+a*u+l*c-d*r,t[e+3]=a*f-l*r-d*c-h*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,o=t._order,l=Math.cos,d=Math.sin,h=l(i/2),a=l(n/2),r=l(s/2),c=d(i/2),u=d(n/2),f=d(s/2);switch(o){case"XYZ":this._x=c*a*r+h*u*f,this._y=h*u*r-c*a*f,this._z=h*a*f+c*u*r,this._w=h*a*r-c*u*f;break;case"YXZ":this._x=c*a*r+h*u*f,this._y=h*u*r-c*a*f,this._z=h*a*f-c*u*r,this._w=h*a*r+c*u*f;break;case"ZXY":this._x=c*a*r-h*u*f,this._y=h*u*r+c*a*f,this._z=h*a*f+c*u*r,this._w=h*a*r-c*u*f;break;case"ZYX":this._x=c*a*r-h*u*f,this._y=h*u*r+c*a*f,this._z=h*a*f-c*u*r,this._w=h*a*r+c*u*f;break;case"YZX":this._x=c*a*r+h*u*f,this._y=h*u*r+c*a*f,this._z=h*a*f-c*u*r,this._w=h*a*r-c*u*f;break;case"XZY":this._x=c*a*r-h*u*f,this._y=h*u*r-c*a*f,this._z=h*a*f+c*u*r,this._w=h*a*r+c*u*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],l=e[5],d=e[9],h=e[2],a=e[6],r=e[10],c=i+l+r;if(c>0){let u=.5/Math.sqrt(c+1);this._w=.25/u,this._x=(a-d)*u,this._y=(s-h)*u,this._z=(o-n)*u}else if(i>l&&i>r){let u=2*Math.sqrt(1+i-l-r);this._w=(a-d)/u,this._x=.25*u,this._y=(n+o)/u,this._z=(s+h)/u}else if(l>r){let u=2*Math.sqrt(1+l-i-r);this._w=(s-h)/u,this._x=(n+o)/u,this._y=.25*u,this._z=(d+a)/u}else{let u=2*Math.sqrt(1+r-i-l);this._w=(o-n)/u,this._x=(s+h)/u,this._y=(d+a)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,l=e._x,d=e._y,h=e._z,a=e._w;return this._x=i*a+o*l+n*h-s*d,this._y=n*a+o*d+s*l-i*h,this._z=s*a+o*h+i*d-n*l,this._w=o*a-i*l-n*d-s*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,s=this._z,o=this._w,l=o*t._w+i*t._x+n*t._y+s*t._z;if(l<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,l=-l):this.copy(t),l>=1)return this._w=o,this._x=i,this._y=n,this._z=s,this;let d=1-l*l;if(d<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*i+e*this._x,this._y=u*n+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}let h=Math.sqrt(d),a=Math.atan2(h,l),r=Math.sin((1-e)*a)/h,c=Math.sin(e*a)/h;return this._w=o*r+this._w*c,this._x=i*r+this._x*c,this._y=n*r+this._y*c,this._z=s*r+this._z*c,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class y{constructor(t=0,e=0,i=0){y.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bs.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bs.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,l=t.z,d=t.w,h=2*(o*n-l*i),a=2*(l*e-s*n),r=2*(s*i-o*e);return this.x=e+d*h+o*r-l*a,this.y=i+d*a+l*h-s*r,this.z=n+d*r+s*a-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,o=e.x,l=e.y,d=e.z;return this.x=n*d-s*l,this.y=s*o-i*d,this.z=i*l-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return oi.copy(this).projectOnVector(t),this.sub(oi)}reflect(t){return this.sub(oi.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oi=new B,bs=new ke,He=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=fe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,l=s.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,fe):fe.fromBufferAttribute(s,o),fe.applyMatrix4(t.matrixWorld),this.expandByPoint(fe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rn.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Rn.copy(i.boundingBox)),Rn.applyMatrix4(t.matrixWorld),this.union(Rn)}let n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fe),fe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mn),Cn.subVectors(this.max,mn),Ze.subVectors(t.a,mn),$e.subVectors(t.b,mn),Je.subVectors(t.c,mn),Ae.subVectors($e,Ze),Re.subVectors(Je,$e),Ne.subVectors(Ze,Je);let e=[0,-Ae.z,Ae.y,0,-Re.z,Re.y,0,-Ne.z,Ne.y,Ae.z,0,-Ae.x,Re.z,0,-Re.x,Ne.z,0,-Ne.x,-Ae.y,Ae.x,0,-Re.y,Re.x,0,-Ne.y,Ne.x,0];return!li(e,Ze,$e,Je,Cn)||(e=[1,0,0,0,1,0,0,0,1],!li(e,Ze,$e,Je,Cn))?!1:(Pn.crossVectors(Ae,Re),e=[Pn.x,Pn.y,Pn.z],li(e,Ze,$e,Je,Cn))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(be[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),be[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),be[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),be[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),be[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),be[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),be[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),be[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(be),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},be=[new B,new B,new B,new B,new B,new B,new B,new B],fe=new B,Rn=new He,Ze=new B,$e=new B,Je=new B,Ae=new B,Re=new B,Ne=new B,mn=new B,Cn=new B,Pn=new B,Fe=new B;function li(y,t,e,i,n){for(let s=0,o=y.length-3;s<=o;s+=3){Fe.fromArray(y,s);let l=n.x*Math.abs(Fe.x)+n.y*Math.abs(Fe.y)+n.z*Math.abs(Fe.z),d=t.dot(Fe),h=e.dot(Fe),a=i.dot(Fe);if(Math.max(-Math.max(d,h,a),Math.min(d,h,a))>l)return!1}return!0}var or=new He,gn=new B,ci=new B,cn=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):or.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gn.subVectors(t,this.center);let e=gn.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(gn,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ci.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gn.copy(t.center).add(ci)),this.expandByPoint(gn.copy(t.center).sub(ci))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Me=new B,hi=new B,In=new B,Ce=new B,ui=new B,kn=new B,fi=new B,Ri=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Me)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Me.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Me.copy(this.origin).addScaledVector(this.direction,e),Me.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){hi.copy(t).add(e).multiplyScalar(.5),In.copy(e).sub(t).normalize(),Ce.copy(this.origin).sub(hi);let s=t.distanceTo(e)*.5,o=-this.direction.dot(In),l=Ce.dot(this.direction),d=-Ce.dot(In),h=Ce.lengthSq(),a=Math.abs(1-o*o),r,c,u,f;if(a>0)if(r=o*d-l,c=o*l-d,f=s*a,r>=0)if(c>=-f)if(c<=f){let p=1/a;r*=p,c*=p,u=r*(r+o*c+2*l)+c*(o*r+c+2*d)+h}else c=s,r=Math.max(0,-(o*c+l)),u=-r*r+c*(c+2*d)+h;else c=-s,r=Math.max(0,-(o*c+l)),u=-r*r+c*(c+2*d)+h;else c<=-f?(r=Math.max(0,-(-o*s+l)),c=r>0?-s:Math.min(Math.max(-s,-d),s),u=-r*r+c*(c+2*d)+h):c<=f?(r=0,c=Math.min(Math.max(-s,-d),s),u=c*(c+2*d)+h):(r=Math.max(0,-(o*s+l)),c=r>0?s:Math.min(Math.max(-s,-d),s),u=-r*r+c*(c+2*d)+h);else c=o>0?-s:s,r=Math.max(0,-(o*c+l)),u=-r*r+c*(c+2*d)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,r),n&&n.copy(hi).addScaledVector(In,c),u}intersectSphere(t,e){Me.subVectors(t.center,this.origin);let i=Me.dot(this.direction),n=Me.dot(Me)-i*i,s=t.radius*t.radius;if(n>s)return null;let o=Math.sqrt(s-n),l=i-o,d=i+o;return d<0?null:l<0?this.at(d,e):this.at(l,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,l,d,h=1/this.direction.x,a=1/this.direction.y,r=1/this.direction.z,c=this.origin;return h>=0?(i=(t.min.x-c.x)*h,n=(t.max.x-c.x)*h):(i=(t.max.x-c.x)*h,n=(t.min.x-c.x)*h),a>=0?(s=(t.min.y-c.y)*a,o=(t.max.y-c.y)*a):(s=(t.max.y-c.y)*a,o=(t.min.y-c.y)*a),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),r>=0?(l=(t.min.z-c.z)*r,d=(t.max.z-c.z)*r):(l=(t.max.z-c.z)*r,d=(t.min.z-c.z)*r),i>d||l>n)||((l>i||i!==i)&&(i=l),(d<n||n!==n)&&(n=d),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Me)!==null}intersectTriangle(t,e,i,n,s){ui.subVectors(e,t),kn.subVectors(i,t),fi.crossVectors(ui,kn);let o=this.direction.dot(fi),l;if(o>0){if(n)return null;l=1}else if(o<0)l=-1,o=-o;else return null;Ce.subVectors(this.origin,t);let d=l*this.direction.dot(kn.crossVectors(Ce,kn));if(d<0)return null;let h=l*this.direction.dot(ui.cross(Ce));if(h<0||d+h>o)return null;let a=-l*Ce.dot(fi);return a<0?null:this.at(a/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class y{constructor(t,e,i,n,s,o,l,d,h,a,r,c,u,f,p,m){y.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,l,d,h,a,r,c,u,f,p,m)}set(t,e,i,n,s,o,l,d,h,a,r,c,u,f,p,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=s,g[5]=o,g[9]=l,g[13]=d,g[2]=h,g[6]=a,g[10]=r,g[14]=c,g[3]=u,g[7]=f,g[11]=p,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new y().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/Ke.setFromMatrixColumn(t,0).length(),s=1/Ke.setFromMatrixColumn(t,1).length(),o=1/Ke.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),l=Math.sin(i),d=Math.cos(n),h=Math.sin(n),a=Math.cos(s),r=Math.sin(s);if(t.order==="XYZ"){let c=o*a,u=o*r,f=l*a,p=l*r;e[0]=d*a,e[4]=-d*r,e[8]=h,e[1]=u+f*h,e[5]=c-p*h,e[9]=-l*d,e[2]=p-c*h,e[6]=f+u*h,e[10]=o*d}else if(t.order==="YXZ"){let c=d*a,u=d*r,f=h*a,p=h*r;e[0]=c+p*l,e[4]=f*l-u,e[8]=o*h,e[1]=o*r,e[5]=o*a,e[9]=-l,e[2]=u*l-f,e[6]=p+c*l,e[10]=o*d}else if(t.order==="ZXY"){let c=d*a,u=d*r,f=h*a,p=h*r;e[0]=c-p*l,e[4]=-o*r,e[8]=f+u*l,e[1]=u+f*l,e[5]=o*a,e[9]=p-c*l,e[2]=-o*h,e[6]=l,e[10]=o*d}else if(t.order==="ZYX"){let c=o*a,u=o*r,f=l*a,p=l*r;e[0]=d*a,e[4]=f*h-u,e[8]=c*h+p,e[1]=d*r,e[5]=p*h+c,e[9]=u*h-f,e[2]=-h,e[6]=l*d,e[10]=o*d}else if(t.order==="YZX"){let c=o*d,u=o*h,f=l*d,p=l*h;e[0]=d*a,e[4]=p-c*r,e[8]=f*r+u,e[1]=r,e[5]=o*a,e[9]=-l*a,e[2]=-h*a,e[6]=u*r+f,e[10]=c-p*r}else if(t.order==="XZY"){let c=o*d,u=o*h,f=l*d,p=l*h;e[0]=d*a,e[4]=-r,e[8]=h*a,e[1]=c*r+p,e[5]=o*a,e[9]=u*r-f,e[2]=f*r-u,e[6]=l*a,e[10]=p*r+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lr,t,cr)}lookAt(t,e,i){let n=this.elements;return ae.subVectors(t,e),ae.lengthSq()===0&&(ae.z=1),ae.normalize(),Pe.crossVectors(i,ae),Pe.lengthSq()===0&&(Math.abs(i.z)===1?ae.x+=1e-4:ae.z+=1e-4,ae.normalize(),Pe.crossVectors(i,ae)),Pe.normalize(),Ln.crossVectors(ae,Pe),n[0]=Pe.x,n[4]=Ln.x,n[8]=ae.x,n[1]=Pe.y,n[5]=Ln.y,n[9]=ae.y,n[2]=Pe.z,n[6]=Ln.z,n[10]=ae.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],l=i[4],d=i[8],h=i[12],a=i[1],r=i[5],c=i[9],u=i[13],f=i[2],p=i[6],m=i[10],g=i[14],_=i[3],v=i[7],x=i[11],b=i[15],M=n[0],A=n[4],w=n[8],N=n[12],O=n[1],E=n[5],S=n[9],R=n[13],L=n[2],q=n[6],et=n[10],$=n[14],Z=n[3],ht=n[7],lt=n[11],ft=n[15];return s[0]=o*M+l*O+d*L+h*Z,s[4]=o*A+l*E+d*q+h*ht,s[8]=o*w+l*S+d*et+h*lt,s[12]=o*N+l*R+d*$+h*ft,s[1]=a*M+r*O+c*L+u*Z,s[5]=a*A+r*E+c*q+u*ht,s[9]=a*w+r*S+c*et+u*lt,s[13]=a*N+r*R+c*$+u*ft,s[2]=f*M+p*O+m*L+g*Z,s[6]=f*A+p*E+m*q+g*ht,s[10]=f*w+p*S+m*et+g*lt,s[14]=f*N+p*R+m*$+g*ft,s[3]=_*M+v*O+x*L+b*Z,s[7]=_*A+v*E+x*q+b*ht,s[11]=_*w+v*S+x*et+b*lt,s[15]=_*N+v*R+x*$+b*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],l=t[5],d=t[9],h=t[13],a=t[2],r=t[6],c=t[10],u=t[14],f=t[3],p=t[7],m=t[11],g=t[15];return f*(+s*d*r-n*h*r-s*l*c+i*h*c+n*l*u-i*d*u)+p*(+e*d*u-e*h*c+s*o*c-n*o*u+n*h*a-s*d*a)+m*(+e*h*r-e*l*u-s*o*r+i*o*u+s*l*a-i*h*a)+g*(-n*l*a-e*d*r+e*l*c+n*o*r-i*o*c+i*d*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],l=t[5],d=t[6],h=t[7],a=t[8],r=t[9],c=t[10],u=t[11],f=t[12],p=t[13],m=t[14],g=t[15],_=r*m*h-p*c*h+p*d*u-l*m*u-r*d*g+l*c*g,v=f*c*h-a*m*h-f*d*u+o*m*u+a*d*g-o*c*g,x=a*p*h-f*r*h+f*l*u-o*p*u-a*l*g+o*r*g,b=f*r*d-a*p*d-f*l*c+o*p*c+a*l*m-o*r*m,M=e*_+i*v+n*x+s*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return t[0]=_*A,t[1]=(p*c*s-r*m*s-p*n*u+i*m*u+r*n*g-i*c*g)*A,t[2]=(l*m*s-p*d*s+p*n*h-i*m*h-l*n*g+i*d*g)*A,t[3]=(r*d*s-l*c*s-r*n*h+i*c*h+l*n*u-i*d*u)*A,t[4]=v*A,t[5]=(a*m*s-f*c*s+f*n*u-e*m*u-a*n*g+e*c*g)*A,t[6]=(f*d*s-o*m*s-f*n*h+e*m*h+o*n*g-e*d*g)*A,t[7]=(o*c*s-a*d*s+a*n*h-e*c*h-o*n*u+e*d*u)*A,t[8]=x*A,t[9]=(f*r*s-a*p*s-f*i*u+e*p*u+a*i*g-e*r*g)*A,t[10]=(o*p*s-f*l*s+f*i*h-e*p*h-o*i*g+e*l*g)*A,t[11]=(a*l*s-o*r*s-a*i*h+e*r*h+o*i*u-e*l*u)*A,t[12]=b*A,t[13]=(a*p*n-f*r*n+f*i*c-e*p*c-a*i*m+e*r*m)*A,t[14]=(f*l*n-o*p*n-f*i*d+e*p*d+o*i*m-e*l*m)*A,t[15]=(o*r*n-a*l*n+a*i*d-e*r*d-o*i*c+e*l*c)*A,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,l=t.y,d=t.z,h=s*o,a=s*l;return this.set(h*o+i,h*l-n*d,h*d+n*l,0,h*l+n*d,a*l+i,a*d-n*o,0,h*d-n*l,a*d+n*o,s*d*d+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,o=e._y,l=e._z,d=e._w,h=s+s,a=o+o,r=l+l,c=s*h,u=s*a,f=s*r,p=o*a,m=o*r,g=l*r,_=d*h,v=d*a,x=d*r,b=i.x,M=i.y,A=i.z;return n[0]=(1-(p+g))*b,n[1]=(u+x)*b,n[2]=(f-v)*b,n[3]=0,n[4]=(u-x)*M,n[5]=(1-(c+g))*M,n[6]=(m+_)*M,n[7]=0,n[8]=(f+v)*A,n[9]=(m-_)*A,n[10]=(1-(c+p))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,s=Ke.set(n[0],n[1],n[2]).length(),o=Ke.set(n[4],n[5],n[6]).length(),l=Ke.set(n[8],n[9],n[10]).length();this.determinant()<0&&(s=-s),t.x=n[12],t.y=n[13],t.z=n[14],de.copy(this);let h=1/s,a=1/o,r=1/l;return de.elements[0]*=h,de.elements[1]*=h,de.elements[2]*=h,de.elements[4]*=a,de.elements[5]*=a,de.elements[6]*=a,de.elements[8]*=r,de.elements[9]*=r,de.elements[10]*=r,e.setFromRotationMatrix(de),i.x=s,i.y=o,i.z=l,this}makePerspective(t,e,i,n,s,o,l=An){let d=this.elements,h=2*s/(e-t),a=2*s/(i-n),r=(e+t)/(e-t),c=(i+n)/(i-n),u,f;if(l===An)u=-(o+s)/(o-s),f=-2*o*s/(o-s);else if(l===_s)u=-o/(o-s),f=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return d[0]=h,d[4]=0,d[8]=r,d[12]=0,d[1]=0,d[5]=a,d[9]=c,d[13]=0,d[2]=0,d[6]=0,d[10]=u,d[14]=f,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,e,i,n,s,o,l=An){let d=this.elements,h=1/(e-t),a=1/(i-n),r=1/(o-s),c=(e+t)*h,u=(i+n)*a,f,p;if(l===An)f=(o+s)*r,p=-2*r;else if(l===_s)f=s*r,p=-1*r;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return d[0]=2*h,d[4]=0,d[8]=0,d[12]=-c,d[1]=0,d[5]=2*a,d[9]=0,d[13]=-u,d[2]=0,d[6]=0,d[10]=p,d[14]=-f,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ke=new B,de=new ve,lr=new B(0,0,0),cr=new B(1,1,1),Pe=new B,Ln=new B,ae=new B,Ms=new ve,ws=new ke,Ve=class y{constructor(t=0,e=0,i=0,n=y.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],o=n[4],l=n[8],d=n[1],h=n[5],a=n[9],r=n[2],c=n[6],u=n[10];switch(e){case"XYZ":this._y=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-a,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._y=Math.atan2(l,u),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-r,s),this._z=0);break;case"ZXY":this._x=Math.asin(se(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-r,u),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(d,s));break;case"ZYX":this._y=Math.asin(-se(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(c,u),this._z=Math.atan2(d,s)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-a,h),this._y=Math.atan2(-r,s)):(this._x=0,this._y=Math.atan2(l,u));break;case"XZY":this._z=Math.asin(-se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-a,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Ms.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ms,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ws.setFromEuler(this),this.setFromQuaternion(ws,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ve.DEFAULT_ORDER="XYZ";var Ci=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hr=0,Ss=new B,je=new ke,we=new ve,Dn=new B,_n=new B,ur=new B,fr=new ke,Ts=new B(1,0,0),Es=new B(0,1,0),As=new B(0,0,1),Rs={type:"added"},dr={type:"removed"},Qe={type:"childadded",child:null},di={type:"childremoved",child:null},Le=class y extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hr++}),this.uuid=Sn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=y.DEFAULT_UP.clone();let t=new B,e=new Ve,i=new ke,n=new B(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ve},normalMatrix:{value:new wt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=y.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=y.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ci,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return je.setFromAxisAngle(t,e),this.quaternion.multiply(je),this}rotateOnWorldAxis(t,e){return je.setFromAxisAngle(t,e),this.quaternion.premultiply(je),this}rotateX(t){return this.rotateOnAxis(Ts,t)}rotateY(t){return this.rotateOnAxis(Es,t)}rotateZ(t){return this.rotateOnAxis(As,t)}translateOnAxis(t,e){return Ss.copy(t).applyQuaternion(this.quaternion),this.position.add(Ss.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ts,t)}translateY(t){return this.translateOnAxis(Es,t)}translateZ(t){return this.translateOnAxis(As,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(we.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Dn.copy(t):Dn.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),_n.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?we.lookAt(_n,Dn,this.up):we.lookAt(Dn,_n,this.up),this.quaternion.setFromRotationMatrix(we),n&&(we.extractRotation(n.matrixWorld),je.setFromRotationMatrix(we),this.quaternion.premultiply(je.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rs),Qe.child=t,this.dispatchEvent(Qe),Qe.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(dr),di.child=t,this.dispatchEvent(di),di.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),we.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),we.multiply(t.parent.matrixWorld)),t.applyMatrix4(we),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rs),Qe.child=t,this.dispatchEvent(Qe),Qe.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,t,ur),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_n,fr,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function s(l,d){return l[d.uuid]===void 0&&(l[d.uuid]=d.toJSON(t)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let d=l.shapes;if(Array.isArray(d))for(let h=0,a=d.length;h<a;h++){let r=d[h];s(t.shapes,r)}else s(t.shapes,d)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let d=0,h=this.material.length;d<h;d++)l.push(s(t.materials,this.material[d]));n.material=l}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let l=0;l<this.children.length;l++)n.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let l=0;l<this.animations.length;l++){let d=this.animations[l];n.animations.push(s(t.animations,d))}}if(e){let l=o(t.geometries),d=o(t.materials),h=o(t.textures),a=o(t.images),r=o(t.shapes),c=o(t.skeletons),u=o(t.animations),f=o(t.nodes);l.length>0&&(i.geometries=l),d.length>0&&(i.materials=d),h.length>0&&(i.textures=h),a.length>0&&(i.images=a),r.length>0&&(i.shapes=r),c.length>0&&(i.skeletons=c),u.length>0&&(i.animations=u),f.length>0&&(i.nodes=f)}return i.object=n,i;function o(l){let d=[];for(let h in l){let a=l[h];delete a.metadata,d.push(a)}return d}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Le.DEFAULT_UP=new B(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pe=new B,Se=new B,pi=new B,Te=new B,tn=new B,en=new B,Cs=new B,mi=new B,gi=new B,_i=new B,vi=new yn,xi=new yn,yi=new yn,ze=class y{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),pe.subVectors(t,e),n.cross(pe);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){pe.subVectors(n,e),Se.subVectors(i,e),pi.subVectors(t,e);let o=pe.dot(pe),l=pe.dot(Se),d=pe.dot(pi),h=Se.dot(Se),a=Se.dot(pi),r=o*h-l*l;if(r===0)return s.set(0,0,0),null;let c=1/r,u=(h*d-l*a)*c,f=(o*a-l*d)*c;return s.set(1-u-f,f,u)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Te)===null?!1:Te.x>=0&&Te.y>=0&&Te.x+Te.y<=1}static getInterpolation(t,e,i,n,s,o,l,d){return this.getBarycoord(t,e,i,n,Te)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(s,Te.x),d.addScaledVector(o,Te.y),d.addScaledVector(l,Te.z),d)}static getInterpolatedAttribute(t,e,i,n,s,o){return vi.setScalar(0),xi.setScalar(0),yi.setScalar(0),vi.fromBufferAttribute(t,e),xi.fromBufferAttribute(t,i),yi.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(vi,s.x),o.addScaledVector(xi,s.y),o.addScaledVector(yi,s.z),o}static isFrontFacing(t,e,i,n){return pe.subVectors(i,e),Se.subVectors(t,e),pe.cross(Se).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pe.subVectors(this.c,this.b),Se.subVectors(this.a,this.b),pe.cross(Se).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return y.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return y.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return y.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return y.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return y.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,o,l;tn.subVectors(n,i),en.subVectors(s,i),mi.subVectors(t,i);let d=tn.dot(mi),h=en.dot(mi);if(d<=0&&h<=0)return e.copy(i);gi.subVectors(t,n);let a=tn.dot(gi),r=en.dot(gi);if(a>=0&&r<=a)return e.copy(n);let c=d*r-a*h;if(c<=0&&d>=0&&a<=0)return o=d/(d-a),e.copy(i).addScaledVector(tn,o);_i.subVectors(t,s);let u=tn.dot(_i),f=en.dot(_i);if(f>=0&&u<=f)return e.copy(s);let p=u*h-d*f;if(p<=0&&h>=0&&f<=0)return l=h/(h-f),e.copy(i).addScaledVector(en,l);let m=a*f-u*r;if(m<=0&&r-a>=0&&u-f>=0)return Cs.subVectors(s,n),l=(r-a)/(r-a+(u-f)),e.copy(n).addScaledVector(Cs,l);let g=1/(m+p+c);return o=p*g,l=c*g,e.copy(i).addScaledVector(tn,o).addScaledVector(en,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ws={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ie={h:0,s:0,l:0},Un={h:0,s:0,l:0};function bi(y,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?y+(t-y)*6*e:e<1/2?t:e<2/3?y+(t-y)*6*(2/3-e):y}var yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=ue.workingColorSpace){if(t=nr(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=bi(o,s,t+1/3),this.g=bi(o,s,t),this.b=bi(o,s,t-1/3)}return ue.toWorkingColorSpace(this,n),this}setStyle(t,e=_e){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=n[1],l=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_e){let i=Ws[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=an(t.r),this.g=an(t.g),this.b=an(t.b),this}copyLinearToSRGB(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_e){return ue.fromWorkingColorSpace(Qt.copy(this),t),Math.round(se(Qt.r*255,0,255))*65536+Math.round(se(Qt.g*255,0,255))*256+Math.round(se(Qt.b*255,0,255))}getHexString(t=_e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.fromWorkingColorSpace(Qt.copy(this),e);let i=Qt.r,n=Qt.g,s=Qt.b,o=Math.max(i,n,s),l=Math.min(i,n,s),d,h,a=(l+o)/2;if(l===o)d=0,h=0;else{let r=o-l;switch(h=a<=.5?r/(o+l):r/(2-o-l),o){case i:d=(n-s)/r+(n<s?6:0);break;case n:d=(s-i)/r+2;break;case s:d=(i-n)/r+4;break}d/=6}return t.h=d,t.s=h,t.l=a,t}getRGB(t,e=ue.workingColorSpace){return ue.fromWorkingColorSpace(Qt.copy(this),e),t.r=Qt.r,t.g=Qt.g,t.b=Qt.b,t}getStyle(t=_e){ue.fromWorkingColorSpace(Qt.copy(this),t);let e=Qt.r,i=Qt.g,n=Qt.b;return t!==_e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ie),this.setHSL(Ie.h+t,Ie.s+e,Ie.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ie),t.getHSL(Un);let i=ii(Ie.h,Un.h,e),n=ii(Ie.s,Un.s,e),s=ii(Ie.l,Un.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new yt;yt.NAMES=Ws;var pr=0,bn=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pr++}),this.uuid=Sn(),this.name="",this.type="Material",this.blending=Ki,this.side=xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qi,this.blendDst=ts,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Xn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ms,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qe,this.stencilZFail=qe,this.stencilZPass=qe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(i.blending=this.blending),this.side!==xn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Qi&&(i.blendSrc=this.blendSrc),this.blendDst!==ts&&(i.blendDst=this.blendDst),this.blendEquation!==ji&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xn&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ms&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qe&&(i.stencilFail=this.stencilFail),this.stencilZFail!==qe&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==qe&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let o=[];for(let l in s){let d=s[l];delete d.metadata,o.push(d)}return o}if(e){let s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Mn=class extends bn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Ns,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Zt=new B,Nn=new $t,Yt=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=gs,this.updateRanges=[],this.gpuType=tr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix3(t),this.setXY(e,Nn.x,Nn.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Zt.fromBufferAttribute(this,e),Zt.applyMatrix3(t),this.setXYZ(e,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Zt.fromBufferAttribute(this,e),Zt.applyMatrix4(t),this.setXYZ(e,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Zt.fromBufferAttribute(this,e),Zt.applyNormalMatrix(t),this.setXYZ(e,Zt.x,Zt.y,Zt.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Zt.fromBufferAttribute(this,e),Zt.transformDirection(t),this.setXYZ(e,Zt.x,Zt.y,Zt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=dn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ne(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),n=ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),n=ne(n,this.array),s=ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gs&&(t.usage=this.usage),t}};var Pi=class extends Yt{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ii=class extends Yt{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ee=class extends Yt{constructor(t,e,i){super(new Float32Array(t),e,i)}},mr=0,he=new ve,Mi=new Le,nn=new B,oe=new He,vn=new He,Kt=new B,me=class y extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mr++}),this.uuid=Sn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ir(t)?Ii:Pi)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new wt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return he.makeRotationFromQuaternion(t),this.applyMatrix4(he),this}rotateX(t){return he.makeRotationX(t),this.applyMatrix4(he),this}rotateY(t){return he.makeRotationY(t),this.applyMatrix4(he),this}rotateZ(t){return he.makeRotationZ(t),this.applyMatrix4(he),this}translate(t,e,i){return he.makeTranslation(t,e,i),this.applyMatrix4(he),this}scale(t,e,i){return he.makeScale(t,e,i),this.applyMatrix4(he),this}lookAt(t){return Mi.lookAt(t),Mi.updateMatrix(),this.applyMatrix4(Mi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nn).negate(),this.translate(nn.x,nn.y,nn.z),this}setFromPoints(t){let e=[];for(let i=0,n=t.length;i<n;i++){let s=t[i];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ee(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new He);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];oe.setFromBufferAttribute(s),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,oe.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,oe.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(oe.min),this.boundingBox.expandByPoint(oe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(oe.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let l=e[s];vn.setFromBufferAttribute(l),this.morphTargetsRelative?(Kt.addVectors(oe.min,vn.min),oe.expandByPoint(Kt),Kt.addVectors(oe.max,vn.max),oe.expandByPoint(Kt)):(oe.expandByPoint(vn.min),oe.expandByPoint(vn.max))}oe.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)Kt.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Kt));if(e)for(let s=0,o=e.length;s<o;s++){let l=e[s],d=this.morphTargetsRelative;for(let h=0,a=l.count;h<a;h++)Kt.fromBufferAttribute(l,h),d&&(nn.fromBufferAttribute(t,h),Kt.add(nn)),n=Math.max(n,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),l=[],d=[];for(let w=0;w<i.count;w++)l[w]=new B,d[w]=new B;let h=new B,a=new B,r=new B,c=new $t,u=new $t,f=new $t,p=new B,m=new B;function g(w,N,O){h.fromBufferAttribute(i,w),a.fromBufferAttribute(i,N),r.fromBufferAttribute(i,O),c.fromBufferAttribute(s,w),u.fromBufferAttribute(s,N),f.fromBufferAttribute(s,O),a.sub(h),r.sub(h),u.sub(c),f.sub(c);let E=1/(u.x*f.y-f.x*u.y);isFinite(E)&&(p.copy(a).multiplyScalar(f.y).addScaledVector(r,-u.y).multiplyScalar(E),m.copy(r).multiplyScalar(u.x).addScaledVector(a,-f.x).multiplyScalar(E),l[w].add(p),l[N].add(p),l[O].add(p),d[w].add(m),d[N].add(m),d[O].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let w=0,N=_.length;w<N;++w){let O=_[w],E=O.start,S=O.count;for(let R=E,L=E+S;R<L;R+=3)g(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let v=new B,x=new B,b=new B,M=new B;function A(w){b.fromBufferAttribute(n,w),M.copy(b);let N=l[w];v.copy(N),v.sub(b.multiplyScalar(b.dot(N))).normalize(),x.crossVectors(M,N);let E=x.dot(d[w])<0?-1:1;o.setXYZW(w,v.x,v.y,v.z,E)}for(let w=0,N=_.length;w<N;++w){let O=_[w],E=O.start,S=O.count;for(let R=E,L=E+S;R<L;R+=3)A(t.getX(R+0)),A(t.getX(R+1)),A(t.getX(R+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Yt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let c=0,u=i.count;c<u;c++)i.setXYZ(c,0,0,0);let n=new B,s=new B,o=new B,l=new B,d=new B,h=new B,a=new B,r=new B;if(t)for(let c=0,u=t.count;c<u;c+=3){let f=t.getX(c+0),p=t.getX(c+1),m=t.getX(c+2);n.fromBufferAttribute(e,f),s.fromBufferAttribute(e,p),o.fromBufferAttribute(e,m),a.subVectors(o,s),r.subVectors(n,s),a.cross(r),l.fromBufferAttribute(i,f),d.fromBufferAttribute(i,p),h.fromBufferAttribute(i,m),l.add(a),d.add(a),h.add(a),i.setXYZ(f,l.x,l.y,l.z),i.setXYZ(p,d.x,d.y,d.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let c=0,u=e.count;c<u;c+=3)n.fromBufferAttribute(e,c+0),s.fromBufferAttribute(e,c+1),o.fromBufferAttribute(e,c+2),a.subVectors(o,s),r.subVectors(n,s),a.cross(r),i.setXYZ(c+0,a.x,a.y,a.z),i.setXYZ(c+1,a.x,a.y,a.z),i.setXYZ(c+2,a.x,a.y,a.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Kt.fromBufferAttribute(t,e),Kt.normalize(),t.setXYZ(e,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function t(l,d){let h=l.array,a=l.itemSize,r=l.normalized,c=new h.constructor(d.length*a),u=0,f=0;for(let p=0,m=d.length;p<m;p++){l.isInterleavedBufferAttribute?u=d[p]*l.data.stride+l.offset:u=d[p]*a;for(let g=0;g<a;g++)c[f++]=h[u++]}return new Yt(c,a,r)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new y,i=this.index.array,n=this.attributes;for(let l in n){let d=n[l],h=t(d,i);e.setAttribute(l,h)}let s=this.morphAttributes;for(let l in s){let d=[],h=s[l];for(let a=0,r=h.length;a<r;a++){let c=h[a],u=t(c,i);d.push(u)}e.morphAttributes[l]=d}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,d=o.length;l<d;l++){let h=o[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let d=this.parameters;for(let h in d)d[h]!==void 0&&(t[h]=d[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let d in i){let h=i[d];t.data.attributes[d]=h.toJSON(t.data)}let n={},s=!1;for(let d in this.morphAttributes){let h=this.morphAttributes[d],a=[];for(let r=0,c=h.length;r<c;r++){let u=h[r];a.push(u.toJSON(t.data))}a.length>0&&(n[d]=a,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let h in n){let a=n[h];this.setAttribute(h,a.clone(e))}let s=t.morphAttributes;for(let h in s){let a=[],r=s[h];for(let c=0,u=r.length;c<u;c++)a.push(r[c].clone(e));this.morphAttributes[h]=a}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,a=o.length;h<a;h++){let r=o[h];this.addGroup(r.start,r.count,r.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let d=t.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ps=new ve,Be=new Ri,Fn=new cn,Is=new B,Bn=new B,On=new B,zn=new B,wi=new B,Hn=new B,ks=new B,Vn=new B,xe=class extends Le{constructor(t=new me,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let l=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let l=this.morphTargetInfluences;if(s&&l){Hn.set(0,0,0);for(let d=0,h=s.length;d<h;d++){let a=l[d],r=s[d];a!==0&&(wi.fromBufferAttribute(r,t),o?Hn.addScaledVector(wi,a):Hn.addScaledVector(wi.sub(e),a))}e.add(Hn)}return e}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fn.copy(i.boundingSphere),Fn.applyMatrix4(s),Be.copy(t.ray).recast(t.near),!(Fn.containsPoint(Be.origin)===!1&&(Be.intersectSphere(Fn,Is)===null||Be.origin.distanceToSquared(Is)>(t.far-t.near)**2))&&(Ps.copy(s).invert(),Be.copy(t.ray).applyMatrix4(Ps),!(i.boundingBox!==null&&Be.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Be)))}_computeIntersections(t,e,i){let n,s=this.geometry,o=this.material,l=s.index,d=s.attributes.position,h=s.attributes.uv,a=s.attributes.uv1,r=s.attributes.normal,c=s.groups,u=s.drawRange;if(l!==null)if(Array.isArray(o))for(let f=0,p=c.length;f<p;f++){let m=c[f],g=o[m.materialIndex],_=Math.max(m.start,u.start),v=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let x=_,b=v;x<b;x+=3){let M=l.getX(x),A=l.getX(x+1),w=l.getX(x+2);n=Gn(this,g,t,i,h,a,r,M,A,w),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let f=Math.max(0,u.start),p=Math.min(l.count,u.start+u.count);for(let m=f,g=p;m<g;m+=3){let _=l.getX(m),v=l.getX(m+1),x=l.getX(m+2);n=Gn(this,o,t,i,h,a,r,_,v,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(d!==void 0)if(Array.isArray(o))for(let f=0,p=c.length;f<p;f++){let m=c[f],g=o[m.materialIndex],_=Math.max(m.start,u.start),v=Math.min(d.count,Math.min(m.start+m.count,u.start+u.count));for(let x=_,b=v;x<b;x+=3){let M=x,A=x+1,w=x+2;n=Gn(this,g,t,i,h,a,r,M,A,w),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let f=Math.max(0,u.start),p=Math.min(d.count,u.start+u.count);for(let m=f,g=p;m<g;m+=3){let _=m,v=m+1,x=m+2;n=Gn(this,o,t,i,h,a,r,_,v,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function gr(y,t,e,i,n,s,o,l){let d;if(t.side===Us?d=i.intersectTriangle(o,s,n,!0,l):d=i.intersectTriangle(n,s,o,t.side===xn,l),d===null)return null;Vn.copy(l),Vn.applyMatrix4(y.matrixWorld);let h=e.ray.origin.distanceTo(Vn);return h<e.near||h>e.far?null:{distance:h,point:Vn.clone(),object:y}}function Gn(y,t,e,i,n,s,o,l,d,h){y.getVertexPosition(l,Bn),y.getVertexPosition(d,On),y.getVertexPosition(h,zn);let a=gr(y,t,e,i,Bn,On,zn,ks);if(a){let r=new B;ze.getBarycoord(ks,Bn,On,zn,r),n&&(a.uv=ze.getInterpolatedAttribute(n,l,d,h,r,new $t)),s&&(a.uv1=ze.getInterpolatedAttribute(s,l,d,h,r,new $t)),o&&(a.normal=ze.getInterpolatedAttribute(o,l,d,h,r,new B),a.normal.dot(i.direction)>0&&a.normal.multiplyScalar(-1));let c={a:l,b:d,c:h,normal:new B,materialIndex:0};ze.getNormal(Bn,On,zn,c.normal),a.face=c,a.barycoord=r}return a}function _r(y){let t={};for(let e in y){t[e]={};for(let i in y[e]){let n=y[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function ie(y){let t={};for(let e=0;e<y.length;e++){let i=_r(y[e]);for(let n in i)t[n]=i[n]}return t}var vr=`#ifdef USE_ALPHAHASH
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
#endif`,kr=`#ifdef USE_BUMPMAP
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
#endif`,Ta=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ea=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ka=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,La=`#ifdef USE_MORPHTARGETS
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
#endif`,Da=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ua=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
}`,To=`#if DEPTH_PACKING == 3200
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
}`,Eo=`#define DISTANCE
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
}`,ko=`#include <common>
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
}`,Lo=`uniform vec3 diffuse;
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
}`,Do=`#define LAMBERT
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
}`,Uo=`#define LAMBERT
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
}`,gt={alphahash_fragment:vr,alphahash_pars_fragment:xr,alphamap_fragment:yr,alphamap_pars_fragment:br,alphatest_fragment:Mr,alphatest_pars_fragment:wr,aomap_fragment:Sr,aomap_pars_fragment:Tr,batching_pars_vertex:Er,batching_vertex:Ar,begin_vertex:Rr,beginnormal_vertex:Cr,bsdfs:Pr,iridescence_fragment:Ir,bumpmap_pars_fragment:kr,clipping_planes_fragment:Lr,clipping_planes_pars_fragment:Dr,clipping_planes_pars_vertex:Ur,clipping_planes_vertex:Nr,color_fragment:Fr,color_pars_fragment:Br,color_pars_vertex:Or,color_vertex:zr,common:Hr,cube_uv_reflection_fragment:Vr,defaultnormal_vertex:Gr,displacementmap_pars_vertex:Wr,displacementmap_vertex:Xr,emissivemap_fragment:qr,emissivemap_pars_fragment:Yr,colorspace_fragment:Zr,colorspace_pars_fragment:$r,envmap_fragment:Jr,envmap_common_pars_fragment:Kr,envmap_pars_fragment:jr,envmap_pars_vertex:Qr,envmap_physical_pars_fragment:ha,envmap_vertex:ta,fog_vertex:ea,fog_pars_vertex:na,fog_fragment:ia,fog_pars_fragment:sa,gradientmap_pars_fragment:ra,lightmap_pars_fragment:aa,lights_lambert_fragment:oa,lights_lambert_pars_fragment:la,lights_pars_begin:ca,lights_toon_fragment:ua,lights_toon_pars_fragment:fa,lights_phong_fragment:da,lights_phong_pars_fragment:pa,lights_physical_fragment:ma,lights_physical_pars_fragment:ga,lights_fragment_begin:_a,lights_fragment_maps:va,lights_fragment_end:xa,logdepthbuf_fragment:ya,logdepthbuf_pars_fragment:ba,logdepthbuf_pars_vertex:Ma,logdepthbuf_vertex:wa,map_fragment:Sa,map_pars_fragment:Ta,map_particle_fragment:Ea,map_particle_pars_fragment:Aa,metalnessmap_fragment:Ra,metalnessmap_pars_fragment:Ca,morphinstance_vertex:Pa,morphcolor_vertex:Ia,morphnormal_vertex:ka,morphtarget_pars_vertex:La,morphtarget_vertex:Da,normal_fragment_begin:Ua,normal_fragment_maps:Na,normal_pars_fragment:Fa,normal_pars_vertex:Ba,normal_vertex:Oa,normalmap_pars_fragment:za,clearcoat_normal_fragment_begin:Ha,clearcoat_normal_fragment_maps:Va,clearcoat_pars_fragment:Ga,iridescence_pars_fragment:Wa,opaque_fragment:Xa,packing:qa,premultiplied_alpha_fragment:Ya,project_vertex:Za,dithering_fragment:$a,dithering_pars_fragment:Ja,roughnessmap_fragment:Ka,roughnessmap_pars_fragment:ja,shadowmap_pars_fragment:Qa,shadowmap_pars_vertex:to,shadowmap_vertex:eo,shadowmask_pars_fragment:no,skinbase_vertex:io,skinning_pars_vertex:so,skinning_vertex:ro,skinnormal_vertex:ao,specularmap_fragment:oo,specularmap_pars_fragment:lo,tonemapping_fragment:co,tonemapping_pars_fragment:ho,transmission_fragment:uo,transmission_pars_fragment:fo,uv_pars_fragment:po,uv_pars_vertex:mo,uv_vertex:go,worldpos_vertex:_o,background_vert:vo,background_frag:xo,backgroundCube_vert:yo,backgroundCube_frag:bo,cube_vert:Mo,cube_frag:wo,depth_vert:So,depth_frag:To,distanceRGBA_vert:Eo,distanceRGBA_frag:Ao,equirect_vert:Ro,equirect_frag:Co,linedashed_vert:Po,linedashed_frag:Io,meshbasic_vert:ko,meshbasic_frag:Lo,meshlambert_vert:Do,meshlambert_frag:Uo,meshmatcap_vert:No,meshmatcap_frag:Fo,meshnormal_vert:Bo,meshnormal_frag:Oo,meshphong_vert:zo,meshphong_frag:Ho,meshphysical_vert:Vo,meshphysical_frag:Go,meshtoon_vert:Wo,meshtoon_frag:Xo,points_vert:qo,points_frag:Yo,shadow_vert:Zo,shadow_frag:$o,sprite_vert:Jo,sprite_frag:Ko},st={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new wt}},envmap:{envMap:{value:null},envMapRotation:{value:new wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new wt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0},uvTransform:{value:new wt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new wt},alphaMap:{value:null},alphaMapTransform:{value:new wt},alphaTest:{value:0}}},Ls={basic:{uniforms:ie([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:ie([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new yt(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:ie([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:ie([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:ie([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new yt(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:ie([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:ie([st.points,st.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:ie([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:ie([st.common,st.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:ie([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:ie([st.sprite,st.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new wt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:ie([st.common,st.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:ie([st.lights,st.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Ls.physical={uniforms:ie([Ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new wt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new wt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new wt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new wt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new wt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new wt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var Oe=(1+Math.sqrt(5))/2,sn=1/Oe,xl=[new B(-Oe,sn,0),new B(Oe,sn,0),new B(-sn,0,Oe),new B(sn,0,Oe),new B(0,Oe,-sn),new B(0,Oe,sn),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)];var yl=new Float32Array(16),bl=new Float32Array(9),Ml=new Float32Array(4);var wl={[es]:ns,[is]:as,[ss]:os,[Xn]:rs,[ns]:es,[as]:is,[os]:ss,[rs]:Xn};var wn=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Zn=class extends ln{constructor(t,e,i,n,s,o,l,d,h){super(t,e,i,n,s,o,l,d,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hn=class extends bn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vs,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $n=class extends bn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vs,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Ns,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Wn(y,t,e){return!y||!e&&y.constructor===t?y:typeof t.BYTES_PER_ELEMENT=="number"?new t(y):Array.prototype.slice.call(y)}function jo(y){return ArrayBuffer.isView(y)&&!(y instanceof DataView)}var un=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];t:{e:{let o;n:{i:if(!(t<n)){for(let l=i+2;;){if(n===void 0){if(t<s)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(s=n,n=e[++i],t<n)break e}o=e.length;break n}if(!(t>=s)){let l=e[1];t<l&&(i=2,s=l);for(let d=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===d)break;if(n=s,s=e[--i-1],t>=s)break e}o=i,i=0;break n}break t}for(;i<o;){let l=i+o>>>1;t<e[l]?o=l:i=l+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let o=0;o!==n;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ki=class extends un{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cs,endingEnd:cs}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,o=t+1,l=n[s],d=n[o];if(l===void 0)switch(this.getSettings_().endingStart){case hs:s=t,l=2*e-i;break;case us:s=n.length-2,l=e+n[s]-n[s+1];break;default:s=t,l=i}if(d===void 0)switch(this.getSettings_().endingEnd){case hs:o=t,d=2*i-e;break;case us:o=1,d=i+n[1]-n[0];break;default:o=t-1,d=e}let h=(i-e)*.5,a=this.valueSize;this._weightPrev=h/(e-l),this._weightNext=h/(d-i),this._offsetPrev=s*a,this._offsetNext=o*a}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,d=t*l,h=d-l,a=this._offsetPrev,r=this._offsetNext,c=this._weightPrev,u=this._weightNext,f=(i-e)/(n-e),p=f*f,m=p*f,g=-c*m+2*c*p-c*f,_=(1+c)*m+(-1.5-2*c)*p+(-.5+c)*f+1,v=(-1-u)*m+(1.5+u)*p+.5*f,x=u*m-u*p;for(let b=0;b!==l;++b)s[b]=g*o[a+b]+_*o[h+b]+v*o[d+b]+x*o[r+b];return s}},Li=class extends un{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,d=t*l,h=d-l,a=(i-e)/(n-e),r=1-a;for(let c=0;c!==l;++c)s[c]=o[h+c]*r+o[d+c]*a;return s}},Di=class extends un{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},ge=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Wn(e,this.TimeBufferType),this.values=Wn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Wn(t.times,Array),values:Wn(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Di(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Li(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ki(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Yn:e=this.InterpolantFactoryMethodDiscrete;break;case Si:e=this.InterpolantFactoryMethodLinear;break;case ni:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yn;case this.InterpolantFactoryMethodLinear:return Si;case this.InterpolantFactoryMethodSmooth:return ni}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,s=0,o=n-1;for(;s!==n&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let l=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==s;l++){let d=i[l];if(typeof d=="number"&&isNaN(d)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,d),t=!1;break}if(o!==null&&o>d){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,d,o),t=!1;break}o=d}if(n!==void 0&&jo(n))for(let l=0,d=n.length;l!==d;++l){let h=n[l];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ni,s=t.length-1,o=1;for(let l=1;l<s;++l){let d=!1,h=t[l],a=t[l+1];if(h!==a&&(l!==1||h!==t[0]))if(n)d=!0;else{let r=l*i,c=r-i,u=r+i;for(let f=0;f!==i;++f){let p=e[r+f];if(p!==e[c+f]||p!==e[u+f]){d=!0;break}}}if(d){if(l!==o){t[o]=t[l];let r=l*i,c=o*i;for(let u=0;u!==i;++u)e[c+u]=e[r+u]}++o}}if(s>0){t[o]=t[s];for(let l=s*i,d=o*i,h=0;h!==i;++h)e[d+h]=e[l+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};ge.prototype.TimeBufferType=Float32Array;ge.prototype.ValueBufferType=Float32Array;ge.prototype.DefaultInterpolation=Si;var Ge=class extends ge{constructor(t,e,i){super(t,e,i)}};Ge.prototype.ValueTypeName="bool";Ge.prototype.ValueBufferType=Array;Ge.prototype.DefaultInterpolation=Yn;Ge.prototype.InterpolantFactoryMethodLinear=void 0;Ge.prototype.InterpolantFactoryMethodSmooth=void 0;var Ui=class extends ge{};Ui.prototype.ValueTypeName="color";var Ni=class extends ge{};Ni.prototype.ValueTypeName="number";var Fi=class extends un{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,l=this.valueSize,d=(i-e)/(n-e),h=t*l;for(let a=h+l;h!==a;h+=4)ke.slerpFlat(s,0,o,h-l,o,h,d);return s}},Jn=class extends ge{InterpolantFactoryMethodLinear(t){return new Fi(this.times,this.values,this.getValueSize(),t)}};Jn.prototype.ValueTypeName="quaternion";Jn.prototype.InterpolantFactoryMethodSmooth=void 0;var We=class extends ge{constructor(t,e,i){super(t,e,i)}};We.prototype.ValueTypeName="string";We.prototype.ValueBufferType=Array;We.prototype.DefaultInterpolation=Yn;We.prototype.InterpolantFactoryMethodLinear=void 0;We.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends ge{};Bi.prototype.ValueTypeName="vector";var Oi=class{constructor(t,e,i){let n=this,s=!1,o=0,l=0,d,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(a){l++,s===!1&&n.onStart!==void 0&&n.onStart(a,o,l),s=!0},this.itemEnd=function(a){o++,n.onProgress!==void 0&&n.onProgress(a,o,l),o===l&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(a){n.onError!==void 0&&n.onError(a)},this.resolveURL=function(a){return d?d(a):a},this.setURLModifier=function(a){return d=a,this},this.addHandler=function(a,r){return h.push(a,r),this},this.removeHandler=function(a){let r=h.indexOf(a);return r!==-1&&h.splice(r,2),this},this.getHandler=function(a){for(let r=0,c=h.length;r<c;r+=2){let u=h[r],f=h[r+1];if(u.global&&(u.lastIndex=0),u.test(a))return f}return null}}},Qo=new Oi,zi=class{constructor(t){this.manager=t!==void 0?t:Qo,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};zi.DEFAULT_MATERIAL_NAME="__DEFAULT";var qi="\\[\\]\\.:\\/",tl=new RegExp("["+qi+"]","g"),Yi="[^"+qi+"]",el="[^"+qi.replace("\\.","")+"]",nl=/((?:WC+[\/:])*)/.source.replace("WC",Yi),il=/(WCOD+)?/.source.replace("WCOD",el),sl=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yi),rl=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yi),al=new RegExp("^"+nl+il+sl+rl+"$"),ol=["material","materials","bones","map"],Hi=class{constructor(t,e,i){let n=i||Wt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Wt=class y{constructor(t,e,i){this.path=e,this.parsedPath=i||y.parseTrackName(e),this.node=y.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new y.Composite(t,e,i):new y(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(tl,"")}static parseTrackName(t){let e=al.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);ol.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let l=s[o];if(l.name===e||l.uuid===e)return l;let d=i(l.children);if(d)return d}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=y.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let a=0;a<t.length;a++)if(t[a].name===h){h=a;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[n];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+n+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?l=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}d=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(d=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Wt.Composite=Hi;Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sl=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ds}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ds);var Tl={2026:{mass:800,cgH:.28,frontW:.45,izz:1150,powerICE:4e5,powerERS:35e4,ersFadeFrom:290/3.6,ersFadeTo:345/3.6,rpmIdle:4200,rpmMax:12e3,rpmLimit:12400,rpmLaunch:8500,cyl:6,gearsKmh:[98,132,166,200,236,272,310,352],shiftTime:.035,claZ:4.3,cdaZ:1.26,claX:2.7,cdaX:.82,aeroFront:.4,mu:1.95,brakeTq:9e3,brakeFront:.56,engBrake:.14,turboLag:.06,mode:"active",steerLock:.36,lineGrip:.78},2010:{mass:620,cgH:.28,frontW:.46,izz:1050,powerICE:56e4,powerERS:0,ersFadeFrom:999,ersFadeTo:1e3,rpmIdle:5e3,rpmMax:18e3,rpmLimit:18300,rpmLaunch:11500,cyl:8,gearsKmh:[118,157,194,229,261,291,321],shiftTime:.03,claZ:4.1,cdaZ:1.22,claX:4.1,cdaX:1.22,aeroFront:.41,mu:1.95,brakeTq:9e3,brakeFront:.57,engBrake:.14,turboLag:.02,mode:"none",steerLock:.36,lineGrip:.78},2006:{mass:605,cgH:.29,frontW:.46,izz:1020,powerICE:565e3,powerERS:0,ersFadeFrom:999,ersFadeTo:1e3,rpmIdle:5e3,rpmMax:19e3,rpmLimit:19300,rpmLaunch:12e3,cyl:8,gearsKmh:[116,155,191,226,258,288,318],shiftTime:.035,claZ:3.8,cdaZ:1.2,claX:3.8,cdaX:1.2,aeroFront:.41,mu:1.8,brakeTq:8800,brakeFront:.58,engBrake:.14,turboLag:.02,mode:"none",steerLock:.37,lineGrip:.75}};var qs=22;function ll(y){return function(){y|=0,y=y+1831565813|0;let t=Math.imul(y^y>>>15,1|y);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function U(y,t,e=0){let i=Math.imul(y|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,2147483647);return i=Math.imul(i^i>>>13,1274126177),i^=i>>>16,(i>>>0)/4294967296}var cl=.5*(Math.sqrt(3)-1),Tn=(3-Math.sqrt(3))/6,Zi=new Int8Array([1,-1,1,-1,1,-1,0,0]),$i=new Int8Array([1,1,-1,-1,0,0,1,-1]),fn=class{constructor(t){let e=ll(t*9973+17),i=new Uint8Array(256);for(let n=0;n<256;n++)i[n]=n;for(let n=255;n>0;n--){let s=e()*(n+1)|0,o=i[n];i[n]=i[s],i[s]=o}this.perm=new Uint8Array(512);for(let n=0;n<512;n++)this.perm[n]=i[n&255]}n2(t,e){let i=this.perm,n=(t+e)*cl,s=Math.floor(t+n),o=Math.floor(e+n),l=(s+o)*Tn,d=t-(s-l),h=e-(o-l),a=d>h?1:0,r=d>h?0:1,c=d-a+Tn,u=h-r+Tn,f=d-1+2*Tn,p=h-1+2*Tn,m=s&255,g=o&255,_=0,v,x;return v=.5-d*d-h*h,v>0&&(x=i[m+i[g]]&7,v*=v,_+=v*v*(Zi[x]*d+$i[x]*h)),v=.5-c*c-u*u,v>0&&(x=i[m+a+i[g+r]]&7,v*=v,_+=v*v*(Zi[x]*c+$i[x]*u)),v=.5-f*f-p*p,v>0&&(x=i[m+1+i[g+1]]&7,v*=v,_+=v*v*(Zi[x]*f+$i[x]*p)),70*_}fbm(t,e,i=4,n=2,s=.5){let o=1,l=1,d=0,h=0;for(let a=0;a<i;a++)d+=o*this.n2(t*l,e*l),h+=o,o*=s,l*=n;return d/h}ridge(t,e,i=4){let n=1,s=1,o=0,l=0;for(let d=0;d<i;d++){let h=1-Math.abs(this.n2(t*s,e*s));o+=n*h*h,l+=n,n*=.5,s*=2}return o/l}},tt=(y,t,e)=>{let i=Math.min(1,Math.max(0,(e-y)/(t-y)));return i*i*(3-2*i)},rt=(y,t,e)=>y+(t-y)*e,dt=(y,t,e)=>y<t?t:y>e?e:y;var Ht={uFogSun:{value:new B(0,1,0)},uFogSunCol:{value:new yt(16777215)},uFogBase:{value:60},uCaus:{value:0},uCausT:{value:0},uCausTop:{value:0},uFogHazeCol:{value:new yt(14215935)},uFogHazeAmt:{value:.36},uCaveCaus:{value:0},uCaveWaterY:{value:60},uRtxTime:{value:0},uRtxActive:{value:1},uRtxSunWarm:{value:new yt(1.12,1.03,.91)},uRtxSkyBounce:{value:new yt(.76,.91,1.18)},uRtxGroundBounce:{value:new yt(.08,.07,.05)},uRtxEmissive:{value:1.28},uRtxSpecBoost:{value:.68},uRtxRoadSheen:{value:.34},uShadowCenter:{value:new B(0,0,0)},uShadowRadius:{value:168},uShadowFarAmt:{value:1}},De=gt;De.fog_pars_vertex=`#ifdef USE_FOG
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
		#endif`));function fl(y){y.uniforms.uFogSun=Ht.uFogSun,y.uniforms.uFogSunCol=Ht.uFogSunCol,y.uniforms.uFogBase=Ht.uFogBase,y.uniforms.uFogHazeCol=Ht.uFogHazeCol,y.uniforms.uFogHazeAmt=Ht.uFogHazeAmt,y.uniforms.uCaus=Ht.uCaus,y.uniforms.uCausT=Ht.uCausT,y.uniforms.uCausTop=Ht.uCausTop,y.uniforms.uCaveCaus=Ht.uCaveCaus,y.uniforms.uCaveWaterY=Ht.uCaveWaterY,y.uniforms.uRtxTime=Ht.uRtxTime,y.uniforms.uRtxActive=Ht.uRtxActive,y.uniforms.uRtxSunWarm=Ht.uRtxSunWarm,y.uniforms.uRtxSkyBounce=Ht.uRtxSkyBounce,y.uniforms.uRtxGroundBounce=Ht.uRtxGroundBounce,y.uniforms.uRtxEmissive=Ht.uRtxEmissive,y.uniforms.uRtxSpecBoost=Ht.uRtxSpecBoost,y.uniforms.uRtxRoadSheen=Ht.uRtxRoadSheen,y.uniforms.uShadowCenter=Ht.uShadowCenter,y.uniforms.uShadowRadius=Ht.uShadowRadius,y.uniforms.uShadowFarAmt=Ht.uShadowFarAmt}function En(y,t){let e=y.onBeforeCompile,i=!!(y.isMeshStandardMaterial||y.isMeshPhysicalMaterial),n=i||!!y.isMeshLambertMaterial,s=i&&!!y.map;y.onBeforeCompile=(l,d)=>{if(t?t(l,d):e&&e.call(y,l,d),fl(l),n&&l.fragmentShader.includes("#include <aomap_fragment>")){let h=l.fragmentShader.includes("vWN"),a=s&&!h;l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
        #define RTX_FAR_SHADOW 1
        uniform float uRtxTime, uRtxActive, uRtxEmissive, uRtxSpecBoost, uRtxRoadSheen;
        uniform vec3 uRtxSunWarm, uRtxSkyBounce, uRtxGroundBounce;
        uniform vec3 uShadowCenter;
        uniform float uShadowRadius, uShadowFarAmt;`);let u=i?`#include <aomap_fragment>
        if (uRtxActive > 0.5) {${h?`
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
        }`;l.fragmentShader=l.fragmentShader.replace("#include <aomap_fragment>",u)}};let o=y.customProgramCacheKey;return y.customProgramCacheKey=()=>(o?o.call(y):"")+(s?"|rtxfog4r":"|rtxfog4"),y}var Xl=`varying vec3 vW;
varying vec2 vDepthUv;
${gt.fog_pars_vertex}
void main() {
  vec3 transformed = position;
  vDepthUv = uv;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vec4 mvPosition = viewMatrix * w;
  gl_Position = projectionMatrix * mvPosition;
${gt.fog_vertex}
}`,ql=`uniform float uTime, cover, uWaterCave, uWaterGlow, uWaterClarity, uWaterFoam;
uniform vec3 zen, hor, sunDir, sunCol, deep, uWaterMid, uWaterShallow;
varying vec3 vW;
varying vec2 vDepthUv;
${gt.common}
${gt.fog_pars_fragment}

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
${gt.fog_fragment}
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

${gt.fog_fragment}
}`;var Yl={zen:{value:new yt},hor:{value:new yt},sunDir:{value:new B(0,1,0)},sunCol:{value:new yt},cover:{value:.4},time:{value:0},night:{value:0},camPos:{value:new B}};var Kn={low:{key:"low",sparks:.35,smoke:.35,skids:.4,weather:.22},medium:{key:"medium",sparks:.6,smoke:.6,skids:.65,weather:.42},high:{key:"high",sparks:.85,smoke:.85,skids:.85,weather:.58},ultra:{key:"ultra",sparks:1,smoke:1,skids:1,weather:.82}},Zl=[Kn.low,Kn.medium,Kn.high,Kn.ultra];var dl=new Float32Array(64);for(let y=0;y<64;y++)dl[y]=Math.sin(y/64*Math.PI*2);var Xe=(y,t,e)=>t+64<<16|e+128<<8|y+128;var pl={desert:.86,jungle:.88,taiga:.82,nether:.9,arctic:.88,shore:.88,plains:.78,darkforest:.86,cherry:.88,peaks:.86,ocean:.92,badlands:.88,meadow:.8,deepdark:.92},ml=new Set(["pyramid","temple","monument","lighthouse","windmill","lavaspire","obsidian_spire","nether_fortress_arch","bastion_bridge","soul_fossil","ancient_portal","ancient_viaduct","glacial_ridge","iceberg","hoodoo","mesa_arch","torii_shrine","waterfall_cliff","lush_waterfall","dripstone_cluster","magma_fissure","amethyst_geode","shroom_grove","coral_arch","prismarine_arch","sandstone_arch","ice_arch","ice_spire_cluster","rock_spire","sea_stack","sailboat","bridge","plains_cottage","woodland_tower","taiga_cabin","cherry_pagoda","mineshaft_portal","ruined_portal","coastal_villa"]);function Zs(y){return ml.has(y)}function $s(y,t,e,i,n){let s=y.A,o=t.x-i,l=t.z-n,d=t.y,h=(a,r,c,u,f,p,m,g=.94)=>{let _=t.dir?c:a,v=t.dir?p:u,x=t.dir?a:c,b=t.dir?u:p;e.boxNoBottom(o+Math.min(_,v),d+r,l+Math.min(x,b),o+Math.max(_,v),d+f,l+Math.max(x,b),m,g,i,n)};switch(t.type){case"pyramid":return h(-15,-2,-15,15,5,15,s.sandstone_block),h(-10,5,-10,10,10,10,s.desert_stone_brick),h(-5,10,-5,5,15,5,s.sandstone_block),h(-2,15,-2,2,17,2,s.tc_orange),!0;case"temple":return h(-9,-2,-9,9,5,9,s.mossycobble),h(-6,5,-6,6,9,6,s.cobble),h(-4,9,-4,4,13,4,s.mossycobble),h(-1,13,-1,1,16,1,s.shroomlight),!0;case"monument":return h(-14,-1,-14,14,5,14,s.prismarine),h(-9,5,-9,9,10,9,s.dark_prismarine),h(-3,10,-3,3,14,3,s.glowstone),!0;case"lighthouse":return h(-4,-3,-4,4,3,4,s.stone_brick),h(-3,3,-3,3,11,3,s.wool_red),h(-2.5,11,-2.5,2.5,20,2.5,s.wool_white),h(-2.5,20,-2.5,2.5,25,2.5,s.glowstone),h(-2,25,-2,2,27,2,s.wool_red),!0;case"windmill":return h(-3.5,-2,-3.5,3.5,4,3.5,s.stone_brick),h(-2.2,4,-2.2,2.2,15,2.2,s.planks),h(-6.5,10.5,-3.5,6.5,13,-2.2,s.wool_white),h(-1.2,6,-3.5,1.2,18,-2.2,s.wool_white),!0;case"lavaspire":{let a=24+Math.floor(t.r*20);return h(-4.5,-2,-4.5,4.5,a*.45,4.5,s.netherrack),h(-2.5,a*.45,-2.5,2.5,a,2.5,s.netherrack),h(-1.5,a,-1.5,1.5,a+2,1.5,s.glowstone),h(-.8,0,2.5,.8,a*.78,4.2,s.lava),!0}case"obsidian_spire":{let a=22+Math.floor(t.r*18);return h(-3.5,-2,-3.5,3.5,a*.5,3.5,s.obsidian),h(-2,a*.5,-2,2,a,2,s.obsidian),h(-1,a,-1,1,a+2,1,s.glowstone),!0}case"nether_fortress_arch":return h(-8.5,-3,-2.5,-5.5,17,2.5,s.blackstone??s.nether_brick),h(5.5,-3,-2.5,8.5,17,2.5,s.blackstone??s.nether_brick),h(-7,13,-2.5,7,16,2.5,s.nether_brick),h(-7.5,17,-1,-6.5,19,1,s.glowstone),h(6.5,17,-1,7.5,19,1,s.glowstone),!0;case"bastion_bridge":return h(-3.5,6,-30,3.5,9,30,s.blackstone??s.nether_brick),h(-3.5,-4,-27,3.5,16,-23,s.nether_brick),h(-3.5,-4,23,3.5,16,27,s.nether_brick),!0;case"soul_fossil":return h(-8,0,-4,8,7,4,s.calcite??s.silver_sand),!0;case"ancient_portal":{let a=s.deepslate_bricks??s.obsidian,r=s.soul_lantern??s.blue_ice;return h(-12,-2,-2.5,-8.5,21,2.5,a),h(8.5,-2,-2.5,12,21,2.5,a),h(-13,18,-2.5,13,24,2.5,a),h(-3.5,20,-2.8,3.5,22,2.8,r),!0}case"ancient_viaduct":{let a=s.deepslate_bricks??s.obsidian,r=s.soul_lantern??s.blue_ice;return h(-11.5,-4,-2,-8.5,21,2,a),h(-1.5,-4,-2,1.5,13,2,a),h(8.5,-4,-2,11.5,13,2,a),h(-13,11,-2.2,13,14,2.2,a),h(-11,14,-1,-9,16,1,r),!0}case"torii_shrine":return h(-5,-2,-1,-3,10,1,s.crimson_stem),h(3,-2,-1,5,10,1,s.crimson_stem),h(-6.5,8.5,-1.2,6.5,11,1.2,s.crimson_stem),!0;case"hoodoo":{let a=12+Math.floor(t.r*10);return h(-3,-2,-3,3,a*.45,3,s.tc_orange),h(-1.8,a*.45,-1.8,1.8,a*.78,1.8,s.tc_red),h(-3.2,a*.78,-3.2,3.2,a+1,3.2,s.tc_yellow),!0}case"mesa_arch":case"sandstone_arch":case"ice_arch":case"coral_arch":case"prismarine_arch":{let a=6+Math.floor(t.r*3),r=8+Math.floor(t.r*5),c=t.type==="mesa_arch"?s.tc_orange:t.type==="sandstone_arch"?s.sandstone_block:t.type==="ice_arch"?s.packed_ice:t.type==="coral_arch"?s.coral_pink:s.prismarine;return h(-a-1,-2,-1.5,-a+1.5,r,1.5,c),h(a-1.5,-2,-1.5,a+1,r,1.5,c),h(-a,r-2.5,-1.5,a,r+1,1.5,c),!0}case"glacial_ridge":case"iceberg":case"ice_spire_cluster":{let a=12+Math.floor(t.r*14);return h(-6,-2,-4,6,a*.55,4,s.packed_ice),h(-3.5,a*.55,-2.5,3.5,a,2.5,s.blue_ice),h(-2,a,-1.5,2,a+2,1.5,s.snow),!0}case"rock_spire":case"sea_stack":{let a=10+Math.floor(t.r*12);return h(-4,-3,-4,4,a*.55,4,s.stone),h(-2.4,a*.55,-2.4,2.4,a,2.4,t.type==="sea_stack"?s.grass:y.st==="peaks"?s.snow:s.stone),!0}case"waterfall_cliff":case"lush_waterfall":{let a=14+Math.floor(t.r*8);return h(-5.5,-2,-4,5.5,a,.5,t.type==="lush_waterfall"?s.moss:s.stone),h(-1.5,0,.4,1.5,a,1.6,s.water),!0}case"dripstone_cluster":{let a=s.dripstone??s.tc_brown;return h(-6,-2,-6,6,7,6,a),h(-3,7,-3,3,20,3,a),h(-1.5,20,-1.5,1.5,30,1.5,a),!0}case"magma_fissure":{let a=s.dripstone??s.tc_brown,r=s.deepslate??s.basalt;return h(-8,-1,-3,8,2,3,r),h(-2,0,-4,2,19,-2.5,s.lava),h(-5,0,-4,-3,14,-2,a),h(3,0,-4,5,14,-2,a),!0}case"amethyst_geode":return h(-7.5,-1,-7.5,7.5,13,7.5,s.basalt),h(-5.5,1,-5.5,5.5,11,5.5,s.calcite??s.tc_white),h(-4,2,-4,4,10,4,s.amethyst??s.coral_purple),!0;case"shroom_grove":return h(-1,0,-1,1,7,1,s.mush_stem),h(-3,7,-3,3,9.5,3,s.mush_red),h(2,5,0,6,7,4,s.mush_brown),!0;case"sailboat":return h(-6,0,-2,6,2,2,s.planks),h(0,2,-.5,4.5,11,.8,s.wool_white),!0;case"bridge":return h(-2.5,4,-36,2.5,7,36,s.nether_brick),!0;case"plains_cottage":case"taiga_cabin":case"coastal_villa":{let a=t.type==="coastal_villa"?s.wool_white:t.type==="taiga_cabin"?s.pine:s.planks,r=t.type==="coastal_villa"?s.brick:t.type==="taiga_cabin"?s.pine_planks:s.darkoak;return h(-5,-2,-4,5,5,4,a),h(-5.5,5,-4.5,5.5,8,4.5,r),!0}case"woodland_tower":return h(-4.5,-2,-4.5,4.5,11,4.5,s.darkoak),h(-5.5,11,-5.5,5.5,14,5.5,s.cobble),!0;case"cherry_pagoda":return h(-5,-2,-5,5,5,5,s.crimson_stem),h(-6.5,5,-6.5,6.5,7,6.5,s.darkoak),h(-3.5,7,-3.5,3.5,12,3.5,s.cherry_leaves_o),h(-4.5,12,-4.5,4.5,14,4.5,s.darkoak),!0;case"mineshaft_portal":return h(-5,-2,-3,5,6,3,s.tc_orange),h(-3,0,2.5,3,5,4,s.darkoak),!0;case"ruined_portal":return h(-5,-1,-1.5,5,13,1.5,s.obsidian),h(-2.5,2,-1,2.5,10,1,s.amethyst??s.coral_purple),!0}return!1}function Js(y,t,e){if(y._fixedStructs){let m=y._fixedStructs.get(t+","+e);if(m)return m}let i=y.B,n=y.A,s=y.structGrid,o=i.seed+77;if(U(t,e,o)>(pl[y.st]??.72))return null;let l=Math.floor(t*s+s*.14+U(t,e,o+1)*s*.72),d=Math.floor(e*s+s*.14+U(t,e,o+2)*s*.72),h=y.column(l,d),a=y.st==="deepdark"?23:y.st==="shore"?22:25;if(h.d<a||h.smooth)return null;let r=y.track.cross;if(r&&Math.abs(l-r.x)<75&&Math.abs(d-r.z)<75&&y.track._nearWin(l+.5,d+.5,r.iUp,y.track.qb).d<a+4)return null;let c=U(t,e,o+3),u=U(t,e,o+4)<.5?0:1,f=null;switch(y.st){case"desert":h.band?f=c<.58?"sandstone_arch":"boulder":f=c<.28?"pyramid":c<.48?"desert_oasis":c<.68?"sandstone_arch":c<.82?"well":c<.92?"fossil":"boulder";break;case"jungle":f=h.fluid?null:c<.28?"temple":c<.52?"bamboo_grove":c<.74?"waterfall_cliff":c<.92?"mossy_arch":"boulder";break;case"taiga":f=h.fluid?null:h.top===n.snow?"rock_spire":c<.28?"taiga_cabin":c<.5?"rock_spire":c<.72?"waterfall_cliff":c<.88?"stone_ruin":"fallen_giant";break;case"nether":{let m=typeof y.netherZone=="function"?y.netherZone(h.s):"crimson";h.fluid===2?f=m==="fortress"?c<.62?"bastion_bridge":c<.85?"bridge":"lavaspire":c<.36?"bastion_bridge":c<.58?"bridge":c<.82?"lavaspire":"obsidian_spire":m==="fortress"?f=c<.48?"nether_fortress_arch":c<.78?"bastion_bridge":"ruined_portal":m==="soul"?f=c<.56?"soul_fossil":c<.82?"basalt_cluster":"ruined_portal":m==="basalt"?f=c<.46?"basalt_cluster":c<.76?"lavaspire":"obsidian_spire":f=c<.34?"nether_fortress_arch":c<.6?"lavaspire":c<.82?"ruined_portal":"obsidian_spire";break}case"shore":h.fluid===1?l>-260&&l<440&&d>30&&d<600?f=h.h<y.water-4&&c<.22?"reef":null:f=h.h<y.water-3?c<.35?"sea_stack":c<.6?"reef":c<.78?"buoy":null:null:f=c<.48?"coastal_villa":c<.76?"waterfall_cliff":"rock_spire";break;case"ocean":{let m=typeof y.oceanZone=="function"?y.oceanZone(h.s):"coral_reef";m==="coral_reef"?f=c<.36?"coral_arch":c<.72?"reef":c<.88?"ruins":"prismarine_arch":m==="ruins"?f=c<.48?"ruins":c<.74?"coral_arch":c<.9?"reef":"prismarine_arch":m==="kelp_shipwreck"?f=c<.46?"shipwreck":c<.74?"reef":c<.9?"ruins":"coral_arch":f=c<.42?"monument":c<.76?"prismarine_arch":"ruins";break}case"darkforest":f=h.fluid?null:c<.38?"shroom_grove":c<.66?"woodland_tower":c<.86?"mossy_arch":"fallen_giant";break;case"cherry":f=h.fluid?null:c<.3?"torii_shrine":c<.56?"cherry_pagoda":c<.78?"cherry_pond":"waterfall_cliff";break;case"meadow":f=h.fluid?null:c<.32?"windmill":c<.58?"plains_cottage":c<.8?"waterfall_cliff":"stone_ruin";break;case"plains":f=h.fluid?null:c<.38?"plains_cottage":c<.68?"windmill":c<.88?"stone_ruin":"fallen_giant";break;case"peaks":f=h.fluid?null:c<.32?"glacial_ridge":c<.56?"ice_spire_cluster":c<.74?"taiga_cabin":c<.9?"ice_arch":"waterfall_cliff";break;case"badlands":f=h.fluid?null:c<.36?"hoodoo":c<.64?"mesa_arch":c<.86?"mineshaft_portal":"fossil";break;case"arctic":f=h.top===n.ice?c<.42?"ice_spire_cluster":c<.72?"iceberg":"ice_arch":c<.34?"ice_spire_cluster":c<.58?"ice_arch":c<.8?"igloo":"iceberg";break;case"deepdark":{let m=typeof y.caveSubZone=="function"?y.caveSubZone(h.s):typeof y.caveZone=="function"?y.caveZone(h.s):"ancient_city";m==="ancient_city"?f=c<.44?"ancient_portal":c<.78?"ancient_viaduct":"sculk_shrine":m==="ancient_viaducts"?f=c<.56?"ancient_viaduct":c<.84?"ancient_portal":"sculk_shrine":m==="dripstone_cathedral"?f=c<.78?"dripstone_cluster":"magma_fissure":m==="lava_dripstone"?f=c<.54?"magma_fissure":"dripstone_cluster":m==="amethyst_geode"?f=c<.78?"amethyst_geode":"dripstone_cluster":f=c<.72?"lush_waterfall":"dripstone_cluster";break}}if(!f||(f==="pyramid"||f==="temple"||f==="monument"||f==="bridge"||f==="bastion_bridge"||f==="lighthouse"||f==="windmill"||f==="desert_oasis"||f==="waterfall_cliff"||f==="lush_waterfall"||f==="ancient_viaduct"||f==="plains_cottage"||f==="coastal_villa"||f==="taiga_cabin"||f==="woodland_tower"||f==="cherry_pagoda"||f==="mineshaft_portal"||f==="ruined_portal")&&h.d<36)return null;if(f==="bridge"||f==="bastion_bridge")for(let m of[-42,42]){let g=u?l:l+m,_=u?d+m:d;if(y.track.near(g,_,!1).d<34)return null}let p=Math.floor(f==="sailboat"||f==="buoy"?y.water:h.h);return{type:f,x:l,z:d,y:p,r:c,dir:u,key:t+","+e}}function Ks(y,t){let e=y.A,i=new Map,n=(h,a,r,c)=>{h<-127||h>127||r<-127||r>127||a<-63||a>190||i.set(Xe(h,a,r),c)},s=(h,a,r)=>i.delete(Xe(h,a,r)),o=(h,a,r,c,u,f,p)=>{let m=typeof p=="function";for(let g=a;g<=u;g++)for(let _=h;_<=c;_++)for(let v=r;v<=f;v++)n(_,g,v,m?p(_,g,v):p)},l=(h,a,r)=>U(t.x+h*7+r*3,t.z+a*13+r*5,31),d=(h,a)=>t.dir?[a,h]:[h,a];switch(t.type){case"pyramid":{o(-15,-6,-15,15,-1,15,e.sandstone);for(let a=0;a<=15;a++){let r=15-a,c=a===4||a===9||a===13?e.desert_stone_brick:a===15?e.tc_orange:e.sandstone_block;o(-r,a,-r,r,a,r,c)}for(let a=0;a<5;a++)for(let r=-1;r<=1;r++)for(let c=0;c<5;c++){let[u,f]=d(r,-15+c);s(u,a,f)}for(let[a,r]of[[-15,-15],[15,-15],[-15,15],[15,15]])o(a-1,0,r-1,a+1,8,r+1,(c,u)=>u===8?e.tc_orange:u===5?e.desert_stone_brick:e.desert_sandstone);break}case"well":o(-3,-3,-3,3,0,3,e.sandstone),o(-2,1,-2,2,1,2,e.sandstone_block),s(0,1,0),s(0,0,0),n(0,0,0,e.water);for(let[h,a]of[[-2,-2],[2,-2],[-2,2],[2,2]])o(h,2,a,h,4,a,e.sandstone);o(-2,5,-2,2,5,2,e.sandstone_block);break;case"temple":{let h=[[8,5],[6,4],[4,4]],a=0;o(-9,-6,-9,9,-1,9,e.mossycobble);for(let[r,c]of h)o(-r,a,-r,r,a+c-1,r,(u,f,p)=>l(u,p,f)<.5?e.mossycobble:e.cobble),a+=c;for(let r=0;r<3;r++)for(let c=-1;c<=1;c++){let[u,f]=d(c,-8);s(u,r,f);let[p,m]=d(c,-7);s(p,r,m)}for(let r=0;r<32;r++){let c=Math.floor(l(r,1,2)*4),u=Math.floor(l(r,2,3)*15)-7,f=2+Math.floor(l(r,3,4)*6),[p,m]=c===0?[u,-9]:c===1?[u,9]:c===2?[-9,u]:[9,u];for(let g=0;g<f;g++)n(p,5-g,m,e.vine)}o(-1,a,-1,1,a+1,1,e.mossycobble),n(0,a+2,0,e.shroomlight);break}case"shipwreck":{let h=10+Math.floor(t.r*5),a=e.chest_front??e.planks;for(let u=-h;u<=h;u++){let f=u>h-4?Math.max(0,3-(u-(h-4))):3;if(l(u,0,1)<.08)continue;let p=Math.round((u+h)*.14);for(let m=-f;m<=f;m++){let[g,_]=d(u,m),v=Math.abs(m)===f;n(g,p,_,e.planks),(v||u===-h)&&(n(g,p+1,_,e.planks),n(g,p+2,_,l(u,m,2)>.32?e.pine_planks:e.darkoak),u<-h+5&&n(g,p+3,_,e.pine_planks))}}let[r,c]=d(-1,0);for(let u=1;u<=14;u++)n(r,u,c,e.tree);for(let u=6;u<=12;u++)for(let f=-3;f<=3;f++){if(l(f,u,5)<.28)continue;let[p,m]=d(-1,f);n(p,u,m,u===9?e.wool_red:e.wool_white)}{let[u,f]=d(-h+3,0);o(u-1,1,f-1,u+1,3,f+1,e.pine_planks);let[p,m]=d(-h+6,0);n(p,2,m,a),n(p,3,m,e.sea_lantern??e.glowstone)}break}case"ruins":{let h=5+Math.floor(t.r*2),a=e.sea_lantern??e.glowstone,r=e.chest_front??e.planks,c=[e.coral_pink,e.coral_blue,e.coral_yellow,e.coral_purple,e.coral_red??e.coral_pink];for(let u=-h;u<=h;u++)for(let f=-h;f<=h;f++){let p=Math.abs(u)===h||Math.abs(f)===h,m=f===h&&Math.abs(u)<=1;if(n(u,0,f,l(u,f,3)<.55?e.sandstone_block:e.stone_brick),p&&!m){let _=(Math.abs(u)===h&&Math.abs(f)===h?6:3)+Math.floor(l(u,f,4)*3);for(let v=1;v<=_;v++){let x=v===1&&l(u,v,f)<.25?e.mossycobble:v===_&&l(u,f,8)<.35?c[Math.floor(l(u,v,f)*5)]:l(u,v,f)<.52?e.sandstone_block:e.stone_brick;n(u,v,f,x)}}}for(let u=-h+1;u<=h-1;u++)n(u,5,-h,e.sandstone),n(u,4,h,Math.abs(u)<=1?e.sandstone_block:e.stone_brick);n(-2,1,0,r),n(2,1,-1,r),n(0,1,-2,e.planks),n(0,1,0,a);for(let[u,f]of[[-h-1,h-1],[h+1,-h+1],[h+1,h-1]]){let p=c[Math.floor(l(u,f,9)*5)];n(u,0,f,p),n(u,1,f,p),n(u,2,f,p)}break}case"monument":{let h=e.prismarine_bricks??e.prismarine,a=e.sea_lantern??e.glowstone,r=11;for(let c=0;c<=r;c++){let u=16-c;for(let f=-u;f<=u;f++)for(let p=-u;p<=u;p++){if(c>0&&Math.max(Math.abs(f),Math.abs(p))<u-1)continue;let m=(c===3||c===7)&&(Math.abs(f)===u||Math.abs(p)===u)&&(Math.abs(f)+Math.abs(p))%4===0;n(f,c,p,m?a:c%3===2?e.dark_prismarine:c&1?h:e.prismarine)}}for(let[c,u]of[[-15,-15],[15,-15],[-15,15],[15,15]])o(c-1,-2,u-1,c+1,14,u+1,(f,p)=>p>11?a:p%3===0?e.dark_prismarine:h);o(-4,r,-4,4,r+5,4,(c,u,f)=>Math.abs(c)===4||Math.abs(f)===4?u&1?h:e.dark_prismarine:a);break}case"boulder":{let h=2.2+t.r*2.8;for(let a=-2;a<=h;a++)for(let r=-5;r<=5;r++)for(let c=-5;c<=5;c++){if(r*r+c*c+(a*1.3)**2>h*h+l(r,c,a)*3)continue;let u=y.st,f=l(r,a,c),p=u==="desert"?f<.5?e.sandstone:e.desert_stone:u==="badlands"?f<.5?e.tc_orange:e.tc_red:u==="arctic"||u==="peaks"?a>=h-1?e.snow:f<.5?e.stone:e.cobble:u==="ocean"||u==="shore"?f<.4?e.mossycobble:e.stone:f<.55?e.mossycobble:e.cobble;n(r,a,c,p)}break}case"rock_spire":{let h=10+Math.floor(t.r*14),a=3.2+t.r*2.2,r=y.st==="peaks"||y.st==="arctic";for(let c=-3;c<=h;c++){let u=Math.max(0,1-c/(h+1)),f=a*Math.pow(u,.72),p=Math.ceil(f+2);for(let m=-p;m<=p;m++)for(let g=-p;g<=p;g++){let _=l(m,g,c>>1)*1.4;if(m*m+g*g>(f+_)*(f+_))continue;let v=l(m,c,g),x=r&&c>=h-2?e.snow:v<.25?e.cobble:v<.45&&y.st!=="peaks"?e.mossycobble:e.stone;n(m,c,g,x)}}break}case"sea_stack":{let h=9+Math.floor(t.r*11),a=3.5+t.r*2.5;for(let r=-6;r<=h;r++){let c=1-Math.max(0,r)/(h+3),u=a*(.45+.55*c),f=Math.ceil(u+2);for(let p=-f;p<=f;p++)for(let m=-f;m<=f;m++)p*p+m*m>(u+l(p,m,r)*1.2)**2||n(p,r,m,r===h?e.grass:r<1?e.mossycobble:l(p,r,m)<.25?e.cobble:e.stone)}break}case"mossy_arch":{let h=5+Math.floor(t.r*3),a=6+Math.floor(t.r*4),r=y.st==="cherry",c=y.st==="jungle";for(let u=-h;u<=h;u++){let f=Math.round(a*Math.cos(u/(h+1)*(Math.PI*.5))),p=Math.abs(u)>=h-1,m=p?-3:Math.max(f-2,2);for(let g=m;g<=f;g++)for(let _=-1;_<=1;_++){if(Math.abs(_)===1&&l(u,g,_)<.35)continue;let[v,x]=d(u,_),b=l(u,g,_+5),M=g===f&&b<.45?r?e.moss:e.grass:b<.5?e.mossycobble:e.stone;n(v,g,x,M)}if(!p&&(c||r)&&l(u,2,9)<.45){let[g,_]=d(u,l(u,3,9)<.5?-1:1),v=2+Math.floor(l(u,4,9)*4);for(let x=1;x<=v;x++)n(g,f-2-x,_,r?e.cherry_leaves:e.vine)}}break}case"fallen_giant":{let h=7+Math.floor(t.r*5),a=y.st==="taiga"?e.pine:y.st==="darkforest"?e.darkoak:e.tree;for(let r=-h;r<=h;r++)for(let c=-1;c<=1;c++)for(let u=0;u<=1;u++){if(Math.abs(c)===1&&u===1&&l(r,c,u)<.4)continue;let[f,p]=d(r,c);n(f,u,p,u===1&&l(r,c,7)<.3?e.moss:a)}break}case"cherry_pond":{for(let a=-5;a<=5;a++)for(let r=-5;r<=5;r++){let c=a*a+r*r;if(c<=10)n(a,-1,r,e.clay),n(a,0,r,e.water);else if(c<=22){let u=l(a,r,2);n(a,0,r,u<.45?e.mossycobble:u<.75?e.stone:e.moss),u<.28&&n(a,1,r,u<.14?e.mossycobble:e.cherry_leaves)}}n(3,1,0,e.cobble),n(3,2,0,e.shroomlight),n(3,3,0,e.cherry_leaves);break}case"shroom_grove":{let h=[[0,0,7,!0],[4,2,5,!1],[-3,-2,6,!0]];for(let a=0;a<h.length;a++){let[r,c,u,f]=h[a],p=u+Math.floor(l(a,1,3)*3);for(let g=-1;g<p;g++)n(r,g,c,e.mush_stem);let m=f?2:3;for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++)g*g+_*_>m*m+1||(n(r+g,p,c+_,f?e.mush_red:e.mush_brown),f&&(Math.abs(g)===m||Math.abs(_)===m)&&n(r+g,p-1,c+_,e.mush_red))}break}case"hoodoo":{let h=12+Math.floor(t.r*10),a=[e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_orange,e.tc_brown,e.tc_red];for(let r=-3;r<=h;r++){let c=r>h*.4&&r<h*.78?1.4:r>=h*.78?2.8:2.6*(1-r/(h*1.8)),u=Math.ceil(c+1),f=a[(Math.floor(r/2)%a.length+a.length)%a.length];for(let p=-u;p<=u;p++)for(let m=-u;m<=u;m++)p*p+m*m>(c+l(p,m,r>>1)*.7)**2||n(p,r,m,f)}break}case"ice_arch":{let h=5+Math.floor(t.r*3),a=8+Math.floor(t.r*5);for(let r=-h;r<=h;r++){let c=Math.round(a*Math.cos(r/(h+1)*(Math.PI*.5))),f=Math.abs(r)>=h-1?-3:Math.max(c-2,3);for(let p=f;p<=c+1;p++)for(let m=-1;m<=1;m++){if(Math.abs(m)===1&&l(r,p,m)<.4)continue;let[g,_]=d(r,m);n(g,p,_,p>c?e.snow:l(r,p,m)<.35?e.blue_ice:e.packed_ice)}}break}case"basalt_cluster":{for(let h=0;h<9;h++){let a=Math.round((l(h,1,7)-.5)*9),r=Math.round((l(h,2,7)-.5)*9),c=5+Math.floor(l(h,3,7)*14),u=l(h,4,7)<.45?1:0;for(let f=-3;f<=c;f++)for(let p=-u;p<=u;p++)for(let m=-u;m<=u;m++)Math.abs(p)+Math.abs(m)>u||n(a+p,f,r+m,f===c?e.basalt_top:l(a+p,f,r+m)<.08?e.shroomlight:e.basalt)}n(0,1,0,e.glowstone);break}case"fossil":{let h=4+Math.floor(t.r*4);for(let a=-h;a<=h;a++){let[r,c]=d(a,0);n(r,0,c,e.silver_sand)}for(let a=-h+1;a<h;a+=2)for(let r=-3;r<=3;r++){let c=3-Math.round(Math.abs(r)*.9),[u,f]=d(a,r);n(u,c,f,e.silver_sand)}break}case"reef":{let h=[e.coral_blue,e.coral_pink,e.coral_purple,e.coral_yellow,e.coral_red??e.coral_pink];for(let a=0;a<8;a++){let r=Math.round((l(a,1,9)-.5)*20),c=Math.round((l(a,2,9)-.5)*20),u=2.2+l(a,3,9)*2.8,f=h[Math.floor(l(a,4,9)*5)],p=h[(Math.floor(l(a,4,9)*5)+2)%5];for(let m=-1;m<=u;m++)for(let g=-5;g<=5;g++)for(let _=-5;_<=5;_++)g*g+_*_+(m*1.4)**2>u*u+l(g+r,_+c,m)*2.5||n(r+g,m,c+_,l(g,m,_+a)<.24?p:f);for(let m=0;m<4;m++){let g=r+Math.round((l(a,m,11)-.5)*5),_=c+Math.round((l(m,a,12)-.5)*5),v=3+Math.floor(l(a,m,13)*6);for(let x=0;x<v;x++){let b=x>=v-2?m&1?1:-1:0;n(g+b,Math.floor(u)+x,_,m&1?p:f)}}}n(0,1,0,e.sea_lantern??e.glowstone);break}case"igloo":{o(-5,-3,-5,5,-1,5,e.snow);for(let a=0;a<=5;a++)for(let r=-5;r<=5;r++)for(let c=-5;c<=5;c++)r*r+c*c+(a*1.05)**2<=4.5*4.5&&n(r,a,c,e.snow);for(let a=-7;a<=-4;a++)for(let r=-1;r<=1;r++)for(let c=0;c<=2;c++){let[u,f]=d(r,a);n(u,c,f,e.snow)}for(let a=-7;a<=-3;a++)for(let r=0;r<=1;r++){let[c,u]=d(0,a);s(c,r,u)}n(0,1,0,e.glowstone);for(let a of[-4,4]){let[r,c]=d(a,0);n(r,1,c,e.glass)}n(0,6,0,e.packed_ice);break}case"iceberg":{let h=5+t.r*5,a=7+t.r*12;for(let r=-4;r<=a;r++){let c=h*(1-Math.max(0,r)/(a+2))**.8;for(let u=-12;u<=12;u++)for(let f=-12;f<=12;f++){let p=l(u,f,0)*1.6;u*u+f*f>(c+p)*(c+p)||n(u,r,f,r>=a-1?e.snow:l(u,r,f)<.22?e.blue_ice:e.packed_ice)}}break}case"bridge":{let h=e.blackstone??e.basalt,a=e.gilded_blackstone??h,r=e.chain,c=e.lantern??e.shroomlight,u=Math.max(4,y.lava+8-t.y),f=34;for(let p=-f;p<=f;p++){for(let m=-2;m<=2;m++){let[g,_]=d(m,p);n(g,u,_,Math.abs(m)===2?h:e.nether_brick)}if(p%2===0)for(let m of[-2,2]){let[g,_]=d(m,p);n(g,u+1,_,p%6===0?a:h),p%4===0&&n(g,u+2,_,e.nether_brick)}if((p%12+12)%12===0){let[m,g]=d(0,p),_=Math.floor(y.column(t.x+m,t.z+g).h)-t.y;for(let v=Math.max(-40,_-2);v<u;v++)for(let x=-1;x<=1;x++){let[b,M]=d(x,p);n(b,v,M,v%4===0?h:e.nether_brick)}if(r!=null){let[v,x]=d(3,p);n(v,u,x,h),n(v,u-1,x,r),n(v,u-2,x,c)}}}break}case"bastion_bridge":{let h=e.blackstone??e.basalt,a=e.gilded_blackstone??h,r=e.chain,c=e.lantern??e.shroomlight,u=Math.max(5,y.lava+9-t.y),f=30;for(let p=-f;p<=f;p++){for(let m=-3;m<=3;m++){let[g,_]=d(m,p),v=Math.abs(m)===3,x=v?l(p,m,1)<.22?a:h:Math.abs(m)===2?e.nether_brick:l(p,m,2)<.25?e.wart:e.nether_brick;n(g,u,_,x),v&&(n(g,u-1,_,h),n(g,u+1,_,h),p&1||n(g,u+2,_,p%6===0?a:h))}if(r!=null&&(p===-10||p===10))for(let m of[-4,4]){let[g,_]=d(m,p);for(let v=0;v<=4;v++)n(g,u-v,_,v===4?c:r)}}for(let p of[-f+4,f-4]){for(let _=-18;_<=u+9;_++)for(let v=-3;v<=3;v++)for(let x=-2;x<=2;x++){let b=Math.abs(v)===3||Math.abs(x)===2;if(_>u&&_<u+6&&Math.abs(v)<=1||_<u&&!b&&Math.abs(v)<2)continue;let[M,A]=d(v,p+x),w=(_===u+9||_===u+6)&&b;n(M,_,A,w?l(v,_,x)<.35?a:h:l(v,_,x)<.58?h:e.nether_brick)}for(let _ of[-3,3]){let[v,x]=d(_,p);n(v,u+10,x,e.shroomlight)}let[m,g]=d(4,p);for(let _=-14;_<=u+4;_++)n(m,_,g,e.lava)}break}case"soul_fossil":{let h=e.calcite??e.silver_sand,a=e.blackstone??e.basalt,r=e.soul_fire,c=8;for(let u=-c;u<=c;u++){let[f,p]=d(u,0);if(n(f,0,p,h),n(f,1,p,h),!(u&1))for(let m of[-1,1])for(let g=1;g<=4;g++){let[_,v]=d(u,m*g),x=g<=2?g+1:6-(g-2);n(_,x,v,h),g===4&&(n(_,x+1,v,h),n(_,x+2,v,h))}}for(let[u,f]of[[-c-2,-3],[-c-2,3],[c+2,-3],[c+2,3]]){let[p,m]=d(u,f);n(p,0,m,a),n(p,1,m,a),n(p,2,m,e.soul_soil??a),r!=null?n(p,3,m,r):n(p,3,m,e.soul_lantern??e.glowstone)}break}case"lavaspire":{let h=24+Math.floor(t.r*22);for(let m=-2;m<h;m++){let g=Math.max(0,Math.round((1-m/h)*4.2));for(let _=-g;_<=g;_++)for(let v=-g;v<=g;v++)_*_+v*v<=g*g+.5&&n(_,m,v,l(_,v,m)<.1?e.glowstone:e.netherrack)}for(let m=-1;m<=1;m++)for(let g=-1;g<=1;g++)n(m,h,g,e.glowstone);let a=Math.floor(h*.75),r=Math.round((1-a/h)*4.2)+1,[c,u]=d(0,r);for(let m=a;m>=-1;m--)n(c,m,u,e.lava);let[f,p]=d(0,r+1);for(let m=-2;m<=2;m++)for(let g=-2;g<=2;g++)n(f+m,-1,p+g,e.lava);break}case"ancient_portal":{let h=e.sculk??e.dark_prismarine,a=e.sculk_catalyst??e.prismarine,r=e.deepslate??e.basalt,c=e.deepslate_bricks??e.stone_brick,u=e.soul_lantern??e.blue_ice,f=e.calcite??e.tc_white,p=10,m=20;o(-p-4,-5,-5,p+4,0,5,(g,_,v)=>{let x=l(g,v,_);return x<.34?h:x<.44?a:x<.76?c:r}),o(-p-2,1,-4,p+2,1,4,(g,_,v)=>Math.abs(v)===4?h:l(g,v,2)<.22?a:c);for(let g=0;g<3;g++)for(let _=-5;_<=5;_++){let[v,x]=d(_,5+g),[b,M]=d(_,-5-g);n(v,1-g,x,c),n(b,1-g,M,c)}for(let g=2;g<=m;g++)for(let _ of[-p,p])for(let v=-2;v<=2;v++)for(let x=-2;x<=2;x++){if(Math.abs(v)===2&&Math.abs(x)===2&&g>6)continue;let[b,M]=d(_+v,x),A=Math.abs(x)===2&&g%4===0;n(b,g,M,v===0&&x===0&&(g===6||g===12||g===17)?u:A?h:g%3===0?c:r)}for(let g=-p-4;g<=p+4;g++){let _=m+(Math.abs(g)>p-2?5:Math.abs(g)<3?3:1);for(let v=m-2;v<=_;v++)for(let x=-2;x<=2;x++){if(Math.abs(x)===2&&v===_)continue;let[b,M]=d(g,x),A=Math.abs(g)===3&&v===m+1&&Math.abs(x)===2,w=v===m-2&&Math.abs(g)<p-2&&(g&1)===0&&Math.abs(x)<=1;n(b,v,M,A?u:w?f:v===_?c:l(g,v,x)<.28?h:r)}}for(let g of[-p+2,-4,4,p-2])for(let _ of[-4,4]){let[v,x]=d(g,_);n(v,2,x,c),n(v,3,x,h),n(v,4,x,u),n(v,5,x,c)}for(let g=0;g<48;g++){let _=Math.round((l(g,1,5)-.5)*(p*2+8)),v=Math.round((l(g,2,5)-.5)*12),[x,b]=d(_,v);n(x,2,b,l(g,3,5)<.24?a:h)}break}case"ancient_viaduct":{let h=e.sculk??e.dark_prismarine,a=e.sculk_catalyst??e.prismarine,r=e.deepslate??e.basalt,c=e.deepslate_bricks??e.stone_brick,u=e.soul_lantern??e.blue_ice,f=12,p=14;for(let _ of[-10,0,10])for(let v=-8;v<=f;v++){let x=v<1||v>=f-2;for(let b=-1;b<=1;b++)for(let M=-2;M<=2;M++){if(!x&&Math.abs(M)===2&&Math.abs(b)===1)continue;let[A,w]=d(_+b,M),O=b===0&&Math.abs(M)===2&&(v===4||v===9)?u:v<=0&&l(_+b,v,M)<.42?l(_,M,3)<.2?a:h:v%3===0?c:r;n(A,v,w,O)}}for(let _=-p;_<=p;_++){let v=Math.min(Math.abs(_+10),Math.abs(_),Math.abs(_-10)),x=f-Math.max(1,Math.round(4-v*.65));if(!(_>6&&_<9&&l(_,1,7)<.75))for(let b=x;b<=f+2;b++)for(let M=-2;M<=2;M++){if(b>f&&Math.abs(M)<2||b===f+2&&((_&1)===1||l(_,M,9)<.35))continue;let[A,w]=d(_,M);n(A,b,w,b===f?c:l(_,b,M)<.22?h:r)}}for(let _=f+1;_<=f+9;_++)for(let v=-2;v<=2;v++)for(let x=-2;x<=2;x++){if(!(Math.abs(v)===2||Math.abs(x)===2)||_>f+6&&l(v,_,x)<.42)continue;let[M,A]=d(-10+v,x);n(M,_,A,_%2===0?c:r)}let[m,g]=d(-10,0);n(m,f+1,g,h),n(m,f+2,g,c),n(m,f+3,g,u);for(let _=1;_<=10;_++)for(let v=-1;v<=1;v++){let[x,b]=d(v,2+_),M=f-_;n(x,M,b,c),M>-2&&n(x,M-1,b,r)}break}case"sculk_shrine":{let h=e.sculk??e.dark_prismarine,a=e.sculk_catalyst??e.prismarine,r=e.deepslate??e.basalt,c=e.deepslate_bricks??e.stone_brick,u=e.soul_lantern??e.blue_ice,f=6;for(let p=-f;p<=f;p++)for(let m=-f;m<=f;m++){let g=p*p+m*m;if(g>f*f)continue;let _=l(p,m,2);n(p,0,m,_<.45?h:_<.65?a:c),g<=12&&n(p,1,m,_<.4?h:r)}n(0,2,0,c),n(0,3,0,h),n(0,4,0,a),n(0,5,0,u),n(0,6,0,c);for(let[p,m]of[[4,0],[-4,0],[0,4],[0,-4]])n(p,1,m,c),n(p,2,m,h),n(p,3,m,a),n(p,4,m,u);break}case"dripstone_cluster":{let h=e.dripstone??e.tc_brown,a=e.tuff??e.stone,r=e.deepslate??e.stone;for(let u=-7;u<=7;u++)for(let f=-7;f<=7;f++){let p=u*u+f*f;p>49||(p<=18?(n(u,-1,f,r),n(u,0,f,p<=10?e.water:l(u,f,19)<.55?h:a)):l(u,f,20)<.72&&n(u,0,f,l(u,f,21)<.55?h:a))}let c=26+Math.floor(t.r*8);for(let u=-2;u<=c;u++){let f=Math.abs(u/c-.5)*2,p=f>.72?3:f>.42?2:f>.14?1:0;for(let m=-p;m<=p;m++)for(let g=-p;g<=p;g++){if(Math.abs(m)+Math.abs(g)>p+(f>.85?1:0))continue;let _=l(m,u,g);n(m,u,g,u<=1&&_<.35?a:_<.82?h:e.tc_brown)}}for(let u=0;u<12;u++){let f=u/12*Math.PI*2+t.r*2.5,p=3.2+l(u,1,14)*4.8,m=Math.round(Math.cos(f)*p),g=Math.round(Math.sin(f)*p),_=6+Math.floor(Math.pow(l(u,3,14),1.15)*18);for(let v=-2;v<=_;v++){let x=v<_*.25?2:v<_*.62?1:0;for(let b=-x;b<=x;b++)for(let M=-x;M<=x;M++){if(Math.abs(b)+Math.abs(M)>x)continue;let A=l(m+b,v,g+M),w=v<=0&&A<.38?a:A<.82?h:e.tc_brown;n(m+b,v,g+M,w)}}}n(4,1,-3,e.shroomlight),n(-4,1,3,e.shroomlight);break}case"magma_fissure":{let h=e.dripstone??e.tc_brown,a=e.deepslate??e.basalt,r=e.tuff??e.stone,c=9;for(let u=-c;u<=c;u++)for(let f=-4;f<=4;f++){let[p,m]=d(u,f);if(Math.abs(f)<=1)n(p,-2,m,e.obsidian),n(p,-1,m,e.lava),n(p,0,m,e.lava);else{let g=1+Math.floor(l(u,f,31)*4);for(let _=-2;_<=g;_++){let v=l(u,_,f),x=v<.08?e.shroomlight:v<.48?h:v<.78?e.basalt:r;n(p,_,m,x)}}}for(let u of[-4,4]){let[f,p]=d(u,-3),m=12+Math.floor(l(u,3,33)*10);for(let g=0;g<=m;g++){let _=g<m*.35?2:g<m*.7?1:0;for(let v=-_;v<=_;v++)for(let x=-_;x<=_;x++)Math.abs(v)+Math.abs(x)>_||n(f+v,g,p+x,g<2?e.basalt:h)}}for(let u=-1;u<=1;u++){let[f,p]=d(u,-4),[m,g]=d(u,-3);for(let _=-1;_<=20;_++)n(f,_,p,_%5===0?e.obsidian:a),_<=18&&(u===0||_<14)&&n(m,_,g,e.lava)}break}case"amethyst_geode":{let h=e.amethyst??e.coral_purple,a=e.calcite??e.tc_white,r=e.deepslate??e.basalt,c=8;for(let u=-1;u<=c*2-1;u++){let f=u-c+1;for(let p=-c;p<=c;p++)for(let m=-c;m<=c;m++){let g=Math.hypot(p,f,m);if(g>c+.45||g<c-2.6)continue;let[_,v]=d(p,m);_>1&&f>-2||(g>c-.9?n(_,u,v,l(p,u,m)<.62?e.basalt:e.obsidian):g>c-1.75?n(_,u,v,a):n(_,u,v,h))}}for(let[u,f,p]of[[0,0,5],[-2,1,4],[1,-2,3],[-2,-2,4],[-1,3,3]]){let[m,g]=d(u,f);for(let _=1;_<=p;_++)n(m,_,g,h)}for(let u=1;u<=4;u++)for(let f=-2;f<=2;f++){let[p,m]=d(u,f);n(p,-1,m,r),Math.abs(f)<=1&&u<=3&&n(p,0,m,e.water)}n(0,1,0,e.shroomlight);break}case"lush_waterfall":{let h=e.deepslate??e.stone,a=e.tuff??e.stone,r=e.azalea_leaves??e.moss,c=18+Math.floor(t.r*8),u=7;for(let _=-2;_<=c;_++){let v=Math.max(2,Math.round(5.5-_/(c+2)*2.4));for(let x=-u;x<=u;x++)if(!(Math.abs(x)===u&&_>c*.65))for(let b=-v;b<=0;b++){let[M,A]=d(x,b),w=l(x,_,b),N=_%5===0&&b===0,O=_>=c-1?w<.45?r:e.moss:N?e.moss:_<=2?w<.55?e.clay:e.moss:w<.3?e.moss:w<.55?a:w<.8?e.stone:h;n(M,_,A,O)}}let[f,p]=d(-4,-1);for(let _=c;_<=c+4;_++)n(f,_,p,e.tree);for(let _=-2;_<=2;_++)for(let v=-2;v<=2;v++)for(let x=0;x<=2;x++)_*_+v*v+x*x>6||n(f+_,c+4+x,p+v,l(_,x,v)<.72?r:e.moss);for(let _=0;_<=c;_++)for(let v=-2;v<=2;v++){if(Math.abs(v)===2&&_>c*.55)continue;let[x,b]=d(v,1);n(x,_,b,e.water)}for(let _=-6;_<=6;_++)for(let v=1;v<=7;v++){let x=_*_*.75+(v-3.5)*(v-3.5);if(x>22)continue;let[b,M]=d(_,v);n(b,-1,M,x<=5?e.prismarine:e.clay),n(b,0,M,x<=12?e.water:l(_,v,4)<.52?e.moss:e.clay)}let[m,g]=d(0,0);n(m,3,g,e.glowstone),n(m,c-2,g,e.shroomlight);break}case"lighthouse":{o(-4,-5,-4,4,1,4,(a,r,c)=>l(a,c,r)<.35?e.cobble:e.stone_brick);for(let a=2;a<=20;a++){let r=a<10?3:2,c=Math.floor(a/3)&1?e.wool_white:e.wool_red;for(let u=-r;u<=r;u++)for(let f=-r;f<=r;f++)u*u+f*f>r*r+1||n(u,a,f,c)}o(-3,21,-3,3,21,3,e.stone_brick);for(let a=22;a<=24;a++)for(let r=-2;r<=2;r++)for(let c=-2;c<=2;c++){let u=Math.abs(r)===2||Math.abs(c)===2;n(r,a,c,u?e.glass:e.glowstone)}o(-2,25,-2,2,25,2,e.wool_red),o(-1,26,-1,1,26,1,e.wool_red),n(0,27,0,e.glowstone);break}case"sailboat":{for(let a=-7;a<=7;a++){let r=Math.abs(a)>5?0:Math.abs(a)>3?1:2;for(let c=-r;c<=r;c++){let[u,f]=d(a,c);n(u,0,f,e.planks),(Math.abs(c)===r||Math.abs(a)===7)&&n(u,1,f,e.pine_planks)}}for(let a=1;a<=11;a++){let[r,c]=d(0,0);n(r,a,c,e.tree)}for(let a=3;a<=10;a++){let r=a<5?3:a<8?4:2;for(let c=1;c<=r;c++){let[u,f]=d(c,c===r?1:0);n(u,a,f,a===6||a===7?e.wool_red:e.wool_white)}}break}case"buoy":{o(-1,0,-1,1,0,1,e.wool_red),n(0,1,0,e.wool_white),n(0,2,0,e.wool_red),n(0,3,0,e.glowstone);break}case"torii_shrine":{for(let h of[-4,4]){let[a,r]=d(h,0);o(a-1,-3,r-1,a+1,0,r+1,e.stone_brick);for(let c=1;c<=9;c++)n(a,c,r,e.crimson_stem)}for(let h=-6;h<=6;h++){let[a,r]=d(h,0);n(a,7,r,e.crimson_stem),n(a,9,r,e.crimson_stem),n(a,10,r,Math.abs(h)>=5?e.darkoak:e.obsidian),Math.abs(h)===6&&n(a,11,r,e.darkoak)}for(let h of[-6,6]){let[a,r]=d(h,3);n(a,0,r,e.mossycobble),n(a,1,r,e.cobble),n(a,2,r,e.shroomlight),n(a,3,r,e.stone_brick)}break}case"obsidian_spire":{let h=22+Math.floor(t.r*18);for(let a=-3;a<=h;a++){let r=Math.max(0,Math.round((1-a/(h+2))*3.6));for(let c=-r;c<=r;c++)for(let u=-r;u<=r;u++){if(c*c+u*u>r*r+.6)continue;let f=l(c,a,u);n(c,a,u,f<.08?e.shroomlight:f<.14?e.glowstone:f<.3?e.basalt:e.obsidian)}}n(0,h+1,0,e.glowstone);break}case"prismarine_arch":{let h=e.prismarine_bricks??e.prismarine,a=e.sea_lantern??e.glowstone,r=6+Math.floor(t.r*3),c=10+Math.floor(t.r*4);for(let u=-r;u<=r;u++){let f=Math.round(c*Math.cos(u/(r+1)*(Math.PI*.5))),m=Math.abs(u)>=r-1?-3:Math.max(f-2,3);for(let g=m;g<=f;g++)for(let _=-1;_<=1;_++){let[v,x]=d(u,_),b=_===0&&g===f&&Math.abs(u)%3===0;n(v,g,x,b?a:u+g&1?h:e.dark_prismarine)}}break}case"glacial_ridge":{let h=7+Math.floor(t.r*4);for(let a=-h;a<=h;a++){let r=Math.round((1-Math.abs(a)/(h+2))*(14+t.r*10)+l(a,1,8)*5);for(let c=-3;c<=r;c++){let u=c<r*.45?2:c<r*.8?1:0;for(let f=-u;f<=u;f++){let[p,m]=d(a,f),g=c>=r-1?e.snow:l(a,c,f)<.35?e.blue_ice:e.packed_ice;n(p,c,m,g)}}}break}case"mesa_arch":{let h=6+Math.floor(t.r*3),a=8+Math.floor(t.r*5),r=[e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_brown,e.tc_orange];for(let c=-h;c<=h;c++){let u=Math.round(a*Math.cos(c/(h+1)*(Math.PI*.5))),p=Math.abs(c)>=h-1?-3:Math.max(u-3,2);for(let m=p;m<=u;m++){let g=r[(Math.floor(m/2)%r.length+r.length)%r.length];for(let _=-1;_<=1;_++){let[v,x]=d(c,_);n(v,m,x,g)}}}break}case"bamboo_grove":{o(-2,-1,-2,2,0,2,e.mossycobble);for(let h=0;h<14;h++){let a=Math.round((l(h,1,15)-.5)*10),r=Math.round((l(h,2,15)-.5)*10),c=8+Math.floor(l(h,3,15)*10);for(let u=0;u<=c;u++)n(a,u,r,u%3===0?e.moss:e.cactus);n(a+1,c-1,r,e.jungleleaves),n(a-1,c,r,e.jungleleaves),n(a,c+1,r,e.jungleleaves)}break}case"desert_oasis":{for(let a=-6;a<=6;a++)for(let r=-6;r<=6;r++){let c=a*a+r*r;c<=14?(n(a,-1,r,e.sand),n(a,0,r,e.water)):c<=32&&n(a,0,r,l(a,r,6)<.7?e.grass:e.sandstone)}for(let[a,r,c]of[[4,2,1],[-4,1,-1],[0,-5,1]]){let u=a;for(let f=1;f<=8;f++)f===5&&(u+=c),n(u,f,r,e.jungletree);for(let[f,p]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1]])n(u+f,9,r+p,e.leaves),n(u+f*2,8,r+p*2,e.leaves);n(u,9,r,e.leaves)}break}case"sandstone_arch":{let h=6+Math.floor(t.r*3),a=9+Math.floor(t.r*4);for(let r=-h;r<=h;r++){let c=Math.round(a*Math.cos(r/(h+1)*(Math.PI*.5))),f=Math.abs(r)>=h-1?-3:Math.max(c-2,3);for(let p=f;p<=c;p++)for(let m=-1;m<=1;m++){let[g,_]=d(r,m);n(g,p,_,p===c?e.desert_sandstone:l(r,p,m)<.35?e.sandstone_block:e.sandstone)}}break}case"windmill":{o(-3,-4,-3,3,2,3,(u,f,p)=>l(u,p,f)<.4?e.cobble:e.stone_brick);for(let u=3;u<=14;u++){let f=u<9?2:1;for(let p=-f;p<=f;p++)for(let m=-f;m<=f;m++){let g=Math.abs(p)===f&&Math.abs(m)===f;n(p,u,m,g?e.tree:e.planks)}}o(-2,15,-2,2,15,2,e.pine_planks),n(0,16,0,e.pine_planks);let a=12,[r,c]=d(0,-3);n(r,a,c,e.tree);for(let u=1;u<=6;u++)for(let[f,p]of[[u,0],[-u,0],[0,u],[0,-u]]){let[m,g]=d(f,-3);if(n(m,a+p,g,e.tree),u>=2){let[_,v]=d(f+(p?1:0),-3);n(_,a+p+(f?1:0),v,e.wool_white)}}break}case"stone_ruin":{for(let a=-4;a<=4;a++)for(let r=-4;r<=4;r++)l(a,r,1)<.65&&n(a,0,r,l(a,r,2)<.45?e.mossycobble:e.stone_brick);for(let[a,r]of[[-4,-4],[4,-4],[-4,4],[4,4]]){let c=4+Math.floor(l(a,r,3)*5);for(let u=1;u<=c;u++)n(a,u,r,l(a,u,r)<.4?e.mossycobble:e.stone_brick)}for(let a=-4;a<=4;a++){let[r,c]=d(a,-4);n(r,5,c,e.stone_brick),l(a,5,9)<.4&&n(r,4,c,e.vine)}break}case"waterfall_cliff":{let h=14+Math.floor(t.r*9),a=5,r=y.st==="peaks",c=y.st==="cherry",u=y.st==="jungle";for(let f=-3;f<=h;f++){let p=Math.max(2,Math.round(5-f/(h+2)*2.5));for(let m=-a;m<=a;m++)if(!(Math.abs(m)===a&&f>h*.65))for(let _=-p;_<=0;_++){let[v,x]=d(m,_),b=l(m,f,_),M=f===h?r?e.snow:c?e.moss:e.grass:r&&f>h-3?e.snow:b<.25?e.mossycobble:b<.45?e.cobble:e.stone;n(v,f,x,M)}}for(let f=0;f<=h;f++)for(let p=-1;p<=1;p++){if(Math.abs(p)===1&&f>h-2)continue;let[m,g]=d(p,1);n(m,f,g,e.water)}for(let f=-4;f<=4;f++)for(let p=1;p<=5;p++){let m=f*f+(p-2.5)*(p-2.5);if(m>13)continue;let[g,_]=d(f,p);n(g,-1,_,e.clay),n(g,0,_,m<=6?e.water:l(f,p,4)<.32?e.snow:e.mossycobble)}if(c||u)for(let f of[-a+1,a-1]){let[p,m]=d(f,0);for(let g=1;g<=4;g++)n(p,h-g,m,c?e.cherry_leaves:e.vine)}break}case"nether_fortress_arch":{let h=e.blackstone??e.basalt,a=e.gilded_blackstone??h,r=e.chain,c=e.lantern??e.shroomlight,u=7,f=16;for(let p of[-u,u]){for(let _=-5;_<=f+2;_++)for(let v=-1;v<=1;v++)for(let x=-2;x<=2;x++){let[b,M]=d(p+v,x),A=_===f+2&&(Math.abs(v)===1||Math.abs(x)===2);n(b,_,M,A?l(p+v,_,x)<.35?a:h:l(p+v,_,x)<.32?h:e.nether_brick)}let[m,g]=d(p,0);n(m,f+3,g,e.shroomlight),n(m,f+4,g,e.glowstone)}for(let p=-u;p<=u;p++){for(let m=-2;m<=2;m++){let[g,_]=d(p,m);n(g,f-2,_,Math.abs(m)===2?h:e.nether_brick),n(g,f-1,_,Math.abs(m)===2?l(p,m,5)<.2?a:h:e.nether_brick),Math.abs(m)===2&&!(p&1)&&n(g,f,_,h)}if(r!=null&&(p===-3||p===0||p===3)){let[m,g]=d(p,0);n(m,f-3,g,r),n(m,f-4,g,r),n(m,f-5,g,c)}}for(let p of[-u+2,u-2]){let[m,g]=d(p,0);for(let _=-2;_<=f-3;_++)n(m,_,g,e.lava)}break}case"coral_arch":{let h=e.sea_lantern??e.glowstone,a=7+Math.floor(t.r*3),r=11+Math.floor(t.r*4),c=[e.coral_blue,e.coral_pink,e.coral_purple,e.coral_yellow,e.coral_red??e.coral_pink];for(let u=-a;u<=a;u++){let f=Math.round(r*Math.cos(u/(a+1)*(Math.PI*.5))),m=Math.abs(u)>=a-1?-3:Math.max(f-2,3);for(let g=m;g<=f+1;g++)for(let _=-1;_<=1;_++){let[v,x]=d(u,_),b=_===0&&g===f&&Math.abs(u)%3===0,M=c[(Math.floor((u+g+20)/2)%5+5)%5];n(v,g,x,b?h:M)}}break}case"ice_spire_cluster":{for(let h=0;h<6;h++){let a=Math.round((l(h,1,27)-.5)*11),r=Math.round((l(h,2,27)-.5)*11),c=10+Math.floor(l(h,3,27)*16);for(let u=-2;u<=c;u++){let f=u<c*.3?2:u<c*.68?1:0;for(let p=-f;p<=f;p++)for(let m=-f;m<=f;m++){if(Math.abs(p)+Math.abs(m)>f)continue;let g=u>=c-1?e.snow:p===0&&m===0&&u<c-2?e.blue_ice:e.packed_ice;n(a+p,u,r+m,g)}}}n(0,1,0,e.packed_ice),n(0,2,0,e.glowstone),n(0,3,0,e.blue_ice);break}case"plains_cottage":{o(-5,-4,-4,5,0,4,(h,a,r)=>l(h,r,a)<.45?e.cobble:e.stone_brick);for(let h=1;h<=4;h++)for(let a=-4;a<=4;a++)for(let r=-3;r<=3;r++){if(!(Math.abs(a)===4||Math.abs(r)===3))continue;let u=Math.abs(a)===4&&Math.abs(r)===3,f=(h===2||h===3)&&(Math.abs(a)===2&&Math.abs(r)===3||Math.abs(r)===1&&Math.abs(a)===4),[p,m]=d(a,r);n(p,h,m,u?e.tree:f?e.glass:e.planks)}n(0,2,0,e.glowstone),n(0,3,0,e.glowstone);for(let h=0;h<=4;h++)for(let a=-5;a<=5;a++)for(let r=-4+h;r<=4-h;r++){if(h>0&&Math.abs(a)<5&&Math.abs(r)<4-h)continue;let[c,u]=d(a,r);n(c,5+h,u,Math.abs(a)===5?e.tree:e.pine_planks)}for(let h=5;h<=7;h++)for(let a=-2;a<=0;a++){let[r,c]=d(h,a);n(r,1,c,e.dry_grass),h===6&&a===-1&&n(r,2,c,e.dry_grass)}break}case"coastal_villa":{o(-5,-5,-4,5,0,4,(h,a,r)=>l(h,r,a)<.4?e.cobble:e.stone_brick);for(let h=1;h<=6;h++)for(let a=-4;a<=4;a++)for(let r=-3;r<=3;r++){if(Math.abs(a)!==4&&Math.abs(r)!==3)continue;let c=Math.abs(a)===4&&Math.abs(r)===3,u=(h===2||h===5)&&(Math.abs(a)===2||Math.abs(r)===1),[f,p]=d(a,r);n(f,h,p,c?e.sandstone_block:u?e.glass:e.wool_white)}n(0,2,0,e.glowstone),n(0,5,0,e.glowstone);for(let h=0;h<=3;h++)for(let a=-5+h;a<=5-h;a++)for(let r=-4+h;r<=4-h;r++){let[c,u]=d(a,r);n(c,7+h,u,e.brick)}break}case"taiga_cabin":{o(-5,-4,-4,5,0,4,(u,f,p)=>l(u,p,f)<.5?e.mossycobble:e.cobble);for(let u=1;u<=4;u++)for(let f=-4;f<=4;f++)for(let p=-3;p<=3;p++){if(Math.abs(f)!==4&&Math.abs(p)!==3)continue;let m=u===2&&(Math.abs(f)===1||Math.abs(p)===0),[g,_]=d(f,p);n(g,u,_,m?e.glass:u===1?e.mossycobble:e.pine)}n(0,2,0,e.glowstone);for(let u=0;u<=4;u++)for(let f=-5;f<=5;f++)for(let p=-4+u;p<=4-u;p++){let[m,g]=d(f,p);n(m,5+u,g,y.st==="peaks"&&u>=2?e.snow:e.pine_planks)}let[h,a]=d(3,2);for(let u=1;u<=11;u++)n(h,u,a,u%3===0?e.mossycobble:e.cobble);let[r,c]=d(0,-4);n(r,1,c,e.pine),n(r,2,c,e.shroomlight);break}case"woodland_tower":{o(-5,-4,-5,5,1,5,(h,a,r)=>l(h,r,a)<.4?e.mossycobble:e.cobble);for(let h=2;h<=11;h++)for(let a=-4;a<=4;a++)for(let r=-4;r<=4;r++){if(Math.abs(a)!==4&&Math.abs(r)!==4)continue;let c=Math.abs(a)===4&&Math.abs(r)===4,u=(h===4||h===5||h===8||h===9)&&(Math.abs(a)<=1||Math.abs(r)<=1);n(a,h,r,c?e.darkoak:u?e.glass:h===6?e.darkoak:e.planks)}n(0,4,0,e.glowstone),n(0,8,0,e.glowstone);for(let h=0;h<=4;h++)for(let a=-5+h;a<=5-h;a++)for(let r=-5+h;r<=5-h;r++)n(a,12+h,r,h===0?e.cobble:e.darkoak);break}case"cherry_pagoda":{o(-5,-3,-5,5,0,5,e.stone_brick);let h=[[4,1,4],[3,6,4],[2,11,3]];for(let[a,r,c]of h){for(let f=r;f<r+c;f++){for(let p of[-a,a])for(let m of[-a,a])n(p,f,m,e.crimson_stem);f===r+1&&n(0,f,0,e.shroomlight)}let u=a+2;for(let f=-u;f<=u;f++)for(let p=-u;p<=u;p++){if(Math.max(Math.abs(f),Math.abs(p))<a)continue;let m=Math.abs(f)===u&&Math.abs(p)===u;n(f,r+c+(m?1:0),p,m?e.cherry_leaves:e.darkoak)}}n(0,15,0,e.shroomlight),n(0,16,0,e.crimson_stem);break}case"mineshaft_portal":{let h=[e.tc_orange,e.tc_red,e.tc_yellow,e.tc_white,e.tc_brown];for(let c=-2;c<=7;c++){let u=h[(Math.floor(c/2)%h.length+h.length)%h.length];for(let f=-5;f<=5;f++)for(let p=-4;p<=1;p++){if(Math.abs(f)<=2&&c>=0&&c<=4&&p>=-2)continue;let[m,g]=d(f,p);n(m,c,g,l(f,c,p)<.08?e.coral_yellow:u)}}for(let c of[-3,3])for(let u=0;u<=5;u++){let[f,p]=d(c,2);n(f,u,p,e.darkoak)}for(let c=-3;c<=3;c++){let[u,f]=d(c,2);n(u,5,f,e.darkoak)}let[a,r]=d(0,2);n(a,4,r,e.glowstone);break}case"ruined_portal":{let h=e.amethyst??e.coral_purple;o(-6,-3,-4,6,0,4,(a,r,c)=>{let u=l(a,c,r);return u<.25?e.netherrack:u<.48?e.obsidian:u<.6?e.glowstone:e.nether_brick});for(let a=1;a<=13;a++)for(let r of[-4,4]){let[c,u]=d(r,0);a>10&&r>0&&l(r,a,1)<.5||n(c,a,u,a===13?e.coral_yellow:e.obsidian)}for(let a=-4;a<=4;a++){let[r,c]=d(a,0);a<=2&&n(r,13,c,a===0?e.coral_yellow:e.obsidian)}for(let a=1;a<=11;a++)for(let r=-3;r<=3;r++){if(a>9&&r>1)continue;let[c,u]=d(r,0);n(c,a,u,h)}break}}return i}var ye=6,re=32,Ji=class{constructor(t){let e=t.length,i=[];for(let m=0;m<e;m++){let g=t[(m-1+e)%e],_=t[m],v=t[(m+1)%e],x=t[(m+2)%e];for(let b=0;b<16;b++){let M=b/16,A=M*M,w=A*M,N=(O,E,S,R)=>.5*(2*E+(-O+S)*M+(2*O-5*E+4*S-R)*A+(-O+3*E-3*S+R)*w);i.push([N(g[0],_[0],v[0],x[0]),N(g[1],_[1],v[1],x[1])])}}i.push(i[0]);let n=[0];for(let m=1;m<i.length;m++)n.push(n[m-1]+Math.hypot(i[m][0]-i[m-1][0],i[m][1]-i[m-1][1]));let s=n[n.length-1],o=Math.floor(s);this.N=o;let l=this.X=new Float32Array(o),d=this.Z=new Float32Array(o),h=0;for(let m=0;m<o;m++){let g=m/o*s;for(;n[h+1]<g;)h++;let _=(g-n[h])/Math.max(1e-6,n[h+1]-n[h]);l[m]=rt(i[h][0],i[h+1][0],_),d[m]=rt(i[h][1],i[h+1][1],_)}let a=this.TX=new Float32Array(o),r=this.TZ=new Float32Array(o);for(let m=0;m<o;m++){let g=(m-2+o)%o,_=(m+2)%o,v=l[_]-l[g],x=d[_]-d[g],b=Math.hypot(v,x)||1;a[m]=v/b,r[m]=x/b}this.H=new Float32Array(o),this._computeCurvature();let c=1e9,u=-1e9,f=1e9,p=-1e9;for(let m=0;m<o;m++)c=Math.min(c,l[m]),u=Math.max(u,l[m]),f=Math.min(f,d[m]),p=Math.max(p,d[m]);this.bounds={minX:c,maxX:u,minZ:f,maxZ:p},this._buildGrid(),this.q={d:1e9,s:0,i:0,lat:0,h:0},this._q2={d:1e9,s:0,i:0,lat:0,h:0}}_computeCurvature(){let t=this.N,e=this.TX,i=this.TZ,n=new Float32Array(t),s=this.K=new Float32Array(t);for(let r=0;r<t;r++){let c=(r-4+t)%t,u=(r+4)%t;n[r]=(e[c]*i[u]-i[c]*e[u])*.125}for(let r=0;r<t;r++){let c=0;for(let u=-3;u<=3;u++)c+=n[(r+u+t)%t];s[r]=c/7}let o=this.kerbP=new Uint8Array(t),l=this.kerbM=new Uint8Array(t),d=.0048;for(let r=0;r<t;r++){let c=s[r];if(c>d){for(let u=-8;u<=10;u++)o[(r+u+t)%t]=1;for(let u=2;u<=24;u++)l[(r+u+t)%t]=1}else if(c<-d){for(let u=-8;u<=10;u++)l[(r+u+t)%t]=1;for(let u=2;u<=24;u++)o[(r+u+t)%t]=1}}let h=new Float32Array(t),a=this.raceLat=new Float32Array(t);for(let r=0;r<t;r++)h[r]=dt(s[r]*78,-.72,.72);for(let r=0;r<t;r++){let c=0;for(let u=-8;u<=8;u++)c+=h[(r+u+t)%t];a[r]=c/17}}setHeights(t,e,i=.085){let n=this.N,s=new Float32Array(n);for(let p=0;p<n;p++)s[p]=t(this.X[p],this.Z[p]);let o=(p,m)=>{let g=Math.ceil(m*2.5),_=[],v=0;for(let b=-g;b<=g;b++){let M=Math.exp(-.5*(b/m)**2);_.push(M),v+=M}let x=new Float32Array(n);for(let b=0;b<n;b++){let M=0;for(let A=-g;A<=g;A++)M+=p[(b+A+n)%n]*_[A+g];x[b]=M/v}return x},l=o(s,28),d=8,h=Math.floor(n/d),a=.0011*d*d,r=i*d,c=new Float32Array(h),u=new Float32Array(h);for(let p=0;p<h;p++)u[p]=Math.max(e,l[Math.floor(p*n/h)]),c[p]=u[p];for(let p=0;p<900;p++){if(p<600)for(let m=0;m<h;m++)c[m]+=(u[m]-c[m])*.02;for(let m=0;m<h;m++){let g=c[(m-1+h)%h],_=c[(m+1)%h],v=g-2*c[m]+_;v>a?c[m]+=(v-a)/2:v<-a&&(c[m]+=(v+a)/2)}for(let m=1;m<h*2;m++){let g=c[(m-1)%h],_=m%h;c[_]=dt(c[_],g-r,g+r)}for(let m=h*2;m>0;m--){let g=c[(m+1)%h],_=m%h;c[_]=dt(c[_],g-r,g+r)}for(let m=0;m<h;m++)c[m]=Math.max(c[m],e)}let f=new Float32Array(n);for(let p=0;p<n;p++){let m=p*h/n,g=Math.floor(m),_=m-g,v=c[(g-1+h)%h],x=c[g%h],b=c[(g+1)%h],M=c[(g+2)%h];f[p]=.5*(2*x+(-v+b)*_+(2*v-5*x+4*b-M)*_*_+(-v+3*x-3*b+M)*_*_*_)}f=o(f,6),this.H.set(f)}_buildGrid(){let s=this.bounds,o=this.N;this.gx0=Math.floor(s.minX-360),this.gz0=Math.floor(s.minZ-360),this.gw=Math.ceil((s.maxX-s.minX+2*360)/4),this.gh=Math.ceil((s.maxZ-s.minZ+2*360)/4);let l=this.gw*this.gh,d=this.gIdx=new Int32Array(l).fill(-1),h=this.gIdx2=new Int32Array(l).fill(-1),a=this.gDist=new Float32Array(l).fill(1e18),r=new Float32Array(l).fill(1e18),c=Math.ceil(340/4),u=(f,p)=>{let m=Math.abs(f-p);return Math.min(m,o-m)>36};for(let f=0;f<o;f+=2){let p=this.X[f],m=this.Z[f],g=Math.floor((p-this.gx0)/4),_=Math.floor((m-this.gz0)/4);for(let v=-c;v<=c;v++){let x=_+v;if(x<0||x>=this.gh)continue;let b=this.gz0+(x+.5)*4-m,M=b*b;if(!(M>340*340))for(let A=-c;A<=c;A++){let w=g+A;if(w<0||w>=this.gw)continue;let N=this.gx0+(w+.5)*4-p,O=N*N+M,E=x*this.gw+w;if(O<a[E]){let S=d[E];S>=0&&a[E]<2304&&u(f,S)&&a[E]<r[E]&&(r[E]=a[E],h[E]=S),a[E]=O,d[E]=f}else O<2304&&O<r[E]&&d[E]>=0&&u(f,d[E])&&(r[E]=O,h[E]=f)}}}this.G=4}setCrossing(t,e,i){this.cross={iLow:t,iUp:e,R:i,x:(this.X[t]+this.X[e])/2,z:(this.Z[t]+this.Z[e])/2},this.qa={d:1e9,s:0,i:0,lat:0,h:0},this.qb={d:1e9,s:0,i:0,lat:0,h:0},this.hint=null}_nearWin(t,e,i,n){let s=this.N,o=this.X,l=this.Z,d=1e18,h=i;for(let a=-200;a<=200;a++){let r=(i+a+s)%s,c=t-o[r],u=e-l[r],f=c*c+u*u;f<d&&(d=f,h=r)}return this._proj(t,e,h,n)}_nearAround(t,e,i,n){let s=this.N,o=this.X,l=this.Z,d=1e18,h=i;for(let a=-10;a<=10;a++){let r=(i+a+s)%s,c=t-o[r],u=e-l[r],f=c*c+u*u;f<d&&(d=f,h=r)}return this._proj(t,e,h,n)}near(t,e,i=!0){let n=this.cross;if(n){let s=t-n.x,o=e-n.z;if(s*s+o*o<85*85){let l=this._nearWin(t,e,n.iLow,this.qa),d=this._nearWin(t,e,n.iUp,this.qb),h;if(i&&this.hint!=null){let r=this.N,c=Math.min(Math.abs(l.s-this.hint),r-Math.abs(l.s-this.hint)),u=Math.min(Math.abs(d.s-this.hint),r-Math.abs(d.s-this.hint));h=c<=u?l:d}else h=l.d<n.R?l:d.d<l.d?d:l;let a=this.q;return a.d=h.d,a.s=h.s,a.i=h.i,a.lat=h.lat,a.h=h.h,a}}return this._near(t,e,i)}_near(t,e,i=!1){let n=this.q,s=Math.floor((t-this.gx0)/this.G),o=Math.floor((e-this.gz0)/this.G);if(s<0||o<0||s>=this.gw||o>=this.gh)return n.d=1e9,n.s=0,n.i=0,n.lat=0,n;let l=o*this.gw+s,d=this.gIdx[l];if(d<0)return n.d=1e9,n.s=0,n.i=0,n.lat=0,n;let h=this.N,a=this.X,r=this.Z;if(this.gDist[l]>60*60)return n.d=Math.hypot(t-a[d],e-r[d]),n.s=d,n.i=d,n.h=this.H[d],n.lat=0,n;this._nearAround(t,e,d,n);let c=this.gIdx2[l];if(c>=0){let u=this._nearAround(t,e,c,this._q2),f=u.d<n.d;if(i&&this.hint!=null&&n.d<14&&u.d<14){let p=Math.min(Math.abs(n.s-this.hint),h-Math.abs(n.s-this.hint));f=Math.min(Math.abs(u.s-this.hint),h-Math.abs(u.s-this.hint))<p}f&&(n.d=u.d,n.s=u.s,n.i=u.i,n.lat=u.lat,n.h=u.h)}return n}_proj(t,e,i,n){let s=this.N,o=this.X,l=this.Z,d=(i+1)%s,h=(i-1+s)%s,a,r,c,u=o[d]-o[i],f=l[d]-l[i],p=((t-o[i])*u+(e-l[i])*f)/(u*u+f*f||1);p<0?(u=o[i]-o[h],f=l[i]-l[h],p=dt(((t-o[h])*u+(e-l[h])*f)/(u*u+f*f||1),0,1),r=o[h]+u*p,c=l[h]+f*p,a=i-1+p):(p=Math.min(p,1),r=o[i]+u*p,c=l[i]+f*p,a=i+p),a<0&&(a+=s);let m=t-r,g=e-c;return n.d=Math.hypot(m,g),n.lat=u*g-f*m>0?n.d:-n.d,n.s=a,n.i=i,n.h=this.hAt(a),n}hAt(t){let e=this.N;t=(t%e+e)%e;let i=Math.floor(t),n=t-i;return rt(this.H[i],this.H[(i+1)%e],n)}};var gl={uTime:{value:0},uBump:{value:.7},uDeepDark:{value:0}};var jn=class{constructor(t,e,i,n){this.B=t,this.A=i,this.mats=n,this.st=t.style||t.key,this.noise=new fn(t.seed),this.noise2=new fn(t.seed+1e3),this.noise3=new fn(t.seed+2e3),this.water=t.water,this.lava=t.lava??-999,this.hw=(t.width||qs)/2,this.roadY=.048,this.flat=this.hw+5,t.sea&&this._coastSetup(t),this.track=new Ji(e),this.under=!!t.underwater,this.isCave=!!t.cave||this.st==="deepdark";let s=this.under?-999:Math.max(this.water,this.lava)+(t.lava?7:2.5);this.track.setHeights((u,f)=>this.terrainRaw(u,f,0),s,{taiga:.115,arctic:.06,plains:.03,shore:.1,darkforest:.03,cherry:.09,peaks:.05,ocean:.06,badlands:.1,meadow:.115,deepdark:.045}[this.st]??.1),t.bridge&&this._bridgeSetup(s),this.group=new wn,this.tiles=new Map,this.col={h:0,top:0,smooth:0,d:0,s:0,kind:0,sideTop:0,sub:0,deep:0,fluid:0,raw:0,band:0},this.pathTiles=t.path.map(u=>i[u]),this.treeGrid={desert:7,jungle:4,taiga:5,nether:5,arctic:5,shore:6,plains:6,darkforest:4,cherry:4,peaks:6,ocean:4,badlands:7,meadow:6,deepdark:6}[this.st]??6;let o=this.track;this.start={x:o.X[0],z:o.Z[0],tx:o.TX[0],tz:o.TZ[0]},this.cliff={desert:i.desert_stone,jungle:i.stone,taiga:i.stone,nether:i.netherrack,arctic:i.stone,shore:i.stone,plains:i.stone,darkforest:i.stone,cherry:i.stone,peaks:i.stone,ocean:i.stone,badlands:i.tc_orange,meadow:i.stone,deepdark:i.deepslate??i.basalt}[this.st]??i.stone,this.treeCache=new Map,this.decorCache=new Map,this.structGrid={desert:125,jungle:120,taiga:130,nether:112,arctic:118,shore:74,plains:140,darkforest:120,cherry:112,peaks:125,ocean:84,badlands:118,meadow:135,deepdark:108}[this.st]??130,this.structCache=new Map,this._structVoxKeys=[],this._fixedStructs=null,this.st==="shore"&&this._setupCoastLandmarks(),this.inflight=new Set,this.voxTreeMaxS=2,this.floraDensity=1,this.aoStrength=1,this.structMaxS=8,this.want=null,this.pool=null,this._uploadQueue=[],this.uploadBudgetMs=1.4,this.maxUploadsPerFrame=3,this._preloadCb=null,this._prevCx=null,this._prevCz=null,this._fwdX=o.TX[0],this._fwdZ=o.TZ[0],this._lookPath=[],this._want=new Map,this._todo=[],this._lastUpdateX=1e9,this._lastUpdateZ=1e9,this._lastUpdateRange=-1,this._lastUpdateDetail=-1,this._lastPending=1,this._backdropX=1e9,this._backdropZ=1e9;let l=(t.sunElev??(this.isCave?50:34))*Math.PI/180,d=(t.sunAz??200)*Math.PI/180;this._sunX=Math.cos(l)*Math.sin(d),this._sunY=Math.sin(l),this._sunZ=Math.cos(l)*Math.cos(d);let h=Math.hypot(this._sunX,this._sunZ)||1;if(this._sunStepX=this._sunX/h,this._sunStepZ=this._sunZ/h,this._sunTan=this._sunY/Math.max(.14,h),this.isCave)this._faceShade=[.88,.84,.93,.89,1,.74];else{let u=(f,p)=>dt(.855+.135*(f*this._sunX+p*this._sunZ),.71,.99);this._faceShade=[u(1,0),u(-1,0),u(0,1),u(0,-1),1,.72]}n&&n.solid&&(gl.uDeepDark.value=this.st==="deepdark"?1:0);let a=re+2,r=re+1;this._tileBufs={hg:new Float32Array(a*a),top:new Uint8Array(a*a),sideTop:new Uint8Array(a*a),sub:new Uint8Array(a*a),deep:new Uint8Array(a*a),fl:new Uint8Array(a*a),sm:new Uint8Array(a*a),band:new Uint8Array(a*a),dd:new Float32Array(a*a),ch:new Float32Array(r*r),fmask:new Uint8Array(re*re),tmask:new Uint8Array(re*re),hillSh:new Uint8Array(re*re)},this._voxMap=new Map;let c=this.st!=="nether";this._geoSolid=new Ue(8192,c),this._geoCeil=new Ue(2048,c),this._geoPlant=new Ue(512,c),this._geoWater=new Ue(256,!1),this._geoLava=new Ue(256,!1),this._roadMeshes=[],this._roadDisposables=[],this.backdropMesh=null,n&&n.solid&&typeof document<"u"&&(this._buildRoadMeshes(),this._buildBackdropMesh())}_buildRoadMeshes(){let t=this.track,e=t.N,i=this.hw,n=this.st,s=document.createElement("canvas");s.width=256,s.height=256;let o=s.getContext("2d"),l=o.createImageData(256,256),d=l.data,h=46,a=48,r=54;n==="nether"?(h=38,a=32,r=36):n==="deepdark"?(h=30,a=37,r=45):n==="desert"||n==="badlands"?(h=56,a=52,r=47):n==="ocean"||n==="shore"?(h=42,a=47,r=54):n==="arctic"&&(h=48,a=52,r=60);for(let at=0;at<256;at++)for(let ot=0;ot<256;ot++){let ut=ot/255,bt=ot>>1,It=at>>1,nt=U(bt,It,301)-.5,Ct=U(ot,at,307)-.5,xt=ot===84||ot===171?-7:0,Xt=h+nt*18+Ct*8+xt,kt=a+nt*18+Ct*8+xt,Vt=r+nt*18+Ct*8+xt,Ft=Math.min(ut,1-ut);if(Ft<.028){let J=1-Ft/.028;Xt+=J*10,kt+=J*9,Vt+=J*7}if(ut>=.028&&ut<=.044||ut>=.956&&ut<=.972){let J=.92+.08*U(bt,It,313);Xt=242*J,kt=242*J,Vt=244*J}let Et=(at*256+ot)*4;d[Et]=dt(Math.round(Xt),0,255),d[Et+1]=dt(Math.round(kt),0,255),d[Et+2]=dt(Math.round(Vt),0,255),d[Et+3]=255}o.putImageData(l,0,0);let c=new Zn(s);c.wrapS=rn,c.wrapT=qn,c.magFilter=Bs,c.minFilter=Gi,c.anisotropy=8,c.colorSpace=_e,this._roadDisposables.push(c);let u=new Float32Array(e),f=new Float32Array(e);for(let at=0;at<e;at++){let ot=Math.abs(t.K[at])*i>.58,ut=0,bt=0,It=ot?4:1;for(let Ct=-It;Ct<=It;Ct++){let xt=(at+Ct+e)%e;ut+=-t.TZ[xt],bt+=t.TX[xt]}let nt=Math.hypot(ut,bt)||1;u[at]=ut/nt,f[at]=bt/nt}let p=[-1,-.74,-.32,.32,.74,1],m=p.length,g=e+1,_=new Float32Array(g*m*3),v=new Float32Array(g*m*3),x=new Float32Array(g*m*2),b=new Float32Array(g*m*3),M=new Uint32Array(e*(m-1)*6),A=.048;for(let at=0;at<g;at++){let ot=at%e,ut=(ot-1+e)%e,bt=(ot+1)%e,It=t.X[ot],nt=t.Z[ot],Ct=t.H[ot]+A,xt=t.TX[ot],Xt=t.TZ[ot],kt=u[ot],Vt=f[ot],Ft=(t.H[bt]-t.H[ut])*.5,Et=-xt*Ft,J=1,H=-Xt*Ft,C=Math.hypot(Et,J,H)||1;Et/=C,J/=C,H/=C;let z=t.raceLat[ot],k=dt(Math.abs(t.K[(ot+18)%e])*38,0,.14),X=at/16;for(let G=0;G<m;G++){let P=p[G],I=P*i,W=at*m+G;_[W*3]=It+kt*I,_[W*3+1]=Ct,_[W*3+2]=nt+Vt*I,v[W*3]=Et,v[W*3+1]=J,v[W*3+2]=H,x[W*2]=P*.5+.5,x[W*2+1]=X;let j=Math.abs(P-z),D=Math.exp(-j*j*7.5)*(.2+k),T=Math.abs(P)>.95?.9:1,F=(1-D)*T;b[W*3]=F,b[W*3+1]=F,b[W*3+2]=F}}let w=0;for(let at=0;at<e;at++){let ot=at*m,ut=(at+1)*m;for(let bt=0;bt<m-1;bt++){let It=ot+bt,nt=ot+bt+1,Ct=ut+bt,xt=ut+bt+1;M[w++]=It,M[w++]=nt,M[w++]=xt,M[w++]=It,M[w++]=xt,M[w++]=Ct}}let N=new me;N.setAttribute("position",new Yt(_,3)),N.setAttribute("normal",new Yt(v,3)),N.setAttribute("uv",new Yt(x,2)),N.setAttribute("color",new Yt(b,3)),N.setIndex(new Yt(M,1)),N.computeBoundingSphere();let O=En(new hn({map:c,vertexColors:!0,roughness:.78,metalness:.04,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1})),E=new xe(N,O);E.receiveShadow=!0,E.castShadow=!1,E.matrixAutoUpdate=!1,E.updateMatrix(),this.group.add(E),this._roadMeshes.push(E),this._roadDisposables.push(N,O);let S={ocean:[[0,.72,.84],[.95,.96,.98]],badlands:[[.78,.25,.14],[.96,.92,.84]],nether:[[.98,.34,.09],[.88,.84,.82]],desert:[[.82,.14,.14],[.96,.92,.84]],deepdark:[[.06,.88,.95],[.18,.23,.3]],cherry:[[.94,.45,.64],[.97,.95,.96]]}[n]||[[.85,.14,.14],[.95,.95,.95]],R=[],L=[],q=[],et=[],$=(at,ot)=>{let ut=[i-.14,i+.32,i+1.18,i+1.24],bt=[.048,.165,.075,-.22],It=[.76,1,.92,.58];for(let nt=0;nt<e;nt++){if(!at[nt])continue;let Ct=(nt+1)%e,xt=S[nt>>1&1],Xt=t.X[nt],kt=t.Z[nt],Vt=t.H[nt],Ft=u[nt]*ot,Et=f[nt]*ot,J=t.X[Ct],H=t.Z[Ct],C=t.H[Ct],z=u[Ct]*ot,k=f[Ct]*ot;for(let X=0;X<3;X++){let G=R.length/3,P=ut[X],I=ut[X+1],W=bt[X],j=bt[X+1],D=It[X],T=It[X+1],F=X===2?.15:X===0?.92:.98,V=X===2?.98:X===0?-.38:.18,K=Ft*V,Q=Et*V,Y=z*V,it=k*V;R.push(Xt+Ft*P,Vt+W,kt+Et*P,Xt+Ft*I,Vt+j,kt+Et*I,J+z*I,C+j,H+k*I,J+z*P,C+W,H+k*P),L.push(K,F,Q,K,F,Q,Y,F,it,Y,F,it),q.push(xt[0]*D,xt[1]*D,xt[2]*D,xt[0]*T,xt[1]*T,xt[2]*T,xt[0]*T,xt[1]*T,xt[2]*T,xt[0]*D,xt[1]*D,xt[2]*D),ot>0?et.push(G,G+1,G+2,G,G+2,G+3):et.push(G,G+2,G+1,G,G+3,G+2)}}};if($(t.kerbP,1),$(t.kerbM,-1),R.length){let at=new me;at.setAttribute("position",new ee(R,3)),at.setAttribute("normal",new ee(L,3)),at.setAttribute("color",new ee(q,3)),at.setIndex(et),at.computeBoundingSphere();let ot=En(new hn({vertexColors:!0,roughness:.62,metalness:.02})),ut=new xe(at,ot);ut.receiveShadow=!0,ut.castShadow=!1,ut.matrixAutoUpdate=!1,ut.updateMatrix(),this.group.add(ut),this._roadMeshes.push(ut),this._roadDisposables.push(at,ot)}let Z=[],ht=[],lt=[],ft=[],Pt=(at,ot,ut,bt,It,nt,Ct,xt=.058)=>{let Xt=(Math.round(at)%e+e)%e,kt=(Math.round(ot)%e+e)%e,Vt=t.X[Xt],Ft=t.Z[Xt],Et=t.H[Xt]+xt,J=u[Xt],H=f[Xt],C=t.X[kt],z=t.Z[kt],k=t.H[kt]+xt,X=u[kt],G=f[kt],P=Z.length/3;Z.push(Vt+J*ut,Et,Ft+H*ut,Vt+J*bt,Et,Ft+H*bt,C+X*bt,k,z+G*bt,C+X*ut,k,z+G*ut),ht.push(0,1,0,0,1,0,0,1,0,0,1,0),lt.push(It,nt,Ct,It,nt,Ct,It,nt,Ct,It,nt,Ct),ft.push(P,P+1,P+2,P,P+2,P+3)};Pt(-1.4,-.8,-(i-.55),i-.55,.94,.94,.94,.056);let le=Math.min(2.6,i*.34),ce=.22;for(let at=0;at<10;at++){let ot=e-8-at*8,bt=(at&1?1:-1)*Math.min(i*.42,3.6),It=bt-le*.5,nt=bt+le*.5;Pt(ot-.35,ot,It,nt,.93,.93,.94,.057),Pt(ot-3.2,ot,It,It+ce,.93,.93,.94,.057),Pt(ot-3.2,ot,nt-ce,nt,.93,.93,.94,.057),Pt(ot-1.15,ot-.92,It+.35,nt-.35,.96,.8,.12,.057)}if(Z.length){let at=new me;at.setAttribute("position",new ee(Z,3)),at.setAttribute("normal",new ee(ht,3)),at.setAttribute("color",new ee(lt,3)),at.setIndex(ft),at.computeBoundingSphere();let ot=En(new $n({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),ut=new xe(at,ot);ut.receiveShadow=!0,ut.castShadow=!1,ut.matrixAutoUpdate=!1,ut.updateMatrix(),this.group.add(ut),this._roadMeshes.push(ut),this._roadDisposables.push(at,ot)}if(t.cross){let at=[],ot=[],ut=[],bt=[],nt=i+1.45,Ct=(Vt,Ft,Et,J,H,C,z,k,X,G)=>{let P=at.length/3;at.push(...Vt,...Ft,...Et,...J),ot.push(H,C,z,H,C,z,H,C,z,H,C,z),ut.push(k,X,G,k,X,G,k,X,G,k,X,G),bt.push(P,P+1,P+2,P,P+2,P+3)};for(let Vt=-36;Vt<36;Vt++){let Ft=(t.cross.iUp+Vt+e)%e,Et=(t.cross.iUp+Vt+1+e)%e,J=Math.min(1,Math.abs(Vt)/36),H=Math.min(1,Math.abs(Vt+1)/36),C=1.9+J*J*4.5,z=1.9+H*H*4.5,k=t.X[Ft],X=t.Z[Ft],G=t.H[Ft]-.04,P=u[Ft],I=f[Ft],W=t.X[Et],j=t.Z[Et],D=t.H[Et]-.04,T=u[Et],F=f[Et],V=[k-P*nt,G,X-I*nt],K=[k+P*nt,G,X+I*nt],Q=[W-T*nt,D,j-F*nt],Y=[W+T*nt,D,j+F*nt],it=[k-P*nt,G-C,X-I*nt],_t=[k+P*nt,G-C,X+I*nt],mt=[W-T*nt,D-z,j-F*nt],vt=[W+T*nt,D-z,j+F*nt];Ct(it,_t,vt,mt,0,-1,0,.42,.44,.46),Ct(it,mt,Q,V,-P,0,-I,.56,.58,.55),Ct(K,Y,vt,_t,P,0,I,.52,.54,.51);let ct=[k-P*(i-.1),G+.02,X-I*(i-.1)],Lt=[W-T*(i-.1),D+.02,j-F*(i-.1)],Tt=[k+P*(i-.1),G+.02,X+I*(i-.1)],te=[W+T*(i-.1),D+.02,j+F*(i-.1)];Ct(V,Q,Lt,ct,0,1,0,.48,.52,.44),Ct(Tt,te,Y,K,0,1,0,.48,.52,.44)}let xt=new me;xt.setAttribute("position",new ee(at,3)),xt.setAttribute("normal",new ee(ot,3)),xt.setAttribute("color",new ee(ut,3)),xt.setIndex(bt),xt.computeBoundingSphere();let Xt=En(new hn({vertexColors:!0,roughness:.85,metalness:.02})),kt=new xe(xt,Xt);kt.castShadow=!0,kt.receiveShadow=!0,kt.matrixAutoUpdate=!1,kt.updateMatrix(),this.group.add(kt),this._roadMeshes.push(kt),this._roadDisposables.push(xt,Xt)}}_buildBackdropMesh(){let t=this.B,e=this.st,i=(t.water>-500&&!this.under?Math.min(t.base,t.water):t.base)-52,n=t.fogColor??t.horizon??13163250,s=new yt(n),o=new yt(t.horizon??n),l=new yt(t.sunColor??16773336),d=(t.sunAz??180)*Math.PI/180,h={deepdark:{low:727590,mid:1388866,top:2131100,step:20,amp:340,mode:"cavern"},nether:{low:4329482,mid:7479314,top:13912856,step:18,amp:320,mode:"fortress"},peaks:{low:5137534,mid:7769254,top:16054527,step:16,amp:420,mode:"alpine"},badlands:{low:10767912,mid:13791288,top:15444068,step:22,amp:245,mode:"mesa"},desert:{low:13346930,mid:14859906,top:15915174,step:14,amp:180,mode:"dune"},cherry:{low:6322328,mid:10194864,top:16308454,step:16,amp:290,mode:"fuji"},shore:{low:5009546,mid:7508894,top:11979478,step:16,amp:230,mode:"coast"},ocean:{low:672346,mid:1204862,top:2527920,step:14,amp:205,mode:"reef"},jungle:{low:2776118,mid:4422217,top:7511150,step:16,amp:275,mode:"karst"},taiga:{low:3889230,mid:6059636,top:14477040,step:16,amp:325,mode:"alpine"},arctic:{low:6589110,mid:9617124,top:15792383,step:16,amp:280,mode:"alpine"},darkforest:{low:3166262,mid:5008206,top:7902840,step:14,amp:180,mode:"hills"},meadow:{low:5011530,mid:7377016,top:15003384,step:16,amp:300,mode:"alpine"},plains:{low:6324822,mid:8428668,top:11190452,step:12,amp:155,mode:"hills"}},a=h[e]||h.plains,r=new yt(a.low),c=new yt(a.mid),u=new yt(a.top),f=[],p=[],m=[],g=[{R:1260,segs:180,hScale:.56,fogMix:.3,seedOff:1.3},{R:1600,segs:210,hScale:.86,fogMix:.5,seedOff:5.7},{R:1950,segs:240,hScale:1.14,fogMix:.72,seedOff:11.4}],_=new yt;for(let M of g){let{R:A,segs:w,hScale:N,fogMix:O,seedOff:E}=M,S=f.length/3,R=new Float32Array(w);for(let L=0;L<w;L++){let q=L/w*Math.PI*2,et=Math.cos(q)*2.9+E,$=Math.sin(q)*2.9-E,Z=.5+.5*this.noise.fbm(et,$,4),ht=this.noise2.ridge(et*2.2,$*2.2,4),lt=.5+.5*this.noise3.n2(et*5.2,$*5.2),ft;if(a.mode==="mesa")ft=Z>.54?.94:Z>.4?.6:Z>.27?.36:.14;else if(a.mode==="fortress"||a.mode==="cavern")ft=.44+.46*Math.pow(ht,1.2)+.16*lt+(L%9===0?.24:0);else if(a.mode==="fuji"){let ce=Math.exp(-Math.pow((q-1.1+Math.PI*3)%(Math.PI*2)-Math.PI,2)*5.2);ft=.2+.36*Z+.12*lt+.78*ce}else a.mode==="karst"?ft=.18+.72*Math.pow(ht,1.85)+.14*lt:a.mode==="reef"?ft=.18+.4*Z+.48*Math.pow(ht,1.45)+.1*lt:a.mode==="dune"?ft=.16+.44*Z+.08*lt+(L%23===0?.44:0):ft=.18+.4*Z+.56*Math.pow(ht,1.65)+.12*lt;let Pt=ft*a.amp*N,le=Math.max(8,a.step*.65);R[L]=Math.max(26,Math.round(Pt/le)*le)}for(let L=0;L<=w;L++){let q=L%w,et=R[(q-1+w)%w],$=R[(q+1)%w],Z=dt(.92+($-et)*.0038,.76,1.12),ht=L/w*Math.PI*2,lt=Math.cos(ht)*A,ft=Math.sin(ht)*A,Pt=R[q],le=i-35,ce=i+Pt*.36+44,at=i+Pt*.76+48,ot=i+Pt+52;f.push(lt,le,ft,lt,ce,ft,lt,at,ft,lt,ot,ft);let ut=.5+.5*Math.cos(ht-d),bt=(a.mode==="alpine"||a.mode==="fuji")&&Pt>a.amp*N*.54;_.copy(r).lerp(s,Math.min(.94,O*.82+.28)),p.push(_.r,_.g,_.b),_.copy(r).lerp(c,.35+ut*.22).multiplyScalar(Z).lerp(s,O*.8),p.push(_.r,_.g,_.b),_.copy(a.mode==="mesa"?u:c).multiplyScalar(Z).lerp(l,ut*.14).lerp(s,O*.62),p.push(_.r,_.g,_.b),_.copy(bt||a.mode==="cavern"||a.mode==="fortress"||a.mode==="reef"?u:c).multiplyScalar(.94+.08*Z).lerp(l,ut*.18).lerp(o,O*.56),p.push(_.r,_.g,_.b)}for(let L=0;L<w;L++){let q=S+L*4,et=S+(L+1)*4;m.push(q,q+1,et+1,q,et+1,et),m.push(q+1,q+2,et+2,q+1,et+2,et+1),m.push(q+2,q+3,et+3,q+2,et+3,et+2)}}let v=new me;v.setAttribute("position",new ee(f,3)),v.setAttribute("color",new ee(p,3)),v.setIndex(m),v.computeBoundingSphere();let x=new Mn({vertexColors:!0,fog:!1,side:Vi,depthWrite:!0}),b=new xe(v,x);b.position.set(this.start.x,0,this.start.z),b.castShadow=!1,b.receiveShadow=!1,b.frustumCulled=!1,b.matrixAutoUpdate=!1,b.updateMatrix(),this.group.add(b),this.backdropMesh=b,this._roadDisposables.push(v,x)}setBackdropVisible(t){this.backdropMesh&&(this.backdropMesh.visible=!!t)}_coastSetup(t){let e=t.sea,i=8,n=-1700,s=-1900,o=450,l=560,d=(a,r)=>{let c=!1;for(let u=0,f=e.length-1;u<e.length;f=u++){let[p,m]=e[u],[g,_]=e[f];m>r!=_>r&&a<(g-p)*(r-m)/(_-m)+p&&(c=!c)}return c},h=new Float32Array(o*l);for(let a=0;a<l;a++)for(let r=0;r<o;r++){let c=n+r*i,u=s+a*i,f=1e9;for(let p=0,m=e.length-1;p<e.length;m=p++){let[g,_]=e[m],[v,x]=e[p],b=v-g,M=x-_,A=b*b+M*M,w=dt(((c-g)*b+(u-_)*M)/A,0,1);f=Math.min(f,Math.hypot(g+b*w-c,_+M*w-u))}h[a*o+r]=d(c,u)?-f:f}this.coastF={f:h,G:i,x0:n,z0:s,W:o,H:l}}_setupCoastLandmarks(){let t=this.structGrid,e=this._fixedStructs=new Map,i=(n,s,o,l,d)=>{let h=Math.floor(s/t),a=Math.floor(o/t),r=this.column(s,o),c=Math.floor(n==="sailboat"?this.water:r.h);e.set(h+","+a,{type:n,x:s,z:o,y:c,r:d,dir:l,key:h+","+a,fixed:!0})};i("lighthouse",110,615,0,.5),i("sailboat",-142,165,1,.2),i("sailboat",-132,355,0,.5),i("sailboat",24,198,0,.7),i("sailboat",68,398,1,.3),i("sailboat",222,265,0,.8),i("sailboat",368,128,1,.4)}inland(t,e){let i=this.coastF,n=dt((t-i.x0)/i.G,0,i.W-1.001),s=dt((e-i.z0)/i.G,0,i.H-1.001),o=Math.floor(n),l=Math.floor(s),d=n-o,h=s-l,a=i.f,r=i.W;return rt(rt(a[l*r+o],a[l*r+o+1],d),rt(a[(l+1)*r+o],a[(l+1)*r+o+1],d),h)}inTunnel(t){let e=this.B.tunnel;return!!e&&t>=e[0]&&t<=e[1]}_bridgeSetup(t){let e=this.track,i=e.N,n=1e18,s=0,o=0;for(let d=0;d<i;d+=4)for(let h=d+300;h<i;h+=4){if(i-(h-d)<300)continue;let a=(e.X[d]-e.X[h])**2+(e.Z[d]-e.Z[h])**2;a<n&&(n=a,s=d,o=h)}for(let d=-4;d<=4;d++)for(let h=-4;h<=4;h++){let a=(s+d+i)%i,r=(o+h+i)%i,c=(e.X[a]-e.X[r])**2+(e.Z[a]-e.Z[r])**2;c<n&&(n=c,s=a,o=r)}e.setCrossing(s,o,this.hw+7);let l=e.H[s]+10.5-e.H[o];if(l>0){let d=Math.min(l*.4,Math.max(0,e.H[s]-t-.5)),h=l-d,a=(r,c)=>{let u=Math.max(200,34*c);for(let f=-Math.ceil(u);f<=Math.ceil(u);f++){let p=(r+f+i)%i;e.H[p]+=c*.5*(1+Math.cos(Math.PI*f/u))}};a(o,h),d>0&&a(s,-d)}}buildBridge(t,e,i,n){let s=this.track,o=s.cross,l=this.A;if(!(t>o.x+65||t+i<o.x-65||e>o.z+65||e+i<o.z-65))for(let d=e-1;d<=e+i;d++)for(let h=t-1;h<=t+i;h++){if(Math.abs(h-o.x)>62||Math.abs(d-o.z)>62)continue;let a=s._nearWin(h+.5,d+.5,o.iLow,s.qa),r=a.d;if(r>o.R+4.5)continue;let c=s._nearWin(h+.5,d+.5,o.iUp,s.qb);if(c.d>this.hw+1.6)continue;let u=Math.floor(c.h-1.15),f=tt(o.R-6,o.R+4,r),p=U(h,d,74),m=r<this.hw+3.2?Math.ceil(a.h)+7:Math.floor(a.h)-2;n(h,u,d,c.d>this.hw+.6?l.grass:l.stone_brick);let g=2+Math.round(f*6+p);for(let _=1;_<=g&&!(u-_<m);_++)n(h,u-_,d,U(h,d+_,75)<.25?l.mossycobble:l.stone_brick)}}structAt(t,e,i=!0){let n=t+","+e,s=this.structCache.get(n);if(s===void 0&&(s=Js(this,t,e),s&&(s.vox=null,s.ground=null),this.structCache.set(n,s)),s&&i&&!s.vox&&(s.vox=Ks(this,s),s.ground=new Map,this._structVoxKeys.push(n),this._structVoxKeys.length>96)){let o=this._structVoxKeys.shift();if(o!==n){let l=this.structCache.get(o);l&&(l.vox=null,l.ground=null)}}return s}structsNear(t,e,i,n,s=!0){let o=this.structGrid,l=[];for(let d=Math.floor((t-130)/o);d<=Math.floor((i+130)/o);d++)for(let h=Math.floor((e-130)/o);h<=Math.floor((n+130)/o);h++){let a=this.structAt(d,h,s);a&&l.push(a)}return l}netherZone(t){if(this.st!=="nether")return"crimson";let e=this.track?this.track.N:6826,i=(t%e+e)%e/e;return i>=.9||i<.16?"fortress":i<.38?"crimson":i<.62?"warped":i<.8?"basalt":"soul"}netherRegion(t,e){if(this.st!=="nether"||!this.track){let d=this.noise3.fbm(t/420+9,e/420-4,3);return d>.22?"crimson":d<-.25?"warped":"rack"}let i=this.track.near(t+.5,e+.5,!1),n=this.noise3.fbm(t/220+5,e/220-3,2)*140,s=this.track.N,l=((i.d<1e8?i.s+n:t*2+e*3)%s+s)%s/s;return l>=.9||l<.16?this.noise2.n2(t/70,e/70)>.28?"crimson":"fortress":l<.38?"crimson":l<.62?l<.54&&i.d<1e8&&i.lat<-14+22*this.noise2.n2(t/95,e/95)?"crimson":"warped":l<.8?"basalt":"soul"}oceanZone(t){if(this.st!=="ocean")return"coral_reef";let e=this.track?this.track.N:5933,i=(t%e+e)%e/e;return i>=.88||i<.24?"coral_reef":i<.48?"ruins":i<.72?"kelp_shipwreck":"monument_deep"}caveSubZone(t){if(this.st!=="deepdark")return"ancient_city";let e=this.track?this.track.N:6069,i=(t%e+e)%e/e;return i>=.9||i<.08?"ancient_city":i<.28?"dripstone_cathedral":i<.42?"lush_river":i<.56?"amethyst_geode":i<.72?"lava_dripstone":i<.81?"lush_waterfall":"ancient_viaducts"}caveZone(t){if(this.st!=="deepdark")return"deepdark";let e=this.caveSubZone(t);return e==="dripstone_cathedral"||e==="lava_dripstone"?"dripstone":e==="lush_river"||e==="lush_waterfall"?"lush":e==="amethyst_geode"?"amethyst":"deepdark"}caveProfile(t){let e=this.track?this.track.N:6069,i=(t%e+e)%e,n=this.caveSubZone(i),s=Math.sin(i*.017)*5+Math.cos(i*.0073+1.2)*4,o,l;switch(n){case"dripstone_cathedral":o=43+s*.9,l=44+s*.55;break;case"lava_dripstone":o=41+s*.9,l=42+s*.55;break;case"ancient_city":o=40+s*.7,l=38+s*.45;break;case"ancient_viaducts":o=42+s*.8,l=40+s*.45;break;case"lush_river":o=38+s*.8,l=36+s*.45;break;case"lush_waterfall":o=33+s*.7,l=37+s*.45;break;case"amethyst_geode":o=34+s*.7,l=36+s*.45;break;default:o=38+s*.7,l=38+s*.45}return{sub:n,halfW:dt(o,25,48),ceilH:dt(l,32,48)}}isAncientSector(t){return this.st==="deepdark"&&this.caveZone(t)==="deepdark"}_nearestTrackCoarse(t,e){let i=this.track,n=i.N,s=i.X,o=i.Z,l=1e18,d=0;for(let h=0;h<n;h+=24){let a=t-s[h],r=e-o[h],c=a*a+r*r;c<l&&(l=c,d=h)}return{d:Math.sqrt(l),s:d}}minimapSample(t,e){if(this.st==="nether"){let b=this.track.near(t+.5,e+.5,!1),M=b.d,A=b.s;if(M>1e8){let $=this._nearestTrackCoarse(t,e);M=$.d,A=$.s}let w=this.column(Math.floor(t),Math.floor(e)),N=M<this.hw?1:M<this.hw+3.5?2:0,O=tt(140,620,M);if(w.fluid===2){let $=.92+.1*this.noise3.n2(t/36,e/36),Z=rt(1,.72,O);return{r:dt(Math.round(244*$*Z),10,255),g:dt(Math.round(112*$*Z),10,255),b:dt(Math.round(22*$*Z),8,255),h:this.lava,fluid:2,kind:N,zone:"lava"}}let E=this.netherRegion(t,e),S=this.noise2.n2(t/55,e/55),R,L,q;E==="crimson"?(R=rt(132,186,.5+.5*S),L=rt(24,38,.5+.5*S),q=rt(32,46,.5+.5*S)):E==="warped"?(R=rt(18,34,.5+.5*S),L=rt(136,186,.5+.5*S),q=rt(132,174,.5+.5*S)):E==="fortress"?(R=rt(46,72,.5+.5*S),L=rt(34,48,.5+.5*S),q=rt(48,66,.5+.5*S),S>.62&&(R=198,L=148,q=46)):E==="soul"?(R=rt(74,102,.5+.5*S),L=rt(58,82,.5+.5*S),q=rt(52,74,.5+.5*S),S>.55&&(R=46,L=196,q=216)):(R=rt(58,86,.5+.5*S),L=rt(54,78,.5+.5*S),q=rt(66,92,.5+.5*S));let et=rt(1.08,.54,O);return{r:dt(Math.round(R*et),8,255),g:dt(Math.round(L*et),8,255),b:dt(Math.round(q*et),8,255),h:w.h,fluid:0,kind:N,zone:E}}if(this.st==="ocean"){let b=this.track.near(t+.5,e+.5,!1),M=b.d,A=b.s;if(M>1e8){let lt=this._nearestTrackCoarse(t,e);M=lt.d,A=lt.s}let w=this.noise.fbm(t/180,e/180,2),N=this.noise2.fbm(t/85+3.7,e/85-2.9,2),O=this.noise3.n2(t/32,e/32),E=A+tt(30,180,M)*160*w,S=this.oceanZone(E),R=tt(130,560,M),L=M<this.hw?1:M<this.hw+3.5?2:0,q=this.B.base+5*w,et,$,Z;if(S==="coral_reef")if(N>.14){let lt=Math.floor(U(Math.floor(t/18),Math.floor(e/18),67)*5);[et,$,Z]=[[232,92,168],[52,134,244],[242,206,56],[174,82,224],[228,64,72]][lt]}else et=rt(32,98,.5+.5*O),$=rt(152,206,.5+.5*O),Z=rt(188,214,.5+.5*O);else if(S==="ruins")N>.22?(et=198,$=182,Z=136):N<-.18?(et=216,$=96,Z=166):(et=38,$=148,Z=184);else if(S==="kelp_shipwreck"){let lt=tt(-.1,.35,N);et=rt(24,38,lt),$=rt(124,168,lt),Z=rt(168,112,lt)}else N>.26?(et=74,$=212,Z=204):(et=rt(14,26,.5+.5*O),$=rt(66,108,.5+.5*O),Z=rt(126,168,.5+.5*O));let ht=rt(1.06,.58,R);return{r:dt(Math.round(et*ht),8,255),g:dt(Math.round($*ht),8,255),b:dt(Math.round(Z*ht),8,255),h:q,fluid:0,kind:L,zone:S}}if(!this.isCave)return null;let i=this.track.near(t+.5,e+.5,!1),n=i.d,s=i.s;if(n>1e8){let b=this._nearestTrackCoarse(t,e);n=b.d,s=b.s}let o=this.noise.fbm(t/220,e/220,2),l=this.noise2.fbm(t/125+7.3,e/125-4.1,2),d=this.noise3.n2(t/52,e/52),h=s+tt(28,190,n)*185*o,a=this.caveSubZone(h),r=1-tt(20,130,n),c=tt(85,520,n),u=tt(22,110,n)*(24+12*o),f=this.B.base+4*o+Math.floor(u/6)*6,p,m,g,_=0,v=n<this.hw?1:n<this.hw+3.5?2:0;if(a==="ancient_city"||a==="ancient_viaducts"){let b=tt(.06,.38,l+r*.16);p=rt(26,12,b),m=rt(35,118,b),g=rt(48,136,b),d>.54&&b>.48&&(p=34,m=186,g=198)}else if(a==="dripstone_cathedral")if(n>this.hw+8&&n<96&&l<-.24)p=26,m=144,g=166,_=1;else{let b=tt(-.26,.24,l+.12*d);p=rt(74,158,b),m=rt(72,116,b),g=rt(68,82,b)}else if(a==="lava_dripstone")if(n>this.hw+9&&n<115&&l<-.16)p=236,m=104,g=22,_=2;else{let b=tt(-.22,.28,l+.12*d);p=rt(52,138,b),m=rt(44,86,b),g=rt(46,62,b)}else if(a==="lush_river"||a==="lush_waterfall")if(n>this.hw+7&&n<105&&l<-.14)p=22,m=172,g=182,_=1;else{let b=tt(-.32,.2,l+r*.18);p=rt(58,72,b),m=rt(66,146,b),g=rt(60,48,b),d>.56&&b>.45&&(p=166,m=172,g=64)}else n>this.hw+9&&n<90&&l<-.32?(p=30,m=136,g=160,_=1):l>.24?(p=152,m=74,g=218):l>.12?(p=178,m=182,g=192):(p=44,m=44,g=62);let x=rt(1.1,.48,c)*(.94+.08*o);return _===0?(p*=x,m*=x,g*=x):(p*=rt(1,.65,c),m*=rt(1,.65,c),g*=rt(1,.65,c)),{r:dt(Math.round(p),8,255),g:dt(Math.round(m),8,255),b:dt(Math.round(g),8,255),h:f,fluid:_,kind:v,zone:a}}terrainRaw(t,e,i){let n=this.noise,s=this.noise2,o=this.noise3,l=this.B,d=l.base,h=tt(28,210,i),a=tt(this.hw+11,this.hw+26,i),r=t+55*o.n2(t/340+7.1,e/340-3.3),c=e+55*o.n2(t/340-11.7,e/340+5.9),u;switch(this.st){case"taiga":{let f=42*n.fbm(r/520,c/520,4)+16*n.fbm(r/170,c/170,3)+4*n.fbm(r/40,c/40,2),p=tt(-.55,.15,s.fbm(t/1500+3,e/1500,3)),m=190*Math.pow(n.ridge(r/600,c/600,5),2.1)*p*(.15+.85*h);u=d+f+m;let g=Math.abs(s.n2(r/720,c/720)),_=(1-tt(.025,.08,g))*a,v=tt(.28,.44,s.fbm(r/240,c/240,2))*a*(1-tt(130,260,i)),x=Math.max(_,v);u=rt(u,this.water-5,x*tt(this.water-6,this.water+34,u));break}case"jungle":{let f=30*n.fbm(r/380,c/380,4)+12*n.fbm(r/120,c/120,3)+4*n.fbm(r/40,c/40,2),p=tt(0,.45,s.fbm(t/800,e/800,2)),m=85*Math.pow(n.ridge(r/170,c/170,3),4)*p*(.2+.8*h);u=d+f+m;let g=Math.abs(s.n2(r/620,c/620)),_=(1-tt(.025,.085,g))*a,v=tt(.2,.36,s.fbm(r/220,c/220,2))*a,x=Math.max(_,v);u=rt(u,this.water-5.5,x*.96);break}case"desert":{let f=18*Math.pow(n.ridge(r/80,c/200,3),1.5)+22*n.fbm(r/600,c/600,3)+6*n.fbm(r/160,c/160,2),p=s.fbm(t/650,e/650,4),m=tt(.12,.2,p)*(34+22*n.fbm(t/170,e/170,2));m=Math.floor(m/6)*6+tt(0,1,m%6/6)*0,u=d+f+m*(.1+.9*h);let g=tt(.28,.44,s.fbm(r/200+3.1,c/200-2.4,2))*a*(1-tt(.06,.15,p));u=rt(u,this.water-4.2,g);break}case"arctic":{let f=d+4+14*n.fbm(r/300,c/300,4)+4*n.fbm(r/60,c/60,2),p=d-9+3*n.fbm(r/90,c/90,3),m=1-tt(42,130,i+48*s.n2(t/260,e/260)),g=tt(-.1,.4,s.fbm(t/1300,e/1300,3)),_=170*Math.pow(n.ridge(r/520,c/520,5),2.5)*g*tt(260,620,i);u=rt(p,f,m)+_;break}case"shore":{let f=this.inland(t,e)+14*o.n2(t/90,e/90);if(f<0){u=this.water-3-Math.min(9,-f*.06)-2.5*n.fbm(t/30,e/30,2);break}let p=2.5+64*tt(0,360,f)+10*n.fbm(r/160,c/160,3),m=120*Math.pow(tt(500,1900,f),1.3)*(.4+.6*n.ridge(r/380,c/380,4));u=this.water+p+m;let g=l.rock,_=Math.min(t-g[0],g[2]-t,e-g[1],g[3]-e)+18*s.n2(t/60,e/60);_>0&&(u=Math.max(u,this.water+4+52*tt(0,22,_)+3*n.fbm(t/40,e/40,2)));break}case"darkforest":{u=d+4*n.fbm(r/520,c/520,3)+2*n.fbm(r/120,c/120,2)+30*Math.pow(n.ridge(r/900,c/900,3),2.5)*tt(300,800,i);let f=tt(.28,.44,s.fbm(r/185,c/185,2))*a,p=(1-tt(.02,.065,Math.abs(o.n2(r/680,c/680))))*a;u=rt(u,this.water-4.2,Math.max(f,p));break}case"cherry":{let f=24*n.fbm(r/420,c/420,4)+9*n.fbm(r/130,c/130,3),p=tt(-.4,.2,s.fbm(t/1300,e/1300,3)),m=150*Math.pow(n.ridge(r/560,c/560,5),2.2)*p*(.1+.9*h);u=d+f+m;let g=this.track&&this.track.cross,_=g?tt(65,110,Math.hypot(t-g.x,e-g.z)):1,v=Math.abs(s.n2(r/720,c/720)),x=(1-tt(.025,.075,v))*a*_,b=tt(.28,.44,s.fbm(r/210,c/210,2))*a*_*(1-tt(120,240,i));u=rt(u,this.water-4.5,Math.max(x,b));break}case"peaks":{let f=d+5*n.fbm(r/400,c/400,3)+3*n.fbm(r/110,c/110,2),p=300*Math.pow(n.ridge(r/420,c/420,5),1.9)*tt(70,420,i),m=90*Math.pow(n.ridge(r/150,c/150,3),3)*tt(60,240,i);u=f+p+m;let g=tt(.26,.42,s.fbm(r/210+4.2,c/210-1.7,2))*a*(1-tt(115,220,i));u=rt(u,this.water-5.5,g);break}case"ocean":{let f=1.1*Math.pow(n.ridge(t/14,e/34,2),2),p=11*Math.pow(Math.max(0,s.fbm(r/95,c/95,3)),1.4)*(.25+.75*a),m=Math.abs(o.n2(r/460,c/460)),g=(1-tt(.02,.08,m))*18*a,_=34*Math.pow(n.ridge(r/340,c/340,4),2.6)*tt(90,320,i);u=d+4.5*n.fbm(r/280,c/280,3)+2.4*n.fbm(r/72,c/72,2)+f+p-g+_,u=Math.min(u,this.water-5);break}case"badlands":{let f=d+3*n.fbm(r/300,c/300,3),p=s.fbm(t/520,e/520,4),m=tt(.05,.13,p)*(34+26*n.fbm(t/190,e/190,2));m=Math.floor(m/5)*5;let g=tt(-.05,-.25,p)*tt(30,90,i),_=Math.max(0,o.n2(t/11,e/11)-.5)/.5,v=g*Math.floor(Math.pow(_,.55)*42/3)*3;u=f+m*(.15+.85*h)+v;break}case"meadow":{let f=30*n.fbm(r/460,c/460,4)+12*n.fbm(r/150,c/150,3),p=tt(-.55,.15,s.fbm(t/1500+3,e/1500,3)),m=200*Math.pow(n.ridge(r/600,c/600,5),2.1)*p*(.12+.88*h);u=d+f+m;let g=Math.abs(s.n2(r/700,c/700)),_=(1-tt(.025,.085,g))*a,v=tt(.22,.38,s.fbm(r/220-2.3,c/220+5.1,2))*a*(1-tt(130,260,i));u=rt(u,this.water-5,Math.max(_,v)*tt(this.water-6,this.water+34,u));break}case"plains":{let f=7*n.fbm(r/650,c/650,3)+3*n.fbm(r/180,c/180,2),p=60*Math.pow(n.ridge(r/900,c/900,4),2.4)*tt(380,900,i);u=d+f+p;let m=Math.abs(s.n2(r/760,c/760)),g=(1-tt(.02,.07,m))*a,_=tt(.28,.44,s.fbm(r/215+1.9,c/215-3.7,2))*a;u=rt(u,this.water-4.2,Math.max(g,_));break}case"nether":{let f=24*n.fbm(r/360,c/360,4)+12*n.fbm(r/120,c/120,3)+4*n.fbm(r/42,c/42,2),p=62*Math.pow(n.ridge(r/220,c/220,4),2.5)*tt(55,220,i),m=this.netherRegion(t,e),g=s.fbm(r/240,c/240,3),_=m==="fortress"?.14:m==="warped"?.1:m==="basalt"?.08:-.04,v=tt(.08-_,.34-_,g)*a,x=Math.abs(o.n2(r/460,c/460)),b=(1-tt(.025,.1,x))*a,M=Math.max(v,b),A=tt(78,165,i)*(36+22*n.ridge(r/140,c/140,3));u=d+f+p+A,u=rt(u,this.lava-5.5,M*.96);break}case"deepdark":{let f=5.5*n.fbm(r/380,c/380,3)+2.2*n.fbm(r/110,c/110,2),p=this.track.near(t+.5,e+.5,!1),m=this.caveProfile(p.s),g=m.sub,_=Math.max(22,m.halfW-14),v=tt(_,m.halfW+18,i),x=(32+24*n.ridge(r/145,c/145,4))*v,b=Math.floor(x/3)*3+x%3*.35,M=s.fbm(t/115,e/115,3),A=tt(this.hw+7,this.hw+16,i)*(1-tt(m.halfW-4,m.halfW+10,i)),w=0;g==="lush_river"||g==="lush_waterfall"?w=tt(-.08,.24,M)*A*14:g==="lava_dripstone"?w=tt(-.06,.26,M)*A*25:g==="dripstone_cathedral"?w=tt(.06,.34,M)*A*13:g==="ancient_viaducts"||g==="ancient_city"?w=tt(.04,.36,M)*A*20:w=tt(.14,.42,M)*A*12,u=d+f+b-w;break}}return u+this.detail(t,e,i)}detail(t,e,i){if(i<12)return 0;let n=this.noise,s=this.noise3,o=tt(12,24,i),l=Math.max(0,this.noise2.fbm(t/47+5,e/47-2,2)-.18);switch(this.st){case"taiga":return o*(3.2*s.fbm(t/24,e/24,3)+1.2*n.n2(t/7.5,e/7.5)+16*l);case"jungle":return o*(3.8*s.fbm(t/20,e/20,3)+1.4*n.n2(t/6.5,e/6.5)+20*l);case"desert":return o*(3.5*Math.pow(n.ridge(t/16,e/34,2),2)+1.2*s.fbm(t/22,e/22,2)+9*l);case"arctic":return o*(2.6*s.fbm(t/18,e/30,3)+.8*n.n2(t/6,e/6)+12*l);case"nether":return o*(4.2*s.fbm(t/16,e/16,3)+1.8*n.n2(t/5.5,e/5.5)+18*l);case"shore":return this.inland(t,e)<6?0:o*(1.6*s.fbm(t/20,e/20,2)+9*l);case"darkforest":return o*(1.4*s.fbm(t/22,e/22,2)+.6*n.n2(t/7,e/7)+6*l);case"cherry":return o*(2.2*s.fbm(t/22,e/22,3)+.8*n.n2(t/7,e/7)+11*l);case"peaks":return o*(3*s.fbm(t/18,e/18,3)+1.2*n.n2(t/6,e/6)+14*l);case"ocean":return o*(1*s.fbm(t/16,e/16,2)+5*l);case"badlands":return o*(.8*s.fbm(t/24,e/24,2)+3*l);case"meadow":return o*(2.6*s.fbm(t/24,e/24,3)+.9*n.n2(t/7.5,e/7.5)+13*l);case"plains":return o*(1*s.fbm(t/26,e/26,2)+.4*n.n2(t/8,e/8)+3*l);case"deepdark":return o*(3.4*s.fbm(t/16,e/16,3)+1.6*n.n2(t/5.5,e/5.5)+14*l)}return 0}runoff(t,e){return this.st==="shore"?this.hw+1.85:this.st==="deepdark"?this.hw+2.4:this.hw+2+3*(.5+.5*this.noise3.n2(t/41+3.7,e/41-8.1))}column(t,e){let i=this.col,n=this.A,s=this.B,o=this.track.near(t+.5,e+.5,!1);i.d=o.d,i.s=o.s,i.fluid=0,i.band=0;let l=o.d<60?this.runoff(t+.5,e+.5):this.hw+4;if(o.d<l){if(i.smooth=1,i.h=o.h,i.raw=o.h,o.d<this.hw)i.kind=1,i.top=this.pathTile(t,e,o),i.sideTop=i.top,i.sub=this.st==="nether"?n.nether_brick:n.stone_brick,i.deep=i.sub;else{i.kind=2;let c=this.track.K[o.i];(c>.0048&&o.lat<0||c<-.0048&&o.lat>0)&&o.d<this.hw+3.6?(i.top=this.st==="desert"?n.sand:this.st==="badlands"?n.red_sand:this.st==="nether"?n.nether_sand:n.gravel,i.sideTop=i.top,i.sub=i.top,i.deep=n.stone):this.surfaceTiles(i,Math.floor(i.h),t,e,!1)}return i}i.smooth=0,i.kind=0;let d=o.h,h=o.d,a=this.terrainRaw(t,e,h),r;if(h>1e8)r=Math.round(a);else{let c=a-d,u=tt(l-.25,l+3.8+.55*Math.abs(c),h),f=rt(d,a,u);r=h<l+1.5&&c<.8?Math.floor(f+.05):Math.round(f)}return i.raw=r,s.ice&&r<this.water?(i.h=this.water,i.top=n.ice,i.sideTop=n.packed_ice,i.sub=n.packed_ice,i.deep=n.stone,i):(i.h=r,this.surfaceTiles(i,r,t,e,!1),r<this.water&&!this.under?i.fluid=1:r<this.lava&&(i.fluid=2),i)}pathTile(t,e,i){let n=this.A,s=this.track,o=t+.5-this.start.x,l=e+.5-this.start.z,d=o*this.start.tx+l*this.start.tz,h=this.pathTiles,a=U(t,e,5),r=this.noise2.n2(t/9,e/9);return r>.4?h[1%h.length]:r<-.5?h[2%h.length]:h[Math.floor(a*a*h.length)]}surfaceTiles(t,e,i,n){let s=this.A,o=this.B,l=o.base;if(t.kind===0&&e>=this.water+1){let d=this.noise2.fbm(i/47+5,n/47-2,2),h=this.noise3.n2(i/13+40,n/13-7),a=U(i,n,61);if(d>.36+.05*h){let r=this.st;if(r==="taiga"||r==="jungle"){t.top=a<.45?s.mossycobble:a<.8?s.stone:s.cobble,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;return}if(r==="desert"&&e<=l+20){t.top=a<.7?s.desert_stone:s.desert_sandstone,t.sideTop=s.desert_stone,t.sub=s.desert_stone,t.deep=s.desert_stone;return}if(r==="arctic"&&a<.55){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;return}}if(this.st==="taiga"&&e<l+48){if(h>.42){t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side,t.sub=s.dirt,t.deep=s.stone;return}if(h<-.62){t.top=a<.6?s.gravel:s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}if(Math.abs(h)<.025){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}}if(this.st==="jungle"&&e<l+48){if(h<-.6){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;return}if(h>.6){t.top=s.mossycobble,t.sideTop=s.mossycobble,t.sub=s.dirt,t.deep=s.stone;return}}if(this.st==="desert"&&e<=l+20){if(h>.55){t.top=s.desert_sandstone,t.sideTop=s.desert_sandstone,t.sub=s.desert_sandstone,t.deep=s.desert_stone;return}if(h<-.6){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.sandstone;return}}if(this.st==="arctic"&&h<-.62&&a<.6){t.top=s.gravel,t.sideTop=s.gravel,t.sub=s.permafrost,t.deep=s.stone;return}}switch(this.st){case"desert":e>l+20?(t.top=s.red_sand,t.sideTop=s.tc_orange,t.sub=s.tc_orange,t.deep=s.tc_red,t.band=1):e<this.water+2&&t.kind!==2?(t.top=e<this.water+1?s.sand:s.grass,t.sideTop=e<this.water+1?s.sand:s.grass_side,t.sub=s.sand,t.deep=s.sandstone):(t.top=t.kind===2?s.sand:s.desert_sand,t.sideTop=t.top,t.sub=t.top,t.deep=s.desert_sandstone);break;case"jungle":if(e<this.water+1){t.top=s.clay,t.sideTop=s.clay,t.sub=s.dirt,t.deep=s.stone;break}if(e>l+48){t.top=s.stone,t.sideTop=s.mossycobble,t.sub=s.stone,t.deep=s.stone;break}t.kind===2||this.noise2.n2(i/14,n/14)>.2?(t.top=s.grass,t.sideTop=s.grass_side):(t.top=s.litter,t.sideTop=s.litter_side),t.sub=s.dirt,t.deep=s.stone;break;case"taiga":{let d=5*this.noise2.n2(i/22,n/22);if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.stone;break}if(e>l+95+d){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>l+70+d){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}if(e>l+48+d){t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side,t.sub=s.dirt,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"nether":{let d=this.netherRegion(i,n),h=U(i,n,68),a=s.blackstone??s.basalt,r=s.gilded_blackstone??a,c=s.magma??s.netherrack;if(t.sub=s.netherrack,t.deep=s.netherrack,t.sideTop=s.netherrack,e<=this.lava+2&&t.kind===0){t.top=h<.42?c:h<.78?a:s.basalt_top,t.sideTop=a,t.sub=s.basalt,t.deep=s.obsidian;break}d==="crimson"?(t.top=h<.82?s.crimson_nylium:s.netherrack,t.sideTop=s.netherrack):d==="warped"?(t.top=h<.84?s.warped_nylium:s.netherrack,t.sideTop=s.netherrack,t.sub=s.netherrack):d==="fortress"?(t.top=h<.46?a:h<.78?s.nether_brick:h<.88?r:s.crimson_nylium,t.sideTop=a,t.sub=a,t.deep=s.obsidian):d==="soul"?(t.top=h<.62?s.nether_sand:s.soul_soil,t.sideTop=s.soul_soil,t.sub=s.soul_soil,t.deep=s.basalt):d==="basalt"?(t.top=h<.48?s.basalt_top:h<.82?a:c,t.sideTop=s.basalt,t.sub=a,t.deep=s.obsidian):t.top=s.netherrack;break}case"shore":{let d=this.inland(i,n),h=U(i,n,63);if(e<this.water){if(this.noise2.n2(i/34,n/34)+.3*this.noise3.n2(i/9,n/9)>.25&&e>this.water-9){let r=[s.coral_pink,s.coral_yellow,s.coral_blue,s.coral_purple];t.top=r[Math.floor(U(Math.floor(i/3),Math.floor(n/3),64)*4)],t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}t.top=e<this.water-8?s.gravel:s.sand,t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}if(d<22&&e<this.water+5){t.top=h<.45?s.stone:h<.7?s.gravel:s.sand,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}if(e>this.water+150){t.top=e>this.water+260?s.snow:s.stone,t.sideTop=t.top===s.snow?s.snow_side:s.stone,t.sub=s.stone,t.deep=s.stone;break}if(this.noise2.n2(i/21,n/21)>.42){t.top=h<.7?s.stone:s.gravel,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"darkforest":{if(e<this.water+1){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;break}let d=this.noise3.n2(i/17+3,n/17-9);d>.35?(t.top=s.coniferous_litter,t.sideTop=s.coniferous_litter_side):d<-.55?(t.top=s.moss,t.sideTop=s.moss):(t.top=s.grass,t.sideTop=s.grass_side),t.sub=s.dirt,t.deep=s.stone;break}case"cherry":case"meadow":{let d=5*this.noise2.n2(i/22,n/22);if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.stone;break}if(e>l+110+d){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>l+80+d){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"peaks":{let d=6*this.noise2.n2(i/18,n/18),h=U(i,n,65);if(e<this.water+1){t.top=s.gravel,t.sideTop=s.gravel,t.sub=s.stone,t.deep=s.stone;break}if(e>l+170+d){t.top=h<.6?s.packed_ice:s.snow,t.sideTop=s.packed_ice,t.sub=s.packed_ice,t.deep=s.stone;break}if(e>l+55+d){t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.stone,t.deep=s.stone;break}if(e>l+22+d){t.top=h<.2?s.gravel:s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"ocean":{let d=this.oceanZone(t.s),h=this.noise2.fbm(i/85,n/85,3),a=U(i,n,66),r=[s.coral_blue,s.coral_pink,s.coral_purple,s.coral_yellow,s.coral_red??s.coral_pink],c=s.prismarine_bricks??s.prismarine,u=s.magma??s.obsidian;if(d==="coral_reef"){if(h>.04&&this.noise3.n2(i/7,n/7)>-.25){t.top=r[Math.floor(U(Math.floor(i/3),Math.floor(n/3),67)*5)],t.sideTop=t.top,t.sub=s.sand,t.deep=s.sandstone;break}t.top=a<.14?s.silver_sand:s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.sandstone;break}if(d==="ruins"){if(h>.18){t.top=a<.55?s.sandstone:a<.85?s.stone_brick:s.sandstone_block,t.sideTop=s.sandstone,t.sub=s.sandstone,t.deep=s.stone;break}if(h<-.14&&this.noise3.n2(i/7,n/7)>-.2){t.top=r[Math.floor(U(Math.floor(i/3),Math.floor(n/3),67)*5)],t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}t.top=a<.16?s.silver_sand:s.sand,t.sideTop=s.sand,t.sub=s.sand,t.deep=s.sandstone;break}if(d==="kelp_shipwreck"){let f=this.noise3.n2(i/20+5,n/20);t.top=f>.36?s.gravel:f<-.45?s.clay:s.sand,t.sideTop=t.top,t.sub=s.sand,t.deep=s.stone;break}if(e<l-4&&this.noise3.n2(i/8,n/8)>.48){t.top=a<.65?u:s.obsidian,t.sideTop=s.obsidian,t.sub=s.basalt,t.deep=s.obsidian;break}if(h>.16){t.top=a<.55?c:a<.82?s.prismarine:s.dark_prismarine,t.sideTop=s.prismarine,t.sub=s.stone,t.deep=s.deepslate??s.stone;break}t.top=a<.52?s.gravel:a<.8?s.stone:s.sand,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.deepslate??s.stone;break}case"badlands":{if(e<this.water+1){t.top=s.red_sand,t.sideTop=s.red_sand,t.sub=s.red_sand,t.deep=s.tc_orange;break}if(e>l+6){let d=e>l+26&&this.noise3.n2(i/60,n/60)>.1;t.top=d?U(i,n,68)<.6?s.dry_dirt:s.grass:s.red_sand,t.sideTop=s.tc_orange,t.sub=s.tc_orange,t.deep=s.tc_red,t.band=1;break}t.top=s.red_sand,t.sideTop=s.red_sand,t.sub=s.red_sand,t.deep=s.tc_orange;break}case"plains":{if(e<this.water+1){t.top=s.sand,t.sideTop=s.sand,t.sub=s.dirt,t.deep=s.stone;break}let d=this.noise3.n2(i/30+11,n/30-4);if(t.kind===0&&d>.62){t.top=s.dirt,t.sideTop=s.dirt,t.sub=s.dirt,t.deep=s.stone;break}t.top=s.grass,t.sideTop=s.grass_side,t.sub=s.dirt,t.deep=s.stone;break}case"arctic":if(e>l+45+4*this.noise2.n2(i/14,n/14)&&this.noise2.n2(i/7,n/7)>.1){t.top=s.stone,t.sideTop=s.stone,t.sub=s.stone,t.deep=s.stone;break}t.top=s.snow,t.sideTop=s.snow_side,t.sub=s.permafrost,t.deep=s.stone;break;case"deepdark":{let d=this.caveSubZone(t.s),h=this.noise2.fbm(i/22,n/22,2),a=this.noise3.n2(i/10+7,n/10-5),r=U(i,n,69),c=s.sculk??s.dark_prismarine,u=s.sculk_catalyst??s.prismarine,f=s.deepslate??s.basalt,p=s.deepslate_bricks??s.stone_brick,m=s.tuff??s.stone,g=s.dripstone??s.tc_brown,_=s.amethyst??s.coral_purple,v=s.calcite??s.tc_white;d==="ancient_city"||d==="ancient_viaducts"?t.d<this.hw+7&&h>.04||h>.1?(t.top=a>.56||r<.09&&h>.28?u:c,t.sideTop=c,t.sub=f,t.deep=s.obsidian):(t.top=r<.48?p:r<.8?f:m,t.sideTop=f,t.sub=f,t.deep=s.obsidian):d==="dripstone_cathedral"?e<=this.water+1?(t.top=r<.55?g:m,t.sideTop=f,t.sub=f,t.deep=f):h>-.14?(t.top=r<.78?g:r<.92?s.tc_brown:m,t.sideTop=g,t.sub=m,t.deep=f):(t.top=r<.52?m:r<.84?f:s.stone,t.sideTop=m,t.sub=f,t.deep=s.obsidian):d==="lava_dripstone"?e<=this.lava+2?(t.top=r<.55?s.basalt_top:s.obsidian,t.sideTop=s.basalt,t.sub=s.obsidian,t.deep=s.obsidian):h>-.08?(t.top=r<.74?g:r<.9?s.tc_brown:s.basalt_top,t.sideTop=g,t.sub=f,t.deep=s.basalt):(t.top=r<.45?s.basalt_top:r<.8?f:m,t.sideTop=s.basalt,t.sub=f,t.deep=s.obsidian):d==="amethyst_geode"?e<=this.water+1?(t.top=r<.55?m:f,t.sideTop=f,t.sub=f,t.deep=s.obsidian):h>.34&&a>.18?(t.top=a>.44?_:v,t.sideTop=v,t.sub=f,t.deep=s.obsidian):h>.2?(t.top=v,t.sideTop=m,t.sub=f,t.deep=s.obsidian):(t.top=r<.48?f:r<.82?m:s.basalt_top,t.sideTop=f,t.sub=f,t.deep=s.obsidian):e<=this.water+1?(t.top=r<.62?s.clay:s.moss,t.sideTop=s.clay,t.sub=s.clay,t.deep=m):h>-.18?(t.top=r<.78?s.moss:r<.92?s.mossycobble:s.clay,t.sideTop=s.moss,t.sub=s.dirt,t.deep=m):(t.top=r<.45?m:r<.78?s.stone:s.mossycobble,t.sideTop=m,t.sub=f,t.deep=f);break}}}treeAtCell(t,e){let i=t*100003+e,n=this.treeCache.get(i);if(n!==void 0)return n;let s=this._treeAtCell(t,e);return this.treeCache.size>32e3&&this.treeCache.clear(),this.treeCache.set(i,s),s}_treeAtCell(t,e){let i=this.treeGrid,n=this.B.seed,s=this.st,o=this.A,l=t*i+Math.floor(U(t,e,n+1)*i),d=e*i+Math.floor(U(t,e,n+2)*i),h=this.noise3.fbm(l/260,d/260,2),a;switch(s){case"taiga":a=.52+.44*tt(-.35,.2,h);break;case"jungle":a=.74+.24*tt(-.35,.25,h);break;case"desert":a=.28;break;case"arctic":a=.3+.5*tt(-.25,.3,h);break;case"nether":{let _=this.netherRegion(l,d);a=_==="crimson"||_==="warped"?.9:_==="fortress"?.34:.62;break}case"shore":a=this.inland(l,d)<10?0:.28+.38*tt(-.25,.3,h);break;case"plains":a=.16+.48*tt(.05,.45,h);break;case"darkforest":a=.8+.18*tt(-.45,.15,h);break;case"cherry":a=.58+.38*tt(-.35,.25,h);break;case"peaks":a=.3+.46*tt(-.25,.25,h);break;case"ocean":a=.62+.34*tt(-.2,.3,this.noise2.fbm(l/95,d/95,3));break;case"badlands":a=.3;break;case"meadow":a=.16+.36*tt(.1,.48,h);break;case"deepdark":a=.62;break}if(U(t,e,n)>a)return null;let r=this.column(l,d),c=s==="darkforest"||s==="cherry"||s==="jungle"?4.2:s==="deepdark"||s==="ocean"||s==="arctic"||s==="nether"?4.6:s==="plains"?7:5.5;if(r.d<this.hw+c+3.2*U(t,e,n+6)||r.fluid||r.smooth)return null;let u=!this.under&&this.water>-100&&r.d<62&&r.h<=this.water+5.5&&(s==="jungle"||s==="darkforest"||s==="taiga"||s==="cherry"||s==="meadow"||s==="plains"||s==="peaks");if(u&&U(t,e,n+19)>(s==="jungle"||s==="darkforest"?.16:.28))return null;let f=this.track.cross;if(f&&Math.abs(l-f.x)<60&&Math.abs(d-f.z)<60&&this.track._nearWin(l+.5,d+.5,f.iUp,this.track.qb).d<this.hw+c+2.5)return null;let p=U(t,e,n+3),m=this.B.base,g=null;if(s==="taiga")r.top===o.snow||r.top===o.stone||r.top===o.sand?g=null:r.h>m+36||r.top===o.coniferous_litter?g=p<.48?"tallspruce":p<.88?"spruce":"bush":g=p<.18?"oak":p<.32?"birch":p<.66?"tallspruce":p<.88?"spruce":p<.94?"bigoak":"bush";else if(s==="jungle")r.top===o.stone||r.top===o.clay?g=null:u?g=p<.55?"palm":"bush":g=p<.34?"giant":p<.72?"jungle":p<.92?"bush":"oak";else if(s==="desert")g=r.band?null:r.h<this.water+5?p<.85?"palm":null:p<.8?"cactus":p<.92?"acacia":"deadbush";else if(s==="arctic")g=r.top===o.ice?p<.16?"spike":null:r.top===o.stone?null:p<.38?"tallspruce":p<.72?"spruce":"spike";else if(s==="nether"){let _=this.netherRegion(l,d);_==="crimson"?g=p<.95?"crimson":"glow":_==="warped"?g=p<.95?"warped":"glow":_==="fortress"?g=p<.45?"crimson":p<.78?"soul_brazier":"pillar":_==="basalt"?g=p<.88?"pillar":"glow":_==="soul"?g=p<.48?"soul_brazier":p<.82?"pillar":"spire":g=p<.46?"pillar":p<.88?"spire":"glow"}else if(s==="shore")g=r.top!==o.grass?null:p<.48?"palm":p<.76?"oak":p<.9?"birch":"bush";else if(s==="plains")g=r.top!==o.grass?null:p<.34?"oak":p<.64?"bigoak":p<.82?"birch":"bush";else if(s==="darkforest")g=r.top===o.dirt?null:p<.74?"darkoak":p<.83?"redmush":p<.9?"brownmush":p<.96?"oak":"bush";else if(s==="cherry")g=r.top!==o.grass?null:p<.5?"bigcherry":p<.88?"cherry":p<.96?"cbush":"oak";else if(s==="peaks")g=r.top===o.snow||r.top===o.packed_ice?p<.24?"spike":null:r.top===o.grass?p<.48?"tallspruce":p<.92?"spruce":"bush":p<.35?"spruce":null;else if(s==="ocean"){let _=this.oceanZone(r.s);_==="coral_reef"?g=p<.72?"coral":p<.83?"wildlife_fish":p<.91?"wildlife_turtle":p<.96?"wildlife_dolphin":"magma_vent":_==="ruins"?g=p<.54?"coral":p<.72?"pillar_p":p<.84?"wildlife_turtle":p<.94?"wildlife_fish":"wildlife_dolphin":_==="kelp_shipwreck"?g=p<.56?"kelp_grove":p<.76?"coral":p<.88?"wildlife_dolphin":p<.95?"wildlife_fish":"magma_vent":g=p<.46?"rock_stack_ocean":p<.66?"pillar_p":p<.82?"magma_vent":p<.92?"wildlife_dolphin":"coral"}else if(s==="badlands")g=r.top===o.grass||r.top===o.dry_dirt?p<.72?"oak":"deadbush":r.band?null:p<.68?"cactus":"deadbush";else if(s==="meadow")g=r.top!==o.grass?null:p<.3?"oak":p<.6?"bigoak":p<.84?"birch":"bush";else if(s==="deepdark"){let _=this.caveSubZone(r.s);_==="ancient_city"||_==="ancient_viaducts"?g=p<.44?"sculk_pillar":p<.72?"ruined_arch_pier":p<.9?"glow_cluster":"stalagmite":_==="dripstone_cathedral"?g=p<.36?"dripstone_col":p<.92?"stalagmite":"glow_cluster":_==="lava_dripstone"?g=p<.34?"dripstone_col":p<.88?"stalagmite":"pillar":_==="amethyst_geode"?g=p<.62?"amethyst_spire":p<.84?"stalagmite":"glow_cluster":g=p<.68?"azalea":p<.88?"stalagmite":"glow_cluster"}return g?{type:g,x:l,z:d,y:r.h,r:U(t,e,n+4),h2:U(t,e,n+5)}:null}buildTree(t,e,i=null){let n=this.A,{x:s,y:o,z:l}=t,d=t.r,h=(a,r,c,u,f,p,m=.8)=>{let g=Math.ceil(Math.max(u,f));for(let _=-g;_<=g;_++)for(let v=-g;v<=g;v++)for(let x=-g;x<=g;x++){let b=(v*v+x*x)/(u*u)+_*_/(f*f);b>1.05||b>.62&&U(a+v*7+_*3,c+x*13+_*31,9)>m||e(a+v,r+_,c+x,p,!0)}};switch(t.type){case"oak":{let a=5+Math.floor(d*3);for(let r=0;r<a;r++)e(s,o+r,l,n.tree);h(s,o+a-1,l,2.7,2.2,n.leaves,.7);break}case"bigoak":{let a=8+Math.floor(d*4);for(let c=0;c<a;c++)e(s,o+c,l,n.tree);let r=[[1,0],[-1,0],[0,1],[0,-1]];for(let c=0;c<4;c++){let[u,f]=r[c],p=o+a-4+(c&1);for(let m=1;m<=3;m++)e(s+u*m,p+(m>>1),l+f*m,n.tree);h(s+u*3,p+2,l+f*3,2.6,1.8,n.leaves,.7)}h(s,o+a,l,3.4,2.6,n.leaves,.7);break}case"birch":{let a=6+Math.floor(d*4);for(let r=0;r<a;r++)e(s,o+r,l,n.aspen);h(s,o+a-1,l,2.2,2.6,n.aspen_leaves,.75);break}case"spruce":case"tallspruce":{let a=t.type==="tallspruce",r=(a?15:9)+Math.floor(d*(a?10:9)),c=this.st==="arctic"||o>this.B.base+55;for(let f=0;f<r;f++)e(s,o+f,l,n.pine);let u=a?5:3;for(let f=u;f<=r+1;f++){let p=(r+1-f)/(r-u+1),m=f%3===0?.65:f%3===1?-.35:.25,g=f===r+1?0:Math.max(0,Math.round(p*(a?4.2:3.4)+m));for(let _=-g;_<=g;_++)for(let v=-g;v<=g;v++)_*_+v*v>g*g+.6||(_===0&&v===0&&f<r||e(s+_,o+f,l+v,n.pine_needles,!0),c&&f&1&&_*_+v*v>(g-1)*(g-1)&&g>0&&e(s+_,o+f+1,l+v,n.snow,!1,!0))}c&&e(s,o+r+2,l,n.snow,!1,!0);break}case"giant":{let a=20+Math.floor(d*10);for(let r=0;r<a;r++)for(let c=0;c<2;c++)for(let u=0;u<2;u++)e(s+c,o+r,l+u,n.jungletree);h(s,o+a,l,5.5,2.4,n.jungleleaves,.7);for(let r=0;r<14;r++){let c=r*.45+t.h2*6,u=s+Math.round(Math.cos(c)*5),f=l+Math.round(Math.sin(c)*5),p=3+Math.floor(U(u,f,5)*9);for(let m=1;m<=p;m++)e(u,o+a-1-m,f,n.vine,!0)}for(let r=0;r<3;r++){let c=t.h2*6.28+r*2.1,u=o+Math.floor(a*(.5+.12*r)),f=Math.round(Math.cos(c)*4),p=Math.round(Math.sin(c)*4);for(let m=1;m<=4;m++)e(s+Math.round(f*m/4),u+(m>>1),l+Math.round(p*m/4),n.jungletree);h(s+f,u+3,l+p,3,1.6,n.jungleleaves,.7)}break}case"jungle":{let a=9+Math.floor(d*8);for(let r=0;r<a;r++)e(s,o+r,l,n.jungletree);h(s,o+a,l,3.3,1.8,n.jungleleaves,.7);for(let r=0;r<6;r++){let c=r*1.05+t.h2*6,u=s+Math.round(Math.cos(c)*3),f=l+Math.round(Math.sin(c)*3),p=2+Math.floor(U(u,f,5)*6);for(let m=1;m<=p;m++)e(u,o+a-1-m,f,n.vine,!0)}break}case"bush":{let a=this.st==="jungle"?n.jungleleaves:n.leaves;e(s,o,l,this.st==="jungle"?n.jungletree:n.tree),h(s,o+1,l,2.2,1.4,a,.6);break}case"darkoak":{let a=6+Math.floor(d*4);for(let r=0;r<a;r++)for(let c=0;c<2;c++)for(let u=0;u<2;u++)e(s+c,o+r,l+u,n.darkoak);h(s,o+a,l,4.6+d,1.8,n.darkoak_leaves,.72),h(s,o+a+2,l,3.2,1.4,n.darkoak_leaves,.7);break}case"redmush":{let a=5+Math.floor(d*4);for(let r=0;r<a;r++)e(s,o+r,l,n.mush_stem);for(let r=-2;r<=1;r++)for(let c=-3;c<=3;c++)for(let u=-3;u<=3;u++){let f=r===1?2:3,p=Math.max(Math.abs(c),Math.abs(u));p>f||r<1&&p<f||r===1&&p===f&&Math.abs(c)===Math.abs(u)||Math.abs(c)===3&&Math.abs(u)===3||e(s+c,o+a+r,l+u,n.mush_red)}break}case"brownmush":{let a=5+Math.floor(d*4);for(let r=0;r<a;r++)e(s,o+r,l,n.mush_stem);for(let r=-4;r<=4;r++)for(let c=-4;c<=4;c++)!(Math.abs(r)===4&&Math.abs(c)>=3)&&!(Math.abs(c)===4&&Math.abs(r)>=3)&&e(s+r,o+a,l+c,n.mush_brown);break}case"cherry":case"bigcherry":{let a=t.type==="bigcherry",r=(a?6:4)+Math.floor(d*2);for(let f=0;f<r;f++)e(s,o+f,l,n.cherry_log);let c=t.h2*6.28,u=a?[0,2.1,4.2]:[0,Math.PI];for(let f=0;f<u.length;f++){let p=c+u[f],m=Math.round(Math.cos(p)),g=Math.round(Math.sin(p)),_=s,v=l,x=o+r-1,b=a?4:3;for(let A=1;A<=b;A++)_+=m,v+=g,x+=1,e(_,x,v,n.cherry_log);let M=f===0?2.5:2.1;h(_,x+2,v,(a?4.2:3.6)+d*.8,M,n.cherry_leaves,.78);for(let A=0;A<(a?9:7);A++){let w=A*.8+t.h2*5,N=_+Math.round(Math.cos(w)*3),O=v+Math.round(Math.sin(w)*3),E=1+Math.floor(U(N,O,12)*3);for(let S=0;S<E;S++)e(N,x-S,O,n.cherry_leaves,!0)}}break}case"cbush":{e(s,o,l,n.cherry_log),h(s,o+1,l,2.2,1.4,n.cherry_leaves,.6);break}case"coral":{let a=[n.coral_blue,n.coral_pink,n.coral_purple,n.coral_yellow,n.coral_red??n.coral_pink],r=a[Math.floor(d*5)],c=a[Math.floor(t.h2*5)],u=a[Math.floor(U(s,l,15)*5)],f=Math.floor(U(s,l,16)*3);if(f===0){h(s,o,l,1.8+d*1.4,1.3,r,.82);let p=4+Math.floor(d*3);for(let m=0;m<p;m++){let g=m*(6.28/p)+t.h2*3,_=3+Math.floor(U(s+m,l,13)*6),v=s+Math.round(Math.cos(g)*1.6),x=l+Math.round(Math.sin(g)*1.6),b=m%3===0?r:m%3===1?c:u;for(let M=0;M<_;M++)e(v,o+1+M,x,b),(M===Math.floor(_*.5)||M===_-2)&&(v+=Math.round(Math.cos(g)),x+=Math.round(Math.sin(g)),e(v,o+1+M,x,b));i&&U(v,x,18)<.55&&i(v,o+1+_,x,m&1?n.p_coral_a:n.p_coral_b,d,.48,.95)}}else if(f===1){let p=2+Math.floor(d*2);for(let m=0;m<p;m++){let g=2.6-m*.6+t.h2*.8,_=o+m*2,v=m===0?r:c;for(let x=-3;x<=3;x++)for(let b=-3;b<=3;b++)x*x+b*b<=g*g&&e(s+x,_,l+b,v);m>0&&e(s,_-1,l,r)}i&&n.sea_pickle!=null&&i(s,o+p*2-1,l,n.sea_pickle,d,.44,.9)}else{let p=4+Math.floor(d*5);h(s,o,l,2.2,1.5,r,.85);for(let m=1;m<=p;m++){let g=Math.round(Math.sin(m*.6+t.h2*6)*1.4);e(s+g,o+m,l,m>p*.5?c:r),m<p-1&&e(s+g+1,o+m,l+(m&1),r)}i&&n.sea_pickle!=null&&t.h2<.6&&i(s+1,o+2,l,n.sea_pickle,t.h2,.42,.85)}break}case"pillar_p":{let a=n.prismarine_bricks??n.prismarine,r=n.sea_lantern??n.glowstone,c=5+Math.floor(d*d*14);for(let u=0;u<c;u++)for(let f=0;f<2;f++)for(let p=0;p<2;p++)e(s+f,o+u,l+p,u%4===0?n.dark_prismarine:U(s+f,o+u,l+p)<.55?a:n.prismarine);e(s,o+c,l,r),e(s+1,o+c,l+1,r);break}case"rock_stack_ocean":{let a=n.prismarine_bricks??n.prismarine,r=n.sea_lantern??n.glowstone,c=n.deepslate??n.stone,u=10+Math.floor(d*14);for(let f=0;f<u;f++){let p=f<u*.35?2:f<u*.72?1:0;for(let m=-p;m<=p;m++)for(let g=-p;g<=p;g++){if(Math.abs(m)+Math.abs(g)>p+(f<3?1:0))continue;let _=U(s+m*3,l+g*5+f*7,43),v=f===Math.floor(u*.6)&&m===0&&g===0?r:_<.14?t.h2<.5?n.coral_purple:n.coral_pink:_<.45?n.stone:_<.72?a:c;e(s+m,o+f,l+g,v)}}break}case"magma_vent":{let a=n.magma??n.lava,r=n.bubbles;for(let c=-1;c<=1;c++)for(let u=-1;u<=1;u++)e(s+c,o,l+u,c===0&&u===0?a:n.obsidian);if(e(s,o+1,l,a),i&&r!=null){let c=Math.min(20,Math.max(8,Math.floor(this.water-o-4)));for(let u=2;u<=c;u+=2)i(s,o+u,l,r,U(s,l+u,55),.46,1.8)}break}case"kelp_grove":{if(i){let a=5+Math.floor(d*4);for(let r=0;r<a;r++){let c=Math.round((U(s+r,l,61)-.5)*4),u=Math.round((U(s,l+r,62)-.5)*4),f=Math.min(22,Math.max(8,Math.floor(8+U(s+r,l+r,63)*14)));for(let p=0;p<f&&!(o+p>=this.water-3);p++)i(s+c,o+p,l+u,n.p_kelp,U(s+c,l+u,64),.46,1)}}break}case"wildlife_turtle":{let a=n.turtle_shell??n.moss,r=n.sand,c=Math.min(this.water-6,o+7+Math.floor(d*7)),u=t.h2<.5?1:0,f=(p,m)=>u?[m,p]:[p,m];for(let p=-1;p<=2;p++)for(let m=-1;m<=1;m++){let[g,_]=f(p,m);e(s+g,c,l+_,r,!1,!1,!0),e(s+g,c+1,l+_,a,!1,!1,!0)}for(let[p,m]of[[1,-2],[1,-3],[1,2],[1,3],[-2,-1],[-2,1]]){let[g,_]=f(p,m);e(s+g,c,l+_,a,!1,!1,!0)}{let[p,m]=f(3,0);e(s+p,c,l+m,a,!1,!1,!0)}break}case"wildlife_dolphin":{let a=n.dolphin_skin??n.silver_sand,r=Math.min(this.water-5,o+9+Math.floor(d*8)),c=t.h2<.5?1:0,u=(f,p)=>c?[p,f]:[f,p];for(let f=-3;f<=3;f++){let[p,m]=u(f,0);e(s+p,r,l+m,a,!1,!1,!0),f>=-1&&f<=2&&e(s+p,r+1,l+m,a,!1,!1,!0)}{let[f,p]=u(4,0);e(s+f,r,l+p,a,!1,!1,!0)}{let[f,p]=u(0,0);e(s+f,r+2,l+p,a,!1,!1,!0)}for(let[f,p]of[[1,-1],[1,1],[-4,-1],[-4,0],[-4,1]]){let[m,g]=u(f,p);e(s+m,r,l+g,a,!1,!1,!0)}break}case"wildlife_fish":{let a=n.clownfish??n.tc_orange,r=Math.min(this.water-5,o+4+Math.floor(d*5)),c=4+Math.floor(t.h2*3);for(let u=0;u<c;u++){let f=s+Math.round((U(s+u,l,71)-.5)*6),p=l+Math.round((U(s,l+u,72)-.5)*6),m=r+Math.floor(U(s+u,l+u,73)*4),g=u%3===0?a:u%3===1?n.coral_yellow:a;e(f,m,p,g,!1,!1,!0)}break}case"cactus":{let a=3+Math.floor(d*4);for(let r=0;r<a;r++)e(s,o+r,l,n.cactus);if(a>=5){let r=t.h2<.5?1:0,c=r?0:1,u=o+2;if(e(s+r,u,l+c,n.cactus),e(s+r*2,u,l+c*2,n.cactus),e(s+r*2,u+1,l+c*2,n.cactus),a>=6){let f=o+3;e(s-r,f,l-c,n.cactus),e(s-r*2,f,l-c*2,n.cactus),e(s-r*2,f+1,l-c*2,n.cactus)}}break}case"deadbush":e(s,o,l,n.acacia);break;case"palm":{let a=6+Math.floor(d*4),r=t.h2<.5?1:-1,c=s;for(let f=0;f<a;f++)f===Math.floor(a*.6)&&(c+=r),e(c,o+f,l,n.jungletree);let u=o+a;e(c,u,l,n.leaves,!0);for(let[f,p]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]]){let m=f&&p?2:3;for(let g=1;g<=m;g++)e(c+f*g,u-(g===m?1:0),l+p*g,n.leaves,!0)}break}case"acacia":{let a=5+Math.floor(d*2),r=t.h2<.5?1:-1;for(let c=0;c<a;c++)e(s+(c>2?r:0),o+c,l,n.acacia);for(let c=-3;c<=3;c++)for(let u=-3;u<=3;u++)c*c+u*u<=10&&e(s+r+c,o+a,l+u,n.acacia_leaves,!0);for(let c=-1;c<=1;c++)for(let u=-1;u<=1;u++)e(s+r+c,o+a+1,l+u,n.acacia_leaves,!0);break}case"spike":{let a=9+Math.floor(d*d*26);for(let r=0;r<a;r++){let c=r<a*.35?1:0;for(let u=-c;u<=c;u++)for(let f=-c;f<=c;f++){if(Math.abs(u)+Math.abs(f)>c)continue;let p=u===0&&f===0&&r<a-2?n.blue_ice:r===a-1?n.snow:n.packed_ice;e(s+u,o+r,l+f,p)}}break}case"pillar":{let a=5+Math.floor(d*d*22),r=d>.55?2:1;for(let c=0;c<a;c++)for(let u=0;u<r;u++)for(let f=0;f<r;f++)e(s+u,o+c,l+f,c===a-1?n.basalt_top:c>1&&U(s+u,o+c,l+f)<.07?n.shroomlight:n.basalt);t.h2<.45&&h(s,o+a,l,1.6,1.2,n.glowstone,.8);break}case"spire":{let a=10+Math.floor(d*d*30);for(let r=0;r<a;r++){let c=Math.max(0,Math.round((1-r/a)*2.4));for(let u=-c;u<=c;u++)for(let f=-c;f<=c;f++)u*u+f*f<=c*c+.5&&e(s+u,o+r,l+f,n.netherrack)}break}case"glow":h(s,o+1,l,1.5,1.2,n.glowstone,.8);break;case"crimson":case"warped":{let a=t.type==="crimson",r=7+Math.floor(d*11),c=a?n.crimson_stem:n.warped_stem,u=a?n.wart:n.warped_wart,f=d>.62;for(let m=0;m<r;m++)e(s,o+m,l,c),f&&m<r-2&&(e(s+1,o+m,l,c),e(s,o+m,l+1,c));let p=2.8+d*1.9;for(let m=-3;m<=2;m++)for(let g=-5;g<=5;g++)for(let _=-5;_<=5;_++){let v=g*g+_*_,x=p*(m===2?.48:m===1?.76:m===-3?.96:1);if(v>x*x||m<0&&v<(x-1.35)*(x-1.35))continue;let b=U(s+g*3,l+_*5+m*7,3),M=(m===-1||m===-2)&&v<(x-.6)*(x-.6)&&b<.085;e(s+g,o+r+m,l+_,M||b<.022?n.shroomlight:u)}if(t.h2<.58&&e(s+1,o+r-1,l,n.shroomlight),d>.72&&e(s,o+r-2,l-1,n.shroomlight),a){let m=n.weeping_vines??n.wart;for(let g=0;g<6;g++){let _=g*1.05+t.h2*6,v=s+Math.round(Math.cos(_)*(p-.7)),x=l+Math.round(Math.sin(_)*(p-.7)),b=2+Math.floor(U(v,x,8)*5);for(let M=1;M<=b;M++)i&&n.weeping_vines!=null?i(v,o+r-3-M,x,m,U(v,x+M,8),.42,1):e(v,o+r-3-M,x,n.wart,!0)}}break}case"soul_brazier":{let a=n.blackstone??n.basalt,r=n.gilded_blackstone??a,c=this.netherRegion(s,l)==="soul",u=4+Math.floor(d*5);for(let f=0;f<u;f++)e(s,o+f,l,f===0||f===u-1?r:a);for(let[f,p]of[[1,0],[-1,0],[0,1],[0,-1]])e(s+f,o,l+p,a);c?(e(s,o+u,l,n.soul_soil??a),i&&n.soul_fire!=null?i(s,o+u+1,l,n.soul_fire,d,.56,1.8):e(s,o+u+1,l,n.soul_lantern??n.glowstone)):(e(s,o+u,l,n.netherrack),i&&n.lantern!=null?i(s,o+u+1,l,n.lantern,d,.48,1.2):e(s,o+u+1,l,n.shroomlight));break}case"stalagmite":{let a=n.dripstone??n.tc_brown,r=n.tuff??n.stone,c=n.deepslate??n.stone,u=n.pointed_dripstone_up,f=8+Math.floor(d*d*19);for(let p=0;p<f;p++){let m=p<f*.24?2:p<f*.6?1:0;for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++){if(Math.abs(g)+Math.abs(_)>m)continue;let v=U(s+g*3,l+_*5+p*7,93),x=p===0&&v<.4?v<.2?r:c:v<.84?a:n.tc_brown;e(s+g,o+p,l+_,x)}}if(i&&u!=null){i(s,o+f,l,u,d,.5,2.2);for(let[p,m]of[[2,0],[-2,0],[0,2],[0,-2]]){let g=U(s+p,l+m,99);g<.65&&i(s+p,o+1,l+m,u,g,.44,1.4+g*1.4)}}break}case"dripstone_col":{let a=n.dripstone??n.tc_brown,r=n.tuff??n.stone,c=n.deepslate??n.stone,u=32+Math.floor(d*13);for(let f=0;f<u;f++){let p=Math.abs(f/u-.5)*2,m=p>.72?3:p>.44?2:p>.14?1:0;for(let g=-m;g<=m;g++)for(let _=-m;_<=m;_++){if(Math.abs(g)+Math.abs(_)>m+(p>.84?1:0))continue;let v=U(s+g*3,l+_*5+f*7,96);e(s+g,o+f,l+_,(f<3||f>u-4)&&v<.45?v<.22?r:c:v<.84?a:n.tc_brown)}}break}case"sculk_pillar":{let a=n.deepslate_bricks??n.stone_brick,r=n.deepslate??n.basalt,c=n.sculk??n.dark_prismarine,u=n.sculk_catalyst??n.prismarine,f=n.soul_lantern??n.blue_ice,p=n.soul_fire,m=10+Math.floor(d*12);for(let g=0;g<m;g++){let _=g<3;for(let v=0;v<=(_?1:0);v++)for(let x=0;x<=(_?1:0);x++){let b=U(s+v,l+x+g*3,94),M=g===0&&b<.58?b<.18?u:c:g===1&&b<.34?c:g%3===0?a:r;e(s+v,o+g,l+x,M)}}e(s,o+m,l,f),e(s,o+m+1,l,n.soul_soil??a),i&&p!=null&&i(s,o+m+2,l,p,d,.52,1.5);break}case"ruined_arch_pier":{let a=n.deepslate_bricks??n.stone_brick,r=n.deepslate??n.basalt,c=n.sculk??n.dark_prismarine,u=n.sculk_catalyst??n.prismarine,f=n.soul_fire,p=14+Math.floor(d*12),m=t.h2<.5?1:0,g=m?0:1;for(let _=0;_<p;_++){let v=_<3||_>=p-3;for(let x=-1;x<=1;x++)for(let b=-1;b<=1;b++){if(!v&&Math.abs(x)+Math.abs(b)>1||_>=p-2&&U(s+x*5,l+b*7+_,91)<.35)continue;let M=U(s+x,l+b+_*3,92),A=_<=1&&M<.42?M<.12?u:c:_%2===0?a:r;e(s+x,o+_,l+b,A)}}for(let _=2;_<=4;_++)e(s+m*_,o+p-3,l+g*_,a),_<=3&&e(s+m*_,o+p-2,l+g*_,r);e(s,o+p,l,n.soul_soil??r),i&&f!=null&&i(s,o+p+1,l,f,t.h2,.56,1.8);break}case"azalea":{let a=n.azalea_leaves??n.leaves,r=n.glow_berries??n.vine,c=4+Math.floor(d*3),u=t.h2<.33?1:t.h2<.66?-1:0;for(let p=0;p<c;p++)e(s+(p>=c-1?u:0),o+p,l,n.tree);let f=s+u;if(h(f,o+c,l,2.9,1.7,a,.78),h(f,o+c+1,l,2,1.1,d<.65?a:n.moss,.72),i)for(let p=0;p<3;p++){let m=p*2.1+t.h2*6,g=f+Math.round(Math.cos(m)*2),_=l+Math.round(Math.sin(m)*2),v=2+Math.floor(U(g,_,95)*3);for(let x=1;x<=v;x++)i(g,o+c-x,_,r,U(g,_+x,95),.38,1)}break}case"amethyst_spire":{let a=n.amethyst??n.coral_purple,r=n.amethyst_cluster,c=n.calcite??n.tc_white,u=n.deepslate??n.basalt;for(let p=-2;p<=2;p++)for(let m=-2;m<=2;m++){let g=p*p+m*m;g<=4&&e(s+p,o,l+m,g>=3?u:c)}let f=5+Math.floor(d*6);for(let p=1;p<=f;p++)e(s,o+p,l,a);i&&r!=null&&i(s,o+f+1,l,r,d,.5,1.4);for(let[p,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let g=1+Math.floor(U(s+p,l+m,98)*(f-2));for(let _=1;_<=g;_++)e(s+p,o+_,l+m,a);i&&r!=null&&i(s+p,o+g+1,l+m,r,U(s+p,l+m,97),.42,1.1)}break}case"glow_cluster":{let a=n.sculk??n.dark_prismarine,r=n.sculk_catalyst??n.warped_wart,c=t.h2<.55?r:n.shroomlight;e(s,o,l,a),h(s,o+1,l,1.2+d*.5,1,c,.72);break}}}treeProxy(t){let e=this.A,i=t.r;switch(t.type){case"oak":return{y0:3,y1:7+i*2,rad:2.5,tile:e.leaves_o,trunk:e.tree};case"bigoak":return{y0:5,y1:12+i*4,rad:4.5,tile:e.leaves_o,trunk:e.tree};case"birch":return{y0:4,y1:9+i*4,rad:2,tile:e.aspen_leaves_o,trunk:e.aspen};case"spruce":return{y0:2,y1:10+i*10,rad:2.2,tile:e.pine_needles_o,trunk:e.pine,cone:!0};case"tallspruce":return{y0:4,y1:16+i*10,rad:3,tile:e.pine_needles_o,trunk:e.pine,cone:!0};case"giant":return{y0:14,y1:24+i*10,rad:5.5,tile:e.jungleleaves_o,trunk:e.jungletree};case"jungle":return{y0:7,y1:11+i*8,rad:3,tile:e.jungleleaves_o,trunk:e.jungletree};case"bush":return{y0:0,y1:2.5,rad:2,tile:this.st==="jungle"?e.jungleleaves_o:e.leaves_o};case"acacia":return{y0:5,y1:7,rad:3.2,tile:e.acacia_leaves_o,trunk:e.acacia};case"cactus":return{y0:0,y1:3+i*4,rad:.6,tile:e.cactus};case"darkoak":return{y0:5,y1:10+i*4,rad:4.8,tile:e.darkoak_leaves_o,trunk:e.darkoak};case"redmush":return{y0:5+i*4-2,y1:5+i*4+2,rad:3,tile:e.mush_red,trunk:e.mush_stem};case"brownmush":return{y0:5+i*4,y1:6+i*4,rad:4,tile:e.mush_brown,trunk:e.mush_stem};case"cherry":return{y0:4,y1:10+i*2,rad:4.4,tile:e.cherry_leaves_o,trunk:e.cherry_log};case"bigcherry":return{y0:5,y1:13+i*2,rad:5.4,tile:e.cherry_leaves_o,trunk:e.cherry_log};case"cbush":return{y0:0,y1:2.5,rad:2,tile:e.cherry_leaves_o};case"coral":{let n=[e.coral_blue,e.coral_pink,e.coral_purple,e.coral_yellow,e.coral_red??e.coral_pink];return{y0:0,y1:4+i*5,rad:2.4,tile:n[Math.floor(i*5)]}}case"pillar_p":return{y0:0,y1:5+i*i*14,rad:1.2,tile:e.prismarine_bricks??e.prismarine};case"rock_stack_ocean":return{y0:0,y1:10+i*14,rad:2,tile:e.stone,cone:!0};case"magma_vent":return{y0:0,y1:2,rad:1.4,tile:e.magma??e.obsidian};case"kelp_grove":return{y0:0,y1:14,rad:1.6,tile:e.moss};case"wildlife_turtle":return null;case"wildlife_dolphin":return null;case"wildlife_fish":return null;case"palm":return{y0:5,y1:7+i*4,rad:2.5,tile:e.leaves_o,trunk:e.jungletree};case"spike":return{y0:0,y1:8+i*i*26,rad:1,tile:e.packed_ice};case"pillar":return{y0:0,y1:4+i*i*22,rad:i>.55?1:.5,tile:e.basalt};case"spire":return{y0:0,y1:10+i*i*30,rad:1.8,tile:e.netherrack,cone:!0};case"glow":return{y0:0,y1:2.5,rad:1.4,tile:e.glowstone};case"crimson":return{y0:5+i*10-2,y1:7+i*11+2,rad:3+i*1.9,tile:e.wart,trunk:e.crimson_stem};case"warped":return{y0:5+i*10-2,y1:7+i*11+2,rad:3+i*1.9,tile:e.warped_wart,trunk:e.warped_stem};case"soul_brazier":return{y0:0,y1:5+i*5,rad:1,tile:e.blackstone??e.basalt};case"stalagmite":return{y0:0,y1:8+i*i*19,rad:1.5,tile:e.dripstone??e.tc_brown,cone:!0};case"dripstone_col":return{y0:0,y1:32+i*13,rad:2,tile:e.dripstone??e.tc_brown};case"sculk_pillar":return{y0:0,y1:10+i*12,rad:1.1,tile:e.deepslate_bricks??e.obsidian};case"ruined_arch_pier":return{y0:0,y1:14+i*12,rad:1.8,tile:e.deepslate_bricks??e.deepslate};case"azalea":return{y0:3,y1:7+i*3,rad:2.8,tile:e.azalea_leaves??e.moss,trunk:e.tree};case"amethyst_spire":return{y0:0,y1:6+i*6,rad:1.5,tile:e.amethyst??e.coral_purple};case"glow_cluster":return{y0:0,y1:2.2,rad:1.3,tile:e.sculk_catalyst??e.warped_wart}}return null}decorAtCell(t,e){let i=t*100003+e,n=this.decorCache.get(i);if(n!==void 0)return n;let s=this._decorAtCell(t,e);return this.decorCache.size>32e3&&this.decorCache.clear(),this.decorCache.set(i,s),s}_decorAtCell(t,e){let i=ye,n=this.B.seed+500,s=this.st,o=this.A,l=t*i+1+Math.floor(U(t,e,n+1)*(i-2)),d=e*i+1+Math.floor(U(t,e,n+2)*(i-2)),h={taiga:.24,jungle:.3,desert:.12,arctic:.16,nether:.2,shore:.18,plains:.14,darkforest:.26,cherry:.2,peaks:.2,ocean:.2,badlands:.14,meadow:.16,deepdark:.26}[s]??.14,a=this.track.near(l+.5,d+.5,!1),r=a.d<70?1.6:1;if(U(t,e,n)>h*r||a.d<this.runoff(l+.5,d+.5)+1.5+3*U(t,e,n+7))return null;let c=this.track.cross;if(c&&Math.abs(l-c.x)<60&&Math.abs(d-c.z)<60&&this.track._nearWin(l+.5,d+.5,c.iUp,this.track.qb).d<this.hw+4.5)return null;let u=this.column(l,d);if(u.fluid||u.smooth||u.top===o.ice)return null;let f=U(t,e,n+3),p=U(t,e,n+4),m;if(s==="taiga")m=f<.42?"rock":f<.62?"log":f<.9?"shrub":"berry";else if(s==="jungle")m=f<.3?"rock":f<.48?"log":"shrub";else if(s==="desert")m=f<.75?"rock":"bones";else if(s==="arctic")m=f<.55?"rock":f<.82?"drift":"frost_lantern";else if(s==="shore")m=f<.65?"rock":"shrub";else if(s==="darkforest")m=f<.3?"rock":f<.55?"log":"shrub";else if(s==="cherry")m=f<.3?"rock":f<.48?"log":f<.76?"shrub":"stone_lantern";else if(s==="peaks")m=u.top===o.snow?"drift":"rock";else if(s==="ocean")m=f<.72?"rock":"sea_lantern";else if(s==="badlands")m=f<.8?"rock":"bones";else if(s==="meadow")m=f<.35?"rock":f<.55?"hay":f<.72?"log":"shrub";else if(s==="plains")m=f<.25?"rock":f<.55?"hay":f<.85?"shrub":"log";else if(s==="deepdark"){let M=this.caveSubZone(a.s);M==="ancient_city"||M==="ancient_viaducts"?m=f<.42?"sculk_sensor":f<.78?"soul_brazier":"rock":M==="dripstone_cathedral"?m=f<.78?"rock":"lava_seep":M==="lava_dripstone"?m=f<.46?"lava_seep":"rock":M==="amethyst_geode"?m=f<.65?"rock":"sculk_sensor":m=f<.52?"shrub":"rock"}else m=f<.52?"rock":"magma";let g=4+Math.floor(p*4),_=U(t,e,n+5)<.5?0:1,v=u.h;if(m==="log")for(let M=1;M<g;M++){let A=this.column(l+(_?0:M),d+(_?M:0));if(A.h!==v||A.smooth||A.fluid){m="shrub";break}}let x=m==="rock"?1+Math.floor(p*2.6):1,b=m==="rock"?x+1:m==="log"?1:m==="shrub"||m==="berry"?2:1;return{type:m,x:l,z:d,y:v,r:p,rad:x,top:b,dir:_,len:g}}decorAt(t,e){let i=ye;for(let n=-1;n<=1;n++)for(let s=-1;s<=1;s++){let o=this.decorAtCell(Math.floor(t/i)+n,Math.floor(e/i)+s);if(!o||o.type==="shrub"||o.type==="berry"||o.type==="drift")continue;if(o.type==="hay"){if(t>=o.x&&t<=o.x+1&&e>=o.z&&e<=o.z+1)return o;continue}if(o.type==="log"){let h=o.dir?0:1,a=o.dir,r=h?t-o.x:e-o.z;if((h?e-o.z:t-o.x)===0&&r>=0&&r<o.len)return o;continue}let l=t-o.x,d=e-o.z;if(l*l+d*d<=o.rad*o.rad+.5)return o}return null}buildDecor(t,e,i=null){let n=this.A,{x:s,y:o,z:l,r:d}=t,h=this.st,a=h==="desert"?[n.desert_stone,n.desert_stone,n.desert_sandstone]:h==="nether"?[n.netherrack,n.basalt,n.netherrack]:h==="deepdark"?[n.tuff??n.stone,n.deepslate??n.basalt,n.dripstone??n.tc_brown]:h==="ocean"?[n.stone,n.gravel,n.mossycobble]:h==="badlands"?[n.tc_orange,n.tc_red,n.tc_yellow]:h==="shore"||h==="peaks"?[n.stone,n.cobble,n.gravel]:h==="arctic"?[n.stone,n.cobble,n.stone]:h==="jungle"?[n.mossycobble,n.mossycobble,n.stone]:[n.stone,n.mossycobble,n.cobble];switch(t.type){case"rock":{let r=t.rad;for(let c=-1;c<=r;c++)for(let u=-r;u<=r;u++)for(let f=-r;f<=r;f++){let p=(u*u+f*f)/(r*r+.3)+c*c/(r*.8+.4)**2;if(p>1.05||p>.6&&U(s+u*7,l+f*5+c*13,21)>.6)continue;let m=a[Math.floor(U(s+u,l+f+c*9,22)*3)];e(s+u,o+c,l+f,h==="arctic"&&c>=r-1&&p<.7?n.snow:m)}break}case"log":{let r=t.dir?0:1,c=t.dir,u=h==="jungle"?n.jungletree:h==="darkforest"?n.darkoak:h==="cherry"?n.cherry_log:d<.5?n.tree:n.aspen;for(let f=0;f<t.len;f++)e(s+r*f,o,l+c*f,u),h!=="jungle"&&U(s+f,l,23)<.25&&e(s+r*f,o+1,l+c*f,n.leaves,!0);break}case"shrub":case"berry":{let r=h==="deepdark"?n.azalea_leaves??n.moss:h==="jungle"?n.jungleleaves:h==="cherry"?n.cherry_leaves:h==="darkforest"?n.darkoak_leaves:d<.5?n.leaves:n.aspen_leaves;for(let c=-1;c<=1;c++)for(let u=-1;u<=1;u++)for(let f=0;f<=1;f++)f===1&&(c||u)&&U(s+c,l+u,24)<.6||f===0&&c&&u&&U(s+c,l+u,25)<.5||e(s+c,o+f,l+u,r,!0);break}case"hay":for(let r=0;r<2;r++)for(let c=0;c<2;c++)e(s+r,o+(r&&c?1:0),l+c,n.dry_grass);break;case"bones":for(let r=0;r<3;r++)e(s+(t.dir?r:0),o,l+(t.dir?0:r),n.silver_sand);break;case"drift":for(let r=-1;r<=1;r++)for(let c=-2;c<=2;c++)Math.abs(r)+Math.abs(c)<3&&e(s+r,o,l+c,n.snow);break;case"magma":e(s,o,l,n.glowstone),e(s+1,o,l,n.basalt),e(s,o,l+1,n.basalt_top);break;case"stone_lantern":e(s,o,l,n.mossycobble),e(s,o+1,l,n.cobble),e(s,o+2,l,n.shroomlight),e(s,o+3,l,n.stone_brick);break;case"frost_lantern":e(s,o,l,n.packed_ice),e(s,o+1,l,n.blue_ice),e(s,o+2,l,n.glowstone),e(s,o+3,l,n.snow);break;case"sea_lantern":e(s,o,l,n.prismarine),e(s,o+1,l,n.glowstone),e(s+1,o,l,n.coral_pink),e(s,o,l+1,n.coral_yellow);break;case"sculk_sensor":{let r=n.sculk??n.dark_prismarine,c=n.sculk_catalyst??n.prismarine,u=n.soul_lantern??n.warped_wart;e(s,o,l,r),e(s,o+1,l,d<.45?c:r),d<.45&&e(s,o+2,l,u),e(s+1,o,l,r),e(s,o,l+1,c);break}case"soul_brazier":{let r=n.deepslate_bricks??n.stone_brick,c=n.deepslate??n.basalt,u=n.sculk??n.dark_prismarine,f=n.soul_fire;e(s,o,l,r),e(s,o+1,l,n.soul_soil??c),e(s+1,o,l,c),e(s-1,o,l,c),e(s,o,l+1,u),e(s,o,l-1,c),i&&f!=null?i(s,o+2,l,f,d,.52,1.45):e(s,o+2,l,n.soul_lantern??n.blue_ice);break}case"lava_seep":e(s,o,l,n.lava),e(s+1,o,l,n.deepslate??n.basalt),e(s-1,o,l,n.obsidian),e(s,o,l+1,n.dripstone??n.tc_brown);break}}buildCaveVault(t,e,i,n,s=n,o=null,l=1){let d=this.A,h=this.noise3,a=this.noise2,r=this.hw,c=this.track,u=c.N,f=d.sculk??d.dark_prismarine,p=d.sculk_catalyst??d.prismarine,m=d.deepslate??d.basalt,g=d.deepslate_bricks??d.stone_brick,_=d.tuff??d.stone,v=d.dripstone??d.tc_brown,x=d.calcite??d.tc_white,b=d.soul_lantern??d.blue_ice,M=d.soul_fire,A=s||n;for(let w=e-1;w<=e+i;w++)for(let N=t-1;N<=t+i;N++){let O=c.near(N+.5,w+.5,!1);if(O.d>54)continue;let E=this.caveProfile(O.s),S=E.halfW;if(O.d>S+4)continue;let R=E.sub,L=Math.round(O.h),q=dt(O.d/S,0,1),et=Math.round(E.ceilH-(E.ceilH-18)*q*q+3.8*h.n2(N/18,w/18)+1.6*a.n2(N/7,w/7)),$=L+Math.max(18,et),Z=U(N,w,83),ht=a.n2(N/18,w/18),lt=Math.max(r+12,S-11),ft;R==="ancient_city"||R==="ancient_viaducts"?ft=ht>.36?Z<.12?p:f:Z<.36?g:Z<.78?m:d.obsidian:R==="dripstone_cathedral"||R==="lava_dripstone"?ft=ht>-.05?Z<.72?v:d.tc_brown:Z<.45?_:Z<.82?m:d.stone:R==="amethyst_geode"?ft=ht>.48&&Z<.55?x:Z<.45?m:Z<.8?_:d.basalt:ft=ht>.52&&q<.45&&Z<.32?d.glowstone:ht>.05?Z<.68?d.moss:d.mossycobble:Z<.46?_:Z<.78?d.stone:d.clay,A(N,$,w,ft),A(N,$+1,w,m),R==="ancient_city"||R==="ancient_viaducts"?this._vaultDeepDark(N,w,L,$,q,O,R,lt,Z,u,n,A,o,l):R==="dripstone_cathedral"||R==="lava_dripstone"?this._vaultDripstone(N,w,L,$,q,O,R,lt,Z,ht,n,A,o,l):R==="amethyst_geode"?this._vaultAmethyst(N,w,L,$,q,O,lt,Z,ht,n,A,o,l):this._vaultLush(N,w,L,$,q,O,R,lt,Z,ht,n,A,o,l),O.d>=r+2.7&&O.d<=r+4&&(O.s%28+28)%28<1.15&&(R==="ancient_city"||R==="ancient_viaducts"?(n(N,L,w,g),n(N,L+1,w,f),n(N,L+2,w,d.soul_soil??g),o&&M!=null?o(N,L+3,w,M,Z,.5,1.45):n(N,L+3,w,b)):R==="dripstone_cathedral"||R==="lava_dripstone"?(n(N,L,w,v),n(N,L+1,w,_),n(N,L+2,w,d.shroomlight),n(N,L+3,w,v)):R==="amethyst_geode"?(n(N,L,w,m),n(N,L+1,w,x),n(N,L+2,w,d.amethyst??d.coral_purple),o&&d.amethyst_cluster!=null&&o(N,L+3,w,d.amethyst_cluster,Z,.45,1.1)):(n(N,L,w,d.moss),n(N,L+1,w,d.mossycobble),n(N,L+2,w,d.glowstone),n(N,L+3,w,d.moss)))}}_vaultDeepDark(t,e,i,n,s,o,l,d,h,a,r,c,u,f){let p=this.A,m=this.hw,g=this.noise3,_=p.sculk??p.dark_prismarine,v=p.sculk_catalyst??p.prismarine,x=p.deepslate??p.basalt,b=p.deepslate_bricks??p.stone_brick,M=p.soul_lantern??p.blue_ice,A=p.soul_fire,w=(o.s%a+a)%a,N=w>=38&&w<=49,O=w>=a-116&&w<=a-105;if(l==="ancient_city"&&(N||O)){let R=N?w-43.5:w-(a-110.5),L=Math.abs(R)<=3.2,q=Math.abs(R)>=2.2;if(L){if(o.d>=m+2.8&&o.d<=m+8.5){let et=i+27;for(let $=i-2;$<=Math.min(n,et);$++){let Z=$%4===0||o.d<m+3.9&&$>=i+3&&$<=i+21,lt=q&&o.d>=m+4.4&&o.d<=m+5.6&&($===i+6||$===i+13||$===i+20)?M:$<=i+1&&U(t,e+$,88)<.45?U(t,e,89)<.2?v:_:Z?b:x;r(t,$,e,lt)}u&&A!=null&&o.d>=m+6.6&&o.d<=m+7.8&&Math.abs(R)<1.2&&(r(t,i+9,e,p.soul_soil??x),u(t,i+10,e,A,h,.58,2))}if(o.d<=m+10.5){let et=o.d>=m+2&&o.d<=m+7.5?6:o.d<3?3:0,$=i+16+(o.d<m-2?1:0),Z=Math.min(n,i+24+et);for(let ht=$;ht<=Z;ht++){let lt=q&&Math.abs(o.d-4.8)<=1.2&&ht>=i+20&&ht<=i+21,ft=ht===$&&(Math.round(o.d)&1)===0&&o.d<m+1,Pt=lt?M:ft?p.calcite??p.tc_white:ht===$||ht===Z?_:t+ht+e&1?b:x;c(t,ht,e,Pt)}u&&A!=null&&Math.abs(R)<1&&Math.abs(o.d-(m+4.5))<.85&&Z+1<n&&(c(t,Z+1,e,p.soul_soil??x),u(t,Z+2,e,A,h,.62,2.2))}}}let E=l==="ancient_viaducts"?42:58,S=(o.s%E+E)%E;if(S<3.2&&!(N||O)){let R=i+Math.max(17,Math.round(27-10*s*s));if(!(l==="ancient_viaducts"&&g.n2(t/8,e/8)>.34&&s<.35)){for(let q=R;q<n;q++){let et=q===R||q===R+1;c(t,q,e,et?_:t+q+e&1?b:x)}(Math.abs(o.d-(m+2.5))<.85||o.d<1)&&S<1.2&&(c(t,R-1,e,x),c(t,R-2,e,M))}if(o.d>=m+9.5&&o.d<=m+13.5)for(let q=i-10;q<=R;q++){let $=(q===i+4||q===i+11)&&o.d<m+10.8?M:q<=i+1?U(t,e+q,88)<.35?_:b:q%3===0?b:x;r(t,q,e,$)}}else if(h<.036&&o.d>m*.6){let R=2+Math.floor(U(t,e,84)*5);for(let L=1;L<=R;L++)c(t,n-L,e,L===R?_:x)}if(o.d>=d&&o.d<=d+10){if((o.s%22+22)%22<3&&o.d<=d+3.2)for(let R=i-4;R<=n;R++){let q=(R===i+4||R===i+12)&&o.d<d+1.4?M:R<=i+2?U(t,e+R,88)<.28?v:_:R%3===0?b:x;r(t,R,e,q)}else if(h<.44&&o.d>=d+2.5)for(let R=i-2;R<n;R++){let L=U(t*3+R,e*5-R,86),q=g.n2((t+R*1.4)/8,(e-R*1.1)/8);r(t,R,e,q>.4?L<.14?v:_:L<.48?b:x)}}}_vaultDripstone(t,e,i,n,s,o,l,d,h,a,r,c,u,f){let p=this.A,m=this.hw,g=this.noise3,_=p.dripstone??p.tc_brown,v=p.tuff??p.stone,x=p.deepslate??p.basalt,b=p.pointed_dripstone_down,M=l==="lava_dripstone",A=o.d<m+3?i+15:i+11;if(h<.068&&o.d>1.2){let w=Math.max(2,n-A-2),N=Math.min(16,w),O=3+Math.floor(Math.pow(U(t,e,84),1.2)*N);for(let E=1;E<=O;E++)c(t,n-E,e,E===1?M?x:v:E%4===0?p.tc_brown:_);if(O>=6&&o.d>m*.45){let E=Math.min(4,Math.floor(O*.38));for(let S=1;S<=E;S++)c(t+1,n-S,e,_),c(t-1,n-S,e,_),S<=E-1&&(c(t,n-S,e+1,_),c(t,n-S,e-1,_))}if(u&&b!=null){let E=O>=8?2.4:1.7;u(t,n-O-E,e,b,h,O>=8?.56:.46,E)}}else if(u&&b!=null&&f<=2&&h<.21&&n>A+3){let w=1.3+U(t,e,85)*1.9;u(t,n-w,e,b,h,.44,w)}if(o.d>=d&&o.d<=d+11){let w=(o.s%34+34)%34,N=M?38:82,O=(o.s%N+N)%N;if(O>=16&&O<=(M?19.8:18.6)&&o.d<=d+2.4){for(let E=i-6;E<=n-2;E++)r(t,E,e,p.lava);o.d>=d+1.5&&r(t,i-1,e,p.obsidian)}else if(!M&&(o.s%74+74)%74>=52&&(o.s%74+74)%74<=54.4&&o.d<=d+2.2)for(let E=i-3;E<=n-2;E++)r(t,E,e,p.water);else if(w<3.6&&o.d<=d+3.6){let E=Math.max(12,n-(i-4));for(let S=i-4;S<=n;S++){if(Math.abs((S-(i-4))/E-.5)*2<.35&&(w<.7||w>2.9||o.d<d+.8))continue;let L=U(t*3+S,e*5-S,87),q=(S<=i+1||S>=n-2)&&L<.4?v:L<.82?_:p.tc_brown;r(t,S,e,q)}}else if(h<.44&&o.d>=d+2.4)for(let E=i-3;E<n;E++){let S=U(t*3+E,e*5-E,86),R=Math.sin(E*.28+g.n2(t/12,e/12)*2.4),L;M?L=R>.52?S<.78?_:p.tc_brown:R<-.58?S<.55?p.basalt:p.obsidian:S<.48?x:v:L=R>.42?S<.14?p.tc_orange:S<.82?_:p.tc_brown:R<-.45?S<.65?v:x:S<.54?_:S<.82?v:p.stone,r(t,E,e,L)}}}_vaultLush(t,e,i,n,s,o,l,d,h,a,r,c,u,f){let p=this.A,m=this.hw,g=this.noise3,_=p.glow_berries??p.vine,v=p.azalea_leaves??p.moss,x=p.tuff??p.stone,b=p.deepslate??p.basalt,M=p.dripstone??p.tc_brown,A=l==="lush_waterfall",w=o.d<m+3?i+15:i+11,N=(o.s%52+52)%52;if(N>=20&&N<=27&&s<.36){let O=Math.hypot((N-23.5)*.9,o.d*.32);O<3.2&&(c(t,n+1,e,p.glowstone),c(t,n,e,O<1.8?p.shroomlight:p.moss))}else a>.24&&h<.14&&(c(t,n-1,e,h<.05?v:p.moss),h<.04&&n>w+3&&c(t,n-2,e,p.moss));if(u&&f<=2){let O=o.d>m+1?A?.068:.052:A?.036:.026;if((a>-.15||o.d>m+3)&&h<O&&n>w+2){let E=Math.min(A?12:10,Math.max(2,n-w)),S=2+Math.floor(Math.pow(U(t,e,85),1.35)*E);for(let R=1;R<=S;R++)u(t,n-R,e,_,U(t,e+R,85),.38,1)}}if(o.d>=d&&o.d<=d+10){let O=A?34:62,E=(o.s%O+O)%O;if(E>=10&&E<=(A?15.2:13.8)&&o.d<=d+2.4){for(let S=i-5;S<=n-1;S++)r(t,S,e,p.water);o.d>=d+1.4&&(r(t,i-1,e,p.prismarine),r(t,i,e,p.clay))}else if(h<.44&&o.d>=d+2.4)for(let S=i-3;S<n;S++){let R=U(t*3+S,e*5-S,86),L=Math.sin(S*.34+g.n2(t/11,e/11)*2),q;S<=i+2&&R<.62?q=R<.34?p.clay:p.moss:L>.48?q=R<.62?p.moss:R<.82?v:p.mossycobble:L<-.52?q=R<.45?p.clay:M:q=R<.42?x:R<.74?p.stone:b,r(t,S,e,q)}}}_vaultAmethyst(t,e,i,n,s,o,l,d,h,a,r,c,u){let f=this.A,p=this.noise3,m=f.amethyst??f.coral_purple,g=f.amethyst_cluster,_=f.calcite??f.tc_white,v=f.tuff??f.stone,x=f.deepslate??f.basalt,b=(o.s%48+48)%48;if(b<2.2?(r(t,n-1,e,_),b<1.1&&d<.45&&r(t,n-2,e,d<.16?m:_)):h>.46&&d<.045&&c&&g!=null&&u<=2&&(r(t,n-1,e,_),c(t,n-2.3,e,g,d,.46,1.3)),o.d>=l&&o.d<=l+10){let M=(o.s%50+50)%50;if(M>=16&&M<=30&&o.d<=l+5.2){let A=i+10,w=M-23,N=o.d-(l+1.2);for(let O=i+1;O<=i+19;O++){let E=O-A,S=Math.hypot(w,E,N*.72);S>7.4||(S>6.1?a(t,O,e,U(t,O+e,88)<.65?f.basalt:f.obsidian):S>4.9?a(t,O,e,_):o.d>=l+2.2||S>3.7?a(t,O,e,m):c&&g!=null&&u<=2&&S>=2.8&&U(t+O,e,89)<.24&&c(t,O,e,g,d,.48,1.25))}}else if(d<.42&&o.d>=l+2.5)for(let A=i-3;A<n;A++){let w=U(t*3+A,e*5-A,86),O=p.n2((t+A*1.3)/9,(e-A*1.1)/9)>.64?w<.75?_:m:w<.42?x:w<.78?v:f.basalt;a(t,A,e,O)}}}buildNetherRoof(t,e,i,n,s,o,l){let d=this.A,h=this.noise3,a=this.noise2,r=this.hw,c=d.blackstone??d.basalt,u=d.gilded_blackstone??c,f=d.weeping_vines??d.wart,p=d.chain,m=d.lantern,g=l>=2?2:1,_=86,v=l>=2?4:3;for(let x=e-1;x<=e+i;x+=g)for(let b=t-1;b<=t+i;b+=g){let M=this.track.near(b+.5,x+.5,!1);if(M.d>_)continue;let A=dt(M.d/_,0,1),w=Math.round(M.h),N=4.5*h.n2(b/32,x/32)+2.2*a.n2(b/11,x/11),O=w+Math.round(58+N-14*A*A),E=this.netherRegion(b,x),S=this.netherZone(M.s),R=U(b,x,83),L=a.n2(b/20,x/20),q=E==="fortress"||E==="basalt"?R<.55?c:R<.85?d.netherrack:d.basalt:L>.35&&E==="crimson"&&R<.35?d.wart:L>.38&&E==="warped"&&R<.25?d.warped_wart:R<.8?d.netherrack:c;for(let et=0;et<g;et++)for(let $=0;$<g;$++){s(b+$,O,x+et,q);for(let Z=1;Z<v;Z++)s(b+$,O+Z,x+et,Z===1?q:c);R<.26&&s(b+$,O-1,x+et,q)}if(R<.0014&&A>.22&&A<.84){let et=3+Math.floor(U(b,x,88)*3);for(let $=1;$<=et;$++)s(b,O-$,x,d.glowstone),$<=2&&(s(b+1,O-$,x,d.glowstone),s(b-1,O-$,x,d.glowstone),s(b,O-$,x+1,d.glowstone),s(b,O-$,x-1,d.glowstone))}if(o&&l<=2&&(E==="crimson"||E==="fortress")&&R>.962&&A<.86){let et=4+Math.floor(U(b,x,89)*10);for(let $=1;$<=et;$++)o(b,O-$,x,f,U(b,x+$,89),.44,1)}if(M.d>=r+14&&M.d<=74){let et=S==="crimson"||S==="fortress"?44:62,$=(M.s%et+et)%et,Z=Math.floor(M.s/et)&1?-1:1,ht=26+Math.floor(U(Math.floor(M.s/et),7,91)*34);if($<2.2&&M.lat*Z>0&&Math.abs(M.d-ht)<1.35){let lt=Math.max(this.lava-1,w-18);for(let ft=lt;ft<=O-1;ft++)s(b,ft,x,d.lava)}}if(S==="fortress"&&M.d<=r+22){let $=(M.s%104+104)%104;if($<6.2){let Z=$<1.1||$>5.1,ht=w+16;if(M.d>=r+6&&M.d<=r+13){for(let lt=this.lava-2;lt<=ht+3;lt++){let Pt=lt===ht+3||lt%5===0&&Z?U(b,lt,x)<.28?u:c:U(b,lt,x)<.48?c:d.nether_brick;n(b,lt,x,Pt)}$>=2.2&&$<=3.8&&Math.abs(M.d-(r+9.5))<1.1&&n(b,ht+4,x,d.shroomlight)}else if(M.d<r+18){let lt=Math.round(2.5*(1-dt(M.d/(r+12),0,1)**2)),ft=ht+lt;s(b,ft,x,Z?c:d.nether_brick),s(b,ft+1,x,Z?U(b,x,94)<.22?u:c:d.nether_brick),Z&&(s(b,ft+2,x,c),Math.floor(M.lat)&1||s(b,ft+3,x,c),o&&l<=2&&p!=null&&m!=null&&Math.abs(Math.abs(M.lat)-(r-1.5))<.8&&$<1.1&&(o(b,ft-1,x,p,.25,.42,1),o(b,ft-2,x,p,.25,.42,1),o(b,ft-3,x,m,.25,.5,1.1)))}}}}}buildStreet(t,e,i,n){let s=this.A,o=this.noise3;for(let l=e-1;l<=e+i;l++)for(let d=t-1;d<=t+i;d++){let h=this.track.near(d+.5,l+.5,!1),a=this.runoff(d+.5,l+.5);if(h.d>a+6.5)continue;let r=this.inTunnel(h.s),c=h.h,u=U(d,l,71);if(r){let f=Math.round(c)+10+Math.round(1.6*o.n2(d/7,l/7)+(h.d/(a+6.5))**2*-3.2),p=g=>U(d*3+g,l*5-g,72)<.18?s.cobble:U(d,l*7+g,73)<.12?s.gravel:s.stone,m=a+.6;if(h.d>=m){let g=h.d<m+1.2&&(h.s%18+18)%18<1.2;for(let _=Math.floor(c)-1;_<=f+2;_++)n(d,_,l,g&&_===Math.round(c)+4?s.glowstone:p(_))}n(d,f,l,p(f));for(let g=f+1;g<=f+3+Math.floor(u*2);g++)n(d,g,l,p(g));u>.6&&h.d>2&&n(d,f+4,l,s.grass);continue}}}trunkAt(t,e){let i=this.treeGrid,n=Math.floor(t/i),s=Math.floor(e/i),o=this.treeAtCell(n,s);if(!o||o.type==="bush"||o.type==="glow"||o.type==="kelp_grove"||o.type==="wildlife_turtle"||o.type==="wildlife_dolphin"||o.type==="wildlife_fish")return null;if(o.hs)return Math.abs(t-o.x)<=o.hs&&Math.abs(e-o.z)<=o.hs?o:null;let l=o.type==="giant"||o.type==="darkoak"||o.type==="pillar_p"||o.type==="dripstone_col"||o.type==="ruined_arch_pier"||o.type==="pillar"&&o.r>.55||o.type==="spire"||o.type==="spike"||o.type==="coral"||o.type==="stalagmite"?2:1,d=o.type==="spire"||o.type==="spike"||o.type==="coral"||o.type==="stalagmite"||o.type==="dripstone_col"||o.type==="ruined_arch_pier"?-1:0;return t>=o.x+d&&t<o.x+d+l+(d?1:0)&&e>=o.z+d&&e<o.z+d+l+(d?1:0)?o:null}surface(t,e,i){let n=this.track.near(t,e);i.d=n.d,i.s=n.s,i.lat=n.lat;let s=n.d>=this.hw-.14&&n.d<=this.hw+1.24&&(n.lat>=0?this.track.kerbP[n.i]:this.track.kerbM[n.i])===1;if(i.kerb=s?1:0,n.d<this.flat&&n.d<this.runoff(t,e))return i.path=n.d<=this.hw,i.y=n.h+(s?.12:i.path?this.roadY:0),i.fluid=0,i.smooth=!0,i.grip=i.path?1:s?.9:Math.max(.84,this.B.offGrip),i.drag=i.path?0:s?.04:this.B.offDrag*.3,i;let o=this.column(Math.floor(t),Math.floor(e));i.y=o.h,i.path=!1,i.fluid=o.fluid,i.smooth=!!o.smooth;let l=this.A,d=this.B.offGrip,h=this.B.offDrag;return o.top===l.ice?(d=.22,h=.05):o.top===l.stone||o.top===l.basalt_top?(d=.8,h=.15):o.top===l.nether_sand&&(d=.5,h=1.4),i.grip=d,i.drag=h,i}obstacle(t,e,i){let n=Math.floor(t),s=Math.floor(e),o=this.track.near(t,e);if(o.d<this.flat&&o.d<this.runoff(t,e))return null;if(this.st==="shore"&&this.inTunnel(o.s)&&o.d<this.runoff(t,e)+6)return o.h+2;let l=this.column(n,s);if(l.h>i+1.1)return l.h;let d=this.decorAt(n,s);if(d&&i+.5>d.y&&i<d.y+d.top)return d.y+d.top;let h=this.structGrid,a=this.structAt(Math.floor(t/h),Math.floor(e/h));if(a){let c=n-a.x,u=s-a.z,f=Math.floor(i+.4)-a.y;if(a.vox.has(Xe(c,f,u))||a.vox.has(Xe(c,f+1,u)))return i+1}let r=this.trunkAt(n,s);if(r){let c=r.type==="cactus"?r.y+2+Math.floor(r.r*3):r.hs?r.y+r.tall+6+(r.base||0):r.y+40;if(i+.5>r.y&&i<c)return c}return null}ceiling(t,e){let i=this.track;if(this.isCave){let s=i.near(t,e,!1),o=this.caveProfile(s.s),l=o.halfW;if(s.d<=l+4){let d=dt(s.d/l,0,1),h=Math.round(s.h),a=Math.round(o.ceilH-(o.ceilH-18)*d*d+3.8*this.noise3.n2(t/18,e/18)+1.6*this.noise2.n2(t/7,e/7)),r=h+Math.max(18,a),c=o.sub;if(c==="ancient_city"||c==="ancient_viaducts"){let u=i.N,f=(s.s%u+u)%u;if(c==="ancient_city"&&(f>=38&&f<=49||f>=u-116&&f<=u-105))r=Math.min(r,h+16);else{let p=c==="ancient_viaducts"?42:58;(s.s%p+p)%p<3.5&&(r=Math.min(r,h+Math.max(17,Math.round(27-10*d*d))))}}return r-.5}return null}if(this.st==="nether"){let s=i.near(t,e,!1);if(s.d<=86){let o=dt(s.d/86,0,1),l=Math.round(s.h),d=4.5*this.noise3.n2(t/32,e/32)+2.2*this.noise2.n2(t/11,e/11),h=l+Math.round(58+d-14*o*o);return this.netherZone(s.s)==="fortress"&&s.d<=this.hw+14&&(s.s%104+104)%104<6.2&&(h=Math.min(h,l+16)),h-.5}return null}if(this.st==="shore"&&this.B.tunnel){let s=i.near(t,e,!1),o=this.runoff(t,e);if(this.inTunnel(s.s)&&s.d<=o+6.5)return Math.round(s.h)+10+Math.round(1.6*this.noise3.n2(t/7,e/7)+(s.d/(o+6.5))**2*-3.2)-.5}let n=i.cross;if(n&&Math.abs(t-n.x)<60&&Math.abs(e-n.z)<60){if(i.hint!=null){let o=i.N,l=Math.min(Math.abs(i.hint-n.iLow),o-Math.abs(i.hint-n.iLow));if(Math.min(Math.abs(i.hint-n.iUp),o-Math.abs(i.hint-n.iUp))<l)return null}if(i._nearWin(t,e,n.iLow,i.qa).d<=n.R+1.5){let o=i._nearWin(t,e,n.iUp,i.qb);if(o.d<=this.hw+1.6)return Math.floor(o.h-.35)-2}}return null}sunOcclusion(t,e,i,n){if(this.isCave)return 1;let s=0,o=this.track;if(this.st==="nether")return .62;if(this.st==="shore"&&this.B.tunnel){let d=o.near(t,i,!1),h=this.B.tunnel;if(d.d<=this.runoff(t,i)+6&&d.s>=h[0]-4&&d.s<=h[1]+4&&(s=tt(h[0]-4,h[0]+4,d.s)*(1-tt(h[1]-4,h[1]+4,d.s)),s>=.99))return 1}let l=o.cross;if(l&&Math.abs(t-l.x)<60&&Math.abs(i-l.z)<60&&o._nearWin(t,i,l.iLow,o.qa).d<=l.R+2){let h=o._nearWin(t,i,l.iUp,o.qb);h.d<=this.hw+2.5&&e<h.h-2&&(s=Math.max(s,.88))}if(n){let d=Array.isArray(n)?n[0]:n.x,h=Array.isArray(n)?n[1]:n.y,a=Array.isArray(n)?n[2]:n.z,r=Math.hypot(d,h,a);if(r>1e-5&&(d/=r,h/=r,a/=r),h<=.02)return 1;let c=this.treeGrid,u=[10,26,62,135];for(let f=0;f<4;f++){let p=u[f],m=t+d*p,g=e+h*p,_=i+a*p,v=this.column(Math.floor(m),Math.floor(_));if(v.h>g-1.5&&(s=Math.max(s,dt((v.h-g+1.5)*.35,0,1)),s>=.99))return 1;if(f<2&&s<.78){let x=this.treeAtCell(Math.floor(m/c),Math.floor(_/c));if(x){let b=this.treeProxy(x);if(b){let M=(b.rad+1.3)*(b.rad+1.3),A=m-x.x,w=_-x.z;A*A+w*w<=M&&g>=x.y+b.y0-1.2&&g<=x.y+b.y1+1.2&&(s=Math.max(s,.76))}}}}}return this.under&&(s=Math.max(s,.28)),dt(s,0,1)}update(t,e,i,n,s=1,o=null){this.backdropMesh&&Math.hypot(t-this._backdropX,e-this._backdropZ)>4&&(this._backdropX=t,this._backdropZ=e,this.backdropMesh.position.x=t,this.backdropMesh.position.z=e,this.backdropMesh.updateMatrix());let l=!1;if(this._prevCx!==null){let E=t-this._prevCx,S=e-this._prevCz,R=Math.hypot(E,S);if(R>.15&&R<60){let L=E/R,q=S/R;this._fwdX=this._fwdX*.68+L*.32,this._fwdZ=this._fwdZ*.68+q*.32;let et=Math.hypot(this._fwdX,this._fwdZ)||1;this._fwdX/=et,this._fwdZ/=et,l=!0}}this._prevCx=t,this._prevCz=e;let d=this._fwdX,h=this._fwdZ,a=Math.hypot(t-this._lastUpdateX,e-this._lastUpdateZ),r=this.want&&n===this._lastUpdateRange&&s===this._lastUpdateDetail;if(i<20&&r&&a<2){if(this._uploadQueue.length>0&&(this._drainUploads(this.uploadBudgetMs,this.maxUploadsPerFrame),this._updateShadowCasters(t,e)),this._uploadQueue.length===0&&this.inflight.size===0&&this._lastPending===0)return 0;if(this.pool&&this.pool.ok){let E=this._uploadQueue.length+this.inflight.size;return this._lastPending=E,E}}this._lastUpdateX=t,this._lastUpdateZ=e,this._lastUpdateRange=n,this._lastUpdateDetail=s;let c=this._lookPath;if(c.length=0,c.push([t,e]),o&&o.length)for(let E=0;E<o.length;E++)c.push(o[E]);let u=this.track,f=u.near(t,e,!1);if(f.d<90){let E=u.N,S=f.i,R=d*u.TX[S]+h*u.TZ[S]>=-.15?1:-1,L=[55,130,220,320,420];for(let q=0;q<L.length;q++){let et=((S+R*L[q])%E+E)%E;c.push([u.X[et],u.Z[et]])}}else l&&(c.push([t+d*90,e+h*90]),c.push([t+d*210,e+h*210]),c.push([t+d*340,e+h*340]));let p=this._want;p.clear(),this.want=p;let m=512,g=Math.floor((t-n)/m),_=Math.floor((t+n)/m),v=Math.floor((e-n)/m),x=Math.floor((e+n)/m),b=(E,S,R)=>{let L=R*.5,q=E+L,et=S+L,$=Math.max(0,Math.abs(t-q)-L),Z=Math.max(0,Math.abs(e-et)-L),ht=Math.hypot($,Z);if(ht>n)return;let lt=ht;for(let kt=0;kt+1<c.length;kt++){let Vt=c[kt][0],Ft=c[kt][1],Et=c[kt+1][0]-Vt,J=c[kt+1][1]-Ft,H=Et*Et+J*J,C=H>1?dt(((q-Vt)*Et+(et-Ft)*J)/H,0,1):0,z=Math.max(0,Math.abs(Vt+Et*C-q)-L),k=Math.max(0,Math.abs(Ft+J*C-et)-L),X=Math.hypot(z,k);X<lt&&(lt=X)}let ft=Math.min(ht,lt*1.25),Pt=R/re,le=Pt>=16?1.48:Pt>=8?1.24:Pt>=4?1.08:.9,ce=u.near(q,et,!1),at=ce.d>1e8?1e9:Math.max(0,ce.d-R*.71),ot=this.noCorridor||Pt>=16||at<(Pt>=8?R*3.8+180:Pt>=4?R*2.8+90:R*2.2+45);if(Pt>1&&ft<R*le*s&&ot){b(E,S,L),b(E+L,S,L),b(E,S+L,L),b(E+L,S+L,L);return}let ut=q-t,bt=et-e,It=Math.hypot(ut,bt)||1,nt=(ut*d+bt*h)/It,Ct=nt>.35?.55:nt>-.15?.95:1.55,xt=nt<-.25&&ht>64?190:0,Xt=Math.min(ht*Ct,lt*.55)+xt+Pt*4.5;p.set(E+","+S+","+Pt,{ox:E,oz:S,S:Pt,dist:Xt})};for(let E=g;E<=_;E++)for(let S=v;S<=x;S++)b(E*m,S*m,m);let M=i>=20?i*.65:this.uploadBudgetMs,A=i>=20?28:this.maxUploadsPerFrame;this._drainUploads(M,A);let w=this._todo;w.length=0;for(let[E,S]of p)this.tiles.has(E)||w.push([E,S]);w.sort((E,S)=>E[1].dist-S[1].dist);let N;if(this.pool&&this.pool.ok){if(typeof this.pool.syncQueue=="function")this.pool.syncQueue(this,w);else for(let[E,S]of w)if(!this.inflight.has(E)){if(!this.pool.request(this,E,S.ox,S.oz,S.S))break;this.inflight.add(E)}N=w.length+this._uploadQueue.length}else{let E=performance.now(),S=0;for(let[R,L]of w){if(S>0&&performance.now()-E>i)break;this.tiles.set(R,this.buildTile(L.ox,L.oz,L.S)),S++}N=w.length-S}let O=w.length;for(let[E,S]of this.tiles){if(p.has(E))continue;let R=S.ox,L=S.oz,q=S.S*re,et=!0;for(let $=0;$<O;$++){let Z=w[$][1];if(Z.ox<R+q&&Z.ox+Z.S*re>R&&Z.oz<L+q&&Z.oz+Z.S*re>L){et=!1;break}}et&&(this.disposeTile(S),this.tiles.delete(E))}return this._updateShadowCasters(t,e),this._lastPending=N,N}_updateShadowCasters(t,e){let i=Ht.uShadowCenter&&Ht.uShadowCenter.value,n=Ht.uShadowRadius&&Ht.uShadowRadius.value>20?Ht.uShadowRadius.value:185,s=i?i.x:t+this._fwdX*65,o=i?i.z:e+this._fwdZ*65;for(let l of this.tiles.values()){let d=l.S*re*.5,h=l.ox+d,a=l.oz+d,r=d*1.45+14,c=n+r,u=h-s,f=a-o,p=l.S<=2&&u*u+f*f<=c*c,m=l.meshes;for(let g=0;g<m.length;g++){let _=m[g];_.userData&&_.userData.canCast&&(_.castShadow=p)}}}getStats(){let t={1:0,2:0,4:0,8:0,16:0},e=0,i=0;for(let n of this.tiles.values()){t[n.S]=(t[n.S]||0)+1;for(let s=0;s<n.meshes.length;s++)i++,n.meshes[s].castShadow&&e++}return{tiles:this.tiles.size,inflight:this.inflight.size,uploadQueue:this._uploadQueue.length,lods:t,shadowCasters:e,totalMeshes:i}}disposeTile(t){for(let e of t.meshes)this.group.remove(e),e.geometry.dispose()}_drainUploads(t=this.uploadBudgetMs,e=this.maxUploadsPerFrame){let i=this._uploadQueue;if(!i.length)return 0;let n=this.want,s=this.tiles,o=0;for(let a=0;a<i.length;a++){let r=i[a];!s.has(r.k)&&(!n||n.has(r.k))&&(i[o++]=r)}if(i.length=o,!o)return 0;o>1&&n&&i.sort((a,r)=>{let c=n.get(a.k),u=n.get(r.k);return(c?c.dist:1e9)-(u?u.dist:1e9)});let l=performance.now(),d=0,h=0;for(;h<i.length&&d<e&&!(d>0&&performance.now()-l>t);){let a=i[h++];s.has(a.k)||n&&!n.has(a.k)||(s.set(a.k,this.meshesFrom(a.parts,a.ox,a.oz,a.S)),d++)}return h>0&&i.splice(0,h),d}receive(t,e,i,n,s){this.inflight.delete(t),!(this.tiles.has(t)||this.want&&!this.want.has(t))&&(this._uploadQueue.push({k:t,ox:e,oz:i,S:n,parts:s}),this._preloadCb&&this._preloadCb())}preloadTrackTiles(t=null,e={},i,n){let s=performance.now(),o=typeof t=="function"?t:null,l=e&&typeof e=="object"?e:{},d=null,h=null;typeof t=="number"&&typeof e=="number"?(d=t,h=e,l={range:i,detail:n}):t&&typeof t=="object"&&(l=t);let a=this.track,r=a.N,c=l.range??720,u=l.detail??1,f=l.lookDist??680,p=l.timeoutMs??2e3,m=l.startS??r-30,g=(Math.round(m)%r+r)%r,_=d??a.X[g],v=h??a.Z[g],x=[];for(let w=32;w<=f;w+=44){let N=(g+w)%r;x.push([a.X[N],a.Z[N]])}this.update(_,v,22,c,u,x);let b=this.want?this.want.size:0,M=()=>{if(!this.want)return 0;let w=0;for(let N of this.want.keys())this.tiles.has(N)&&w++;return w},A=M();return o&&o(A,b),A>=b||b===0?Promise.resolve({done:A,total:b,ms:performance.now()-s}):new Promise(w=>{let N=!1,O=()=>{if(N)return;N=!0,this._preloadCb=null,this._drainUploads(32,96);let S=M();o&&o(S,b),w({done:S,total:b,ms:performance.now()-s})},E=()=>{if(N)return;this.update(_,v,22,c,u,x);let S=M();if(o&&o(S,b),S>=b||performance.now()-s>=p){O();return}typeof requestAnimationFrame=="function"?requestAnimationFrame(E):setTimeout(E,6)};this._preloadCb=()=>{if(N)return;if(this._drainUploads(10,16),this.pool&&this.pool.ok&&this.want){for(let[R,L]of this.want)if(!(this.tiles.has(R)||this.inflight.has(R))){if(!this.pool.request(this,R,L.ox,L.oz,L.S))break;this.inflight.add(R)}}let S=M();o&&o(S,b),S>=b&&O()},E()})}buildTile(t,e,i){return this.meshesFrom(this.buildTileData(t,e,i),t,e,i)}meshesFrom(t,e,i,n){let s=[];for(let o of t){let l=new xe(Ue.toGeometry(o.a),this.mats[o.kind]);l.position.set(e,0,i),l.userData.canCast=!!o.cast,l.castShadow=!!o.cast,l.receiveShadow=o.kind!=="lava",l.matrixAutoUpdate=!1,l.updateMatrix(),this.group.add(l),s.push(l)}return{meshes:s,S:n,ox:e,oz:i}}buildTileData(t,e,i){let n=this.A,s=re,o=s+2,l=s+1,d=this._tileBufs,{hg:h,top:a,sideTop:r,sub:c,deep:u,fl:f,sm:p,band:m,dd:g,ch:_,fmask:v,tmask:x,hillSh:b}=d,M=!1,A=i>1?i>>1:0,w=i>=4?i>>2:0,N=this.hw+i*.85+1.4,O=this.B.base+12;for(let J=0;J<o;J++)for(let H=0;H<o;H++){let C=t+(H-1)*i+A,z=e+(J-1)*i+A,k=this.column(C,z),X=J*o+H,G=k.h,P=k.top,I=k.sideTop,W=k.sub;if(i>=2&&!k.smooth&&k.d<N){let j=this.track.near(C+.5,z+.5,!1);j.d<N&&G>j.h-.18&&(G=Math.min(G,j.h-.18))}else if(i>=4&&!k.smooth&&!k.fluid&&k.d>N+10&&G>O){let j=this.terrainRaw(C+w,z+w,k.d),D=this.terrainRaw(C-w,z+w,k.d),T=j>D?j>G?j:G:D>G?D:G;T>G+1.2&&(G=Math.round(G*.35+T*.65),(this.st==="peaks"&&G>this.B.base+55||this.st==="taiga"&&G>this.B.base+95||(this.st==="cherry"||this.st==="meadow")&&G>this.B.base+110)&&(P=n.snow,I=n.snow_side))}h[X]=G,a[X]=P,r[X]=I,c[X]=W,u[X]=k.deep,f[X]=k.fluid,p[X]=k.smooth,m[X]=k.band,g[X]=k.d,k.smooth&&(M=!0)}for(let J=1;J<=s;J++)for(let H=1;H<=s;H++){let C=J*o+H;if(p[C]||a[C]===n.ice||f[C])continue;let z=h[C];Math.max(Math.abs(z-h[C-1]),Math.abs(z-h[C+1]),Math.abs(z-h[C-o]),Math.abs(z-h[C+o]))/i>=2.5&&a[C]!==n.snow&&(a[C]=this.cliff,r[C]=this.cliff,c[C]=this.cliff)}if(M)for(let J=0;J<l;J++)for(let H=0;H<l;H++){let C=this.track.near(t+H*i,e+J*i,!1);_[J*l+H]=C.d<1e8?C.h:0}let E=this.st!=="nether",S=this._geoSolid;S.reset(E);let R=this._geoCeil;R.reset(E);let L=this._geoPlant;L.reset(E);let q=this._geoWater;q.reset(!1);let et=this._geoLava;et.reset(!1);let $=this.aoStrength,Z=[1,1-.16*$,1-.3*$,Math.max(.54,1-.44*$)],ht=[1,1-.1*$,1-.2*$,Math.max(.66,1-.3*$)],lt=this._faceShade,ft=[n.tc_orange,n.tc_white,n.tc_red,n.tc_yellow,n.tc_orange,n.tc_brown,n.tc_lgray,n.tc_red],Pt=i>=8?Math.max(6,i*.75):4,le=!1,ce=!1,at=!1;v.fill(0),x.fill(0);let ot=[1,.9,.8,.71];if(i>=4&&!this.isCave){let J=Math.round(this._sunStepX),H=Math.round(this._sunStepZ),C=Math.round(this._sunStepX*2.5),z=Math.round(this._sunStepZ*2.5),k=Math.round(this._sunStepX*5),X=Math.round(this._sunStepZ*5),G=i*this._sunTan*.95,P=i*2.5*this._sunTan*.95,I=i*5*this._sunTan*.95;for(let W=1;W<=s;W++)for(let j=1;j<=s;j++){let D=W*o+j,T=h[D];if(p[D]||f[D]){b[(W-1)*s+(j-1)]=0;continue}let F=0,V=dt(j+J,0,o-1),K=dt(W+H,0,o-1),Q=h[K*o+V]-(T+G);Q>0&&(F+=Q/(i*.75+2.5));let Y=dt(j+C,0,o-1),it=dt(W+z,0,o-1),_t=h[it*o+Y]-(T+P);_t>0&&(F+=_t/(i*1.4+4)*.85);let mt=dt(j+k,0,o-1),vt=dt(W+X,0,o-1),ct=h[vt*o+mt]-(T+I);ct>0&&(F+=ct/(i*2.4+6)*.7);let Lt=F>1.35?3:F>.65?2:F>.2?1:0;b[(W-1)*s+(j-1)]=Lt}}else b.fill(0);let ut=Math.max(.55,.55*i);for(let J=1;J<=s;J++)for(let H=1;H<=s;H++){let C=J*o+H,z=h[C],k=(H-1)*i,X=(J-1)*i,G=k+i,P=X+i,I=t+k,W=e+X,j=0,D=0,T=0,F=0;if(p[C]){j=_[(J-1)*l+H-1],D=_[(J-1)*l+H],T=_[J*l+H],F=_[J*l+H-1],Math.abs(j-z)>ut&&(j=z),Math.abs(D-z)>ut&&(D=z),Math.abs(T-z)>ut&&(T=z),Math.abs(F-z)>ut&&(F=z);let V=g[C]<this.hw-.15?.08:g[C]<this.hw+1.15?.035:0;V>0&&(j-=V,D-=V,T-=V,F-=V),S.topH(k,X,G,P,j,D,T,F,a[C],I,W)}else if(i>=8)x[(J-1)*s+(H-1)]=1,at=!0;else{let V=z+.5,K=h[C-1]>V?1:0,Q=h[C+1]>V?1:0,Y=h[C-o]>V?1:0,it=h[C+o]>V?1:0,_t=h[C-o-1]>V?1:0,mt=h[C-o+1]>V?1:0,vt=h[C+o+1]>V?1:0,ct=h[C+o-1]>V?1:0;K|Q|Y|it|_t|mt|vt|ct?S.top(k,X,G,P,z,a[C],Z[K&&Y?3:K+Y+_t],Z[Q&&Y?3:Q+Y+mt],Z[Q&&it?3:Q+it+vt],Z[K&&it?3:K+it+ct],I,W):(x[(J-1)*s+(H-1)]=1,at=!0)}for(let V=0;V<4;V++){let K=V===0?1:V===1?-1:0,Q=V===2?1:V===3?-1:0,Y=(J+Q)*o+H+K,it=h[Y],_t=z,mt=!1;if(p[C])if(p[Y]){if(z-it<=.45)continue;_t=z,it=it-.6,mt=!0}else _t=Math.min(V===0?D:V===1?j:V===2?F:j,V===0?T:V===1?F:V===2?T:D);else p[Y]&&(it-=.4);let vt=H+K===0||H+K===o-1||J+Q===0||J+Q===o-1;if(vt&&(it=Math.min(it,_t)-Pt),it>=_t-(i>=8&&!vt?.75:.001))continue;let ct=_t,Lt=lt[V];if(mt){S.side(V,k,X,G,P,it,ct,this.st==="nether"?n.nether_brick:n.stone_brick,Lt*.86,I,W,Lt*.84,Lt,Lt,Lt*.84);continue}if(i>=8){let Ut=ct-it,Ot=(.96+.06*U(I,W,53))*ot[b[(J-1)*s+(H-1)]],Mt=Lt*.82*Ot,Rt=Math.min(1,Lt*1.01*Ot);if(m[C]&&Ut>=6){let zt=Math.floor((it+ct)*.5),qt=ft[(Math.floor(ct/3)%8+8)%8],ei=ft[(Math.floor(zt/3)%8+8)%8];S.side(V,k,X,G,P,zt,ct,qt,Mt,I,W,Mt,Rt,Rt,Mt),S.side(V,k,X,G,P,it,zt,ei,Mt*.94,I,W,Mt*.94,Mt,Mt,Mt*.94)}else if(Ut>=4&&r[C]!==c[C]){let zt=Math.max(it,ct-2);S.side(V,k,X,G,P,zt,ct,r[C],Rt*.95,I,W,Rt*.95,Rt,Rt,Rt*.95),S.side(V,k,X,G,P,it,zt,c[C],Mt,I,W,Mt,Rt*.95,Rt*.95,Mt)}else S.side(V,k,X,G,P,it,ct,Ut<=2?r[C]:m[C]?n.tc_orange:c[C],Mt,I,W,Mt,Rt,Rt,Mt);continue}let Tt=V<2?0:V===2?-1:1,te=V<2?V===0?1:-1:0,Nt=h[(J+Q-te)*o+H+K-Tt],Dt=h[(J+Q+te)*o+H+K+Tt],At=i>=4?Lt*ot[b[(J-1)*s+(H-1)]]:Lt,St=Nt>ct-.5?1:0,Gt=Dt>ct-.5?1:0,pt=At*(St?Z[1]:1),Bt=At*(Gt?Z[1]:1),Jt=(Ut,Ot,Mt)=>{if(Ot-Ut<=.001)return;let Rt=Ut<=it+.01,zt=Rt?At*Z[Nt>Ut+.4?2:1]:At*(Nt>Ut+.4?Z[1]:1),qt=Rt?At*Z[Dt>Ut+.4?2:1]:At*(Dt>Ut+.4?Z[1]:1),ei=Ot>=ct-.01?pt:At*(Nt>Ot-.4?Z[1]:1),Qs=Ot>=ct-.01?Bt:At*(Dt>Ot-.4?Z[1]:1);S.side(V,k,X,G,P,Ut,Ot,Mt,zt,I,W,zt,ei,Qs,qt)};if(i>=4)if(m[C]&&ct-it>=4){Jt(Math.max(it,ct-1.5),ct,r[C]);let Ut=Math.max(2,Math.floor((ct-it)/3));for(let Ot=Math.floor(ct-1.5);Ot>it;Ot-=Ut){let Mt=Math.max(it,Ot-Ut);Jt(Mt,Ot,ft[(Math.floor(Ot/2)%8+8)%8])}}else ct-it>=3&&r[C]!==c[C]?(Jt(Math.max(it,ct-1.5),ct,r[C]),Jt(it,Math.max(it,ct-1.5),c[C])):Jt(it,ct,ct-it<=1.5?r[C]:m[C]?n.tc_orange:c[C]);else if(m[C]){Jt(Math.max(it,ct-1),ct,r[C]);for(let Ut=Math.floor(ct)-1;Ut>=Math.floor(it);Ut-=1){let Ot=Math.max(it,Ut),Mt=Math.min(ct-1,Ut+1);if(Mt>Ot){let Rt=this.st==="badlands"&&U(I,W+Ut*11,79)<.03?n.coral_yellow:ft[(Math.floor(Ut/2)%8+8)%8];Jt(Ot,Mt,Rt)}}}else Jt(Math.max(it,ct-1),ct,r[C]),Jt(Math.max(it,ct-4),ct-1,c[C]),Jt(it,ct-4,u[C])}if(f[C]===1&&this.water>z){let V=this.water-z>=14&&this.water-h[C-1]>=14&&this.water-h[C+1]>=14&&this.water-h[C-o]>=14&&this.water-h[C+o]>=14;v[(J-1)*s+(H-1)]=V?1:3,le=!0}else f[C]===2&&this.lava>z&&(v[(J-1)*s+(H-1)]=2,ce=!0);if(i===1&&(!f[C]||f[C]===1&&this.st==="shore")&&!p[C]){let V=this.plantFor(I,W,a[C],z);if(V>=0)if(V===n.pointed_dripstone_up){let K=1.2+U(I,W,79)*1.9;L.crossScaled(k+.5,z,X+.5,V,U(I,W,77),.48,K,.84,1)}else if(V===n.amethyst_cluster){let K=.95+U(I,W,79)*.85;L.crossScaled(k+.5,z,X+.5,V,U(I,W,77),.46,K,.9,1)}else L.cross(k+.5,z,X+.5,V,U(I,W,77));else if(V===-2){let K=3+Math.floor(U(I,W,78)*5);for(let Q=0;Q<K;Q++)L.cross(k+.5,z+Q,X+.5,n.p_papyrus,U(I,W,77))}else if(V===-3){let K=6+Math.floor(U(I,W,78)*14);for(let Q=0;Q<K;Q++)L.cross(k+.5,z+Q,X+.5,n.p_kelp,U(I,W,77))}}i===1&&f[C]===1&&(this.st==="jungle"||this.st==="taiga")&&U(I,W,91)<.045*this.floraDensity&&L.top(k,X,G,P,this.water-.09,n.waterlily,1,1,1,1,I,W)}if(at)for(let J=0;J<s;J++)for(let H=0;H<s;H++){if(!x[J*s+H])continue;let C=(J+1)*o+(H+1),z=h[C],k=a[C],X=b[J*s+H],G=1;for(;H+G<s&&x[J*s+H+G];){let F=(J+1)*o+(H+G+1);if(h[F]!==z||a[F]!==k||b[J*s+H+G]!==X)break;G++}let P=1;t:for(;J+P<s;){let F=(J+P)*s+H,V=(J+P+1)*o+(H+1);for(let K=0;K<G;K++)if(!x[F+K]||h[V+K]!==z||a[V+K]!==k||b[F+K]!==X)break t;P++}for(let F=0;F<P;F++){let V=(J+F)*s+H;for(let K=0;K<G;K++)x[V+K]=0}let I=H*i,W=J*i,j=(H+G)*i,D=(J+P)*i,T=i>=4?ot[X]*(.96+.055*U(t+I,e+W,51)):1;S.top(I,W,j,D,z,k,T,T,T,T,t+I,e+W)}if(this.under)q.flat(0,0,s*i,s*i,this.water-.12,1,0);else if(le||ce){let J=this.water-.12,H=(C,z)=>{let k=.25*(h[(z-1)*o+(C-1)]+h[(z-1)*o+C]+h[z*o+(C-1)]+h[z*o+C]),X=Math.max(0,this.water-k);return[dt(X/14,0,1),dt(1-X/2.2,0,1)]};for(let C=0;C<s;C++)for(let z=0;z<s;z++){let k=v[C*s+z];if(!k)continue;if(k===3){v[C*s+z]=0;let D=z*i,T=C*i,F=D+i,V=T+i,[K,Q]=H(z+1,C+1),[Y,it]=H(z+2,C+1),[_t,mt]=H(z+2,C+2),[vt,ct]=H(z+1,C+2);q.waterQuad(D,T,F,V,J,K,Q,Y,it,_t,mt,vt,ct);continue}let X=1;for(;z+X<s&&v[C*s+z+X]===k;)X++;let G=1;t:for(;C+G<s;){let D=(C+G)*s+z;for(let T=0;T<X;T++)if(v[D+T]!==k)break t;G++}for(let D=0;D<G;D++){let T=(C+D)*s+z;for(let F=0;F<X;F++)v[T+F]=0}let P=z*i,I=C*i,W=(z+X)*i,j=(C+G)*i;k===1?q.flat(P,I,W,j,J,1,0):et.top(P,I,W,j,this.lava-.12,n.lava,1,1,1,1,t+P,e+I)}}let bt=this.treeGrid,It=7,nt=s*i,Ct=Math.floor((t-It)/bt),xt=Math.floor((t+nt+It)/bt),Xt=Math.floor((e-It)/bt),kt=Math.floor((e+nt+It)/bt);if(i<=this.voxTreeMaxS){let J=this._voxMap;J.clear();let H=(W,j,D,T,F=!1,V=!1,K=!1)=>{let Q=W-t,Y=D-e;if(Q<-1||Y<-1||Q>nt||Y>nt||j<0||j>255)return;let it=j<<16|Y+1<<8|Q+1,_t=J.get(it);_t!==void 0&&!(_t&256)&&F||J.set(it,T|(F?256:0)|(V?512:0)|(K?1024:0))},C=(W,j,D,T,F=!1)=>H(W,j,D,T,F,!1,!0),z=(W,j,D,T,F=!1,V=!1,K=!1)=>{let Q=W-t,Y=D-e;if(Q<-1||Y<-1||Q>nt||Y>nt||j<0||j>255)return;let it=dt(Math.floor(Q/i)+1,0,o-1),mt=dt(Math.floor(Y/i)+1,0,o-1)*o+it;g[mt]<this.hw+1.1&&j>=h[mt]-.5&&j<h[mt]+5||H(W,j,D,T,F,V,K)},k=(W,j,D,T,F=.25,V=.45,K=1)=>{let Q=W-t,Y=D-e;Q<0||Y<0||Q>=nt||Y>=nt||j<0||j>255||L.crossScaled(Q+.5,j,Y+.5,T,F,V,K,.88,1)};for(let W=Xt;W<=kt;W++)for(let j=Ct;j<=xt;j++){let D=this.treeAtCell(j,W);D&&this.buildTree(D,z,k)}for(let W=Math.floor((e-4)/ye);W<=Math.floor((e+nt+4)/ye);W++)for(let j=Math.floor((t-4)/ye);j<=Math.floor((t+nt+4)/ye);j++){let D=this.decorAtCell(j,W);D&&(i>=2&&(D.type==="shrub"||D.type==="berry"||D.type==="bones"||D.type==="drift"||D.type==="hay")||this.buildDecor(D,z,k))}let X=(W,j)=>{let D=dt(Math.floor(W/i)+1,0,o-1),T=dt(Math.floor(j/i)+1,0,o-1);return h[T*o+D]};this.st==="shore"&&this.buildStreet(t,e,nt,H),this.isCave&&this.buildCaveVault(t,e,nt,H,C,k,i),this.st==="nether"&&this.buildNetherRoof(t,e,nt,H,C,k,i),this.track.cross&&this.buildBridge(t,e,nt,H);let G={[n.leaves]:n.leaves_o,[n.jungleleaves]:n.jungleleaves_o,[n.pine_needles]:n.pine_needles_o,[n.aspen_leaves]:n.aspen_leaves_o,[n.acacia_leaves]:n.acacia_leaves_o,[n.cherry_leaves]:n.cherry_leaves_o,[n.darkoak_leaves]:n.darkoak_leaves_o},P=(W,j,D)=>j<0||j<X(W,D)-.01?1:W<-1||D<-1||W>nt||D>nt||j>255?0:J.get(j<<16|D+1<<8|W+1)!==void 0?1:0,I=(W,j,D,T)=>T[W&&j?3:W+j+D];for(let[W,j]of J){let D=(W&255)-1,T=(W>>8&255)-1,F=W>>16;if(D<0||T<0||D>=nt||T>=nt||F<X(D,T)-.01)continue;let V=j&255,K=!!(j&256),Q=j&1024?R:S;K&&i>1&&(V=G[V]??V);let Y=K?ht:Z;for(let it=0;it<6;it++){let _t=D+(it===0?1:it===1?-1:0),mt=F+(it===4?1:it===5?-1:0),vt=T+(it===2?1:it===3?-1:0),ct=J.get(mt<<16|vt+1<<8|_t+1);if(ct!==void 0&&(!(ct&256)||K)||mt<X(_t,vt)-.01)continue;let Lt=V;it>=4&&!K&&(V===n.tree?Lt=n.tree_top:V===n.jungletree?Lt=n.jungletree_top:V===n.pine?Lt=n.pine_top:V===n.aspen?Lt=n.aspen_top:V===n.cherry_log?Lt=n.cherry_log_top:V===n.darkoak?Lt=n.darkoak_top:V===n.mush_stem?Lt=n.mush_stem:V===n.crimson_stem||V===n.warped_stem?Lt=V:V===n.acacia?Lt=n.acacia_top:V===n.cactus?Lt=n.cactus_top:V===n.basalt&&(Lt=n.basalt_top));let Tt=K?(it===5?.78:it===4?1:.94)*(.94+.1*U(t+D+F*3,e+T-F*5,97)):lt[it];if(i>=2){Q.cubeAO(it,D,F,T,Lt,Tt,Tt,Tt,Tt,t,e);continue}let te,Nt,Dt,At;if(it===0){let St=P(_t,F-1,T),Gt=P(_t,F+1,T),pt=P(_t,F,T-1),Bt=P(_t,F,T+1);te=Tt*I(St,pt,P(_t,F-1,T-1),Y),Nt=Tt*I(Gt,pt,P(_t,F+1,T-1),Y),Dt=Tt*I(Gt,Bt,P(_t,F+1,T+1),Y),At=Tt*I(St,Bt,P(_t,F-1,T+1),Y)}else if(it===1){let St=P(_t,F-1,T),Gt=P(_t,F+1,T),pt=P(_t,F,T-1),Bt=P(_t,F,T+1);te=Tt*I(St,Bt,P(_t,F-1,T+1),Y),Nt=Tt*I(Gt,Bt,P(_t,F+1,T+1),Y),Dt=Tt*I(Gt,pt,P(_t,F+1,T-1),Y),At=Tt*I(St,pt,P(_t,F-1,T-1),Y)}else if(it===2){let St=P(D-1,F,vt),Gt=P(D+1,F,vt),pt=P(D,F-1,vt),Bt=P(D,F+1,vt);te=Tt*I(Gt,pt,P(D+1,F-1,vt),Y),Nt=Tt*I(Gt,Bt,P(D+1,F+1,vt),Y),Dt=Tt*I(St,Bt,P(D-1,F+1,vt),Y),At=Tt*I(St,pt,P(D-1,F-1,vt),Y)}else if(it===3){let St=P(D-1,F,vt),Gt=P(D+1,F,vt),pt=P(D,F-1,vt),Bt=P(D,F+1,vt);te=Tt*I(St,pt,P(D-1,F-1,vt),Y),Nt=Tt*I(St,Bt,P(D-1,F+1,vt),Y),Dt=Tt*I(Gt,Bt,P(D+1,F+1,vt),Y),At=Tt*I(Gt,pt,P(D+1,F-1,vt),Y)}else if(it===4){let St=P(D-1,mt,T),Gt=P(D+1,mt,T),pt=P(D,mt,T-1),Bt=P(D,mt,T+1);te=Tt*I(St,pt,P(D-1,mt,T-1),Y),Nt=Tt*I(St,Bt,P(D-1,mt,T+1),Y),Dt=Tt*I(Gt,Bt,P(D+1,mt,T+1),Y),At=Tt*I(Gt,pt,P(D+1,mt,T-1),Y)}else{let St=P(D-1,mt,T),Gt=P(D+1,mt,T),pt=P(D,mt,T-1),Bt=P(D,mt,T+1);te=Tt*I(St,pt,P(D-1,mt,T-1),Y),Nt=Tt*I(Gt,pt,P(D+1,mt,T-1),Y),Dt=Tt*I(Gt,Bt,P(D+1,mt,T+1),Y),At=Tt*I(St,Bt,P(D-1,mt,T+1),Y)}Q.cubeAO(it,D,F,T,Lt,te,Nt,Dt,At,t,e)}}}else{if(i===2)for(let C=Math.floor(e/ye);C<=Math.floor((e+nt)/ye);C++)for(let z=Math.floor(t/ye);z<=Math.floor((t+nt)/ye);z++){let k=this.decorAtCell(z,C);if(!k||k.type!=="rock")continue;let X=k.x-t,G=k.z-e;X<0||G<0||X>=nt||G>=nt||S.box(X+.5-k.rad,k.y,G+.5-k.rad,X+.5+k.rad,k.y+k.rad+.6,G+.5+k.rad,this.st==="arctic"?n.snow:this.st==="desert"?n.desert_stone:this.st==="nether"?n.netherrack:this.st==="deepdark"?n.tuff??n.basalt:this.st==="plains"?n.dry_grass:this.st==="badlands"?n.tc_orange:this.st==="ocean"||this.st==="shore"||this.st==="peaks"?n.stone:n.mossycobble,.85,t,e)}if(this.st==="nether"&&i<=8){let C=n.blackstone??n.basalt,z=(k,X)=>{let G=this.track.near(k,X,!1),P=dt(G.d/86,0,1);return G.h+58-14*P*P};for(let k=1;k<=s;k++)for(let X=1;X<=s;X++){let G=k*o+X;if(g[G]>88)continue;let P=(X-1)*i,I=(k-1)*i,W=P+i,j=I+i,D=t+P,T=e+I,F=z(D,T),V=z(D+i,T),K=z(D+i,T+i),Q=z(D,T+i),Y=U(D,T,87),it=Y<.004&&g[G]>24?n.glowstone:Y<.78?n.netherrack:C;R.bottomH(P,I,W,j,F,V,K,Q,it,.8,D,T)}}if(this.isCave&&i<=8){let C=n.deepslate??n.basalt,z=n.tuff??n.stone,k=n.dripstone??n.tc_brown,X=n.sculk??n.dark_prismarine,G=n.calcite??n.tc_white;for(let P=1;P<=s;P++)for(let I=1;I<=s;I++){let W=P*o+I;if(g[W]>52)continue;let j=(I-1)*i,D=(P-1)*i,T=j+i,F=D+i,V=t+j,K=e+D,Q=this.track.near(V+i*.5,K+i*.5,!1),Y=this.caveProfile(Q.s);if(g[W]>Y.halfW+4)continue;let it=dt(g[W]/Y.halfW,0,1),_t=Q.h+Y.ceilH-16*it*it,mt=Y.sub,vt=U(V,K,87),ct;mt==="ancient_city"||mt==="ancient_viaducts"?ct=vt<.22?X:C:mt==="dripstone_cathedral"||mt==="lava_dripstone"?ct=vt<.56?k:vt<.8?z:C:mt==="amethyst_geode"?ct=vt<.16?G:vt<.55?C:z:ct=vt<.42?n.moss:vt<.72?z:C,R.bottom(j,D,T,F,_t,ct,.78,V,K)}}let J=i>=16?.075:i>=8?.22:1,H=i>=16?2:1;for(let C=Xt;C<=kt;C+=H)for(let z=Ct;z<=xt;z+=H){if(i>=8&&U(z,C,404)>J)continue;let k=this.treeAtCell(z,C);if(!k||i>=8&&(k.type==="bush"||k.type==="cbush"||k.type==="cactus"||k.type==="glow"||k.type==="deadbush"))continue;let X=i>=16?1.85:i>=8?1.38:1,G=k.x-t,P=k.z-e;if(G<0||P<0||G>=nt||P>=nt)continue;let I=this.treeProxy(k);if(!I)continue;I.solid||(I.rad*=X);let W=.86+.1*U(z,C,409);if(i>=8)if(I.cone&&i===8){let j=I.y1-I.y0;S.boxNoBottom(G+.5-I.rad,k.y+I.y0,P+.5-I.rad,G+.5+I.rad,k.y+I.y0+j*.55,P+.5+I.rad,I.tile,W,t,e),S.boxNoBottom(G+.5-I.rad*.52,k.y+I.y0+j*.55,P+.5-I.rad*.52,G+.5+I.rad*.52,k.y+I.y1,P+.5+I.rad*.52,I.tile,W*1.04,t,e)}else S.boxNoBottom(G+.5-I.rad,k.y+I.y0*.5,P+.5-I.rad,G+.5+I.rad,k.y+I.y1,P+.5+I.rad,I.tile,W,t,e);else if(I.trunk&&I.y0>0&&S.boxNoBottom(G+.5-.5,k.y,P,G+1,k.y+I.y0,P+1,I.trunk,.9,t,e),I.cone){let D=I.y1-I.y0;for(let T=0;T<2;T++){let F=I.rad*(1-T/2)+.5;S.boxNoBottom(G+.5-F,k.y+I.y0+D*T/2,P+.5-F,G+.5+F,k.y+I.y0+D*(T+1)/2,P+.5+F,I.tile,W,t,e)}}else S.boxNoBottom(G+.5-I.rad,k.y+I.y0,P+.5-I.rad,G+.5+I.rad,k.y+I.y1,P+.5+I.rad,I.tile,W,t,e)}}let Vt=Math.max(this.structMaxS,16);if(i<=Vt){let J=i>=4,H=(z,k,X)=>Z[z&&k?3:z+k+X],C=i>=2;for(let z of this.structsNear(t,e,t+nt,e+nt,!J)){if(z.x<t||z.x>=t+nt||z.z<e||z.z>=e+nt)continue;if(J){if(i>=16&&!Zs(z.type))continue;$s(this,z,S,t,e);continue}if(i>this.structMaxS)continue;let k=z.vox;if(!k)continue;let X=n.glow_berries??-1,G=n.weeping_vines??-1,P=n.chain??-1,I=n.lantern??-1,W=n.sea_pickle??-1,j=n.bubbles??-1,D=F=>F===n.glass||F===n.vine||F===X||F===n.water||F===G||F===P||F===I||F===W||F===j,T=(F,V,K)=>{let Q=k.get(Xe(F,V,K));return Q!==void 0&&!D(Q)?1:0};for(let[F,V]of k){let K=(F&255)-128,Q=(F>>16)-64,Y=(F>>8&255)-128,it=z.x+K,_t=z.z+Y,mt=z.y+Q,vt=K*1e3+Y,ct=z.ground.get(vt);if(ct===void 0&&(ct=this.column(it,_t).h,z.ground.set(vt,ct)),mt<ct-1.01)continue;let Lt=it-t,Tt=_t-e,te=V===n.vine||V===X||V===G||V===P||V===I||V===W||V===j;for(let Nt=0;Nt<6;Nt++){let Dt=K+(Nt===0?1:Nt===1?-1:0),At=Q+(Nt===4?1:Nt===5?-1:0),St=Y+(Nt===2?1:Nt===3?-1:0),Gt=k.get(Xe(Dt,At,St));if(Gt!==void 0&&!D(Gt)&&!te||Gt!==void 0&&te&&Gt===V)continue;let pt=lt[Nt];if(C){S.cubeAO(Nt,Lt,mt,Tt,V,pt,pt,pt,pt,t,e);continue}let Bt,Jt,Ut,Ot;if(Nt===0){let Mt=T(Dt,Q-1,Y),Rt=T(Dt,Q+1,Y),zt=T(Dt,Q,Y-1),qt=T(Dt,Q,Y+1);Bt=pt*H(Mt,zt,T(Dt,Q-1,Y-1)),Jt=pt*H(Rt,zt,T(Dt,Q+1,Y-1)),Ut=pt*H(Rt,qt,T(Dt,Q+1,Y+1)),Ot=pt*H(Mt,qt,T(Dt,Q-1,Y+1))}else if(Nt===1){let Mt=T(Dt,Q-1,Y),Rt=T(Dt,Q+1,Y),zt=T(Dt,Q,Y-1),qt=T(Dt,Q,Y+1);Bt=pt*H(Mt,qt,T(Dt,Q-1,Y+1)),Jt=pt*H(Rt,qt,T(Dt,Q+1,Y+1)),Ut=pt*H(Rt,zt,T(Dt,Q+1,Y-1)),Ot=pt*H(Mt,zt,T(Dt,Q-1,Y-1))}else if(Nt===2){let Mt=T(K-1,Q,St),Rt=T(K+1,Q,St),zt=T(K,Q-1,St),qt=T(K,Q+1,St);Bt=pt*H(Rt,zt,T(K+1,Q-1,St)),Jt=pt*H(Rt,qt,T(K+1,Q+1,St)),Ut=pt*H(Mt,qt,T(K-1,Q+1,St)),Ot=pt*H(Mt,zt,T(K-1,Q-1,St))}else if(Nt===3){let Mt=T(K-1,Q,St),Rt=T(K+1,Q,St),zt=T(K,Q-1,St),qt=T(K,Q+1,St);Bt=pt*H(Mt,zt,T(K-1,Q-1,St)),Jt=pt*H(Mt,qt,T(K-1,Q+1,St)),Ut=pt*H(Rt,qt,T(K+1,Q+1,St)),Ot=pt*H(Rt,zt,T(K+1,Q-1,St))}else if(Nt===4){let Mt=T(K-1,At,Y),Rt=T(K+1,At,Y),zt=T(K,At,Y-1),qt=T(K,At,Y+1);Bt=pt*H(Mt,zt,T(K-1,At,Y-1)),Jt=pt*H(Mt,qt,T(K-1,At,Y+1)),Ut=pt*H(Rt,qt,T(K+1,At,Y+1)),Ot=pt*H(Rt,zt,T(K+1,At,Y-1))}else{let Mt=T(K-1,At,Y),Rt=T(K+1,At,Y),zt=T(K,At,Y-1),qt=T(K,At,Y+1);Bt=pt*H(Mt,zt,T(K-1,At,Y-1)),Jt=pt*H(Rt,zt,T(K+1,At,Y-1)),Ut=pt*H(Rt,qt,T(K+1,At,Y+1)),Ot=pt*H(Mt,qt,T(K-1,At,Y+1))}S.cubeAO(Nt,Lt,mt,Tt,V,Bt,Jt,Ut,Ot,t,e)}}}}let Ft=[],Et=(J,H,C)=>{J.count&&Ft.push({kind:H,cast:C,a:J.arrays()})};return Et(S,"solid",i<=2),Et(R,"solid",!1),Et(L,"plant",!1),Et(q,"water",!1),Et(et,"lava",!1),Ft}plantFor(t,e,i,n=0){let s=this.floraDensity;if(s<=0)return-1;let o=U(t,e,31);if(s<1&&U(t,e,37)>s)return-1;let l=this.A,d=this.st,h=this.noise3.n2(t/18,e/18);if(d==="taiga"&&(i===l.grass||i===l.coniferous_litter)){if(i===l.coniferous_litter&&o<.24)return o<.18?l.p_fern:l.p_mushroom;if(o<.24+.16*h)return o<.1?l.p_fern:o<.18?l.p_grass:l.p_grass2;if(h>.28&&o<.44)return[l.p_rose,l.p_dandelion,l.p_tulip,l.p_viola][Math.floor(o*1e3)&3]}else if(d==="jungle"&&(i===l.litter||i===l.grass)){if(h>.35&&o<.12)return-2;if(o<.3)return o<.16?l.p_junglegrass:l.p_fern;if(o<.34)return l.p_grass2}else if(d==="desert"){if(o<.012)return l.p_dry_shrub;if(o<.02)return l.p_dry_grass}else if(d==="nether"){if((i===l.crimson_nylium||i===l.warped_nylium)&&o<.08||o<.012)return l.p_mushroom}else if(d==="plains"&&i===l.grass){if(h>.18&&o<.38)return o<.26?l.p_dandelion:l.p_grass2;if(o<.26)return o<.15?l.p_grass:l.p_grass2;if(h<-.32&&o<.44)return[l.p_rose,l.p_tulip,l.p_viola,l.p_dandelion][Math.floor(o*1e3)&3]}else if(d==="shore"){if(n<this.water-.5)return i===l.sand&&o<.14?l.p_seagrass:i!==l.sand&&i!==l.gravel&&o<.12?o<.06?l.p_coral_a:l.p_coral_b:i===l.gravel&&h>.2&&o<.05&&n<this.water-6?-3:-1;if(i===l.grass){if(o<.16)return l.p_grass;if(h>.35&&o<.22)return[l.p_rose,l.p_dandelion][Math.floor(o*1e3)&1]}}else if(d==="ocean"){if(i===l.sand||i===l.silver_sand){if(h>.08&&o<.16)return-3;if(l.sea_pickle!=null&&o<.045)return l.sea_pickle;if(o<.34)return l.p_seagrass}else if(i===l.gravel||i===l.stone){if(o<.14)return-3;if(o<.24)return l.p_seagrass}else if(i!==l.clay&&i!==l.magma&&i!==l.obsidian){if(l.sea_pickle!=null&&o<.08)return l.sea_pickle;if(o<.34)return o<.2?l.p_coral_a:l.p_coral_b}}else if(d==="darkforest"){if(i===l.grass&&o<.28)return o<.14?l.p_grass:l.p_fern;if(i===l.coniferous_litter&&o<.1)return l.p_mushroom;if(i===l.moss&&o<.16)return l.p_fern}else if(d==="cherry"&&i===l.grass){if(o<.46+.24*Math.max(0,h))return o<.36?l.p_petals:l.p_grass;if(h<-.3&&o<.5)return l.p_grass2}else if(d==="meadow"&&i===l.grass){if(o<.22)return o<.12?l.p_grass2:l.p_grass;if(o<.3+.32*(.5+.5*h))return[l.p_rose,l.p_dandelion,l.p_tulip,l.p_viola][Math.floor(o*1e3)&3]}else if(d==="peaks"){if(i===l.grass&&o<.2)return o<.03?l.p_viola:l.p_grass;if(i===l.stone&&o<.01)return l.p_dry_shrub}else if(d==="badlands"){if(i===l.red_sand&&o<.012)return l.p_dry_shrub;if((i===l.grass||i===l.dry_dirt)&&o<.25)return l.p_dry_grass}else if(d==="arctic"&&i===l.snow){if(o<.008)return l.p_dry_shrub}else if(d==="deepdark"){if(i===l.dripstone&&l.pointed_dripstone_up!=null&&o<.24||i===l.tuff&&l.pointed_dripstone_up!=null&&h>.05&&o<.14)return l.pointed_dripstone_up;if((i===l.amethyst||i===l.calcite)&&l.amethyst_cluster!=null&&o<.28)return l.amethyst_cluster;if(i===l.moss&&o<.3)return o<.14?l.p_fern:o<.25?l.p_grass:l.p_petals;if((i===l.sculk||i===l.dark_prismarine)&&o<.04)return l.p_mushroom}return-1}setQuality(t,e=!1){let i={low:{voxTreeMaxS:1,floraDensity:.45,aoStrength:.85,structMaxS:4,uploadBudgetMs:1,maxUploadsPerFrame:2},medium:{voxTreeMaxS:2,floraDensity:.75,aoStrength:1,structMaxS:8,uploadBudgetMs:1.2,maxUploadsPerFrame:3},high:{voxTreeMaxS:2,floraDensity:1,aoStrength:1,structMaxS:8,uploadBudgetMs:1.4,maxUploadsPerFrame:3},ultra:{voxTreeMaxS:2,floraDensity:1.2,aoStrength:1.08,structMaxS:8,uploadBudgetMs:1.8,maxUploadsPerFrame:4}},n=typeof t=="string"?i[t]||i.high:t||{};n.quality&&i[n.quality]&&Object.assign(n,i[n.quality]),n.voxTreeMaxS!=null&&(this.voxTreeMaxS=n.voxTreeMaxS),n.floraDensity!=null&&(this.floraDensity=n.floraDensity),n.aoStrength!=null&&(this.aoStrength=n.aoStrength),n.structMaxS!=null&&(this.structMaxS=n.structMaxS),n.uploadBudgetMs!=null&&(this.uploadBudgetMs=n.uploadBudgetMs),n.maxUploadsPerFrame!=null&&(this.maxUploadsPerFrame=n.maxUploadsPerFrame),this.pool&&this.pool.ok&&this.pool.setOptions({voxTreeMaxS:this.voxTreeMaxS,floraDensity:this.floraDensity,aoStrength:this.aoStrength,structMaxS:this.structMaxS}),e&&this.rebuildTiles()}rebuildTiles(){for(let t of this.tiles.values())this.disposeTile(t);this.tiles.clear(),this.inflight.clear(),this._uploadQueue.length=0,this._lastUpdateX=1e9,this._lastUpdateZ=1e9,this._lastPending=1}dispose(){this._preloadCb=null,this._uploadQueue.length=0;for(let t of this.tiles.values())this.disposeTile(t);if(this.tiles.clear(),this.backdropMesh&&(this.group.remove(this.backdropMesh),this.backdropMesh=null),this._roadMeshes){for(let t of this._roadMeshes)this.group.remove(t);this._roadMeshes.length=0}if(this._roadDisposables){for(let t of this._roadDisposables)t&&typeof t.dispose=="function"&&t.dispose();this._roadDisposables.length=0}}},Ue=class y{constructor(t=2048,e=!0){this._cap=t,this.p=new Float32Array(t*3),this.nm=new Int8Array(t*3),this.uv=new Float32Array(t*2),this.tl=new Uint8Array(t),this.c=new Uint8Array(t*3),this.ix=new Uint32Array((t>>2)*6),this.vCount=0,this.iCount=0,this.count=0,this.mnx=1e9,this.mny=1e9,this.mnz=1e9,this.mxx=-1e9,this.mxy=-1e9,this.mxz=-1e9,this.coolAO=e}reset(t=this.coolAO){this.vCount=0,this.iCount=0,this.count=0,this.mnx=1e9,this.mny=1e9,this.mnz=1e9,this.mxx=-1e9,this.mxy=-1e9,this.mxz=-1e9,this.coolAO=t}_grow(t,e){if(t>this._cap){let i=this._cap;for(;i<t;)i<<=1;let n=new Float32Array(i*3);n.set(this.p),this.p=n;let s=new Int8Array(i*3);s.set(this.nm),this.nm=s;let o=new Float32Array(i*2);o.set(this.uv),this.uv=o;let l=new Uint8Array(i);l.set(this.tl),this.tl=l;let d=new Uint8Array(i*3);d.set(this.c),this.c=d,this._cap=i}if(e>this.ix.length){let i=this.ix.length||3072;for(;i<e;)i<<=1;let n=new Uint32Array(i);n.set(this.ix),this.ix=n}}_v(t,e,i,n,s,o,l,d,h,a){let r=this.vCount++,c=r*3,u=r*2;this.p[c]=t,this.p[c+1]=e,this.p[c+2]=i,this.nm[c]=Math.round(n*127),this.nm[c+1]=Math.round(s*127),this.nm[c+2]=Math.round(o*127),this.uv[u]=l,this.uv[u+1]=d,this.tl[r]=h;let f=a>1?1:a<0?0:a;if(this.coolAO&&f<.92){let p=(.92-f)*.11;this.c[c]=f*(1-p*.65)*255+.5|0,this.c[c+1]=f*(1-p*.22)*255+.5|0,this.c[c+2]=Math.min(1,f*(1+p*.55))*255+.5|0}else{let p=f*255+.5|0;this.c[c]=p,this.c[c+1]=p,this.c[c+2]=p}t<this.mnx&&(this.mnx=t),t>this.mxx&&(this.mxx=t),e<this.mny&&(this.mny=e),e>this.mxy&&(this.mxy=e),i<this.mnz&&(this.mnz=i),i>this.mxz&&(this.mxz=i)}_q(t){let e=this.count*4,i=this.iCount,n=this.ix;t?(n[i]=e+1,n[i+1]=e+2,n[i+2]=e+3,n[i+3]=e+1,n[i+4]=e+3,n[i+5]=e):(n[i]=e,n[i+1]=e+1,n[i+2]=e+2,n[i+3]=e,n[i+4]=e+2,n[i+5]=e+3),this.iCount=i+6,this.count++}top(t,e,i,n,s,o,l,d,h,a,r,c){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let u=i-t,f=n-e;this._v(t,s,e,0,1,0,r,c,o,l),this._v(t,s,n,0,1,0,r,c+f,o,a),this._v(i,s,n,0,1,0,r+u,c+f,o,h),this._v(i,s,e,0,1,0,r+u,c,o,d),this._q(l+h<a+d)}flat(t,e,i,n,s,o=1,l=0){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,s,e,0,1,0,o,l,0,1),this._v(t,s,n,0,1,0,o,l,0,1),this._v(i,s,n,0,1,0,o,l,0,1),this._v(i,s,e,0,1,0,o,l,0,1),this._q(!1)}waterQuad(t,e,i,n,s,o,l,d,h,a,r,c,u){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,s,e,0,1,0,o,l,0,1),this._v(t,s,n,0,1,0,c,u,0,1),this._v(i,s,n,0,1,0,a,r,0,1),this._v(i,s,e,0,1,0,d,h,0,1),this._q(!1)}topH(t,e,i,n,s,o,l,d,h,a,r){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let c=i-t,u=n-e,f=(s+d-(o+l))/(2*c),p=(s+o-(d+l))/(2*u),m=Math.hypot(f,1,p),g=f/m,_=1/m,v=p/m;this._v(t,s,e,g,_,v,a,r,h,1),this._v(t,d,n,g,_,v,a,r+u,h,1),this._v(i,l,n,g,_,v,a+c,r+u,h,1),this._v(i,o,e,g,_,v,a+c,r,h,1),this._q(!1)}side(t,e,i,n,s,o,l,d,h,a,r,c=h,u=1,f=1,p=h){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),t===0?(this._v(n,o,i,1,0,0,r,o,d,c),this._v(n,l,i,1,0,0,r,l,d,u),this._v(n,l,s,1,0,0,r+(s-i),l,d,f),this._v(n,o,s,1,0,0,r+(s-i),o,d,p)):t===1?(this._v(e,o,s,-1,0,0,r+(s-i),o,d,c),this._v(e,l,s,-1,0,0,r+(s-i),l,d,u),this._v(e,l,i,-1,0,0,r,l,d,f),this._v(e,o,i,-1,0,0,r,o,d,p)):t===2?(this._v(n,o,s,0,0,1,a+(n-e),o,d,c),this._v(n,l,s,0,0,1,a+(n-e),l,d,u),this._v(e,l,s,0,0,1,a,l,d,f),this._v(e,o,s,0,0,1,a,o,d,p)):(this._v(e,o,i,0,0,-1,a,o,d,c),this._v(e,l,i,0,0,-1,a,l,d,u),this._v(n,l,i,0,0,-1,a+(n-e),l,d,f),this._v(n,o,i,0,0,-1,a+(n-e),o,d,p)),this._q(c+f<u+p)}cube(t,e,i,n,s,o,l,d){let h=e,a=e+1,r=n,c=n+1,u=i,f=i+1,p=l+e,m=d+n;t<4?this.side(t,h,r,a,c,u,f,s,o,p,m,o,o,o,o):t===4?this.top(h,r,a,c,f,s,o,o,o,o,p,m):this.bottom(h,r,a,c,u,s,o*.8,p,m)}cubeAO(t,e,i,n,s,o,l,d,h,a,r){let c=e,u=e+1,f=n,p=n+1,m=i,g=i+1,_=a+e,v=r+n;t<4?this.side(t,c,f,u,p,m,g,s,o,_,v,o,l,d,h):t===4?this.top(c,f,u,p,g,s,o,h,d,l,_,v):this.bottom(c,f,u,p,m,s,o,_,v,o,l,d,h)}bottom(t,e,i,n,s,o,l,d,h,a=l,r=l,c=l,u=l){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6),this._v(t,s,e,0,-1,0,d,h,o,a),this._v(i,s,e,0,-1,0,d+(i-t),h,o,r),this._v(i,s,n,0,-1,0,d+(i-t),h+(n-e),o,c),this._v(t,s,n,0,-1,0,d,h+(n-e),o,u),this._q(a+c<r+u)}bottomH(t,e,i,n,s,o,l,d,h,a,r,c){(this.vCount+4>this._cap||this.iCount+6>this.ix.length)&&this._grow(this.vCount+4,this.iCount+6);let u=i-t,f=n-e;this._v(t,s,e,0,-1,0,r,c,h,a),this._v(i,o,e,0,-1,0,r+u,c,h,a),this._v(i,l,n,0,-1,0,r+u,c+f,h,a),this._v(t,d,n,0,-1,0,r,c+f,h,a),this._q(!1)}box(t,e,i,n,s,o,l,d,h,a){let r=h+t,c=a+i;this.top(t,i,n,o,s,l,d,d,d,d,r,c),this.bottom(t,i,n,o,e,l,d*.72,r,c);for(let u=0;u<4;u++){let f=u<2?d*.87:d*.92;this.side(u,t,i,n,o,e,s,l,f*.9,r,c,f*.9,f,f,f*.9)}}boxNoBottom(t,e,i,n,s,o,l,d,h,a){let r=h+t,c=a+i;this.top(t,i,n,o,s,l,d,d,d,d,r,c);for(let u=0;u<4;u++){let f=u<2?d*.87:d*.92;this.side(u,t,i,n,o,e,s,l,f*.9,r,c,f*.9,f,f,f*.9)}}cross(t,e,i,n,s){this.crossScaled(t,e,i,n,s,.45,1,.82,1)}crossScaled(t,e,i,n,s,o=.45,l=1,d=.84,h=1){(this.vCount+8>this._cap||this.iCount+12>this.ix.length)&&this._grow(this.vCount+8,this.iCount+12);let a=s*Math.PI,r=Math.cos(a)*o,c=Math.sin(a)*o;this._v(t-r,e,i-c,0,1,0,0,0,n,d),this._v(t-r,e+l,i-c,0,1,0,0,.999,n,h),this._v(t+r,e+l,i+c,0,1,0,.999,.999,n,h),this._v(t+r,e,i+c,0,1,0,.999,0,n,d),this._q(!1),this._v(t+c,e,i-r,0,1,0,0,0,n,d),this._v(t+c,e+l,i-r,0,1,0,0,.999,n,h),this._v(t-c,e+l,i+r,0,1,0,.999,.999,n,h),this._v(t-c,e,i+r,0,1,0,.999,0,n,d),this._q(!1)}arrays(){let t=this.vCount,e=this.iCount,i=t>65535?this.ix.slice(0,e):new Uint16Array(this.ix.subarray(0,e));return{p:this.p.slice(0,t*3),nm:this.nm.slice(0,t*3),uv:this.uv.slice(0,t*2),tl:this.tl.slice(0,t),c:this.c.slice(0,t*3),ix:i,bs:[(this.mnx+this.mxx)*.5,(this.mny+this.mxy)*.5,(this.mnz+this.mxz)*.5,.5*Math.hypot(this.mxx-this.mnx,this.mxy-this.mny,this.mxz-this.mnz)]}}static toGeometry(t){let e=new me;return e.setAttribute("position",new Yt(t.p,3)),e.setAttribute("normal",new Yt(t.nm,3,!0)),e.setAttribute("uv",new Yt(t.uv,2)),e.setAttribute("tl",new Yt(t.tl,1,!1)),e.setAttribute("color",new Yt(t.c,3,!0)),e.setIndex(new Yt(t.ix,1)),e.boundingSphere=new cn(new B(t.bs[0],t.bs[1],t.bs[2]),t.bs[3]),e}build(){return y.toGeometry(this.arrays())}};var Ee=null,Qn=0,ti=[];function js(y,t){!y||!t||(typeof y.setQuality=="function"?(t.quality&&y.setQuality(t.quality),(t.floraDensity!=null||t.aoStrength!=null||t.structMaxS!=null||t.voxTreeMaxS!=null)&&y.setQuality(t)):t.voxTreeMaxS!=null&&(y.voxTreeMaxS=t.voxTreeMaxS))}self.onmessage=y=>{let t=y.data;try{if(t.type==="init"){Qn=t.gen,Ee&&typeof Ee.dispose=="function"&&Ee.dispose(),Ee=new jn(t.biome,t.track,t.A,{}),js(Ee,t.opts);return}if(t.type==="opts"){t.gen===Qn&&Ee&&js(Ee,t.opts);return}if(t.type==="job"){if(t.gen!==Qn||!Ee){self.postMessage({type:"tile",gen:t.gen,key:t.key,ox:t.ox,oz:t.oz,S:t.S,parts:[]});return}let e=Ee.buildTileData(t.ox,t.oz,t.S);ti.length=0;for(let i=0;i<e.length;i++){let n=e[i].a;ti.push(n.p.buffer,n.nm.buffer,n.uv.buffer,n.tl.buffer,n.c.buffer,n.ix.buffer)}self.postMessage({type:"tile",gen:Qn,key:t.key,ox:t.ox,oz:t.oz,S:t.S,parts:e},ti),ti.length=0}}catch(e){self.postMessage({type:"error",msg:String(e&&e.stack||e)})}};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
