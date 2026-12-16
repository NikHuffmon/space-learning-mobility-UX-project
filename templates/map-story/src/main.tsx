import React,{useEffect,useMemo,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import MapView from './MapView';
import {allStops as stops,siteContent,type Stop,type Photo} from './stories';
import {storyIndices,readSelection,exploreHash} from './selection';
import {startUpdateChecks} from './updates';
import 'leaflet/dist/leaflet.css';
import './style.css';

const {site,sections,layout}=siteContent;
const route=()=>location.hash.split('?')[0].replace('#','')||'/';
const number=(stop:Stop)=>String(stop.number).padStart(2,'0');
function Credit({photo}:{photo:Photo}){
 return <small>{photo.sourceUrl?<a href={photo.sourceUrl} target="_blank" rel="noopener noreferrer">{photo.author}</a>:photo.author} · {photo.licenseUrl?<a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.license}</a>:photo.license}</small>;
}
function Carousel({stop}:{stop:Stop}){
 const [index,setIndex]=useState(0);
 const [playing,setPlaying]=useState(()=>layout.autoAdvancePhotos&&!matchMedia('(prefers-reduced-motion: reduce)').matches);
 const [hovered,setHovered]=useState(false),[focused,setFocused]=useState(false);
 const multiple=stop.photos.length>1;
 useEffect(()=>{
  if(!playing||hovered||focused||!multiple)return;
  const timer=setInterval(()=>setIndex(i=>(i+1)%stop.photos.length),layout.photoIntervalSeconds*1000);
  return ()=>clearInterval(timer);
 },[playing,hovered,focused,multiple,stop.photos.length]);
 const photo=stop.photos[index];
 return <div className="carousel" aria-label={`Photos for ${stop.location}`} onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)} onFocusCapture={()=>setFocused(true)} onBlurCapture={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node))setFocused(false);}}>
  <img className="story-photo" src={photo.src} alt={photo.alt}/><span className="placeholder-tag">{photo.kind}</span>
  {multiple&&<div className="photo-bar"><button aria-label="Previous photo" onClick={()=>setIndex(i=>(i-1+stop.photos.length)%stop.photos.length)}>←</button><span>{index+1} / {stop.photos.length}</span><button aria-label={playing?'Pause photo slideshow':'Play photo slideshow'} onClick={()=>setPlaying(p=>!p)}>{playing?'Pause':'Play'}</button><button aria-label="Next photo" onClick={()=>setIndex(i=>(i+1)%stop.photos.length)}>→</button></div>}
  <div className="caption-stack">{stop.photos.map((item,i)=><div key={item.id} className={`caption${i===index?' is-active':''}`} aria-hidden={i!==index}><p>{item.caption}</p><Credit photo={item}/></div>)}</div>
 </div>;
}
function Listen({stop}:{stop:Stop}){
 if(!stop.audio.length)return null;
 return <section className="listen-section" aria-label={`Audio for ${stop.location}`}><span className="eyebrow">LISTEN</span><h3>Hear the story</h3>{stop.audio.map(clip=><div className="audio-track" key={clip.id}><h4>{clip.title}</h4><audio controls preload="metadata" aria-label={clip.title} src={clip.src} onPlay={event=>document.querySelectorAll('audio').forEach(player=>{if(player!==event.currentTarget)player.pause();})}>Your browser cannot play this recording. <a href={clip.src} target="_blank" rel="noopener noreferrer">Open audio</a>.</audio><p>{clip.sourceUrl?<a href={clip.sourceUrl} target="_blank" rel="noopener noreferrer">{clip.credit}</a>:clip.credit}</p></div>)}</section>;
}
function SourceNotes({stop}:{stop:Stop}){
 return <div className="source-notes">{stop.readerNote&&<p>{stop.readerNote}</p>}{stop.details.map(detail=><section className="original-record" key={detail.heading}><h3>{detail.heading}</h3><p>{detail.text}</p></section>)}{stop.resources.length>0&&<><h3>Read more</h3><ul>{stop.resources.map(resource=><li key={resource.url}><a href={resource.url} target="_blank" rel="noopener noreferrer">{resource.title}</a></li>)}</ul></>}{stop.photos.length>0&&<details><summary>Photographs &amp; credits</summary>{stop.photos.map(photo=><figure className="record-photo" key={photo.id}><img loading="lazy" src={photo.src} alt={photo.alt}/><figcaption><p>{photo.caption}</p><Credit photo={photo}/>{photo.changes&&<small>{photo.changes}</small>}</figcaption></figure>)}</details>}<p className="route-context">Map connections follow the story sequence, rather than turn-by-turn walking directions.</p></div>;
}
function Explore(){
 const ids=useMemo(()=>stops.map(stop=>stop.id),[]);
 const [selection,setSelection]=useState(()=>readSelection(location.hash,ids,sections));
 const {theme,active}=selection;
 const visibleIndices=useMemo(()=>storyIndices(theme,ids,sections),[theme,ids]);
 const position=visibleIndices.indexOf(active),stop=stops[active];
 const label=sections.find(section=>section.id===theme)?.title||'All places';
 const [reset,setReset]=useState(0),[expanded,setExpanded]=useState(false),[tab,setTab]=useState('story'),[menuOpen,setMenuOpen]=useState(false);
 const dialog=useRef<HTMLDialogElement>(null);
 const update=(nextTheme:string,index:number)=>{setSelection({theme:nextTheme,active:index});history.replaceState(null,'',exploreHash(nextTheme,stops[index].id));};
 const select=(index:number)=>{if(visibleIndices.includes(index))update(theme,index);};
 const chooseTheme=(next:string)=>{const indices=storyIndices(next,ids,sections);update(next,indices.includes(active)?active:indices[0]);};
 useEffect(()=>{const update=()=>setSelection(readSelection(location.hash,ids,sections));window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update);},[ids]);
 useEffect(()=>{const element=dialog.current;if(!element)return;if(menuOpen&&!element.open)element.showModal();else if(!menuOpen&&element.open)element.close();},[menuOpen]);
 return <main id="main" className={`explorer${expanded?' reading-expanded':''}${layout.sidebar==='left'?' sidebar-left':''}`}>
  <h1 className="sr-only">{site.title} · {label}</h1>
  <div className="map-shell"><MapView active={active} visibleIndices={visibleIndices} select={select} reset={reset}/>
   {sections.length>0&&<div className="map-intro"><span className="eyebrow">{site.title}</span><h2>{label}</h2><p>{visibleIndices.length} {visibleIndices.length===1?'place':'places'}</p><label className="map-theme-label">Section<select aria-label="Map section" value={theme} onChange={event=>chooseTheme(event.target.value)}><option value="all">All places</option>{sections.map(section=><option key={section.id} value={section.id}>{section.title}</option>)}</select></label></div>}
   <button className="reset" onClick={()=>setReset(n=>n+1)}>↗ View {theme==='all'?'all':'section'} stops</button><div className="map-note">Drag to explore · scroll or use + / − to zoom<br/>Select a grouped marker to open its first stop</div>
  </div>
  <section id="story-panel" className="story-panel" aria-label="Selected story stop"><div className="reading-toolbar"><span>Read &amp; explore</span><button aria-expanded={expanded} onClick={()=>setExpanded(value=>!value)}>{expanded?'Collapse reading panel':'Expand reading panel'} ↗</button></div>
   <div className="story-heading"><span className="eyebrow">PLACE {number(stop)} · STOP {position+1} OF {visibleIndices.length}</span></div>
   {stop.photos.length>0&&<Carousel stop={stop} key={stop.id}/>}
   <div className="story-copy"><p className="eyebrow date">{stop.date}</p><h2>{stop.title}</h2><p className="location">{number(stop)} / {stop.location}</p>
    <div className="tabs" role="tablist" aria-label="Stop details" onKeyDown={event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const next=event.key==='Home'?'story':event.key==='End'?'sources':tab==='story'?'sources':'story';setTab(next);document.getElementById(`tab-${next}`)?.focus();}}>{['story','sources'].map(value=><button key={value} id={`tab-${value}`} role="tab" aria-selected={tab===value} aria-controls={`panel-${value}`} onClick={()=>setTab(value)}>{value==='story'?'The story':'Sources & notes'}</button>)}</div>
    <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} tabIndex={0}><div className="body-copy">{tab==='story'?<p>{stop.text}</p>:<SourceNotes stop={stop}/>}</div></div><Listen key={stop.id} stop={stop}/>
    <div className="story-navigation"><button className="back-to-first" disabled={position<=0} onClick={()=>select(visibleIndices[0])}>Back to first stop</button><button disabled={position<=0} onClick={()=>select(visibleIndices[position-1])}>← Previous</button><button disabled={position===visibleIndices.length-1} onClick={()=>select(visibleIndices[position+1])}>Next →</button></div>
    <p className="selection-status" role="status">{label} · Stop {position+1} of {visibleIndices.length}: {stop.location}</p>
   </div>
  </section>
  <nav className="stop-dock" aria-label="Story navigation"><button className="stop-menu-trigger" aria-haspopup="dialog" aria-controls="stop-picker" aria-expanded={menuOpen} onClick={()=>setMenuOpen(true)}><span className="menu-lines" aria-hidden="true"><i/><i/><i/></span><span>Story stops<small>{label}</small></span><span className="dock-count">{visibleIndices.length}</span></button><div className="dock-current"><span className="dock-number">{number(stop)}</span><div><small>STOP {position+1} OF {visibleIndices.length}</small><strong>{stop.location}</strong></div></div><div className="dock-actions"><button aria-label="Back to first story stop" disabled={position<=0} onClick={()=>select(visibleIndices[0])}>First stop</button><button aria-label="Previous story stop" disabled={position<=0} onClick={()=>select(visibleIndices[position-1])}>Previous</button><button aria-label="Next story stop" disabled={position===visibleIndices.length-1} onClick={()=>select(visibleIndices[position+1])}>Next</button></div></nav>
  <dialog id="stop-picker" className="stop-picker" ref={dialog} aria-labelledby="stop-picker-title" onClose={()=>setMenuOpen(false)} onClick={event=>{if(event.target===event.currentTarget)setMenuOpen(false);}}><div className="picker-surface"><div className="picker-header"><div><span className="eyebrow">{site.title}</span><h2 id="stop-picker-title">Choose a place</h2></div><button className="picker-close" onClick={()=>setMenuOpen(false)}>Close</button></div>{sections.length>0&&<div className="substory-picker"><p>Browse by section</p><div><button aria-pressed={theme==='all'} onClick={()=>chooseTheme('all')}>All places</button>{sections.map(section=><button key={section.id} aria-pressed={theme===section.id} onClick={()=>chooseTheme(section.id)}>{section.title}</button>)}</div></div>}<ol className="picker-list">{visibleIndices.map(index=><li key={stops[index].id}><button aria-current={index===active?'step':undefined} onClick={()=>{select(index);setMenuOpen(false);}}><span className="picker-number">{number(stops[index])}</span><span className="picker-copy"><strong>{stops[index].location}</strong><span>{stops[index].title}</span><small>{stops[index].date}</small></span></button></li>)}</ol></div></dialog>
 </main>;
}
function Home(){
 const cover=stops.find(stop=>stop.photos.length)?.photos[0];
 return <main id="main" className="home"><div className="home-copy"><span className="eyebrow">{site.tagline}</span><h1>{site.homeTitle}</h1><p>{site.homeDescription}</p><a className="primary" href="#/explore">Explore the story ↗</a><p className="fine">{site.introduction}</p></div><div className="home-art">{cover&&<img src={cover.src} alt={cover.alt}/>}<div className="art-caption"><span>AN INTERACTIVE SPATIAL STORY</span><h2>{site.title}</h2><a href="#/stories">Browse the stories →</a>{cover&&<p className="hero-credit"><Credit photo={cover}/></p>}</div></div></main>;
}
function Stories(){
 const cover=stops.find(stop=>stop.photos.length)?.photos[0];
 return <main id="main" className="page stories-page"><span className="eyebrow">THE STORY COLLECTION</span><h1>{site.title}</h1><p className="intro">{site.introduction}</p><section className="story-chapter"><a className="chapter-card" href="#/explore">{cover?<img src={cover.src} alt={cover.alt}/>:<div className="empty-cover">Explore the map</div>}<div><span className="eyebrow">INTERACTIVE MAP · {stops.length} PLACES</span><h2>{site.title}</h2><p>{site.homeDescription}</p><span>Open the story ↗</span></div></a>{sections.length>0&&<details className="chapter-substories" open><summary><span className="chapter-menu-icon" aria-hidden="true"><i/><i/><i/></span><span>Browse sections</span><span className="chapter-story-count">{sections.length}</span><span className="chapter-chevron" aria-hidden="true">⌄</span></summary><ul>{sections.map(section=><li key={section.id}><a href={`#/explore?theme=${section.id}`}><div><h3>{section.title}</h3><p>{section.description}</p><small>{section.stopIds.length} places</small></div><span className="substory-arrow" aria-hidden="true">↗</span></a></li>)}</ul></details>}</section></main>;
}
function About(){return <main id="main" className="page about"><span className="eyebrow">{site.organization}</span><h1>{site.aboutTitle}</h1>{site.aboutParagraphs.map((paragraph,index)=><p key={index}>{paragraph}</p>)}</main>;}
function App(){
 const [page,setPage]=useState(route);
 useEffect(()=>{const update=()=>{setPage(route());window.scrollTo(0,0);};window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update);},[]);
 useEffect(()=>{const root=document.documentElement;root.style.setProperty('--gold',site.accentColor);root.style.setProperty('--gold-dark',site.accentColor);root.style.setProperty('--ink',site.inkColor);document.querySelector('meta[name="description"]')?.setAttribute('content',site.introduction);const header=document.querySelector('header')!;const observer=new ResizeObserver(()=>root.style.setProperty('--header-height',`${header.getBoundingClientRect().height}px`));observer.observe(header);return()=>observer.disconnect();},[]);
 useEffect(()=>{document.title=`${page==='/explore'?'Explore':page==='/stories'?'Stories':page==='/about'?'About':'Home'} · ${site.title}`;},[page]);
 return <><a className="skip" href="#main" onClick={event=>{event.preventDefault();const main=document.getElementById('main');main?.setAttribute('tabindex','-1');main?.focus();}}>Skip to content</a><header><a className="brand" href="#/"><span className="brand-mark">{site.title[0]}</span><span>{site.title}<small>{site.tagline}</small></span></a>{site.organizationUrl?<a className="lab-credit" href={site.organizationUrl} target="_blank" rel="noopener noreferrer"><strong><span className="lab-name">{site.organization}</span></strong></a>:<span className="lab-credit">{site.organization}</span>}<nav aria-label="Main navigation">{[['/','Home'],['/explore','Explore'],['/stories','Stories']].map(([url,label])=><a key={url} href={`#${url}`} aria-current={page===url?'page':undefined}>{label}</a>)}{site.resourcesUrl&&<a href={site.resourcesUrl} target="_blank" rel="noopener noreferrer">Resources for Educators ↗</a>}<a href="#/about" aria-current={page==='/about'?'page':undefined}>About</a></nav></header>{page==='/'?<Home/>:page==='/explore'?<Explore/>:page==='/stories'?<Stories/>:page==='/about'?<About/>:<main id="main" className="page"><h1>Page not found</h1><a href="#/">Return home →</a></main>}</>;
}
if(import.meta.env.PROD)startUpdateChecks({version:__APP_VERSION__,baseUrl:new URL(import.meta.env.BASE_URL,document.baseURI)});
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
