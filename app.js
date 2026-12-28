"use strict";
/* Yo Vibes — static web app. All data stays on this phone. */
const CATALOG = [
  {id:"c1", title:"Blinding Lights", artist:"The Weeknd", yt:"fHI8X4OXluQ", dur:"3:23", genre:"Pop", group:"International", hue:265},
  {id:"c2", title:"Someone Like You", artist:"Adele", yt:"hLQl3WQQoQ0", dur:"4:45", genre:"Soul", group:"International", hue:210},
  {id:"c3", title:"Levitating", artist:"Dua Lipa ft. DaBaby", yt:"TUVcZfQe-Kw", dur:"3:51", genre:"Pop", group:"International", hue:320},
  {id:"c4", title:"Shape of You", artist:"Ed Sheeran", yt:"JGwWNGJdvx8", dur:"4:24", genre:"Pop", group:"International", hue:160},
  {id:"c5", title:"bad guy", artist:"Billie Eilish", yt:"DyDfgMOUjCI", dur:"3:26", genre:"Alt", group:"International", hue:55},
  {id:"c6", title:"Uptown Funk", artist:"Mark Ronson ft. Bruno Mars", yt:"OPf0YbXqDm0", dur:"4:31", genre:"Funk", group:"International", hue:25},
  {id:"c7", title:"Last Last", artist:"Burna Boy", yt:"421w1j87fEM", dur:"2:53", genre:"Afrobeats", group:"International", hue:35},
  {id:"c8", title:"Shake It Off", artist:"Taylor Swift", yt:"nfWlot6h_JM", dur:"4:02", genre:"Pop", group:"International", hue:190},
  {id:"c9", title:"Believer", artist:"Imagine Dragons", yt:"7wtfhZwyrcc", dur:"3:37", genre:"Rock", group:"International", hue:0},
  {id:"c10", title:"God's Plan", artist:"Drake", yt:"xpVfcZ0ZcFM", dur:"5:57", genre:"Hip-Hop", group:"International", hue:230},
  {id:"c11", title:"Hello", artist:"Adele", yt:"YQHsXMglC9A", dur:"6:07", genre:"Soul", group:"International", hue:200},
  {id:"c12", title:"Essence", artist:"Wizkid ft. Tems", yt:"jipQpjUA_o8", dur:"4:09", genre:"Afrobeats", group:"International", hue:140},
  {id:"e1", title:"Das Tal", artist:"Teddy Afro", yt:"ADc9JPeLYi4", dur:"", genre:"Ethiopian", group:"Ethiopian", hue:95},
  {id:"e2", title:"Emiye Ethiopia", artist:"Aster Aweke", yt:"83tWabJp2Ds", dur:"", genre:"Ethiopian", group:"Ethiopian", hue:45},
  {id:"e3", title:"Nafkot", artist:"Aster Aweke", yt:"ULgwcno7gZs", dur:"", genre:"Ethiopian", group:"Ethiopian", hue:280},
  {id:"e4", title:"Tizita", artist:"Aster Aweke", yt:"ofEVj5WmebM", dur:"", genre:"Ethiopian", group:"Ethiopian", hue:15},
  {id:"e5", title:"Ayzoh", artist:"Aster Aweke", yt:"eYj4EnXAvKA", dur:"", genre:"Ethiopian", group:"Ethiopian", hue:175},
  {id:"e6", title:"Yelomi", artist:"Rophnan", yt:"fOzydZtWsaQ", dur:"", genre:"Ethiopian", group:"Ethiopian", hue:85},
  {id:"e7", title:"Ke Ehud Eske Ehud", artist:"Gossaye Tesfaye", yt:"YxjKorZWThQ", dur:"", genre:"Ethiopian", group:"Ethiopian", hue:120},
  {id:"e8", title:"Selam Yisten", artist:"Gossaye Tesfaye", yt:"IysI1cj4tF0", dur:"", genre:"Ethiopian", group:"Ethiopian", hue:250}
];
const OFFLINE_TRACKS = [
  {id:"o1", title:"Addis Night Drive", artist:"Yo Vibes Originals", type:"synth", dur:"3:00", genre:"Offline", group:"Offline", hue:95, base:220, tempo:92, pattern:[0,-1,3,5,-1,7,5,3,0,-1,3,10,7,5,3,-1]},
  {id:"o2", title:"Tizita Breeze", artist:"Yo Vibes Originals", type:"synth", dur:"3:00", genre:"Offline", group:"Offline", hue:45, base:196, tempo:76, pattern:[7,-1,5,3,-1,0,3,5,7,-1,10,7,5,3,-1,-1]},
  {id:"o3", title:"Lime City Groove", artist:"Yo Vibes Originals", type:"synth", dur:"3:00", genre:"Offline", group:"Offline", hue:130, base:247, tempo:112, pattern:[0,0,-1,7,-1,5,3,5,0,0,-1,10,-1,7,5,3]},
  {id:"o4", title:"Morning Coffee", artist:"Yo Vibes Originals", type:"synth", dur:"3:00", genre:"Offline", group:"Offline", hue:25, base:175, tempo:84, pattern:[5,-1,3,0,-1,3,5,7,-1,5,3,-1,0,-1,-1,-1]}
];
const ICONS = {
  home:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l9 8h-3v9a1 1 0 0 1-1 1h-4v-6h-2v6H7a1 1 0 0 1-1-1v-9H3z"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.8-3.8"/></svg>',
  library:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="10" width="3.4" height="10" rx="1.2"/><rect x="10.3" y="4" width="3.4" height="16" rx="1.2"/><rect x="16.6" y="13" width="3.4" height="7" rx="1.2"/></svg>',
  profile:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1.6-3.4 4.3-5 7.5-5s5.9 1.6 7.5 5"/></svg>',
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
  pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4.4" height="14" rx="1.2"/><rect x="13.6" y="5" width="4.4" height="14" rx="1.2"/></svg>',
  next:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 6l8 6-8 6z"/><rect x="15.5" y="6" width="2.8" height="12" rx="1"/></svg>',
  prev:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 6l-8 6 8 6z"/><rect x="5.7" y="6" width="2.8" height="12" rx="1"/></svg>',
  shuffle:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h4l10 10h4M3 17h4l2.5-2.5M14.5 9.5L17 7h4"/><path d="M18.5 4.5L21 7l-2.5 2.5M18.5 14.5L21 17l-2.5 2.5"/></svg>',
  repeat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3l3.5 3.5L17 10"/><path d="M20.5 6.5H8a4 4 0 0 0-4 4v1"/><path d="M7 21l-3.5-3.5L7 14"/><path d="M3.5 17.5H16a4 4 0 0 0 4-4v-1"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 20.7C6.4 16.9 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7-9 10.8z"/></svg>',
  heartO:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20.7C6.4 16.9 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7-9 10.8z"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="2.6"/><circle cx="17.5" cy="5.5" r="2.6"/><circle cx="17.5" cy="18.5" r="2.6"/><path d="M8.3 10.8l6.9-4M8.3 13.2l6.9 4"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  chart:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="4" y="12" width="3.4" height="8" rx="1.2"/><rect x="10.3" y="5" width="3.4" height="15" rx="1.2"/><rect x="16.6" y="9" width="3.4" height="11" rx="1.2"/></svg>',
  mood:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><circle cx="8.6" cy="10" r=".6" fill="currentColor"/><circle cx="15.4" cy="10" r=".6" fill="currentColor"/><path d="M8 14.5c1.2 1.5 2.5 2.2 4 2.2s2.8-.7 4-2.2"/></svg>',
  note:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 18.5V6l10-2v11.5a3.5 3.5 0 1 1-2-3.16V7.2L11 8.8v9.7a3.5 3.5 0 1 1-2-3.16z"/></svg>',
  spark:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.9 6.6L20.5 10l-6.6 1.9L12 18.5l-1.9-6.6L3.5 10l6.6-1.4zM19 15l.9 3.1L23 19l-3.1.9L19 23l-.9-3.1L15 19l3.1-.9z"/></svg>',
  camera:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="12" cy="13.5" r="3.6"/><path d="M8.5 7l1.4-2.5h4.2L15.5 7"/></svg>',
  link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 14a5 5 0 0 0 7.1 0l2.4-2.4a5 5 0 0 0-7.1-7.1L11 5.9"/><path d="M14 10a5 5 0 0 0-7.1 0L4.5 12.4a5 5 0 0 0 7.1 7.1L13 18.1"/></svg>',
  folder:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
  trash:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
  close:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M5 5l14 14M19 5L5 19"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5l5 5L19.5 7"/></svg>',
  headphones:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 15v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4.4" height="7" rx="2.2" fill="currentColor" stroke="none"/><rect x="16.6" y="14" width="4.4" height="7" rx="2.2" fill="currentColor" stroke="none"/></svg>'
};
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function load(key, fallback){try{const v=localStorage.getItem(key);return v?JSON.parse(v):fallback;}catch(e){return fallback;}}
function save(key, value){try{localStorage.setItem(key, JSON.stringify(value));}catch(e){}}

