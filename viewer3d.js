let threeDepsPromise = null;

async function loadThreeDeps() {
  if (!threeDepsPromise) {
    threeDepsPromise = Promise.all([
      import("three"),
      import("three/addons/controls/OrbitControls.js"),
      import("three/addons/loaders/GLTFLoader.js"),
      import("three/addons/environments/RoomEnvironment.js"),
    ]).then(([THREE, orbitMod, gltfMod, envMod]) => ({
      THREE,
      OrbitControls: orbitMod.OrbitControls,
      GLTFLoader: gltfMod.GLTFLoader,
      RoomEnvironment: envMod.RoomEnvironment,
    }));
  }
  return threeDepsPromise;
}

function disposeHierarchy(rootObj) {
  if (!rootObj) return;
  rootObj.traverse((node) => {
    if (node.geometry) {
      node.geometry.dispose();
    }
    if (node.material) {
      const mats = Array.isArray(node.material) ? node.material : [node.material];
      mats.forEach((mat) => {
        if (!mat) return;
        const texKeys = [
          "map",
          "normalMap",
          "roughnessMap",
          "metalnessMap",
          "aoMap",
          "emissiveMap",
          "alphaMap",
          "bumpMap",
          "lightMap",
        ];
        texKeys.forEach((key) => {
          if (mat[key] && typeof mat[key].dispose === "function") {
            mat[key].dispose();
          }
        });
        mat.dispose();
      });
    }
  });
}

export class StudioViewer3D {
  constructor(container, options = {}) {
    this.container = container;
    this.options = options;
    this.canvas = null;
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.controls = null;
    this.loader = null;
    this.envRenderTarget = null;
    this.gridHelper = null;
    this.currentRoot = null;
    this.currentPreset = null;
    this.resizeObserver = null;
    this.three = null;

    this.isInitialized = false;
    this.isDisposed = false;
    this.isPaused = false;
    this.isAutoRotate = true;
    this.isWireframe = false;
    this.needsRender = true;
    this.loadToken = 0;

    this.prefersReducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (this.prefersReducedMotion) {
      this.isAutoRotate = false;
    }
  }

