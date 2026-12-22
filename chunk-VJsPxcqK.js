import{Ai as pt,An as Sl,At as F,Bi as se,Bt as Ht,C as ae,Ca as zt,D as bm,Di as pd,Er as cm,F as ne,Fn as Ub,Fr as dn,Gn as Vw,Hr as fe,Ir as dt,It as Gx,Ji as sv,Jr as gr,Ki as sr,Kn as Vx,Kt as Ir,M as ie,N as iv,Nt as Fu,O as ev,Or as cw,Pn as Tx,Qi as tt,Rr as em,S as _e,Sn as Qe,Sr as bn,Ui as sl,Vr as fd,Wi as sm,Xi as tb,Xn as X1,Y as $t$1,Yr as gu,Zn as Xe,_i as mt,_r as am,a as Bp,an as Mr,ar as Yx,bi as nm,bt as Ds,cr as Zi,dt as Bt,fn as Om,gn as Pe,ha as xn,hi as mc,ht as Cu,ji as q,jr as de,k as gl,l as Ie,la as we,li as jx,ln as Nt,m as Mr$1,ma as xh,mn as Ox,ni as im,nt as Ap,on as Mt,ot as Be$1,pi as lm,pn as Ot$1,q as zs,r as $m,ri as ir,sa as vo,st as Bf,ti as il,ur as Zx,va as yr,vr as ao$1,w as ap,wt as Dx,x as Yg,xa as zb,xi as nt,xn as Qa,xt as Dt$1,yi as ni,z as pt$1}from"./main-KGM5VKBV.js";import{a as Kt$1,d as Wt$1,f as Xe$1,g as fr,h as cr,m as _r,r as Er,s as Or,u as Ur}from"./chunk-C6LBg_DH.js";import{n as de$1,t as _e$1}from"./chunk-BJ-XxVVq.js";import{t as ne$1}from"./chunk-CZmPWM_n.js";var Jt=new Float32Array(se([]));var wa=em();var $t=(e,o)=>{let t=e.style.light.properties,n=t.get(`position`),a=[-n.x,-n.y,n.z];t.get(`anchor`)===`viewport`&&Zx(a,a,Vx(wa,-e.transform.angle));let s=t.get(`color`).toNonPremultipliedRenderColor(null),i=o.paint.get(`model-color`).constantOr(pt.white).toNonPremultipliedRenderColor(null).toArray01();return i[3]=o.paint.get(`model-color-mix-intensity`).constantOr(0),{lightPos:a,lightIntensity:t.get(`intensity`),lightColor:[s.r,s.g,s.b],colorMix:i,aoIntensity:o.paint.get(`model-ambient-occlusion-intensity`)}};var ao=(e,o,t,n,a,s,i,d,l=[0,0,0],c,u,_,m=1)=>{let v=i.pbrMetallicRoughness,p=_||a.colorMix;if(u){let x=u.color;p=[x.r,x.g,x.b,u.colorMix],d=u.emissionStrength,s*=u.opacity}return{u_matrix:e,u_lighting_matrix:o,u_normal_matrix:t,u_node_matrix:n||Jt,u_lightpos:a.lightPos,u_lightintensity:a.lightIntensity,u_lightcolor:a.lightColor,u_camera_pos:l,u_opacity:s,u_alphaMask:+(i.alphaMode===`MASK`),u_alphaCutoff:i.alphaCutoff,u_baseColorFactor:v.baseColorFactor.toNonPremultipliedRenderColor(null).toArray01(),u_emissiveFactor:i.emissiveFactor.toNonPremultipliedRenderColor(null).toArray01(),u_metallicFactor:v.metallicFactor,u_roughnessFactor:v.roughnessFactor,u_baseColorTexture:Bp.BaseColor,u_metallicRoughnessTexture:Bp.MetallicRoughness,u_normalTexture:Bp.Normal,u_occlusionTexture:Bp.Occlusion,u_emissionTexture:Bp.Emission,u_lutTexture:Bp.LUT,u_color_mix:p,u_aoIntensity:a.aoIntensity,u_emissive_strength:d,u_occlusionTextureTransform:c||[0,0,0,0],u_dithered_discard_threshold:m,u_model_mesh_params:[0,1,0,0]}};var pa=(e,o=Jt,t=Jt)=>({u_matrix:e,u_instance:o,u_node_matrix:t});function kt(e,o,t,n){let a=1<<e.z;o.lat=Nt((n/q+e.y)/a),o.lng=fe((t/q+e.x)/a)}var Ee=new Float64Array(16);var Ae=new Float64Array(16);var ga=new Float64Array(16);var Wt=new Float64Array(16);var Je=new Float64Array(16);var Ta=new Float64Array(16);var Zt=new Float64Array(16);var Be=[0,0,0];var Ct=[0,0,0];var Ma=new Float32Array(16);var Ft=[0,0,0];var Ra=new Float64Array(16);var _a=new Float64Array(16);var Sa=new Float64Array(16);var Ea=[0,0,0];var Yt=[];function va(e){let o=e.cameraWorldSizeForFog/e.worldSize;return ir(Sa,e.worldToFogMatrix,[o,o,1])}function ct(e,o,t,n){return ao$1(e,o,t),Yx(n,Or)||ir(e,e,n),e}function Aa(e,o,t,n){let a=t?o.lightsStyleAabb:e.aabb,s=a?a.min[2]:Infinity,i=(a?a.max[2]:-Infinity)-s;return[isFinite(s)?s:0,i>0&&isFinite(i)?i:1,n?1:0,0]}function Ca(e,o){return o.featureBuffer?e.partStyleUBO:null}function no(e,o,t,n,a,s=null){let i=t.material,d=n.context,{baseColorTexture:l,metallicRoughnessTexture:c}=i.pbrMetallicRoughness,{normalTexture:u,occlusionTexture:_,emissionTexture:m}=i;function v(x,b,h){if(x&&(e.push(b),d.activeTexture.set(d.gl.TEXTURE0+h),x.gfxTexture)){let{minFilter:f,magFilter:y,wrapS:r,wrapT:w}=x.sampler;x.gfxTexture.bindExtraParam(f,y,r,w)}}v(l,`HAS_TEXTURE_u_baseColorTexture`,Bp.BaseColor),v(c,`HAS_TEXTURE_u_metallicRoughnessTexture`,Bp.MetallicRoughness),v(u,`HAS_TEXTURE_u_normalTexture`,Bp.Normal),v(_,`HAS_TEXTURE_u_occlusionTexture`,Bp.Occlusion),v(m,`HAS_TEXTURE_u_emissionTexture`,Bp.Emission),a&&(a.texture||(a.texture=new Ap(n.context,a.image,[a.image.height,a.image.height,a.image.height],d.gl.RGBA8)),d.activeTexture.set(d.gl.TEXTURE0+Bp.LUT),a.texture&&a.texture.bind(d.gl.LINEAR,d.gl.CLAMP_TO_EDGE),e.push(`APPLY_LUT_ON_GPU`)),t.texcoordBuffer&&(e.push(`HAS_ATTRIBUTE_a_uv_2f`),o.push(t.texcoordBuffer)),t.colorBuffer&&(e.push(t.colorBuffer.itemSize===12?`HAS_ATTRIBUTE_a_color_3f`:`HAS_ATTRIBUTE_a_color_4f`),o.push(t.colorBuffer)),t.normalBuffer&&(e.push(`HAS_ATTRIBUTE_a_normal_4n`),o.push(t.normalBuffer)),s&&(e.push(`HAS_ATTRIBUTE_a_feature`),o.push(t.featureBuffer)),i.alphaMode!==`OPAQUE`&&i.alphaMode!==`MASK`||e.push(`UNPREMULT_TEXTURE_IN_SHADER`),i.defined||e.push(`DIFFUSE_SHADED`);let p=n.shadowRenderer;p&&p.enabled&&(e.push(`RENDER_SHADOWS`),p.useNormalOffset&&e.push(`NORMAL_OFFSET`))}function Qt(e,o,t,n,a,s,i){let d=e.modelOpacity,l=o.context,c=new ie(l.gl.LEQUAL,e.isLightMesh?ie.ReadOnly:ie.ReadWrite,o.depthRangeFor3D),u=o.transform,_=e.mesh,m=_.material,v=o.style.fog;u.projection.zAxisUnit===`pixels`?Ee.set(e.nodeModelMatrix):Be$1(Ee,a.zScaleMatrix,e.nodeModelMatrix),Be$1(Ee,a.negCameraPosMatrix,Ee),nm(Ae,Ee),Tx(Ae,Ae);let p=t.paint.get(`model-color-use-theme`).constantOr(`default`)===`none`,x=t.paint.get(`model-emissive-strength`).constantOr(0),b={defines:[]},h=[],f=o.shadowRenderer;f&&(f.useNormalOffset=!1),no(b.defines,h,_,o,p?null:t.lut);let y=null;if(v&&(y=Be$1(ga,va(u),e.nodeModelMatrix),u.projection.name!==`globe`)){let F=_.aabb.min,T=_.aabb.max,[R,S]=v.getOpacityForBounds(y,F[0],F[1],T[0],T[1]);b.overrideFog=R>=.05||S>=.05}let r=$m(o,t.paint.get(`model-cutoff-fade-range`));r.shouldRenderCutoff&&b.defines.push(`RENDER_CUTOFF`);let w=o.getOrCreateProgram(`model`,b),g=ao(e.worldViewProjection,Ee,Ae,null,n,d,m,x,void 0,void 0,e.materialOverride,e.modelColor);o.uploadCommonUniforms(l,w,null,y,r,e.lightOverrides),o.renderPass!==`shadow`&&f&&f.enabled&&f.setupShadowsFromMatrix(e.nodeModelMatrix,w),w.draw(o,l.gl.TRIANGLES,c,s,i,_.material.doubleSided?ae.disabled:ae.backCCW,g,t.id,_.vertexBuffer,_.indexBuffer,_.segments,t.paint,u.zoom,void 0,h)}function ua(e,o){return e.style._importedAsBasemap?`basemap`:o.scope}function Kt(e,o,t,n,a,s,i,d,l,c,u){let _=e.transform,m=!!o.isGeometryBloom&&o.isGeometryBloom;if(o.minZoom!==void 0&&e.transform.zoom<o.minZoom||o.maxZoom!==void 0&&e.transform.zoom>o.maxZoom||m&&e.renderPass===`shadow`)return;let v=_.projection.name===`globe`?cr(t,_):[...t];Be$1(v,v,o.globalMatrix);let p=Be$1([],n,v);if(o.meshes)for(let x of o.meshes){let b=d.get(x.material.name);if(b&&b.opacity<=0)continue;if(x.material.alphaMode!==`BLEND`){i.push({mesh:x,depth:0,modelIndex:a,worldViewProjection:p,nodeModelMatrix:v,isLightMesh:m,materialOverride:b,modelOpacity:l,modelColor:c,lightOverrides:u,node:o,modelMatrix:t});continue}let h=Mt([],x.centroid,p);!_.isOrthographic&&h[2]<=0||s.push({mesh:x,depth:h[2],modelIndex:a,worldViewProjection:p,nodeModelMatrix:v,isLightMesh:m,materialOverride:b,modelOpacity:l,modelColor:c,lightOverrides:u,node:o,modelMatrix:t})}if(o.children)for(let x of o.children)Kt(e,x,t,n,a,s,i,d,l,c,u)}function _t(e,o,t,n,a){let s=t.shadowRenderer;if(!s)return;let i=s.getShadowPassDepthMode(),l=pa(a||s.calculateShadowPassMatrixFromMatrix(o));t.getOrCreateProgram(`modelDepth`).draw(t,t.context.gl.TRIANGLES,i,_e.disabled,ne.disabled,ae.disabled,l,n.id,e.vertexBuffer,e.indexBuffer,e.segments,n.paint,t.transform.zoom,void 0,void 0)}function fa(e,o,t,n){let a=(function(u,_){if(_.footprintDebugMesh)return _.footprintDebugMesh;if(!_.footprint)return null;let m=u.context,v=_.footprint.vertices,p=_.footprint.indices,x=new Xe;x.reserve(v.length/2);for(let S=0;S<v.length;S+=2)x.emplaceBack(v[S],v[S+1]);let b=new Ht;b.reserve(p.length);for(let S=0;S<p.length;S+=3)b.emplaceBack(p[S],p[S+1],p[S+2]);let h=m.createVertexBuffer(x,X1.members),f=m.createIndexBuffer(b),y=Bt.simpleSegment(0,0,v.length,p.length),r=_.id||_.name||`footprint`,w,g=parseInt(r,10);w=isNaN(g)?(function(S){let M=0;for(let H=0;H<S.length;H++)M=(M<<5)-M+S.charCodeAt(H)|0;return M})(r):g;return _.footprintDebugMesh={vertexBuffer:h,indexBuffer:f,segments:y,color:new pt(Ub(w),Ub(w+1),Ub(w+2),.5)},_.footprintDebugMesh})(e,t);if(!a)return;let s=e.context,i=s.gl,d=e.getOrCreateProgram(`debug`),l=a.color,c=ie.disabled;s.activeTexture.set(i.TEXTURE0),e.emptyTexture.bind(i.LINEAR,i.CLAMP_TO_EDGE),d.draw(e,i.TRIANGLES,c,_e.disabled,ne.alphaBlended,ae.disabled,ev(n,l.toPremultipliedRenderColor(null)),`$debug`,a.vertexBuffer,a.indexBuffer,a.segments)}function Fa(e,o,t,n,a,s){for(let i of a){let d=Dt$1({},n);d.part=i;let l={type:`Unknown`,id:o,properties:d},c={orientation:e.paint.get(`model-rotation`).evaluate(l,t)};s.set(i,c)}}function Oa(e,o,t,n,a,s){for(let i of a){let d=Dt$1({},n);d.part=i;let l={type:`Unknown`,id:o,properties:d},c={color:e.paint.get(`model-color`).evaluate(l,t),colorMix:e.paint.get(`model-color-mix-intensity`).evaluate(l,t),opacity:e.paint.get(`model-opacity`).evaluate(l,t),emissionStrength:e.paint.get(`model-emissive-strength`).evaluate(l,t)};s.set(i,c)}}function ma(e,o,t,n,a){let s=!1,i=$t(e,o);for(let l of n)l.modelOpacity!==1&&(Qt(l,e,o,i,a[l.modelIndex],_e.disabled,ne.disabled),s=!0);for(let l of n){let c=l.modelOpacity!==1?e.stencilModeFor3D():_e.disabled;Qt(l,e,o,i,a[l.modelIndex],c,e.colorModeForRenderPass())}s&&e.resetStencilClippingMasks();let d=ne.additive;for(let l of t)Qt(l,e,o,i,a[l.modelIndex],_e.disabled,l.isLightMesh?d:e.colorModeForRenderPass());if(e.options.showModelBounds&&e.renderPass===`translucent`&&pt$1.drawModelBounds){for(let l of n)pt$1.drawModelBounds(e,l.mesh.aabb,l.worldViewProjection);for(let l of t)pt$1.drawModelBounds(e,l.mesh.aabb,l.worldViewProjection)}}function Pa(e,o,t){let n=o.updateZoomBasedPaintProperties(),a=(function(s,i,d){let l=s.terrain,c=l?l.exaggeration():0,u=c>0?l.findDEMTileFor(d):null,_=u&&u.dem;if(_||(c=0),c===0&&(i.terrainElevationMin=0,i.terrainElevationMax=0),c===i.validForExaggeration&&(c===0||u.tileID===i.validForDEMTile.id&&_._timestamp===i.validForDEMTile.timestamp))return!1;let m=_?Qa.create(l,d,u):null,v,p;for(let x in i.instancesPerModel){let b=i.instancesPerModel[x];for(let h=0;h<b.instancedDataArray.length;++h){let f=(m?c*m.getElevationAt(0|b.instancedDataArray.float32[16*h],0|b.instancedDataArray.float32[16*h+1],!0,!0):0)+b.instancesEvaluatedElevation[h];b.instancedDataArray.float32[16*h+6]=f,v=v?Math.min(i.terrainElevationMin,f):f,p=p?Math.max(i.terrainElevationMax,f):f}}return i.terrainElevationMin=v||0,i.terrainElevationMax=p||0,i.validForExaggeration=c,i.validForDEMTile=_?{id:u.tileID,timestamp:_._timestamp}:{id:void 0,timestamp:0},!0})(e,o,t);(n||a)&&(o.uploaded=!1,o.upload(e.context))}var ue={shadowUniformsInitialized:!1,useSingleShadowCascade:!1,tileMatrix:new Float64Array(16),shadowTileMatrix:new Float32Array(16),aabb:new Ot$1([0,0,0],[q,q,0])};function Da(e,o,t){let n=1<<e.canonical.z,a=o.elevation,s=e.canonical.x/n,i=(e.canonical.x+1)/n,d=e.canonical.y/n,l=(e.canonical.y+1)/n,c=o._centerAltitude;if(a){let v=a.getMinMaxForTile(e);v&&v.max>c&&(c=v.max)}let u=nt(t.x,s,i)-t.x,_=nt(t.y,d,l)-t.y,m=Pe(c,o.center.lat)-t.z;return o._zoomFromMercatorZ(Math.sqrt(u*u+_*_+m*m))}function xa(e,o,t,n,a,s,i,d){let l=e.context,c=e.renderPass===`shadow`,u=e.shadowRenderer,_=c&&u?u.getShadowPassDepthMode():new ie(l.gl.LEQUAL,ie.ReadWrite,e.depthRangeFor3D),m=e.isTileAffectedByFog(i),v=e.transform.projection.name===`globe`;if(n.meshes)for(let p of n.meshes){let x=v?[]:[`MODEL_POSITION_ON_GPU`],b=[],h,f,y,r=!v&&a.instancedDataArray.length>20;r&&x.push(`INSTANCED_ARRAYS`);let w=$m(e,o.paint.get(`model-cutoff-fade-range`));if(w.shouldRenderCutoff&&x.push(`RENDER_CUTOFF`),c&&u)h=e.getOrCreateProgram(`modelDepth`,{defines:x}),f=pa(d.shadowTileMatrix,d.shadowTileMatrix,n.globalMatrix),y=ne.disabled;else{no(x,b,p,e,o.paint.get(`model-color-use-theme`).constantOr(`default`)===`none`?null:o.lut),h=e.getOrCreateProgram(`model`,{defines:x,overrideFog:m});let F=p.material,T=o.paint.get(`model-opacity`).constantOr(1),R=o.paint.get(`model-emissive-strength`).constantOr(0);f=ao(i.expandedProjMatrix,n.globalMatrix,Ma,null,t,T,F,R,s),u&&u.enabled&&(d.shadowUniformsInitialized?h.setShadowUniformValues(l,u.getShadowUniformValues()):(u.setupShadows(i.toUnwrapped(),h,`model-tile`),d.shadowUniformsInitialized=!0)),y=w.shouldRenderCutoff||T<1||F.alphaMode!==`OPAQUE`?ne.alphaBlended:ne.unblended}e.uploadCommonUniforms(l,h,i.toUnwrapped(),null,w);let g=p.material.doubleSided?ae.disabled:ae.backCCW;if(r)b.push(a.instancedDataBuffer),h.draw(e,l.gl.TRIANGLES,_,_e.disabled,y,g,f,o.id,p.vertexBuffer,p.indexBuffer,p.segments,o.paint,e.transform.zoom,void 0,b,a.instancedDataArray.length);else{let F=c?`u_instance`:`u_normal_matrix`;for(let T=0;T<a.instancedDataArray.length;++T)f[F]=new Float32Array(a.instancedDataArray.arrayBuffer,64*T,16),h.draw(e,l.gl.TRIANGLES,_,_e.disabled,y,g,f,o.id,p.vertexBuffer,p.indexBuffer,p.segments,o.paint,e.transform.zoom,void 0,b)}}if(n.children)for(let p of n.children)xa(e,o,t,p,a,s,i,d)}function Na(e,o,t,n,a){let s=e.node;if(s.lodMeshes&&s.lodMeshes.length>0)if(e.targetLod<0)e.targetLod=o>n?1:0;else{let i=a>0?t/1e3/a:1;e.targetLod=nt(o>n?e.targetLod+i:e.targetLod-i,0,1)}else e.targetLod=0}function Ia(e,o,t,n){if(!t.modelManager)return!0;let a=t.modelManager;if(!t.shadowRenderer)return!0;let s=t.shadowRenderer,i=o.aabb,d=!0,l=e.maxHeight;if(l===0){let u=0;for(let _ in e.instancesPerModel){let m=a.getModel(_,n);m?u=Math.max(u,Math.max(Math.max(m.aabb.max[0],m.aabb.max[1]),m.aabb.max[2])):d=!1}l=e.maxScale*u*1.41+e.maxVerticalOffset,d&&(e.maxHeight=l)}i.max[2]=l,i.min[2]+=e.terrainElevationMin,i.max[2]+=e.terrainElevationMax,Mt(i.min,i.min,o.tileMatrix),Mt(i.max,i.max,o.tileMatrix);let c=i.intersects(s.getCurrentCascadeFrustum());return t.currentShadowCascade===0&&(e.isInsideFirstShadowMapFrustum=c===2),c===0}function La(e,o){let t=e.uniformValues.u_cutoff_params[0],n=e.uniformValues.u_cutoff_params[1],a=e.uniformValues.u_cutoff_params[2],s=e.uniformValues.u_cutoff_params[3];return n===t||s===a?1:nt(((o-t)/(n-t)-a)/(s-a),0,1)}function za(e,o,t,n){if(o.pitch<20)return 1;let a=Be$1(Ra,o.getWorldToCameraMatrix(),e),s=t.min[2],i=Infinity,d=0,l=-Infinity,c=0;for(let h=0;h<4;h++){let f=h<2?t.min[0]:t.max[0],y=h===1||h===2?t.max[1]:t.min[1],r=a[1]*f+a[5]*y+a[9]*s+a[13],w=a[2]*f+a[6]*y+a[10]*s+a[14];r<i&&(i=r,d=w),r>l&&(l=r,c=w)}let u=nt(n[0],0,1),_=100*o.pixelsPerMeter*nt(n[1],0,1),m=nt(n[2],0,1),v=tt(i,l,u),p=-tt(d,c,u)*Math.tan(.5*o.fovX);if(_===0)return v<-Math.abs(p)?m:1;return tt(1,nt(tt(1,m,(-Math.abs(p)-v)/_),m,1),nt((o.pitch-20)/20,0,1))}var Ua={model:Ie(`#include "_prelude_fog.fragment.glsl"
#include "_prelude_shadow.fragment.glsl"
#include "_prelude_lighting.glsl"
#include "_prelude_indicator_cutout.fragment.glsl"
#include "_prelude_feature_cutout.fragment.glsl"
uniform float u_opacity;
#ifdef DITHERED_DISCARD
uniform float u_dithered_discard_threshold;
#endif
#ifndef LIGHTING_3D_MODE
uniform vec3 u_lightcolor;uniform vec3 u_lightpos;uniform float u_lightintensity;
#endif
uniform vec4 u_baseColorFactor;uniform vec4 u_emissiveFactor;uniform float u_metallicFactor;uniform float u_roughnessFactor;uniform float u_emissive_strength;in highp vec4 v_position_height;in lowp vec4 v_color_mix;
#ifdef RENDER_SHADOWS
in highp vec4 v_pos_light_view_0;in highp vec4 v_pos_light_view_1;in float v_depth_shadows;
#endif
#ifdef OCCLUSION_TEXTURE_TRANSFORM
uniform vec4 u_occlusionTextureTransform;
#endif
#pragma mapbox: define-attribute highp vec4 normal_4n
#pragma mapbox: define-attribute highp vec3 color_3f
#pragma mapbox: define-attribute highp vec4 color_4f
#pragma mapbox: define-attribute highp vec2 uv_2f
#pragma mapbox: initialize-attribute highp vec4 normal_4n
#pragma mapbox: initialize-attribute highp vec3 color_3f
#pragma mapbox: initialize-attribute highp vec4 color_4f
#pragma mapbox: initialize-attribute highp vec2 uv_2f
#ifdef HAS_ATTRIBUTE_a_feature
in lowp vec4 v_roughness_metallic_emissive_alpha;in mediump vec4 v_height_based_emission_params;
#endif
#ifdef HAS_TEXTURE_u_baseColorTexture
uniform sampler2D u_baseColorTexture;uniform bool u_baseTextureIsAlpha;uniform bool u_alphaMask;uniform float u_alphaCutoff;
#endif
#ifdef HAS_TEXTURE_u_metallicRoughnessTexture
uniform sampler2D u_metallicRoughnessTexture;
#endif
#ifdef HAS_TEXTURE_u_occlusionTexture
uniform sampler2D u_occlusionTexture;uniform float u_aoIntensity;
#endif
#ifdef HAS_TEXTURE_u_normalTexture
uniform sampler2D u_normalTexture;
#endif
#ifdef HAS_TEXTURE_u_emissionTexture
uniform sampler2D u_emissionTexture;
#endif
#ifdef APPLY_LUT_ON_GPU
uniform highp sampler3D u_lutTexture;
#endif
#define saturate(_x) clamp(_x,0.,1.)
vec3 linearTosRGB(vec3 color) {return pow(color,vec3(1./2.2));}vec3 sRGBToLinear(vec3 srgbIn) {return pow(srgbIn,vec3(2.2));}float calculate_NdotL(vec3 normal,vec3 lightDir) {const float ext=0.70710678118;return (clamp(dot(normal,lightDir),-ext,1.0)+ext)/(1.0+ext);}vec3 getDiffuseShadedColor(vec3 albedo,vec3 normal,vec3 lightDir,vec3 lightColor)
{
#ifdef LIGHTING_3D_MODE
vec3 transformed_normal=vec3(-normal.xy,normal.z);float lighting_factor;
#ifdef RENDER_SHADOWS
lighting_factor=shadowed_light_factor_normal(transformed_normal,v_pos_light_view_0,v_pos_light_view_1,v_depth_shadows);
#else
lighting_factor=saturate(dot(transformed_normal,u_lighting_directional_dir));
#endif
return apply_lighting(albedo,transformed_normal,lighting_factor);
#else
vec3 n=normal;float colorvalue=((albedo.x*0.2126)+(albedo.y*0.7152))+(albedo.z*0.0722);vec3 c=vec3(0.03,0.03,0.03);float directional=clamp(dot(n,vec3(lightDir)),0.0,1.0);directional=mix(1.0-u_lightintensity,max((1.0-colorvalue)+u_lightintensity,1.0),directional);vec3 c3=c+clamp((albedo*directional)*lightColor,mix(vec3(0.0),vec3(0.3),vec3(1.0)-lightColor),vec3(1.0));return c3;
#endif
}vec4 getBaseColor() {vec4 albedo=u_baseColorFactor;
#ifdef HAS_ATTRIBUTE_a_color_3f
albedo*=vec4(color_3f,1.0);
#endif
#ifdef HAS_ATTRIBUTE_a_feature
#else
#ifdef HAS_ATTRIBUTE_a_color_4f
albedo*=color_4f;
#endif
#endif
#if defined (HAS_TEXTURE_u_baseColorTexture) && defined (HAS_ATTRIBUTE_a_uv_2f)
vec4 texColor=texture(u_baseColorTexture,uv_2f);if(u_alphaMask) {if (texColor.w < u_alphaCutoff) {discard;}}
#ifdef UNPREMULT_TEXTURE_IN_SHADER
texColor=vec4(unpremultiplyColor(texColor),1.0);
#endif
if(u_baseTextureIsAlpha) {if (texColor.r < 0.5) {discard;}} else {texColor.rgb=sRGBToLinear(texColor.rgb);albedo*=texColor;}
#endif
vec4 color=vec4(mix(albedo.rgb,v_color_mix.rgb,v_color_mix.a),albedo.a);
#ifdef APPLY_LUT_ON_GPU
color=applyLUT(u_lutTexture,color);
#endif
return color;}highp mat3 cotangentFrame(highp vec3 N,highp vec3 p,highp vec2 uv ) {
#ifdef HAS_TEXTURE_u_normalTexture
highp vec3 dp1=vec3(dFdx(p.x),dFdx(p.y),dFdx(p.z));highp vec3 dp2=vec3(dFdy(p.x),dFdy(p.y),dFdy(p.z));highp vec2 duv1=vec2(dFdx(uv.x),dFdx(uv.y));highp vec2 duv2=vec2(dFdy(uv.x),dFdy(uv.y));highp vec3 dp2perp=cross( dp2,N );highp vec3 dp1perp=cross( N,dp1 );highp vec3 T=native_window_space_tangent(dp2perp*duv1.x+dp1perp*duv2.x);highp vec3 B=native_window_space_tangent(dp2perp*duv1.y+dp1perp*duv2.y);highp float lengthT=dot(T,T);highp float lengthB=dot(B,B);highp float maxLength=max(lengthT,lengthB);highp float invmax=inversesqrt( maxLength );highp mat3 res=mat3( T*invmax,B*invmax,N );return res;
#else
return mat3(1.0);
#endif
}highp vec3 getNormal(){highp vec3 n;
#ifdef HAS_ATTRIBUTE_a_normal_4n
n=normalize(normal_4n.xyz);
#else
highp vec3 fdx=vec3(dFdx(v_position_height.x),dFdx(v_position_height.y),dFdx(v_position_height.z));highp vec3 fdy=vec3(dFdy(v_position_height.x),dFdy(v_position_height.y),dFdy(v_position_height.z));n=native_window_space_normal(fdx,fdy);
#endif
#if defined(HAS_TEXTURE_u_normalTexture) && defined(HAS_ATTRIBUTE_a_uv_2f)
vec3 nMap=texture( u_normalTexture,uv_2f).xyz;nMap=normalize(2.0*nMap-vec3(1.0));highp vec3 v=native_tbn_view_dir(v_position_height.xyz);highp mat3 TBN=cotangentFrame(n,v,uv_2f);n=normalize(TBN*nMap);
#endif
return n;}struct Material {float perceptualRoughness;float alphaRoughness;float metallic;vec3 f90;vec4 baseColor;vec3 diffuseColor;vec3 specularColor;highp vec3 normal;};Material getPBRMaterial() {Material mat;mat.baseColor=getBaseColor();mat.perceptualRoughness=u_roughnessFactor;mat.metallic=u_metallicFactor;
#ifdef HAS_ATTRIBUTE_a_feature
mat.perceptualRoughness=v_roughness_metallic_emissive_alpha.x;mat.metallic=v_roughness_metallic_emissive_alpha.y;mat.baseColor.w*=v_roughness_metallic_emissive_alpha.w;
#endif
#if defined(HAS_TEXTURE_u_metallicRoughnessTexture) && defined(HAS_ATTRIBUTE_a_uv_2f)
vec4 mrSample=texture(u_metallicRoughnessTexture,uv_2f);mat.perceptualRoughness*=mrSample.g;mat.metallic*=mrSample.b;
#endif
const float c_minRoughness=0.04;mat.perceptualRoughness=clamp(mat.perceptualRoughness,c_minRoughness,1.0);mat.metallic=saturate(mat.metallic);mat.alphaRoughness=mat.perceptualRoughness*mat.perceptualRoughness;const vec3 f0=vec3(0.04);mat.diffuseColor=mat.baseColor.rgb*(vec3(1.0)-f0);mat.diffuseColor*=1.0-mat.metallic;mat.specularColor=mix(f0,mat.baseColor.rgb,mat.metallic);highp float reflectance=max(max(mat.specularColor.r,mat.specularColor.g),mat.specularColor.b);highp float reflectance90=saturate(reflectance*25.0);mat.f90=vec3(reflectance90);mat.normal=getNormal();return mat;}float V_GGX(float NdotL,float NdotV,float roughness)
{float a2=roughness*roughness;float GGXV=NdotL*sqrt(NdotV*NdotV*(1.0-a2)+a2);float GGXL=NdotV*sqrt(NdotL*NdotL*(1.0-a2)+a2);return 0.5/(GGXV+GGXL);}float V_GGXFast(float NdotL,float NdotV,float roughness) {float a=roughness;float GGXV=NdotL*(NdotV*(1.0-a)+a);float GGXL=NdotV*(NdotL*(1.0-a)+a);return 0.5/(GGXV+GGXL);}vec3 F_Schlick(vec3 specularColor,vec3 f90,float VdotH)
{return specularColor+(f90-specularColor)*pow(clamp(1.0-VdotH,0.0,1.0),5.0);}vec3 F_SchlickFast(vec3 specularColor,float VdotH)
{float x=1.0-VdotH;float x4=x*x*x*x;return specularColor+(1.0-specularColor)*x4*x;}float D_GGX(highp float NdotH,float alphaRoughness)
{highp float a4=alphaRoughness*alphaRoughness;highp float f=(NdotH*a4-NdotH)*NdotH+1.0;return a4/(PI*f*f);}vec3 diffuseBurley(Material mat,float LdotH,float NdotL,float NdotV)
{float f90=2.0*LdotH*LdotH*mat.alphaRoughness-0.5;return (mat.diffuseColor/PI)*(1.0+f90*pow((1.0-NdotL),5.0))*(1.0+f90*pow((1.0-NdotV),5.0));}vec3 diffuseLambertian(Material mat)
{
#ifdef LIGHTING_3D_MODE
return mat.diffuseColor;
#else
return mat.diffuseColor/PI;
#endif
}vec3 EnvBRDFApprox(vec3 specularColor,float roughness,highp float NdotV)
{vec4 c0=vec4(-1,-0.0275,-0.572,0.022);vec4 c1=vec4(1,0.0425,1.04,-0.04);highp vec4 r=roughness*c0+c1;highp float a004=min(r.x*r.x,exp2(-9.28*NdotV))*r.x+r.y;vec2 AB=vec2(-1.04,1.04)*a004+r.zw;return specularColor*AB.x+AB.y;}vec3 computeIndirectLightContribution(Material mat,float NdotV,vec3 normal)
{vec3 env_light=vec3(0.65,0.65,0.65);
#ifdef LIGHTING_3D_MODE
float ambient_factor=calculate_ambient_directional_factor(normal);env_light=u_lighting_ambient_color*ambient_factor;
#endif
vec3 envBRDF=EnvBRDFApprox(mat.specularColor,mat.perceptualRoughness,NdotV);vec3 indirectSpecular= envBRDF*env_light;vec3 indirectDiffuse=mat.diffuseColor*env_light;return indirectSpecular+indirectDiffuse;}vec3 computeLightContribution(Material mat,vec3 lightPosition,vec3 lightColor)
{highp vec3 n=mat.normal;highp vec3 v=normalize(-v_position_height.xyz);highp vec3 l=normalize(lightPosition);highp vec3 h=normalize(v+l);float NdotV=clamp(abs(dot(n,v)),0.001,1.0);float NdotL=saturate(dot(n,l));highp float NdotH=saturate(dot(n,h));float VdotH=saturate(dot(v,h));vec3 f=F_SchlickFast(mat.specularColor,VdotH);float g=V_GGXFast(NdotL,NdotV,mat.alphaRoughness);float d=D_GGX(NdotH,mat.alphaRoughness);vec3 diffuseTerm=(1.0-f)*diffuseLambertian(mat);vec3 specularTerm=f*g*d;vec3 transformed_normal=vec3(-n.xy,n.z);float lighting_factor;
#ifdef RENDER_SHADOWS
lighting_factor=shadowed_light_factor_normal(transformed_normal,v_pos_light_view_0,v_pos_light_view_1,v_depth_shadows);
#else
lighting_factor=NdotL;
#endif
vec3 directLightColor=(specularTerm+diffuseTerm)*lighting_factor*lightColor;vec3 indirectLightColor=computeIndirectLightContribution(mat,NdotV,transformed_normal);vec3 color=(saturate(directLightColor)+indirectLightColor);float intensityFactor=1.0;
#if !defined(LIGHTING_3D_MODE)
const vec3 luminosityFactor=vec3(0.2126,0.7152,0.0722);float luminance=dot(diffuseTerm,luminosityFactor);intensityFactor=mix((1.0-u_lightintensity),max((1.0-luminance+u_lightintensity),1.0),NdotL);
#endif
color*=intensityFactor;return color;}void main() {vec3 lightDir;vec3 lightColor;
#ifdef LIGHTING_3D_MODE
lightDir=u_lighting_directional_dir;lightDir.xy=-lightDir.xy;lightColor=u_lighting_directional_color;
#else
lightDir=u_lightpos;lightColor=u_lightcolor;
#endif
vec4 finalColor;
#ifdef DIFFUSE_SHADED
vec3 N=getNormal();vec3 baseColor=getBaseColor().rgb;vec3 diffuse=getDiffuseShadedColor(baseColor,N,lightDir,lightColor);
#ifdef HAS_TEXTURE_u_occlusionTexture
float ao=(texture(u_occlusionTexture,uv_2f).r-1.0)*u_aoIntensity+1.0;diffuse*=ao;
#endif
finalColor=vec4(mix(diffuse,baseColor,u_emissive_strength),1.0)*u_opacity;
#else
Material mat=getPBRMaterial();vec3 color=computeLightContribution(mat,lightDir,lightColor);float ao=1.0;
#if defined (HAS_TEXTURE_u_occlusionTexture) && defined(HAS_ATTRIBUTE_a_uv_2f)
#ifdef OCCLUSION_TEXTURE_TRANSFORM
vec2 uv=uv_2f.xy*u_occlusionTextureTransform.zw+u_occlusionTextureTransform.xy;
#else
vec2 uv=uv_2f;
#endif
ao=(texture(u_occlusionTexture,uv).x-1.0)*u_aoIntensity+1.0;color*=ao;
#endif
vec4 emissive=u_emissiveFactor;
#if defined(HAS_TEXTURE_u_emissionTexture) && defined(HAS_ATTRIBUTE_a_uv_2f)
emissive.rgb*=sRGBToLinear(texture(u_emissionTexture,uv_2f).rgb);
#endif
#ifdef APPLY_LUT_ON_GPU
float emissiveFactorLength=max(length(u_emissiveFactor.rgb),0.001);emissive.rgb=sRGBToLinear(applyLUT(u_lutTexture,linearTosRGB(emissive.rgb/emissiveFactorLength).rbg))*emissiveFactorLength;
#endif
color+=emissive.rgb;float opacity=mat.baseColor.w*u_opacity;
#ifdef HAS_ATTRIBUTE_a_feature
float resEmission=v_roughness_metallic_emissive_alpha.z;resEmission*=v_height_based_emission_params.z+v_height_based_emission_params.w*pow(clamp(v_height_based_emission_params.x,0.0,1.0),v_height_based_emission_params.y);vec3 color_mix=v_color_mix.rgb;
#ifdef APPLY_LUT_ON_GPU
color_mix=applyLUT(u_lutTexture,color_mix);
#endif
color=mix(color,color_mix,min(1.0,resEmission));
#ifdef HAS_ATTRIBUTE_a_color_4f
float distance=length(vec2(1.3*max(0.0,abs(color_4f.x)-color_4f.z),color_4f.y));distance+= mix(0.5,0.0,clamp(resEmission-1.0,0.0,1.0));opacity*=v_roughness_metallic_emissive_alpha.w*saturate(1.0-distance*distance);
#endif
#endif
vec3 unlitColor=mat.baseColor.rgb*ao+emissive.rgb;color=mix(color,unlitColor,u_emissive_strength);color=linearTosRGB(color);color*=opacity;finalColor=vec4(color,opacity);
#endif
#ifdef DITHERED_DISCARD
if (abs(u_dithered_discard_threshold) < 1.0) {float ditherValue=fract(52.9829189*fract(0.06711056*gl_FragCoord.x+0.00583715*gl_FragCoord.y));float compareValue=mix(1.0-ditherValue,ditherValue,step(0.0,u_dithered_discard_threshold));if (abs(u_dithered_discard_threshold) < compareValue) {discard;}}
#endif
#ifdef FOG
finalColor=fog_dither(fog_apply_premultiplied(finalColor,v_fog_pos,v_position_height.w));
#endif
#ifdef RENDER_CUTOFF
finalColor*=v_cutoff_opacity;
#endif
glFragColor=finalColor;
#ifdef OVERDRAW_INSPECTOR
glFragColor=vec4(1.0);
#endif
HANDLE_WIREFRAME_DEBUG;}`,`#include "_prelude_fog.vertex.glsl"
#include "_prelude_shadow.vertex.glsl"
#include "_prelude_feature_cutout.vertex.glsl"
in vec3 a_pos_3f;
#pragma mapbox: define-attribute highp vec4 normal_4n
#pragma mapbox: define-attribute highp vec2 uv_2f
#pragma mapbox: define-attribute highp vec3 color_3f
#pragma mapbox: define-attribute highp vec4 color_4f
#pragma mapbox: define-attribute-vertex-shader-only highp uvec2 feature
#define MODEL_PART_COUNT 7u
#define MODEL_PART_STYLE_SIZE_VEC4 28u
#ifdef HAS_ATTRIBUTE_a_feature
struct ModelPartStyle {vec4 color_mix;vec4 rmea;vec4 gradient;float gradient_power;};layout(std140) uniform ModelPartStyleUniform {vec4 part_style[MODEL_PART_STYLE_SIZE_VEC4];} u_model_part_style;uniform vec4 u_model_mesh_params;
#endif
uniform mat4 u_matrix;uniform mat4 u_node_matrix;uniform mat4 u_lighting_matrix;uniform vec3 u_camera_pos;uniform vec4 u_color_mix;
#ifdef INSTANCED_ARRAYS
in vec4 a_normal_matrix0;in vec4 a_normal_matrix1;in vec4 a_normal_matrix2;in vec4 a_normal_matrix3;
#else
uniform highp mat4 u_normal_matrix;
#endif
#ifdef RENDER_SHADOWS
uniform mat4 u_light_matrix_0;uniform mat4 u_light_matrix_1;out highp vec4 v_pos_light_view_0;out highp vec4 v_pos_light_view_1;out float v_depth_shadows;
#endif
out vec4 v_position_height;out lowp vec4 v_color_mix;
#ifdef HAS_ATTRIBUTE_a_feature
out lowp vec4 v_roughness_metallic_emissive_alpha;out mediump vec4 v_height_based_emission_params;
#endif
vec3 sRGBToLinear(vec3 srgbIn) {return pow(srgbIn,vec3(2.2));}
#ifdef HAS_ATTRIBUTE_a_feature
uint decodeModelPartId(uvec2 feature) {uint partId=feature.y & 0xFu;return partId < MODEL_PART_COUNT ? partId : 0u;}vec4 decodeModelVertexColor(uvec2 feature) {uvec4 nibbles=uvec4(feature.x >> 12u,feature.x >> 8u,feature.x >> 4u,feature.x) & 0xFu;return vec4(nibbles*17u)/255.0;}ModelPartStyle readModelPartStyle(uint partId) {uint base=partId*4u;ModelPartStyle style;style.color_mix=u_model_part_style.part_style[base];style.rmea=u_model_part_style.part_style[base+1u];style.gradient=u_model_part_style.part_style[base+2u];style.gradient_power=u_model_part_style.part_style[base+3u].x;return style;}vec3 modelAlbedo(ModelPartStyle style,vec4 vertexColor) {float ambientOcclusion=mix(1.0,vertexColor.a,u_model_mesh_params.z);return ambientOcclusion*mix(vertexColor.rgb,sRGBToLinear(style.color_mix.rgb),style.color_mix.a);}vec4 resolveModelEmissiveGradient(ModelPartStyle style,float height) {float begin=u_model_mesh_params.x+u_model_mesh_params.y*style.gradient.x;float span=u_model_mesh_params.y*(style.gradient.y-style.gradient.x);return vec4((height-begin)/span,style.gradient_power,style.gradient.z,style.gradient.w);}
#endif
void main() {
#pragma mapbox: initialize-attribute highp vec4 normal_4n
#pragma mapbox: initialize-attribute highp vec2 uv_2f
#pragma mapbox: initialize-attribute highp vec3 color_3f
#pragma mapbox: initialize-attribute highp vec4 color_4f
#pragma mapbox: initialize-attribute-custom highp uvec2 feature
highp mat4 normal_matrix;
#ifdef INSTANCED_ARRAYS
normal_matrix=mat4(a_normal_matrix0,a_normal_matrix1,a_normal_matrix2,a_normal_matrix3);
#else
normal_matrix=u_normal_matrix;
#endif
vec3 local_pos;mat3 rs;
#ifdef MODEL_POSITION_ON_GPU
vec3 pos_color=normal_matrix[0].xyz;vec4 translate=normal_matrix[1];vec3 pos_a=floor(pos_color);vec3 rgb=1.05*(pos_color-pos_a);float hidden=float(pos_a.x > EXTENT);float color_mix=pos_a.z/100.0;v_color_mix=vec4(sRGBToLinear(rgb),color_mix);float meter_to_tile=normal_matrix[0].w;vec4 pos=vec4(pos_a.xy,translate.z,1.0);rs[0].x=normal_matrix[1].w;rs[0].yz=normal_matrix[2].xy;rs[1].xy=normal_matrix[2].zw;rs[1].z=normal_matrix[3].x;rs[2].xyz=normal_matrix[3].yzw;vec4 pos_node=u_lighting_matrix*vec4(a_pos_3f,1.0);vec3 rotated_pos_node=rs*pos_node.xyz;vec3 pos_model_tile=(rotated_pos_node+vec3(translate.xy,0.0))*vec3(meter_to_tile,meter_to_tile,1.0);pos.xyz+=pos_model_tile;local_pos=pos.xyz;gl_Position=mix(u_matrix*pos,AWAY,hidden);pos.z*=meter_to_tile;v_position_height.xyz=pos.xyz-u_camera_pos;
#else
local_pos=a_pos_3f;gl_Position=u_matrix*vec4(a_pos_3f,1);v_position_height.xyz=vec3(u_lighting_matrix*vec4(a_pos_3f,1));v_color_mix=vec4(sRGBToLinear(u_color_mix.rgb),u_color_mix.a);
#endif
v_position_height.w=a_pos_3f.z;
#ifdef HAS_ATTRIBUTE_a_feature
ModelPartStyle part_style=readModelPartStyle(decodeModelPartId(feature));v_color_mix=vec4(modelAlbedo(part_style,decodeModelVertexColor(feature)),1.0);v_roughness_metallic_emissive_alpha=part_style.rmea;v_height_based_emission_params=resolveModelEmissiveGradient(part_style,a_pos_3f.z);
#endif
#ifdef FOG
v_fog_pos=fog_position(local_pos);
#endif
#ifdef RENDER_CUTOFF
v_cutoff_opacity=cutoff_opacity(u_cutoff_params,native_clip_z_to_cutoff_depth(gl_Position.z,gl_Position.w));
#endif
#ifdef HAS_ATTRIBUTE_a_normal_4n
#ifdef MODEL_POSITION_ON_GPU
float x_squared_scale=dot(rs[0],rs[0]);float y_squared_scale=dot(rs[1],rs[1]);float z_squared_scale=dot(rs[2],rs[2]);vec3 squared_scale=vec3(x_squared_scale,y_squared_scale,z_squared_scale);normal_4n=vec4(rs*((u_lighting_matrix*vec4(normal_4n.xyz,0.0)).xyz/squared_scale),0.0);normal_4n=normalize(normal_4n);
#else
normal_4n=vec4((normal_matrix*vec4(normal_4n.xyz,0)).xyz,0.0);
#endif
#endif
#ifdef HAS_ATTRIBUTE_a_feature
#ifdef HAS_ATTRIBUTE_a_color_4f
v_roughness_metallic_emissive_alpha.w=clamp(color_4f.a*v_roughness_metallic_emissive_alpha.w*(v_roughness_metallic_emissive_alpha.z-1.0),0.0,1.0);
#endif
#endif
#ifdef RENDER_SHADOWS
vec4 shadow_pos=u_node_matrix*vec4(local_pos,1.0);
#ifdef NORMAL_OFFSET
#ifdef HAS_ATTRIBUTE_a_normal_4n
#ifdef MODEL_POSITION_ON_GPU
vec3 offset=shadow_normal_offset(vec3(-normal_4n.xy,normal_4n.z));shadow_pos.xyz+=offset*shadow_normal_offset_multiplier0();
#else
vec3 offset=shadow_normal_offset_model(normal_4n.xyz);shadow_pos.xyz+=offset*shadow_normal_offset_multiplier0();
#endif
#endif
#endif
v_pos_light_view_0=u_light_matrix_0*shadow_pos;v_pos_light_view_1=u_light_matrix_1*shadow_pos;v_depth_shadows=gl_Position.w;
#endif
}`),modelDepth:Ie(`void main() {}`,`in vec3 a_pos_3f;uniform mat4 u_matrix;
#ifdef MODEL_POSITION_ON_GPU
#ifdef INSTANCED_ARRAYS
in vec4 a_normal_matrix0;in vec4 a_normal_matrix1;in vec4 a_normal_matrix2;in vec4 a_normal_matrix3;
#else
uniform highp mat4 u_instance;
#endif
uniform highp mat4 u_node_matrix;
#endif
void main() {
#ifdef MODEL_POSITION_ON_GPU
highp mat4 instance;
#ifdef INSTANCED_ARRAYS
instance=mat4(a_normal_matrix0,a_normal_matrix1,a_normal_matrix2,a_normal_matrix3);
#else
instance=u_instance;
#endif
vec3 pos_color=instance[0].xyz;vec4 translate=instance[1];vec3 pos_a=floor(pos_color);float hidden=float(pos_a.x > EXTENT);float meter_to_tile=instance[0].w;vec4 pos=vec4(pos_a.xy,translate.z,1.0);mat3 rs;rs[0].x=instance[1].w;rs[0].yz=instance[2].xy;rs[1].xy=instance[2].zw;rs[1].z=instance[3].x;rs[2].xyz=instance[3].yzw;vec4 pos_node=u_node_matrix*vec4(a_pos_3f,1.0);vec3 rotated_pos_node=rs*pos_node.xyz;vec3 pos_model_tile=(rotated_pos_node+vec3(translate.xy,0.0))*vec3(meter_to_tile,meter_to_tile,1.0);pos.xyz+=pos_model_tile;gl_Position=mix(u_matrix*pos,AWAY,hidden);
#else
gl_Position=u_matrix*vec4(a_pos_3f,1);
#endif
}`),fillExtrusionDepth:Ie(`void main() {}`,`#include "_prelude_terrain.vertex.glsl"
#include "_prelude_material_table.vertex.glsl"
uniform mat4 u_matrix;uniform float u_edge_radius;uniform float u_width_scale;uniform float u_vertical_scale;
#ifdef TERRAIN
uniform int u_height_type;uniform int u_base_type;
#endif
in ivec4 a_pos_normal_ed;
#if defined(HAS_CENTROID) || defined(TERRAIN)
in uvec2 a_centroid_pos;
#endif
#ifdef RENDER_WALL_MODE
in ivec4 a_join_normal_inside;
#endif
#pragma mapbox: define highp float base
#pragma mapbox: define highp float height
#pragma mapbox: define highp float line_width
#pragma mapbox: define highp vec4 color
void main() {DECLARE_MATERIAL_TABLE_INFO
#pragma mapbox: initialize highp float base
#pragma mapbox: initialize highp float height
#pragma mapbox: initialize highp float line_width
#pragma mapbox: initialize highp vec4 color
base*=u_vertical_scale;height*=u_vertical_scale;vec3 top_up_ny=vec3(a_pos_normal_ed.xyz & 1);vec3 pos_nx=vec3(a_pos_normal_ed.xyz >> 1);base=max(0.0,base);height=max(0.0,top_up_ny.y==0.0 && top_up_ny.x==1.0 ? height-u_edge_radius : height);float t=top_up_ny.x;vec2 centroid_pos=vec2(0.0);
#if defined(HAS_CENTROID) || defined(TERRAIN)
centroid_pos=vec2(a_centroid_pos);
#endif
vec3 pos;
#ifdef TERRAIN
bool is_flat_height=centroid_pos.x !=0.0 && u_height_type==1;bool is_flat_base=centroid_pos.x !=0.0 && u_base_type==1;float ele=elevation(pos_nx.xy);bool is_elevation_encoded=centroid_pos.y==0.0 || (centroid_pos.y > 0.0 && int(centroid_pos.y)-(int(centroid_pos.y)/8)*8==7);float c_ele=is_flat_height || is_flat_base ? (is_elevation_encoded ? elevationFromUint16(centroid_pos.x) : flatElevation(centroid_pos)) : ele;float h_height=is_flat_height ? max(c_ele+height,ele+base+2.0) : ele+height;float h_base=is_flat_base ? max(c_ele+base,ele+base) : ele+(base==0.0 ?-5.0 : base);float h=t > 0.0 ? max(h_base,h_height) : h_base;pos=vec3(pos_nx.xy,h);
#else
pos=vec3(pos_nx.xy,t > 0.0 ? height : base);
#endif
#ifdef RENDER_WALL_MODE
vec3 join_normal_inside=vec3(a_join_normal_inside);vec2 wall_offset=u_width_scale*line_width*(join_normal_inside.xy/EXTENT);pos.xy+=(1.0-join_normal_inside.z)*wall_offset*0.5;pos.xy-=join_normal_inside.z*wall_offset*0.5;
#endif
float hidden=float((centroid_pos.x==0.0 && centroid_pos.y==1.0) || (color.a==0.0));gl_Position=mix(u_matrix*vec4(pos,1),AWAY,hidden);}`),fillExtrusionGroundEffect:Ie(`uniform highp float u_ao_pass;uniform highp float u_opacity;uniform highp float u_flood_light_intensity;uniform highp vec3 u_flood_light_color;uniform highp float u_attenuation;uniform sampler2D u_fb;uniform float u_fb_size;
#ifdef SDF_SUBPASS
in highp vec2 v_pos;in highp vec4 v_line_segment;in highp float v_flood_light_radius_tile;in highp vec2 v_ao;float line_df(highp vec2 a,highp vec2 b,highp vec2 p) {highp vec2 ba=b-a;highp vec2 pa=p-a;highp float r=clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0);return length(pa-r*ba);}
#ifdef FOG
in highp float v_fog;
#endif
#endif
void main() {
#ifdef CLEAR_SUBPASS
vec4 color=vec4(1.0);
#ifdef CLEAR_FROM_TEXTURE
color=texture(u_fb,gl_FragCoord.xy/vec2(u_fb_size));
#endif
glFragColor=color;
#else
#ifdef SDF_SUBPASS
highp float d=line_df(v_line_segment.xy,v_line_segment.zw,v_pos);highp float effect_radius=mix(v_flood_light_radius_tile,v_ao.y,u_ao_pass);d/=effect_radius;d=min(d,1.0);d=1.0-pow(1.0-d,u_attenuation);highp float effect_intensity=mix(u_flood_light_intensity,v_ao.x,u_ao_pass);highp float fog=1.0;
#ifdef FOG
fog=v_fog;
#endif
#ifdef RENDER_CUTOFF
fog*=v_cutoff_opacity;
#endif
glFragColor=vec4(vec3(0.0),mix(1.0,d,effect_intensity*u_opacity*fog));
#else
#ifdef USE_MRT1
glFragColor=vec4(0.0);out_Target1=vec4(1.0-texture(u_fb,gl_FragCoord.xy/vec2(u_fb_size)).a,0.0,0.0,0.0);
#else
vec4 color=mix(vec4(u_flood_light_color,1.0),vec4(vec3(0.0),1.0),u_ao_pass);
#ifdef OVERDRAW_INSPECTOR
color=vec4(1.0);
#endif
glFragColor=color;
#endif
#endif
HANDLE_WIREFRAME_DEBUG;
#endif
}`,`#include "_prelude_fog.vertex.glsl"
in highp ivec4 a_pos_end;in highp int a_angular_offset_factor;in highp uint a_hidden_by_landmark;
#ifdef SDF_SUBPASS
out highp vec2 v_pos;out highp vec4 v_line_segment;out highp float v_flood_light_radius_tile;out highp vec2 v_ao;
#ifdef FOG
out highp float v_fog;
#endif
#endif
uniform highp float u_flood_light_intensity;uniform highp mat4 u_matrix;uniform highp float u_ao_pass;uniform highp float u_meter_to_tile;uniform highp float u_edge_radius;uniform highp float u_dynamic_offset;uniform highp vec2 u_ao;
#pragma mapbox: define highp float flood_light_ground_radius
const float TANGENT_CUTOFF=4.0;const float NORM=32767.0;void main() {
#pragma mapbox: initialize highp float flood_light_ground_radius
vec4 pos_end=vec4(a_pos_end);vec2 p=pos_end.xy;vec2 q=floor(pos_end.zw*0.5);vec2 start_bottom=pos_end.zw-q*2.0;float fl_ground_radius=abs(flood_light_ground_radius);float direction=flood_light_ground_radius < 0.0 ?-1.0 : 1.0;float flood_radius_tile=fl_ground_radius*u_meter_to_tile;vec2 v=normalize(q-p);float ao_radius=u_ao.y/3.5;float effect_radius=mix(flood_radius_tile,ao_radius,u_ao_pass)+u_edge_radius;float angular_offset_factor=float(a_angular_offset_factor)/NORM*TANGENT_CUTOFF;float angular_offset=direction*angular_offset_factor*effect_radius;float top=1.0-start_bottom.y;float side=(0.5-start_bottom.x)*2.0;vec2 extrusion_parallel=v*side*mix(u_dynamic_offset,angular_offset,top);vec2 perp=vec2(v.y,-v.x);vec2 extrusion_perp=direction*perp*effect_radius*top;vec3 pos=vec3(mix(q,p,start_bottom.x),0.0);pos.xy+=extrusion_parallel+extrusion_perp;
#ifdef SDF_SUBPASS
v_pos=pos.xy;v_line_segment=vec4(p,q)+perp.xyxy*u_edge_radius;v_flood_light_radius_tile=flood_radius_tile;v_ao=vec2(u_ao.x,ao_radius);
#ifdef FOG
v_fog_pos=fog_position(pos);v_fog=1.0-fog(v_fog_pos);
#endif
#endif
float hidden_by_landmark=0.0;
#ifdef HAS_CENTROID
hidden_by_landmark=float(a_hidden_by_landmark);
#endif
float isFloodlit=float(fl_ground_radius > 0.0 && u_flood_light_intensity > 0.0);float hidden=mix(1.0-isFloodlit,isFloodlit,u_ao_pass);hidden+=hidden_by_landmark;gl_Position=mix(u_matrix*vec4(pos,1.0),AWAY,float(hidden > 0.0));
#if defined(SDF_SUBPASS) && defined(RENDER_CUTOFF)
v_cutoff_opacity=cutoff_opacity(u_cutoff_params,native_clip_z_to_cutoff_depth(gl_Position.z,gl_Position.w));
#endif
}`),groundShadow:Ie(`#include "_prelude_shadow.fragment.glsl"
#include "_prelude_indicator_cutout.fragment.glsl"
#include "_prelude_feature_cutout.fragment.glsl"
precision highp float;uniform vec3 u_ground_shadow_factor;in vec4 v_pos_light_view_0;in vec4 v_pos_light_view_1;
#ifdef FOG
in float v_fog_opacity;
#endif
void main() {float light=shadowed_light_factor_plane_bias(v_pos_light_view_0,v_pos_light_view_1,1.0/gl_FragCoord.w);vec3 shadow=mix(u_ground_shadow_factor,vec3(1.0),light);
#ifdef RENDER_CUTOFF
shadow=mix(vec3(1.0),shadow,cutoff_opacity(u_cutoff_params,1.0/gl_FragCoord.w));
#endif
#ifdef FOG
shadow=mix(shadow,vec3(1.0),v_fog_opacity);
#endif
glFragColor=vec4(shadow,1.0);}`,`#include "_prelude_fog.vertex.glsl"
uniform mat4 u_matrix;uniform mat4 u_light_matrix_0;uniform mat4 u_light_matrix_1;in ivec2 a_pos;out vec4 v_pos_light_view_0;out vec4 v_pos_light_view_1;
#ifdef FOG
out float v_fog_opacity;
#endif
void main() {gl_Position=u_matrix*vec4(a_pos,0.0,1.0);v_pos_light_view_0=u_light_matrix_0*vec4(a_pos,0.0,1.0);v_pos_light_view_1=u_light_matrix_1*vec4(a_pos,0.0,1.0);
#ifdef FOG
v_fog_pos=fog_position(vec2(a_pos));v_fog_opacity=fog(v_fog_pos);
#endif
}`)};var Ba=(e,o)=>({u_matrix:e,u_ground_shadow_factor:o});var Ga={model:e=>({u_matrix:new bn(e),u_lighting_matrix:new bn(e),u_normal_matrix:new bn(e),u_node_matrix:new bn(e),u_lightpos:new xn(e),u_lightintensity:new mt(e),u_lightcolor:new xn(e),u_camera_pos:new xn(e),u_opacity:new mt(e),u_baseColorFactor:new gr(e),u_emissiveFactor:new gr(e),u_metallicFactor:new mt(e),u_roughnessFactor:new mt(e),u_alphaMask:new Qe(e),u_alphaCutoff:new mt(e),u_baseColorTexture:new Qe(e),u_metallicRoughnessTexture:new Qe(e),u_normalTexture:new Qe(e),u_occlusionTexture:new Qe(e),u_emissionTexture:new Qe(e),u_lutTexture:new Qe(e),u_color_mix:new gr(e),u_aoIntensity:new mt(e),u_emissive_strength:new mt(e),u_occlusionTextureTransform:new gr(e),u_dithered_discard_threshold:new mt(e),u_model_mesh_params:new gr(e)}),modelDepth:e=>({u_matrix:new bn(e),u_instance:new bn(e),u_node_matrix:new bn(e)}),groundShadow:e=>({u_matrix:new bn(e),u_ground_shadow_factor:new xn(e)}),fillExtrusionDepth:Yg,fillExtrusionGroundEffect:_e$1};var Dt=[];function ha(e){return Dt[e]=Dt[e]||new Float64Array(16)}var Ot=[];var Ha=new Float32Array(16);var eo=class{constructor(o,t){this.aabb=o,this.lastCascade=t}};var to=class{add(o,t){let n=this.receivers[o.key];n!==void 0?(n.aabb.min[0]=Math.min(n.aabb.min[0],t.min[0]),n.aabb.min[1]=Math.min(n.aabb.min[1],t.min[1]),n.aabb.min[2]=Math.min(n.aabb.min[2],t.min[2]),n.aabb.max[0]=Math.max(n.aabb.max[0],t.max[0]),n.aabb.max[1]=Math.max(n.aabb.max[1],t.max[1]),n.aabb.max[2]=Math.max(n.aabb.max[2],t.max[2])):this.receivers[o.key]=new eo(t,null)}clear(){this.receivers={}}get(o){return this.receivers[o.key]}computeRequiredCascades(o,t,n){let a=Ot$1.fromPoints(o.points),s=0;for(let i in this.receivers){let d=this.receivers[i];if(!d||!a.intersectsAabb(d.aabb))continue;d.aabb.min=a.closestPoint(d.aabb.min),d.aabb.max=a.closestPoint(d.aabb.max);let l=d.aabb.getCorners();for(let c=0;c<n.length;c++){let u=!0;for(let _ of l){let m=[_[0]*t,_[1]*t,_[2]];if(Mt(m,m,n[c].matrix),m[0]<-1||m[0]>1||m[1]<-1||m[1]>1){u=!1;break}}if(d.lastCascade=c,s=Math.max(s,c),u)break}}return s+1}};function Pt(e,o,t){let s=ni([],$t$1([],t,o),$t$1([],e,o)),i=Mr(s);return i===0?[0,0,1,0]:(we(s,s,1/i),[s[0],s[1],s[2],-de(s,o)])}function Va(e,o,t,n,a,s){let i=e.zoom,d=e.scale,l=e.worldSize,c=1/l,u=e.aspect,_=Math.sqrt(1+u*u)*Math.tan(.5*e.fovX),m=_*_,v=n-t,p=n+t,x,b;m>v/p?(x=n,b=n*_):(x=.5*p*(1+m),b=.5*Math.sqrt(v*v+2*(n*n+t*t)*m+p*p*m*m));let h=e.projection.pixelsPerMeter(e.center.lat,l),f=e._camera.getCameraToWorldMercator(),y=[0,0,-x*c];Mt(y,y,f);let r=b*c,w=function(Y){return Y[0]/=d,Y[1]/=d,Y[2]=Pe(Y[2],e._center.lat),Y},g=e._edgeInsets;if(!(g.left===0&&g.top===0&&g.right===0&&g.bottom===0||g.left===g.right&&g.top===g.bottom)){let Y=e._camera.getWorldToCamera(e.worldSize,e.projection.zAxisUnit===`meters`?h:1),I=e._camera.getCameraToClipPerspective(e._fov,e.width/e.height,t,n);I[8]=2*-e.centerOffset.x/e.width,I[9]=2*e.centerOffset.y/e.height;let fe=new Float64Array(16);Ox(fe,I,Y);let Fe=new Float64Array(16);nm(Fe,fe);let Ge=xh.fromInvProjectionMatrix(Fe,l,i,!0);for(let me of Ge.points){let he=w(me);r=Math.max(r,cm(fd([],y,he)))}}r*=a/(a-1);let F=Math.acos(o[2]),T=Math.atan2(-o[0],-o[1]),R=new gl;R.position=y,R.setPitchBearing(F,T);let S=R.getWorldToCamera(l,h),M=r*l,H=Math.min(e._mercatorZfromZoom(17)*l*-2,-2*M),U=R.getCameraToClipOrthographic(-M,M,-M,M,H,(M+s*h)/o[2]),Z=new Float64Array(16);Be$1(Z,U,S);let Ce=sr(Math.floor(1e6*y[0])/1e6*l,Math.floor(1e6*y[1])/1e6*l,0),ie=.5*a,te=[0,0,0];Mt(te,Ce,Z),we(te,te,ie);let $e=[Math.floor(te[0]),Math.floor(te[1]),Math.floor(te[2])],N=[0,0,0];$t$1(N,te,$e),we(N,N,-1/ie);let C=new Float64Array(16);return se(C),ao$1(C,C,N),Be$1(Z,C,Z),[Z,M]}var Za={loaded:!0,drawModels:function(e,o,t,n){if(e.renderPass===`opaque`)return;let a=t.paint.get(`model-opacity`).constantOr(1),s=t.paint.get(`model-elevation-reference`),i=s===`ground`,d=s===`ground`;if(a===0)return;let l=t.paint.get(`model-cast-shadows`);if(e.renderPass===`shadow`&&(!l||e.terrain&&a<.65&&t.getPaintPropertyValue(`model-opacity`).expression instanceof dn))return;let c=e.shadowRenderer,u=t.paint.get(`model-receive-shadows`);c&&(c.useNormalOffset=!0,u||(c.enabled=!1));let _=()=>{c&&(c.useNormalOffset=!0,u||(c.enabled=!0))},m=o.getSource();if(e.renderPass===`light-beam`&&m.type!==`batched-model`)return;if(m.type===`vector`||m.type===`geojson`)return(function(r,w,g,F,T){let R=r.transform,S=R.projection.name===`globe`,M=R.getFreeCameraOptions().position;if(!r.modelManager)return;let H=r.modelManager;g.modelManager=H;let U=r.shadowRenderer,Z=g.getLayoutPropertyValue(`model-id`);if(Z.value===void 0)return;let Ce=Dt$1({},g.layout.get(`model-id`).parameters),ie=r.style.order.indexOf(g.fqid),te=g.paint.get(`model-opacity`).constantOr(1),$e=$t(r,g);for(let N of F){let C=w.getTile(N).getBucket(g);if(!C||C.projection.name!==R.projection.name)continue;let Y=C.getModelUris();if(Y&&!C.modelsRequested&&(H.addModelsFromBucket(Y,T),C.modelsRequested=!0),S)Ce.zoom=N.overscaledZ;else Ce.zoom=Da(N,R,M);let I=Z.possiblyEvaluate(Ce);if(Pa(r,C,N),ue.shadowUniformsInitialized=!1,ue.useSingleShadowCascade=!!U&&U.getMaxCascadeForTile(N.toUnwrapped())===0,r.renderPass===`shadow`&&U){if(r.currentShadowCascade===1&&C.isInsideFirstShadowMapFrustum)continue;let L=R.calculatePosMatrix(N.toUnwrapped());if(ue.tileMatrix.set(L),ue.shadowTileMatrix.set(U.calculateShadowPassMatrixFromMatrix(L)),ue.aabb.min=[0,0,0],ue.aabb.max[0]=ue.aabb.max[1]=8192,ue.aabb.max[2]=0,Ia(C,ue,r,g.scope))continue}let fe=1<<N.canonical.z,Fe=[((M.x-N.wrap)*fe-N.canonical.x)*q,(M.y*fe-N.canonical.y)*q,M.z*fe*q];r.conflationActive&&Object.keys(C.instancesPerModel).length>0&&r.style.isLayerClipped(g,w.getSource())&&C.updateReplacement(N,r.replacementSource,ie,g.scope)&&(C.uploaded=!1,C.upload(r.context));let Ge=0,me=new Array,he=new Array,ut=new Array;for(let L in C.instancesPerModel){let Q=C.instancesPerModel[L];Q.features.length>0&&!S&&(L=I.evaluate(Q.features[0].feature,{}));let j=H.getModel(L,T);if(j||H.hasURLBeenRequested(L)||C.modelUris.includes(L)||(C.modelUris.push(L),C.modelsRequested=!1),j&&j.uploaded)if(S){let Oe=we([],[M.x,M.y,M.z],r.transform.worldSize);lm(Oe,Oe);for(let oe=0;oe<Q.instancedDataArray.length;++oe){let z=[0,0,0],we=[1,1,1],k=mc(),Te=Q.tileCoordinatesForInstance(oe),pe=Q.transformForInstance(oe);am(we,pe),Dx(k,pe),tb(z,k);let Pe=Q.translationForInstance(oe),W=new dt(0,0);kt(C.canonical,W,Te.x,Te.y);let B=pd();fr(B,j,r.transform,W,z,we,Pe,!0,!1,!1);let ge=Q.colorForInstance(oe),He=im([],Oe),ft=sm([],[1,1,1/sv(W.lat,r.transform.zoom)]);ut.push({zScaleMatrix:ft,negCameraPosMatrix:He});for(let mt of j.nodes)Kt(r,mt,B,r.transform.expandedFarZProjMatrix,Ge,me,he,j.materialOverrides,te,ge);++Ge}}else{for(let Oe of j.nodes)xa(r,g,$e,Oe,Q,Fe,N,ue);r.options.showModelBounds&&r.renderPass===`translucent`&&pt$1.drawInstancedModelBounds&&pt$1.drawInstancedModelBounds(r,j.aabb,Q.instancedDataArray,N)}}if(S)if(r.renderPass===`shadow`){for(let L of he)_t(L.mesh,L.nodeModelMatrix,r,g);for(let L of me)_t(L.mesh,L.nodeModelMatrix,r,g)}else ma(r,g,me,he,ut)}})(e,o,t,n,ua(e,t)),void _();if(!m.loaded())return;if(m.type===`batched-model`)return(function(r,w,g,F$1){g.resetLayerRenderingStats(r);let T=r.context,R=r.transform,S=r.style.fog,M=r.shadowRenderer;if(R.projection.name!==`mercator`)return void zt(`Drawing 3D landmark models for ${R.projection.name} projection is not yet implemented`);let H=r.transform.getFreeCameraOptions().position,U=we([],[H.x,H.y,H.z],r.transform.worldSize),Z=lm([],U),Ce=im(new Float64Array(16),Z),ie$1=sv(R.center.lat,R.zoom),te=1/ie$1,$e=sm(new Float64Array(16),[1,1,te]),N=Be$1(new Float64Array(16),Ce,$e),C=g.paint.get(`model-opacity`).constantOr(1),Y=$t(r,g),I=r.renderPass===`shadow`,fe=S&&!I?va(R):null,Fe=new ie(T.gl.LEQUAL,ie.ReadWrite,r.depthRangeFor3D),Ge=new ie(T.gl.LEQUAL,ie.ReadOnly,r.depthRangeFor3D),me=new Ot$1([Infinity,Infinity,Infinity],[-Infinity,-Infinity,-Infinity]),he=r.renderPass===`light-beam`,ut=g.paint.get(`model-color-use-theme`).constantOr(`default`)===`none`,L=I&&M?M.getCurrentCascadeFrustum():R.getFrustum(R.scaleZoom(R.worldSize)),Q=g.paint.get(`model-front-cutoff`),j=Q[2]<1,Oe=$m(r,g.paint.get(`model-cutoff-fade-range`)),oe=g.getLayerRenderingStats();(function(z,we,k,Te){let pe=z.terrain?z.terrain.exaggeration():0,Pe=z.transform.zoom;for(let W of Te){let B=we.getTile(W).getBucket(k);B&&(B.setFilter(k.filter),z.conflationActive&&B.updateReplacement(W,z.replacementSource),B.evaluateTransform(z,k),z.terrain&&pe>0&&B.elevationUpdate(z.terrain,pe,W,k.source),B.needsReEvaluation(z,Pe,k)&&B.evaluate(k))}})(r,w,g,F$1),(function(){let z=new Map,we,k,Te;j?(we=F$1.length-1,k=-1,Te=-1):(we=0,k=F$1.length,Te=1);let pe=Fu(),Pe=new F(0,0);for(let W=we;W!==k;W+=Te){let B=F$1[W],ge=w.getTile(B).getBucket(g);if(!ge||!ge.uploaded)continue;let He=!1;!I&&M&&M.enabled&&(He=M.getMaxCascadeForTile(B.toUnwrapped())===0);let re=R.calculatePosMatrix(B.toUnwrapped()),ft=!!(ge.modelTraits&Er.HasMapboxMeshFeatures);Be$1(Wt,R.expandedFarZProjMatrix,re),Be$1(Je,N,re),nm(Je,Je),Tx(Je,Je);let mt=!I&&M&&M.enabled?M.computeCascadeTileMatrices(re):null;!I&&j&&(nm(Ae,re),Mt(pe,U,Ae),Pe.x=pe[0],Pe.y=pe[1]);let io=1/vo(B.canonical),Nt=[];ge.setFilter(g.filter);for(let O of ge.getNodesInfo()){if(O.hiddenByReplacement||!O.node.meshes)continue;let P=O.node,se=0;r.terrain&&P.elevation&&(se=P.elevation*r.terrain.exaggeration());let le=O.aabb,E=me.min,D=me.max;E[0]=le.min[0],E[1]=le.min[1],E[2]=le.min[2]+se,D[0]=le.max[0],D[1]=le.max[1],D[2]=le.max[2]+se,Mt(E,E,re),Mt(D,D,re);let J=O.evaluatedScale;if(J[0]<=1&&J[1]<=1&&J[2]<=1&&me.intersects(L)===0)continue;if(!I){Ft[0]=.5*(E[0]+D[0]),Ft[1]=.5*(E[1]+D[1]),Ft[2]=.5*(E[2]+D[2]);let qe=Gx(U,Ft)*ie$1,et=r._debugParams.lodSwitchDistance,X=et>=0;if(X&&et>=9999)O.targetLod=0;else{let de;if(X)de=et;else{let tt=(D[2]-E[2])*ie$1*J[2],pt=Math.max(D[0]-E[0],D[1]-E[1])*ie$1*Math.max(J[0],J[1]),Ie;Ie=tt>=30?1:pt>=80?.5:Math.max(tt,pt)>=20?.25:0,de=2e3+3e3*Ie}Na(O,qe,Math.min(r.frameTimeDelta,1e3/30),de,r._debugParams.lodSwitchFadeDuration)}}if(!I&&j){let qe=.16666666666666666;O.cameraCollisionOpacity=U[0]>E[0]&&U[0]<D[0]&&U[1]>E[1]&&U[1]<D[1]&&U[2]*ie$1<D[2]&&P.footprint&&Bf(Pe,P.footprint)?Math.max(O.cameraCollisionOpacity-qe,0):Math.min(1,O.cameraCollisionOpacity+qe)}let ht=P.anchor?P.anchor[0]:0,ve=P.anchor?P.anchor[1]:0,Ve=[ht*(J[0]-1)+O.evaluatedTranslation[0]*io,ve*(J[1]-1)+O.evaluatedTranslation[1]*io,se+O.evaluatedTranslation[2]],De=ct(_a,re,Ve,J);Mt(Be,jx(Be,ht,ve,se),P.globalMatrix),Mt(Be,Be,De);let $=R.expandedFarZProjMatrix,Ke=$[2]*Be[0]+$[6]*Be[1]+$[10]*Be[2]+$[14];P.hidden=!1;let Ne=C;I||(j&&(Ne*=O.cameraCollisionOpacity,Ne*=za(De,R,O.aabb,Q)),Ne*=La(Oe,Ke)),Ne!==0?Nt.push({nodeInfo:O,depth:Ke,opacity:Ne,tileTranslation:Ve}):P.hidden=!0}I||Nt.sort((O,P)=>!j||O.opacity===1&&P.opacity===1?O.depth<P.depth?-1:1:O.opacity===1?-1:P.opacity===1?1:O.depth>P.depth?-1:1);for(let O of Nt){let{nodeInfo:P,tileTranslation:se,opacity:le}=O,{node:E,evaluatedScale:D}=P,J=null;if(r._debugParams.show3DModelFootprints&&E.footprint){let X=E.id||E.name||`footprint`;if(!z.has(X)){let de=ct(new Float64Array(16),Wt,se,D);z.set(X,{node:E,mvp:de})}}let ht=ft?0:P.emissiveStrength,ve=P.targetLod,Ve=E.lodMeshes&&E.lodMeshes.length>0,De=Ve&&ve>0&&ve<1;if(I&&Ve&&Math.round(ve)===1)continue;let $=ct(_a,re,se,D);Be$1($,$,E.globalMatrix);let Ke=fe?Be$1(ga,fe,$):null,Ne=I&&M?M.calculateShadowPassMatrixFromMatrix($):null;I||(Be$1(Zt,R.expandedFarZProjMatrix,$),Be$1(Ee,N,$),Ct[0]=1/D[0],Ct[1]=-1/D[1],Ct[2]=1/D[2],ir(Ae,Je,Ct));let qe=De?2:1,et=Ve&&Math.round(ve)===1;for(let X=0;X<qe;++X){let de=De?X===1:et,tt=de?E.lodMeshes:E.meshes,pt=De?de?-ve:1-ve:1;for(let Ie=0;Ie<tt.length;++Ie){let V=tt[Ie],ot=!de&&Ie===E.lightMeshIndex,ro=Zt;if(ot){if(!he&&!r.terrain&&r.shadowRenderer){r.currentLayer<r.firstLightBeamLayer&&(r.firstLightBeamLayer=r.currentLayer);continue}ro=ct(Ta,Wt,se,D)}else if(he)continue;if(I){oe&&(oe.numRenderedVerticesInShadowPass+=V.vertexArray.length),_t(V,$,r,g,Ne);continue}oe&&(oe.numRenderedVerticesInTransparentPass+=V.vertexArray.length);let Le={defines:[]},It=[],gt=!!V.normalBuffer;M&&(M.useNormalOffset=gt);let Lt=Ca(P,V);if(no(Le.defines,It,V,r,ut?null:g.lut,Lt),ft||Le.defines.push(`DIFFUSE_SHADED`),He&&Le.defines.push(`SHADOWS_SINGLE_CASCADE`),S&&R.projection.name!==`globe`){let Me=V.aabb.min,co=V.aabb.max,[ba,ya]=S.getOpacityForBounds(Ke,Me[0],Me[1],co[0],co[1]);Le.overrideFog=ba>=.05||ya>=.05}let at=V.material,so;at.occlusionTexture&&at.occlusionTexture.offsetScale&&(so=at.occlusionTexture.offsetScale,Le.defines.push(`OCCLUSION_TEXTURE_TRANSFORM`)),De&&Le.defines.push(`DITHERED_DISCARD`);let je=r.getOrCreateProgram(`model`,Le);if(M&&M.enabled)if(J!==gt){for(let Me=0;Me<mt.length;Me++)ct(Yt[Me]=Yt[Me]||new Float64Array(16),mt[Me],se,D);M.setupShadowsFromCascadeMatrices(Yt,je,gt),J=gt}else je.setShadowUniformValues(T,M.getShadowUniformValues());r.uploadCommonUniforms(T,je,null,Ke);let lo=at.pbrMetallicRoughness;lo.metallicFactor=.9,lo.roughnessFactor=.5;let zt=ao(ro,Ee,Ae,E.globalMatrix,Y,le,at,ht,Ea,so,void 0,void 0,pt);zt.u_model_mesh_params=Aa(V,E,ot,de),Lt&&Lt.bind(T,je.program),!ot&&(P.hasTranslucentParts||le<1)&&je.draw(r,T.gl.TRIANGLES,Fe,_e.disabled,ne.disabled,ae.backCCW,zt,g.id,V.vertexBuffer,V.indexBuffer,V.segments,g.paint,r.transform.zoom,void 0,It),je.draw(r,T.gl.TRIANGLES,ot?Ge:Fe,_e.disabled,ot||le<1||P.hasTranslucentParts?ne.alphaBlended:ne.unblended,ae.backCCW,zt,g.id,V.vertexBuffer,V.indexBuffer,V.segments,g.paint,r.transform.zoom,void 0,It)}}if(r.options.showModelBounds&&!I&&!he&&pt$1.drawModelBounds)for(let X=0;X<E.meshes.length;++X)X!==E.lightMeshIndex&&pt$1.drawModelBounds(r,E.meshes[X].aabb,Zt)}}if(r._debugParams.show3DModelFootprints&&z.size>0){let W=Array.from(z.keys()).sort();for(let B of W){let{node:ge,mvp:He}=z.get(B);fa(r,0,ge,He)}}})()})(e,o,t,n),void _();if(m.type!==`model`)return;let v=m.getModels(),p=[],x=e.transform.getFreeCameraOptions().position,b=we([],[x.x,x.y,x.z],e.transform.worldSize);lm(b,b);let h=[],f=[],y=0;for(let r of v){let w=o.getFeatureState(``,r.id),g={type:`Unknown`,id:r.id,properties:r.featureProperties},F=t.paint.get(`model-rotation`).evaluate(g,w),T=t.paint.get(`model-scale`).evaluate(g,w),R=t.paint.get(`model-translation`).evaluate(g,w),S=t.paint.get(`model-opacity`).evaluate(g,w);Fa(t,r.id,w,r.featureProperties,r.nodeOverrideNames,r.nodeOverrides),Oa(t,r.id,w,r.featureProperties,r.materialOverrideNames,r.materialOverrides),r.nodeOverrides.size>0&&r.computeBoundsAndApplyParent(),r.computeModelMatrix(e,F,T,R,d,i,!1);let M=im([],b),U=sm([],[1,1,1/sv(r.position.lat,e.transform.zoom)]);p.push({zScaleMatrix:U,negCameraPosMatrix:M});for(let Z of r.nodes)Kt(e,Z,r.matrix,e.transform.expandedFarZProjMatrix,y,h,f,r.materialOverrides,S,void 0,r.lightOverrides);y++}if(h.sort((r,w)=>w.depth-r.depth),e.renderPass!==`shadow`){if(e._debugParams.show3DModelFootprints){let r=e.transform.projMatrix,w=new Map,g=(T,R)=>{if(T.footprint){let S=T.id||T.name||`footprint`;if(!w.has(S)){let M=Be$1([],r,R);w.set(S,{node:T,mvp:M})}}};for(let T of f)g(T.node,T.modelMatrix);for(let T of h)g(T.node,T.modelMatrix);let F=Array.from(w.keys()).sort();for(let T of F){let{node:R,mvp:S}=w.get(T);fa(e,0,R,S)}}ma(e,t,h,f,p),_()}else{for(let r of f)_t(r.mesh,r.nodeModelMatrix,e,t);for(let r of h)_t(r.mesh,r.nodeModelMatrix,e,t);_()}},prepare:function(e,o,t){let n=o.getSource();if(!n.loaded())return;if(n.type===`vector`||n.type===`geojson`)return void(t.modelManager&&t.modelManager.upload(t,ua(t,e)));if(n.type===`batched-model`||n.type!==`model`)return;let a=n.getModels();for(let s of a)s.upload(t.context)},shaders:Ua,programUniforms:Ga,ShadowRenderer:class{constructor(e){this.painter=e,this._enabled=!1,this._drawShadowAfterLayer=-1,this._numCascadesToRender=0,this._cascades=[],this._groundShadowTiles=[],this._receivers=new to,this._depthMode=new ie(e.context.gl.LEQUAL,ie.ReadWrite,[0,1]),this._uniformValues=iv(),this._forceDisable=!1,this._devtoolsFolder=null,this.useNormalOffset=!1,this._shadowParameters={cascadeCount:2,normalOffset:3,shadowMapResolution:2048}}destroy(){for(let e of this._cascades)e.texture.destroy(),e.framebuffer.destroy();this._cascades=[]}_hasCasterGeometry(e,o){let t=this.painter.style.getLayerSourceCache(e);if(!t)return!1;let n=t.getSource();if(n.type===`model`)return n.getModels().length>0;let a=o[t.id];if(!a)return!1;for(let s of a){let i=t.getTile(s);if(i&&i.getBucket(e))return!0}return!1}updateShadowParameters(e,o,t){let n=this.painter;if(this._enabled=!1,this._drawShadowAfterLayer=-1,this._receivers.clear(),!o||!o.properties)return;let a=o.properties.get(`shadow-intensity`),s=o.properties.get(`shadow-draw-before-layer`);if(!o.shadowsEnabled()||a<=0)return;let i=-1,d=0;for(let h of n.style.order){let f=n.style._mergedLayers[h];f.hasShadowPass()&&!f.isHidden(e.zoom)&&this._hasCasterGeometry(f,t)&&(i=d),!s||s!==h&&s!==f.slot||(this._drawShadowAfterLayer=d>0?d-1:0),d+=1}if(this._enabled=i>=0,!this.enabled)return;this._drawShadowAfterLayer<0&&(this._drawShadowAfterLayer=i);let l=n.context,c=this._shadowParameters.shadowMapResolution,u=this._shadowParameters.shadowMapResolution;if(this._cascades.length===0||this._shadowParameters.shadowMapResolution!==this._cascades[0].texture.size[0]){this._cascades=[];for(let h=0;h<this._shadowParameters.cascadeCount;++h){let f=l.gl,y=l.createFramebuffer(c,u,0,`texture`),r=new gu(l,{width:c,height:u,data:null},f.DEPTH_COMPONENT16);y.depthAttachment.set(r.texture),this._cascades.push({framebuffer:y,texture:r,matrix:[],far:0,boundingSphereRadius:0,frustum:new xh,scale:0})}}this.shadowDirection=bm(o);let _=0;if(e.elevation){let h=e.elevation,f=[1e4,-1e4];h.visibleDemTiles.filter(y=>y.dem).forEach(y=>{let r=y.dem.tree;f[0]=Math.min(f[0],r.minimums[0]),f[1]=Math.max(f[1],r.maximums[0])}),f[0]!==1e4&&(_=(f[1]-f[0])*h.exaggeration())}let m=1.5*e.cameraToCenterDistance,v=3*m,p=new Float64Array(16);for(let h=0;h<this._cascades.length;++h){let f=this._cascades[h],y=e.height/50,r=1;this._shadowParameters.cascadeCount===1?r=v:h===0?r=m:(y=m,r=v);let[w,g]=Va(e,this.shadowDirection,y,r,this._shadowParameters.shadowMapResolution,_);f.scale=e.scale,f.matrix=w,f.boundingSphereRadius=g,nm(p,f.matrix),f.frustum=xh.fromInvProjectionMatrix(p,1,0,!0),f.far=r}let x=this._cascades.length-1;this._uniformValues.u_fade_range=[.75*this._cascades[x].far,this._cascades[x].far],this._uniformValues.u_shadow_intensity=a,this._uniformValues.u_shadow_direction=[this.shadowDirection[0],this.shadowDirection[1],this.shadowDirection[2]],this._uniformValues.u_shadow_texel_size=1/this._shadowParameters.shadowMapResolution,this._uniformValues.u_shadow_map_resolution=this._shadowParameters.shadowMapResolution,this._uniformValues.u_shadowmap_0=Bp.ShadowMap0,this._uniformValues.u_shadowmap_1=Bp.ShadowMap0+1,this._groundShadowTiles=n.transform.coveringTiles({tileSize:512,renderWorldCopies:!0});let b=n.transform.elevation;for(let h of this._groundShadowTiles){let f={min:0,max:0};if(b){let y=b.getMinMaxForTile(h);y&&(f=y)}this.addShadowReceiver(h.toUnwrapped(),f.min,f.max)}}get enabled(){return this._enabled&&!this._forceDisable}set enabled(e){this._enabled=e}drawShadowPass(e,o){if(!this.enabled)return;let t=this.painter,n=t.context;this._numCascadesToRender=this._receivers.computeRequiredCascades(t.transform.getFrustum(0),t.transform.worldSize,this._cascades),n.viewport.set([0,0,this._shadowParameters.shadowMapResolution,this._shadowParameters.shadowMapResolution]);for(let a=0;a<this._numCascadesToRender;++a){t.currentShadowCascade=a,n.bindFramebuffer.set(this._cascades[a].framebuffer.framebuffer),n.clear({color:pt.white,depth:1});for(let s of e.order){let i=e._mergedLayers[s];if(!i.hasShadowPass()||i.isHidden(t.transform.zoom))continue;let d=e.getLayerSourceCache(i),l=d?o[d.id]:void 0;(i.type===`model`||l&&l.length)&&t.renderLayer(t,d,i,l)}}t.currentShadowCascade=0}drawGroundShadows(){if(!this.enabled)return;let e=this.painter,o=e.style,t=e.context,n=t.gl,a=o.directionalLight,s=o.ambientLight;if(!a||!s)return;let i=[],d=$m(e,e.longestCutoffRange);d.shouldRenderCutoff&&i.push(`RENDER_CUTOFF`),i.push(`RENDER_SHADOWS`),this.useNormalOffset&&i.push(`NORMAL_OFFSET`);let l=Mr$1(o,a,s),c=new ie(n.LEQUAL,ie.ReadOnly,e.depthRangeFor3D),u=new _e({func:n.EQUAL,mask:255},0,255,n.KEEP,n.KEEP,n.KEEP);for(let _ of this._groundShadowTiles){let m=_.toUnwrapped(),v=e.isTileAffectedByFog(_),p=e.getOrCreateProgram(`groundShadow`,{defines:i,overrideFog:v});this.setupShadows(m,p),e.uploadCommonUniforms(t,p,m,null,d);let x=Ba(e.transform.calculateProjMatrix(m),l);p.draw(e,n.TRIANGLES,c,u,ne.multiply,ae.disabled,x,`ground_shadow`,e.tileExtentBuffer,e.quadTriangleIndexBuffer,e.tileExtentSegments,null,e.transform.zoom,null,null)}}getShadowPassDepthMode(){return this._depthMode}getGroundShadowLayerIndex(){return this._drawShadowAfterLayer}calculateShadowPassMatrixFromTile(e){let o=this.painter.transform,t=this._cascades[this.painter.currentShadowCascade].matrix;return Be$1(new Float32Array(16),t,o.calculatePosMatrix(e))}calculateShadowPassMatrixFromMatrix(e){return Be$1(Ha,this._cascades[this.painter.currentShadowCascade].matrix,e)}setupShadows(e,o,t){if(!this.enabled)return;let n=this.painter.transform,a=this.painter.context,s=a.gl,i=this._uniformValues,d=n.calculatePosMatrix(e);for(let l=0;l<this._cascades.length;l++){let c=ha(l);Be$1(c,this._cascades[l].matrix,d),i[l===0?`u_light_matrix_0`:`u_light_matrix_1`]=c,a.activeTexture.set(s.TEXTURE0+Bp.ShadowMap0+l),this._cascades[l].texture.bindExtraParam(s.LINEAR,s.LINEAR,s.CLAMP_TO_EDGE,s.CLAMP_TO_EDGE,s.GREATER)}if(this.useNormalOffset=!!t,this.useNormalOffset){let l=vo(e.canonical),c=2/n.tileSize*q/this._shadowParameters.shadowMapResolution,u=c*this._cascades[0].boundingSphereRadius,_=c*this._cascades.at(-1).boundingSphereRadius,m=(t===`vector-tile`?1:3)*(function(v){let p=nt((v-22)/-22,0,1);return .125*(1-p)+4*p})(n.zoom);i.u_shadow_normal_offset=[l,u*m,_*m],i.u_shadow_bias=[1e-4,.0012,.012]}else i.u_shadow_bias=[36e-5,.0012,.012];o.setShadowUniformValues(a,i)}computeCascadeTileMatrices(e){let o=this._shadowParameters.cascadeCount;for(let t=0;t<o;t++)Be$1(Ot[t]=Ot[t]||new Float64Array(16),this._cascades[t].matrix,e);return Ot.length=o,Ot}setupShadowsFromMatrix(e,o,t=!1){if(!this.enabled)return;let n=this._shadowParameters.cascadeCount;for(let a=0;a<n;a++)Be$1(ha(a),this._cascades[a].matrix,e);Dt.length=n,this.setupShadowsFromCascadeMatrices(Dt,o,t)}setupShadowsFromCascadeMatrices(e,o,t=!1){if(!this.enabled)return;let n=this.painter.context,a=n.gl,s=this._uniformValues;for(let i=0;i<this._shadowParameters.cascadeCount;i++)s[i===0?`u_light_matrix_0`:`u_light_matrix_1`]=e[i],n.activeTexture.set(a.TEXTURE0+Bp.ShadowMap0+i),this._cascades[i].texture.bindExtraParam(a.LINEAR,a.LINEAR,a.CLAMP_TO_EDGE,a.CLAMP_TO_EDGE,a.GREATER);if(this.useNormalOffset=t,t){let i=this._shadowParameters.normalOffset;s.u_shadow_normal_offset=[1,i,i],s.u_shadow_bias=[6e-5,.0012,.012]}else s.u_shadow_bias=[36e-5,.0012,.012];o.setShadowUniformValues(n,s)}getShadowUniformValues(){return this._uniformValues}getCurrentCascadeFrustum(){return this._cascades[this.painter.currentShadowCascade].frustum}computeSimplifiedTileShadowVolume(e,o,t,n){if(n[2]>=0)return{};let a=(function(d,l,c){let u=c/(1<<d.canonical.z);return new Ot$1([d.canonical.x*u+d.wrap*c,d.canonical.y*u+d.wrap*c,0],[(d.canonical.x+1)*u+d.wrap*c,(d.canonical.y+1)*u+d.wrap*c,l])})(e,o,t).getCorners(),s=o/-n[2];n[0]<0?(yr(a[0],a[0],[n[0]*s,0,0]),yr(a[3],a[3],[n[0]*s,0,0])):n[0]>0&&(yr(a[1],a[1],[n[0]*s,0,0]),yr(a[2],a[2],[n[0]*s,0,0])),n[1]<0?(yr(a[0],a[0],[0,n[1]*s,0]),yr(a[1],a[1],[0,n[1]*s,0])):n[1]>0&&(yr(a[2],a[2],[0,n[1]*s,0]),yr(a[3],a[3],[0,n[1]*s,0]));let i={};return i.vertices=a,i.planes=[Pt(a[1],a[0],a[4]),Pt(a[2],a[1],a[5]),Pt(a[3],a[2],a[6]),Pt(a[0],a[3],a[7])],i}addShadowReceiver(e,o,t){this._receivers.add(e,Ot$1.fromTileIdAndHeight(e,o,t))}getMaxCascadeForTile(e){let o=this._receivers.get(e);return o&&o.lastCascade?o.lastCascade:0}},drawGroundEffect:de$1,queryModelLayerRendered:function(e,o,t,n){let a=t.getSource();if(!a||a.type!==`model`)return{};let s=a,i={};i[e.id]=[];let d=i[e.id],l=0;for(let c of s.models){let u=t.getFeatureState(e.sourceLayer,c.id),_={type:`Unknown`,id:c.id,properties:c.featureProperties},m=e.paint.get(`model-rotation`).evaluate(_,u),v=e.paint.get(`model-scale`).evaluate(_,u),p=e.paint.get(`model-translation`).evaluate(_,u),x=e.paint.get(`model-elevation-reference`),b=[];fr(b,c,n,c.position,m,v,p,x===`ground`,x===`ground`,!1),n.projection.name===`globe`&&(b=cr(b,n));let h=Be$1([],n.projMatrix,b),y=_r(o.isPointQuery()?o.screenBounds:o.screenGeometry,n,h,c.aabb);if(y!=null){let r=new Zi(void 0,0,0,0,c.id);r.layer=e.layer,r.properties=structuredClone(c.featureProperties),r.properties.layer=e.id,r.properties.uri=c.uri,r.properties.orientation=c.orientation,r.sourceLayer=e.sourceLayer,r.geometry={type:`Point`,coordinates:[c.position.lng,c.position.lat]},r.state=u,r.source=e.source,d.push({featureIndex:l,feature:r,intersectionZ:y})}++l}return i},queryModelLayerIntersectsFeature:function(e,o,t,n,a,s){if(!e.modelManager)return!1;let i=e.modelManager,d=o.tile.getBucket(e);if(!(d&&d instanceof ne$1))return!1;for(let l in d.instancesPerModel){let c=d.instancesPerModel[l],u=t.id!==void 0?t.id:t.properties&&Object.hasOwn(t.properties,`id`)?t.properties.id:void 0;if(Object.hasOwn(c.idToFeaturesIndex,u)){let _=c.features[c.idToFeaturesIndex[u]],m=i.getModel(l,s||e.scope);if(!m)return!1;let v=[],p=new dt(0,0),x=d.canonical,b=Number.MAX_VALUE;for(let h=0;h<_.instancedDataCount;++h){let f=16*(_.instancedDataOffset+h),y=c.instancedDataArray.float32,r=[y[f+4],y[f+5],y[f+6]];kt(x,p,Math.floor(y[f]),Math.floor(y[f+1])),fr(v,m,a,p,_.rotation,_.scale,r,!1,!1,!1),a.projection.name===`globe`&&(v=cr(v,a));let w=Be$1([],a.projMatrix,v),g=o.queryGeometry,T=_r(g.isPointQuery()?g.screenBounds:g.screenGeometry,a,w,m.aabb);T!=null&&(b=Math.min(T,b))}return b!==Number.MAX_VALUE&&b}}return!1},loadMatchingModelFeature:function(e,o,t,n){let a=e.getNodesInfo()[o];if(!a||a.hiddenByReplacement||!a.node.meshes)return;let s=Number.MAX_VALUE,i=a.node,d=t.tile,l=n.calculatePosMatrix(d.tileID.toUnwrapped()),c=a.evaluatedScale,u=0;n.elevation&&i.elevation&&(u=i.elevation*n.elevation.exaggeration());let _=i.anchor?i.anchor[0]:0,m=i.anchor?i.anchor[1]:0,v=ao$1(new Float64Array(16),l,[_*(c[0]-1),m*(c[1]-1),u]);ir(v,v,c);let p=t.queryGeometry,x=p.isPointQuery()?p.screenBounds:p.screenGeometry,b=function(f){let y=Be$1([],v,f.globalMatrix);Be$1(y,n.expandedFarZProjMatrix,y);for(let r=0;r<f.meshes.length;++r){let w=f.meshes[r];if(r===f.lightMeshIndex)continue;let g=_r(x,n,y,w.aabb);g!=null&&(s=Math.min(g,s))}if(f.children)for(let r of f.children)b(r)};if(b(i),s===Number.MAX_VALUE)return;let h=new dt(0,0);return kt(d.tileID.canonical,h,a.node.anchor[0],a.node.anchor[1]),{intersectionZ:s,position:h,feature:a.feature}},ModelSource:class e extends sl{constructor(o,t,n,a){super(),this.id=o,this.type=`model`,this.models=[],this._options=t,this._modelsInfo=new Map,this._abortController=null}cancelModelRequests(){this._abortController&&(this._abortController.abort(),this._abortController=null)}async loadGLTFFromURI(o,t){return Kt$1(o,n=>this.map._requestManager.transformRequest(n,Cu.Model,t),t)}async loadModel(o,t,n){try{let a=await this.loadGLTFFromURI(t.uri,n);if(n.aborted)return;let s=this._modelsInfo.get(o);if(!s)return;let i=Wt$1(a),d=s.modelSpec,l=new Xe$1(o,d.uri,d.position,d.orientation,i);e.applyModelSpecification(l,d),l.computeBoundsAndApplyParent(),this.models.push(l),s.model=l}catch(a){if(n.aborted)return;this.fire(new il(new Error(`Could not load model ${o} from ${t.uri}`,{cause:a})))}}async load(){this._abortController||(this._abortController=new AbortController);let o=this._abortController.signal,t=[];for(let n in this._options.models){let a=this._options.models[n],s=this._modelsInfo.get(n);if(s&&s.model){s.modelSpec=a;let i=s.model;i.position=a.position!=null?new dt(a.position[0],a.position[1]):new dt(0,0),i.orientation=a.orientation??[0,0,0],e.applyModelSpecification(i,a),i.computeBoundsAndApplyParent(),this.models.push(i)}else s?s.modelSpec=a:(this._modelsInfo.set(n,{modelSpec:a,model:null}),t.push(this.loadModel(n,a,o)))}t.length!==0?(await Promise.allSettled(t),o.aborted||this.fire(new Ds(`data`,{dataType:`source`,sourceDataType:`metadata`}))):this.loaded()&&this.fire(new Ds(`data`,{dataType:`source`,sourceDataType:`metadata`}))}static arrayFromColorSpecification(o){let t=o;if(t===void 0)return;if(Array.isArray(t))return[t[0],t[1],t[2]];let n=pt.parse(t);return n?[n.r,n.g,n.b]:void 0}static applyModelSpecification(o,t){if(t.nodeOverrides&&e.convertNodeOverrides(o,t.nodeOverrides),t.materialOverrides&&e.convertMaterialOverrides(o,t.materialOverrides),t.nodeOverrideNames&&(o.nodeOverrideNames=[...t.nodeOverrideNames]),t.materialOverrideNames&&(o.materialOverrideNames=[...t.materialOverrideNames]),t.featureProperties&&(o.featureProperties=t.featureProperties),t.lightOverrides){let n=t.lightOverrides,a=e.arrayFromColorSpecification(n[`light-ambient-color`]),s=e.arrayFromColorSpecification(n[`light-directional-color`]);o.lightOverrides={ambientIntensity:n[`light-ambient-intensity`],ambientColor:a,directionalIntensity:n[`light-directional-intensity`],directionalColor:s}}else o.lightOverrides=void 0}static convertNodeOverrides(o,t){if(Array.isArray(t)&&t.every(n=>typeof n==`string`)){o.nodeOverrideNames=[];for(let n of t)o.nodeOverrideNames.push(n)}else Object.entries(t).forEach(([n,a])=>{let s={orientation:[0,0,0],minZoom:void 0,maxZoom:void 0};if(Object.hasOwn(a,`orientation`)){let i=a.orientation;i&&(s.orientation=i)}Object.hasOwn(a,`minzoom`)&&(s.minZoom=a.minzoom),Object.hasOwn(a,`maxzoom`)&&(s.maxZoom=a.maxzoom),o.nodeOverrides.set(n,s)})}static convertMaterialOverrides(o,t){if(Array.isArray(t)&&t.every(n=>typeof n==`string`)){o.materialOverrideNames=[];for(let n of t)o.materialOverrideNames.push(n)}else Object.entries(t).forEach(([n,a])=>{let s=e.arrayFromColorSpecification(a[`model-color`]),i={color:s!==void 0?new pt(s[0],s[1],s[2]):new pt(1,1,1),colorMix:0,emissionStrength:0,opacity:1},d=a[`model-color-mix-intensity`];d!==void 0&&(i.colorMix=d);let l=a[`model-emissive-strength`];l!==void 0&&(i.emissionStrength=l);let c=a[`model-opacity`];c!==void 0&&(i.opacity=c),o.materialOverrides.set(n,i)})}onAdd(o){this.map=o,this.load()}hasTransition(){return!1}loaded(){if(this._modelsInfo.size===0)return!0;for(let o of this._modelsInfo.values())if(o.model==null)return!1;return!0}getModels(){return this.models}loadTile(o,t){}serialize(){return this._options}setProperty(o,t){return!1}reload(){this.cancelModelRequests();let o=Sl(this.id,this.scope);this.map.style.clearSource(o),this.models=[],this._modelsInfo.clear(),this.load()}onRemove(o){this.cancelModelRequests()}setModels(o){this.models=[];let t=new Map;for(let n in o){let a=o[n],s=this._modelsInfo.get(n);s&&s.modelSpec.uri===a.uri&&t.set(n,s)}if(this._modelsInfo.size!==t.size){this.cancelModelRequests();for(let[n,a]of t)a.model||t.delete(n)}this._modelsInfo=t,this._options.models=o,this.load()}},Tiled3dModelSource:class extends sl{constructor(e,o,t,n){super(),this.type=`batched-model`,this.id=e,this.tileSize=512,this._options=o,this.tiles=this._options.tiles,this.maxzoom=o.maxzoom||19,this.minzoom=o.minzoom||0,this.roundZoom=!0,this.usedInConflation=!0,this.dispatcher=t,this.reparseOverscaled=!1,this.scheme=`xyz`,this._loaded=!1,this.setEventedParent(n)}onAdd(e){this.map=e,this.load()}reload(){this.cancelTileJSONRequest();let e=Sl(this.id,this.scope);this.load(()=>this.map.style.clearSource(e))}cancelTileJSONRequest(){this._tileJSONRequest&&(this._tileJSONRequest.cancel(),this._tileJSONRequest=null)}load(e){this._loaded=!1,this.fire(new Ds(`dataloading`,{dataType:`source`}));let o=Array.isArray(this.map._language)?this.map._language.join():this.map._language,t=this.map.getWorldview();this._tileJSONRequest=Vw(this._options,this.map._requestManager,o,t,(n,a)=>{this._tileJSONRequest=null,this._loaded=!0,n?(o&&console.warn(`Ensure that your requested language string is a valid BCP-47 code or list of codes. Found: ${o}`),t&&t.length!==2&&console.warn(`Requested worldview strings must be a valid ISO alpha-2 code. Found: ${t}`),this.fire(new il(n))):a&&(Object.assign(this,a),this.tileBounds=new zs(a),ap(a.tiles,this.map._requestManager._customAccessToken),this.fire(new Ds(`data`,{dataType:`source`,sourceDataType:`metadata`})),this.fire(new Ds(`data`,{dataType:`source`,sourceDataType:`content`}))),e&&e(n)})}hasTransition(){return!1}hasTile(e){return!this.tileBounds||this.tileBounds.contains(e.canonical)}loaded(){return this._loaded}async loadTile(e,o){let t=this.map._requestManager.normalizeTileURL(e.tileID.canonical.url(this.tiles,this.scheme)),n=!e.actor||e.state===`expired`;if(n)e.actor=this.dispatcher.getActor();else{if(e.state===`loading`)return void(e.reloadCallback=o);if(e.buckets){let d=Object.values(e.buckets);for(let l of d)l.dirty=!0;e.state=`loaded`;return}}let a=n?`loadTile`:`reloadTile`,s=new AbortController;e.request=s;let i=(d,l)=>(delete e.request,e.aborted?o(null):d&&!Om(d)?o(d):(this.map._refreshExpiredTiles&&l&&e.setExpiryData(zb(l.headers)),e.loadModelData(l,this.map.painter),e.state=`loaded`,o(null),void(e.reloadCallback&&(this.loadTile(e,e.reloadCallback),e.reloadCallback=null))));try{let d=await this.map._requestManager.transformRequest(t,Cu.Tile,s.signal);if(s.signal.aborted)return o(null);let l={request:d,data:void 0,uid:e.uid,tileID:e.tileID,tileZoom:e.tileZoom,zoom:e.tileID.overscaledZ,tileSize:this.tileSize*e.tileID.overscaleFactor(),type:this.type,source:this.id,scope:this.scope,showCollisionBoxes:this.map.showCollisionBoxes,renderSourceType:e.renderSourceType,brightness:this.map.style&&this.map.style.getBrightness()||0,pixelRatio:Ir.devicePixelRatio,promoteId:this.promoteId};e.request=e.actor.sendCancelable(a,l,{},i)}catch(d){if(s.signal.aborted)return o(null);o(d)}}abortTile(e){e.request&&(e.request.abort(),delete e.request),e.actor&&e.actor.notify(`abortTile`,{uid:e.uid,type:this.type,source:this.id,scope:this.scope})}serialize(){return Dt$1({},this._options)}},loadModel:Ur};export{Za as Standard};