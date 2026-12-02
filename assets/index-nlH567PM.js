const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./GLTFLoader-B1558e4M.js","./GLTFLoader-IaFqgyaQ.js"])))=>i.map(i=>d[i]);
import{$ as e,$n as t,A as n,An as r,At as i,C as a,Cn as o,Ct as s,D as c,Dn as l,E as u,En as d,F as f,Fn as p,G as m,Gn as h,H as g,Hn as _,I as v,In as y,J as b,Jn as x,Kn as S,L as C,Ln as w,M as T,Mn as E,N as D,Nn as O,O as ee,On as te,P as ne,Pn as k,Q as re,Qn as A,R as j,S as ie,Sn as ae,St as oe,T as se,Tt as ce,U as M,Un as le,V as N,Vn as ue,W as de,Wn as fe,X as pe,Xn as me,Y as he,Yn as ge,Z as _e,Zn as ve,_ as ye,_t as be,a as xe,ar as Se,at as P,b as Ce,bn as we,bt as Te,c as F,cn as Ee,ct as I,dn as De,dt as Oe,er as ke,et as Ae,f as je,fn as Me,ft as Ne,g as Pe,gt as Fe,h as L,ht as R,ir as Ie,it as z,j as Le,jn as B,k as Re,kn as V,kt as ze,l as Be,lt as Ve,m as He,mt as Ue,n as We,nr as Ge,nt as Ke,o as qe,on as Je,or as Ye,ot as Xe,p as Ze,pn as Qe,pt as H,q as $e,qn as et,r as tt,rr as nt,rt,s as it,sn as at,sr as ot,st as U,t as st,tr as ct,tt as lt,u as ut,un as dt,ut as ft,v as pt,vn as mt,vt as ht,w as gt,wn as _t,x as vt,xn as yt,xt as bt,y as xt,yn as St,yt as Ct,z as wt,zn as Tt}from"./GLTFLoader-IaFqgyaQ.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function Et(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Dt(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var W={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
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
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},G={common:{diffuse:{value:new L(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new P},alphaMap:{value:null},alphaMapTransform:{value:new P},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new P}},envmap:{envMap:{value:null},envMapRotation:{value:new P},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new P}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new P}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new P},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new P},normalScale:{value:new h(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new P},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new P}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new P}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new P}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new L(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new S},probesMax:{value:new S},probesResolution:{value:new S}},points:{diffuse:{value:new L(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new P},alphaTest:{value:0},uvTransform:{value:new P}},sprite:{diffuse:{value:new L(16777215)},opacity:{value:1},center:{value:new h(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new P},alphaMap:{value:null},alphaMapTransform:{value:new P},alphaTest:{value:0}}},Ot={basic:{uniforms:Ie([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.fog]),vertexShader:W.meshbasic_vert,fragmentShader:W.meshbasic_frag},lambert:{uniforms:Ie([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new L(0)},envMapIntensity:{value:1}}]),vertexShader:W.meshlambert_vert,fragmentShader:W.meshlambert_frag},phong:{uniforms:Ie([G.common,G.specularmap,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.fog,G.lights,{emissive:{value:new L(0)},specular:{value:new L(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:W.meshphong_vert,fragmentShader:W.meshphong_frag},standard:{uniforms:Ie([G.common,G.envmap,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.roughnessmap,G.metalnessmap,G.fog,G.lights,{emissive:{value:new L(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag},toon:{uniforms:Ie([G.common,G.aomap,G.lightmap,G.emissivemap,G.bumpmap,G.normalmap,G.displacementmap,G.gradientmap,G.fog,G.lights,{emissive:{value:new L(0)}}]),vertexShader:W.meshtoon_vert,fragmentShader:W.meshtoon_frag},matcap:{uniforms:Ie([G.common,G.bumpmap,G.normalmap,G.displacementmap,G.fog,{matcap:{value:null}}]),vertexShader:W.meshmatcap_vert,fragmentShader:W.meshmatcap_frag},points:{uniforms:Ie([G.points,G.fog]),vertexShader:W.points_vert,fragmentShader:W.points_frag},dashed:{uniforms:Ie([G.common,G.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:W.linedashed_vert,fragmentShader:W.linedashed_frag},depth:{uniforms:Ie([G.common,G.displacementmap]),vertexShader:W.depth_vert,fragmentShader:W.depth_frag},normal:{uniforms:Ie([G.common,G.bumpmap,G.normalmap,G.displacementmap,{opacity:{value:1}}]),vertexShader:W.meshnormal_vert,fragmentShader:W.meshnormal_frag},sprite:{uniforms:Ie([G.sprite,G.fog]),vertexShader:W.sprite_vert,fragmentShader:W.sprite_frag},background:{uniforms:{uvTransform:{value:new P},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:W.background_vert,fragmentShader:W.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new P}},vertexShader:W.backgroundCube_vert,fragmentShader:W.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:W.cube_vert,fragmentShader:W.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:W.equirect_vert,fragmentShader:W.equirect_frag},distance:{uniforms:Ie([G.common,G.displacementmap,{referencePosition:{value:new S},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:W.distance_vert,fragmentShader:W.distance_frag},shadow:{uniforms:Ie([G.lights,G.fog,{color:{value:new L(0)},opacity:{value:1}}]),vertexShader:W.shadow_vert,fragmentShader:W.shadow_frag}};Ot.physical={uniforms:Ie([Ot.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new P},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new P},clearcoatNormalScale:{value:new h(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new P},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new P},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new P},sheen:{value:0},sheenColor:{value:new L(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new P},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new P},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new P},transmissionSamplerSize:{value:new h},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new P},attenuationDistance:{value:0},attenuationColor:{value:new L(0)},specularColor:{value:new L(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new P},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new P},anisotropyVector:{value:new h},anisotropyMap:{value:null},anisotropyMapTransform:{value:new P}}]),vertexShader:W.meshphysical_vert,fragmentShader:W.meshphysical_frag};var kt={r:0,b:0,g:0},At=new Xe,jt=new P;jt.set(-1,0,0,0,1,0,0,0,1);function Mt(e,t,n,r,i,a){let o=new L(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new U(new F(1,1,1),new yt({name:`BackgroundCubeMaterial`,uniforms:ve(Ot.backgroundCube.uniforms),vertexShader:Ot.backgroundCube.vertexShader,fragmentShader:Ot.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(At.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(jt),l.material.toneMapped=Pe.getTransfer(i.colorSpace)!==St,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new U(new oe(2,2),new yt({name:`BackgroundMaterial`,uniforms:ve(Ot.background.uniforms),vertexShader:Ot.background.vertexShader,fragmentShader:Ot.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Pe.getTransfer(i.colorSpace)!==St,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(kt,Ge(e)),n.buffers.color.setClear(kt.r,kt.g,kt.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Nt(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Pt(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Ft(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(Ye(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&Ye(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function It(e){let t=this,n=null,r=0,i=!1,a=!1,o=new bt,s=new P,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Lt=4,Rt=6,zt=20,Bt=256,Vt=new Ct,Ht=new L,Ut=null,Wt=0,Gt=0,Kt=!1,qt=new S,Jt=new S,Yt=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=qt}=i;Ut=this._renderer.getRenderTarget(),Wt=this._renderer.getActiveCubeFace(),Gt=this._renderer.getActiveMipmapLevel(),Kt=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Ut,Wt,Gt),this._renderer.xr.enabled=Kt,e.scissorTest=!1,Qt(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ut=this._renderer.getRenderTarget(),Wt=this._renderer.getActiveCubeFace(),Gt=this._renderer.getActiveMipmapLevel(),Kt=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:re,minFilter:re,generateMipmaps:!1,type:g,format:ze,colorSpace:lt,depthBuffer:!1},r=Zt(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zt(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Xt(r)),this._blurMaterial=en(r,e,t),this._ggxMaterial=$t(r,e,t)}return r}_compileMaterial(e){let t=new U(new ut,e);this._renderer.compile(t,Vt)}_sceneToCubeUV(e,t,n,r,i){let a=new Te(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(Ht),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new U(new F,new I({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(Ht),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;Qt(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=nn()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tn());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Qt(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Vt)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-Lt?n-d+Lt:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,Qt(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,Vt),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,Qt(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,Vt)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];Qt(t,3*l*(r>this._lodMax-Lt?r-this._lodMax+Lt:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,Vt)}};function Xt(e){let t=[],n=[],r=e,i=e-Lt+1+Rt;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?Jt.set(1,r,n):e===1?Jt.set(-n,1,-r):e===2?Jt.set(-n,r,1):e===3?Jt.set(-1,r,-n):e===4?Jt.set(-n,-1,r):Jt.set(n,r,-1),Jt.toArray(l,(e*6+t)*3)}}let u=new ut;u.setAttribute(`position`,new Be(c,3)),u.setAttribute(`outputDirection`,new Be(l,3)),n.push(new U(u,null)),r>Lt&&r--}return{lodMeshes:n,sizeLods:t}}function Zt(e,t,n){let r=new ge(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Qt(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function $t(e,t,n){return new yt({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:Bt,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:rn(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function en(e,t,n){return new yt({name:`SphericalGaussianBlur`,defines:{SAMPLES:zt,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:rn(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function tn(){return new yt({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:rn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function nn(){return new yt({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rn(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function rn(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var an=class extends ge{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ce(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new F(5,5,5),i=new yt({name:`CubemapFromEquirect`,uniforms:ve(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new U(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=re),new pt(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function on(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new an(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Yt(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Yt(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function sn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ot(`WebGLRenderer: `+e+` extension not supported.`),t}}}function cn(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?p:k)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function ln(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function un(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ke(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function dn(e,t,n){let r=new WeakMap,i=new et;function o(o,s,c){let l=o.morphTargetInfluences,u=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,d=u===void 0?0:u.length,f=r.get(s);if(f===void 0||f.count!==d){f!==void 0&&f.texture.dispose();let e=s.morphAttributes.position!==void 0,n=s.morphAttributes.normal!==void 0,o=s.morphAttributes.color!==void 0,c=s.morphAttributes.position||[],l=s.morphAttributes.normal||[],u=s.morphAttributes.color||[],p=0;e===!0&&(p=1),n===!0&&(p=2),o===!0&&(p=3);let m=s.attributes.position.count*p,g=1;m>t.maxTextureSize&&(g=Math.ceil(m/t.maxTextureSize),m=t.maxTextureSize);let _=new Float32Array(m*g*4*d),v=new a(_,m,g,d);v.type=C,v.needsUpdate=!0;let y=p*4;for(let t=0;t<d;t++){let r=c[t],a=l[t],s=u[t],d=m*g*4*t;for(let t=0;t<r.count;t++){let c=t*y;e===!0&&(i.fromBufferAttribute(r,t),_[d+c+0]=i.x,_[d+c+1]=i.y,_[d+c+2]=i.z,_[d+c+3]=0),n===!0&&(i.fromBufferAttribute(a,t),_[d+c+4]=i.x,_[d+c+5]=i.y,_[d+c+6]=i.z,_[d+c+7]=0),o===!0&&(i.fromBufferAttribute(s,t),_[d+c+8]=i.x,_[d+c+9]=i.y,_[d+c+10]=i.z,_[d+c+11]=s.itemSize===4?i.w:1)}}f={count:d,texture:v,size:new h(m,g)},r.set(s,f);function b(){v.dispose(),r.delete(s),s.removeEventListener(`dispose`,b)}s.addEventListener(`dispose`,b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(e,`morphTexture`,o.morphTexture,n);else{let t=0;for(let e=0;e<l.length;e++)t+=l[e];let n=s.morphTargetsRelative?1:1-t;c.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),c.getUniforms().setValue(e,`morphTargetInfluences`,l)}c.getUniforms().setValue(e,`morphTargetsTexture`,f.texture,n),c.getUniforms().setValue(e,`morphTargetsTextureSize`,f.size)}return{update:o}}function fn(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var pn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function mn(e,t,n,r,i,a){let o=new ge(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new ut;l.setAttribute(`position`,new v([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new v([0,2,0,0,2,0],2));let u=new Ee({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new U(l,u),f=new Ct(-1,1,1,-1,0,1),p=null,m=null,h=!1,_,y=null,b=[],x=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new ge(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new ge(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<b.length;e++){let r=b[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=_,h=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},Pe.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=pn[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(d,f),y=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var hn=new V,gn=new Re(1,1),_n=new a,vn=new ie,yn=new Ce,bn=[],xn=[],Sn=new Float32Array(16),Cn=new Float32Array(9),wn=new Float32Array(4);function Tn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=bn[i];if(a===void 0&&(a=new Float32Array(i),bn[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function En(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Dn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function On(e,t){let n=xn[t];n===void 0&&(n=new Int32Array(t),xn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function kn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function An(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(En(n,t))return;e.uniform2fv(this.addr,t),Dn(n,t)}}function jn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(En(n,t))return;e.uniform3fv(this.addr,t),Dn(n,t)}}function Mn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(En(n,t))return;e.uniform4fv(this.addr,t),Dn(n,t)}}function Nn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(En(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Dn(n,t)}else{if(En(n,r))return;wn.set(r),e.uniformMatrix2fv(this.addr,!1,wn),Dn(n,r)}}function Pn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(En(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Dn(n,t)}else{if(En(n,r))return;Cn.set(r),e.uniformMatrix3fv(this.addr,!1,Cn),Dn(n,r)}}function Fn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(En(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Dn(n,t)}else{if(En(n,r))return;Sn.set(r),e.uniformMatrix4fv(this.addr,!1,Sn),Dn(n,r)}}function In(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ln(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(En(n,t))return;e.uniform2iv(this.addr,t),Dn(n,t)}}function Rn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(En(n,t))return;e.uniform3iv(this.addr,t),Dn(n,t)}}function zn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(En(n,t))return;e.uniform4iv(this.addr,t),Dn(n,t)}}function Bn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Vn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(En(n,t))return;e.uniform2uiv(this.addr,t),Dn(n,t)}}function Hn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(En(n,t))return;e.uniform3uiv(this.addr,t),Dn(n,t)}}function Un(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(En(n,t))return;e.uniform4uiv(this.addr,t),Dn(n,t)}}function Wn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(gn.compareFunction=n.isReversedDepthBuffer()?518:515,a=gn):a=hn,n.setTexture2D(t||a,i)}function Gn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||vn,i)}function Kn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||yn,i)}function qn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||_n,i)}function Jn(e){switch(e){case 5126:return kn;case 35664:return An;case 35665:return jn;case 35666:return Mn;case 35674:return Nn;case 35675:return Pn;case 35676:return Fn;case 5124:case 35670:return In;case 35667:case 35671:return Ln;case 35668:case 35672:return Rn;case 35669:case 35673:return zn;case 5125:return Bn;case 36294:return Vn;case 36295:return Hn;case 36296:return Un;case 35678:case 36198:case 36298:case 36306:case 35682:return Wn;case 35679:case 36299:case 36307:return Gn;case 35680:case 36300:case 36308:case 36293:return Kn;case 36289:case 36303:case 36311:case 36292:return qn}}function Yn(e,t){e.uniform1fv(this.addr,t)}function Xn(e,t){let n=Tn(t,this.size,2);e.uniform2fv(this.addr,n)}function Zn(e,t){let n=Tn(t,this.size,3);e.uniform3fv(this.addr,n)}function Qn(e,t){let n=Tn(t,this.size,4);e.uniform4fv(this.addr,n)}function $n(e,t){let n=Tn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function er(e,t){let n=Tn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function tr(e,t){let n=Tn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function nr(e,t){e.uniform1iv(this.addr,t)}function rr(e,t){e.uniform2iv(this.addr,t)}function ir(e,t){e.uniform3iv(this.addr,t)}function ar(e,t){e.uniform4iv(this.addr,t)}function or(e,t){e.uniform1uiv(this.addr,t)}function sr(e,t){e.uniform2uiv(this.addr,t)}function cr(e,t){e.uniform3uiv(this.addr,t)}function lr(e,t){e.uniform4uiv(this.addr,t)}function ur(e,t,n){let r=this.cache,i=t.length,a=On(n,i);En(r,a)||(e.uniform1iv(this.addr,a),Dn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?gn:hn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function dr(e,t,n){let r=this.cache,i=t.length,a=On(n,i);En(r,a)||(e.uniform1iv(this.addr,a),Dn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||vn,a[e])}function fr(e,t,n){let r=this.cache,i=t.length,a=On(n,i);En(r,a)||(e.uniform1iv(this.addr,a),Dn(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||yn,a[e])}function pr(e,t,n){let r=this.cache,i=t.length,a=On(n,i);En(r,a)||(e.uniform1iv(this.addr,a),Dn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||_n,a[e])}function mr(e){switch(e){case 5126:return Yn;case 35664:return Xn;case 35665:return Zn;case 35666:return Qn;case 35674:return $n;case 35675:return er;case 35676:return tr;case 5124:case 35670:return nr;case 35667:case 35671:return rr;case 35668:case 35672:return ir;case 35669:case 35673:return ar;case 5125:return or;case 36294:return sr;case 36295:return cr;case 36296:return lr;case 35678:case 36198:case 36298:case 36306:case 35682:return ur;case 35679:case 36299:case 36307:return dr;case 35680:case 36300:case 36308:case 36293:return fr;case 36289:case 36303:case 36311:case 36292:return pr}}var hr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Jn(t.type)}},gr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mr(t.type)}},_r=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},vr=/(\w+)(\])?(\[|\.)?/g;function yr(e,t){e.seq.push(t),e.map[t.id]=t}function br(e,t,n){let r=e.name,i=r.length;for(vr.lastIndex=0;;){let a=vr.exec(r),o=vr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){yr(n,l===void 0?new hr(s,e,t):new gr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new _r(s),yr(n,e)),n=e}}}var xr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);br(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Sr(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Cr=37297,wr=0;function Tr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Er=new P;function Dr(e){Pe._getMatrix(Er,Pe.workingColorSpace,e);let t=`mat3( ${Er.elements.map(e=>e.toFixed(4))} )`;switch(Pe.getTransfer(e)){case Ke:return[t,`LinearTransferOETF`];case St:return[t,`sRGBTransferOETF`];default:return Ye(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Or(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Tr(e.getShaderSource(t),r)}return i}function kr(e,t){let n=Dr(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var Ar={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function jr(e,t){let n=Ar[t];return n===void 0?(Ye(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Mr=new S;function Nr(){return Pe.getLuminanceCoefficients(Mr),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Mr.x.toFixed(4)}, ${Mr.y.toFixed(4)}, ${Mr.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Pr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Lr).join(`
`)}function Fr(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Ir(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Lr(e){return e!==``}function Rr(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zr(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Br=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vr(e){return e.replace(Br,Ur)}var Hr=new Map;function Ur(e,t){let n=W[t];if(n===void 0){let e=Hr.get(t);if(e!==void 0)n=W[e],Ye(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return Vr(n)}var Wr=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gr(e){return e.replace(Wr,Kr)}function Kr(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function qr(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Jr={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Yr(e){return Jr[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Xr={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function Zr(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:Xr[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var Qr={302:`ENVMAP_MODE_REFRACTION`};function $r(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Qr[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var ei={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ti(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ei[e.combine]||`ENVMAP_BLENDING_NONE`}function ni(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function ri(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Yr(n),l=Zr(n),u=$r(n),d=ti(n),f=ni(n),p=Pr(n),m=Fr(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Lr).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Lr).join(`
`),_.length>0&&(_+=`
`)):(g=[qr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Lr).join(`
`),_=[qr(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:W.tonemapping_pars_fragment,n.toneMapping===0?``:jr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,W.colorspace_pars_fragment,kr(`linearToOutputTexel`,n.outputColorSpace),Nr(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Lr).join(`
`)),o=Vr(o),o=Rr(o,n),o=zr(o,n),s=Vr(s),s=Rr(s,n),s=zr(s,n),o=Gr(o),s=Gr(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Sr(i,i.VERTEX_SHADER,y),S=Sr(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Or(i,x,`vertex`),n=Or(i,S,`fragment`);ke(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Ye(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new xr(i,h),T=Ir(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Cr)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=wr++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var ii=0,ai=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new oi(e),t.set(e,n)),n}},oi=class{constructor(e){this.id=ii++,this.code=e,this.usedTimes=0}};function si(e){return e===1030||e===37490||e===36285}function ci(e,t,n,r,i,a){let o=new b,s=new ai,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&Ye(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,ee,te;if(C){let e=Ot[C];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,te=t.id}let ne=e.getRenderTarget(),k=e.state.buffers.depth.getReversed(),re=h.isInstancedMesh===!0,A=h.isBatchedMesh===!0,j=!!i.map,ie=!!i.matcap,ae=!!x,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,M=!!i.normalMap,le=!!i.displacementMap,N=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=fe&&!!i.anisotropyMap,be=pe&&!!i.clearcoatMap,xe=pe&&!!i.clearcoatNormalMap,Se=pe&&!!i.clearcoatRoughnessMap,P=ge&&!!i.iridescenceMap,Ce=ge&&!!i.iridescenceThicknessMap,we=_e&&!!i.sheenColorMap,Te=_e&&!!i.sheenRoughnessMap,F=!!i.specularMap,Ee=!!i.specularColorMap,I=!!i.specularIntensityMap,De=ve&&!!i.transmissionMap,Oe=ve&&!!i.thicknessMap,ke=!!i.gradientMap,Ae=!!i.alphaMap,je=i.alphaTest>0,Me=!!i.alphaHash,Ne=!!i.extensions,Fe=0;i.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Fe=e.toneMapping);let L={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:te,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:A,batchingColor:A&&h._colorsTexture!==null,instancing:re,instancingColor:re&&h.instanceColor!==null,instancingMorph:re&&h.morphTexture!==null,outputColorSpace:ne===null?e.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Pe.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:j,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapCubeUVHeight:S,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:M,displacementMap:le,emissiveMap:N,normalMapObjectSpace:M&&i.normalMapType===1,normalMapTangentSpace:M&&i.normalMapType===0,packedNormalMap:M&&i.normalMapType===0&&si(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:ye,clearcoat:pe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:P,iridescenceThicknessMap:Ce,sheen:_e,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:F,specularColorMap:Ee,specularIntensityMap:I,transmission:ve,transmissionMap:De,thicknessMap:Oe,gradientMap:ke,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ae,alphaTest:je,alphaHash:Me,combine:i.combine,mapUv:j&&m(i.map.channel),aoMapUv:oe&&m(i.aoMap.channel),lightMapUv:se&&m(i.lightMap.channel),bumpMapUv:ce&&m(i.bumpMap.channel),normalMapUv:M&&m(i.normalMap.channel),displacementMapUv:le&&m(i.displacementMap.channel),emissiveMapUv:N&&m(i.emissiveMap.channel),metalnessMapUv:ue&&m(i.metalnessMap.channel),roughnessMapUv:de&&m(i.roughnessMap.channel),anisotropyMapUv:ye&&m(i.anisotropyMap.channel),clearcoatMapUv:be&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:P&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&m(i.sheenRoughnessMap.channel),specularMapUv:F&&m(i.specularMap.channel),specularColorMapUv:Ee&&m(i.specularColorMap.channel),specularIntensityMapUv:I&&m(i.specularIntensityMap.channel),transmissionMapUv:De&&m(i.transmissionMap.channel),thicknessMapUv:Oe&&m(i.thicknessMap.channel),alphaMapUv:Ae&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(M||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(j||Ae),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&M===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:k,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Fe,decodeVideoTexture:j&&i.map.isVideoTexture===!0&&Pe.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:N&&i.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ne&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ne&&i.extensions.multiDraw===!0||A)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return L.vertexUv1s=c.has(1),L.vertexUv2s=c.has(2),L.vertexUv3s=c.has(3),c.clear(),L}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function x(e){let t=p[e.type],n;if(t){let e=Ot[t];n=y.clone(e.uniforms)}else n=e.uniforms;return n}function S(t,n){let r=u.get(n);return r===void 0?(r=new ri(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function C(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function w(e){s.remove(e)}function T(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:x,acquireProgram:S,releaseProgram:C,releaseShaderCache:w,programs:l,dispose:T}}function li(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function ui(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function di(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fi(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||ui),r.length>1&&r.sort(t||di),i.length>1&&i.sort(t||di)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function pi(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new fi,e.set(t,[i])):n>=r.length?(i=new fi,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function mi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new S,color:new L};break;case`SpotLight`:n={position:new S,direction:new S,color:new L,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new S,color:new L,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new S,skyColor:new L,groundColor:new L};break;case`RectAreaLight`:n={color:new L,position:new S,halfWidth:new S,halfHeight:new S}}return e[t.id]=n,n}}}function hi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new h};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new h};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new h,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var gi=0;function _i(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function vi(e){let t=new mi,n=hi(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new S);let i=new S,a=new Xe,o=new Xe;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(_i);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=G.LTC_FLOAT_1,r.rectAreaLTC2=G.LTC_FLOAT_2):(r.rectAreaLTC1=G.LTC_HALF_1,r.rectAreaLTC2=G.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=gi++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function yi(e){let t=new vi(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function bi(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new yi(e),t.set(n,[a])):r>=i.length?(a=new yi(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var xi=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Si=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ci=[new S(1,0,0),new S(-1,0,0),new S(0,1,0),new S(0,-1,0),new S(0,0,1),new S(0,0,-1)],wi=[new S(0,-1,0),new S(0,-1,0),new S(0,0,1),new S(0,0,-1),new S(0,-1,0),new S(0,-1,0)],Ti=new Xe,Ei=new S,Di=new S;function Oi(e,t,n){let r=new wt,i=new h,a=new h,o=new et,s=new Ve,l=new ft,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new h},radius:{value:4}},vertexShader:xi,fragmentShader:Si}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let _=new ut;_.setAttribute(`position`,new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new U(_,p),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(t,n,s){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||t.length===0)return;this.type===2&&(Ye(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=b!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){Ye(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let h=f.getFrameExtents();i.multiply(h),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/h.x),i.x=a.x*h.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/h.y),i.y=a.y*h.y,f.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=_,f.map===null||m===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){Ye(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new ge(i.x,i.y,{format:Je,type:g,minFilter:re,magFilter:re,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new Re(i.x,i.y,C),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=c,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=R,f.map.depthTexture.magFilter=R}else u.isPointLight?(f.map=new an(i.x),f.map.depthTexture=new xt(i.x,ue)):(f.map=new ge(i.x,i.y),f.map.depthTexture=new Re(i.x,i.y,ue)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=c,this.type===1?(f.map.depthTexture.compareFunction=_?518:515,f.map.depthTexture.minFilter=re,f.map.depthTexture.magFilter=re):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=R,f.map.depthTexture.magFilter=R);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let v=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,s);for(let t=0;t<v;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ei.setFromMatrixPosition(u.matrixWorld),e.position.copy(Ei),Di.copy(e.position),Di.add(Ci[t]),e.up.copy(wi[t]),e.lookAt(Di),e.updateMatrixWorld(),n.makeTranslation(-Ei.x,-Ei.y,-Ei.z),Ti.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(Ti,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(o)}r=f.getFrustum(t),w(n,s,i,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&x(f,s),f.needsUpdate=!1}b=this.type,y.needsUpdate=!1,e.setRenderTarget(l,u,f)};function x(n,r){let a=t.update(v);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new ge(i.x,i.y,{format:Je,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,v,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,v,null)}function S(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,T)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=S(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=S(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)w(c[e],i,a,o,s)}function T(e){e.target.removeEventListener(`dispose`,T);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ki(e,t){function n(){let t=!1,n=new et,r=null,i=new et(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Me[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new L(0,0,0),T=0,E=!1,D=null,O=null,ee=null,te=null,ne=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,A=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(A=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),re=A>=2):(A=parseFloat(/^WebGL (\d)/.exec(j)[1]),re=A>=1);let ie=null,ae={},oe=e.getParameter(e.SCISSOR_BOX),se=e.getParameter(e.VIEWPORT),ce=new et().fromArray(oe),M=new et().fromArray(se);function le(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let N={};N[e.TEXTURE_2D]=le(e.TEXTURE_2D,e.TEXTURE_2D,1),N[e.TEXTURE_CUBE_MAP]=le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[e.TEXTURE_2D_ARRAY]=le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),N[e.TEXTURE_3D]=le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),ue(e.CULL_FACE),_e(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0){g===!0&&(de(e.BLEND),g=!1);return}if(g===!1&&(ue(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ke(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:ke(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ke(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ke(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}return}a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==ee&&(re&&e.lineWidth(t),ee=t)}function Se(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(te!==n||ne!==r)&&(te=n,ne=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function P(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+k-1),ie!==t&&(e.activeTexture(t),ie=t)}function we(t,n,r){r===void 0&&(r=ie===null?e.TEXTURE0+k-1:ie);let i=ae[r];i===void 0&&(i={type:void 0,texture:void 0},ae[r]=i),(i.type!==t||i.texture!==n)&&(ie!==r&&(e.activeTexture(r),ie=r),e.bindTexture(t,n||N[t]),i.type=t,i.texture=n)}function Te(){let t=ae[ie];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function F(){try{e.compressedTexImage2D(...arguments)}catch(e){ke(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){ke(`WebGLState:`,e)}}function I(){try{e.texSubImage2D(...arguments)}catch(e){ke(`WebGLState:`,e)}}function De(){try{e.texSubImage3D(...arguments)}catch(e){ke(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage2D(...arguments)}catch(e){ke(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(e){ke(`WebGLState:`,e)}}function je(){try{e.texStorage2D(...arguments)}catch(e){ke(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){ke(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){ke(`WebGLState:`,e)}}function Fe(){try{e.texImage3D(...arguments)}catch(e){ke(`WebGLState:`,e)}}function R(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function z(t){ce.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ce.copy(t))}function Le(t){M.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),M.copy(t))}function B(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Re(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function V(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ie=null,ae={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new L(0,0,0),T=0,E=!1,D=null,O=null,ee=null,te=null,ne=null,ce.set(0,0,e.canvas.width,e.canvas.height),M.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:P,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:F,compressedTexImage3D:Ee,texImage2D:Pe,texImage3D:Fe,pixelStorei:Ie,getParameter:R,updateUBOMapping:B,uniformBlockBinding:Re,texStorage2D:je,texStorage3D:Ne,texSubImage2D:I,texSubImage3D:De,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Ae,scissor:z,viewport:Le,reset:V}}function Ai(n,r,i,a,o,s,c){let l=r.has(`WEBGL_multisampled_render_to_texture`)?r.get(`WEBGL_multisampled_render_to_texture`):null,u=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new h,f=new WeakMap,p=new Set,m,g=new WeakMap,_=!1;try{_=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function v(e,n){return _?new OffscreenCanvas(e,n):t(`canvas`)}function y(e,t,n){let r=1,i=Ne(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=v(n,a));let o=t?v(n,a):m;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Ye(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Ye(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function b(e){return e.generateMipmaps}function x(e){n.generateMipmap(e)}function S(e){return e.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?n.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function C(e,t,i,a,o,s=!1){if(e!==null){if(n[e]!==void 0)return n[e];Ye(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let c;a&&(c=r.get(`EXT_texture_norm16`),c||Ye(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=t;if(t===n.RED&&(i===n.FLOAT&&(l=n.R32F),i===n.HALF_FLOAT&&(l=n.R16F),i===n.UNSIGNED_BYTE&&(l=n.R8),i===n.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===n.SHORT&&c&&(l=c.R16_SNORM_EXT)),t===n.RED_INTEGER&&(i===n.UNSIGNED_BYTE&&(l=n.R8UI),i===n.UNSIGNED_SHORT&&(l=n.R16UI),i===n.UNSIGNED_INT&&(l=n.R32UI),i===n.BYTE&&(l=n.R8I),i===n.SHORT&&(l=n.R16I),i===n.INT&&(l=n.R32I)),t===n.RG&&(i===n.FLOAT&&(l=n.RG32F),i===n.HALF_FLOAT&&(l=n.RG16F),i===n.UNSIGNED_BYTE&&(l=n.RG8),i===n.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===n.SHORT&&c&&(l=c.RG16_SNORM_EXT)),t===n.RG_INTEGER&&(i===n.UNSIGNED_BYTE&&(l=n.RG8UI),i===n.UNSIGNED_SHORT&&(l=n.RG16UI),i===n.UNSIGNED_INT&&(l=n.RG32UI),i===n.BYTE&&(l=n.RG8I),i===n.SHORT&&(l=n.RG16I),i===n.INT&&(l=n.RG32I)),t===n.RGB_INTEGER&&(i===n.UNSIGNED_BYTE&&(l=n.RGB8UI),i===n.UNSIGNED_SHORT&&(l=n.RGB16UI),i===n.UNSIGNED_INT&&(l=n.RGB32UI),i===n.BYTE&&(l=n.RGB8I),i===n.SHORT&&(l=n.RGB16I),i===n.INT&&(l=n.RGB32I)),t===n.RGBA_INTEGER&&(i===n.UNSIGNED_BYTE&&(l=n.RGBA8UI),i===n.UNSIGNED_SHORT&&(l=n.RGBA16UI),i===n.UNSIGNED_INT&&(l=n.RGBA32UI),i===n.BYTE&&(l=n.RGBA8I),i===n.SHORT&&(l=n.RGBA16I),i===n.INT&&(l=n.RGBA32I)),t===n.RGB&&(i===n.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===n.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===n.UNSIGNED_INT_5_9_9_9_REV&&(l=n.RGB9_E5),i===n.UNSIGNED_INT_10F_11F_11F_REV&&(l=n.R11F_G11F_B10F)),t===n.RGBA){let e=s?Ke:Pe.getTransfer(o);i===n.FLOAT&&(l=n.RGBA32F),i===n.HALF_FLOAT&&(l=n.RGBA16F),i===n.UNSIGNED_BYTE&&(l=e===`srgb`?n.SRGB8_ALPHA8:n.RGBA8),i===n.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===n.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===n.UNSIGNED_SHORT_4_4_4_4&&(l=n.RGBA4),i===n.UNSIGNED_SHORT_5_5_5_1&&(l=n.RGB5_A1)}return(l===n.R16F||l===n.R32F||l===n.RG16F||l===n.RG32F||l===n.RGBA16F||l===n.RGBA32F)&&r.get(`EXT_color_buffer_float`),l}function w(e,t){let r;return e?t===null||t===1014||t===1020?r=n.DEPTH24_STENCIL8:t===1015?r=n.DEPTH32F_STENCIL8:t===1012&&(r=n.DEPTH24_STENCIL8,Ye(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?r=n.DEPTH_COMPONENT24:t===1015?r=n.DEPTH_COMPONENT32F:t===1012&&(r=n.DEPTH_COMPONENT16),r}function T(e,t){return b(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function E(e){let t=e.target;t.removeEventListener(`dispose`,E),O(t),t.isVideoTexture&&f.delete(t),t.isHTMLTexture&&p.delete(t)}function D(e){let t=e.target;t.removeEventListener(`dispose`,D),ne(t)}function O(e){let t=a.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=g.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&te(e),Object.keys(r).length===0&&g.delete(n)}a.remove(e)}function te(e){let t=a.get(e);n.deleteTexture(t.__webglTexture);let r=e.source,i=g.get(r);delete i[t.__cacheKey],c.memory.textures--}function ne(e){let t=a.get(e);if(e.depthTexture&&(e.depthTexture.dispose(),a.remove(e.depthTexture)),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let r=0;r<t.__webglFramebuffer[e].length;r++)n.deleteFramebuffer(t.__webglFramebuffer[e][r]);else n.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&n.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)n.deleteFramebuffer(t.__webglFramebuffer[e]);else n.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&n.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&n.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&n.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&n.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=a.get(r[e]);t.__webglTexture&&(n.deleteTexture(t.__webglTexture),c.memory.textures--),a.remove(r[e])}a.remove(e)}let k=0;function A(){k=0}function j(){return k}function ie(e){k=e}function ae(){let e=k;return e>=o.maxTextures&&Ye(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+o.maxTextures),k+=1,e}function oe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function se(e,t){let r=a.get(e);if(e.isVideoTexture&&je(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&r.__version!==e.version){let n=e.image;if(n===null)Ye(`WebGLRenderer: Texture marked for update but no image data found.`);else if(n.complete===!1)Ye(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(r,e,t);return}}else e.isExternalTexture&&(r.__webglTexture=e.sourceTexture?e.sourceTexture:null);i.bindTexture(n.TEXTURE_2D,r.__webglTexture,n.TEXTURE0+t)}function ce(e,t){let r=a.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&r.__version!==e.version){ge(r,e,t);return}e.isExternalTexture&&(r.__webglTexture=e.sourceTexture?e.sourceTexture:null),i.bindTexture(n.TEXTURE_2D_ARRAY,r.__webglTexture,n.TEXTURE0+t)}function M(e,t){let r=a.get(e);if(e.isRenderTargetTexture===!1&&e.version>0&&r.__version!==e.version){ge(r,e,t);return}i.bindTexture(n.TEXTURE_3D,r.__webglTexture,n.TEXTURE0+t)}function le(e,t){let r=a.get(e);if(e.isCubeDepthTexture!==!0&&e.version>0&&r.__version!==e.version){_e(r,e,t);return}i.bindTexture(n.TEXTURE_CUBE_MAP,r.__webglTexture,n.TEXTURE0+t)}let N={[De]:n.REPEAT,[He]:n.CLAMP_TO_EDGE,[Ue]:n.MIRRORED_REPEAT},ue={[R]:n.NEAREST,[be]:n.NEAREST_MIPMAP_NEAREST,[Fe]:n.NEAREST_MIPMAP_LINEAR,[re]:n.LINEAR,[Ae]:n.LINEAR_MIPMAP_NEAREST,[e]:n.LINEAR_MIPMAP_LINEAR},de={512:n.NEVER,519:n.ALWAYS,513:n.LESS,515:n.LEQUAL,514:n.EQUAL,518:n.GEQUAL,516:n.GREATER,517:n.NOTEQUAL};function fe(e,t){if(t.type===1015&&r.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&Ye(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),n.texParameteri(e,n.TEXTURE_WRAP_S,N[t.wrapS]),n.texParameteri(e,n.TEXTURE_WRAP_T,N[t.wrapT]),(e===n.TEXTURE_3D||e===n.TEXTURE_2D_ARRAY)&&n.texParameteri(e,n.TEXTURE_WRAP_R,N[t.wrapR]),n.texParameteri(e,n.TEXTURE_MAG_FILTER,ue[t.magFilter]),n.texParameteri(e,n.TEXTURE_MIN_FILTER,ue[t.minFilter]),t.compareFunction&&(n.texParameteri(e,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(e,n.TEXTURE_COMPARE_FUNC,de[t.compareFunction])),r.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&r.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||a.get(t).__currentAnisotropy){let i=r.get(`EXT_texture_filter_anisotropic`);n.texParameterf(e,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,o.getMaxAnisotropy())),a.get(t).__currentAnisotropy=t.anisotropy}}}function pe(e,t){let r=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,E));let i=t.source,a=g.get(i);a===void 0&&(a={},g.set(i,a));let o=oe(t);if(o!==e.__cacheKey){a[o]===void 0&&(a[o]={texture:n.createTexture(),usedTimes:0},c.memory.textures++,r=!0),a[o].usedTimes++;let i=a[e.__cacheKey];i!==void 0&&(a[e.__cacheKey].usedTimes--,i.usedTimes===0&&te(t)),e.__cacheKey=o,e.__webglTexture=a[o].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(e,t,r,a){let o=e.updateRanges;if(o.length===0)i.texSubImage2D(n.TEXTURE_2D,0,0,0,t.width,t.height,r,a,t.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let n=o[s],r=o[e],i=n.start+n.count,a=me(r.start,t.width,4),c=me(n.start,t.width,4);r.start<=i+1&&a===c&&me(r.start+r.count-1,t.width,4)===a?n.count=Math.max(n.count,r.start+r.count-n.start):(++s,o[s]=r)}o.length=s+1;let c=i.getParameter(n.UNPACK_ROW_LENGTH),l=i.getParameter(n.UNPACK_SKIP_PIXELS),u=i.getParameter(n.UNPACK_SKIP_ROWS);i.pixelStorei(n.UNPACK_ROW_LENGTH,t.width);for(let e=0,s=o.length;e<s;e++){let s=o[e],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%t.width,d=Math.floor(c/t.width),f=l;i.pixelStorei(n.UNPACK_SKIP_PIXELS,u),i.pixelStorei(n.UNPACK_SKIP_ROWS,d),i.texSubImage2D(n.TEXTURE_2D,0,u,d,f,1,r,a,t.data)}e.clearUpdateRanges(),i.pixelStorei(n.UNPACK_ROW_LENGTH,c),i.pixelStorei(n.UNPACK_SKIP_PIXELS,l),i.pixelStorei(n.UNPACK_SKIP_ROWS,u)}}function ge(e,t,r){let c=n.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(c=n.TEXTURE_2D_ARRAY),t.isData3DTexture&&(c=n.TEXTURE_3D);let l=pe(e,t),u=t.source;i.bindTexture(c,e.__webglTexture,n.TEXTURE0+r);let d=a.get(u);if(u.version!==d.__version||l===!0){if(i.activeTexture(n.TEXTURE0+r),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Pe.getPrimaries(Pe.workingColorSpace),r=t.colorSpace===``?null:Pe.getPrimaries(t.colorSpace),a=t.colorSpace===``||e===r?n.NONE:n.BROWSER_DEFAULT_WEBGL;i.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,t.flipY),i.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),i.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}i.pixelStorei(n.UNPACK_ALIGNMENT,t.unpackAlignment);let e=y(t.image,!1,o.maxTextureSize);e=Me(t,e);let a=s.convert(t.format,t.colorSpace),f=s.convert(t.type),m=C(t.internalFormat,a,f,t.normalized,t.colorSpace,t.isVideoTexture);fe(c,t);let h,g=t.mipmaps,_=t.isVideoTexture!==!0,v=d.__version===void 0||l===!0,S=u.dataReady,E=T(t,e);if(t.isDepthTexture)m=w(t.format===ee,t.type),v&&(_?i.texStorage2D(n.TEXTURE_2D,1,m,e.width,e.height):i.texImage2D(n.TEXTURE_2D,0,m,e.width,e.height,0,a,f,null));else if(t.isDataTexture){if(g.length>0){_&&v&&i.texStorage2D(n.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let e=0,t=g.length;e<t;e++)h=g[e],_?S&&i.texSubImage2D(n.TEXTURE_2D,e,0,0,h.width,h.height,a,f,h.data):i.texImage2D(n.TEXTURE_2D,e,m,h.width,h.height,0,a,f,h.data);t.generateMipmaps=!1}else _?(v&&i.texStorage2D(n.TEXTURE_2D,E,m,e.width,e.height),S&&he(t,e,a,f)):i.texImage2D(n.TEXTURE_2D,0,m,e.width,e.height,0,a,f,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){_&&v&&i.texStorage3D(n.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,e.depth);for(let r=0,o=g.length;r<o;r++)if(h=g[r],t.format!==1023){if(a!==null){if(_){if(S){if(t.layerUpdates.size>0){let e=ct(h.width,h.height,t.format,t.type);for(let o of t.layerUpdates){let t=h.data.subarray(o*e/h.data.BYTES_PER_ELEMENT,(o+1)*e/h.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,r,0,0,o,h.width,h.height,1,a,t)}}else i.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,r,0,0,0,h.width,h.height,e.depth,a,h.data)}}else i.compressedTexImage3D(n.TEXTURE_2D_ARRAY,r,m,h.width,h.height,e.depth,0,h.data,0,0)}else Ye(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?S&&i.texSubImage3D(n.TEXTURE_2D_ARRAY,r,0,0,0,h.width,h.height,e.depth,a,f,h.data):i.texImage3D(n.TEXTURE_2D_ARRAY,r,m,h.width,h.height,e.depth,0,a,f,h.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{_&&v&&i.texStorage2D(n.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let e=0,r=g.length;e<r;e++)h=g[e],t.format===1023?_?S&&i.texSubImage2D(n.TEXTURE_2D,e,0,0,h.width,h.height,a,f,h.data):i.texImage2D(n.TEXTURE_2D,e,m,h.width,h.height,0,a,f,h.data):a===null?Ye(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?S&&i.compressedTexSubImage2D(n.TEXTURE_2D,e,0,0,h.width,h.height,a,h.data):i.compressedTexImage2D(n.TEXTURE_2D,e,m,h.width,h.height,0,h.data)}}else if(t.isDataArrayTexture){if(_){if(v&&i.texStorage3D(n.TEXTURE_2D_ARRAY,E,m,e.width,e.height,e.depth),S){if(t.layerUpdates.size>0){let r=ct(e.width,e.height,t.format,t.type);for(let o of t.layerUpdates){let t=e.data.subarray(o*r/e.data.BYTES_PER_ELEMENT,(o+1)*r/e.data.BYTES_PER_ELEMENT);i.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,o,e.width,e.height,1,a,f,t)}t.clearLayerUpdates()}else i.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,a,f,e.data)}}else i.texImage3D(n.TEXTURE_2D_ARRAY,0,m,e.width,e.height,e.depth,0,a,f,e.data)}else if(t.isData3DTexture)_?(v&&i.texStorage3D(n.TEXTURE_3D,E,m,e.width,e.height,e.depth),S&&i.texSubImage3D(n.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,a,f,e.data)):i.texImage3D(n.TEXTURE_3D,0,m,e.width,e.height,e.depth,0,a,f,e.data);else if(t.isFramebufferTexture){if(v){if(_)i.texStorage2D(n.TEXTURE_2D,E,m,e.width,e.height);else{let t=e.width,r=e.height;for(let e=0;e<E;e++)i.texImage2D(n.TEXTURE_2D,e,m,t,r,0,a,f,null),t>>=1,r>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in n){let r=n.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),e.parentNode!==r){r.appendChild(e),p.add(t),r.onpaint=e=>{let t=e.changedElements;for(let e of p)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,e);else{let t=n.RGBA,r=n.RGBA,i=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,t,r,i,e)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let e=Ne(g[0]);i.texStorage2D(n.TEXTURE_2D,E,m,e.width,e.height)}for(let e=0,t=g.length;e<t;e++)h=g[e],_?S&&i.texSubImage2D(n.TEXTURE_2D,e,0,0,a,f,h):i.texImage2D(n.TEXTURE_2D,e,m,a,f,h);t.generateMipmaps=!1}else if(_){if(v){let t=Ne(e);i.texStorage2D(n.TEXTURE_2D,E,m,t.width,t.height)}S&&i.texSubImage2D(n.TEXTURE_2D,0,0,0,a,f,e)}else i.texImage2D(n.TEXTURE_2D,0,m,a,f,e);b(t)&&x(c),d.__version=u.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function _e(e,t,r){if(t.image.length!==6)return;let c=pe(e,t),l=t.source;i.bindTexture(n.TEXTURE_CUBE_MAP,e.__webglTexture,n.TEXTURE0+r);let u=a.get(l);if(l.version!==u.__version||c===!0){i.activeTexture(n.TEXTURE0+r);let e=Pe.getPrimaries(Pe.workingColorSpace),a=t.colorSpace===``?null:Pe.getPrimaries(t.colorSpace),d=t.colorSpace===``||e===a?n.NONE:n.BROWSER_DEFAULT_WEBGL;i.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,t.flipY),i.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),i.pixelStorei(n.UNPACK_ALIGNMENT,t.unpackAlignment),i.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=t.isCompressedTexture||t.image[0].isCompressedTexture,p=t.image[0]&&t.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=y(t.image[e],!0,o.maxCubemapSize):m[e]=p?t.image[e].image:t.image[e],m[e]=Me(t,m[e]);let h=m[0],g=s.convert(t.format,t.colorSpace),_=s.convert(t.type),v=C(t.internalFormat,g,_,t.normalized,t.colorSpace),S=t.isVideoTexture!==!0,w=u.__version===void 0||c===!0,E=l.dataReady,D=T(t,h);fe(n.TEXTURE_CUBE_MAP,t);let O;if(f){S&&w&&i.texStorage2D(n.TEXTURE_CUBE_MAP,D,v,h.width,h.height);for(let e=0;e<6;e++){O=m[e].mipmaps;for(let r=0;r<O.length;r++){let a=O[r];t.format===1023?S?E&&i.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,r,0,0,a.width,a.height,g,_,a.data):i.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,r,v,a.width,a.height,0,g,_,a.data):g===null?Ye(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):S?E&&i.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,r,0,0,a.width,a.height,g,a.data):i.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,r,v,a.width,a.height,0,a.data)}}}else{if(O=t.mipmaps,S&&w){O.length>0&&D++;let e=Ne(m[0]);i.texStorage2D(n.TEXTURE_CUBE_MAP,D,v,e.width,e.height)}for(let e=0;e<6;e++)if(p){S?E&&i.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,m[e].width,m[e].height,g,_,m[e].data):i.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,m[e].width,m[e].height,0,g,_,m[e].data);for(let t=0;t<O.length;t++){let r=O[t].image[e].image;S?E&&i.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,r.width,r.height,g,_,r.data):i.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,r.width,r.height,0,g,_,r.data)}}else{S?E&&i.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,m[e]):i.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,m[e]);for(let t=0;t<O.length;t++){let r=O[t];S?E&&i.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,r.image[e]):i.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,r.image[e])}}}b(t)&&x(n.TEXTURE_CUBE_MAP),u.__version=l.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ve(e,t,r,o,c,u){let d=s.convert(r.format,r.colorSpace),f=s.convert(r.type),p=C(r.internalFormat,d,f,r.normalized,r.colorSpace),m=a.get(t),h=a.get(r);if(h.__renderTarget=t,!m.__hasExternalTextures){let e=Math.max(1,t.width>>u),r=Math.max(1,t.height>>u);c===n.TEXTURE_3D||c===n.TEXTURE_2D_ARRAY?i.texImage3D(c,u,p,e,r,t.depth,0,d,f,null):i.texImage2D(c,u,p,e,r,0,d,f,null)}i.bindFramebuffer(n.FRAMEBUFFER,e),Oe(t)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,o,c,h.__webglTexture,0,I(t)):(c===n.TEXTURE_2D||c>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,o,c,h.__webglTexture,u),i.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(e,t,r){if(n.bindRenderbuffer(n.RENDERBUFFER,e),t.depthBuffer){let i=t.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=w(t.stencilBuffer,a),s=t.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Oe(t)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,I(t),o,t.width,t.height):r?n.renderbufferStorageMultisample(n.RENDERBUFFER,I(t),o,t.width,t.height):n.renderbufferStorage(n.RENDERBUFFER,o,t.width,t.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,s,n.RENDERBUFFER,e)}else{let e=t.textures;for(let i=0;i<e.length;i++){let a=e[i],o=s.convert(a.format,a.colorSpace),c=s.convert(a.type),u=C(a.internalFormat,o,c,a.normalized,a.colorSpace);Oe(t)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,I(t),u,t.width,t.height):r?n.renderbufferStorageMultisample(n.RENDERBUFFER,I(t),u,t.width,t.height):n.renderbufferStorage(n.RENDERBUFFER,u,t.width,t.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xe(e,t,r){let o=t.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(n.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=a.get(t.depthTexture);if(c.__renderTarget=t,(!c.__webglTexture||t.depthTexture.image.width!==t.width||t.depthTexture.image.height!==t.height)&&(t.depthTexture.image.width=t.width,t.depthTexture.image.height=t.height,t.depthTexture.needsUpdate=!0),o){if(c.__webglInit===void 0&&(c.__webglInit=!0,t.depthTexture.addEventListener(`dispose`,E)),c.__webglTexture===void 0){c.__webglTexture=n.createTexture(),i.bindTexture(n.TEXTURE_CUBE_MAP,c.__webglTexture),fe(n.TEXTURE_CUBE_MAP,t.depthTexture);let e=s.convert(t.depthTexture.format),r=s.convert(t.depthTexture.type),a;t.depthTexture.format===1026?a=n.DEPTH_COMPONENT24:t.depthTexture.format===1027&&(a=n.DEPTH24_STENCIL8);for(let i=0;i<6;i++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+i,0,a,t.width,t.height,0,e,r,null)}}else se(t.depthTexture,0);let u=c.__webglTexture,d=I(t),f=o?n.TEXTURE_CUBE_MAP_POSITIVE_X+r:n.TEXTURE_2D,p=t.depthTexture.format===1027?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)Oe(t)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,p,f,u,0,d):n.framebufferTexture2D(n.FRAMEBUFFER,p,f,u,0);else if(t.depthTexture.format===1027)Oe(t)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,p,f,u,0,d):n.framebufferTexture2D(n.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(e){let t=a.get(e),r=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(r)for(let n=0;n<6;n++)xe(t.__webglFramebuffer[n],e,n);else{let n=e.texture.mipmaps;n&&n.length>0?xe(t.__webglFramebuffer[0],e,0):xe(t.__webglFramebuffer,e,0)}}else if(r){t.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(i.bindFramebuffer(n.FRAMEBUFFER,t.__webglFramebuffer[r]),t.__webglDepthbuffer[r]===void 0)t.__webglDepthbuffer[r]=n.createRenderbuffer(),ye(t.__webglDepthbuffer[r],e,!1);else{let i=e.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,a=t.__webglDepthbuffer[r];n.bindRenderbuffer(n.RENDERBUFFER,a),n.framebufferRenderbuffer(n.FRAMEBUFFER,i,n.RENDERBUFFER,a)}}else{let r=e.texture.mipmaps;if(r&&r.length>0?i.bindFramebuffer(n.FRAMEBUFFER,t.__webglFramebuffer[0]):i.bindFramebuffer(n.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=n.createRenderbuffer(),ye(t.__webglDepthbuffer,e,!1);else{let r=e.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,i),n.framebufferRenderbuffer(n.FRAMEBUFFER,r,n.RENDERBUFFER,i)}}i.bindFramebuffer(n.FRAMEBUFFER,null)}function P(e,t,r){let i=a.get(e);t!==void 0&&ve(i.__webglFramebuffer,e,e.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),r!==void 0&&Se(e)}function Ce(e){let t=e.texture,r=a.get(e),o=a.get(t);e.addEventListener(`dispose`,D);let l=e.textures,u=e.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(o.__webglTexture===void 0&&(o.__webglTexture=n.createTexture()),o.__version=t.version,c.memory.textures++),u){r.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps&&t.mipmaps.length>0){r.__webglFramebuffer[e]=[];for(let i=0;i<t.mipmaps.length;i++)r.__webglFramebuffer[e][i]=n.createFramebuffer()}else r.__webglFramebuffer[e]=n.createFramebuffer()}else{if(t.mipmaps&&t.mipmaps.length>0){r.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)r.__webglFramebuffer[e]=n.createFramebuffer()}else r.__webglFramebuffer=n.createFramebuffer();if(d)for(let e=0,t=l.length;e<t;e++){let t=a.get(l[e]);t.__webglTexture===void 0&&(t.__webglTexture=n.createTexture(),c.memory.textures++)}if(e.samples>0&&Oe(e)===!1){r.__webglMultisampledFramebuffer=n.createFramebuffer(),r.__webglColorRenderbuffer=[],i.bindFramebuffer(n.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let t=0;t<l.length;t++){let i=l[t];r.__webglColorRenderbuffer[t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,r.__webglColorRenderbuffer[t]);let a=s.convert(i.format,i.colorSpace),o=s.convert(i.type),c=C(i.internalFormat,a,o,i.normalized,i.colorSpace,e.isXRRenderTarget===!0),u=I(e);n.renderbufferStorageMultisample(n.RENDERBUFFER,u,c,e.width,e.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+t,n.RENDERBUFFER,r.__webglColorRenderbuffer[t])}n.bindRenderbuffer(n.RENDERBUFFER,null),e.depthBuffer&&(r.__webglDepthRenderbuffer=n.createRenderbuffer(),ye(r.__webglDepthRenderbuffer,e,!0)),i.bindFramebuffer(n.FRAMEBUFFER,null)}}if(u){i.bindTexture(n.TEXTURE_CUBE_MAP,o.__webglTexture),fe(n.TEXTURE_CUBE_MAP,t);for(let i=0;i<6;i++)if(t.mipmaps&&t.mipmaps.length>0)for(let a=0;a<t.mipmaps.length;a++)ve(r.__webglFramebuffer[i][a],e,t,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else ve(r.__webglFramebuffer[i],e,t,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);b(t)&&x(n.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(d){for(let t=0,o=l.length;t<o;t++){let o=l[t],s=a.get(o),c=n.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(c=e.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),i.bindTexture(c,s.__webglTexture),fe(c,o),ve(r.__webglFramebuffer,e,o,n.COLOR_ATTACHMENT0+t,c,0),b(o)&&x(c)}i.unbindTexture()}else{let a=n.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(a=e.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),i.bindTexture(a,o.__webglTexture),fe(a,t),t.mipmaps&&t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)ve(r.__webglFramebuffer[i],e,t,n.COLOR_ATTACHMENT0,a,i);else ve(r.__webglFramebuffer,e,t,n.COLOR_ATTACHMENT0,a,0);b(t)&&x(a),i.unbindTexture()}e.depthBuffer&&Se(e)}function we(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(b(r)){let t=S(e),n=a.get(r).__webglTexture;i.bindTexture(t,n),x(t),i.unbindTexture()}}}let Te=[],F=[];function Ee(e){if(e.samples>0){if(Oe(e)===!1){let t=e.textures,r=e.width,o=e.height,s=n.COLOR_BUFFER_BIT,c=e.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,l=a.get(e),d=t.length>1;if(d)for(let e=0;e<t.length;e++)i.bindFramebuffer(n.FRAMEBUFFER,l.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+e,n.RENDERBUFFER,null),i.bindFramebuffer(n.FRAMEBUFFER,l.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+e,n.TEXTURE_2D,null,0);i.bindFramebuffer(n.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer);let f=e.texture.mipmaps;f&&f.length>0?i.bindFramebuffer(n.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):i.bindFramebuffer(n.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let i=0;i<t.length;i++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(s|=n.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(s|=n.STENCIL_BUFFER_BIT)),d){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,l.__webglColorRenderbuffer[i]);let e=a.get(t[i]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,e,0)}n.blitFramebuffer(0,0,r,o,0,0,r,o,s,n.NEAREST),u===!0&&(Te.length=0,F.length=0,Te.push(n.COLOR_ATTACHMENT0+i),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&(Te.push(c),F.push(c),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Te))}if(i.bindFramebuffer(n.READ_FRAMEBUFFER,null),i.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),d)for(let e=0;e<t.length;e++){i.bindFramebuffer(n.FRAMEBUFFER,l.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+e,n.RENDERBUFFER,l.__webglColorRenderbuffer[e]);let r=a.get(t[e]).__webglTexture;i.bindFramebuffer(n.FRAMEBUFFER,l.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+e,n.TEXTURE_2D,r,0)}i.bindFramebuffer(n.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&u){let t=e.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[t])}}}function I(e){return Math.min(o.maxSamples,e.samples)}function Oe(e){let t=a.get(e);return e.samples>0&&r.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function je(e){let t=c.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}function Me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Pe.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Ye(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ke(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ne(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=ae,this.resetTextureUnits=A,this.getTextureUnits=j,this.setTextureUnits=ie,this.setTexture2D=se,this.setTexture2DArray=ce,this.setTexture3D=M,this.setTextureCube=le,this.rebindTextures=P,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Oe,this.isReversedDepthBuffer=function(){return i.buffers.depth.getReversed()}}function ji(e,t){function n(n,r=``){let i,a=Pe.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Mi=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ni=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Pi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ne(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yt({vertexShader:Mi,fragmentShader:Ni,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new U(new oe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fi=class extends D{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,l=null,u=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new Pi,v={},y=t.getContextAttributes(),b=null,x=null,C=[],T=[],E=new h,D=null,O=null,te=new Te;te.viewport=new et;let k=new Te;k.viewport=new et;let re=[te,k],A=new qe,j=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new me,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new me,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new me,C[e]=t),t.getHandSpace()};function ae(e){let t=T.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function oe(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,oe),r.removeEventListener(`inputsourceschange`,se);for(let e=0;e<C.length;e++){let t=T[e];t!==null&&(T[e]=null,C[e].disconnect(t))}j=null,ie=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),p=null,f=null,d=null,r=null,x=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(E.width,E.height,!1),O!==null){let e=O.camera;e.fov=O.fov,e.zoom=O.zoom,e.updateProjectionMatrix(),O=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Ye(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Ye(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,oe),r.addEventListener(`inputsourceschange`,se),y.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(E),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?ee:c,a=y.stencil?Tt:ue);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new ge(f.textureWidth,f.textureHeight,{format:ze,type:w,depthTexture:new Re(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new ge(p.framebufferWidth,p.framebufferHeight,{format:ze,type:w,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),l=null,a=await r.requestReferenceSpace(o),_e.setContext(r),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function se(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=T.indexOf(n);r>=0&&(T[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=T.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=T.length){T.push(n),r=e;break}else if(T[e]===null){T[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let M=new S,le=new S;function N(e,t,n){M.setFromMatrixPosition(t.matrixWorld),le.setFromMatrixPosition(n.matrixWorld);let r=M.distanceTo(le),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function de(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=k.near=te.near=t,A.far=k.far=te.far=n,(j!==A.near||ie!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),j=A.near,ie=A.far),A.layers.mask=e.layers.mask|6,te.layers.mask=A.layers.mask&-5,k.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;de(A,i);for(let e=0;e<a.length;e++)de(a[e],i);a.length===2?N(A,te,k):A.projectionMatrix.copy(te.projectionMatrix),O===null&&e.isPerspectiveCamera&&(O={camera:e,fov:e.fov,zoom:e.zoom}),fe(e,A,i)};function fe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ce*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let pe=null;function he(t,i){if(u=i.getViewerPose(l||a),m=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=re[n];o===void 0&&(o=new Te,o.layers.enable(n),o.viewport=new et,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ne,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=T[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,l||a)}pe&&pe(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let _e=new Et;_e.setAnimationLoop(he),this.setAnimationLoop=function(e){pe=e},this.dispose=function(){}}},Ii=new Xe,Li=new P;Li.set(-1,0,0,0,1,0,0,0,1);function Ri(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ge(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ii.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Li),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function zi(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return ke(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?Ye(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):Ye(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var Bi=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function Hi(){return Vi===null&&(Vi=new gt(Bi,16,16,Je,g),Vi.name=`DFG_LUT`,Vi.minFilter=re,Vi.magFilter=re,Vi.wrapS=He,Vi.wrapT=He,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var Ui=class{constructor(t={}){let{canvas:n=A(),context:r=null,depth:a=!0,stencil:o=!1,alpha:s=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:m=w}=t;this.isWebGLRenderer=!0;let h;if(r!==null){if(typeof WebGLRenderingContext<`u`&&r instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=r.getContextAttributes().alpha}else h=s;let v=m,y=new Set([i,at,dt]),b=new Set([w,ue,fe,Tt,_,le]),C=new Uint32Array(4),T=new Int32Array(4),E=new S,D=null,O=null,ee=[],te=[],ne=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,re=!1,j=null,ie=null,ae=null,oe=null;this._outputColorSpace=mt;let se=0,ce=0,M=null,N=-1,de=null,pe=new et,me=new et,he=null,_e=new L(0),ve=0,ye=n.width,be=n.height,xe=1,P=null,Ce=null,we=new et(0,0,ye,be),Te=new et(0,0,ye,be),F=!1,Ee=new wt,I=!1,De=!1,Oe=new Xe,Ae=new S,je=new et,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function Fe(){return M===null?xe:1}let R=r;function Ie(e,t){return n.getContext(e,t)}let z,Le,B,Re,V,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ze,Qe,H,$e,tt,rt,it,ot;try{let e={alpha:!0,depth:a,stencil:o,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in n&&n.setAttribute(`data-engine`,`three.js r186`),n.addEventListener(`webglcontextlost`,ct,!1),n.addEventListener(`webglcontextrestored`,lt,!1),n.addEventListener(`webglcontextcreationerror`,ut,!1),R===null){let t=`webgl2`;if(R=Ie(t,e),R===null)throw Ie(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}U()}catch(e){throw n.removeEventListener(`webglcontextlost`,ct,!1),n.removeEventListener(`webglcontextrestored`,lt,!1),n.removeEventListener(`webglcontextcreationerror`,ut,!1),ke(`WebGLRenderer: `+e.message),e}function U(){z=new sn(R),z.init(),rt=new ji(R,z),Le=new Ft(R,z,t,rt),B=new ki(R,z),Le.reversedDepthBuffer&&p&&B.buffers.depth.setReversed(!0),ie=R.createFramebuffer(),ae=R.createFramebuffer(),oe=R.createFramebuffer(),Re=new un(R),V=new li,ze=new Ai(R,z,B,V,Le,rt,Re),Be=new on(k),Ve=new Dt(R),it=new Nt(R,Ve),He=new cn(R,Ve,Re,it),Ue=new fn(R,He,Ve,it,Re),H=new dn(R,Le,ze),Je=new It(V),We=new ci(k,Be,z,Le,it,Je),Ge=new Ri(k,V),Ke=new pi,qe=new bi(z),Qe=new Mt(k,Be,B,Ue,h,l),Ze=new Oi(k,Ue,Le),ot=new zi(R,Re,Le,B),$e=new Pt(R,z,Re),tt=new ln(R,z,Re),Re.programs=We.programs,k.capabilities=Le,k.extensions=z,k.properties=V,k.renderLists=Ke,k.shadowMap=Ze,k.state=B,k.info=Re}v!==1009&&(ne=new mn(v,n.width,n.height,c,a,o));let st=new Fi(k,R);this.xr=st,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=z.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=z.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(e){e!==void 0&&(xe=e,this.setSize(ye,be,!1))},this.getSize=function(e){return e.set(ye,be)},this.setSize=function(e,t,r=!0){if(st.isPresenting){Ye(`WebGLRenderer: Can't change size while VR device is presenting.`);return}ye=e,be=t,n.width=Math.floor(e*xe),n.height=Math.floor(t*xe),r===!0&&(n.style.width=e+`px`,n.style.height=t+`px`),ne!==null&&ne.setSize(n.width,n.height),this.setViewport(0,0,e,t)},this.getDrawingBufferSize=function(e){return e.set(ye*xe,be*xe).floor()},this.setDrawingBufferSize=function(e,t,r){ye=e,be=t,xe=r,n.width=Math.floor(e*r),n.height=Math.floor(t*r),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(v===1009){ke(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Ye(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(we)},this.setViewport=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),B.viewport(pe.copy(we).multiplyScalar(xe).round())},this.getScissor=function(e){return e.copy(Te)},this.setScissor=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),B.scissor(me.copy(Te).multiplyScalar(xe).round())},this.getScissorTest=function(){return F},this.setScissorTest=function(e){B.setScissorTest(F=e)},this.setOpaqueSort=function(e){P=e},this.setTransparentSort=function(e){Ce=e},this.getClearColor=function(e){return e.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=y.has(t)}if(e){let e=M.texture.type,t=b.has(e),n=Qe.getClearColor(),r=Qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(C[0]=i,C[1]=a,C[2]=o,C[3]=r,R.clearBufferuiv(R.COLOR,0,C)):(T[0]=i,T[1]=a,T[2]=o,T[3]=r,R.clearBufferiv(R.COLOR,0,T))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),j=e},this.dispose=function(){n.removeEventListener(`webglcontextlost`,ct,!1),n.removeEventListener(`webglcontextrestored`,lt,!1),n.removeEventListener(`webglcontextcreationerror`,ut,!1),Qe.dispose(),Ke.dispose(),qe.dispose(),V.dispose(),Be.dispose(),Ue.dispose(),it.dispose(),ot.dispose(),We.dispose(),st.dispose(),st.removeEventListener(`sessionstart`,yt),st.removeEventListener(`sessionend`,bt),xt.stop()};function ct(e){e.preventDefault(),nt(`WebGLRenderer: Context Lost.`),re=!0}function lt(){nt(`WebGLRenderer: Context Restored.`),re=!1;let e=Re.autoReset,t=Ze.enabled,n=Ze.autoUpdate,r=Ze.needsUpdate,i=Ze.type;U(),Re.autoReset=e,Ze.enabled=t,Ze.autoUpdate=n,Ze.needsUpdate=r,Ze.type=i}function ut(e){ke(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ft(e){let t=e.target;t.removeEventListener(`dispose`,ft),pt(t)}function pt(e){ht(e),V.remove(e)}function ht(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){We.releaseProgram(e)}),e.isShaderMaterial&&We.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Rt(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=He.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;it.setup(i,r,s,n,c);let h,g=$e;if(c!==null&&(h=Ve.get(c),g=tt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*Fe()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*Fe()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(z.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ve.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gt(e,t,n,r){j!==null&&e.isNodeMaterial&&j.setObject(r,e),I===!0&&Je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,kt(e,t,r),e.side=0,e.needsUpdate=!0,kt(e,t,r),e.side=2):kt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),j!==null&&j.renderStart(e,t,n),O=qe.get(n),O.init(t),te.push(O),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(O.pushLight(e),e.castShadow&&O.pushShadow(e))}),O.setupLights(),j!==null&&j.updateLights(O.state.lightsArray),De=this.localClippingEnabled,I=Je.init(this.clippingPlanes,De),I===!0&&Je.setGlobalState(this.clippingPlanes,t),j!==null&&Ze.render(O.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gt(o,n,t,e),r.add(o)}else gt(i,n,t,e),r.add(i)}}),O=te.pop(),j!==null&&j.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}z.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _t=null;function vt(e){_t&&_t(e)}function yt(){xt.stop()}function bt(){xt.start()}let xt=new Et;xt.setAnimationLoop(vt),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){_t=e,st.setAnimationLoop(e),e===null?xt.stop():xt.start()},st.addEventListener(`sessionstart`,yt),st.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ke(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;j!==null&&j.renderStart(e,t);let n=st.enabled===!0&&st.isPresenting===!0,r=ne!==null&&(M===null||n)&&ne.begin(k,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(t),t=st.getCamera()),e.isScene===!0&&e.onBeforeRender(k,e,t,M),O=qe.get(e,te.length),O.init(t),O.state.textureUnits=ze.getTextureUnits(),te.push(O),Oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Ee.setFromProjectionMatrix(Oe,x,t.reversedDepth),De=this.localClippingEnabled,I=Je.init(this.clippingPlanes,De),D=Ke.get(e,ee.length),D.init(),ee.push(D),st.enabled===!0&&st.isPresenting===!0){let e=k.xr.getDepthSensingMesh();e!==null&&St(e,t,-1/0,k.sortObjects)}St(e,t,0,k.sortObjects),D.finish(),j!==null&&j.updateLights(O.state.lightsArray),k.sortObjects===!0&&D.sort(P,Ce),Ne=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,Ne&&Qe.addToRenderList(D,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),I===!0&&Je.beginShadows();let i=O.state.shadowsArray;if(Ze.render(i,e,t),I===!0&&Je.endShadows(),(r&&ne.hasRenderPass())===!1){let n=D.opaque,r=D.transmissive;if(O.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];W(n,r,e,a)}Ne&&Qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ct(D,e,n,n.viewport)}}else r.length>0&&W(n,r,e,t),Ne&&Qe.render(e),Ct(D,e,t)}M!==null&&ce===0&&(ze.updateMultisampleRenderTarget(M),ze.updateRenderTargetMipmap(M)),r&&ne.end(k),e.isScene===!0&&e.onAfterRender(k,e,t),it.resetDefaultState(),N=-1,de=null,te.pop(),te.length>0?(O=te[te.length-1],ze.setTextureUnits(O.state.textureUnits),I===!0&&Je.setGlobalState(k.clippingPlanes,O.state.camera)):O=null,ee.pop(),D=ee.length>0?ee[ee.length-1]:null,j!==null&&j.renderEnd()};function St(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)O.pushLightProbeGrid(e);else if(e.isLight)O.pushLight(e),e.castShadow&&O.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(Ee)){r&&je.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Oe);let i=Ue.update(e),a=e.material;a.visible&&D.push(e,i,a,n,je.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(Ee))){let i=Ue.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),je.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),je.copy(e.boundingSphere.center)),je.applyMatrix4(e.matrixWorld).applyMatrix4(Oe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&D.push(e,i,c,n,je.z,s,t)}}else a.visible&&D.push(e,i,a,n,je.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)St(i[e],t,n,r)}function Ct(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;O.setupLightsView(n),I===!0&&Je.setGlobalState(k.clippingPlanes,n),r&&B.viewport(pe.copy(r)),i.length>0&&G(i,t,n),a.length>0&&G(a,t,n),o.length>0&&G(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function W(t,n,r,i){if((r.isScene===!0?r.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[i.id]===void 0){let t=z.has(`EXT_color_buffer_half_float`)||z.has(`EXT_color_buffer_float`);O.state.transmissionRenderTarget[i.id]=new ge(1,1,{generateMipmaps:!0,type:t?g:w,minFilter:e,samples:Math.max(4,Le.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pe.workingColorSpace})}let a=O.state.transmissionRenderTarget[i.id],s=i.viewport||pe;a.setSize(s.z*k.transmissionResolutionScale,s.w*k.transmissionResolutionScale);let c=k.getRenderTarget(),l=k.getActiveCubeFace(),u=k.getActiveMipmapLevel();k.setRenderTarget(a),k.getClearColor(_e),ve=k.getClearAlpha(),ve<1&&k.setClearColor(16777215,.5),k.clear(),Ne&&Qe.render(r);let d=k.toneMapping;k.toneMapping=0;let f=i.viewport;if(i.viewport!==void 0&&(i.viewport=void 0),O.setupLightsView(i),I===!0&&Je.setGlobalState(k.clippingPlanes,i),G(t,r,i),ze.updateMultisampleRenderTarget(a),ze.updateRenderTargetMipmap(a),z.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let t=0,a=n.length;t<a;t++){let{object:a,geometry:o,material:s,group:c}=n[t];if(s.side===2&&a.layers.test(i.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ot(a,r,i,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(ze.updateMultisampleRenderTarget(a),ze.updateRenderTargetMipmap(a))}k.setRenderTarget(c,l,u),k.setClearColor(_e,ve),f!==void 0&&(i.viewport=f),k.toneMapping=d}function G(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ot(o,t,n,s,l,c)}}function Ot(e,t,n,r,i,a){j!==null&&i.isNodeMaterial&&j.setObject(e,i),e.onBeforeRender(k,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(k,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=2):k.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(k,t,n,r,i,a)}function kt(e,t,n){t.isScene!==!0&&(t=Me);let r=V.get(e),i=O.state.lights,a=O.state.shadowsArray,o=i.state.version,s=We.getParameters(e,i.state,a,t,n,O.state.lightProbeGridArray),c=We.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Be.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ft),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return jt(e,s),d}else s.uniforms=We.getUniforms(e),j!==null&&e.isNodeMaterial&&j.build(e,n,s),e.onBeforeCompile(s,k),d=We.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Je.uniform),jt(e,s),r.needsLights=Bt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=O.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function At(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=xr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function jt(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Lt(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];E.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(E))return n}return null}function Rt(e,t,n,r,i){t.isScene!==!0&&(t=Me),ze.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?k.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Pe.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Be.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=k.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=V.get(r),y=O.state.lights;if(I===!0&&(De===!0||e!==de)){let t=e===de&&r.id===N;Je.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Je.numPlanes||v.numIntersection!==Je.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=O.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=kt(r,t,i),j&&r.isNodeMaterial&&j.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(B.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==N&&(N=r.id,C=!0),v.needsLights){let e=Lt(O.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||de!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(R,`projectionMatrix`,e.projectionMatrix),T.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(R,Ae.setFromMatrixPosition(e.matrixWorld)),Le.logarithmicDepthBuffer&&T.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,C=!0,w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&T.setValue(R,`sunShadowMap`,y.state.sunShadowMap,ze),y.state.directionalShadowMap.length>0&&T.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,ze),y.state.spotShadowMap.length>0&&T.setValue(R,`spotShadowMap`,y.state.spotShadowMap,ze),y.state.pointShadowMap.length>0&&T.setValue(R,`pointShadowMap`,y.state.pointShadowMap,ze)),i.isSkinnedMesh){T.setOptional(R,i,`bindMatrix`),T.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(R,`boneTexture`,e.boneTexture,ze))}i.isBatchedMesh&&(T.setOptional(R,i,`batchingTexture`),T.setValue(R,`batchingTexture`,i._matricesTexture,ze),T.setOptional(R,i,`batchingIdTexture`),T.setValue(R,`batchingIdTexture`,i._indirectTexture,ze),T.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(R,`batchingColorTexture`,i._colorsTexture,ze));let D=n.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&H.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=Hi()),C){if(T.setValue(R,`toneMappingExposure`,k.toneMappingExposure),v.needsLights&&zt(E,w),a&&r.fog===!0&&Ge.refreshFogUniforms(E,a),Ge.refreshMaterialUniforms(E,r,xe,be,O.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}xr.upload(R,At(v),E,ze)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(xr.upload(R,At(v),E,ze),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(R,`center`,i.center),T.setValue(R,`modelViewMatrix`,i.modelViewMatrix),T.setValue(R,`normalMatrix`,i.normalMatrix),T.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ot.update(n,x),ot.bind(n,x)}}return x}function zt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Bt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,B.viewport(pe),B.scissor(me),B.setScissorTest(he),N=-1;return}if(o.__webglFramebuffer===void 0)ze.setupRenderTarget(e);else if(o.__hasExternalTextures)ze.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);ze.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&ze.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(we).multiplyScalar(xe).floor(),me.copy(Te).multiplyScalar(xe).floor(),he=F;if(n!==0&&(r=ie),B.bindFramebuffer(R.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(pe),B.scissor(me),B.setScissorTest(he),i){let r=V.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=V.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=V.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}N=-1};function Vt(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Le.textureFormatReadable(e.format),t.__typeReadable=Le.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ke(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){B.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=Vt(o);if(u.__formatReadable===!1){ke(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){ke(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,rt.convert(c),rt.convert(l),a)}finally{let e=M===null?null:V.get(M).__webglFramebuffer;B.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){B.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=Vt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,rt.convert(l),rt.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=M===null?null:V.get(M).__webglFramebuffer;B.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Se(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;ze.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=rt.convert(t.format),_=rt.convert(t.type),v;t.isData3DTexture?(ze.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(ze.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(ze.setTexture2D(t,0),v=R.TEXTURE_2D),B.activeTexture(R.TEXTURE0),B.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(R.UNPACK_ROW_LENGTH),b=B.getParameter(R.UNPACK_IMAGE_HEIGHT),x=B.getParameter(R.UNPACK_SKIP_PIXELS),S=B.getParameter(R.UNPACK_SKIP_ROWS),C=B.getParameter(R.UNPACK_SKIP_IMAGES);B.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(R.UNPACK_SKIP_PIXELS,l),B.pixelStorei(R.UNPACK_SKIP_ROWS,u),B.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,o,s,f,p,o,s,R.DEPTH_BUFFER_BIT,R.NEAREST);B.bindFramebuffer(R.READ_FRAMEBUFFER,null),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(R.READ_FRAMEBUFFER,ae),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,o,s,f,p,o,s,R.COLOR_BUFFER_BIT,R.NEAREST);B.bindFramebuffer(R.READ_FRAMEBUFFER,null),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(R.UNPACK_ROW_LENGTH,y),B.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(R.UNPACK_SKIP_PIXELS,x),B.pixelStorei(R.UNPACK_SKIP_ROWS,S),B.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&R.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&ze.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?ze.setTextureCube(e,0):e.isData3DTexture?ze.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?ze.setTexture2DArray(e,0):ze.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){se=0,ce=0,M=null,B.reset(),it.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return x}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pe._getUnpackColorSpace()}};function Wi(e,t,{repeat:n=!0,srgb:r=!0}={}){let i=document.createElement(`canvas`);i.width=i.height=e,t(i.getContext(`2d`),e);let a=new je(i);return n&&(a.wrapS=a.wrapT=De),r&&(a.colorSpace=mt),a.anisotropy=16,a}function Gi(e,t,n,r,i=t*t*.35){e.fillStyle=n,e.fillRect(0,0,t,t);for(let n=0;n<i;n++){let n=(Math.random()-.5)*r;e.fillStyle=n>0?`rgba(255,255,255,${n})`:`rgba(0,0,0,${-n})`,e.fillRect(Math.random()*t,Math.random()*t,1+Math.random()*1.5,1+Math.random()*1.5)}}function Ki(){return{asphalt:Wi(256,(e,t)=>Gi(e,t,`#5d5f62`,.22)),concrete:Wi(256,(e,t)=>{Gi(e,t,`#b9b5ab`,.12),e.strokeStyle=`rgba(0,0,0,0.12)`,e.lineWidth=2;for(let n=0;n<=t;n+=t/4)e.beginPath(),e.moveTo(n,0),e.lineTo(n,t),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(t,n),e.stroke()}),grass:Wi(256,(e,t)=>Gi(e,t,`#6f8f4e`,.25,t*t*.6)),ground:Wi(512,(e,t)=>{Gi(e,t,`#97948a`,.16,t*t*.5);for(let n=0;n<40;n++)e.fillStyle=`rgba(${100+Math.random()*40},${115+Math.random()*30},80,0.14)`,e.beginPath(),e.arc(Math.random()*t,Math.random()*t,10+Math.random()*40,0,Math.PI*2),e.fill()}),facade:Wi(128,(e,t)=>{Gi(e,t,`#eeeeee`,.1),e.strokeStyle=`rgba(0,0,0,0.07)`,e.lineWidth=1;for(let n=0;n<t;n+=6){e.beginPath(),e.moveTo(0,n),e.lineTo(t,n),e.stroke();for(let r=n/6%2?0:8;r<t;r+=16)e.beginPath(),e.moveTo(r,n),e.lineTo(r,n+6),e.stroke()}let n=t*.2,r=t*.6,i=t*.18,a=t*.52;e.fillStyle=`#e8e6e0`,e.fillRect(n-3,i-3,r+6,a+6);let o=e.createLinearGradient(0,i,0,i+a);o.addColorStop(0,`#3c4c5e`),o.addColorStop(1,`#223040`),e.fillStyle=o,e.fillRect(n,i,r,a),e.fillStyle=`rgba(255,255,255,0.18)`,e.fillRect(n+3,i+3,r*.35,a*.4),e.fillStyle=`#e8e6e0`,e.fillRect(n+r/2-1.5,i,3,a)}),detail:Wi(256,(e,t)=>Gi(e,t,`#a6a6a6`,.3,t*t*.7),{srgb:!1}),gothic:Wi(128,(e,t)=>{Gi(e,t,`#e4e1da`,.12),e.strokeStyle=`rgba(0,0,0,0.12)`;for(let n=0;n<t;n+=10){e.beginPath(),e.moveTo(0,n),e.lineTo(t,n),e.stroke();for(let r=n/10%2?0:12;r<t;r+=24)e.beginPath(),e.moveTo(r,n),e.lineTo(r,n+10),e.stroke()}let n=t/2,r=t*.26,i=t*.14,a=t*.8;e.fillStyle=`#26303a`,e.beginPath(),e.moveTo(n-r/2,a),e.lineTo(n-r/2,i+r*.7),e.quadraticCurveTo(n-r/2,i,n,i-4),e.quadraticCurveTo(n+r/2,i,n+r/2,i+r*.7),e.lineTo(n+r/2,a),e.closePath(),e.fill(),e.strokeStyle=`rgba(200,190,160,0.5)`,e.lineWidth=2,e.beginPath(),e.moveTo(n,i),e.lineTo(n,a),e.stroke()}),glass:Wi(64,(e,t)=>{let n=e.createLinearGradient(0,0,t,0);n.addColorStop(0,`#5f7b92`),n.addColorStop(.5,`#86a2b8`),n.addColorStop(1,`#5a7489`),e.fillStyle=n,e.fillRect(0,0,t,t),e.fillStyle=`#e8ecef`,e.fillRect(0,0,5,t),e.fillStyle=`rgba(30,40,50,0.35)`,e.fillRect(0,t-6,t,6)}),mall:Wi(128,(e,t)=>{Gi(e,t,`#efe7d6`,.08),e.fillStyle=`#3d5163`,e.fillRect(0,t*.25,t,t*.4),e.fillStyle=`rgba(255,255,255,0.2)`,e.fillRect(0,t*.27,t,t*.06),e.fillStyle=`#d9cfbc`;for(let n=0;n<t;n+=t/4)e.fillRect(n,t*.25,3,t*.4)})}}var qi=class{constructor(e,t=192){this.T=e,this.a=new e(t),this.length=0}reserve(e){if(this.length+e<=this.a.length)return;let t=this.a.length*2;for(;t<this.length+e;)t*=2;let n=new this.T(t);n.set(this.a.subarray(0,this.length)),this.a=n}push(...e){this.reserve(e.length);for(let t=0;t<e.length;t++)this.a[this.length++]=e[t];return this.length}push3(e,t,n){this.reserve(3);let r=this.a,i=this.length;r[i]=e,r[i+1]=t,r[i+2]=n,this.length=i+3}push2(e,t){this.reserve(2);let n=this.a,r=this.length;n[r]=e,n[r+1]=t,this.length=r+2}view(){return this.a.subarray(0,this.length)}[Symbol.iterator](){return this.view()[Symbol.iterator]()}},K=class{constructor(){this._pos=new qi(Float32Array),this._nor=new qi(Float32Array),this._uv=new qi(Float32Array),this._col=new qi(Float32Array,3),this.idx=new qi(Uint32Array),this.layer=null,this._layer=null}get pos(){return this._pos.a}get nor(){return this._nor.a}get count(){return this._pos.length/3}v(e,t,n,r,i,a,o,s,c){return this._pos.push3(e,t,n),this._nor.push3(r,i,a),this._uv.push2(o,s),c&&this._col.push3(c.r,c.g,c.b),this.layer!=null&&(this._layer||=new qi(Float32Array),this._layer.reserve(1),this._layer.a[this._layer.length++]=this.layer),this.count-1}tri(e,t,n){this.idx.push3(e,t,n)}triUp(e,t,n){let r=this._pos.a,i=r[e*3],a=r[e*3+2];(r[t*3+2]-a)*(r[n*3]-i)-(r[t*3]-i)*(r[n*3+2]-a)>=0?this.idx.push3(e,t,n):this.idx.push3(e,n,t)}build(){let e=new ut;e.setAttribute(`position`,new Be(this._pos.view().slice(),3)),e.setAttribute(`normal`,new Be(this._nor.view().slice(),3)),e.setAttribute(`uv`,new Be(this._uv.view().slice(),2)),this._col.length&&e.setAttribute(`color`,new Be(this._col.view().slice(),3)),this._layer&&e.setAttribute(`layer`,new Be(this._layer.view().slice(),1));let t=this.idx.view();return e.setIndex(new Be(this.count>65535?t.slice():Uint16Array.from(t),1)),e.computeBoundingSphere(),e.computeBoundingBox(),e}};function Ji(e,t=8){let n=[e[0],e[1]];for(let r=0;r<e.length-2;r+=2){let i=e[r],a=e[r+1],o=e[r+2],s=e[r+3],c=Math.max(1,Math.ceil(Math.hypot(o-i,s-a)/t));for(let e=1;e<=c;e++)n.push(i+(o-i)*e/c,a+(s-a)*e/c)}return n}function Yi(e,t,n,r,i=8,a=null){a&&(t=Ji(t));let o=t.length/2;if(o<2)return;let s=-1,c=-1;for(let l=0;l<o;l++){let u=t[l*2],d=t[l*2+1],f=0,p=0,m=0,h=0;if(l>0){let e=u-t[l*2-2],n=d-t[l*2-1],r=Math.hypot(e,n)||1;m=-n/r,h=e/r,f+=m,p+=h}if(l<o-1){let e=t[l*2+2]-u,n=t[l*2+3]-d,r=Math.hypot(e,n)||1,i=-n/r,a=e/r;l===0&&(m=i,h=a),f+=i,p+=a}let g=Math.hypot(f,p)||1;f/=g,p/=g;let _=n/Math.max(f*m+p*h,.4),v=u+f*_,y=d+p*_,b=u-f*_,x=d-p*_,S=e.v(v,r+(a?a(v,y):0),y,0,1,0,v/i,y/i),C=e.v(b,r+(a?a(b,x):0),x,0,1,0,b/i,x/i);l>0&&(e.triUp(s,c,S),e.triUp(c,C,S)),s=S,c=C}}function Xi(e,t,n,r,i,a=8,o=10,s=null){let c=e.v(t,i+(s?s(t,n):0),n,0,1,0,t/a,n/a),l=e.count;for(let c=0;c<o;c++){let l=c/o*Math.PI*2,u=t+Math.cos(l)*r,d=n+Math.sin(l)*r;e.v(u,i+(s?s(u,d):0),d,0,1,0,u/a,d/a)}for(let t=0;t<o;t++)e.triUp(c,l+t,l+(t+1)%o)}function Zi(e,t,n,r,i,a,o=0){let s=n.length/2,c=0,l=3.2;for(let t=0;t<s;t++){let a=n[t*2],u=n[t*2+1],d=(t+1)%s,f=n[d*2],p=n[d*2+1],m=Math.hypot(f-a,p-u);if(m<.01)continue;let h=(p-u)/m,g=-(f-a)/m,_=c/4,v=(c+m)/4,y=o-2,b=(y-o)/l,x=(r-o)/l,S=e.v(a,y,u,h,0,g,_,b,i),C=e.v(f,y,p,h,0,g,v,b,i),w=e.v(f,r,p,h,0,g,v,x,i),T=e.v(a,r,u,h,0,g,_,x,i);e.tri(S,w,C),e.tri(S,T,w),c+=m}let u=[];for(let e=0;e<s;e++)u.push(new h(n[e*2],n[e*2+1]));let d;try{d=_t.triangulateShape(u,[])}catch{return}let f=t.count;for(let e of u)t.v(e.x,r,e.y,0,1,0,e.x/6,e.y/6,a);for(let[e,n,r]of d)t.triUp(f+e,f+n,f+r)}function q(e,t,n,r,i,a,o,s,c){let l=Math.cos(s),u=Math.sin(s),d=(e,n)=>[t+e*l+n*u,r-e*u+n*l],f=[[[1,0,0],[[i/2,-a/2,o/2],[i/2,-a/2,-o/2],[i/2,a/2,-o/2],[i/2,a/2,o/2]]],[[-1,0,0],[[-i/2,-a/2,-o/2],[-i/2,-a/2,o/2],[-i/2,a/2,o/2],[-i/2,a/2,-o/2]]],[[0,1,0],[[-i/2,a/2,o/2],[i/2,a/2,o/2],[i/2,a/2,-o/2],[-i/2,a/2,-o/2]]],[[0,-1,0],[[-i/2,-a/2,-o/2],[i/2,-a/2,-o/2],[i/2,-a/2,o/2],[-i/2,-a/2,o/2]]],[[0,0,1],[[-i/2,-a/2,o/2],[i/2,-a/2,o/2],[i/2,a/2,o/2],[-i/2,a/2,o/2]]],[[0,0,-1],[[i/2,-a/2,-o/2],[-i/2,-a/2,-o/2],[-i/2,a/2,-o/2],[i/2,a/2,-o/2]]]];for(let[[t,r,i],a]of f){let[o,s]=[t*l+i*u,-t*u+i*l],f=a.map(([t,i,a])=>{let[l,u]=d(t,a);return e.v(l,n+i,u,o,r,s,0,0,c)});e.tri(f[0],f[1],f[2]),e.tri(f[0],f[2],f[3])}}function Qi(e,t,n,r,i,a,o,s,c=0){let l=Math.cos(o),u=Math.sin(o),d=u,f=l,p=l,m=-u,h=t+d*c,g=r+f*c,[_,v,y,b]=s,x=e.v(h-p*i/2,n-a/2,g-m*i/2,d,0,f,_,v),S=e.v(h+p*i/2,n-a/2,g+m*i/2,d,0,f,y,v),C=e.v(h+p*i/2,n+a/2,g+m*i/2,d,0,f,y,b),w=e.v(h-p*i/2,n+a/2,g-m*i/2,d,0,f,_,b);e.tri(x,S,C),e.tri(x,C,w)}function $i(e,t){let n=e.length/2,r=[];for(let i=0;i<n;i++){let a=(i+n-1)%n,o=(i+1)%n,s=e[i*2]-e[a*2],c=e[i*2+1]-e[a*2+1],l=e[o*2]-e[i*2],u=e[o*2+1]-e[i*2+1],d=Math.hypot(s,c)||1,f=Math.hypot(l,u)||1,p=c/d,m=-s/d,h=u/f,g=-l/f,_=p+h,v=m+g,y=Math.hypot(_,v)||1;_/=y,v/=y;let b=t/Math.max(.35,_*p+v*m);r.push([e[i*2]+_*b,e[i*2+1]+v*b])}return r}function ea(e,t,n,r,i,a,o=4,s=3.2,c=0){let l=c?$i(t,c):null,u=t.length/2,d=0;for(let c=0;c<u;c++){let f=(c+1)%u,[p,m]=l?l[c]:[t[c*2],t[c*2+1]],[h,g]=l?l[f]:[t[f*2],t[f*2+1]],_=Math.hypot(h-p,g-m);if(_<.01)continue;let v=(g-m)/_,y=-(h-p)/_,b=d/o,x=(d+_)/o,S=(n-i)/s,C=(r-i)/s,w=e.v(p,n,m,v,0,y,b,S,a),T=e.v(h,n,g,v,0,y,x,S,a),E=e.v(h,r,g,v,0,y,x,C,a),D=e.v(p,r,m,v,0,y,b,C,a);e.tri(w,E,T),e.tri(w,D,E),d+=_}if(c)for(let n=0;n<u;n++){let i=(n+1)%u,o=[[t[n*2],t[n*2+1]],[t[i*2],t[i*2+1]],l[i],l[n]].map(([t,n])=>e.v(t,r,n,0,1,0,t/4,n/4,a));e.triUp(o[0],o[1],o[2]),e.triUp(o[0],o[2],o[3])}}function ta(e,t,n,r,i=6){let a=[];for(let e=0;e<t.length;e+=2)a.push(new h(t[e],t[e+1]));let o;try{o=_t.triangulateShape(a,[])}catch{return}let s=e.count;for(let t of a)e.v(t.x,n,t.y,0,1,0,t.x/i,t.y/i,r);for(let[t,n,r]of o)e.triUp(s+t,s+n,s+r)}var na=new P,ra=new S;function ia(e,t,n,r){let i=t.attributes.position,a=t.attributes.normal,o=t.attributes.uv;na.getNormalMatrix(n);let s=e.count,c=n.elements,l=na.elements;for(let t=0;t<i.count;t++){let n=i.getX(t),s=i.getY(t),u=i.getZ(t),d=c[0]*n+c[4]*s+c[8]*u+c[12],f=c[1]*n+c[5]*s+c[9]*u+c[13],p=c[2]*n+c[6]*s+c[10]*u+c[14],m=0,h=1,g=0;if(a){let e=a.getX(t),n=a.getY(t),r=a.getZ(t);ra.set(l[0]*e+l[3]*n+l[6]*r,l[1]*e+l[4]*n+l[7]*r,l[2]*e+l[5]*n+l[8]*r).normalize(),m=ra.x,h=ra.y,g=ra.z}e.v(d,f,p,m,h,g,o?o.getX(t):0,o?o.getY(t):0,r)}if(t.index){let n=t.index;for(let t=0;t<n.count;t+=3)e.tri(s+n.getX(t),s+n.getX(t+1),s+n.getX(t+2))}else for(let t=0;t<i.count;t+=3)e.tri(s+t,s+t+1,s+t+2)}var aa=window.fetch.bind(window);window.fetch=async(e,t)=>{let n=typeof e==`string`?e:e?.url||``;if(/^https?:/i.test(n)&&!n.startsWith(location.origin)||t?.method&&t.method!==`GET`)return aa(e,t);let r;for(let i=0;i<4;i++){try{let i=await aa(e,t);if(i.status<500)return i;r=Error(`${i.status} ${n}`)}catch(e){r=e}await new Promise(e=>setTimeout(e,600*2**i))}throw r};function oa(){let e=document.getElementById(`loading`);if(!e||e.classList.contains(`done`)||e.dataset.failed)return;e.dataset.failed=`1`;let t=document.getElementById(`loading-text`);t&&(t.innerHTML=`No se pudo descargar parte del juego (falló la conexión). <b style="color:#f5c518;cursor:pointer">Toca aquí para reintentar</b>`),e.style.cursor=`pointer`,e.addEventListener(`click`,()=>location.reload())}addEventListener(`unhandledrejection`,oa),addEventListener(`error`,e=>{e.message&&oa()});var sa=`
uniform vec4 winRect[8];   // vano de la ventana en el módulo (u0, v0, u1, v1); 0 = sin ventana
uniform vec3 winFrame[8];  // color del marco (lineal)
uniform float roomGain; // brillo de los cuartos (de día)
varying vec3 vWPos;
varying vec3 vWNrm;
float fHash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float fNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(fHash(i), fHash(i + vec2(1, 0)), f.x), mix(fHash(i + vec2(0, 1)), fHash(i + vec2(1, 1)), f.x), f.y);
}
const vec2 FMOD = vec2(4.0, 3.2);

// cuarto detrás de la ventana. P: punto del vidrio (m, z = 0 en el vidrio), rd: rayo (z < 0 hacia adentro)
vec3 facadeRoom(vec3 P, vec3 rd, float cs) {
  float depth = 3.0 + 2.5 * fract(cs * 7.13);
  float ceilY = FMOD.y - 0.32;
  vec3 r = rd;
  if (abs(r.x) < 1e-4) r.x = 1e-4;
  if (abs(r.y) < 1e-4) r.y = 1e-4;
  float tx = (r.x > 0.0 ? FMOD.x - 0.15 - P.x : 0.15 - P.x) / r.x;
  float ty = (r.y > 0.0 ? ceilY - P.y : -P.y) / r.y;
  float tz = (-depth - P.z) / r.z;
  float t = min(min(tx, ty), tz);
  vec3 H = P + r * t;
  // colores del cuarto (pared pintada, piso de madera o baldosa)
  float k1 = fract(cs * 3.31), k2 = fract(cs * 5.77), k3 = fract(cs * 11.3);
  vec3 wallC = mix(vec3(0.62, 0.58, 0.50), vec3(0.55, 0.60, 0.62), k1) * (0.75 + 0.35 * k2);
  if (k3 > 0.82) wallC = mix(vec3(0.55, 0.38, 0.25), vec3(0.32, 0.42, 0.36), k1);
  vec3 c;
  float face; // luz que recibe cada cara del cuarto
  if (t == tz) {
    c = wallC;
    face = 0.8;
    // un cuadro o una puerta en la pared del fondo
    float px = 0.6 + 2.8 * k2;
    if (k1 > 0.5 && abs(H.x - px) < 0.45 && H.y < 2.05) c = vec3(0.30, 0.20, 0.12);
    else if (abs(H.x - px) < 0.4 && abs(H.y - 1.6) < 0.28) c = mix(vec3(0.7, 0.3, 0.2), vec3(0.2, 0.35, 0.6), k3);
  } else if (t == tx) {
    c = wallC * 0.92;
    face = 0.65;
  } else if (r.y > 0.0) {
    c = vec3(0.78, 0.77, 0.74);
    face = 0.45;
  } else {
    // piso: tablas o baldosas
    bool wood = k2 > 0.45;
    c = wood ? vec3(0.36, 0.22, 0.12) * (0.8 + 0.3 * fHash(vec2(floor(H.x * 6.0), floor(H.z * 1.2 + floor(H.x * 6.0) * 0.37)))) :
               vec3(0.55, 0.53, 0.5) * (0.85 + 0.2 * step(0.5, fract(floor(H.x * 2.5) * 0.5 + floor(H.z * 2.5) * 0.5)));
    face = 1.0;
  }
  // un mueble contra el fondo (sofá, escritorio, repisa)
  float bx0 = 0.4 + 1.8 * k1, bx1 = bx0 + 1.0 + 0.9 * k3, bh = 0.5 + 0.9 * k2;
  vec3 bmin = vec3(bx0, 0.0, -depth), bmax = vec3(bx1, bh, -depth + 0.65);
  vec3 t0 = (bmin - P) / r, t1 = (bmax - P) / r;
  vec3 tn = min(t0, t1), tf = max(t0, t1);
  float tin = max(max(tn.x, tn.y), tn.z), tout = min(min(tf.x, tf.y), tf.z);
  if (tin < tout && tin > 0.0 && tin < t) {
    H = P + r * tin;
    c = mix(vec3(0.22, 0.2, 0.19), vec3(0.45, 0.28, 0.18), k3) * (tn.y == tin ? 1.25 : tn.z == tin ? 1.0 : 0.75);
    face = 0.9;
  }
  // luz: la del día que entra por la ventana (se apaga hacia el fondo) y, en algunos, la lámpara del techo
  float day = 0.05 + 0.16 * exp(H.z / 2.0);
  float on = step(fract(cs * 13.7), 0.38);
  vec3 lamp = vec3(1.0, 0.84, 0.6) * on * 0.55 / (1.0 + 0.6 * dot(H - vec3(FMOD.x * 0.5, ceilY, -depth * 0.5), H - vec3(FMOD.x * 0.5, ceilY, -depth * 0.5)));
  // el bombillo mismo, visto en el techo
  if (t == ty && r.y > 0.0) lamp += vec3(1.0, 0.9, 0.7) * on * 3.0 * smoothstep(0.22, 0.12, length(H.xz - vec2(FMOD.x * 0.5, -depth * 0.5)));
  return c * (day * face + lamp * (0.5 + 0.5 * face));
}
`,ca=`
vec4 fTexel = texture( mapArr, vec3( vMapUv, vLayer ) );
int fL = int( vLayer + 0.5 );
vec4 fWr = winRect[ fL ] * vec4( FMOD, FMOD );
vec2 fCell = floor( vMapUv );
vec2 fLp = fract( vMapUv ) * FMOD;          // posición en el módulo, en metros
// cada edificio tiene su tinte: sirve de semilla (redondeada: el color llega interpolado con pequeñas diferencias)
float fBseed = floor( dot( vColor.rgb, vec3( 17.1, 31.7, 7.3 ) ) * 8.0 + 0.5 ) * 0.37;
float fCs = fHash( fCell + fBseed );
vec3 fN = normalize( vWNrm );
vec3 fT = normalize( vec3( -fN.z, 0.0, fN.x ) );
vec3 fV = normalize( vWPos - cameraPosition );
vec3 fRd = vec3( dot( fV, fT ), fV.y, dot( fV, fN ) );
float fWin = 0.0, fGlass = 0.0, fTintMask = 1.0, fRough = -1.0;
vec3 fCol = fTexel.rgb, fNw = fN, fEmit = vec3( 0.0 );
bool fHas = fWr.z > fWr.x;
if ( fHas ) {
  vec2 o0 = fWr.xy, o1 = fWr.zw;
  if ( fRd.z < -0.02 && all( greaterThan( fLp, o0 ) ) && all( lessThan( fLp, o1 ) ) ) {
    fWin = 1.0;
    const float REC = 0.14;
    float tg = REC / -fRd.z;
    vec2 gp = fLp + fRd.xy * tg;
    vec2 d0 = gp - o0, d1 = o1 - gp;
    if ( min( min( d0.x, d0.y ), min( d1.x, d1.y ) ) < 0.0 ) {
      // el rayo da contra un lado del vano antes de llegar al vidrio
      float tx = fRd.x > 0.0 ? ( o1.x - fLp.x ) / fRd.x : ( o0.x - fLp.x ) / min( fRd.x, -1e-4 );
      float ty = fRd.y > 0.0 ? ( o1.y - fLp.y ) / fRd.y : ( o0.y - fLp.y ) / min( fRd.y, -1e-4 );
      float tt = min( tx, ty );
      float dep = clamp( tt * -fRd.z / REC, 0.0, 1.0 );
      if ( tx < ty ) fNw = fRd.x > 0.0 ? -fT : fT;
      else fNw = fRd.y > 0.0 ? vec3( 0.0, -1.0, 0.0 ) : vec3( 0.0, 1.0, 0.0 );
      // el alféizar es de piedra clara; los lados y el dintel, del mismo muro
      fCol = fRd.y < 0.0 && ty < tx ? vec3( 0.62, 0.6, 0.56 ) : fTexel.rgb;
      fCol *= mix( 1.0, 0.5, dep );
      fTintMask = fRd.y < 0.0 && ty < tx ? 0.0 : 1.0;
      fRough = 0.75;
    } else {
      vec2 gs = o1 - o0;
      float edge = min( min( d0.x, d0.y ), min( d1.x, d1.y ) );
      float mx = abs( gp.x - ( o0.x + gs.x * 0.5 ) ), my = abs( gp.y - ( o0.y + gs.y * 0.68 ) );
      fTintMask = 0.0;
      if ( edge < 0.055 || mx < 0.03 || my < 0.028 ) {
        // marco y travesaños, con un poco de sombra del vano encima
        fCol = winFrame[ fL ] * mix( 0.6, 1.0, smoothstep( 0.0, 0.25, d1.y ) );
        fRough = 0.4;
      } else {
        fGlass = 1.0;
        vec2 q = d0 / gs;
        float fr = pow( 1.0 - clamp( -fRd.z, 0.0, 1.0 ), 5.0 );
        float see = ( 1.0 - fr ) * roomGain;
        // cuarto (el módulo entero es el cuarto: el piso queda 0,9 m debajo del alféizar)
        vec3 room = facadeRoom( vec3( gp, 0.0 ), fRd, fCs );
        // cortinas, persianas o visillos
        float st = floor( fract( fCs * 3.7 ) * 5.0 );
        vec3 cur = mix( vec3( 0.75, 0.70, 0.6 ), mix( vec3( 0.55, 0.15, 0.12 ), vec3( 0.2, 0.3, 0.45 ), fract( fCs * 9.1 ) ), step( 0.6, fract( fCs * 4.3 ) ) );
        if ( st == 1.0 && ( q.x < 0.2 || q.x > 0.8 ) ) room = cur * ( 0.2 + 0.05 * sin( gp.x * 55.0 ) );
        else if ( st == 2.0 && q.y > 1.0 - ( 0.25 + 0.6 * fract( fCs * 17.0 ) ) ) room = vec3( 0.7, 0.68, 0.62 ) * ( 0.12 + 0.07 * step( 0.3, fract( gp.y * 28.0 ) ) );
        else if ( st == 3.0 ) room = mix( room, vec3( 0.2, 0.2, 0.19 ), 0.6 );
        // reflejo: cielo arriba, la calle y los edificios de enfrente abajo (más fuerte cuanto más rasante)
        vec3 rf = reflect( fV, fN );
        vec3 sky = mix( vec3( 0.42, 0.47, 0.52 ), vec3( 0.22, 0.34, 0.55 ), clamp( rf.y * 1.6, 0.0, 1.0 ) );
        vec3 refl = rf.y > 0.02 ? sky : vec3( 0.07, 0.065, 0.06 ) * ( 0.8 + 0.4 * fNoise( gp * 3.0 + fCs * 9.0 ) );
        // (el vidrio no es perfecto: el reflejo se ondula un poco de un panel a otro)
        float wob = 0.9 + 0.2 * fNoise( vec2( gp.x * 1.7, gp.y * 0.9 ) + fCs * 31.0 );
        fEmit = room * see + refl * ( 0.08 + 0.75 * fr ) * wob;
        fCol = vec3( 0.01, 0.012, 0.014 );
        fRough = 0.04;
      }
    }
  } else if ( fLp.x > o0.x - 0.1 && fLp.x < o1.x + 0.1 && fLp.y > o1.y && fLp.y < o1.y + 0.13 && fL != 3 ) {
    // dintel de concreto sobre la ventana (en los edificios de ladrillo)
    fCol = vec3( 0.5, 0.49, 0.46 ) * ( 0.8 + 0.25 * fNoise( fLp * vec2( 9.0, 14.0 ) + fCs ) );
    fTintMask = 0.0;
    fRough = 0.8;
  } else if ( fLp.x > o0.x - 0.08 && fLp.x < o1.x + 0.08 && fLp.y < o0.y && fLp.y > o0.y - 0.075 ) {
    // alféizar de piedra que sobresale, con su sombra debajo
    fCol = vec3( 0.62, 0.6, 0.56 ) * ( 0.85 + 0.15 * fNoise( fLp * vec2( 6.0, 30.0 ) ) );
    fTintMask = 0.0;
    fRough = 0.7;
  } else {
    // mugre chorreada bajo los alféizares (el de esta ventana y el del piso de arriba)
    float below = fLp.y < o0.y ? o0.y - 0.075 - fLp.y : FMOD.y - fLp.y + o0.y - 0.075;
    if ( fLp.x > o0.x - 0.05 && fLp.x < o1.x + 0.05 ) {
      float streak = smoothstep( 0.35, 0.85, fNoise( vec2( fLp.x * 7.0 + fCs * 40.0, fLp.y * 0.25 ) ) ) * exp( -below / 1.1 );
      streak *= 0.6 + 0.4 * fNoise( vec2( fLp.x * 23.0, fLp.y * 3.0 ) );
      fCol *= 1.0 - 0.42 * streak;
    }
    // sombra bajo el alféizar
    float sh = smoothstep( 0.16, 0.0, o0.y - 0.075 - fLp.y ) * step( fLp.y, o0.y - 0.075 ) * step( o0.x - 0.08, fLp.x ) * step( fLp.x, o1.x + 0.08 );
    fCol *= 1.0 - 0.35 * sh;
  }
}
if ( fWin < 0.5 ) {
  // salpicado y humedad de abajo (el primer metro y algo) y manchas grandes que rompen la repetición
  float gh = vMapUv.y * FMOD.y;
  float grime = 1.0 - smoothstep( 0.0, 1.1 + 0.8 * fNoise( vec2( vWPos.x + vWPos.z, 0.0 ) * 1.3 ), gh );
  fCol *= mix( vec3( 1.0 ), vec3( 0.62, 0.58, 0.52 ), grime * 0.8 );
  float macro = fNoise( ( vWPos.xz + vWPos.y * 0.7 ) * 0.09 ) * 0.6 + fNoise( ( vWPos.xz - vWPos.y ) * 0.45 ) * 0.4;
  fCol *= 0.86 + 0.26 * macro;
}
diffuseColor.rgb *= fCol;
`,la=256;function ua(e=la){let t=document.createElement(`canvas`);return t.width=t.height=e,t}function da(e,{size:t=la,normalStrength:n=3}={}){let r={};for(let n of[`albedo`,`height`,`rough`]){let i=ua(t);e(i.getContext(`2d`),t,n),r[n]=i}let i=new je(r.albedo);i.colorSpace=mt;let a=new je(r.rough),o=new je(pa(r.height,n));for(let e of[i,a,o])e.wrapS=e.wrapT=De,e.anisotropy=16;return{map:i,roughnessMap:a,normalMap:o}}function fa(e){let t=document.createElement(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`,{willReadFrequently:!0});return n.drawImage(e,0,0),n.getImageData(0,0,t.width,t.height)}function pa(e,t){let n=e.width,r=e.height,i=fa(e).data,a=ua(n),o=a.getContext(`2d`),s=o.createImageData(n,r),c=(e,t)=>i[((t+r)%r*n+(e+n)%n)*4]/255;for(let e=0;e<r;e++)for(let r=0;r<n;r++){let i=(c(r+1,e)-c(r-1,e))*t,a=(c(r,e+1)-c(r,e-1))*t,o=Math.hypot(i,a,1),l=(e*n+r)*4;s.data[l]=(-i/o*.5+.5)*255,s.data[l+1]=(a/o*.5+.5)*255,s.data[l+2]=(1/o*.5+.5)*255,s.data[l+3]=255}return o.putImageData(s,0,0),a}var ma=(e,t,n,r,i)=>e===`albedo`?t:e===`height`?ha(n):`rgb(${r*255},${Math.round(i*255)},0)`,ha=e=>`rgb(${Math.round(e*255)},${Math.round(e*255)},${Math.round(e*255)})`;function ga(e,t,n,r,i,a=1){if(n===`rough`)return;let o=a*9301+49297,s=()=>(o=(o*9301+49297)%233280)/233280;for(let n=0;n<i;n++){let n=(s()-.5)*r;e.fillStyle=n>0?`rgba(255,255,255,${n})`:`rgba(0,0,0,${-n})`,e.fillRect(s()*t,s()*t,1+s()*2,1+s()*2)}}function _a(e,t,n,r,i,a,{frame:o=`#ece9e2`,mullion:s=!0}={}){if(e.fillStyle=ma(t,`#dcd8cf`,.35,0,.6),e.fillRect(n-6,r+a+2,i+12,7),e.fillStyle=ma(t,o,.55,0,.5),e.fillRect(n-4,r-4,i+8,a+8),t===`albedo`){let t=e.createLinearGradient(0,r,0,r+a);t.addColorStop(0,`#9fb6c8`),t.addColorStop(.45,`#3f5669`),t.addColorStop(1,`#23303c`),e.fillStyle=t}else e.fillStyle=ma(t,``,.15,0,.06);e.fillRect(n,r,i,a),s&&(e.fillStyle=ma(t,o,.5,0,.5),e.fillRect(n+i/2-2,r,4,a),e.fillRect(n,r+a*.32,i,4)),t===`albedo`&&(e.fillStyle=`rgba(230,220,200,0.18)`,e.fillRect(n+2,r+a*.36,i/2-4,a*.62))}function va(){return{brick:da((e,t,n)=>{e.fillStyle=ma(n,`#e6e1dc`,.35,1,.9),e.fillRect(0,0,t,t);for(let r=0;r*10<t;r++)for(let i=-1;i*30<t;i++){let t=i*30+(r%2?15:0),a=.85+(r*7+i*13)%9/50;e.fillStyle=ma(n,`rgb(${Math.round(240*a)},${Math.round(236*a)},${Math.round(232*a)})`,.7+(a-.85),1,.85),e.fillRect(t+1,r*10+1,28,8)}ga(e,t,n,.12,2500,3),_a(e,n,58,52,140,132)},{normalStrength:4}),plaster:da((e,t,n)=>{e.fillStyle=ma(n,`#efece6`,.5,1,.8),e.fillRect(0,0,t,t),ga(e,t,n,.08,3e3,5),e.fillStyle=ma(n,`#dedad2`,.62,1,.75),e.fillRect(0,t-18,t,18),_a(e,n,40,40,176,150,{frame:`#3b3f44`}),e.fillStyle=ma(n,`#2e3236`,.8,0,.35),e.fillRect(32,150,192,6);for(let t=36;t<224;t+=10)e.fillRect(t,150,3,44)}),glass:da((e,t,n)=>{if(n===`albedo`){let n=e.createLinearGradient(0,0,t,t);n.addColorStop(0,`#6f8ca3`),n.addColorStop(.5,`#9bb4c6`),n.addColorStop(1,`#58748a`),e.fillStyle=n}else e.fillStyle=ma(n,``,.2,.35,.05);e.fillRect(0,0,t,t),e.fillStyle=ma(n,`#d7dde2`,.7,.2,.35),e.fillRect(0,0,8,t),e.fillRect(t/2-3,0,6,t),e.fillRect(0,t-26,t,26)}),house:da((e,t,n)=>{e.fillStyle=ma(n,`#e8e3dd`,.35,1,.9),e.fillRect(0,0,t,t);for(let r=0;r*10<t;r++)for(let i=-1;i*30<t;i++){let t=i*30+(r%2?15:0);e.fillStyle=ma(n,r%5?`#f0ece8`:`#e0dad4`,.7,1,.85),e.fillRect(t+1,r*10+1,28,8)}ga(e,t,n,.12,2e3,7),_a(e,n,80,70,96,100,{frame:`#f4f1ea`})},{normalStrength:4}),shop:da((e,t,n)=>{if(e.fillStyle=ma(n,`#d9d4cb`,.5,1,.8),e.fillRect(0,0,t,t),e.fillStyle=ma(n,`#f4f0e8`,.62,1,.6),e.fillRect(0,18,t,44),n===`albedo`){let n=e.createLinearGradient(0,70,0,t);n.addColorStop(0,`#8aa0b0`),n.addColorStop(1,`#2a3640`),e.fillStyle=n}else e.fillStyle=ma(n,``,.2,0,.08);e.fillRect(14,72,t-28,t-82),e.fillStyle=ma(n,`#2b2f33`,.6,0,.4),e.fillRect(10,68,t-20,6),e.fillRect(t/2-3,72,6,t-82),n===`albedo`&&(e.fillStyle=`rgba(255,230,180,0.18)`,e.fillRect(20,t-70,t-40,50))}),roof:da((e,t,n)=>{e.fillStyle=ma(n,`#b3aea6`,.5,1,.95),e.fillRect(0,0,t,t),ga(e,t,n,.3,9e3,11),e.fillStyle=ma(n,`#a29d95`,.4,1,.9);for(let n=0;n<t;n+=64)e.fillRect(n,0,2,t),e.fillRect(0,n,t,2)}),asphalt:da((e,t,n)=>{e.fillStyle=ma(n,`#5b5d61`,.5,1,.92),e.fillRect(0,0,t,t),ga(e,t,n,.16,9e3,13),n!==`rough`&&(e.strokeStyle=n===`albedo`?`rgba(20,20,22,0.35)`:`rgba(0,0,0,0.5)`,e.lineWidth=1.5,e.beginPath(),e.moveTo(30,200),e.bezierCurveTo(80,180,120,230,190,210),e.stroke())},{normalStrength:2}),sidewalk:da((e,t,n)=>{e.fillStyle=ma(n,`#c9c4ba`,.3,1,.85),e.fillRect(0,0,t,t);let r=t/4;for(let t=0;t<4;t++)for(let i=0;i<4;i++){let a=.95+(t*3+i*5)%4/40;e.fillStyle=ma(n,`rgb(${Math.round(214*a)},${Math.round(209*a)},${Math.round(200*a)})`,.7,1,.8),e.fillRect(t*r+2,i*r+2,r-4,r-4)}ga(e,t,n,.12,4e3,17)},{normalStrength:3}),tile:da((e,t,n)=>{e.fillStyle=ma(n,`#b95a3c`,.3,1,.8),e.fillRect(0,0,t,t);let r=t/8,i=t/10;for(let t=0;t<8;t++)for(let a=-1;a<=10;a++){let o=a*i+(t%2?i/2:0),s=t*r,c=.85+(t*7+a*3)%6/30;if(n===`albedo`){let t=e.createLinearGradient(o,0,o+i,0);t.addColorStop(0,`rgb(${Math.round(150*c)},${Math.round(62*c)},${Math.round(40*c)})`),t.addColorStop(.5,`rgb(${Math.round(205*c)},${Math.round(100*c)},${Math.round(68*c)})`),t.addColorStop(1,`rgb(${Math.round(140*c)},${Math.round(58*c)},${Math.round(38*c)})`),e.fillStyle=t}else if(n===`height`){let t=e.createLinearGradient(o,0,o+i,0);t.addColorStop(0,`#333`),t.addColorStop(.5,`#ddd`),t.addColorStop(1,`#333`),e.fillStyle=t}else e.fillStyle=ma(n,``,0,.3,.75);e.fillRect(o+1,s+1,i-2,r-1)}ga(e,t,n,.12,2e3,23)},{normalStrength:3}),sidewalkStrip:da((e,t,n)=>{e.fillStyle=ma(n,`#b8b4ac`,.3,1,.85),e.fillRect(0,0,t,t);let r=(e,n)=>[t-n*t,(n-e)*t],[i,a]=r(.1,1);for(let r=i;r<i+a;r+=16)for(let i=r/16%2*16-16;i<t;i+=32){let t=.92+(i*7+r*3>>4)%5/40;e.fillStyle=ma(n,`rgb(${Math.round(190*t)},${Math.round(187*t)},${Math.round(181*t)})`,.72,1,.8),e.fillRect(i+1,r+1,30,14)}let[o,s]=r(.42,.56);e.fillStyle=ma(n,`#8f4a36`,.3,1,.8),e.fillRect(0,o,t,s);for(let r=o;r<o+s-2;r+=12)for(let i=r/12%2*12-12;i<t;i+=24)e.fillStyle=ma(n,`#b0583c`,.72,1,.8),e.fillRect(i+1,r+1,22,10);let[c,l]=r(0,.1);e.fillStyle=ma(n,`#d6d2ca`,.85,1,.75),e.fillRect(0,c,t,l),e.fillStyle=ma(n,`#a9a59d`,.4,1,.8);for(let n=0;n<t;n+=64)e.fillRect(n,c,2,l);ga(e,t,n,.1,3e3,29)},{normalStrength:3})}}function ya(e,t={}){let n=new H({map:e.map,roughnessMap:e.roughnessMap,normalMap:e.normalMap,normalScale:new h(.8,.8),vertexColors:!0,roughness:1,metalness:0,...t});return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#if defined( USE_COLOR ) && defined( USE_ROUGHNESSMAP )
        diffuseColor.rgb *= mix( vec3( 1.0 ), vColor.rgb, texture2D( roughnessMap, vRoughnessMapUv ).r );
      #elif defined( USE_COLOR )
        diffuseColor.rgb *= vColor.rgb;
      #endif
      diffuseColor.a = opacity;`)},n}var ba=[`red_brick_03`,`brick_wall_10`,`white_stucco`,`concrete_floor_02`,`clay_roof_tiles_02`,`asphalt_02`,`concrete_pavers_02`,`Bricks101`,`Bricks085`,`PavingStones128`,`RoofingTiles013A`];async function xa(){let e=e=>new Promise(t=>{let n=new Image;n.onload=()=>t(n),n.onerror=()=>t(null),n.src=e}),t={};return await Promise.all(ba.map(async n=>{let[r,i,a]=await Promise.all([`diff`,`nor`,`rough`].map(t=>e(`./assets/tex/${n}_${t}.jpg`)));r&&i&&a&&(t[n]={diff:r,nor:i,rough:a})})),t}function Sa(e,t,{tiles:n=1,size:r=512,tint:i=1}={}){let a=()=>{let e=document.createElement(`canvas`);return e.width=e.height=r,e},o=(e,t)=>{let i=r/n;for(let r=0;r<n;r++)for(let a=0;a<n;a++)e.drawImage(t,r*i,a*i,i,i)},s=r/256,c=a(),l=c.getContext(`2d`);o(l,e.diff),t&&(l.save(),l.scale(s,s),t(l,256,`albedo`),l.restore());let u=a(),d=u.getContext(`2d`);o(d,e.rough),d.globalCompositeOperation=`multiply`,d.fillStyle=`rgb(255,255,0)`,d.fillRect(0,0,r,r),d.globalCompositeOperation=`lighter`,d.fillStyle=`rgb(${Math.round(i*255)},0,0)`,d.fillRect(0,0,r,r),d.globalCompositeOperation=`source-over`,t&&(d.save(),d.scale(s,s),t(d,256,`rough`),d.restore());let f=a(),p=f.getContext(`2d`);if(o(p,e.nor),t){let e=a(),n=e.getContext(`2d`);n.save(),n.scale(s,s),t(n,256,`height`),n.restore();let r=pa(e,3),i=fa(e).data,o=r.getContext(`2d`),c=fa(r);for(let e=0;e<i.length;e+=4)c.data[e+3]=i[e+3];o.putImageData(c,0,0),p.drawImage(r,0,0)}let m=new je(c);m.colorSpace=mt;let h=new je(u),g=new je(f);for(let e of[m,h,g])e.wrapS=e.wrapT=De,e.anisotropy=16;return{map:m,roughnessMap:h,normalMap:g}}function Ca(e,t){let n=e=>t[e],r=[.227,.281,.773,.797],i=[.83,.81,.77],a=(e,t,n)=>Object.assign(e,{win:t,frame:n});return n(`red_brick_03`)&&(e.brick3=a(Sa(n(`red_brick_03`),null,{tiles:2}),r,i)),n(`Bricks085`)&&(e.brick2=a(Sa(n(`Bricks085`),null,{tiles:2}),r,i)),n(`Bricks101`)&&(e.brick=a(Sa(n(`Bricks101`),null,{tiles:2}),r,i)),e.brick2??=e.brick,e.brick3??=e.brick,n(`brick_wall_10`)&&(e.house=a(Sa(n(`brick_wall_10`),null,{tiles:2}),[.3125,.336,.6875,.727],[.88,.86,.82])),n(`white_stucco`)&&(e.plaster=a(Sa(n(`white_stucco`),null,{tiles:1}),[.156,.262,.844,.844],[.045,.05,.057])),n(`concrete_floor_02`)&&(e.roof=Sa(n(`concrete_floor_02`),null,{tiles:1,size:512})),n(`RoofingTiles013A`)?e.tile=Sa(n(`RoofingTiles013A`),null,{tiles:2,size:512,tint:0}):n(`clay_roof_tiles_02`)&&(e.tile=Sa(n(`clay_roof_tiles_02`),null,{tiles:1,size:512,tint:0})),n(`asphalt_02`)&&(e.asphalt=Sa(n(`asphalt_02`),null,{tiles:3,size:1024,tint:0})),n(`PavingStones128`)?e.sidewalk=Sa(n(`PavingStones128`),null,{tiles:2,size:512,tint:0}):n(`concrete_pavers_02`)&&(e.sidewalk=Sa(n(`concrete_pavers_02`),null,{tiles:2,size:512,tint:0})),e}function wa(t){let n=t.length,r=document.createElement(`canvas`);r.width=r.height=512;let i=r.getContext(`2d`,{willReadFrequently:!0}),o=(r,o)=>{let s=new Uint8Array(1048576*n);t.forEach((e,t)=>{i.clearRect(0,0,512,512),i.save(),i.translate(0,512),i.scale(1,-1),i.drawImage(e[r].image,0,0,512,512),i.restore(),s.set(i.getImageData(0,0,512,512).data,t*512*512*4)});let c=new a(s,512,512,n);return c.wrapS=c.wrapT=De,c.generateMipmaps=!0,c.minFilter=e,c.magFilter=re,c.anisotropy=16,c.flipY=!1,o&&(c.colorSpace=mt),c.needsUpdate=!0,c},s=o(`map`,!0),c=o(`normalMap`),l=o(`roughnessMap`),u=t[0],d=new H({map:u.map,roughnessMap:u.roughnessMap,normalMap:u.normalMap,normalScale:new h(.8,.8),vertexColors:!0,roughness:1,metalness:0}),f=Array.from({length:8},(e,n)=>new et(...t[n]?.win||[0,0,0,0])),p=Array.from({length:8},(e,n)=>new S(...t[n]?.frame||[.8,.8,.8]));return d.userData.roomGain={value:1},d.onBeforeCompile=e=>{e.uniforms.winRect={value:f},e.uniforms.winFrame={value:p},e.uniforms.roomGain=d.userData.roomGain,e.uniforms.mapArr={value:s},e.uniforms.normalArr={value:c},e.uniforms.roughArr={value:l},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float layer;
varying float vLayer;
varying vec3 vWPos;
varying vec3 vWNrm;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vLayer = layer;`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
vWPos = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;
vWNrm = normalize( mat3( modelMatrix ) * objectNormal );`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2DArray mapArr;
uniform sampler2DArray normalArr;
uniform sampler2DArray roughArr;
varying float vLayer;
${sa}`).replace(`#include <map_fragment>`,ca).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = fRough >= 0.0 ? fRough : roughness * texture( roughArr, vec3( vRoughnessMapUv, vLayer ) ).g;
      // el muro varía un poco de brillo según las manchas
      `).replace(`#include <color_fragment>`,`#if defined( USE_COLOR )
          diffuseColor.rgb *= mix( vec3( 1.0 ), vColor.rgb, texture( roughArr, vec3( vRoughnessMapUv, vLayer ) ).r * fTintMask );
        #endif
        diffuseColor.a = opacity;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
      totalEmissiveRadiance += fEmit;`),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,`if ( fWin > 0.5 ) { normal = normalize( ( viewMatrix * vec4( fNw, 0.0 ) ).xyz ); } else {
${W.normal_fragment_maps.replace(`texture2D( normalMap, vNormalMapUv )`,`texture( normalArr, vec3( vNormalMapUv, vLayer ) )`).replace(`texture2D( normalMap, vNormalMapUv )`,`texture( normalArr, vec3( vNormalMapUv, vLayer ) )`)}
}`)},d.customProgramCacheKey=()=>`fachadas-arreglo-v2`,d}var Ta=1.46,Ea=[];new s;function Da(e,t,n,r,i,a,o,s,c=!1){let l=Math.hypot(o,s)||1;o/=l,s/=l;let u=new U(t,n);u.position.set(r,i,a),u.castShadow=!0,e.add(u);let d=new S(s,0,-o);return c?u.quaternion.setFromAxisAngle(d,Ta):Ea.push({mesh:u,axis:d,t:0}),u}function Oa(e){for(let t=Ea.length-1;t>=0;t--){let n=Ea[t];n.t+=e/1.1;let r=Math.min(1,n.t),i=Ta*r*r;n.t>1&&n.t<1.25&&(i=Ta-Math.sin((n.t-1)*Math.PI*4)*.05),n.mesh.quaternion.setFromAxisAngle(n.axis,i),n.t>=1.25&&(n.mesh.quaternion.setFromAxisAngle(n.axis,Ta),Ea.splice(t,1))}}function ka(e,{hf:t,collision:n},r){let i=new Map,a=(e,t)=>{let n=`${Math.floor(e/r)},${Math.floor(t/r)}`,a=i.get(n);return a||i.set(n,a={lamps:[],stripes:[],shelters:[]}),a};for(let r of e.roads){if(r.r<3)continue;let e=Ji(r.p,4),i=17;for(let o=2;o<e.length;o+=2){if(i+=Math.hypot(e[o]-e[o-2],e[o+1]-e[o-1]),i<34)continue;i=0;let s=e[o]-e[o-2],c=e[o+1]-e[o-1],l=Math.hypot(s,c)||1,u=-c/l,d=s/l;for(let i of r.o?[1]:[1,-1]){let s=r.w/2+1.5,c=e[o]+u*s*i,l=e[o+1]+d*s*i;if(n.raycast(e[o],e[o+1],c+u*i*.5,l+d*i*.5))continue;let f=a(c,l),p={x:c,z:l,y:t(c,l),yaw:Math.atan2(-u*i,-d*i),arm:Math.min(2.4,r.w/2),fallen:!1,tile:null};f.lamps.push(p),n.addBreakable(c,l,.18,(e,t)=>{p.fallen=!0,p.tile?.refill(p,e,t)})}}}let o=e.graph,c=e.signals,l=new Map;for(let e=0;e<c.length;e+=2){let t=Math.floor(c[e]/30)*100003+Math.floor(c[e+1]/30);l.has(t)||l.set(t,[]),l.get(t).push([c[e],c[e+1]])}let u=(e,t)=>{for(let n=-1;n<=1;n++)for(let r=-1;r<=1;r++)for(let[i,a]of l.get((Math.floor(e/30)+n)*100003+Math.floor(t/30)+r)||[])if(Math.hypot(i-e,a-t)<16)return!0;return!1};for(let e of o.edges)if(!(e.r<2))for(let n of[!0,!1]){let r=n?e.a:e.b,i=o.nodes[r*2],s=o.nodes[r*2+1];if(!u(i,s))continue;let c=e.p,l=c.length,[d,f,p,m]=n?[c[0],c[1],c[2],c[3]]:[c[l-2],c[l-1],c[l-4],c[l-3]],h=Math.hypot(p-d,m-f);if(h<14)continue;let g=(p-d)/h,_=(m-f)/h,v=-_,y=g,b=d+g*7.5,x=f+_*7.5,S=Math.atan2(g,_),C=a(b,x).stripes;for(let n=-e.w/2+.5;n<=e.w/2-.4;n+=1){let e=b+v*n,r=x+y*n;C.push(e,t(e,r)+.19,r,S)}}for(let r of e.roads){if(r.r<4||/TransMilenio/.test(r.n))continue;let e=Ji(r.p,10),i=150;for(let o=2;o<e.length;o+=2){if(i+=Math.hypot(e[o]-e[o-2],e[o+1]-e[o-1]),i<420)continue;let s=e[o]-e[o-2],c=e[o+1]-e[o-1],l=Math.hypot(s,c)||1,u=-c/l,d=s/l,f=r.w/2+2.2,p=e[o]+u*f,m=e[o+1]+d*f;if(n.raycast(e[o],e[o+1],p+u*1.6,m+d*1.6))continue;i=0;let h=Math.atan2(s,c),g=p+u*.9,_=m+d*.9;a(p,m).shelters.push({x:p,z:m,y:t(p,m),yaw:h,rx:u,rz:d,bx:g,bz:_}),n.add(g-Math.sin(h)*2.4,_-Math.cos(h)*2.4,g+Math.sin(h)*2.4,_+Math.cos(h)*2.4)}}let d=new vt(.08,.13,8,8);d.translate(0,4,0);let f=new F(.08,.08,1);f.translate(0,0,.5);let p=new F(.34,.14,.7),m=new H({vertexColors:!0,roughness:.42,metalness:.6}),h=new L(`#6f757b`),g=new L(`#f2f1ea`),_=new H({vertexColors:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-13,polygonOffsetUnits:-26}),v=new H({vertexColors:!0,roughness:.5,metalness:.3}),y=new H({vertexColors:!0,transparent:!0,opacity:.35,roughness:.05,depthWrite:!1}),b=new L(`#eeece6`),x=new L(`#9aa0a6`),C=new L(`#e9ecef`),w=new L(`#1f5fae`),T=new L(`#5d646b`),E=new L(`#bcd7e3`),D=new Xe,O=new s,ee=new S,te=new S,ne=new S(0,1,0);function k(e,t,n,r,i){O.setFromAxisAngle(ne,t.yaw),ia(e,d,D.compose(ee.set(n,r,i),O,te.set(1,1,1)),h),ia(e,f,D.compose(ee.set(n,r+7.9,i),O,te.set(1,1,t.arm)),h);let a=Math.sin(t.yaw),o=Math.cos(t.yaw);ia(e,p,D.compose(ee.set(n+a*t.arm,r+7.85,i+o*t.arm),O,te.set(1,1,1)),g)}function re(e){let t=new K;for(let n of e)n.fallen||k(t,n,n.x,n.y,n.z);let n=new U(t.build(),m);return n.receiveShadow=!0,n}function A(e,t){let n=i.get(`${e},${t}`);if(!n)return null;let r=new N;if(n.lamps.length){let e={grp:r,mesh:null,list:n.lamps};e.refill=(t,n,i)=>{e.mesh&&(r.remove(e.mesh),e.mesh.geometry.dispose());let a=new K;k(a,t,0,0,0),Da(r,a.build(),m,t.x,t.y,t.z,n,i),e.mesh=re(e.list),r.add(e.mesh)};for(let t of n.lamps)if(t.tile=e,t.fallen){let e=new K;k(e,t,0,0,0),Da(r,e.build(),m,t.x,t.y,t.z,-Math.sin(t.yaw),-Math.cos(t.yaw),!0)}e.mesh=re(n.lamps),r.add(e.mesh),r.userData.onDispose=()=>{for(let t of n.lamps)t.tile===e&&(t.tile=null)}}if(n.stripes.length){let e=new K,t=n.stripes;for(let n=0;n<t.length;n+=4)q(e,t[n],t[n+1],t[n+2],.5,.02,3,t[n+3],b);let i=new U(e.build(),_);i.receiveShadow=!0,i.renderOrder=12,r.add(i)}if(n.shelters.length){let e=new K,t=new K;for(let{x:r,z:i,y:a,yaw:o,rx:s,rz:c,bx:l,bz:u}of n.shelters){q(e,r,a+2.55,i,2.1,.12,5.2,o,C);for(let t of[-2.4,2.4])q(e,l+Math.sin(o)*t,a+1.25,u+Math.cos(o)*t,.1,2.5,.1,o,x);q(t,l,a+1.35,u,.05,1.9,4.6,o,E),q(e,r+s*.5,a+.45,i+c*.5,.45,.08,3.6,o,T);let n=r-s*.6+Math.sin(o)*3.1,d=i-c*.6+Math.cos(o)*3.1;q(e,n,a+1.5,d,.08,3,.08,o,x),q(e,n,a+2.8,d,.06,.6,.6,o,w)}let i=new U(e.build(),v);i.castShadow=i.receiveShadow=!0,r.add(i,new U(t.build(),y))}return r}return{buildTile:A}}var Aa=class{constructor(e=16){this.cell=e,this.cells=new Map,this.segs=[],this.breakable=new Map}key(e,t){return e*131071+t}add(e,t,n,r,i=0){let a=this.segs.length/5;this.segs.push(e,t,n,r,i);let o=this.cell,s=Math.floor((Math.min(e,n)-i)/o),c=Math.floor((Math.max(e,n)+i)/o),l=Math.floor((Math.min(t,r)-i)/o),u=Math.floor((Math.max(t,r)+i)/o);if((c-s+1)*(u-l+1)>4e3){let i=Math.hypot(n-e,r-t),s=Math.ceil(i/(o*.5)),c=new Set;for(let i=0;i<=s;i++){let l=e+(n-e)*i/s,u=t+(r-t)*i/s,d=this.key(Math.floor(l/o),Math.floor(u/o));c.has(d)||(c.add(d),this.push(d,a))}return}for(let e=s;e<=c;e++)for(let t=l;t<=u;t++)this.push(this.key(e,t),a)}addBreakable(e,t,n,r){let i=this.segs.length/5;this.add(e,t,e,t,n),this.breakable.set(i,r)}knock(e,t,n,r,i){if(!this.breakable.size)return;let a=this.cell,o=this.data;for(let s=Math.floor((e-n)/a);s<=Math.floor((e+n)/a);s++)for(let c=Math.floor((t-n)/a);c<=Math.floor((t+n)/a);c++){let a=this.cells.get(this.key(s,c));if(a)for(let s of a){let a=this.breakable.get(s);if(!a)continue;let c=s*5;Math.hypot(e-o[c],t-o[c+1])>n+o[c+4]+.1||(o[c+4]=-1,this.breakable.delete(s),a(r,i))}}}push(e,t){let n=this.cells.get(e);n||this.cells.set(e,n=[]),n.push(t)}finalize(){this.data=this.segs}raycast(e,t,n,r){let i=this.segs,a=this.cell,o=Math.hypot(n-e,r-t),s=Math.max(1,Math.ceil(o/(a*.5))),c=new Set,l=null;for(let o=0;o<=s;o++){let u=e+(n-e)*o/s,d=t+(r-t)*o/s,f=this.cells.get(this.key(Math.floor(u/a),Math.floor(d/a)));if(f)for(let a of f){if(c.has(a))continue;c.add(a);let o=a*5;if(i[o+4]!==0)continue;let s=i[o],u=i[o+1],d=i[o+2],f=i[o+3],p=n-e,m=r-t,h=d-s,g=f-u,_=p*g-m*h;if(Math.abs(_)<1e-9)continue;let v=((s-e)*g-(u-t)*h)/_,y=((s-e)*m-(u-t)*p)/_;v>=0&&v<=1&&y>=0&&y<=1&&(!l||v<l.t)&&(l={t:v,x:e+p*v,z:t+m*v,ax:s,az:u,bx:d,bz:f})}}return l}resolveCircle(e,t,n){let r=this.cell,i=this.data,a=Math.floor((e.x-t)/r),o=Math.floor((e.x+t)/r),s=Math.floor((e.z-t)/r),c=Math.floor((e.z+t)/r),l=!1;n.x=0,n.z=0;for(let r=a;r<=o;r++)for(let a=s;a<=c;a++){let o=this.cells.get(this.key(r,a));if(o)for(let r of o){let a=r*5,o=i[a],s=i[a+1],c=i[a+2],u=i[a+3],d=i[a+4];if(d<0)continue;let f=c-o,p=u-s,m=f*f+p*p,h=m>0?((e.x-o)*f+(e.z-s)*p)/m:0;h=h<0?0:h>1?1:h;let g=o+h*f,_=s+h*p,v=e.x-g,y=e.z-_,b=Math.hypot(v,y),x=t+d;if(b<x&&b>1e-6){v/=b,y/=b;let t=x-b;e.x+=v*t,e.z+=y*t,n.x+=v,n.z+=y,l=!0}}}if(!l)return null;let u=Math.hypot(n.x,n.z)||1;return n.x/=u,n.z/=u,n}},ja=class{constructor(e,t=40){this.cell=t,this.cells=new Map,this.segs=[];for(let n of e)for(let e=0;e<n.p.length-2;e+=2){let r={ax:n.p[e],az:n.p[e+1],bx:n.p[e+2],bz:n.p[e+3],road:n},i=Math.floor(Math.min(r.ax,r.bx)/t),a=Math.floor(Math.max(r.ax,r.bx)/t),o=Math.floor(Math.min(r.az,r.bz)/t),s=Math.floor(Math.max(r.az,r.bz)/t);for(let e=i;e<=a;e++)for(let t=o;t<=s;t++){let n=e*131071+t,i=this.cells.get(n);i||this.cells.set(n,i=[]),i.push(r)}}}nearest(e,t,n=60,r=null){let i=this.cell,a=Math.ceil(n/i),o=Math.floor(e/i),s=Math.floor(t/i),c=null,l=n;for(let n=o-a;n<=o+a;n++)for(let i=s-a;i<=s+a;i++){let a=this.cells.get(n*131071+i);if(a)for(let n of a){if(r&&!r(n.road))continue;let i=n.bx-n.ax,a=n.bz-n.az,o=i*i+a*a,s=o>0?((e-n.ax)*i+(t-n.az)*a)/o:0;s=Math.max(0,Math.min(1,s));let u=n.ax+s*i,d=n.az+s*a,f=Math.hypot(e-u,t-d);f<l&&(l=f,c={x:u,z:d,dist:f,road:n.road,heading:Math.atan2(i,a)})}}return c}},Ma=4.5981,Na=-74.076,Pa=[.4706,-.8823],Fa=[.8823,.4706],Ia={capitolio:[-138,-80,-52,52],catedral:[14,62,75,143],justicia:[78,140,-50,52],lievano:[-60,60,-118,-70]},La=[-72,66,-56,56];function Ra(e){let t=(Na-e.meta.lon0)*e.meta.mx,n=-(Ma-e.meta.lat0)*e.meta.mz;return{ox:t,oz:n,toWorld:(e,r)=>[t+Pa[0]*e+Fa[0]*r,n+Pa[1]*e+Fa[1]*r],toLocal:(e,r)=>[(e-t)*Pa[0]+(r-n)*Pa[1],(e-t)*Fa[0]+(r-n)*Fa[1]]}}function za(e){let{toLocal:t}=Ra(e),n=(e,t)=>Object.values(Ia).some(([n,r,i,a])=>e>n-2&&e<r+2&&t>i-2&&t<a+2);e.buildings=e.buildings.filter(e=>{let r=e.p,i=0,a=0;for(let e=0;e<r.length;e+=2)i+=r[e],a+=r[e+1];let[o,s]=t(i/(r.length/2),a/(r.length/2));return!n(o,s)})}var Ba=(e,t=null)=>new Oe({color:e,map:t});function Va(e,t,{hf:n,collision:r,stoneTex:i}){let{ox:a,oz:o,toWorld:s}=Ra(t),c=new N;c.position.set(a,0,o),c.rotation.y=Math.atan2(-Fa[1],Fa[0]),e.add(c);let l=(e,t,n,r,i,a,o,s=null)=>{let l=new U(s||new F(i-r,o-a,n-t),e);return l.position.set((r+i)/2,(a+o)/2,-(t+n)/2),l.castShadow=l.receiveShadow=!0,c.add(l),l},u=([e,t,r,i])=>{let a=1/0;for(let o of[e,(e+t)/2,t])for(let e of[r,(r+i)/2,i])a=Math.min(a,n(...s(o,e)));return a-.5},p=(e,t,n,i)=>{let[a,o]=s(e,t),[c,l]=s(n,i);r.add(a,o,c,l)},m=([e,t,n,r])=>{p(e,n,t,n),p(t,n,t,r),p(t,r,e,r),p(e,r,e,n)},g=Ba(`#20262c`),_=Ba(`#2e3a44`),v={frame:[],glass:[]},y=(e,t,n,r,i,a,o,s)=>{let[c,l]=n<r?[n,r]:[r,n],[u,d,f,p]=t===`u`?[c,l,i,a]:[i,a,c,l],m=new F(p-f,s-o,d-u);m.translate((f+p)/2,(o+s)/2,-(u+d)/2),e.push(m)},b=(e,t,n,r,i,a,o)=>{let s=e=>t+n*e,c=r-a/2,l=r+a/2,u=.16;y(v.glass,e,s(-.1),s(.03),c,l,i,i+o),y(v.frame,e,s(-.05),s(.16),c-u,c,i-.05,i+o+u),y(v.frame,e,s(-.05),s(.16),l,l+u,i-.05,i+o+u),y(v.frame,e,s(-.05),s(.22),c-u-.1,l+u+.1,i+o,i+o+.3),y(v.frame,e,s(-.05),s(.3),c-u-.08,l+u+.08,i-.22,i-.02),y(v.frame,e,s(.02),s(.08),r-.04,r+.04,i,i+o),y(v.frame,e,s(.02),s(.08),c,l,i+o*.66-.04,i+o*.66+.04)},x=(e,t,n,r,i,a,o,s)=>{for(let c=n+s/2;c<r-a/2;c+=s)b(`u`,e,t,c,i,a,o)},S=(e,t,n,r,i,a,o,s)=>{for(let c=n+s/2;c<r-a/2;c+=s)b(`v`,e,t,c,i,a,o)},C=[];{let[e,t,r,i]=La,a=new oe(i-r,t-e,24,24);a.rotateX(-Math.PI/2);let o=a.attributes.position,l=a.attributes.uv;for(let a=0;a<o.count;a++){let c=o.getX(a)+(r+i)/2,u=-o.getZ(a)+(e+t)/2;o.setXYZ(a,c,n(...s(u,c))+.07,-u),l.setXY(a,c/2.4,u/2.4)}a.computeVertexNormals();let u=new U(a,Ba(`#ffffff`,Ha()));u.receiveShadow=!0,c.add(u)}{let e=Ia.capitolio,[t,n,i,a]=e,o=u(e),c=Ba(`#aea795`),d=Ba(`#9d957f`);n-4;let f=-118;l(c,t,f,i,a,o,o+19),l(c,f,n,i,-24,o,o+19),l(c,f,n,24,a,o,o+19),l(d,t-.6,f,i-.6,a+.6,o+19,o+19+1.6),l(d,f,n+.6,i-.6,-24,o+19,o+19+1.6),l(d,f,n+.6,24,a+.6,o+19,o+19+1.6);let m=new vt(.75,.9,13.5,14);for(let e of[n-1.5,n-6])for(let t=-22;t<=22.01;t+=44/9){l(c,e-.9,e+.9,t-.9,t+.9,o+2.2,o+15.7,m);let[n,i]=s(e,t);r.add(n,i,n,i,.95)}l(d,n-7.5,n,-24,24,o+15.7,o+19+1.6),l(d,n-8,n+3,i+20,a-20,o,o+2.2),l(d,n,n+1.5,i+22,a-22,o,o+1.1);for(let e of[4,11])x(n,1,i,-24,o+e,1.6,3.6,4.6),x(n,1,24,a,o+e,1.6,3.6,4.6),S(a,1,t,n,o+e,1.6,3.6,4.6),S(i,-1,t,n,o+e,1.6,3.6,4.6);p(n,i,n,-24),p(n,24,n,a),p(n,a,t,a),p(t,a,t,i),p(t,i,n,i),p(n,-24,f,-24),p(f,-24,f,24),p(f,24,n,24);let[h,g]=s(n+4,0);C.push({n:`Capitolio Nacional`,x:h,z:g})}{let e=Ia.catedral,[t,n,r,i]=e,a=u(e),o=Ba(`#b3ab9a`),p=Ba(`#a1988a`),v=Ba(`#5f646b`),y=Ba(`#7f888b`),b=(t+n)/2,x=n-t;l(o,t,n,r,r+8,a,a+27),l(o,t+6,n-6,r+8,i,a,a+23),l(o,t,n,r+8,i,a,a+14);let S=(x-11)/2+.6,w=new f(new ae([new h(-S,0),new h(S,0),new h(0,6.5)]),{depth:i-r-8,bevelEnabled:!1});w.rotateY(Math.PI/2);let T=new U(w,v);T.position.set(r+8,a+23,-b),T.castShadow=T.receiveShadow=!0,c.add(T);let E=new ae([new h(-x*.32,0),new h(x*.32,0),new h(0,7)]),D=new f(E,{depth:1.5,bevelEnabled:!1});D.rotateY(-Math.PI/2);let O=new U(D,p);O.position.set(r+.6,a+27,-b),O.castShadow=!0,c.add(O),l(p,t-.5,n+.5,r-.6,r+1,a+26,a+27.4);for(let[e,t,n]of[[0,4.2,9],[-12,3,7],[12,3,7]])l(g,b+e-t/2,b+e+t/2,r-.15,r+.1,a+1.2,a+1.2+n);for(let e of[-12,0,12])l(_,b+e-1.2,b+e+1.2,r-.15,r+.1,a+14,a+20);for(let e of[-18,-6,6,18])l(p,b+e-.8,b+e+.8,r-.6,r,a,a+26);for(let e of[-1,1]){let i=e<0?t+4.5:n-4.5;l(o,i-4.5,i+4.5,r,r+9,a,a+36),l(p,i-5,i+5,r-.5,r+9.5,a+36,a+37.2),l(o,i-3.4,i+3.4,r+1.1,r+7.9,a+37.2,a+44),l(g,i-1,i+1,r+.95,r+1.1,a+38.5,a+42.5);let s=l(y,i-3.4,i+3.4,r+1.1,r+7.9,a+44,a+47.4,new d(3.4,16,8,0,Math.PI*2,0,Math.PI/2));s.position.y=a+44,l(Ba(`#d8c27a`),i-.15,i+.15,r+4.35,r+4.65,a+47.2,a+50.2),l(Ba(`#d8c27a`),i-.15,i+.15,r+3.8,r+5.2,a+48.8,a+49.1)}m(e);let[ee,te]=s(b,r-4);C.push({n:`Catedral Primada`,x:ee,z:te})}{let e=Ia.justicia,[t,n,r,i]=e,a=u(e);l(Ba(`#9c9384`),t,n,r,i,a,a+24),l(Ba(`#a69c8c`),t-.4,n+.4,r-.4,i+.4,a+24,a+25.2);for(let e of[5,12,18])x(t,-1,r,i,a+e,.9,4.2,3.2);l(g,t-.15,t+.1,-6,6,a+.5,a+4.5);for(let e of[5,12,18])S(i,1,t,n,a+e,.9,4.2,3.2),S(r,-1,t,n,a+e,.9,4.2,3.2);m(e)}{let e=Ia.lievano,[t,n,r,i]=e,a=u(e),o=Ba(`#c9c1b0`),c=Ba(`#3f454f`);l(o,t,n,r,i,a,a+17),l(Ba(`#d9cfba`),t-.4,n+.4,r-.4,i+.4,a+17,a+17.8);let d=new vt(Math.SQRT1_2*(i-r-4),Math.SQRT1_2*(i-r),5,4,1);d.rotateY(Math.PI/4),l(c,t,n,r,i,a+17.8,a+22.8,d).scale.set(1,1,(n-t)/(i-r));for(let e=t+5;e<n-3;e+=6.5)l(o,e-1,e+1,i-1.5,i+.2,a+18,a+21);for(let e=t+3;e<n-2;e+=5)l(g,e-1.6,e+1.6,i-.1,i+.15,a+.3,a+4.2);for(let e of[6.5,11.5])S(i,1,t,n,a+e,1.5,3.2,5);m(e);let[f,p]=s(0,i+4);C.push({n:`Palacio Liévano`,x:f,z:p})}let w=new U(tt(v.frame),Ba(`#ddd6c6`)),T=new U(tt(v.glass),new H({color:`#4d5a66`,roughness:.12,metalness:.55}));for(let e of[w,T])e.castShadow=e.receiveShadow=!0,c.add(e);return C}function Ha(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`);t.fillStyle=`#5f5a52`,t.fillRect(0,0,512,512);let n=7,r=()=>(n=n*16807%2147483647)/2147483647;for(let e=0;e<4;e++)for(let n=0;n<4;n++){let i=.82+r()*.22,a=r()*10;t.fillStyle=`rgb(${Math.round(150*i+a)},${Math.round(144*i+a*.6)},${Math.round(134*i)})`,t.fillRect(n*128+3,e*128+3,122,122)}for(let e=0;e<9e3;e++){let e=r()*.12;t.fillStyle=r()<.5?`rgba(255,255,255,${e})`:`rgba(30,25,20,${e})`,t.fillRect(r()*512,r()*512,1+r()*2,1+r()*2)}let i=new je(e);return i.colorSpace=mt,i.wrapS=i.wrapT=De,i.anisotropy=16,i}function Ua(e){let t=e.length/2,n=null;for(let r=0;r<t;r++){let i=(r+1)%t,a=Math.atan2(e[i*2+1]-e[r*2+1],e[i*2]-e[r*2]),o=Math.cos(a),s=Math.sin(a),c=1/0,l=-1/0,u=1/0,d=-1/0;for(let n=0;n<t;n++){let t=e[n*2],r=e[n*2+1],i=t*o+r*s,a=-t*s+r*o;c=Math.min(c,i),l=Math.max(l,i),u=Math.min(u,a),d=Math.max(d,a)}let f=(l-c)*(d-u);if(!n||f<n.area){let e=(c+l)/2,t=(u+d)/2;n={area:f,cx:e*o-t*s,cz:e*s+t*o,ux:o,uz:s,L:l-c,W:d-u}}}return n.W>n.L&&([n.L,n.W]=[n.W,n.L],[n.ux,n.uz]=[-n.uz,n.ux]),n}function Wa(e,t,n,r=4,i=4){let a=new F(e,t,n),o=a.attributes.uv,s=[[n,t],[n,t],[e,n],[e,n],[e,t],[e,t]];for(let e=0;e<6;e++)for(let t=0;t<4;t++){let n=e*4+t;o.setXY(n,o.getX(n)*s[e][0]/r,o.getY(n)*s[e][1]/i)}return a}function Ga(e,t,n){let r=e/2,i=n/2,a=[-r,0,-i,-r,0,i,0,t,i,-r,0,-i,0,t,i,0,t,-i,r,0,i,r,0,-i,0,t,-i,r,0,i,0,t,-i,0,t,i,-r,0,i,r,0,i,0,t,i,r,0,-i,-r,0,-i,0,t,-i],o=new ut;return o.setAttribute(`position`,new v(a,3)),o.computeVertexNormals(),o}var Ka=(e,t=null)=>new Oe({color:e,map:t});function qa(e,t,n,r,i,a){let o=new U(t,n);return o.position.set(r,i,a),o.castShadow=!0,o.receiveShadow=!0,e.add(o),o}function Ja(e,t,n){let r=new N,i=Ka(n.stone,n.tex.gothic),a=Ka(n.roof),o=t*.5,s=e*.82,c=-e*.09;qa(r,Wa(o,n.naveH,s,4,6),i,0,n.naveH/2,c),qa(r,Ga(o+.6,n.naveH*.4,s),a,0,n.naveH,c);for(let e of[-1,1])qa(r,Wa(t*.25,n.naveH*.6,s*.94,4,6),i,e*t*.375,n.naveH*.3,c),qa(r,Ga(t*.25+.4,2.2,s*.94),a,e*t*.375,n.naveH*.6,c);qa(r,new vt(o/2,o/2,n.naveH,10,1,!1,Math.PI/2,Math.PI),i,0,n.naveH/2,c-s/2);let l=Math.min(t*.36,n.towerW),u=e/2-l/2;qa(r,Wa(l,n.towerH,l,4,6),i,0,n.towerH/2,u),qa(r,new F(l+.8,1,l+.8),i,0,n.towerH,u),qa(r,new ye(l*.52,n.spireH,8),Ka(n.spire),0,n.towerH+n.spireH/2,u);for(let[e,t]of[[-1,-1],[1,-1],[-1,1],[1,1]])qa(r,new ye(.6,5,6),i,e*l/2,n.towerH+2.5,u+t*l/2);qa(r,new F(.25,3,.25),Ka(`#d8c27a`),0,n.towerH+n.spireH+1.4,u),qa(r,new F(1.4,.25,.25),Ka(`#d8c27a`),0,n.towerH+n.spireH+1.8,u);let d=qa(r,new Ze(l*.3,16),Ka(`#2c3947`),0,n.towerH*.45,e/2+.02);d.castShadow=!1;let f=qa(r,new oe(l*.4,5),Ka(`#3a2c22`),0,2.5,e/2+.02);return f.castShadow=!1,r}function Ya(e,t,n){let r=new N,i=Ka(n.wall),a=Ka(`#9c4a36`);qa(r,new F(t*.7,11,e*.85),i,0,5.5,-e*.07),qa(r,Ga(t*.7+.8,4.5,e*.85),a,0,11,-e*.07);let o=Math.min(t*.34,7),s=e/2-o/2;return qa(r,new F(o,n.towerH,o),i,0,n.towerH/2,s),qa(r,new F(o*.75,4,o*.75),i,0,n.towerH+2,s),qa(r,new d(o*.42,12,8,0,Math.PI*2,0,Math.PI/2),Ka(`#c8c2b6`),0,n.towerH+4,s),qa(r,new F(.3,2.6,.3),Ka(`#d8c27a`),0,n.towerH+4+o*.42+1.2,s),qa(r,new F(1.3,.3,.3),Ka(`#d8c27a`),0,n.towerH+4+o*.42+1.6,s),r}function Xa(e,t){let n=new N;return qa(n,new vt(e,e,e*.8,16),Ka(`#d9d1c0`),0,e*.4,0),qa(n,new d(e,16,10,0,Math.PI*2,0,Math.PI/2),Ka(t),0,e*.8,0),qa(n,new vt(e*.18,e*.18,e*.5,8),Ka(`#d9d1c0`),0,e*1.95,0),qa(n,new F(.25,2.2,.25),Ka(`#d8c27a`),0,e*2.2+1.1,0),qa(n,new F(1.1,.25,.25),Ka(`#d8c27a`),0,e*2.2+1.5,0),n}function Za(){let e=new N,t=Ka(`#f3f0e8`);qa(e,new F(6,6,6),Ka(`#b9b5ac`),0,3,0);let n=[[2.4,0],[2.3,2],[1.9,6],[1.5,9.5],[1.25,11.2],[1.6,11.8],[1.1,12.6],[.5,13]].map(([e,t])=>new h(e,t));qa(e,new $e(n,16),t,0,6,0),qa(e,new d(1.05,12,10),t,0,19.9,0);for(let n of[-1,1]){let r=qa(e,new vt(.35,.45,4.2,8),t,n*2.1,16.6,.3);r.rotation.z=n*1.05}return qa(e,new E(1.5,.12,6,24),Ka(`#e3c76a`),0,20.2,-.3),e}function Qa(e){let t=new N,n=Ka(`#a39f96`),r=Ka(`#5b4a33`);if(e===`bust`)qa(t,new F(.9,1.6,.9),n,0,.8,0),qa(t,new F(.8,.45,.45),r,0,1.82,0),qa(t,new d(.26,10,8),r,0,2.3,0);else if(e===`sculpture`)qa(t,new F(1.4,.6,1.4),n,0,.3,0),qa(t,new O(.55,.16,48,8),r,0,1.6,0);else{qa(t,new F(1.6,2.4,1.6),n,0,1.2,0),qa(t,new F(1.9,.25,1.9),n,0,2.5,0),qa(t,new vt(.28,.36,1.6,8),r,0,3.45,0),qa(t,new vt(.34,.3,.6,8),r,0,4.4,0),qa(t,new d(.22,10,8),r,0,4.95,0);let e=qa(t,new vt(.08,.08,.8,6),r,.35,4.55,.1);e.rotation.z=-.9}return t}function $a(e,t,{hf:n,collision:r,roadIndex:i,tex:a,inBoundary:o}){let s=[],c=(e,n)=>[(n-t.meta.lon0)*t.meta.mx,-(e-t.meta.lat0)*t.meta.mz],l=e=>{let t=1/0;for(let r=0;r<e.length;r+=2)t=Math.min(t,n(e[r],e[r+1]));return t},u=e=>{let t=[1,-1].map(t=>{let n=e.cx+e.ux*t*(e.L/2),r=e.cz+e.uz*t*(e.L/2),a=i.nearest(n,r,150,e=>e.r>=2);return{s:t,d:a?a.dist:999}}),n=t[0].d<=t[1].d?1:-1;return Math.atan2(e.ux*n,e.uz*n)},d=(t,n,r,i)=>{t.position.set(n.cx,r,n.cz),t.rotation.y=i,e.add(t)},f=(t,n,r,i)=>{let a=new K,o=new K;Zi(a,o,t,n,null,null,r);let s=new U(a.build(),i.wall),c=new U(o.build(),i.roof);for(let t of[s,c])t.castShadow=t.receiveShadow=!0,e.add(t)},p=e=>{let t=e.length/2;for(let n=0;n<t;n++){let i=(n+1)%t;r.add(e[n*2],e[n*2+1],e[i*2],e[i*2+1])}};for(let r of t.landmarks){let t=r.p,i=Ua(t),m=l(t),h={n:r.n,x:i.cx,z:i.cz};switch(r.k){case`lourdes`:{let e=Math.sign(-i.ux)||1;d(io(i.L,i.W,a),i,m,Math.atan2(i.ux*e,i.uz*e))}h.n=`Iglesia de Lourdes`;break;case`porciuncula`:d(Ja(i.L,i.W,{tex:a,stone:`#978c80`,roof:`#4a4f57`,spire:`#5f6166`,naveH:20,towerW:8,towerH:34,spireH:30}),i,m,u(i));break;case`seminario`:{f(t,m+13.5,m,{wall:Ka(`#a45a3f`,a.facade),roof:Ka(`#8e4b36`)});let n=Xa(7.5,`#c7bfae`);n.position.set(i.cx,m+13.5,i.cz),e.add(n);break}case`andino`:{let n=m+22;f(t,n,m,{wall:new Oe({map:eo(a.mall,8,5.5)}),roof:Ka(`#9d988e`)}),r.top=n,r.base=m;let o=to(`ANDINO`),s=u(i);o.position.set(i.cx+Math.sin(s)*(i.L/2-4),n+2.2,i.cz+Math.cos(s)*(i.L/2-4)),o.rotation.y=s,e.add(o),h.n=`Centro Andino`;break}case`colpatria`:f(t,m+192,m,{wall:new Oe({map:eo(a.glass,3,3.9)}),roof:Ka(`#56616b`)}),r.top=m+192,r.base=m,qa(e,new vt(.4,.8,24,8),Ka(`#c9ced2`),i.cx,m+204,i.cz);break;case`torres-parque`:f(t,m+(r.h||63),m,{wall:Ka(`#a35437`,a.facade),roof:Ka(`#8a4a33`)}),r.top=m+(r.h||63),r.base=m;break;case`monserrate`:{let e=Ya(i.L,i.W,{wall:`#f4f1ea`,towerH:20});e.scale.setScalar(1.6),d(e,i,m,u(i)),h.n=`Monserrate`;break}case`guadalupe`:{d(Ya(i.L,i.W,{wall:`#f4f1ea`,towerH:9}),i,m,u(i));let[t,r]=c(4.59143,-74.05458),a=Za();a.scale.setScalar(1.5),a.position.set(t,n(t,r)-.5,r),a.rotation.y=Math.atan2(-t,-r),e.add(a),h.n=`Guadalupe`;break}}o(i.cx,i.cz)&&p(t),h.n&&s.push(h)}s.push(...Va(e,t,{hf:n,collision:r,stoneTex:no()}));for(let a of t.monuments){let t=Qa(a.t),o=i.nearest(a.x,a.z,80);t.position.set(a.x,n(a.x,a.z)-.1,a.z),o&&(t.rotation.y=Math.atan2(o.x-a.x,o.z-a.z)),t.userData.monument=!0,e.add(t),r.add(a.x,a.z,a.x,a.z,a.t===`bust`?.6:1.1)}return s}function eo(e,t,n){let r=e.clone();return r.repeat.set(4/t,3.2/n),r.needsUpdate=!0,r}function to(e){let t=document.createElement(`canvas`);t.width=512,t.height=128;let n=t.getContext(`2d`);n.fillStyle=`#1f2b36`,n.fillRect(0,0,512,128),n.fillStyle=`#ffffff`,n.font=`600 84px Georgia, serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,256,68);let r=new je(t);return r.colorSpace=mt,new U(new F(14,3.5,.4),[Ka(`#1f2b36`),Ka(`#1f2b36`),Ka(`#1f2b36`),Ka(`#1f2b36`),new I({map:r}),Ka(`#1f2b36`)])}function no(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#efe6d6`,t.fillRect(0,0,256,256);for(let e=0;e<8;e++)for(let n=-1;n<5;n++){let r=n*64+(e%2?32:0),i=e*32,a=.9+(e*5+n*3)%7/50;t.fillStyle=`rgb(${Math.round(245*a)},${Math.round(236*a)},${Math.round(220*a)})`,t.fillRect(r+2,i+2,60,28)}for(let e=0;e<5e3;e++)t.fillStyle=`rgba(${Math.random()<.5?`255,255,255`:`90,70,40`},${Math.random()*.08})`,t.fillRect(Math.random()*256,Math.random()*256,2,2);let n=new je(e);return n.colorSpace=mt,n.wrapS=n.wrapT=De,n.anisotropy=16,n}function ro(e,t){let n=new ae;return n.moveTo(-e/2,0),n.lineTo(-e/2,t-e*.55),n.quadraticCurveTo(-e/2,t,0,t+.05),n.quadraticCurveTo(e/2,t,e/2,t-e*.55),n.lineTo(e/2,0),n.lineTo(-e/2,0),new o(n,8)}function io(e,t,n){let r=new N,i=no(),a=new H({color:`#d2ac72`,map:i,roughness:.85}),o=new H({color:`#b8925c`,map:i,roughness:.9}),s=new H({color:`#c9a56d`,map:n.gothic,roughness:.85}),c=new H({color:`#4a4f57`,roughness:.7}),l=new H({color:`#5a3b24`,roughness:.8}),u=new H({color:`#1f2630`,roughness:.3,metalness:.2}),f=new H({color:`#f1efe8`,roughness:.5}),p=new H({color:`#d9b04a`,roughness:.3,metalness:.8}),m=(e,t,n,i,a,o=0)=>{let s=new U(e,t);return s.position.set(n,i,a),s.rotation.y=o,s.castShadow=s.receiveShadow=!0,r.add(s),s},h=(e,t,n,r,i=.55)=>{m(new vt(i,i,r*.35,8),a,e,t+r*.175,n),m(new ye(i*.95,r*.65,8),a,e,t+r*.35+r*.325,n)};t=Math.max(t,22);let g=Math.min(t*.3,10),_=e/2;m(Wa(t*.55,21,e*.86,4,6),s,0,10.5,-e*.07),m(Ga(t*.55+.8,8,e*.86),c,0,21,-e*.07);for(let n of[-1,1])m(Wa(t*.22,13,e*.82,4,6),s,n*t*.385,6.5,-e*.09),m(Ga(t*.22+.4,3,e*.82),c,n*t*.385,13,-e*.09);m(Wa(t,17,5,3,3),a,0,8.5,_-2.5),m(new F(t+.6,.8,5.6),o,0,17.2,_-2.5);let v=g/2+(t/2-g/2)/2,y=(t-g)/2-2.2;for(let e of[-1,1]){m(Ga(y,6.5,2.2),a,e*v,17.6,_-1.1),h(e*v,24,_-1.1,4,.45),m(ro(y*.62,9),o,e*v,0,_+.03),m(ro(y*.42,7),l,e*v,0,_+.06),m(ro(1.6,4.2),u,e*v,10.5,_+.04);for(let[n,r,i]of[[e*(t/2-.2),1,21],[e*(g/2+1),.75,19]])m(new vt(r,r*1.1,i,8),a,n,i/2,_-.4),h(n,i,_-.4,6.5,r*.85)}let b=_-g/2+1.2;m(Wa(g,31,g+1,3,3),a,0,15.5,b);for(let e of[-1,1])for(let t of[-1,1])m(new F(.9,31,.9),o,e*g/2,15.5,b+t*(g+1)/2);let x=g-1.4;m(Wa(x,10,x,3,3),a,0,36,b),m(new F(g+.5,.7,g+1.5),o,0,31.2,b),m(new F(x+.8,1.3,x+.8),o,0,41.5,b);for(let e=-2;e<=2;e++)for(let[t,n]of[[e*x/5,x/2+.3],[e*x/5,-x/2-.3],[x/2+.3,e*x/5],[-x/2-.3,e*x/5]])m(new F(.35,1.1,.35),a,t,42.7,b+n);for(let e of[-1,1])h(e*x/2,42.1,b+x/2,10,.7),h(e*x/2,42.1,b-x/2,7.5,.6),h(e*g/2,31.5,b+(g+1)/2,5,.5),h(e*g/2,31.5,b-(g+1)/2,5,.5);let S=b+(g+1)/2+.02;m(ro(6.2,10.5),o,0,0,S),m(ro(4.4,8.4),l,0,0,S+.03);let C=m(new Ze(1.7,24),u,0,13.4,S);m(new E(1.8,.18,6,24),o,0,13.4,S+.05),m(ro(2.3,7.5),u,0,16.3,S),m(new Ze(1.15,24),f,0,28,S),m(new F(.1,.8,.05),u,0,28.3,S+.04),m(new F(.6,.1,.05),u,.25,28,S+.04);for(let[e,t,n]of[[0,x/2+.02,0],[0,-x/2-.02,Math.PI],[x/2+.02,0,Math.PI/2],[-x/2-.02,0,-Math.PI/2]])for(let r of[-.95,.95]){let i=n===0||n===Math.PI?r:0,a=n===0||n===Math.PI?0:r;m(ro(1.2,6),u,e+i,32.8,b+t+a,n)}return m(new F(1.2,2.2,1.2),o,g/2+2.6,1.1,S+1.2),m(new vt(.28,.45,1.6,10),p,g/2+2.6,3,S+1.2),m(new d(.22,10,8),p,g/2+2.6,4,S+1.2),C.castShadow=!1,r}var ao=36,oo=(e,t)=>{let n=(t+(e?ao/2:0))%ao;return n<14?`green`:n<17?`yellow`:`red`};function so(e,{hf:t,collision:n,roadIndex:r}){let i=[],a=e.signals;for(let e=0;e<a.length;e+=2){let o=a[e],s=a[e+1],c=r.nearest(o,s,20);if(!c)continue;let l=c.road,u=Math.sin(c.heading),d=Math.cos(c.heading),f=-d,p=u,m=l.w/2+1.1,h=c.x+f*m,g=c.z+p*m,_=Math.min(l.w*(l.o?.75:.45)+1.2,9),v=Math.abs(u)>Math.abs(d)?0:1,y={px:h,pz:g,py:t(h,g),yaw:c.heading,rx:f,rz:p,armLen:_,grp:v,fallen:!1,tile:null};i.push(y),n.addBreakable(h,g,.25,(e,t)=>{y.fallen=!0,y.tile?.refill(y,e,t)})}let o=document.createElement(`canvas`);o.width=o.height=64;{let e=o.getContext(`2d`);e.fillStyle=`#f2c200`,e.fillRect(0,0,64,64),e.fillStyle=`#141414`;for(let t=-64;t<128;t+=32)e.beginPath(),e.moveTo(t,0),e.lineTo(t+16,0),e.lineTo(t+16+64,64),e.lineTo(t+64,64),e.fill()}let c=new je(o);c.colorSpace=mt,c.wrapS=c.wrapT=De,c.repeat.set(2,1);let l=new H({map:c,roughness:.5}),u=new vt(.11,.14,6.9,10);u.translate(0,3.45,0);let d=new vt(.17,.19,1.3,12);d.translate(0,.65,0);let f=new vt(.07,.1,1,8);f.rotateZ(Math.PI/2),f.translate(.5,0,0);let p=new F(.5,1.45,.32),h=new F(.78,1.72,.03),g=new Ze(.18,14),_=new I({color:`#ffffff`}),v={red:new L(`#ff2a1f`),yellow:new L(`#ffc21a`),green:new L(`#2dff6a`)},y={red:new L(`#3a1512`),yellow:new L(`#3a2e10`),green:new L(`#10301a`)},b=new Set,x=0,C=[`red`,`yellow`,`green`],w=e=>{e.alive.forEach((t,n)=>{let r=oo(t.grp,x);for(let t=0;t<6;t++){let i=C[t%3];e.lamps.setColorAt(n*6+t,i===r?v[i]:y[i])}}),e.lamps.instanceColor&&(e.lamps.instanceColor.needsUpdate=!0)},T=new H({vertexColors:!0,roughness:.45,metalness:.3}),E=new L(`#f2c200`),D=new L(`#16181b`),O=(e,t,n,r,i,a)=>{let o=new Xe,c=new s,l=new S,d=new S,m=new S(0,1,0),g=new S(1,1,1),_=Math.atan2(-t.rz,-t.rx);c.setFromAxisAngle(m,-_),ia(e,u,o.compose(d.set(n,r,i),c,g),E),ia(e,f,o.compose(d.set(n,r+6.6,i),c,l.set(t.armLen,1,1)),E);let v=t.yaw+Math.PI,y=Math.sin(v),b=Math.cos(v);c.setFromAxisAngle(m,v),[[n-t.rx*t.armLen,r+5.7,i-t.rz*t.armLen],[n+y*.3,r+3.3,i+b*.3]].forEach(([t,n,r],i)=>{ia(e,p,o.compose(d.set(t,n,r),c,g),D),ia(e,h,o.compose(d.set(t-y*.17,n,r-b*.17),c,g),D),a&&[.46,0,-.46].forEach((e,s)=>a(i*3+s,o.compose(d.set(t+y*.17,n+e,r+b*.17),c,g)))})};function ee(e,t=null,n=0,r=0){let i=e.g;for(let e of i.children.slice())i.remove(e),e.geometry&&!e.userData.sharedGeometry&&e.geometry.dispose();let a=e.list.filter(e=>!e.fallen);e.alive=a;let o=new K,c=new K,u=new m(g,_,Math.max(1,a.length*6));u.count=a.length*6;let f=new Xe,p=new s,h=new S,y=new S(0,1,0),b=new S(1,1,1);a.forEach((e,t)=>O(o,e,e.px,e.py,e.pz,(e,n)=>u.setMatrixAt(t*6+e,n)));for(let a of e.list)if(p.setFromAxisAngle(y,-Math.atan2(-a.rz,-a.rx)),ia(c,d,f.compose(h.set(a.px,a.py,a.pz),p,b)),a.fallen){let e=new K;O(e,a,0,0,0,null),Da(i,e.build(),T,a.px,a.py,a.pz,a===t?n:-a.rx,a===t?r:-a.rz,a!==t)}let x=new U(o.build(),T),C=new U(c.build(),l);for(let e of[x,C])e.castShadow=!0,e.receiveShadow=!0,i.add(e);u.userData.sharedGeometry=!0,a.length&&u.setColorAt(0,v.red),u.computeBoundingSphere(),i.add(u),e.lamps=u,a.length&&w(e)}function te(e){let t=new N,n={list:e,g:t,alive:e,lamps:null,refill:(e,t,r)=>ee(n,e,t,r)};for(let t of e)t.tile=n;return ee(n),b.add(n),t.userData.onDispose=()=>{b.delete(n);for(let t of e)t.tile===n&&(t.tile=null)},t}let ne=``;function k(e){Oa(Math.min(.1,Math.max(0,e-x))),x=e;let t=oo(0,e)+oo(1,e);if(t!==ne){ne=t;for(let e of b)w(e)}}function re(e){let t=new Map;for(let n of i){let r=`${Math.floor(n.px/e)},${Math.floor(n.pz/e)}`;t.has(r)||t.set(r,[]),t.get(r).push(n)}return t}return{items:i,byTile:re,buildTile:te,update:k}}var co={oxxo:[`#d52b1e`,`#ffd200`],mcdonalds:[`#da291c`,`#ffc72c`],d1:[`#e30613`,`#ffffff`],ara:[`#ff6a13`,`#ffffff`],carulla:[`#0a7a3d`,`#ffffff`],exito:[`#ffd500`,`#1b1b1b`],olimpica:[`#d0021b`,`#ffffff`],juanvaldez:[`#3b2416`,`#f2e6d0`],farmatodo:[`#0056a4`,`#ffffff`],cruzverde:[`#ffffff`,`#00843d`],colsubsidio:[`#0077c8`,`#ffffff`],bancolombia:[`#1a1a1a`,`#fdda24`],davivienda:[`#e1111c`,`#ffffff`],bbva:[`#004481`,`#ffffff`],bdb:[`#003b71`,`#ffffff`],avvillas:[`#0033a0`,`#ffffff`],occidente:[`#0055a5`,`#ffffff`],cajasocial:[`#003da5`,`#ffffff`],popular:[`#008d36`,`#ffffff`],colpatria:[`#ec111a`,`#ffffff`],itau:[`#ec7000`,`#ffffff`],primax:[`#0f3f8c`,`#ffffff`],texaco:[`#e31837`,`#ffffff`],terpel:[`#fdb913`,`#d6001c`],petrobras:[`#008542`,`#ffe600`],fuel:[`#4a4f55`,`#ffffff`],cai:[`#0b6b3a`,`#ffffff`],policia:[`#0b6b3a`,`#ffffff`],drogueria:[`#ffffff`,`#1c6b3c`],clinica:[`#ffffff`,`#c8102e`]},lo=e=>e.replace(/^Avenida /,`Av. `).replace(/^Transversal /,`Tv. `).replace(/^Diagonal /,`Dg. `);function uo(e,{hf:t,collision:n,roadIndex:r,atlas:i},a){let o=new Map,s=null,c=(e,t)=>{let n=`${Math.floor(e/a)},${Math.floor(t/a)}`,r=o.get(n);return r||o.set(n,r={solid:new K,glow:new K,signs:[]}),s=r},l=e=>s.signs[e]??=new K,u=e=>new L(e),d=(e,t,n,r,a,o,c=.9,d=!1,f=.18)=>{let p=i.get(e,t[0],t[1]),m=c*p.aspect;return q(s.solid,n,r,a,m+.12,c+.12,f,o,u(t[0]===`#ffffff`?`#d9d9d9`:t[0]).multiplyScalar(.8)),Qi(l(p.page),n,r,a,m,c,o,p.uv,f/2+.01),d&&Qi(l(p.page),n,r,a,m,c,o+Math.PI,p.uv,f/2+.01),m},f=[];for(let i of e.pois){let e=co[i.k]||[`#333`,`#fff`],a=r.nearest(i.x,i.z,70,e=>e.r>=1);if(c(i.x,i.z),i.fp){let e=i.fp,r=1/0;for(let n=0;n<e.length;n+=2)r=Math.min(r,t(e[n],e[n+1]));Zi(s.solid,s.solid,e,r+3.4,u(`#f2f2ee`),u(`#0b6b3a`),r);let a=e.length/2;for(let t=0;t<a;t++){let r=(t+1)%a;n.add(e[t*2],e[t*2+1],e[r*2],e[r*2+1])}}if(i.fuel&&a){mo(s.solid,s.glow,i,a,e,t,n,d),f.push(i);continue}let o=!1;if(a){let r=i.x-a.x,c=i.z-a.z,l=Math.hypot(r,c)||1,u=n.raycast(a.x,a.z,i.x+r/l*14,i.z+c/l*14);if(u&&u.t*(l+14)<l+6){let n=u.bx-u.ax,r=-(u.bz-u.az),c=n,l=Math.hypot(r,c)||1;r/=l,c/=l,r*(a.x-u.x)+c*(a.z-u.z)<0&&(r=-r,c=-c);let f=Math.atan2(r,c);i.door={x:u.x+r*1.4,z:u.z+c*1.4};let p=t(u.x,u.z)+(i.k===`cai`||i.k===`policia`?2.9:3.4);d(i.n,e,u.x+r*.12,p,u.z+c*.12,f,i.k===`drogueria`||i.k===`clinica`?.75:.95),(i.k===`cai`||i.k===`policia`)&&fo(s.glow,u.x+r*.4,p+.8,u.z+c*.4,f),o=!0}else if(i.k===`cai`||i.k===`policia`){let r=Math.atan2(a.x-i.x,a.z-i.z);po(s.solid,s.glow,i.x,t(i.x,i.z),i.z,r,d,i.n,e),n.add(i.x,i.z,i.x,i.z,2.4),o=!0}}if(!o){let r=a?Math.atan2(a.x-i.x,a.z-i.z):0;i.door={x:i.x+Math.sin(r)*1.5,z:i.z+Math.cos(r)*1.5};let o=t(i.x,i.z);q(s.solid,i.x,o+2,i.z,.16,4,.16,r,u(`#3a3f45`)),d(i.n,e,i.x,o+4.3,i.z,r,1,!0),n.add(i.x,i.z,i.x,i.z,.25)}[`oxxo`,`cai`,`policia`].includes(i.k)&&f.push(i)}let p=[`#0e5c8a`,`#ffffff`];for(let r of e.streetSigns){let e=t(r.x,r.z);c(r.x,r.z),q(s.solid,r.x,e+1.6,r.z,.09,3.2,.09,0,u(`#5b6168`)),d(lo(r.n1),p,r.x,e+3.05,r.z,r.a1+Math.PI/2,.42,!0,.05),d(lo(r.n2),p,r.x,e+2.55,r.z,r.a2+Math.PI/2,.42,!0,.05),n.add(r.x,r.z,r.x,r.z,.12)}let m=new Oe({vertexColors:!0}),h=new I({vertexColors:!0}),g=[];function _(e,t){let n=o.get(`${e},${t}`);if(!n)return null;let r=new N;if(n.solid.idx.length){let e=new U(n.solid.build(),m);e.castShadow=e.receiveShadow=!0,r.add(e)}return n.glow.idx.length&&r.add(new U(n.glow.build(),h)),n.signs.forEach((e,t)=>{g[t]??=new I({map:i.pages[t].tex}),r.add(new U(e.build(),g[t]))}),r}return{labels:f,buildTile:_}}function fo(e,t,n,r,i){q(e,t,n,r,.9,.18,.25,i,new L(`#2a6bff`))}function po(e,t,n,r,i,a,o,s,c){let l=new L(`#f2f2ee`),u=new L(`#0b6b3a`),d=new L(`#2b3b4a`);q(e,n,r+1.5,i,4.6,3,3.2,a,l),q(e,n,r+.45,i,4.65,.5,3.25,a,u),q(e,n,r+3.15,i,5.2,.3,3.8,a,u);let f=Math.sin(a),p=Math.cos(a);q(e,n+f*1.61,r+1.8,i+p*1.61,3,1,.05,a,d),o(s,c,n+f*1.75,r+2.75,i+p*1.75,a,.5),q(t,n,r+3.45,i,1.3,.22,.3,a,new L(`#2a6bff`))}function mo(e,t,n,r,i,a,o,s){let c=r.heading,l=n.x-r.x,u=n.z-r.z,d=Math.hypot(l,u)||1,f=Math.max(r.road.w/2+9,Math.min(d,25)),p=r.x+l/d*f,m=r.z+u/d*f,h=a(p,m),g=new L(i[0]),_=new L(`#f4f4f2`),v=new L(`#8e9296`);q(e,p,h+5.4,m,9,.7,15,c,_),q(e,p,h+5.4,m,9.1,.35,15.1,c,g);let y=Math.cos(c),b=Math.sin(c);for(let[t,n]of[[-3,-5],[3,-5],[-3,5],[3,5]]){let r=p+t*y+n*b,i=m-t*b+n*y;q(e,r,h+2.6,i,.35,5.2,.35,c,v),o.add(r,i,r,i,.3)}for(let t of[-3.5,3.5]){let n=p+t*b,r=m+t*y;q(e,n,h+.8,r,.8,1.6,1.2,c,g),o.add(n,r,n,r,.8)}let x=p+Math.sin(c+Math.PI/2)*4.6,S=m+Math.cos(c+Math.PI/2)*4.6;s(n.n,i,x,h+5.4,S,c+Math.PI/2,.65,!1,.05);let C=p-Math.sin(c+Math.PI/2)*4.6,w=m-Math.cos(c+Math.PI/2)*4.6;s(n.n,i,C,h+5.4,w,c-Math.PI/2,.65,!1,.05);let T=r.x+l/d*(r.road.w/2+3)+y*9,E=r.z+u/d*(r.road.w/2+3)-b*9;q(e,T,a(T,E)+3,E,.5,6,1.6,c,g),s(n.n,i,T,a(T,E)+5.3,E,c+Math.PI/2,.7,!0,.55)}var ho=2048,go=256,_o=48,vo=ho/go,yo=class{constructor(){this.pages=[],this.cache=new Map}newPage(){let e=document.createElement(`canvas`);e.width=e.height=ho;let t=new je(e);t.colorSpace=mt,t.anisotropy=16;let n={canvas:e,ctx:e.getContext(`2d`),tex:t,used:0};return this.pages.push(n),n}get(e,t,n,{border:r=null,bold:i=!0}={}){let a=`${e}|${t}|${n}|${r}`;if(this.cache.has(a))return this.cache.get(a);let o=this.pages[this.pages.length-1];(!o||o.used>=336)&&(o=this.newPage());let s=o.used++,c=s%vo*go,l=Math.floor(s/vo)*_o,u=o.ctx;u.fillStyle=t,u.fillRect(c,l,go,_o),r&&(u.strokeStyle=r,u.lineWidth=3,u.strokeRect(c+3,l+3,250,42));let d=34;u.font=`${i?800:600} ${d}px system-ui, 'Segoe UI', sans-serif`;let f=u.measureText(e).width;f>236&&(d=Math.max(14,Math.floor(d*236/f)),u.font=`${i?800:600} ${d}px system-ui, 'Segoe UI', sans-serif`,f=u.measureText(e).width),u.fillStyle=n,u.textAlign=`center`,u.textBaseline=`middle`,u.fillText(e,c+go/2,l+_o/2+1),o.tex.needsUpdate=!0;let p=.5/ho,m=Math.max(2.2,Math.min(go/_o,(f+28)/_o)),h=m*_o,g=c+(go-h)/2,_={page:this.pages.indexOf(o),uv:[g/ho+p,1-(l+_o)/ho+p,(g+h)/ho-p,1-l/ho-p],aspect:m};return this.cache.set(a,_),_}},bo=new MessageChannel,xo=[];bo.port1.onmessage=()=>xo.shift()?.();var So=()=>new Promise(e=>{let t=!1,n=()=>{t||(t=!0,xo.push(e),bo.port2.postMessage(0))};requestAnimationFrame(n);let r=performance.now(),i=()=>{t||(performance.now()-r>50?n():(xo.push(i),bo.port2.postMessage(0)))};xo.push(i),bo.port2.postMessage(0)}),Co=(e,t)=>(e+5e3)*1e4+(t+5e3);function wo(e){e.traverse(e=>{e.userData.onDispose?.(),e.isInstancedMesh&&e.dispose(),e.geometry&&!e.userData.sharedGeometry&&e.geometry.dispose()}),e.removeFromParent()}var To=e=>e&&typeof e.next==`function`&&typeof e[Symbol.iterator]==`function`,Eo=class{constructor(e,t){this.scene=e,this.layers=t.map(e=>({...e,tiles:new Map,queue:[]})),this.extra=350,this.scale=1,this.lastP=null,this.job=null,this.built=0}radiusOf(e){return e.radius*(e.fixed?1:this.scale)}center(e,t,n){return[(e.ox||0)+(t+.5)*e.size,(e.oz||0)+(n+.5)*e.size]}wanted(e,t,n){let r=e.size,i=this.radiusOf(e),a=e.ox||0,o=e.oz||0,s=[];for(let e=Math.floor((t-i-a)/r);e<=Math.floor((t+i-a)/r);e++)for(let c=Math.floor((n-i-o)/r);c<=Math.floor((n+i-o)/r);c++){let l=Math.hypot(a+(e+.5)*r-t,o+(c+.5)*r-n);l<i&&s.push({ix:e,iz:c,d:l,k:Co(e,c)})}return s.sort((e,t)=>e.d-t.d)}finish(e,t,n){e.tiles.set(t.k,{ix:t.ix,iz:t.iz,obj:n}),n&&this.scene.add(n),this.built++}start(e,t){let n=e.build(t.ix,t.iz);To(n)?(e.tiles.set(t.k,{ix:t.ix,iz:t.iz,obj:null,pending:!0}),this.job={l:e,t,gen:n}):this.finish(e,t,n)}work(e){let t=this.job;do{let e=t.gen.next();if(e.done)return this.job=null,this.finish(t.l,t.t,e.value),!0}while(performance.now()<e);return!1}unloadFar(e,t){for(let n of this.layers){let r=this.radiusOf(n)+this.extra+n.size*.5;for(let[i,a]of n.tiles){let[o,s]=this.center(n,a.ix,a.iz);Math.hypot(o-e,s-t)<r||(a.pending?this.job&&this.job.t.k===i&&this.job.l===n&&(this.job=null):a.obj&&wo(a.obj),n.tiles.delete(i))}}}missing(e,t){let n=0;for(let r of this.layers)for(let i of this.wanted(r,e,t)){let e=r.tiles.get(i.k);(!e||e.pending)&&n++}return n}update(e,t,n=4){let r=performance.now()+n;if(this._t=(this._t||0)+1,!this.lastP||this._t%20==0||Math.hypot(e-this.lastP.x,t-this.lastP.z)>60){this.lastP={x:e,z:t},this.unloadFar(e,t);for(let n of this.layers)n.queue=this.wanted(n,e,t).filter(e=>!n.tiles.has(e.k))}if(!this.job||this.work(r))for(;performance.now()<r;){let e=null,t=null;for(let n of this.layers){for(;n.queue.length&&n.tiles.has(n.queue[0].k);)n.queue.shift();let r=n.queue[0];r&&(!e||r.d/n.radius<e.d/t.radius)&&(e=r,t=n)}if(!e)break;if(t.queue.shift(),this.start(t,e),this.job&&!this.work(r))return}}async prepare(e,t,n){for(;this.job;)this.work(performance.now()+1e3);this.unloadFar(e,t);let r=[];for(let n of this.layers)for(let i of this.wanted(n,e,t)){let e=n.tiles.get(i.k);(!e||e.pending)&&r.push([n,i])}r.sort((e,t)=>e[1].d/e[0].radius-t[1].d/t[0].radius);let i=performance.now(),a=async e=>{performance.now()-i>100&&(n?.(e/Math.max(1,r.length)),await So(),i=performance.now())};for(let e=0;e<r.length;e++){let[t,n]=r[e],i=t.tiles.get(n.k);if(!i||i.pending){for(i?.pending&&this.job?.t.k===n.k&&this.job.l===t||(i?.pending&&t.tiles.delete(n.k),this.start(t,n));this.job;)this.work(performance.now()+100),await a(e);await a(e)}}n?.(1),this.lastP=null}stats(){return Object.fromEntries(this.layers.map(e=>[e.name,e.tiles.size]))}},Do=`modulepreload`,Oo=function(e,t){return new URL(e,t).href},ko={},Ao=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=Oo(t,n),t=s(t),t in ko)return;ko[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:Do,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},jo=500,Mo={suelo:1700,edificios:2700,terreno:6e3},No=[`#b8582f`,`#c0653a`,`#a94f2c`,`#b35a36`,`#c46e45`,`#9e4a2b`,`#ad5530`],Po=[`#ddd6c8`,`#e6e0d3`,`#cfc7b6`],Fo=[`#a3a19b`,`#b7b4ac`,`#8f8e8a`],Io=[`#7890a2`,`#6c8294`,`#8aa0ae`];function Lo(e,t){let n=e/1e3,r;return r=t>32&&n<.45?Io:n<.6?No:n<.8?Po:Fo,new L(r[e%r.length])}function Ro(e,t,n){let r=!1;for(let i=0,a=n.length-2;i<n.length;a=i,i+=2){let o=n[i],s=n[i+1],c=n[a],l=n[a+1];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}async function zo(e,t,n,r,{terrain:i,roadIndex:a}){let o=(e,t)=>i.heightAt(e,t);r(`Texturas fotográficas`,.03);let s=Ca(va(),await xa()),c=new N;e.add(c);let l=new Aa(16),u=(e,t)=>`${Math.floor(e/jo)},${Math.floor(t/jo)}`,d=(e,t,n)=>{let r=u(t,n),i=e.get(r);return i||e.set(r,i=[]),i},f={path:new H({...s.sidewalk,roughness:1,metalness:0,polygonOffset:!0,polygonOffsetFactor:-9,polygonOffsetUnits:-18}),road:new H({...s.asphalt,color:`#9a9a9a`,roughness:1,metalness:0,polygonOffset:!0,polygonOffsetFactor:-10,polygonOffsetUnits:-20}),mark:new I({color:`#e9e7df`,polygonOffset:!0,polygonOffsetFactor:-12,polygonOffsetUnits:-24}),walk:new H({...s.sidewalkStrip,roughness:1,polygonOffset:!0,polygonOffsetFactor:-11,polygonOffsetUnits:-22}),curb:new H({vertexColors:!0,roughness:.8}),shop:ya(s.shop),cornice:new H({vertexColors:!0,roughness:.85}),roof:ya(s.roof),tile:new H({...s.tile,roughness:1})},p={brick:0,brick2:1,brick3:2,plaster:3,house:4,shop:5},m=wa([s.brick,s.brick2,s.brick3,s.plaster,s.house,s.shop]),h=ya(s.glass,{metalness:.25,envMapIntensity:1.3});r(`Terreno y cerros`,.06),i.setup(t,n);let g=i.buildFar();c.add(g),await So();let _=new Map,v=t.buildings.length;for(let e=0;e<v;e++){let n=t.buildings[e],i=n.p,a=i.length/2,s=Math.max(1,Math.round(n.h/3.2))*3.2+.5,c=1/0,u=-1/0;for(let e=0;e<a;e++){let t=o(i[e*2],i[e*2+1]);t<c&&(c=t),t>u&&(u=t)}n.hh=s,n.top=Math.max(c+s,u+3),n.base=c;for(let e=0;e<a;e++){let t=(e+1)%a;l.add(i[e*2],i[e*2+1],i[t*2],i[t*2+1])}d(_,i[0],i[1]).push(n),e%8e3==0&&(r(`Edificios ${e.toLocaleString(`es-CO`)} / ${v.toLocaleString(`es-CO`)}`,.1+e/v*.3),await So())}r(`Vías y andenes`,.42);let y=new Map,b=new Map;for(let e of t.roads.slice().sort((e,t)=>e.r-t.r))d(y,e.p[0],e.p[1]).push(e);for(let e of t.paths)d(b,e.p[0],e.p[1]).push(e);r(`Árboles`,.48);let x=new Map;for(let e=0;e<t.trees.length;e+=3){let n=t.trees[e],r=t.trees[e+1];d(x,n,r).push(n,r,t.trees[e+2]),l.add(n,r,n,r,.35)}let S=await Uo();await So(),r(`Monumentos`,.55);let C=(e,n)=>Ro(e,n,t.boundary),w=c.children.length,T=$a(c,t,{hf:o,collision:l,roadIndex:a,tex:n,inBoundary:C});for(let e of c.children.slice(w))Bo(e);let E=c.children.slice(w).filter(e=>e.userData.monument);r(`Semáforos`,.6);let D=so(t,{hf:o,collision:l,roadIndex:a}),O=D.byTile(jo);r(`OXXO, CAI y avisos`,.66),await So();let ee=uo(t,{hf:o,collision:l,roadIndex:a,atlas:new yo},jo);r(`Postes de luz, cebras y paraderos`,.74),await So();let te=ka(t,{hf:o,collision:l},jo),ne=t.boundary,k=ne.length/2;for(let e=0;e<k;e++){let t=(e+1)%k;l.add(ne[e*2],ne[e*2+1],ne[t*2],ne[t*2+1])}let re=Ji([...ne,ne[0],ne[1]],10),A=new K,j=re.length/2;for(let e=0;e<j-1;e++){let t=re[e*2],n=re[e*2+1],r=re[e*2+2],i=re[e*2+3],a=o(t,n),s=o(r,i),c=A.v(t,a-1,n,0,1,0,0,0),l=A.v(r,s-1,i,0,1,0,1,0),u=A.v(r,s+4,i,0,1,0,1,1),d=A.v(t,a+4,n,0,1,0,0,1);A.tri(c,l,u),A.tri(c,u,d)}c.add(new U(A.build(),new I({color:`#ffd23f`,transparent:!0,opacity:.28,side:2,depthWrite:!1}))),r(`Colisiones`,.8),l.finalize(),await So();let ie=new Set;for(let e of E)ie.add({mesh:e,x:e.position.x,z:e.position.z,r:6,lod:null,max:900});let ae=(e,t,n,{castShadow:r=!1,receiveShadow:i=!0,renderOrder:a=0}={})=>{if(!t.idx.length)return;let o=new U(t.build(),n);o.castShadow=r,o.receiveShadow=i,o.renderOrder=a,o.matrixAutoUpdate=!1,e.add(o)},oe=2.4,se=.26,ce=new L(`#cfcac0`),M=(e,t,n)=>{let r=a.nearest(e,t,14,e=>e!==n&&e.r>=1);return r&&r.dist<r.road.w/2+oe/2+.2};function*le(e,t){let n=`${e},${t}`,r=new N,i=y.get(n)||[],a=new K,s=new K,c=new K,l=new K,u=new K;for(let e of i)e.r>=2&&Yi(a,e.p,e.w/2+2.4,.1,6,o);for(let e of b.get(n)||[])Yi(a,e.p,e.w/2,.1,6,o);yield;let d=0;for(let e of i){++d%5==0&&(yield),Yi(s,e.p,e.w/2,.16,10,o);let t=e.p.length;if(Xi(s,e.p[0],e.p[1],e.w/2,.145,10,10,o),Xi(s,e.p[t-2],e.p[t-1],e.w/2,.145,10,10,o),e.r>=3&&!e.o&&e.w>=6.5?Vo(c,Ji(e.p),.09,o):e.r>=4&&e.o&&Ho(c,Ji(e.p),e.w/2-.35,o),e.r<2)continue;let n=Ji(e.p,6);for(let t of[1,-1]){let r=Yo(n,t*(e.w/2+oe/2)),i=Yo(n,t*(e.w/2)),a=[],s=()=>{if(a.length>=2){let e=a.flatMap(e=>[r[e*2],r[e*2+1]]),n=a.flatMap(e=>[i[e*2],i[e*2+1]]);Zo(l,t>0?Xo(e):e,oe/2,se,o,oe),Qo(u,n,.13,se,o,-t,ce)}a=[]};for(let t=0;t<r.length/2;t++)M(r[t*2],r[t*2+1],e)?s():a.push(t);s()}}yield,ae(r,a,f.path),ae(r,s,f.road,{renderOrder:10}),yield,ae(r,c,f.mark,{renderOrder:11,receiveShadow:!1}),ae(r,l,f.walk),ae(r,u,f.curb),yield;let p=x.get(n);if(p){let e=new Map;for(let t=0;t<p.length;t+=3){let n=Math.floor(p[t]/250)+`:`+Math.floor(p[t+1]/250);e.has(n)||e.set(n,[]),e.get(n).push(p[t],p[t+1],p[t+2])}for(let t of e.values())Ko(r,t,o,S,ie),yield}let m=_.get(n);if(m){let e=[];for(let t of m){let n=t.hh,r=t.c/1e3;if(n<=6||(n>32&&r<.45?`glass`:r<.6?n<11?`house`:`brick`:`plaster`)==`house`)continue;let i=t.p,a=i.length/2,o=1/0,s=-1/0,c=1/0,l=-1/0;for(let e=0;e<a;e++)o=Math.min(o,i[e*2]),s=Math.max(s,i[e*2]),c=Math.min(c,i[e*2+1]),l=Math.max(l,i[e*2+1]);let u=(s-o)*(l-c)>250?1+t.c%3:t.c%2;for(let n=0;n<u;n++){let r=t.c*(n+3)*37%100/100,a=t.c*(n+7)*53%100/100,u=o+(s-o)*(.25+r*.5),d=c+(l-c)*(.25+a*.5);Ro(u,d,i)&&e.push({x:u,z:d,y:t.top,t:(t.c+n)%3,r:(t.c*.37+n)%6.28})}}Jo(r,e),yield}let h=O.get(n);h&&r.add(D.buildTile(h)),yield,yield;let g=ee.buildTile(e,t);g&&r.add(g),yield;let v=te.buildTile(e,t);return v&&r.add(v),r.children.length?r:null}let ue=new L(`#77736d`),de=new L(`#ffffff`);function*fe(e,t){let n=_.get(`${e},${t}`);if(!n)return null;let r=new N,i=new K,a=new K,o=new K,s=new K,c=new K,l=0;for(let e of n){++l%15==0&&(yield);let t=e.p,n=t.length/2,r=Lo(e.c,e.h),u=ue.clone().lerp(r,.25).multiplyScalar(.85+e.c%7*.03),d=e.hh,f=e.base,m=e.top,h=e.c/1e3,g=d>32&&h<.45?`glass`:h<.6?d<11?`house`:[`brick`,`brick`,`brick2`,`brick3`][e.c%4]:`plaster`,_=g!==`glass`&&d>7&&e.c%10<6,v=f-2,y=_?f+3.4:v;_&&(i.layer=p.shop,ea(i,t,v,f+3.4,f,r,4,3.4));let b=g===`glass`?de.clone().lerp(r,.5):g.startsWith(`brick`)||g===`house`?de.clone().lerp(r,.15).multiplyScalar(1.45):g===`plaster`?de.clone().lerp(r,.6):r;g===`glass`?ea(a,t,y,m,_?f+3.4:f,b,3,3.6):(i.layer=p[g],ea(i,t,y,m,_?f+3.4:f,b,4,3.2)),g!==`glass`&&g!==`house`&&ea(o,t,m-.45,m+.3,0,new L(`#e4e0d8`).lerp(r,.15),4,3.2,.28),g===`house`&&n===4&&$o(c,t,m)||ta(s,t,m+(g===`glass`||g===`house`?0:.05),u)}return yield,ae(r,i,m,{castShadow:!0}),yield,ae(r,a,h,{castShadow:!0}),ae(r,o,f.cornice,{castShadow:!0}),ae(r,s,f.roof,{castShadow:!0}),ae(r,c,f.tile,{castShadow:!0}),r}let pe=new Eo(e,[{name:`terreno`,size:i.chunkSize,ox:i.near.x0,oz:i.near.z0,radius:Mo.terreno,fixed:!0,build:(e,t)=>i.buildChunk(e,t)},{name:`suelo`,size:jo,radius:Mo.suelo,build:le},{name:`edificios`,size:jo,radius:Mo.edificios,build:fe}]);return{group:c,collision:l,labels:T,updateSignals:D.update,poiLabels:ee.labels,streamer:pe,lodList:ie,mats:f}}function Bo(e){e.updateMatrixWorld(!0);let t=new Xe().copy(e.matrixWorld).invert(),n=new Map;e.traverse(e=>{!e.isMesh||e.isInstancedMesh||e.isSkinnedMesh||Array.isArray(e.material)||(n.has(e.material)||n.set(e.material,[]),n.get(e.material).push(e))});for(let[r,i]of n){if(i.length<2)continue;let n=[],a=!0,o=Object.keys(i[0].geometry.attributes).sort().join();for(let e of i){if(Object.keys(e.geometry.attributes).sort().join()!==o){a=!1;break}let r=e.geometry.clone().applyMatrix4(new Xe().multiplyMatrices(t,e.matrixWorld));n.push(r.index?r.toNonIndexed():r)}if(!a)continue;let s;try{s=tt(n)}catch{s=null}if(!s)continue;let c=new U(s,r);c.castShadow=i.some(e=>e.castShadow),c.receiveShadow=i.some(e=>e.receiveShadow),c.renderOrder=i[0].renderOrder;for(let e of i)e.removeFromParent();e.add(c)}}function Vo(e,t,n,r){let i=0;for(let a=0;a<t.length-2;a+=2){let o=t[a],s=t[a+1],c=t[a+2],l=t[a+3],u=Math.hypot(c-o,l-s);if(u<.01)continue;let d=(c-o)/u,f=(l-s)/u,p=0;for(;p<u;){let t=i%9;if(t<3){let a=Math.min(3-t,u-p),c=o+d*p,l=s+f*p;Yi(e,[c,l,c+d*a,l+f*a],n,.2,8,r),p+=a,i+=a}else{let e=Math.min(9-t,u-p);p+=e,i+=e}}}}function Ho(e,t,n,r){for(let i of[1,-1]){let a=[],o=t.length/2;for(let e=0;e<o;e++){let r=Math.max(0,e-1),s=Math.min(o-1,e+1),c=t[s*2]-t[r*2],l=t[s*2+1]-t[r*2+1],u=Math.hypot(c,l)||1;a.push(t[e*2]-l/u*n*i,t[e*2+1]+c/u*n*i)}Yi(e,a,.07,.2,8,r)}}async function Uo(){let{GLTFLoader:e}=await Ao(async()=>{let{GLTFLoader:e}=await import(`./GLTFLoader-B1558e4M.js`);return{GLTFLoader:e}},__vite__mapDeps([0,1]),import.meta.url),t=new e,n=await new r().loadAsync(`./assets/trees/MapleTree_Leaves_BW.png`).catch(()=>null);n&&(n.colorSpace=mt);let i=[`#6f9a45`,`#5d8a3c`,`#7aa34f`],a=[];for(let[e,r]of[`MapleTree_4`,`MapleTree_1`,`BirchTree_4`].entries())try{let o=await t.loadAsync(`./assets/trees/${r}.gltf`);o.scene.updateMatrixWorld(!0);let s=[],c=[];o.scene.traverse(t=>{if(!t.isMesh)return;let r=t.geometry.clone().applyMatrix4(t.matrixWorld);for(let e of Object.keys(r.attributes))[`position`,`normal`,`uv`].includes(e)||r.deleteAttribute(e);s.push(r.index?r.toNonIndexed():r);let a=t.material.clone();/Leaves/i.test(a.name)&&(a.alphaTest=.5,a.transparent=!1,a.side=2,n&&/Maple/i.test(a.name)?(a.map=n,a.color.set(i[e%i.length])):a.color.set(`#b5d98a`)),a.roughness=.85,c.push(a)});let l=tt(s,!0);l.computeBoundingBox();let u=l.boundingBox;l.translate(-(u.min.x+u.max.x)/2,-u.min.y,-(u.min.z+u.max.z)/2),a.push({geo:l,mats:c,height:u.max.y-u.min.y})}catch(e){console.warn(`árbol`,r,e)}return a}var Wo=null;function Go(){if(Wo)return Wo;let e=new vt(.18,.25,1,6);e.translate(0,.5,0);let t=[[0,0,0,1],[.55,-.25,.2,.72],[-.45,-.2,-.35,.78],[.1,.45,-.1,.7]].map(([e,t,n,r])=>{let i=new de(r,0);return i.translate(e,t,n),i}),n=tt(t);return n.computeVertexNormals(),Wo={trunkGeo:e,crownGeo:n,coneGeo:tt([[1,1.7,.85],[.78,1.5,1.75],[.55,1.3,2.55],[.32,1,3.2]].map(([e,t,n])=>{let r=new ye(e,t,9);return r.translate(0,n,0),r})),trunkMat:new H({color:`#5a4332`,roughness:.95}),crownMat:new H({color:`#ffffff`,roughness:.9,flatShading:!0})},Wo}function Ko(e,t,n,r,i){let a=t.length/3;if(!a)return;let o=Go();o.baked??=new H({vertexColors:!0,roughness:.9,flatShading:!0});let c=new L(`#5a4332`),l=new K,u=new K,d=r.map(e=>({md:e,list:[]})),f=new Xe,p=new s,h=new S,g=new S,_=new S(0,1,0),v=new L,y=[`#3f6b35`,`#4c7a3a`,`#5a8540`,`#35593a`,`#6a8f45`],b=[`#2f4d33`,`#35553a`,`#294530`,`#3b5c3c`];for(let e=0;e<a;e++){let r=t[e*3],i=t[e*3+1],a=t[e*3+2],s=n(r,i)-.2,m=Math.abs(Math.round(r*7+i*13)),x=m%10<3,S=x?a*.18:a*.4;if(f.compose(g.set(r,s,i),p.identity(),h.set(1,S,1)),ia(l,o.trunkGeo,f,c),ia(u,o.trunkGeo,f,c),x){let e=a/3.6;f.compose(g.set(r,s+S*.8,i),p.setFromAxisAngle(_,m%6),h.set(e*.9,e,e*.9)),v.set(b[m%b.length]),ia(l,o.coneGeo,f,v),ia(u,o.coneGeo,f,v)}else{let e=a*.33,t=m*2.39%6.28;p.setFromAxisAngle(_,t),f.compose(g.set(r,s+S+e*.8,i),p,h.set(e,e*1.2,e)),ia(l,o.crownGeo,f,v.set(y[m%y.length])),d.length?d[m%d.length].list.push([r,s+.2,i,a,t]):ia(u,o.crownGeo,f,v)}}let x=(t,n)=>{t.castShadow=!0,t.receiveShadow=!0;let r=t.isInstancedMesh?(t.computeBoundingSphere(),t.boundingSphere):t.geometry.boundingSphere;e.add(t);let a={mesh:t,x:r.center.x,z:r.center.z,r:r.radius,lod:n,max:1500};i.add(a),t.userData.onDispose=()=>i.delete(a),t.visible=n!==`near`};x(new U(l.build(),o.baked),`far`),x(new U(u.build(),o.baked),`near`);for(let{md:e,list:t}of d){if(!t.length)continue;let n=new m(e.geo,e.mats,t.length);n.userData.sharedGeometry=!0,t.forEach(([t,r,i,a,o],s)=>{let c=a*1.05/e.height;n.setMatrixAt(s,f.compose(g.set(t,r,i),p.setFromAxisAngle(_,o),h.set(c,c,c)))}),x(n,`near`)}}var qo=null;function Jo(e,t){if(!t.length)return;if(!qo){let e=new vt(.75,.75,1.5,8);e.translate(0,.75,0);let t=new F(1.3,.9,.9);t.translate(0,.45,0);let n=new vt(.04,.06,3.5,5);n.translate(0,1.75,0),qo={parts:[[e,new L(`#2d3a4a`)],[t,new L(`#c9ccd0`)],[n,new L(`#8c9196`)]],mat:new H({vertexColors:!0,roughness:.55,metalness:.3})}}let n=new K,r=new Xe,i=new s,a=new S,o=new S(1,1,1),c=new S(0,1,0);for(let e of t){let[t,s]=qo.parts[e.t];i.setFromAxisAngle(c,e.r),ia(n,t,r.compose(a.set(e.x,e.y,e.z),i,o),s)}let l=new U(n.build(),qo.mat);l.receiveShadow=!0,e.add(l)}function Yo(e,t){let n=e.length/2,r=[];for(let i=0;i<n;i++){let a=Math.max(0,i-1),o=Math.min(n-1,i+1),s=0,c=0,l=0,u=0;for(let[t,n]of[[a,i],[i,o]]){if(t===n)continue;let r=e[n*2]-e[t*2],i=e[n*2+1]-e[t*2+1],a=Math.hypot(r,i)||1;s+=-i/a,c+=r/a,l=-i/a,u=r/a}let d=Math.hypot(s,c)||1;s/=d,c/=d;let f=t/Math.max(.5,s*l+c*u);r.push(e[i*2]+s*f,e[i*2+1]+c*f)}return r}function Xo(e){let t=[];for(let n=e.length-2;n>=0;n-=2)t.push(e[n],e[n+1]);return t}function Zo(e,t,n,r,i,a){let o=Yo(t,n),s=Yo(t,-n),c=0;for(let n=0;n<t.length/2-1;n++){let l=Math.hypot(t[n*2+2]-t[n*2],t[n*2+3]-t[n*2+1]),u=c/a,d=(c+l)/a;c+=l;let f=[[o[n*2],o[n*2+1],u,0],[s[n*2],s[n*2+1],u,1],[o[n*2+2],o[n*2+3],d,0],[s[n*2+2],s[n*2+3],d,1]].map(([t,n,a,o])=>e.v(t,i(t,n)+r,n,0,1,0,a,o));e.triUp(f[0],f[1],f[2]),e.triUp(f[1],f[3],f[2])}}function Qo(e,t,n,r,i,a,o){for(let s=0;s<t.length/2-1;s++){let c=t[s*2],l=t[s*2+1],u=t[s*2+2],d=t[s*2+3],f=Math.hypot(u-c,d-l)||1,p=-(d-l)/f*a,m=(u-c)/f*a,h=i(c,l),g=i(u,d),_=e.v(c,h+n,l,p,0,m,0,0,o),v=e.v(u,g+n,d,p,0,m,0,0,o),y=e.v(u,g+r,d,p,0,m,0,0,o),b=e.v(c,h+r,l,p,0,m,0,0,o);a>0?(e.tri(_,v,y),e.tri(_,y,b)):(e.tri(_,y,v),e.tri(_,b,y))}}function $o(e,t,n){let r=[[t[0],t[1]],[t[2],t[3]],[t[4],t[5]],[t[6],t[7]]],i=Math.hypot(r[1][0]-r[0][0],r[1][1]-r[0][1]),a=Math.hypot(r[2][0]-r[1][0],r[2][1]-r[1][1]),[o,s]=i>=a?[r[0],r[1]]:[r[1],r[2]],c=Math.max(i,a),l=Math.min(i,a);if(l<4||c>40||l>22)return!1;let u=(s[0]-o[0])/c,d=(s[1]-o[1])/c,f=(r[0][0]+r[1][0]+r[2][0]+r[3][0])/4,p=(r[0][1]+r[1][1]+r[2][1]+r[3][1])/4,m=l*.38,h=Math.max(0,c/2-l/2),g=[f-u*h,n+m,p-d*h],_=[f+u*h,n+m,p+d*h],v=e=>(e[0]-f)*u+(e[1]-p)*d<0?g:_;for(let t=0;t<4;t++){let i=r[t],a=r[(t+1)%4],o=v(i),s=v(a),c=a[0]-i[0],l=a[1]-i[1],u=Math.hypot(c,l)||1,d=[[i[0],n,i[1]],[a[0],n,a[1]],s];o!==s&&d.push(o);let f=[d[1][0]-d[0][0],d[1][1]-d[0][1],d[1][2]-d[0][2]],p=[d[2][0]-d[0][0],d[2][1]-d[0][1],d[2][2]-d[0][2]],m=f[1]*p[2]-f[2]*p[1],h=f[2]*p[0]-f[0]*p[2],g=f[0]*p[1]-f[1]*p[0],_=h<0;_&&(m=-m,h=-h,g=-g);let y=Math.hypot(m,h,g)||1,b=d.map(([t,n,r])=>{let a=((t-i[0])*c+(r-i[1])*l)/u/2.2,o=Math.abs((t-i[0])*l-(r-i[1])*c)/u/1.8;return e.v(t,n,r,m/y,h/y,g/y,a,o)}),x=(t,n,r)=>_?e.tri(b[t],b[r],b[n]):e.tri(b[t],b[n],b[r]);x(0,1,2),b.length===4&&x(0,2,3)}return!0}var es={grip:1},ts=6,ns=2400,rs=46,is=30,as=`
uniform float time; uniform float intensity; uniform vec3 center;
attribute float seed; attribute float tip;
varying float vA;
void main() {
  // cada gota cae en bucle dentro de una caja que sigue a la cámara
  vec3 base = position;
  float fall = mod(base.y - time * 24.0 * (0.85 + seed * 0.3), ${is.toFixed(1)});
  vec3 p = vec3(base.x, fall, base.z);
  p.x += (fall - ${(is/2).toFixed(1)}) * 0.12; // viento: caen un poco inclinadas
  vec3 w = center + vec3(mod(p.x - center.x + ${(rs/2).toFixed(1)}, ${rs.toFixed(1)}) - ${(rs/2).toFixed(1)}, p.y - ${(is/2-6).toFixed(1)}, mod(p.z - center.z + ${(rs/2).toFixed(1)}, ${rs.toFixed(1)}) - ${(rs/2).toFixed(1)});
  w += vec3(-0.12, 1.0, 0.0) * tip * 0.9; // la raya mide ~0.9 m
  vA = intensity * (0.25 + 0.35 * seed) * (1.0 - tip * 0.6);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
}`,os=`
varying float vA;
void main() { gl_FragColor = vec4(0.78, 0.84, 0.92, vA); }`,ss=new L(`#5d6670`),cs=new L(`#8b949c`),ls=new L(`#6f7570`),us=class{constructor({scene:e,sky:t,sun:n,hemi:r,fog:i,sfx:a,flash:o}){Object.assign(this,{scene:e,sky:t,sun:n,hemi:r,fog:i,sfx:a,flash:o}),this.intensity=0,this.wetness=0,this.wetSurfaces=[],this.raining=!1,this.t=0,this.untilRain=180+Math.random()*300,this.base={top:t.uniforms.top.value.clone(),horizon:t.uniforms.horizon.value.clone(),ground:t.uniforms.ground.value.clone(),fog:i.color.clone(),sun:n.intensity,hemi:r.intensity,env:e.environmentIntensity,exposure:1};let s=new Float32Array(ns*2*3),c=new Float32Array(ns*2),l=new Float32Array(ns*2);for(let e=0;e<ns;e++){let t=Math.random()*rs,n=Math.random()*is,r=Math.random()*rs,i=Math.random();for(let a=0;a<2;a++)s.set([t,n,r],(e*2+a)*3),c[e*2+a]=i,l[e*2+a]=a}let u=new ut;u.setAttribute(`position`,new Be(s,3)),u.setAttribute(`seed`,new Be(c,1)),u.setAttribute(`tip`,new Be(l,1)),this.uniforms={time:{value:0},intensity:{value:0},center:{value:new S}},this.rain=new _e(u,new yt({uniforms:this.uniforms,vertexShader:as,fragmentShader:os,transparent:!0,depthWrite:!1,fog:!1})),this.rain.frustumCulled=!1,this.rain.visible=!1,this.rain.renderOrder=40,e.add(this.rain)}setWetSurfaces(e){this.wetSurfaces=e.filter(e=>e.m).map(e=>({...e,rough0:e.m.roughness,color0:e.m.color.clone()}))}start(){this.raining||(this.raining=!0,this.t=0,this.flash(`Empezó a llover ☔ El piso mojado resbala`))}update(e,t,n){this.raining?(this.t+=e,this.t>=60&&(this.raining=!1,this.untilRain=600+Math.random()*480,this.flash(`Dejó de llover`))):(this.untilRain-=e,this.untilRain<=0&&this.start());let r=this.raining?Math.min(1,this.t/ts,(60-this.t)/ts):0;this.intensity+=(Math.max(0,r)-this.intensity)*Math.min(1,e*1.5),this.intensity<.003&&(this.intensity=0);let i=this.intensity;this.apply(i,t,n,e)}apply(e,t,n,r){let i=this.sky.uniforms,a=this.base;i.top.value.copy(a.top).lerp(ss,e),i.horizon.value.copy(a.horizon).lerp(cs,e),i.ground.value.copy(a.ground).lerp(ls,e),i.clouds.value=1,this.fog.color.copy(a.fog).lerp(cs,e),this.scene.background.copy(i.horizon.value),this.fog.near=z.lerp(400,40,e),this.fog.far=z.lerp(n,Math.min(n,900),e),this.sun.intensity=z.lerp(a.sun,a.sun*.28,e),this.hemi.intensity=z.lerp(a.hemi,a.hemi*.8,e),this.scene.environmentIntensity=z.lerp(a.env,a.env*.5,e),es.grip=z.lerp(1,.68,e),this.rain.visible=e>0,e>0&&(this.uniforms.time.value+=r,this.uniforms.intensity.value=e,this.uniforms.center.value.copy(t.position)),this.sfx.rain?.(e);let o=this.wetness;if(this.wetness=e>this.wetness?Math.min(e,this.wetness+r/5):Math.max(e,this.wetness-r/55),this.wetness!==o||this.wetness>0){let e=this.wetness;for(let t of this.wetSurfaces)t.m.roughness=z.lerp(t.rough0,t.rough,e),t.m.color.copy(t.color0).multiplyScalar(z.lerp(1,t.dark,e)),t.m.envMap=e>0?this.scene.environment:null,t.m.envMapIntensity=this.scene.environmentIntensity*z.lerp(1,t.env,e)}}},ds=new S;function fs(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;ds.copy(t),ds[r]=0,ds.normalize();let l=.5*o/(o+s),u=1-ds.angleTo(e)/c;return Math.sign(ds[n])===1?u*l:s/(o+s)+l+l*(1-u)}var ps=class e extends F{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new S,c=new S,l=new S(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new S,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=fs(m,c,`z`,`y`,i,n),f[a+1]=1-fs(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-fs(m,c,`z`,`y`,i,n),f[a+1]=1-fs(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-fs(m,c,`x`,`z`,i,e),f[a+1]=fs(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-fs(m,c,`x`,`z`,i,e),f[a+1]=1-fs(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-fs(m,c,`x`,`y`,i,e),f[a+1]=1-fs(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=fs(m,c,`x`,`y`,i,e),f[a+1]=1-fs(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function ms(e={}){let t=new H({vertexColors:!0,roughness:.3,metalness:.35,envMapIntensity:1.2,...e});return t.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float tintMask;`).replace(`vColor.rgb *= instanceColor.rgb;`,`vColor.rgb *= mix( vec3( 1.0 ), instanceColor.rgb, tintMask );`)},t}var hs=e=>new L(e),gs=hs(`#18222c`),_s=hs(`#2a2d31`),vs=hs(`#121212`),ys=hs(`#c3c7cb`),bs=hs(`#fff6d8`),xs=hs(`#a50f14`),Ss=hs(`#f2c200`),Cs=hs(`#f4f4f4`);function ws(e,t,n,r,i,a,o=0){let s=e.index?e.toNonIndexed():e;o&&s.rotateZ(o),s.translate(r,i,a);let c=s.attributes.position.count,l=new Float32Array(c*3),u=new Float32Array(c);for(let e=0;e<c;e++)l[e*3]=t.r,l[e*3+1]=t.g,l[e*3+2]=t.b,u[e]=n;return s.setAttribute(`color`,new Be(l,3)),s.setAttribute(`tintMask`,new Be(u,1)),s}var Ts=(e,t,n,r)=>new ps(e,t,n,2,Math.min(r,e/2-.01,t/2-.01,n/2-.01)),Es=(e,t,n)=>new F(e,t,n),Ds={sedan:{w:1.76,bh:.62,l:4.4,by:.66,cw:1.6,ch:.6,cl:2.2,cz:-.25,wz:1.35,plate:Ss},hatch:{w:1.7,bh:.64,l:3.85,by:.66,cw:1.58,ch:.66,cl:2.15,cz:-.35,wz:1.2,plate:Ss},suv:{w:1.86,bh:.8,l:4.5,by:.8,cw:1.76,ch:.72,cl:2.9,cz:-.35,wz:1.45,plate:Ss,big:!0},taxi:{w:1.62,bh:.66,l:3.6,by:.64,cw:1.52,ch:.78,cl:2.3,cz:-.2,wz:1.15,plate:Cs,taxi:!0}};function Os(e,{body:t=`#ffffff`,wheels:n=!0}={}){let r=Ds[e],i=hs(t),a=[],o=r.by+r.bh/2+r.ch/2-.08;a.push(ws(Ts(r.w,r.bh,r.l,.2),i,1,0,r.by,0)),a.push(ws(Ts(r.cw,r.ch,r.cl,.24),i,1,0,o,r.cz)),a.push(ws(Ts(r.cw+.03,r.ch*.62,r.cl+.04,.12),gs,0,0,o-r.ch*.06,r.cz));for(let e of[1,-1]){a.push(ws(Ts(r.w+.04,.22,.24,.08),_s,0,0,r.by-r.bh/2+.08,e*(r.l/2-.05))),a.push(ws(Es(.52,.13,.03),r.plate,0,0,r.by-r.bh/2+.26,e*(r.l/2+.08)));for(let t of[r.w/2-.3,-r.w/2+.3])a.push(ws(Es(.34,.12,.04),e>0?bs:xs,0,t,r.by+.1,e*(r.l/2-.02)));a.push(ws(Ts(.14,.12,.2,.04),i,1,e*(r.cw/2+.12),o-.12,r.cz+r.cl/2-.3))}if(r.big)for(let e of[1,-1])a.push(ws(Es(.05,.05,r.cl*.8),_s,0,e*(r.cw/2-.15),o+r.ch/2+.03,r.cz));if(r.taxi&&a.push(ws(Ts(.62,.2,.26,.05),hs(`#f4f4f2`),0,0,o+r.ch/2+.1,r.cz)),n)for(let e of[r.wz,-r.wz])for(let t of[r.w/2-.12,-r.w/2+.12])a.push(ws(new vt(.34,.34,.24,18),vs,0,t,.34,e,Math.PI/2)),a.push(ws(new vt(.2,.2,.26,12),ys,0,t,.34,e,Math.PI/2));let s=tt(a);return s.computeBoundingSphere(),s}function ks(e,t=`#f4f4f4`){let n=document.createElement(`canvas`);n.width=256,n.height=128;let r=n.getContext(`2d`);r.fillStyle=t,r.fillRect(0,0,256,128),r.strokeStyle=`#111`,r.lineWidth=8,r.strokeRect(6,6,244,116),r.fillStyle=`#111`,r.font=`800 64px system-ui, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,128,56),r.font=`700 20px system-ui, sans-serif`,r.fillText(`BOGOTÁ D.C.`,128,104);let i=new je(n);return i.colorSpace=mt,new U(new oe(.52,.26),new H({map:i,roughness:.4}))}function As(e){return Ds[e]}function js({body:e=`#ffffff`,rider:t=!1,wheels:n=!0,police:r=!1,bike:i=!0,rappi:a=!1}={}){let o=hs(e),s=hs(`#1c1d20`),c=hs(`#6b7075`),l=hs(`#b07a55`),u=hs(a?`#ff441f`:r?`#b5e61d`:`#c6e03a`),d=hs(r?`#3f5234`:`#2f3d5c`),f=[];if(i){if(n)for(let e of[.68,-.68])f.push(ws(new vt(.31,.31,.12,18),vs,0,0,.31,e,Math.PI/2)),f.push(ws(new vt(.19,.19,.13,12),ys,0,0,.31,e,Math.PI/2));f.push(ws(Ts(.3,.3,.42,.06),c,0,0,.42,.02)),f.push(ws(Ts(.3,.26,.55,.1),o,1,0,.72,.18)),f.push(ws(Ts(.28,.1,.6,.05),s,0,0,.84,-.3)),f.push(ws(Ts(.24,.16,.42,.06),o,1,0,.78,-.66)),f.push(ws(Es(.05,.05,.9),c,0,.17,.36,-.35));for(let e of[.07,-.07]){let t=Es(.05,.62,.05);t.rotateX(-.35),f.push(ws(t,c,0,e,.62,.58))}f.push(ws(Es(.7,.04,.04),s,0,0,1,.44)),f.push(ws(Ts(.2,.16,.12,.04),bs,0,0,.9,.66)),f.push(ws(Es(.18,.06,.03),xs,0,0,.8,-.88)),f.push(ws(Es(.2,.12,.02),Ss,0,0,.66,-.9))}if(t){f.push(ws(Es(.38,.22,.55),d,0,0,.98,-.12));for(let e of[.13,-.13])f.push(ws(Es(.12,.5,.14),d,0,e,.62,.1));f.push(ws(Ts(.42,.58,.26,.08),u,0,0,1.36,-.12));for(let e of[.2,-.2])f.push(ws(Es(.1,.1,.5),u,0,e,1.42,.14));f.push(ws(Es(.16,.1,.12),l,0,0,1.7,-.08)),f.push(ws(Ts(.32,.32,.34,.15),o,1,0,1.86,-.08)),f.push(ws(Es(.26,.1,.02),s,0,0,1.86,.1)),a&&(f.push(ws(Ts(.5,.5,.46,.05),hs(`#ff441f`),0,0,1.42,-.5)),f.push(ws(Es(.46,.08,.02),hs(`#ffe8e0`),0,0,1.5,-.74)))}let p=tt(f);return p.computeBoundingSphere(),p}var Ms={taxi:{m:950,P:5e4,L:2.38,h:.55,mu:.95,CdA:.65,steer:.62,drive:`F`,r:.85,len:3.6},hatch:{m:1050,P:62e3,L:2.45,h:.55,mu:.95,CdA:.66,steer:.6,drive:`F`,r:.88,len:3.85},sedan:{m:1300,P:95e3,L:2.65,h:.53,mu:.97,CdA:.62,steer:.58,drive:`F`,r:.92,len:4.4},suv:{m:1750,P:125e3,L:2.75,h:.72,mu:.9,CdA:.85,steer:.56,drive:`R`,r:.98,len:4.5},"suv-luxury":{m:2e3,P:19e4,L:2.9,h:.7,mu:.95,CdA:.85,steer:.55,drive:`R`,r:1,len:4.8},van:{m:2100,P:1e5,L:3,h:.85,mu:.88,CdA:1.1,steer:.55,drive:`R`,r:1.05,len:5},delivery:{m:3200,P:11e4,L:3.4,h:1,mu:.85,CdA:1.6,steer:.52,drive:`R`,r:1.15,len:6},ambulance:{m:3e3,P:13e4,L:3.4,h:.95,mu:.88,CdA:1.5,steer:.52,drive:`R`,r:1.15,len:6},truck:{m:6500,P:19e4,L:4.2,h:1.2,mu:.8,CdA:2.4,steer:.5,drive:`R`,r:1.25,len:7},"k-sedan":{m:1300,P:95e3,L:2.65,h:.53,mu:.97,CdA:.62,steer:.58,drive:`F`,r:.92,len:4.6},"k-sports":{m:1400,P:15e4,L:2.65,h:.5,mu:1,CdA:.6,steer:.58,drive:`R`,r:.92,len:4.5},"k-hatch":{m:1050,P:7e4,L:2.45,h:.55,mu:.97,CdA:.66,steer:.6,drive:`F`,r:.88,len:4},"k-suv":{m:1750,P:125e3,L:2.75,h:.72,mu:.9,CdA:.85,steer:.56,drive:`R`,r:.98,len:4.7},"k-taxi":{m:1e3,P:55e3,L:2.5,h:.55,mu:.95,CdA:.65,steer:.62,drive:`F`,r:.9,len:4.5},"q-normal1":{m:1200,P:85e3,L:2.6,h:.53,mu:.97,CdA:.62,steer:.58,drive:`F`,r:.9,len:4.3},"q-normal2":{m:1200,P:85e3,L:2.6,h:.53,mu:.97,CdA:.62,steer:.58,drive:`F`,r:.9,len:4.2},"q-sports1":{m:1300,P:15e4,L:2.6,h:.5,mu:1,CdA:.6,steer:.58,drive:`R`,r:.9,len:4.3},"q-sports2":{m:1300,P:15e4,L:2.6,h:.5,mu:1,CdA:.6,steer:.58,drive:`R`,r:.9,len:4.3},"q-suv":{m:1750,P:125e3,L:2.8,h:.72,mu:.9,CdA:.85,steer:.56,drive:`R`,r:.98,len:4.8},"q-taxi":{m:1e3,P:55e3,L:2.5,h:.55,mu:.95,CdA:.65,steer:.62,drive:`F`,r:.9,len:4.4},moto:{m:250,P:14e3,L:1.36,h:.62,mu:1.1,CdA:.5,steer:.5,drive:`R`,r:.45,len:2,moto:!0}},Ns=Object.keys(Ms);function Ps(e,t,n){let r=new N,i=new N;r.add(i);let a=[],o=new H({color:`#141414`,roughness:.8}),s=new H({color:`#c3c7cb`,roughness:.25,metalness:.9}),c=(e,t,n,i,c)=>{let l=new vt(n,n,i,20);l.rotateZ(Math.PI/2);let u=new vt(n*.6,n*.6,i+.02,12);u.rotateZ(Math.PI/2);let d=new N;d.position.set(e,n,t);let f=new U(l,o);f.castShadow=!0,f.add(new U(u,s),new U(new F(i+.03,n*.9,.06),s)),d.add(f),r.add(d),a.push({pivot:d,wheel:f,front:c})},l;if(e===`moto`)l=new U(js({body:t,wheels:!1}),ms()),c(0,.68,.31,.12,!0),c(0,-.68,.31,.12,!1);else if(As(e)){l=new U(Os(e,{body:t,wheels:!1}),ms({roughness:.26}));let n=As(e);for(let[e,t,r]of[[n.w/2-.12,n.wz,!0],[-n.w/2+.12,n.wz,!0],[n.w/2-.12,-n.wz,!1],[-n.w/2+.12,-n.wz,!1]])c(e,t,.34,.24,r);if(e===`taxi`)for(let e of[1,-1]){let t=ks(`SXM 214`);t.position.set(0,.57,e*1.905),e<0&&(t.rotation.y=Math.PI),i.add(t)}}else{let t=n.carMeshes[e];l=new U(t.geometry,t.material)}l.castShadow=l.receiveShadow=!0,i.add(l);let u=new U(new oe(e===`moto`?.9:2.1,Ms[e]?.len||4),new I({color:`#000`,transparent:!0,opacity:.25,depthWrite:!1}));return u.rotation.x=-Math.PI/2,u.position.y=.12,r.add(u),r.rotation.order=`YXZ`,{car:r,body:i,wheels:a,shell:l}}var Fs=9.81,Is=(e,t=10)=>Math.sin(1.3*Math.atan(t*e-.3*(t*e-Math.atan(t*e)))),Ls=class{constructor(e,t,n=`taxi`){this.collision=e,this.terrain=t,this.pos=new S,this.heading=0,this.u=0,this.v=0,this.r=0,this.vx=0,this.vz=0,this.steer=0,this.speed=0,this.wheelSpin=0,this.impact=0,this.accelVis=0,this.latAccel=0,this.pitch=0,this.roll=0,this.vy=0,this.air=!1,this.airTime=0,this.landImpact=0,this.health=1e3,this.wrecked=!1,this.hits=[],this._n={x:0,z:0},this.isCar=!0,this.setKind(n)}setKind(e){this.kind=e,this.spec=Ms[e]||Ms.sedan;let t=this.spec;this.a=t.L*.47,this.b=t.L-this.a,this.Iz=t.m*(this.a*this.a+this.b*this.b)*.9;let n=t.len/2-t.r*.8;this.circles=t.moto?[[.55,.45],[-.55,.45]]:[[n,t.r],[0,t.r],[-n,t.r]],this.isMoto=!!t.moto}place(e,t,n){this.pos.set(e,this.terrain.heightAt(e,t),t),this.heading=n,this.u=this.v=this.r=this.vx=this.vz=this.steer=0,this.pitch=this.roll=0,this.vy=0,this.air=!1,this.hits.length=0}hit(e,t,n){e>1.5&&this.hits.push({dv:e,x:t,z:n})}get powerScale(){return this.wrecked?0:this.health<300?.55:this.health<550?.8:1}step(e,t){let n=es.grip<1?{...this.spec,mu:this.spec.mu*es.grip}:this.spec,r=Math.sin(this.heading),i=Math.cos(this.heading),a=i,o=-r;this.u=this.vx*r+this.vz*i,this.v=this.vx*a+this.vz*o;let{u:s,v:c,r:l}=this,u=Math.abs(s),d=n.L*n.mu*Fs*(t.handbrake?2.6:1.3)/(s*s+.001)+.015,f=Math.min(n.steer/(1+u*.03),d),p=-t.steer*f;this.steer+=(p-this.steer)*Math.min(1,e*(n.moto?6:7));let m=this.steer,h=n.m*Fs,g=0;if(t.throttle>0){if(s<-.5)g+=n.m*7*t.throttle;else{let e=n.drive===`F`?this.b/n.L:this.a/n.L,r=n.mu*h*e*1.05;g+=Math.min(r,n.P*this.powerScale*t.throttle/Math.max(u,3))*t.throttle}}let _=0,v=n.moto?1.8:n.m>2500?4.5:6;if(t.brake>0){if(s>.5)_=n.mu*h*.9*t.brake,g-=_;else{let e=z.clamp((v+s)/1.5,0,1);g-=Math.min(n.m*3,n.P*.35*this.powerScale/Math.max(u,2))*t.brake*e}}else s<-.3&&!t.throttle&&(g+=n.m*1.8);t.handbrake&&Math.abs(s)>.3&&(g-=Math.sign(s)*n.mu*h*.35),g-=.6*n.CdA*s*Math.abs(s),g-=Math.sign(s)*Math.min(Math.abs(s)*n.m*2,.015*h),!t.throttle&&!t.brake&&s>1&&!this.air&&(g-=n.m*(n.moto?1.1:.85));let y=!t.throttle&&!t.brake&&u<1;y||(g-=n.m*Fs*Math.sin(this.pitch));let b=this.accelVis,x=z.clamp(h*(this.b/n.L)-n.m*b*n.h/n.L,.38*h,.62*h),S=h-x;if(this.air)s-=.6*n.CdA*s*Math.abs(s)/n.m*e,l*=Math.exp(-.6*e),this.latAccel=0;else if(u<2.5||s<-.3){s+=g/n.m*e,y&&(s*=Math.exp(-4*e));let t=s*Math.tan(m)/n.L;l+=(t-l)*Math.min(1,e*12),c*=Math.exp(-10*e),this.latAccel=s*l,this.accelVis+=(g/n.m-this.accelVis)*Math.min(1,e*5)}else{let r=Math.sign(s),i=Math.atan2(c+this.a*l,Math.abs(s))-m*r,a=Math.atan2(c-this.b*l,Math.abs(s)),o=t.handbrake?n.mu*.4:n.mu,u=(n.drive===`R`&&g>0?g:0)+_*.3,d=Math.min(.85,u/(o*S+1)),f=-n.mu*x*Is(i,10),p=-o*S*Math.sqrt(1-d*d)*Is(a,13),h=(g-f*Math.sin(m))/n.m+c*l,v=(p+f*Math.cos(m))/n.m-s*l,y=(this.a*f*Math.cos(m)-this.b*p)/this.Iz;if(s+=h*e,c+=v*e,l+=y*e*r,l*=Math.exp(-1.2*e),!t.handbrake){let t=n.mu*Fs/Math.max(Math.abs(s),1),r=z.clamp(s*Math.tan(m)/n.L,-t,t),i=Math.atan2(c,Math.abs(s)),a=Math.abs(i)>.06?4:1.5;l+=(r-l)*Math.min(1,e*a),c*=Math.exp(-(Math.abs(i)>.06?3.5:1.2)*e)}this.latAccel=v+s*l,this.accelVis+=(h-this.accelVis)*Math.min(1,e*5)}this.heading+=l*e,this.u=s,this.v=c,this.r=l;let C=Math.sin(this.heading),w=Math.cos(this.heading),T=w,E=-C;if(this.vx=C*s+T*c,this.vz=w*s+E*c,this.pos.x+=this.vx*e,this.pos.z+=this.vz*e,this.impact=0,this.vx*this.vx+this.vz*this.vz>2.25)for(let[e,t]of this.circles)this.collision.knock(this.pos.x+C*e,this.pos.z+w*e,t,this.vx,this.vz);for(let e=0;e<2;e++)for(let[e,t]of this.circles){let r={x:this.pos.x+C*e,z:this.pos.z+w*e},i=r.x,a=r.z,o=this.collision.resolveCircle(r,t,this._n);if(!o)continue;this.pos.x+=r.x-i,this.pos.z+=r.z-a;let s=this.vx*o.x+this.vz*o.z;if(s<0){this.impact=Math.max(this.impact,-s),this.hit(-s,r.x-o.x*t,r.z-o.z*t),this.vx-=o.x*s*1.25,this.vz-=o.z*s*1.25,this.vx*=.85,this.vz*=.85;let i=e*(o.x*w-o.z*C);this.r+=i*-s*n.m*.6/this.Iz}}let D=this.terrain,O=this.isMoto?.68:n.L/2,ee=D.heightAt(this.pos.x+C*O,this.pos.z+w*O),te=D.heightAt(this.pos.x-C*O,this.pos.z-w*O),ne=ee,k=te;this.isMoto||(ne=D.heightAt(this.pos.x+T*.8,this.pos.z+E*.8),k=D.heightAt(this.pos.x-T*.8,this.pos.z-E*.8));let re=(ee+te+(this.isMoto?ee+te:ne+k))/4+.16;if(this.landImpact=0,this.air){this.airTime+=e,this.vy-=Fs*e,this.pos.y+=this.vy*e;let t=Math.atan2(this.vy,Math.max(4,Math.abs(this.u)))*.7;this.pitch+=(t-this.pitch)*Math.min(1,e*2),this.roll*=Math.exp(-2*e),this.pos.y<=re&&(this.landImpact=-this.vy,this.landImpact>9&&this.hit((this.landImpact-9)*1.6,this.pos.x,this.pos.z),this.pos.y=re,this.vy=0,this.air=!1,this.u*=this.landImpact>7?.9:.98,this.vx=C*this.u+T*this.v,this.vz=w*this.u+E*this.v)}else if(re<this.pos.y-.3&&this.vy>1.2&&Math.abs(this.u)>6)this.air=!0,this.airTime=0,this.pos.y+=this.vy*e;else{let t=(re-this.pos.y)/e;this.vy+=(t-this.vy)*.5,this.pos.y=re,this.pitch=Math.atan2(ee-te,O*2),this.roll=this.isMoto?0:Math.atan2(ne-k,1.6)}if(this.isMoto){let t=z.clamp(Math.atan2(this.u*this.r,Fs),-.8,.8);this.lean=(this.lean||0)+(t-(this.lean||0))*Math.min(1,e*6)}this.speed=this.u,this.wheelSpin+=this.u/.33*e,this.lateral=-this.v}},Rs=/Hair|Eyebrow|Moustache/,zs={w_worker:[`DarkBrown`],w_formal:[`Red`],m_punk:[`Red`],w_punk:[`Pink`]},Bs=[[.09,.045,.02],[.05,.028,.014],[.16,.1,.04],[.07,.09,.06],[.11,.06,.025]],Vs=`
varying vec3 vRest;
varying float vHeadW;
float dHash(vec3 p) { p = fract(p * vec3(443.897, 441.423, 437.195)); p += dot(p, p.yzx + 19.19); return fract((p.x + p.y) * p.z); }
float dNoise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(dHash(i), dHash(i + vec3(1, 0, 0)), f.x), mix(dHash(i + vec3(0, 1, 0)), dHash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(dHash(i + vec3(0, 0, 1)), dHash(i + vec3(1, 0, 1)), f.x), mix(dHash(i + vec3(0, 1, 1)), dHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
// relieve fino a partir de una altura (en metros), con las derivadas de pantalla
vec3 dBump(vec3 n, float h) {
  vec3 pos = -vViewPosition;
  vec3 dpx = dFdx(pos), dpy = dFdy(pos);
  float dhx = dFdx(h), dhy = dFdy(h);
  vec3 r1 = cross(dpy, n), r2 = cross(n, dpx);
  float det = dot(dpx, r1);
  vec3 grad = sign(det) * (dhx * r1 + dhy * r2);
  vec3 r = abs(det) * n - grad;
  // (sin derivadas útiles, p. ej. un triángulo visto de canto: se deja la normal como estaba)
  return dot(r, r) > 1e-20 && abs(det) > 1e-14 ? normalize(r) : n;
}
`,Hs=e=>({pars:`#include <common>
varying vec3 vRest;
varying float vHeadW;`,main:`#include <begin_vertex>
vRest = position;
#ifdef USE_SKINNING
  vHeadW = dot( vec4( equal( skinIndex, vec4( ${e.toFixed(1)} ) ) ), skinWeight );
#else
  vHeadW = 0.0;
#endif`});function Us(e,{key:t,uniforms:n,headBone:r,color:i,rough:a,normal:o,emissive:s}){let c=e.onBeforeCompile,l=Hs(r);e.onBeforeCompile=function(e,t){c?.call(this,e,t),Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace(`#include <common>`,l.pars).replace(`#include <begin_vertex>`,l.main),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${Vs}\n${Object.keys(n).map(e=>`uniform ${n[e].type} ${e};`).join(`
`)}`).replace(`#include <color_fragment>`,`#include <color_fragment>\n${i||``}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>\n${a||``}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>\n${o||``}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>\n${s||``}`)},e.customProgramCacheKey=()=>`detalle-${t}-${r}`,e.needsUpdate=!0}var Ws=`
vec3 R = vRest;
float fw = vHeadW;
float frontM = fw * smoothstep( 0.085, 0.125, R.z );
float ax = abs( R.x );
float aa = max( fwidth( R.y ), 1e-4 );
vec3 base = diffuseColor.rgb;
vec3 col = base;
// manchas y tono irregular de la piel
col *= 0.95 + 0.1 * mix( 0.5, dNoise( R * 140.0 ), smoothstep( 0.6, 0.2, length( fwidth( R ) ) * 140.0 ) );
// rubor en mejillas, nariz y orejas
float cheek = length( vec2( ( ax - uEyes.x * 1.25 ) / 0.026, ( R.y - ( uEyes.y - 0.03 ) ) / 0.018 ) );
float blush = smoothstep( 1.0, 0.0, cheek ) * frontM;
blush += 0.6 * frontM * smoothstep( 0.012, 0.0, length( vec2( R.x, ( R.y - uNose.x ) * 0.8 ) ) );
blush += 0.5 * fw * smoothstep( 0.09, 0.105, ax ) * smoothstep( 0.0, 0.03, R.z + 0.02 );
col = mix( col, col * vec3( 1.1, 0.82, 0.8 ), 0.45 * clamp( blush, 0.0, 1.0 ) );
// cuencas de los ojos (más oscuras bajo la ceja) y ojeras
float sock = length( vec2( ( ax - uEyes.x ) / 0.028, ( R.y - uEyes.y - 0.002 ) / 0.019 ) );
col *= 1.0 - 0.2 * smoothstep( 1.35, 0.85, sock ) * frontM;
float under = length( vec2( ( ax - uEyes.x ) / 0.02, ( R.y - ( uEyes.y - uEyes.w - 0.005 ) ) / 0.006 ) );
col = mix( col, col * vec3( 0.86, 0.8, 0.86 ), 0.5 * smoothstep( 1.0, 0.2, under ) * frontM );
// línea de las pestañas: justo encima del ojo
float eTop = uEyes.y + uEyes.w;
float lashX = smoothstep( uEyes.z, uEyes.z * 0.6, abs( ax - uEyes.x ) );
float lash = smoothstep( 0.0024, 0.0006, R.y - eTop ) * step( eTop - 0.0004, R.y ) * lashX * frontM;
col *= 1.0 - 0.75 * lash;
// fosas nasales
float nost = length( vec2( ( ax - 0.0088 ) / 0.0048, ( R.y - ( uNose.x - 0.0045 ) ) / 0.003 ) );
col *= 1.0 - 0.75 * smoothstep( 1.0, 0.3, nost ) * frontM;
// sombra suave bajo la nariz y al lado (pliegue hacia la boca)
col *= 1.0 - 0.12 * frontM * smoothstep( 0.012, 0.0, length( vec2( R.x * 0.7, R.y - ( uNose.x - 0.009 ) ) ) );
// labios
float mouthY = uNose.x - uMouth.x;
float lw = uMouth.y;
float dx = R.x / lw;
float dyM = R.y - mouthY;
float upH = 0.0056 * ( 1.0 - dx * dx * 0.75 ) - 0.0013 * exp( -dx * dx * 40.0 );
float loH = 0.0068 * ( 1.0 - dx * dx * 0.9 );
float inUp = smoothstep( aa, -aa, dyM - upH ) * smoothstep( -aa, aa, dyM );
float inLo = smoothstep( aa, -aa, -dyM - loH ) * smoothstep( aa, -aa, dyM );
float lipX = smoothstep( 1.0, 0.92, abs( dx ) );
float lipM = frontM * lipX * max( inUp, inLo );
vec3 lipC = base * vec3( 0.98, 0.6, 0.58 ) * mix( 0.78, 1.0, inLo ) * ( 1.0 + 0.25 * inLo * smoothstep( -0.006, -0.002, dyM ) );
col = mix( col, lipC, lipM * uMouth.z );
// línea de la boca y comisuras
float mline = smoothstep( 0.0011 + aa, 0.0, abs( dyM + 0.0004 ) ) * smoothstep( 1.12, 0.8, abs( dx ) ) * frontM;
col *= 1.0 - 0.6 * mline;
col *= 1.0 - 0.35 * frontM * smoothstep( 0.0035, 0.0, length( vec2( ax - lw * 1.02, dyM ) ) );
// barba de pocos días (hombres): bajo la nariz, mandíbula y mentón, sin los labios
float jaw = fw * ( 1.0 - smoothstep( uNose.x - 0.012, uNose.x - 0.003, R.y ) ) * smoothstep( 0.0, 0.07, R.z ) * ( 1.0 - lipM ) * step( uMouth.w - 0.004, R.y );
float dots = step( 0.5, dHash( floor( R * 2200.0 ) ) );
col = mix( col, col * vec3( 0.6, 0.6, 0.66 ), uMale * jaw * ( 0.25 + 0.3 * dots ) );
diffuseColor.rgb = col;
float sTzone = frontM * max( smoothstep( 0.02, 0.0, ax ) * step( uNose.x - 0.006, R.y ), smoothstep( uEyes.y + 0.02, uEyes.y + 0.04, R.y ) );
float sLip = lipM;
`,Gs=`
roughnessFactor = mix( 0.58, 0.42, sTzone );
roughnessFactor = mix( roughnessFactor, 0.36, sLip );
`,Ks=`
{
  float fade = smoothstep( 3.5, 0.6, length( vViewPosition ) );
  if ( fade > 0.0 ) {
    // cada escala de poros solo se dibuja si el pixel es más pequeño que ella (si no, se vería como granizo)
    float px = length( fwidth( vRest ) );
    float k1 = smoothstep( 0.5, 0.15, px * 2600.0 ), k2 = smoothstep( 0.5, 0.15, px * 900.0 );
    float pores = dNoise( vRest * 2600.0 ) * 0.5 * k1 + dNoise( vRest * 900.0 ) * 0.5 * k2;
    normal = dBump( normal, pores * 0.00014 * fade );
  }
}
`,qs=`
vec3 R = vRest;
float eyeGlint = 0.0;
if ( R.y <= uEyes.y + uEyes.w + 0.0005 ) {
  float side = R.x < 0.0 ? -1.0 : 1.0;
  vec2 c = vec2( side * uEyes.x, uEyes.y );
  vec2 q = ( R.xy - c ) / uEyes.zw;
  // forma de almendra: el párpado tapa las esquinas
  float lid = max( 0.06, pow( max( 0.0, 1.0 - q.x * q.x ), 0.6 ) );
  float open = 1.0 - smoothstep( 0.82, 1.0, ( q.y > 0.0 ? q.y * 0.95 : -q.y * 1.15 ) / lid );
  vec2 ip = R.xy - c - vec2( 0.0, -0.0008 );
  float ir = uEyes.w * 0.78;
  float rr = length( ip ) / ir;
  vec3 sclera = vec3( 0.8, 0.77, 0.73 ) * ( 1.0 - 0.3 * q.x * q.x );
  sclera = mix( sclera, vec3( 0.75, 0.5, 0.48 ), 0.6 * smoothstep( 0.65, 0.95, -q.x * side ) );
  float ang = atan( ip.y, ip.x );
  vec3 iris = uIris * ( 0.55 + 0.6 * dNoise( vec3( ang * 9.0, rr * 6.0, 0.0 ) ) ) * ( 1.25 - 0.5 * rr );
  iris = mix( iris, uIris * 0.25, smoothstep( 0.8, 0.98, rr ) );
  vec3 e = mix( iris, sclera, smoothstep( 0.97, 1.03, rr ) );
  e = mix( vec3( 0.006 ), e, smoothstep( 0.34, 0.4, rr ) );
  // sombra del párpado de arriba sobre el ojo
  e *= mix( 0.42, 1.0, smoothstep( 0.95, 0.05, q.y ) );
  diffuseColor.rgb = mix( uSkin * 0.75, e, open );
  eyeGlint = open * smoothstep( 0.2, 0.06, length( ip / ir - vec2( 0.32 * side, 0.38 ) ) );
}
`,Js=`
vec3 R = vRest;
float hfw = vHeadW;
float phi = atan( R.x, R.z );
float strand = dNoise( vec3( phi * 120.0, R.y * 5.0, 0.0 ) ) * 0.5 + dNoise( vec3( phi * 330.0, R.y * 14.0, 1.0 ) ) * 0.5;
diffuseColor.rgb *= mix( 1.0, 0.8 + 0.42 * strand, hfw );
float hStrand = strand * hfw;
`,Ys=`roughnessFactor = mix( roughnessFactor, 0.38 + 0.3 * ( 1.0 - hStrand ), vHeadW );`,Xs=`
float cWear = dNoise( vRest * 22.0 ) * 0.5 + dNoise( vRest * 70.0 ) * 0.5;
diffuseColor.rgb *= 0.9 + 0.18 * cWear;
`,Zs=`
{
  float fade = smoothstep( 4.0, 0.8, length( vViewPosition ) );
  if ( fade > 0.0 ) {
    float px = length( fwidth( vRest ) );
    vec3 w = vRest * 1500.0;
    float weave = ( sin( w.x + w.z ) * sin( w.y ) * 0.5 + 0.5 ) * smoothstep( 0.5, 0.15, px * 240.0 );
    normal = dBump( normal, ( weave * 0.00012 + dNoise( vRest * 300.0 ) * 0.0004 * smoothstep( 0.5, 0.15, px * 300.0 ) ) * fade );
  }
}
`;function Qs(e){let t=e.attributes.position,n=e.attributes.normal;if(!n)return;let r=new Map,i=e=>`${Math.round(t.getX(e)*1e4)},${Math.round(t.getY(e)*1e4)},${Math.round(t.getZ(e)*1e4)}`;for(let e=0;e<t.count;e++){let t=i(e),a=r.get(t)||[0,0,0];a[0]+=n.getX(e),a[1]+=n.getY(e),a[2]+=n.getZ(e),r.set(t,a)}for(let e=0;e<t.count;e++){let t=r.get(i(e)),a=Math.hypot(t[0],t[1],t[2])||1;n.setXYZ(e,t[0]/a,t[1]/a,t[2]/a)}n.needsUpdate=!0}function $s(e,t){let n=[];if(e.traverse(e=>{e.isSkinnedMesh&&n.push(e)}),!n.length)return;let r=n[0].skeleton.bones.findIndex(e=>e.name===`Head`);if(r<0)return;let i=(e,t)=>{let n=e.geometry.attributes.skinIndex,i=e.geometry.attributes.skinWeight,a=0;for(let e=0;e<4;e++)n.getComponent(t,e)===r&&(a+=i.getComponent(t,e));return a},a=null,o=1/0;for(let e of n){if(e.material.name!==`Skin`)continue;let t=e.geometry.attributes.position;for(let n=0;n<t.count;n++){if(i(e,n)<.5)continue;let r=t.getY(n),s=t.getZ(n);(!a||s>a.z)&&(a={y:r,z:s}),s>.08&&(o=Math.min(o,r))}}let s=null,c=null;for(let e of n){let t=e.geometry.attributes.position;if(e.material.name===`Skin`||t.count>160)continue;let n=new it;for(let r=0;r<t.count;r++)i(e,r)>.5&&n.expandByPoint(new S(t.getX(r),t.getY(r),t.getZ(r)));n.isEmpty()||n.min.z<.1||(!c||n.min.y<c.min.y)&&(c=n,s=e)}let l=null;if(s){let e=s.geometry.attributes.position,t=new it;for(let n=0;n<e.count;n++){let r=e.getX(n),a=e.getY(n);r>0&&a<=c.min.y+.0262&&i(s,n)>.5&&t.expandByPoint(new S(r,a,e.getZ(n)))}t.isEmpty()||(l=new et((t.min.x+t.max.x)/2,(t.min.y+t.max.y)/2,(t.max.x-t.min.x)/2,(t.max.y-t.min.y)/2))}if(!a||!l)return;let u=+!!t.startsWith(`m_`),d=n.find(e=>e.material.name===`Skin`)?.material,f=d?d.color.clone():new L(.6,.4,.25),p=0;for(let e of t)p=(p*31+e.charCodeAt(0))%9973;let m=Bs[p%Bs.length],g={uEyes:{value:l,type:`vec4`},uNose:{value:new h(a.y,a.z),type:`vec2`},uMouth:{value:new et(u?.025:.022,u?.0235:.0215,u?.7:1,o),type:`vec4`},uMale:{value:u,type:`float`},uSkin:{value:new S(f.r,f.g,f.b),type:`vec3`},uIris:{value:new S(...m),type:`vec3`}},_=new Set,v=zs[t]||[];for(let e of n){let t=e.material;e.material.name===`Skin`&&Qs(e.geometry),!_.has(t)&&(_.add(t),t.name===`Skin`?Us(t,{key:`piel`,uniforms:g,headBone:r,color:Ws,rough:Gs,normal:Ks}):e===s?Us(t,{key:`ojo`,uniforms:g,headBone:r,color:qs,rough:`roughnessFactor = mix( roughnessFactor, 0.08, step( vRest.y, uEyes.y + uEyes.w ) );`,emissive:`totalEmissiveRadiance += vec3( 1.6 ) * eyeGlint;`}):Rs.test(t.name)||v.includes(t.name)?Us(t,{key:`pelo`,uniforms:{},headBone:r,color:Js,rough:Ys}):/Visor|Earring|Eye/.test(t.name)||Us(t,{key:`tela`,uniforms:{},headBone:r,color:Xs,normal:Zs}))}}var ec=new st,tc=[`m_casual`,`m_hoodie`,`m_suit`,`m_worker`,`m_punk`,`m_beach`,`m_farmer`,`w_casual`,`w_formal`,`w_suit`,`w_worker`,`w_punk`,`w_adventurer`],nc=[...tc,`police`],rc=1.74,ic={idle:`Idle`,walk:`Walk`,run:`Run`,wave:`Wave`,interact:`Interact`,death:`Death`,punchR:`Punch_Right`,punchL:`Punch_Left`,hit:`HitRecieve`,aim:`Idle_Gun_Pointing`,shoot:`Gun_Shoot`,runShoot:`Run_Shoot`,idleGun:`Idle_Gun`},ac=null,oc=new H({color:`#1c1d20`,roughness:.45,metalness:.6});function sc(){if(!ac){let e=new F(.032,.036,.19);e.translate(0,.02,.05);let t=new F(.028,.1,.045);t.rotateX(-.25),t.translate(0,-.035,-.02),ac=[e,t]}let e=new N;for(let t of ac){let n=new U(t,oc);n.castShadow=!0,e.add(n)}return e}var cc=class{async load(){return this.templates={},await Promise.all(nc.map(async e=>{let t=await ec.loadAsync(`./assets/chars/q/${e}.glb`);t.scene.updateMatrixWorld(!0);let n=new it().setFromObject(t.scene);t.scene.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.frustumCulled=!1,e.material&&(e.material.roughness=Math.max(.6,e.material.roughness??1),e.material.metalness=0))}),$s(t.scene,e);let r={};for(let[e,n]of Object.entries(ic))r[e]=t.animations.find(e=>e.name===n);this.templates[e]={scene:t.scene,scale:rc/(n.max.y-n.min.y),minY:n.min.y,clips:r}})),this}create(e){let t=this.templates[e]||this.templates.m_casual,n=We(t.scene);n.scale.setScalar(t.scale),n.position.y=-t.minY*t.scale;let r=new N;r.add(n);let i=new xe(n),a={};for(let[e,n]of Object.entries(t.clips))n&&(a[e]=i.clipAction(n));let o={};n.traverse(e=>{e.isBone&&(o[e.name]=e)});let c=`idle`,l=!1,u=null,d=!1,f=!1,p=!1,m=null;a.idle.play();let h=(e,t=.2)=>{e!==c&&a[e]&&(a[e].reset().play(),a[e].crossFadeFrom(a[c],t,!1),c=e)};i.addEventListener(`finished`,e=>{u&&e.action===a[u]&&u!==`death`&&(u=null,h(p?`aim`:`idle`,.15))});let g={UpperLegL:[.22,-.2,1],UpperLegR:[-.22,-.2,1],LowerLegL:[.08,-1,.25],LowerLegR:[-.08,-1,.25],UpperArmL:[.28,-.85,1],UpperArmR:[-.28,-.85,1],LowerArmL:[.02,-.55,1],LowerArmR:[-.02,-.55,1]},_={};for(let e of[...Object.keys(g),`Torso`])o[e]&&(_[e]=o[e].quaternion.clone());let v=new s,y=new S(1,0,0),b=new s,x=new s,C=new s,w=new s,T=new S(0,1,0),E=new S,D=new S,O=()=>{for(let[e,t]of Object.entries(_))o[e].quaternion.copy(t)},ee=(e,t)=>{let n=o[e];n&&(n.updateWorldMatrix(!0,!1),n.getWorldQuaternion(b),E.copy(T).applyQuaternion(b),D.set(t[0],t[1],t[2]).normalize().applyQuaternion(w),C.setFromUnitVectors(E,D),b.premultiply(C),n.parent.getWorldQuaternion(x),n.quaternion.copy(x.invert().multiply(b)),n.updateMatrixWorld(!0))},te=()=>{o.Torso&&o.Torso.quaternion.multiply(v.setFromAxisAngle(y,.12)),r.updateMatrixWorld(!0),r.getWorldQuaternion(w);for(let[e,t]of Object.entries(g))ee(e,t)},ne={root:r,mixer:i,actions:a,kind:e,get dead(){return d},get busy(){return!!u},pose(e){l=e===`drive`,h(l?`idle`:e)},play(e){let t=a[e];!t||d&&e!==`death`||(l&&=(O(),!1),t.setLoop(rt,1),t.clampWhenFinished=e===`death`,t.timeScale=e===`shoot`?1.8:e.startsWith(`punch`)?1.35:1,t.reset().play(),a[c]&&c!==e&&t.crossFadeFrom(a[c],.08,!1),c=e,u=e)},die(){d||(d=!0,ne.play(`death`))},revive(){d=!1,u=null,i.stopAllAction(),c=`idle`,a.idle.reset().play()},arm(e){f=!!e,f&&!m&&o.WristR&&(m=sc(),m.scale.setScalar(1/t.scale),m.position.set(0,.09/t.scale,.02/t.scale),m.rotation.set(-Math.PI/2,0,0),o.WristR.add(m)),m&&(m.visible=f)},get armed(){return f},aim(e){p=!!e&&f,!u&&!d&&!l&&(c===`idle`||c===`aim`)&&h(p?`aim`:`idle`,.15)},setSpeed(e,t,{air:n=!1}={}){l&&O(),l=!1,!d&&!u&&(h(n?c:e>3.2?`run`:e>.25?`walk`:p?`aim`:`idle`),c===`walk`&&(a.walk.timeScale=z.clamp(e/1.45,.6,2)),c===`run`&&(a.run.timeScale=z.clamp(e/5.2,.8,1.7))),i.update(t)},update(e){O(),i.update(e),l&&te()}};return ne}};function lc(e,t,{stroke:n=null,pad:r=3}={}){let i=[],a=t.slice().sort((e,t)=>(t.prio||0)-(e.prio||0));for(let t of a){let a=e.measureText(t.text).width,o=parseInt(e.font.match(/(\d+(?:\.\d+)?)px/)?.[1]||12,10),s=t.x+(t.dx??8),c=t.y+(t.dy??0),l={x0:s-r,x1:s+a+r,y0:c-o*.6-r,y1:c+o*.6+r};i.some(e=>l.x0<e.x1&&l.x1>e.x0&&l.y0<e.y1&&l.y1>e.y0)||(i.push(l),n&&(e.strokeStyle=n.color,e.lineWidth=n.width,e.strokeText(t.text,s,c)),e.fillText(t.text,s,c))}}var uc=4,dc=512,fc=4,pc=20;function mc(e,t,n){let r=!1;for(let i=0,a=n.length-2;i<n.length;a=i,i+=2){let o=n[i],s=n[i+1],c=n[a],l=n[a+1];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}var hc=class{constructor(e,t=[],n=[]){this.map=e;let r=[`bancolombia`,`davivienda`,`bbva`,`bdb`,`avvillas`,`occidente`,`cajasocial`,`popular`,`colpatria`,`itau`];this.pois=n.filter(e=>[`oxxo`,`cai`,`policia`,`mcdonalds`].includes(e.k)||r.includes(e.k));for(let t of e.hospitals||[])this.pois.push({k:`hospital`,x:t.x,z:t.z,n:t.n});let i=new Set;this.labels=t.filter(e=>!i.has(e.n)&&i.add(e.n)),this.B=e.meta.bounds,this.mini=document.getElementById(`minimap`),this.miniCtx=this.mini.getContext(`2d`),this.big=document.getElementById(`bigmap`),this.bigCtx=this.big.getContext(`2d`),this.speedEl=document.getElementById(`speed`),this.streetEl=document.getElementById(`street`),this.localityEl=document.getElementById(`locality`),this.bigOpen=!1,this.markers=()=>[],this.baseW=Math.ceil((this.B.maxX-this.B.minX)/uc)+40,this.baseH=Math.ceil((this.B.maxZ-this.B.minZ)/uc)+40,this.tiles=new Map,this.startWorker(),this.bucket(),this.renderOverview()}toCanvas(e,t){return[(e-this.B.minX)/uc+20,(t-this.B.minZ)/uc+20]}bucket(){this.cells=new Map;let e=(e,t,n)=>{let r=1/0,i=-1/0,a=1/0,o=-1/0;for(let e=0;e<n.length;e+=2)r=Math.min(r,n[e]),i=Math.max(i,n[e]),a=Math.min(a,n[e+1]),o=Math.max(o,n[e+1]);let[s,c]=this.toCanvas(r,a),[l,u]=this.toCanvas(i,o);for(let n=Math.floor((s-12)/dc);n<=Math.floor((l+12)/dc);n++)for(let r=Math.floor((c-12)/dc);r<=Math.floor((u+12)/dc);r++){let i=n*1e3+r,a=this.cells.get(i);a||this.cells.set(i,a={areas:[],buildings:[],roads:[]}),a[e].push(t)}};for(let t of this.map.areas)e(`areas`,t,t.p);for(let t of this.map.buildings)e(`buildings`,t,t.p);for(let t of this.map.roads.slice().sort((e,t)=>e.r-t.r))e(`roads`,t,t.p)}drawLayer(e,{areas:t,buildings:n,roads:r},i,a,o,s=!1){let c=(t,n)=>{for(let n=0;n<t.length;n+=2){let[r,s]=this.toCanvas(t[n],t[n+1]);n?e.lineTo(r*i-a,s*i-o):e.moveTo(r*i-a,s*i-o)}n&&e.closePath()},l={forest:`#2f4a32`,scrub:`#3a4a34`,park:`#3f6140`,pitch:`#4a7048`,plaza:`#4a4f55`,parking:`#3a4046`,water:`#3a6a8a`},u=new Map;for(let e of t)u.has(e.k)||u.set(e.k,[]),u.get(e.k).push(e);for(let[t,n]of u){e.beginPath();for(let e of n)c(e.p,!0);e.fillStyle=l[t]||`#333`,e.fill()}if(s||i>=1){e.beginPath();for(let e of n)c(e.p,!0);e.fillStyle=`#414a52`,e.fill()}e.lineCap=`round`,e.lineJoin=`round`;let d=new Map;for(let e of r){if(i<1&&e.r<2)continue;let t=e.r>=5?`#f0c24a`:e.r>=3?`#d9dde0`:e.r>=2?`#a9b0b6`:`#747d85`,n=Math.max(i<1?.7:1,Math.round(e.w/uc*i*2)/2),r=`${e.r}|${t}|${n}`;d.has(r)||d.set(r,{r:e.r,color:t,width:n,list:[]}),d.get(r).list.push(e)}for(let t of[...d.values()].sort((e,t)=>e.r-t.r)){e.strokeStyle=t.color,e.lineWidth=t.width,e.beginPath();for(let e of t.list)c(e.p,!1);e.stroke()}}boundaryPath(e,t,n,r){let i=this.map.boundary;e.beginPath();for(let a=0;a<i.length;a+=2){let[o,s]=this.toCanvas(i[a],i[a+1]);a?e.lineTo(o*t-n,s*t-r):e.moveTo(o*t-n,s*t-r)}e.closePath()}renderOverview(){let e=this.overview=document.createElement(`canvas`);e.width=Math.ceil(this.baseW/fc),e.height=Math.ceil(this.baseH/fc);let t=e.getContext(`2d`);t.fillStyle=`#1b2127`,t.fillRect(0,0,e.width,e.height),this.boundaryPath(t,1/fc,0,0),t.fillStyle=`#2c343b`,t.fill(),this.drawLayer(t,{areas:this.map.areas,buildings:[],roads:this.map.roads.slice().sort((e,t)=>e.r-t.r)},1/fc,0,0),this.boundaryPath(t,1/fc,0,0),t.strokeStyle=`#ffd23f`,t.lineWidth=1.5,t.stroke(),this.base={width:this.baseW,height:this.baseH}}tile(e,t,n=!0){let r=e*1e3+t,i=this.tiles.get(r);if(i)return i.used=performance.now(),i.canvas;if(!n)return null;if(this.worker)return this.requestTile(e,t,r),null;let a=document.createElement(`canvas`);a.width=a.height=dc;let o=a.getContext(`2d`);o.fillStyle=`#1b2127`,o.fillRect(0,0,dc,dc);let s=e*dc,c=t*dc;this.boundaryPath(o,1,s,c),o.fillStyle=`#2c343b`,o.fill();let l=this.cells.get(r);return l&&this.drawLayer(o,l,1,s,c,!0),this.boundaryPath(o,1,s,c),o.strokeStyle=`#ffd23f`,o.lineWidth=3,o.stroke(),this.tiles.set(r,{canvas:a,used:performance.now()}),this.evict(),a}evict(){for(;this.tiles.size>pc;){let e=null;for(let[t,n]of this.tiles)n.canvas&&(!e||n.used<e[1].used)&&(e=[t,n]);if(!e)break;e[1].canvas.close?.(),this.tiles.delete(e[0])}}startWorker(){if(typeof OffscreenCanvas<`u`&&typeof Worker<`u`){try{this.worker=new Worker(new URL(new URL(`hudWorker-DohlsZag.js`,import.meta.url).href,``+import.meta.url),{type:`module`})}catch{this.worker=null;return}this.worker.onmessage=({data:e})=>{let t=this.tiles.get(e.id);t&&!t.canvas?(t.canvas=e.bmp,t.used=performance.now(),this.evict(),this.onTile?.()):e.bmp.close()},this.worker.onerror=()=>{this.worker=null,this.tiles.clear()}}}requestTile(e,t,n){this.tiles.set(n,{canvas:null,used:performance.now()});let r=e*dc,i=t*dc,a=this.cells.get(n)||{areas:[],buildings:[],roads:[]},o=[],s=[],c=(e,t)=>{let n=0;for(let t of e)n+=t.length/2;if(!n)return;let a=new Float32Array(n*2),c=new Uint32Array(e.length),l=0;e.forEach((e,t)=>{c[t]=e.length/2;for(let t=0;t<e.length;t+=2)a[l++]=(e[t]-this.B.minX)/uc+20-r,a[l++]=(e[t+1]-this.B.minZ)/uc+20-i}),o.push({...t,pts:a,lens:c}),s.push(a.buffer,c.buffer)};c([this.map.boundary],{fill:!0,close:!0,color:`#2c343b`});let l={forest:`#2f4a32`,scrub:`#3a4a34`,park:`#3f6140`,pitch:`#4a7048`,plaza:`#4a4f55`,parking:`#3a4046`,water:`#3a6a8a`},u=new Map;for(let e of a.areas)u.has(e.k)||u.set(e.k,[]),u.get(e.k).push(e.p);for(let[e,t]of u)c(t,{fill:!0,close:!0,color:l[e]||`#333`});c(a.buildings.map(e=>e.p),{fill:!0,close:!0,color:`#414a52`});let d=new Map;for(let e of a.roads){let t=e.r>=5?`#f0c24a`:e.r>=3?`#d9dde0`:e.r>=2?`#a9b0b6`:`#747d85`,n=Math.max(1,Math.round(e.w/uc*2)/2),r=`${e.r}|${t}|${n}`;d.has(r)||d.set(r,{r:e.r,color:t,width:n,list:[]}),d.get(r).list.push(e.p)}for(let e of[...d.values()].sort((e,t)=>e.r-t.r))c(e.list,{color:e.color,width:e.width});c([this.map.boundary],{close:!0,color:`#ffd23f`,width:3}),this.worker.postMessage({id:n,size:dc,groups:o},s)}drawTiles(e,t,n,r,i=1){let a=0,o=[];for(let e=Math.floor((t-r)/dc);e<=Math.floor((t+r)/dc);e++)for(let t=Math.floor((n-r)/dc);t<=Math.floor((n+r)/dc);t++)o.push([e,t]);e.drawImage(this.overview,-t,-n,this.overview.width*fc,this.overview.height*fc);let s=0;for(let[r,c]of o){let o=this.tile(r,c,!1);!o&&a<i&&(o=this.tile(r,c,!0),a++),o?e.drawImage(o,r*dc-t,c*dc-n):s++}return s}setMode(e){this.onFoot=e,document.getElementById(`speedo`).classList.toggle(`foot`,e)}localityAt(e,t){for(let n of this.map.localities||[])if(mc(e,t,n.p))return n.n;return null}update(e,t,n=null){this.speedEl.textContent=this.onFoot?`A PIE`:Math.round(Math.abs(e.speed)*3.6);let r=performance.now();if(!this._lastStreet||r-this._lastStreet>250){this._lastStreet=r;let n=t.nearest(e.pos.x,e.pos.z,25,e=>!!e.n),i=this.localityAt(e.pos.x,e.pos.z)||this._loc||`Bogotá`;i!==this._loc&&(this._loc=i,this.localityEl.textContent=i,this.onLocality?.(i));let a=n?n.road.n:``;a!==this._street&&(this._street=a,this.streetEl.textContent=a||i)}let i=this.miniCtx,a=this.mini.width,o=1.25-Math.min(.55,Math.abs(e.speed)/60);i.save(),i.clearRect(0,0,a,a),i.beginPath(),i.arc(a/2,a/2,a/2,0,Math.PI*2),i.clip(),i.fillStyle=`#1b2127`,i.fillRect(0,0,a,a),i.translate(a/2,a/2);let s=Math.sin(e.heading),c=Math.cos(e.heading);i.rotate(-Math.PI/2-Math.atan2(c,s)),i.scale(a/220*o,a/220*o);let[l,u]=this.toCanvas(e.pos.x,e.pos.z);i.imageSmoothingEnabled=!0,this.drawTiles(i,l,u,220/o,1);let d=1/(a/220*o),f=(t,n,r,a=500)=>{if(Math.abs(t-e.pos.x)>a||Math.abs(n-e.pos.z)>a)return;let[o,f]=this.toCanvas(t,n);i.save(),i.translate(o-l,f-u),i.rotate(Math.PI/2+Math.atan2(c,s)),i.scale(d,d),r(i),i.restore()};for(let e of this.pois)f(e.x,e.z,t=>gc(t,e.k));for(let e of this.markers())f(e.x,e.z,t=>_c(t,e),e.always?1e9:500);n&&f(n.x,n.z,e=>{e.fillStyle=`#f5c518`,e.strokeStyle=`#000`,e.lineWidth=2,e.fillRect(-10,-7,20,14),e.strokeRect(-10,-7,20,14)}),i.restore();for(let e of this.markers()){if(!e.always)continue;let[t,n]=this.toCanvas(e.x,e.z),r=(t-l)*o*(a/220),d=(n-u)*o*(a/220),f=-Math.PI/2-Math.atan2(c,s),p=r*Math.cos(f)-d*Math.sin(f),m=r*Math.sin(f)+d*Math.cos(f),h=Math.hypot(p,m);h<a/2-14||(i.save(),i.translate(a/2+p/h*(a/2-14),a/2+m/h*(a/2-14)),i.rotate(Math.atan2(m,p)+Math.PI/2),i.fillStyle=e.color||`#ffd23f`,i.strokeStyle=`#000`,i.lineWidth=1.5,i.beginPath(),i.moveTo(0,-9),i.lineTo(7,6),i.lineTo(-7,6),i.closePath(),i.fill(),i.stroke(),i.restore())}i.save(),i.translate(a/2,a/2),i.fillStyle=`#fff`,i.strokeStyle=`#000`,i.lineWidth=1.5,i.beginPath(),i.moveTo(0,-9),i.lineTo(6.5,7),i.lineTo(0,3.5),i.lineTo(-6.5,7),i.closePath(),i.fill(),i.stroke(),i.restore();let p=-Math.PI/2-Math.atan2(c,s)-Math.PI/2;i.save(),i.translate(a/2+Math.cos(p)*(a/2-12),a/2+Math.sin(p)*(a/2-12)),i.fillStyle=`#e04a3f`,i.beginPath(),i.arc(0,0,9,0,Math.PI*2),i.fill(),i.fillStyle=`#fff`,i.font=`bold 11px system-ui`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(`N`,0,.5),i.restore(),this.bigOpen&&this.drawBig(e)}toggleBig(){this.bigOpen=!this.bigOpen,this.big.style.display=this.bigOpen?`block`:`none`}drawBig(e){let t=this.big,n=this.bigCtx,r=t.width=innerWidth*devicePixelRatio,i=t.height=innerHeight*devicePixelRatio;n.fillStyle=`rgba(10,14,18,0.92)`,n.fillRect(0,0,r,i);let a=this.overview,o=Math.min((r-80)/a.width,(i-80)/a.height),s=(r-a.width*o)/2,c=(i-a.height*o)/2;n.drawImage(a,s,c,a.width*o,a.height*o);let l=(e,t)=>{let[n,r]=this.toCanvas(e,t);return[s+n/fc*o,c+r/fc*o]},u=devicePixelRatio;n.font=`800 ${13*u}px system-ui`,n.textAlign=`center`;for(let e of this.map.localities||[]){let t=0,r=0;for(let n=0;n<e.p.length;n+=2)t+=e.p[n],r+=e.p[n+1];let[i,a]=l(t/(e.p.length/2),r/(e.p.length/2));n.fillStyle=`rgba(255,210,63,0.75)`,n.fillText(e.n.toUpperCase(),i,a)}n.textAlign=`left`;for(let e of this.pois){if(e.k!==`hospital`&&e.k!==`cai`&&e.k!==`policia`&&e.k!==`mcdonalds`)continue;let[t,r]=l(e.x,e.z);n.save(),n.translate(t,r),n.scale(u*.7,u*.7),gc(n,e.k),n.restore()}for(let e of this.markers()){if(!e.big)continue;let[t,r]=l(e.x,e.z);n.save(),n.translate(t,r),n.scale(u,u),_c(n,e),n.restore(),e.label&&(n.fillStyle=`#fff`,n.font=`600 ${11*u}px system-ui`,n.fillText(e.label,t+12*u,r+4*u))}let[d,f]=l(e.pos.x,e.pos.z);n.save(),n.translate(d,f),n.rotate(Math.atan2(Math.cos(e.heading),Math.sin(e.heading))+Math.PI/2),n.fillStyle=`#ffd23f`,n.strokeStyle=`#000`,n.lineWidth=2,n.beginPath(),n.moveTo(0,-12*u),n.lineTo(8*u,9*u),n.lineTo(0,4*u),n.lineTo(-8*u,9*u),n.closePath(),n.fill(),n.stroke(),n.restore(),n.font=`600 ${11*u}px system-ui`;let p=[];for(let e of this.labels){let[t,a]=l(e.x,e.z);t<0||a<0||t>r||a>i||(n.fillStyle=`#e04a3f`,n.beginPath(),n.arc(t,a,3*u,0,Math.PI*2),n.fill(),p.push({text:e.n,x:t,y:a,dx:6*u,dy:4*u,prio:+!e.tm}))}n.fillStyle=`rgba(255,255,255,0.85)`,lc(n,p,{pad:2*u}),n.fillStyle=`#fff`,n.font=`600 ${16*u}px system-ui`,n.fillText(`Bogotá: Usaquén, Chapinero, Teusaquillo, Santa Fe y La Candelaria — M para cerrar`,24*u,34*u),n.font=`${12*u}px system-ui`,n.fillStyle=`#9aa4ad`,n.fillText(`Cruz roja: hospital · Cuadro verde: CAI · M amarilla: McDonald's · Letras: misiones · Datos: © OpenStreetMap contributors`,24*u,i-20*u)}};function gc(e,t){if(e.strokeStyle=`#000`,e.lineWidth=2,t===`hospital`){e.fillStyle=`#fff`,e.fillRect(-9,-9,18,18),e.strokeRect(-9,-9,18,18),e.fillStyle=`#e0261b`,e.fillRect(-2.5,-6.5,5,13),e.fillRect(-6.5,-2.5,13,5);return}e.fillStyle=t===`oxxo`?`#e0261b`:t===`mcdonalds`?`#ffc72c`:t===`cai`||t===`policia`?`#12a150`:`#2f7fd8`,e.beginPath(),t===`cai`||t===`policia`?e.rect(-9,-9,18,18):e.arc(0,0,t===`mcdonalds`?12:t===`oxxo`?9:7,0,Math.PI*2),e.fill(),e.stroke(),t===`mcdonalds`&&(e.fillStyle=`#da291c`,e.font=`900 15px system-ui`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`M`,0,1))}function _c(e,t){if(e.strokeStyle=`#000`,e.lineWidth=2,t.type===`police`){e.fillStyle=performance.now()/250%2<1?`#2f6bff`:`#ff2f2f`,e.beginPath(),e.arc(0,0,6,0,Math.PI*2),e.fill(),e.stroke();return}if(t.type===`riot`){let t=performance.now()/400%2<1;e.fillStyle=t?`#ff3b2f`:`#ffd0cc`,e.beginPath(),e.arc(0,0,10,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=t?`#fff`:`#a01208`,e.font=`900 14px system-ui`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`!`,0,1);return}if(t.type===`player`){e.fillStyle=t.color||`#4fc3f7`,e.strokeStyle=`#fff`,e.beginPath(),e.arc(0,0,8,0,Math.PI*2),e.fill(),e.stroke();return}if(t.type===`roof`){e.fillStyle=`#b388ff`,e.beginPath(),e.moveTo(0,-8),e.lineTo(7,5),e.lineTo(-7,5),e.closePath(),e.fill(),e.stroke();return}if(t.type===`giver`){e.fillStyle=t.color||`#ffd23f`,e.beginPath(),e.arc(0,0,11,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#111`,e.font=`900 13px system-ui`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t.letter||`?`,0,1);return}e.fillStyle=t.color||`#ffd23f`,e.beginPath(),e.arc(0,0,9,0,Math.PI*2),e.fill(),e.stroke(),e.fillStyle=`#111`,e.beginPath(),e.arc(0,0,3.5,0,Math.PI*2),e.fill()}var vc=class{constructor(){this.keys=new Set,this.handlers=new Map,addEventListener(`keydown`,e=>{e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA)$/.test(e.target?.tagName)||([`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Space`,`Tab`].includes(e.code)&&e.preventDefault(),this.keys.has(e.code)||this.handlers.get(e.code)?.(),this.keys.add(e.code))}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>this.keys.clear()),this.padPrev=[]}on(e,t){this.handlers.set(e,t)}read(){let e=this.keys,t=e.has(`KeyW`)||e.has(`ArrowUp`)?1:0,n=e.has(`KeyS`)||e.has(`ArrowDown`)?1:0,r=(e.has(`KeyD`)||e.has(`ArrowRight`)?1:0)-(e.has(`KeyA`)||e.has(`ArrowLeft`)?1:0),i=e.has(`Space`),a=e.has(`KeyQ`),o=e.has(`ShiftLeft`)||e.has(`ShiftRight`),s=0,c=0,l=navigator.getGamepads?.().find(e=>e);if(l){let e=e=>l.buttons[e]?.value||0;t=Math.max(t,e(7)),n=Math.max(n,e(6));let u=l.axes[0]||0;Math.abs(u)>.12&&(r=u),i||=e(0)>.5,a||=e(10)>.5,o||=e(2)>.5,s=l.axes[2]||0,c=l.axes[3]||0;let d=l.axes[1]||0;d<-.3&&(t=Math.max(t,-d)),d>.3&&(n=Math.max(n,d));for(let[t,n]of Object.entries({3:`KeyC`,8:`KeyM`,1:`KeyR`,4:`KeyF`,5:`KeyE`,9:`Escape`})){let r=e(+t)>.5;r&&!this.padPrev[t]&&this.handlers.get(n)?.(),this.padPrev[t]=r}}return{throttle:t,brake:n,steer:r,handbrake:i,lookBack:a,run:o,camX:s,camY:c}}},yc=class{constructor(e,t){let n=new Float32Array(t);this.near={...e.near,h:n.subarray(e.near.offset,e.near.offset+e.near.nx*e.near.nz)},this.far={...e.far,h:n.subarray(e.far.offset,e.far.offset+e.far.nx*e.far.nz)}}heightAt(e,t){let n=this.near,r=(e-n.x0)/n.step,i=(t-n.z0)/n.step;if(r>=0&&i>=0&&r<n.nx-1&&i<n.nz-1)return bc(n,r,i);let a=this.far;return bc(a,Math.max(0,Math.min(a.nx-1.001,(e-a.x0)/a.step)),Math.max(0,Math.min(a.nz-1.001,(t-a.z0)/a.step)))-1.5}setup(e,t){this.map=e,this.tex=t;let n=this.near;this.CH=64,this.chunkSize=this.CH*n.step,this.buckets=new Map;let r=(e,t,r,i)=>{let a=1/0,o=-1/0,s=1/0,c=-1/0;for(let e=0;e<r.length;e+=2)a=Math.min(a,r[e]),o=Math.max(o,r[e]),s=Math.min(s,r[e+1]),c=Math.max(c,r[e+1]);let l=this.chunkSize;for(let r=Math.floor((a-i-n.x0)/l);r<=Math.floor((o+i-n.x0)/l);r++)for(let a=Math.floor((s-i-n.z0)/l);a<=Math.floor((c+i-n.z0)/l);a++){let n=r*1e3+a,i=this.buckets.get(n);i||this.buckets.set(n,i={roads:[],areas:[],water:[]}),i[e].push(t)}};for(let t of e.roads)t.r>=1&&t.t!==`track`&&r(`roads`,t,t.p,25);for(let t of e.areas)r(`areas`,t,t.p,0);for(let t of e.water)r(`water`,t,t.p,5)}buildFar(){let e=this.near,t=this.far,n=(e.nx-1)*e.step,r=(e.nz-1)*e.step,i=(i,a)=>{let o=t.x0+i*t.step,s=t.z0+a*t.step;return o>e.x0+t.step&&o+t.step<e.x0+n-t.step&&s>e.z0+t.step&&s+t.step<e.z0+r-t.step},a=new L(`#8b877c`),o=new L(`#58704a`),s=new L(`#6d7a5c`),c=new L,l=xc(t,0,0,t.nx-1,t.nz-1,null,i,e=>{let t=z.smoothstep(e,60,160);return c.copy(a).lerp(o,t),e>600&&c.lerp(s,z.smoothstep(e,600,900)),c},-1.5),u=new U(l,new Oe({vertexColors:!0}));return u.matrixAutoUpdate=!1,u}*buildChunk(e,t){let n=this.near,r=this.CH,i=e*r,a=t*r;if(i<0||a<0||i>=n.nx-1||a>=n.nz-1)return null;let o=Math.min(i+r,n.nx-1),s=Math.min(a+r,n.nz-1),c=n.x0+i*n.step,l=n.z0+a*n.step,u=(o-i)*n.step,d=(s-a)*n.step,f=xc(n,i,a,o,s,(e,t)=>[(e-c)/u,1-(t-l)/d]);yield;let p=yield*Sc(n,this.buckets.get(e*1e3+t)||{roads:[],areas:[],water:[]},c,l,u,d),m=new Oe({map:p}),h=this.tex.detail;m.onBeforeCompile=e=>{e.uniforms.detailMap={value:h},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vDetailUv;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vDetailUv = (modelMatrix * vec4(position, 1.0)).xz / 7.0;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D detailMap;
varying vec2 vDetailUv;`).replace(`#include <map_fragment>`,`#include <map_fragment>
diffuseColor.rgb *= texture2D(detailMap, vDetailUv).rgb * 1.55;`)},m.customProgramCacheKey=()=>`suelo-con-detalle`;let g=new U(f,m);return g.receiveShadow=!0,g.matrixAutoUpdate=!1,g.userData.onDispose=()=>{p.dispose(),m.dispose()},g}};function bc(e,t,n){let r=Math.floor(t),i=Math.floor(n),a=t-r,o=n-i,s=e.h,c=e.nx,l=s[i*c+r],u=s[i*c+r+1],d=s[(i+1)*c+r],f=s[(i+1)*c+r+1];return a+o<=1?l+(u-l)*a+(d-l)*o:f+(d-f)*(1-a)+(u-f)*(1-o)}function xc(e,t,n,r,i,a,o,s,c=0){let l=[],u=[],d=[],f=[],m=[],h=r-t+1,g=(t,n)=>e.h[Math.min(e.nz-1,Math.max(0,n))*e.nx+Math.min(e.nx-1,Math.max(0,t))];for(let o=n;o<=i;o++)for(let n=t;n<=r;n++){let t=e.x0+n*e.step,r=e.z0+o*e.step,i=g(n,o);l.push(t,i+c,r);let p=g(n-1,o)-g(n+1,o),m=g(n,o-1)-g(n,o+1),h=Math.hypot(p,2*e.step,m);if(u.push(p/h,2*e.step/h,m/h),a?d.push(...a(t,r)):d.push(0,0),s){let e=s(i);f.push(e.r,e.g,e.b)}}for(let e=n;e<i;e++)for(let i=t;i<r;i++){if(o&&o(i,e))continue;let r=(e-n)*h+(i-t),a=r+1,s=r+h,c=s+1;m.push(r,s,a,a,s,c)}let _=new ut;return _.setAttribute(`position`,new v(l,3)),_.setAttribute(`normal`,new v(u,3)),_.setAttribute(`uv`,new v(d,2)),s&&_.setAttribute(`color`,new v(f,3)),_.setIndex(l.length/3>65535?new p(m,1):new k(m,1)),_.computeBoundingSphere(),_}function*Sc(e,t,n,r,i,a){let o=Math.max(2,Math.round(i/5)),s=Math.max(2,Math.round(a/5)),c=document.createElement(`canvas`);c.width=o,c.height=s;let l=c.getContext(`2d`),u=l.createImageData(o,s),d=[134,130,119],f=[104,120,78];for(let t=0;t<s;t++)for(let i=0;i<o;i++){let a=(n-e.x0+(i+.5)*5)/e.step,s=(r-e.z0+(t+.5)*5)/e.step,c=bc(e,Math.min(a,e.nx-1.001),Math.min(s,e.nz-1.001)),l=Math.max(0,Math.min(1,(c-95)/90)),p=(t*o+i)*4;u.data[p]=d[0]+(f[0]-d[0])*l,u.data[p+1]=d[1]+(f[1]-d[1])*l,u.data[p+2]=d[2]+(f[2]-d[2])*l,u.data[p+3]=255,i===o-1&&t%48==47&&(yield)}l.putImageData(u,0,0),yield;let p=(e,t)=>[(e-n)/5,(t-r)/5],m=e=>{l.beginPath();for(let t=0;t<e.length;t+=2){let[n,r]=p(e[t],e[t+1]);t?l.lineTo(n,r):l.moveTo(n,r)}};l.lineCap=l.lineJoin=`round`,l.strokeStyle=`rgb(134,130,119)`,l.lineWidth=42/5;for(let e of t.roads)m(e.p),l.stroke();let h={forest:`#4d6a3a`,scrub:`#79855a`,park:`#6f9150`,pitch:`#7ea957`,plaza:`#b8b2a5`,parking:`#8f8e8a`,water:`#4b7890`};for(let e of t.areas)m(e.p),l.closePath(),l.fillStyle=h[e.k]||`#777`,l.fill();l.strokeStyle=`rgba(62,90,52,0.8)`,l.lineWidth=2;for(let e of t.water)m(e.p),l.stroke();let g=new je(c);return g.colorSpace=mt,g.anisotropy=16,g.wrapS=g.wrapT=He,g}var Cc=10;function wc(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.5,`rgba(255,255,255,0.55)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new je(e);return r.colorSpace=mt,r}var Tc=e=>e>4?(e-4)**2*1.15:0,Ec=(e,t)=>t?Math.max(0,e-6)*5:Math.max(0,e-12)*4,Dc=class{constructor(e,t=140){this.tex=wc(),this.items=[];for(let n=0;n<t;n++){let t=new l(new te({map:this.tex,transparent:!0,depthWrite:!1,opacity:0}));t.visible=!1,e.add(t),this.items.push({s:t,life:0})}this.i=0}emit(e,t,n,{color:r=`#cccccc`,size:i=1,grow:a=1.5,life:o=2,vx:s=0,vy:c=1.2,vz:l=0,additive:u=!1,opacity:d=.6}={}){let f=this.items[this.i++%this.items.length];f.s.visible=!0,f.s.position.set(e,t,n),f.s.material.color.set(r),f.s.material.blending=u?2:1,Object.assign(f,{life:o,max:o,size:i,grow:a,vx:s,vy:c,vz:l,opacity:d}),f.s.scale.setScalar(i)}update(e){for(let t of this.items){if(t.life<=0)continue;if(t.life-=e,t.life<=0){t.s.visible=!1;continue}let n=1-t.life/t.max;t.s.position.x+=t.vx*e,t.s.position.y+=t.vy*e,t.s.position.z+=t.vz*e,t.s.scale.setScalar(t.size*(1+n*t.grow)),t.s.material.opacity=t.opacity*(1-n)}}},Oc=class{constructor(e,t){this.scene=e,this.fx=t,this.t=0,this.burnMat=new H({color:`#1a1714`,roughness:1})}dent(e,t,n,r){let i=e.shell;if(!i||(e.ownGeo||(i.geometry=i.geometry.clone(),e.ownGeo=!0,e.dentTotal=0),e.dentTotal>1.6))return;e.dentTotal+=r;let a=e.phys,o=a.heading,s=t-a.pos.x,c=n-a.pos.z,l=s*Math.cos(o)-c*Math.sin(o),u=s*Math.sin(o)+c*Math.cos(o),d=i.geometry.attributes.position,f=new S,p=1.1;for(let e=0;e<d.count;e++){f.fromBufferAttribute(d,e);let t=Math.hypot(f.x-l,(f.y-.6)*.8,f.z-u);if(t>p)continue;let n=(1-t/p)**2*r,i=-f.x,a=-f.z*.35,o=Math.hypot(i,a)||1;d.setXYZ(e,f.x+i/o*n,f.y-n*.25,f.z+a/o*n)}d.needsUpdate=!0,i.geometry.computeVertexNormals()}update(e,t,n,r){this.t+=e;let i=0,a=[];for(let o of t){let t=o.phys;for(let e of t.hits){let a=Tc(e.dv);a>0&&!t.wrecked&&(t.health=Math.max(0,t.health-a),this.dent(o,e.x,e.z,Math.min(.35,a/900))),o===n&&r&&(i=Math.max(i,e.dv))}t.hits.length=0,t.health<=0&&!t.wrecked&&(t.wrecked=!0,o.fireT=Cc,a.push({type:`fire`,veh:o}));let s=t.isMoto?.3:(t.spec.len||4)*.36,c=t.pos.x+Math.sin(t.heading)*s,l=t.pos.z+Math.cos(t.heading)*s,u=t.pos.y+(t.isMoto?.7:1.1);o.smokeT=(o.smokeT||0)-e,o.burnt?o.smokeT<=0&&(o.smokeT=.35,this.fx.emit(c,u,l,{color:`#2a2a2a`,size:1.2,grow:3,life:3,vy:1.5,opacity:.45})):t.wrecked?(o.smokeT<=0&&(o.smokeT=.06,this.fx.emit(c+(Math.random()-.5)*.8,u,l+(Math.random()-.5)*.8,{color:Math.random()<.5?`#ff7a1a`:`#ffb347`,size:.9,grow:.6,life:.6,vy:2.5,additive:!0,opacity:.9}),this.fx.emit(c,u+.8,l,{color:`#1c1c1c`,size:1.2,grow:2.5,life:2.4,vy:2,opacity:.55})),o.fireT-=e,o.fireT<=0&&(this.explode(o),a.push({type:`explode`,veh:o,x:t.pos.x,y:t.pos.y,z:t.pos.z}))):t.health<550&&o.smokeT<=0&&(o.smokeT=t.health<300?.12:.3,this.fx.emit(c,u,l,{color:t.health<300?`#3a3a3a`:`#d8d8d8`,size:.6,grow:2.2,life:1.8,vy:1.3,opacity:.5}))}return{felt:i,events:a}}explode(e){let t=e.phys;e.burnt=!0,e.fireT=1/0;for(let e=0;e<26;e++){let n=Math.random()*Math.PI*2,r=2+Math.random()*6;this.fx.emit(t.pos.x,t.pos.y+1,t.pos.z,{color:e%3?`#ff8c1a`:`#ffe08a`,size:2+Math.random()*2,grow:1.5,life:.9,vx:Math.cos(n)*r,vy:3+Math.random()*5,vz:Math.sin(n)*r,additive:!0,opacity:1})}for(let e=0;e<12;e++)this.fx.emit(t.pos.x+(Math.random()-.5)*3,t.pos.y+1.5,t.pos.z+(Math.random()-.5)*3,{color:`#222`,size:3,grow:2.5,life:4,vy:2.5,opacity:.6});e.shell&&(e.shell.material=this.burnMat);for(let t of e.wheels)t.pivot.visible=!1;t.vy=6,t.air=!0}},kc=new Map;function Ac(e){let t=kc.get(e);if(t)return t;let n=e.image,r=document.createElement(`canvas`);r.width=n.width,r.height=n.height;let i=r.getContext(`2d`,{willReadFrequently:!0});return i.drawImage(n,0,0),t={w:r.width,h:r.height,data:i.getImageData(0,0,r.width,r.height).data},kc.set(e,t),t}var jc=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,Mc=e=>(e%1+1)%1,Nc=new S(0,1,0);function Pc(e,t,{tint:n=!1,height:r=0}={}){e.updateWorldMatrix(!0,!0);let i=[],a=new S,o=new S,s=0,c=0,l=new S;e.traverse(e=>{if(!e.isMesh)return;let t=e.geometry.clone().applyMatrix4(e.matrixWorld);t.attributes.normal||(t=t.index?t.toNonIndexed():t,t.computeVertexNormals());let n=Array.isArray(e.material)?e.material[0]:e.material,r=t.attributes.position,u=r.count,d=new Float32Array(u*3),f=t.attributes.uv,p=n.map&&f?Ac(n.map):null;for(let e=0;e<u;e++){let t,r,i;if(p){let a=Mc(f.getX(e)),o=Mc(f.getY(e)),s=Math.min(p.w-1,Math.floor(a*p.w)),c=(Math.min(p.h-1,Math.floor((n.map.flipY?1-o:o)*p.h))*p.w+s)*4;t=jc(p.data[c]/255),r=jc(p.data[c+1]/255),i=jc(p.data[c+2]/255)}else t=n.color.r,r=n.color.g,i=n.color.b;d[e*3]=t,d[e*3+1]=r,d[e*3+2]=i}t.setAttribute(`color`,new Be(d,3));for(let e of Object.keys(t.attributes))[`position`,`normal`,`color`].includes(e)||t.deleteAttribute(e);let m=`${n.name||``}${e.name||``}`;if(/Headlight/i.test(m))for(let e=0;e<u;e++)a.add(l.fromBufferAttribute(r,e)),s++;else if(/TailLight/i.test(m))for(let e=0;e<u;e++)o.add(l.fromBufferAttribute(r,e)),c++;i.push(t.index?t.toNonIndexed():t)});let u=tt(i);u.computeBoundingBox();let d=u.boundingBox;{let e=u.attributes.position,t=0,n=1/0;for(let r=0;r<90;r+=1){let i=Math.cos(r*Math.PI/180),a=Math.sin(r*Math.PI/180),o=1/0,s=-1/0,c=1/0,l=-1/0;for(let t=0;t<e.count;t+=3){let n=e.getX(t)*i-e.getZ(t)*a,r=e.getX(t)*a+e.getZ(t)*i;n<o&&(o=n),n>s&&(s=n),r<c&&(c=r),r>l&&(l=r)}let u=(s-o)*(l-c);u<n-1e-6&&(n=u,t=r)}if(t){let e=t*Math.PI/180;u.rotateY(-e),a.applyAxisAngle(Nc,-e),o.applyAxisAngle(Nc,-e),u.computeBoundingBox(),d=u.boundingBox}}d.max.x-d.min.x>d.max.z-d.min.z&&(u.rotateY(Math.PI/2),a.applyAxisAngle(Nc,Math.PI/2),o.applyAxisAngle(Nc,Math.PI/2)),s&&c&&a.z/s<o.z/c&&u.rotateY(Math.PI),u.computeBoundingBox(),d=u.boundingBox,n&&Fc(u);let f=r?r/(d.max.y-d.min.y):t/(d.max.z-d.min.z);return u.translate(-(d.min.x+d.max.x)/2,-d.min.y,-(d.min.z+d.max.z)/2),u.scale(f,f,f),u}function Fc(e){let t=e.attributes.color,n=t.count,r=e=>Math.round(t.getX(e)*7)<<6|Math.round(t.getY(e)*7)<<3|Math.round(t.getZ(e)*7),i=new Map;for(let e=0;e<n;e++).3*t.getX(e)+.59*t.getY(e)+.11*t.getZ(e)<.1||i.set(r(e),(i.get(r(e))||0)+1);let a=-1,o=0;for(let[e,t]of i)t>o&&(o=t,a=e);let s=new Float32Array(n);for(let e=0;e<n;e++)s[e]=+(r(e)===a);e.setAttribute(`tintMask`,new Be(s,1))}var Ic=[`sedan`,`hatch`,`suv`,`taxi`],Lc=170,Rc=18,zc=440,Bc=560,Vc=90,Hc={2:8.5,3:11,4:13.5,5:15.5,6:16.5},Uc={"k-sedan":1300,"k-sports":1400,"k-hatch":1050,"k-suv":1750,"k-taxi":1e3,"k-police":1500,firetruck:9e3,"q-normal1":1200,"q-normal2":1200,"q-sports1":1300,"q-sports2":1300,"q-suv":1750,"q-taxi":1e3,"q-cop":1500,sedan:1300,hatch:1050,suv:1750,taxi:950,moto:250,"moto-policia":280,van:2100,delivery:3200,truck:6500,"garbage-truck":9e3,ambulance:3e3,"suv-luxury":2e3},Wc=e=>typeof e==`string`&&e.startsWith(`moto`),Gc=[`#e8e8e6`,`#c9ccd0`,`#8d9196`,`#2b2e33`,`#1c2a44`,`#7a1f22`,`#b7b2a4`,`#3d5a73`,`#f2f2f2`,`#5a5e63`];function Kc(){let e=new K,t=new L(`#ffffff`),n=new L(`#1e2830`),r=new L(`#141414`),i=new L(`#e9eef2`);q(e,0,1.75,0,2.5,2.7,11.5,0,t),q(e,1.26,2.1,-.3,.02,1.1,9.6,0,n),q(e,-1.26,2.1,-.3,.02,1.1,9.6,0,n),q(e,0,2.2,5.76,2.2,1.3,.02,0,n),q(e,0,3.15,0,2.3,.12,11,0,i);for(let t of[3.8,-3.6])for(let n of[1.1,-1.1])q(e,n,.5,t,.3,1,1,0,r);return e.build()}var qc=class{constructor(e,t,n){this.scene=e,this.terrain=n;let r=t.graph;this.nodes=r.nodes,this.edges=r.edges.map(e=>{let t=[0];for(let n=2;n<e.p.length;n+=2)t.push(t[t.length-1]+Math.hypot(e.p[n]-e.p[n-2],e.p[n+1]-e.p[n-1]));let n=(e.s||[]).map(n=>{let[r,i,a,o]=this.segmentAt(e,t,Math.min(n,t[t.length-1]-.01));return{d:n,grp:Math.abs(a-r)>Math.abs(o-i)?0:1}});return{...e,cum:t,len:t[t.length-1],sig:n}}),this.out=new Map;let i=(e,t)=>{this.out.has(e)||this.out.set(e,[]),this.out.get(e).push(t)};this.edges.forEach((e,t)=>{i(e.a,{e:t,dir:1}),e.o||i(e.b,{e:t,dir:-1})});let a=new Map,o=new Set;this.edges.forEach(e=>{for(let t of[e.a,e.b])a.set(t,(a.get(t)||0)+1);for(let t of e.sig)t.d<20&&o.add(e.a),e.len-t.d<20&&o.add(e.b)}),this.managed=new Set([...a].filter(([e,t])=>t>=3&&!o.has(e)).map(([e])=>e)),this.claims=new Map,this.edgeCells=new Map,this.edges.forEach((e,t)=>{for(let n=0;n<e.p.length;n+=2){let r=Math.floor(e.p[n]/150)*1e3+Math.floor(e.p[n+1]/150);this.edgeCells.has(r)||this.edgeCells.set(r,new Set),this.edgeCells.get(r).add(t)}}),this.agents=[];let c=new H({vertexColors:!0,roughness:.32,metalness:.35,envMapIntensity:1.2}),l=ms();this.carMeshes=Object.fromEntries(Ic.map(e=>[e,new m(Os(e),l,Lc)])),this.carMeshes.moto=new m(js({rider:!0}),l,Lc),this.carMeshes[`moto-policia`]=new m(js({rider:!0,police:!0}),l,16),this.carMeshes[`moto-vacia`]=new m(js({rider:!1,police:!0}),l,16),this.maxCars=Lc,this.collision=null,this.fx=null,this.accidentT=12+Math.random()*15,this.accidents=[],this.blockers=[],this.playerHit=0,this._n2={x:0,z:0},this.busMesh=new m(Kc(),c,Rc);for(let t of[...Object.values(this.carMeshes),this.busMesh])t.count=0,t.castShadow=!0,t.receiveShadow=!0,t.frustumCulled=!1,t.instanceMatrix.setUsage(Le),e.add(t);this.grid=new Map,this._m=new Xe,this._q=new s,this._e=new T(0,0,0,`YXZ`),this._v=new S,this._s=new S(1,1,1),this._c=new L,this._up=new S(0,1,0)}segmentAt(e,t,n){let r=0;for(;r<t.length-2&&t[r+1]<=n;)r++;return[e.p[r*2],e.p[r*2+1],e.p[r*2+2],e.p[r*2+3],r]}locate(e){let t=this.edges[e.e],n=e.dir>0?e.d:t.len-e.d,[r,i,a,o,s]=this.segmentAt(t,t.cum,Math.max(0,Math.min(t.len,n))),c=t.cum[s+1]-t.cum[s]||1,l=(n-t.cum[s])/c,u=(a-r)/c,d=(o-i)/c;e.dir<0&&(u=-u,d=-d);let f=-d,p=u,m=this.laneOffset(e,t);e.x=r+(a-r)*l+f*m,e.z=i+(o-i)*l+p*m,e.tx=u,e.tz=d}laneOffset(e,t){if(!t.o)return Math.max(1.2,t.w/4);let n=Math.max(1,Math.round(t.w/3.2));return(Math.min(e.lane,n-1)-(n-1)/2)*(t.w/n)}endDir(e,t){let n=this.edges[e].p,r=n.length,[i,a]=t>0?[n[r-2]-n[r-4],n[r-1]-n[r-3]]:[n[0]-n[2],n[1]-n[3]],o=Math.hypot(i,a)||1;return[i/o,a/o]}startDir(e,t){let n=this.edges[e].p,r=n.length,[i,a]=t>0?[n[2]-n[0],n[3]-n[1]]:[n[r-4]-n[r-2],n[r-3]-n[r-1]],o=Math.hypot(i,a)||1;return[i/o,a/o]}compatible(e,t){if(e.fromE===t.fromE&&e.fromDir===t.fromDir)return!0;let n=e=>e.inX*e.outX+e.inZ*e.outZ>.75,r=e=>e.inX*e.outZ-e.inZ*e.outX>.5&&!n(e);return!!(e.inX*t.inX+e.inZ*t.inZ<-.7&&n(e)&&n(t)||r(e)&&r(t)&&e.fromE!==t.fromE)}releaseClaim(e){e.claim!=null&&(this.claims.get(e.claim)?.delete(e),e.claim=null)}resolveIntersections(e){let t=new Map;for(let e of this.agents){if(e.claim!=null){let t=e.bus?14:8;(e.dead||e.e===e.claimOut&&e.d>t||e.e!==e.claimOut&&e.e!==e.claimFrom)&&this.releaseClaim(e)}if(e.request=null,!e.next||e.stunned>0)continue;let n=this.edges[e.e],r=e.dir>0?n.b:n.a,i=n.len-e.d;if(i>18||!this.managed.has(r)||e.claim===r)continue;let[a,o]=this.endDir(e.e,e.dir),[s,c]=this.startDir(e.next.e,e.next.dir),l={a:e,node:r,fromE:e.e,fromDir:e.dir,inX:a,inZ:o,outX:s,outZ:c,rank:n.r,remaining:i};e.request=l,t.has(r)||t.set(r,[]),t.get(r).push(l)}for(let[e,n]of t){n.sort((e,t)=>(t.a.waitT>6)-(e.a.waitT>6)||t.a.waitT-e.a.waitT||t.rank-e.rank||e.remaining-t.remaining);let t=this.claims.get(e);t||this.claims.set(e,t=new Set);let r=[];for(let i of n)i.a.waitT>20||[...t].every(e=>this.compatible(e.claimInfo,i))&&r.every(e=>this.compatible(e,i))?(t.add(i.a),i.a.claim=e,i.a.claimInfo=i,i.a.claimFrom=i.fromE,i.a.claimOut=i.a.next.e,i.a.request=null):i.a.waitT>6&&r.push(i)}}pickNext(e){let t=this.edges[e.e],n=e.dir>0?t.b:t.a,r=(this.out.get(n)||[]).filter(t=>t.e!==e.e);if(!r.length)return t.o?null:{e:e.e,dir:-e.dir};let i=0,a=r.map(t=>{let n=this.edges[t.e],r=1+n.r;e.bus&&n.r<3&&(r*=.05);let a=n.p,o=a.length,[s,c]=t.dir>0?[a[2]-a[0],a[3]-a[1]]:[a[o-4]-a[o-2],a[o-3]-a[o-1]],l=Math.hypot(s,c)||1;return(s*e.tx+c*e.tz)/l>.8&&(r*=2.5),i+=r,r}),o=Math.random()*i;for(let e=0;e<r.length;e++)if(o-=a[e],o<=0)return r[e];return r[r.length-1]}spawn(e,t){let n=Math.floor(e.x/150),r=Math.floor(e.z/150),i=Math.ceil(zc/150);for(let a=0;a<12;a++){let a=(n+Math.floor(Math.random()*7)-i)*1e3+(r+Math.floor(Math.random()*7)-i),o=this.edgeCells.get(a);if(!o)continue;let s=[...o],c=s[Math.floor(Math.random()*s.length)],l=this.edges[c];if(l.len<10)continue;let u=this.agents.filter(e=>e.bus).length,d=l.r>=3&&u<Rc&&Math.random()<.14,f={e:c,dir:l.o||Math.random()<.5?1:-1,d:5+Math.random()*(l.len-10),speed:0,lane:Math.floor(Math.random()*3),bus:d,stunned:0,mul:(d?.8:.85)+Math.random()*.3,color:d?`#c8102e`:Math.random()<.3?`#f5c518`:Gc[Math.floor(Math.random()*Gc.length)]};if(d&&this.busKeys?.length&&(f.bm=this.busKeys[Math.floor(Math.random()*this.busKeys.length)]),d||(f.kind=f.color===`#f5c518`?`taxi`:[`sedan`,`sedan`,`hatch`,`hatch`,`suv`][Math.floor(Math.random()*5)]),!d&&f.kind!==`taxi`&&Math.random()<.24?(f.kind=`moto`,f.color=[`#c8102e`,`#1c2a44`,`#1f1f24`,`#e8e8e6`,`#2e5c8a`,`#6d6f73`][Math.floor(Math.random()*6)],Math.random()<.18&&this.agents.filter(e=>e.police).length<4?(f.kind=`moto-policia`,f.color=`#f4f4f4`,f.police=!0):this.carMeshes[`moto-rappi`]&&Math.random()<.22&&this.agents.filter(e=>e.kind===`moto-rappi`).length<7?(f.kind=`moto-rappi`,f.color=`#ff441f`):this.motoKinds?.length&&Math.random()<.75&&(f.kind=this.motoKinds[Math.floor(Math.random()*this.motoKinds.length)])):!d&&this.extraKinds?.length&&Math.random()<.16&&(f.kind=this.extraKinds[Math.floor(Math.random()*this.extraKinds.length)],f.color=`#ffffff`,f.big=this.extraLen[f.kind]>5.5),!d&&[`sedan`,`hatch`,`suv`,`taxi`].includes(f.kind)){let e=f.kind===`taxi`?this.taxiKinds:this.civKinds;e?.length&&(f.kind=e[Math.floor(Math.random()*e.length)],f.color=`#ffffff`)}if(!d&&this.agents.filter(e=>!e.bus).length>=this.maxCars)return;if(this.locate(f),this.blockers.some(e=>Math.hypot(f.x-e.x,f.z-e.z)<e.r+25))continue;let p=Math.hypot(f.x-e.x,f.z-e.z);if(!(p>zc||p<(t?25:Vc))&&!this.near(f.x,f.z,12).length){f.speed=(Hc[l.r]||8)*f.mul*.6,f.yaw=Math.atan2(f.tx,f.tz),f.next=this.pickNext(f),this.agents.push(f);return}}}spawnAccident(e){for(let t=0;t<25;t++){let t=Math.floor(Math.random()*this.edges.length),n=this.edges[t];if(n.r<2||n.len<60)continue;let r={e:t,dir:n.o||Math.random()<.5?1:-1,d:25+Math.random()*(n.len-50),lane:Math.floor(Math.random()*3),speed:0,stunned:0,mul:1};this.locate(r);let i=Math.hypot(r.x-e.x,r.z-e.z);if(i<70||i>zc*.85||this.near(r.x,r.z,10).length)continue;let a=(e,t,n,i)=>{let a={...r,d:r.d+n,kind:e,color:t,bus:!1,crash:!0};return this.locate(a),a.yaw=Math.atan2(a.tx,a.tz)+i,a.hp=150+Math.random()*350,this.agents.push(a),this.makeLoose(a,0,0,0),a},o=(e,t)=>e?.length?[e[Math.floor(Math.random()*e.length)],`#ffffff`]:[t,Gc[Math.floor(Math.random()*Gc.length)]];if(a(...o(this.civKinds,Math.random()<.5?`sedan`:`hatch`),0,(Math.random()-.5)*1.2),a(...Math.random()<.4?o(this.taxiKinds,`taxi`):o(this.civKinds,`suv`),3.6,(Math.random()-.5)*2),this.extraKinds?.includes(`ambulance`)&&Math.random()<.5){let e=a(`ambulance`,`#ffffff`,-6.5,(Math.random()-.5)*.4);e.hp=1e3}return this.lastAccident={x:r.x,z:r.z,t:0},this.accidents.push({x:r.x,z:r.z,t:0,props:this.accidentProps(r,n)}),!0}return!1}accidentProps(e,t){let n=[],r=(r,i,a)=>{let o={...e,d:Math.max(1,Math.min(t.len-1,e.d+r))};this.locate(o);let s=-o.tz,c=o.tx;n.push({kind:a,x:o.x+s*i,z:o.z+c*i,yaw:Math.atan2(o.tx,o.tz)+Math.PI})},i=t=>-t*e.dir;for(let e=0;e<6;e++)r(i(6+e*3.2),-.2*e,`cone`);return r(i(-1),1.4,`cone`),r(i(-1),-1.4,`cone`),r(i(2.5),1.6,`cone`),r(i(26),t.o?-1.5:-(t.w/2+.8),`sign`),n}drawAccidentProps(){let e=this.propMeshes?.[`prop-cone`],t=this.propMeshes?.[`prop-sign`];if(!e||!t)return;let n=0,r=0,i=this._m,a=this._q,o=this._v,s=this._s;for(let c of this.accidents)for(let l of c.props){let c=l.kind===`cone`?e:t,u=l.kind===`cone`?n++:r++;u>=80||(a.setFromAxisAngle(this._up,l.yaw),i.compose(o.set(l.x,this.terrain.heightAt(l.x,l.z),l.z),a,s),c.setMatrixAt(u,i))}e.count=Math.min(n,80),t.count=Math.min(r,80),e.instanceMatrix.needsUpdate=t.instanceMatrix.needsUpdate=!0}near(e,t,n){let r=[];for(let i=Math.floor((e-n)/24);i<=Math.floor((e+n)/24);i++)for(let a=Math.floor((t-n)/24);a<=Math.floor((t+n)/24);a++){let o=this.grid.get(i*100003+a);if(o)for(let i of o)Math.hypot(i.x-e,i.z-t)<n&&r.push(i)}return r}rebuildGrid(){this.grid.clear();for(let e of this.agents){let t=Math.floor(e.x/24)*100003+Math.floor(e.z/24),n=this.grid.get(t);n||this.grid.set(t,n=[]),n.push(e)}}update(e,t,n,r=null,i=null){let a={x:n.pos.x,z:n.pos.z};this.agents=this.agents.filter(e=>{let t=Math.hypot(e.x-a.x,e.z-a.z)<Bc&&!e.dead;return t||this.releaseClaim(e),t});let o=this.agents.filter(e=>!e.bus&&!e.chase&&!e.mission);if(o.length>this.maxCars){o.sort((e,t)=>Math.hypot(t.x-a.x,t.z-a.z)-Math.hypot(e.x-a.x,e.z-a.z));for(let e of o.slice(0,o.length-this.maxCars))e.dead=!0,this.releaseClaim(e);this.agents=this.agents.filter(e=>!e.dead)}let s=this.maxCars+Rc*.5,c=this.agents.length<20;for(let e=0;e<(c?60:3)&&this.agents.length<s;e++)this.spawn(a,c);for(let t of this.accidents)t.t+=e;this.accidents=this.accidents.filter(e=>e.t<112&&Math.hypot(e.x-a.x,e.z-a.z)<Bc),this.drawAccidentProps(),this.accidentT-=e,this.accidentT<=0&&(this.accidentT=25+Math.random()*35,this.agents.filter(e=>e.crash).length<6&&this.spawnAccident(a)),this.rebuildGrid(),this.resolveIntersections(e);let l=Math.sin(n.heading),u=Math.cos(n.heading);for(let o of this.agents){if(o.loose){this.updateLoose(o,e);continue}if(o.chase)continue;let s=this.edges[o.e];if(o.stunned>0){o.stunned-=e,o.speed=0;continue}let c=(Hc[s.r]||8)*o.mul;for(let e of this.blockers){let t=e.x-o.x,n=e.z-o.z,r=Math.hypot(t,n);r>e.r+70||t*o.tx+n*o.tz<=0||(c=Math.min(c,Math.sqrt(Math.max(0,10*(r-e.r+3)))))}let l=s.len-o.d,u=(e,n,r)=>{for(let i of e.sig){let a=n>0?i.d:e.len-i.d;if(r&&a<1)continue;let s=r+a-(r?0:o.d);if(s<.5||s>45)continue;let l=oo(i.grp,t);(l===`red`||l===`yellow`&&s>14)&&(c=Math.min(c,Math.sqrt(Math.max(0,10*(s-5)))))}};if(u(s,o.dir,0),o.next&&l<45&&u(this.edges[o.next.e],o.next.dir,l),o.next&&l<20){let e=this.edges[o.next.e].p,t=e.length,[n,r]=o.next.dir>0?[e[2]-e[0],e[3]-e[1]]:[e[t-4]-e[t-2],e[t-3]-e[t-1]];(n*o.tx+r*o.tz)/(Math.hypot(n,r)||1)<.7&&(c=Math.min(c,5+l*.3))}let d=1/0,f=o.bus||o.big?6.5:Wc(o.kind)?1.4:3.2;for(let e of this.near(o.x,o.z,30)){if(e===o)continue;let t=e.x-o.x,n=e.z-o.z,r=t*o.tx+n*o.tz,i=Math.abs(t*-o.tz+n*o.tx);r<=0||i>2.3||e.tx*o.tx+e.tz*o.tz<.3||(d=Math.min(d,r-f-(e.bus?6:2.3)))}{let e=a.x-o.x,t=a.z-o.z,r=e*o.tx+t*o.tz,i=Math.abs(e*-o.tz+t*o.tx);r>0&&r<30&&i<(n.isCar?2.8:2.2)&&(d=Math.min(d,r-f-(n.isCar?2.5:1)))}if(i)for(let e of i){let t=e.pos.x-o.x,n=e.pos.z-o.z,r=t*o.tx+n*o.tz,i=Math.abs(t*-o.tz+n*o.tx);r>0&&r<30&&i<2.6&&(d=Math.min(d,r-f-2.5))}if(r)for(let e of r.crossingNear(o.x,o.z,24)){let t=e.x-o.x,n=e.z-o.z,r=t*o.tx+n*o.tz,i=Math.abs(t*-o.tz+n*o.tx);r>0&&i<2.4&&(d=Math.min(d,r-f-.5))}if(d<1/0&&(c=Math.min(c,Math.max(0,d-2)*1.1)),o.request){let e=l-(o.bus?8:6.5);c=Math.min(c,Math.sqrt(Math.max(0,12*e)))}for(o.waitT=o.request&&o.speed<.5?(o.waitT||0)+e:o.request&&o.waitT||0,o.speed=o.speed<c?Math.min(c,o.speed+2.6*e):Math.max(c,o.speed-9*e),o.d+=o.speed*e;o.d>=this.edges[o.e].len;){if(o.d-=this.edges[o.e].len,!o.next){o.dead=!0;break}o.e=o.next.e,o.dir=o.next.dir,this.locate(o),o.next=this.pickNext(o)}o.dead||this.locate(o)}this.playerHit=0;let d=n.spec?.m||(n.isCar?18e3:80);for(let e of this.near(a.x,a.z,14)){let t=Wc(e.kind),r=e.bus?[4.2,1.4,-1.4,-4.2]:e.big?[2.1,0,-2.1]:t?[.5,-.5]:[1.2,-1.2],i=e.bus?1.35:t?.45:1.05,a=e.bus?12e3:Uc[e.kind]||(Wc(e.kind)?250:1300),o=Math.sin(e.yaw??Math.atan2(e.tx,e.tz)),s=Math.cos(e.yaw??Math.atan2(e.tx,e.tz));for(let[t,c]of n.circles){let f=n.pos.x+l*t,p=n.pos.z+u*t;for(let t of r){let r=e.x+o*t,l=e.z+s*t,u=f-r,m=p-l,h=Math.hypot(u,m);if(h>c+i||h<1e-4)continue;u/=h,m/=h;let g=c+i-h,_=e.loose?a/(a+d):1;n.pos.x+=u*g*_,n.pos.z+=m*g*_,e.loose&&(e.x-=u*g*(1-_),e.z-=m*g*(1-_));let v=e.loose?e.loose.vx:e.tx*e.speed,y=e.loose?e.loose.vz:e.tz*e.speed,b=(n.vx-v)*u+(n.vz-y)*m;if(b>=0)continue;let x=-1.15*b/(1/d+1/a);n.vx+=x/d*u,n.vz+=x/d*m;let S=x/d,C=x/a;if(n.hit?n.hit(S,f-u*c,p-m*c):this.playerHit=Math.max(this.playerHit,S),e.hp=(e.hp??1e3)-Tc(C),e.loose||C>2.2||-b>5){let n=t*(o*m-s*u)*C*.35;this.makeLoose(e,v-C*u,y-C*m,n)}else e.stunned=2.5}}}let f=Object.fromEntries(Object.keys(this.carMeshes).map(e=>[e,0])),p=0;for(let t of this.agents){if(!t.loose&&!t.chase){let n=Math.atan2(t.tx,t.tz)-t.yaw;n=Math.atan2(Math.sin(n),Math.cos(n)),t.yaw+=n*Math.min(1,e*7)}(t.hp??1e3)<550&&this.fx&&(t.smokeT=(t.smokeT||0)-e,t.smokeT<=0&&(t.smokeT=t.hp<250?.1:.28,this.fx.emit(t.x+Math.sin(t.yaw)*1.5,this.terrain.heightAt(t.x,t.z)+1.1,t.z+Math.cos(t.yaw)*1.5,{color:t.hp<250?`#333`:`#d5d5d5`,size:.6,grow:2.2,life:1.8,vy:1.3,opacity:.5})));let n=Math.sin(t.yaw),r=Math.cos(t.yaw),i=t.bus?4:1.4,a=this.terrain.heightAt(t.x+n*i,t.z+r*i),o=this.terrain.heightAt(t.x-n*i,t.z-r*i);this._e.set(-Math.atan2(a-o,2*i),t.yaw,0),this._q.setFromEuler(this._e),this._m.compose(this._v.set(t.x,(a+o)/2+.16,t.z),this._q,this._s);let s=t.bus?this.carMeshes[t.bm]||this.busMesh:this.carMeshes[t.kind],c=t.bus&&!this.carMeshes[t.bm]?p++:f[t.bus?t.bm:t.kind]++;s.setMatrixAt(c,this._m),s.setColorAt(c,this._c.set(t.color))}for(let e of Object.keys(this.carMeshes))this.carMeshes[e].count=f[e];this.busMesh.count=p;for(let e of[...Object.values(this.carMeshes),this.busMesh])e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}makeLoose(e,t,n,r){e.loose||(e.loose={vx:0,vz:0,w:0,t:0},e.next=null,this.releaseClaim(e),e.speed=0,e.yaw??=Math.atan2(e.tx,e.tz)),e.loose.vx=t,e.loose.vz=n,e.loose.w+=r,e.loose.t=0}updateLoose(e,t){let n=e.loose;n.t+=t;let r=Math.hypot(n.vx,n.vz);if(r>0){let e=Math.min(r,7.5*t);n.vx-=n.vx/r*e,n.vz-=n.vz/r*e}if(e.x+=n.vx*t,e.z+=n.vz*t,e.yaw+=n.w*t,n.w*=Math.exp(-2.5*t),this.collision){r>1.5&&this.collision.knock(e.x,e.z,e.bus?1.3:Wc(e.kind)?.45:1,n.vx,n.vz);let t={x:e.x,z:e.z},i=this.collision.resolveCircle(t,e.bus?1.3:Wc(e.kind)?.45:1,this._n2);if(i){e.x=t.x,e.z=t.z;let r=n.vx*i.x+n.vz*i.z;r<0&&(n.vx-=i.x*r*1.3,n.vz-=i.z*r*1.3,e.hp=(e.hp??1e3)-Tc(-r))}}n.t>(e.crash?110:45)&&(e.dead=!0)}async loadBusesAndMotos(){let e=new st,t=ms(),n=(e,n,r)=>{let i=new m(n,t,r);i.count=0,i.castShadow=i.receiveShadow=!0,i.frustumCulled=!1,i.instanceMatrix.setUsage(Le),this.scene.add(i),this.carMeshes[e]=i};this.busKeys=[],this.motoKinds=[];for(let[t,n,r]of[[`prop-cone`,`construction-cone`,.6],[`prop-sign`,`road-sign-warning`,2]])try{let i=Pc((await new Promise((t,r)=>e.load(`./assets/props/${n}.glb`,t,void 0,r))).scene,1,{height:r}),a=new m(i,new H({vertexColors:!0,roughness:.6}),80);a.count=0,a.castShadow=!0,a.frustumCulled=!1,a.instanceMatrix.setUsage(Le),this.scene.add(a),(this.propMeshes??={})[t]=a}catch(e){console.warn(`No se pudo cargar`,n,e)}let r=t=>new Promise((n,r)=>e.load(t,n,void 0,r));for(let[e,t]of[[`montreal`,11.5],[`google`,11]])try{let i=Pc((await r(`./assets/bus/${e}.glb`)).scene,t,{tint:!0});n(`bus-${e}`,i,40),this.busKeys.push(`bus-${e}`)}catch(t){console.warn(`No se pudo cargar el bus`,e,t)}for(let[e,t,i,a,o]of[[`vespa`,1.8,.78,-.12,!1],[`suzuki`,2,.82,-.1,!1],[`sport`,1.95,.8,-.1,!0]])try{let s=Pc((await r(`./assets/moto/${e}.glb`)).scene,t,{tint:!0});o&&s.rotateY(Math.PI);let c=js({rider:!0,bike:!1,wheels:!1});c.deleteAttribute(`uv`),c.translate(0,i-.84,a+.3),s.attributes.tintMask||s.setAttribute(`tintMask`,new Be(new Float32Array(s.attributes.position.count),1));let l=tt([s,c]);if(n(`moto-${e}`,l,60),this.motoKinds.push(`moto-${e}`),e===`suzuki`){let e=js({rider:!0,bike:!1,wheels:!1,rappi:!0});e.deleteAttribute(`uv`),e.translate(0,i-.84,a+.3),n(`moto-rappi`,tt([s.clone(),e]),24)}}catch(t){console.warn(`No se pudo cargar la moto`,e,t)}}async loadExtraVehicles(){let e=new st,t={van:[`van`,5],delivery:[`delivery`,6],truck:[`truck`,7],"garbage-truck":[`garbage-truck`,8],ambulance:[`ambulance`,6],"suv-luxury":[`suv-luxury`,4.8],firetruck:[`firetruck`,8],"k-sedan":[`sedan`,4.6],"k-sports":[`sedan-sports`,4.5],"k-hatch":[`hatchback-sports`,4],"k-suv":[`suv`,4.7],"k-taxi":[`taxi`,4.5],"k-police":[`police`,4.6],"q-normal1":[`q/normal1`,4.3],"q-normal2":[`q/normal2`,4.2],"q-sports1":[`q/sports1`,4.3],"q-sports2":[`q/sports2`,4.3],"q-suv":[`q/suv`,4.8],"q-taxi":[`q/taxi`,4.4],"q-cop":[`q/cop`,4.5]};this.extraKinds=[],this.extraLen={},this.civKinds=[],this.taxiKinds=[];let n=new H({vertexColors:!0,roughness:.4,metalness:.25,envMapIntensity:1.1});for(let[r,[i,a]]of Object.entries(t))try{let t=Pc((await new Promise((t,n)=>e.load(`./assets/cars/${i}.glb`,t,void 0,n))).scene,a),o=new m(t,n,40);o.count=0,o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1,o.instanceMatrix.setUsage(Le),this.scene.add(o),this.carMeshes[r]=o,this.extraLen[r]=a,/taxi/.test(r)?this.taxiKinds.push(r):/^(k|q)-/.test(r)&&!/police|cop/.test(r)?this.civKinds.push(r):/police|cop/.test(r)||this.extraKinds.push(r)}catch(e){console.warn(`No se pudo cargar`,r,e)}}},Jc=[[`Plaza de Bolívar`,4.5981,-74.076],[`Parque de Usaquén`,4.6947,-74.0307],[`Unicentro`,4.7022,-74.0418],[`Universidad Nacional`,4.6365,-74.083],[`Parque Nacional`,4.6235,-74.064],[`Zona G`,4.6565,-74.0565],[`Park Way`,4.6305,-74.0748],[`Santa Bárbara`,4.6965,-74.0335]],Yc=class{constructor({hud:e,map:t,roadIndex:n,labels:r,pois:i,onPick:a,canCancel:o=()=>!1,warning:s=()=>``}){this.canCancel=o,this.warning=s,this.hud=e,this.map=t,this.roadIndex=n,this.labels=r,this.pois=i,this.onPick=a,this.el=document.getElementById(`spawn`),this.canvas=document.getElementById(`spawn-map`),this.ctx=this.canvas.getContext(`2d`),this.tip=document.getElementById(`spawn-tip`),this.hover=null,this.open=!1,this.bindEvents(),this.buildQuickPicks(),this.closeBtn=document.createElement(`button`),this.closeBtn.className=`menu-close`,this.closeBtn.textContent=`Volver al juego (Esc)`,this.closeBtn.onclick=()=>this.hide(),this.el.appendChild(this.closeBtn),this.warnEl=document.createElement(`p`),this.warnEl.className=`menu-warn`,this.el.querySelector(`header`)?.appendChild(this.warnEl),addEventListener(`keydown`,e=>{e.code===`Escape`&&this.open&&this.canCancel()&&this.hide()})}fit(){let e=this.canvas.getBoundingClientRect();this.W=e.width,this.H=e.height,this.canvas.width=e.width*devicePixelRatio,this.canvas.height=e.height*devicePixelRatio;let t=this.hud.base;this.scale=Math.min(this.W/t.width,this.H/t.height)*.95,this.cx=t.width/2,this.cy=t.height/2}toScreen(e,t){let[n,r]=this.hud.toCanvas(e,t);return[(n-this.cx)*this.scale+this.W/2,(r-this.cy)*this.scale+this.H/2]}toWorld(e,t){let n=(e-this.W/2)/this.scale+this.cx,r=(t-this.H/2)/this.scale+this.cy,i=this.hud.B;return[(n-20)*4+i.minX,(r-20)*4+i.minZ]}show({first:e=!1}={}){this.open=!0,this.closeBtn.style.display=this.canCancel()?``:`none`,this.closeBtn.textContent=e?`Empezar en el Parque de la 93 (Esc)`:`Volver al juego (Esc)`;let t=``;try{t=this.warning()}catch{}this.warnEl.textContent=t,this.el.classList.remove(`hidden`),this.fit(),this.draw()}hide(){this.open=!1,this.el.classList.add(`hidden`)}snap(e,t){return this.roadIndex.nearest(e,t,80,e=>e.r>=2)||this.roadIndex.nearest(e,t,80,e=>e.r>=1)}pick(e){e&&(this.hide(),this.onPick(e))}bindEvents(){let e=null,t=this.canvas;t.addEventListener(`wheel`,e=>{e.preventDefault();let n=t.getBoundingClientRect(),r=e.clientX-n.left,i=e.clientY-n.top,a=(r-this.W/2)/this.scale+this.cx,o=(i-this.H/2)/this.scale+this.cy;this.scale=Math.max(.15,Math.min(12,this.scale*(e.deltaY<0?1.2:1/1.2))),this.cx=a-(r-this.W/2)/this.scale,this.cy=o-(i-this.H/2)/this.scale,this.draw()},{passive:!1}),t.addEventListener(`pointerdown`,n=>{e={x:n.clientX,y:n.clientY,cx:this.cx,cy:this.cy,moved:!1},t.setPointerCapture(n.pointerId)}),t.addEventListener(`pointermove`,n=>{let r=t.getBoundingClientRect();if(e){let t=n.clientX-e.x,r=n.clientY-e.y;Math.hypot(t,r)>5&&(e.moved=!0),e.moved&&(this.cx=e.cx-t/this.scale,this.cy=e.cy-r/this.scale)}let[i,a]=this.toWorld(n.clientX-r.left,n.clientY-r.top);this.hover=this.snap(i,a),this.hover?(this.tip.style.display=`block`,this.tip.style.left=`${n.clientX+14}px`,this.tip.style.top=`${n.clientY+14}px`,this.tip.textContent=this.hover.road.n||`Vía sin nombre`):this.tip.style.display=`none`,this.draw()}),t.addEventListener(`pointerup`,n=>{if(e&&!e.moved){let e=t.getBoundingClientRect(),[r,i]=this.toWorld(n.clientX-e.left,n.clientY-e.top);this.pick(this.snap(r,i))}e=null}),t.addEventListener(`pointerleave`,()=>{this.tip.style.display=`none`,this.hover=null,this.draw()}),addEventListener(`resize`,()=>{this.open&&(this.fit(),this.draw())})}buildQuickPicks(){let e=document.getElementById(`spawn-quick`),t=[{n:`Parque de la 93`,x:this.map.spawn.x,z:this.map.spawn.z,direct:!0}],n=this.map.meta;for(let[e,r,i]of Jc)t.push({n:e,x:(i-n.lon0)*n.mx,z:-(r-n.lat0)*n.mz});for(let e of this.labels)e.tm||[`Monserrate`,`Guadalupe`,`Torre Colpatria`,`Torres del Parque`].includes(e.n)||t.some(t=>t.n===e.n)||t.push(e);for(let n of t){let t=document.createElement(`button`);t.textContent=n.n,t.onclick=()=>this.pick(n.direct?{x:n.x,z:n.z,heading:this.map.spawn.heading}:this.snap(n.x,n.z)),e.appendChild(t)}let r=document.createElement(`button`);r.textContent=`Estación de TransMilenio`,r.onclick=()=>{let e=this.labels.filter(e=>e.tm),t=e[Math.floor(Math.random()*e.length)];this.pick(this.roadIndex.nearest(t.x,t.z,80,e=>/Caracas|Autopista/.test(e.n))||this.snap(t.x,t.z))},e.appendChild(r);let i=document.createElement(`button`);i.textContent=`Un OXXO al azar`,i.onclick=()=>{let e=this.pois.filter(e=>e.k===`oxxo`),t=e[Math.floor(Math.random()*e.length)];this.pick(this.snap(t.x,t.z))},e.appendChild(i);let a=document.createElement(`button`);a.textContent=`Aleatorio`,a.onclick=()=>{let e=this.map.roads.filter(e=>e.r>=2),t=e[Math.floor(Math.random()*e.length)];this.pick(this.snap(t.p[0],t.p[1]))},e.appendChild(a)}draw(){if(!this.open)return;let e=this.ctx,t=devicePixelRatio;if(e.setTransform(t,0,0,t,0,0),e.fillStyle=`#12171c`,e.fillRect(0,0,this.W,this.H),e.save(),e.translate(this.W/2,this.H/2),e.scale(this.scale,this.scale),e.imageSmoothingEnabled=this.scale<2,this.scale>=.55)this.hud.drawTiles(e,this.cx,this.cy,Math.max(this.W,this.H)/this.scale/1.4,2)&&(cancelAnimationFrame(this._raf),this._raf=requestAnimationFrame(()=>this.draw()));else{let t=this.hud.overview;e.drawImage(t,-this.cx,-this.cy,t.width*4,t.height*4)}e.restore();let n=this.scale>1.2;e.font=`600 11px system-ui`,e.textBaseline=`middle`;for(let t of this.pois){let r=t.k===`oxxo`||t.k===`cai`||t.k===`policia`;if(!r&&!n)continue;let[i,a]=this.toScreen(t.x,t.z);if(i<-20||a<-20||i>this.W+20||a>this.H+20)continue;let o=co[t.k]||[`#555`,`#fff`];e.fillStyle=o[0]===`#ffffff`?o[1]:o[0],e.strokeStyle=`#000`,e.lineWidth=1,e.beginPath(),t.k===`cai`||t.k===`policia`?e.rect(i-5,a-5,10,10):e.arc(i,a,r?5:3.5,0,Math.PI*2),e.fill(),e.stroke(),n&&(e.fillStyle=`#fff`,e.fillText(t.n,i+8,a))}e.font=`700 12px system-ui`;let r=[];for(let t of this.labels){let[n,i]=this.toScreen(t.x,t.z);n<0||i<0||n>this.W||i>this.H||(e.fillStyle=t.tm?`#e04a3f`:`#ffd23f`,e.beginPath(),e.arc(n,i,t.tm?4:5,0,Math.PI*2),e.fill(),r.push({text:t.n,x:n,y:i,prio:+!t.tm}))}if(e.fillStyle=`#fff`,lc(e,r,{stroke:{color:`rgba(0,0,0,0.7)`,width:3}}),this.hover){let[t,n]=this.toScreen(this.hover.x,this.hover.z);e.fillStyle=`#f5c518`,e.strokeStyle=`#000`,e.lineWidth=2,e.beginPath(),e.moveTo(t,n),e.lineTo(t-8,n-18),e.arc(t,n-20,8,Math.PI*.8,Math.PI*.2,!1),e.closePath(),e.fill(),e.stroke()}}},Xc=230,Zc=320,Qc=400,$c=60,el=[`#2d3e50`,`#8e2b2b`,`#3a5f3a`,`#6b4c8a`,`#c7a14a`,`#1f1f24`,`#6d6f73`,`#a8423a`,`#2e5c8a`,`#d9d4c7`,`#4a3b2f`,`#7b1f3a`],tl=[`#23272e`,`#2f3c55`,`#3b3530`,`#1a1a1e`,`#4b4f56`,`#5a4a3a`],nl=[`#8d5a3b`,`#b07a55`,`#c98f68`,`#e0b08a`,`#6b4430`,`#a86e4a`],rl=class{constructor(e,t,n){this.scene=e,this.traffic=t,this.terrain=n,this.edges=t.edges,this.adj=new Map,this.edges.forEach((e,t)=>{for(let n of[e.a,e.b])this.adj.has(n)||this.adj.set(n,[]),this.adj.get(n).push(t)}),this.peds=[],this.max=Xc,this.crossing=[],this.carHits=[];let r=new F(.16,.84,.18);r.translate(0,-.42,0);let i=new F(.44,.62,.24);i.translate(0,1.17,0);let a=new F(.62,.5,.14);a.translate(0,1.2,0);let o=new F(.22,.25,.23);o.translate(0,1.64,0);let c=()=>new Oe({color:`#ffffff`}),l=t=>{let n=new m(t,c(),Xc);return n.count=0,n.castShadow=!0,n.frustumCulled=!1,n.instanceMatrix.setUsage(Le),e.add(n),n};this.mTorso=l(i),this.mArms=l(a),this.mHead=l(o),this.mLegL=l(r),this.mLegR=l(r),this._m=new Xe,this._b=new Xe,this._l=new Xe,this._r=new Xe,this._q=new s,this._v=new S,this._s=new S(1,1,1),this._c=new L}sidewalkPoint(e,t,n){let r=this.edges[e],[i,a,o,s,c]=this.traffic.segmentAt(r,r.cum,Math.max(0,Math.min(r.len,t))),l=r.cum[c+1]-r.cum[c]||1,u=(t-r.cum[c])/l,d=(o-i)/l,f=(s-a)/l,p=r.w/2+1.25;return[i+(o-i)*u-f*p*n,a+(s-a)*u+d*p*n,d,f]}place(e){let t=this.edges[e.e],n=e.dir>0?e.d:t.len-e.d,[r,i,a,o]=this.sidewalkPoint(e.e,n,e.side);e.bx=r,e.bz=i,e.fx=a*e.dir,e.fz=o*e.dir}spawn(e,t){let n=this.traffic,r=Math.floor(e.x/150),i=Math.floor(e.z/150),a=Math.ceil(Zc/150);for(let o=0;o<10;o++){let o=(r+Math.floor(Math.random()*7)-a)*1e3+(i+Math.floor(Math.random()*7)-a),s=n.edgeCells.get(o);if(!s)continue;let c=[...s],l=c[Math.floor(Math.random()*c.length)],u=this.edges[l];if(u.len<12||u.r>5)continue;let d={e:l,dir:Math.random()<.5?1:-1,side:Math.random()<.5?1:-1,d:3+Math.random()*(u.len-6),speed:1.05+Math.random()*.5,phase:Math.random()*6,mode:`walk`,ox:0,oz:0,vx:0,vz:0,wait:0,shirt:el[Math.floor(Math.random()*el.length)],pants:tl[Math.floor(Math.random()*tl.length)],skin:nl[Math.floor(Math.random()*nl.length)],scale:.92+Math.random()*.16,hp:100,agile:Math.random()<.6,cash:Math.random()<.12?0:Math.round((2e3+Math.random()**2.2*28e3)/100)*100};Math.random()<.05&&(d.armed=!0,d.ammo=7+Math.floor(Math.random()*10),d.avKind=Math.random()<.75?`m_suit`:`w_suit`),this.place(d);let f=Math.hypot(d.bx-e.x,d.bz-e.z);if(!(f>Zc||f<(t?15:$c))){d.x=d.bx,d.z=d.bz,d.yaw=Math.atan2(d.fx,d.fz),this.peds.push(d);return}}}turn(e){let t=this.edges[e.e],n=e.dir>0?t.b:t.a,r=(this.adj.get(n)||[]).filter(t=>t!==e.e&&this.edges[t].r<=5),i=[e.bx,e.bz];if(!r.length){e.dir=-e.dir,e.d=0;return}let a=r[Math.floor(Math.random()*r.length)],o=this.edges[a],s=o.a===n?1:-1,c=s>0?0:o.len,l=[1,-1].map(e=>{let[t,n]=this.sidewalkPoint(a,c+(s>0?1.5:-1.5),e);return{side:e,x:t,z:n,d:Math.hypot(t-i[0],n-i[1])}}).sort((e,t)=>e.d-t.d),u=Math.random()<.7?l[0]:l[1];e.e=a,e.dir=s,e.side=u.side,e.d=1.5,u.d>3.5&&(e.mode=`cross`,e.cross={x0:i[0],z0:i[1],x1:u.x,z1:u.z,len:u.d,t:0},e.wait=0)}carComing(e){let t=(e.x0+e.x1)/2,n=(e.z0+e.z1)/2;for(let e of this.traffic.near(t,n,26)){if(e.speed<2)continue;let r=t-e.x,i=n-e.z;if(r*e.tx+i*e.tz>0)return!0}return!1}crossingNear(e,t,n){let r=[];for(let i of this.crossing)Math.abs(i.x-e)<n&&Math.abs(i.z-t)<n&&r.push(i);return r}update(e,t){let n={x:t.pos.x,z:t.pos.z};this.peds=this.peds.filter(e=>Math.hypot(e.x-n.x,e.z-n.z)<Qc);let r=this.peds.length<20;this.peds.length>this.max&&(this.peds.sort((e,t)=>Math.hypot(e.x-n.x,e.z-n.z)-Math.hypot(t.x-n.x,t.z-n.z)),this.peds.length=this.max);for(let e=0;e<(r?80:3)&&this.peds.length<this.max;e++)this.spawn(n,r);let i=Math.sin(t.heading),a=Math.cos(t.heading),o=Math.abs(t.speed);this.crossing=[],this.carHits=[];for(let n of this.peds){if(n.mode===`free`)continue;let r=!0;if(n.mode===`cross`){let t=n.cross;t.t===0&&n.wait<9&&this.carComing(t)?(n.wait+=e,r=!1):(t.t=Math.min(1,t.t+n.speed*1.15*e/t.len),n.bx=t.x0+(t.x1-t.x0)*t.t,n.bz=t.z0+(t.z1-t.z0)*t.t,n.fx=(t.x1-t.x0)/t.len,n.fz=(t.z1-t.z0)/t.len,this.crossing.push(n),t.t>=1&&(n.mode=`walk`))}else{n.d+=n.speed*e;let t=this.edges[n.e];n.d>=t.len-1.5&&(this.place(n),this.turn(n)),n.mode===`walk`&&this.place(n)}let s=n.x-t.pos.x,c=n.z-t.pos.z,l=(s*i+c*a)*Math.sign(t.speed||1),u=s*a-c*i,d=o<7||n.agile&&o<17;if(t.isCar&&d&&o>2&&l>-1&&l<4+o*.9&&Math.abs(u)<2.4){let e=u>=0?1:-1;n.vx=a*e*5.5,n.vz=-i*e*5.5}n.ox+=n.vx*e,n.oz+=n.vz*e,n.vx*=Math.exp(-4*e),n.vz*=Math.exp(-4*e),n.ox*=Math.exp(-.6*e),n.oz*=Math.exp(-.6*e),n.x=n.bx+n.ox,n.z=n.bz+n.oz;for(let[e,r]of t.circles){let s=t.pos.x+i*e,c=t.pos.z+a*e,l=n.x-s,u=n.z-c,d=Math.hypot(l,u),f=r+.35;if(d<f&&d>1e-4&&t.isCar&&o>4){this.carHits.push({p:n,speed:o,nx:l/d,nz:u/d});break}d<f&&d>1e-4&&(n.ox+=l/d*(f-d),n.oz+=u/d*(f-d),n.x=n.bx+n.ox,n.z=n.bz+n.oz)}let f=Math.hypot(n.vx,n.vz)>1.5;(r||f)&&(n.phase+=e*(f?14:n.speed*5.2));let p=(f?Math.atan2(n.vx,n.vz):Math.atan2(n.fx,n.fz))-n.yaw;p=Math.atan2(Math.sin(p),Math.cos(p)),n.yaw+=p*Math.min(1,e*8),n.swing=r||f?Math.sin(n.phase)*.5:0,n.animSpeed=f?5:r?n.speed*(n.mode===`cross`?1.15:1):0}this.render(n,e)}setAvatars(e){this.avatars=[],this.avKinds=tc;for(let t=0;t<18;t++){let n=tc[t%tc.length],r=e.create(n);r.kind=n,r.root.visible=!1,r.owner=null,this.scene.add(r.root),this.avatars.push(r)}}render(e,t){let n=this._v.set(0,1,0).clone();if(this.avatars&&e){for(let t of this.avatars)t.owner&&(!this.peds.includes(t.owner)||Math.hypot(t.owner.x-e.x,t.owner.z-e.z)>47)&&(t.owner.avatar=null,t.owner=null);let n=this.peds.filter(t=>!t.avatar&&Math.hypot(t.x-e.x,t.z-e.z)<42).sort((t,n)=>(n.mode===`free`)-(t.mode===`free`)||Math.hypot(t.x-e.x,t.z-e.z)-Math.hypot(n.x-e.x,n.z-e.z));for(let e of n){e.avKind??=tc[Math.floor(Math.random()*tc.length)];let t=this.avatars.find(t=>!t.owner&&t.kind===e.avKind)||this.avatars.find(e=>!e.owner);if(!t)break;t.owner=e,e.avatar=t,t.revive(),t.arm(!!e.armed),t.aim(!!e.aiming)}for(let e of this.avatars){if(e.root.visible=!!e.owner,!e.owner)continue;let n=e.owner;e.root.position.set(n.x,this.terrain.heightAt(n.x,n.z)+.26,n.z),e.root.rotation.y=n.yaw,e.root.scale.setScalar(n.scale),e.setSpeed(n.animSpeed||0,t)}}let r=0;for(let e of this.peds){if(e.avatar)continue;let t=this.terrain.heightAt(e.x,e.z)+.26;this._q.setFromAxisAngle(n,e.yaw),this._b.compose(this._v.set(e.x,t,e.z),this._q,this._s.set(e.scale,e.scale,e.scale)),this.mTorso.setMatrixAt(r,this._b),this.mArms.setMatrixAt(r,this._b),this.mHead.setMatrixAt(r,this._b);for(let[t,n,i]of[[this.mLegL,-.11,e.swing],[this.mLegR,.11,-e.swing]])this._l.makeRotationX(i),this._l.setPosition(n,.86,0),this._r.multiplyMatrices(this._b,this._l),t.setMatrixAt(r,this._r),t.setColorAt(r,this._c.set(e.pants));this.mTorso.setColorAt(r,this._c.set(e.shirt)),this.mArms.setColorAt(r,this._c.set(e.shirt).multiplyScalar(.85)),this.mHead.setColorAt(r,this._c.set(e.skin)),r++}for(let e of[this.mTorso,this.mArms,this.mHead,this.mLegL,this.mLegR])e.count=r,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)}},il=11,al=.45,ol=1.2,sl=.8,cl=7.5,ll=class{constructor(e,t,n=null){this.collision=e,this.terrain=t,this.roofs=n,this.pos=new S,this.heading=0,this.speed=0,this.vx=0,this.vz=0,this.vy=0,this.air=0,this.airborne=!1,this.phase=0,this.isCar=!1,this.circles=[[0,.35]],this.steer=0,this._n={x:0,z:0},this.jumpHeld=!1,this.surface=null,this.roof=null,this.hasChute=!1,this.chute=!1,this.cvx=0,this.cvz=0,this.yawRate=0,this.chuteSink=2.8,this.fallFrom=0,this.landed=0,this.frozen=!1}supportAt(e,t,n){let r=this.terrain.heightAt(e,t)+.24,i=null;if(this.roofs){let a=this.roofs.roofAt(e,t);a&&a.top+.06<=n+al&&a.top+.06>r&&(r=a.top+.06,i=a)}return this._roofHit=i,r}place(e,t,n,r=null){this.pos.set(e,0,t),this.pos.y=r??this.terrain.heightAt(e,t)+.24,this.supportAt(e,t,this.pos.y),this.roof=this._roofHit,this.heading=n,this.speed=this.vx=this.vz=this.vy=this.air=0,this.airborne=!1,this.chute=!1,this.landed=0}ledgeAhead(){if(!this.roofs||this.surface||this.chute)return null;let e=Math.sin(this.heading),t=Math.cos(this.heading),n=this.roofs.roofAt(this.pos.x,this.pos.z);for(let r of[.55,.9,1.3]){let i=this.pos.x+e*r,a=this.pos.z+t*r,o=this.roofs.roofAt(i,a);if(!o||o===n)continue;let s=o.top-this.pos.y;if(s<sl||s>cl)return null;let c=i+e*.7,l=a+t*.7;return this.roofs.roofAt(c,l)===o?{r:o,x:c,z:l,y:o.top+.06}:null}return null}updateClimb(e){let t=this.climb;t.t+=e;let n=Math.min(1,t.t/t.dur),r=Math.min(1,n/.75),i=Math.max(0,(n-.75)/.25),a=e=>e*e*(3-2*e);this.pos.y=t.y0+(t.y1-t.y0)*a(r),this.pos.x=t.x0+(t.x1-t.x0)*a(i),this.pos.z=t.z0+(t.z1-t.z0)*a(i),n>=1&&(this.climb=null,this.pos.set(t.x1,t.y1,t.z1),this.roof=t.r,this.airborne=!1,this.vy=0,this.air=0,this.speed=0)}step(e,t,n){if(this.frozen)return;if(this.climb){this.updateClimb(e),this.jumpHeld=t.handbrake;return}let r=t.run,i=t.move||{x:0,z:0},a=Math.min(1,Math.hypot(i.x,i.z)),o=t.handbrake&&!this.jumpHeld;if(this.jumpHeld=t.handbrake,!this.chute&&!this.surface&&(o||this.airborne&&this.vy>-4&&a>.3)){let e=this.ledgeAhead();if(e){let t=e.y-this.pos.y;this.climb={t:0,dur:.45+t*.13,x0:this.pos.x,z0:this.pos.z,y0:this.pos.y,x1:e.x,z1:e.z,y1:e.y,r:e.r},this.climbStarted=!0,this.speed=0,this.vx=this.vz=0,this.vy=0,this.airborne=!1;return}}if(this.chute){let n=t.throttle-t.brake,r=t.steer,i=.95+t.brake*.55;this.yawRate+=(-r*i-this.yawRate)*Math.min(1,e*2.5),this.heading+=this.yawRate*e;let a=n>=0?8+n*4:8+n*4.5,o=Math.sin(this.heading),s=Math.cos(this.heading),c=-s,l=o,u=r*2.2,d=o*a+c*u,f=s*a+l*u;this.cvx+=(d-this.cvx)*Math.min(1,e*1.8),this.cvz+=(f-this.cvz)*Math.min(1,e*1.8),this.speed=Math.hypot(this.cvx,this.cvz),this.chuteSink=(n>0?2.8+n*1.6:2.8+n*1)+Math.abs(this.yawRate)*.9}else{if(a>.1){let t=Math.atan2(i.x,i.z),n=this.airborne?3:12;this.heading+=Math.atan2(Math.sin(t-this.heading),Math.cos(t-this.heading))*Math.min(1,e*n)}let t=a>.1?(r?8:2.6)*a:0;this.airborne||(this.speed+=(t-this.speed)*Math.min(1,e*(t?6:10)))}let s=Math.sin(this.heading),c=Math.cos(this.heading);this.vx*=Math.exp(-(this.airborne?.5:6)*e),this.vz*=Math.exp(-(this.airborne?.5:6)*e);let l=this.pos.x,u=this.pos.z,d=this.chute?this.cvx:s*this.speed,f=this.chute?this.cvz:c*this.speed;this.pos.x+=(d+this.vx)*e,this.pos.z+=(f+this.vz)*e;let p=this.pos.y>this.terrain.heightAt(this.pos.x,this.pos.z)+2.5;if(this.surface?this.surface.clamp(this.pos):p&&this.roofs?this.roofs.resolveWalls(this.pos,.35,this.pos.y):this.collision.resolveCircle(this.pos,.35,this._n),n&&!this.surface&&!p)for(let e of Array.isArray(n)?n:[n]){let t=Math.sin(e.heading),n=Math.cos(e.heading);for(let[r,i]of e.circles){let a=e.pos.x+t*r,o=e.pos.z+n*r,s=this.pos.x-a,c=this.pos.z-o,l=Math.hypot(s,c),u=i+.35;l<u&&l>1e-4&&(this.pos.x+=s/l*(u-l),this.pos.z+=c/l*(u-l))}}if(this.surface){o&&this.air===0&&(this.vy=4.2),(this.vy!==0||this.air>0)&&(this.air+=this.vy*e,this.vy-=12*e,this.air<=0&&(this.air=0,this.vy=0)),this.pos.y=this.surface.y+this.air,this.airborne=!1,this.phase+=e*Math.abs(this.speed)*4.2;return}let m=this.supportAt(this.pos.x,this.pos.z,this.pos.y),h=this._roofHit;!this.airborne&&this.roof&&!o&&this.pos.y-m>ol&&(this.pos.x=l,this.pos.z=u,this.speed*=.3,m=this.supportAt(l,u,this.pos.y),h=this._roofHit),this.airborne?(this.chute?this.vy+=(-this.chuteSink-this.vy)*Math.min(1,e*2.2):this.vy-=il*e,this.pos.y+=this.vy*e,o&&this.hasChute&&!this.chute&&this.vy<-2&&this.pos.y-m>6&&(this.chute=!0,this.hasChute=!1,this.speed=Math.max(this.speed,6),this.cvx=Math.sin(this.heading)*this.speed,this.cvz=Math.cos(this.heading)*this.speed,this.yawRate=0),this.pos.y<=m&&(this.landed=Math.max(this.landed,-this.vy),this.pos.y=m,this.vy=0,this.airborne=!1,this.chute&&(this.speed=Math.min(this.speed,8)*.4),this.chute=!1,this.roof=h,this.speed*=this.landed>9?.2:.7)):m<this.pos.y-al?(this.airborne=!0,this.vy=0,this.fallFrom=this.pos.y):(this.pos.y+=(m-this.pos.y)*Math.min(1,e*20),this.roof=h,o&&(this.airborne=!0,this.vy=4.6,this.fallFrom=this.pos.y)),this.air=Math.max(0,this.pos.y-m),this.phase+=e*Math.abs(this.speed)*4.2}animate(e){let{group:t,legL:n,legR:r,armL:i,armR:a}=e;t.position.copy(this.pos),t.rotation.order=`XYZ`,t.rotation.set(0,this.heading,0);let o=Math.min(.8,Math.abs(this.speed)*.28),s=Math.sin(this.phase)*o;n.rotation.x=s,r.rotation.x=-s,i.rotation.x=-s*.9,a.rotation.x=s*.9,this.air>0&&(n.rotation.x=.5,r.rotation.x=-.3)}},ul=class{constructor(e,{canLock:t}){this.dom=e,this.dYaw=0,this.pitchOff=0,this.zoom=1,this.lastMove=-1e9,this.dragging=!1,e.addEventListener(`click`,()=>{t()&&document.pointerLockElement!==e&&e.requestPointerLock?.()}),addEventListener(`mousemove`,t=>{(document.pointerLockElement===e||this.dragging)&&this.move(t.movementX,t.movementY)}),e.addEventListener(`mousedown`,t=>{document.pointerLockElement!==e&&(this.dragging=!0),t.preventDefault()}),addEventListener(`mouseup`,()=>{this.dragging=!1}),e.addEventListener(`wheel`,e=>{e.preventDefault(),this.zoom=Math.max(.45,Math.min(2.4,this.zoom*(e.deltaY>0?1.1:1/1.1)))},{passive:!1}),document.addEventListener(`pointerlockchange`,()=>{document.body.classList.toggle(`mouse-locked`,document.pointerLockElement===e)})}get locked(){return document.pointerLockElement===this.dom}move(e,t){this.dYaw-=e*.0028,this.pitchOff=Math.max(-.5,Math.min(1.1,this.pitchOff+t*.0022)),this.lastMove=performance.now()}stick(e,t,n){Math.abs(e)<.15&&Math.abs(t)<.15||this.move(e*n*900,t*n*700)}idle(e=1600){return performance.now()-this.lastMove>e}consumeYaw(){let e=this.dYaw;return this.dYaw=0,e}},dl=45,fl=1.95,pl=2.45,ml=5.6,hl=1150,gl=11.6,_l=6.8,vl=`#c8102e`,yl=class{constructor(e,t,{hf:n,collision:r,atlas:i}){this.hf=n;let a=t.tm.line;this.line=a,this.cum=[0];for(let e=2;e<a.length;e+=2)this.cum.push(this.cum[this.cum.length-1]+Math.hypot(a[e]-a[e-2],a[e+1]-a[e-1]));this.len=this.cum[this.cum.length-1],this.busesPerDir=Math.max(8,Math.round(this.len/hl)),this.stations=t.tm.stations.map(e=>({...e,s:this.project(e.x,e.z)})).filter(e=>e.s>125&&e.s<this.len-dl-80).sort((e,t)=>e.s-t.s);let o=new N;e.add(o),this.group=o,this.buildBusway(o,r),this.buildStations(o,r,i),this.buildBuses(e),this.buildRideBus(e),this.buildPassengers(o)}project(e,t){let n=this.line,r=1/0,i=0;for(let a=0;a<n.length-2;a+=2){let o=n[a],s=n[a+1],c=n[a+2]-o,l=n[a+3]-s,u=c*c+l*l,d=Math.max(0,Math.min(1,((e-o)*c+(t-s)*l)/u)),f=Math.hypot(o+c*d-e,s+l*d-t);f<r&&(r=f,i=this.cum[a/2]+d*Math.sqrt(u))}return i}at(e){e=Math.max(0,Math.min(this.len-.01,e));let t=0,n=0,r=this.cum.length-2;for(;n<=r;){let i=n+r>>1;this.cum[i]<=e?(t=i,n=i+1):r=i-1}let i=this.line,a=this.cum[t+1]-this.cum[t]||1,o=(e-this.cum[t])/a,s=(i[t*2+2]-i[t*2])/a,c=(i[t*2+3]-i[t*2+1])/a;return{x:i[t*2]+(i[t*2+2]-i[t*2])*o,z:i[t*2+1]+(i[t*2+3]-i[t*2+1])*o,tx:s,tz:c,rx:-c,rz:s}}widen(e){let t=0;for(let n of this.stations){let r=Math.abs(e-n.s),i=r<=77?1:r>=107?0:1-(r-77)/30;t=Math.max(t,i*i*(3-2*i))}return t}laneOff(e){return fl+pl*this.widen(e)}buildBusway(e,t){let n=new K,r=new K,i=new K,a=new L(`#d8d4c8`),o=new L(`#f2c230`),s=[];for(let e=0;e<=this.len;e+=3)s.push(e);let c=null;for(let e of s){let t=this.at(e),s=this.laneOff(e)+1.9,l=this.hf(t.x,t.z)+.2,u={L:[t.x+t.rx*s,t.z+t.rz*s],R:[t.x-t.rx*s,t.z-t.rz*s],y:l,p:t,s:e,hw:s};if(c){let t=[c.L,c.R,u.L,u.R].map(([e,t],r)=>n.v(e,r<2?c.y:u.y,t,0,1,0,e/8,t/8));n.triUp(t[0],t[1],t[2]),n.triUp(t[1],t[3],t[2]);for(let e of[1,-1]){let t=e>0?c.L:c.R,n=e>0?u.L:u.R,r=(t[0]+n[0])/2,o=(t[1]+n[1])/2,s=Math.hypot(n[0]-t[0],n[1]-t[1]);q(i,r,(c.y+u.y)/2+.12,o,.35,.28,s+.05,Math.atan2(n[0]-t[0],n[1]-t[1]),a)}if(Math.floor(e/3)%3==0&&this.widen(e)<.05){let t=this.at(e-1.5);q(r,t.x,this.hf(t.x,t.z)+.23,t.z,.15,.02,2.4,Math.atan2(t.tx,t.tz),o)}}c=u}let l=new U(n.build(),this.buswayMat=new Oe({color:`#a8a39a`,polygonOffset:!0,polygonOffsetFactor:-14,polygonOffsetUnits:-28}));l.receiveShadow=!0;let u=new U(r.build(),new I({vertexColors:!0})),d=new U(i.build(),new Oe({vertexColors:!0}));d.receiveShadow=!0,e.add(l,u,d),this.buswayMesh=l}buildStations(e,t,n){let r=new K,i=new K,a=[],o=new L(vl),s=new L(`#eef0f2`),c=new L(`#8b9096`),l=new L(`#b9b4aa`),u=new L(`#5d646b`),d=new L(`#9fc4d6`),f=e=>a[e]??=new K,p=(e,t,i,a,s)=>{let c=n.get(e.replace(/^Temporal /,``),vl,`#ffffff`),l=.9*c.aspect;q(r,t,i,a,l+.1,1,.12,s,o),Qi(f(c.page),t,i,a,l,.9,s,c.uv,.07),Qi(f(c.page),t,i,a,l,.9,s+Math.PI,c.uv,.07)},m=(e,t,n,i,a,o,s,c=r,l=0)=>{let u=this.at(e),d=u.x+u.rx*t,f=u.z+u.rz*t;l?bl(c,d,this.hf(u.x,u.z)+n,f,i,a,o,Math.atan2(u.tx,u.tz),l,s):q(c,d,this.hf(u.x,u.z)+n,f,i,a,o,Math.atan2(u.tx,u.tz),s)};for(let e of this.stations){let n=this.at(e.s),a=this.hf(n.x,n.z),f=Math.atan2(n.tx,n.tz);q(r,n.x,a+.47,n.z,5.2,.95,90,f,c),q(r,n.x,a+.96,n.z,5,.04,89.6,f,l);for(let e of[2.5,-2.5])q(i,n.x+n.rx*e,a+2.25,n.z+n.rz*e,.06,2.5,89,f,d),q(r,n.x+n.rx*e,a+1.02,n.z+n.rz*e,.12,.12,90,f,u);q(r,n.x,a+4.05,n.z,6.4,.22,92,f,s);for(let e of[3.2,-3.2])q(r,n.x+n.rx*e,a+3.95,n.z+n.rz*e,.12,.5,92,f,o);for(let t=-42;t<=42;t+=9)for(let n of[2.3,-2.3])m(e.s+t,n,2.5,.18,3.1,.18,c);for(let t of[-1,1]){let n=this.at(e.s+t*43.5);p(e.n,n.x,this.hf(n.x,n.z)+3.35,n.z,f)}let h=e.s+dl,g=h+30,_=Math.atan2(4.6499999999999995,30);m(h+15,0,6.55/2,2.2,.3,30/Math.cos(_),l,r,_);let v=this.at(g),y=this.hf(v.x,v.z)+ml;q(r,v.x,y,v.z,32,.35,2.6,f,l);for(let e of[1.25,-1.25])q(r,v.x+v.tx*e,y+.6,v.z+v.tz*e,32,.9,.06,f,u);q(r,v.x,y+2.7,v.z,32.4,.12,3.2,f,s);for(let e of[-15.5,15.5]){let n=v.x+v.rx*e,i=v.z+v.rz*e;q(r,n,this.hf(n,i)+ml/2,i,.5,ml,.5,f,c),t.add(n,i,n,i,.35);let a=Math.atan2(ml,46),o=this.at(g+23+1.3),s=o.x+o.rx*e,u=o.z+o.rz*e;bl(r,s,this.hf(s,u)+ml/2,u,2.2,.3,46/Math.cos(a),f,-a,l);for(let t=8;t<46;t+=12){let n=this.at(g+t),i=n.x+n.rx*e,a=n.z+n.rz*e,o=ml*(1-t/46);o>1&&q(r,i,this.hf(i,a)+o/2,a,.3,o,.3,f,c)}let d=this.at(g+46-16),p=this.at(g+46);for(let n of[1.1,-1.1])t.add(d.x+d.rx*(e+n),d.z+d.rz*(e+n),p.x+p.rx*(e+n),p.z+p.rz*(e+n))}for(let e of[-10,0,10]){let t=v.x+v.rx*e,n=v.z+v.rz*e;e!==0&&q(r,t,this.hf(t,n)+ml/2,n,.45,ml,.45,f,c)}let b=[[-2.6,-45],[2.6,-45],[1.2,75],[-1.2,75]].map(([t,n])=>{let r=this.at(e.s+n);return[r.x+r.rx*t,r.z+r.rz*t]});for(let e=0;e<4;e++){let n=b[e],r=b[(e+1)%4];t.add(n[0],n[1],r[0],r[1])}}let h=new U(r.build(),new Oe({vertexColors:!0}));h.castShadow=h.receiveShadow=!0;let g=new U(i.build(),new Oe({vertexColors:!0,transparent:!0,opacity:.35,depthWrite:!1}));e.add(h,g),a.forEach((t,r)=>e.add(new U(t.build(),new I({map:n.pages[r].tex})))),this.stationMesh=h}buildBuses(e){let t=(t,n)=>{let r=new K,i=new L(vl),a=new L(`#1c262e`),o=new L(`#e9ecef`),s=new L(`#141414`),c=new L(`#fff2b0`);if(q(r,0,1.75,0,2.55,2.75,t,0,i),q(r,1.29,2.15,0,.02,1.15,t-1,0,a),q(r,-1.29,2.15,0,.02,1.15,t-1,0,a),q(r,0,3.17,0,2.3,.14,t-.6,0,o),q(r,0,.62,0,2.58,.22,t,0,o),n){q(r,0,2.25,t/2+.01,2.25,1.35,.02,0,a),q(r,.85,.95,t/2+.02,.4,.2,.02,0,c),q(r,-.85,.95,t/2+.02,.4,.2,.02,0,c);for(let e of[t/2-2.2,-t/2+2.6])for(let t of[1.12,-1.12])q(r,t,.5,e,.32,1,1,0,s)}else{q(r,0,1.6,t/2+.45,2.3,2.3,.9,0,s);for(let e of[1.12,-1.12])q(r,e,.5,-t/2+1.8,.32,1,1,0,s)}let l=new m(r.build(),new H({vertexColors:!0,roughness:.35,metalness:.25}),this.busesPerDir*2);return l.castShadow=!0,l.receiveShadow=!0,l.frustumCulled=!1,l.instanceMatrix.setUsage(Le),e.add(l),l};this.mFront=t(gl,!0),this.mRear=t(_l,!1),this.buses=[];for(let e of[1,-1])for(let t=0;t<this.busesPerDir;t++)this.buses.push({dir:e,s:(t+(e<0?.5:0))/this.busesPerDir*this.len,speed:10,dwell:0,last:null});this._m=new Xe,this._q=new s,this._e=new T(0,0,0,`YXZ`),this._v=new S,this._s=new S(1,1,1)}buildPassengers(e){let t=this.stations.length*12,n=new F(.44,1.45,.26);n.translate(0,.72,0);let r=new F(.22,.25,.23);r.translate(0,1.6,0);let i=new m(n,new Oe,t),a=new m(r,new Oe,t),o=[`#2d3e50`,`#8e2b2b`,`#3a5f3a`,`#6b4c8a`,`#1f1f24`,`#6d6f73`,`#2e5c8a`,`#4a3b2f`,`#7b1f3a`],c=[`#8d5a3b`,`#b07a55`,`#c98f68`,`#e0b08a`,`#6b4430`],l=new Xe,u=new s,d=new S,f=new S(1,1,1),p=new L,h=0;for(let e of this.stations)for(let t=0;t<12;t++){let t=e.s+(Math.random()-.5)*(dl*1.7),n=this.at(t),r=(Math.random()-.5)*3.6,s=n.x+n.rx*r,m=n.z+n.rz*r;u.setFromAxisAngle(d.set(0,1,0),Math.random()*Math.PI*2),l.compose(d.set(s,this.hf(n.x,n.z)+.98,m),u,f.setScalar(.92+Math.random()*.16)),i.setMatrixAt(h,l),a.setMatrixAt(h,l),i.setColorAt(h,p.set(o[h*7%o.length])),a.setColorAt(h,p.set(c[h*3%c.length])),h++}for(let t of[i,a])t.castShadow=!0,t.computeBoundingSphere(),e.add(t)}lanePos(e,t){let n=this.at(e),r=this.laneOff(e)*t;return{x:n.x+n.rx*r,z:n.z+n.rz*r,p:n}}update(e,t){let n=t.pos;for(let t of this.buses){let r=14,i=null;for(let e of this.stations){let n=(e.s-t.s)*t.dir;n>-.5&&e!==t.last&&(!i||n<i.d)&&(i={st:e,d:n})}t.dwell>0?(t.dwell-=e,r=0,t.dwell<=0&&(t.last=t.at)):i&&(r=Math.min(r,Math.sqrt(Math.max(0,2.6*i.d))+.3),i.d<.6&&(t.dwell=12+Math.random()*8,t.at=i.st,t.speed=0,r=0));for(let e of this.buses){if(e===t||e.dir!==t.dir)continue;let n=(e.s-t.s)*t.dir;n>0&&n<60&&(r=Math.min(r,Math.max(0,n-gl-_l-6)*.7))}{let e=this.lanePos(t.s,t.dir),i=n.x-e.x,a=n.z-e.z,o=e.p.tx*t.dir,s=e.p.tz*t.dir,c=i*o+a*s,l=Math.abs(i*-s+a*o);c>0&&c<35&&l<2.6&&(r=Math.min(r,Math.max(0,c-gl/2-3)*.8))}t.speed=t.speed<r?Math.min(r,t.speed+1.4*e):Math.max(r,t.speed-4*e),t.s+=t.speed*e*t.dir,t.s>this.len-5&&(t.s=5,t.last=null),t.s<5&&(t.s=this.len-5,t.last=null)}this.pushPlayer(t),this.render()}circles(e){let t=[];for(let n=-2;n<=2;n++){let r=e.s+e.dir*n*2.6,i=this.lanePos(r,e.dir);t.push([i.x,i.z])}for(let n=0;n<3;n++){let r=e.s-e.dir*(7.3+n*2.4),i=this.lanePos(r,e.dir);t.push([i.x,i.z])}return t}pushPlayer(e){let t=Math.sin(e.heading),n=Math.cos(e.heading);for(let r of this.buses){let i=this.lanePos(r.s,r.dir);if(!(Math.hypot(i.x-e.pos.x,i.z-e.pos.z)>25))for(let[i,a]of this.circles(r))for(let[r,o]of e.circles){let s=e.pos.x+t*r,c=e.pos.z+n*r,l=s-i,u=c-a,d=Math.hypot(l,u),f=o+1.35;if(d>=f||d<1e-4)continue;l/=d,u/=d,e.pos.x+=l*(f-d),e.pos.z+=u*(f-d);let p=e.vx*l+e.vz*u;p<0&&(e.vx-=l*p*1.3,e.vz-=u*p*1.3)}}}render(){let e=0,t=null;for(let n of this.buses){let r=this.lanePos(n.s,n.dir),i=this.lanePos(n.s-n.dir*6.3,n.dir),a=this.lanePos(n.s-n.dir*10.2,n.dir),o=Math.atan2(r.p.tx*n.dir,r.p.tz*n.dir),s=Math.atan2(i.x-a.x,i.z-a.z);for(let[i,c,l,u]of[[this.mFront,r,o,this.rideFront],[this.mRear,a,s,this.rideRear]]){let r=this.hf(c.x,c.z)+.22;if(n.rider){i.setMatrixAt(e,this._zero),u.position.set(c.x,r,c.z),u.rotation.set(0,l,0),u===this.rideFront&&(this._rideFrontPose={x:c.x,y:r,z:c.z,yaw:l}),t=n;continue}this._e.set(0,l,0),this._q.setFromEuler(this._e),this._m.compose(this._v.set(c.x,r,c.z),this._q,this._s),i.setMatrixAt(e,this._m)}e++}this.rideFront.visible=this.rideRear.visible=!!t,t||(this._rideFrontPose=null),this.mFront.instanceMatrix.needsUpdate=!0,this.mRear.instanceMatrix.needsUpdate=!0}labels(){return this.stations.map(e=>({n:`TM ${e.n.replace(/^Temporal /,``)}`,x:e.x,z:e.z,tm:!0}))}};function bl(e,t,n,r,i,a,o,s,c,l){let u=new K;q(u,0,0,0,i,a,o,0,l);let d=Math.cos(c),f=Math.sin(c),p=Math.cos(s),m=Math.sin(s),h=u.count,g=e.count;for(let i=0;i<h;i++){let a=u.pos[i*3],o=u.pos[i*3+1],s=u.pos[i*3+2],c=u.nor[i*3],h=u.nor[i*3+1],g=u.nor[i*3+2],_=o*d+s*f,v=-o*f+s*d,y=h*d+g*f,b=-h*f+g*d;e.v(t+a*p+v*m,n+_,r-a*m+v*p,c*p+b*m,y,-c*m+b*p,0,0,l)}for(let t of u.idx)e.idx.push(g+t)}Object.assign(yl.prototype,{frame(e){let t=this.at(e.s);return{c:t,y:this.hf(t.x,t.z)+.97}},stationNear(e,t,n=38){for(let r of this.stations){if(Math.hypot(r.x-e,r.z-t)>185)continue;let{c:i}=this.frame(r),a=(e-i.x)*i.tx+(t-i.z)*i.tz,o=(e-i.x)*i.rx+(t-i.z)*i.rz;if(Math.abs(a)<155&&Math.abs(o)<n)return r}return null},platformSurface(e){let{c:t,y:n}=this.frame(e);return{station:e,clamp(e){let n=(e.x-t.x)*t.tx+(e.z-t.z)*t.tz,r=(e.x-t.x)*t.rx+(e.z-t.z)*t.rz;return n=Math.max(-44.2,Math.min(44.2,n)),r=Math.max(-2.15,Math.min(2.15,r)),e.x=t.x+t.tx*n+t.rx*r,e.z=t.z+t.tz*n+t.rz*r,{ls:n,lt:r}},y:n}},platformPoint(e,t,n){let{c:r,y:i}=this.frame(e);return{x:r.x+r.tx*t+r.rx*n,z:r.z+r.tz*t+r.rz*n,y:i,heading:Math.atan2(r.tx,r.tz)}},exitPoint(e){let t=this.at(e.s+dl+30+46+2.5);return{x:t.x+t.rx*15.5,z:t.z+t.rz*15.5,heading:Math.atan2(t.tx,t.tz)}},boardable(e,t){let{c:n}=this.frame(e),r=(t.x-n.x)*n.tx+(t.z-n.z)*n.tz,i=(t.x-n.x)*n.rx+(t.z-n.z)*n.rz;for(let t of this.buses)if(t.dwell>1&&t.at===e&&e!==this.terminusOf(t.dir)&&Math.sign(i||1)===t.dir&&Math.abs(r-(t.s-e.s)+t.dir*4)<11)return t;return null},nextStation(e){let t=null;for(let n of this.stations){let r=(n.s-e.s)*e.dir;r>1&&(!t||r<t.d)&&(t={st:n,d:r})}return t?.st||null},terminusOf(e){return e>0?this.stations[this.stations.length-1]:this.stations[0]},actorFor(e){this._actor??={pos:new S,heading:0,speed:0,vx:0,vz:0,circles:[],isCar:!1,isBus:!0};let t=this.lanePos(e.s,e.dir),n=this._actor;return n.pos.set(t.x,this.hf(t.x,t.z)+.22,t.z),n.heading=Math.atan2(t.p.tx*e.dir,t.p.tz*e.dir),n.speed=e.speed,n}}),Object.assign(yl.prototype,{buildRideBus(e){let t=new H({vertexColors:!0,roughness:.5,metalness:.15}),n=new H({color:`#b9d4e2`,transparent:!0,opacity:.2,roughness:.04,metalness:.1,envMapIntensity:1.3,side:2,depthWrite:!1}),r=new I({color:`#fffbe8`,vertexColors:!0}),i=new L(vl),a=new L(`#eceff1`);new L(`#dde1e4`);let o=new L(`#3a3f45`),s=new L(`#9b2230`),c=new L(`#5d646b`),l=new L(`#e3b21b`),u=new L(`#141414`),d=new L(`#23282e`),f=2.55,p=(e,p)=>{let m=new K,h=new K,g=new K;for(let t of[1,-1]){q(m,t*1.2349999999999999,.925,0,.08,1.25,e,0,i),q(m,t*1.2349999999999999,2.875,0,.08,.35,e,0,i);for(let n=-e/2+.1;n<=e/2;n+=1.6)q(m,t*1.2349999999999999,2.125,n,.08,1.15,.12,0,i);q(h,t*1.2449999999999999,2.125,0,.02,1.15,e-.2,0,a),q(m,t*.45,2.75,0,.04,.04,e-.8,0,l),q(g,t*.6,2.97,0,.14,.03,e-1,0,a)}q(m,0,3.12,0,f,.12,e,0,a),q(g,0,3.02,0,2.3499999999999996,.04,e-.2,0,new L(`#9aa0a6`)),q(m,0,.9,0,2.4499999999999997,.12,e,0,o),q(m,0,.45,0,f,.3,e,0,new L(`#2a2e33`));for(let t=-e/2+1.1;t<=e/2-(p?3.2:1);t+=1.45)for(let e of[1,-1])q(m,e*.8,1.4,t,.85,.1,.45,0,s),q(m,e*.8,1.72,t-.22,.85,.6,.08,0,s),q(m,e*.8,1.15,t,.1,.4,.1,0,c);for(let t=-e/2+1.5;t<=e/2-1;t+=3)for(let e of[1,-1])q(m,e*.36,1.98,t,.05,2.04,.05,0,l);let _=p?[e/2-2.2,-e/2+2.6]:[-e/2+1.8];for(let e of _)for(let t of[1.12,-1.12])q(m,t,.5,e,.32,1,1,0,u);p?(q(m,0,.925,e/2-.04,f,1.25,.08,0,i),q(h,0,2.15,e/2-.03,2.3499999999999996,1.25,.02,0,a),q(m,0,2.9,e/2-.04,f,.3,.08,0,i),q(m,.55,1.5,e/2-.5,1.2,.35,.6,0,d),q(m,.6,1.4,e/2-1.3,.6,.12,.55,0,c),q(m,-.5,1.9,e/2-1.6,1.4,1.9,.06,0,c)):(q(m,0,.925,-e/2+.04,f,1.25,.08,0,i),q(h,0,2.15,-e/2+.03,2.15,1.1,.02,0,a),q(m,0,2.9,-e/2+.04,f,.3,.08,0,i),q(m,0,1.9,e/2+.45,2.3,2.1,.9,0,u));let v=new N,y=new U(m.build(),t);return y.castShadow=y.receiveShadow=!0,v.add(y,new U(h.build(),n),new U(g.build(),r)),v};this.rideFront=p(gl,!0),this.rideRear=p(_l,!1);let m=(e,t,n)=>{let r=new N,i=e=>new H({color:e,roughness:.8}),a=new U(new F(.44,n?.62:.64,.26),i(e));a.position.y=n?.78:1.2;let o=new U(new F(.22,.25,.23),i(t));o.position.y=n?1.25:1.66;let s=new U(new F(.36,n?.45:.88,n?.5:.2),i(`#2a2f38`));s.position.set(0,.44,n?.15:0);for(let e of[a,o,s])e.castShadow=!0,r.add(e);return r},h=[[this.rideFront,.8,-3,!0,`#2e5c8a`,`#b07a55`],[this.rideFront,-.8,0,!0,`#6b4c8a`,`#8d5a3b`],[this.rideFront,.8,1.45,!0,`#1f1f24`,`#e0b08a`],[this.rideFront,.1,-4.4,!1,`#8e2b2b`,`#c98f68`],[this.rideRear,-.8,-1.4,!0,`#3a5f3a`,`#6b4430`],[this.rideRear,.1,1.2,!1,`#c7a14a`,`#a86e4a`]];this._boxRiders=[];for(let[e,t,n,r,i,a]of h){let o=m(i,a,r);o.position.set(t,.96,n),e.add(o),this._boxRiders.push(o)}for(let t of[this.rideFront,this.rideRear])t.visible=!1,e.add(t);this._zero=new Xe().makeScale(0,0,0)},setPassengers(e){for(let e of this._boxRiders||[])e.parent?.remove(e);this._boxRiders=[];let t=this.rideFront,n=this.rideRear,r=[[t,.8,-3,!0,`w_casual`],[t,-.8,0,!0,`m_suit`],[t,.8,1.45,!0,`w_formal`],[t,-.8,-4.45,!0,`m_farmer`],[t,.15,-4.4,!1,`m_hoodie`],[n,-.8,-1.4,!0,`w_worker`],[n,.8,1.5,!0,`m_casual`],[n,.1,1.2,!1,`w_punk`]];this.riderAvatars=r.map(([t,n,r,i,a])=>{let o=e.create(a);return o.root.position.set(n,i?.52:.96,r+(i?.05:0)),i&&o.pose(`drive`),o.root.traverse(e=>{e.isMesh&&(e.castShadow=!1)}),t.add(o.root),o.mixer.update(Math.random()*3),{a:o,seated:i}})},updatePassengers(e){for(let t of this.riderAvatars||[])t.seated?t.a.update(e):t.a.setSpeed(0,e)},riderPose(){let e=this._rideFrontPose;if(!e)return null;let t=-.2,n=-1.4,r=Math.cos(e.yaw),i=Math.sin(e.yaw);return{x:e.x+t*r+n*i,y:e.y+.96,z:e.z-t*i+n*r,yaw:e.yaw}}});var xl=`
#district { position: fixed; right: 3.2vw; bottom: 17vh; z-index: 6; pointer-events: none; text-align: right; }
#district .script { position: relative; display: inline-block; font: 400 clamp(42px, 5.4vw, 82px)/1.15 'Segoe Script', 'Brush Script MT', 'Snell Roundhand', 'Apple Chancery', cursive;
  padding: 0 0.12em 0.08em 0.25em;
  background: linear-gradient(100deg, #8a5a14 0%, #f3d27a 22%, #fff6cf 30%, #e2b24f 40%, #a8701c 62%, #f0c867 80%, #8a5a14 100%);
  background-size: 260% 100%; background-position: 100% 0; -webkit-background-clip: text; background-clip: text; color: transparent;
  -webkit-text-stroke: 1.2px rgba(70, 38, 6, 0.85);
  filter: drop-shadow(0 3px 2px rgba(0,0,0,0.55)) drop-shadow(0 0 14px rgba(0,0,0,0.45));
  clip-path: inset(-20% 100% -30% 0); }
#district .pen { position: absolute; top: 18%; bottom: 18%; width: 6px; left: 0; border-radius: 3px; opacity: 0;
  background: radial-gradient(#fffbe6, #ffd36b 45%, rgba(255,190,60,0) 70%); box-shadow: 0 0 18px 6px rgba(255,214,120,0.75); }
#district svg { position: absolute; left: 6%; right: 0; bottom: -0.05em; width: 94%; height: 0.5em; overflow: visible; }
#district svg path { fill: none; stroke: url(#district-gold); stroke-width: 4; stroke-linecap: round; stroke-dasharray: 1000; stroke-dashoffset: 1000;
  filter: drop-shadow(0 2px 1px rgba(0,0,0,0.5)); }
#district .sub { overflow: hidden; height: 1.6em; margin-top: 0.1em; font: 800 clamp(11px, 1vw, 15px)/1.6em system-ui, sans-serif; letter-spacing: 0.5em; color: #fff; text-shadow: 0 1px 3px #000; }
#district .sub span { display: inline-block; transform: translateY(110%); }
#district .sub i { display: inline-block; width: 0; height: 2px; margin-right: 10px; vertical-align: middle; background: linear-gradient(90deg, transparent, #f0c867); }
#district.on .script { animation: dWrite var(--w) cubic-bezier(.45,.05,.55,.95) forwards, dRake 0.9s ease-out calc(var(--w) + 0.15s) forwards; }
#district.on .pen { animation: dPen var(--w) cubic-bezier(.45,.05,.55,.95) forwards; }
#district.on svg path { animation: dSwash 0.42s cubic-bezier(.2,.8,.3,1) calc(var(--w) - 0.05s) forwards; }
#district.on .sub span { animation: dUp 0.45s cubic-bezier(.2,.9,.3,1.2) calc(var(--w) + 0.25s) forwards; }
#district.on .sub i { animation: dRule 0.5s ease-out calc(var(--w) + 0.2s) forwards; }
#district.off .script { animation: dUnwrite 0.55s ease-in forwards; clip-path: inset(-20% 0 -30% 0); }
#district.off svg path { stroke-dashoffset: 0; animation: dUnswash 0.3s ease-in forwards; }
#district.off .sub span { transform: none; animation: dDown 0.3s ease-in forwards; }
#district.off .sub i { width: 40px; }
@keyframes dWrite { to { clip-path: inset(-20% 0 -30% 0); } }
@keyframes dPen { 0% { opacity: 1; left: 0; } 92% { opacity: 1; } 100% { opacity: 0; left: 100%; } }
@keyframes dRake { from { background-position: 100% 0; } to { background-position: 0% 0; } }
@keyframes dSwash { to { stroke-dashoffset: 0; } }
@keyframes dUnswash { to { stroke-dashoffset: 1000; } }
@keyframes dUp { to { transform: none; } }
@keyframes dDown { to { transform: translateY(110%); } }
@keyframes dRule { to { width: 40px; } }
@keyframes dUnwrite { from { clip-path: inset(-20% 0 -30% 0); } to { clip-path: inset(-20% 0 -30% 100%); } }

#eco-money { position: relative; display: inline-flex; align-items: flex-start; justify-content: flex-end; line-height: 1;
  color: #9dfb72; text-shadow: 0 0 10px rgba(80, 230, 100, 0.35), 0 2px 0 #0a2a10, 0 0 2px #000; transition: text-shadow 0.3s, color 0.3s; }
#eco-money.gain { color: #d9ffb0; text-shadow: 0 0 16px rgba(120, 255, 120, 0.95), 0 0 4px rgba(200,255,200,0.9), 0 2px 0 #0a2a10; }
#eco-money.loss { color: #ff9a8a; text-shadow: 0 0 14px rgba(255, 70, 50, 0.8), 0 2px 0 #2a0a0a; }
#eco-money .col { display: inline-block; height: 1em; overflow: hidden; }
#eco-money .strip { display: flex; flex-direction: column; transition: transform 0.6s cubic-bezier(.3, 1.35, .5, 1); }
#eco-money .strip span, #eco-money .fix { display: block; height: 1em; }
.money-chip { position: fixed; z-index: 6; pointer-events: none; font: italic 900 24px/1 system-ui, sans-serif; white-space: nowrap;
  transform: translate(-100%, 0) scale(0.4); opacity: 0; transition: transform 0.35s cubic-bezier(.2,1.6,.4,1), opacity 0.12s; }
.money-chip.gain { color: #b8ff8a; text-shadow: 0 0 12px rgba(90, 255, 110, 0.95), 0 2px 0 #0a2a10; }
.money-chip.loss { color: #ff8a78; text-shadow: 0 0 12px rgba(255, 60, 40, 0.9), 0 2px 0 #2a0a0a; }
.money-chip.pop { transform: translate(-100%, 0) scale(1); opacity: 1; }
.money-chip.fly { transition: transform 0.3s cubic-bezier(.6,0,.9,.4), opacity 0.3s ease-in; opacity: 0; }

#banner { position: fixed; left: 0; right: 0; top: 36%; z-index: 7; pointer-events: none; display: grid; place-items: center; text-align: center;
  padding: 18px 0 20px; transform: scaleY(0); transform-origin: 50% 50%;
  background: linear-gradient(180deg, rgba(12,14,18,0.35), rgba(8,10,14,0.62) 30%, rgba(8,10,14,0.62) 70%, rgba(12,14,18,0.35));
  backdrop-filter: blur(6px) brightness(0.8); -webkit-backdrop-filter: blur(6px) brightness(0.8);
  border-top: 1px solid var(--edge); border-bottom: 1px solid var(--edge); box-shadow: 0 0 40px rgba(0,0,0,0.5); }
#banner.on { animation: bOpen 0.28s cubic-bezier(.2,.9,.3,1) forwards; }
#banner.out { transform: none; animation: bClose 0.3s ease-in forwards; }
#banner .t { position: relative; font: 900 clamp(34px, 5.6vw, 76px)/1 system-ui, 'Arial Black', sans-serif; letter-spacing: 0.06em; perspective: 600px; }
#banner .t span { display: inline-block; transform-origin: 50% 100%; transform: rotateX(-95deg) translateY(10%); opacity: 0;
  background: var(--face); background-size: 100% 100%; -webkit-background-clip: text; background-clip: text; color: transparent;
  -webkit-text-stroke: 1.5px var(--stroke); filter: drop-shadow(0 4px 0 var(--wall)) drop-shadow(0 6px 8px rgba(0,0,0,0.6)); }
#banner.on .t span { animation: bFlip 0.42s cubic-bezier(.2,1.5,.4,1) forwards; }
#banner .t::after { content: ''; position: absolute; inset: -10% -6%; pointer-events: none; opacity: 0;
  background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.75) 50%, transparent 60%); background-size: 250% 100%; mix-blend-mode: overlay; }
#banner.on .t::after { animation: bSweep 0.7s ease-out var(--sweep) forwards; }
#banner .s { overflow: hidden; margin-top: 10px; }
#banner .s span { display: inline-block; font: 800 clamp(14px, 1.5vw, 20px)/1.4 system-ui, sans-serif; letter-spacing: 0.12em; color: #fff; text-shadow: 0 2px 4px #000; transform: translateY(120%); }
#banner.on .s span { animation: dUp 0.4s cubic-bezier(.2,.9,.3,1.2) var(--sweep) forwards; }
@keyframes bOpen { to { transform: scaleY(1); } }
@keyframes bClose { to { transform: scaleY(0); filter: blur(3px); } }
@keyframes bFlip { 0% { opacity: 1; } to { transform: none; opacity: 1; } }
@keyframes bSweep { 0% { opacity: 1; background-position: 120% 0; } to { opacity: 1; background-position: -30% 0; } }
#app canvas { transition: filter 0.6s; }
body.dlg-open #banner { visibility: hidden; }
body.drain #app canvas { filter: saturate(0.08) contrast(1.25) brightness(0.85); }
`,Sl=!1;function Cl(){if(Sl)return;Sl=!0;let e=document.createElement(`style`);e.textContent=xl,document.head.appendChild(e)}var wl=e=>String(e).replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),Tl=class{constructor(){Cl(),this.el=document.createElement(`div`),this.el.id=`district`,document.body.appendChild(this.el),this.last=``,this.lastT=-1e9,this.t1=this.t2=0}show(e,t=`BOGOTÁ D.C.`){let n=performance.now();if(!e||e===this.last||n-this.lastT<8e3)return;this.last=e,this.lastT=n,clearTimeout(this.t1),clearTimeout(this.t2);let r=Math.min(1.6,.45+e.length*.08);this.el.className=``,this.el.style.setProperty(`--w`,`${r}s`),this.el.innerHTML=`<div class="script">${wl(e)}<span class="pen"></span><svg viewBox="0 0 100 10" preserveAspectRatio="none"><defs><linearGradient id="district-gold" x1="0" x2="1"><stop offset="0" stop-color="#8a5a14" stop-opacity="0"/><stop offset=".25" stop-color="#f0c867"/><stop offset=".8" stop-color="#fff1c0"/><stop offset="1" stop-color="#c88f2a"/></linearGradient></defs><path pathLength="1000" d="M2 6 C 30 9, 60 9, 98 2"/></svg></div><div class="sub"><i></i><span>${wl(t)}</span></div>`,this.el.offsetWidth,this.el.classList.add(`on`),this.t1=setTimeout(()=>{this.el.classList.remove(`on`),this.el.classList.add(`off`)},(r+3.2)*1e3),this.t2=setTimeout(()=>{this.el.className=``,this.el.innerHTML=``},(r+4)*1e3)}},El=class{constructor(e,t){Cl(),this.el=e,this.format=t,this.value=null,this.cols=[],this.chipT=0}set(e){let t=this.value;this.value=e;let n=this.format(e);this.el.setAttribute(`aria-label`,n),this.el.setAttribute(`role`,`status`);let r=n.replace(/\d/g,`0`);r!==this.shape&&this.build(n,r,t);let i=0;for(let e=n.length-1;e>=0;e--){let t=n[e];if(!/\d/.test(t))continue;let r=this.cols[e],a=+t;r.d!==a&&(r.strip.style.transitionDelay=`${i*.045}s`,r.strip.style.transform=`translateY(${-a}em)`,r.d=a,i++)}t!=null&&e!==t&&this.chip(e-t)}build(e,t,n){this.shape=t,this.el.innerHTML=``,this.cols=[];for(let t of e)if(/\d/.test(t)){let e=document.createElement(`span`);e.className=`col`,e.setAttribute(`aria-hidden`,`true`);let t=document.createElement(`span`);t.className=`strip`,t.innerHTML=`0123456789`.split(``).map(e=>`<span>${e}</span>`).join(``),t.style.transition=`none`,t.style.transform=`translateY(0)`,e.appendChild(t),this.el.appendChild(e),this.cols.push({strip:t,d:0})}else{let e=document.createElement(`span`);e.className=`fix`,e.textContent=t,this.el.appendChild(e),this.cols.push(null)}this.el.offsetWidth;for(let e of this.cols)e&&(e.strip.style.transition=``);if(n==null)for(let e of this.cols)e&&(e.d=-1)}chip(e){let t=e>0,n=this.el.getBoundingClientRect(),r=document.createElement(`div`);r.className=`money-chip ${t?`gain`:`loss`}`,r.textContent=`${t?`+`:`−`}${this.format(Math.abs(e))}`,r.style.left=`${n.left-14}px`,r.style.top=`${n.top+(n.height-24)/2}px`,document.body.appendChild(r),r.offsetWidth,r.classList.add(`pop`),this.el.classList.remove(`gain`,`loss`),setTimeout(()=>{r.classList.add(`fly`),r.style.transform=`translate(-10%, 0) scale(1.15, 0.7)`,this.el.offsetWidth,this.el.classList.add(t?`gain`:`loss`)},650),setTimeout(()=>r.remove(),1100),clearTimeout(this.chipT),this.chipT=setTimeout(()=>this.el.classList.remove(`gain`,`loss`),1700)}},Dl={gold:{face:`linear-gradient(180deg, #fff3c4 0%, #ffd34d 38%, #e9a21b 62%, #9a5a07 100%)`,stroke:`#2a1600`,wall:`#3a2200`,edge:`rgba(240,200,103,0.75)`},red:{face:`linear-gradient(180deg, #ffc0b4 0%, #ff4a3a 40%, #c2141e 70%, #6e0a10 100%)`,stroke:`#200000`,wall:`#3a0306`,edge:`rgba(255,90,79,0.7)`},blue:{face:`linear-gradient(180deg, #e2f0ff 0%, #7ab8ff 40%, #2f6bd8 72%, #12306e 100%)`,stroke:`#04102a`,wall:`#06163a`,edge:`rgba(122,184,255,0.7)`},white:{face:`linear-gradient(180deg, #ffffff 0%, #e8ecf0 50%, #aab4bf 100%)`,stroke:`#0c0f12`,wall:`#20262c`,edge:`rgba(255,255,255,0.45)`}},Ol=class{constructor(){Cl(),this.el=document.createElement(`div`),this.el.id=`banner`,document.body.appendChild(this.el),this.t1=this.t2=0}show(e,t=``,{kind:n=`gold`,hold:r=3.4,drain:i=n===`red`||n===`blue`}={}){if(this.persist&&r>0){this.queue=[e,t,{kind:n,hold:r,drain:i}];return}this.persist=r<=0,clearTimeout(this.t1),clearTimeout(this.t2);let a=Dl[n]||Dl.gold;for(let[e,t]of Object.entries(a))this.el.style.setProperty(`--${e}`,t);let o=[...e],s=Math.min(.045,.6/o.length);this.el.style.setProperty(`--sweep`,`${.25+o.length*s}s`),this.el.innerHTML=`<div class="t">${o.map((e,t)=>e===` `?`<span>&nbsp;</span>`:`<span style="animation-delay:${(.12+t*s).toFixed(3)}s">${wl(e)}</span>`).join(``)}</div>${t?`<div class="s"><span>${wl(t)}</span></div>`:``}`,this.el.className=``,this.el.offsetWidth,this.el.classList.add(`on`),document.body.classList.toggle(`drain`,i),r>0&&(this.t1=setTimeout(()=>this.hide(),r*1e3))}hide(){if(clearTimeout(this.t1),this.persist=!1,this.queue){let e=this.queue;this.queue=null,setTimeout(()=>this.show(...e),420)}this.el.classList.contains(`on`)&&(this.el.classList.remove(`on`),this.el.classList.add(`out`),document.body.classList.remove(`drain`),this.t2=setTimeout(()=>{this.el.className=``,this.el.innerHTML=``},350))}},kl={inst:null,get(){return this.inst??=new Ol}},Al=new Set([`bancolombia`,`davivienda`,`bbva`,`bdb`,`avvillas`,`occidente`,`cajasocial`,`popular`,`colpatria`,`itau`]),jl={bancolombia:`Bancolombia`,davivienda:`Davivienda`,bbva:`BBVA`,bdb:`Banco de Bogotá`,avvillas:`AV Villas`,occidente:`Banco de Occidente`,cajasocial:`Banco Caja Social`,popular:`Banco Popular`,colpatria:`Scotiabank Colpatria`,itau:`Itaú`},Ml=[{n:`Combo Big Mac`,p:32900,e:55},{n:`Combo McPollo`,p:26900,e:45},{n:`Cajita Feliz`,p:19900,e:30},{n:`Papas medianas`,p:8900,e:12},{n:`Café`,p:5500,e:8},{n:`Cono de helado`,p:3500,e:6}],Nl=[2e4,5e4,1e5,2e5,5e5],Pl=[200,500,1e3,2e3,5e3],Fl=e=>`$`+Math.round(e).toLocaleString(`es-CO`),Il=class e{constructor({scene:e,map:t,chars:n,ground:r,collision:i,traffic:a,flash:o}){this.scene=e,this.map=t,this.chars=n,this.ground=r,this.collision=i,this.flash=o,this.money=5e4,this.account=2e6,this.energy=100,this.orders=[],this.bankCooldown=new Map,this.uiOpen=!1,this.thief=null,this.nextThief=90+Math.random()*90,this.lowWarned=!1,this.load(),this.places=t.pois.filter(e=>Al.has(e.k)||e.k===`mcdonalds`),this.homeless=[],this.buildHomeless(a),this.buildHud(),this.saveT=0}load(){try{let e=JSON.parse(localStorage.getItem(`gta-bogota-economia`)||`null`);e&&(this.money=e.money,this.account=e.account,this.energy=e.energy,this.orders=Array.isArray(e.orders)?e.orders:[])}catch{}}save(){try{localStorage.setItem(`gta-bogota-economia`,JSON.stringify({money:this.money,account:this.account,energy:this.energy,orders:this.orders}))}catch{}}reset(){this.money=5e4,this.account=2e6,this.energy=100,this.orders=[],this.lowWarned=!1,this.bankCooldown.clear(),this.save(),this.renderHud()}buildHud(){let e=document.createElement(`div`);e.id=`eco`,e.innerHTML=`<div id="eco-money"></div><div id="eco-energy"><span>ENERGÍA</span><div><i></i></div></div>`,document.body.appendChild(e),this.moneyEl=e.querySelector(`#eco-money`),this.barEl=e.querySelector(`#eco-energy i`);let t=document.createElement(`div`);t.id=`dialog`,t.className=`hidden`,t.innerHTML=`<div class="box"><h3></h3><p></p><div class="opts"></div><button class="close">Salir (Esc)</button></div>`,document.body.appendChild(t),this.dlg=t,t.querySelector(`.close`).onclick=()=>this.closeDialog(),addEventListener(`keydown`,e=>{e.code===`Escape`&&this.uiOpen&&!this.locked&&this.closeDialog()}),this.renderHud()}renderHud(){(this.counter??=new El(this.moneyEl,Fl)).set(this.money),this.barEl.style.width=`${this.energy}%`,this.barEl.style.background=this.energy<25?`#e04a3f`:this.energy<50?`#f5c518`:`#3fbf5f`}openDialog(e,t,n,{locked:r=!1}={}){this.uiOpen=!0,document.body.classList.add(`dlg-open`),this.locked=r,this.dlg.querySelector(`.close`).style.display=r?`none`:``,document.exitPointerLock?.(),this.dlg.querySelector(`h3`).textContent=e,this.dlg.querySelector(`p`).innerHTML=t;let i=this.dlg.querySelector(`.opts`);i.innerHTML=``;for(let e of n){let t=document.createElement(`button`);t.innerHTML=e.label,t.disabled=!!e.disabled,t.onclick=()=>e.action(),i.appendChild(t)}this.dlg.classList.remove(`hidden`)}closeDialog(){this.uiOpen=!1,document.body.classList.remove(`dlg-open`),this.locked=!1,this.dlg.classList.add(`hidden`)}nearest(e){let t=null,n=5;for(let r of this.places){let i=r.door?Math.hypot(r.door.x-e.x,r.door.z-e.z):Math.hypot(r.x-e.x,r.z-e.z)-12;i<n&&(n=i,t=r.k===`mcdonalds`?{type:`mcd`,p:r}:{type:`bank`,p:r})}for(let r of this.homeless){let i=Math.hypot(r.x-e.x,r.z-e.z);i<Math.min(n,3.2)&&(n=i,t={type:`homeless`,h:r})}return t}promptFor(e){return e.type===`bank`?`<b>E</b> entrar a ${jl[e.p.k]||`el banco`} (ventanilla)`:e.type===`mcd`?`<b>E</b> entrar a McDonald's`:`<b>E</b> hablar con ${e.h.name}`}interact(e){e.type===`bank`?this.bank(e.p):e.type===`mcd`?this.mcdonalds():this.donate(e.h)}bank(e){let t=jl[e.k]||`Banco`,n=(this.bankCooldown.get(e)||0)-performance.now();if(n>0){this.openDialog(t,`La ventanilla está atendiendo a otras personas.<br>Vuelve en ${Math.ceil(n/1e3)} segundos o busca otra sucursal.`,[]);return}let r=Nl.map(n=>({label:`Retirar ${Fl(n)}`,disabled:n>this.account,action:()=>{this.openDialog(t,`La cajera cuenta los billetes…`,[]),setTimeout(()=>{this.account-=n,this.money+=n,this.bankCooldown.set(e,performance.now()+9e4),this.renderHud(),this.save(),this.openDialog(t,`Retiraste <b>${Fl(n)}</b>.<br>Saldo en la cuenta: ${Fl(this.account)}`,[])},1500)}}));this.openDialog(`${t} — ventanilla`,`Buenos días. ¿Cuánto desea retirar?<br>Saldo en la cuenta: <b>${Fl(this.account)}</b> · En el bolsillo: ${Fl(this.money)}`,r)}mcdonalds(){let e=Ml.map(t=>({label:`${t.n} — ${Fl(t.p)} <small>+${t.e} energía</small>`,disabled:t.p>this.money,action:()=>{this.money-=t.p,this.energy=Math.min(100,this.energy+t.e),this.lowWarned=!1,this.renderHud(),this.save(),this.openDialog(`McDonald's`,`¡Buen provecho! Comiste ${t.n}.<br>Energía: ${Math.round(this.energy)}% · Te quedan ${Fl(this.money)}`,e)}}));this.openDialog(`McDonald's`,`¿Qué va a pedir?<br>En el bolsillo: <b>${Fl(this.money)}</b> · Energía: ${Math.round(this.energy)}%`,e)}donate(e){let t=Pl.map(t=>({label:`Donar ${Fl(t)}`,disabled:t>this.money,action:()=>{this.money-=t,e.received=(e.received||0)+t,this.renderHud(),this.save(),this.openDialog(e.name,`«¡Muchas gracias, que Dios le pague!»<br>Donaste ${Fl(t)}.`,[])}}));this.openDialog(e.name,`«${e.line}»<br>En el bolsillo: ${Fl(this.money)}`,t)}buildHomeless(e){let t=[`Don Álvaro`,`Doña Rosa`,`Jhon`,`Don Efraín`,`Marlén`,`Don Carlos`,`Wilson`,`Doña Gloria`,`Yeison`,`Don Luis`],n=[`Una monedita, por favor, para un pancito.`,`Buenas, veci, ¿me colabora con algo para la comida?`,`Llevo desde ayer sin comer, lo que me pueda regalar.`,`Dios lo bendiga, ¿tiene algo que me regale?`,`Estoy recogiendo para el pasaje, ¿me ayuda?`],r=e.edges.filter(e=>e.r>=2&&e.r<=4&&e.len>30),i=e=>{let t=(e.p[1]+e.p[e.p.length-1])/2;return t>2500?7:t>700?3:t>-300?1:.2},a=r.reduce((e,t)=>e+i(t),0),o=()=>{let e=Math.random()*a;for(let t of r)if(e-=i(t),e<=0)return t;return r[0]},s=[`m_farmer`,`m_worker`,`m_beach`,`w_worker`,`m_punk`],c=new H({color:`#9c7b52`,roughness:1}),l=new H({color:`#5a4a6e`,roughness:1}),u=0;for(;this.homeless.length<64&&u++<1200;){let e=o(),r=8+Math.random()*(e.len-16),i=0;for(;i<e.cum.length-2&&e.cum[i+1]<=r;)i++;let a=e.cum[i+1]-e.cum[i]||1,u=(r-e.cum[i])/a,d=(e.p[i*2+2]-e.p[i*2])/a,f=(e.p[i*2+3]-e.p[i*2+1])/a,p=Math.random()<.5?1:-1,m=e.w/2+2.1,h=e.p[i*2]+(e.p[i*2+2]-e.p[i*2])*u,g=e.p[i*2+1]+(e.p[i*2+3]-e.p[i*2+1])*u,_=h-f*m*p,v=g+d*m*p;if(this.collision.raycast(h,g,_-f*p*.6,v+d*p*.6)||this.homeless.some(e=>Math.hypot(e.x-_,e.z-v)<60))continue;let y=s[this.homeless.length%s.length],b=this.chars.create(y);b.root.traverse(e=>{e.isMesh&&(e.material=e.material.clone(),e.material.color.multiplyScalar(.62))}),b.pose(`drive`);let x=this.ground.heightAt(_,v)+.26,S=Math.atan2(f*p,-d*p);b.root.position.set(_,x-.62,v),b.root.rotation.y=S,b.update(.01),this.scene.add(b.root);let C=new N,w=new U(new F(1,.03,1.3),c);w.position.set(0,.02,.35);let T=new U(new F(.9,.12,.5),l);T.position.set(.15,.08,.75);let E=new U(new vt(.06,.05,.12,10),new H({color:`#e8e4da`}));E.position.set(-.45,.07,.9),C.add(w,T,E),C.position.set(_,x,v),C.rotation.y=S,b.root.visible=C.visible=!1,this.scene.add(C),this.collision.add(_,v,_,v,.5),this.homeless.push({x:_,z:v,a:b,props:C,name:t[this.homeless.length%t.length],line:n[this.homeless.length%n.length]})}}spawnThief(e){let t=null,n=Math.random()*Math.PI*2;for(let r=0;r<12;r++){let i=n+r/12*Math.PI*2,a=e.x+Math.sin(i)*45,o=e.z+Math.cos(i)*45,s=this.collision.raycast(e.x,e.z,a,o),c=s?s.t*45-1.5:45;if((!t||c>t.dist)&&(t={dist:c,ang:i}),c>=40)break}let r=Math.max(12,t.dist),i=e.x+Math.sin(t.ang)*r,a=e.z+Math.cos(t.ang)*r,o=this.chars.create(`m_punk`);o.root.traverse(e=>{e.isMesh&&(e.material=e.material.clone(),e.material.color.multiplyScalar(.55))}),this.scene.add(o.root),this.thief={a:o,x:i,z:a,state:`chase`,t:0,loot:0,hp:70},this.flash(`¡Cuidado! Un ladrón viene hacia ti — sube a un vehículo o corre`)}thiefTarget(){let e=this.thief;if(!e||e.state===`gone`||e.state===`down`)return[];let t=this;return[{get x(){return e.x},get z(){return e.z},alive:!0,legal:!0,hit(n){e.hp-=n,e.a.play(`hit`),e.loot>0&&(t.money+=e.loot,t.flash(`¡Le diste su merecido! Recuperaste ${Fl(e.loot)}`),e.loot=0,t.renderHud(),t.save()),e.hp<=0?(e.state=`down`,e.t=0,e.a.die()):e.state===`chase`&&(e.state=`leave`,e.t=0)}}]}updateThief(e,t,n){let r=this.thief;r.t+=e;let i=t.x-r.x,a=t.z-r.z,o=Math.hypot(i,a)||1,s=0,c=0,l=0;if(r.state===`chase`){if(!n||r.t>40)r.state=`leave`,r.t=0;else if(o<1.3){let e=Math.min(3e4,Math.round(this.money*(.1+Math.random()*.1)/100)*100);this.money-=e,r.loot=e,r.state=`flee`,r.t=0,this.renderHud(),this.save(),this.flash(e>0?`¡Te robaron ${Fl(e)}! Alcánzalo para recuperarlo`:`El ladrón no encontró plata y salió corriendo`)}else s=5.6,c=i/o,l=a/o}else if(r.state===`flee`)n&&o<1.4&&r.loot>0&&r.t>1.2?(this.money+=r.loot,this.flash(`¡Lo alcanzaste! Recuperaste ${Fl(r.loot)}`),r.loot=0,r.state=`leave`,r.t=0,this.renderHud(),this.save()):r.t>25&&(r.state=`gone`),s=r.t<1.2?6.5:4.9,c=-i/o,l=-a/o;else if(r.state===`leave`)s=4.5,c=-i/o,l=-a/o,r.t>8&&(r.state=`gone`);else if(r.state===`down`){if(r.a.update(e),r.t>25||o>200)r.state=`gone`;else return}if(r.state===`gone`){this.scene.remove(r.a.root),this.thief=null,this.nextThief=150+Math.random()*150;return}let u={x:r.x+c*s*e,z:r.z+l*s*e};this.collision.resolveCircle(u,.35,{x:0,z:0}),r.x=u.x,r.z=u.z,r.a.root.position.set(r.x,this.ground.heightAt(r.x,r.z)+.26,r.z),s>0&&(r.a.root.rotation.y=Math.atan2(c,l)),r.a.setSpeed(s,e)}get tired(){return this.energy<=0}static MEALS=[{n:`una hamburguesa con papas`,e:30},{n:`una pizza`,e:38},{n:`un combo de sushi`,e:32},{n:`un pollo asado con arepa`,e:42},{n:`una bandeja paisa`,e:50},{n:`un helado y unas empanadas`,e:24}];stealOrder(){let t=e.MEALS[Math.floor(Math.random()*e.MEALS.length)];return this.orders.push({...t}),this.save(),t}eatOrder(){if(!this.orders.length)return this.flash(`No tienes ningún domicilio`),!1;if(this.energy>=98)return this.flash(`Estás lleno: guarda el domicilio para cuando tengas hambre`),!1;let e=this.orders.shift();return this.energy=Math.min(100,this.energy+e.e),this.lowWarned=this.energy<25,this.flash(`Te comiste ${e.n} 🛵 +${e.e} de energía${this.orders.length?` · te quedan ${this.orders.length}`:``}`),this.renderHud(),this.save(),!0}showNear(e,t){for(let n of this.homeless){let r=Math.abs(n.x-t.x)<160&&Math.abs(n.z-t.z)<160;n.a.root.visible=n.props.visible=r,r&&Math.abs(n.x-t.x)<60&&Math.abs(n.z-t.z)<60&&n.a.update(e)}}update(e,{P:t,onFoot:n,running:r,driving:i,safe:a}){if(this.uiOpen)return;let o=(r?2.5:i?.7:1)/25;this.energy=Math.max(0,this.energy-o*e),this.energy<25&&!this.lowWarned&&(this.lowWarned=!0,this.flash(`Tienes hambre: busca un McDonald's (están en el minimapa)`)),this.thief?this.updateThief(e,t,n&&!a):n&&!a&&this.money>5e3&&(this.nextThief-=e,this.nextThief<=0&&this.spawnThief(t)),this.saveT+=e,this.saveT>10&&(this.saveT=0,this.save()),this.renderHud()}},Ll=[{L:9,W:5,H:1.7},{L:11,W:6,H:2.6}],Rl=class{constructor(e,t,{terrain:n,roadIndex:r,collision:i}){this.terrain=n,this.list=[],this.cells=new Map;let a=[];for(let e of t.areas){if(![`parking`,`plaza`,`pitch`,`park`].includes(e.k))continue;let t=0,n=0,r=e.p.length/2;for(let r=0;r<e.p.length;r+=2)t+=e.p[r],n+=e.p[r+1];t/=r,n/=r,a.push({cx:t,cz:n,k:e.k})}let o={parking:0,plaza:1,pitch:2,park:3};a.sort((e,t)=>o[e.k]-o[t.k]);for(let e of a){if(this.list.length>=32)break;if(this.list.some(t=>Math.hypot(t.x-e.cx,t.z-e.cz)<280))continue;let t=r.nearest(e.cx,e.cz,70,e=>e.r>=2);if(!t)continue;let a=e.cx-t.x,o=e.cz-t.z,s=Math.hypot(a,o);if(s<8)continue;a/=s,o/=s;let c=Ll[this.list.length%Ll.length],l=t.road.w/2+5,u=t.x+a*l,d=t.z+o*l;if(i.raycast(t.x,t.z,u+a*(c.L+26),d+o*(c.L+26)))continue;let f=-o,p=a;if(i.raycast(u+f*c.W/2,d+p*c.W/2,u+f*c.W/2+a*(c.L+26),d+p*c.W/2+o*(c.L+26))||i.raycast(u-f*c.W/2,d-p*c.W/2,u-f*c.W/2+a*(c.L+26),d-p*c.W/2+o*(c.L+26)))continue;let m=n.heightAt(u,d),h=n.heightAt(u+a*c.L,d+o*c.L);if(Math.abs(h-m)>1.2)continue;let g={x:u,z:d,dx:a,dz:o,...c,base:Math.min(m,h)-.05};this.list.push(g),Math.floor(u/50)*100003+Math.floor(d/50);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++){let n=(Math.floor(u/50)+e)*100003+Math.floor(d/50)+t;this.cells.has(n)||this.cells.set(n,[]),this.cells.get(n).push(g)}}this.buildMeshes(e)}surfaceAt(e,t){let n=this.cells.get(Math.floor(e/50)*100003+Math.floor(t/50));if(!n)return-1/0;let r=-1/0;for(let i of n){let n=e-i.x,a=t-i.z,o=n*i.dx+a*i.dz,s=Math.abs(-n*i.dz+a*i.dx);o<0||o>i.L||s>i.W/2||(r=Math.max(r,i.base+o/i.L*i.H))}return r}buildMeshes(e){let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`);n.fillStyle=`#f2c200`,n.fillRect(0,0,128,128),n.fillStyle=`#1b1b1b`;for(let e=-128;e<256;e+=42)n.beginPath(),n.moveTo(e,0),n.lineTo(e+21,0),n.lineTo(e+149,128),n.lineTo(e+128,128),n.fill();let r=new je(t);r.colorSpace=mt,r.wrapS=r.wrapT=De;let i=new K,a=new K,o=new L(`#9b9890`);for(let e of this.list){let t=-e.dz,n=e.dx,r=(r,i,a)=>[e.x+e.dx*r+t*i,e.base+a,e.z+e.dz*r+n*i],s=r(0,-e.W/2,0),c=r(0,e.W/2,0),l=r(e.L,e.W/2,e.H),u=r(e.L,-e.W/2,e.H),d=e.L/Math.hypot(e.L,e.H),f=-e.H/Math.hypot(e.L,e.H),p=[[s,0,0],[c,1,0],[l,1,e.L/3],[u,0,e.L/3]].map(([t,n,r])=>i.v(t[0],t[1],t[2],e.dx*f,d,e.dz*f,n*(e.W/3),r));i.tri(p[0],p[2],p[1]),i.tri(p[0],p[3],p[2]);let m=r(e.L,-e.W/2,0),h=r(e.L,e.W/2,0);((e,t,n,r,i)=>{let s=[e,t,n,r].map(e=>a.v(e[0],e[1],e[2],i[0],i[1],i[2],0,0,o));a.tri(s[0],s[1],s[2]),a.tri(s[0],s[2],s[3])})(h,m,u,l,[e.dx,0,e.dz]);let g=[s,m,u].map(e=>a.v(e[0],e[1],e[2],-t,0,-n,0,0,o));a.tri(g[0],g[1],g[2]);let _=[c,l,h].map(e=>a.v(e[0],e[1],e[2],t,0,n,0,0,o));a.tri(_[0],_[1],_[2])}if(!this.list.length)return;let s=new U(i.build(),new H({map:r,roughness:.7,side:2})),c=new U(a.build(),new H({vertexColors:!0,roughness:.9,side:2}));for(let t of[s,c])t.castShadow=t.receiveShadow=!0,e.add(t)}},zl={m_casual:`Hombre casual`,m_hoodie:`Hombre con buzo`,m_suit:`Ejecutivo`,m_worker:`Trabajador`,m_punk:`Punkero`,m_beach:`Hombre de playa`,m_farmer:`Campesino`,w_casual:`Mujer casual`,w_formal:`Mujer formal`,w_suit:`Ejecutiva`,w_worker:`Trabajadora`,w_punk:`Punkera`,w_adventurer:`Aventurera`},Bl=class{constructor(e,t){this.chars=e,this.onPick=t,this.el=document.createElement(`div`),this.el.id=`charsel`,this.el.className=`hidden`,this.el.innerHTML=`<h2>Elige tu <span>personaje</span></h2><p>Haz clic en quien quieres jugar · luego eliges dónde aparecer</p><div class="grid"></div>`,document.body.appendChild(this.el),this.open=!1,this.canCancel=()=>!1,this.closeBtn=document.createElement(`button`),this.closeBtn.className=`menu-close`,this.closeBtn.textContent=`Volver al juego (Esc)`,this.closeBtn.onclick=()=>this.hide(),this.el.appendChild(this.closeBtn),addEventListener(`keydown`,e=>{e.code===`Escape`&&this.open&&this.canCancel()&&this.hide()})}portraits(){if(this.shots)return this.shots;let e=new Ui({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});e.setSize(180,240),e.outputColorSpace=mt;let t=new we;t.add(new M(`#ffffff`,`#555555`,2.4));let r=new n(`#fff4e0`,2.2);r.position.set(1.5,3,4),t.add(r);let i=new Te(28,180/240,.1,50);i.position.set(0,1.15,4.6),i.lookAt(0,.92,0),this.shots={};for(let n of tc){let r=this.chars.create(n);r.root.rotation.y=.35,r.setSpeed(0,.4),t.add(r.root),e.render(t,i),this.shots[n]=e.domElement.toDataURL(`image/png`),t.remove(r.root)}return e.dispose(),e.forceContextLoss?.(),this.shots}show(){this.open=!0,this.closeBtn.style.display=this.canCancel()?``:`none`,document.exitPointerLock?.();let e=this.el.querySelector(`.grid`);if(!e.children.length){let t=this.portraits();for(let n of tc){let r=document.createElement(`button`);r.innerHTML=`<img src="${t[n]}" alt=""><span>${zl[n]||n}</span>`,r.onclick=()=>{this.hide(),this.onPick(n)},e.appendChild(r)}}this.el.classList.remove(`hidden`)}hide(){this.open=!1,this.el.classList.add(`hidden`)}},Vl=`./assets/music/`,Hl=[{name:`La Cumbiamba 99.1`,gen:!0},{name:`Tropical 101.5`,tracks:[[`tropical-tiki.mp3`,`Enchanted Tiki 86 — cynicmusic`],[`tropical-bossa.mp3`,`Bossa Nova — Joth`]]},{name:`Funk Chapinero 88.9`,tracks:[[`funk-funked-up.mp3`,`Funked Up — Joth`],[`funk-midnight-cruiser.mp3`,`Midnight Cruiser — Zane Little Music`],[`funk-wednesday-night.mp3`,`Wednesday Night — Zane Little Music`],[`funk-rhythm-factory.mp3`,`Rhythm Factory — Zane Little Music`],[`funk-jazzy-blues.mp3`,`Jazzy Blues — LushoGames`],[`funk-raspberry-jam.ogg`,`Raspberry Jam — congusbongus`]]},{name:`Lo-fi Los Cerros 95.5`,tracks:[[`lofi-chill.mp3`,`Chill lofi — omfgdude`],[`lofi-hip-hop.ogg`,`lofi hip hop — omfgdude`],[`lofi-since-2am.mp3`,`Since 2 A.M. — TAD`],[`lofi-again.ogg`,`Lofi again — omfgdude`]]}],Ul=class{constructor(e){this.flash=e,this.idx=0,this.track=0,this.audio=new Audio,this.audio.preload=`auto`,this.audio.addEventListener(`ended`,()=>this.nextTrack()),this.level=0,this.target=.35,this.started=!1,this.on=!1;try{this.idx=(+localStorage.getItem(`gta-bogota-radio`)||0)%Hl.length,this.on=localStorage.getItem(`gta-bogota-musica`)===`1`}catch{}this.paused=!1;let t=()=>this.setPaused(document.hidden||!document.hasFocus());document.addEventListener(`visibilitychange`,t),addEventListener(`blur`,t),addEventListener(`focus`,t)}setPaused(e){if(e===this.paused||!this.started){this.paused=e;return}this.paused=e,e?(this.audio.pause(),this.ctx.suspend()):(this.ctx.resume(),this.on&&!this.station.gen&&this.audio.play().catch(()=>{}))}start(){this.started||(this.started=!0,this.ctx=new(window.AudioContext||window.webkitAudioContext),this.cumbia=new Wl(this.ctx),this.play(this.on),(document.hidden||!document.hasFocus())&&this.setPaused(!0))}get station(){return Hl[this.idx]}play(e){let t=this.station;if(this.audio.pause(),this.cumbia.stop(),!this.on){e&&this.flash(`🎵 Música apagada · O para prender`);return}if(t.gen){this.cumbia.start(),e&&this.flash(`📻 ${t.name} — cumbia en vivo`);return}this.track%=t.tracks.length;let[n,r]=t.tracks[this.track];this.audio.src=Vl+n,this.audio.volume=this.level,this.audio.play().catch(()=>{}),e&&this.flash(`📻 ${t.name} — ${r}`)}nextTrack(){this.track++,this.play(!1)}toggle(){this.on=!this.on;try{localStorage.setItem(`gta-bogota-musica`,this.on?`1`:`0`)}catch{}this.started?this.play(!0):this.start(),this.on||this.flash(`🎵 Música apagada · O para prender`)}nextStation(){if(!this.on){this.on=!0;try{localStorage.setItem(`gta-bogota-musica`,`1`)}catch{}}this.started||this.start(),this.idx=(this.idx+1)%Hl.length,this.track=Math.floor(Math.random()*6);try{localStorage.setItem(`gta-bogota-radio`,this.idx)}catch{}this.play(!0)}setContext(e){this.target=e?.6:.3}update(e){this.started&&(this.level+=(this.target-this.level)*Math.min(1,e*2),this.audio.volume=Math.max(0,Math.min(1,this.level)),this.cumbia.setVolume(this.level))}},Wl=class{constructor(e){this.ctx=e,this.master=e.createGain(),this.master.gain.value=0;let t=e.createDynamicsCompressor();t.threshold.value=-18,t.ratio.value=4,this.master.connect(t).connect(e.destination);let n=e.sampleRate;this.noise=e.createBuffer(1,n,e.sampleRate);let r=this.noise.getChannelData(0);for(let e=0;e<n;e++)r[e]=Math.random()*2-1;this.bpm=96,this.running=!1,this.vol=0}setVolume(e){this.vol=e,this.running&&this.master.gain.setTargetAtTime(e*.9,this.ctx.currentTime,.1)}start(){this.running||(this.ctx.state===`suspended`&&this.ctx.resume(),this.running=!0,this.step=0,this.bar=0,this.next=this.ctx.currentTime+.1,this.master.gain.setTargetAtTime(this.vol*.9,this.ctx.currentTime,.1),this.newPhrase(),this.timer=setInterval(()=>this.schedule(),25))}stop(){this.running&&(this.running=!1,clearInterval(this.timer),this.master.gain.setTargetAtTime(0,this.ctx.currentTime,.05))}chordOf(e){let t=[`Am`,`Am`,`E`,`E`,`Am`,`Dm`,`E`,`Am`];return{Am:[57,60,64],E:[56,59,64],Dm:[57,62,65]}[t[e%t.length]]}rootOf(e){let t=[`Am`,`Am`,`E`,`E`,`Am`,`Dm`,`E`,`Am`];return{Am:45,E:40,Dm:38}[t[e%t.length]]}newPhrase(){let e=[69,71,72,74,76,77,80,81,83,84],t=2+Math.floor(Math.random()*4);this.phrase=[];for(let n=0;n<32;n+=2){if(Math.random()<.28){this.phrase.push(null);continue}t=Math.max(0,Math.min(e.length-1,t+[-2,-1,-1,0,1,1,2][Math.floor(Math.random()*7)])),this.phrase.push(e[t])}}schedule(){let e=60/this.bpm/4;for(;this.next<this.ctx.currentTime+.12;)this.playStep(this.step,this.next,e),this.next+=e,this.step++,this.step%16==0&&(this.bar++,this.bar%2==0&&this.newPhrase())}playStep(e,t,n){let r=e%16,i=this.bar;this.scrape(t,r%2==0?.22:.1,r%4==0?.09:.04),(r===4||r===12)&&this.drum(t,180,.5,.18),(r===0||r===8)&&this.drum(t,95,.55,.25),Math.random()<.12&&r%2==1&&this.drum(t,240+Math.random()*80,.18,.08);let a=this.rootOf(i);if(r===0&&this.bass(t,a,n*5),r===6&&this.bass(t,a+7,n*2),r===8&&this.bass(t,a+7,n*5),r===14&&this.bass(t,a,n*2),r===2||r===6||r===10||r===14)for(let e of this.chordOf(i))this.stab(t,e,n*1.2);if(r%2==0){let e=this.phrase[i%2*8+r/2];e&&this.accordion(t,e,n*1.9)}}env(e,t,n,r,i){e.gain.setValueAtTime(1e-4,t),e.gain.exponentialRampToValueAtTime(r,t+n),e.gain.exponentialRampToValueAtTime(1e-4,t+i)}freq(e){return 440*2**((e-69)/12)}scrape(e,t,n){let r=this.ctx.createBufferSource();r.buffer=this.noise;let i=this.ctx.createBiquadFilter();i.type=`bandpass`,i.frequency.value=5200,i.Q.value=1.4;let a=this.ctx.createGain();this.env(a,e,.005,t,n),r.connect(i).connect(a).connect(this.master),r.start(e,Math.random()*.5,n+.02)}drum(e,t,n,r){let i=this.ctx.createOscillator();i.type=`sine`,i.frequency.setValueAtTime(t*1.6,e),i.frequency.exponentialRampToValueAtTime(t,e+.04);let a=this.ctx.createGain();this.env(a,e,.004,n,r),i.connect(a).connect(this.master),i.start(e),i.stop(e+r+.05)}bass(e,t,n){let r=this.ctx.createOscillator();r.type=`triangle`,r.frequency.value=this.freq(t);let i=this.ctx.createGain();this.env(i,e,.01,.55,n),r.connect(i).connect(this.master),r.start(e),r.stop(e+n+.05)}stab(e,t,n){let r=this.ctx.createOscillator();r.type=`square`,r.frequency.value=this.freq(t);let i=this.ctx.createBiquadFilter();i.type=`lowpass`,i.frequency.value=1800;let a=this.ctx.createGain();this.env(a,e,.005,.045,n),r.connect(i).connect(a).connect(this.master),r.start(e),r.stop(e+n+.05)}accordion(e,t,n){let r=this.ctx.createGain(),i=this.ctx.createBiquadFilter();i.type=`lowpass`,i.frequency.value=2600,i.Q.value=2,r.gain.setValueAtTime(1e-4,e),r.gain.exponentialRampToValueAtTime(.09,e+.03),r.gain.setValueAtTime(.08,e+n*.7),r.gain.exponentialRampToValueAtTime(1e-4,e+n);let a=this.ctx.createOscillator();a.frequency.value=5.5;let o=this.ctx.createGain();o.gain.value=3,a.connect(o);for(let r of[-7,7]){let a=this.ctx.createOscillator();a.type=`sawtooth`,a.frequency.value=this.freq(t),a.detune.value=r,o.connect(a.frequency),a.connect(i),a.start(e),a.stop(e+n+.05)}a.start(e),a.stop(e+n+.05),i.connect(r).connect(this.master)}},Gl={caida:`Te caíste desde muy alto`,choque:`Choque muy fuerte`,atropello:`Te atropellaron`,explosion:`Explosión del vehículo`,disparo:`Te dispararon`,golpes:`Te dieron una paliza`,papa:`Te explotó una papa bomba`,gas:`Te asfixiaste con el gas lacrimógeno`},Kl=class{constructor({flash:e,onDeath:t}){this.flash=e,this.onDeath=t,this.health=100,this.dead=!1,this.sinceHurt=99,this.load();let n=document.getElementById(`eco`),r=document.createElement(`div`);r.id=`eco-health`,r.innerHTML=`<span>SALUD</span><div><i></i></div>`,n.appendChild(r),this.bar=r.querySelector(`i`),this.vignette=document.createElement(`div`),this.vignette.id=`hurt`,document.body.appendChild(this.vignette),this.render()}load(){try{let e=JSON.parse(localStorage.getItem(`gta-bogota-salud`)||`null`);e&&e.health>0&&(this.health=e.health)}catch{}}save(){try{localStorage.setItem(`gta-bogota-salud`,JSON.stringify({health:Math.round(this.health)}))}catch{}}reset(){this.health=100,this.dead=!1,this.save(),this.render()}render(){this.bar.style.width=`${Math.max(0,this.health)}%`,this.bar.style.background=this.health<25?`#e04a3f`:this.health<55?`#f08a3c`:`#e8e8e8`}damage(e,t){this.dead||e<=0||(e*=.5,this.health=Math.max(0,this.health-e),this.sinceHurt=0,this.vignette.style.opacity=Math.min(.85,.25+e/60),clearTimeout(this._vt),this._vt=setTimeout(()=>{this.vignette.style.opacity=0},180),this.render(),this.health<=0&&(this.dead=!0,this.onDeath(t)))}heal(e=100){this.health=Math.min(100,this.health+e),this.render(),this.save()}update(e,t){this.dead||(this.sinceHurt+=e,t>30&&this.sinceHurt>5&&this.health<100&&(this.health=Math.min(100,this.health+e*1),this.render()),this._saveT=(this._saveT||0)+e,this._saveT>10&&(this._saveT=0,this.save()))}},ql=1.9,Jl=42,Yl=1.9,Xl=class{constructor({scene:e,chars:t,peds:n,collision:r,terrain:i,fx:a,sfx:o,flash:s,life:c,economy:l,report:u,policeNear:d}){Object.assign(this,{scene:e,chars:t,peds:n,collision:r,terrain:i,fx:a,sfx:o,flash:s,life:c,economy:l,report:u,policeNear:d}),this.weapon=`fists`,this.pistol=!1,this.ammo=0,this.stolen=!1,this.permit=!1,this.cool=0,this.punchSide=0,this.corpses=[],this.pickups=[],this.pending=[],this.getExtras=()=>[],this.target=null,this.load();let f=new U(new E(.32,.04,6,24),new I({color:`#ff3b30`,depthTest:!1,transparent:!0}));f.renderOrder=50,f.visible=!1,e.add(f),this.ring=f,this.tracers=[];for(let t=0;t<4;t++){let t=new ut;t.setAttribute(`position`,new v([0,0,0,0,0,1],3));let n=new he(t,new pe({color:`#ffe9a8`,transparent:!0,opacity:0}));n.frustumCulled=!1,e.add(n),this.tracers.push({l:n,t:0})}this.pickupGeo=new F(.34,.08,.14),this.pickupMat=new H({color:`#202124`,metalness:.6,roughness:.4,emissive:`#553300`,emissiveIntensity:.4})}extraList(){return this.getExtras()}load(){try{let e=JSON.parse(localStorage.getItem(`gta-bogota-armas`)||`null`);e&&Object.assign(this,{pistol:!!e.pistol,ammo:e.ammo|0,stolen:!!e.stolen,permit:!!e.permit})}catch{}}save(){try{localStorage.setItem(`gta-bogota-armas`,JSON.stringify({pistol:this.pistol,ammo:this.ammo,stolen:this.stolen,permit:this.permit}))}catch{}}reset(){Object.assign(this,{pistol:!1,ammo:0,stolen:!1,permit:!1,weapon:`fists`}),this.save()}confiscate(){return this.pistol&&this.stolen&&!this.permit?(this.pistol=!1,this.ammo=0,this.stolen=!1,this.weapon=`fists`,this.save(),!0):!1}givePistol(e,t){this.pistol=!0,this.ammo+=e,this.permit||(this.stolen=this.stolen||t),this.save()}select(e){if(e===`pistol`&&!this.pistol){this.flash(`No tienes pistola`);return}this.weapon=e,this.flash(e===`pistol`?`Pistola · ${this.ammo} balas`:`Puños`)}alivePeds(){return this.peds.peds.filter(e=>!e.dead)}candidates(){let e=[];for(let t of this.peds.peds)t.dead||e.push({x:t.x,z:t.z,ped:t});for(let t of this.extraList())t.alive&&e.push({x:t.x,z:t.z,extra:t});return e}lineOfSight(e,t,n,r){return!this.collision.raycast(e,t,n,r)}aimTarget(e,t){let n=null,r=1/0,i=Math.sin(t),a=Math.cos(t);for(let t of this.candidates()){let o=t.x-e.x,s=t.z-e.z,c=Math.hypot(o,s);if(c>Jl||c<.5)continue;let l=(o*i+s*a)/c;if(l<.86)continue;let u=(1-l)*60+c*.15;u<r&&this.lineOfSight(e.x,e.z,t.x,t.z)&&(r=u,n=t)}return n}attack(e,t,n){if(this.cool>0||this.life.dead)return;let r=e.pos;if(this.weapon===`pistol`&&this.pistol){if(this.ammo<=0){this.flash(`Sin balas`),this.cool=.4;return}this.cool=.38,this.ammo--,this.save();let i=this.aimTarget(r,n),a=i?Math.atan2(i.x-r.x,i.z-r.z):n;e.heading=a,t.play(`shoot`);let o=r.x+Math.sin(a)*.6,s=r.z+Math.cos(a)*.6,c=r.y+1.35;this.fx.emit(o,c,s,{color:`#ffd27a`,size:.35,grow:.5,life:.07,vy:0,additive:!0,opacity:1}),this.sfx.shot(0);let l=r.x+Math.sin(a)*Jl,u=r.z+Math.cos(a)*Jl,d=this.collision.raycast(r.x,r.z,l,u);if(d&&(l=d.x,u=d.z),i){l=i.x,u=i.z;let e=45+Math.random()*20,t=Math.hypot(i.x-r.x,i.z-r.z);Math.random()<1-Math.max(0,t-15)/60&&this.hurt(i,e,`shot`,r)}let f=i&&(i.ped?i.ped.dead:!i.extra.alive);this.tracer(o,c,s,l,c-.1,u),this.reportHit(i,f,r),this.panic(r,40);return}this.cool=.5;let i=Math.sin(e.heading),a=Math.cos(e.heading),o=null,s=ql;for(let e of this.candidates()){let t=e.x-r.x,n=e.z-r.z,c=Math.hypot(t,n);c>s||c>.4&&(t*i+n*a)/c<.35||(s=c,o=e)}t.play(this.punchSide++%2?`punchL`:`punchR`),o&&(e.heading=Math.atan2(o.x-r.x,o.z-r.z),this.pending.push({t:.2,fn:()=>{if(Math.hypot(o.x-r.x,o.z-r.z)>2.5)return;this.sfx.punch(),this.hurt(o,22+Math.random()*10,`punch`,r);let e=o.ped?o.ped.dead:!o.extra.alive;this.reportHit(o,e,r)}}))}reportHit(e,t,n){let r=e?.extra;r?.legal||(r?.crimes?this.report(t?r.crimes.kill:r.crimes.hit,n,{civ:!1,witness:!0}):this.report(t?`homicidio`:`agresion`,n,{civ:!0}))}rob(e,t){if(this.cool>0)return;let n=e.pos,r=Math.sin(e.heading),i=Math.cos(e.heading),a=null,o=Yl;for(let e of this.peds.peds){if(e.dead||e.robbed)continue;let t=e.x-n.x,s=e.z-n.z,c=Math.hypot(t,s);c>o||c>.4&&(t*r+s*i)/c<.2||(o=c,a=e)}let s=this.extraList().find(e=>e.alive&&e.robbable&&Math.hypot(e.x-n.x,e.z-n.z)<Yl);if(!a&&!s){this.flash(`No hay nadie a quién robar`);return}if(this.cool=1,t.play(`interact`),this.report(`hurto`,n,{civ:!0}),s&&(!a||Math.hypot(s.x-n.x,s.z-n.z)<o)){s.rob(this);return}let c=a;c.robbed=!0;let l=this.weapon===`pistol`&&this.pistol&&this.ammo>0,u=e=>this.free(c,e,n);if(c.armed){if(l||Math.random()<.4){this.givePistol(c.ammo,!0),c.armed=!1,c.avatar?.arm(!1);let e=c.cash;this.economy.money+=e,c.cash=0,this.economy.renderHud(),this.economy.save(),this.flash(`Le quitaste la pistola (${c.ammo} balas)${e?` y `+Fl(e):``}`),u(`flee`)}else this.flash(`¡El escolta sacó el arma!`),u(`shoot`);return}if(!l&&Math.random()<.3){let e=c.avKind?.startsWith(`m_`)||Math.random()<.3;this.flash(e?`¡Se resistió y te va a pegar!`:`¡Se resistió y salió corriendo!`),u(e?`fight`:`flee`);return}c.cash>0?(this.economy.money+=c.cash,this.economy.renderHud(),this.economy.save(),this.flash(`Le robaste ${Fl(c.cash)}`),c.cash=0):this.flash(`No tenía plata`),u(`flee`)}hurt(e,t,n,r){if(e.extra){e.extra.hit(t,n,r);return}let i=e.ped||e;if(i.dead)return;i.hp-=t;let a=i.x-r.x,o=i.z-r.z,s=Math.hypot(a,o)||1;if(i.hp<=0){this.kill(i,a/s,o/s,n);return}i.avatar?.play(`hit`);let c=n===`punch`?2.5:n===`car`?6:.8;i.kvx=a/s*c,i.kvz=o/s*c,i.armed?this.free(i,`shoot`,r):n===`punch`&&i.hp>40&&(i.avKind?.startsWith(`m_`)?Math.random()<.45:Math.random()<.12)?this.free(i,`fight`,r):this.free(i,`flee`,r)}free(e,t,n){e.mode=`free`,e.state=t,e.t=0,e.threat={x:n.x,z:n.z},e.fcool=.8+Math.random()*.5,e.aiming=t===`shoot`,e.avatar?.aim(e.aiming)}kill(e,t,n,r){e.dead=!0;let i=e.avKind||tc[Math.floor(Math.random()*tc.length)],a=this.chars.create(i),o=e.x+t*(r===`car`?2.5:.4),s=e.z+n*(r===`car`?2.5:.4);for(a.root.position.set(o,this.terrain.heightAt(o,s)+.26,s),a.root.rotation.y=Math.atan2(-t,-n),a.root.scale.setScalar(e.scale||1),a.die(),this.scene.add(a.root),this.corpses.push({a,t:0});this.corpses.length>10;)this.scene.remove(this.corpses.shift().a.root);e.avatar&&=(e.avatar.owner=null,e.avatar.root.visible=!1,null);let c=this.peds.peds.indexOf(e);c>=0&&this.peds.peds.splice(c,1),e.armed&&e.ammo>0&&this.dropPistol(o+.6,s,e.ammo),e.cash>0&&!e.robbed&&this.dropCash(o-.5,s,e.cash),this.onKill?.(e,r)}dropPistol(e,t,n){let r=new U(this.pickupGeo,this.pickupMat);r.position.set(e,this.terrain.heightAt(e,t)+.32,t),this.scene.add(r),this.pickups.push({x:e,z:t,ammo:n,m:r,type:`pistol`,t:0})}dropCash(e,t,n){let r=new U(new F(.16,.05,.1),new H({color:`#5c3a21`,emissive:`#2a1a08`}));r.position.set(e,this.terrain.heightAt(e,t)+.3,t),this.scene.add(r),this.pickups.push({x:e,z:t,cash:n,m:r,type:`cash`,t:0})}panic(e,t){for(let n of this.peds.peds)n.dead||n.mode===`free`&&n.state!==`calm`||Math.hypot(n.x-e.x,n.z-e.z)<t&&this.free(n,n.armed&&Math.random()<.5?`shoot`:`flee`,e)}tracer(e,t,n,r,i,a){let o=this.tracers.find(e=>e.t<=0)||this.tracers[0],s=o.l.geometry.attributes.position;s.setXYZ(0,e,t,n),s.setXYZ(1,r,i,a),s.needsUpdate=!0,o.l.material.opacity=.9,o.t=.08}update(e,t){this.cool=Math.max(0,this.cool-e);for(let t=this.pending.length-1;t>=0;t--){let n=this.pending[t];n.t-=e,n.t<=0&&(this.pending.splice(t,1),n.fn())}for(let t of this.tracers)t.t>0&&(t.t-=e,t.l.material.opacity=Math.max(0,t.t/.08)*.9);let n=t.P||(t.onFoot?t.walker.pos:t.vehicle.pos);for(let e of this.peds.carHits){let r=e.p;if(r.dead)continue;let i=(e.speed-3)**2*1.5;this.sfx.thud(),r.kvx=e.nx*e.speed*.6,r.kvz=e.nz*e.speed*.6,this.hurt({ped:r},i,`car`,{x:r.x-e.nx,z:r.z-e.nz}),this.report(r.dead?`homicidio`:`agresion`,n,{civ:!0}),this.panic(n,25),t.vehicle?.hit?.(e.speed*.25,r.x,r.z)}let r=this.weapon===`pistol`&&this.pistol&&t.onFoot;t.avatar.arm(r),t.avatar.aim(r&&Math.abs(t.walker.speed)<.4),this.target=r?this.aimTarget(n,t.camYaw):null,this.ring.visible=!!this.target,this.target&&(this.ring.position.set(this.target.x,this.terrain.heightAt(this.target.x,this.target.z)+2.2,this.target.z),this.ring.lookAt(t.camPos));let i=t.onFoot?Math.abs(t.walker.speed):Math.abs(t.vehicle.speed),a=!t.onFoot&&!t.riding?t.vehicle:null;for(let r of this.peds.peds.slice()){if(r.mode!==`free`||r.dead)continue;if(a&&Math.abs(a.speed)>4){let e=Math.sin(a.heading),t=Math.cos(a.heading),i=null;for(let[n,o]of a.circles){let s=r.x-(a.pos.x+e*n),c=r.z-(a.pos.z+t*n),l=Math.hypot(s,c);if(l<o+.35&&l>1e-4){i={nx:s/l,nz:c/l};break}}if(i){let e=Math.abs(a.speed);if(this.sfx.thud(),r.kvx=i.nx*e*.6,r.kvz=i.nz*e*.6,this.hurt({ped:r},(e-3)**2*1.5,`car`,{x:r.x-i.nx,z:r.z-i.nz}),this.report(r.dead?`homicidio`:`agresion`,n,{civ:!0}),a.hit?.(e*.25,r.x,r.z),r.dead)continue}}r.t+=e,r.fcool-=e;let o=n.x-r.x,s=n.z-r.z,c=Math.hypot(o,s)||1,l=0,u=0,d=0;if(r.state===`fight`)r.t>15||r.hp<35||!t.onFoot?(r.state=`flee`,r.t=0):c>1.2?(l=3.6,u=o/c,d=s/c):r.fcool<=0&&!r.avatar?.busy&&(r.fcool=1.1,r.avatar?.play(Math.random()<.5?`punchR`:`punchL`),this.pending.push({t:.25,fn:()=>{r.dead||Math.hypot(n.x-r.x,n.z-r.z)>1.8||!t.onFoot||(this.sfx.punch(),this.life.damage(6+Math.random()*5,`golpes`))}})),r.yaw=Math.atan2(o,s);else if(r.state===`shoot`){let e=c<50&&this.lineOfSight(r.x,r.z,n.x,n.z);if(r.t>40||c>55||!r.armed||r.ammo<=0)r.state=`flee`,r.t=0,r.aiming=!1,r.avatar?.aim(!1);else if(c>16||!e?(l=4,u=o/c,d=s/c):c<5&&(l=2.5,u=-o/c,d=-s/c),r.yaw=Math.atan2(o,s),e&&r.fcool<=0&&c<30&&!r.avatar?.busy){r.fcool=.9+Math.random()*.5,r.ammo--,r.avatar?.play(`shoot`),this.sfx.shot(Math.hypot(n.x-r.x,n.z-r.z));let e=this.terrain.heightAt(r.x,r.z)+1.6,a=.55-Math.min(.3,i*.04)-(t.onFoot?0:.15)-c*.006,o=Math.random()<a,s=o?0:(Math.random()-.5)*3,l=o?0:(Math.random()-.5)*3;this.tracer(r.x+Math.sin(r.yaw)*.5,e,r.z+Math.cos(r.yaw)*.5,n.x+s,(n.y??e)+1.2,n.z+l),o&&(t.onFoot?this.life.damage(11+Math.random()*7,`disparo`):t.vehicle.hit?.(9,t.vehicle.pos.x,t.vehicle.pos.z))}}else if(r.state===`flee`){let e=r.x-r.threat.x,t=r.z-r.threat.z,n=Math.hypot(e,t)||1;l=r.t<14?4.6:1.3,u=e/n,d=t/n,r.t>14&&(r.state=`calm`)}else if(r.state===`calm`){let e=r.x-r.threat.x,t=r.z-r.threat.z,n=Math.hypot(e,t)||1;l=1.3,u=e/n,d=t/n}r.kvx=(r.kvx||0)*Math.exp(-5*e),r.kvz=(r.kvz||0)*Math.exp(-5*e);let f={x:r.x+(u*l+r.kvx)*e,z:r.z+(d*l+r.kvz)*e};this.collision.resolveCircle(f,.33,{x:0,z:0}),r.x=f.x,r.z=f.z,l>.1&&r.state!==`fight`&&r.state!==`shoot`?r.yaw=Math.atan2(u,d):l>.1&&r.state===`shoot`&&u*o+d*s<0&&(r.yaw=Math.atan2(o,s)),r.animSpeed=l}for(let t=this.corpses.length-1;t>=0;t--){let r=this.corpses[t];r.t+=e,r.t<3&&r.a.update(e);let i=Math.hypot(r.a.root.position.x-n.x,r.a.root.position.z-n.z)>300;(r.t>60||i)&&(this.scene.remove(r.a.root),this.corpses.splice(t,1))}for(let r=this.pickups.length-1;r>=0;r--){let i=this.pickups[r];i.t+=e,i.m.rotation.y+=e*2;let a=Math.hypot(i.x-n.x,i.z-n.z);t.onFoot&&a<1.3?(i.type===`pistol`?(this.givePistol(i.ammo,!0),this.flash(`Recogiste una pistola (${i.ammo} balas) · 2 para usarla`)):(this.economy.money+=i.cash,this.economy.renderHud(),this.economy.save(),this.flash(`Recogiste una billetera con ${Fl(i.cash)}`)),this.scene.remove(i.m),this.pickups.splice(r,1)):(i.t>120||a>400)&&(this.scene.remove(i.m),this.pickups.splice(r,1))}}},Zl={hurto:{n:`Hurto`,bail:5e4,stars:1},agresion:{n:`Agresión`,bail:1e5,stars:1},homicidio:{n:`Homicidio`,bail:3e5,stars:2},encubrimiento:{n:`Encubrimiento`,bail:15e4,stars:2},agresion_policia:{n:`Agresión a la Policía`,bail:4e5,stars:3},hurto_policia:{n:`Robo de moto a la Policía`,bail:4e5,stars:3},homicidio_policia:{n:`Homicidio de policía`,bail:1e6,stars:4},estado:{n:`Atentado contra el Estado`,bail:3e6,stars:5}},Ql=3e6,$l=70,eu=22,tu=e=>18+(Math.max(1,e)-1)*7,nu=class{constructor(){this.a=[]}push(e,t){let n=this.a;n.push([e,t]);let r=n.length-1;for(;r>0;){let e=r-1>>1;if(n[e][0]<=n[r][0])break;[n[e],n[r]]=[n[r],n[e]],r=e}}pop(){let e=this.a,t=e[0],n=e.pop();if(e.length){e[0]=n;let t=0;for(;;){let n=t*2+1,r=n+1,i=t;if(n<e.length&&e[n][0]<e[i][0]&&(i=n),r<e.length&&e[r][0]<e[i][0]&&(i=r),i===t)break;[e[i],e[t]]=[e[t],e[i]],t=i}}return t}get size(){return this.a.length}},ru=class{constructor({scene:e,chars:t,map:n,traffic:r,collision:i,terrain:a,roadIndex:o,flash:s,sfx:c}){Object.assign(this,{scene:e,chars:t,traffic:r,collision:i,terrain:a,roadIndex:o,flash:s,sfx:c}),this.cais=n.pois.filter(e=>e.k===`cai`||e.k===`policia`),this.wanted=null,this.guards=[];for(let e of this.cais){let t=o.nearest(e.x,e.z,60),n=t?Math.atan2(t.x-e.x,t.z-e.z):0;e.front={x:e.x+Math.sin(n)*3.6,z:e.z+Math.cos(n)*3.6,yaw:n};for(let t of[-1,1]){let r=e.x+Math.sin(n)*3.2+Math.cos(n)*t*1.4,i=e.z+Math.cos(n)*3.2-Math.sin(n)*t*1.4;this.guards.push({cai:e,home:{x:r,z:i,yaw:n+t*.3},x:r,z:i,yaw:n+t*.3,a:null,state:`post`})}}this.nodes=r.nodes,this.adj=new Map,r.edges.forEach((e,t)=>{for(let[n,r,i]of[[e.a,e.b,1],[e.b,e.a,-1]])this.adj.has(n)||this.adj.set(n,[]),this.adj.get(n).push({e:t,to:r,dir:i})}),this.arrestT=0,this.kills=0,this.corpses=[],this.shots=[],this._P={x:0,z:0}}get stars(){return this.wanted?this.wanted.stars:0}reset(){this.clear()}clear(){this.wanted=null,this.kills=0,this.sfx.siren(!1);for(let e of this.guards)e.state===`chase`&&(e.state=`return`);for(let e of this.traffic.agents)e.chase&&(e.leaving=!0)}units(){let e=[];for(let t of this.guards)e.push({x:t.x,z:t.z,guard:t});for(let t of this.traffic.agents)t.police&&!t.loose&&!t.dead&&e.push({x:t.x,z:t.z,moto:t});return e}near(e,t,n){return this.units().some(r=>Math.hypot(r.x-e,r.z-t)<n)}sees(e,t){let n=Math.hypot(e.x-t.x,e.z-t.z);return n<eu||n<$l&&!this.collision.raycast(e.x,e.z,t.x,t.z)}witnessed(e){return this.units().some(t=>this.sees(t,e))}crime(e,t,{civ:n=!0,permit:r=!1,witness:i=!1}={}){let a=Zl[e];if(!a||r&&n&&e!==`hurto`||!i&&!this.witnessed(t))return!1;let o=!this.wanted;this.wanted??={crimes:new Set,bail:0,stars:0,escapeT:0,t:0};let s=this.wanted,c=a.stars>s.stars;return s.crimes.add(a.n),s.bail=Math.max(s.bail,a.bail),s.stars=Math.max(s.stars,a.stars),s.escapeT=0,(o||c)&&this.flash(a.stars>=5?`★★★★★ ¡${a.n}! Toda la Policía te busca`:`¡Te vio la Policía! ${a.n} · fianza ${Fl(s.bail)}`),this.sfx.siren(!0),!0}force(e){let t=Zl[e];this.wanted??={crimes:new Set,bail:0,stars:0,escapeT:0,t:0};let n=this.wanted;n.crimes.add(t.n),n.bail=Math.max(n.bail,t.bail),n.stars=Math.max(n.stars,t.stars),n.escapeT=0,this._spawnT=0,this.sfx.siren(!0)}targets(){let e=[],t=this._P,n=this,r={hit:`agresion_policia`,kill:`homicidio_policia`};for(let i of this.guards)!i.a||i.state===`dead`||Math.hypot(i.x-t.x,i.z-t.z)>90||e.push({get x(){return i.x},get z(){return i.z},get alive(){return i.state!==`dead`},police:!0,crimes:r,hit:(e,t,r)=>n.hurtGuard(i,e,r)});for(let i of this.traffic.agents)!i.police||i.loose||i.dead||Math.hypot(i.x-t.x,i.z-t.z)>90||e.push({get x(){return i.x},get z(){return i.z},get alive(){return!i.dead&&!i.loose},police:!0,crimes:r,hit:(e,t,r)=>n.hurtMoto(i,e,r)});return e}hurtGuard(e,t,n){e.hp=(e.hp??100)-t,e.hp<=0?(e.state=`dead`,e.deadT=0,e.a?.die(),this.kills++):(e.a?.play(`hit`),this.wanted&&(e.state=`chase`))}hurtMoto(e,t,n){if(e.rhp=(e.rhp??100)-t,e.rhp>0){e.speed*=.6;return}this.kills++;let r=this.chars.create(`police`),i=e.x-Math.sin(e.yaw)*.6,a=e.z-Math.cos(e.yaw)*.6;r.root.position.set(i,this.terrain.heightAt(i,a)+.26,a),r.root.rotation.y=e.yaw+Math.PI,r.die(),this.scene.add(r.root),this.corpses.push({a:r,t:0});let o=Math.sin(e.yaw)*e.speed,s=Math.cos(e.yaw)*e.speed;e.police=!1,e.chase=!1,e.next=null,e.crash=!1,e.kind=`moto-vacia`,e.color=`#f4f4f4`,this.traffic.makeLoose(e,o*.6,s*.6,(Math.random()-.5)*2)}takeShots(){let e=this.shots;return this.shots=[],e}nearestNode(e,t){let n=-1,r=1/0,i=Math.floor(e/150),a=Math.floor(t/150);for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++){let c=this.traffic.edgeCells.get((i+o)*1e3+(a+s));if(c)for(let i of c){let a=this.traffic.edges[i];for(let i of[a.a,a.b]){let a=Math.hypot(this.nodes[i*2]-e,this.nodes[i*2+1]-t);a<r&&(r=a,n=i)}}}return n}route(e,t,n,r){let i=this.nearestNode(e,t),a=this.nearestNode(n,r);if(i<0||a<0)return null;let o=this.nodes,s=o[a*2],c=o[a*2+1],l=new Map([[i,0]]),u=new Map,d=new nu;d.push(0,i);let f=0;for(;d.size&&f++<6e3;){let[,e]=d.pop();if(e===a)break;for(let{e:t,to:n}of this.adj.get(e)||[]){let r=l.get(e)+this.traffic.edges[t].len;r<(l.get(n)??1/0)&&(l.set(n,r),u.set(n,{n:e,e:t}),d.push(r+Math.hypot(o[n*2]-s,o[n*2+1]-c),n))}}if(!u.has(a)&&i!==a)return null;let p=[];for(let e=a;e!==i;){let t=u.get(e),n=this.traffic.edges[t.e],r=n.p,i=n.b===e,a=[];for(let e=0;e<r.length;e+=2)a.push([r[e],r[e+1]]);i||a.reverse(),p.unshift(...a.slice(1)),e=t.n}return p.unshift([o[i*2],o[i*2+1]]),p}spawnMoto(e){for(let t=0;t<14;t++){let t=Math.random()*Math.PI*2,n=140+Math.random()*60,r=this.roadIndex.nearest(e.x+Math.sin(t)*n,e.z+Math.cos(t)*n,60,e=>e.r>=2);if(!r||!this.collision.raycast(e.x,e.z,r.x,r.z))continue;let i={kind:`moto-policia`,color:`#f4f4f4`,police:!0,chase:!0,x:r.x,z:r.z,yaw:r.heading,tx:Math.sin(r.heading),tz:Math.cos(r.heading),speed:0,e:0,d:0,dir:1,lane:0,mul:1,stunned:0,next:null};return this.traffic.agents.push(i),i}return null}update(e,{P:t,onFoot:n,speed:r,hidden:i}){let a=this.wanted;this._P.x=t.x,this._P.z=t.z;for(let n of this.guards){let r=Math.hypot(n.x-t.x,n.z-t.z);if(n.state===`dead`){n.deadT+=e,n.a&&(n.a.root.visible=r<170,n.a.root.position.set(n.x,this.terrain.heightAt(n.x,n.z)+.26,n.z),n.a.setSpeed(0,e)),n.deadT>150&&r>120&&(n.a&&=(this.scene.remove(n.a.root),null),Object.assign(n,{hp:100,state:`post`,x:n.home.x,z:n.home.z,yaw:n.home.yaw}));continue}!n.a&&r<220?(n.a=this.chars.create(`police`),n.a.mixer.update(Math.random()*3),this.scene.add(n.a.root)):n.a&&r>320&&n.state===`post`&&(this.scene.remove(n.a.root),n.a=null);let i=0;if(a&&n.state!==`chase`&&r<260&&(r<60||this.sees(n,t))&&(n.state=`chase`),n.state===`chase`){if(!a||r>320)n.state=`return`;else if(r>1.2){i=Math.min(5.9,2+r);let a=t.x,o=t.z;this.collision.raycast(n.x,n.z,t.x,t.z)?[a,o]=this.followRoute(n,t,e,n.yaw):n.route=null;let s=Math.hypot(a-n.x,o-n.z)||1,c={x:n.x+(a-n.x)/s*i*e,z:n.z+(o-n.z)/s*i*e};this.collision.resolveCircle(c,.33,{x:0,z:0}),n.x=c.x,n.z=c.z,n.yaw=Math.atan2(a-n.x,o-n.z)}n.fcool=(n.fcool??1)-e,a&&a.stars>=4&&r<28&&n.fcool<=0&&!this.collision.raycast(n.x,n.z,t.x,t.z)&&(n.fcool=1.3+Math.random()*.7,n.a?.play(`shoot`),this.shots.push({x:n.x,z:n.z}))}else if(n.state===`return`){let t=n.home.x-n.x,a=n.home.z-n.z,o=Math.hypot(t,a);if(o<.5||o>60&&r>150)n.x=n.home.x,n.z=n.home.z,n.yaw=n.home.yaw,n.state=`post`;else{i=1.6;let r={x:n.x+t/o*i*e,z:n.z+a/o*i*e};this.collision.resolveCircle(r,.33,{x:0,z:0}),n.x=r.x,n.z=r.z,n.yaw=Math.atan2(t,a)}}if(n.a){let t=r<170;n.a.root.visible=t,t&&(n.a.root.position.set(n.x,this.terrain.heightAt(n.x,n.z)+.26,n.z),n.a.root.rotation.y=n.yaw,n.a.setSpeed(i,e))}}for(let n=this.corpses.length-1;n>=0;n--){let r=this.corpses[n];r.t+=e,r.t<3&&r.a.update(e),(r.t>60||Math.hypot(r.a.root.position.x-t.x,r.a.root.position.z-t.z)>300)&&(this.scene.remove(r.a.root),this.corpses.splice(n,1))}let o=0;for(let n of this.traffic.agents)!n.police||n.loose||n.dead||(a&&!n.chase&&Math.hypot(n.x-t.x,n.z-t.z)<450&&(n.chase=!0,n.next=null,this.traffic.releaseClaim(n),n.route=null),n.chase&&(n.leaving||o++,this.driveMoto(n,e,t,r)));if(a){a.t+=e;let s=Math.min(7,a.stars+1+ +(a.stars>=4));this._spawnT=(this._spawnT||0)-e,o<s&&this._spawnT<=0&&(this._spawnT=6,this.spawnMoto(t));let c=!i&&this.units().some(e=>Math.hypot(e.x-t.x,e.z-t.z)<90&&!this.collision.raycast(e.x,e.z,t.x,t.z));if(c&&(a.seenOnce=!0),a.escapeT=c?0:a.seenOnce||a.t>75?a.escapeT+e:0,this.kills>=3&&a.stars<5&&this.crime(`estado`,t,{civ:!1,witness:!0}),a.escapeT>tu(a.stars))return this.flash(`¡Perdiste a la Policía!`),this.clear(),!1;let l=!1;for(let e of this.units()){let i=Math.hypot(e.x-t.x,e.z-t.z);(n?i<(e.moto?2.6:1.6):i<4.5&&Math.abs(r)<1.5)&&(l=!0)}this.arrestT=l?this.arrestT+e:0;let u=Math.min(999,...this.units().map(e=>Math.hypot(e.x-t.x,e.z-t.z)));if(this.sfx.sirenLevel(u),this.arrestT>(n?.4:1.2))return this.arrestT=0,!0}return!1}followRoute(e,t,n,r){e.routeT=(e.routeT||0)-n,(!e.route||e.routeT<=0)&&(e.route=this.route(e.x,e.z,t.x,t.z),e.ri=0,e.routeT=2);let i=e.route;if(!i||i.length<2)return[t.x,t.z];let a=Math.sin(r),o=Math.cos(r),s=i[Math.min(e.ri,i.length-1)],c=Math.hypot(s[0]-e.x,s[1]-e.z);if(e.wpBest==null||c<e.wpBest-.5||e.wpRi!==e.ri)e.wpBest=c,e.wpRi=e.ri,e.wpT=0;else if((e.wpT+=n)>2&&(e.ri++,e.wpT=0,e.wpBest=null,e.ri>=i.length))return[t.x,t.z];for(;e.ri<i.length-1;){let[t,n]=i[e.ri],[r,s]=i[e.ri+1],c=Math.hypot(t-e.x,n-e.z),l=Math.hypot(r-e.x,s-e.z),u=(t-e.x)*a+(n-e.z)*o<0;if(c<7||u&&l<c+30)e.ri++;else break}let[l,u]=i[i.length-1];return e.ri>=i.length-1&&Math.hypot(l-e.x,u-e.z)<12?[t.x,t.z]:i[Math.min(e.ri,i.length-1)]}driveMoto(e,t,n,r){let i=Math.hypot(n.x-e.x,n.z-e.z);if(e.leaving&&(e.leaveT=(e.leaveT||0)+t,e.leaveT>8||i>250)){e.dead=!0;return}let a=n.x,o=n.z,s=!e.leaving&&i<150&&!this.collision.raycast(e.x,e.z,n.x,n.z);!s&&!e.leaving?[a,o]=this.followRoute(e,n,t,e.yaw):e.leaving&&(a=e.x+(e.x-n.x),o=e.z+(e.z-n.z));let c=a-e.x,l=o-e.z,u=Math.hypot(c,l)||1,d=this.wanted?.stars||1,f=e.leaving?12:s?Math.max(Math.abs(r)*.9+1,Math.min(20,Math.sqrt(14*Math.max(0,i-2.5)))):19+d*1.2;d>=4&&!e.leaving&&i<26&&s&&(e.fcool=(e.fcool??1)-t,e.fcool<=0&&(e.fcool=1.4+Math.random()*.8,this.shots.push({x:e.x,z:e.z})));let p=Math.atan2(c/u,l/u)-e.yaw;p=Math.atan2(Math.sin(p),Math.cos(p));let m=Math.abs(p)>.5?Math.max(3,f*Math.max(.15,Math.cos(Math.abs(p)))):f;e.speed+=Math.max(-9*t,Math.min(5*t,m-e.speed)),e.yaw+=p*Math.min(1,t*5);let h={x:e.x+Math.sin(e.yaw)*e.speed*t,z:e.z+Math.cos(e.yaw)*e.speed*t};this.collision.resolveCircle(h,.5,{x:0,z:0})&&(e.speed*=.9),e.x=h.x,e.z=h.z,e.tx=Math.sin(e.yaw),e.tz=Math.cos(e.yaw)}nearestCai(e,t){let n=null,r=1/0;for(let i of this.cais){let a=Math.hypot(i.x-e,i.z-t);a<r&&(r=a,n=i)}return n}caiAt(e){for(let t of this.cais)if(Math.hypot(t.front.x-e.x,t.front.z-e.z)<4.5)return t;return null}},iu={E:{name:`Don Efraín`,who:`tendero de La Candelaria`,kind:`m_worker`,color:`#f5a623`,at:[4.5972,-74.0728]},M:{name:`La Mona`,who:`la que mueve la Zona G`,kind:`w_formal`,color:`#ff6fae`,at:[4.6563,-74.0566]},D:{name:`El Doctor`,who:`político de Usaquén`,kind:`m_suit`,color:`#7ed957`,at:[4.6953,-74.0312]},S:{name:`Sargento Rincón`,who:`CAI del Parque de la 93`,kind:`police`,color:`#3fa0ff`,at:[4.6765,-74.0482]}},au={parkway:[4.6318,-74.0747],sanVictorino:[4.604,-74.079],septima:[4.6545,-74.0585],colpatria:[4.6106,-74.0707],independencia:[4.6121,-74.0683],unicentro:[4.7019,-74.0425],garaje:[4.6078,-74.0738],testigo:[4.63,-74.0755],contador:[4.6066,-74.0712],santaBarbara:[4.6965,-74.0336],bolivar:[4.5981,-74.0759]},ou=class{constructor(e,t,n,r,i={}){this.camp=e,this.a=e.chars.create(t),e.scene.add(this.a.root),Object.assign(this,{x:n,z:r,yaw:i.yaw||0,hp:i.hp??100,alive:!0,state:i.state||`idle`,legal:!!i.legal,robbable:!!i.robbable,fighter:!!i.fighter,name:i.name||``}),this.speed=0,this.cool=1,this.onHit=i.onHit,this.onRob=i.onRob,this.onDie=i.onDie}hit(e,t,n){if(this.alive){if(this.hp-=e,this.hp<=0){this.die();return}this.a.play(`hit`),this.threat={x:n.x,z:n.z},this.onHit?.(this,e)!==!1&&(this.state=this.fighter&&this.hp>45?`fight`:`flee`,this.t=0)}}rob(e){this.onRob?.(this,e)}die(){this.alive=!1,this.state=`dead`,this.a.die(),this.onDie?.(this)}remove(){this.camp.scene.remove(this.a.root),this.alive=!1}update(e,t,n){this.t=(this.t||0)+e,this.cool-=e;let r=t.x-this.x,i=t.z-this.z,a=Math.hypot(r,i)||1,o=0,s=0,c=0;if(this.state===`fight`)!n||this.hp<45?this.state=`flee`:a>1.2?(o=3.7,s=r/a,c=i/a):this.cool<=0&&!this.a.busy&&(this.cool=1.05,this.a.play(Math.random()<.5?`punchR`:`punchL`),setTimeout(()=>{this.alive&&Math.hypot(t.x-this.x,t.z-this.z)<1.8&&(this.camp.sfx.punch(),this.camp.life.damage(7+Math.random()*5,`golpes`))},250)),this.yaw=Math.atan2(r,i);else if(this.state===`flee`){let e=this.threat||t,n=this.x-e.x,r=this.z-e.z,i=Math.hypot(n,r)||1;o=this.fleeSpeed||4.6,s=n/i,c=r/i,this.threat={x:t.x,z:t.z}}else if(this.state===`walk`&&this.to){let e=this.to.x-this.x,t=this.to.z-this.z,n=Math.hypot(e,t);n<1?this.state=`idle`:(o=this.walkSpeed||1.4,s=e/n,c=t/n)}else this.state===`idle`&&a<12&&(this.yaw=Math.atan2(r,i));if(o){let t={x:this.x+s*o*e,z:this.z+c*o*e};this.camp.collision.resolveCircle(t,.33,{x:0,z:0}),this.x=t.x,this.z=t.z,this.state!==`fight`&&(this.yaw=Math.atan2(s,c))}let l=this.a.root;l.position.set(this.x,this.camp.terrain.heightAt(this.x,this.z)+.26,this.z),l.rotation.y=this.yaw,this.state===`dead`?this.a.update(e):this.a.setSpeed(o,e)}},su=class{constructor(e){Object.assign(this,e),this.done=new Set,this.active=null,this.npcs=[],this.load(),this.givers=Object.entries(iu).map(([e,t])=>{let[n,r]=this.project(t.at),i=this.roadIndex.nearest(n,r,120,e=>e.r>=2),a=n,o=r,s=0;if(i){let e=n-i.x,t=r-i.z,c=Math.hypot(e,t)||1,l=i.road.w/2+2.2;a=i.x+e/c*l,o=i.z+t/c*l,s=Math.atan2(-e,-t),this.collision.raycast(i.x,i.z,a,o)&&(a=i.x+e/c*(i.road.w/2+.8),o=i.z+t/c*(i.road.w/2+.8))}return{letter:e,...t,x:a,z:o,yaw:s,a:null}});let t=this.givers.find(e=>e.letter===`S`),n=this.police.nearestCai(t.x,t.z);n&&(t.x=n.front.x+Math.cos(n.front.yaw)*6,t.z=n.front.z-Math.sin(n.front.yaw)*6,t.yaw=n.front.yaw),this.buildMarkers(),this.buildHud(),this.missions=this.defineMissions()}project([e,t]){let n=this.map.meta;return[(t-n.lon0)*n.mx,-(e-n.lat0)*n.mz]}road(e,t=2){let[n,r]=e.x==null?this.project(au[e]||e):[e.x,e.z],i=this.roadIndex.nearest(n,r,250,e=>e.r>=t)||this.roadIndex.nearest(n,r,400);return i?{x:i.x,z:i.z,heading:i.heading,road:i.road}:{x:n,z:r,heading:0}}sidewalk(e){let t=this.road(e),n=t.road?t.road.w/2+2:3,r=t.x+Math.cos(t.heading)*n,i=t.z-Math.sin(t.heading)*n;return this.collision.raycast(t.x,t.z,r,i)?{x:t.x,z:t.z}:{x:r,z:i}}P(){return this.api.playerPos()}dist(e){let t=this.P();return Math.hypot(e.x-t.x,e.z-t.z)}npc(e,t,n,r){let i=new ou(this,e,t,n,r);return this.npcs.push(i),i}extras(){return this.npcs.filter(e=>e.alive)}load(){try{let e=JSON.parse(localStorage.getItem(`gta-bogota-campana`)||`null`);e&&(this.done=new Set(e.done))}catch{}}save(){try{localStorage.setItem(`gta-bogota-campana`,JSON.stringify({done:[...this.done]}))}catch{}}reset(){this.active&&this.cleanup(),this.done=new Set,this.save()}buildHud(){let e=document.createElement(`div`);e.id=`objective`,e.innerHTML=`<div class="t"></div><div class="c"></div>`,document.body.appendChild(e),this.objEl=e;let t=document.createElement(`div`);t.id=`bigmsg`,document.body.appendChild(t),this.bigEl=t}setObjective(e){this.objEl.querySelector(`.t`).innerHTML=e||``,this.objEl.classList.toggle(`show`,!!e)}bigMessage(e,t,n=`#f5c518`){let r=n===`#ff5a4f`?`red`:/CUMPLIDA/.test(e)?`gold`:`white`;kl.get().show(e,t||``,{kind:r,hold:r===`white`?2.6:3.6})}buildMarkers(){let e=new vt(1,1,60,24,1,!0);e.translate(0,30,0),this.beam=new U(e,new I({color:`#ffd23f`,transparent:!0,opacity:.22,depthWrite:!1,side:2})),this.beam.visible=!1,this.scene.add(this.beam),this.arrow=new U(new ye(.45,.9,4),new I({color:`#ffd23f`})),this.arrow.rotation.x=Math.PI,this.arrow.visible=!1,this.scene.add(this.arrow);let t=new E(1.1,.08,8,32);t.rotateX(Math.PI/2);for(let e of this.givers)e.ring=new U(t,new I({color:e.color})),e.ring.visible=!1,this.scene.add(e.ring)}markers(){let e=[];for(let t of this.givers){let n=this.available(t.letter);(n.length||this.active?.giver===t.letter)&&e.push({type:`giver`,x:t.x,z:t.z,letter:t.letter,color:t.color,big:!0,label:`${t.name} (${n.length?n[0].title:`en curso`})`})}let t=this.active&&this.target;return t&&e.push({type:`target`,x:t.x,z:t.z,color:`#ffd23f`,always:!0,big:!0,label:`Objetivo`}),e}available(e){return this.missions.filter(t=>t.giver===e&&(t.repeat||!this.done.has(t.id))&&(t.requires||[]).every(e=>this.done.has(e))&&!(t.repeat&&t.cooldownUntil>performance.now())).slice(0,1)}nearestGiver(e){for(let t of this.givers)if(Math.hypot(t.x-e.x,t.z-e.z)<3)return t;return null}promptFor(e){if(this.active)return this.active.giver===e.letter?`<b>E</b> hablar con ${e.name} (misión en curso)`:`<b>E</b> ${e.name}: termina primero la misión en curso`;let t=this.available(e.letter)[0];return t?`<b>E</b> hablar con ${e.name} · misión «${t.title}»`:`${e.name}: «Por ahora nada, mijo. Vuelva después»`}talk(e){let t=this.economy;if(this.active){t.openDialog(e.name,`Estás en la misión «${this.active.title}». ¿La abandonas?`,[{label:`Seguir con la misión`,action:()=>t.closeDialog()},{label:`Abandonar la misión`,action:()=>{t.closeDialog(),this.fail(`La abandonaste`)}}]);return}let n=this.available(e.letter)[0];if(!n){t.openDialog(e.name,`«Por ahora no tengo nada para usted. Pase más tarde.»`,[]);return}t.openDialog(`${e.name} — «${n.title}»`,`${n.intro}<br><br><b>Pago: ${Fl(n.reward)}</b>`,[{label:`Aceptar la misión`,action:()=>{t.closeDialog(),this.start(n)}},{label:`Ahora no`,action:()=>t.closeDialog()}])}start(e){let t={...e,t:0,step:0,deadline:null,data:{}};this.active=t,t.steps=e.build.call(this,t),this.bigMessage(e.title,`${iu[e.giver].name}`),this.enterStep()}enterStep(){let e=this.active,t=e.steps[e.step];this.target=null,t.enter?.call(this,e),this.setObjective(typeof t.text==`function`?t.text.call(this,e):t.text)}timeLimit(e){this.active.deadline=this.active.t+e}fail(e){this.active&&(this.cleanup(),this.bigMessage(`MISIÓN FALLIDA`,e,`#ff5a4f`),this.sfx.thud())}complete(){let e=this.active;this.economy.money+=e.reward,this.economy.renderHud(),this.economy.save(),e.repeat?this.missions.find(t=>t.id===e.id).cooldownUntil=performance.now()+12e4:this.done.add(e.id),this.save(),this.cleanup(),this.bigMessage(`¡MISIÓN CUMPLIDA!`,`+${Fl(e.reward)}${e.id===`D4`?` · ¡Terminaste la campaña!`:``}`),e.id===`D4`&&setTimeout(()=>this.economy.openDialog(`Fin de la campaña`,`«Usted ya es leyenda en esta ciudad, mijo.» Terminaste todas las misiones. Puedes seguir jugando libremente: con $3.000.000 en el bolsillo puedes reclamar en cualquier CAI la insignia «Gente de bien».`,[]),2500)}cleanup(){let e=this.active;e?.onCleanup?.call(this,e);for(let e of this.npcs)e.remove();this.npcs=[];for(let e of this.traffic.agents)e.mission&&(e.dead=!0);this.active=null,this.target=null,this.setObjective(``),this.beam.visible=this.arrow.visible=!1}update(e){let t=this.P(),n=this.api.onFoot();for(let n of this.givers){let r=Math.hypot(n.x-t.x,n.z-t.z);!n.a&&r<200?(n.a=this.chars.create(n.kind),n.a.root.position.set(n.x,this.terrain.heightAt(n.x,n.z)+.26,n.z),n.a.root.rotation.y=n.yaw,this.scene.add(n.a.root)):n.a&&r>280&&(this.scene.remove(n.a.root),n.a=null),n.a&&r<120&&n.a.setSpeed(0,e);let i=r<150&&(this.available(n.letter).length>0||this.active?.giver===n.letter);n.ring.visible=i,i&&n.ring.position.set(n.x,this.terrain.heightAt(n.x,n.z)+.3,n.z)}for(let r of this.npcs)r.update(e,t,n);let r=this.active;if(!r)return;if(r.t+=e,r.deadline!=null){let e=r.deadline-r.t;if(this.objEl.querySelector(`.c`).textContent=e>0?`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`:`0:00`,e<=0){this.fail(`Se acabó el tiempo`);return}}else this.objEl.querySelector(`.c`).textContent=``;let i=r.steps[r.step].update.call(this,e,r);if(i&&i.fail){this.fail(i.fail);return}if(i===!0){r.step++,r.step>=r.steps.length?this.complete():this.enterStep();return}let a=this.target;if(this.beam.visible=!!a&&!a.obj,this.arrow.visible=!!a&&!!a.obj,a){if(a.obj){let t=a.obj;this.arrow.position.set(t.x,this.terrain.heightAt(t.x,t.z)+(a.h||2.6)+Math.sin(r.t*4)*.15,t.z),this.arrow.rotation.y+=e*2,a.x=t.x,a.z=t.z}else this.beam.position.set(a.x,this.terrain.heightAt(a.x,a.z)+(a.y||0),a.z),this.beam.scale.set(a.r||4,1,a.r||4)}}goTo(e,t,{r:n=8,stop:r=!1,foot:i=!1,vehicle:a=!1,check:o}={}){return{text:e,enter(){let e=typeof t==`function`?t.call(this):t;this.target={x:e.x,z:e.z,r:Math.min(n,8)}},update(){let e=this.P();if(Math.hypot(e.x-this.target.x,e.z-this.target.z)>n||i&&!this.api.onFoot()||a&&this.api.onFoot()||r&&!this.api.onFoot()&&Math.abs(this.api.vehicle().phys.speed)>3)return;let t=o?.call(this);if(t&&t.fail)return t;if(t!==!1)return!0}}}backTo(e,t){let n=this.givers.find(t=>t.letter===e);return this.goTo(t||`Vuelve donde ${n.name}`,()=>({x:n.x,z:n.z}),{r:4})}fleeingMoto(e,t,n,r=`#1f1f24`){let i={kind:`moto`,color:r,chase:!0,mission:!0,x:e,z:t,yaw:n,tx:Math.sin(n),tz:Math.cos(n),speed:8,e:0,d:0,dir:1,lane:0,mul:1,stunned:0,next:null};return this.traffic.agents.push(i),i}driveAway(e,t,n){if(e.routeT=(e.routeT||0)-t,!e.route||e.routeT<=0||e.ri>=e.route.length-1){let t=Math.atan2(e.x-n.x,e.z-n.z)+(Math.random()-.5);e.route=this.police.route(e.x,e.z,e.x+Math.sin(t)*1200,e.z+Math.cos(t)*1200),e.ri=0,e.routeT=6}let r=e.x+Math.sin(e.yaw)*10,i=e.z+Math.cos(e.yaw)*10;if(e.route){for(;e.ri<e.route.length-1&&Math.hypot(e.route[e.ri][0]-e.x,e.route[e.ri][1]-e.z)<6;)e.ri++;[r,i]=e.route[e.ri]}let a=r-e.x,o=i-e.z,s=Math.hypot(a,o)||1,c=Math.hypot(e.x-n.x,e.z-n.z),l=c<40?19:c>150?11:16;e.speed+=Math.max(-8*t,Math.min(4*t,l-e.speed));let u=Math.atan2(a/s,o/s)-e.yaw;u=Math.atan2(Math.sin(u),Math.cos(u)),e.yaw+=u*Math.min(1,t*4);let d={x:e.x+Math.sin(e.yaw)*e.speed*t,z:e.z+Math.cos(e.yaw)*e.speed*t};this.collision.resolveCircle(d,.5,{x:0,z:0})&&(e.speed*=.85),e.x=d.x,e.z=d.z,e.tx=Math.sin(e.yaw),e.tz=Math.cos(e.yaw)}defineMissions(){return[{id:`E1`,giver:`E`,title:`El domicilio`,reward:6e4,intro:`«Mijo, hágame un favor: llévele este mercado a doña Cecilia, que vive por el Park Way, en Teusaquillo. Use mi moto, la dejé parqueada aquí afuera. Tiene cinco minutos, que se le daña la leche.»`,build(e){let t=this.givers.find(e=>e.letter===`E`),n=this.road({x:t.x,z:t.z},1);return e.data.moto=this.api.spawnVehicle(`moto`,`#c8102e`,n.x,n.z,n.heading),[{text:`Súbete a la moto de Don Efraín`,enter(){this.target={obj:e.data.moto.phys.pos,h:2}},update(){return this.api.vehicle()===e.data.moto}},{...this.goTo(`Lleva el mercado donde doña Cecilia (Park Way)`,this.road(`parkway`),{r:10,stop:!0,vehicle:!0}),enter(){let t=this.road(`parkway`);this.target={x:t.x,z:t.z,r:8},e.deadline??this.timeLimit(300)}}]}},{id:`E2`,giver:`E`,title:`La vacuna`,reward:15e4,requires:[`E1`],intro:`«Unos manes me están cobrando "vacuna" todas las semanas. El cobrador anda por San Victorino. Vaya, "convénzalo" y tráigame los $120.000 que me sacó. Cuidado con la Policía: si lo ven pegándole, el problema es suyo.»`,build(e){let t=this.sidewalk(`sanVictorino`);return[this.goTo(`Ve a San Victorino a buscar al cobrador`,this.road(`sanVictorino`),{r:45}),{text:`Dale una lección al cobrador (puños: clic o X)`,enter(){e.data.cob=this.npc(`m_punk`,t.x,t.z,{hp:170,fighter:!0,name:`El cobrador`,onHit:t=>{if(t.hp<50)return t.state=`flee`,t.fleeSpeed=2,e.data.won=!0,!1},onDie:()=>{e.data.won=!0}}),this.target={obj:e.data.cob}},update(){if(e.data.won)return this.flash(`«¡Ya, ya! Tome su plata…» Recuperaste el sobre`),!0}},this.backTo(`E`,`Devuélvele la plata a Don Efraín`)]}},{id:`M1`,giver:`M`,title:`El raponero`,reward:18e4,intro:`«¡Parce, un raponero en moto me arrancó el bolso y se fue por la Séptima! Consiga un carro, alcáncelo y túmbelo de la moto. Si se le va muy lejos, perdimos.»`,build(e){return[{text:`Alcanza al raponero y túmbalo de la moto (chócalo)`,enter(){let t=this.P(),n=null;for(let e of[70,110,160])for(let r=0;r<16&&!n;r++){let i=r/16*Math.PI*2,a=this.roadIndex.nearest(t.x+Math.sin(i)*e,t.z+Math.cos(i)*e,45,e=>e.r>=2);a&&Math.hypot(a.x-t.x,a.z-t.z)>45&&(n=a)}n??=this.road(`septima`,3);let r=Math.atan2(n.x-t.x,n.z-t.z);e.data.moto=this.fleeingMoto(n.x,n.z,r),this.target={obj:e.data.moto,h:2.4}},update(t){let n=e.data.moto,r=this.P();if(n.dead||!this.traffic.agents.includes(n)||Math.hypot(n.x-r.x,n.z-r.z)>420)return{fail:`El raponero se escapó`};if(n.loose)return n.chase=!1,e.data.bag={x:n.x+1.5,z:n.z},this.flash(`¡Lo tumbaste! Recoge el bolso`),!0;this.driveAway(n,t,r)}},{text:`Recoge el bolso de La Mona (a pie)`,enter(){let t=new U(new F(.4,.3,.2),new H({color:`#b0126f`}));t.position.set(e.data.bag.x,this.terrain.heightAt(e.data.bag.x,e.data.bag.z)+.4,e.data.bag.z),this.scene.add(t),e.data.bagMesh=t,e.onCleanup=()=>this.scene.remove(t),this.target={x:e.data.bag.x,z:e.data.bag.z,r:1.5}},update(){if(this.api.onFoot()&&this.dist(e.data.bag)<1.6)return this.scene.remove(e.data.bagMesh),!0}},this.backTo(`M`,`Llévale el bolso a La Mona (Zona G)`)]}},{id:`M2`,giver:`M`,title:`Vista desde arriba`,reward:25e4,requires:[`M1`],intro:`«Un cliente quiere fotos desde la Torre Colpatria. Suba a la azotea, coja el paracaídas que hay arriba, tírese y aterrice en el Parque de la Independencia. Sin paracaídas no, ¿oyó?»`,build(e){let[t,n]=this.project(au.colpatria),r=this.roofAccess.list.reduce((e,r)=>!e||Math.hypot(r.cx-t,r.cz-n)<Math.hypot(e.cx-t,e.cz-n)?r:e,null),[i,a]=this.project(au.independencia),o=this.walker;return[{text:`Ve a la Torre Colpatria y sube en el ascensor (E)`,enter(){this.target={x:r.access.door.x,z:r.access.door.z,r:2}},update(){return o.roof===r}},{text:`Toma el paracaídas de la azotea (E)`,enter(){this.target={x:r.access.chute.x,z:r.access.chute.z,r:1.2,y:r.top}},update(){return o.roof!==r&&!o.airborne?{fail:`Te bajaste de la torre`}:o.hasChute}},{text:`Salta desde el borde (Espacio), abre el paracaídas (Espacio) y aterriza en el Parque de la Independencia`,enter(){this.target={x:i,z:a,r:8},e.data.jumped=!1},update(){if(o.airborne&&o.pos.y<r.top-5&&(e.data.jumped=!0),e.data.jumped&&!o.airborne)return Math.hypot(o.pos.x-i,o.pos.z-a)<60?(this.flash(`¡Aterrizaje perfecto! Buenas fotos`),!0):{fail:`Aterrizaste lejos del parque`}}}]}},{id:`D1`,giver:`D`,title:`Carro prestado`,reward:3e5,intro:`«Necesito la camioneta de un contradictor mío. Está parqueada en Unicentro. Tráigamela al garaje del Centro, calle 19, sin muchos rayones: si llega hecha chatarra no le pago.»`,build(e){let t=this.road(`unicentro`,1);return e.data.suv=this.api.spawnVehicle(`suv-luxury`,`#16181c`,t.x,t.z,t.heading),[{text:`Roba la camioneta negra en Unicentro`,enter(){this.target={obj:e.data.suv.phys.pos,h:3}},update(){if(e.data.suv.phys.wrecked)return{fail:`Destruiste la camioneta`};if(this.api.vehicle()===e.data.suv)return this.api.report(`hurto`),!0}},{...this.goTo(`Llévala al garaje del Doctor en el Centro (sin dañarla mucho)`,this.road(`garaje`),{r:9,stop:!0,vehicle:!0,check(){return this.api.vehicle()===e.data.suv?e.data.suv.phys.health<600?{fail:`La camioneta llegó muy golpeada`}:!0:!1}}),enter(){let e=this.road(`garaje`);this.target={x:e.x,z:e.z,r:8},this.timeLimit(480)}}]}},{id:`D2`,giver:`D`,title:`El testigo`,reward:25e4,requires:[`D1`],intro:`«Hay un sapo que tiene en el celular un video mío. Anda por el Park Way. Quítele el celular (tecla B, robar) y me lo trae. Si se le vuela, alcáncelo.»`,build(e){let t=this.sidewalk(`testigo`);return[this.goTo(`Busca al testigo en el Park Way`,this.road(`testigo`),{r:40}),{text:`Quítale el celular al testigo (acércate y presiona B)`,enter(){let n=this.npc(`m_casual`,t.x,t.z,{hp:90,name:`El testigo`,robbable:!0,onRob:(t,n)=>{n.weapon===`pistol`&&n.pistol&&n.ammo>0||Math.random()<.5||e.data.tries>0?(e.data.phone=!0,this.flash(`Le quitaste el celular`),t.state=`flee`,t.threat=this.P()):(e.data.tries=1,this.flash(`¡Se le voló! Alcánzalo y vuelve a intentarlo`),t.state=`flee`,t.fleeSpeed=4.8,t.threat=this.P())},onDie:()=>{e.data.dead=!0}});n.state=`walk`,n.to={x:t.x+40,z:t.z+10},this.target={obj:n},e.data.t=n},update(){if(e.data.phone)return!0;if(e.data.dead)return this.flash(`Recogiste el celular del cuerpo`),!0;if(this.dist(e.data.t)>300)return{fail:`El testigo se escapó`}}},this.backTo(`D`,`Llévale el celular al Doctor (Usaquén)`)]}},{id:`D3`,giver:`D`,title:`Fuga`,reward:4e5,requires:[`D2`],intro:`«Mi contador está escondido en la calle 19 y la Fiscalía lo busca. Recójalo en un carro y tráigamelo a Santa Bárbara. Ojo, que la Policía ya está pendiente: piérdala antes de llegar.»`,build(e){let t=this.road(`contador`),n=this.road(`santaBarbara`);return[{text:`Consigue un carro (no moto)`,update(){let e=this.api.vehicle();return e&&!e.phys.isMoto}},{...this.goTo(`Recoge al contador en la calle 19`,t,{r:12,stop:!0,vehicle:!0}),enter(){this.target={x:t.x,z:t.z,r:8}}},{text:`¡Te vieron! Pierde a la Policía`,enter(){e.data.car=this.api.vehicle(),this.police.force(`encubrimiento`),this.flash(`El contador se subió al carro`)},update(){if(!e.data.car||e.data.car.phys.wrecked)return{fail:`El contador no sobrevivió`};if(!this.police.wanted)return!0}},{...this.goTo(`Lleva al contador a Santa Bárbara (Usaquén)`,n,{r:12,stop:!0,vehicle:!0,check(){return!this.police.wanted&&this.api.vehicle()===e.data.car}}),enter(){this.target={x:n.x,z:n.z,r:8}}}]}},{id:`D4`,giver:`D`,title:`El último favor`,reward:1e6,requires:[`D3`,`E2`,`M2`],intro:`«El último, se lo prometo. Lleve este maletín al Capitolio, en la Plaza de Bolívar, antes de que se acabe la sesión: tiene 10 minutos. La Policía lo va a estar esperando.»`,build(e){let t=this.road(`bolivar`,1);return[{...this.goTo(`Lleva el maletín al Capitolio (Plaza de Bolívar)`,t,{r:40}),enter(){this.target={x:t.x,z:t.z,r:8},this.timeLimit(600),this.police.force(`encubrimiento`)}}]}},{id:`S1`,giver:`S`,title:`Ronda`,reward:8e4,repeat:!0,intro:`«Hay reportes de raponeros por la zona. Atrape a uno y tómbelo a golpes. Tranquilo, está colaborando con la Policía: a ese no le cuenta como delito.»`,build(e){return[{text:`Atrapa al raponero y derríbalo`,enter(){let t=this.P(),n=this.roadIndex.nearest(t.x+70,t.z+50,120,e=>e.r>=2)||{x:t.x+30,z:t.z};e.data.th=this.npc(`m_punk`,n.x+3,n.z,{hp:60,legal:!0,name:`Raponero`,onDie:()=>{e.data.down=!0},onHit:t=>{if(t.hp<25)return e.data.down=!0,t.die(),!1}}),e.data.th.state=`flee`,e.data.th.fleeSpeed=4.9,this.target={obj:e.data.th}},update(){if(e.data.down)return this.flash(`¡Raponero neutralizado!`),!0;if(this.dist(e.data.th)>260)return{fail:`El raponero se escapó`}}}]}}]}},cu=35,lu=40;function uu(e,t,n){let r=!1;for(let i=0,a=n.length-2;i<n.length;a=i,i+=2){let o=n[i],s=n[i+1],c=n[a],l=n[a+1];s>t!=l>t&&e<(c-o)*(t-s)/(l-s)+o&&(r=!r)}return r}function du(e){let t=0;for(let n=0,r=e.length-2;n<e.length;r=n,n+=2)t+=e[r]*e[n+1]-e[n]*e[r+1];return Math.abs(t/2)}function fu(e,t,n){let r=null;for(let i=0,a=n.length-2;i<n.length;a=i,i+=2){let o=n[a],s=n[a+1],c=n[i],l=n[i+1],u=c-o,d=l-s,f=u*u+d*d||1,p=Math.max(0,Math.min(1,((e-o)*u+(t-s)*d)/f)),m=o+u*p,h=s+d*p,g=Math.hypot(e-m,t-h);(!r||g<r.d)&&(r={d:g,x:m,z:h,dx:u,dz:d})}return r}var pu=class{constructor(e){this.items=[];let t=(e,t,n,r={})=>{let i=1/0,a=-1/0,o=1/0,s=-1/0,c=0,l=0,u=e.length/2;for(let t=0;t<e.length;t+=2)i=Math.min(i,e[t]),a=Math.max(a,e[t]),o=Math.min(o,e[t+1]),s=Math.max(s,e[t+1]),c+=e[t],l+=e[t+1];this.items.push({p:e,top:t,base:n,minX:i,maxX:a,minZ:o,maxZ:s,cx:c/u,cz:l/u,...r})};for(let n of e.buildings)n.top!=null&&t(n.p,n.top,n.base);for(let n of e.landmarks)n.top!=null&&t(n.p,n.top,n.base,{name:n.n});this.grid=new Map,this.items.forEach((e,t)=>{for(let n=Math.floor(e.minX/lu);n<=Math.floor(e.maxX/lu);n++)for(let r=Math.floor(e.minZ/lu);r<=Math.floor(e.maxZ/lu);r++){let e=n*131071+r,i=this.grid.get(e);i||this.grid.set(e,i=[]),i.push(t)}})}cellItems(e,t){return this.grid.get(Math.floor(e/lu)*131071+Math.floor(t/lu))}roofAt(e,t){let n=this.cellItems(e,t);if(!n)return null;let r=null;for(let i of n){let n=this.items[i];e<n.minX||e>n.maxX||t<n.minZ||t>n.maxZ||(!r||n.top>r.top)&&uu(e,t,n.p)&&(r=n)}return r}resolveWalls(e,t,n){let r=new Set;for(let[i,a]of[[0,0],[t,0],[-t,0],[0,t],[0,-t]]){let o=this.cellItems(e.x+i,e.z+a);if(o)for(let i of o){if(r.has(i))continue;r.add(i);let a=this.items[i];if(a.top<=n+.3||e.x<a.minX-t||e.x>a.maxX+t||e.z<a.minZ-t||e.z>a.maxZ+t)continue;let o=uu(e.x,e.z,a.p),s=fu(e.x,e.z,a.p);if(!o&&s.d>=t)continue;let c=e.x-s.x,l=e.z-s.z,u=Math.hypot(c,l);if(u>1e-4)c/=u,l/=u;else{c=s.dz,l=-s.dx;let e=Math.hypot(c,l)||1;c/=e,l/=e}o&&(c=-c,l=-l),e.x=s.x+c*t,e.z=s.z+l*t}}}},mu=class{constructor(e,t,n,r){this.scene=e,this.hf=r,this.roofs=t,this.list=[];for(let e of t.items){let i=e.top-e.base;if(i<cu||du(e.p)<120)continue;let a=null,o=e.p.length/2;for(let t=0;t<o;t++){let r=(t+1)%o,i=e.p[t*2],s=e.p[t*2+1],c=e.p[r*2],l=e.p[r*2+1],u=Math.hypot(c-i,l-s);if(u<3)continue;let d=(i+c)/2,f=(s+l)/2,p=n.nearest(d,f,80,e=>e.r>=1),m=p?p.dist:999;if(!a||m<a.d){let t=-(l-s)/u,n=(c-i)/u;(d-e.cx)*t+(f-e.cz)*n<0&&(t=-t,n=-n),a={d:m,x:d+t*1.4,z:f+n*1.4,yaw:Math.atan2(t,n)}}}if(!a)continue;let s=(n,r)=>uu(n,r,e.p)&&t.roofAt(n,r)===e,c=null,l=null,u=[[e.cx,e.cz]];for(let t=0;t<e.p.length;t+=2)for(let n of[.25,.5])u.push([e.p[t]+(e.cx-e.p[t])*n,e.p[t+1]+(e.cz-e.p[t+1])*n]);for(let[e,t]of u)if(s(e,t)){c=e,l=t;break}if(c==null)continue;let d=null,f=null;for(let[e,t]of[[2.5,0],[-2.5,0],[0,2.5],[0,-2.5],[1.8,1.8],[-1.8,-1.8],[1.8,-1.8],[-1.8,1.8]])if(s(c+e,l+t)){d=c+e,f=l+t;break}d!=null&&(a.y=r(a.x,a.z),e.access={door:a,roof:{x:c,z:l},chute:{x:d,z:f},chuteAt:0,floors:Math.round(i/3.2)},this.list.push(e))}this.near=new Map;for(let e of this.list){let t=Math.floor(e.access.door.x/200)*1e3+Math.floor(e.access.door.z/200);this.near.has(t)||this.near.set(t,[]),this.near.get(t).push(e)}this.buildVisuals(),this.t=0,this.active=[]}around(e,t,n=220){let r=[];for(let i=Math.floor((e-n)/200);i<=Math.floor((e+n)/200);i++)for(let a=Math.floor((t-n)/200);a<=Math.floor((t+n)/200);a++){let o=this.near.get(i*1e3+a);if(o)for(let i of o)Math.hypot(i.access.door.x-e,i.access.door.z-t)<n&&r.push(i)}return r}buildVisuals(){let e=new E(.75,.07,8,28);e.rotateX(Math.PI/2);let t=new ye(.28,.5,4),n=new vt(.7,.7,2.2,20,1,!0);n.translate(0,1.1,0);let r=new I({color:`#ffd23f`}),i=new I({color:`#ffd23f`,transparent:!0,opacity:.18,depthWrite:!1,side:2}),a=()=>{let a=new N;a.add(new U(e,r));let o=new U(n,i);a.add(o);let s=new U(t,r);return s.position.y=1.6,a.add(s),a.userData.arrow=s,a.visible=!1,this.scene.add(a),a};this.doorPool=Array.from({length:10},a),this.roofPool=Array.from({length:3},a);let o=new H({color:`#c8102e`,roughness:.8}),s=new H({color:`#1b1b1b`,roughness:.9}),c=()=>{let e=new N,t=new U(new F(.42,.55,.22),o);t.position.y=.3,t.castShadow=!0;let n=new U(new F(.44,.06,.24),s);return n.position.y=.42,e.add(t,n),e.visible=!1,this.scene.add(e),e};this.bagPool=Array.from({length:3},c)}nearest(e){let t=e.pos;for(let n of this.active){let r=n.access;if(e.roof===n){if(!e.hasChute&&!e.chute&&performance.now()>r.chuteAt&&Math.hypot(t.x-r.chute.x,t.z-r.chute.z)<1.8)return{type:`chute`,it:n};if(Math.hypot(t.x-r.roof.x,t.z-r.roof.z)<1.8)return{type:`down`,it:n}}else if(!e.airborne&&!e.roof&&Math.abs(t.y-r.door.y)<3&&Math.hypot(t.x-r.door.x,t.z-r.door.z)<2)return{type:`up`,it:n}}return null}promptFor(e){return e.type===`up`?`<b>E</b> subir a la azotea en el ascensor · ${e.it.access.floors} pisos${e.it.name?` · `+e.it.name:``}`:e.type===`down`?`<b>E</b> bajar en el ascensor`:`<b>E</b> tomar el paracaídas (se abre con Espacio en el aire)`}use(e,t){let n=e.it.access;return e.type===`up`?{x:n.roof.x,z:n.roof.z,y:e.it.top+.06,heading:n.door.yaw,msg:`Azotea · ${n.floors} pisos de altura. Salta desde el borde con Espacio`}:e.type===`down`?{x:n.door.x,z:n.door.z,y:null,heading:n.door.yaw,msg:`Bajaste en el ascensor`}:(t.hasChute=!0,n.chuteAt=performance.now()+3e5,{msg:`Tienes un paracaídas: salta y presiona Espacio en el aire para abrirlo`})}update(e,t,n){this.t+=e,this._scan=(this._scan||0)-e,this._scan<=0&&(this._scan=.5,this.active=this.around(t.x,t.z,180).sort((e,n)=>Math.hypot(e.access.door.x-t.x,e.access.door.z-t.z)-Math.hypot(n.access.door.x-t.x,n.access.door.z-t.z)),n?.roof?.access&&!this.active.includes(n.roof)&&this.active.unshift(n.roof));let r=Math.sin(this.t*3)*.15;this.doorPool.forEach((e,t)=>{let n=this.active[t];if(e.visible=!!n,!n)return;let i=n.access.door;e.position.set(i.x,i.y+.1,i.z),e.userData.arrow.rotation.set(0,this.t*2,0),e.userData.arrow.position.y=1.6+r});let i=this.active.slice(0,3);this.roofPool.forEach((e,a)=>{let o=i[a],s=!!o&&(n?.roof===o||t.y>o.top-30);e.visible=s,s&&(e.position.set(o.access.roof.x,o.top+.08,o.access.roof.z),e.userData.arrow.rotation.set(Math.PI,this.t*2,0),e.userData.arrow.position.y=1.6+r)}),this.bagPool.forEach((e,r)=>{let a=i[r],o=!!a&&(n?.roof===a||t.y>a.top-30)&&performance.now()>a.access.chuteAt;e.visible=o,o&&(e.position.set(a.access.chute.x,a.top+.06,a.access.chute.z),e.rotation.y=this.t*.5)})}};function hu(){let e=new N,t=7.5,n=2.8,r=[],i=[],a=[],o=[`#fcd116`,`#003893`,`#ce1126`].map(e=>new L(e));for(let e=0;e<=15;e++){let a=(e/15-.5)*1.5,s=Math.sin(a)*t*.62,c=Math.cos(a)*1.8-1.8;for(let t of[-2.8/2,n/2]){r.push(s,c,t);let n=o[Math.floor(e/2)%3];i.push(n.r,n.g,n.b)}}for(let e=0;e<15;e++){let t=e*2,n=t+1,r=t+2,i=t+3;a.push(t,r,n,n,r,i)}let s=new ut;s.setAttribute(`position`,new v(r,3)),s.setAttribute(`color`,new v(i,3)),s.setIndex(a),s.computeVertexNormals();let c=new U(s,new H({vertexColors:!0,side:2,roughness:.7}));c.position.y=5.6,c.castShadow=!0,e.add(c);let l=[];for(let e=0;e<=15;e+=3){let r=(e/15-.5)*1.5,i=Math.sin(r)*t*.62,a=Math.cos(r)*1.8-1.8+5.6;for(let e of[-2.8/2,n/2])l.push(i,a,e,Math.sign(i)*.18,1.45,0)}let u=new ut;return u.setAttribute(`position`,new v(l,3)),e.add(new _e(u,new pe({color:`#dddddd`}))),e.visible=!1,e}function gu(){let e=new N,t=new U(new F(.36,.48,.16),new H({color:`#c8102e`,roughness:.8}));t.position.set(0,1.22,-.2),t.castShadow=!0;let n=new U(new F(.4,.05,.3),new H({color:`#1c1c1c`,roughness:.9}));return n.position.set(0,1.05,-.08),e.add(t,n),e.visible=!1,e}var _u=class e{constructor(){this.ctx=null,this.on=!1;try{this.on=localStorage.getItem(`gta-bogota-sonidos`)===`1`}catch{}let e=()=>{if(!this.ctx)try{this.ctx=new(window.AudioContext||window.webkitAudioContext),this.master=this.ctx.createGain(),this.master.gain.value=this.on?.55:0,this.master.connect(this.ctx.destination);let e=this.ctx.sampleRate;this.noise=this.ctx.createBuffer(1,e,this.ctx.sampleRate);let t=this.noise.getChannelData(0);for(let n=0;n<e;n++)t[n]=Math.random()*2-1}catch{this.ctx=null}};addEventListener(`pointerdown`,e),addEventListener(`keydown`,e);let t=()=>{this.ctx&&(document.hidden||!document.hasFocus()?this.ctx.suspend():this.ctx.resume())};document.addEventListener(`visibilitychange`,t),addEventListener(`blur`,t),addEventListener(`focus`,t)}toggle(){this.on=!this.on;try{localStorage.setItem(`gta-bogota-sonidos`,this.on?`1`:`0`)}catch{}return this.master&&this.master.gain.setTargetAtTime(this.on?.55:0,this.ctx.currentTime,.05),this.on}burst({dur:e=.2,freq:t=1200,q:n=.7,gain:r=1,type:i=`lowpass`,delay:a=0,vol:o=1}){if(!this.ctx)return;let s=this.ctx,c=s.currentTime+a,l=s.createBufferSource();l.buffer=this.noise;let u=s.createBiquadFilter();u.type=i,u.frequency.value=t,u.Q.value=n;let d=s.createGain();d.gain.setValueAtTime(r*o,c),d.gain.exponentialRampToValueAtTime(.001,c+e),l.connect(u).connect(d).connect(this.master),l.start(c,Math.random()*.5),l.stop(c+e+.05)}tone({f0:e=120,f1:t=40,dur:n=.2,gain:r=.6,type:i=`sine`,vol:a=1}){if(!this.ctx)return;let o=this.ctx,s=o.currentTime,c=o.createOscillator();c.type=i,c.frequency.setValueAtTime(e,s),c.frequency.exponentialRampToValueAtTime(Math.max(1,t),s+n);let l=o.createGain();l.gain.setValueAtTime(r*a,s),l.gain.exponentialRampToValueAtTime(.001,s+n),c.connect(l).connect(this.master),c.start(s),c.stop(s+n+.05)}static vol(e){return Math.max(.05,Math.min(1,12/Math.max(6,e)))}shot(t=0){let n=e.vol(t);this.burst({dur:.18,freq:2600,gain:1.1,vol:n}),this.tone({f0:180,f1:45,dur:.14,gain:.8,vol:n})}punch(){this.tone({f0:110,f1:50,dur:.12,gain:.9}),this.burst({dur:.06,freq:900,gain:.6})}crash(e=1){let t=Math.min(1,.3+e*.07);this.burst({dur:.35,freq:700,gain:1.2,vol:t}),this.burst({dur:.5,freq:3200,type:`bandpass`,q:2,gain:.5,delay:.02,vol:t}),this.tone({f0:90,f1:30,dur:.3,gain:.8,vol:t})}explosion(t=0){let n=e.vol(t*.5);this.burst({dur:1.6,freq:500,gain:1.4,vol:n}),this.tone({f0:70,f1:20,dur:1.2,gain:1,vol:n})}thud(){this.tone({f0:80,f1:35,dur:.25,gain:.9})}siren(e){if(this.ctx){if(e&&!this.sir){let e=this.ctx,t=e.createOscillator();t.type=`square`;let n=e.createOscillator();n.type=`square`,n.frequency.value=1.4;let r=e.createGain();r.gain.value=190,n.connect(r).connect(t.frequency),t.frequency.value=760;let i=e.createBiquadFilter();i.type=`lowpass`,i.frequency.value=1800;let a=e.createGain();a.gain.value=0,t.connect(i).connect(a).connect(this.master),t.start(),n.start(),this.sir={o:t,lfo:n,g:a}}else if(!e&&this.sir){let e=this.sir;e.g.gain.setTargetAtTime(0,this.ctx.currentTime,.2),setTimeout(()=>{e.o.stop(),e.lfo.stop()},800),this.sir=null}}}rain(e){if(this.ctx){if(e>0&&!this.rainNode){let e=this.ctx,t=e.createBufferSource();t.buffer=this.noise,t.loop=!0;let n=e.createBiquadFilter();n.type=`highpass`,n.frequency.value=900;let r=e.createBiquadFilter();r.type=`lowpass`,r.frequency.value=7e3;let i=e.createGain();i.gain.value=0,t.connect(n).connect(r).connect(i).connect(this.master),t.start(),this.rainNode={src:t,g:i}}if(this.rainNode&&(this.rainNode.g.gain.setTargetAtTime(e*.16,this.ctx.currentTime,.4),e<=0)){let e=this.rainNode;this.rainNode=null,setTimeout(()=>e.src.stop(),1500)}}}sirenLevel(e){this.sir&&this.sir.g.gain.setTargetAtTime(Math.min(.09,3/Math.max(20,e)),this.ctx.currentTime,.3)}},vu=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww; // siempre al fondo
}`,yu=`
uniform vec3 top; uniform vec3 horizon; uniform vec3 ground; uniform vec3 sunDir; uniform vec3 sunColor;
uniform float time; uniform float clouds;
varying vec3 vDir;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}
void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col = mix(horizon, top, pow(smoothstep(0.0, 0.55, h), 0.75));
  col = mix(col, ground, smoothstep(0.0, -0.08, h));
  float sd = max(dot(d, sunDir), 0.0);
  col += sunColor * (pow(sd, 900.0) * 30.0 + pow(sd, 12.0) * 0.35);
  // resplandor cálido de la bruma del horizonte hacia el lado del sol
  col += sunColor * pow(sd, 3.0) * 0.12 * (1.0 - smoothstep(0.0, 0.5, h));
  if (h > 0.0 && clouds > 0.0) {
    vec2 uv = d.xz / (h + 0.12) * 0.55 + vec2(time * 0.006, time * 0.0025);
    float n = fbm(uv * 1.6);
    float c = smoothstep(0.48, 0.78, n) * smoothstep(0.0, 0.12, h) * clouds;
    float shade = fbm(uv * 3.1 + 7.0);
    // volumen: la parte de la nube que queda del lado contrario al sol va en sombra
    float toward = fbm((uv + normalize(sunDir.xz + 0.0001) * 0.09) * 1.6);
    float lit = smoothstep(-0.12, 0.14, n - toward);
    vec3 cloudCol = mix(vec3(0.56, 0.61, 0.69), vec3(1.0, 0.985, 0.96), lit * (1.0 - shade * 0.45));
    cloudCol += sunColor * pow(sd, 6.0) * 0.4;
    col = mix(col, cloudCol, c * 0.92);
  }
  gl_FragColor = vec4(col, 1.0);
}`;function bu(e){let t={top:{value:new L(`#3f78b8`)},horizon:{value:new L(`#c6d6e2`)},ground:{value:new L(`#8e9690`)},sunDir:{value:e.clone()},sunColor:{value:new L(`#fff1d6`)},time:{value:0},clouds:{value:1}},n=new U(new d(1e3,48,24),new yt({uniforms:t,vertexShader:vu,fragmentShader:yu,side:1,depthWrite:!1,fog:!1}));return n.frustumCulled=!1,n.renderOrder=-10,{mesh:n,uniforms:t,horizon:t.horizon.value}}function xu(e,t){let n=bu(t);n.uniforms.clouds.value=.6;let r=new we;r.add(n.mesh);let i=new U(new Ze(900,32),new I({color:`#6d6a64`,side:2}));i.rotation.x=-Math.PI/2,i.position.y=-20,r.add(i);let a=new Yt(e),o=a.fromScene(r,.02,.1,3e3);return a.dispose(),o.texture}var Su={x:-3852.1,z:1733.4},Cu=225,wu=255,Tu=45,Eu=[360,600],Du=[900,1500],Ou=26,ku=14,Au={x:Su.x-9,z:Su.z},ju={x:Su.x+13,z:Su.z},Mu=(e,t)=>e+Math.random()*(t-e),Nu=class{constructor({scene:e,chars:t,terrain:n,collision:r,traffic:i,sfx:a,flash:o,hurt:s}){Object.assign(this,{scene:e,chars:t,terrain:n,collision:r,traffic:i,sfx:a,flash:o,hurt:s}),this.fx=new Dc(e,260),this.active=!1,this.T=0,this.next=Mu(...Eu),this.students=[],this.esmad=[],this.actorsOn=!1,this.proj=[],this.pool=[],this.clouds=[],this.throwT=1,this.gasT=2,this.gasLevel=0,this.gasHurtT=0,this.warned=!1,this.tank=null,this.cleanT=0,this.overlay=document.createElement(`div`),Object.assign(this.overlay.style,{position:`fixed`,inset:`0`,pointerEvents:`none`,opacity:`0`,transition:`opacity .25s`,zIndex:`4`,background:`radial-gradient(ellipse at center, rgba(235,240,225,0.35) 20%, rgba(225,232,215,0.85) 100%)`}),document.body.appendChild(this.overlay)}get running(){return this.active}marker(){return this.active?{type:`riot`,x:Su.x,z:Su.z,always:!0}:null}start(){if(!this.active){this.active=!0,this.T=0,this.throwT=1,this.gasT=3,this.flash(`🚨 Disturbios en la Universidad Nacional (Carrera 30 con Calle 45): avenida bloqueada`),this.syncBlock();for(let e of this.traffic.agents)!e.chase&&!e.loose&&Math.hypot(e.x-Su.x,e.z-Su.z)<49&&(e.dead=!0,this.traffic.releaseClaim?.(e))}}end(){this.active=!1,this.T=0,this.next=Mu(...Du),this.cleanT=12,this.syncBlock(),this.flash(`La tanqueta del ESMAD disolvió los disturbios · la avenida se abrió`)}syncBlock(){this.traffic.blockers=this.active?[{x:Su.x,z:Su.z,r:Tu}]:[]}hf(e,t){return this.terrain.heightAt(e,t)}place(e,t,n,r){let i={x:t,z:n};this.collision.resolveCircle(i,.35,{x:0,z:0}),e.x=i.x,e.z=i.z,e.yaw=r}spawnActors(){this.actorsOn=!0;let e=this.T>wu,t=e?6:Ou;for(let n=0;n<t;n++){let t=this.chars.create(tc[Math.floor(Math.random()*tc.length)]);t.mixer.update(Math.random()*3);let n={a:t,x:0,z:0,yaw:Math.PI/2,tx:0,tz:0,wait:Math.random()*2,state:e?`flee`:`riot`,fleeT:0,v:0};this.place(n,Au.x+Mu(-5,4),Au.z+Mu(-13,13),Math.PI/2),n.tx=n.x,n.tz=n.z,this.scene.add(t.root),this.students.push(n)}if(!e||this.T<300)for(let e=0;e<ku;e++){let t=this.chars.create(`police`);t.mixer.update(Math.random()*3);let n=new U(new F(.08,1.15,.7),new H({color:`#9fc4d6`,transparent:!0,opacity:.45,roughness:.1}));n.position.set(.18,1,.65),n.rotation.y=Math.PI/2,t.root.add(n);let r={a:t,x:0,z:0,yaw:-Math.PI/2,fcool:Math.random()*3};this.place(r,ju.x+Mu(-.8,.8),ju.z+(e-13/2)*1.8,-Math.PI/2),r.hx=r.x,r.hz=r.z,this.scene.add(t.root),this.esmad.push(r)}}despawnActors(){for(let e of[...this.students,...this.esmad])this.scene.remove(e.a.root);this.students=[],this.esmad=[],this.tank&&=(this.scene.remove(this.tank.g),null),this.actorsOn=!1}shoot(e,t,n,r){let i=this.pool.pop();i||(i=new U(new d(.1,8,6),new H({roughness:.6})),i.castShadow=!1),i.scale.set(1,e===`gas`?2.2:1,1),i.material.color.set(e===`gas`?`#4a5560`:`#d6bd8c`),i.position.set(t.x,t.y,t.z),this.scene.add(i),this.proj.push({m:i,kind:e,from:t,to:n,t:0,dur:r,trail:0})}land(e){let{x:t,z:n}=e.to,r=this.hf(t,n),i=Math.hypot(this.playerP.x-t,this.playerP.z-n);if(e.kind===`gas`)this.clouds.push({x:t,z:n,t:0,life:32,r:7.5,e:0}),this.fx.emit(t,r+.4,n,{color:`#ffffff`,size:2,grow:3,life:.5,vy:.5,additive:!0,opacity:.8}),this.sfx.thud();else{this.fx.emit(t,r+.5,n,{color:`#ffe6a0`,size:2.2,grow:2.5,life:.18,vy:0,additive:!0,opacity:1});for(let e=0;e<3;e++)this.fx.emit(t+Mu(-.4,.4),r+.6,n+Mu(-.4,.4),{color:`#777`,size:1.2,grow:2.2,life:1.6,vy:1.2,vx:Mu(-.6,.6),opacity:.5});this.sfx.explosion(i*1.6+28),i<3.5&&this.hurt(9+Math.random()*5,`papa`)}}makeTank(){let e=new N,t=(e,t=.55,n=.3)=>new H({color:e,roughness:t,metalness:n}),n=(t,n,r,i,a)=>{let o=new U(t,n);return o.position.set(r,i,a),o.castShadow=!0,e.add(o),o},r=t(`#2c3a4a`),i=t(`#14181d`),a=t(`#10151a`,.1,.6),o=t(`#cfd6dc`);n(new F(2.5,1.5,6.2),r,0,1.35,0),n(new F(2.4,1,2.1),r,0,2.45,1.7),n(new F(2.3,.5,.05),a,0,2.55,2.76),n(new F(.08,.5,1.5),a,1.22,2.55,1.7),n(new F(.08,.5,1.5),a,-1.22,2.55,1.7),n(new F(2,.25,.5),o,0,2.05,3.1),n(new F(.5,.15,.2),t(`#ff2a2a`,.4,0),.5,3.03,1.5),n(new F(.5,.15,.2),t(`#2a6bff`,.4,0),-.5,3.03,1.5);let s=new N;s.position.set(0,2.35,-1.2),e.add(s);let c=new U(new vt(.55,.65,.5,14),i),l=new U(new vt(.11,.16,1.5,10),i);l.rotation.x=Math.PI/2-.25,l.position.set(0,.45,.75),s.add(c,l);let u=new vt(.62,.62,.45,14);u.rotateZ(Math.PI/2);for(let e of[2.1,-.2,-2.3])for(let t of[1.25,-1.25])n(u,i,t,.62,e);let d=document.createElement(`canvas`);d.width=256,d.height=64;let f=d.getContext(`2d`);f.fillStyle=`#e8edf0`,f.fillRect(0,0,256,64),f.fillStyle=`#10151a`,f.font=`900 44px system-ui`,f.textAlign=`center`,f.textBaseline=`middle`,f.fillText(`ESMAD`,128,34);let p=new je(d);p.colorSpace=mt;for(let t of[1,-1]){let n=new U(new oe(2.4,.6),new I({map:p}));n.position.set(1.26*t,1.45,-.5),n.rotation.y=t>0?Math.PI/2:-Math.PI/2,e.add(n)}return e.visible=!1,this.scene.add(e),{g:e,turret:s,x:0,z:0,yaw:0,sprayT:0}}tankPose(e){let t=e-Cu,n={x:Su.x+14,z:Su.z-175},r={x:Su.x+4,z:Su.z-16},i={x:Su.x+1,z:Su.z-4};if(t<0)return null;if(t<17){let e=t/17;return{x:n.x+(r.x-n.x)*e,z:n.z+(r.z-n.z)*e,yaw:Math.atan2(r.x-n.x,r.z-n.z),moving:!0}}let a=Math.min(1,(t-17)/6),o=a*a*(3-2*a),s=Math.atan2(r.x-n.x,r.z-n.z);return{x:r.x+(i.x-r.x)*o,z:r.z+(i.z-r.z)*o,yaw:s+(-Math.PI/2-s)*o,moving:a<1}}update(e,t){this.playerP=t,this.fx.update(e),this.active?(this.T+=e,this.T>=300&&this.end()):(this.next-=e,this.next<=0&&this.start()),this.cleanT>0&&(this.cleanT-=e,this.cleanT<=0&&this.despawnActors());let n=Math.hypot(t.x-Su.x,t.z-Su.z);this.active&&n<420&&!this.actorsOn&&this.spawnActors(),this.actorsOn&&!this.active&&this.cleanT<=0&&this.despawnActors(),this.actorsOn&&n>600&&this.despawnActors();for(let n=this.clouds.length-1;n>=0;n--){let r=this.clouds[n];if(r.t+=e,r.t>r.life){this.clouds.splice(n,1);continue}if(r.e-=e,r.e<=0&&r.t<r.life-6&&Math.hypot(t.x-r.x,t.z-r.z)<160){r.e=.22;let e=Math.random()*Math.PI*2,t=Math.random()*r.r*.7;this.fx.emit(r.x+Math.cos(e)*t,this.hf(r.x,r.z)+.5+Math.random()*1.2,r.z+Math.sin(e)*t,{color:`#eef0e8`,size:3.6,grow:2.4,life:5.5,vy:.5,vx:.5+Mu(-.4,.4),vz:Mu(-.4,.4),opacity:.4})}}let r=!1;for(let e of this.clouds)Math.hypot(t.x-e.x,t.z-e.z)<e.r&&e.t<e.life-2&&(r=!0);this.gasLevel+=(+!!r-this.gasLevel)*Math.min(1,e*2.5),this.overlay.style.opacity=String(Math.min(.9,this.gasLevel).toFixed(2)),r?(this.gasHurtT-=e,this.warned||(this.warned=!0,this.flash(`Gas lacrimógeno: ¡sal de la nube!`)),this.gasHurtT<=0&&(this.gasHurtT=.5,this.hurt(1.8,`gas`))):this.gasLevel<.05&&(this.warned=!1);for(let t=this.proj.length-1;t>=0;t--){let n=this.proj[t];n.t+=e;let r=Math.min(1,n.t/n.dur);n.m.position.set(n.from.x+(n.to.x-n.from.x)*r,n.from.y+(this.hf(n.to.x,n.to.z)+.3-n.from.y)*r+Math.sin(r*Math.PI)*(n.kind===`gas`?4.5:3.2),n.from.z+(n.to.z-n.from.z)*r),n.m.rotation.z+=e*9,n.kind===`gas`&&(n.trail-=e,n.trail<=0&&(n.trail=.05,this.fx.emit(n.m.position.x,n.m.position.y,n.m.position.z,{color:`#f4f4f0`,size:.5,grow:2.5,life:1.1,vy:.3,opacity:.5}))),r>=1&&(this.land(n),this.scene.remove(n.m),this.pool.push(n.m),this.proj.splice(t,1))}if(this.actorsOn){if(this.active&&this.T<wu){if(this.throwT-=e,this.throwT<=0&&this.students.length){this.throwT=Mu(.5,1.4);let e=this.students[Math.floor(Math.random()*this.students.length)];if(e.state===`riot`){e.a.play(`punchR`);let n=Math.hypot(t.x-ju.x,t.z-ju.z)<14&&Math.random()<.18?{x:t.x+Mu(-1.5,1.5),z:t.z+Mu(-1.5,1.5)}:{x:ju.x+Mu(-2,2),z:ju.z+Mu(-12,12)},r=Math.hypot(n.x-e.x,n.z-e.z);setTimeout(()=>{this.actorsOn&&this.shoot(`papa`,{x:e.x,y:this.hf(e.x,e.z)+1.8,z:e.z},n,.8+r/30)},250)}}if(this.gasT-=e,this.gasT<=0&&this.esmad.length){this.gasT=Mu(2.6,5.2);let e=this.esmad[Math.floor(Math.random()*this.esmad.length)];e.a.play(`shoot`),this.sfx.shot(Math.hypot(t.x-e.x,t.z-e.z)*.8);let n={x:Au.x+Mu(-6,5),z:Au.z+Mu(-11,11)};this.shoot(`gas`,{x:e.x,y:this.hf(e.x,e.z)+1.6,z:e.z},n,1.3)}}for(let n of this.esmad){let r=Math.hypot(n.x-t.x,n.z-t.z);if(n.a.root.visible=r<200,!n.a.root.visible)continue;let i=0;if(this.cleanT>0||this.active&&this.T>263){let t=ju.x-12-n.x;this.active&&t<-.3&&(i=1.5,n.x-=i*e,n.yaw=-Math.PI/2)}n.a.root.position.set(n.x,this.hf(n.x,n.z)+.26,n.z),n.a.root.rotation.y=n.yaw,n.a.setSpeed(i,e)}for(let n=this.students.length-1;n>=0;n--){let r=this.students[n];if(!this.active&&this.cleanT<=0)break;r.state===`riot`&&this.active&&this.T>=wu&&(r.state=`flee`,r.fleeT=0,r.wait=Math.random()*1.2);let i=0;if(r.state===`flee`){if(r.wait-=e,r.wait<=0){r.fleeT+=e,i=5.6;let t={x:r.x-i*e,z:r.z+Math.sin(r.fleeT*2+n)*1.2*e};this.collision.resolveCircle(t,.33,{x:0,z:0}),r.x=t.x,r.z=t.z,r.yaw=-Math.PI/2}if(r.fleeT>6||Math.hypot(r.x-Au.x,r.z-Au.z)>38){this.scene.remove(r.a.root),this.students.splice(n,1);continue}}else{r.wait-=e,r.wait<=0&&(r.wait=Mu(1.5,4),r.tx=Au.x+Mu(-5,4),r.tz=Au.z+Mu(-13,13));let t=r.tx-r.x,n=r.tz-r.z,a=Math.hypot(t,n);if(a>.4){i=2;let o={x:r.x+t/a*i*e,z:r.z+n/a*i*e};this.collision.resolveCircle(o,.33,{x:0,z:0}),r.x=o.x,r.z=o.z,r.yaw=Math.atan2(t,n)}else r.yaw=Math.PI/2}let a=Math.hypot(r.x-t.x,r.z-t.z);r.a.root.visible=a<200,r.a.root.visible&&(r.a.root.position.set(r.x,this.hf(r.x,r.z)+.26,r.z),r.a.root.rotation.y=r.yaw,r.a.setSpeed(i,e))}if(this.active&&this.T>=223){this.tank??=this.makeTank();let t=this.tankPose(this.T);if(t){let n=this.tank;if(n.g.visible=!0,n.g.position.set(t.x,this.hf(t.x,t.z),t.z),n.g.rotation.y=t.yaw,!t.moving&&this.T<297&&(n.sprayT-=e,n.sprayT<=0)){n.sprayT=.045;let e=Math.sin(t.yaw),r=Math.cos(t.yaw),i=t.x+e*1.6,a=t.z+r*1.6;this.fx.emit(i,this.hf(i,a)+3.1,a,{color:`#cfeaff`,size:.6,grow:1.6,life:.9,vx:e*16+Mu(-1.2,1.2),vy:Mu(-.4,1.4),vz:r*16+Mu(-1.2,1.2),opacity:.6})}}}this.tank&&!this.active&&this.cleanT>0&&(this.tank.g.position.z-=6*e)}}},Pu=class extends se{constructor(e){super(e),this.type=g}parse(e){let t=function(e,t){switch(e){case 1:throw Error(`THREE.HDRLoader: Read Error: `+(t||``));case 2:throw Error(`THREE.HDRLoader: Write Error: `+(t||``));case 3:throw Error(`THREE.HDRLoader: Bad File Format: `+(t||``));default:case 4:throw Error(`THREE.HDRLoader: Memory Error: `+(t||``))}},n=function(e,t,n){t||=1024;let r=e.pos,i=-1,a=0,o=``,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));for(;0>(i=s.indexOf(`
`))&&a<t&&r<e.byteLength;)o+=s,a+=s.length,r+=128,s=String.fromCharCode.apply(null,new Uint16Array(e.subarray(r,r+128)));return-1<i&&(!1!==n&&(e.pos+=a+i+1),o+s.slice(0,i))},r=function(e){let r=/^#\?(\S+)/,i=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,a=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,o=/^\s*FORMAT=(\S+)\s*$/,s=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,c={valid:0,string:``,comments:``,programtype:`RGBE`,format:``,gamma:1,exposure:1,width:0,height:0},l,u;for((e.pos>=e.byteLength||!(l=n(e)))&&t(1,`no header found`),(u=l.match(r))||t(3,`bad initial token`),c.valid|=1,c.programtype=u[1],c.string+=l+`
`;l=n(e),!1!==l;){if(c.string+=l+`
`,l.charAt(0)===`#`){c.comments+=l+`
`;continue}if((u=l.match(i))&&(c.gamma=parseFloat(u[1])),(u=l.match(a))&&(c.exposure=parseFloat(u[1])),(u=l.match(o))&&(c.valid|=2,c.format=u[1]),(u=l.match(s))&&(c.valid|=4,c.height=parseInt(u[1],10),c.width=parseInt(u[2],10)),c.valid&2&&c.valid&4)break}return c.valid&2||t(3,`missing format specifier`),c.valid&4||t(3,`missing image size specifier`),c},i=function(e,n,r){let i=n;if(i<8||i>32767||e[0]!==2||e[1]!==2||e[2]&128)return new Uint8Array(e);i!==(e[2]<<8|e[3])&&t(3,`wrong scanline width`);let a=new Uint8Array(4*n*r);a.length||t(4,`unable to allocate buffer space`);let o=0,s=0,c=4*i,l=new Uint8Array(4),u=new Uint8Array(c),d=r;for(;d>0&&s<e.byteLength;){s+4>e.byteLength&&t(1),l[0]=e[s++],l[1]=e[s++],l[2]=e[s++],l[3]=e[s++],(l[0]!=2||l[1]!=2||(l[2]<<8|l[3])!=i)&&t(3,`bad rgbe scanline format`);let n=0,r;for(;n<c&&s<e.byteLength;){r=e[s++];let i=r>128;if(i&&(r-=128),(r===0||n+r>c)&&t(3,`bad scanline data`),i){let t=e[s++];for(let e=0;e<r;e++)u[n++]=t}else u.set(e.subarray(s,s+r),n),n+=r,s+=r}let f=i;for(let e=0;e<f;e++){let t=0;a[o]=u[e+t],t+=i,a[o+1]=u[e+t],t+=i,a[o+2]=u[e+t],t+=i,a[o+3]=u[e+t],o+=4}d--}return a},a=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=e[t+0]*i,n[r+1]=e[t+1]*i,n[r+2]=e[t+2]*i,n[r+3]=1},o=function(e,t,n,r){let i=2**(e[t+3]-128)/255;n[r+0]=u.toHalfFloat(Math.min(e[t+0]*i,65504)),n[r+1]=u.toHalfFloat(Math.min(e[t+1]*i,65504)),n[r+2]=u.toHalfFloat(Math.min(e[t+2]*i,65504)),n[r+3]=u.toHalfFloat(1)},s=new Uint8Array(e);s.pos=0;let c=r(s),l=c.width,d=c.height,f=i(s.subarray(s.pos),l,d),p,m,h;switch(this.type){case C:h=f.length/4;let e=new Float32Array(h*4);for(let t=0;t<h;t++)a(f,t*4,e,t*4);p=e,m=C;break;case g:h=f.length/4;let t=new Uint16Array(h*4);for(let e=0;e<h;e++)o(f,e*4,t,e*4);p=t,m=g;break;default:throw Error(`THREE.HDRLoader: Unsupported type: `+this.type)}return{width:l,height:d,data:p,header:c.string,gamma:c.gamma,exposure:c.exposure,type:m,colorSpace:lt,minFilter:re,magFilter:re,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}},Fu={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Iu=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Lu=new Ct(-1,1,1,-1,0,1),Ru=new class extends ut{constructor(){super(),this.setAttribute(`position`,new v([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new v([0,2,0,0,2,0],2))}},zu=class{constructor(e){this._mesh=new U(Ru,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Lu)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Bu=class extends Iu{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof yt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=y.clone(e.uniforms),this.material=new yt({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new zu(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Vu=class extends Iu{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Hu=class extends Iu{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Uu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new h);this._width=n.width,this._height=n.height,t=new ge(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Bu(Fu),this.copyPass.material.blending=0,this.timer=new B}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}Vu!==void 0&&(r instanceof Vu?n=!0:r instanceof Hu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new h);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Wu=class extends Iu{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new L}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Gu={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new L(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},Ku=class e extends Iu{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new h(256,256):new h(e.x,e.y),this.clearColor=new L(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ge(i,a,{type:g,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new ge(i,a,{type:g,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new ge(i,a,{type:g,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Gu;this.highPassUniforms=y.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new yt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new h(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1),new S(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=y.clone(Fu.uniforms),this.blendMaterial=new yt({uniforms:this.copyUniforms,vertexShader:Fu.vertexShader,fragmentShader:Fu.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new L,this._oldClearAlpha=1,this._basic=new I,this._fsQuad=new zu(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new h(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new yt({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new h(.5,.5)},direction:{value:new h(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new yt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Ku.BlurDirectionX=new h(1,0),Ku.BlurDirectionY=new h(0,1);var qu={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Ju=class extends Iu{constructor(){super(),this.isOutputPass=!0,this.uniforms=y.clone(qu.uniforms),this.material=new Ee({name:qu.name,uniforms:this.uniforms,vertexShader:qu.vertexShader,fragmentShader:qu.fragmentShader}),this._fsQuad=new zu(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Pe.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Yu=new Xe,Xu=class e{constructor(e){e||={},this.zNear=e.webGL===!0?-1:0,this.zFar=1,this.vertices={near:[new S,new S,new S,new S],far:[new S,new S,new S,new S]},e.projectionMatrix!==void 0&&this.setFromProjectionMatrix(e.projectionMatrix,e.maxFar||1e4),e.reversedDepth===!0&&(this.zNear=1,this.zFar=0)}setFromProjectionMatrix(e,t){let n=this.zNear,r=this.zFar,i=e.elements[11]===0;return Yu.copy(e).invert(),this.vertices.near[0].set(1,1,n),this.vertices.near[1].set(1,-1,n),this.vertices.near[2].set(-1,-1,n),this.vertices.near[3].set(-1,1,n),this.vertices.near.forEach(function(e){e.applyMatrix4(Yu)}),this.vertices.far[0].set(1,1,r),this.vertices.far[1].set(1,-1,r),this.vertices.far[2].set(-1,-1,r),this.vertices.far[3].set(-1,1,r),this.vertices.far.forEach(function(e){e.applyMatrix4(Yu);let n=Math.abs(e.z);i?e.z*=Math.min(t/n,1):e.multiplyScalar(Math.min(t/n,1))}),this.vertices}split(t,n){for(;t.length>n.length;)n.push(new e);n.length=t.length;let r=this.vertices.near[0].z,i=this.vertices.far[0].z;for(let e=0;e<t.length;e++){let a=n[e];if(e===0)for(let e=0;e<4;e++)a.vertices.near[e].copy(this.vertices.near[e]);else{let n=(t[e-1]*i-r)/(i-r);for(let e=0;e<4;e++)a.vertices.near[e].lerpVectors(this.vertices.near[e],this.vertices.far[e],n)}if(e===t.length-1)for(let e=0;e<4;e++)a.vertices.far[e].copy(this.vertices.far[e]);else{let n=(t[e]*i-r)/(i-r);for(let e=0;e<4;e++)a.vertices.far[e].lerpVectors(this.vertices.near[e],this.vertices.far[e],n)}}}toSpace(e,t){for(let n=0;n<4;n++)t.vertices.near[n].copy(this.vertices.near[n]).applyMatrix4(e),t.vertices.far[n].copy(this.vertices.far[n]).applyMatrix4(e)}},Zu={lights_fragment_begin:`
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
		// Iridescence F0 approximation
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

  		// spot lights are ordered [shadows with maps, shadows without maps, maps without shadows, none]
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

#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct ) && defined( USE_CSM ) && defined( CSM_CASCADES )

	DirectionalLight directionalLight;
	float linearDepth = (vViewPosition.z) / (shadowFar - cameraNear);
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif

	#if defined( USE_SHADOWMAP ) && defined( CSM_FADE )
		vec2 cascade;
		float cascadeCenter;
		float closestEdge;
		float margin;
		float csmx;
		float csmy;

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];
			getDirectionalLightInfo( directionalLight, directLight );

			#if ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
				// NOTE: Depth gets larger away from the camera.
				// cascade.x is closer, cascade.y is further
				cascade = CSM_cascades[ i ];
				cascadeCenter = ( cascade.x + cascade.y ) / 2.0;
				closestEdge = linearDepth < cascadeCenter ? cascade.x : cascade.y;
				margin = 0.25 * pow( closestEdge, 2.0 );
				csmx = cascade.x - margin / 2.0;
				csmy = cascade.y + margin / 2.0;
				if( linearDepth >= csmx && ( linearDepth < csmy || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 ) ) {

					float dist = min( linearDepth - csmx, csmy - linearDepth );
					float ratio = clamp( dist / margin, 0.0, 1.0 );

					vec3 prevColor = directLight.color;
					directionalLightShadow = directionalLightShadows[ i ];
					directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

					bool shouldFadeLastCascade = UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 && linearDepth > cascadeCenter;
					directLight.color = mix( prevColor, directLight.color, shouldFadeLastCascade ? ratio : 1.0 );

					ReflectedLight prevLight = reflectedLight;
					RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

					bool shouldBlend = UNROLLED_LOOP_INDEX != CSM_CASCADES - 1 || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1 && linearDepth < cascadeCenter;
					float blendRatio = shouldBlend ? ratio : 1.0;

					reflectedLight.directDiffuse = mix( prevLight.directDiffuse, reflectedLight.directDiffuse, blendRatio );
					reflectedLight.directSpecular = mix( prevLight.directSpecular, reflectedLight.directSpecular, blendRatio );
					reflectedLight.indirectDiffuse = mix( prevLight.indirectDiffuse, reflectedLight.indirectDiffuse, blendRatio );
					reflectedLight.indirectSpecular = mix( prevLight.indirectSpecular, reflectedLight.indirectSpecular, blendRatio );

				}
			#endif

		}
		#pragma unroll_loop_end
	#elif defined (USE_SHADOWMAP)

		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];
			getDirectionalLightInfo( directionalLight, directLight );

			#if ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )

				directionalLightShadow = directionalLightShadows[ i ];
				if(linearDepth >= CSM_cascades[UNROLLED_LOOP_INDEX].x && linearDepth < CSM_cascades[UNROLLED_LOOP_INDEX].y) directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;

				if(linearDepth >= CSM_cascades[UNROLLED_LOOP_INDEX].x && (linearDepth < CSM_cascades[UNROLLED_LOOP_INDEX].y || UNROLLED_LOOP_INDEX == CSM_CASCADES - 1)) RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

			#endif

		}
		#pragma unroll_loop_end

	#elif ( NUM_DIR_LIGHT_SHADOWS > 0 )
		// note: no loop here - all CSM lights are in fact one light only
		getDirectionalLightInfo( directionalLights[0], directLight );
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

	#endif

	#if ( NUM_DIR_LIGHTS > NUM_DIR_LIGHT_SHADOWS)
		// compute the lights not casting shadows (if any)

		#pragma unroll_loop_start
		for ( int i = NUM_DIR_LIGHT_SHADOWS; i < NUM_DIR_LIGHTS; i ++ ) {

			directionalLight = directionalLights[ i ];

			getDirectionalLightInfo( directionalLight, directLight );

			RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );

		}
		#pragma unroll_loop_end

	#endif

#endif


#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct ) && !defined( USE_CSM ) && !defined( CSM_CASCADES )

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

#endif
`,lights_pars_begin:`
#if defined( USE_CSM ) && defined( CSM_CASCADES )
uniform vec2 CSM_cascades[CSM_CASCADES];
uniform float cameraNear;
uniform float shadowFar;
#endif
	`+W.lights_pars_begin},Qu=new Xe,$u=new Xu({webGL:!0}),ed=new S,td=new S,nd=new it,rd=[],id=[],ad=new Xe,od=new Xe,sd=new S(0,1,0),cd=class{constructor(e){this.camera=e.camera,this.parent=e.parent,this.cascades=e.cascades||3,this.maxFar=e.maxFar||1e5,this.mode=e.mode||`practical`,this.shadowMapSize=e.shadowMapSize||2048,this.shadowBias=e.shadowBias||1e-6,this.lightDirection=e.lightDirection||new S(1,-1,1).normalize(),this.lightIntensity=e.lightIntensity||3,this.lightNear=e.lightNear||1,this.lightFar=e.lightFar||2e3,this.lightMargin=e.lightMargin||200,this.customSplitsCallback=e.customSplitsCallback,this.fade=!1,this.mainFrustum=new Xu({webGL:!0}),this.frustums=[],this.breaks=[],this.lights=[],this.shaders=new Map,this._createLights(),this.updateFrustums(),this._injectInclude()}_createLights(){for(let e=0;e<this.cascades;e++){let e=new n(16777215,this.lightIntensity);e.castShadow=!0,e.shadow.mapSize.width=this.shadowMapSize,e.shadow.mapSize.height=this.shadowMapSize,e.shadow.camera.near=this.lightNear,e.shadow.camera.far=this.lightFar,e.shadow.bias=this.shadowBias,this.parent.add(e),this.parent.add(e.target),this.lights.push(e)}}_initCascades(){let e=this.camera;e.updateProjectionMatrix(),this.mainFrustum.setFromProjectionMatrix(e.projectionMatrix,this.maxFar),this.mainFrustum.split(this.breaks,this.frustums)}_updateShadowBounds(){let e=this.frustums;for(let t=0;t<e.length;t++){let e=this.lights[t].shadow.camera,n=this.frustums[t],r=n.vertices.near,i=n.vertices.far,a=i[0],o;o=a.distanceTo(i[2])>a.distanceTo(r[2])?i[2]:r[2];let s=a.distanceTo(o);if(this.fade){let e=this.camera,t=Math.max(e.far,this.maxFar),r=.25*(n.vertices.far[0].z/(t-e.near))**2*(t-e.near);s+=r}e.left=-s/2,e.right=s/2,e.top=s/2,e.bottom=-s/2,e.updateProjectionMatrix()}}_getBreaks(){let e=this.camera,t=Math.min(e.far,this.maxFar);switch(this.breaks.length=0,this.mode){case`uniform`:n(this.cascades,e.near,t,this.breaks);break;case`logarithmic`:r(this.cascades,e.near,t,this.breaks);break;case`practical`:i(this.cascades,e.near,t,.5,this.breaks);break;case`custom`:this.customSplitsCallback===void 0&&console.error(`CSM: Custom split scheme callback not defined.`),this.customSplitsCallback(this.cascades,e.near,t,this.breaks)}function n(e,t,n,r){for(let i=1;i<e;i++)r.push((t+(n-t)*i/e)/n);r.push(1)}function r(e,t,n,r){for(let i=1;i<e;i++)r.push(t*(n/t)**(i/e)/n);r.push(1)}function i(e,t,i,a,o){rd.length=0,id.length=0,r(e,t,i,id),n(e,t,i,rd);for(let t=1;t<e;t++)o.push(z.lerp(rd[t-1],id[t-1],a));o.push(1)}}update(){let e=this.camera,t=this.frustums;ad.lookAt(td,this.lightDirection,sd),od.copy(ad).invert();for(let n=0;n<t.length;n++){let r=this.lights[n],i=r.shadow.camera,a=(i.right-i.left)/this.shadowMapSize,o=(i.top-i.bottom)/this.shadowMapSize;Qu.multiplyMatrices(od,e.matrixWorld),t[n].toSpace(Qu,$u);let s=$u.vertices.near,c=$u.vertices.far;nd.makeEmpty();for(let e=0;e<4;e++)nd.expandByPoint(s[e]),nd.expandByPoint(c[e]);nd.getCenter(ed),ed.z=nd.max.z+this.lightMargin,ed.x=Math.floor(ed.x/a)*a,ed.y=Math.floor(ed.y/o)*o,ed.applyMatrix4(ad),r.position.copy(ed),r.target.position.copy(ed),r.target.position.x+=this.lightDirection.x,r.target.position.y+=this.lightDirection.y,r.target.position.z+=this.lightDirection.z}}_injectInclude(){W.lights_fragment_begin=Zu.lights_fragment_begin,W.lights_pars_begin=Zu.lights_pars_begin}setupMaterial(e){e.defines=e.defines||{},e.defines.USE_CSM=1,e.defines.CSM_CASCADES=this.cascades,this.fade&&(e.defines.CSM_FADE=``);let t=[],n=this,r=this.shaders;e.onBeforeCompile=function(i){let a=Math.min(n.camera.far,n.maxFar);n._getExtendedBreaks(t),i.uniforms.CSM_cascades={value:t},i.uniforms.cameraNear={value:n.camera.near},i.uniforms.shadowFar={value:a},r.set(e,i)},r.set(e,null)}_updateUniforms(){let e=Math.min(this.camera.far,this.maxFar);this.shaders.forEach(function(t,n){if(t!==null){let n=t.uniforms;this._getExtendedBreaks(n.CSM_cascades.value),n.cameraNear.value=this.camera.near,n.shadowFar.value=e}!this.fade&&`CSM_FADE`in n.defines?(delete n.defines.CSM_FADE,n.needsUpdate=!0):this.fade&&!(`CSM_FADE`in n.defines)&&(n.defines.CSM_FADE=``,n.needsUpdate=!0)},this)}_getExtendedBreaks(e){for(;e.length<this.breaks.length;)e.push(new h);e.length=this.breaks.length;for(let t=0;t<this.cascades;t++){let n=this.breaks[t],r=this.breaks[t-1]||0;e[t].x=r,e[t].y=n}}updateFrustums(){this._getBreaks(),this._initCascades(),this._updateShadowBounds(),this._updateUniforms()}remove(){for(let e=0;e<this.lights.length;e++)this.parent.remove(this.lights[e].target),this.parent.remove(this.lights[e])}dispose(){let e=this.shaders;e.forEach(function(e,t){delete t.onBeforeCompile,delete t.defines.USE_CSM,delete t.defines.CSM_CASCADES,delete t.defines.CSM_FADE,e!==null&&(delete e.uniforms.CSM_cascades,delete e.uniforms.cameraNear,delete e.uniforms.shadowFar),t.needsUpdate=!0}),e.clear()}},ld=1e3,ud=e=>e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial||e.isMeshToonMaterial,dd=class{constructor({scene:e,camera:t,sunDir:n,sun:r}){this.scene=e,this.camera=t,this.sun=r,this.proxy=new Te(68,t.aspect,.5,3e4),this.far=320,this.csm=new cd({camera:this.proxy,parent:e,cascades:3,maxFar:this.far,mode:`custom`,customSplitsCallback:(e,t,n,r)=>{r.push(.09,.32,1)},shadowMapSize:2048,lightDirection:n.clone().negate(),lightIntensity:r.intensity,lightNear:1,lightFar:ld,lightMargin:320}),this.csm.fade=!0,this.done=new WeakSet,this.applyBias(),this.periods=[1,2,4],this.force=4,this.lastQ=new s;for(let e of this.csm.lights)e.shadow.autoUpdate=!1;this.pending=[];let i=this.pending,a=ht.prototype.add;ht.prototype.add=function(...e){return e.length===1&&e[0]&&i.push(e[0]),a.apply(this,e)}}applyBias(){for(let e of this.csm.lights){let t=e.shadow.camera,n=(t.right-t.left)/e.shadow.mapSize.x;e.shadow.bias=-(.03+n*1.1)/ld,e.shadow.normalBias=Math.max(.02,n*1.2),e.shadow.radius=1.5}}configure({far:e,size:t}){this.far=e,this.csm.maxFar=e;for(let e of this.csm.lights)e.shadow.mapSize.x!==t&&(e.shadow.mapSize.set(t,t),e.shadow.map?.dispose(),e.shadow.map=null);this.csm.shadowMapSize=t,this.refresh()}refresh(){this.proxy.aspect=this.camera.aspect,this.proxy.updateProjectionMatrix(),this.csm.updateFrustums(),this.applyBias(),this.force=4}adopt(e=this.scene){e.traverse(e=>{let t=e.material;if(t){if(Array.isArray(t))for(let e of t)this.setup(e);else this.setup(t)}})}setup(e){if(this.done.has(e)||(this.done.add(e),!ud(e)))return;let t=e.onBeforeCompile,n=e.customProgramCacheKey();this.csm.setupMaterial(e);let r=e.onBeforeCompile;e.onBeforeCompile=function(e,n){t.call(this,e,n),r.call(this,e,n)},e.customProgramCacheKey=()=>`${n}|csm`,e.needsUpdate=!0,e.addEventListener(`dispose`,()=>this.csm.shaders.delete(e))}update(e=0){let{proxy:t,camera:n,sun:r}=this;if(this.pending.length){for(let e of this.pending)this.adopt(e);this.pending.length=0}e%20==0&&this.adopt(),this.lastQ.angleTo(n.quaternion)>.035&&(this.force=Math.max(this.force,1)),this.lastQ.copy(n.quaternion),this.csm.lights.forEach((t,n)=>{t.shadow.needsUpdate=this.force>0||e%this.periods[n]===this.periods[n]-1}),this.force>0&&this.force--,t.position.copy(n.position),t.quaternion.copy(n.quaternion),t.updateMatrixWorld(),Math.abs(t.aspect-n.aspect)>.001&&this.refresh();for(let e of this.csm.lights)e.intensity=r.intensity,e.color.copy(r.color);this.csm.update()}};function fd(e){let t=`vec3(${e.x.toFixed(4)}, ${e.y.toFixed(4)}, ${e.z.toFixed(4)})`;W.fog_pars_vertex=`
#ifdef USE_FOG
  varying float vFogDepth;
  varying vec3 vFogWorld; // del ojo al punto, en coordenadas del mundo
#endif`,W.fog_vertex=`
#ifdef USE_FOG
  vFogDepth = - mvPosition.z;
  vFogWorld = transpose( mat3( viewMatrix ) ) * mvPosition.xyz;
#endif`,W.fog_pars_fragment=`
#ifdef USE_FOG
  uniform vec3 fogColor;
  varying float vFogDepth;
  varying vec3 vFogWorld;
  #ifdef FOG_EXP2
    uniform float fogDensity;
  #else
    uniform float fogNear;
    uniform float fogFar;
  #endif
#endif`,W.fog_fragment=`
#ifdef USE_FOG
  #ifdef FOG_EXP2
    float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
    gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
  #else
    float fogDist = length( vFogWorld );
    vec3 fogDir = vFogWorld / max( fogDist, 0.001 );
    // bruma más densa abajo: se integra una densidad que cae con la altura (escala de 260 m)
    float dy = vFogWorld.y / 260.0;
    float heightK = abs( dy ) > 0.001 ? ( 1.0 - exp( - dy ) ) / dy : 1.0;
    float haze = 1.0 - exp( - fogDist * ( 1.7 / fogFar ) * clamp( heightK, 0.15, 2.5 ) );
    // cerca de la cámara no hay bruma (fogNear) y al final del alcance tapa del todo
    haze *= smoothstep( 0.0, fogNear, fogDist );
    float fogFactor = max( haze, smoothstep( fogFar * 0.62, fogFar, vFogDepth ) );
    // hacia el sol la bruma se enciende con luz cálida
    float sunAmt = pow( max( dot( fogDir, ${t} ), 0.0 ), 6.0 );
    vec3 hazeColor = fogColor * ( 1.0 + vec3( 0.42, 0.26, 0.08 ) * sunAmt );
    // lo que está a media distancia se azula un poco antes de perderse en el horizonte
    hazeColor = mix( hazeColor * vec3( 0.86, 0.93, 1.04 ), hazeColor, smoothstep( 0.15, 0.75, fogFactor ) );
    gl_FragColor.rgb = mix( gl_FragColor.rgb, hazeColor, fogFactor );
  #endif
#endif`}var pd={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:`x`,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new h},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Xe},cameraProjectionMatrixInverse:{value:new Xe},cameraWorldMatrix:{value:new Xe},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new S(-1,-1,-1)},sceneBoxMax:{value:new S(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},md={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},hd={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function gd(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=_d(t),r=n.length,i=new Uint8Array(r*4);for(let e=0;e<r;++e){let t=n[e],a=2*Math.PI*t/r,o=new S(Math.cos(a),Math.sin(a),0).normalize();i[e*4]=(o.x*.5+.5)*255,i[e*4+1]=(o.y*.5+.5)*255,i[e*4+2]=127,i[e*4+3]=255}let a=new gt(i,t,t);return a.wrapS=De,a.wrapT=De,a.needsUpdate=!0,a}function _d(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;){if(i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]!==0){a-=2,i++;continue}r[i*t+a]=e++,a++,i--}return r}var vd={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:yd(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new h},cameraProjectionMatrixInverse:{value:new Xe},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function yd(e,t,n){let r=bd(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function bd(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new S(Math.cos(a),Math.sin(a),o))}return r}var xd=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,ee=_-C+2*d,te=v-w+2*d,ne=g-1+3*d,k=_-1+3*d,re=v-1+3*d,A=c&255,j=l&255,ie=u&255,ae=this.perm[A+this.perm[j+this.perm[ie]]]%12,oe=this.perm[A+y+this.perm[j+b+this.perm[ie+x]]]%12,se=this.perm[A+S+this.perm[j+C+this.perm[ie+w]]]%12,ce=this.perm[A+1+this.perm[j+1+this.perm[ie+1]]]%12,M=.6-g*g-_*_-v*v;M<0?r=0:(M*=M,r=M*M*this._dot3(this.grad3[ae],g,_,v));let le=.6-T*T-E*E-D*D;le<0?i=0:(le*=le,i=le*le*this._dot3(this.grad3[oe],T,E,D));let N=.6-O*O-ee*ee-te*te;N<0?a=0:(N*=N,a=N*N*this._dot3(this.grad3[se],O,ee,te));let ue=.6-ne*ne-k*k-re*re;return ue<0?o=0:(ue*=ue,o=ue*ue*this._dot3(this.grad3[ce],ne,k,re)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,ee=w>E?16:0,te=T>E?8:0,ne=w>D?4:0,k=T>D?2:0,re=+(E>D),A=O+ee+te+ne+k+re,j=+(a[A][0]>=3),ie=+(a[A][1]>=3),ae=+(a[A][2]>=3),oe=+(a[A][3]>=3),se=+(a[A][0]>=2),ce=+(a[A][1]>=2),M=+(a[A][2]>=2),le=+(a[A][3]>=2),N=+(a[A][0]>=1),ue=+(a[A][1]>=1),de=+(a[A][2]>=1),fe=+(a[A][3]>=1),pe=w-j+c,me=T-ie+c,he=E-ae+c,ge=D-oe+c,_e=w-se+2*c,ve=T-ce+2*c,ye=E-M+2*c,be=D-le+2*c,xe=w-N+3*c,Se=T-ue+3*c,P=E-de+3*c,Ce=D-fe+3*c,we=w-1+4*c,Te=T-1+4*c,F=E-1+4*c,Ee=D-1+4*c,I=h&255,De=g&255,Oe=_&255,ke=v&255,Ae=o[I+o[De+o[Oe+o[ke]]]]%32,je=o[I+j+o[De+ie+o[Oe+ae+o[ke+oe]]]]%32,Me=o[I+se+o[De+ce+o[Oe+M+o[ke+le]]]]%32,Ne=o[I+N+o[De+ue+o[Oe+de+o[ke+fe]]]]%32,Pe=o[I+1+o[De+1+o[Oe+1+o[ke+1]]]]%32,Fe=.6-w*w-T*T-E*E-D*D;Fe<0?l=0:(Fe*=Fe,l=Fe*Fe*this._dot4(i[Ae],w,T,E,D));let L=.6-pe*pe-me*me-he*he-ge*ge;L<0?u=0:(L*=L,u=L*L*this._dot4(i[je],pe,me,he,ge));let R=.6-_e*_e-ve*ve-ye*ye-be*be;R<0?d=0:(R*=R,d=R*R*this._dot4(i[Me],_e,ve,ye,be));let Ie=.6-xe*xe-Se*Se-P*P-Ce*Ce;Ie<0?f=0:(Ie*=Ie,f=Ie*Ie*this._dot4(i[Ne],xe,Se,P,Ce));let z=.6-we*we-Te*Te-F*F-Ee*Ee;return z<0?p=0:(z*=z,p=z*z*this._dot4(i[Pe],we,Te,F,Ee)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},Sd=class e extends Iu{constructor(e,t,n=512,r=512,i,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=gd(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new ge(this.width,this.height,{type:g,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new yt({defines:Object.assign({},pd.defines),uniforms:y.clone(pd.uniforms),vertexShader:pd.vertexShader,fragmentShader:pd.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Ne,this.normalMaterial.blending=0,this.pdMaterial=new yt({defines:Object.assign({},vd.defines),uniforms:y.clone(vd.uniforms),vertexShader:vd.vertexShader,fragmentShader:vd.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new yt({defines:Object.assign({},md.defines),uniforms:y.clone(md.uniforms),vertexShader:md.vertexShader,fragmentShader:md.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new yt({uniforms:y.clone(Fu.uniforms),vertexShader:Fu.vertexShader,fragmentShader:Fu.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new yt({uniforms:y.clone(hd.uniforms),vertexShader:hd.vertexShader,fragmentShader:hd.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new zu(null),this._originalClearColor=new L,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e===void 0?(this.depthTexture=new Re,this.depthTexture.format=ee,this.depthTexture.type=Tt,this.normalRenderTarget=new ge(this.width,this.height,{minFilter:R,magFilter:R,type:g,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0):(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1);let n=+!!this.normalTexture,r=this.depthTexture===this.normalTexture?`w`:`x`;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=r,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=r,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=yd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case e.OUTPUT.Off:break;case e.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new xd,n=e*e*4,r=new Uint8Array(n);for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=n,o=i;r[(n*e+i)*4]=(t.noise(a,o)*.5+.5)*255,r[(n*e+i)*4+1]=(t.noise(a+e,o)*.5+.5)*255,r[(n*e+i)*4+2]=(t.noise(a,o+e)*.5+.5)*255,r[(n*e+i)*4+3]=(t.noise(a+e,o+e)*.5+.5)*255}let i=new gt(r,e,e,ze,w);return i.wrapS=De,i.wrapT=De,i.needsUpdate=!0,i}};Sd.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Cd=class extends Sd{constructor(e,t,n,r=.5){super(e,t,256,256),this.renderer=n,this.aoScale=r,this.setGBuffer(new Re(2,2),void 0),this.updateGtaoMaterial({radius:3,distanceExponent:1.5,thickness:1,scale:4,samples:16,distanceFallOff:.6,screenSpaceRadius:!1}),this.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,radiusExponent:1,rings:2,samples:12}),this.blendIntensity=.92}setSize(e,t){this.fullW=e,this.fullH=t,super.setSize(Math.max(2,Math.round(e*this.aoScale)),Math.max(2,Math.round(t*this.aoScale)))}setScale(e){e!==this.aoScale&&(this.aoScale=e,this.fullW&&this.setSize(this.fullW,this.fullH))}render(e,t,n,r,i){let a=n.depthTexture;a&&(this.gtaoMaterial.uniforms.tDepth.value=a,this.pdMaterial.uniforms.tDepth.value=a,super.render(e,t,n,r,i))}};function wd(){let e=new Bu({uniforms:{tDiffuse:{value:null},texel:{value:new h(1/1280,1/720)},sharpen:{value:.35}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`
      uniform sampler2D tDiffuse; uniform vec2 texel; uniform float sharpen; varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){
        vec3 c = texture2D(tDiffuse, vUv).rgb;
        // nitidez: se resalta la diferencia con el promedio de los vecinos, sin pasarse en los bordes fuertes
        vec3 n = texture2D(tDiffuse, vUv + vec2(0.0, texel.y)).rgb + texture2D(tDiffuse, vUv - vec2(0.0, texel.y)).rgb
               + texture2D(tDiffuse, vUv + vec2(texel.x, 0.0)).rgb + texture2D(tDiffuse, vUv - vec2(texel.x, 0.0)).rgb;
        vec3 d = c - n * 0.25;
        c += clamp(d, -0.08, 0.08) * sharpen * 2.0;
        float l = dot(c, vec3(0.299, 0.587, 0.114));
        c = mix(vec3(l), c, 1.14);
        c = (c - 0.5) * 1.07 + 0.5;
        c *= vec3(1.025, 1.0, 0.965);
        vec2 v = vUv - 0.5;
        c *= 1.0 - dot(v, v) * 0.5;
        c += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
        gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
      }`}),t=e.setSize.bind(e);return e.setSize=(n,r)=>{t(n,r),e.uniforms.texel.value.set(1/n,1/r)},e}var Td=[`wss://broker.emqx.io:8084/mqtt`,`wss://broker.hivemq.com:8884/mqtt`],Ed=[{urls:[`stun:stun.l.google.com:19302`,`stun:stun1.l.google.com:19302`,`stun:stun.cloudflare.com:3478`]}],Dd=`gtabog1`,Od=1e4,kd=e=>Array.from(crypto.getRandomValues(new Uint8Array(e)),e=>`abcdefghjkmnpqrstuvwxyz23456789`[e%31]).join(``),Ad=()=>kd(5).toUpperCase(),jd=e=>(e||``).toUpperCase().replace(/[^A-Z0-9]/g,``).slice(0,12),Md=class{constructor({onState:e,onEvent:t,onLeave:n,onStatus:r}){this.onState=e,this.onEvent=t,this.onLeave=n,this.onStatus=r||(()=>{}),this.id=kd(8),this.room=null,this.clients=[],this.peers=new Map,this.seq=0,this.seen=new Set,this.tickN=0}get online(){return!!this.room}get connected(){return this.clients.some(e=>e.connected)}topic(e){return`${Dd}/${this.room}/${e}`}async join(e){this.room&&this.leave(),this.room=e,this.onStatus(`conectando`);let{default:t}=await Ao(async()=>{let{default:e}=await import(`./mqtt.esm-o8ARgRw-.js`);return{default:e}},[],import.meta.url);if(this.room===e)for(let e of Td){let n=t.connect(e,{clientId:`gb-${this.id}-${kd(4)}`,clean:!0,keepalive:20,connectTimeout:9e3,reconnectPeriod:4e3,will:{topic:this.topic(`e`),payload:JSON.stringify({k:`bye`,i:this.id,u:kd(8)}),qos:0}});n.on(`connect`,()=>{n.subscribe([this.topic(`s`),this.topic(`e`),this.topic(`to/${this.id}`)]),this.onStatus(`conectado`)}),n.on(`message`,(e,t)=>this.receive(t.toString(),!1)),n.on(`error`,()=>{}),n.on(`close`,()=>{this.room&&!this.connected&&this.onStatus(`conectando`)}),this.clients.push(n)}}leave(){if(this.room){this.publish(`e`,{k:`bye`,i:this.id,u:kd(8)});for(let e of[...this.peers.keys()])this.drop(e);for(let e of this.clients)e.end();this.clients=[],this.room=null,this.onStatus(`fuera`)}}publish(e,t){let n=JSON.stringify(t);for(let t of this.clients)t.connected&&t.publish(this.topic(e),n,{qos:0})}sendState(e){if(!this.room)return;this.tickN++,e.i=this.id,e.q=++this.seq;let t=JSON.stringify(e),n=this.peers.size===0;for(let e of this.peers.values())if(e.dc?.readyState===`open`)try{e.dc.send(t)}catch{n=!0}else n=!0;let r=this.peers.size===0?8:2;if(n&&this.tickN%r===0)for(let e of this.clients)e.connected&&e.publish(this.topic(`s`),t,{qos:0});let i=performance.now();for(let[e,t]of this.peers)i-t.last>Od&&this.drop(e)}sendEvent(e,t){this.room&&this.publish(`to/${e}`,{...t,i:this.id,u:kd(8)})}receive(e,t){let n;try{n=JSON.parse(e)}catch{return}if(!(!n||typeof n.i!=`string`||n.i===this.id||n.i.length>16)){if(n.q!=null){let e=this.peer(n.i);if(n.q<=e.seq&&e.seq-n.q<5e3)return;e.seq=n.q,e.last=performance.now(),this.onState(n.i,n,t||e.direct);return}if(n.u){if(this.seen.has(n.u))return;this.seen.add(n.u),this.seen.size>400&&(this.seen=new Set([...this.seen].slice(-200)))}if(n.k===`bye`){this.drop(n.i);return}if(n.k===`sig`){this.signal(n);return}this.onEvent(n.i,n)}}peer(e){let t=this.peers.get(e);return t||(t={last:performance.now(),seq:0,pc:null,dc:null,direct:!1},this.peers.set(e,t),this.id<e&&this.call(e,t)),t}drop(e){let t=this.peers.get(e);if(t){try{t.dc?.close(),t.pc?.close()}catch{}this.peers.delete(e),this.onLeave(e)}}makePc(e,t){if(typeof RTCPeerConnection>`u`)return null;let n=new RTCPeerConnection({iceServers:Ed});return t.pc=n,n.onicecandidate=t=>{t.candidate&&this.sendEvent(e,{k:`sig`,c:t.candidate})},n.onconnectionstatechange=()=>{(n.connectionState===`failed`||n.connectionState===`closed`)&&(t.direct=!1,t.dc=null)},n}wire(e,t){e.dc=t,t.onopen=()=>{e.direct=!0},t.onclose=()=>{e.direct=!1,e.dc===t&&(e.dc=null)},t.onmessage=e=>{typeof e.data==`string`&&this.receive(e.data,!0)}}async call(e,t){try{let n=this.makePc(e,t);if(!n)return;this.wire(t,n.createDataChannel(`estado`,{ordered:!1,maxRetransmits:0})),await n.setLocalDescription(await n.createOffer()),this.sendEvent(e,{k:`sig`,d:n.localDescription})}catch{}}async signal(e){let t=this.peer(e.i);try{if(e.d?.type===`offer`){if(t.pc)try{t.pc.close()}catch{}let n=this.makePc(e.i,t);if(!n)return;n.ondatachannel=e=>this.wire(t,e.channel),await n.setRemoteDescription(e.d),await n.setLocalDescription(await n.createAnswer()),this.sendEvent(e.i,{k:`sig`,d:n.localDescription})}else e.d?.type===`answer`&&t.pc?await t.pc.setRemoteDescription(e.d):e.c&&t.pc&&await t.pc.addIceCandidate(e.c)}catch{}}},Nd=[`#4fc3f7`,`#ff8a65`,`#aed581`,`#ba68c8`,`#ffd54f`,`#f06292`,`#4db6ac`,`#e57373`],Pd=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n;function Fd(e,t,n,r){let i=Array(e.length);for(let a=0;a<e.length;a++)i[a]=a===r?Pd(e[a],t[a],n):e[a]+(t[a]-e[a])*n;return i}function Id(e,t){let n=document.createElement(`canvas`);n.width=512,n.height=96;let r=n.getContext(`2d`);r.font=`800 54px system-ui, sans-serif`;let i=Math.min(500,r.measureText(e).width+44);r.fillStyle=`rgba(8,11,14,0.72)`,r.beginPath(),r.roundRect((512-i)/2,8,i,80,22),r.fill(),r.fillStyle=t,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,256,50,470);let a=new je(n);a.colorSpace=mt;let o=new l(new te({map:a,depthTest:!1,depthWrite:!1,fog:!1,transparent:!0}));return o.renderOrder=50,o}var Ld=class{constructor({scene:e,chars:t,traffic:n,collision:r,ground:i,sfx:a,flash:o}){Object.assign(this,{scene:e,chars:t,traffic:n,collision:r,ground:i,sfx:a,flash:o}),this.players=new Map}get count(){return this.players.size}apply(e,t,n){if(!Array.isArray(t.v)||t.v.length<8||t.v.some(e=>typeof e!=`number`||!isFinite(e))||t.f&&(!Array.isArray(t.f)||t.f.length<5||t.f.some(e=>typeof e!=`number`||!isFinite(e))))return;let r=this.players.get(e),i=performance.now();r||(r={id:e,color:Nd[this.players.size%Nd.length],buf:[],gap:120,lastT:i,name:``,kind:``,vk:``,vo:``,pu:t.pu||0,sh:t.sh||0,spin:0,dead:!1,x:0,y:0,z:0,mode:0},this.players.set(e,r),r.isNew=!0),r.direct=n,r.gap+=(Math.min(1e3,i-r.lastT)-r.gap)*.1,r.lastT=i;let a=String(t.n||`Jugador`).slice(0,16);a!==r.name&&(r.name=a,r.tag&&(this.scene.remove(r.tag),r.tag.material.map.dispose(),r.tag.material.dispose()),r.tag=Id(a,r.color),this.scene.add(r.tag)),r.isNew&&(r.isNew=!1,this.flash(`🌐 ${r.name} entró a la sala`));let o=String(t.c||`m_casual`);o!==r.kind&&(r.kind=o,r.avatar&&this.scene.remove(r.avatar.root),r.avatar=this.chars.create(o),r.avatar.root.rotation.order=`YXZ`,this.scene.add(r.avatar.root),r.dead=!1);let s=Ms[t.k]?t.k:`sedan`,c=/^#[0-9a-f]{3,8}$/i.test(t.o)?t.o:`#888888`;if(s!==r.vk||c!==r.vo){r.veh&&this.scene.remove(r.veh.car);try{r.veh=Ps(s,c,this.traffic)}catch{r.veh=Ps(`sedan`,c,this.traffic)}r.vk=s,r.vo=c,r.phys=new Ls(this.collision,this.ground,s),this.scene.add(r.veh.car)}let l={t:i,m:t.m|0,a:t.a|0,f:t.f||null,v:t.v},u=r.buf[r.buf.length-1];u&&Math.hypot(u.v[0]-l.v[0],u.v[2]-l.v[2])>60&&(r.buf.length=0),r.buf.push(l),r.buf.length>30&&r.buf.shift(),(t.pu|0)>r.pu&&r.avatar.play(t.pu%2?`punchL`:`punchR`),(t.sh|0)>r.sh&&(r.avatar.play(`shoot`),r.shot=!0),r.pu=t.pu|0,r.sh=t.sh|0}remove(e){let t=this.players.get(e);if(t){for(let e of[t.avatar?.root,t.veh?.car,t.tag,t.chute])e&&this.scene.remove(e);t.tag&&(t.tag.material.map.dispose(),t.tag.material.dispose()),this.players.delete(e),this.flash(`🌐 ${t.name||`Un jugador`} salió de la sala`)}}clear(){for(let e of[...this.players.keys()])this.remove(e)}update(e,t,n){let r=performance.now();for(let i of this.players.values()){let a=i.buf;if(!a.length)continue;let o=r-z.clamp(i.gap*2+30,90,600),s=a[0],c=a[0];for(let e=a.length-1;e>=0;e--)if(a[e].t<=o){s=a[e],c=a[e+1]||a[e];break}let l=c===s?0:z.clamp((o-s.t)/(c.t-s.t),0,1),u=Fd(s.v,c.v,l,3),d=s.f&&c.f?Fd(s.f,c.f,l,3):c.f||s.f,f=l>.5?c:s,p=i.vk===`moto`,m=i.veh.car;m.position.set(u[0],u[1],u[2]),m.rotation.set(-u[4],u[3],u[5]),i.spin+=u[7]/.33*e;for(let e of i.veh.wheels)e.wheel.rotation.x=i.spin,e.front&&(e.pivot.rotation.y=u[6]);let h=i.phys;h.pos.set(u[0],u[1],u[2]),h.heading=u[3];let g=f.m===0?u[7]:0;h.speed=g,h.vx=Math.sin(u[3])*g,h.vz=Math.cos(u[3])*g;let _=i.avatar,v=_.root,y=!!(f.a&4);y&&!i.dead&&_.die(),!y&&i.dead&&_.revive(),i.dead=y,_.arm(!!(f.a&8)),i.mode=f.m,f.m===0?(v.visible=p,p&&(v.position.set(u[0]-Math.sin(u[3])*.25,u[1]+.12,u[2]-Math.cos(u[3])*.25),v.rotation.set(0,u[3],u[5]),_.pose(`drive`),_.update(e)),i.x=u[0],i.y=u[1],i.z=u[2]):d&&(v.visible=!0,v.position.set(d[0],d[1],d[2]),v.rotation.set(0,d[3],0),_.setSpeed(f.m===2?0:Math.abs(d[4]),e,{air:!!(f.a&1)}),i.x=d[0],i.y=d[1],i.z=d[2]);let b=f.m===1&&!!(f.a&2)&&d;b&&!i.chute&&(i.chute=hu(),i.chute.rotation.order=`YXZ`,this.scene.add(i.chute)),i.chute&&(i.chute.visible=!!b,b&&(i.chute.position.set(d[0],d[1],d[2]),i.chute.rotation.y=d[3]));let x=Math.hypot(i.x-n.x,i.z-n.z);i.shot&&(i.shot=!1,this.sfx.shot(x));let S=t.position.distanceTo(v.visible?v.position:m.position),C=z.clamp(S*.05,1,60);i.tag.scale.set(2.6*C,.49*C,1),i.tag.position.set(i.x,i.y+(f.m===0&&!p?1.75:2)+.3*C,i.z)}}obstacles(){return[...this.players.values()].filter(e=>e.buf.length).map(e=>e.phys)}targets(e){let t=[];for(let n of this.players.values())n.buf.length&&t.push({get x(){return n.x},get z(){return n.z},get alive(){return!n.dead&&(n.mode===1||n.vk===`moto`)},hit:(t,r)=>e(n.id,{k:`hit`,dmg:Math.round(t),w:r})});return t}markers(){return[...this.players.values()].filter(e=>e.buf.length).map(e=>({type:`player`,x:e.x,z:e.z,color:e.color,label:e.name,always:!0,big:!0}))}list(){return[...this.players.values()].filter(e=>e.buf.length).map(e=>({id:e.id,name:e.name,color:e.color,x:e.x,z:e.z,direct:e.direct}))}},Rd=e=>String(e).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),zd=e=>String(e||``).replace(/[\u0000-\u001f<>]/g,``).trim().slice(0,16),Bd=class{constructor({net:e,remotes:t,flash:n,teleport:r,where:i}){Object.assign(this,{net:e,remotes:t,flash:n,teleport:r,where:i}),this.open=!1,this.status=`fuera`;let a=``;try{a=zd(localStorage.getItem(`gta-bogota-apodo`))}catch{}this.name=a||`Jugador${Math.floor(100+Math.random()*900)}`,this.el=document.getElementById(`online`),this.chip=document.getElementById(`online-chip`),this.chip.addEventListener(`click`,()=>this.toggle()),this.el.addEventListener(`click`,e=>{e.target===this.el&&this.hide()}),addEventListener(`keydown`,e=>{e.code===`Escape`&&this.open&&(e.stopImmediatePropagation(),this.hide())},!0),setInterval(()=>{this.renderChip(),this.open&&this.net.online&&this.renderPlayers()},1e3),this.renderChip()}setUrl(e){try{let t=new URL(location.href);e?t.searchParams.set(`sala`,e):t.searchParams.delete(`sala`),history.replaceState(null,``,t)}catch{}}link(){return`${location.origin}${location.pathname}?sala=${this.net.room}`}setStatus(e){this.status=e,this.renderChip(),this.open&&this.render()}toggle(){this.open?this.hide():this.show()}show(){this.open=!0,document.exitPointerLock?.(),this.el.classList.remove(`hidden`),this.render()}hide(){this.open=!1,this.el.classList.add(`hidden`)}join(e){e=jd(e),e&&(this.net.join(e),this.setUrl(e),this.renderChip(),this.open&&this.render())}leave(){this.net.leave(),this.remotes.clear(),this.setUrl(null),this.render(),this.renderChip()}renderChip(){let e=this.remotes.count+1,t;t=this.net.online?this.status===`conectado`?`🌐 Sala ${Rd(this.net.room)} · ${e} ${e===1?`jugador`:`jugadores`}`:`🌐 Sala ${Rd(this.net.room)} · conectando…`:`🌐 <b>L</b> jugar en línea`,t!==this.chipText&&(this.chipText=t,this.chip.innerHTML=t,this.chip.classList.toggle(`on`,this.net.online))}render(){let e=this.net.online,t=this.el.querySelector(`.box`);t.innerHTML=`
      <h3>Jugar en línea</h3>
      <label>Tu apodo <input id="on-name" maxlength="16" value="${Rd(this.name)}" autocomplete="off"></label>
      ${e?`
        <p class="st">Sala <b>${Rd(this.net.room)}</b> · ${this.status===`conectado`?`conectado`:`conectando…`}</p>
        <label>Enlace para invitar <span class="row"><input id="on-link" readonly value="${Rd(this.link())}"><button id="on-copy">Copiar</button></span></label>
        <div id="on-players"></div>
        <button id="on-leave" class="ghost">Salir de la sala</button>
      `:`
        <button id="on-create" class="main">Crear una sala</button>
        <label>o entra a la sala de alguien <span class="row"><input id="on-code" maxlength="12" placeholder="CÓDIGO" autocomplete="off"><button id="on-join">Entrar</button></span></label>
      `}
      <p class="note">Mándale el enlace a tus amigos: quien lo abra entra a tu sala. Se ven entre ustedes, sus carros y en el mapa; el tráfico, los peatones y la Policía son los de cada uno.</p>
      <button id="on-close" class="ghost">Cerrar <small>(Esc)</small></button>`;let n=e=>t.querySelector(e),r=n(`#on-name`);if(r.addEventListener(`input`,()=>{this.name=zd(r.value)||`Jugador`;try{localStorage.setItem(`gta-bogota-apodo`,this.name)}catch{}}),n(`#on-close`).addEventListener(`click`,()=>this.hide()),e)n(`#on-copy`).addEventListener(`click`,async()=>{let e=n(`#on-link`);try{await navigator.clipboard.writeText(e.value)}catch{e.select(),document.execCommand?.(`copy`)}n(`#on-copy`).textContent=`¡Copiado!`}),n(`#on-link`).addEventListener(`focus`,e=>e.target.select()),n(`#on-leave`).addEventListener(`click`,()=>this.leave()),this.renderPlayers();else{n(`#on-create`).addEventListener(`click`,()=>this.join(Ad()));let e=()=>{jd(n(`#on-code`).value)&&this.join(n(`#on-code`).value)};n(`#on-join`).addEventListener(`click`,e),n(`#on-code`).addEventListener(`keydown`,t=>{t.code===`Enter`&&e()})}}renderPlayers(){let e=this.el.querySelector(`#on-players`);if(!e)return;let t=this.where(),n=this.remotes.list(),r=`<div class="pl"><i style="background:#ffd23f"></i><span>${Rd(this.name)} <small>(tú)</small></span></div>`+(n.length?n.map(e=>{let n=Math.hypot(e.x-t.x,e.z-t.z);return`<div class="pl"><i style="background:${e.color}"></i><span>${Rd(e.name)} <small>${n<1e3?`${Math.round(n)} m`:`${(n/1e3).toFixed(1)} km`}${e.direct?``:` · conexión por relevo`}</small></span><button data-id="${Rd(e.id)}">Ir allá</button></div>`}).join(``):`<div class="pl empty">Todavía no hay nadie más. Comparte el enlace.</div>`);if(!(r===this.playersHtml&&e.childElementCount)){this.playersHtml=r,e.innerHTML=r;for(let t of e.querySelectorAll(`button`))t.addEventListener(`click`,()=>{let e=this.remotes.list().find(e=>e.id===t.dataset.id);e&&(this.hide(),this.teleport(e))})}}},Vd=document.getElementById(`loading`),Hd=document.getElementById(`loading-text`),Ud=document.getElementById(`loading-bar`),Wd=(e,t)=>{Hd.textContent=e,Ud.style.width=`${Math.round(t*100)}%`},Gd=new Ui({antialias:!0,powerPreference:`high-performance`});Gd.setPixelRatio(Math.min(devicePixelRatio,2)),Gd.setSize(innerWidth,innerHeight),Gd.shadowMap.enabled=!0,Gd.shadowMap.type=1,Gd.toneMapping=4,Gd.toneMappingExposure=1,document.getElementById(`app`).appendChild(Gd.domElement);var Kd=new we,qd=new Te(62,innerWidth/innerHeight,.5,3e4),Jd=new S(-.5,.72,.42).normalize();fd(Jd);var Yd=bu(Jd),Xd=Yd.mesh;Kd.add(Xd),Kd.fog=new j(Yd.horizon,400,5200),Kd.background=Yd.horizon,Kd.environment=xu(Gd,Jd),new Pu().load(`./assets/tex/kloofendal_48d_partly_cloudy_puresky.hdr`,e=>{e.mapping=303;let t=new Yt(Gd);Kd.environment=t.fromEquirectangular(e).texture,t.dispose(),e.dispose()}),Kd.environmentIntensity=.5;var Zd=new M(`#d6e4f2`,`#6b604f`,.3);Kd.add(Zd);var Qd=new n(`#ffeed6`,4.4),$d=new dd({scene:Kd,camera:qd,sunDir:Jd,sun:Qd}),ef=new Uu(Gd,new ge(innerWidth,innerHeight,{type:g,samples:4,depthTexture:new Re(innerWidth,innerHeight)}));ef.addPass(new Wu(Kd,qd));var tf=new Cd(Kd,qd,Gd,.5);ef.addPass(tf);var nf=new Ku(new h(innerWidth/2,innerHeight/2),.26,.55,.9);ef.addPass(nf),ef.addPass(new Ju),ef.addPass(wd());var rf={ultra:{name:`ULTRA`,post:!0,pr:2,shadow:4096,shadowFar:420,ao:.75,scale:1,fog:5600,peds:230,cars:170},alta:{name:`ALTA`,post:!0,pr:1.5,shadow:2048,shadowFar:320,ao:.5,scale:1,fog:5200,peds:230,cars:170},media:{name:`MEDIA`,post:!0,pr:1,shadow:1536,shadowFar:240,ao:0,scale:.85,fog:4600,peds:170,cars:130},baja:{name:`BAJA`,post:!1,pr:.85,shadow:1024,shadowFar:150,ao:0,scale:.65,fog:3500,peds:110,cars:90}},af=[`ultra`,`alta`,`media`,`baja`];function of(){try{let e=Gd.getContext(),t=e.getExtension(`WEBGL_debug_renderer_info`),n=t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):``;if(/SwiftShader|llvmpipe|Basic Render|Software/i.test(n))return`baja`;if(/RTX (30[6-9]|40|50)\d|RX (6[7-9]|7[6-9]|9)\d{2}|Apple M\d (Pro|Max|Ultra)/i.test(n))return`ultra`;if(/NVIDIA|GeForce|RTX|GTX|Radeon RX|Radeon Pro|Arc|Apple M\d/i.test(n))return`alta`;if(/Intel|UHD|Iris|Mali|Adreno|PowerVR|Vega \d Graphics|Radeon\(TM\) Graphics/i.test(n)&&!/Arc/i.test(n))return`media`}catch{}return(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4?`media`:`alta`}var sf=of(),cf=!1;try{let e=localStorage.getItem(`gta-bogota-calidad`);rf[e]&&(sf=e,cf=!0)}catch{}var lf={streamer:null,peds:null,traffic:null},uf=!0,df=1,ff=()=>Math.min(devicePixelRatio,rf[sf].pr);function pf(){let e=rf[sf];uf=e.post,$d.configure({far:e.shadowFar,size:e.shadow}),tf.enabled=e.ao>0,e.ao>0&&tf.setScale(e.ao),Kd.fog.far=e.fog,lf.streamer&&(lf.streamer.scale=e.scale),lf.peds&&(lf.peds.max=e.peds),lf.traffic&&(lf.traffic.maxCars=e.cars),Gd.setPixelRatio(ff()*df),ef.setPixelRatio(Gd.getPixelRatio()),ef.setSize(innerWidth,innerHeight)}pf(),Wd(`Descargando el mapa de Bogotá…`,.02);var[mf,hf]=await Promise.all([fetch(`./map.json`).then(e=>{if(!e.ok)throw Error(`mapa: ${e.status}`);return e.json()}),fetch(`./terrain.bin`).then(e=>{if(!e.ok)throw Error(`terreno: ${e.status}`);return e.arrayBuffer()})]);za(mf);var gf=Ki(),_f=new yc(mf.terrain,hf),vf=new ja(mf.roads),{collision:yf,labels:bf,updateSignals:xf,poiLabels:Sf,streamer:Cf,lodList:wf,mats:Tf}=await zo(Kd,mf,gf,Wd,{terrain:_f,roadIndex:vf});lf.streamer=Cf,pf(),await Cf.prepare(mf.spawn.x,mf.spawn.z,e=>Wd(`Construyendo la ciudad alrededor`,.82+e*.12));var Ef=new pu(mf),Df=new mu(Kd,Ef,vf,(e,t)=>_f.heightAt(e,t)),Of=new Dc(Kd),kf=new Oc(Kd,Of),Af=new _u,jf=new Rl(Kd,mf,{terrain:_f,roadIndex:vf,collision:yf}),Mf={heightAt:(e,t)=>Math.max(_f.heightAt(e,t),jf.surfaceAt(e,t))},Nf=[],Pf=null,J=null;function Ff(e,t,n,r,i){let a=new Ls(yf,Mf,e);a.place(n,r,i);let o=Ps(e,t,Rf);Kd.add(o.car);let s={kind:e,color:t,phys:a,...o};for(Nf.push(s);Nf.length>4;){let e=Nf.find(e=>e!==Pf&&e!==s);Kd.remove(e.car),Nf.splice(Nf.indexOf(e),1)}return s}Wd(`TransMilenio`,.97);var If=new yl(Kd,mf,{hf:(e,t)=>_f.heightAt(e,t),collision:yf,atlas:new yo}),Lf=new hc(mf,[...bf,...If.labels()],mf.pois),Rf=new qc(Kd,mf,_f);Rf.collision=yf,Rf.fx=Of,await Rf.loadExtraVehicles(),await Rf.loadBusesAndMotos();var zf=new rl(Kd,Rf,_f);lf.peds=zf,lf.traffic=Rf,pf(),Pf=Ff(`taxi`,`#f5c518`,mf.spawn.x,mf.spawn.z,mf.spawn.heading),J=Pf.phys;var Bf=new vc,Y=new ll(yf,Mf,Ef);Wd(`Personajes`,.985);var Vf=await new cc().load(),Hf=Vf.create(`m_hoodie`),Uf={group:Hf.root,legL:new ht,legR:new ht,armL:new ht,armR:new ht};Uf.group.visible=!1,Kd.add(Uf.group),zf.setAvatars(Vf),If.setPassengers(Vf);var X=new Il({scene:Kd,map:mf,chars:Vf,ground:Mf,collision:yf,traffic:Rf,flash:e=>xp(e)});function Wf(e){let t=Uf.group.visible;Kd.remove(Uf.group),Hf=Vf.create(e),Uf.group=Hf.root,Uf.group.visible=t,Kd.add(Uf.group);try{localStorage.setItem(`gta-bogota-personaje`,e)}catch{}}try{let e=localStorage.getItem(`gta-bogota-personaje`);e&&Wf(e)}catch{}var Gf=new Ul(e=>xp(e));for(let e of[`pointerdown`,`keydown`])addEventListener(e,()=>Gf.start(),{once:!0});var Kf=new Bl(Vf,e=>{Gf.start(),Wf(e),qf||(qf=!0,Dp.show({first:!0}))}),qf=!1;Kf.canCancel=()=>qf;var Jf=new us({scene:Kd,sky:Yd,sun:Qd,hemi:Zd,fog:Kd.fog,sfx:Af,flash:e=>xp(e)});Jf.setWetSurfaces([{m:Tf.road,rough:.16,dark:.8,env:3},{m:Tf.walk,rough:.28,dark:.82,env:1.9},{m:Tf.path,rough:.38,dark:.85,env:1.5}]);var Yf=new Nu({scene:Kd,chars:Vf,terrain:_f,collision:yf,traffic:Rf,sfx:Af,flash:e=>xp(e),hurt:(e,t)=>Zf.damage(e,t)}),Xf=new ru({scene:Kd,chars:Vf,map:mf,traffic:Rf,collision:yf,terrain:_f,roadIndex:vf,flash:e=>xp(e),sfx:Af}),Zf=new Kl({flash:e=>xp(e),onDeath:e=>Lm(e)}),Z=new Xl({scene:Kd,chars:Vf,peds:zf,collision:yf,terrain:_f,fx:Of,sfx:Af,life:Zf,economy:X,flash:e=>xp(e),report:(e,t,n={})=>Xf.crime(e,t,{...n,permit:Z.permit})||Jm(e,t,n),policeNear:(e,t,n)=>Xf.near(e,t,n)}),Qf=hu();Qf.rotation.order=`YXZ`;var $f=gu(),ep=new U(new Qe(2.6,3.6,40).rotateX(-Math.PI/2),new I({color:`#ffd23f`,transparent:!0,opacity:.9,depthWrite:!1,side:2}));ep.renderOrder=20;{let e=new U(new vt(.35,.35,16,12,1,!0).translate(0,8,0),ep.material);e.renderOrder=20,ep.add(e)}ep.visible=!1,Kd.add(Qf,$f,ep);var Q=!1,$=null,tp=()=>$?If.actorFor($):Q?Y:J,np=e=>e.n.replace(/^Temporal /,``),rp={taxi:`el taxi`,hatch:`el carro`,sedan:`el carro`,suv:`la camioneta`,"suv-luxury":`la camioneta`,van:`la furgoneta`,delivery:`el camión de reparto`,ambulance:`la ambulancia`,truck:`el camión`,moto:`la moto`};function ip(e=``){return rp[e]?rp[e]:e.startsWith(`moto`)?`la moto`:/suv/.test(e)?`la camioneta`:/taxi/.test(e)?`el taxi`:`el carro`}function ap(){let e=null,t=4.2;for(let n of Nf){let r=Math.hypot(Y.pos.x-n.phys.pos.x,Y.pos.z-n.phys.pos.z);r<t&&(t=r,e={own:n,kind:n.kind})}for(let n of Rf.agents){if(n.bus||n.dead||!(Ns.includes(n.kind)||op(n.kind)))continue;let r=Math.hypot(Y.pos.x-n.x,Y.pos.z-n.z);r<t+.5&&(t=r,e={agent:n,kind:n.kind})}return e}var op=e=>typeof e==`string`&&e.startsWith(`moto-`)&&e!==`moto-vacia`;function sp(e){Pf=e,J=e.phys,Q=!1,Uf.group.visible=!1,qp=J.heading,Jp=0,Lf.setMode(!1)}var cp=[];function lp(e){let t=Math.atan2(e.tx,e.tz),n=Ff(op(e.kind)?`moto`:e.kind,op(e.kind)?`#c8102e`:e.color,e.x,e.z,t);n.phys.vx=e.tx*e.speed,n.phys.vz=e.tz*e.speed,e.dead=!0,Rf.releaseClaim(e);let r=Math.cos(t),i=-Math.sin(t),a=Vf.create(e.police?`police`:tc[Math.floor(Math.random()*tc.length)]);a.root.position.set(e.x+r*1.8,_f.heightAt(e.x,e.z)+.2,e.z+i*1.8),a.root.rotation.y=Math.atan2(r,i)+(Math.random()-.5)*.8,Kd.add(a.root),cp.push({a,t:7}),sp(n),e.kind===`moto-rappi`?e.robbed?xp(`Tomaste la moto de un Rappi (ya le habías quitado el domicilio)`):xp(`Tomaste la moto de un Rappi y te quedaste con el domicilio: ${X.stealOrder().n} · V para comerlo`):e.police&&Z.report(`hurto_policia`,Y.pos,{civ:!1,witness:!0}),e.kind===`moto-rappi`?Z.report(`hurto`,Y.pos,{civ:!0}):e.police||Z.report(`hurto`,Y.pos,{civ:!0}),e.kind!==`moto-rappi`&&xp(`Tomaste ${ip(e.kind)}`)}function up(){if(!Dp.open){if(Q){let e=ap();if(!e){xp(`No hay ningún vehículo cerca`);return}e.own?sp(e.own):lp(e.agent);return}{if(Math.abs(J.speed)>3)return;let e=Math.cos(J.heading),t=-Math.sin(J.heading),n=1;yf.raycast(J.pos.x,J.pos.z,J.pos.x+e*2,J.pos.z+t*2)&&(n=-1),Y.place(J.pos.x+e*1.7*n,J.pos.z+t*1.7*n,J.heading),J.vx=J.vz=0,Q=!0}Uf.group.visible=Q,qp=tp().heading,Jp=0,Lf.setMode(Q)}}function dp(){$&&($.rider=!1),$=null,Y.surface=null,Q=!1,Uf.group.visible=!1,Lf.setMode(!1)}function fp(){if(!(Dp.open||X.uiOpen||Kf.open)){if($){$.dwell>1?hp():xp(`Espera a que el bus pare en una estación`);return}if(Q&&Y.surface){let e=If.boardable(Y.surface.station,Y.pos);e?mp(e):xp(`Párate junto a la puerta cuando el bus esté detenido`);return}up()}}function pp(){if(Dp.open||$||X.uiOpen||Kf.open||Fm>0||Bm>0)return;if(Q&&!Y.surface){let e=km();if(e){e.use();return}}if(!Q){If.stationNear(J.pos.x,J.pos.z)&&xp(`Bájate del taxi (F) para entrar a la estación`);return}if(Y.surface){let e=Y.surface.station,t=If.exitPoint(e);Y.surface=null,Y.place(t.x,t.z,t.heading),qp=t.heading,xp(`Saliste de la estación ${np(e)}`);return}let e=If.stationNear(Y.pos.x,Y.pos.z);if(!e)return;let t=If.platformPoint(e,12,0);Y.place(t.x,t.z,t.heading+Math.PI),Y.surface=If.platformSurface(e),Y.pos.y=Y.surface.y,qp=Y.heading,xp(`Pasaste el torniquete con tu TuLlave · Estación ${np(e)}`)}function mp(e){$=e,e.rider=!0,Uf.group.visible=!0,wp=0,Xp=!0,Lf.setMode(!1),qp=If.actorFor(e).heading,Jp=0,xp(`Vas en TransMilenio hacia ${np(If.terminusOf(e.dir))}`)}function hp(e){let t=$,n=t.at;$=null,t.rider=!1;let r=If.platformPoint(n,t.s-n.s-t.dir*4,t.dir*1.8);Y.place(r.x,r.z,r.heading+(t.dir>0?-Math.PI/2:Math.PI/2)),Y.surface=If.platformSurface(n),Y.pos.y=Y.surface.y,Uf.group.visible=!0,Uf.group.rotation.x=0,Uf.armR.rotation.x=0,wp=0,Lf.setMode(!0),qp=Y.heading,xp(e||`Te bajaste en ${np(n)}`)}var gp=document.getElementById(`prompt`),_p=``;function vp(){let e=``;if($){if($.dwell>1)e=`<b>F</b> bajarte en ${np($.at)}`;else{let t=If.nextStation($);e=t?`Próxima estación: ${np(t)}`:``}}else if(Q&&Y.surface){let t=If.boardable(Y.surface.station,Y.pos),n=Y.surface.station,r=!t&&If.buses.some(e=>e.at===n&&e.dwell>1&&n!==If.terminusOf(e.dir));e=t?`<b>F</b> subir al bus hacia ${np(If.terminusOf(t.dir))}`:r?`Hay un bus parado: camina hasta sus puertas, en el borde de la plataforma · <b>E</b> salir`:`Espera el bus en el borde de la plataforma · <b>E</b> salir`}else if(Q){let t=If.stationNear(Y.pos.x,Y.pos.z),n=km();if(n)e=n.prompt;else if(t)e=`<b>E</b> entrar a la estación ${np(t)}`;else if(Z.target&&Z.weapon===`pistol`)e=`<b>Clic / X</b> disparar`;else if(!Y.climb&&!Y.airborne&&Y.ledgeAhead())e=`<b>Espacio</b> trepar`;else{let t=ap();t&&(e=t.own?`<b>F</b> subirte a ${ip(t.kind)}`.replace(` a el `,` al `):`<b>F</b> tomar ${ip(t.kind)}`)}}e!==_p&&(_p=e,gp.innerHTML=e,gp.classList.toggle(`show`,!!e))}var yp=document.getElementById(`flash`),bp=0;function xp(e){yp.textContent=e,yp.classList.add(`show`),clearTimeout(bp),bp=setTimeout(()=>yp.classList.remove(`show`),1800)}function Sp(){if(Q)return;let e=vf.nearest(J.pos.x,J.pos.z,2e3,e=>e.r>=2);e&&J.place(e.x,e.z,e.heading)}var Cp=[{dist:8.5,height:3.4,look:1.4},{dist:15,height:6.5,look:1.6},{dist:.2,height:1.45,look:1.35,hood:!0}],wp=0,Tp=[{dist:4.2,height:2.3,look:1.5},{dist:8,height:4.5,look:1.4}];Bf.on(`KeyR`,Sp),Bf.on(`KeyF`,fp),Bf.on(`Enter`,fp),Bf.on(`KeyE`,pp),Bf.on(`KeyC`,()=>{wp=(wp+1)%($?Ep.length:Cp.length)});var Ep=[{interior:!0},{dist:9,height:3.2,look:2.2,side:!0},{dist:17,height:6.5,look:2.4},{dist:.2,height:2.6,look:2.4,hood:!0,ahead:5.4}];Bf.on(`KeyM`,()=>Lf.toggleBig()),Bf.on(`KeyH`,()=>document.getElementById(`help`).classList.toggle(`hidden`)),Bf.on(`KeyG`,()=>{sf=af[(af.indexOf(sf)+1)%af.length],cf=!0;try{localStorage.setItem(`gta-bogota-calidad`,sf)}catch{}pf(),xp(`Gráficos: calidad ${rf[sf].name}`),rm=0});var Dp=new Yc({hud:Lf,map:mf,roadIndex:vf,labels:Lf.labels,pois:mf.pois,onPick:e=>Op(e),canCancel:()=>qf&&!kp,warning:()=>vm.active?`Estás en la misión «${vm.active.title}»: si cambias de lugar lo más probable es que la pierdas.`:``});function Op(e){(Q||$)&&dp(),J.wrecked&&(sp(Ff(`taxi`,`#f5c518`,e.x,e.z,e.heading??0)),xp(`Tu vehículo quedó destruido: aquí tienes un taxi nuevo`)),J.place(e.x,e.z,e.heading??0),Xp=!0,qp=J.heading,Rf.agents=Rf.agents.filter(e=>e.mission),Rf.claims=new Map,zf.peds=[],Ap(e.x,e.z)}var kp=!1;async function Ap(e,t){Cf.missing(e,t)<=3||(kp=!0,document.exitPointerLock?.(),Vd.style.transition=`none`,Vd.classList.remove(`done`),Vd.offsetWidth,Vd.style.transition=``,Wd(`Cargando la zona…`,0),await Cf.prepare(e,t,e=>Wd(`Cargando la zona…`,e)),Vd.classList.add(`done`),kp=!1,Xp=!0)}Bf.on(`KeyN`,()=>Gf.nextStation()),Bf.on(`KeyO`,()=>Gf.toggle()),Bf.on(`KeyP`,()=>xp(Af.toggle()?`🔊 Efectos de sonido prendidos · P para apagar`:`🔇 Efectos de sonido apagados · P para prender`)),Bf.on(`KeyV`,()=>{!X.uiOpen&&!Dp.open&&!Kf.open&&Fm<=0&&Bm<=0&&X.eatOrder()}),Bf.on(`KeyK`,()=>{!Dp.open&&!X.uiOpen&&Kf.show()}),Bf.on(`KeyT`,()=>{Dp.open||X.uiOpen||Kf.open||(document.exitPointerLock?.(),Dp.show())});var jp=new Ld({scene:Kd,chars:Vf,traffic:Rf,collision:yf,ground:Mf,sfx:Af,flash:e=>xp(e)}),Mp=new Md({onState:(e,t,n)=>jp.apply(e,t,n),onLeave:e=>jp.remove(e),onStatus:e=>Np.setStatus(e),onEvent:(e,t)=>{t.k!==`hit`||!Q||$||Fm>0||Bm>0||Zf.dead||(Hf.play(`hit`),Zf.damage(z.clamp(+t.dmg||0,0,70),t.w===`shot`?`disparo`:`golpes`))}}),Np=new Bd({net:Mp,remotes:jp,flash:e=>xp(e),where:()=>tp().pos,teleport:e=>{if(Fm>0||Bm>0)return;let t=vf.nearest(e.x+7,e.z+7,500,e=>e.r>=2)||vf.nearest(e.x,e.z,3e3);t&&(Op(t),xp(`Llegaste a donde está ${e.name}`))}});Bf.on(`KeyL`,()=>{!Dp.open&&!X.uiOpen&&!Kf.open&&Np.toggle()});var Pp=0,Fp=0,Ip=e=>Math.round(e*100)/100,Lp=e=>Math.round(e*1e3)/1e3;function Rp(){let e=Q&&!$,t=Uf.group,n={n:Np.name,c:Hf.kind,m:$?2:+!!Q,k:Pf.kind,o:Pf.color,v:[Ip(J.pos.x),Ip(J.pos.y),Ip(J.pos.z),Lp(J.heading),Lp(J.pitch),Lp(J.isMoto?-(J.lean||0):J.roll),Lp(J.steer),Ip(J.speed)],a:(e&&Y.air>.15?1:0)|(e&&Y.chute?2:0)|(Zf.dead||Fm>0?4:0)|(Z.weapon===`pistol`&&Z.pistol?8:0),pu:Pp,sh:Fp};return e?n.f=[Ip(Y.pos.x),Ip(Y.pos.y),Ip(Y.pos.z),Lp(Y.heading),Ip(Math.abs(Y.speed))]:$&&(n.f=[Ip(t.position.x),Ip(t.position.y),Ip(t.position.z),Lp(t.rotation.y),0]),n}setInterval(()=>{Mp.online&&qf&&!Dp.open&&Mp.sendState(Rp())},66),addEventListener(`pagehide`,()=>Mp.leave());function zp(e){let t=Math.sin(J.heading),n=Math.cos(J.heading);for(let r of e){if(Math.abs(r.pos.x-J.pos.x)>12||Math.abs(r.pos.z-J.pos.z)>12||Math.abs(r.pos.y-J.pos.y)>2.5)continue;let e=Math.sin(r.heading),i=Math.cos(r.heading);for(let[a,o]of J.circles)for(let[s,c]of r.circles){let l=J.pos.x+t*a-(r.pos.x+e*s),u=J.pos.z+n*a-(r.pos.z+i*s),d=Math.hypot(l,u),f=o+c;if(d>=f||d<1e-4)continue;let p=l/d,m=u/d,h=r.speed?.5:1;J.pos.x+=p*(f-d)*h,J.pos.z+=m*(f-d)*h;let g=(J.vx-r.vx)*p+(J.vz-r.vz)*m;g<0&&(J.hit(-g*.6,J.pos.x+t*a-p*o,J.pos.z+n*a-m*o),J.vx-=p*g*(.5+h*.6),J.vz-=m*g*(.5+h*.6),J.r+=a*(p*n-m*t)*-g*.5/(J.spec.L*J.spec.L))}}}var Bp=new ul(Gd.domElement,{canLock:()=>!Dp.open&&!Lf.bigOpen&&!Np.open}),Vp=new Tl,Hp=null;Lf.onLocality=e=>{Hp=e},Wd(`Preparando los gráficos`,.99),$d.adopt();try{await Gd.compileAsync(Kd,qd)}catch{}Vd.classList.add(`done`),Kf.show();{let e=jd(new URLSearchParams(location.search).get(`sala`));e&&Np.join(e)}navigator.userActivation?.hasBeenActive&&Gf.start();var Up=new B;Up.connect(document);var Wp={getDelta(){return Up.update(),Up.getDelta()},get elapsedTime(){return Up.getElapsed()}},Gp=new S,Kp=new S,qp=J.heading,Jp=0,Yp=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*Math.min(1,n),Xp=!0,Zp=0,Qp=1/120,$p=1e3/60,em=0,tm=0,nm=[],rm=0,im=0,am=document.getElementById(`pause`),om=!1;function sm(e){om!==e&&(om=e,am.classList.toggle(`hidden`,!e),e?document.exitPointerLock?.():Wp.getDelta())}function cm(){!om&&(Dp.open||X.uiOpen||Kf.open||kp||Bp.locked||Np.open)||om&&(Np.open||Dp.open||Kf.open||X.uiOpen)||sm(!om)}Bf.on(`Escape`,cm),am.addEventListener(`click`,()=>sm(!1)),addEventListener(`blur`,()=>{!Dp.open&&!Kf.open&&!kp&&!X.uiOpen&&!Np.open&&sm(!0)});var lm=document.getElementById(`fps`),um=!1,dm=0,fm=0;Bf.on(`F3`,()=>{um=!um,lm.classList.toggle(`hidden`,!um)});var pm=12;function mm(e){dm+=e,fm++,!(dm<500)&&(lm.textContent=`${Math.round(fm*1e3/dm)} FPS · ${rf[sf].name} · ${Math.round(df*100)}%`,dm=0,fm=0)}function hm(e,t=!1){if(t||requestAnimationFrame(hm),e-em<$p*.8)return;let n=e-em;if(em=e,om)return;if(tm++,um&&n<500&&mm(n),pm>0&&!Dp.open&&!Kf.open&&!kp&&(pm-=n/1e3)<=0&&document.getElementById(`help`).classList.add(`hidden`),!document.hidden&&n<100&&nm.push(n),nm.length>=150){let e=nm.slice().sort((e,t)=>e-t),t=e[Math.floor(e.length*.1)],n=nm.reduce((e,t)=>e+t,0)/nm.length,r=df;n>t*1.2?df=Math.max(.7,df-.1):n<t*1.06&&(df=Math.min(1,df+.05));let i=df!==r;n>t*1.25&&r<=.700001&&!kp?rm++:n<t*1.12&&(rm=0),rm>=3&&!cf&&sf!==`baja`&&(sf=af[af.indexOf(sf)+1],rm=0,df=.85,i=!0,xp(`Calidad ajustada a ${rf[sf].name} para que el juego vaya fluido (G para cambiarla)`)),i&&pf(),nm.length=0}let r=im||Math.min(Wp.getDelta(),.1),i=Dp.open||X.uiOpen||Kf.open||Fm>0||Bm>0||kp||Np.open,a=i?{throttle:0,brake:0,steer:0,handbrake:!0,lookBack:!1}:Bf.read();X.tired&&(a.run=!1,a.throttle*=.5),Zp+=r;let o={throttle:0,brake:0,steer:0,handbrake:!0};if(Bp.stick(a.camX||0,a.camY||0,r),Q&&!$){let e=a.throttle-a.brake,t=a.steer,n=Math.sin(qp),r=Math.cos(qp),i=n*e-r*t,o=r*e+n*t,s=Math.hypot(i,o);s>1&&(i/=s,o/=s),X.tired&&(i*=.6,o*=.6),a.move={x:i,z:o}}let s=jp.count?jp.obstacles():[],c=s.length?[...Nf.map(e=>e.phys),...s]:Nf.map(e=>e.phys);for(;Zp>=Qp;){for(let e of Nf)e.phys.step(Qp,e===Pf&&!Q&&!$?a:o);s.length&&!Q&&!$&&zp(s),Q&&!$&&Y.step(Qp,a,c),Zp-=Qp}let l=tp();Xm(r,l,a),zf.update(r,l),Rf.update(r,Wp.elapsedTime,l,zf,[...Nf.filter(e=>Q||$||e!==Pf).map(e=>e.phys),...s]);for(let e=cp.length-1;e>=0;e--){let t=cp[e];t.t-=r;let n=t.a.root;n.position.x+=Math.sin(n.rotation.y)*5.2*r,n.position.z+=Math.cos(n.rotation.y)*5.2*r,n.position.y=_f.heightAt(n.position.x,n.position.z)+.26,t.a.setSpeed(5.2,r),t.t<=0&&(Kd.remove(n),cp.splice(e,1))}If.update(r,l),$&&If.updatePassengers(r),Q&&!$?(Y.animate(Uf),Y.climbStarted&&(Y.climbStarted=!1,Hf.play(`interact`)),Y.climb?Hf.update(r):Hf.setSpeed(Math.abs(Y.speed),r,{air:Y.air>.15})):$&&Hf.setSpeed(0,r);let u=$&&If.riderPose();if(u){let e=Uf.group;e.position.set(u.x,u.y,u.z);let t=($.speed-($._lastSpeed??$.speed))/Math.max(r,.001);$._lastSpeed=$.speed,$._sway=z.lerp($._sway||0,z.clamp(-t*.03,-.12,.12),Math.min(1,r*4)),e.rotation.set($._sway,u.yaw,0),Uf.legL.rotation.x=Uf.legR.rotation.x=0,Uf.armL.rotation.x=.1,Uf.armR.rotation.x=Math.PI-.25}$&&$.dwell>1&&$.at===If.terminusOf($.dir)&&hp(`Fin del recorrido: ${np($.at)}`),X.showNear(r,l.pos),i||X.update(r,{P:l.pos,onFoot:Q&&!$,running:Q&&a.run&&Y.speed>3,driving:!Q&&!$,safe:!!Y.surface}),Gf.setContext(!Q&&!$),Gf.update(r),vp();for(let e of Nf){let t=e.phys;e.car.position.set(t.pos.x,t.pos.y,t.pos.z),e.car.rotation.set(-t.pitch,t.heading,t.isMoto?-(t.lean||0):t.roll),e.body.rotation.x=t.isMoto?0:z.clamp(t.accelVis*.006*t.spec.h,-.06,.06),e.body.rotation.z=t.isMoto?0:z.clamp(-(t.latAccel||0)*.008*t.spec.h,-.07,.07);for(let n of e.wheels)n.wheel.rotation.x=t.wheelSpin,n.front&&(n.pivot.rotation.y=t.steer)}if(!Q&&!$&&J.isMoto){let e=Uf.group;e.visible=!0,e.rotation.order=`YXZ`,e.position.set(J.pos.x-Math.sin(J.heading)*.25,J.pos.y+.12,J.pos.z-Math.cos(J.heading)*.25),e.rotation.set(0,J.heading,-(J.lean||0)),Hf.pose(`drive`),Hf.update(r)}else!Q&&!$&&(Uf.group.visible=!1);let d=$?Ep[wp%Ep.length]:Q?Y.chute?{dist:10,height:3.5,look:3.2}:Tp[wp%Tp.length]:Cp[wp];if(!Q&&!$&&!d.hood){let e=J.isMoto?.65:z.clamp(J.spec.len/4.2,.9,1.9);d={...d,dist:d.dist*e,height:d.height*(J.isMoto?.75:Math.sqrt(e))}}let f=Q&&!$,p=a.lookBack?Math.PI:0,m=Bp.consumeYaw(),h;f?(qp+=m,Y.chute?qp=Yp(qp,Y.heading,r*(Bp.idle(500)?3.5:1.2)):Bp.idle()&&Math.abs(Y.speed)>.5&&(qp=Yp(qp,Y.heading,r*1.2)),h=qp+p):(qp=Yp(qp,l.heading+p,r*(d.hood||p?20:4)),Jp+=m,Bp.idle()&&Math.abs(l.speed)>2&&(Jp=Yp(Jp,0,r*2.5),Bp.pitchOff*=Math.exp(-r*2.5)),h=qp+Jp);let g=Math.sin(h),_=Math.cos(h),v=new S(l.pos.x,l.pos.y+(d.look||0),l.pos.z),y,b=!1;if(d.interior&&u){let e=u.yaw+z.clamp(Math.atan2(Math.sin(h-u.yaw),Math.cos(h-u.yaw)),-1,1),t=new S(u.x,u.y+1.7,u.z),n=2.1;y=new S(t.x-Math.sin(e)*n,t.y+.05+z.clamp(Bp.pitchOff,-.5,.3)*.3,t.z-Math.cos(e)*n),v.set(t.x+Math.sin(e)*4,t.y-.1-Bp.pitchOff*1.5,t.z+Math.cos(e)*4),Gp.copy(y),Xp=!1,b=!0}else if(d.side&&u){let e=h+Math.PI/2*.72;y=new S(u.x-Math.sin(e)*d.dist,u.y+1.3,u.z-Math.cos(e)*d.dist),v.set(u.x,u.y+1.4,u.z),b=!0}else if(d.hood){let e=d.ahead||.2;y=new S(l.pos.x+Math.sin(l.heading)*e,l.pos.y+d.height,l.pos.z+Math.cos(l.heading)*e)}else{let e=Math.hypot(d.dist,d.height-d.look)*Bp.zoom,t=z.clamp(Math.atan2(d.height-d.look,d.dist)+Bp.pitchOff,-.25,1.35);y=new S(v.x-g*Math.cos(t)*e,v.y+Math.sin(t)*e,v.z-_*Math.cos(t)*e);let n=f&&Y.pos.y>_f.heightAt(Y.pos.x,Y.pos.z)+3,r=null;if(!n){let e=-(y.z-v.z),t=y.x-v.x,n=Math.hypot(e,t)||1;for(let i of[0,.55,-.55]){let a=e/n*i,o=t/n*i,s=yf.raycast(v.x+a*.3,v.z+o*.3,y.x+a,y.z+o);s&&(!r||s.t<r.t)&&(r=s)}}if(r){let e=Math.max(.12,r.t-.08);y.set(v.x+(y.x-v.x)*e,v.y+(y.y-v.y)*e,v.z+(y.z-v.z)*e),b=!0}y.y=Math.max(y.y,_f.heightAt(y.x,y.z)+.6)}let x=d.hood||b?30:Bp.idle(250)?8:18;if(Xp?(Gp.copy(y),Xp=!1):d.interior||Gp.lerp(y,Math.min(1,r*x)),qd.position.copy(Gp),d.interior||d.side)Kp.copy(v);else if(d.hood){let e=Bp.pitchOff*.8;Kp.set(Gp.x+g*Math.cos(e)*10,Gp.y-Math.sin(e)*10-.6,Gp.z+_*Math.cos(e)*10)}else Kp.set(v.x+g*(f?1.2:3),v.y,v.z+_*(f?1.2:3));qd.lookAt(Kp),Pf.car.visible=Q||$||!d.hood,qd.fov=f?60:$?d.interior?70:64:62+Math.min(14,Math.abs(J.speed)*.35),qd.near=d.interior?.06:.5,qd.updateProjectionMatrix(),jp.count&&jp.update(r,qd,l.pos),xf(Wp.elapsedTime),Jf.update(r,qd,rf[sf].fog),Yf.update(r,l.pos),Xd.position.copy(qd.position),Yd.uniforms.time.value=Wp.elapsedTime,_m(),kp||Cf.update(l.pos.x,l.pos.z,3),tm%15==0&&gm(qd.position),tm%3==0&&Lf.update(l,vf,Q||$?J.pos:null),!kp&&(Hp&&qf&&!Dp.open&&!Kf.open&&(Vp.show(Hp),Hp=null),$d.update(tm),uf?ef.render():Gd.render(Kd,qd))}function gm(e){for(let t of wf){let n=Math.hypot(t.x-e.x,t.z-e.z)-t.r;t.mesh.visible=t.lod===`near`?n<180:t.lod===`far`?n>=180&&n<t.max:n<t.max}}requestAnimationFrame(hm);function _m(){let e=innerWidth,t=innerHeight;if(!e||!t)return;let n=Gd.getSize(new h);(n.x!==e||n.y!==t)&&(qd.aspect=e/t,Gd.setSize(e,t),ef.setSize(e,t),nf.resolution.set(e/2,t/2),$d.refresh())}addEventListener(`resize`,_m);var vm=new su({scene:Kd,map:mf,chars:Vf,traffic:Rf,roadIndex:vf,collision:yf,terrain:_f,sfx:Af,economy:X,police:Xf,combat:Z,life:Zf,roofAccess:Df,walker:Y,flash:e=>xp(e),api:{playerPos:()=>tp().pos,onFoot:()=>Q&&!$,vehicle:()=>!Q&&!$?Pf:null,spawnVehicle:(e,t,n,r,i)=>Ff(e,t,n,r,i),report:e=>Z.report(e,tp().pos,{civ:!0})}});function ym(e){let t=Vf.create(`m_worker`),n=e.x-Math.sin(e.yaw)*.6,r=e.z-Math.cos(e.yaw)*.6;t.root.position.set(n,_f.heightAt(n,r)+.26,r),t.root.rotation.y=e.yaw+Math.PI,t.die(),Kd.add(t.root),Z.corpses.push({a:t,t:0});let i=Math.sin(e.yaw)*e.speed,a=Math.cos(e.yaw)*e.speed;e.kind=`moto-vacia`,e.color=`#ff441f`,Rf.makeLoose(e,i*.6,a*.6,(Math.random()-.5)*2)}function bm(){let e=[];for(let t of Rf.agents)t.kind!==`moto-rappi`||t.loose||t.dead||Math.hypot(t.x-Y.pos.x,t.z-Y.pos.z)>45||e.push({get x(){return t.x},get z(){return t.z},get alive(){return t.kind===`moto-rappi`&&!t.loose&&!t.dead},hit(e){t.robbed||(t.robbed=!0,xp(`¡Le quitaste el domicilio! ${X.stealOrder().n} · V para comerlo`)),t.rhp=(t.rhp??60)-e,t.stunned=1.5,t.speed=0,t.rhp<=0&&ym(t)}});return e}Z.getExtras=()=>[...vm.extras(),...X.thiefTarget(),...Xf.targets(),...bm(),...jp.targets((e,t)=>Mp.sendEvent(e,t))],Lf.markers=()=>{let e=vm.markers();for(let t of Xf.units())(t.moto?.chase||t.guard?.state===`chase`)&&e.push({type:`police`,x:t.x,z:t.z});let t=Yf.marker();t&&e.push(t);for(let t of Df.active.slice(0,6))e.push({type:`roof`,x:t.access.door.x,z:t.access.door.z});for(let t of jp.markers())e.push(t);let n=X.thief;return n&&n.state!==`leave`&&e.push({type:`police`,x:n.x,z:n.z}),e};var xm=(mf.hospitals||[]).map(e=>{let t=vf.nearest(e.x,e.z,160,e=>e.r>=2);if(!t)return{...e,door:{x:e.x,z:e.z,yaw:0}};let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r)||1,a=t.road.w/2+2.2;return yf.raycast(t.x,t.z,t.x+n/i*a,t.z+r/i*a)&&(a=t.road.w/2+.6),{...e,door:{x:t.x+n/i*a,z:t.z+r/i*a,yaw:Math.atan2(-n,-r)}}}),Sm=Array.from({length:3},()=>{let e=new E(.9,.08,8,30);e.rotateX(Math.PI/2);let t=new U(e,new I({color:`#e0261b`}));return t.visible=!1,Kd.add(t),t}),Cm=(e,t)=>xm.reduce((n,r)=>!n||Math.hypot(r.x-e,r.z-t)<Math.hypot(n.x-e,n.z-t)?r:n,null),wm=document.createElement(`div`);wm.id=`status`,document.getElementById(`eco`).appendChild(wm);var Tm=document.createElement(`div`);Tm.id=`deathmsg`,document.body.appendChild(Tm);function Em(e,t,n){kl.get().show(e,t,{kind:n===`#5aa9ff`?`blue`:`red`,hold:0})}var Dm=``;function Om(){let e=Xf.wanted,t=e?`★`.repeat(e.stars)+`☆`.repeat(5-e.stars):``,n=e&&e.escapeT>1?` <small>escapando ${Math.max(0,Math.ceil(tu(e.stars)-e.escapeT))} s</small>`:``,r=`<div class="w">${Z.weapon===`pistol`&&Z.pistol?`PISTOLA · ${Z.ammo}`:`PUÑOS`}</div>${Z.permit?`<div class="badge">Gente de bien ✔</div>`:``}${X.orders.length?`<div class="badge">🛵 Domicilio ×${X.orders.length} · V comer</div>`:``}${e?`<div class="wanted">${t}${n}</div>`:``}`;r!==Dm&&(Dm=r,wm.innerHTML=r)}function km(){let e=Y.pos,t=vm.nearestGiver(e);if(t)return{prompt:vm.promptFor(t),use:()=>vm.talk(t)};let n=Df.nearest(Y);if(n)return{prompt:Df.promptFor(n),use:()=>Am(n)};let r=Xf.caiAt(e);if(r)return{prompt:`<b>E</b> hablar en el ${r.n}`,use:()=>Mm(r)};let i=xm.find(t=>Math.hypot(t.door.x-e.x,t.door.z-e.z)<3.2);if(i)return{prompt:`<b>E</b> urgencias · ${i.n}`,use:()=>Nm(i)};let a=X.nearest(e);return a?{prompt:X.promptFor(a),use:()=>X.interact(a)}:null}function Am(e){let t=Df.use(e,Y);t.x!=null&&(Y.place(t.x,t.z,t.heading,t.y),qp=t.heading,Xp=!0),xp(t.msg)}var jm=e=>/^CAI\b/i.test(e.n)?e.n:`CAI ${e.n}`;function Mm(e){let t=[],n=Xf.wanted;n&&t.push({label:`Entregarte (fianza ${Fl(n.bail)})`,action:()=>{X.closeDialog(),Um(e)}}),Z.permit?t.push({label:`Recargar munición (gratis)`,disabled:Z.ammo>=60,action:()=>{Z.ammo=60,Z.pistol=!0,Z.save(),X.openDialog(jm(e),`Munición recargada: 60 balas.`,[])}}):t.push({label:`Reclamar arma e insignia «Gente de bien» <small>se necesita tener ${Fl(Ql)} en el bolsillo</small>`,disabled:X.money<Ql,action:()=>{Z.permit=!0,Z.stolen=!1,Z.givePistol(60,!1),Z.weapon=`pistol`,Z.save(),X.openDialog(jm(e),`«Bienvenido, doctor. Con esa plata en el bolsillo usted es <b>gente de bien</b>.» Recibiste una pistola con 60 balas y la insignia <b>Gente de bien ✔</b>. No te costó nada: la plata sigue siendo tuya. Ahora la Policía no te molesta por la violencia contra ciudadanos (robar sí sigue siendo delito). Aquí mismo puedes recargar munición gratis.`,[])}});let r=Z.permit?`«Siga, doctor. ¿En qué le colaboramos?»`:`«Buenas. ¿En qué le podemos colaborar?»<br>Con <b>${Fl(Ql)}</b> en el bolsillo puedes reclamar un arma y la insignia <b>Gente de bien</b>. Tienes ${Fl(X.money)}.`;X.openDialog(jm(e),r,t)}function Nm(e){let t=3e4;X.openDialog(`Urgencias — ${e.n}`,`Salud: ${Math.round(Zf.health)}%. Te pueden curar del todo por ${Fl(t)}. Tienes ${Fl(X.money)}.`,[{label:`Curarme (${Fl(t)})`,disabled:X.money<t||Zf.health>=100,action:()=>{X.money-=t,X.renderHud(),X.save(),Zf.heal(100),X.openDialog(`Urgencias — ${e.n}`,`Quedaste como nuevo. Salud: 100%.`,[])}}])}var Pm=1e4,Fm=0,Im=``;function Lm(e){Im=e,Fm=3.5,Y.frozen=!0,Q&&!$&&Hf.die(),Em(`TE MORISTE`,Gl[e]||``,`#ff5a4f`),vm.fail(`Te moriste`),Xf.clear(),Af.thud()}function Rm(e,t,n){$&&=($.rider=!1,null),Y.surface=null,Q=!0,Y.place(e,t,n),Y.hasChute=Y.chute=!1,Y.frozen=!1,Uf.group.visible=!0,Lf.setMode(!0),qp=n,Jp=0,Xp=!0,Rf.agents=Rf.agents.filter(e=>e.mission),Rf.claims=new Map,zf.peds=[]}function zm(){let e=tp().pos,t=Cm(e.x,e.z),n=t?t.door:{x:mf.spawn.x,z:mf.spawn.z,yaw:mf.spawn.heading};(!Q||$)&&(J.vx=J.vz=0),Rm(n.x,n.z,n.yaw),Ap(n.x,n.z),Hf.revive();let r=Math.min(X.money,Pm);X.money-=r,X.energy=Math.max(X.energy,50),X.renderHud(),X.save();let i=Z.confiscate();Zf.reset(),kl.get().hide(),X.openDialog(t?t.n:`Hospital`,`Despertaste en urgencias. ${Gl[Im]||``}.<br>Cuenta del hospital: <b>${Fl(r)}</b>.${i?`<br>La pistola robada se perdió.`:``}`,[])}var Bm=0,Vm=null;function Hm(){let e=Xf.wanted;Vm={bail:e.bail,charges:[...e.crimes].join(`, `)},Bm=2,Y.frozen=!0,Em(`¡QUIETO! ESTÁS DETENIDO`,`Cargos: ${Vm.charges}`,`#5aa9ff`),vm.fail(`Te detuvo la Policía`),Af.thud()}function Um(e){let t=Xf.wanted;Vm??={bail:t?.bail||5e4,charges:t?[...t.crimes].join(`, `):`Entregarse`};let n=tp().pos;e??=Xf.nearestCai(n.x,n.z),e&&(Rm(e.front.x,e.front.z,e.front.yaw+Math.PI),Ap(e.front.x,e.front.z)),Xf.clear();let r=Z.confiscate();kl.get().hide();let{bail:i,charges:a}=Vm,o=X.money+X.account>=i,s=Math.min(i,X.account),c=i-s,l=`Estás detenido en el <b>${e?e.n:`CAI`}</b>.<br>Cargos: ${a}.<br>Fianza: <b>${Fl(i)}</b> · En el bolsillo: ${Fl(X.money)} · En el banco: ${Fl(X.account)}.${r?`<br>Te quitaron la pistola robada.`:``}<br><br>${o?c?`Pagas ${Fl(s)} con tu cuenta y ${Fl(c)} en efectivo.`:`Se paga con tu cuenta del banco: te quedan ${Fl(X.account-i)}.`:`<b>No te alcanza para la fianza, ni con lo del banco.</b> Tienes que empezar el juego de nuevo.`}`;X.openDialog(`Detenido`,l,[o?{label:`Pagar la fianza (${Fl(i)})`,action:()=>{let e=Math.min(i,X.account);X.account-=e,X.money-=i-e,X.renderHud(),X.save(),X.closeDialog(),Vm=null,xp(`Quedaste libre`)}}:{label:`Reiniciar el juego`,action:()=>{X.closeDialog(),Vm=null,Wm()}}],{locked:!0})}function Wm(){X.reset(),Zf.reset(),Z.reset(),vm.reset(),Xf.clear(),Y.hasChute=!1,(Q||$)&&dp(),sp(Ff(`taxi`,`#f5c518`,mf.spawn.x,mf.spawn.z,mf.spawn.heading)),Xp=!0,xp(`Juego nuevo: empiezas otra vez con $50.000`),Dp.show()}function Gm(){if(!Q||$||Fm>0||Bm>0||X.uiOpen||Dp.open||Kf.open||Y.chute)return;let e=Z.ammo,t=Z.cool;Z.attack(Y,Hf,qp),Z.ammo<e?Fp++:t<=0&&Z.cool>.45&&Pp++}Bf.on(`KeyX`,Gm),Gd.domElement.addEventListener(`mousedown`,e=>{e.button===0&&Bp.locked&&Gm()}),Bf.on(`Digit1`,()=>Z.select(`fists`)),Bf.on(`Digit2`,()=>Z.select(`pistol`)),Bf.on(`KeyB`,()=>{!Q||$||Fm>0||Bm>0||X.uiOpen||Dp.open||Kf.open||Y.airborne||Z.rob(Y,Hf)});var Km=6,qm=null;function Jm(e,t,n={}){if(!Zl[e]||Xf.wanted||qm||Z.permit&&n.civ!==!1&&e!==`hurto`)return!1;let r=0;for(let e of zf.peds)!e.dead&&Math.abs(e.x-t.x)<40&&Math.abs(e.z-t.z)<40&&Math.hypot(e.x-t.x,e.z-t.z)<40&&r++;return r<2||e===`hurto`&&(r<4||Math.random()>.35)?!1:(qm={kind:e,t:Km},xp(`📞 Alguien vio lo que hiciste y está llamando a la Policía…`),!0)}function Ym(e){if(qm&&(qm.t-=e,!(qm.t>0||Fm>0||Bm>0))){if(!Xf.wanted){Xf.force(qm.kind);let e=Zl[qm.kind];xp(`🚨 Un testigo llamó a la Policía: ${e.n} · fianza ${Fl(e.bail)}`)}qm=null}}function Xm(e,t,n){let r=t.pos;Ym(e);let i=Q&&!$;Fm>0&&(Fm-=e,Fm<=0&&zm()),Bm>0&&(Bm-=e,Bm<=0&&Um());let{felt:a,events:o}=kf.update(e,Nf,Pf,!Q&&!$);if(a>4&&Af.crash(a),a>0&&!Zf.dead&&(Zf.damage(Ec(a,J.isMoto),`choque`),J.isMoto&&a>12&&!Zf.dead)){let e=J.vx,t=J.vz;Zm(J.pos.x,J.pos.z,J.heading),Y.airborne=!0,Y.vy=4,Y.vx=e*.6,Y.vz=t*.6,xp(`¡Saliste volando de la moto!`)}for(let e of o)if(e.type===`fire`&&e.veh===Pf&&!Q&&xp(`¡El motor se prendió! Bájate ya (F)`),e.type===`explode`){let t=Math.hypot(r.x-e.x,r.z-e.z);Af.explosion(t),e.veh===Pf&&!Q&&!$?Zf.damage(200,`explosion`):i&&t<7&&Zf.damage(Math.max(0,130-t*18),`explosion`);for(let t of zf.peds.slice())Math.hypot(t.x-e.x,t.z-e.z)<5&&Z.hurt({ped:t},150,`car`,{x:e.x,z:e.z})}if(Y.landed>0){let e=Y.landed;Y.landed=0,i&&e>9&&(Zf.damage((e-9)*11,`caida`),Af.thud())}i&&Rf.playerHit>4&&Zf.damage((Rf.playerHit-3)*7,`atropello`),Z.update(e,{P:r,walker:Y,onFoot:i,riding:!!$,vehicle:J,camYaw:qp,avatar:Hf,camPos:qd.position}),Fm<=0&&Bm<=0&&Xf.update(e,{P:r,onFoot:i,speed:t.speed||0,hidden:!!$})&&Hm();for(let e of Xf.takeShots()){let n=Math.hypot(r.x-e.x,r.z-e.z);Af.shot(n);let a=Math.random()<Math.max(.1,.42-Math.abs(t.speed||0)*.02-n*.007),o=a?0:(Math.random()-.5)*3;Z.tracer(e.x,_f.heightAt(e.x,e.z)+1.5,e.z,r.x+o,(r.y??0)+1.2,r.z+o),a&&(i?Zf.damage(8+Math.random()*6,`disparo`):J.hit?.(9,J.pos.x,J.pos.z))}vm.update(e),Zf.update(e,X.energy),Df.update(e,r,i?Y:null),Of.update(e),Qf.visible=i&&Y.chute,$f.visible=i&&Y.hasChute;for(let e of[Qf,$f])e.visible&&(e.position.copy(Y.pos),e.rotation.y=Y.heading);if(Qf.rotation.z=i&&Y.chute?z.clamp(-Y.yawRate*.35,-.45,.45):0,ep.visible=i&&Y.chute,ep.visible){let t=Math.max(.5,-Y.vy),n=Y.pos.x,r=Y.pos.z,i=Y.supportAt(n,r,Y.pos.y),a=!1;for(let e=.5;e<120;e+=.5){let o=Y.pos.x+Y.cvx*e,s=Y.pos.z+Y.cvz*e,c=Y.pos.y-t*e,l=Ef.roofAt(o,s);if(l&&l.top>c+.5){a=!0,i=Y.supportAt(n,r,c);break}let u=Y.supportAt(o,s,c);if(n=o,r=s,c<=u){i=u;break}}ep.material.color.set(a?`#ff4a3d`:`#ffd23f`),ep.position.set(n,i+.15,r),ep.rotation.y+=e*1.5}let s=xm.filter(e=>Math.abs(e.door.x-r.x)<150&&Math.abs(e.door.z-r.z)<150).slice(0,3);Sm.forEach((e,t)=>{let n=s[t];e.visible=!!n,n&&e.position.set(n.door.x,_f.heightAt(n.door.x,n.door.z)+.3,n.door.z)}),Om()}function Zm(e,t,n){let r=Math.cos(n),i=-Math.sin(n),a=Math.sin(n),o=Math.cos(n),s=e+r*.8,c=t+i*.8;for(let[n,l]of[[r,i],[-r,-i],[-a,-o]])if(!yf.raycast(e,t,e+n*1.3,t+l*1.3)){s=e+n*.9,c=t+l*.9;break}Y.place(s,c,n),J.vx*=.3,J.vz*=.3,Q=!0,Uf.group.visible=!0,Lf.setMode(!0)}new URLSearchParams(location.search).has(`debug`)&&(window.__game={chars:Vf,net:Mp,remotes:jp,online:Np,netState:Rp,shadows:$d,weather:Jf,riot:Yf,car:J,camera:qd,scene:Kd,renderer:Gd,map:mf,terrain:_f,labels:bf,roadIndex:vf,traffic:Rf,picker:Dp,peds:zf,walker:Y,tm:If,composer:ef,economy:X,ramps:jf,charSelect:Kf,radio:Gf,streamer:Cf,updateSignals:xf,getQuality:()=>sf,isWorldLoading:()=>kp,loadAround:Ap,life:Zf,combat:Z,police:Xf,campaign:vm,roofs:Ef,roofAccess:Df,vdmg:kf,fx:Of,sfx:Af,hospitals:xm,attackKey:Gm,jail:Um,arrest:Hm,die:Lm,newGame:Wm,interactionAt:km,getCurrent:()=>Pf,tick:(e=1,t=1/60)=>{im=t;for(let t=0;t<e;t++)hm(em+20,!0);im=0},isOnFoot:()=>Q,dyingT:()=>Fm,arrestedT:()=>Bm,input:Bf,getAvatar:()=>Hf,vehicles:Nf,getCar:()=>J,nearestEnterable:ap,useKey:fp,stationKey:pp,isRiding:()=>$,toggleFoot:up,mouse:Bp,snapCam:()=>{Xp=!0,qp=tp().heading,Jp=0}});