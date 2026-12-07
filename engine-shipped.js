/*! Bundled from bidi-js 1.1.0 (MIT). Copyright (c) 2021 Jason Johnston.
 *  Full notice in THIRD-PARTY-NOTICES.md. Do not edit the bundle body. */
!function(r,e){"object"==typeof exports&&"undefined"!=typeof module?module.exports=e():"function"==typeof define&&define.amd?define(e):(r="undefined"!=typeof globalThis?globalThis:r||self).bidi_js=e()}(this,function(){"use strict";return function(){return function(r){var e={R:"13k,1a,2,3,3,2+1j,ch+16,a+1,5+2,2+n,5,a,4,6+16,4+3,h+1b,4mo,179q,2+9,2+11,2i9+7y,2+68,4,3+4,5+13,4+3,2+4k,3+29,8+cf,1t+7z,w+17,3+3m,1t+3z,16o1+5r,8+30,8+mc,29+1r,29+4v,75+73",EN:"1c+9,3d+1,6,187+9,513,4+5,7+9,sf+j,175h+9,qw+q,161f+1d,4xt+a,25i+9",ES:"17,2,6dp+1,f+1,av,16vr,mx+1,4o,2",ET:"z+2,3h+3,b+1,ym,3e+1,2o,p4+1,8,6u,7c,g6,1wc,1n9+4,30+1b,2n,6d,qhx+1,h0m,a+1,49+2,63+1,4+1,6bb+3,12jj",AN:"16o+5,2j+9,2+1,35,ed,1ff2+9,87+u",CS:"18,2+1,b,2u,12k,55v,l,17v0,2,3,53,2+1,b",B:"a,3,f+2,2v,690",S:"9,2,k",WS:"c,k,4f4,1vk+a,u,1j,335",ON:"x+1,4+4,h+5,r+5,r+3,z,5+3,2+1,2+1,5,2+2,3+4,o,w,ci+1,8+d,3+d,6+8,2+g,39+1,9,6+1,2,33,b8,3+1,3c+1,7+1,5r,b,7h+3,sa+5,2,3i+6,jg+3,ur+9,2v,ij+1,9g+9,7+a,8m,4+1,49+x,14u,2+2,c+2,e+2,e+2,e+1,i+n,e+e,2+p,u+2,e+2,36+1,2+3,2+1,b,2+2,6+5,2,2,2,h+1,5+4,6+3,3+f,16+2,5+3l,3+81,1y+p,2+40,q+a,m+13,2r+ch,2+9e,75+hf,3+v,2+2w,6e+5,f+6,75+2a,1a+p,2+2g,d+5x,r+b,6+3,4+o,g,6+1,6+2,2k+1,4,2j,5h+z,1m+1,1e+f,t+2,1f+e,d+3,4o+3,2s+1,w,535+1r,h3l+1i,93+2,2s,b+1,3l+x,2v,4g+3,21+3,kz+1,g5v+1,5a,j+9,n+v,2,3,2+8,2+1,3+2,2,3,46+1,4+4,h+5,r+5,r+a,3h+2,4+6,b+4,78,1r+24,4+c,4,1hb,ey+6,103+j,16j+c,1ux+7,5+g,fsh,jdq+1t,4,57+2e,p1,1m,1m,1m,1m,4kt+1,7j+17,5+2r,d+e,3+e,2+e,2+10,m+4,w,1n+5,1q,4z+5,4b+rb,9+c,4+c,4+37,d+2g,8+b,l+b,5+1j,9+9,7+13,9+t,3+1,27+3c,2+29,2+3q,d+d,3+4,4+2,6+6,a+o,8+6,a+2,e+6,16+42,2+1i",BN:"0+8,6+d,2s+5,2+p,e,4m9,1kt+2,2b+5,5+5,17q9+v,7k,6p+8,6+1,119d+3,440+7,96s+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+1,1ekf+75,6p+2rz,1ben+1,1ekf+1,1ekf+1",NSM:"lc+33,7o+6,7c+18,2,2+1,2+1,2,21+a,1d+k,h,2u+6,3+5,3+1,2+3,10,v+q,2k+a,1n+8,a,p+3,2+8,2+2,2+4,18+2,3c+e,2+v,1k,2,5+7,5,4+6,b+1,u,1n,5+3,9,l+1,r,3+1,1m,5+1,5+1,3+2,4,v+1,4,c+1,1m,5+4,2+1,5,l+1,n+5,2,1n,3,2+3,9,8+1,c+1,v,1q,d,1f,4,1m+2,6+2,2+3,8+1,c+1,u,1n,g+1,l+1,t+1,1m+1,5+3,9,l+1,u,21,8+2,2,2j,3+6,d+7,2r,3+8,c+5,23+1,s,2,2,1k+d,2+4,2+1,6+a,2+z,a,2v+3,2+5,2+1,3+1,q+1,5+2,h+3,e,3+1,7,g,jk+2,qb+2,u+2,u+1,v+1,1t+1,2+6,9,3+a,a,1a+2,3c+1,z,3b+2,5+1,a,7+2,64+1,3,1n,2+6,2,2,3+7,7+9,3,1d+g,1s+3,1d,2+4,2,6,15+8,d+1,x+3,3+1,2+2,1l,2+1,4,2+2,1n+7,3+1,49+2,2+c,2+6,5,7,4+1,5j+1l,2+4,k1+w,2db+2,3y,2p+v,ff+3,30+1,n9x+3,2+9,x+1,29+1,7l,4,5,q+1,6,48+1,r+h,e,13+7,q+a,1b+2,1d,3+3,3+1,14,1w+5,3+1,3+1,d,9,1c,1g,2+2,3+1,6+1,2,17+1,9,6n,3,5,fn5,ki+f,h+f,r2,6b,46+4,1af+2,2+1,6+3,15+2,5,4m+1,fy+3,as+1,4a+a,4x,1j+e,1l+2,1e+3,3+1,1y+2,11+4,2+7,1r,d+1,1h+8,b+3,3,2o+2,3,2+1,7,4h,4+7,m+1,1m+1,4,12+6,4+4,5g+7,3+2,2,o,2d+5,2,5+1,2+1,6n+3,7+1,2+1,s+1,2e+7,3,2+1,2z,2,3+5,2,2u+2,3+3,2+4,78+8,2+1,75+1,2,5,41+3,3+1,5,x+5,3+1,15+5,3+3,9,a+5,3+2,1b+c,2+1,bb+6,2+5,2d+l,3+6,2+1,2+1,3f+5,4,2+1,2+6,2,21+1,4,2,9o+1,f0c+4,1o+6,t5,1s+3,2a,f5l+1,43t+2,i+7,3+6,v+3,45+2,1j0+1i,5+1d,9,f,n+4,2+e,11t+6,2+g,3+6,2+1,2+4,7a+6,c6+3,15t+6,32+6,gzhy+6n",AL:"16w,3,2,e+1b,z+2,2+2s,g+1,8+1,b+m,2+t,s+2i,c+e,4h+f,1d+1e,1bwe+dp,3+3z,x+c,2+1,35+3y,2rm+z,5+7,b+5,dt+l,c+u,17nl+27,1t+27,4x+6n,3+d",LRO:"6ct",RLO:"6cu",LRE:"6cq",RLE:"6cr",PDF:"6cs",LRI:"6ee",RLI:"6ef",FSI:"6eg",PDI:"6eh"},f={},a={};f.L=1,a[1]="L",Object.keys(e).forEach(function(r,e){f[r]=1<<e+1,a[f[r]]=r}),Object.freeze(f);var n=f.LRI|f.RLI|f.FSI,i=f.L|f.R|f.AL,v=f.B|f.S|f.WS|f.ON|f.FSI|f.LRI|f.RLI|f.PDI,o=f.BN|f.RLE|f.LRE|f.RLO|f.LRO|f.PDF,t=f.S|f.WS|f.B|n|f.PDI|o,u=null;function l(r){return function(){if(!u){u=new Map;var r=0;for(var a in e)if(e.hasOwnProperty(a))for(var n=e[a],i="",v=void 0,o=!1,t=0,l=0;l<=n.length+1;l+=1){var c=n[l];if(","!==c&&l!==n.length)"+"===c?(o=!0,t=r=t+parseInt(i,36),i=""):i+=c;else{o?v=r+parseInt(i,36):(t=r=t+parseInt(i,36),v=r),o=!1,i="",t=v;for(var d=r;d<v+1;d+=1)u.set(d,f[a])}}}}(),u.get(r.codePointAt(0))||f.L}var c,d,s,b="14>1,1e>2,u>2,2wt>1,1>1,1ge>1,1wp>1,1j>1,f>1,hm>1,1>1,u>1,u6>1,1>1,+5,28>1,w>1,1>1,+3,b8>1,1>1,+3,1>3,-1>-1,3>1,1>1,+2,1s>1,1>1,x>1,th>1,1>1,+2,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,4q>1,1e>2,u>2,2>1,+1",h="6f1>-6dx,6dy>-6dx,6ec>-6ed,6ee>-6ed,6ww>2jj,-2ji>2jj,14r4>-1e7l,1e7m>-1e7l,1e7m>-1e5c,1e5d>-1e5b,1e5c>-14qx,14qy>-14qx,14vn>-1ecg,1ech>-1ecg,1edu>-1ecg,1eci>-1ecg,1eda>-1ecg,1eci>-1ecg,1eci>-168q,168r>-168q,168s>-14ye,14yf>-14ye";function k(r,e){var f,a=0,n=new Map,i=e&&new Map;return r.split(",").forEach(function r(v){if(-1!==v.indexOf("+"))for(var o=+v;o--;)r(f);else{f=v;var t=v.split(">"),u=t[0],l=t[1];u=String.fromCodePoint(a+=parseInt(u,36)),l=String.fromCodePoint(a+=parseInt(l,36)),n.set(u,l),e&&i.set(l,u)}}),{map:n,reverseMap:i}}function m(){if(!c){var r=k(b,!0),e=r.map,f=r.reverseMap;c=e,d=f,s=k(h,!1).map}}function j(r){return m(),c.get(r)||null}function p(r){return m(),d.get(r)||null}function g(r){return m(),s.get(r)||null}var q=f.L,w=f.R,y=f.EN,x=f.ES,_=f.ET,M=f.AN,I=f.CS,z=f.B,L=f.S,S=f.ON,R=f.BN,O=f.NSM,E=f.AL,N=f.LRO,T=f.RLO,A=f.LRE,D=f.RLE,P=f.PDF,W=f.LRI,B=f.RLI,F=f.FSI,U=f.PDI;var C;function G(r){return function(){if(!C){var r=k("14>1,j>2,t>2,u>2,1a>g,2v3>1,1>1,1ge>1,1wd>1,b>1,1j>1,f>1,ai>3,-2>3,+1,8>1k0,-1jq>1y7,-1y6>1hf,-1he>1h6,-1h5>1ha,-1h8>1qi,-1pu>1,6>3u,-3s>7,6>1,1>1,f>1,1>1,+2,3>1,1>1,+13,4>1,1>1,6>1eo,-1ee>1,3>1mg,-1me>1mk,-1mj>1mi,-1mg>1mi,-1md>1,1>1,+2,1>10k,-103>1,1>1,4>1,5>1,1>1,+10,3>1,1>8,-7>8,+1,-6>7,+1,a>1,1>1,u>1,u6>1,1>1,+5,26>1,1>1,2>1,2>2,8>1,7>1,4>1,1>1,+5,b8>1,1>1,+3,1>3,-2>1,2>1,1>1,+2,c>1,3>1,1>1,+2,h>1,3>1,a>1,1>1,2>1,3>1,1>1,d>1,f>1,3>1,1a>1,1>1,6>1,7>1,13>1,k>1,1>1,+19,4>1,1>1,+2,2>1,1>1,+18,m>1,a>1,1>1,lk>1,1>1,4>1,2>1,f>1,3>1,1>1,+3,db>1,1>1,+3,3>1,1>1,+2,14qm>1,1>1,+1,6>1,4j>1,j>2,t>2,u>2,2>1,+1",!0),e=r.map;r.reverseMap.forEach(function(r,f){e.set(f,r)}),C=e}}(),C.get(r)||null}function H(r,e,f,a){var n=r.length;f=Math.max(0,null==f?0:+f),a=Math.min(n-1,null==a?n-1:+a);var i=[];return e.paragraphs.forEach(function(n){var v=Math.max(f,n.start),o=Math.min(a,n.end);if(v<o){for(var u=e.levels.slice(v,o+1),c=o;c>=v&&l(r[c])&t;c--)u[c]=n.level;for(var d=n.level,s=1/0,b=0;b<u.length;b++){var h=u[b];h>d&&(d=h),h<s&&(s=1|h)}for(var k=d;k>=s;k--)for(var m=0;m<u.length;m++)if(u[m]>=k){for(var j=m;m+1<u.length&&u[m+1]>=k;)m++;m>j&&i.push([j+v,m+v])}}}),i}function J(r,e,f,a){for(var n=H(r,e,f,a),i=[],v=0;v<r.length;v++)i[v]=v;return n.forEach(function(r){for(var e=r[0],f=r[1],a=i.slice(e,f+1),n=a.length;n--;)i[f-n]=a[n]}),i}return r.closingToOpeningBracket=p,r.getBidiCharType=l,r.getBidiCharTypeName=function(r){return a[l(r)]},r.getCanonicalBracket=g,r.getEmbeddingLevels=function(r,e){for(var f=new Uint32Array(r.length),a=0;a<r.length;a++)f[a]=l(r[a]);var u=new Map;function c(r,e){var a=f[r];f[r]=e,u.set(a,u.get(a)-1),a&v&&u.set(v,u.get(v)-1),u.set(e,(u.get(e)||0)+1),e&v&&u.set(v,(u.get(v)||0)+1)}for(var d=new Uint8Array(r.length),s=new Map,b=[],h=null,k=0;k<r.length;k++)h||b.push(h={start:k,end:r.length-1,level:"rtl"===e?1:"ltr"===e?0:Fe(k,!1)}),f[k]&z&&(h.end=k,h=null);for(var m=D|A|T|N|n|U|P|z,C=function(r){return r+(1&r?1:2)},G=function(r){return r+(1&r?2:1)},H=0;H<b.length;H++){var J=[{i:(h=b[H]).level,v:0,o:0}],K=void 0,Q=0,V=0,X=0;u.clear();for(var Y=h.start;Y<=h.end;Y++){var Z=f[Y];if(K=J[J.length-1],u.set(Z,(u.get(Z)||0)+1),Z&v&&u.set(v,(u.get(v)||0)+1),Z&m)if(Z&(D|A)){d[Y]=K.i;var $=(Z===D?G:C)(K.i);$<=125&&!Q&&!V?J.push({i:$,v:0,o:0}):Q||V++}else if(Z&(T|N)){d[Y]=K.i;var rr=(Z===T?G:C)(K.i);rr<=125&&!Q&&!V?J.push({i:rr,v:Z&T?w:q,o:0}):Q||V++}else if(Z&n){Z&F&&(Z=1===Fe(Y+1,!0)?B:W),d[Y]=K.i,K.v&&c(Y,K.v);var er=(Z===B?G:C)(K.i);er<=125&&0===Q&&0===V?(X++,J.push({i:er,v:0,o:1,t:Y})):Q++}else if(Z&U){if(Q>0)Q--;else if(X>0){for(V=0;!J[J.length-1].o;)J.pop();var fr=J[J.length-1].t;null!=fr&&(s.set(fr,Y),s.set(Y,fr)),J.pop(),X--}K=J[J.length-1],d[Y]=K.i,K.v&&c(Y,K.v)}else Z&P?(0===Q&&(V>0?V--:!K.o&&J.length>1&&(J.pop(),K=J[J.length-1])),d[Y]=K.i):Z&z&&(d[Y]=h.level);else d[Y]=K.i,K.v&&Z!==R&&c(Y,K.v)}for(var ar=[],nr=null,ir=h.start;ir<=h.end;ir++){var vr=f[ir];if(!(vr&o)){var or=d[ir],tr=vr&n,ur=vr===U;nr&&or===nr.i?(nr.u=ir,nr.l=tr):ar.push(nr={h:ir,u:ir,i:or,k:ur,l:tr})}}for(var lr=[],cr=0;cr<ar.length;cr++){var dr=ar[cr];if(!dr.k||dr.k&&!s.has(dr.h)){for(var sr=[nr=dr],br=void 0;nr&&nr.l&&null!=(br=s.get(nr.u));)for(var hr=cr+1;hr<ar.length;hr++)if(ar[hr].h===br){sr.push(nr=ar[hr]);break}for(var kr=[],mr=0;mr<sr.length;mr++)for(var jr=sr[mr],pr=jr.h;pr<=jr.u;pr++)kr.push(pr);for(var gr=d[kr[0]],qr=h.level,wr=kr[0]-1;wr>=0;wr--)if(!(f[wr]&o)){qr=d[wr];break}var yr=kr[kr.length-1],xr=d[yr],_r=h.level;if(!(f[yr]&n))for(var Mr=yr+1;Mr<=h.end;Mr++)if(!(f[Mr]&o)){_r=d[Mr];break}lr.push({m:kr,j:Math.max(qr,gr)%2?w:q,p:Math.max(_r,xr)%2?w:q})}}for(var Ir=0;Ir<lr.length;Ir++){var zr=lr[Ir],Lr=zr.m,Sr=zr.j,Rr=zr.p,Or=1&d[Lr[0]]?w:q;if(u.get(O))for(var Er=0;Er<Lr.length;Er++){var Nr=Lr[Er];if(f[Nr]&O){for(var Tr=Sr,Ar=Er-1;Ar>=0;Ar--)if(!(f[Lr[Ar]]&o)){Tr=f[Lr[Ar]];break}c(Nr,Tr&(n|U)?S:Tr)}}if(u.get(y))for(var Dr=0;Dr<Lr.length;Dr++){var Pr=Lr[Dr];if(f[Pr]&y)for(var Wr=Dr-1;Wr>=-1;Wr--){var Br=-1===Wr?Sr:f[Lr[Wr]];if(Br&i){Br===E&&c(Pr,M);break}}}if(u.get(E))for(var Fr=0;Fr<Lr.length;Fr++){var Ur=Lr[Fr];f[Ur]&E&&c(Ur,w)}if(u.get(x)||u.get(I))for(var Cr=1;Cr<Lr.length-1;Cr++){var Gr=Lr[Cr];if(f[Gr]&(x|I)){for(var Hr=0,Jr=0,Kr=Cr-1;Kr>=0&&(Hr=f[Lr[Kr]])&o;Kr--);for(var Qr=Cr+1;Qr<Lr.length&&(Jr=f[Lr[Qr]])&o;Qr++);Hr===Jr&&(f[Gr]===x?Hr===y:Hr&(y|M))&&c(Gr,Hr)}}if(u.get(y))for(var Vr=0;Vr<Lr.length;Vr++){var Xr=Lr[Vr];if(f[Xr]&y){for(var Yr=Vr-1;Yr>=0&&f[Lr[Yr]]&(_|o);Yr--)c(Lr[Yr],y);for(Vr++;Vr<Lr.length&&f[Lr[Vr]]&(_|o|y);Vr++)f[Lr[Vr]]!==y&&c(Lr[Vr],y)}}if(u.get(_)||u.get(x)||u.get(I))for(var Zr=0;Zr<Lr.length;Zr++){var $r=Lr[Zr];if(f[$r]&(_|x|I)){c($r,S);for(var re=Zr-1;re>=0&&f[Lr[re]]&o;re--)c(Lr[re],S);for(var ee=Zr+1;ee<Lr.length&&f[Lr[ee]]&o;ee++)c(Lr[ee],S)}}if(u.get(y))for(var fe=0,ae=Sr;fe<Lr.length;fe++){var ne=Lr[fe],ie=f[ne];ie&y?ae===q&&c(ne,q):ie&i&&(ae=ie)}if(u.get(v)){for(var ve=w|y|M,oe=ve|q,te=[],ue=[],le=0;le<Lr.length;le++)if(f[Lr[le]]&v){var ce=r[Lr[le]],de=void 0;if(null!==j(ce)){if(!(ue.length<63))break;ue.push({char:ce,seqIndex:le})}else if(null!==(de=p(ce)))for(var se=ue.length-1;se>=0;se--){var be=ue[se].char;if(be===de||be===p(g(ce))||j(g(be))===ce){te.push([ue[se].seqIndex,le]),ue.length=se;break}}}te.sort(function(r,e){return r[0]-e[0]});for(var he=0;he<te.length;he++){for(var ke=te[he],me=ke[0],je=ke[1],pe=!1,ge=0,qe=me+1;qe<je;qe++){var we=Lr[qe];if(f[we]&oe){pe=!0;var ye=f[we]&ve?w:q;if(ye===Or){ge=ye;break}}}if(pe&&!ge){ge=Sr;for(var xe=me-1;xe>=0;xe--){var _e=Lr[xe];if(f[_e]&oe){var Me=f[_e]&ve?w:q;ge=Me!==Or?Me:Or;break}}}if(ge){if(f[Lr[me]]=f[Lr[je]]=ge,ge!==Or)for(var Ie=me+1;Ie<Lr.length;Ie++)if(!(f[Lr[Ie]]&o)){l(r[Lr[Ie]])&O&&(f[Lr[Ie]]=ge);break}if(ge!==Or)for(var ze=je+1;ze<Lr.length;ze++)if(!(f[Lr[ze]]&o)){l(r[Lr[ze]])&O&&(f[Lr[ze]]=ge);break}}}for(var Le=0;Le<Lr.length;Le++)if(f[Lr[Le]]&v){for(var Se=Le,Re=Le,Oe=Sr,Ee=Le-1;Ee>=0;Ee--){if(!(f[Lr[Ee]]&o)){Oe=f[Lr[Ee]]&ve?w:q;break}Se=Ee}for(var Ne=Rr,Te=Le+1;Te<Lr.length;Te++){if(!(f[Lr[Te]]&(v|o))){Ne=f[Lr[Te]]&ve?w:q;break}Re=Te}for(var Ae=Se;Ae<=Re;Ae++)f[Lr[Ae]]=Oe===Ne?Oe:Or;Le=Re}}}for(var De=h.start;De<=h.end;De++){var Pe=d[De],We=f[De];if(1&Pe?We&(q|y|M)&&d[De]++:We&w?d[De]++:We&(M|y)&&(d[De]+=2),We&o&&(d[De]=0===De?h.level:d[De-1]),De===h.end||l(r[De])&(L|z))for(var Be=De;Be>=0&&l(r[Be])&t;Be--)d[Be]=h.level}}return{levels:d,paragraphs:b};function Fe(e,a){for(var i=e;i<r.length;i++){var v=f[i];if(v&(w|E))return 1;if(v&(z|q)||a&&v===U)return 0;if(v&n){var o=Ue(i);i=-1===o?r.length:o}}return 0}function Ue(e){for(var a=1,i=e+1;i<r.length;i++){var v=f[i];if(v&z)break;if(v&U){if(0===--a)return i}else v&n&&a++}return-1}},r.getMirroredCharacter=G,r.getMirroredCharactersMap=function(r,e,f,a){var n=r.length;f=Math.max(0,null==f?0:+f),a=Math.min(n-1,null==a?n-1:+a);for(var i=new Map,v=f;v<=a;v++)if(1&e[v]){var o=G(r[v]);null!==o&&i.set(v,o)}return i},r.getReorderSegments=H,r.getReorderedIndices=J,r.getReorderedString=function(r,e,f,a){var n=J(r,e,f,a),i=[].concat(r);return n.forEach(function(f,a){i[a]=(1&e.levels[f]?G(r[f]):null)||r[f]}),i.join("")},r.openingToClosingBracket=j,Object.defineProperty(r,"q",{value:!0}),r}({})}});

