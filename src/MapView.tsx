import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { stops } from './stories';

export default function MapView({active, visibleIndices, select, reset}: {active:number; visibleIndices:number[]; select:(i:number)=>void; reset:number}) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const activeRef = useRef(active); activeRef.current = active;
  const visibleRef=useRef(visibleIndices); visibleRef.current=visibleIndices;
  const clusterSelection=useRef<number|null>(null);
  const previousSequence=useRef(visibleIndices.join(','));
  const routeSvg=useRef<SVGSVGElement>(null);
  const routePath=useRef<SVGPathElement>(null);
  const initialView=useRef(true);
  const selectRef = useRef(select); selectRef.current = select;
  const redraw = useRef<()=>void>(()=>{});
  const [tileError,setTileError] = useState(false);
  useEffect(()=>{
    if(!container.current)return;
    const instance=L.map(container.current,{zoomControl:false,scrollWheelZoom:true,maxZoom:19});
    map.current=instance;
    initialView.current=true;
    const bounds=L.latLngBounds(stops.map(s=>s.coordinates));
    const overview=bounds.pad(.8);
    instance.fitBounds(overview);
    const overviewZoom=()=>Math.min(15,instance.getBoundsZoom(overview));
    instance.setMinZoom(overviewZoom());
    L.control.zoom({position:'topright'}).addTo(instance);
    instance.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener noreferrer" title="A JavaScript library for interactive maps">Leaflet</a>');
    instance.createPane('storyLabels').style.zIndex='590';
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'}).on('tileerror',()=>setTileError(true)).addTo(instance);
    // Project into the fixed map viewport on every camera frame. Unlike a
    // Leaflet SVG renderer, this route cannot retain an old zoom/pixel origin.
    let displayedRoute:{center:L.LatLng;indices:number[]}[]=[];
    const displayedMarkers=new Map<string,L.Marker>();
    const paintRoute=()=>{
      if(!routeSvg.current||!routePath.current)return;
      const size=instance.getSize();
      routeSvg.current.setAttribute('viewBox',`0 0 ${size.x} ${size.y}`);
      const segments:string[]=[];
      const viewport=routeSvg.current.getBoundingClientRect();
      const renderedPoint=(point:typeof displayedRoute[number])=>{
        const element=displayedMarkers.get(point.indices.join(','))?.getElement();
        if(!element)return instance.latLngToContainerPoint(point.center);
        const rect=element.getBoundingClientRect();
        return L.point(rect.x+rect.width/2-viewport.x,rect.y+rect.height/2-viewport.y);
      };
      for(let i=0;i<displayedRoute.length-1;i++){
        const from=displayedRoute[i],to=displayedRoute[i+1];
        const a=renderedPoint(from),b=renderedPoint(to);
        const dx=b.x-a.x,dy=b.y-a.y,distance=Math.hypot(dx,dy);
        if(!distance)continue;
        const ux=dx/distance,uy=dy/distance;
        // End the line at the circle/pill edge, keeping it below the visible dots.
        const radius=(point:typeof from)=>{
          const scale=point.indices.includes(activeRef.current)?1.15:1;
          const rx=(point.indices.length>1?37:21)*scale,ry=21*scale;
          return 1/Math.sqrt((ux/rx)**2+(uy/ry)**2);
        };
        const start=radius(from),end=radius(to);
        if(distance<=start+end)continue;
        segments.push(`M${a.x+ux*start},${a.y+uy*start}L${b.x-ux*end},${b.y-uy*end}`);
      }
      routePath.current.setAttribute('d',segments.join(' '));
      routeSvg.current.setAttribute('data-route-groups',String(displayedRoute.length));
    };
    const layer=L.layerGroup().addTo(instance);
    const renderMarkers=()=>{
      layer.clearLayers();
      displayedMarkers.clear();
      const groups:number[][]=[];
      if(instance.getZoom()<=instance.getMinZoom())groups.push([...visibleRef.current]);
      else {
        // Merge overlapping screen-space circles, including connected groups.
        visibleRef.current.forEach(i=>{
          const nearby=groups.filter(group=>group.some(j=>instance.latLngToLayerPoint(stops[i].coordinates).distanceTo(instance.latLngToLayerPoint(stops[j].coordinates))<58));
          if(!nearby.length)groups.push([i]);
          else {const joined=[i,...nearby.flat()];nearby.forEach(g=>groups.splice(groups.indexOf(g),1));groups.push(joined.sort((a,b)=>a-b));}
        });
      }
      const groupForStop=new Map<number,number>();
      const centers=groups.map((indices,groupIndex)=>{
        indices.forEach(index=>groupForStop.set(index,groupIndex));
        return {center:L.latLngBounds(indices.map(index=>stops[index].coordinates)).getCenter(),indices};
      });
      displayedRoute=[];
      let previousGroup:number|undefined;
      visibleRef.current.forEach(index=>{
        const groupIndex=groupForStop.get(index)!;
        if(groupIndex!==previousGroup)displayedRoute.push(centers[groupIndex]);
        previousGroup=groupIndex;
      });
      groups.forEach(indices=>{
        const single=indices.length===1;
        const center=L.latLngBounds(indices.map(i=>stops[i].coordinates)).getCenter();
        const label=single?String(indices[0]+1).padStart(2,'0'):indices.length===stops.length?`1–${stops.length}`:indices.length>2?`${indices.length} stops`:indices.map(i=>i+1).join(' / ');
        const name=single?`Stop ${indices[0]+1}: ${stops[indices[0]].location}`:`Stops ${indices.map(i=>i+1).join(', ')}. Zoom in to explore these places.`;
        const selected=indices.includes(activeRef.current);
        const marker=L.marker(center,{keyboard:true,title:name,zIndexOffset:selected?1000:0,icon:L.divIcon({className:`story-marker${single?'':' grouped-marker'}${selected?' selected':''}`,html:`<span>${label}${single?'':'<b aria-hidden="true">+</b>'}</span>`,iconSize:[single?40:72,40],iconAnchor:[single?20:36,20]})}).addTo(layer);
        displayedMarkers.set(indices.join(','),marker);
        marker.bindTooltip(single?`${label} · ${stops[indices[0]].location}`:name,{direction:'top',offset:[0,-22],className:'map-label',pane:'storyLabels'});
        marker.on('click',()=>{
          if(single){selectRef.current(indices[0]);return;}
          // Zoom far enough to separate the entire group in a single click.
          let targetZoom=Math.min(19,instance.getZoom()+1);
          const overlaps=(zoom:number)=>indices.some((index,a)=>indices.slice(a+1).some(other=>instance.project(stops[index].coordinates,zoom).distanceTo(instance.project(stops[other].coordinates,zoom))<64));
          while(targetZoom<19&&overlaps(targetZoom))targetZoom++;
          const first=visibleRef.current.find(index=>indices.includes(index))!;
          clusterSelection.current=first===activeRef.current?null:first;
          activeRef.current=first;
          selectRef.current(first);
          instance.stop();
          renderMarkers();
          instance.flyTo(center,targetZoom,{animate:!matchMedia('(prefers-reduced-motion: reduce)').matches,duration:1.2});
        });
      });
      paintRoute();
    };
    redraw.current=renderMarkers;
    instance.on('move zoom resize',paintRoute);
    instance.on('zoomend',renderMarkers);
    renderMarkers();
    const observer=new ResizeObserver(()=>{
      if(!container.current)return;
      const size=instance.getSize();
      if(size.x===container.current.clientWidth&&size.y===container.current.clientHeight)return;
      instance.stop();
      const wasOverview=instance.getZoom()<=instance.getMinZoom();
      const center=instance.getCenter();
      instance.invalidateSize({pan:false});
      instance.setMinZoom(overviewZoom());
      instance.setView(wasOverview?overview.getCenter():center,wasOverview?instance.getMinZoom():instance.getZoom(),{animate:false});
      renderMarkers();
    });
    observer.observe(container.current);
    return()=>{observer.disconnect();instance.remove();map.current=null;redraw.current=()=>{};};
  },[]);
  useEffect(()=>{
    const instance=map.current;
    if(!instance)return;
    const move=()=>{
    if(initialView.current){
      initialView.current=false;
      const query=new URLSearchParams(location.hash.split('?')[1]);
      if(!query.has('stop')&&visibleIndices.length===stops.length){
        instance.stop();
        instance.setView(L.latLngBounds(stops.map(stop=>stop.coordinates)).getCenter(),Math.max(16,instance.getMinZoom()+1),{animate:false});
        redraw.current();
        return;
      }
    }
    const sequence=visibleIndices.join(',');
    if(previousSequence.current!==sequence){
      instance.stop();
      clusterSelection.current=null;
      redraw.current();
      const motion={animate:!matchMedia('(prefers-reduced-motion: reduce)').matches,duration:1.2};
      if(visibleIndices.length===1)instance.flyTo(stops[active].coordinates,17,motion);
      else instance.flyToBounds(L.latLngBounds(visibleIndices.map(i=>stops[i].coordinates)).pad(.45),{maxZoom:17,...motion});
    }else if(clusterSelection.current===active){
      // The group click already positioned the camera and selected the first place.
      clusterSelection.current=null;
    }else {
      instance.stop();
      // A flyTo temporarily changes zoom even with equal start/end zooms.
      // Pan at a fixed scale so route geometry stays aligned with its markers.
      let targetZoom=Math.max(17,Math.ceil(instance.getZoom()));
      const overlapsSelected=(zoom:number)=>visibleIndices.some(index=>index!==active&&instance.project(stops[active].coordinates,zoom).distanceTo(instance.project(stops[index].coordinates,zoom))<64);
      while(targetZoom<19&&overlapsSelected(targetZoom))targetZoom++;
      // Refresh geometry before Leaflet applies its shared zoom transform.
      redraw.current();
      const animate=!matchMedia('(prefers-reduced-motion: reduce)').matches;
      if(instance.getZoom()!==targetZoom)instance.flyTo(stops[active].coordinates,targetZoom,{animate,duration:1.2});
      else instance.panTo(stops[active].coordinates,{animate,duration:.8,easeLinearity:.25});
    }
    previousSequence.current=sequence;
    };
    move();
  },[active,visibleIndices]);
  useEffect(()=>{
    if(reset<=0||!map.current)return;
    if(visibleRef.current.length===stops.length){
      const instance=map.current;
      const bounds=L.latLngBounds(stops.map(stop=>stop.coordinates));
      // Keep the five downtown places separate and the courthouse/jail paired.
      // The fully collapsed minimum zoom remains available through manual zoom.
      const fitZoom=instance.getBoundsZoom(bounds,false,L.point(80,80));
      const zoom=Math.min(17,Math.max(16,instance.getMinZoom()+1,fitZoom));
      instance.stop();
      instance.flyTo(bounds.getCenter(),zoom,{animate:!matchMedia('(prefers-reduced-motion: reduce)').matches,duration:1.2});
    }
    else if(visibleRef.current.length===1)map.current.setView(stops[visibleRef.current[0]].coordinates,17);
    else map.current.fitBounds(L.latLngBounds(visibleRef.current.map(i=>stops[i].coordinates)).pad(.45),{maxZoom:17});
  },[reset]);
  return <><div className="map" ref={container} aria-label={`Draggable Nashville civil rights map with ${visibleIndices.length} story ${visibleIndices.length===1?'location':'locations'}`}/><svg ref={routeSvg} className="story-route-overlay" aria-hidden="true" style={{position:'absolute',inset:0,width:'100%',height:'100%',zIndex:1,pointerEvents:'none'}}><path ref={routePath} className="story-route-line" fill="none" stroke="#1c1c1c" strokeWidth="3" strokeOpacity="0.7" strokeDasharray="6 9"/></svg>{tileError&&<div className="map-warning">Map background unavailable. Story stops still work; check your internet connection.</div>}</>;
}
