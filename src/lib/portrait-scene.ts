import {
  BufferAttribute,
  LinearSRGBColorSpace,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Scene,
  TextureLoader,
  WebGLRenderer,
} from "three"

// Measured in the photo, in its own pixels
const SIZE = 720
const HORIZON = 318
const LENS = 624
const EYE_HEIGHT = 1.5
const FAR = 30
// Everything turns around this distance, just behind the person
const PIVOT = 3.4

const groundDepth = (y: number) => (EYE_HEIGHT * LENS) / Math.max(y - HORIZON, 1)

/** The About photo as a small stage. Each point sits as far away as it was when
    the photo was taken, so moving the camera shifts near things more. */
export async function createPortraitScene(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" })
  renderer.outputColorSpace = LinearSRGBColorSpace
  const loader = new TextureLoader()
  const textures = await Promise.all(
    ["back", "trees", "person"].map((name) => loader.loadAsync(`/images/about-3d/${name}.webp`)),
  ).catch((error) => {
    renderer.dispose()
    throw error
  })

  // Distance of each layer, by place in the photo
  const depths = [
    (_: number, y: number) => Math.min(groundDepth(y), FAR),
    (x: number) => groundDepth(x < 500 ? 434 : 390),
    () => groundDepth(712),
  ]
  const scene = new Scene()
  const layers = textures.map((texture, i) => {
    const geometry = new PlaneGeometry(1, 1, i ? 24 : 72, i ? 1 : 144)
    const places = geometry.attributes.uv as BufferAttribute
    const points = geometry.attributes.position as BufferAttribute
    for (let n = 0; n < points.count; n++) {
      const x = places.getX(n) * SIZE
      const y = (1 - places.getY(n)) * SIZE
      const depth = depths[i](x, y)
      points.setXYZ(n, ((x - SIZE / 2) * depth) / LENS, ((SIZE / 2 - y) * depth) / LENS, -depth)
    }
    const material = new MeshBasicMaterial({ map: texture, transparent: i > 0, depthTest: false, depthWrite: false })
    const mesh = new Mesh(geometry, material)
    mesh.renderOrder = i
    mesh.frustumCulled = false
    scene.add(mesh)
    return mesh
  })

  // A little narrower than the photo, to have some picture left at the sides
  const camera = new PerspectiveCamera((Math.atan(SIZE / 2 / LENS / 1.12) * 360) / Math.PI, 1, 0.1, 100)

  return {
    resize() {
      const size = Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2))
      renderer.setSize(size, size, false)
    },
    /** Both from -1 to 1 */
    draw(across: number, up: number) {
      camera.position.set(across * 0.3, up * 0.1, 0)
      camera.lookAt(across * 0.06, 0, -PIVOT)
      renderer.render(scene, camera)
    },
    dispose() {
      layers.forEach(({ geometry, material }) => {
        geometry.dispose()
        material.dispose()
      })
      textures.forEach((texture) => texture.dispose())
      renderer.dispose()
    },
  }
}
