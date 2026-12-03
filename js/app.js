(async () => {
    let THREE, OrbitControls, CSS2DRenderer, CSS2DObject, mergeGeometries;
    try {
        THREE = await import('three');
        ({ OrbitControls } = await import('three/addons/controls/OrbitControls.js'));
        ({ CSS2DRenderer, CSS2DObject } = await import('three/addons/renderers/CSS2DRenderer.js'));
        ({ mergeGeometries } = await import('three/addons/utils/BufferGeometryUtils.js'));
    } catch (err) {
        document.getElementById('hint').innerHTML = location.protocol ==='file:'
            ? "Couldn't load the 3D library. Opened from disk, it comes from the internet: Check your connection and reload."
            : "Couldn't load the 3D library. Reload the page to try again."
        console.error(err);
        return;
    }

const $ = id => document.getElementById(id);

const state = { rooms: [] };
let placing = null;
const viewportEl= $('viewport');
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
viewportEl.prepend(renderer.domElement);
const labelRenderer = new CSS2DRenderer();
labelRenderer.domElement.className = 'labels';
viewportEl.insertBefore(labelRenderer.domElement, $('toolbar'));

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0c1016);
const camera = new THREE.PerspectiveCamera(45, 1, 1, 12000);
camera.position.set(300, 260, 300);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.12;
controls.screenSpacePanning = true;
controls.maxDistance = 6000;

scene.add(new THREE.HemisphereLight(0xdce6ff, 0x2a2622, 1.35));
const sun = new THREE.DirectionalLight(0xfff4e0, 1.9);
sun.position.set(300, 500, 200);
const fill = new THREE.DirectionalLight(0xbfd4ff, 0.45);
fill.position.set(-300, 200, -250);
scene.add(sun, fill);

const grid = new THREE.GridHelper(2048, 128, 0x2c3a4c, 0x18202b);
scene.add(grid);

const roomGroup = new THREE.Group(), doorGroup = new THREE.Group(), clashGroup = new THREE.Group(),
  ghostGroup = new THREE.Group(), floorLblGroup = new THREE.Group();
scene.add(roomGroup, doorGroup, clashGroup, ghostGroup, floorLblGroup);

function resize() {
  const r = viewportEl.getBoundingClientRect();
  renderer.setSize(r.width, r.height);
  labelRenderer.setSize(r.width, r.height);
  camera.aspect = r.width / Math.max(1, r.height);
  camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(viewportEl);

renderer.setAnimationLoop(() => {
  controls.update();            // needed because enableDamping = true
  renderer.render(scene, camera);
});

const count = type => state.rooms.filter(r => r.type === type).length;
const has = type => count(type) > 0;
const nameOf = type => ROOM_BY_ID[type]?.name ?? type;
const hex = c => '#' + c.toString(16).padStart(6, '0');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const signed = n => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);
const chip = (n, what) => `<span class="${n > 0 ? 'pos' : n < 0 ? 'neg' : ''}">${signed(n)}${what ? ' ' + what : ''}</span>`;
const floorName = f => f === 0 ? 'Floor 0' : (f > 0 ? 'Floor +' + f : 'Floor ' + f);
const m = v => (Math.round(v * 10) / 10) + ' m';
const sizeCache = new Map();
function defSize(def) {
  if (!sizeCache.has(def.id)) {
    const vis = def.bounds.filter(b => !b.hidden);
    const x1 = Math.min(...vis.map(b => b.x1)), x2 = Math.max(...vis.map(b => b.x2));
    const z1 = Math.min(...vis.map(b => b.z1)), z2 = Math.max(...vis.map(b => b.z2));
    const y1 = Math.min(...vis.map(b => b.y1)), y2 = Math.max(...vis.map(b => b.y2));
    sizeCache.set(def.id, { w: x2 - x1, d: z2 - z1, h: y2 - y1, below: -y1, above: y2 });
  }
  return sizeCache.get(def.id);
}

const listEl = $('list'), searchEl = $('search');

function renderCatalog() {
  const q = searchEl.value.trim().toLowerCase();
  let html = '';
  for (const [cat, info] of Object.entries(CATS)) {
    const items = ROOMS.filter(r => r.cat === cat && (!q || r.name.toLowerCase().includes(q) || info.label.toLowerCase().includes(q)));
    if (!items.length) continue;
    html += `<div class="cat"><span class="swatch" style="background:${hex(info.color)}"></span>${info.label}<span class="c">${items.length}</span></div>`;
    for (const d of items) {
      const full = d.max && count(d.id) >= d.max;
      const s = defSize(d);
      html += `<button class="item${placing?.type === d.id ? ' active' : ''}" data-type="${d.id}"${full ? ` disabled title="Already built (max ${d.max})"` : ''}>
        <div class="n">${esc(d.name)}</div>
        <div class="m">${chip(d.cap, 'cap')} · ${chip(d.energy, 'nrg')} · ${Math.round(s.w)}×${Math.round(s.d)} m · ${d.doors.length} door${d.doors.length > 1 ? 's' : ''}</div>
      </button>`;
    }
  }
  listEl.innerHTML = html || '<div class="sub" style="padding:14px">No rooms match.</div>';
}

listEl.addEventListener('click', e => {
  const b = e.target.closest('.item');
  if (!b || b.disabled) return;
  //   if (placing?.type === b.dataset.type) stopPlacing(); else startPlacing(b.dataset.type);
  //   if (narrow.matches) showPanel(null);   // narrow and showPanel arrive in chapter 12
  console.log('picked', b.dataset.type);
});
searchEl.addEventListener('input', renderCatalog);

renderCatalog();

})();