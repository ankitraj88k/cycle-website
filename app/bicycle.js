import * as THREE from 'three';

export function mountBicycle(host, reset) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.65));
  host.append(renderer.domElement);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(33, 1, .1, 75);
  const model = new THREE.Group();
  scene.add(model);

  const lime = new THREE.MeshStandardMaterial({ color: '#c6f135', roughness: .32, metalness: .35 });
  const black = new THREE.MeshStandardMaterial({ color: '#181b20', roughness: .79 });
  const alloy = new THREE.MeshStandardMaterial({ color: '#718093', roughness: .35, metalness: .65 });
  const spoke = new THREE.MeshStandardMaterial({ color: '#59616c', roughness: .46, metalness: .55 });

  function add(geometry, material, position, group = model) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...position);
    group.add(mesh);
    return mesh;
  }
  function tube(start, end, radius, material, group = model) {
    const a = new THREE.Vector3(...start);
    const b = new THREE.Vector3(...end);
    const mesh = add(new THREE.CylinderGeometry(radius, radius, a.distanceTo(b), 10), material, a.clone().lerp(b, .5).toArray(), group);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.sub(a).normalize());
  }

  for (const x of [-1.14, 1.14]) {
    const wheel = new THREE.Group();
    wheel.position.set(x, -.38, 0);
    model.add(wheel);
    add(new THREE.TorusGeometry(.67, .052, 12, 72), black, [0, 0, 0], wheel);
    add(new THREE.TorusGeometry(.616, .023, 10, 72), alloy, [0, 0, 0], wheel);
    tube([0, 0, -.1], [0, 0, .1], .048, alloy, wheel);
    for (let i = 0; i < 20; i++) {
      const angle = i * Math.PI / 10;
      tube([0, 0, i % 2 ? .06 : -.06], [.608 * Math.cos(angle), .608 * Math.sin(angle), 0], .007, spoke, wheel);
    }
  }
  const rear = [-1.14, -.38, 0];
  const crank = [-.35, -.32, 0];
  const seat = [-.57, .51, 0];
  const head = [.72, .49, 0];
  const headTop = [.64, .74, 0];
  tube(crank, seat, .06, lime);
  tube(seat, headTop, .064, lime);
  tube(crank, head, .078, lime);
  tube(head, headTop, .081, lime);
  for (const z of [-.083, .083]) {
    tube([rear[0], rear[1], z], [crank[0], crank[1], z], .034, lime);
    tube([rear[0], rear[1], z], [seat[0], seat[1], z * .55], .03, lime);
    tube([1.14, -.38, z], [head[0], head[1], z], .043, alloy);
  }
  tube(seat, [-.64, .78, 0], .032, alloy);
  add(new THREE.SphereGeometry(.17, 16, 10), black, [-.66, .81, 0]).scale.set(1.3, .23, .55);
  tube(headTop, [.6, .92, 0], .04, alloy);
  tube([.6, .92, 0], [.76, .95, 0], .035, black);
  tube([.76, .95, -.29], [.76, .95, .29], .028, alloy);
  for (const z of [-1, 1]) tube([.76, .95, z * .19], [.76, .95, z * .35], .042, black);
  add(new THREE.TorusGeometry(.19, .024, 9, 48), alloy, [crank[0], crank[1], .105]);
  add(new THREE.TorusGeometry(.09, .02, 8, 30), alloy, [rear[0], rear[1], .105]);
  tube([-.35, -.13, .105], [-1.14, -.29, .105], .013, alloy);
  tube([-.35, -.51, .105], [-1.14, -.47, .105], .013, alloy);
  tube([-.35, -.32, .15], [-.23, -.52, .15], .027, alloy);
  tube([-.23, -.52, .13], [-.23, -.52, .3], .054, black);

  scene.add(new THREE.HemisphereLight('#e8f3ff', '#374547', 2.25));
  const key = new THREE.DirectionalLight('#f2f9ff', 3.7);
  key.position.set(3, 5, 4);
  scene.add(key);
  const rim = new THREE.DirectionalLight('#c6f135', 1.7);
  rim.position.set(-5, 1, -4);
  scene.add(rim);

  let angle = -.38;
  let dragX = null;
  function draw() {
    model.rotation.y = angle;
    renderer.render(scene, camera);
  }
  function resize() {
    const width = Math.max(host.clientWidth, 1);
    const height = Math.max(host.clientHeight, 1);
    camera.aspect = width / height;
    camera.position.set(0, .72, Math.max(5.5, 6.75 / camera.aspect));
    camera.lookAt(0, -.03, 0);
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
    draw();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  function down(event) {
    dragX = event.clientX;
    host.setPointerCapture(event.pointerId);
  }
  function move(event) {
    if (dragX === null) return;
    angle += (event.clientX - dragX) * .012;
    dragX = event.clientX;
    draw();
  }
  function up() { dragX = null; }
  function keydown(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    angle += event.key === 'ArrowLeft' ? -.18 : .18;
    draw();
  }
  const handlers = { pointerdown: down, pointermove: move, pointerup: up, pointercancel: up, lostpointercapture: up, keydown };
  Object.entries(handlers).forEach(([event, fn]) => host.addEventListener(event, fn));
  reset.current = () => { angle = -.38; draw(); };
  resize();

  return () => {
    reset.current = null;
    observer.disconnect();
    Object.entries(handlers).forEach(([event, fn]) => host.removeEventListener(event, fn));
    model.traverse(object => object.geometry?.dispose());
    [lime, black, alloy, spoke].forEach(material => material.dispose());
    renderer.dispose();
    renderer.domElement.remove();
  };
}