const state = {
  screen:"home", libChip:"Playlists", homeFilter:"All", searchQ:"",
  playlist: load("yv_playlist", []),
  favorites: load("yv_favorites", []),
  added: load("yv_added", []),
  recent: load("yv_recent", []),
  following: load("yv_following", []),
  storageSongs: [],
  queue: [], queueIndex: -1, current: null, playing:false,
  shuffle:false, repeat:false, playerOpen:false, theme: load("yv_theme","dark")
};
function allSongs(){ return CATALOG.concat(OFFLINE_TRACKS, state.added, state.storageSongs); }
function songById(id){ return allSongs().find(s=>s.id===id) || null; }
function initials(name){
  return String(name||"?").trim().split(/\s+/).slice(0,2).map(w=>w[0]).join("").toUpperCase();
}
function coverStyle(song){
  const h = song.hue != null ? song.hue : 100;
  return "background:linear-gradient(135deg,hsl("+h+",62%,34%),hsl("+((h+70)%360)+",72%,18%))";
}
function coverHTML(song, cls){
  let img = "";
  if(song.art) img = song.art;
  else if(song.yt) img = "https://img.youtube.com/vi/"+song.yt+"/hqdefault.jpg";
  else if(song.type === "synth") img = "logo.svg?v=2";
  return '<div class="'+(cls||"cover")+'" style="'+coverStyle(song)+'">'
    + (img ? '<img class="cover-img" src="'+esc(img)+'" alt="" loading="lazy" onerror="this.remove()">' : "")
    + '<span class="initials">'+esc(initials(song.artist))+'</span></div>';
}
async function extractArtwork(blob){
  try{
    const buf = new Uint8Array(await blob.slice(0, 2000000).arrayBuffer());
    if(buf[0] !== 0x49 || buf[1] !== 0x44 || buf[2] !== 0x33) return null; /* ID3 */
    const ver = buf[3];
    let pos = 10;
    const tagSize = ((buf[6]&0x7f)<<21)|((buf[7]&0x7f)<<14)|((buf[8]&0x7f)<<7)|(buf[9]&0x7f);
    const end = Math.min(buf.length, 10 + tagSize);
    while(pos + 10 < end){
      const id = String.fromCharCode(buf[pos],buf[pos+1],buf[pos+2],buf[pos+3]);
      if(!/^[A-Z0-9]{4}$/.test(id)) break;
      let size;
      if(ver >= 4) size = ((buf[pos+4]&0x7f)<<21)|((buf[pos+5]&0x7f)<<14)|((buf[pos+6]&0x7f)<<7)|(buf[pos+7]&0x7f);
      else size = (buf[pos+4]<<24)|(buf[pos+5]<<16)|(buf[pos+6]<<8)|buf[pos+7];
      if(size <= 0 || pos + 10 + size > end + 10) break;
      if(id === "APIC"){
        let p = pos + 10;
        const enc = buf[p++];
        let mime = "";
        while(p < end && buf[p] !== 0) mime += String.fromCharCode(buf[p++]);
        p++; p++; /* mime null + picture type */
        if(enc === 1 || enc === 2){ while(p + 1 < end && !(buf[p] === 0 && buf[p+1] === 0)) p += 2; p += 2; }
        else { while(p < end && buf[p] !== 0) p++; p++; }
        const imgBytes = buf.slice(p, pos + 10 + size);
        if(imgBytes.length > 100 && imgBytes.length < 1500000){
          let bin = "";
          for(let i=0;i<imgBytes.length;i+=8192) bin += String.fromCharCode.apply(null, imgBytes.subarray(i, i+8192));
          return "data:"+(mime || "image/jpeg")+";base64,"+btoa(bin);
        }
        return null;
      }
      pos += 10 + size;
    }
  }catch(e){}
  return null;
}
let toastTimer = null;
function toast(msg){
  const t = $("#toast"); t.textContent = msg; t.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(()=>{ t.hidden = true; }, 2600);
}

/* ---------- IndexedDB for From Storage files ---------- */
function idb(){
  return new Promise((resolve, reject)=>{
    const req = indexedDB.open("yo-vibes", 1);
    req.onupgradeneeded = ()=>{ req.result.createObjectStore("files", {keyPath:"id"}); };
    req.onsuccess = ()=>resolve(req.result);
    req.onerror = ()=>reject(req.error);
  });
}
async function idbAll(){
  const db = await idb();
  return new Promise((resolve, reject)=>{
    const tx = db.transaction("files","readonly");
    const req = tx.objectStore("files").getAll();
    req.onsuccess = ()=>resolve(req.result || []);
    req.onerror = ()=>reject(req.error);
  });
}
async function idbPut(rec){
  const db = await idb();
  return new Promise((resolve, reject)=>{
    const tx = db.transaction("files","readwrite");
    tx.objectStore("files").put(rec);
    tx.oncomplete = resolve; tx.onerror = ()=>reject(tx.error);
  });
}
async function idbDelete(id){
  const db = await idb();
  return new Promise((resolve, reject)=>{
    const tx = db.transaction("files","readwrite");
    tx.objectStore("files").delete(id);
    tx.oncomplete = resolve; tx.onerror = ()=>reject(tx.error);
  });
}
async function loadStorageSongs(){
  try{
    const rows = await idbAll();
    state.storageSongs = rows.map(r=>({
      id:r.id, title:r.title, artist:"From Storage", type:"storage",
      blob:r.blob, art:r.art || null, dur:"", genre:"Offline", group:"Offline",
      hue: 95 + (r.title.length * 13) % 160
    }));
  }catch(e){ state.storageSongs = []; }
}

