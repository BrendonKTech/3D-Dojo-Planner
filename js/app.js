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

})();