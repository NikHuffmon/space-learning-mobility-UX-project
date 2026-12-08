import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { createPortal } from 'react-dom';
import { allStops as stops } from './stories';
import { createRoutePainter } from './routeAnimation';

export default function MapView({active, visibleIndices, select, reset}: {active:number; visibleIndices:number[]; select:(i:number)=>void; reset:number}) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const backgroundTiles=useRef<L.TileLayer|null>(null);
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
  const [routePane,setRoutePane]=useState<HTMLElement|null>(null);
  // Group clicks and Previous/Next share the same camera target and motion.
  const focusStop=(instance:L.Map,index:number)=>{
    instance.stop();
    // Trial: one navigation scale for the entire selected section. Compute it
    // from the closest pair, independent of the selected stop or manual zoom.
    let targetZoom=17;
    const overlaps=(zoom:number)=>visibleRef.current.some((first,a)=>visibleRef.current.slice(a+1).some(second=>instance.project(stops[first].coordinates,zoom).distanceTo(instance.project(stops[second].coordinates,zoom))<64));
    while(targetZoom<19&&overlaps(targetZoom))targetZoom++;
    redraw.current();
    const animate=!matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(instance.getZoom()!==targetZoom)instance.flyTo(stops[index].coordinates,targetZoom,{animate,duration:1.2});
    else instance.panTo(stops[index].coordinates,{animate,duration:.8,easeLinearity:.25});
  };
  const educationView=()=>visibleRef.current.length>0&&visibleRef.current.every(i=>stops[i].collection==='education');
  const educationOverview=(instance:L.Map,animate:boolean)=>{
    const bounds=L.latLngBounds(visibleRef.current.map(i=>stops[i].coordinates));
    const padding=L.point(60,70);
    const fitZoom=instance.getBoundsZoom(bounds,false,padding.multiplyBy(2));
    instance.setMinZoom(fitZoom);
    instance.flyToBounds(bounds,{padding,maxZoom:16,animate,duration:1.2});
  };
  useEffect(()=>{
    if(!container.current)return;
    const instance=L.map(container.current,{zoomControl:false,scrollWheelZoom:true,maxZoom:19});
    map.current=instance;
    initialView.current=true;
    const overview=()=>L.latLngBounds(visibleRef.current.map(i=>stops[i].coordinates)).pad(.8);
    instance.fitBounds(overview());
    const overviewZoom=()=>educationView()?instance.getBoundsZoom(L.latLngBounds(visibleRef.current.map(i=>stops[i].coordinates)),false,L.point(120,140)):Math.min(15,instance.getBoundsZoom(overview()));
    instance.setMinZoom(overviewZoom());
    L.control.zoom({position:'topright'}).addTo(instance);
    instance.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener noreferrer" title="A JavaScript library for interactive maps">Leaflet</a>');
    instance.createPane('storyLabels').style.zIndex='650';
    const routes=instance.createPane('storyRoutes');
    routes.style.zIndex='450';
    routes.style.pointerEvents='none';
    setRoutePane(routes);
    // One failed image does not mean the entire background is unavailable.
    // Evaluate the completed loading batch and clear stale warnings on recovery.
    let loadedTiles=0,failedTiles=0;
    const tiles=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'})
      .on('loading',()=>{loadedTiles=0;failedTiles=0;setTileError(false);})
      .on('tileload',()=>{loadedTiles++;setTileError(false);})
      .on('tileerror',()=>{failedTiles++;})
      .on('load',()=>setTileError(failedTiles>0&&loadedTiles===0))
      .addTo(instance);
    backgroundTiles.current=tiles;
    const retryTiles=()=>tiles.redraw();
    window.addEventListener('online',retryTiles);
    // Draw in viewport pixels so dash size stays constant. Read the actual
    // marker positions throughout Leaflet's CSS zoom, not just its map events.
    let displayedRoute:{center:L.LatLng;indices:number[]}[]=[];
    const displayedMarkers=new Map<string,L.Marker>();
    const labelPlacements=new Map<L.Marker,()=>void>();
    const paintRoute=()=>{
      if(!routeSvg.current||!routePath.current)return;
      labelPlacements.forEach((place,marker)=>{if(marker.isTooltipOpen())place();});
      const size=instance.getSize();
      routeSvg.current.style.width=`${size.x}px`;
      routeSvg.current.style.height=`${size.y}px`;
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
    const routePainter=createRoutePainter(paintRoute);
    const scheduleRoute=()=>routePainter.invalidate();
    const layer=L.layerGroup().addTo(instance);
    const renderMarkers=()=>{
      layer.clearLayers();
      displayedMarkers.clear();
      labelPlacements.clear();
      const groups:number[][]=[];
      if(!educationView()&&instance.getZoom()<=instance.getMinZoom())groups.push([...visibleRef.current]);
      else {
        // Merge overlapping screen-space circles, including connected groups.
        visibleRef.current.forEach(i=>{
          const nearby=groups.filter(group=>group.some(j=>(!educationView()||((stops[i].number??0)<=5&&(stops[j].number??0)<=5))&&instance.latLngToLayerPoint(stops[i].coordinates).distanceTo(instance.latLngToLayerPoint(stops[j].coordinates))<58));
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
        const label=single?String(stops[indices[0]].number??indices[0]+1).padStart(2,'0'):indices.length===visibleRef.current.length&&indices.length>2?`1–${visibleRef.current.length}`:indices.length>2?`${indices.length} stops`:indices.map(i=>stops[i].number??i+1).join(' / ');
        const name=single?`Stop ${stops[indices[0]].number??indices[0]+1}: ${stops[indices[0]].location}`:`Stops ${indices.map(i=>stops[i].number??i+1).join(', ')}. Zoom in to explore these places.`;
        const selected=indices.includes(activeRef.current);
        const marker=L.marker(center,{keyboard:true,zIndexOffset:selected?1000:0,icon:L.divIcon({className:`story-marker${single?'':' grouped-marker'}${selected?' selected':''}`,html:`<span>${label}${single?'':'<b aria-hidden="true">+</b>'}</span>`,iconSize:[single?40:72,40],iconAnchor:[single?20:36,20]})}).addTo(layer);
        // Keep the accessible name without a second, native browser tooltip.
        marker.getElement()?.setAttribute('aria-label',name);
        displayedMarkers.set(indices.join(','),marker);
        marker.bindTooltip(single?`${label} · ${stops[indices[0]].location}`:name,{direction:'top',offset:[0,-22],opacity:1,className:'map-label',pane:'storyLabels'});
        const placeLabel=()=>{
          const tooltip=marker.getTooltip();
          const element=tooltip?.getElement();
          if(!tooltip||!element)return;
          const viewport=instance.getContainer().getBoundingClientRect();
          element.style.maxWidth=`${Math.min(240,viewport.width-20)}px`;
          tooltip.options.offset=L.point(0,-22);
          tooltip.update();
          const bounds=element.getBoundingClientRect();
          const obstacles=[...instance.getContainer().parentElement!.querySelectorAll('.map-intro,.map-note,.reset,.leaflet-control')].map(node=>node.getBoundingClientRect());
          const clamp=(x:number,y:number)=>({x:Math.max(viewport.left+10,Math.min(x,viewport.right-bounds.width-10)),y:Math.max(viewport.top+10,Math.min(y,viewport.bottom-bounds.height-10))});
          const candidates=[clamp(bounds.x,bounds.y),...obstacles.flatMap(box=>[
            clamp(bounds.x,box.top-bounds.height-8),clamp(box.right+8,bounds.y),
            clamp(box.left-bounds.width-8,bounds.y),clamp(bounds.x,box.bottom+8)
          ])];
          const score=(point:{x:number;y:number})=>obstacles.reduce((area,box)=>area+Math.max(0,Math.min(point.x+bounds.width,box.right)-Math.max(point.x,box.left))*Math.max(0,Math.min(point.y+bounds.height,box.bottom)-Math.max(point.y,box.top)),0)*1000+Math.hypot(point.x-bounds.x,point.y-bounds.y);
          const position=candidates.reduce((best,point)=>score(point)<score(best)?point:best);
          tooltip.options.offset=L.point(position.x-bounds.x,-22+position.y-bounds.y);
          tooltip.update();
        };
        labelPlacements.set(marker,placeLabel);
        marker.on('tooltipopen',()=>{placeLabel();scheduleRoute();});
        marker.on('click',()=>{
          if(single){selectRef.current(indices[0]);return;}
          // Open the first place in story order, rather than the group midpoint.
          const first=visibleRef.current.find(index=>indices.includes(index))!;
          clusterSelection.current=first===activeRef.current?null:first;
          activeRef.current=first;
          selectRef.current(first);
          focusStop(instance,first);
        });
      });
      paintRoute();
      scheduleRoute();
    };
    redraw.current=renderMarkers;
    instance.on('movestart zoomstart zoomanim move zoom resize moveend zoomend',scheduleRoute);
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
      if(educationView()&&wasOverview){educationOverview(instance,false);renderMarkers();return;}
      instance.setView(wasOverview?overview().getCenter():center,wasOverview?instance.getMinZoom():instance.getZoom(),{animate:false});
      renderMarkers();
    });
    observer.observe(container.current);
    return()=>{observer.disconnect();routePainter.dispose();window.removeEventListener('online',retryTiles);backgroundTiles.current=null;instance.remove();map.current=null;redraw.current=()=>{};};
  },[]);
  useEffect(()=>{
    const instance=map.current;
    if(!instance)return;
    const move=()=>{
    if(initialView.current){
      initialView.current=false;
      const query=new URLSearchParams(location.hash.split('?')[1]);
      if(educationView()&&!query.has('stop')){
        instance.stop();
        educationOverview(instance,false);
        redraw.current();
        return;
      }
      if(!query.has('stop')&&!query.has('theme')){
        instance.stop();
        instance.setView(L.latLngBounds(visibleRef.current.map(i=>stops[i].coordinates)).getCenter(),Math.max(16,instance.getMinZoom()+1),{animate:false});
        redraw.current();
        return;
      }
    }
    const sequence=visibleIndices.join(',');
    if(previousSequence.current!==sequence){
      instance.stop();
      clusterSelection.current=null;
      instance.setMinZoom(Math.min(15,instance.getBoundsZoom(L.latLngBounds(visibleIndices.map(i=>stops[i].coordinates)).pad(.8))));
      redraw.current();
      const motion={animate:!matchMedia('(prefers-reduced-motion: reduce)').matches,duration:1.2};
      if(educationView())educationOverview(instance,motion.animate);
      else if(visibleIndices.length===1)instance.flyTo(stops[active].coordinates,17,motion);
      else instance.flyToBounds(L.latLngBounds(visibleIndices.map(i=>stops[i].coordinates)).pad(.45),{maxZoom:17,...motion});
    }else if(clusterSelection.current===active){
      // The group click already positioned the camera and selected the first place.
      clusterSelection.current=null;
    }else {
      focusStop(instance,active);
    }
    previousSequence.current=sequence;
    };
    move();
  },[active,visibleIndices]);
  useEffect(()=>{
    if(reset<=0||!map.current)return;
    if(educationView()){
      map.current.stop();
      educationOverview(map.current,!matchMedia('(prefers-reduced-motion: reduce)').matches);
      return;
    }
    if(visibleRef.current.length>1){
      const instance=map.current;
      const bounds=L.latLngBounds(visibleRef.current.map(i=>stops[i].coordinates));
      // Keep the five downtown places separate and the courthouse/jail paired.
      // The fully collapsed minimum zoom remains available through manual zoom.
      const fitZoom=instance.getBoundsZoom(bounds,false,L.point(80,80));
      const zoom=Math.min(17,Math.max(instance.getMinZoom()+1,fitZoom));
      instance.stop();
      instance.flyTo(bounds.getCenter(),zoom,{animate:!matchMedia('(prefers-reduced-motion: reduce)').matches,duration:1.2});
    }
    else if(visibleRef.current.length===1)map.current.setView(stops[visibleRef.current[0]].coordinates,17);
    else map.current.fitBounds(L.latLngBounds(visibleRef.current.map(i=>stops[i].coordinates)).pad(.45),{maxZoom:17});
  },[reset]);
  return <><div className="map" ref={container} aria-label={`Draggable Nashville map with ${visibleIndices.length} story ${visibleIndices.length===1?'location':'locations'}`}/>{routePane&&createPortal(<svg ref={routeSvg} className="story-route-overlay" aria-hidden="true" style={{position:'absolute',inset:0,overflow:'visible',pointerEvents:'none'}}><path ref={routePath} className="story-route-line" fill="none" stroke="#1c1c1c" strokeWidth="3" strokeOpacity="0.7" strokeDasharray="6 9"/></svg>,routePane)}{tileError&&<div className="map-warning" role="status">Map tiles couldn’t load. Story stops still work. <button onClick={()=>backgroundTiles.current?.redraw()}>Retry map</button></div>}</>;
}
