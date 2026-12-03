import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './style.css';
import { stops, type Stop } from './stories';
import About from './About';
import { startUpdateChecks } from './updates';

const num = (i: number) => String(i + 1).padStart(2, '0');
const route = () => location.hash.split('?')[0].replace('#', '') || '/';
function MapView({active, select, reset}: {active:number; select:(i:number)=>void; reset:number}) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const markers = useRef<L.Marker[]>([]);
  const activeRef = useRef(active); activeRef.current = active;
  const selectRef = useRef(select); selectRef.current = select;
  const [tileError,setTileError] = useState(false);
  useEffect(() => {
    if (!container.current) return;
    const instance = L.map(container.current, {zoomControl:false, scrollWheelZoom:true}).setView([36.167,-86.790],14);
    map.current = instance;
    L.control.zoom({position:'topright'}).addTo(instance);
    // Labels sit below the markers so they can never obscure a numbered stop.
    instance.createPane('storyLabels').style.zIndex = '590';
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {maxZoom:19, attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).on('tileerror',()=>setTileError(true)).addTo(instance);
    L.polyline(stops.map(s=>s.coordinates),{color:'#1c1c1c',weight:3,opacity:.7,dashArray:'6 9'}).addTo(instance);
    markers.current = stops.map((s,i)=>L.marker(s.coordinates,{keyboard:true,title:`Stop ${i+1}: ${s.location}`,icon:L.divIcon({className:'story-marker',html:`<span>${num(i)}</span>`,iconSize:[40,40],iconAnchor:[20,20]})}).addTo(instance).on('click',()=>selectRef.current(i)));
    // The courthouse and jail are physically close. Combine them only when
    // their screen positions collide; clicking the combined marker zooms in.
    const pairIndices = [stops.findIndex(s=>s.id==='courthouse'), stops.findIndex(s=>s.id==='jail')];
    const pairCenter = L.latLngBounds(pairIndices.map(i=>stops[i].coordinates)).getCenter();
    const pair = L.marker(pairCenter, {keyboard:true,title:'Stops 6 and 7: courthouse and jail. Zoom in to separate.',icon:L.divIcon({className:'story-marker paired-marker',html:'<span>6 / 7</span>',iconSize:[52,40],iconAnchor:[26,20]})}).on('click',()=>instance.flyTo(pairCenter,18));
    const updatePair = () => {
      const [a,b] = pairIndices.map(i=>instance.latLngToLayerPoint(stops[i].coordinates));
      if (a.distanceTo(b)<52) {
        pairIndices.forEach(i=>instance.removeLayer(markers.current[i]));
        if(!instance.hasLayer(pair))pair.addTo(instance);
      } else {
        instance.removeLayer(pair);
        pairIndices.forEach(i=>{if(!instance.hasLayer(markers.current[i]))markers.current[i].addTo(instance);});
      }
      markers.current.forEach((marker,i)=>{marker.getElement()?.classList.toggle('selected',i===activeRef.current);marker.setZIndexOffset(i===activeRef.current?1000:0);});
      pair.getElement()?.classList.toggle('selected',pairIndices.includes(activeRef.current));
    };
    instance.on('zoomend moveend',updatePair);
    updatePair();
    const updateLabels = () => {
      // Keep the zoomed-out overview clear; reveal names on hover/focus.
      // At street level there is enough room for persistent place names.
      const permanent = false; // Dense downtown locations: names on hover or keyboard focus.
      markers.current.forEach((marker, i) => {
        marker.unbindTooltip();
        marker.bindTooltip(`${num(i)} · ${stops[i].location}`, {
          permanent, direction:'top', offset:[0,-22], className:'map-label',
          pane:'storyLabels', interactive:false
        });
      });
    };
    instance.on('zoomstart',()=>markers.current.forEach(marker=>marker.closeTooltip()));
    instance.on('zoomend',updateLabels);
    updateLabels();
    const observer = new ResizeObserver(()=>{instance.invalidateSize();updatePair();}); observer.observe(container.current);
    return ()=>{observer.disconnect();instance.remove();map.current=null;markers.current=[];};
  },[]);
  useEffect(()=>{
    markers.current.forEach((marker,i)=>{marker.getElement()?.classList.toggle('selected',i===active);marker.setZIndexOffset(i===active?1000:0);});
    container.current?.querySelector('.paired-marker')?.classList.toggle('selected', ['courthouse','jail'].includes(stops[active].id));
    map.current?.flyTo(stops[active].coordinates,17,{duration:window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:.8});
  },[active]);
  useEffect(()=>{map.current?.fitBounds(L.latLngBounds(stops.map(s=>s.coordinates)).pad(.3));},[reset]);
  return <><div className="map" ref={container} aria-label="Draggable Nashville civil rights map with seven story locations"/>{tileError && <div className="map-warning">Map background unavailable. Story stops still work; check your internet connection.</div>}</>;
}
function Carousel({stop}: {stop:Stop}) {
  const [index,setIndex] = useState(0);
  const [playing,setPlaying] = useState(false);
  const [hovered,setHovered] = useState(false);
  const [focused,setFocused] = useState(false);
  useEffect(()=>{setIndex(0);setPlaying(!matchMedia('(prefers-reduced-motion: reduce)').matches);},[stop.id]);
  useEffect(()=>{
    if (!playing || hovered || focused || stop.photos.length<2) return;
    const timer = window.setInterval(()=>setIndex(i=>(i+1)%stop.photos.length),6000);
    return ()=>clearInterval(timer);
  },[playing,hovered,focused,stop.photos.length]);
  const photo = stop.photos[index];
  const hasMultiple = stop.photos.length > 1;
  return <div className="carousel" onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocusCapture={()=>setFocused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setFocused(false);}} aria-label={`Photos for ${stop.location}`}>
    <img className="story-photo" src={photo.src} alt={photo.alt}/><span className="placeholder-tag">{photo.kind}</span>
    <div className="photo-bar"><button disabled={!hasMultiple} aria-label="Previous photo" onClick={()=>setIndex(i=>(i-1+stop.photos.length)%stop.photos.length)}>←</button><span>{index+1} / {stop.photos.length}</span><button disabled={!hasMultiple} aria-label={playing?'Pause photo slideshow':'Play photo slideshow'} onClick={()=>setPlaying(p=>!p)}>{playing?'Pause':'Play'}</button><button disabled={!hasMultiple} aria-label="Next photo" onClick={()=>setIndex(i=>(i+1)%stop.photos.length)}>→</button></div>
    {/* All captions share one grid cell. Hidden captions still reserve their
        natural height so the longest caption/credit determines a stable area. */}
    <div className="caption-stack">{stop.photos.map((item,i)=><div key={item.id} className={`caption${i===index?' is-active':''}`} aria-hidden={i!==index}><p>{item.caption}</p><small><a href={item.sourceUrl} tabIndex={i===index?0:-1}>{item.author}</a> · <a href={item.licenseUrl} tabIndex={i===index?0:-1}>{item.license}</a></small></div>)}</div>
  </div>;
}
function SourceNotes({stop}: {stop:Stop}) {
  return <div className="source-notes"><p>{stop.readerNote}</p><h3>Explore the story</h3>{stop.details.map(detail=><section className="original-record" key={detail.heading}><h3>{detail.heading}</h3><p>{detail.text}</p></section>)}<h3>Read more</h3><ul>{stop.resources.map(resource=><li key={resource.url}><a href={resource.url}>{resource.title}</a></li>)}</ul><details><summary>Photographs &amp; credits</summary>{stop.photos.map(photo=><figure className="record-photo" key={photo.id}><img loading="lazy" src={photo.src} alt={photo.alt}/><figcaption><p>{photo.caption}</p><a href={photo.sourceUrl}>{photo.author}</a> · <a href={photo.licenseUrl}>{photo.license}</a><small>{photo.changes}</small></figcaption></figure>)}</details><p className="route-context">Map connections follow the story sequence, rather than turn-by-turn walking directions.</p></div>;
}
function Explore() {
  const initial = stops.findIndex(s=>s.id===new URLSearchParams(location.hash.split('?')[1]).get('stop'));
  const [active,setActive] = useState(initial<0?0:initial);
  const [reset,setReset] = useState(0);
  const [tab,setTab] = useState('story');
  const select = (i:number)=>{setActive(i);history.replaceState(null,'',`#/explore?stop=${stops[i].id}`);};
  const [menuOpen,setMenuOpen] = useState(false);
  const stopDialog = useRef<HTMLDialogElement>(null);
  useEffect(()=>{const dialog=stopDialog.current;if(!dialog)return;if(menuOpen&&!dialog.open)dialog.showModal();else if(!menuOpen&&dialog.open)dialog.close();},[menuOpen]);
  const stop=stops[active];
  return <main id="main" className="explorer"><div className="map-shell"><MapView active={active} select={select} reset={reset}/><div className="map-intro"><span className="eyebrow">CHAPTER 01</span><h1>Nashville civil rights</h1><p>Seven places. A movement for change.</p></div><button className="reset" onClick={()=>setReset(n=>n+1)}>↗ View all stops</button><div className="map-note">Drag to explore · scroll or use + / − to zoom<br/>Hover or focus a stop for its name · dashed line = story sequence</div></div>
    <section className="story-panel" aria-label="Selected story stop"><div className="story-heading"><span className="eyebrow">STOP {num(active)} OF {num(stops.length-1)}</span><span className="draft">NASHVILLE · TENNESSEE</span></div><Carousel key={stop.id} stop={stop}/><div className="story-copy"><p className="eyebrow date">{stop.date}</p><h2>{stop.title}</h2><p className="location">{num(active)} / {stop.location}</p><div className="tabs" role="tablist" aria-label="Stop details" onKeyDown={e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const next=e.key==='Home'?'story':e.key==='End'?'sources':tab==='story'?'sources':'story';setTab(next);document.getElementById(`tab-${next}`)?.focus();}}>{['story','sources'].map(t=><button id={`tab-${t}`} key={t} role="tab" aria-selected={tab===t} aria-controls={`panel-${t}`} onClick={()=>setTab(t)}>{t==='story'?'The story':'Sources & notes'}</button>)}</div><div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} tabIndex={0}><div className="body-copy">{tab==='story'?<><p>{stop.text}</p></>:<SourceNotes stop={stop}/>}</div></div><div className="story-navigation"><button disabled={active===0} onClick={()=>select(active-1)}>← Previous stop</button><button disabled={active===stops.length-1} onClick={()=>select(active+1)}>Next stop →</button></div><p className="selection-status" role="status">Selected stop {active+1}: {stop.location}</p></div></section>
    <nav className="stop-dock" aria-label="Story navigation">
      <button className="stop-menu-trigger" aria-haspopup="dialog" aria-expanded={menuOpen} aria-controls="stop-picker" onClick={()=>setMenuOpen(true)}><span className="menu-lines" aria-hidden="true"><i/><i/><i/></span><span>All stops<small>Explore this chapter</small></span><span className="dock-count">{stops.length}</span></button>
      <div className="dock-current"><span className="dock-number">{num(active)}</span><div><small>STOP {active+1} OF {stops.length}</small><strong>{stop.location}</strong></div></div>
      <div className="dock-actions"><button aria-label="Previous story stop" disabled={active===0} onClick={()=>select(active-1)}>Previous</button><button aria-label="Next story stop" disabled={active===stops.length-1} onClick={()=>select(active+1)}>Next</button></div>
    </nav>
    <dialog id="stop-picker" className="stop-picker" ref={stopDialog} aria-labelledby="stop-picker-title" onClose={()=>setMenuOpen(false)} onClick={e=>{if(e.target===e.currentTarget)setMenuOpen(false);}}>
      <div className="picker-surface"><div className="picker-header"><div><span className="eyebrow">CHAPTER 01 · NASHVILLE CIVIL RIGHTS</span><h2 id="stop-picker-title">Choose a place</h2><p>Seven landmark cards. One connected story.</p></div><button className="picker-close" aria-label="Close stop menu" onClick={()=>setMenuOpen(false)}>Close</button></div>
      <ol className="picker-list">{stops.map((s,i)=><li key={s.id}><button aria-current={i===active?'step':undefined} onClick={()=>{select(i);setMenuOpen(false);}}><span className="picker-number">{num(i)}</span><span className="picker-copy"><strong>{s.location}</strong><span>{s.title}</span><small>{s.date}</small></span>{i===active&&<span className="picker-current">Current</span>}</button></li>)}</ol><p className="picker-footer">Nashville civil rights · explore at your own pace</p></div>
    </dialog></main>;
}
function Home(){return <main id="main" className="home"><div className="home-copy"><span className="eyebrow">NASHVILLE, TENNESSEE · A STUDENT STORYTELLING PROJECT</span><h1>A movement.<br/>A city.<br/><em>Many voices.</em></h1><p>Follow Nashville’s civil rights story from organizing spaces and downtown lunch counters to the courthouse. Discover the people, places, and choices that shaped the movement.</p><a className="primary" href="#/explore">Explore the movement <span>↗</span></a><p className="fine">A spatial story from SLaMLab at Vanderbilt University</p></div><div className="home-art"><img src={`${import.meta.env.BASE_URL}images/nashville/woolworth.jpg?v=${__APP_VERSION__}`} alt="The historic Woolworth building on Fifth Avenue, photographed in 2024"/><div className="art-caption"><span>01 / THE NASHVILLE MOVEMENT</span><h2>History happens<br/>in places.</h2><a href="#/stories">Browse the stories →</a><p className="hero-credit">Woolworth building, 2024 · <a href="https://commons.wikimedia.org/wiki/File:Woolworth_Building,_5th_Avenue,_Nashville,_TN_(54385243119).jpg">Warren LeMay</a> · <a href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a></p></div></div></main>}
function Stories(){return <main id="main" className="page"><span className="eyebrow">THE STORY COLLECTION</span><h1>Places become stories.</h1><p className="intro">Begin with our first chapter. Explore the places and voices behind Nashville’s movement for equality.</p><a className="chapter-card" href="#/explore"><img src={`${import.meta.env.BASE_URL}images/nashville/nash-smith.jpg?v=${__APP_VERSION__}`} alt="Diane Nash and Kelly Miller Smith preparing a desegregation statement, April 1960"/><div><span className="eyebrow">CHAPTER 01 · INTERACTIVE MAP</span><h2>The Nashville movement</h2><p>From organizing spaces and lunch counters to the courthouse: explore seven places connected by a movement for equality.</p><span>Open chapter ↗</span><p className="fine">Photo: Gerald Holly / The Tennessean, 1960 · Public domain (US) · full photo credits within the chapter</p></div></a></main>}