/* ---------- Rendering ---------- */
function avatarHTML(size){
  const photo = load("yv_photo", null);
  if(photo) return '<div class="avatar" style="width:'+size+'px;height:'+size+'px"><img src="'+photo+'" alt="Yonatan"></div>';
  return '<div class="avatar" style="width:'+size+'px;height:'+size+'px">Y</div>';
}
function songRow(song, opts){
  opts = opts || {};
  const isCurrent = state.current && state.current.id === song.id;
  const fav = state.favorites.includes(song.id);
  const inPl = state.playlist.includes(song.id);
  return '<div class="song-row'+(isCurrent?" playing":"")+'" data-play="'+esc(song.id)+'">'
    + coverHTML(song)
    + '<div class="song-meta"><div class="song-title">'
    + (isCurrent && state.playing ? '<span class="eq"><i></i><i></i><i></i></span>' : "")
    + esc(song.title) + '</div>'
    + '<div class="song-artist">'+esc(song.artist)+'</div>'
    + (song.dur ? '<div class="song-dur">'+esc(song.dur)+'</div>' : "")
    + ((song.type === "storage" || song.type === "synth") ? '<div class="song-dur" style="color:#8dff2e">Offline ✓</div>' : "")
    + '</div>'
    + (opts.remove
        ? '<button class="row-btn" data-remove="'+esc(song.id)+'" aria-label="Remove">'+ICONS.trash+'</button>'
        : '<button class="row-btn'+(fav?" fav-on":"")+'" data-fav="'+esc(song.id)+'" aria-label="Favorite">'+(fav?ICONS.heart:ICONS.heartO)+'</button>'
          + '<button class="row-btn" data-addpl="'+esc(song.id)+'" aria-label="Add to playlist">'+(inPl?ICONS.check:ICONS.plus)+'</button>')
    + '<button class="row-btn'+(isCurrent?" lime":"")+'" data-playbtn="'+esc(song.id)+'" aria-label="Play">'
    + (isCurrent && state.playing ? ICONS.pause : ICONS.play) + '</button></div>';
}
function rowsHTML(songs, opts){
  if(!songs.length) return '<div class="empty">No songs here yet.</div>';
  return songs.map(s=>songRow(s, opts)).join("");
}
function renderHome(){
  const recentSongs = state.recent.map(songById).filter(Boolean);
  const shown = recentSongs.length ? recentSongs.slice(0,5) : CATALOG.slice(0,5);
  let list = CATALOG;
  if(state.homeFilter === "Ethiopian") list = CATALOG.filter(s=>s.group==="Ethiopian");
  else if(state.homeFilter === "International") list = CATALOG.filter(s=>s.group==="International");
  else if(state.homeFilter !== "All") list = CATALOG.filter(s=>s.genre===state.homeFilter);
  const tiles = [
    ["chart","Top Charts","All"],["mood","Mood","Soul"],
    ["note","Genres","Pop"],["spark","New Releases","Ethiopian"]
  ];
  $("#screen-home").innerHTML =
    '<div class="top-row"><button class="icon-btn" data-nav="profile" aria-label="Menu">'+ICONS.menu+'</button>'
    + '<div class="spacer"></div>'
    + '<button class="icon-btn" data-nav="search" aria-label="Search">'+ICONS.search+'</button>'
    + '<button data-nav="profile" aria-label="Profile">'+avatarHTML(40)+'</button></div>'
    + '<div class="hero"><div class="hero-capsule" aria-hidden="true"></div><span class="hero-by">by Yonatan</span>'
    + '<div class="hero-eq"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>'
    + '<p class="brand"><img class="brand-logo" src="logo.svg?v=2" alt="Yo Vibes logo"> Yo Vibes</p>'
    + '<h1>Discover<br><span class="lime">New Music</span></h1>'
    + '<p>Find your next favorite track</p>'
    + '<button class="pill" data-action="explore">'+ICONS.play+' Explore Now</button>'
    + '<div><span class="version-pill">GitHub Pages · v3.0</span></div></div>'
    + '<div class="tiles">' + tiles.map(t =>
        '<button class="tile'+(state.homeFilter===t[2]?" selected":"")+'" data-filter="'+t[2]+'">'+ICONS[t[0]]+t[1]+'</button>'
      ).join("") + '</div>'
    + '<div class="section-head"><h2>Offline Originals</h2></div>'
    + rowsHTML(OFFLINE_TRACKS)
    + '<div class="section-head"><h2>Recently Played</h2><button class="see-all" data-nav="library">See All &gt;</button></div>'
    + rowsHTML(shown)
    + '<div class="section-head"><h2>'+(state.homeFilter==="All"?"All Songs":esc(state.homeFilter))+'</h2></div>'
    + rowsHTML(list);
}
function renderSearch(){
  const q = state.searchQ.trim().toLowerCase();
  const results = q
    ? allSongs().filter(s => (s.title+" "+s.artist+" "+(s.genre||"")).toLowerCase().includes(q))
    : allSongs();
  $("#screen-search").innerHTML =
    '<div class="back-row"><button class="icon-btn" data-nav="home" aria-label="Back to Home">'+ICONS.back+'</button><h2>Search</h2></div>'
    + '<div class="search-box">'+ICONS.search
    + '<input id="searchInput" type="text" placeholder="Search songs or artists" value="'+esc(state.searchQ)+'" autocomplete="off"></div>'
    + (q && !results.length
        ? '<div class="empty">No songs found for &ldquo;'+esc(state.searchQ)+'&rdquo;.<br><br>'
          + '<a class="pill" style="text-decoration:none" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query='
          + encodeURIComponent(state.searchQ)+'">Search on YouTube</a></div>'
        : rowsHTML(results));
  const input = $("#searchInput");
  input.addEventListener("input", ()=>{
    state.searchQ = input.value;
    const pos = input.selectionStart;
    renderSearch();
    const again = $("#searchInput");
    again.focus(); try{ again.setSelectionRange(pos,pos); }catch(e){}
  });
}
function playlistCards(){
  const defs = [
    {name:"Chill Vibes", hue:200, songs:CATALOG.filter(s=>["Soul","Afrobeats"].includes(s.genre))},
    {name:"Workout Mix", hue:95, songs:CATALOG.filter(s=>["Pop","Rock","Funk"].includes(s.genre))},
    {name:"Focus", hue:265, songs:CATALOG.filter(s=>s.group==="Ethiopian")}
  ];
  return defs.map((d,i)=>
    '<button class="pl-card" data-plcard="'+i+'">'
    + '<div class="pl-cover" style="background:linear-gradient(140deg,hsl('+d.hue+',62%,36%),hsl('+((d.hue+70)%360)+',70%,16%))">'
    + '<span class="big" style="display:flex">'+ICONS.note.replace("<svg",'<svg class="big" width="44" height="44"')+'</span>'
    + '<span class="pl-play">'+ICONS.play+'</span></div>'
    + '<div class="pl-name">'+d.name+'</div><div class="pl-count">'+d.songs.length+' songs</div></button>'
  ).join("");
}
window.__plDefs = null;
function renderLibrary(){
  const chips = ["Playlists","Artists","Albums","Podcasts"];
  let body = "";
  if(state.libChip === "Playlists"){
    const mine = state.playlist.map(songById).filter(Boolean);
    const favs = state.favorites.map(songById).filter(Boolean);
    body = '<div class="section-head"><h2>My Playlists</h2><span class="see-all">See All &gt;</span></div>'
      + '<div class="playlist-cards">'+playlistCards()+'</div>'
      + '<div class="section-head"><h2>Your Playlist</h2></div>'
      + (mine.length ? rowsHTML(mine) : '<div class="empty">Your playlist is empty.<br>Tap + on any song to add it here.</div>')
      + '<div class="section-head"><h2>Favorites</h2></div>'
      + (favs.length ? rowsHTML(favs) : '<div class="empty">No favorites yet. Tap the heart on a song.</div>');
  } else if(state.libChip === "Artists"){
    const artists = [...new Map(allSongs().map(s=>[s.artist,s])).values()];
    body = '<div class="section-head"><h2>Artists</h2></div>' + artists.map(s =>
      '<button class="artist-row" data-artist="'+esc(s.artist)+'">'
      + '<div class="artist-pic" style="'+coverStyle(s)+'">'+esc(initials(s.artist))+'</div>'
      + '<div class="song-meta"><div class="song-title">'+esc(s.artist)+'</div>'
      + '<div class="song-artist">'+allSongs().filter(x=>x.artist===s.artist).length+' songs</div></div>'
      + '<span class="chev">&rsaquo;</span></button>').join("");
  } else if(state.libChip === "Albums"){
    body = '<div class="section-head"><h2>Albums</h2></div>'
      + '<div class="playlist-cards">'+playlistCards()+'</div>'
      + '<p class="hint">Chill Vibes, Workout Mix and Focus are ready-made mixes from your catalog.</p>';
  } else {
    body = '<div class="empty">No podcasts yet.<br>Add a song by link from your Profile, or pick audio files from your phone storage.</div>'
      + '<button class="menu-row" data-nav="storage">'+ICONS.folder+' From Storage <span class="chev">&rsaquo;</span></button>'
      + '<div class="theme-row"><span>Theme</span><div class="theme-toggle">'
    + '<button class="'+(state.theme!=="light"?"selected":"")+'" data-action="theme-dark">🌙 Dark</button>'
    + '<button class="'+(state.theme==="light"?"selected":"")+'" data-action="theme-light">☀️ White</button>'
    + '</div></div>'
    + '<button class="menu-row" data-nav="add">'+ICONS.link+' Add by Link <span class="chev">&rsaquo;</span></button>';
  }
  const recentArtists = [...new Map(
    (state.recent.map(songById).filter(Boolean).length
      ? state.recent.map(songById).filter(Boolean) : CATALOG.slice(0,4))
      .map(s=>[s.artist,s])).values()].slice(0,4);
  $("#screen-library").innerHTML =
    '<div class="top-row"><h2 class="lib-title" style="margin:0">Your <span class="lime">Library</span></h2>'
    + '<div class="spacer"></div><button class="icon-btn" data-nav="search" aria-label="Search">'+ICONS.search+'</button></div>'
    + '<div class="chips">' + chips.map(c =>
        '<button class="chip'+(state.libChip===c?" selected":"")+'" data-chip="'+c+'">'
        + (c==="Playlists" ? "♪ " : "") + c + '</button>').join("") + '</div>'
    + body
    + '<div class="section-head"><h2>Recently Added</h2><span class="see-all">See All &gt;</span></div>'
    + recentArtists.map(s =>
        '<button class="artist-row" data-artist="'+esc(s.artist)+'">'
        + '<div class="artist-pic" style="'+coverStyle(s)+'">'+esc(initials(s.artist))+'</div>'
        + '<div class="song-meta"><div class="song-title">'+esc(s.artist)+'</div>'
        + '<div class="song-artist">'+allSongs().filter(x=>x.artist===s.artist).length+' songs</div></div>'
        + '<span class="chev">&rsaquo;</span></button>').join("");
}
function renderProfile(){
  const photo = load("yv_photo", null);
  $("#screen-profile").innerHTML =
    '<div class="back-row"><button class="icon-btn" data-nav="home" aria-label="Back to Home">'+ICONS.back+'</button><h2>Profile</h2></div>'
    + '<div class="profile-head"><button class="profile-avatar-wrap" data-action="change-photo" aria-label="Change photo">'
    + '<span class="profile-avatar">' + (photo ? '<img src="'+photo+'" alt="Yonatan">' : "Y") + '</span>'
    + '<span class="camera-badge">'+ICONS.camera+'</span></button>'
    + '<h2>Yonatan</h2><p>Yo Vibes</p>'
    + '<div style="margin-top:14px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap">'
    + '<button class="pill" data-action="change-photo">Change photo</button>'
    + (photo ? '<button class="pill ghost" data-action="remove-photo">Remove photo</button>' : "")
    + '</div></div>'
    + '<div class="stats">'
    + '<div class="stat"><b>'+state.playlist.length+'</b><span>Playlist</span></div>'
    + '<div class="stat"><b>'+state.favorites.length+'</b><span>Favorites</span></div>'
    + '<div class="stat"><b>'+state.storageSongs.length+'</b><span>Offline</span></div>'
    + '<div class="stat"><b>'+state.following.length+'</b><span>Following</span></div></div>'
    + '<div class="theme-row"><span>Theme</span><div class="theme-toggle">'
    + '<button class="'+(state.theme!=="light"?"selected":"")+'" data-action="theme-dark">🌙 Dark</button>'
    + '<button class="'+(state.theme==="light"?"selected":"")+'" data-action="theme-light">☀️ White</button>'
    + '</div></div>'
    + '<button class="menu-row" data-nav="add">'+ICONS.link+' Add by Link <span class="chev">&rsaquo;</span></button>'
    + '<button class="menu-row" data-nav="storage">'+ICONS.folder+' From Storage <span class="chev">&rsaquo;</span></button>'
    + '<button class="menu-row" data-nav="library">'+ICONS.library+' Your Library <span class="chev">&rsaquo;</span></button>'
    + '<button class="menu-row" data-nav="search">'+ICONS.search+' Search <span class="chev">&rsaquo;</span></button>'
    + '<p class="hint">Your photo, playlist, favorites and From Storage songs are saved on this phone only.</p>';
}
function renderAdd(){
  $("#screen-add").innerHTML =
    '<div class="back-row"><button class="icon-btn" data-nav="profile" aria-label="Back">'+ICONS.back+'</button><h2>Add a Song by Link</h2></div>'
    + '<form class="form" id="addForm">'
    + '<label for="addTitle">Song title</label><input id="addTitle" type="text" placeholder="Song title" autocomplete="off">'
    + '<label for="addArtist">Artist</label><input id="addArtist" type="text" placeholder="Artist" autocomplete="off">'
    + '<label for="addUrl">YouTube, Spotify, Telegram or MP3 link</label><input id="addUrl" type="url" placeholder="Paste link here" autocomplete="off">'
    + '<button class="pill" type="submit">Add Song</button></form>'
    + '<p class="hint">YouTube links play the full song inside Yo Vibes. Telegram post links open the Telegram player inside the song screen. MP3 links download for offline. For Telegram songs offline, download the file in Telegram, then add it in From Storage.</p>'
    + (state.added.length
        ? '<div class="section-head"><h2>Added by You</h2></div>' + rowsHTML(state.added, {remove:true})
        : "");
  $("#addForm").addEventListener("submit", onAddSong);
}
function renderStorage(){
  $("#screen-storage").innerHTML =
    '<div class="back-row"><button class="icon-btn" data-nav="profile" aria-label="Back">'+ICONS.back+'</button><h2>From Storage</h2></div>'
    + '<p class="hint" style="margin-top:0">Pick audio files from your phone. They save inside Yo Vibes and play fully offline.</p>'
    + '<button class="pill" data-action="pick-storage" style="width:100%;justify-content:center;padding:14px">'+ICONS.folder+' Choose audio files</button>'
    + '<div class="section-head"><h2>Offline Songs</h2></div>'
    + (state.storageSongs.length ? rowsHTML(state.storageSongs, {remove:true})
        : '<div class="empty">No offline songs yet.</div>');
}
function applyTheme(){
  document.body.classList.toggle("light", state.theme === "light");
  const meta = document.querySelector('meta[name="theme-color"]');
  if(meta) meta.setAttribute("content", state.theme === "light" ? "#ffffff" : "#050a05");
}
function renderAll(){
  renderHome(); renderSearch(); renderLibrary(); renderProfile(); renderAdd(); renderStorage();
  renderMini(); if(state.playerOpen) renderPlayer();
}
function showScreen(name){
  state.screen = name;
  $$(".screen").forEach(el=>el.classList.toggle("active", el.id === "screen-"+name));
  $$("#tabBar .tab").forEach(t=>t.classList.toggle("active",
    t.dataset.nav === name || (["add","storage"].includes(name) && t.dataset.nav === "profile")));
  window.scrollTo(0,0);
}

