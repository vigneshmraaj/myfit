const CACHE='my-fitness-journey-v5';
const FILES=[
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './assets/exercises/machine-chest-press.png',
  './assets/exercises/lat-pulldown.png',
  './assets/exercises/seated-cable-row.png',
  './assets/exercises/dumbbell-shoulder-press.png',
  './assets/exercises/dumbbell-bicep-curls.png',
  './assets/exercises/triceps-rope-pushdown.png',
  './assets/exercises/treadmill-cardio.png',
  './assets/exercises/leg-press.png',
  './assets/exercises/dumbbell-romanian-deadlift.png',
  './assets/exercises/seated-leg-curl.png',
  './assets/exercises/calf-raises.png',
  './assets/exercises/dead-bug.png',
  './assets/exercises/plank.png',
  './assets/exercises/stationary-bike-cardio.png',
  './assets/exercises/incline-dumbbell-chest-press.png',
  './assets/exercises/chest-supported-row.png',
  './assets/exercises/machine-shoulder-press.png',
  './assets/exercises/dumbbell-lateral-raises.png',
  './assets/exercises/face-pulls.png',
  './assets/exercises/hammer-curls.png',
  './assets/exercises/hip-thrust-machine.png',
  './assets/exercises/leg-extension.png',
  './assets/exercises/goblet-squat.png',
  './assets/exercises/pallof-press.png',
  './assets/exercises/elliptical-cardio.png'
];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',event=>{if(event.request.method==='GET')event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{const copy=response.clone();caches.open(CACHE).then(c=>c.put(event.request,copy));return response}).catch(()=>caches.match('./index.html'))))});