function App(){const [page,setPage]=useState(route);useEffect(()=>{const header=document.querySelector('header');if(!header)return;const observer=new ResizeObserver(()=>document.documentElement.style.setProperty('--header-height',`${header.getBoundingClientRect().height}px`));observer.observe(header);return()=>observer.disconnect();},[]);useEffect(()=>{const update=()=>{setPage(route());window.scrollTo(0,0);};window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update);},[]);useEffect(()=>{document.title=`${page==='/explore'?'Explore':page==='/stories'?'Stories':page==='/about'?'About':'Home'} · Nashville Stories`;},[page]);return <><a className="skip" href="#main" onClick={e=>{e.preventDefault();const main=document.getElementById('main');main?.setAttribute('tabindex','-1');main?.focus();}}>Skip to content</a><header><a className="brand" href="#/"><span className="brand-mark">N</span><span>Nashville<small>STORIES OF A MOVEMENT</small></span></a><a className="lab-credit" href="#/about" aria-label="About SLaMLab, the Space, Learning and Mobility Laboratory at Vanderbilt University"><strong><span className="lab-name">SLaMLab</span> <span>· Vanderbilt University</span></strong><small>Space, Learning &amp; Mobility Laboratory</small></a><nav aria-label="Main navigation">{[['/','Home'],['/explore','Explore'],['/stories','Stories'],['/about','About']].map(([url,label])=><a key={url} href={`#${url}`} aria-current={page===url?'page':undefined}>{label}</a>)}</nav></header>{page==='/'?<Home/>:page==='/explore'?<Explore/>:page==='/stories'?<Stories/>:page==='/about'?<About/>:<main id="main" className="page"><h1>Page not found</h1><a href="#/">Return home →</a></main>}</>}
if (import.meta.env.PROD) startUpdateChecks({ version: __APP_VERSION__, baseUrl: new URL(import.meta.env.BASE_URL, document.baseURI) });
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);