  async init() {
    if (this.isInitialized || this.isDisposed) return;

    if (window.location.protocol === "file:") {
      throw new Error("FILE_PROTOCOL");
    }

    const { THREE, OrbitControls, GLTFLoader, RoomEnvironment } =
      await loadThreeDeps();
    if (this.isDisposed) return;

    this.three = THREE;
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    const width = Math.max(this.container.clientWidth, 300);
    const height = Math.max(this.container.clientHeight, 260);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(width, height, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;

    const canvas = renderer.domElement;
    canvas.className = "viewer3d-canvas";
    canvas.setAttribute("aria-label", "Viewport 3D interaktif — geser untuk memutar model");
    this.container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x181a1e);

    /* Procedural studio IBL lighting without external HDR downloads */
    const pmrem = new THREE.PMREMGenerator(renderer);
    this.envRenderTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = this.envRenderTarget.texture;
    pmrem.dispose();

    /* Three-point balanced lighting (<= 3 active lights) */
    const hemiLight = new THREE.HemisphereLight(0xf6f6f0, 0x2a2c32, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 1.35);
    keyLight.position.set(18, 28, 20);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xcfe0ff, 0.55);
    rimLight.position.set(-16, 12, -18);
    scene.add(rimLight);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.05, 600);
    camera.position.set(5, 3, 5);

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = true;
    controls.screenSpacePanning = true;
    controls.rotateSpeed = 0.82;
    controls.zoomSpeed = 0.95;
    controls.panSpeed = 0.8;
    controls.autoRotate = this.isAutoRotate;
    controls.autoRotateSpeed = 1.1;

    controls.addEventListener("change", () => {
      this.needsRender = true;
    });

    controls.addEventListener("start", () => {
      this.needsRender = true;
      if (this.options.onInteract) this.options.onInteract();
    });

    canvas.addEventListener(
      "webglcontextlost",
      (event) => {
        event.preventDefault();
        this.isPaused = true;
      },
      false
    );
    canvas.addEventListener(
      "webglcontextrestored",
      () => {
        this.isPaused = false;
        this.needsRender = true;
      },
      false
    );

    this.renderer = renderer;
    this.canvas = canvas;
    this.scene = scene;
    this.camera = camera;
    this.controls = controls;
    this.loader = new GLTFLoader();

    this.resizeRaf = null;
    this.resizeObserver = new ResizeObserver(() => {
      if (this.resizeRaf) cancelAnimationFrame(this.resizeRaf);
      this.resizeRaf = requestAnimationFrame(() => {
        this.resizeRaf = null;
        this.handleResize();
      });
    });
    this.resizeObserver.observe(this.container);

    this.isInitialized = true;
    this.renderer.setAnimationLoop(() => this.tick());
  }

  handleResize() {
    if (!this.renderer || !this.camera || !this.container) return;
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    if (width <= 0 || height <= 0) return;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height, false);
    this.needsRender = true;
  }

  tick() {
    if (this.isDisposed || this.isPaused || !this.renderer || !this.scene || !this.camera) {
      return;
    }
    const updated = this.controls ? this.controls.update() : false;
    if (updated || this.isAutoRotate || this.needsRender) {
      this.renderer.render(this.scene, this.camera);
      this.needsRender = false;
    }
  }

  setPaused(paused) {
    this.isPaused = paused;
    if (!paused) this.needsRender = true;
  }

  setAutoRotate(enabled) {
    this.isAutoRotate = Boolean(enabled);
    if (this.controls) {
      this.controls.autoRotate = this.isAutoRotate;
    }
    this.needsRender = true;
  }

  setWireframe(enabled) {
    this.isWireframe = Boolean(enabled);
    if (this.currentRoot) {
      this.currentRoot.traverse((node) => {
        if (node.isMesh && node.material) {
          const mats = Array.isArray(node.material) ? node.material : [node.material];
          mats.forEach((m) => {
            if ("wireframe" in m) {
              m.wireframe = this.isWireframe;
            }
          });
        }
      });
    }
    this.needsRender = true;
  }

  clearCurrentModel() {
    if (this.currentRoot && this.scene) {
      this.scene.remove(this.currentRoot);
      disposeHierarchy(this.currentRoot);
      this.currentRoot = null;
    }
    if (this.gridHelper && this.scene) {
      this.scene.remove(this.gridHelper);
      this.gridHelper.geometry?.dispose();
      if (Array.isArray(this.gridHelper.material)) {
        this.gridHelper.material.forEach((m) => m.dispose());
      } else {
        this.gridHelper.material?.dispose();
      }
      this.gridHelper = null;
    }
  }

  applyCameraPreset(preset, size, center) {
    if (!this.camera || !this.controls || !this.three) return;
    const THREE = this.three;
    const maxDim = Math.max(size.x, size.y, size.z, 0.5);

    this.camera.fov = preset.fov || 42;

    let pos;
    let target;
    if (Array.isArray(preset.pos) && Array.isArray(preset.target)) {
      pos = new THREE.Vector3(...preset.pos);
      target = new THREE.Vector3(...preset.target);
    } else {
      const fovRad = THREE.MathUtils.degToRad(this.camera.fov);
      const fitDist = (maxDim / (2 * Math.tan(fovRad / 2))) * (preset.distFactor || 1.28);
      const az = THREE.MathUtils.degToRad(preset.azimuth ?? 36);
      const el = THREE.MathUtils.degToRad(preset.elevation ?? 22);

      target = new THREE.Vector3(
        center.x + (preset.targetOffset?.[0] || 0) * size.x,
        center.y + (preset.targetOffset?.[1] || 0) * size.y,
        center.z + (preset.targetOffset?.[2] || 0) * size.z
      );

      pos = new THREE.Vector3(
        target.x + fitDist * Math.cos(el) * Math.sin(az),
        target.y + fitDist * Math.sin(el),
        target.z + fitDist * Math.cos(el) * Math.cos(az)
      );
    }

    this.camera.near = preset.interior ? 0.1 : Math.max(maxDim * 0.004, 0.02);
    this.camera.far = Math.max(maxDim * 22, 140);
    this.camera.updateProjectionMatrix();

    this.camera.position.copy(pos);
    this.controls.target.copy(target);
    this.controls.minDistance = preset.minDistance ?? maxDim * (preset.minDistFactor || 0.28);
    this.controls.maxDistance = preset.maxDistance ?? maxDim * (preset.maxDistFactor || 3.8);
    this.controls.maxPolarAngle = preset.interior ? Math.PI * 0.68 : Math.PI * 0.495;
    this.controls.minPolarAngle = preset.interior ? Math.PI * 0.28 : 0.08;
    this.controls.update();

    this.currentPreset = { pos: pos.clone(), target: target.clone() };
    this.needsRender = true;
  }

  resetCamera() {
    if (!this.currentPreset || !this.camera || !this.controls) return;
    this.camera.position.copy(this.currentPreset.pos);
    this.controls.target.copy(this.currentPreset.target);
    this.controls.update();
    this.needsRender = true;
  }

  async loadModel(modelSpec, onProgress) {
    const token = ++this.loadToken;
    await this.init();
    if (this.isDisposed || token !== this.loadToken) return;

    const THREE = this.three;

    const gltf = await new Promise((resolve, reject) => {
      this.loader.load(
        modelSpec.glb,
        (data) => resolve(data),
        (xhr) => {
          if (token !== this.loadToken || !onProgress) return;
          if (xhr.lengthComputable && xhr.total > 0) {
            onProgress(Math.min(100, Math.round((xhr.loaded / xhr.total) * 100)));
          }
        },
        (err) => reject(err)
      );
    });

    if (this.isDisposed || token !== this.loadToken) {
      disposeHierarchy(gltf.scene);
      return;
    }

    this.clearCurrentModel();

    const root = gltf.scene;
    const isInterior = Boolean(modelSpec.interior);

    root.traverse((node) => {
      if (node.isMesh) {
        node.frustumCulled = true;
        const mats = Array.isArray(node.material) ? node.material : [node.material];
        mats.forEach((mat) => {
          if (!mat) return;
          if ("wireframe" in mat) mat.wireframe = this.isWireframe;
          if (isInterior) {
            mat.side = THREE.FrontSide;
          }
          if (mat.map && this.renderer) {
            mat.map.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());
          }
        });
      }
    });

    /* Measure and ground cleanly */
    const box = new THREE.Box3().setFromObject(root);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    root.position.set(-center.x, -box.min.y, -center.z);
    root.updateMatrixWorld(true);

    const groundedBox = new THREE.Box3().setFromObject(root);
    const groundedCenter = new THREE.Vector3();
    groundedBox.getCenter(groundedCenter);

    this.scene.add(root);
    this.currentRoot = root;

    /* Calibrated studio turntable grid for exterior/prop models */
    if (!isInterior) {
      const footprint = Math.max(size.x, size.z) * 1.65;
      const gridSize = Math.max(Math.ceil(footprint), 2);
      const grid = new THREE.GridHelper(gridSize, 16, 0x4b515c, 0x2c3038);
      grid.position.y = -0.005 * Math.max(size.y, 1);
      this.scene.add(grid);
      this.gridHelper = grid;
    }

    this.applyCameraPreset(modelSpec.camera || {}, size, groundedCenter);
    /* Synchronously paint first WebGL frame before caller hides poster (zero black flash) */
    if (this.renderer && this.scene && this.camera) {
      this.renderer.render(this.scene, this.camera);
    }
    this.needsRender = false;
  }

  dispose() {
    this.isDisposed = true;
    this.loadToken += 1;
    if (this.resizeRaf) {
      cancelAnimationFrame(this.resizeRaf);
      this.resizeRaf = null;
    }
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
    this.clearCurrentModel();
    if (this.controls) {
      this.controls.dispose();
      this.controls = null;
    }
    if (this.envRenderTarget) {
      this.envRenderTarget.dispose();
      this.envRenderTarget = null;
    }
    if (this.renderer) {
      this.renderer.setAnimationLoop(null);
      this.renderer.dispose();
      this.renderer = null;
    }
    if (this.canvas && this.canvas.parentNode) {
      this.canvas.parentNode.removeChild(this.canvas);
    }
    this.canvas = null;
    this.scene = null;
    this.camera = null;
    this.isInitialized = false;
  }
}
