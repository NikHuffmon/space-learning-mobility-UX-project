import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import MapView from './MapView';
import TinyHistoryDesk from './TinyHistoryDesk';
import { subStories, storyIndices, readExploreSelection, exploreHash } from './subStories';
import 'leaflet/dist/leaflet.css';
import './style.css';
import { allStops as stops, type Stop } from './stories';
import About from './About';
import { startUpdateChecks } from './updates';

const num = (i: number) => String(i + 1).padStart(2, '0');
const route = () => location.hash.split('?')[0].replace('#', '') || '/';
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
    <div className="caption-stack">{stop.photos.map((item,i)=><div key={item.id} className={`caption${i===index?' is-active':''}`} aria-hidden={i!==index}><p>{item.caption}</p><small><a href={item.sourceUrl} tabIndex={i===index?0:-1} target="_blank" rel="noopener noreferrer">{item.author}</a> · <a href={item.licenseUrl} tabIndex={i===index?0:-1} target="_blank" rel="noopener noreferrer">{item.license}</a></small></div>)}</div>
  </div>;
}
function Listen({stop}:{stop:Stop}) {
  if(!stop.audio?.length)return null;
  return <section className="listen-section" aria-labelledby="listen-heading"><span className="eyebrow">IN THEIR VOICES</span><h3 id="listen-heading">Listen to this place</h3>{stop.audio.map(clip=><div className="audio-track" key={clip.id}><h4>{clip.title}</h4><audio aria-label={`Recording: ${clip.title}`} controls preload="metadata" src={clip.src} onPlay={event=>{document.querySelectorAll('audio').forEach(player=>{if(player!==event.currentTarget)player.pause();});}}>Your browser cannot play this recording. <a href={clip.src} target="_blank" rel="noopener noreferrer">Open audio</a>.</audio><p><a href={clip.sourceUrl} target="_blank" rel="noopener noreferrer">{clip.credit}</a></p></div>)}</section>;
}
function SourceNotes({stop}: {stop:Stop}) {
  return <div className="source-notes"><p>{stop.readerNote}</p><h3>Explore the story</h3>{stop.details.map(detail=><section className="original-record" key={detail.heading}><h3>{detail.heading}</h3><p>{detail.text}</p></section>)}<h3>Read more</h3><ul>{stop.resources.map(resource=><li key={resource.url}><a href={resource.url} target="_blank" rel="noopener noreferrer">{resource.title}</a></li>)}</ul>{stop.photos.length>0&&<details><summary>Photographs &amp; credits</summary>{stop.photos.map(photo=><figure className="record-photo" key={photo.id}><img loading="lazy" src={photo.src} alt={photo.alt}/><figcaption><p>{photo.caption}</p><a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer">{photo.author}</a> · <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.license}</a><small>{photo.changes}</small></figcaption></figure>)}</details>}<p className="route-context">Map connections follow the story sequence, rather than turn-by-turn walking directions.</p></div>;
}
function Explore() {
  const stopIds=useMemo(()=>stops.map(stop=>stop.id),[]);
  const [selection,setSelection]=useState(()=>readExploreSelection(location.hash,stopIds));
  const {theme:subStory,active}=selection;
  const visibleIndices=useMemo(()=>storyIndices(subStory,stopIds),[subStory,stopIds]);
  const position=visibleIndices.indexOf(active);
  const currentTheme=subStories.find(group=>group.id===subStory);
  const themeLabel=currentTheme?.label||'Civil Rights · All places';
  const mapTitle=subStory==='education'?'Education in North Nashville':subStory==='jss-walk'?'Jefferson Street Sound Walk':'Nashville civil rights';
  const [reset,setReset] = useState(0);
  const [tab,setTab] = useState('story');
  const [expanded,setExpanded] = useState(false);
  const updateSelection=(theme:string,index:number)=>{
    setSelection({theme,active:index});
    history.replaceState(null,'',exploreHash(theme,stops[index].id));
  };
  const select=(index:number)=>{if(visibleIndices.includes(index))updateSelection(subStory,index);};
  const chooseTheme=(theme:string)=>{
    const next=storyIndices(theme,stopIds);
    updateSelection(theme,next.includes(active)?active:next[0]);
  };
  useEffect(()=>{
    const onHashChange=()=>setSelection(readExploreSelection(location.hash,stopIds));
    window.addEventListener('hashchange',onHashChange);
    return()=>window.removeEventListener('hashchange',onHashChange);
  },[stopIds]);
  const [menuOpen,setMenuOpen] = useState(false);
  const stopDialog = useRef<HTMLDialogElement>(null);
  useEffect(()=>{const dialog=stopDialog.current;if(!dialog)return;if(menuOpen&&!dialog.open)dialog.showModal();else if(!menuOpen&&dialog.open)dialog.close();},[menuOpen]);
  const stop=stops[active];
  const placeNumber=String(stop.number??active+1).padStart(2,'0');
  return <main id="main" className={`explorer${expanded?' reading-expanded':''}`}><div className="map-shell"><MapView active={active} visibleIndices={visibleIndices} select={select} reset={reset}/><div className="map-intro"><span className="eyebrow">NASHVILLE STORIES</span><h1>{mapTitle}</h1><p>{visibleIndices.length} {visibleIndices.length===1?'place':'places'} · {themeLabel}</p><label className="map-theme-label">Sub-story<select aria-label="Map sub-story" value={subStory} onChange={event=>chooseTheme(event.target.value)}><option value="all">Civil Rights · All places</option>{subStories.map(group=><option key={group.id} value={group.id}>{group.label}</option>)}</select></label></div><button className="reset" onClick={()=>setReset(n=>n+1)}>{subStory==='all'?'↗ View all stops':'↗ View sub-story stops'}</button><div className="map-note">Drag to explore · scroll or use + / − to zoom<br/>Select a grouped marker to zoom in · dashed line = story sequence</div></div>
    <section id="story-panel" className="story-panel" aria-label="Selected story stop"><div className="reading-toolbar"><span>Read &amp; explore</span><button aria-expanded={expanded} aria-controls="story-panel" onClick={()=>setExpanded(value=>!value)}>{expanded?'Collapse reading panel':'Expand reading panel'} <span aria-hidden="true">{expanded?'↘':'↖'}</span></button></div><div className="chapter-transition" key={subStory}><div className="story-heading"><span className="eyebrow">PLACE {placeNumber} · STOP {position+1} OF {visibleIndices.length}</span><span className="draft">NASHVILLE · TENNESSEE</span></div>{stop.photos.length>0&&<Carousel key={stop.id} stop={stop}/>}<div className="story-copy"><p className="eyebrow date">{stop.date}</p><h2>{stop.title}</h2><p className="location">{placeNumber} / {stop.location}</p><div className="tabs" role="tablist" aria-label="Stop details" onKeyDown={e=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();const next=e.key==='Home'?'story':e.key==='End'?'sources':tab==='story'?'sources':'story';setTab(next);document.getElementById(`tab-${next}`)?.focus();}}>{['story','sources'].map(t=><button id={`tab-${t}`} key={t} role="tab" aria-selected={tab===t} aria-controls={`panel-${t}`} onClick={()=>setTab(t)}>{t==='story'?'The story':'Sources & notes'}</button>)}</div><div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} tabIndex={0}><div className="body-copy">{tab==='story'?<><p>{stop.text}</p></>:<SourceNotes stop={stop}/>}</div></div><Listen key={stop.id} stop={stop}/><div className="story-navigation"><button className="back-to-first" disabled={position<=0} onClick={()=>select(visibleIndices[0])}>Back to first stop</button><button disabled={position<=0} onClick={()=>select(visibleIndices[position-1])}>← Previous stop</button><button disabled={position===visibleIndices.length-1} onClick={()=>select(visibleIndices[position+1])}>Next stop →</button></div><p className="reconstruction-inline">These storylines are recreated approximations. <a href="#/about">About the original project</a></p><p className="selection-status" role="status">{themeLabel} · Stop {position+1} of {visibleIndices.length}: {stop.location}</p></div></div></section>
    <nav className="stop-dock" aria-label="Story navigation">
      <button className="stop-menu-trigger" aria-haspopup="dialog" aria-expanded={menuOpen} aria-controls="stop-picker" onClick={()=>setMenuOpen(true)}><span className="menu-lines" aria-hidden="true"><i/><i/><i/></span><span>{subStory==='all'?'All stops':'Story stops'}<small>{themeLabel}</small></span><span className="dock-count">{visibleIndices.length}</span></button>
      <div className="dock-current"><span className="dock-number">{placeNumber}</span><div><small>STOP {position+1} OF {visibleIndices.length} · {themeLabel}</small><strong>{stop.location}</strong></div></div>
      <div className="dock-actions"><button aria-label="Back to first story stop" disabled={position<=0} onClick={()=>select(visibleIndices[0])}>First stop</button><button aria-label="Previous story stop" disabled={position<=0} onClick={()=>select(visibleIndices[position-1])}>Previous</button><button aria-label="Next story stop" disabled={position===visibleIndices.length-1} onClick={()=>select(visibleIndices[position+1])}>Next</button></div>
    </nav>
    <dialog id="stop-picker" className="stop-picker" ref={stopDialog} aria-labelledby="stop-picker-title" onClose={()=>setMenuOpen(false)} onClick={e=>{if(e.target===e.currentTarget)setMenuOpen(false);}}>
      <div className="picker-surface"><div className="picker-header"><div><span className="eyebrow">NASHVILLE · CHOOSE A THEME</span><h2 id="stop-picker-title">Choose a place</h2><p>One Nashville collection. Choose a theme, then explore its places.</p></div><button className="picker-close" aria-label="Close stop menu" onClick={()=>setMenuOpen(false)}>Close</button></div>
      <div className="substory-picker" aria-label="Browse by sub-story"><p>Browse by sub-story</p><div>{[{id:'all',label:'Civil Rights · All places',stopIds:storyIndices('all',stopIds).map(i=>stops[i].id)},...subStories].map(group=><button key={group.id} aria-pressed={subStory===group.id} onClick={()=>chooseTheme(group.id)}>{group.label}</button>)}</div></div><ol className="picker-list">{visibleIndices.map(i=>{const s=stops[i];return <li key={s.id}><button aria-current={i===active?'step':undefined} onClick={()=>{select(i);setMenuOpen(false);}}><span className="picker-number">{String(s.number??i+1).padStart(2,'0')}</span><span className="picker-copy"><strong>{s.location}</strong><span>{s.title}</span><small>{s.date}</small></span>{i===active&&<span className="picker-current">Current</span>}</button></li>;})}</ol><p className="picker-footer">Place numbers stay the same. The map, connecting line, and Previous/Next follow your selected sub-story.</p></div>
    </dialog></main>;
}
function Home(){return <main id="main" className="home"><div className="home-copy"><span className="eyebrow">NASHVILLE, TENNESSEE · A STUDENT STORYTELLING PROJECT</span><h1>A movement.<br/>A city.<br/><em>Many voices.</em></h1><p>Follow Nashville’s civil rights story from organizing spaces and downtown lunch counters to the courthouse. Discover the people, places, and choices that shaped the movement.</p><a className="primary" href="#/explore">Explore the movement <span>↗</span></a><p className="fine">A spatial story from SLaMLab at Vanderbilt University</p></div><div className="home-art"><img src={`${import.meta.env.BASE_URL}images/nashville/woolworth.jpg?v=${__APP_VERSION__}`} alt="The historic Woolworth building on Fifth Avenue, photographed in 2024"/><div className="art-caption"><span>01 / THE NASHVILLE MOVEMENT</span><h2>History happens<br/>in places.</h2><a href="#/stories">Browse the stories →</a><p className="hero-credit">Woolworth building, 2024 · <a href="https://commons.wikimedia.org/wiki/File:Woolworth_Building,_5th_Avenue,_Nashville,_TN_(54385243119).jpg" target="_blank" rel="noopener noreferrer">Warren LeMay</a> · <a href="https://creativecommons.org/licenses/by-sa/2.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 2.0</a></p></div></div></main>}
function Stories(){
  const descriptions:Record<string,string>={
    organizing:'Gathering places, community networks, and the work of organizing for change.',
    'sit-ins':'Downtown restaurants and lunch counters at the center of the sit-in movement.',
    march:'Follow the movement toward the courthouse and the struggle for justice.',
    music:'Explore the connection between song, solidarity, and civil rights.',
    education:'Fisk, Meharry, Tennessee State, American Baptist College, and Pearl High’s legacy.',
    'jss-walk':'Listen to memories of Jefferson Street, its music venues, and neighborhood life.'
  };
  return <main id="main" className="page stories-page">
    <span className="eyebrow">THE STORY COLLECTION</span><h1>Places become stories.</h1>
    <p className="intro">Explore Nashville through civil rights, education, and the voices of Jefferson Street.</p>
    <section className="story-chapter" aria-labelledby="nashville-chapter-title">
      <a className="chapter-card" href="#/explore">
        <img src={`${import.meta.env.BASE_URL}images/nashville/nash-smith.jpg?v=${__APP_VERSION__}`} alt="Diane Nash and Kelly Miller Smith preparing a desegregation statement, April 1960"/>
        <div><span className="eyebrow">CHAPTER 01 · NASHVILLE, TENNESSEE</span>
          <h2 id="nashville-chapter-title">The Nashville movement</h2>
          <p>One city, many connected stories. Explore civil rights, education, and Jefferson Street through the places and voices that shaped Nashville.</p>
          <span>Begin with the Civil Rights map ↗</span>
          <p className="fine">Photo: Gerald Holly / The Tennessean, 1960 · Public domain (US) · full photo credits within the chapter</p>
        </div>
      </a>
      <details className="chapter-substories" open>
        <summary><span className="chapter-menu-icon" aria-hidden="true"><i/><i/><i/></span><span>Browse sub-stories<small>Choose a theme within this chapter</small></span><span className="chapter-story-count">{subStories.length}</span><span className="chapter-chevron" aria-hidden="true">⌄</span></summary>
        <ul>{subStories.map(group=><li key={group.id}>
          <a href={`#/explore?theme=${group.id}`}>
            <div><h3>{group.id==='jss-walk'?'Jefferson Street Sound Walk':group.label}</h3><p>{descriptions[group.id]}</p><small>{group.stopIds.length} {group.stopIds.length===1?'place':'places'}{group.id==='jss-walk'?' · Audio walk':''}</small></div>
            <span className="substory-arrow" aria-hidden="true">↗</span>
          </a>
        </li>)}</ul>
      </details>
    </section>
    <a className="interview-feature" href="#/tiny-history-desk"><span className="eyebrow">COMMUNITY ORAL HISTORIES</span><h2>Tiny History Desk</h2><p>Hear memories of Jefferson Street through interviews collected by the Jefferson Street Sound Museum.</p><span>Browse the interviews</span></a>
  </main>;
}

function App(){const [page,setPage]=useState(route);useEffect(()=>{const header=document.querySelector('header');if(!header)return;const observer=new ResizeObserver(()=>document.documentElement.style.setProperty('--header-height',`${header.getBoundingClientRect().height}px`));observer.observe(header);return()=>observer.disconnect();},[]);useEffect(()=>{const update=()=>{setPage(route());window.scrollTo(0,0);};window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update);},[]);useEffect(()=>{document.title=`${page==='/explore'?'Explore':page==='/stories'?'Stories':page==='/about'?'About':page==='/tiny-history-desk'?'Tiny History Desk':'Home'} · Nashville Stories`;},[page]);return <><a className="skip" href="#main" onClick={e=>{e.preventDefault();const main=document.getElementById('main');main?.setAttribute('tabindex','-1');main?.focus();}}>Skip to content</a><header><a className="brand" href="#/"><span className="brand-mark">N</span><span>Nashville<small>STORIES OF A MOVEMENT</small></span></a><a className="lab-credit" href="#/about" aria-label="About SLaMLab, the Space, Learning and Mobility Laboratory at Vanderbilt University"><strong><span className="lab-name">SLaMLab</span> <span>· Vanderbilt University</span></strong><small>Space, Learning &amp; Mobility Laboratory</small></a><nav aria-label="Main navigation">{[['/','Home'],['/explore','Explore'],['/stories','Stories'],['/tiny-history-desk','Tiny History Desk'],['https://lab.vanderbilt.edu/slamstories/resources-for-educators/','Resources for Educators'],['/about','About']].map(([url,label])=><a key={url} href={url.startsWith('https:')?url:`#${url}`} target={url.startsWith('https:')?'_blank':undefined} rel={url.startsWith('https:')?'noopener noreferrer':undefined} aria-current={page===url?'page':undefined}>{label}{url.startsWith('https:')&&<span aria-hidden="true"> ↗</span>}</a>)}</nav></header>{page==='/'?<Home/>:page==='/explore'?<Explore/>:page==='/stories'?<Stories/>:page==='/about'?<About/>:page==='/tiny-history-desk'?<TinyHistoryDesk/>:<main id="main" className="page"><h1>Page not found</h1><a href="#/">Return home →</a></main>}</>}
if (import.meta.env.PROD) startUpdateChecks({ version: __APP_VERSION__, baseUrl: new URL(import.meta.env.BASE_URL, document.baseURI) });
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);


