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
  {id:"e8", title:"Selam Yisten", artist:"Gossaye Tesfaye", yt:"IysI1cj4tF0", dur:"", genre:"Ethiopian", group:"Ethiopian", hue:250},
  {id:"c13", title:"Perfect", artist:"Ed Sheeran", yt:"2Vv-BfVoq4g", dur:"4:40", genre:"Pop", group:"International", hue:200},
  {id:"c14", title:"Stay", artist:"The Kid LAROI & Justin Bieber", yt:"kTJczUoc26U", dur:"2:38", genre:"Pop", group:"International", hue:280},
  {id:"c15", title:"As It Was", artist:"Harry Styles", yt:"H5v3kku4y6Q", dur:"2:47", genre:"Pop", group:"International", hue:45},
  {id:"c16", title:"Flowers", artist:"Miley Cyrus", yt:"G7KNmW9a75Y", dur:"3:22", genre:"Pop", group:"International", hue:330},
  {id:"c17", title:"Calm Down", artist:"Rema & Selena Gomez", yt:"WcIcVapfqXw", dur:"4:00", genre:"Afrobeats", group:"International", hue:20},
  {id:"c18", title:"Starboy", artist:"The Weeknd ft. Daft Punk", yt:"34Na4j8AVgA", dur:"4:34", genre:"R&B", group:"International", hue:0},
  {id:"c19", title:"Save Your Tears", artist:"The Weeknd", yt:"XXYlFuWEuKI", dur:"4:09", genre:"Pop", group:"International", hue:350},
  {id:"c20", title:"Peaches", artist:"Justin Bieber ft. Daniel Caesar", yt:"tQ0yjYUFKAE", dur:"3:18", genre:"R&B", group:"International", hue:90},
  {id:"c21", title:"Anti-Hero", artist:"Taylor Swift", yt:"b1kbLwvqugk", dur:"3:20", genre:"Pop", group:"International", hue:240},
  {id:"c22", title:"Despacito", artist:"Luis Fonsi ft. Daddy Yankee", yt:"kJQP7kiw5Fk", dur:"4:42", genre:"Latin", group:"International", hue:160},
  {id:"c23", title:"See You Again", artist:"Wiz Khalifa ft. Charlie Puth", yt:"RgKAFK5djSk", dur:"3:58", genre:"Hip-Hop", group:"International", hue:210},
  {id:"c24", title:"Counting Stars", artist:"OneRepublic", yt:"hT_nvWreIhg", dur:"4:44", genre:"Pop", group:"International", hue:190},
  {id:"e9", title:"Ethiopia", artist:"Teddy Afro", yt:"VsrL9Rz-A5A", dur:"", genre:"Ethiopian", group:"Ethiopian", hue:95},
  {id:"e10", title:"Yasteseryal", artist:"Teddy Afro", yt:"G5JHUat4iBU", dur:"", genre:"Ethiopian", group:"Ethiopian", hue:60},
  {id:"e11", title:"Qal", artist:"Rophnan", yt:"OfITp-9ILBU", dur:"", genre:"Ethiopian", group:"Ethiopian", hue:260},
  {id:"e12", title:"Essey", artist:"Rophnan", yt:"2g3Dp1WGAyU", dur:"", genre:"Ethiopian", group:"Ethiopian", hue:150},
  {id:"e13", title:"Senay", artist:"Rophnan", yt:"TdmjzH9tHPo", dur:"", genre:"Ethiopian", group:"Ethiopian", hue:310},
  {id:"e14", title:"Merkeb", artist:"Rophnan ft. Julian Marley", yt:"KHxHIWgmQMg", dur:"", genre:"Ethiopian", group:"Ethiopian", hue:130},
  {id:"e15", title:"Sebebu", artist:"Aster Aweke", yt:"2l5yHfmOvRk", dur:"", genre:"Ethiopian", group:"Ethiopian", hue:35},
  {id:"e16", title:"Kabu", artist:"Aster Aweke", yt:"w575kDhPBGw", dur:"", genre:"Ethiopian", group:"Ethiopian", hue:275},
  {id:"e17", title:"Kome Limerkish", artist:"Tilahun Gessesse", yt:"UD0fA2WJdbU", dur:"", genre:"Ethiopian", group:"Ethiopian", hue:50},
  {id:"e18", title:"Selamtaye Yedres", artist:"Tilahun Gessesse", yt:"6qfFYNwgql0", dur:"", genre:"90s", group:"Ethiopian", hue:220},
  {id:"e19", title:"Ere Mela Mela", artist:"Mahmoud Ahmed", yt:"6UbITQT4ZFE", dur:"", genre:"90s", group:"Ethiopian", hue:40},
  {id:"e20", title:"Tezeta", artist:"Mahmoud Ahmed", yt:"AfYo9g7m1vI", dur:"", genre:"90s", group:"Ethiopian", hue:280},
  {id:"e21", title:"Metche New", artist:"Mahmoud Ahmed", yt:"LuZUOmS5nzA", dur:"", genre:"90s", group:"Ethiopian", hue:120},
  {id:"e22", title:"Yegelle Tezeta", artist:"Mulatu Astatke", yt:"htiGwwjA4hY", dur:"", genre:"90s", group:"Ethiopian", hue:200},
  {id:"e23", title:"Sebebu (90s)", artist:"Aster Aweke", yt:"2l5yHfmOvRk", dur:"", genre:"90s", group:"Ethiopian", hue:330},
  {id:"e24", title:"Kabu (90s)", artist:"Aster Aweke", yt:"w575kDhPBGw", dur:"", genre:"90s", group:"Ethiopian", hue:90}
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
  else if(song.type === "synth") img = "data:image/webp;base64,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";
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
async function requestPersistentStorage(){
  try{ if(navigator.storage && navigator.storage.persist) await navigator.storage.persist(); }catch(e){}
}
async function loadStorageSongs(){
  try{
    const rows = (await idbAll()).sort((a,b)=>(a.savedAt||0)-(b.savedAt||0));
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
    + (isCurrent ? '<div class="now-mark">▶ NOW PLAYING</div>' : "")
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
  const chips = ["All","Ethiopian","90s","International","Pop"];
  $("#screen-home").innerHTML =
    '<div class="n-top"><span class="n-brand">YO VIBES</span><span class="spacer"></span>'
    + '<button class="icon-btn" data-nav="search" aria-label="Search">'+ICONS.search+'</button>'
    + '<button data-nav="profile" aria-label="Profile">'+avatarHTML(36)+'</button></div>'
    + '<h1 class="n-title">Good<br>Music Today<span class="n-dot">.</span></h1>'
    + '<div class="n-chips">' + chips.map(c=>'<button class="n-chip'+(state.homeFilter===c?" on":"")+'" data-filter="'+c+'">'+c+'</button>').join("") + '</div>'
    + '<div class="n-hero"><div><h2>Feel<br>the Music<span class="n-dot">.</span></h2><p>Music for a<br>better you</p><span class="version-pill">GitHub Pages · v5.7</span></div>'
    + '<div class="vibe-bars" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>'
    + '<button class="n-play" data-action="explore" aria-label="Play">'+ICONS.play+'</button></div>'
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
    body = '<div class="section-head"><h2>Folders</h2></div>'
      + '<button class="menu-row folder-row" data-filter="90s"><img class="folder-cover" src="data:image/webp;base64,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" alt=""> Ethiopian 90s <span class="chev">'+CATALOG.filter(s=>s.genre==="90s").length+' songs &rsaquo;</span></button>'
      + '<button class="menu-row folder-row" data-filter="Ethiopian"><img class="folder-cover" src="data:image/webp;base64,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" alt=""> Ethiopian <span class="chev">'+CATALOG.filter(s=>s.group==="Ethiopian").length+' songs &rsaquo;</span></button>'
      + '<button class="menu-row folder-row" data-filter="International"><img class="folder-cover" src="data:image/webp;base64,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" alt=""> International <span class="chev">'+CATALOG.filter(s=>s.group==="International").length+' songs &rsaquo;</span></button>'
      + '<div class="section-head"><h2>My Playlists</h2><span class="see-all">See All &gt;</span></div>'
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
    + '<button class="menu-row" data-nav="audio">🎧 Audio Quality <span class="chev">&rsaquo;</span></button>'
    + '<button class="menu-row" data-action="install-app">📲 Install App <span class="chev">&rsaquo;</span></button>'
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
function profileName(){ return load("yv_name", "Yonatan") || "Yonatan"; }
function renderProfile(){
  const photo = load("yv_photo", null);
  $("#screen-profile").innerHTML =
    '<div class="back-row"><button class="icon-btn" data-nav="home" aria-label="Back to Home">'+ICONS.back+'</button><h2>Profile</h2><span class="spacer"></span><span class="profile-brand">Yo Vibes<br><small>by Yonatan</small></span></div>'
    + '<div class="profile-head"><button class="profile-avatar-wrap" data-action="change-photo" aria-label="Change photo">'
    + '<span class="profile-avatar">' + (photo ? '<img src="'+photo+'" alt="Yonatan">' : "Y") + '</span>'
    + '<span class="camera-badge">'+ICONS.camera+'</span></button>'
    + '<button class="pill ghost" data-action="edit-name" style="margin-top:10px">✏️ Edit name</button>'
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
    + '<button class="menu-row" data-nav="audio">🎧 Audio Quality <span class="chev">&rsaquo;</span></button>'
    + '<button class="menu-row" data-nav="settings">⚙️ Settings <span class="chev">&rsaquo;</span></button>'
    + '<button class="menu-row" data-action="install-app">📲 Install App <span class="chev">&rsaquo;</span></button>'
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
function renderAudio(){
  const song = state.current;
  const conn = navigator.connection || {};
  let buffered = 0;
  try{ if(audioEl.buffered.length) buffered = Math.max(0, audioEl.buffered.end(audioEl.buffered.length-1) - audioEl.currentTime); }catch(e){}
  const source = !song ? "No song playing"
    : song.type === "storage" ? "From Storage · Offline file"
    : song.type === "synth" ? "Offline Original · WAV"
    : song.type === "mp3" ? "MP3 link"
    : song.type === "telegram" ? "Telegram"
    : song.type === "spotify" ? "Spotify"
    : "YouTube · Full song";
  const fidelity = !song ? "—" : song.type === "storage" || song.type === "synth" ? "98" : song.yt ? "92" : "88";
  const health = !song ? "Idle" : state.playing ? "Playing · Smooth" : "Paused";
  const latency = conn.rtt ? conn.rtt + " ms" : (song && (song.type==="storage"||song.type==="synth") ? "0 ms · Offline" : "—");
  const rows = [
    ["Source", source],
    ["Now Playing", song ? song.title + " · " + song.artist : "—"],
    ["Fidelity Score", fidelity + (fidelity==="—"?"":" / 100")],
    ["DSP", song && (song.type==="storage"||song.type==="synth") ? "Direct · No resample" : "Web Audio · Optimized"],
    ["Stream Health", health],
    ["Buffer Ahead", buffered ? buffered.toFixed(1) + " s" : (song && song.yt ? "YouTube managed" : "—")],
    ["Latency", latency],
    ["Network", conn.effectiveType ? conn.effectiveType.toUpperCase() : (navigator.onLine ? "Online" : "Offline")],
    ["Output", "Phone speaker / Headphones"]
  ];
  $("#screen-audio").innerHTML =
    '<div class="back-row"><button class="icon-btn" data-nav="profile" aria-label="Back">'+ICONS.back+'</button><h2>Audio Quality</h2></div>'
    + '<div class="audio-hero"><div class="audio-score">'+fidelity+'</div><p>Fidelity Score</p><span>'+esc(source)+'</span></div>'
    + rows.map(r=>'<div class="audio-row"><span>'+r[0]+'</span><b>'+esc(r[1])+'</b></div>').join("")
    + '<button class="pill" data-nav="audio" style="margin-top:16px">Refresh</button>'
    + '<p class="hint">Offline files play direct with no network latency. YouTube quality depends on your connection.</p>';
}

function renderSettings(){
  $("#screen-settings").innerHTML =
    '<div class="back-row"><button class="back-btn" data-nav="profile">&lsaquo;</button><h2>⚙️ Settings</h2></div>'
    + '<div class="menu-card">'
    + '<div class="theme-row"><span>Theme</span><div class="theme-toggle">'
    + '<button class="'+(state.theme==="dark"?"selected":"")+'" data-action="theme-dark">🌙 Dark</button>'
    + '<button class="'+(state.theme==="light"?"selected":"")+'" data-action="theme-light">☀️ White</button>'
    + '</div></div>'
    + '<button class="menu-row" data-action="edit-name">✏️ Edit name <span class="chev">&rsaquo;</span></button>'
    + '<button class="menu-row" data-action="change-photo">🖼️ Change photo <span class="chev">&rsaquo;</span></button>'
    + '<button class="menu-row" data-action="bass-boost">🔊 Bass Boost '+(bassOn?"ON ✓":"OFF")+' <span class="chev">&rsaquo;</span></button>'
    + '<button class="menu-row" data-nav="audio">🎧 Audio Quality <span class="chev">&rsaquo;</span></button>'
    + '<button class="menu-row" data-action="install-app">📲 Install App <span class="chev">&rsaquo;</span></button>'
    + '<button class="menu-row" data-nav="storage">📁 From Storage <span class="chev">&rsaquo;</span></button>'
    + '<button class="menu-row" data-nav="add">🔗 Add by Link <span class="chev">&rsaquo;</span></button>'
    + '</div>'
    + '<p class="hint">Yo Vibes · by Yonatan<br>Version v5.7 · Your songs and photo stay on this phone.</p>';
}

function renderAll(){
  renderHome(); renderSearch(); renderLibrary(); renderProfile(); renderAdd(); renderStorage(); renderAudio(); renderSettings();
  renderMini(); if(state.playerOpen) renderPlayer();
}
function showScreen(name){
  state.screen = name;
  $$(".screen").forEach(el=>el.classList.toggle("active", el.id === "screen-"+name));
  $$("#tabBar .tab").forEach(t=>t.classList.toggle("active",
    t.dataset.nav === name || (["add","storage","audio","settings"].includes(name) && t.dataset.nav === "profile")));
  window.scrollTo(0,0);
}

/* ---------- Playback ---------- */
const audioEl = $("#audioEl");
let bassOn = load("yv_bass", false), bassCtx = null, bassFilter = null, bassGain = null;
function applyBass(){
  try{
    if(!bassCtx){
      const AC = window.AudioContext || window.webkitAudioContext;
      if(!AC) return;
      bassCtx = new AC();
      const src = bassCtx.createMediaElementSource(audioEl);
      bassFilter = bassCtx.createBiquadFilter();
      bassFilter.type = "lowshelf"; bassFilter.frequency.value = 200;
      bassGain = bassCtx.createGain();
      src.connect(bassFilter); bassFilter.connect(bassGain); bassGain.connect(bassCtx.destination);
    }
    if(bassCtx.state === "suspended") bassCtx.resume();
    bassFilter.gain.value = bassOn ? 12 : 0;
    bassGain.gain.value = bassOn ? 1.25 : 1;
  }catch(e){}
}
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
    playerVars:{playsinline:1, rel:0, modestbranding:1, mute:0},
    events:{
      onReady:()=>{ ytReady = true; try{ ytPlayer.unMute(); ytPlayer.setVolume(100); }catch(e){} if(ytPendingId){ const id=ytPendingId; ytPendingId=null; ytPlayer.loadVideoById(id); } },
      onStateChange:(e)=>{
        if(e.data === YT.PlayerState.PLAYING){ state.playing = true; try{ ytPlayer.unMute(); ytPlayer.setVolume(100); }catch(err){} syncPlayUI(); }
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
function playAudioSrc(src){
  try{
    audioEl.muted = false; audioEl.volume = 1;
    audioEl.pause();
    audioEl.src = src;
    audioEl.load();
    const p = audioEl.play();
    if(p && p.catch) p.catch(()=>{
      const retry = ()=>{ audioEl.removeEventListener("canplay", retry); audioEl.play().catch(()=>toast("Tap play to start this song.")); };
      audioEl.addEventListener("canplay", retry);
    });
  }catch(e){ toast("Tap play to start this song."); }
}
async function renderSynth(song){
  if(synthCache[song.id]) return synthCache[song.id];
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
  return synthCache[song.id];
}
let synthWarmed = false;
function prewarmSynth(){
  if(synthWarmed) return; synthWarmed = true;
  OFFLINE_TRACKS.forEach(s=>{ renderSynth(s).catch(()=>{}); });
}
document.addEventListener("pointerdown", prewarmSynth, {once:true});
async function startSynth(song){
  stopSynthTimer();
  const src = synthCache[song.id] || await renderSynth(song);
  if(!state.current || state.current.id !== song.id) return;
  audioEl.loop = true;
  playAudioSrc(src);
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
    state.queue = song.type === "storage" ? state.storageSongs.slice()
      : song.type === "synth" ? OFFLINE_TRACKS.slice()
      : CATALOG.slice();
    if(!state.queue.length) state.queue = [song];
    state.queueIndex = state.queue.findIndex(s=>s.id===song.id);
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
    playAudioSrc(song.type === "storage" ? URL.createObjectURL(new Blob([song.blob], {type:(song.blob && song.blob.type) || mimeFor(song.title + ".mp3")})) : song.url);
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
    if(ytReady && ytPlayer.loadVideoById){
      ytPlayer.loadVideoById(vid);
      [300, 1000, 2000].forEach(ms=>setTimeout(()=>{
        if(state.current && state.current.id === song.id && ytPlayer){
          try{ ytPlayer.unMute(); ytPlayer.setVolume(100); if(ytPlayer.playVideo) ytPlayer.playVideo(); }catch(e){}
        }
      }, ms));
    }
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
audioEl.addEventListener("play", ()=>{ state.playing = true; if(bassOn) applyBass(); syncPlayUI(); });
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
function syncPlayUI(){ document.body.classList.toggle('is-playing', !!state.playing); renderMini(); if(state.playerOpen) renderPlayer(); renderHome(); renderLibrary(); }
function renderMini(){ document.body.classList.toggle('is-playing', !!state.playing);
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
    +  '<div class="player-cover-wrap'+(song.yt?" yt-cover":"")+'"><div class="player-cover" id="playerCover" style="'+(song.yt?"background:#000":coverStyle(song))+'">'
    + ((song.art || song.type === "synth")
        ? '<img class="cover-img" src="'+esc(song.art || (song.yt ? "https://img.youtube.com/vi/"+song.yt+"/hqdefault.jpg" : "data:image/webp;base64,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"))+'" alt="" onerror="this.remove()">'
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
        try{ await idbPut({id:"s"+Date.now()+"-"+count+"-"+Math.random().toString(36).slice(2,7), title:title, blob:s.blob, art:await extractArtwork(s.blob), savedAt:Date.now()+count}); count++; }catch(e){}
      }
      if(!songs.length) toast("No music found in that zip.");
      continue;
    }
    if(!/\.(mp3|m4a|aac|ogg|wav|mp4)$/i.test(file.name) && !/^(audio|video)\//.test(file.type || "")){
      toast(file.name+" is not a music file."); continue;
    }
    const title = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g," ");
    const rec = {id:"s"+Date.now()+"-"+count+"-"+Math.random().toString(36).slice(2,7), title:title, blob:file, art:await extractArtwork(file), savedAt:Date.now()+count};
    try{ await idbPut(rec); count++; }catch(e){}
  }
  await requestPersistentStorage();
  await loadStorageSongs(); renderAll();
  toast(count ? count+" song"+(count>1?"s":"")+" saved ✓ stays offline" : "Could not save those files.");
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
  if(filter){ state.homeFilter = filter.dataset.filter; showScreen("home"); renderHome(); return; }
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
    else if(a === "install-app"){
      if(window.__installPrompt){ window.__installPrompt.prompt(); }
      else if(/iphone|ipad/i.test(navigator.userAgent)) alert("iPhone: tap Share, then Add to Home Screen.");
      else alert("Android: tap browser menu (⋮), then Install app / Add to Home screen.");
    }
    else if(a === "bass-boost"){ bassOn = !bassOn; save("yv_bass", bassOn); applyBass(); toast(bassOn ? "Bass Boost ON 🔊" : "Bass Boost OFF"); renderSettings(); }
    else if(a === "edit-name"){
      const name = prompt("Your name", profileName());
      if(name && name.trim()){ save("yv_name", name.trim().slice(0,30)); renderAll(); toast("Name saved ✓"); }
    }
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
  applyTheme(); requestPersistentStorage();
  renderAll();
  showScreen("home");
  updateOnline();
  loadYouTubeAPI();
  if("serviceWorker" in navigator){
    navigator.serviceWorker.register("sw.js").catch(()=>{});
  }
})();

window.addEventListener("beforeinstallprompt", e=>{ e.preventDefault(); window.__installPrompt=e; });
window.addEventListener("appinstalled", ()=>{ window.__installPrompt=null; toast("Yo Vibes installed ✓"); });
