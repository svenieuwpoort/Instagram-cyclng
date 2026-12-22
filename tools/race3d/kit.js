// gedeeld door alle scènes: canvas, camera, projectie, start
import {THREE,V} from './world.js';import {overlay} from './overlay.js';
export function kit(A){const cv=document.createElement('canvas');cv.width=1080;cv.height=1920;document.body.appendChild(cv);const x=cv.getContext('2d'),O=overlay(x),cam=A.cam;
 return{x,O,cv,look(p,t,f,roll=0){cam.fov=f;cam.position.copy(p);cam.updateProjectionMatrix();cam.lookAt(t);if(roll)cam.rotateZ(roll);cam.updateMatrixWorld();},proj(v){const q=v.clone().project(cam);return[(q.x+1)*540,(1-q.y)*960,q.z];},render(t,o){A.paint(cam,{t,...o});x.drawImage(A.r.domElement,0,0);},
 go(len,draw){window.SC={len,fr:t=>{draw(t);O.grain();return cv.toDataURL('image/jpeg',.92);},info:()=>({len})};window.READY=1;}};}
export const RM=(r,p,yaw=0,pitch=0,s=1)=>{r.root.rotation.order='YXZ';r.root.position.copy(p);r.root.rotation.set(-pitch,yaw,0);r.root.scale.setScalar(s);};