/* ---------- Playback ---------- */
const audioEl = $("#audioEl");
let ytPlayer = null, ytReady = false, ytPendingId = null, progressTimer = null, ytWatchdog = null, wakeLock = null;
let synthCtx = null, synthTimer = null, synthStep = 0, synthElapsed = 0, synthLastTick = 0;
function loadYouTubeAPI(){
  if(window.YT && window.YT.Player){ initYT(); return; }
  const tag = document.createElement("script");
  tag.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(tag);
  window.onYouTubeIframeAPIReady = initYT;
}
function initYT(){
  if(ytPlayer) return;
  ytPlayer = new YT.Player("ytPlayer", {
    width:"100%", height:"100%",
    playerVars:{playsinline:1, rel:0, modestbranding:1},
    events:{
      onReady:()=>{ ytReady = true; try{ ytPlayer.unMute(); ytPlayer.setVolume(100); }catch(e){} if(ytPendingId){ const id=ytPendingId; ytPendingId=null; ytPlayer.loadVideoById(id); } },
      onStateChange:(e)=>{
        if(e.data === YT.PlayerState.PLAYING){ state.playing = true; syncPlayUI(); }
        if(e.data === YT.PlayerState.PAUSED){ state.playing = false; syncPlayUI(); }
        if(e.data === YT.PlayerState.ENDED){ onEnded(); }
      },
      onError:()=>{ toast("This video cannot play here. Opening YouTube search."); 
        if(state.current) window.open("https://www.youtube.com/results?search_query="+
          encodeURIComponent(state.current.artist+" "+state.current.title), "_blank"); }
    }
  });
}
function fmt(sec){
  if(!isFinite(sec) || sec < 0) sec = 0;
  const m = Math.floor(sec/60), s = Math.floor(sec%60);
  return m + ":" + String(s).padStart(2,"0");
}
function setYTWrap(){
  const wrap = $("#ytWrap");
  if(!state.current || !state.current.yt){ wrap.className = "yt-hidden"; const x0 = $("#ytClose"); if(x0) x0.hidden = true; return; }
  /* iPhone stops hidden YouTube players, so on Home the video stays
     as a small floating player and audio keeps playing. */
  wrap.className = (state.playerOpen || state.ytVisible) ? "yt-visible" : "yt-mini";
  const xc = $("#ytClose");
  if(xc){ xc.hidden = state.playerOpen; xc.className = "yt-close"; }
  if(ytPlayer && ytPlayer.setSize) requestAnimationFrame(()=>{ try{ ytPlayer.setSize(Math.max(wrap.clientWidth,200), Math.max(wrap.clientHeight,200)); }catch(e){} });
}
function updateMediaSession(){
  if(!("mediaSession" in navigator) || !state.current) return;
  try{
    navigator.mediaSession.metadata = new MediaMetadata({
      title: state.current.title, artist: state.current.artist, album: "Yo Vibes",
      artwork: [{src:"logo.svg", sizes:"512x512", type:"image/svg+xml"}]
    });
    navigator.mediaSession.playbackState = state.playing ? "playing" : "paused";
    navigator.mediaSession.setActionHandler("play", ()=>{ if(!state.playing) togglePlay(); });
    navigator.mediaSession.setActionHandler("pause", ()=>{ if(state.playing) togglePlay(); });
    navigator.mediaSession.setActionHandler("nexttrack", ()=>step(1));
    navigator.mediaSession.setActionHandler("previoustrack", ()=>step(-1));
  }catch(e){}
}
async function keepAwake(){
  try{ if("wakeLock" in navigator && !wakeLock){ wakeLock = await navigator.wakeLock.request("screen"); wakeLock.addEventListener("release", ()=>{ wakeLock = null; }); } }catch(e){}
}
function synthNote(freq, time, dur, type, vol){
  const o = synthCtx.createOscillator(), g = synthCtx.createGain();
  o.type = type; o.frequency.value = freq;
  g.gain.setValueAtTime(0, time);
  g.gain.linearRampToValueAtTime(vol, time + 0.02);
  g.gain.exponentialRampToValueAtTime(0.001, time + dur);
  o.connect(g); g.connect(synthCtx.destination);
  o.start(time); o.stop(time + dur + 0.05);
}
const synthCache = {};
function bufferToWav(buffer){
  const ch = buffer.getChannelData(0), sr = buffer.sampleRate;
  const bytes = 44 + ch.length * 2, ab = new ArrayBuffer(bytes), v = new DataView(ab);
  const wstr = (o,s)=>{ for(let i=0;i<s.length;i++) v.setUint8(o+i, s.charCodeAt(i)); };
  wstr(0,"RIFF"); v.setUint32(4, bytes-8, true); wstr(8,"WAVEfmt ");
  v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,1,true);
  v.setUint32(24,sr,true); v.setUint32(28,sr*2,true); v.setUint16(32,2,true); v.setUint16(34,16,true);
  wstr(36,"data"); v.setUint32(40, ch.length*2, true);
  for(let i=0;i<ch.length;i++){ const s = Math.max(-1, Math.min(1, ch[i])); v.setInt16(44+i*2, s*32767, true); }
  return new Blob([ab], {type:"audio/wav"});
}
async function startSynth(song){
  stopSynthTimer();
  if(!synthCache[song.id]){
    const stepDur = 60 / song.tempo / 2, steps = song.pattern.length * 4;
    const ctx = new OfflineAudioContext(1, Math.ceil(44100 * stepDur * steps), 44100);
    for(let i=0;i<steps;i++){
      const semi = song.pattern[i % song.pattern.length], t = i * stepDur;
      const note = (freq, dur, type, vol)=>{
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = type; o.frequency.value = freq;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t+0.02);
        g.gain.exponentialRampToValueAtTime(0.001, t+dur);
        o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t+dur+0.05);
      };
      if(semi >= 0) note(song.base * Math.pow(2, semi/12), stepDur*0.95, "triangle", 0.25);
      if(i % 4 === 0) note(song.base/2, stepDur*1.8, "sine", 0.32);
      if(i % 2 === 1) note(6000, 0.03, "square", 0.02);
    }
    const rendered = await ctx.startRendering();
    synthCache[song.id] = URL.createObjectURL(bufferToWav(rendered));
  }
  if(!state.current || state.current.id !== song.id) return;
  audioEl.loop = true;
  audioEl.src = synthCache[song.id];
  audioEl.play().catch(()=>toast("Tap play to start this song."));
  synthElapsed = 0; synthLastTick = Date.now();
  synthTimer = setInterval(()=>{
    const now = Date.now(); synthElapsed += (now - synthLastTick)/1000; synthLastTick = now;
    if(synthElapsed >= 180){ stopSynthTimer(); audioEl.loop = false; onEnded(); }
  }, 1000);
}
function startSynthOld(song){
  if(!synthCtx) synthCtx = new (window.AudioContext || window.webkitAudioContext)();
  synthCtx.resume();
  stopSynthTimer();
  synthStep = 0; synthElapsed = 0; synthLastTick = Date.now();
  const stepMs = 60000 / song.tempo / 2;
  synthTimer = setInterval(()=>{
    const now = Date.now();
    synthElapsed += (now - synthLastTick) / 1000; synthLastTick = now;
    if(synthElapsed >= 180){ stopSynthTimer(); onEnded(); return; }
    const semi = song.pattern[synthStep % song.pattern.length];
    const t = synthCtx.currentTime + 0.03;
    if(semi >= 0) synthNote(song.base * Math.pow(2, semi/12), t, stepMs/1000*0.95, "triangle", 0.22);
    if(synthStep % 4 === 0) synthNote(song.base/2, t, stepMs/1000*1.8, "sine", 0.28);
    if(synthStep % 2 === 1) synthNote(6000, t, 0.03, "square", 0.015);
    synthStep++;
  }, stepMs);
}
function stopSynthTimer(){ if(synthTimer){ clearInterval(synthTimer); synthTimer = null; } }
function playSong(song, queue){
  if(!song) return;
  state.current = song; state.stopped = false;
  if(queue && queue.length){ state.queue = queue.slice(); state.queueIndex = state.queue.findIndex(s=>s.id===song.id); }
  else if(!state.queue.length || !state.queue.some(s=>s.id===song.id)){
    state.queue = allSongs(); state.queueIndex = state.queue.findIndex(s=>s.id===song.id);
  } else {
    state.queueIndex = state.queue.findIndex(s=>s.id===song.id);
  }
  state.recent = [song.id].concat(state.recent.filter(id=>id!==song.id)).slice(0,20);
  save("yv_recent", state.recent);
  stopAudio(); stopSynthTimer();
  if(song.type === "synth"){
    if(ytReady && ytPlayer.stopVideo) ytPlayer.stopVideo();
    setYTWrap(); startSynth(song); state.playing = true;
  } else if(song.type === "storage" || song.type === "mp3"){
    if(ytReady && ytPlayer.stopVideo) ytPlayer.stopVideo();
    setYTWrap();
    audioEl.src = song.type === "storage" ? URL.createObjectURL(new Blob([song.blob], {type:(song.blob && song.blob.type) || mimeFor(song.title + ".mp3")})) : song.url;
    audioEl.play().catch(()=>toast("Tap play to start this song."));
    state.playing = true;
  } else if(song.type === "spotify"){
    if(ytReady && ytPlayer.stopVideo) ytPlayer.stopVideo();
    setYTWrap();
    state.playing = false;
    openPlayer();
    toast("Press play in the Spotify player.");
  } else if(song.type === "telegram"){
    if(ytReady && ytPlayer.stopVideo) ytPlayer.stopVideo();
    setYTWrap();
    state.playing = false;
    openPlayer();
    toast("Press play in the Telegram player.");
  } else {
    const vid = song.yt;
    state.ytVisible = false;
    /* Start visible so iPhone allows sound, then hide on Home. */
    $("#ytWrap").className = "yt-visible";
    setTimeout(setYTWrap, 1800);
    clearTimeout(ytWatchdog);
    ytWatchdog = setTimeout(()=>{
      if(state.current && state.current.id === song.id && ytReady && ytPlayer.getPlayerState
         && ytPlayer.getPlayerState() !== 1 && state.playing){
        state.ytVisible = true; setYTWrap();
        toast("Tap the video play button to start.");
      }
    }, 7000);
    if(ytReady && ytPlayer.loadVideoById){ try{ ytPlayer.unMute(); ytPlayer.setVolume(100); }catch(e){} ytPlayer.loadVideoById(vid); if(ytPlayer.playVideo) ytPlayer.playVideo(); }
    else { ytPendingId = vid; loadYouTubeAPI(); }
    state.playing = true;
  }
  renderAll(); startProgress(); updateMediaSession(); keepAwake();
}
function stopAudio(){ try{ audioEl.pause(); audioEl.loop = false; }catch(e){} }
function stopPlayback(){
  if(ytReady && ytPlayer.stopVideo) ytPlayer.stopVideo();
  stopAudio(); stopSynthTimer(); clearTimeout(ytWatchdog);
  state.playing = false; state.stopped = true;
  $("#ytWrap").className = "yt-hidden";
  const xc = $("#ytClose"); if(xc) xc.hidden = true;
  updateMediaSession(); syncPlayUI();
}
function togglePlay(){
  const song = state.current;
  if(!song){ playSong(CATALOG[0], CATALOG); return; }
  if(song.type === "synth"){
    if(state.playing){ audioEl.pause(); state.playing = false; }
    else { audioEl.play().catch(()=>{}); synthLastTick = Date.now(); state.playing = true; }
  } else if(song.type === "storage" || song.type === "mp3"){
    if(audioEl.paused){ audioEl.play().catch(()=>{}); state.playing = true; }
    else { audioEl.pause(); state.playing = false; }
  } else if(song.type === "spotify" || song.type === "telegram"){
    openPlayer(); return;
  } else if(!ytReady){ ytPendingId = song.yt; loadYouTubeAPI(); state.playing = true; setYTWrap();
  } else if(ytReady && ytPlayer.getPlayerState){
    const st = ytPlayer.getPlayerState();
    if(st === YT.PlayerState.PLAYING){ ytPlayer.pauseVideo(); state.playing = false; }
    else { state.stopped = false; setYTWrap(); ytPlayer.playVideo(); state.playing = true; }
  }
  syncPlayUI();
}
function step(dir){
  if(!state.queue.length) return;
  let i;
  if(state.shuffle && state.queue.length > 1){
    do { i = Math.floor(Math.random()*state.queue.length); } while(i === state.queueIndex);
  } else {
    i = (state.queueIndex + dir + state.queue.length) % state.queue.length;
  }
  playSong(state.queue[i], state.queue);
}
function onEnded(){
  if(state.repeat && state.current){ playSong(state.current, state.queue); return; }
  step(1);
}
audioEl.addEventListener("ended", onEnded);
audioEl.addEventListener("error", ()=>{ if(state.current && state.current.type !== "synth") toast("This file could not play. Try another file."); });
audioEl.addEventListener("loadedmetadata", ()=>{ if(state.playerOpen) renderPlayer(); });
audioEl.addEventListener("play", ()=>{ state.playing = true; syncPlayUI(); });
audioEl.addEventListener("pause", ()=>{ if(state.current && ["storage","mp3"].includes(state.current.type)){ state.playing = false; syncPlayUI(); } });
function currentTimes(){
  const song = state.current;
  if(!song) return {cur:0, dur:0};
  if(song.type === "synth") return {cur: synthElapsed || 0, dur: 180};
  if(song.type === "storage" || song.type === "mp3")
    return {cur: audioEl.currentTime || 0, dur: audioEl.duration || 0};
  if(ytReady && ytPlayer.getCurrentTime)
    return {cur: ytPlayer.getCurrentTime() || 0, dur: ytPlayer.getDuration() || 0};
  return {cur:0, dur:0};
}
function startProgress(){
  clearInterval(progressTimer);
  progressTimer = setInterval(()=>{
    if(!state.playerOpen) return;
    const bar = $("#seekBar"); if(!bar) return;
    const t = currentTimes();
    if(t.dur > 0){ bar.max = Math.floor(t.dur); bar.value = Math.floor(t.cur); }
    const c = $("#timeCur"), d = $("#timeDur");
    if(c) c.textContent = fmt(t.cur);
    if(d) d.textContent = fmt(t.dur);
  }, 500);
}
function syncPlayUI(){ renderMini(); if(state.playerOpen) renderPlayer(); renderHome(); renderLibrary(); }
function renderMini(){
  const mini = $("#miniPlayer");
  if(!state.current || state.playerOpen || state.stopped){ mini.hidden = true; return; }
  mini.hidden = false;
  mini.innerHTML = coverHTML(state.current)
    + '<div class="song-meta" data-action="open-player"><div class="song-title">'+esc(state.current.title)+'</div>'
    + '<div class="song-artist">'+esc(state.current.artist)+'</div></div>'
    + (state.playing ? '<span class="eq"><i></i><i></i><i></i></span>' : "")
    + '<button class="mini-play" data-action="toggle" aria-label="Play or pause">'
    + (state.playing ? ICONS.pause : ICONS.play) + '</button>'
    + '<button class="mini-close" data-action="stop" aria-label="Stop music">'+ICONS.close+'</button>';
}
function openPlayer(){ state.playerOpen = true; $("#playerScreen").hidden = false; renderPlayer(); renderMini(); startProgress(); }
function closePlayer(){
  state.playerOpen = false; $("#playerScreen").hidden = true;
  setYTWrap();
  renderMini();
}
function renderPlayer(){
  const song = state.current || CATALOG[0];
  const fav = state.favorites.includes(song.id);
  const inPl = state.playlist.includes(song.id);
  const following = state.following.includes(song.artist);
  const upNext = state.queue.length
    ? state.queue.filter(s=>s.id!==song.id).slice(0,4)
    : CATALOG.filter(s=>s.id!==song.id).slice(0,4);
  const t = currentTimes();
  $("#playerScreen").innerHTML =
    '<div class="player-inner"><div class="player-top">'
    + '<button class="icon-btn" data-action="close-player" aria-label="Back">'+ICONS.back+'</button>'
    + '<button class="home-pill" data-action="go-home">'+ICONS.home+' Home</button>'
    + '<div class="spacer"></div>'
    + '<button class="icon-btn" data-action="share" aria-label="Share">'+ICONS.share+'</button></div>'
    + '<div class="player-cover-wrap"><div class="player-cover" id="playerCover" style="'+coverStyle(song)+'">'
    + ((song.art || song.yt || song.type === "synth")
        ? '<img class="cover-img" src="'+esc(song.art || (song.yt ? "https://img.youtube.com/vi/"+song.yt+"/hqdefault.jpg" : "logo.svg?v=2"))+'" alt="" onerror="this.remove()">'
        : "")
    + '<span class="initials">'+esc(initials(song.artist))+'</span></div>'
    + '<div class="player-side">'
    + '<button class="side-btn'+(fav?" fav-on":"")+'" data-fav="'+esc(song.id)+'" aria-label="Favorite">'+(fav?ICONS.heart:ICONS.heartO)+'</button>'
    + '<button class="side-btn" data-addpl="'+esc(song.id)+'" aria-label="Add to playlist">'+(inPl?ICONS.check:ICONS.plus)+'</button>'
    + '<button class="side-btn" data-action="share" aria-label="Share">'+ICONS.share+'</button>'
    + '</div></div>'
    + (song.type === "spotify"
        ? '<iframe class="spotify-frame" src="https://open.spotify.com/embed/track/'+esc(song.spotifyId)+'" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>'
        : "")
    + (song.type === "telegram" ? '<div id="tgEmbed" class="tg-embed"></div>' : "")
    + '<h2 class="player-title">'+esc(song.title)+'</h2><p class="player-artist">'+esc(song.artist)+'</p>'
    + '<div class="progress-wrap"><input id="seekBar" type="range" min="0" max="'+Math.max(1,Math.floor(t.dur))+'" value="'+Math.floor(t.cur)+'" aria-label="Seek">'
    + '<div class="times"><span id="timeCur">'+fmt(t.cur)+'</span><span id="timeDur">'+fmt(t.dur)+'</span></div></div>'
    + '<div class="controls">'
    + '<button class="ctrl'+(state.shuffle?" on":"")+'" data-action="shuffle" aria-label="Shuffle">'+ICONS.shuffle+'</button>'
    + '<button class="ctrl" data-action="prev" aria-label="Previous">'+ICONS.prev+'</button>'
    + '<button class="big-play" data-action="toggle" aria-label="Play or pause">'+(state.playing?ICONS.pause:ICONS.play)+'</button>'
    + '<button class="ctrl" data-action="next" aria-label="Next">'+ICONS.next+'</button>'
    + '<button class="ctrl'+(state.repeat?" on":"")+'" data-action="repeat" aria-label="Repeat">'+ICONS.repeat+'</button></div>'
    + '<div class="follow-row"><div class="artist-pic" style="width:48px;height:48px;'+coverStyle(song)+'">'+esc(initials(song.artist))+'</div>'
    + '<div><div style="font-weight:700">'+esc(song.artist)+'</div>'
    + '<div style="color:#777;font-size:13px">'+esc(song.genre||"Music")+'</div></div>'
    + '<button class="follow-btn'+(following?" following":"")+'" data-action="follow">'
    + (following ? "Following" : "Follow") + '</button></div>'
    + '<div class="section-head"><h2>Up Next</h2><span class="see-all">See All &gt;</span></div>'
    + rowsHTML(upNext)
    + '</div>';
  const seek = $("#seekBar");
  seek.addEventListener("input", ()=>{
    const v = Number(seek.value);
    if(song.type === "storage" || song.type === "mp3") audioEl.currentTime = v;
    else if(ytReady && ytPlayer.seekTo) ytPlayer.seekTo(v, true);
  });
  setYTWrap();
  if(song.type === "telegram" && song.tgPost){
    const box = $("#tgEmbed");
    if(box && !box.dataset.loaded){
      box.dataset.loaded = "1";
      const s = document.createElement("script");
      s.async = true;
      s.src = "https://telegram.org/js/telegram-widget.js?22";
      s.setAttribute("data-telegram-post", song.tgPost);
      s.setAttribute("data-width", "100%");
      box.appendChild(s);
    }
  }
}

