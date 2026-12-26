const prefix="nefro-araclar-v", version="nefro-araclar-vrelease-edf365ed0ad52699a5af";
const shell=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable-512.png","fonts.css","ortak.css","ortak.js","atkinson-hyperlegible-mono-latin-400-normal.woff2","atkinson-hyperlegible-mono-latin-600-normal.woff2","atkinson-hyperlegible-mono-latin-ext-400-normal.woff2","atkinson-hyperlegible-mono-latin-ext-600-normal.woff2","atkinson-hyperlegible-next-latin-400-normal.woff2","atkinson-hyperlegible-next-latin-500-normal.woff2","atkinson-hyperlegible-next-latin-700-normal.woff2","atkinson-hyperlegible-next-latin-800-normal.woff2","atkinson-hyperlegible-next-latin-ext-400-normal.woff2","atkinson-hyperlegible-next-latin-ext-500-normal.woff2","atkinson-hyperlegible-next-latin-ext-700-normal.woff2","atkinson-hyperlegible-next-latin-ext-800-normal.woff2","icon.svg","apple-touch-icon.png","disaktar.js","hareket.js","hareket.css"];
const integrity={"apple-touch-icon.png":"sha256-J5G4ijlV+Ky/CzURdm/CQJvdDJ9UF4RGEmPR7De/KsI=","atkinson-hyperlegible-mono-latin-400-normal.woff2":"sha256-h7W5TBgCVyn8btTowlIhreN0bchyE5Q/pN5J8fDyZ4c=","atkinson-hyperlegible-mono-latin-600-normal.woff2":"sha256-pSwTlrPMG3x+UtyzntntKusbew/zVyvKB25EGqfZBvY=","atkinson-hyperlegible-mono-latin-ext-400-normal.woff2":"sha256-GWBgj/bxxsRQrbfGzk49BafgXd5hRJufiK4tFN5446E=","atkinson-hyperlegible-mono-latin-ext-600-normal.woff2":"sha256-MMK4mAA/X3XOI5QBNAiwz1sGZ8f/gmsoBo0DjPNnFnU=","atkinson-hyperlegible-next-latin-400-normal.woff2":"sha256-XLJApNmat+b8Ok1ObRHYl4n9/+nIaoOEAA1mLFMoP28=","atkinson-hyperlegible-next-latin-500-normal.woff2":"sha256-9SQ7gPvKvGdWpPZ6KEOlgSFuy4kBmniTNbhckk8FcC4=","atkinson-hyperlegible-next-latin-700-normal.woff2":"sha256-Db4H7XZ5QH252Q90fVyjvRsrt8y8vkHIJGz8bSx7w7w=","atkinson-hyperlegible-next-latin-800-normal.woff2":"sha256-N31sMtgM3Cwle0i04CpkN/8QGcd+ScFg7ejr1kU74GE=","atkinson-hyperlegible-next-latin-ext-400-normal.woff2":"sha256-D55EIYS1iZIROpsmwLhcOAQQpg5fjz3cA8VP6A+Bu+g=","atkinson-hyperlegible-next-latin-ext-500-normal.woff2":"sha256-Czpy50+RUSTHMEjTppcEY8nS8U04d8yx8s0NfjPgxdY=","atkinson-hyperlegible-next-latin-ext-700-normal.woff2":"sha256-rNXQdxZQzt2vor6xctx62kVYH3ZB2wOnD0oTZ3znmdE=","atkinson-hyperlegible-next-latin-ext-800-normal.woff2":"sha256-yI/xsMWki3zUgVeo70fA2KN169SqZuV0rWZVq90lN7w=","disaktar.js":"sha256-KJtmo5cmj8HcZ+DoHKzu0t3ylL1PbNRp9p/75iBnoTc=","fonts.css":"sha256-Tw4rK+y3M1NqlBQy/Ao/eukPCzvUBUUIGsn52r6VIOg=","hareket.css":"sha256-g+OnVRUpLAS5yWgjrZppnGW+gasQCVKIDJ7E3BbsqhA=","hareket.js":"sha256-4wiZFVVPXQ7UUjIo8bAxHIyjzTCIFnmXwFBYDwaYP3Y=","icon-192.png":"sha256-Ohj+UNQs4C4DL2XJI2L4LpDK3s/BIvoEiQoMD8qHjG4=","icon-512.png":"sha256-BU/vvOTxOmyw0aJMwhm62Ro44RLSge++om4e1ZNF/fo=","icon-maskable-512.png":"sha256-0IfGnJkK2WMPpQ3V/Wp641osJYuqSLYsGZJRlfoL9yU=","icon.svg":"sha256-fZy40z9Qvh+FUzNPMXk/xVEx8aVSVAZjC1SLUR8P0vU=","index.html":"sha256-ELc56nQ3wiYvGFSd9hgqC/L+wugdG5zYkTMXXslWbC8=","manifest.webmanifest":"sha256-hCTsl8cyDy5JJDER2kjQcDEJD8xK3R8qMulXXSSwMfI=","ortak.css":"sha256-y6xTittYDVtkwMsptMwxai7kKNmOmmLMnodrgi7DTNw=","ortak.js":"sha256-pV8i22HnsgPPktEt30C79SCnRRKZ3O3rLSc55ksNt+o="};
// Only this application's declared shell may enter its own cache.
const root = new URL('./', self.location.href);
const allowed = new Set(shell.filter(p=>p!=="./").map(p => new URL(p,root).href));
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(version).then(cache=>cache.addAll([...allowed].map(url=>new Request(url,{cache:'reload',redirect:'error',integrity:integrity[new URL(url).pathname.split('/').pop()]})))));
});
self.addEventListener('message',event=>{if(event.data==='skip')event.waitUntil(self.skipWaiting())});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const names=await caches.keys();
    await Promise.all(names.filter(n=>n.startsWith(prefix)&&n!==version).map(n=>caches.delete(n)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET')return;
  const url=new URL(req.url);
  url.search='';url.hash='';
  if(url.href===root.href)url.href=new URL('index.html',root).href;
  if(!allowed.has(url.href))return;
  const index=new URL('index.html',root).href;
  const nav=req.mode==='navigate'&&(url.href===root.href||url.href===index);
  event.respondWith((async()=>{
    const cache=await caches.open(version);
    // Serve HTML and its dependencies from one installed revision.
    if(nav)return (await cache.match(index))||fetch(req);
    return (await cache.match(url.href))||fetch(req);
  })());
});
