import { useState } from 'react';
import { interviews } from './interviews';

export default function TinyHistoryDesk(){
  const [person,setPerson]=useState(0);
  const [clip,setClip]=useState(0);
  const [loaded,setLoaded]=useState(false);
  const interview=interviews[person];
  const id=interview.clips[clip];
  return <main id="main" className="page history-desk">
    <span className="eyebrow">JEFFERSON STREET SOUND MUSEUM · ORAL HISTORIES</span>
    <h1>Tiny History Desk</h1>
    <p className="intro">Memories of Jefferson Street, in the voices of its community.</p>
    <p>These oral history interviews were gathered by the Jefferson Street Sound Museum in December 2019 and January 2020. A Metro Arts grant supported the collection and preservation of stories about Jefferson Street’s history.</p>
    <p className="interview-access-note">The original Vimeo videos currently report access restrictions. The collection is preserved here while public playback is being restored.</p>
    <section className="interview-player" aria-labelledby="interview-name">
      <div className="interview-player-heading"><div><span className="eyebrow">SELECTED INTERVIEW</span><h2 id="interview-name">{interview.name}</h2></div><div className="clip-choices" aria-label="Interview clips">{interview.clips.map((video,i)=><button key={video} aria-pressed={clip===i} onClick={()=>{setClip(i);setLoaded(false);}}>Clip {i+1}</button>)}</div></div>
      <div className="video-frame">{loaded?<iframe key={id} src={`https://player.vimeo.com/video/${id}?dnt=1`} title={`${interview.name} — interview clip ${clip+1}`} allow="fullscreen; picture-in-picture" allowFullScreen/>:<div className="video-start"><span className="eyebrow">TINY HISTORY DESK</span><p>{interview.name} · Clip {clip+1}</p><button className="load-video" onClick={()=>setLoaded(true)}>Try original video player <span aria-hidden="true">▷</span></button><small>Original Vimeo player; playback depends on the owner’s access settings.</small></div>}</div>
      <p className="video-links"><a href={`https://vimeo.com/${id}`} target="_blank" rel="noreferrer">Original Vimeo link · Clip {clip+1}</a><span>Archived links may remain unavailable until video access is restored.</span></p>
    </section>
    <section aria-labelledby="interview-list-title"><h2 id="interview-list-title">Choose a voice</h2><div className="interview-grid">{interviews.map((item,i)=><button key={item.id} aria-pressed={person===i} onClick={()=>{setPerson(i);setClip(0);setLoaded(false);document.querySelector('.interview-player')?.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}}>{item.photo&&<img src={`${import.meta.env.BASE_URL}${item.photo}?v=${__APP_VERSION__}`} alt="" loading="lazy"/>}<span><strong>{item.name}</strong><small>{item.clips.length} interview clips</small></span></button>)}</div></section>
    <p className="content-credit">Interviews and portraits: Jefferson Street Sound Museum / Tiny History Desk collection. Clip order and participant names follow the original collection. <a href={interview.sourceUrl}>Original interview page</a>. For information about full interviews, contact the Jefferson Street Sound Museum.</p>
  </main>;
}
