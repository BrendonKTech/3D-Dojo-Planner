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
})