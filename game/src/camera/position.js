import * as T from '../../vendor/three.module.min.js'
export function viewpoint(wall,target,room=0){
    const yaw=-wall*Math.PI/2
    const position=new T.Vector3(0,205,wall%2?30:146)
    let pitch=-.047
    if(room===0&&wall%4===0&&!target){
        position.set(0,207,195)
        pitch=-.065
    }
    if(target){
        const point=target.getWorldPosition(new T.Vector3())
        point.z-=475
        point.applyAxisAngle(up,-yaw)
        const d=target.userData.target.distance
        position.set(point.x,point.y+15,point.z+d)
        if(target.userData.target.id==="chart") position.x+=65
        if(target.userData.target.id==="cabinet") position.x+=70
        pitch=-Math.atan2(15,d)
    }
    position.applyAxisAngle(up,yaw)
    position.z+=475
    return {position,pitch,yaw}
}
const up=new T.Vector3(0,1,0)
