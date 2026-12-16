// Leaflet's CSS zoom transition continues between its map events. Follow the
// rendered marker positions through that transition, including its final frame.
// A short, renewable window also handles interrupted animations without leaving
// a permanent animation loop running after the map has stopped.
export function createRoutePainter(paint:()=>void, clock=()=>performance.now(), request=(callback:FrameRequestCallback)=>requestAnimationFrame(callback), cancel=(frame:number)=>cancelAnimationFrame(frame)) {
  let frame:number|null=null;
  let until=0;
  let disposed=false;
  const tick=()=>{
    frame=null;
    if(disposed)return;
    paint();
    if(clock()<until)frame=request(tick);
  };
  return {
    invalidate(){
      if(disposed)return;
      until=clock()+350; // Leaflet's wheel/button zoom transition is 250 ms.
      if(frame===null)frame=request(tick);
    },
    dispose(){
      disposed=true;
      if(frame!==null)cancel(frame);
      frame=null;
    }
  };
}