/* ---------- Actions ---------- */
function toggleFavorite(id){
  if(state.favorites.includes(id)) state.favorites = state.favorites.filter(x=>x!==id);
  else { state.favorites.push(id); toast("Added to Favorites"); }
  save("yv_favorites", state.favorites); renderAll();
}
function togglePlaylist(id){
  if(state.playlist.includes(id)){ state.playlist = state.playlist.filter(x=>x!==id); toast("Removed from your playlist"); }
  else { state.playlist.push(id); toast("Added to your playlist"); }
  save("yv_playlist", state.playlist); renderAll();
}
function parseLink(url){
  url = url.trim();
  let m = url.match(/(?:youtube\.com\/(?:watch\?[^#]*v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  if(m) return {type:"youtube", yt:m[1]};
  m = url.match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?track\/([A-Za-z0-9]+)/);
  if(m) return {type:"spotify", spotifyId:m[1]};
  m = url.match(/(?:t\.me|telegram\.me)\/([A-Za-z0-9_]{4,})\/(\d+)/);
  if(m && m[1] !== "c" && m[1] !== "joinchat" && m[1] !== "addstickers")
    return {type:"telegram", tgPost:m[1]+"/"+m[2]};
  if(/^https?:\/\/.+\.(mp3|m4a|ogg|wav)(\?.*)?$/i.test(url)) return {type:"mp3", url:url};
  return null;
}
async function downloadMp3Offline(song){
  try{
    toast("Downloading for offline…");
    const res = await fetch(song.url);
    if(!res.ok) throw new Error("fetch failed");
    const blob = await res.blob();
    await idbPut({id:"s"+Date.now(), title:song.title, blob:blob});
    await loadStorageSongs(); renderAll();
    toast("Saved offline ✓ Find it in From Storage.");
  }catch(e){ toast("Could not download that MP3. It will stream online."); }
}
function onAddSong(ev){
  ev.preventDefault();
  const title = $("#addTitle").value.trim() || "My Song";
  const artist = $("#addArtist").value.trim() || "Unknown Artist";
  const url = $("#addUrl").value.trim();
  const parsed = parseLink(url);
  if(!parsed){ toast("Paste a YouTube, Spotify, Telegram or MP3 link."); return; }
  const song = Object.assign({
    id:"u"+Date.now(), title:title, artist:artist, dur:"",
    genre:"Added by you", group:"Added", hue: 80 + (title.length*17)%240
  }, parsed);
  state.added.push(song); save("yv_added", state.added);
  if(!state.playlist.includes(song.id)){ state.playlist.push(song.id); save("yv_playlist", state.playlist); }
  toast("Song added to your playlist");
  renderAll(); playSong(song, allSongs()); openPlayer();
  if(song.type === "mp3") downloadMp3Offline(song);
}
function mimeFor(name){
  const ext = (String(name).split(".").pop() || "").toLowerCase();
  return {mp3:"audio/mpeg", m4a:"audio/mp4", aac:"audio/aac", ogg:"audio/ogg", wav:"audio/wav", mp4:"video/mp4"}[ext] || "audio/mpeg";
}
async function unzipAudio(file){
  const buf = new Uint8Array(await file.arrayBuffer());
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const out = [];
  let eocd = -1;
  for(let i = buf.length - 22; i >= 0; i--){
    if(view.getUint32(i, true) === 0x06054b50){ eocd = i; break; }
  }
  if(eocd < 0) return out;
  let cd = view.getUint32(eocd + 16, true);
  while(cd + 46 < buf.length && view.getUint32(cd, true) === 0x02014b50){
    const method = view.getUint16(cd + 10, true);
    const compSize = view.getUint32(cd + 20, true);
    const nameLen = view.getUint16(cd + 28, true);
    const extraLen = view.getUint16(cd + 30, true);
    const commentLen = view.getUint16(cd + 32, true);
    const localOff = view.getUint32(cd + 42, true);
    const name = new TextDecoder().decode(buf.slice(cd + 46, cd + 46 + nameLen));
    if(/\.(mp3|m4a|aac|ogg|wav|mp4)$/i.test(name) && view.getUint32(localOff, true) === 0x04034b50){
      const lNameLen = view.getUint16(localOff + 26, true);
      const lExtraLen = view.getUint16(localOff + 28, true);
      const dataStart = localOff + 30 + lNameLen + lExtraLen;
      const data = buf.slice(dataStart, dataStart + compSize);
      try{
        let blob;
        if(method === 0) blob = new Blob([data], {type:mimeFor(name)});
        else if(method === 8 && "DecompressionStream" in window){
          const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
          blob = new Blob([await new Response(stream).arrayBuffer()], {type:mimeFor(name)});
        }
        if(blob) out.push({name:name.split("/").pop(), blob:blob});
      }catch(e){}
    }
    cd += 46 + nameLen + extraLen + commentLen;
  }
  return out;
}
async function onStorageFiles(files){
  let count = 0;
  for(const file of files){
    if(/\.zip$/i.test(file.name)){
      toast("Opening zip…");
      const songs = await unzipAudio(file);
      for(const s of songs){
        const title = s.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g," ");
        try{ await idbPut({id:"s"+Date.now()+"-"+count, title:title, blob:s.blob, art:await extractArtwork(s.blob)}); count++; }catch(e){}
      }
      if(!songs.length) toast("No music found in that zip.");
      continue;
    }
    if(!/\.(mp3|m4a|aac|ogg|wav|mp4)$/i.test(file.name) && !/^(audio|video)\//.test(file.type || "")){
      toast(file.name+" is not a music file."); continue;
    }
    const title = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g," ");
    const rec = {id:"s"+Date.now()+"-"+count, title:title, blob:file, art:await extractArtwork(file)};
    try{ await idbPut(rec); count++; }catch(e){}
  }
  await loadStorageSongs(); renderAll();
  toast(count ? count+" offline song"+(count>1?"s":"")+" saved" : "Could not save those files.");
}
function onPhotoFile(file){
  const img = new Image();
  const url = URL.createObjectURL(file);
  img.onload = ()=>{
    const size = 512, canvas = document.createElement("canvas");
    canvas.width = size; canvas.height = size;
    const ctx = canvas.getContext("2d");
    const scale = Math.max(size/img.width, size/img.height);
    const w = img.width*scale, h = img.height*scale;
    ctx.drawImage(img, (size-w)/2, (size-h)/2, w, h);
    URL.revokeObjectURL(url);
    try{
      localStorage.setItem("yv_photo", JSON.stringify(canvas.toDataURL("image/jpeg", .85)));
      toast("Profile photo saved");
    }catch(e){ toast("That photo is too large to save."); }
    renderAll();
  };
  img.src = url;
}
document.addEventListener("click", (ev)=>{
  const nav = ev.target.closest("[data-nav]");
  if(nav){ closePlayer(); showScreen(nav.dataset.nav); return; }
  const fav = ev.target.closest("[data-fav]");
  if(fav){ ev.stopPropagation(); toggleFavorite(fav.dataset.fav); return; }
  const addpl = ev.target.closest("[data-addpl]");
  if(addpl){ ev.stopPropagation(); togglePlaylist(addpl.dataset.addpl); return; }
  const rem = ev.target.closest("[data-remove]");
  if(rem){
    ev.stopPropagation();
    const id = rem.dataset.remove;
    if(id.startsWith("s")){ idbDelete(id).then(async()=>{ await loadStorageSongs(); renderAll(); }); }
    else { state.added = state.added.filter(s=>s.id!==id); save("yv_added", state.added); renderAll(); }
    state.playlist = state.playlist.filter(x=>x!==id); save("yv_playlist", state.playlist);
    toast("Removed"); return;
  }
  const chip = ev.target.closest("[data-chip]");
  if(chip){ state.libChip = chip.dataset.chip; renderLibrary(); return; }
  const filter = ev.target.closest("[data-filter]");
  if(filter){ state.homeFilter = filter.dataset.filter; renderHome(); return; }
  const plcard = ev.target.closest("[data-plcard]");
  if(plcard){
    const defs = [
      CATALOG.filter(s=>["Soul","Afrobeats"].includes(s.genre)),
      CATALOG.filter(s=>["Pop","Rock","Funk"].includes(s.genre)),
      CATALOG.filter(s=>s.group==="Ethiopian")
    ];
    const songs = defs[Number(plcard.dataset.plcard)];
    if(songs && songs.length){ playSong(songs[0], songs); openPlayer(); }
    return;
  }
  const artistBtn = ev.target.closest("[data-artist]");
  if(artistBtn){
    state.searchQ = artistBtn.dataset.artist; showScreen("search"); renderSearch(); return;
  }
  const act = ev.target.closest("[data-action]");
  if(act){
    const a = act.dataset.action;
    if(a === "explore"){ playSong(CATALOG[0], CATALOG); openPlayer(); }
    else if(a === "toggle") togglePlay();
    else if(a === "stop") stopPlayback();
    else if(a === "theme-dark" || a === "theme-light"){
      state.theme = a === "theme-light" ? "light" : "dark";
      save("yv_theme", state.theme); applyTheme(); renderAll();
      toast(state.theme === "light" ? "White theme" : "Dark theme");
    }
    else if(a === "next") step(1);
    else if(a === "prev") step(-1);
    else if(a === "shuffle"){ state.shuffle = !state.shuffle; toast("Shuffle "+(state.shuffle?"on":"off")); renderPlayer(); }
    else if(a === "repeat"){ state.repeat = !state.repeat; toast("Repeat "+(state.repeat?"on":"off")); renderPlayer(); }
    else if(a === "open-player") openPlayer();
    else if(a === "close-player") closePlayer();
    else if(a === "go-home"){ closePlayer(); showScreen("home"); }
    else if(a === "follow" && state.current){
      const name = state.current.artist;
      if(state.following.includes(name)) state.following = state.following.filter(x=>x!==name);
      else state.following.push(name);
      save("yv_following", state.following); renderPlayer(); renderProfile();
    }
    else if(a === "share"){
      const song = state.current;
      const text = song ? song.title+" — "+song.artist+" on Yo Vibes" : "Yo Vibes";
      if(navigator.share) navigator.share({title:"Yo Vibes", text:text, url:location.href}).catch(()=>{});
      else if(navigator.clipboard) navigator.clipboard.writeText(location.href).then(()=>toast("Link copied"));
    }
    else if(a === "change-photo") $("#photoInput").click();
    else if(a === "remove-photo"){ localStorage.removeItem("yv_photo"); renderAll(); toast("Profile photo removed"); }
    else if(a === "pick-storage") $("#storageInput").click();
    return;
  }
  const row = ev.target.closest("[data-play]");
  if(row){
    const song = songById(row.dataset.play);
    if(song){
      if(state.current && state.current.id === song.id && ev.target.closest("[data-playbtn]")) togglePlay();
      else { playSong(song, allSongs()); openPlayer(); }
    }
  }
});
$("#photoInput").addEventListener("change", (e)=>{
  if(e.target.files && e.target.files[0]) onPhotoFile(e.target.files[0]);
  e.target.value = "";
});
$("#storageInput").addEventListener("change", (e)=>{
  if(e.target.files && e.target.files.length) onStorageFiles(Array.from(e.target.files));
  e.target.value = "";
});
function updateOnline(){ $("#offlineBanner").hidden = navigator.onLine; }
document.addEventListener("visibilitychange", ()=>{
  if(document.visibilityState === "visible" && state.playing){
    keepAwake();
    if(state.current && state.current.yt && ytReady && ytPlayer.getPlayerState
       && ytPlayer.getPlayerState() !== 1 && ytPlayer.playVideo) ytPlayer.playVideo();
    if(state.current && (state.current.type === "storage" || state.current.type === "mp3") && audioEl.paused)
      audioEl.play().catch(()=>{});
  }
});
window.addEventListener("online", updateOnline);
window.addEventListener("offline", updateOnline);

/* ---------- Init ---------- */
$$("#tabBar .tab-icon").forEach(el=>{ el.innerHTML = ICONS[el.dataset.icon] || ""; });
(async function init(){
  await loadStorageSongs();
  applyTheme();
  renderAll();
  showScreen("home");
  updateOnline();
  loadYouTubeAPI();
  if("serviceWorker" in navigator){
    navigator.serviceWorker.register("sw.js").catch(()=>{});
  }
})();