;
/* فاحص الاتجاه العربي — Arabic RTL Inspector
   التحليل عبر bidi-js (MIT) — تنفيذ خوارزمية Unicode Bidirectional Algorithm.
   كل شيء يعمل في المتصفح، بلا خادم. */
(function () {
  'use strict';

  var BIDI = window.bidi_js ? window.bidi_js() : null;

  var INVIS = {
    '\u200B': 'ZWSP', '\u200C': 'ZWNJ', '\u200D': 'ZWJ', '\u200E': 'LRM', '\u200F': 'RLM',
    '\u061C': 'ALM', '\u202A': 'LRE', '\u202B': 'RLE', '\u202C': 'PDF', '\u202D': 'LRO',
    '\u202E': 'RLO', '\u2066': 'LRI', '\u2067': 'RLI', '\u2068': 'FSI', '\u2069': 'PDI',
    '\u2060': 'WJ', '\uFEFF': 'BOM', '\u00AD': 'SHY'
  };

  var CLASS_AR = {
    L: 'حرف لاتيني قوي', R: 'حرف قوي لليمين', AL: 'حرف عربي (AL)',
    EN: 'رقم أوروبي', AN: 'رقم عربي-هندي', ES: 'فاصل رقمي (+ -)',
    ET: 'رمز رقمي (% $) ', CS: 'فاصل أرقام ( , . : )', NSM: 'علامة تركيب (تشكيل)',
    BN: 'تحكم غير مرئي', B: 'فاصل فقرة', S: 'فاصل مقطع', WS: 'مسافة',
    ON: 'محرف محايد', LRE: 'تحكم صريح LRE', RLE: 'تحكم صريح RLE', PDF: 'إنهاء تحكم PDF',
    LRO: 'تجاوز LRO', RLO: 'تجاوز RLO', LRI: 'بداية عزل يسار LRI', RLI: 'بداية عزل يمين RLI',
    FSI: 'بداية عزل تلقائي FSI', PDI: 'إنهاء عزل PDI'
  };

  var SAMPLES = {
    digits: 'السعر -45 جنيهًا، والخصم 12.5% حتى 2026-12-31.',
    punct: 'ثبّت الحزمة npm install. بعدها شغّل الخادم.',
    base: 'iPhone هو الأفضل بالنسبة لي، لكن السعر مرتفع.',
    isolate: 'النص \u2067عربي داخل عزل\u2069 ثم English وبعده \u2067عزل بلا إغلاق حتى النهاية.',
    brackets: 'المشروع (project name) جاهز، والناتج (12) صحيح.',
    invisible: 'عربي\u200F و ZWJ\u200D و ZWNJ\u200C و LRM\u200E ثم نهاية.'
  };

  var DEFAULT_TEXT = 'السعر -45 جنيهًا، والخصم 12.5% حتى 2026-12-31.\nالنص \u2067عربي داخل عزل\u2069 ثم English وبعده \u2067عزل بلا إغلاق.';

  var state = {
    text: '', dirMode: 'auto', plaintext: false, selected: null,
    visual: false, patches: [], flags: [], analysis: null, flagSeq: 0
  };

  function $(s) { return document.querySelector(s); }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function hex(cp) { return 'U+' + cp.toString(16).toUpperCase().padStart(4, '0'); }
  function off(k, a) { var c = a.chars[k]; return c.i + c.len; }

  /* ---------------- analysis ---------------- */

  function analyze(text, dirMode) {
    var emb = BIDI.getEmbeddingLevels(text, dirMode === 'auto' ? undefined : dirMode);
    var levels = emb.levels;
    var chars = [], i = 0;
    while (i < text.length) {
      var cp = text.codePointAt(i);
      var ch = String.fromCodePoint(cp);
      var level = levels[i] | 0;
      chars.push({
        i: i, len: ch.length, ch: ch, cp: cp,
        cls: BIDI.getBidiCharTypeName(ch), level: level,
        rtl: (level & 1) === 1, invis: INVIS[ch] || null
      });
      i += ch.length;
    }
    var paragraphs = emb.paragraphs.map(function (p) { return { start: p.start, end: p.end, level: p.level }; });
    var paraOf = chars.map(function (c) {
      for (var pi = 0; pi < paragraphs.length; pi++) {
        if (c.i >= paragraphs[pi].start && c.i <= paragraphs[pi].end) return pi;
      }
      return 0;
    });
    var runs = [];
    chars.forEach(function (c, k) {
      var last = runs[runs.length - 1];
      if (last && last.level === c.level && last.para === paraOf[k]) last.end = k;
      else runs.push({ start: k, end: k, level: c.level, para: paraOf[k], rtl: c.rtl });
    });
    return { text: text, emb: emb, levels: levels, chars: chars, paragraphs: paragraphs, paraOf: paraOf, runs: runs };
  }

  function visualOrder(a) {
    var idx = a.chars.map(function (c, k) { return k; });
    var flips = BIDI.getReorderSegments(a.text, a.emb);
    flips.forEach(function (range) {
      var s = range[0], e = range[1], pos = [];
      idx.forEach(function (k, p) { if (a.chars[k].i >= s && a.chars[k].i <= e) pos.push(p); });
      var vals = pos.map(function (p) { return idx[p]; }).reverse();
      pos.forEach(function (p, j) { idx[p] = vals[j]; });
    });
    return idx;
  }

  /* ---------------- flag detection ---------------- */

  function detectFlags(a) {
    var out = [];
    var ch = a.chars, n = ch.length;
    if (!n) return out;

    var NEUTRAL = { WS: 1, ON: 1, CS: 1, ES: 1, ET: 1, BN: 1, B: 1, S: 1 };
    function isNeutral(k) { return !!NEUTRAL[ch[k].cls]; }
    function isStrong(k) { var c = ch[k].cls; return c === 'L' || c === 'R' || c === 'AL'; }
    function inCls(k, list) { return list.indexOf(ch[k].cls) >= 0; }
    function paraLevel(k) { return a.paragraphs[a.paraOf[k]].level; }

    /* D. mixed-direction brackets */
    var OPEN = { '(': ')', '[': ']', '{': '}', '«': '»', '‹': '›', '〈': '〉', '（': '）', '【': '】' };
    var CLOSE = {};
    Object.keys(OPEN).forEach(function (o) { CLOSE[OPEN[o]] = o; });

    /* A. numbers inside an RTL context */
    var digitRanges = [];
    var k = 0;
    while (k < n) {
      if (ch[k].cls === 'EN' || ch[k].cls === 'AN') {
        var s = k, e = k;
        while (e + 1 < n) {
          var nx = ch[e + 1].cls;
          if ((nx === 'EN' || nx === 'AN') && a.paraOf[e + 1] === a.paraOf[s]) { e++; continue; }
          if ((nx === 'CS' || nx === 'ES') && e + 2 < n && a.paraOf[e + 2] === a.paraOf[s] &&
              (ch[e + 2].cls === 'EN' || ch[e + 2].cls === 'AN')) { e += 2; continue; }
          break;
        }
        if ((ch[s].level & 1) === 0) {
          var left = -1, right = -1, j;
          for (j = s - 1; j >= 0 && j >= s - 8; j--) {
            if (a.paraOf[j] !== a.paraOf[s]) break;
            if (isStrong(j)) { left = j; break; }
          }
          for (j = e + 1; j < n && j <= e + 8; j++) {
            if (a.paraOf[j] !== a.paraOf[s]) break;
            if (isStrong(j)) { right = j; break; }
          }
          var rtlLeft = left >= 0 && (ch[left].level & 1) === 1;
          var rtlRight = right >= 0 && (ch[right].level & 1) === 1;
          if (rtlLeft || rtlRight) {
            var ts = s, te = e;
            if (ts - 1 >= 0 && inCls(ts - 1, ['ES', 'ET']) && a.paraOf[ts - 1] === a.paraOf[s]) ts--;
            while (te + 1 < n && inCls(te + 1, ['ET']) && a.paraOf[te + 1] === a.paraOf[s]) te++;
            var risky = (ts !== s) || (te !== e);
            digitRanges.push([ts, te]);
            out.push({
              kind: 'digits', start: ts, end: te, severity: risky ? 'warn' : 'note',
              title: 'أرقام داخل سياق عربي (RTL)',
              why: risky
                ? 'الأرقام تأخذ مستوى زوجيًا فتُرسم من اليسار لليمين داخل فقرة عربية، لكن الإشارة أو الرمز الملاصق (- أو % أو $) يأخذ اتجاه الفقرة نفسه، فتنتقل الإشارة إلى الطرف الآخر: \u200e-45\u200e تظهر \u200e45-\u200e.'
                : 'الأرقام تأخذ مستوى زوجيًا فتُرسم من اليسار لليمين داخل فقرة عربية. الرسم سليم الآن، لكن أي إشارة أو نسبة تُلصق بها ستأخذ اتجاه الفقرة وقد تنقلب.',
              fix: {
                label: 'عزل الرقم كوحدة LTR',
                css: '/* غلّف الرقم وإشارته */\n.number {\n  direction: ltr;\n  unicode-bidi: isolate;\n}',
                patch: { type: 'wrap', start: ch[ts].i, end: off(te, a), dir: 'ltr' }
              }
            });
          }
        }
        k = e + 1;
      } else k++;
    }

    /* B. punctuation pulled to the wrong side of a direction boundary */
    for (k = 0; k < n; k++) {
      if (!isNeutral(k)) continue;
      var gs = k, ge = k, j;
      while (ge + 1 < n && isNeutral(ge + 1) && a.paraOf[ge + 1] === a.paraOf[gs]) ge++;
      var L = -1, R = -1;
      for (j = gs - 1; j >= 0; j--) { if (a.paraOf[j] !== a.paraOf[gs]) break; if (!isNeutral(j)) { L = j; break; } }
      for (j = ge + 1; j < n; j++) { if (a.paraOf[j] !== a.paraOf[gs]) break; if (!isNeutral(j)) { R = j; break; } }
      var pl = paraLevel(gs);
      var lp = L >= 0 ? (ch[L].level & 1) : (pl & 1);
      var rp = R >= 0 ? (ch[R].level & 1) : (pl & 1);
      var inDigits = function (q) {
        return digitRanges.some(function (r) { return q >= r[0] && q <= r[1]; });
      };
      var punct = [];
      for (j = gs; j <= ge; j++) {
        if (inCls(j, ['ON', 'CS', 'ES', 'ET']) && !OPEN[ch[j].ch] && !CLOSE[ch[j].ch] && !inDigits(j)) punct.push(j);
      }
      if (punct.length && lp !== rp && (pl & 1) === 1 && lp === 0 && rp === 1) {
        var pp = ch[punct[0]].level & 1;
        if (pp !== lp) {
          var runStart = L;
          if (L >= 0) {
            while (runStart - 1 >= 0 && ch[runStart - 1].level === ch[L].level && a.paraOf[runStart - 1] === a.paraOf[L]) runStart--;
          }
          var pEnd = punct[punct.length - 1];
          out.push({
            kind: 'punct', start: gs, end: ge, severity: 'warn',
            title: 'ترقيم على حدّ الاتجاه',
            why: 'علامة الترقيم محايدة، فتأخذ اتجاه الفقرة لا اتجاه الكلمة التي قبلها. هنا التصقت بالطرف المقابل من المقطع السابق: الفاصلة أو النقطة تظهر قبل الكلمة اللاتينية أو الرقم بدل أن تليه. إن كانت العلامة تخص ذلك المقطع، ثبّت اتجاهها معه.',
            fix: {
              label: 'ضمّ الترقيم إلى المقطع السابق',
              css: '/* اجعل الترقيم جزءًا من المقطع نفسه */\n.run {\n  direction: ' + (lp ? 'rtl' : 'ltr') + ';\n  unicode-bidi: isolate;\n}',
              patch: {
                type: 'wrap',
                start: L >= 0 ? ch[runStart].i : ch[gs].i,
                end: off(pEnd, a),
                dir: lp ? 'rtl' : 'ltr'
              }
            }
          });
        }
      }
      k = ge;
    }

    /* C. mismatched isolates */
    var stack = [];
    for (k = 0; k < n; k++) {
      var cls = ch[k].cls;
      if (cls === 'LRI' || cls === 'RLI' || cls === 'FSI') stack.push(k);
      else if (cls === 'PDI') {
        if (stack.length) stack.pop();
        else out.push({
          kind: 'iso-stray', start: k, end: k, severity: 'warn',
          title: 'PDI بلا عزل مطابق',
          why: 'هذا المحرف ينهي عزلًا (PDI) دون أن يكون قبله بداية عزل LRI/RLI/FSI. إنهاء عزل غير مفتوح يقطع العزل الخارجي، فيتسرّب اتجاه النص من نقطة غير مقصودة.',
          fix: {
            label: 'حذف PDI الزائد (معاينة)',
            css: '/* احذف المحرف U+2069 من النص */',
            patch: { type: 'remove', start: ch[k].i, end: off(k, a) }
          }
        });
      }
    }
    stack.forEach(function (k2) {
      var pl = paraLevel(k2);
      var endK = k2, paraStart = k2;
      while (endK + 1 < n && a.paraOf[endK + 1] === a.paraOf[k2]) endK++;
      while (paraStart - 1 >= 0 && a.paraOf[paraStart - 1] === a.paraOf[k2]) paraStart--;
      var insK = endK;
      while (insK > paraStart && inCls(insK, ['ON', 'CS', 'ES', 'ET', 'WS', 'B', 'S'])) insK--;
      if (insK <= k2) insK = endK;
      out.push({
        kind: 'iso-open', start: k2, end: k2, severity: 'warn',
        title: 'عزل غير مغلق (PDI ناقص)',
        why: 'بدأت عزلًا (' + ch[k2].cls + ') ولم تُغلقه بـ PDI. العزل المفتوح يستمر إلى نهاية الفقرة، فينقلب اتجاه كل ما بعده ولا يظهر الاتجاه المقصود إلا في جزء من النص.',
        fix: {
          label: 'إضافة PDI في نهاية الفقرة',
          css: '/* الإصلاح في النص نفسه: أدخل U+2069 (PDI) قبل الترقيم */\n"…\\u2069."',
          patch: { type: 'insert', at: off(insK, a), ch: '\u2069' }
        }
      });
    });

    /* D. mixed-direction brackets */
    for (k = 0; k < n; k++) {
      var closer = OPEN[ch[k].ch];
      if (!closer) continue;
      var depth = 0, close = -1, j2;
      for (j2 = k; j2 < n; j2++) {
        if (a.paraOf[j2] !== a.paraOf[k]) break;
        if (ch[j2].ch === ch[k].ch) depth++;
        else if (ch[j2].ch === closer) { depth--; if (depth === 0) { close = j2; break; } }
      }
      if (close < 0) continue;
      var inner = -1;
      for (j2 = k + 1; j2 < close; j2++) if (isStrong(j2)) { inner = j2; break; }
      if (inner < 0) continue;
      if ((ch[k].level & 1) !== (ch[inner].level & 1)) {
        var dir = (ch[inner].level & 1) ? 'rtl' : 'ltr';
        out.push({
          kind: 'bracket', start: k, end: close, severity: 'warn',
          title: 'أقواس باتجاه مختلط',
          why: 'قواعد N0 تجعل القوس يأخذ اتجاه أقوى محرف بداخله، أو اتجاه الفقرة إن لم يوجد. حين يخالف اتجاهُ القوس اتجاهَ ما بداخله يُرسم القوس معكوسًا أو يبدو أنه يحيط المقطع المجاور بدلًا من محتواه.',
          fix: {
            label: 'عزل الأقواس باتجاه محتواها',
            css: '/* اجعل الزوج وحدة واحدة باتجاه محتواه */\n.bracket {\n  direction: ' + dir + ';\n  unicode-bidi: isolate;\n}',
            patch: { type: 'wrap', start: ch[k].i, end: off(close, a), dir: dir }
          }
        });
      }
    }

    /* E. paragraph base direction disagrees with the bulk of the text */
    a.paragraphs.forEach(function (p, pi) {
      var first = -1, lc = 0, rc = 0, kk;
      for (kk = 0; kk < n; kk++) {
        if (a.paraOf[kk] !== pi) continue;
        var cl = ch[kk].cls;
        if (cl === 'L') { if (first < 0) first = kk; lc++; }
        else if (cl === 'R' || cl === 'AL') { if (first < 0) first = kk; rc++; }
      }
      if (first < 0) return;
      var base = p.level & 1;
      var majority = rc > lc ? 1 : 0;
      if (base !== majority && Math.abs(rc - lc) > 2) {
        var want = majority ? 'rtl' : 'ltr';
        out.push({
          kind: 'base', start: first, end: first, severity: 'warn',
          title: 'اتجاه الفقرة مأخوذ من أول محرف',
          why: 'اتجاه الفقرة يُحسم من أول محرف قوي فيها. هنا بدأت بمحرف ' + (ch[first].cls === 'L' ? 'لاتيني' : 'عربي') + ' بينما معظم النص ' + (majority ? 'عربي' : 'لاتيني') + '، فتُرسم الجملة كلها في الاتجاه المخالف وتظهر النقطة والفاصلة في الطرف الخطأ.',
          fix: {
            label: 'تثبيت اتجاه الحاوية',
            css: '/* على الحاوية */\ndir="' + want + '"\n/* أو */\n.container { direction: ' + want + '; }',
            patch: { type: 'dir', dir: want }
          }
        });
      }
    });

    out.sort(function (x, y) { return x.start - y.start; });
    out.forEach(function (f) { f.id = ++state.flagSeq; });
    return out;
  }

  /* ---------------- strip ---------------- */

  function renderStrip() {
    var a = state.analysis, strip = $('#strip');
    if (!a || !a.chars.length) {
      strip.innerHTML = '<span class="empty">لا يوجد نص بعد — اكتب أو ألصق نصًا في الأعلى.</span>';
      return;
    }
    var order = state.visual ? visualOrder(a) : a.chars.map(function (c, k) { return k; });
    var flagged = {};
    state.flags.forEach(function (f) { for (var k = f.start; k <= f.end; k++) flagged[k] = true; });

    var html = '', prevLevel = null;
    order.forEach(function (k) {
      var c = a.chars[k];
      if (!state.visual && prevLevel !== null && c.level !== prevLevel) {
        html += '<span class="bnd" data-lv="' + c.level + '" title="حدّ المستوى: ' + prevLevel + ' ← ' + c.level + '"></span>';
      }
      prevLevel = c.level;
      var klass = 'cell lv' + (c.level % 8);
      if (c.invis) klass += ' invis';
      if (flagged[k]) klass += ' flag';
      if (state.selected === k) klass += ' sel';
      var shown = c.invis
        ? '<span class="chip">' + c.invis + '</span>'
        : c.ch === ' ' ? '<span class="sp">·</span>'
        : c.ch === '\n' ? '<span class="nl">↵</span>'
        : esc(c.ch);
      html += '<span class="' + klass + '" data-k="' + k + '" title="' + hex(c.cp) + ' · ' + c.cls + ' · L' + c.level + '">' + shown + '</span>';
    });
    strip.innerHTML = html;
    $('#ordernote').textContent = state.visual
      ? 'الترتيب البصري: ما يراه القارئ فعلًا بعد تطبيق الخوارزمية.'
      : 'الفهرس من اليسار إلى اليمين كما هو في النص الأصلي.';
  }

  function renderDetail() {
    var a = state.analysis, el = $('#detail');
    if (!a || state.selected === null || !a.chars[state.selected]) {
      el.innerHTML = '<p class="hint">اضغط أي محرف في الشريط لعرض ترميزه وفئته ومستواه.</p>';
      return;
    }
    var k = state.selected, c = a.chars[k];
    var visPos = visualOrder(a).indexOf(k);
    var pl = a.paragraphs[a.paraOf[k]].level;
    var rows = [
      ['الحرف', c.invis ? '<span class="chip">' + c.invis + '</span> <span style="color:#5f6f7e">محرف تحكم غير مرئي</span>' : '<span class="bigchar">' + esc(c.ch) + '</span>'],
      ['الفهرس', k + ' منطقي · ' + visPos + ' بصري'],
      ['الترميز', '<code>' + hex(c.cp) + '</code>'],
      ['فئة Bidi', '<code>' + c.cls + '</code> — ' + (CLASS_AR[c.cls] || '—')],
      ['المستوى', '<code>' + c.level + '</code>' + ((c.level & 1) ? ' (فردي)' : ' (زوجي)')],
      ['الاتجاه المحلول', c.rtl ? 'RTL — يمين إلى يسار' : 'LTR — يسار إلى يمين'],
      ['الفقرة', 'رقم ' + (a.paraOf[k] + 1) + ' · اتجاهها الأساسي ' + ((pl & 1) ? 'RTL' : 'LTR') + ' (مستوى ' + pl + ')']
    ];
    el.innerHTML = '<table class="kv">' + rows.map(function (r) {
      return '<tr><th>' + r[0] + '</th><td>' + r[1] + '</td></tr>';
    }).join('') + '</table>';
  }

  /* ---------------- preview ---------------- */

  function buildPreviewHtml(text, patches) {
    if (!patches.length) return text ? esc(text) : '<span class="empty">…</span>';
    var bounds = { 0: 1 }, len = text.length;
    bounds[len] = 1;
    patches.forEach(function (p) {
      if (p.type === 'wrap') { bounds[p.start] = 1; bounds[p.end] = 1; }
      else if (p.type === 'insert') bounds[p.at] = 1;
      else if (p.type === 'remove') { bounds[p.start] = 1; bounds[p.end] = 1; }
    });
    var pts = Object.keys(bounds).map(Number).sort(function (x, y) { return x - y; });
    var out = '';
    function inserts(at) {
      patches.forEach(function (p) {
        if (p.type === 'insert' && p.at === at) {
          out += '<span class="ins" title="محرف مضاف في المعاينة: U+2069">' + esc(p.ch) + '</span>';
        }
      });
    }
    for (var s = 0; s < pts.length; s++) {
      var a = pts[s], b = s + 1 < pts.length ? pts[s + 1] : len;
      inserts(a);
      if (b <= a) continue;
      var removed = patches.some(function (p) { return p.type === 'remove' && p.start <= a && p.end >= b; });
      if (removed) { out += '<span class="rm">' + esc(text.slice(a, b)) + '</span>'; continue; }
      var w = patches.filter(function (p) { return p.type === 'wrap' && p.start <= a && p.end >= b; }).pop();
      var seg = esc(text.slice(a, b));
      if (w) seg = '<span class="fix" style="direction:' + w.dir + ';unicode-bidi:isolate">' + seg + '</span>';
      out += seg;
    }
    return out;
  }

  function renderPreview() {
    var box = $('#render');
    box.setAttribute('dir', state.dirMode);
    box.style.unicodeBidi = state.plaintext ? 'plaintext' : '';
    box.innerHTML = buildPreviewHtml(state.text, state.patches);
    var note = $('#patchnote');
    if (!state.patches.length) {
      note.innerHTML = '<span>لا إصلاحات مطبقة — هذه معاينة النص كما هو.</span>';
    } else {
      note.innerHTML = '<span>إصلاحات مطبقة: <b>' + state.patches.length + '</b> (معاينة فقط، النص الأصلي لم يتغير)</span>' +
        '<button class="btn small" id="resetfix">أزل كل الإصلاحات</button>';
      var rb = $('#resetfix');
      if (rb) rb.addEventListener('click', function () { state.patches = []; renderPreview(); renderFlags(); });
    }
  }

  /* ---------------- flags ---------------- */

  function snippetOf(f) {
    var a = state.analysis, s = '';
    for (var k = f.start; k <= f.end && k < f.start + 22; k++) {
      var c = a.chars[k];
      s += c.invis ? '[' + c.invis + ']' : c.ch;
    }
    if (f.end - f.start >= 22) s += '…';
    return s.replace(/\n/g, '⏎');
  }

  function renderFlags() {
    var el = $('#flaglist');
    $('#flagcount').textContent = state.flags.length
      ? '(' + state.flags.length + ')'
      : '';
    if (!state.flags.length) {
      el.innerHTML = '<p class="ok">لا مشاكل مرصودة في هذا النص.</p>';
      return;
    }
    el.innerHTML = state.flags.map(function (f) {
      var applied = state.patches.some(function (p) { return p.flagId === f.id; });
      return '<article class="flag ' + f.severity + '" data-id="' + f.id + '">' +
        '<header><span class="badge">' + (f.severity === 'warn' ? 'تحذير' : 'ملاحظة') + '</span>' +
        '<h3>' + esc(f.title) + '</h3>' +
        '<span class="range">' + f.start + '–' + f.end + ' · ' + esc(snippetOf(f)) + '</span></header>' +
        '<p class="why">' + esc(f.why) + '</p>' +
        '<div class="fixrow"><pre class="css"><code>' + esc(f.fix.css) + '</code></pre>' +
        '<div class="fixbtns">' +
        '<button class="btn ' + (applied ? 'on' : 'primary') + '" data-apply="' + f.id + '">' + (applied ? 'إزالة الإصلاح' : 'طبّق الإصلاح') + '</button>' +
        '<button class="btn" data-copycss="' + f.id + '">انسخ CSS</button>' +
        '</div></div>' +
        '<p class="fixlabel">الإصلاح المقترح: ' + esc(f.fix.label) + '</p>' +
        '</article>';
    }).join('');
  }

  function applyFix(id) {
    var f = state.flags.filter(function (x) { return x.id === id; })[0];
    if (!f) return;
    if (f.fix.patch.type === 'dir') {
      state.dirMode = f.fix.patch.dir;
      state.patches = [];
      document.querySelectorAll('#dirSeg button').forEach(function (b) {
        b.classList.toggle('on', b.getAttribute('data-dir') === state.dirMode);
      });
      update();
      toast('تم تثبيت اتجاه الحاوية: ' + state.dirMode);
      return;
    }
    var existing = state.patches.filter(function (p) { return p.flagId === id; })[0];
    if (existing) {
      state.patches = state.patches.filter(function (p) { return p.flagId !== id; });
    } else {
      var patch = Object.assign({}, f.fix.patch, { flagId: id });
      state.patches.push(patch);
    }
    renderPreview();
    renderFlags();
  }

  /* ---------------- report ---------------- */

  function buildReport() {
    var a = state.analysis, L = [];
    var line = function (s) { L.push(s); };
    line('تقرير فاحص الاتجاه العربي — Arabic RTL Inspector');
    line('='.repeat(56));
    line('عدد المحارف: ' + a.chars.length + '   الفقرات: ' + a.paragraphs.length + '   المقاطع الاتجاهية: ' + a.runs.length);
    line('اتجاه الحاوية: ' + state.dirMode + (state.plaintext ? ' + unicode-bidi: plaintext' : ''));
    a.paragraphs.forEach(function (p, i) {
      line('  فقرة ' + (i + 1) + ': المستوى ' + p.level + ' — ' + ((p.level & 1) ? 'RTL' : 'LTR'));
    });
    line('');
    line('المشاكل (' + state.flags.length + '):');
    if (!state.flags.length) line('  لا مشاكل مرصودة.');
    state.flags.forEach(function (f, i) {
      line('  ' + (i + 1) + ') [' + (f.severity === 'warn' ? 'تحذير' : 'ملاحظة') + '] ' + f.title);
      line('     المحارف ' + f.start + '–' + f.end + ': ' + snippetOf(f));
      line('     لماذا: ' + f.why);
      line('     الإصلاح: ' + f.fix.label + ' — ' + f.fix.css.replace(/\n/g, ' '));
    });
    line('');
    line('المقاطع (مستوى/اتجاه):');
    a.runs.slice(0, 60).forEach(function (r) {
      line('  ' + r.start + '–' + r.end + '  L' + r.level + '  ' + (r.rtl ? 'RTL' : 'LTR'));
    });
    line('');
    line('جدول المحارف:');
    line(pad('#', 5) + pad('char', 8) + pad('code', 9) + pad('class', 7) + pad('level', 7) + 'dir');
    var max = Math.min(a.chars.length, 600);
    for (var k = 0; k < max; k++) {
      var c = a.chars[k];
      var shown = c.invis ? '<' + c.invis + '>' : (c.ch === '\n' ? '\\n' : c.ch === ' ' ? '·' : c.ch);
      line(pad(k, 5) + pad(shown, 8) + pad(hex(c.cp), 9) + pad(c.cls, 7) + pad(c.level, 7) + ((c.level & 1) ? 'RTL' : 'LTR'));
    }
    if (a.chars.length > max) line('  … (' + (a.chars.length - max) + ' محرفًا إضافيًا لم تُدرج)');
    return L.join('\n');
  }

  function pad(s, w) {
    s = String(s);
    var len = s.length;
    return s + new Array(Math.max(1, w - len + 1)).join(' ');
  }

  /* ---------------- toast ---------------- */

  var toastTimer = null;
  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 1600);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast('تم النسخ'); }, function () { fallbackCopy(text); });
    } else fallbackCopy(text);
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); toast('تم النسخ'); }
    catch (e) { toast('تعذّر النسخ — حدّد النص يدويًا'); }
    document.body.removeChild(ta);
  }

  /* ---------------- update ---------------- */

  function update() {
    state.analysis = analyze(state.text, state.dirMode);
    state.flags = detectFlags(state.analysis);
    if (state.selected !== null && state.selected >= state.analysis.chars.length) state.selected = null;
    renderStrip();
    renderDetail();
    renderPreview();
    renderFlags();
    var rep = buildReport();
    $('#reportout').textContent = rep;
    $('#reportstat').textContent = rep.split('\n').length + ' سطرًا · ' + state.flags.length + ' مشكلة';
  }

  /* ---------------- wiring ---------------- */

  function init() {
    if (!BIDI) {
      document.body.insertAdjacentHTML('afterbegin',
        '<p style="color:#b91c1c;padding:12px 16px;font-family:sans-serif">تعذّر تحميل محرك خوارزمية الاتجاه.</p>');
      return;
    }
    var input = $('#input');
    input.value = DEFAULT_TEXT;
    state.text = DEFAULT_TEXT;

    input.addEventListener('input', function () {
      state.text = input.value;
      state.patches = [];
      state.selected = null;
      update();
    });

    document.querySelectorAll('[data-sample]').forEach(function (b) {
      b.addEventListener('click', function () {
        input.value = SAMPLES[b.getAttribute('data-sample')];
        state.text = input.value;
        state.patches = [];
        state.selected = null;
        update();
      });
    });

    $('#strip').addEventListener('click', function (e) {
      var cell = e.target.closest('.cell');
      if (!cell) return;
      state.selected = parseInt(cell.getAttribute('data-k'), 10);
      renderStrip();
      renderDetail();
    });

    document.querySelectorAll('#orderSeg button').forEach(function (b) {
      b.addEventListener('click', function () {
        document.querySelectorAll('#orderSeg button').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        state.visual = b.getAttribute('data-order') === 'visual';
        renderStrip();
      });
    });

    document.querySelectorAll('#dirSeg button').forEach(function (b) {
      b.addEventListener('click', function () {
        document.querySelectorAll('#dirSeg button').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        state.dirMode = b.getAttribute('data-dir');
        state.patches = [];
        state.selected = null;
        update();
      });
    });

    $('#plaintext').addEventListener('change', function (e) {
      state.plaintext = e.target.checked;
      renderPreview();
      var rep = buildReport();
      $('#reportout').textContent = rep;
    });

    $('#flaglist').addEventListener('click', function (e) {
      var apply = e.target.closest('[data-apply]');
      if (apply) { applyFix(parseInt(apply.getAttribute('data-apply'), 10)); return; }
      var copy = e.target.closest('[data-copycss]');
      if (copy) {
        var f = state.flags.filter(function (x) { return x.id === parseInt(copy.getAttribute('data-copycss'), 10); })[0];
        if (f) copyText(f.fix.css);
      }
    });

    $('#copyreport').addEventListener('click', function () { copyText(buildReport()); });

    update();
  }

  globalThis.__engine = { analyze: analyze, detectFlags: detectFlags, BIDI: BIDI, buildReport: buildReport };
})();
